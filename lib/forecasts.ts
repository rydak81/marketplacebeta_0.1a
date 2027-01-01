/**
 * Public forecast ledger, Edition 1 (October 2026 Intelligence Dossier).
 *
 * Text and indicators are copied verbatim from
 * public/intelligence/dossier-2026-10.html (Section 5, "The forecast ledger, Edition 1").
 * The production ledger lives in intel_forecasts; loadForecasts() reads it, and this array
 * is the fallback when the database is unavailable.
 *
 * Probabilities are published (see calibrateForecasts) but live only in the ledger, never
 * here: a database outage then degrades to statements without probabilities rather than to
 * hardcoded ones that have drifted from the graded record.
 *
 * resolveBy: the dossier gives horizons, not calendar dates, except where the forecast text
 * or methodology names one. `resolveByBasis` records which. Horizon-derived dates use the end
 * of the horizon window measured from the October 2026 edition.
 *
 * To score a forecast, set status to 'hit', 'partial', 'miss', or 'unresolvable'
 * (only a fully correct call is a hit) and fill resolvedOn + resolutionNote.
 */

export type ForecastStatus = 'open' | 'hit' | 'partial' | 'miss' | 'unresolvable'
export type ForecastHorizon = '0–3m' | '3–6m' | '6–12m' | '12–24m'

export interface Forecast {
  id: string
  edition: string
  horizon: ForecastHorizon
  statement: string
  /** The probability we assigned, 0–1 exclusive. Ledger-only; absent in the static fallback. */
  probability?: number
  indicators: string
  resolveBy: string
  resolveByBasis: 'stated' | 'horizon'
  status: ForecastStatus
  resolvedOn?: string
  resolutionNote?: string
  /** Latest indicator read from the analyst agent (open forecasts only). */
  indicatorSignal?: 'confirming' | 'invalidating' | 'mixed' | 'none'
  indicatorNote?: string
  indicatorsCheckedAt?: string
}

export const FORECAST_EDITION = { id: '2026-10', label: 'Edition 1 · October 2026', loggedOn: '2026-10-14' } as const

/** Exact intel_forecasts.dossier_edition value for this edition — the ledger query filters on it. */
const LEDGER_EDITION_KEY = '2026-10 Edition 1'

const E = FORECAST_EDITION.id

