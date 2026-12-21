import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { NextRequest } from 'next/server'
import { AIBudgetExceededError } from '@/lib/ai-client'

const mocks = vi.hoisted(() => ({ client: vi.fn(), classify: vi.fn() }))
vi.mock('@supabase/supabase-js', () => ({ createClient: mocks.client }))
vi.mock('@/lib/news-classification', async (orig) => ({
  ...(await orig<typeof import('@/lib/news-classification')>()),
  classifyArticle: mocks.classify,
  evaluateOperatorValue: (_row: unknown, c: unknown) => c,
}))
vi.mock('@/lib/article-image-generation', () => ({ generateAndStoreArticleImage: vi.fn(async () => null) }))
vi.mock('@/lib/article-images', () => ({ isGoodArticleImage: () => true }))
import { POST } from '../app/api/news/classify/route'

const classification = {
  aiSummary: 'Fees changed.', ourTake: 'Check margins.', keyTakeaways: ['Check fees'], bottomLine: 'Review fees.',
  whatThisMeans: null, keyStat: null, category: 'profitability', platforms: ['amazon'], audience: ['sellers'],
  impactLevel: 'high', relevanceScore: 0.8, relevant: true, rejectionReason: null, unsplashQuery: '',
}

/** Rows awaiting classification, plus one already-classified row that only needs non-model work. */
let pending: any[] = []
const updates: string[] = []

function client() {
  return {
    from: (table: string) => {
      const calls: string[] = []
      let updating = false
      const q: any = {
        select: () => q, limit: () => q, order: () => q, or: () => { calls.push('or'); return q },
        is: () => { calls.push('is'); return q }, not: () => { calls.push('not'); return q },
        delete: () => q, insert: () => q,
        update: () => { updating = true; return q },
        eq: (_col: string, value: string) => { if (updating && table === 'articles') updates.push(value); else calls.push('eq'); return q },
        then: (resolve: any) => {
          // Only the first query (brand-new articles: a single .is filter) returns rows.
          const isBrandNew = table === 'articles' && !updating && calls.join() === 'is'
          return Promise.resolve({ data: isBrandNew ? pending.map((r) => ({ ...r })) : [], error: null }).then(resolve)
        },
      }
      return q
    },
  }
}

const article = (id: string, extra: Record<string, unknown> = {}) => ({
  id, title: id, summary: 's', ai_summary: null, our_take: null, image_url: 'https://cdn.test.invalid/a.jpg', ...extra,
})
const request = () => new NextRequest('http://test.invalid/api/news/classify', { method: 'POST', headers: { authorization: 'Bearer test-only' } })
const budgetRefusal = () => new AIBudgetExceededError(402, '{"error":{"type":"quota_for_entity_exceeded"}}')

describe('classify cron when the AI budget is exhausted', () => {
  let errorLog: ReturnType<typeof vi.spyOn>
  beforeEach(() => {
    vi.stubEnv('AI_GATEWAY_API_KEY', 'test-only')
    vi.stubEnv('CRON_SECRET', 'test-only')
    vi.stubEnv('NEXT_PUBLIC_SUPABASE_URL', 'http://db.test.invalid')
    vi.stubEnv('SUPABASE_SERVICE_ROLE_KEY', 'test-only')
    mocks.client.mockReturnValue(client())
    mocks.classify.mockReset()
    updates.length = 0
    errorLog = vi.spyOn(console, 'error').mockImplementation(() => {})
    vi.spyOn(console, 'log').mockImplementation(() => {})
  })
  afterEach(() => { vi.unstubAllEnvs(); vi.restoreAllMocks() })

  it('stops after the first batch, reports the outage as a failure and logs it once', async () => {
    pending = Array.from({ length: 12 }, (_, i) => article(`art_${String(i).padStart(2, '0')}`))
    mocks.classify.mockRejectedValue(budgetRefusal())

    const res = await POST(request())
    const body = await res.json()

    expect(res.status).toBe(503)
    expect(body).toMatchObject({ success: false, error: 'ai_budget_exceeded', classifiedCount: 0, totalProcessed: 12, skippedForAIBudget: 12 })
    expect(body.errors).toBeUndefined()
    // One batch of five reaches the provider; the other seven are not sent into the same refusal.
    expect(mocks.classify).toHaveBeenCalledTimes(5)
    expect(updates).toEqual([])
    const budgetLogs = errorLog.mock.calls.filter((c) => String(c[0]).includes('AI budget exceeded'))
    expect(budgetLogs).toHaveLength(1)
    expect(errorLog.mock.calls.some((c) => String(c[0]).includes('Error for article'))).toBe(false)
  })

  it('still does work that needs no model call while reporting the outage', async () => {
    pending = [
      ...Array.from({ length: 5 }, (_, i) => article(`art_0${i}`)),
      article('art_done', { ai_summary: 'Already summarised.', our_take: 'Already analysed.' }),
    ]
    mocks.classify.mockRejectedValue(budgetRefusal())

    const res = await POST(request())
    const body = await res.json()

    expect(res.status).toBe(503)
    expect(body).toMatchObject({ error: 'ai_budget_exceeded', skippedForAIBudget: 5 })
    expect(updates).toEqual(['art_done'])
  })

  it('keeps an ordinary per-article failure non-fatal, as before', async () => {
    pending = [article('art_ok'), article('art_bad')]
    mocks.classify.mockImplementation(async (a: any) => {
      if (a.id === 'art_bad') throw new Error('AI API 500: upstream error')
      return classification
    })

    const res = await POST(request())
    const body = await res.json()

    expect(res.status).toBe(200)
    expect(body).toMatchObject({ success: true, classifiedCount: 1 })
    expect(body.errors).toEqual([{ articleId: 'art_bad', error: 'AI API 500: upstream error' }])
    expect(body).not.toHaveProperty('skippedForAIBudget')
    expect(updates).toContain('art_ok')
  })
})
