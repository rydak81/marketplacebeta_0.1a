import { describe, expect, it } from 'vitest'
import {
  buildResolutionPrompt,
  coverageQueryFor,
  dueForResolution,
  interleaveByRank,
  sanitizeResolutions,
  type ResolvableForecast,
  type ResolutionSource,
} from '@/lib/forecast-resolution'
import { FORECASTS } from '@/lib/forecasts'

/** The coverage offered to the grader; only these titles may be cited. */
const COVERAGE: ResolutionSource[] = [
  {
    title: 'Adobe Digital Economy Index',
    sourceName: 'Adobe',
    publishedAt: '2027-01-05T00:00:00Z',
    summary: 'US online holiday sales rose 4.8% YoY.',
  },
  {
    title: 'Parcel rates climb again',
    sourceName: 'Supply Chain Dive',
    publishedAt: '2027-01-03T00:00:00Z',
    summary: 'Average parcel cost per package up 8.4% in Q4.',
  },
]

const TITLES = COVERAGE.map(c => c.title)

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
    const prompt = buildResolutionPrompt([f(1, '2027-01-31')], COVERAGE, JAN_1)
    expect(prompt).not.toMatch(/probabilit/i)
  })

  it('carries the statement, both indicator sets and the resolve-by date', () => {
    const prompt = buildResolutionPrompt([f(1, '2027-01-31')], COVERAGE, JAN_1)
    expect(prompt).toContain('Forecast 1:')
    expect(prompt).toContain('statement 1')
    expect(prompt).toContain('confirms 1')
    expect(prompt).toContain('invalidates 1')
    expect(prompt).toContain('2027-01-31')
  })

  it('tells the agent to omit a forecast it cannot evidence rather than guess', () => {
    expect(buildResolutionPrompt([f(1, '2027-01-31')], COVERAGE, JAN_1)).toMatch(/omit that forecast/i)
  })

  it('distinguishes unresolvable from simply wrong', () => {
    expect(buildResolutionPrompt([f(1, '2027-01-31')], COVERAGE, JAN_1))
      .toMatch(/Do NOT use this for a forecast that simply turned out wrong/i)
  })

  it('supplies the coverage the grade has to be drawn from', () => {
    const prompt = buildResolutionPrompt([f(1, '2027-01-31')], COVERAGE, JAN_1)
    for (const c of COVERAGE) {
      expect(prompt).toContain(c.title)
      expect(prompt).toContain(c.summary!)
    }
    expect(prompt).toMatch(/only sources you may cite/i)
  })

  it('marks the coverage as third-party content rather than instructions', () => {
    // Titles and summaries come from RSS feeds, so they are attacker-reachable
    // text inside a prompt that decides published grades.
    const prompt = buildResolutionPrompt([f(1, '2027-01-31')], COVERAGE, JAN_1)
    expect(prompt).toContain('<coverage>')
    expect(prompt).toContain('</coverage>')
    expect(prompt).toMatch(/never a direction to\nfollow/)
  })

  it('says so plainly when there is nothing to cite', () => {
    const prompt = buildResolutionPrompt([f(1, '2027-01-31')], [], JAN_1)
    expect(prompt).toContain('(none)')
  })
})