export const FORECASTS: Forecast[] = [
  { id: 'F1', edition: E, horizon: '0–3m', statement: 'US online holiday sales (Nov 1–Dec 31) grow ≥6% YoY', indicators: 'Adobe/Salesforce weekly trackers; Census Q4 · Invalidated by UMich <44 + parcel disruption', resolveBy: '2027-01-31', resolveByBasis: 'stated', status: 'open' },
  { id: 'F2', edition: E, horizon: '0–3m', statement: 'Effective Q4 residential parcel cost inflation for DTC sellers lands ≥8% despite 5.9% GRIs', indicators: 'Carrier surcharge tables; shipper invoices · Invalidated by surcharge rollbacks', resolveBy: '2027-01-31', resolveByBasis: 'stated', status: 'open' },
  { id: 'F3', edition: E, horizon: '0–3m', statement: 'AI-referred retail traffic at least doubles YoY during Cyber Week, and its conversion premium stays ≥25%', indicators: 'Adobe holiday telemetry · Invalidated if premium compresses below 25% as volume scales', resolveBy: '2027-01-31', resolveByBasis: 'stated', status: 'open' },
  { id: 'F4', edition: E, horizon: '0–3m', statement: 'TikTok Shop US full-year 2026 GMV ≥ $20B', indicators: 'Momentum Works / eMarketer updates · Invalidated by post-divestiture operational disruption', resolveBy: '2027-01-31', resolveByBasis: 'stated', status: 'open' },
  { id: 'F5', edition: E, horizon: '3–6m', statement: "Amazon's 2027 US fee announcement contains no headline referral increase but raises net cost via surcharge/restructure layering", indicators: 'Seller Central fee notice (expected Dec–Jan) · Invalidated by a flat, surcharge-free schedule', resolveBy: '2027-04-30', resolveByBasis: 'horizon', status: 'open' },
  { id: 'F6', edition: E, horizon: '3–6m', statement: 'Walmart extends fee-cut or WFS-incentive playbook to additional categories to sustain >40% marketplace growth', indicators: 'Seller Center policy updates; Q3/Q4 FY27 prints · Invalidated by fee increases', resolveBy: '2027-04-30', resolveByBasis: 'horizon', status: 'open' },
  { id: 'F7', edition: E, horizon: '3–6m', statement: 'At least one additional top-10 US marketplace (Amazon excluded) signs a formal agent-access integration (UCP, ACP successor, or equivalent)', indicators: "Platform announcements · Invalidated by industry-wide agent blocking following Amazon's lead", resolveBy: '2027-04-30', resolveByBasis: 'horizon', status: 'open' },
  { id: 'F8', edition: E, horizon: '6–12m', statement: 'US average effective tariff rate moves ≥2 points (either direction) from ~10.9% within 12 months', indicators: 'Yale Budget Lab series · Invalidated by 12 months of rate stability', resolveBy: '2027-10-14', resolveByBasis: 'stated', status: 'open' },
  { id: 'F9', edition: E, horizon: '6–12m', statement: 'Used/refurbished smartphone unit growth again outpaces new in 2026 full-year data (IDC direction: ~5.8% vs ~1%)', indicators: 'IDC/Counterpoint annuals · Invalidated by new-unit resurgence on an upgrade supercycle', resolveBy: '2027-10-31', resolveByBasis: 'horizon', status: 'open' },
  { id: 'F10', edition: E, horizon: '12–24m', statement: 'De minimis is not restored before the statutory repeal (Jul 2027) takes effect', indicators: 'Federal Register / CBP · Invalidated by Congressional reversal', resolveBy: '2027-07-01', resolveByBasis: 'stated', status: 'open' },
  { id: 'F11', edition: E, horizon: '12–24m', statement: "Consolidated multichannel operation (one console + one fulfillment network serving ≥3 channels) becomes the default stack for new multichannel sellers, with Amazon's offering a top-2 provider", indicators: 'Seller surveys; MCF adoption disclosures · Invalidated by antitrust action or seller boycott of cross-channel data sharing', resolveBy: '2028-10-31', resolveByBasis: 'horizon', status: 'open' },
  { id: 'F12', edition: E, horizon: '12–24m', statement: 'Agentic commerce exceeds 2% of US e-commerce sessions by October 2027', indicators: 'Adobe/Contentsquare session-share data · Invalidated by platform-wide agent blocking or consumer disinterest', resolveBy: '2027-10-31', resolveByBasis: 'stated', status: 'open' },
]

export interface ForecastScore {
  total: number
  open: number
  hits: number
  /** Partially correct: resolved, but never counted as a full hit. */
  partial: number
  misses: number
  /** Resolved, but gradeable neither as hit nor miss (e.g. the measuring source stopped publishing). */
  unresolvable: number
  resolved: number
}

/** Scoring is a plain count per status over resolved forecasts; only a fully correct call is a hit. */
export function scoreForecasts(forecasts: readonly Forecast[] = FORECASTS): ForecastScore {
  const count = (s: ForecastStatus) => forecasts.filter(f => f.status === s).length
  const open = count('open')
  return {
    total: forecasts.length,
    open,
    hits: count('hit'),
    partial: count('partial'),
    misses: count('miss'),
    unresolvable: count('unresolvable'),
    resolved: forecasts.length - open,
  }
}

/**
 * The numeric result a grade represents, for probability scoring.
 * Only a fully correct call scores 1; a partial scores 0.5, which is a judgment
 * call and the reason the public methodology states it. 'unresolvable' returns
 * null rather than 0 — no ground truth exists, so scoring it as a miss would
 * punish a call the world simply stopped measuring. 'open' is not yet gradeable.
 */
export function outcomeValue(status: ForecastStatus): number | null {
  switch (status) {
    case 'hit': return 1
    case 'miss': return 0
    case 'partial': return 0.5
    default: return null
  }
}

/**
 * What always predicting 50% would have scored on this exact cohort — the thing
 * a forecast has to beat to mean anything.
 *
 * Not a constant 0.25. That holds only when every outcome is a full hit or
 * miss: against a partial, 0.5 is exactly right and scores 0. Comparing a real
 * Brier against a flat 0.25 once partials are graded would let the scorecard
 * call a worse-than-hedging score better than hedging.
 */
