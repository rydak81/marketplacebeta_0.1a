// @vitest-environment jsdom
import React, { act, type ReactElement } from 'react'
import { createRoot } from 'react-dom/client'
import { renderToStaticMarkup } from 'react-dom/server'
import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { HomepageJanuary2027Callout } from '@/components/homepage-january-2027-callout'
import { JANUARY_2027_FEES_CTA, JANUARY_2027_FEES_PATH } from '@/lib/january-2027-fees'
import {
  JANUARY_2027_HOMEPAGE_CALLOUT_BODY,
  JANUARY_2027_HOMEPAGE_CALLOUT_LINK_LABEL,
  JANUARY_2027_HOMEPAGE_CALLOUT_THROUGH,
  JANUARY_2027_HOMEPAGE_CALLOUT_TITLE,
  JANUARY_2027_HOMEPAGE_EXPIRED_HREF,
  JANUARY_2027_HOMEPAGE_EXPIRED_LABEL,
  january2027HomepageCalloutVisible,
} from '@/lib/january-2027-homepage-callout'
import { newsletterSignupSource } from '@/lib/newsletter-signup'
import { UPCOMING_FEES_PATH } from '@/lib/upcoming-fees'

const analytics = vi.hoisted(() => ({ track: vi.fn() }))
vi.mock('@vercel/analytics', () => ({ track: analytics.track }))