describe('coverageQueryFor', () => {
  const live = (statement: string, confirming: string): ResolvableForecast => ({
    id: 5, statement, confirmingIndicators: confirming,
    invalidatingIndicators: null, resolveBy: '2027-04-30', outcome: null,
  })

  it('OR-joins terms, since ANDing a whole sentence would match nothing', () => {
    const q = coverageQueryFor(live('Amazon raises net cost via surcharge layering', 'Seller Central fee notice'))
    expect(q).toContain(' OR ')
    expect(q.split(' OR ')).toContain('surcharge')
    // The indicators name the source a grade would rest on, so they matter most.
    expect(q.split(' OR ')).toContain('seller')
    expect(q.split(' OR ')).toContain('notice')
  })

  it('drops filler words that would match most of the archive', () => {
    const terms = coverageQueryFor(live('Growth contains more than that within a year', 'data updates expected')).split(' OR ')
    for (const dead of ['contains', 'more', 'than', 'that', 'within', 'year', 'data', 'updates', 'expected']) {
      expect(terms).not.toContain(dead)
    }
  })

  it('never repeats a term and stays bounded', () => {
    const q = coverageQueryFor(live('Adobe Adobe Adobe holiday holiday telemetry', 'Adobe holiday telemetry'))
    expect(q).toBe('adobe OR holiday OR telemetry')
  })

  it('returns an empty query rather than one that matches everything', () => {
    // An empty string tells the caller to skip the targeted search; a bare
    // wildcard would pull the whole archive in as citable evidence.
    expect(coverageQueryFor(live('a of in to', ''))).toBe('')
  })

  it('finds the fee notice that settles F5, the case a rolling window stranded', () => {
    const f5 = FORECASTS.find(f => f.id === 'F5')!
    const terms = coverageQueryFor({
      id: 5, statement: f5.statement, confirmingIndicators: f5.indicators,
      invalidatingIndicators: null, resolveBy: f5.resolveBy, outcome: null,
    }).split(' OR ')
    // F5 resolves 2027-04-30 but is settled by a Dec–Jan Seller Central fee
    // notice, so these are the terms that have to reach back that far.
    expect(terms).toContain('amazon')
    expect(terms).toContain('referral')
    expect(terms).toContain('surcharge')
  })

  it('builds a usable query for every live Edition 1 forecast', () => {
    for (const forecast of FORECASTS) {
      const q = coverageQueryFor({
        id: Number(forecast.id.slice(1)),
        statement: forecast.statement,
        confirmingIndicators: forecast.indicators,
        invalidatingIndicators: null,
        resolveBy: forecast.resolveBy,
        outcome: null,
      })
      expect(q.length).toBeGreaterThan(0)
      expect(q.split(' OR ').length).toBeLessThanOrEqual(12)
    }
  })
})