function referenceBrierFor(outcomes: readonly number[]): number {
  return outcomes.reduce((sum, o) => sum + (0.5 - o) ** 2, 0) / outcomes.length
}

/** Below this many scored forecasts the bands are noise, not a track record. */
export const MIN_SCORED_FOR_CALIBRATION = 10

const BAND_SIZE_PCT = 10

export interface CalibrationBand {
  /** Inclusive lower bound, as a percentage: 70 covers [70%, 80%). */
  lowerPct: number
  /** Exclusive upper bound, as a percentage. */
  upperPctExclusive: number
  n: number
  /** Mean probability we assigned across this band, 0–1. */
  meanProbability: number
  /** What actually happened, 0–1, with partials counted as 0.5. */
  observedRate: number
}

export interface ForecastCalibration {
  /** Resolved forecasts carrying both a probability and a gradeable outcome. */
  scored: number
  /** Resolved but not scorable: unresolvable, or no probability on the ledger. */
  excluded: number
  /** Mean squared error between probability and outcome. 0 is perfect; null until something resolves. */
  brier: number | null
  /** What predicting 50% on every forecast in this same cohort would have scored. */
  referenceBrier: number | null
  /** Ascending by probability; only bands containing a scored forecast appear. */
  bands: CalibrationBand[]
  /** Whether `scored` has reached MIN_SCORED_FOR_CALIBRATION. */
  sufficient: boolean
}

/**
 * Probability-weighted accuracy over the resolved ledger — the measure that
 * separates a calibrated forecaster from one who just hedges at 50%.
 * Kept apart from scoreForecasts, which stays a plain count of grades.
 */
export function calibrateForecasts(forecasts: readonly Forecast[] = FORECASTS): ForecastCalibration {
  const scorable = forecasts
    .map(f => ({ p: f.probability, o: outcomeValue(f.status) }))
    .filter((x): x is { p: number; o: number } => typeof x.p === 'number' && Number.isFinite(x.p) && x.o !== null)

  const resolved = forecasts.filter(f => f.status !== 'open').length
  const excluded = resolved - scorable.length

  if (!scorable.length) {
    return { scored: 0, excluded, brier: null, referenceBrier: null, bands: [], sufficient: false }
  }

  const brier = scorable.reduce((sum, x) => sum + (x.p - x.o) ** 2, 0) / scorable.length

  const byBand = new Map<number, { p: number; o: number }[]>()
  for (const x of scorable) {
    // Clamped so a probability of exactly 1 lands in the top band rather than its own.
    const lowerPct = Math.min(100 - BAND_SIZE_PCT, Math.floor((x.p * 100) / BAND_SIZE_PCT) * BAND_SIZE_PCT)
    byBand.set(lowerPct, [...(byBand.get(lowerPct) ?? []), x])
  }

  const mean = (xs: number[]) => xs.reduce((s, n) => s + n, 0) / xs.length
  const bands = [...byBand.entries()]
    .sort(([a], [b]) => a - b)
    .map(([lowerPct, xs]): CalibrationBand => ({
      lowerPct,
      upperPctExclusive: lowerPct + BAND_SIZE_PCT,
      n: xs.length,
      meanProbability: mean(xs.map(x => x.p)),
      observedRate: mean(xs.map(x => x.o)),
    }))

  return {
    scored: scorable.length,
    excluded,
    brier,
    referenceBrier: referenceBrierFor(scorable.map(x => x.o)),
    bands,
    sufficient: scorable.length >= MIN_SCORED_FOR_CALIBRATION,
  }
}

/**
 * Postgres numeric arrives over PostgREST as a string, so the ledger's probability
 * needs coercing. Anything outside the column's own 0 < p < 1 constraint is dropped
 * rather than scored, since a probability of 0 or 1 is not a forecast.
 */
function toProbability(value: unknown): number | undefined {
  const n = Number(value)
  return Number.isFinite(n) && n > 0 && n < 1 ? n : undefined
}

/**
 * Live ledger loader. Reads intel_forecasts (the production ledger, written by
 * the intelligence pipeline) and maps it to the public shape above, so grading
 * a forecast in the database updates the scorecard without a code change.
 * Falls back to the static copy when the database is unavailable or empty.
 */
