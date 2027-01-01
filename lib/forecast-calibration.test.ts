import { describe, expect, it } from 'vitest'
import {
  calibrateForecasts,
  outcomeValue,
  MIN_SCORED_FOR_CALIBRATION,
  type Forecast,
  type ForecastStatus,
} from '@/lib/forecasts'

/** Minimal ledger row; only probability and status matter to the calibration math. */
const f = (probability: number | undefined, status: ForecastStatus, id = 'F1'): Forecast => ({
  id,
  edition: '2026-10',
  horizon: '0–3m',
  statement: 'test',
  probability,
  indicators: 'test',
  resolveBy: '2027-01-31',
  resolveByBasis: 'stated',
  status,
})

describe('outcomeValue', () => {
  it('scores only a fully correct call as 1 and a partial as a half', () => {
    expect(outcomeValue('hit')).toBe(1)
    expect(outcomeValue('partial')).toBe(0.5)
    expect(outcomeValue('miss')).toBe(0)
  })

  it('returns null for grades with no ground truth, so they are excluded not zeroed', () => {
    // 'unresolvable' scored as 0 would punish a call whose measuring source stopped publishing.
    expect(outcomeValue('unresolvable')).toBeNull()
    expect(outcomeValue('open')).toBeNull()
  })
})

describe('calibrateForecasts', () => {
  it('reports no Brier score while every forecast is still open', () => {
    const c = calibrateForecasts([f(0.7, 'open'), f(0.8, 'open')])
    expect(c.brier).toBeNull()
    expect(c.referenceBrier).toBeNull()
    expect(c.scored).toBe(0)
    expect(c.excluded).toBe(0)
    expect(c.bands).toEqual([])
    expect(c.sufficient).toBe(false)
  })

  it('computes Brier as the mean squared error against the outcome', () => {
    // (0.7-1)^2 = 0.09, (0.8-0)^2 = 0.64  ->  mean 0.365
    const c = calibrateForecasts([f(0.7, 'hit'), f(0.8, 'miss')])
    expect(c.scored).toBe(2)
    expect(c.brier).toBeCloseTo(0.365, 10)
  })

  it('scores a perfectly confident correct call at 0 and names the coin-flip reference', () => {
    const c = calibrateForecasts([f(0.99, 'hit')])
    expect(c.brier).toBeCloseTo(0.0001, 10)
    // All-or-nothing outcomes: hedging at 50% really would score 0.25.
    expect(c.referenceBrier).toBeCloseTo(0.25, 10)
  })

  it('drops the reference below 0.25 once a partial is scored, because 50% is right about a partial', () => {
    // A flat 0.25 reference would let the page call a worse-than-hedging score better.
    // One partial at 90%: we score (0.9-0.5)^2 = 0.16, hedging scores (0.5-0.5)^2 = 0.
    const c = calibrateForecasts([f(0.9, 'partial')])
    expect(c.brier).toBeCloseTo(0.16, 10)
    expect(c.referenceBrier).toBeCloseTo(0, 10)
    expect(c.brier!).toBeGreaterThan(c.referenceBrier!)
  })

  it('computes the reference over the same mixed cohort it scores', () => {
    // hit, miss, partial -> (0.25 + 0.25 + 0) / 3
    const c = calibrateForecasts([f(0.7, 'hit', 'F1'), f(0.7, 'miss', 'F2'), f(0.7, 'partial', 'F3')])
    expect(c.referenceBrier).toBeCloseTo(0.5 / 3, 10)
  })

  it('treats a partial as a half-credit outcome', () => {
    // (0.5-0.5)^2 = 0 — hedging at 50% on a partial is exactly calibrated.
    expect(calibrateForecasts([f(0.5, 'partial')]).brier).toBeCloseTo(0, 10)
    // (0.9-0.5)^2 = 0.16
    expect(calibrateForecasts([f(0.9, 'partial')]).brier).toBeCloseTo(0.16, 10)
  })

  it('excludes unresolvable forecasts from the score but still counts them as resolved', () => {
    const c = calibrateForecasts([f(0.7, 'hit'), f(0.6, 'unresolvable')])
    expect(c.scored).toBe(1)
    expect(c.excluded).toBe(1)
    expect(c.brier).toBeCloseTo(0.09, 10)
  })

  it('excludes a resolved forecast that carries no probability', () => {
    // The static fallback has no probabilities; it must not silently score as 0.
    const c = calibrateForecasts([f(undefined, 'hit'), f(0.7, 'hit')])
    expect(c.scored).toBe(1)
    expect(c.excluded).toBe(1)
    expect(c.brier).toBeCloseTo(0.09, 10)
  })

  it('buckets into 10-point bands and reports predicted against observed', () => {
    const c = calibrateForecasts([
      f(0.70, 'hit', 'F1'),
      f(0.75, 'miss', 'F2'),
      f(0.80, 'hit', 'F3'),
    ])
    expect(c.bands).toHaveLength(2)

    const [seventies, eighties] = c.bands
    expect(seventies).toMatchObject({ lowerPct: 70, upperPctExclusive: 80, n: 2 })
    expect(seventies.meanProbability).toBeCloseTo(0.725, 10)
    expect(seventies.observedRate).toBeCloseTo(0.5, 10) // one hit, one miss

    expect(eighties).toMatchObject({ lowerPct: 80, upperPctExclusive: 90, n: 1 })
    expect(eighties.observedRate).toBeCloseTo(1, 10)
  })

  it('orders bands ascending by probability', () => {
    const c = calibrateForecasts([f(0.9, 'hit', 'F1'), f(0.3, 'miss', 'F2'), f(0.6, 'hit', 'F3')])
    expect(c.bands.map(b => b.lowerPct)).toEqual([30, 60, 90])
  })

  it('flags an insufficient sample until enough forecasts have scored', () => {
    const nine = Array.from({ length: MIN_SCORED_FOR_CALIBRATION - 1 }, (_, i) => f(0.7, 'hit', `F${i}`))
    expect(calibrateForecasts(nine).sufficient).toBe(false)

    const enough = [...nine, f(0.7, 'hit', 'Fx')]
    const c = calibrateForecasts(enough)
    expect(c.scored).toBe(MIN_SCORED_FOR_CALIBRATION)
    expect(c.sufficient).toBe(true)
  })

  it('scores the live holiday forecasts once graded', () => {
    // F1–F4 of Edition 1, the first cohort to resolve, at their ledger probabilities.
    const c = calibrateForecasts([
      f(0.70, 'miss', 'F1'),
      f(0.80, 'hit', 'F2'),
      f(0.70, 'hit', 'F3'),
      f(0.60, 'hit', 'F4'),
    ])
    // 0.49 + 0.04 + 0.09 + 0.16 = 0.78 over 4 -> 0.195, better than a coin flip.
    expect(c.brier).toBeCloseTo(0.195, 10)
    // All four are full hits or misses, so the reference really is 0.25 here.
    expect(c.referenceBrier).toBeCloseTo(0.25, 10)
    expect(c.brier!).toBeLessThan(c.referenceBrier!)
    expect(c.sufficient).toBe(false) // four is a cohort, not a track record
  })
})