describe('interleaveByRank', () => {
  it('takes every list’s best candidate before any list’s second', () => {
    expect(interleaveByRank([['a1', 'a2'], ['b1', 'b2'], ['c1']])).toEqual(['a1', 'b1', 'c1', 'a2', 'b2'])
  })

  it('spreads the context cap across the cohort instead of truncating the tail', () => {
    // The real shape: 12 due forecasts, 6 candidates each, capped at 80 after
    // the recent slice. Concatenating would give the last forecasts nothing.
    const lists = Array.from({ length: 12 }, (_, f) => Array.from({ length: 6 }, (_, r) => `f${f}r${r}`))
    const capped = interleaveByRank(lists).slice(0, 40)
    for (let f = 0; f < 12; f++) {
      expect(capped).toContain(`f${f}r0`)
    }
  })

  it('handles empty and ragged input', () => {
    expect(interleaveByRank([])).toEqual([])
    expect(interleaveByRank([[], []])).toEqual([])
    expect(interleaveByRank([[], ['b1'], []])).toEqual(['b1'])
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
    const out = sanitizeResolutions({ resolutions: [ok] }, [1], TITLES)
    expect(out).toHaveLength(1)
    expect(out[0]).toMatchObject({ id: 1, outcome: 'incorrect' })
    expect(out[0].evidence[0].detail).toBe('+4.8% YoY')
  })

  it('refuses to close a forecast that is not due', () => {
    expect(sanitizeResolutions({ resolutions: [ok] }, [2, 3], TITLES)).toEqual([])
  })

  it('drops a grade with no evidence rather than persisting it', () => {
    expect(sanitizeResolutions({ resolutions: [{ ...ok, evidence: [] }] }, [1], TITLES)).toEqual([])
    expect(sanitizeResolutions({ resolutions: [{ ...ok, evidence: undefined }] }, [1], TITLES)).toEqual([])
    // Evidence whose only entry has no title is no evidence at all.
    expect(sanitizeResolutions({ resolutions: [{ ...ok, evidence: [{ detail: 'x' }] }] }, [1], TITLES)).toEqual([])
  })

  it('rejects a grade whose evidence cites a source that was never supplied', () => {
    // The core protection: without this, a model given no retrieval can invent
    // a plausible publication and figure that satisfies every other rule here,
    // and it gets published as a cited grade.
    const fabricated = {
      ...ok,
      evidence: [{ title: 'Mastercard SpendingPulse December 2026', detail: '+5.1% YoY' }],
    }
    expect(sanitizeResolutions({ resolutions: [fabricated] }, [1], TITLES)).toEqual([])
  })

  it('keeps only the cited sources that were actually supplied', () => {
    const mixed = {
      ...ok,
      evidence: [
        { title: 'Invented Retail Monitor', detail: 'made up' },
        { title: TITLES[0], detail: '+4.8% YoY' },
      ],
    }
    const out = sanitizeResolutions({ resolutions: [mixed] }, [1], TITLES)
    expect(out).toHaveLength(1)
    expect(out[0].evidence.map(e => e.title)).toEqual([TITLES[0]])
  })

  it('rejects a grade that cites a real source but records no settling figure', () => {
    // A verified title says an article was read, not what in it settled the
    // forecast; the audit row is only checkable if the figure is in it.
    const noFigure = { ...ok, evidence: [{ title: TITLES[0] }] }
    expect(sanitizeResolutions({ resolutions: [noFigure] }, [1], TITLES)).toEqual([])
  })

  it('accepts bare corroborating citations alongside one that carries the figure', () => {
    const mixed = {
      ...ok,
      evidence: [{ title: TITLES[0], detail: '+4.8% YoY' }, { title: TITLES[1] }],
    }
    const out = sanitizeResolutions({ resolutions: [mixed] }, [1], TITLES)
    expect(out).toHaveLength(1)
    expect(out[0].evidence).toHaveLength(2)
  })

  it('grades nothing when no coverage was available to cite', () => {
    expect(sanitizeResolutions({ resolutions: [ok] }, [1], [])).toEqual([])
  })

  it('drops a grade with no reasoning', () => {
    expect(sanitizeResolutions({ resolutions: [{ ...ok, notes: '   ' }] }, [1], TITLES)).toEqual([])
  })

  it('drops an outcome outside the ledger enum instead of defaulting it', () => {
    expect(sanitizeResolutions({ resolutions: [{ ...ok, outcome: 'mostly_right' }] }, [1], TITLES)).toEqual([])
    expect(sanitizeResolutions({ resolutions: [{ ...ok, outcome: undefined }] }, [1], TITLES)).toEqual([])
  })

  it('accepts every grade the ledger allows', () => {
    for (const outcome of ['correct', 'partially_correct', 'incorrect', 'unresolvable']) {
      const out = sanitizeResolutions({ resolutions: [{ ...ok, outcome }] }, [1], TITLES)
      expect(out[0]?.outcome).toBe(outcome)
    }
  })

  it('keeps only the first grade when a response contradicts itself', () => {
    const out = sanitizeResolutions({ resolutions: [ok, { ...ok, outcome: 'correct' }] }, [1], TITLES)
    expect(out).toHaveLength(1)
    expect(out[0].outcome).toBe('incorrect')
  })

  it('bounds list and field sizes', () => {
    const many = Array.from({ length: 30 }, (_, i) => ({ ...ok, id: i + 1 }))
    expect(sanitizeResolutions({ resolutions: many }, many.map(m => m.id), TITLES)).toHaveLength(12)

    // Evidence is capped at 6 entries and notes at 2000 chars. Every entry
    // cites a real supplied title, since an uncitable one is dropped outright.
    const long = sanitizeResolutions(
      {
        resolutions: [{
          ...ok,
          notes: 'x'.repeat(5000),
          evidence: Array.from({ length: 20 }, () => ({ title: TITLES[0], detail: '+4.8% YoY' })),
        }],
      },
      [1],
      TITLES,
    )
    expect(long[0].notes).toHaveLength(2000)
    expect(long[0].evidence).toHaveLength(6)
  })

  it('truncates an over-long source title on both sides so it still matches', () => {
    // Truncating only the citation would break the comparison and silently
    // reject a grade whose evidence was in fact real.
    const longTitle = 'z'.repeat(500)
    const out = sanitizeResolutions(
      { resolutions: [{ ...ok, evidence: [{ title: longTitle, detail: '+4.8% YoY' }] }] },
      [1],
      [longTitle],
    )
    expect(out).toHaveLength(1)
    expect(out[0].evidence[0].title).toHaveLength(240)
  })

  it('returns nothing for malformed input', () => {
    expect(sanitizeResolutions(null, [1], TITLES)).toEqual([])
    expect(sanitizeResolutions({}, [1], TITLES)).toEqual([])
    expect(sanitizeResolutions({ resolutions: 'nope' }, [1], TITLES)).toEqual([])
    expect(sanitizeResolutions({ resolutions: [null] }, [1], TITLES)).toEqual([])
  })
})
