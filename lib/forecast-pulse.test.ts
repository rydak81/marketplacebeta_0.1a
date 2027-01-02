import { describe, expect, it } from 'vitest'
import {
  AT_RISK_TOLERANCE,
  TOO_EARLY_ELAPSED_PCT,
  buildPulsePrompt,
  measurementWindowFor,
  periodFor,
  progressPct,
  sanitizePulseReadings,
  toPulseRow,
  trajectoryFor,
  windowElapsedPct,
  type MeasurableForecast,
  type PulseTarget,
  type TargetComparator,
  type TargetKind,
} from '@/lib/forecast-pulse'
import type { ResolutionSource } from '@/lib/forecast-resolution'

const target = (
  targetValue: number,
  comparator: TargetComparator = 'gte',
  kind: TargetKind = 'rate',
  window: { windowStart: string | null; windowEnd: string | null } = { windowStart: null, windowEnd: null },
): PulseTarget => ({ metricLabel: 'metric', targetValue, comparator, kind, unit: 'percent', ...window })

const forecast = (t: PulseTarget, made = '2026-10-14', resolve = '2027-10-14'): MeasurableForecast => ({
  id: 1,
  statement: 'a statement',
  confirmingIndicators: 'Adobe telemetry',
  invalidatingIndicators: null,
  outcome: null,
  loggedOn: made,
  resolveBy: resolve,
  target: t,
})

const COVERAGE: ResolutionSource[] = [
  { title: 'Adobe Digital Economy Index', sourceName: 'Adobe', publishedAt: '2026-12-20T00:00:00Z', summary: 'Holiday sales +4.8% YoY.' },
  { title: 'Parcel rates climb again', sourceName: 'Supply Chain Dive', publishedAt: '2026-12-18T00:00:00Z', summary: 'Cost per package up 8.4%.' },
]
const TITLES = COVERAGE.map(c => c.title)

describe('progressPct', () => {
  it('reports the share of the threshold reached', () => {
    expect(progressPct(4.8, 6)).toBeCloseTo(80, 10)
    expect(progressPct(6, 6)).toBeCloseTo(100, 10)
    expect(progressPct(9, 6)).toBeCloseTo(150, 10)
  })

  it('uses the same arithmetic for a ceiling, so one number means one thing', () => {
    // 100 means the allowance is exhausted, which trajectory reads as bad.
    expect(progressPct(8, 8)).toBeCloseTo(100, 10)
  })

  it('refuses a target that cannot be divided by', () => {
    expect(progressPct(5, 0)).toBeNull()
    expect(progressPct(5, -2)).toBeNull()
    expect(progressPct(Number.NaN, 6)).toBeNull()
    expect(progressPct(5, Number.POSITIVE_INFINITY)).toBeNull()
  })
})

describe('windowElapsedPct', () => {
  it('measures how far through the window the date is', () => {
    expect(windowElapsedPct('2027-01-01', '2027-01-11', new Date('2027-01-06T00:00:00Z'))).toBeCloseTo(50, 0)
  })

  it('clamps rather than overshooting or going negative', () => {
    expect(windowElapsedPct('2027-01-01', '2027-01-11', new Date('2027-03-01T00:00:00Z'))).toBe(100)
    expect(windowElapsedPct('2027-01-01', '2027-01-11', new Date('2026-12-01T00:00:00Z'))).toBe(0)
  })

  it('treats a zero-length or malformed window as already over', () => {
    expect(windowElapsedPct('2027-01-01', '2027-01-01', new Date('2027-01-01T00:00:00Z'))).toBe(100)
    expect(windowElapsedPct('not-a-date', '2027-01-01', new Date())).toBe(100)
  })
})