;(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true

const TOOL_NAMES = [['kee', 'pa'], ['ever', 'bee'], ['supa', 'base']].map(parts => parts.join(''))
const FORBIDDEN = new RegExp(`${TOOL_NAMES.join('|')}|\\bcpi\\b|probabilit|\\bodds\\b|Threecolts|MarginPro|Marketplace Pulse|CedCommerce`, 'i')
const html = (el: unknown) => renderToStaticMarkup(el as ReactElement)

/** 2027-01-31 23:59 America/New_York (EST, UTC-5). */
const LAST_MINUTE = new Date('2027-02-01T04:59:00Z')
/** 2027-01-31 22:30 America/New_York, already February 1 in UTC. */
const STILL_JAN_31 = new Date('2027-02-01T03:30:00Z')
/** 2027-02-01 00:00 America/New_York. */
const NEXT_DAY = new Date('2027-02-01T05:00:00Z')

afterEach(() => {
  vi.useRealTimers()
  vi.clearAllMocks()
  sessionStorage.clear()
  document.body.innerHTML = ''
})

describe('January 2027 homepage callout window', () => {
  it('stays visible through 23:59 ET on January 31, 2027', () => {
    expect(JANUARY_2027_HOMEPAGE_CALLOUT_THROUGH).toBe('2027-01-31')
    expect(january2027HomepageCalloutVisible(new Date('2027-01-01T15:00:00Z'))).toBe(true)
    expect(january2027HomepageCalloutVisible(STILL_JAN_31)).toBe(true)
    expect(january2027HomepageCalloutVisible(LAST_MINUTE)).toBe(true)
    expect(january2027HomepageCalloutVisible(new Date('2027-01-31T23:59:00-05:00'))).toBe(true)
  })

  it('closes at 2027-02-01 00:00 America/New_York', () => {
    expect(january2027HomepageCalloutVisible(NEXT_DAY)).toBe(false)
    expect(january2027HomepageCalloutVisible(new Date('2027-02-01T15:00:00Z'))).toBe(false)
  })
})

describe('January 2027 homepage callout', () => {
  it('links to /fees/january-2027 and uses the existing campaign key while the window is open', () => {
    const out = html(<HomepageJanuary2027Callout initiallyVisible />)
    expect(out).toContain(JANUARY_2027_HOMEPAGE_CALLOUT_TITLE)
    expect(out).toContain(JANUARY_2027_HOMEPAGE_CALLOUT_BODY)
    expect(out).toContain(`href="${JANUARY_2027_FEES_PATH}"`)
    expect(out).toContain(JANUARY_2027_HOMEPAGE_CALLOUT_LINK_LABEL)
    expect(out).toContain(`href="/newsletter?source=${JANUARY_2027_FEES_CTA}#subscribe"`)
    expect(JANUARY_2027_FEES_CTA).toBe('campaign_kw_jan_2027_fee_changes')
    expect(out).not.toContain(JANUARY_2027_HOMEPAGE_EXPIRED_LABEL)
    expect(out).not.toMatch(FORBIDDEN)
    expect(out).not.toMatch(/\$\d|\d+(?:\.\d+)?%/)
  })

  it('switches to the upcoming calendar link after the January window', () => {
    const out = html(<HomepageJanuary2027Callout initiallyVisible={false} />)
    expect(JANUARY_2027_HOMEPAGE_EXPIRED_HREF).toBe(UPCOMING_FEES_PATH)
    expect(out).toContain(`href="${UPCOMING_FEES_PATH}"`)
    expect(out).toContain(JANUARY_2027_HOMEPAGE_EXPIRED_LABEL)
    expect(out).not.toContain(`href="${JANUARY_2027_FEES_PATH}"`)
    expect(out).not.toContain(JANUARY_2027_FEES_CTA)
    expect(out).not.toContain(JANUARY_2027_HOMEPAGE_CALLOUT_TITLE)
    expect(out).not.toMatch(FORBIDDEN)
  })

  it('tracks brief_cta_click with campaign_kw_jan_2027_fee_changes', async () => {
    const container = document.createElement('div')
    document.body.appendChild(container)
    const root = createRoot(container)
    await act(async () => { root.render(<HomepageJanuary2027Callout initiallyVisible />) })
    const link = container.querySelector<HTMLAnchorElement>(`a[data-cta="brief_signup"][href="/newsletter?source=${JANUARY_2027_FEES_CTA}#subscribe"]`)
    expect(link).not.toBeNull()
    link!.addEventListener('click', event => event.preventDefault())
    await act(async () => { link!.dispatchEvent(new MouseEvent('click', { bubbles: true, cancelable: true })) })
    expect(analytics.track).toHaveBeenCalledWith('brief_cta_click', { resource: JANUARY_2027_FEES_CTA })
    expect(newsletterSignupSource(`?source=${JANUARY_2027_FEES_CTA}`)).toBe(`newsletter_${JANUARY_2027_FEES_CTA}`)
    await act(async () => { root.unmount() })
  })

  it('switches in the browser when a cached homepage was rendered before the window closed', async () => {
    vi.useFakeTimers()
    vi.setSystemTime(LAST_MINUTE)
    expect(html(<HomepageJanuary2027Callout initiallyVisible />)).toContain(`href="${JANUARY_2027_FEES_PATH}"`)
    const container = document.createElement('div')
    document.body.appendChild(container)
    const root = createRoot(container)
    await act(async () => { root.render(<HomepageJanuary2027Callout initiallyVisible />) })
    expect(container.innerHTML).toContain(`href="${JANUARY_2027_FEES_PATH}"`)
    vi.setSystemTime(NEXT_DAY)
    await act(async () => { vi.advanceTimersByTime(60_000) })
    expect(container.innerHTML).toContain(`href="${UPCOMING_FEES_PATH}"`)
    expect(container.innerHTML).toContain(JANUARY_2027_HOMEPAGE_EXPIRED_LABEL)
    expect(container.innerHTML).not.toContain(`href="${JANUARY_2027_FEES_PATH}"`)
    await act(async () => { root.unmount() })
  })

  it('is rendered on the server homepage above the latest analysis section', () => {
    const page = readFileSync(join(process.cwd(), 'app/page.tsx'), 'utf8')
    const home = readFileSync(join(process.cwd(), 'components/home-page-client.tsx'), 'utf8')
    expect(page).toContain('january2027HomepageCalloutVisible()')
    expect(page).toContain('<HomepageJanuary2027Callout')
    expect(page).toContain('januaryCallout=')
    expect(home).toContain('{januaryCallout}')
    expect(home.indexOf('{januaryCallout}')).toBeLessThan(home.indexOf('<HomepageLatestAnalysis'))
    expect(home.indexOf('<HomepageLatestAnalysis')).toBeLessThan(home.indexOf('<HomepageEditions'))
  })
})
