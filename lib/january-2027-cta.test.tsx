// @vitest-environment jsdom
import React, { act, type ReactElement } from 'react'
import { createRoot } from 'react-dom/client'
import { renderToStaticMarkup } from 'react-dom/server'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { newsletterSignupSource } from '@/lib/newsletter-signup'
import { JANUARY_2027_FEES_CTA } from '@/lib/january-2027-fees'

const analytics = vi.hoisted(() => ({ track: vi.fn() }))
vi.mock('@vercel/analytics', () => ({ track: analytics.track }))
vi.mock('@/components/premium-site-header', () => ({ PremiumSiteHeader: () => null }))
vi.mock('@/components/premium-site-footer', () => ({ PremiumSiteFooter: () => null }))

;(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true

afterEach(() => {
  vi.clearAllMocks()
  sessionStorage.clear()
  document.body.innerHTML = ''
})

describe('/fees/january-2027 Daily Brief CTA', () => {
  it('tracks brief_cta_click with campaign_kw_jan_2027_fee_changes and keeps that key for newsletter_signup', async () => {
    const { default: Page } = await import('@/app/fees/january-2027/page')
    const html = renderToStaticMarkup(Page() as ReactElement)
    expect(html).toContain(`href="/newsletter?source=${JANUARY_2027_FEES_CTA}#subscribe"`)

    const container = document.createElement('div')
    document.body.appendChild(container)
    const root = createRoot(container)
    await act(async () => { root.render(<Page />) })
    const link = container.querySelector<HTMLAnchorElement>(`a[data-cta="brief_signup"][href="/newsletter?source=${JANUARY_2027_FEES_CTA}#subscribe"]`)
    expect(link).not.toBeNull()
    link!.addEventListener('click', event => event.preventDefault())
    await act(async () => { link!.dispatchEvent(new MouseEvent('click', { bubbles: true, cancelable: true })) })
    expect(analytics.track).toHaveBeenCalledWith('brief_cta_click', { resource: JANUARY_2027_FEES_CTA })
    expect(newsletterSignupSource(`?source=${JANUARY_2027_FEES_CTA}`)).toBe(`newsletter_${JANUARY_2027_FEES_CTA}`)
    await act(async () => { root.unmount() })
  })
})
