import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { AIBudgetExceededError, callAI, callAIForJSON, isAIBudgetExceeded } from '@/lib/ai-client'

const respond = (status: number, body: unknown) =>
  new Response(typeof body === 'string' ? body : JSON.stringify(body), { status })

describe('AI client budget refusals', () => {
  const fetchMock = vi.fn()
  beforeEach(() => {
    vi.stubEnv('AI_GATEWAY_API_KEY', 'test-only')
    vi.stubGlobal('fetch', fetchMock)
    fetchMock.mockReset()
  })
  afterEach(() => { vi.unstubAllEnvs(); vi.unstubAllGlobals() })

  it('raises a typed error when the gateway reports the key budget is exceeded', async () => {
    fetchMock.mockResolvedValue(respond(402, { error: { message: 'API key budget exceeded.', type: 'quota_for_entity_exceeded' } }))
    const error = await callAI({ prompt: 'p' }).catch((e) => e)
    expect(error).toBeInstanceOf(AIBudgetExceededError)
    expect(isAIBudgetExceeded(error)).toBe(true)
    expect(error.status).toBe(402)
    // The message keeps the existing "AI API <status>: <body>" shape that the logs already use.
    expect(error.message).toMatch(/^AI API 402: /)
  })

  it('recognises the refusal by its type even on another status, and through the JSON helper', async () => {
    fetchMock.mockResolvedValue(respond(429, { error: { type: 'quota_for_entity_exceeded' } }))
    expect(isAIBudgetExceeded(await callAIForJSON({ prompt: 'p' }).catch((e) => e))).toBe(true)
  })

  it('recognises a direct-provider low credit balance', async () => {
    vi.stubEnv('AI_GATEWAY_API_KEY', '')
    vi.stubEnv('ANTHROPIC_API_KEY', 'test-only')
    fetchMock.mockResolvedValue(respond(400, { error: { type: 'invalid_request_error', message: 'Your credit balance is too low to access the API.' } }))
    expect(isAIBudgetExceeded(await callAI({ prompt: 'p' }).catch((e) => e))).toBe(true)
  })

  it('leaves every other failure as an ordinary error', async () => {
    for (const [status, body] of [[500, 'upstream error'], [429, { error: { type: 'rate_limit_error' } }], [401, 'bad key']] as const) {
      fetchMock.mockResolvedValue(respond(status, body))
      const error = await callAI({ prompt: 'p' }).catch((e) => e)
      expect(error).toBeInstanceOf(Error)
      expect(isAIBudgetExceeded(error)).toBe(false)
      expect(error.message).toContain(`AI API ${status}`)
    }
  })

  it('still returns the model text on success', async () => {
    fetchMock.mockResolvedValue(respond(200, { content: [{ text: '```json\n{"ok":true}\n```' }] }))
    expect((await callAIForJSON<{ ok: boolean }>({ prompt: 'p' })).data).toEqual({ ok: true })
  })
})