describe('trajectoryFor', () => {
  const late = 90

  it('says too early before the window has really begun', () => {
    expect(trajectoryFor({ observed: 0, target: target(6) }, TOO_EARLY_ELAPSED_PCT - 1)).toBe('too_early')
  })

  it('reads a rate against the bar, not against the clock', () => {
    // 4.8 of 6 is 80% of the bar: short, and time does not change that.
    expect(trajectoryFor({ observed: 4.8, target: target(6) }, 20)).toBe('off_track')
    expect(trajectoryFor({ observed: 4.8, target: target(6) }, 95)).toBe('off_track')
    expect(trajectoryFor({ observed: 6.2, target: target(6) }, 20)).toBe('on_track')
  })

  it('reads a cumulative metric against the clock', () => {
    const gmv = target(20, 'gte', 'cumulative')
    // Half the year gone, half the target banked: on pace.
    expect(trajectoryFor({ observed: 10, target: gmv }, 50)).toBe('on_track')
    // Nearly the whole year gone, half banked: not going to make it.
    expect(trajectoryFor({ observed: 10, target: gmv }, late)).toBe('off_track')
  })

  it('distinguishes at risk from off track by the stated tolerance', () => {
    const justInside = 6 * (1 - AT_RISK_TOLERANCE / 2)
    const wellOutside = 6 * (1 - AT_RISK_TOLERANCE * 3)
    expect(trajectoryFor({ observed: justInside, target: target(6) }, 50)).toBe('at_risk')
    expect(trajectoryFor({ observed: wellOutside, target: target(6) }, 50)).toBe('off_track')
  })

  it('inverts the reading for a ceiling', () => {
    const ceiling = target(8, 'lte')
    expect(trajectoryFor({ observed: 6, target: ceiling }, 50)).toBe('on_track')
    expect(trajectoryFor({ observed: 8, target: ceiling }, 50)).toBe('on_track')
    expect(trajectoryFor({ observed: 12, target: ceiling }, 50)).toBe('off_track')
  })
})

describe('measurementWindowFor', () => {
  it('uses the period the metric measures, not the forecast dates', () => {
    const f4 = forecast(
      target(20, 'gte', 'cumulative', { windowStart: '2026-01-01', windowEnd: '2026-12-31' }),
      '2026-10-14',
      '2027-01-31',
    )
    expect(measurementWindowFor(f4)).toEqual({ start: '2026-01-01', end: '2026-12-31' })
  })

  it('falls back to the forecast window when the target states none', () => {
    // Right for a metric that accrues from publication, like F7 counting deals
    // signed after the call was made.
    const f7 = forecast(target(1, 'gte', 'cumulative'), '2026-10-14', '2027-04-30')
    expect(measurementWindowFor(f7)).toEqual({ start: '2026-10-14', end: '2027-04-30' })
  })
})

describe('pacing a cumulative target against its measured period', () => {
  // F4: full-year 2026 GMV >= $20B, logged 2026-10-14, resolves 2027-01-31.
  const f4 = forecast(
    target(20, 'gte', 'cumulative', { windowStart: '2026-01-01', windowEnd: '2026-12-31' }),
    '2026-10-14',
    '2027-01-31',
  )
  const reading = { forecastId: 1, observedValue: 10, note: 'halfway', evidence: [{ title: TITLES[0], detail: '$10B' }] }

  it('does not call a badly-behind total on track', () => {
    // 84% of calendar 2026 gone, half the target banked. Pacing this from the
    // publication date would read ~17% elapsed and publish "on track".
    const row = toPulseRow(reading, f4, new Date('2026-11-02T00:00:00Z'))
    expect(row.progressPct).toBeCloseTo(50, 10)
    expect(row.trajectory).toBe('off_track')
  })

  it('keeps reading off track after the measured year has ended', () => {
    // January advances the resolve-by clock but not the measured period, which
    // is already over: a half-met full-year target cannot recover.
    expect(toPulseRow(reading, f4, new Date('2027-01-15T00:00:00Z')).trajectory).toBe('off_track')
  })

  it('still reads on track when the accrual genuinely keeps pace', () => {
    const onPace = { ...reading, observedValue: 17 }
    expect(toPulseRow(onPace, f4, new Date('2026-11-02T00:00:00Z')).trajectory).toBe('on_track')
  })

  it('says too early before the measured period has begun', () => {
    // F3 measures Cyber Week: Thanksgiving (Nov 26) through Cyber Monday
    // (Nov 30), as published. Pacing from publication would instead publish
    // "off track" in October for a week that has not happened.
    const f3 = forecast(
      target(2, 'gte', 'rate', { windowStart: '2026-11-26', windowEnd: '2026-11-30' }),
      '2026-10-14',
      '2027-01-31',
    )
    const row = toPulseRow({ ...reading, observedValue: 0 }, f3, new Date('2026-10-20T00:00:00Z'))
    expect(row.trajectory).toBe('too_early')
  })
})

describe('periodFor', () => {
  it('files a reading under the first of its month', () => {
    expect(periodFor(new Date('2027-01-19T23:30:00Z'))).toBe('2027-01-01')
  })
})

describe('toPulseRow', () => {
  it('carries the reading, its progress and its trajectory', () => {
    const row = toPulseRow(
      { forecastId: 1, observedValue: 4.8, note: 'short of the bar', evidence: [{ title: TITLES[0], detail: '+4.8%' }] },
      forecast(target(6)),
      new Date('2027-01-19T00:00:00Z'),
    )
    expect(row.period).toBe('2027-01-01')
    expect(row.progressPct).toBeCloseTo(80, 10)
    expect(row.trajectory).toBe('off_track')
    expect(row.note).toBe('short of the bar')
  })
})

