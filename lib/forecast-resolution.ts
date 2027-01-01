/**
 * Forecast resolution: closing a forecast once its measurement window shuts.
 *
 * The analyst agent checks indicators daily (lib/analyst.ts) but never closes
 * anything; this is the path that does. A forecast falls due when its
 * resolve_by date passes while it is still open, and the run grades it
 * 'correct', 'partially_correct', 'incorrect' or 'unresolvable'.
 *
 * Two constraints hold the record honest, because the agent is grading its own
 * published track record:
 *
 *  1. Every resolution must cite evidence. A grade with no evidence is
 *     rejected outright rather than downgraded — an unevidenced grade is the
 *     precise failure this path exists to prevent, so it must not persist in
 *     any form.
 *  2. Grading is blind to the probability. buildResolutionPrompt is not even
 *     given it, so the agent cannot grade toward its own stated confidence.
 *     The probability is re-joined afterwards, for scoring only.
 *
 * Shapes here mirror the intel_forecasts row rather than the public Forecast,
 * so the due-date rule has exactly one implementation that both the route and
 * its tests exercise, instead of one in SQL and another in TypeScript.
 */

/** The ledger's own outcome values, as intel_forecasts.outcome constrains them. */
export type ForecastOutcome = 'correct' | 'partially_correct' | 'incorrect' | 'unresolvable'

const OUTCOMES: ForecastOutcome[] = ['correct', 'partially_correct', 'incorrect', 'unresolvable']

/** Caps, so a malformed response cannot flood the ledger or its audit log. */
const MAX_RESOLUTIONS = 12
const MAX_EVIDENCE = 6
const NOTES_MAX = 2000
const TITLE_MAX = 240
const URL_MAX = 500
const DETAIL_MAX = 300

/** An intel_forecasts row, as much of it as resolution needs. */
export interface ResolvableForecast {
  id: number
  statement: string
  confirmingIndicators: string | null
  invalidatingIndicators: string | null
  resolveBy: string | null
  /** Null while open. A graded forecast is never re-graded. */
  outcome: string | null
}

export interface ResolutionEvidence {
  /** What was cited: a publication, release or filing. */
  title: string
  url?: string
  /** The figure or finding that settles it, e.g. "holiday online sales +4.8% YoY". */
  detail?: string
}

export interface ResolutionProposal {
  /** Numeric ledger id, matching intel_forecasts.id. */
  id: number
  outcome: ForecastOutcome
  /** Why this grade, in prose. Published as outcome_notes. */
  notes: string
  /** At least one item; a proposal without evidence is rejected. */
  evidence: ResolutionEvidence[]
}

const str = (v: unknown, max: number): string => (typeof v === 'string' ? v.trim().slice(0, max) : '')

/**
 * The forecasts whose measurement window has shut and that nothing has graded.
 * Inclusive of the resolve-by date itself: a forecast resolving on the 31st is
 * due on the 31st, since its window covers that whole day. A row with no
 * resolve_by is never due — it has no window to close.
 */
export function dueForResolution<T extends ResolvableForecast>(forecasts: readonly T[], asOf: Date = new Date()): T[] {
  const today = asOf.toISOString().slice(0, 10)
  return forecasts.filter(f => !f.outcome && !!f.resolveBy && f.resolveBy <= today)
}

/**
 * The grading prompt. Deliberately carries the statement, indicators and
 * resolve-by date but NOT the probability, so the grade cannot be bent toward
 * the confidence that was claimed.
 */
export function buildResolutionPrompt(due: readonly ResolvableForecast[], asOf: Date = new Date()): string {
  const today = asOf.toISOString().slice(0, 10)
  const items = due.map(f => [
    `Forecast ${f.id}:`,
    `  Statement: ${f.statement}`,
    `  Confirms it: ${f.confirmingIndicators ?? '(none recorded)'}`,
    `  Invalidates it: ${f.invalidatingIndicators ?? '(none recorded)'}`,
    `  Resolve-by date: ${f.resolveBy} (window now closed)`,
  ].join('\n')).join('\n\n')

  return `Today is ${today}. You are grading published ecommerce forecasts whose measurement windows have closed.

${items}

Grade each forecast against what actually happened. Be strict and be honest: this ledger is published with the misses intact, and a forecast graded generously destroys the only thing it is worth.

Grades:
- "correct" — the forecast's stated threshold was met in full. Only a fully correct call.
- "partially_correct" — the direction held but the stated threshold did not, or only part of a compound claim landed.
- "incorrect" — the threshold was not met, or the forecast's direction was wrong.
- "unresolvable" — the measuring source stopped publishing, changed methodology so the figure is no longer comparable, or never reported the number. Do NOT use this for a forecast that simply turned out wrong.

Every grade must cite the evidence that settles it — the publication and the actual figure. If you cannot cite a real, specific source and number for a forecast, omit that forecast from your response entirely rather than guessing. An omitted forecast stays open and is graded by a later run; a fabricated grade is far worse.

Respond with JSON only:
{"resolutions":[{"id":1,"outcome":"incorrect","notes":"why this grade, citing the number","evidence":[{"title":"source","url":"https://...","detail":"the figure"}]}]}`
}

/**
 * Validate and bound the model's grades.
 *
 * Only forecasts in dueIds may be graded, so a run cannot close a forecast
 * whose window is still open. A proposal missing a grade, its reasoning or its
 * evidence is dropped rather than repaired: the run then leaves that forecast
 * open for a later run, which is the safe direction to fail in.
 */
export function sanitizeResolutions(raw: unknown, dueIds: readonly number[]): ResolutionProposal[] {
  if (!raw || typeof raw !== 'object') return []
  const list = (raw as Record<string, unknown>).resolutions
  if (!Array.isArray(list)) return []
  const due = new Set(dueIds)

  return list
    .map((r): ResolutionProposal | null => {
      const o = r as Record<string, unknown>
      const id = Number(o?.id)
      if (!Number.isInteger(id) || !due.has(id)) return null

      // An unrecognised grade is dropped, never defaulted: defaulting would
      // invent an outcome the model never actually gave.
      const outcome = OUTCOMES.includes(o?.outcome as ForecastOutcome) ? (o.outcome as ForecastOutcome) : null
      if (!outcome) return null

      const notes = str(o?.notes, NOTES_MAX)
      if (!notes) return null

      const evidence = (Array.isArray(o?.evidence) ? o.evidence : [])
        .map((e) => {
          const ev = e as Record<string, unknown>
          const title = str(ev?.title, TITLE_MAX)
          const url = str(ev?.url, URL_MAX)
          const detail = str(ev?.detail, DETAIL_MAX)
          return { title, ...(url ? { url } : {}), ...(detail ? { detail } : {}) }
        })
        .filter((e) => e.title)
        .slice(0, MAX_EVIDENCE)

      // An unevidenced grade is the failure mode this path guards against.
      if (!evidence.length) return null

      return { id, outcome, notes, evidence }
    })
    .filter((r): r is ResolutionProposal => r !== null)
    // One grade per forecast: the first wins, so a response cannot close the
    // same forecast twice with contradictory outcomes.
    .filter((r, i, arr) => arr.findIndex((x) => x.id === r.id) === i)
    .slice(0, MAX_RESOLUTIONS)
}
