import { NextResponse } from 'next/server'
import { createAdminClient, hasAdminConfig } from '@/lib/supabase/admin'
import { callAIForJSON, isAIBudgetExceeded } from '@/lib/ai-client'
import { coverageQueryFor, interleaveByRank, type ResolutionSource } from '@/lib/forecast-resolution'
import {
  buildPulsePrompt,
  periodFor,
  sanitizePulseReadings,
  toPulseRow,
  type MeasurableForecast,
  type TargetComparator,
  type TargetKind,
} from '@/lib/forecast-pulse'

export const maxDuration = 60

/**
 * Used only if a ledger row has no made_on; the measurement window has to start
 * somewhere, and Edition 1's publication date is the honest floor.
 */
const FALLBACK_MADE_ON = '2026-10-14'

/** Per measurable forecast, searched across its own measurement window. */
const TARGETED_PER_FORECAST = 6
/** Slots reserved for the newest matching coverage, whatever its relevance rank. */
const RECENT_PER_FORECAST = 3
/** Total sources offered, after deduping. */
const MAX_COVERAGE = 80

const SYSTEM_PROMPT = `You are the measurement analyst for MarketplaceBeta, an ecommerce intelligence service. Each month you record where the metrics behind published, still-open forecasts actually stand, and those readings appear on a public scorecard as a trajectory.

Your discipline:
- You are reading, not grading. These forecasts are still open and you never declare one correct or incorrect.
- Figures only, from the coverage supplied. Every reading cites the exact title of a supplied source and the figure it reports. A citation to anything else is discarded.
- A missing month is fine and expected. Omit any forecast the coverage does not give a real figure for, rather than estimating, interpolating, or recalling one. A fabricated figure becomes a published trend line, which is the worst outcome available to you.

Respond with JSON only.`