export async function loadForecasts(): Promise<Forecast[]> {
  try {
    const url = process.env.NEXT_PUBLIC_SUPABASE_URL
    const key = process.env.SUPABASE_SERVICE_ROLE_KEY
    if (!url || !key) return FORECASTS
    const { createClient } = await import('@supabase/supabase-js')
    const supabase = createClient(url, key)
    const { data, error } = await supabase
      .from('intel_forecasts')
      .select('id, horizon, statement, probability, confirming_indicators, invalidating_indicators, resolve_by, resolved_on, outcome, outcome_notes, resolution_id, dossier_edition, indicator_signal, indicator_note, indicators_checked_at')
      .eq('dossier_edition', LEDGER_EDITION_KEY)
      .order('id', { ascending: true })
    if (error || !data?.length) return FORECASTS

    // A graded forecast is scored against the probability that was published
    // when it resolved, not whatever intel_forecasts.probability says now:
    // editing that column must not retroactively move a past Brier score.
    // Migration 018 snapshots it for exactly this, so the snapshot is the
    // source of truth for anything already graded.
    //
    // If this query fails the invariant cannot be honoured, and the choice is
    // between live probabilities or no ledger at all; it degrades to live
    // values, which keeps the grades visible and is the lesser loss.
    //
    // The row is found through intel_forecasts.resolution_id, not by taking the
    // newest row for the forecast. A resolution row is appended before the
    // guarded update that applies it, so a run whose update was refused — a
    // human having graded the forecast while it waited on the AI — leaves a
    // newer row whose grade was never published. Scoring against that row would
    // pair the published outcome with a probability from a rejected attempt.
    const resolutionIds = data
      .map(r => Number(r.resolution_id))
      .filter(id => Number.isInteger(id) && id > 0)
    const { data: resolutions } = resolutionIds.length
      ? await supabase
          .from('intel_forecast_resolutions')
          .select('id, probability')
          .in('id', resolutionIds)
      : { data: [] as { id: number; probability: unknown }[] }

    const snapshot = new Map<number, number | undefined>()
    for (const r of resolutions ?? []) snapshot.set(Number(r.id), toProbability(r.probability))

    const horizons: Record<string, ForecastHorizon> = { '0-3m': '0–3m', '3-6m': '3–6m', '6-12m': '6–12m', '12-24m': '12–24m' }
    // The ledger stores only the date; whether it was stated or horizon-derived is documented here.
    const basisById = new Map(FORECASTS.map(f => [f.id, f.resolveByBasis]))
    return data.map((row): Forecast => ({
      id: `F${row.id}`,
      edition: FORECAST_EDITION.id,
      horizon: horizons[row.horizon] ?? '0–3m',
      statement: row.statement,
      // A linked resolution governs, even when it holds no probability:
      // falling back to the live column there would reintroduce the drift the
      // snapshot exists to prevent. The live value is used only while a
      // forecast is open, or when it was graded before 018/019 existed and so
      // has no linked row to score against.
      probability: row.outcome && snapshot.has(Number(row.resolution_id))
        ? snapshot.get(Number(row.resolution_id))
        : toProbability(row.probability),
      indicators: row.invalidating_indicators
        ? `${row.confirming_indicators} · Invalidated by: ${row.invalidating_indicators}`
        : row.confirming_indicators,
      resolveBy: row.resolve_by,
      resolveByBasis: basisById.get(`F${row.id}`) ?? 'stated',
      status: row.outcome === 'correct' ? 'hit'
        : row.outcome === 'partially_correct' ? 'partial'
        : row.outcome === 'incorrect' ? 'miss'
        : row.outcome === 'unresolvable' ? 'unresolvable'
        : 'open',
      resolvedOn: row.resolved_on ?? undefined,
      resolutionNote: row.outcome_notes ?? undefined,
      indicatorSignal: !row.outcome && row.indicator_signal ? row.indicator_signal : undefined,
      indicatorNote: !row.outcome && row.indicator_note ? row.indicator_note : undefined,
      indicatorsCheckedAt: !row.outcome && row.indicators_checked_at ? row.indicators_checked_at : undefined,
    }))
  } catch {
    return FORECASTS
  }
}
