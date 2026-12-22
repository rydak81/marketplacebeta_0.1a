import { describe, expect, it } from 'vitest'
import {
  listMarketplaces,
  getFeeSchedule,
  estimateFees,
  getAnalysisIndex,
  getAnalysisArticle,
  searchNews,
  getAnalystLog,
  NEWS_SEARCH_MAX,
  ANALYSIS_BODY_MAX,
  type NewsDb,
} from '@/lib/mcp-tools'
import { ANALYSIS_ARTICLES } from '@/lib/analysis'
import { MARKETPLACES, computeFeeBreakdown, getMarketplace, getCategory } from '@/lib/marketplace-fees'

describe('marketplace tools', () => {
  it('lists every tracked marketplace with its verification date', () => {
    const rows = listMarketplaces()
    expect(rows.map((r) => r.slug).sort()).toEqual(MARKETPLACES.map((m) => m.slug).sort())
    for (const row of rows) expect(row.feesVerified).toMatch(/^\d{4}-\d{2}-\d{2}$/)
  })

  it('serves a fee schedule and filters to one category', () => {
    const all = getFeeSchedule('amazon')
    expect('error' in all).toBe(false)
    if ('error' in all) return
    expect(all.categories.length).toBeGreaterThan(10)
    const one = getFeeSchedule('amazon', all.categories[0].slug)
    if ('error' in one) throw new Error(one.error)
    expect(one.categories).toHaveLength(1)
  })

  it('rejects unknown marketplaces and categories with a pointer, not a throw', () => {
    expect(getFeeSchedule('alibaba')).toHaveProperty('error')
    expect(getFeeSchedule('amazon', 'no-such-category')).toHaveProperty('error')
    expect(estimateFees({ marketplace: 'alibaba', category: 'x', salePrice: 10 })).toHaveProperty('error')
  })

  it('estimate_fees matches the site calculator engine exactly', () => {
    const marketplace = getMarketplace('amazon')!
    const category = getCategory('amazon', marketplace.categories[0].slug)!
    const expected = computeFeeBreakdown({ salePrice: 49.99, unitCost: 12, marketplace, category })
    const got = estimateFees({ marketplace: 'amazon', category: category.slug, salePrice: 49.99, unitCost: 12 })
    if ('error' in got) throw new Error(String(got.error))
    expect(got.totalFees).toBe(expected.totalFees)
    expect(got.netProceeds).toBe(expected.netProceeds)
    expect(got.profit).toBe(expected.profit)
  })

  it('bounds salePrice', () => {
    expect(estimateFees({ marketplace: 'amazon', category: MARKETPLACES[0].categories[0].slug, salePrice: -5 })).toHaveProperty('error')
    expect(estimateFees({ marketplace: 'amazon', category: MARKETPLACES[0].categories[0].slug, salePrice: 1e7 })).toHaveProperty('error')
  })
})

describe('analysis tools', () => {
  it('indexes at most 50 articles with fixed fields', () => {
    const index = getAnalysisIndex()
    expect(index.length).toBeLessThanOrEqual(50)
    expect(index.length).toBeGreaterThan(0)
    for (const row of index) {
      const allowed = ['slug', 'headline', 'publishedOn', 'dek', 'takeaway', 'forecastIds']
      if (row.slug === 'open-commerce-intelligence-benchmark') {
        allowed.push('study', 'version', 'copyright_holder', 'copyright_notice', 'date', 'license',
          'license_url', 'study_url', 'attribution', 'license_scope', 'date_basis', 'dataset_url')
        expect(row).toMatchObject({ study: 'MB-XM-001', license: 'CC-BY-4.0',
          study_url: `https://marketplacebeta.com/intelligence/analysis/${row.slug}` })
      }
      expect(Object.keys(row).every(k => allowed.includes(k))).toBe(true)
    }
  })

  it('preserves the benchmark lookup and returns its canonical URL', () => {
    const article = getAnalysisArticle('opening-commerce-intelligence-benchmark')
    expect(article).toEqual(getAnalysisArticle('open-commerce-intelligence-benchmark'))
    expect(article).toMatchObject({ study: 'MB-XM-001', license: 'CC-BY-4.0',
      url: 'https://marketplacebeta.com/intelligence/analysis/open-commerce-intelligence-benchmark' })
  })

  it('serves one article with a capped body and its sources', () => {
    const a = getAnalysisArticle(ANALYSIS_ARTICLES[0].slug)
    if ('error' in a) throw new Error(String(a.error))
    expect(a.body.length).toBeLessThanOrEqual(ANALYSIS_BODY_MAX)
    expect(a.body).toContain('##')
    expect(a.sources.length).toBeGreaterThan(0)
    expect(a.url).toContain(`/intelligence/analysis/${a.slug}`)
    expect(getAnalysisArticle('no-such-slug')).toHaveProperty('error')
  })
})