export async function GET(request: Request) {
  // Fails closed, as in the resolve route: an unauthenticated caller here
  // writes figures onto a published trajectory.
  const cronSecret = process.env.CRON_SECRET
  if (!cronSecret) {
    console.error('[Pulse] CRON_SECRET is not configured — refusing to record readings on an unauthenticated request.')
    return NextResponse.json({ error: 'CRON_SECRET is not configured' }, { status: 500 })
  }
  if (request.headers.get('authorization') !== `Bearer ${cronSecret}`) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  if (!hasAdminConfig()) {
    return NextResponse.json({ error: 'Supabase admin credentials are not configured' }, { status: 500 })
  }
  try {
    const supabase = createAdminClient()

    // Only open forecasts that carry a numeric target. A forecast without one
    // is qualitative, and inventing a monthly number for it is exactly what
    // this layer must not do.
    const { data: rows, error: ledgerError } = await supabase
      .from('intel_forecasts')
      .select('id, statement, confirming_indicators, invalidating_indicators, outcome, made_on, resolve_by, metric_label, target_value, target_comparator, target_kind, target_unit, target_window_start, target_window_end')
      .is('outcome', null)
      .not('target_value', 'is', null)
      .order('id', { ascending: true })
    if (ledgerError) {
      return NextResponse.json({ error: `Failed to read the ledger: ${ledgerError.message}` }, { status: 500 })
    }

    const measurable: MeasurableForecast[] = (rows ?? [])
      .filter((r) => r.metric_label && r.resolve_by && r.target_comparator && r.target_kind)
      .map((r) => ({
        id: Number(r.id),
        statement: r.statement,
        confirmingIndicators: r.confirming_indicators,
        invalidatingIndicators: r.invalidating_indicators,
        outcome: r.outcome,
        loggedOn: r.made_on ?? FALLBACK_MADE_ON,
        resolveBy: r.resolve_by,
        target: {
          metricLabel: r.metric_label as string,
          // PostgREST returns numeric as a string.
          targetValue: Number(r.target_value),
          comparator: r.target_comparator as TargetComparator,
          kind: r.target_kind as TargetKind,
          unit: r.target_unit,
          windowStart: r.target_window_start,
          windowEnd: r.target_window_end,
        },
      }))
      .filter((f) => Number.isFinite(f.target.targetValue) && f.target.targetValue > 0)

    if (!measurable.length) {
      return NextResponse.json({ success: true, recorded: 0, message: 'No open forecast carries a numeric target' })
    }

    // Targeted coverage per forecast, across that forecast's own measurement
    // window rather than a rolling recent one: this month's reading of a
    // metric may rest on a report published months ago.
    const now = new Date().toISOString()
    const targeted = await Promise.all(
      measurable.map(async (f) => {
        const query = coverageQueryFor(f)
        if (!query) return []
        const base = () =>
          supabase
            .from('articles')
            .select('title, source_name, ai_summary, summary, published_at')
            .gte('published_at', `${f.loggedOn}T00:00:00Z`)
            .lte('published_at', now)
            .eq('relevant', true)
            .gte('relevance_score', 50)
            .textSearch('search_vector', query, { type: 'websearch', config: 'english' })

        // Two orderings, not one. Relevance alone is a trap here: the question
        // asked of this coverage is "what is the LATEST reading", but once six
        // older articles outrank a freshly published figure they hold every
        // slot in every future run, so the new number never reaches the prompt
        // and the pulse republishes a stale figure indefinitely. Recency alone
        // would be just as wrong, dropping the authoritative report for noise.
        const [byRelevance, byRecency] = await Promise.all([
          base().order('relevance_score', { ascending: false }).limit(TARGETED_PER_FORECAST),
          base().order('published_at', { ascending: false }).limit(RECENT_PER_FORECAST),
        ])
        const failure = byRelevance.error ?? byRecency.error
        if (failure) {
          console.error(`[Pulse] Coverage search failed for forecast ${f.id}:`, failure.message)
          return []
        }

        // Newest first, then alternating, so the most recent figure is present
        // even when the cap bites, and dedupe keeps an article from spending
        // two of this forecast's slots.
        const merged: typeof byRelevance.data = []
        const seen = new Set<string>()
        for (const a of interleaveByRank([byRecency.data ?? [], byRelevance.data ?? []])) {
          if (!a.title || seen.has(a.title)) continue
          seen.add(a.title)
          merged.push(a)
          if (merged.length >= TARGETED_PER_FORECAST) break
        }
        return merged
      }),
    )

    // Round-robined so the cap costs every forecast its weakest candidate
    // rather than costing the last forecasts everything.
    const byTitle = new Map<string, ResolutionSource>()
    for (const a of interleaveByRank(targeted)) {
      if (!a.title || byTitle.has(a.title)) continue
      byTitle.set(a.title, {
        title: a.title,
        sourceName: a.source_name,
        publishedAt: a.published_at,
        summary: a.ai_summary || a.summary,
      })
    }
    const coverage = [...byTitle.values()].slice(0, MAX_COVERAGE)

    if (!coverage.length) {
      return NextResponse.json({
        success: true,
        recorded: 0,
        period: periodFor(),
        message: 'No citable coverage for any measurable forecast; recorded no readings',
      })
    }

    const { data: rawOutput, provider, model } = await callAIForJSON<{ readings?: unknown[] }>({
      prompt: buildPulsePrompt(measurable, coverage),
      systemPrompt: SYSTEM_PROMPT,
      maxTokens: 3000,
    })

    const readings = sanitizePulseReadings(
      rawOutput,
      measurable.map((f) => f.id),
      coverage.map((c) => c.title),
    )

    const byId = new Map(measurable.map((f) => [f.id, f]))
    const recorded: number[] = []
    const failed: { id: number; reason: string }[] = []

    for (const reading of readings) {
      const forecast = byId.get(reading.forecastId)
      if (!forecast) continue
      const row = toPulseRow(reading, forecast)

      // Upsert on (forecast_id, period): a second run in the same month
      // corrects that month rather than stacking a duplicate reading. Earlier
      // months are never touched, because a run only writes its own period.
      const { error } = await supabase
        .from('intel_forecast_pulse')
        .upsert({
          forecast_id: reading.forecastId,
          period: row.period,
          observed_value: reading.observedValue,
          observed_unit: forecast.target.unit,
          target_value: forecast.target.targetValue,
          progress_pct: row.progressPct,
          trajectory: row.trajectory,
          note: reading.note,
          evidence: reading.evidence,
          provider,
          model,
        }, { onConflict: 'forecast_id,period' })
      if (error) {
        console.error(`[Pulse] Forecast ${reading.forecastId} reading not stored:`, error.message)
        failed.push({ id: reading.forecastId, reason: error.message })
        continue
      }
      recorded.push(reading.forecastId)
    }

    return NextResponse.json({
      success: failed.length === 0,
      period: periodFor(),
      recorded: recorded.length,
      forecasts: recorded,
      // Reported rather than hidden: a gap is a legitimate outcome, but a
      // month where most forecasts go unread is worth noticing.
      skipped: measurable.filter((f) => !recorded.includes(f.id)).map((f) => f.id),
      coverageConsidered: coverage.length,
      ...(failed.length ? { failed } : {}),
      provider,
      model,
    })
  } catch (error) {
    if (isAIBudgetExceeded(error)) {
      console.error('[Pulse] Run blocked: AI budget exceeded.', error.message)
      return NextResponse.json({
        error: 'ai_budget_exceeded',
        message: "The AI provider refused the request because the key's spending limit is reached. No reading can be recorded until the budget is raised.",
      }, { status: 503 })
    }
    console.error('[Pulse] Run failed:', error)
    return NextResponse.json(
      { error: error instanceof Error ? error.message : 'Pulse run failed' },
      { status: 500 },
    )
  }
}
