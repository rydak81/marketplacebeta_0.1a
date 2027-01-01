import { describe, expect, it } from 'vitest'
import {
  buildResolutionPrompt,
  dueForResolution,
  sanitizeResolutions,
  type ResolvableForecast,
} from '@/lib/forecast-resolution'

const f = (
  id: number,
  resolveBy: string | null,
  outcome: string | null = null,
): ResolvableForecast => ({
  id,
  statement: `statement ${id}`,
  confirmingIndicators: `confirms ${id}`,
  invalidatingIndicators: `invalidates ${id}`,
  resolveBy,
  outcome,
})

const JAN_1 = new Date('2027-01-01T00:00:00Z')

describe('dueForResolution', () => {
  it('includes a forecast on its resolve-by date, since the window covers that day', () => {
    expect(dueForResolution([f(1, '2027-01-01')], JAN_1).map(x => x.id)).toEqual([1])
  })

  it('excludes a forecast whose window is still open', () => {
    expect(dueForResolution([f(5, '2027-06-30')], JAN_1)).toEqual([])
  })

  it('never re-grades a forecast that already has an outcome', () => {
    expect(dueForResolution([f(1, '2026-12-01', 'correct')], JAN_1)).toEqual([])
    expect(dueForResolution([f(2, '2026-12-01', 'incorrect')], JAN_1)).toEqual([])
    expect(dueForResolution([f(3, '2026-12-01', 'unresolvable')], JAN_1)).toEqual([])
  })

  it('treats a forecast with no resolve-by date as never due', () => {
    expect(dueForResolution([f(9, null)], JAN_1)).toEqual([])
  })

  it('selects exactly the holiday cohort from the live Edition 1 dates', () => {
    const ledger = [
      f(1, '2027-01-31'), f(2, '2027-01-31'), f(3, '2027-01-31'), f(4, '2027-01-31'),
      f(5, '2027-04-30'), f(6, '2027-06-30'),
    ]
    // On Jan 1 none are due yet; the holiday four come due on the 31st.
    expect(dueForResolution(ledger, JAN_1)).toEqual([])
    expect(dueForResolution(ledger, new Date('2027-01-31T00:00:00Z')).map(x => x.id))
      .toEqual([1, 2, 3, 4])
  })
})

describe('buildResolutionPrompt', () => {
  it('never mentions the probability, so the grade cannot bend toward the claim', () => {
    const prompt = buildResolutionPrompt([f(1, '2027-01-31')], JAN_1)
    expect(prompt).not.toMatch(/probabilit/i)
  })

  it('carries the statement, both indicator sets and the resolve-by date', () => {
    const prompt = buildResolutionPrompt([f(1, '2027-01-31')], JAN_1)
    expect(prompt).toContain('Forecast 1:')
    expect(prompt).toContain('statement 1')
    expect(prompt).toContain('confirms 1')
    expect(prompt).toContain('invalidates 1')
    expect(prompt).toContain('2027-01-31')
  })

  it('tells the agent to omit a forecast it cannot evidence rather than guess', () => {
    expect(buildResolutionPrompt([f(1, '2027-01-31')], JAN_1)).toMatch(/omit that forecast/i)
  })

  it('distinguishes unresolvable from simply wrong', () => {
    expect(buildResolutionPrompt([f(1, '2027-01-31')], JAN_1))
      .toMatch(/Do NOT use this for a forecast that simply turned out wrong/i)
  })
})

describe('sanitizeResolutions', () => {
  const ok = {
    id: 1,
    outcome: 'incorrect',
    notes: 'Adobe reported +4.8% YoY, short of the 6% threshold.',
    evidence: [{ title: 'Adobe Digital Economy Index', url: 'https://example.com', detail: '+4.8% YoY' }],
  }

  it('accepts a well-formed grade for a due forecast', () => {
    const out = sanitizeResolutions({ resolutions: [ok] }, [1])
    expect(out).toHaveLength(1)
    expect(out[0]).toMatchObject({ id: 1, outcome: 'incorrect' })
    expect(out[0].evidence[0].detail).toBe('+4.8% YoY')
  })

  it('refuses to close a forecast that is not due', () => {
    expect(sanitizeResolutions({ resolutions: [ok] }, [2, 3])).toEqual([])
  })

  it('drops a grade with no evidence rather than persisting it', () => {
    expect(sanitizeResolutions({ resolutions: [{ ...ok, evidence: [] }] }, [1])).toEqual([])
    expect(sanitizeResolutions({ resolutions: [{ ...ok, evidence: undefined }] }, [1])).toEqual([])
    // Evidence whose only entry has no title is no evidence at all.
    expect(sanitizeResolutions({ resolutions: [{ ...ok, evidence: [{ detail: 'x' }] }] }, [1])).toEqual([])
  })

  it('drops a grade with no reasoning', () => {
    expect(sanitizeResolutions({ resolutions: [{ ...ok, notes: '   ' }] }, [1])).toEqual([])
  })

  it('drops an outcome outside the ledger enum instead of defaulting it', () => {
    expect(sanitizeResolutions({ resolutions: [{ ...ok, outcome: 'mostly_right' }] }, [1])).toEqual([])
    expect(sanitizeResolutions({ resolutions: [{ ...ok, outcome: undefined }] }, [1])).toEqual([])
  })

  it('accepts every grade the ledger allows', () => {
    for (const outcome of ['correct', 'partially_correct', 'incorrect', 'unresolvable']) {
      const out = sanitizeResolutions({ resolutions: [{ ...ok, outcome }] }, [1])
      expect(out[0]?.outcome).toBe(outcome)
    }
  })

  it('keeps only the first grade when a response contradicts itself', () => {
    const out = sanitizeResolutions({ resolutions: [ok, { ...ok, outcome: 'correct' }] }, [1])
    expect(out).toHaveLength(1)
    expect(out[0].outcome).toBe('incorrect')
  })

  it('bounds list and field sizes', () => {
    const many = Array.from({ length: 30 }, (_, i) => ({ ...ok, id: i + 1 }))
    expect(sanitizeResolutions({ resolutions: many }, many.map(m => m.id))).toHaveLength(12)

    const long = sanitizeResolutions(
      {
        resolutions: [{
          ...ok,
          notes: 'x'.repeat(5000),
          evidence: Array.from({ length: 20 }, () => ({ title: 'y'.repeat(500) })),
        }],
      },
      [1],
    )
    expect(long[0].notes).toHaveLength(2000)
    expect(long[0].evidence).toHaveLength(6)
    expect(long[0].evidence[0].title).toHaveLength(240)
  })

  it('returns nothing for malformed input', () => {
    expect(sanitizeResolutions(null, [1])).toEqual([])
    expect(sanitizeResolutions({}, [1])).toEqual([])
    expect(sanitizeResolutions({ resolutions: 'nope' }, [1])).toEqual([])
    expect(sanitizeResolutions({ resolutions: [null] }, [1])).toEqual([])
  })
})