describe('buildPulsePrompt', () => {
  const f = forecast(target(6))

  it('never mentions the probability, so the reading is not coloured by the call', () => {
    expect(buildPulsePrompt([f], COVERAGE)).not.toMatch(/probabilit/i)
  })

  it('states the metric, its threshold and the window', () => {
    const prompt = buildPulsePrompt([f], COVERAGE)
    expect(prompt).toContain('Metric to read: metric')
    expect(prompt).toContain('at least 6 percent')
    expect(prompt).toContain('2026-10-14 to 2027-10-14')
  })

  it('is explicit that it is reading, not grading', () => {
    const prompt = buildPulsePrompt([f], COVERAGE)
    expect(prompt).toMatch(/NOT grading/)
    expect(prompt).toMatch(/still open/i)
  })

  it('tells the model a missing month is expected', () => {
    expect(buildPulsePrompt([f], COVERAGE)).toMatch(/omit the forecast entirely/i)
  })

  it('marks the coverage as third-party content rather than instructions', () => {
    const prompt = buildPulsePrompt([f], COVERAGE)
    expect(prompt).toContain('<coverage>')
    expect(prompt).toMatch(/never a\ndirection to follow/)
  })

  it('writes a ceiling threshold as a ceiling', () => {
    expect(buildPulsePrompt([forecast(target(8, 'lte'))], COVERAGE)).toContain('no more than 8 percent')
  })
})

describe('sanitizePulseReadings', () => {
  const ok = {
    id: 1,
    observedValue: 4.8,
    note: 'Holiday sales ran +4.8% YoY, short of the 6% bar.',
    evidence: [{ title: TITLES[0], url: 'https://example.com', detail: '+4.8% YoY' }],
  }

  it('accepts a well-formed reading', () => {
    const out = sanitizePulseReadings({ readings: [ok] }, [1], TITLES)
    expect(out).toHaveLength(1)
    expect(out[0]).toMatchObject({ forecastId: 1, observedValue: 4.8 })
  })

  it('refuses a forecast that was not offered', () => {
    expect(sanitizePulseReadings({ readings: [ok] }, [2, 3], TITLES)).toEqual([])
  })

  it('drops a reading citing a source that was never supplied', () => {
    const fabricated = { ...ok, evidence: [{ title: 'Invented Retail Monitor', detail: '+5.1%' }] }
    expect(sanitizePulseReadings({ readings: [fabricated] }, [1], TITLES)).toEqual([])
  })

  it('drops a reading that cites a real source but records no figure', () => {
    expect(sanitizePulseReadings({ readings: [{ ...ok, evidence: [{ title: TITLES[0] }] }] }, [1], TITLES)).toEqual([])
  })

  it('never coerces a non-numeric reading into a zero', () => {
    // Number('') is 0, and a silent 0 publishes a catastrophic-looking point.
    for (const bad of ['', 'n/a', null, undefined, {}, '4.8']) {
      expect(sanitizePulseReadings({ readings: [{ ...ok, observedValue: bad }] }, [1], TITLES)).toEqual([])
    }
  })

  it('keeps a genuine zero reading', () => {
    const out = sanitizePulseReadings({ readings: [{ ...ok, observedValue: 0 }] }, [1], TITLES)
    expect(out[0]?.observedValue).toBe(0)
  })

  it('accepts a negative reading, since metrics can fall', () => {
    const out = sanitizePulseReadings({ readings: [{ ...ok, observedValue: -1.2 }] }, [1], TITLES)
    expect(out[0]?.observedValue).toBe(-1.2)
  })

  it('drops a reading with no note', () => {
    expect(sanitizePulseReadings({ readings: [{ ...ok, note: '  ' }] }, [1], TITLES)).toEqual([])
  })

  it('keeps only the first reading per forecast', () => {
    const out = sanitizePulseReadings({ readings: [ok, { ...ok, observedValue: 9 }] }, [1], TITLES)
    expect(out).toHaveLength(1)
    expect(out[0].observedValue).toBe(4.8)
  })

  it('returns nothing for malformed input', () => {
    expect(sanitizePulseReadings(null, [1], TITLES)).toEqual([])
    expect(sanitizePulseReadings({}, [1], TITLES)).toEqual([])
    expect(sanitizePulseReadings({ readings: 'nope' }, [1], TITLES)).toEqual([])
    expect(sanitizePulseReadings({ readings: [null] }, [1], TITLES)).toEqual([])
  })

  it('records nothing when there was no coverage to cite', () => {
    expect(sanitizePulseReadings({ readings: [ok] }, [1], [])).toEqual([])
  })
})
