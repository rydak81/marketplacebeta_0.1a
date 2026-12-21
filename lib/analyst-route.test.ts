import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { AIBudgetExceededError } from '@/lib/ai-client'

const mocks = vi.hoisted(() => ({ client: vi.fn(), ai: vi.fn() }))
vi.mock('@/lib/supabase/admin', () => ({ createAdminClient: mocks.client, hasAdminConfig: () => true }))
vi.mock('@/lib/ai-client', async (orig) => ({ ...(await orig<typeof import('@/lib/ai-client')>()), callAIForJSON: mocks.ai }))
import { GET } from '../app/api/intel/analyst/route'

const forecast = { id: 1, statement: 'Fees rise', confirming_indicators: 'c', invalidating_indicators: 'i', resolve_by: '2027-01-31', outcome: null, outcome_notes: null, indicator_signal: null }
const released: string[] = []
const writes: string[] = []

function client() {
  return {
    from: (table: string) => {
      let op = 'select'
      const q: any = {
        select: () => q, order: () => q, limit: () => q, is: () => q, gte: () => q, lte: () => q, neq: () => q, lt: () => q,
        eq: (_col: string, value: string) => { if (op === 'delete') released.push(`${table}:${value}`); return q },
        insert: () => { op = 'insert'; writes.push(`${table}:insert`); return q },
        update: () => { op = 'update'; writes.push(`${table}:update`); return q },
        delete: () => { op = 'delete'; return q },
        single: async () => ({ data: { id: 'run_1' }, error: null }),
        maybeSingle: async () => ({ data: null, error: null }),
        then: (resolve: any) => Promise.resolve({ data: table === 'intel_forecasts' ? [forecast] : [], error: null }).then(resolve),
      }
      return q
    },
  }
}

const request = () => new Request('http://test.invalid/api/intel/analyst', { headers: { authorization: 'Bearer test-only' } })

describe('analyst cron when the AI call is refused', () => {
  let errorLog: ReturnType<typeof vi.spyOn>
  beforeEach(() => {
    vi.stubEnv('CRON_SECRET', 'test-only')
    mocks.client.mockReturnValue(client())
    mocks.ai.mockReset()
    released.length = 0
    writes.length = 0
    errorLog = vi.spyOn(console, 'error').mockImplementation(() => {})
  })
  afterEach(() => { vi.unstubAllEnvs(); vi.restoreAllMocks() })

  it('names an exhausted AI budget, releases the claim and publishes nothing', async () => {
    mocks.ai.mockRejectedValue(new AIBudgetExceededError(402, '{"error":{"type":"quota_for_entity_exceeded"}}'))

    const res = await GET(request())
    const body = await res.json()

    expect(mocks.ai).toHaveBeenCalledTimes(1)
    expect(res.status).toBe(503)
    expect(body.error).toBe('ai_budget_exceeded')
    expect(body).not.toHaveProperty('details')
    expect(released).toEqual(['intel_analyst_runs:run_1'])
    // The claim insert is the only write: no assessment, memory or indicator read is stored.
    expect(writes).toEqual(['intel_analyst_runs:insert'])
    expect(errorLog.mock.calls.some((c) => String(c[0]).startsWith('Analyst run blocked: AI budget exceeded'))).toBe(true)
  })

  it('reports any other AI failure as a generic failed run, as before', async () => {
    mocks.ai.mockRejectedValue(new Error('AI API 500: upstream error'))

    const res = await GET(request())
    const body = await res.json()

    expect(mocks.ai).toHaveBeenCalledTimes(1)
    expect(res.status).toBe(500)
    expect(body).toEqual({ error: 'Analyst run failed', details: 'Error: AI API 500: upstream error' })
    expect(released).toEqual(['intel_analyst_runs:run_1'])
  })
})