describe('archive search', () => {
  const capture: { pattern?: string; limit?: number } = {}
  const fakeDb = (rows: Record<string, unknown>[]): NewsDb => ({
    from: () => ({
      select: () => ({
        eq: () => ({
          ilike: (_col: string, pattern: string) => {
            capture.pattern = pattern
            return {
              order: () => ({
                limit: (n: number) => {
                  capture.limit = n
                  return Promise.resolve({ data: rows, error: null })
                },
              }),
            }
          },
        }),
      }),
    }),
  })

  it('caps the limit, fixes the fields and trims the summary', async () => {
    const rows = [{ title: 'Amazon fee change', source_name: 'Src', published_at: '2026-12-01', category: 'fees', ai_summary: 'x'.repeat(900), summary: '' }]
    const out = await searchNews(fakeDb(rows), 'amazon fees', 99)
    if ('error' in out) throw new Error(String(out.error))
    expect(capture.limit).toBe(NEWS_SEARCH_MAX)
    expect(out.matches[0].summary).toHaveLength(500)
    expect(Object.keys(out.matches[0]).sort()).toEqual(['category', 'publishedAt', 'source', 'summary', 'title'])
  })

  it('escapes ILIKE wildcards so a caller cannot widen the match', async () => {
    await searchNews(fakeDb([]), '100% _fee\\ hike')
    expect(capture.pattern).toBe('%100\\% \\_fee\\\\ hike%')
  })

  it('rejects queries that are too short to mean anything', async () => {
    expect(await searchNews(fakeDb([]), ' a ')).toHaveProperty('error')
  })
})

describe('pressure index caching', () => {
  it('serves from cache inside the TTL and reloads after it', async () => {
    const { getPressureIndex, PRESSURE_CACHE_TTL_MS } = await import('@/lib/mcp-tools')
    let loads = 0
    const load = async () => {
      loads++
      return []
    }
    const t0 = Date.parse('2026-12-14T12:00:00Z')
    const first = await getPressureIndex({ now: t0, load })
    const second = await getPressureIndex({ now: t0 + PRESSURE_CACHE_TTL_MS - 1, load })
    expect(loads).toBe(1)
    expect(second).toBe(first)
    await getPressureIndex({ now: t0 + PRESSURE_CACHE_TTL_MS + 1, load })
    expect(loads).toBe(2)
  })
})

describe('analyst log tool', () => {
  const run = {
    runDate: '2026-10-23',
    assessment: 'Walmart marketplace growth and parcel automation led the coverage.',
    watchlist: [{ item: 'OTIF fines', why: 'Supplier chargebacks are rising.' }],
    articlesConsidered: 13,
    memoryWritten: 2,
  }

  it('marks a run that is weeks old as stale and says so in plain words', async () => {
    const out = await getAnalystLog(async () => run, new Date('2026-12-21T15:51:00Z'))
    expect(out).toEqual({
      ...run,
      asOf: '2026-12-21',
      ageDays: 59,
      stale: true,
      notice: 'No analyst run has completed since 2026-10-23 (59 days before 2026-12-21). This is the most recent published record, not an assessment of current coverage.',
    })
  })

  it('returns a current run with its age and no notice', async () => {
    const out = await getAnalystLog(async () => ({ ...run, runDate: '2026-12-20' }), new Date('2026-12-21T08:00:00Z'))
    expect(out).toMatchObject({ runDate: '2026-12-20', asOf: '2026-12-21', ageDays: 1, stale: false })
    expect(out).not.toHaveProperty('notice')
  })

  it('reports the log as unavailable when no completed run can be read', async () => {
    expect(await getAnalystLog(async () => null)).toEqual({ error: 'The analyst log is not available right now.' })
  })
})
