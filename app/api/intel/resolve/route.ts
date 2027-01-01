import { NextResponse } from 'next/server'
import { createAdminClient, hasAdminConfig } from '@/lib/supabase/admin'
import { callAIForJSON, isAIBudgetExceeded } from '@/lib/ai-client'
import {
  buildResolutionPrompt,
  dueForResolution,
  sanitizeResolutions,
  type ResolvableForecast,
  type ResolutionSource,
} from '@/lib/forecast-resolution'

export const maxDuration = 60

const SYSTEM_PROMPT = `You are the resolution analyst for MarketplaceBeta, an ecommerce intelligence service. You grade forecasts that this desk published in advance, and your grades appear on a public scorecard alongside the original call.

Rules you never break:
- Evidence only, and only from the coverage you are given. Every grade cites the exact title of a supplied source and the actual figure it reports. A citation to anything not in that list is discarded, so reaching for a figure you remember cannot help you.
- Grade the forecast as written. A forecast that names a threshold is correct only if that threshold was met — not if the direction merely felt right.
- When you cannot evidence a grade, omit that forecast. It stays open and is graded later. A forecast left open costs nothing; a fabricated grade destroys the record.
- "unresolvable" is for a number the world stopped reporting, never for a call that turned out wrong.`

export async function GET(request: Request) {
  try {
    // Fails closed, unlike the older cron routes that skip the check entirely
    // when CRON_SECRET is unset. An unauthenticated caller here does not merely
    // re-read a feed: it writes grades onto the published ledger and appends
    // rows to a log that is deliberately immutable afterwards.
    const cronSecret = process.env.CRON_SECRET
    if (!cronSecret) {
      console.error('[Resolve] CRON_SECRET is not configured — refusing to grade forecasts on an unauthenticated request.')
      return NextResponse.json({ error: 'CRON_SECRET is not configured' }, { status: 500 })
    }
    if (request.headers.get('authorization') !== `Bearer ${cronSecret}`) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }
    if (!hasAdminConfig()) {
      return NextResponse.json({ error: 'Supabase not configured' }, { status: 500 })
    }

    const supabase = createAdminClient()

    // Every ungraded forecast; the due-date rule itself lives in one tested
    // place rather than being restated as a SQL predicate here.
    const { data: openRows, error: openError } = await supabase
      .from('intel_forecasts')
      .select('id, statement, probability, confirming_indicators, invalidating_indicators, resolve_by, outcome')
      .is('outcome', null)
      .order('id', { ascending: true })
    if (openError) {
      return NextResponse.json({ error: `Failed to read ledger: ${openError.message}` }, { status: 500 })
    }

    const open: (ResolvableForecast & { probability: number | null })[] = (openRows ?? []).map((r) => ({
      id: Number(r.id),
      statement: r.statement,
      confirmingIndicators: r.confirming_indicators,
      invalidatingIndicators: r.invalidating_indicators,
      resolveBy: r.resolve_by,
      outcome: r.outcome,
      // Read for the audit snapshot only. It is deliberately never put in the
      // prompt, so the agent cannot grade toward the confidence that was claimed.
      probability: r.probability === null ? null : Number(r.probability),
    }))

    const due = dueForResolution(open)
    if (!due.length) {
      return NextResponse.json({
        success: true,
        resolved: 0,
        message: 'No forecast has passed its resolve-by date',
        openForecasts: open.length,
      })
    }

    // The grader is called without retrieval tools, so the classified coverage
    // is the only material it can ground a grade in. The window is far wider
    // than the analyst's 48 hours because the figure that settles a forecast
    // can publish any time inside the measurement period.
    const since = new Date(Date.now() - 90 * 24 * 60 * 60 * 1000).toISOString()
    const { data: coverageRows, error: coverageError } = await supabase
      .from('articles')
      .select('title, source_name, ai_summary, summary, published_at')
      .gte('published_at', since)
      .lte('published_at', new Date().toISOString())
      .eq('relevant', true)
      .gte('relevance_score', 50)
      .order('relevance_score', { ascending: false })
      .limit(60)
    if (coverageError) {
      return NextResponse.json({ error: `Failed to read coverage: ${coverageError.message}` }, { status: 500 })
    }

    const coverage: ResolutionSource[] = (coverageRows ?? []).map((a) => ({
      title: a.title,
      sourceName: a.source_name,
      publishedAt: a.published_at,
      summary: a.ai_summary || a.summary,
    }))

    // With nothing citable there is no honest grade to make, so the run stops
    // before spending an AI call that could only produce an unverifiable one.
    if (!coverage.length) {
      return NextResponse.json({
        success: true,
        resolved: 0,
        due: due.map((f) => f.id),
        message: 'No citable coverage in the window; all due forecasts remain open',
      })
    }

    const { data: rawOutput, provider, model } = await callAIForJSON<{ resolutions?: unknown[] }>({
      prompt: buildResolutionPrompt(due, coverage),
      systemPrompt: SYSTEM_PROMPT,
      maxTokens: 3000,
    })

    const dueIds = due.map((f) => f.id)
    const resolutions = sanitizeResolutions(rawOutput, dueIds, coverage.map((c) => c.title))
    if (!resolutions.length) {
      // Not an error: the agent is instructed to omit what it cannot evidence,
      // and those forecasts stay open for a later run.
      return NextResponse.json({
        success: true,
        resolved: 0,
        due: dueIds,
        message: 'No resolution carried citable evidence; all due forecasts remain open',
        provider,
        model,
      })
    }

    const probabilityById = new Map(due.map((f) => [f.id, f.probability]))
    const resolvedOn = new Date().toISOString().slice(0, 10)
    const applied: number[] = []
    const failed: { id: number; reason: string }[] = []

    for (const r of resolutions) {
      // The audit row is written BEFORE the grade, deliberately. If this insert
      // fails the forecast simply stays open and a later run grades it again;
      // the reverse order could leave a graded, published forecast with no
      // record of what evidence produced it, which is the one outcome that
      // makes auto-grading unauditable.
      const { error: auditError } = await supabase
        .from('intel_forecast_resolutions')
        .insert({
          forecast_id: r.id,
          resolved_on: resolvedOn,
          outcome: r.outcome,
          outcome_notes: r.notes,
          evidence: r.evidence,
          probability: probabilityById.get(r.id) ?? null,
          resolved_by: 'agent',
          provider,
          model,
        })
      if (auditError) {
        console.error(`[Resolve] Forecast ${r.id} not graded — audit write failed:`, auditError.message)
        failed.push({ id: r.id, reason: `audit write failed: ${auditError.message}` })
        continue
      }

      // `.is('outcome', null)` makes this idempotent: a concurrent run, or a
      // forecast a human graded meanwhile, cannot be overwritten.
      const { data: updated, error: updateError } = await supabase
        .from('intel_forecasts')
        .update({
          outcome: r.outcome,
          outcome_notes: r.notes,
          resolved_on: resolvedOn,
          resolved_by: 'agent',
          resolution_evidence: r.evidence,
        })
        .eq('id', r.id)
        .is('outcome', null)
        .select('id')
      if (updateError || !updated?.length) {
        const reason = updateError?.message ?? 'already graded by another run'
        console.error(`[Resolve] Forecast ${r.id} grade not applied:`, reason)
        failed.push({ id: r.id, reason })
        continue
      }
      applied.push(r.id)
    }

    if (failed.length) {
      return NextResponse.json({
        success: false,
        error: 'Some forecasts could not be graded',
        resolved: applied.length,
        resolvedIds: applied,
        failed,
        provider,
        model,
      }, { status: 500 })
    }

    console.log(`[Resolve] Graded ${applied.length} forecast(s): ${applied.join(', ')} (${provider})`)
    return NextResponse.json({
      success: true,
      resolved: applied.length,
      resolvedIds: applied,
      stillOpen: dueIds.filter((id) => !applied.includes(id)),
      provider,
      model,
    })
  } catch (error) {
    if (isAIBudgetExceeded(error)) {
      console.error('Forecast resolution blocked: AI budget exceeded.', error.message)
      return NextResponse.json({
        error: 'ai_budget_exceeded',
        message: "The AI provider refused the request because the key's spending limit is reached. No forecast can be graded until the budget is raised.",
      }, { status: 503 })
    }
    console.error('Forecast resolution error:', error)
    return NextResponse.json({ error: 'Forecast resolution failed', details: String(error) }, { status: 500 })
  }
}
