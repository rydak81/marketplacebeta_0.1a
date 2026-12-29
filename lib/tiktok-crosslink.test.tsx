// @vitest-environment jsdom
import React, { act, type ReactElement } from 'react'
import { createRoot } from 'react-dom/client'
import { renderToStaticMarkup } from 'react-dom/server'
import { afterEach, describe, expect, it, vi } from 'vitest'

const analytics = vi.hoisted(() => ({ track: vi.fn() }))
vi.mock('@vercel/analytics', () => ({ track: analytics.track }))
vi.mock('@/components/premium-site-header', () => ({ PremiumSiteHeader: () => null }))
vi.mock('@/components/premium-site-footer', () => ({ PremiumSiteFooter: () => null }))

import FeePage from '@/app/fees/tiktok-shop/fee-change-2026/page'
import ArticlePage from '@/app/intelligence/analysis/[slug]/page'
import { TikTokHighValueClosedNote } from '@/components/tiktok-high-value-closed-note'
import { TIKTOK_HIGH_VALUE_SLUG, tiktokHighValueWindowClosed } from '@/lib/tiktok-high-value-window'
import { newsletterSignupSource } from '@/lib/newsletter-signup'

;(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true

const KEY = 'campaign_kw_tts_fee_change_2026'
const FEE_PATH = '/fees/tiktok-shop/fee-change-2026'
const NOTE = 'The 2.9% high-value window closed'
const html = (el: unknown) => renderToStaticMarkup(el as ReactElement)
const article = async () => ArticlePage({ params: Promise.resolve({ slug: TIKTOK_HIGH_VALUE_SLUG }) })

afterEach(() => {
  vi.useRealTimers()
  vi.clearAllMocks()
  sessionStorage.clear()
  document.body.innerHTML = ''
})

describe('TikTok fee-change crosslinks', () => {
  it('renders the article link and a tracked, allowlisted newsletter CTA', async () => {
    const container = document.createElement('div')
    document.body.appendChild(container)
    const root = createRoot(container)
    await act(async () => { root.render(<FeePage />) })
    expect(container.querySelector(`a[href="/intelligence/analysis/${TIKTOK_HIGH_VALUE_SLUG}"]`)).not.toBeNull()
    const link = container.querySelector<HTMLAnchorElement>(`a[data-cta="brief_signup"][href="/newsletter?source=${KEY}#subscribe"]`)
    expect(link).not.toBeNull()
    link!.addEventListener('click', e => e.preventDefault())
    await act(async () => { link!.dispatchEvent(new MouseEvent('click', { bubbles: true, cancelable: true })) })
    expect(analytics.track).toHaveBeenCalledWith('brief_cta_click', { resource: KEY })
    expect(newsletterSignupSource(`?source=${KEY}`)).toBe(`newsletter_${KEY}`)
    await act(async () => { root.unmount() })
  })

  it('closes only after the published end time, after December 31 in New York', () => {
    expect(tiktokHighValueWindowClosed(new Date('2026-12-31T23:59:59-05:00'))).toBe(false)
    expect(tiktokHighValueWindowClosed(new Date('2027-01-01T00:00:00Z'))).toBe(false)
    expect(tiktokHighValueWindowClosed(new Date('2027-01-01T00:00:00-05:00'))).toBe(false)
    expect(tiktokHighValueWindowClosed(new Date('2026-12-31T23:59:59-08:00'))).toBe(false)
    expect(tiktokHighValueWindowClosed(new Date('2027-01-01T03:00:00-05:00'))).toBe(true)
  })

  it('keeps the article backlink and its existing signup key before and after closing', async () => {
    vi.useFakeTimers()
    for (const [time, closed] of [['2026-12-31T23:59:59-05:00', false], ['2027-01-01T03:00:00-05:00', true]] as const) {
      vi.setSystemTime(new Date(time))
      const out = html(await article())
      expect(out).toContain(`href="${FEE_PATH}"`)
      expect(out).toContain('href="/newsletter?source=campaign_kw_tts_high_value_29#subscribe"')
      expect(out.includes(NOTE)).toBe(closed)
      if (closed) {
        const note = new DOMParser().parseFromString(out, 'text/html').querySelector('aside[aria-label="High-value promotion ended"]')
        expect(note?.querySelector('a')?.getAttribute('href')).toBe(FEE_PATH)
      }
    }
  })

  it('shows the closed note in the browser when the static page was built before closing', async () => {
    vi.useFakeTimers()
    vi.setSystemTime(new Date('2026-12-31T12:00:00-05:00'))
    expect(html(<TikTokHighValueClosedNote initiallyClosed={false} />)).toBe('')
    const container = document.createElement('div')
    document.body.appendChild(container)
    vi.setSystemTime(new Date('2026-12-31T23:59:30-05:00'))
    const root = createRoot(container)
    await act(async () => { root.render(<TikTokHighValueClosedNote initiallyClosed={false} />) })
    expect(container.textContent).not.toContain(NOTE)
    vi.setSystemTime(new Date('2027-01-01T03:00:00-05:00'))
    await act(async () => { vi.advanceTimersByTime(60_000) })
    expect(container.textContent).toContain(NOTE)
    await act(async () => { root.unmount() })
  })
})
