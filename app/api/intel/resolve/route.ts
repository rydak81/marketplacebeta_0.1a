import { NextResponse } from 'next/server'
import { createAdminClient, hasAdminConfig } from '@/lib/supabase/admin'
import { callAIForJSON, isAIBudgetExceeded } from '@/lib/ai-client'
import {
  buildResolutionPrompt,
  dueForResolution,
  sanitizeResolutions,
  coverageQueryFor,
  interleaveByRank,
  type ResolvableForecast,
  type ResolutionSource,
} from '@/lib/forecast-resolution'
import { FORECAST_EDITION } from '@/lib/forecasts'

/** Coverage recent enough to settle a forecast that has just closed. */
const RECENT_WINDOW_DAYS = 90
const RECENT_COVERAGE_LIMIT = 40
/** Per due forecast, from its own measurement period. */
const TARGETED_PER_FORECAST = 6
/** Total sources offered to the grader, after deduping. */
const MAX_COVERAGE = 80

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
    const now = new Date().toISOString()
    const recentSince = new Date(Date.now() - RECENT_WINDOW_DAYS * 24 * 60 * 60 * 1000).toISOString()
    const SELECT = 'title, source_name, ai_summary, summary, published_at'

    // Two slices, because one window cannot serve both cases. The recent slice
    // settles forecasts that have just closed. The targeted slice exists
    // because a rolling window silently strands the long-horizon ones: F5
    // resolves 2027-04-30 but is settled by a Seller Central fee notice from
    // Dec–Jan, which any 90-day window from April has already dropped. Since
    // an unevidenced forecast stays open, that forecast would never resolve at
    // all. The targeted slice searches each due forecast's own measurement
    // period — from the date the edition was logged — for the sources its
    // indicators name.
    const { data: recentRows, error: coverageError } = await supabase
      .from('articles')
      .select(SELECT)
      .gte('published_at', recentSince)
      .lte('published_at', now)
      .eq('relevant', true)
      .gte('relevance_score', 50)
      .order('relevance_score', { ascending: false })
      .limit(RECENT_COVERAGE_LIMIT)
    if (coverageError) {
      return NextResponse.json({ error: `Failed to read coverage: ${coverageError.message}` }, { status: 500 })
    }

    const targeted = await Promise.all(
      due.map(async (f) => {
        const query = coverageQueryFor(f)
        if (!query) return []
        const { data, error } = await supabase
          .from('articles')
          .select(SELECT)
          .gte('published_at', `${FORECAST_EDITION.loggedOn}T00:00:00Z`)
          .lte('published_at', now)
          .eq('relevant', true)
          .gte('relevance_score', 50)
          .textSearch('search_vector', query, { type: 'websearch', config: 'english' })
          // Ranked by relevance, not recency: the newest matches for a broad
          // OR query are mostly what the recent slice already carries, and the
          // article being hunted here is by definition an old one.
          .order('relevance_score', { ascending: false })
          .limit(TARGETED_PER_FORECAST)
        // A failed targeted search degrades to the recent slice rather than
        // failing the run: the forecast then stays open, which is recoverable.
        if (error) {
          console.error(`[Resolve] Targeted coverage search failed for forecast ${f.id}:`, error.message)
          return []
        }
        return data ?? []
      }),
    )

    // Targeted evidence is placed before the general recent slice, and
    // round-robined across the due forecasts, so the cap falls on the weakest
    // candidate of each forecast rather than wiping out whichever forecasts
    // come last. A general relevance score ranks seller interest, not
    // pertinence to a particular forecast, so recent coverage must not be able
    // to crowd out the one article that settles a grade.
    //
    // Deduped by title, which is also the citation key the grader must quote.
    const byTitle = new Map<string, ResolutionSource>()
    for (const a of [...interleaveByRank(targeted), ...(recentRows ?? [])]) {
      if (!a.title || byTitle.has(a.title)) continue
      byTitle.set(a.title, {
        title: a.title,
        sourceName: a.source_name,
        publishedAt: a.published_at,
        summary: a.ai_summary || a.summary,
      })
    }
    const coverage: ResolutionSource[] = [...byTitle.values()].slice(0, MAX_COVERAGE)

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
      const { data: auditRow, error: auditError } = await supabase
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
        .select('id')
        .single()
      if (auditError) {
        console.error(`[Resolve] Forecast ${r.id} not graded — audit write failed:`, auditError.message)
        failed.push({ id: r.id, reason: `audit write failed: ${auditError.message}` })
        continue
      }

      // `.is('outcome', null)` makes this idempotent: a concurrent run, or a
      // forecast a human graded meanwhile, cannot be overwritten.
      //
      // resolution_id is set here, in the same guarded update, so the published
      // grade points at the row that produced it. When this update is refused
      // the audit row above stays (the table is append-only, so it cannot be
      // withdrawn) but nothing points at it, and readers that score through
      // this link therefore cannot pick up a grade that was never applied.
      const { data: updated, error: updateError } = await supabase
        .from('intel_forecasts')
        .update({
          outcome: r.outcome,
          outcome_notes: r.notes,
          resolved_on: resolvedOn,
          resolved_by: 'agent',
          resolution_evidence: r.evidence,
          resolution_id: auditRow?.id ?? null,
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
