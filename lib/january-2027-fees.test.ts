import { existsSync } from 'node:fs'
import { createElement, type ReactElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it, vi } from 'vitest'
import sitemap from '@/app/sitemap'
import { BRIEF_CTA_KEYS } from '@/lib/brief-cta'
import { newsletterSource } from '@/lib/newsletter-source'
import { buildLlmsTxt } from '@/lib/llms-txt'
import {
  JANUARY_2027_COMPACT_IDS,
  JANUARY_2027_FEES_CTA,
  JANUARY_2027_FEES_DESCRIPTION,
  JANUARY_2027_FEES_H1,
  JANUARY_2027_FEES_PATH,
  JANUARY_2027_FEES_TITLE,
  january2027FeeChanges,
  january2027ThisWeek,
  januaryFeeTableRow,
  januaryFeeTableRows,
  partitionJanuary2027Fees,
  tiktokEndedDecember31,
} from '@/lib/january-2027-fees'
import {
  UPCOMING_FEE_CHANGES,
  UPCOMING_FEES_AS_OF,
  isoDateUTC,
} from '@/lib/upcoming-fees'

vi.mock('@/components/premium-site-header', () => ({ PremiumSiteHeader: () => null }))
vi.mock('@/components/premium-site-footer', () => ({ PremiumSiteFooter: () => null }))
vi.mock('@/lib/supabase/admin', () => ({ createAdminClient: () => { throw new Error('No database in this test') } }))

const SITE = 'https://marketplacebeta.com'
const TOOL_NAMES = [['kee', 'pa'], ['ever', 'bee'], ['supa', 'base']].map(parts => parts.join(''))
const FORBIDDEN = new RegExp(`${TOOL_NAMES.join('|')}|\\bcpi\\b|probabilit|\\bodds\\b|Threecolts|MarginPro|Marketplace Pulse|CedCommerce`, 'i')
const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#x27;')

function figures(text: string): string[] {
  return text.match(/\$\d+(?:,\d{3})*(?:\.\d+)?|\d+(?:\.\d+)?%|\d+ lb|\b28 days\b|\b2\.5 times\b|\b\d{1,2}:\d{2}\b|\b\d+\b/g) ?? []
}

describe('January 2027 fee calendar filter', () => {
  it('takes January 2027 dates and the TikTok Shop December 31 lines from the upcoming calendar', () => {
    const january = january2027FeeChanges()
    const tiktok = tiktokEndedDecember31()
    expect(january.length).toBeGreaterThan(0)
    expect(tiktok.map(entry => entry.id)).toEqual([
      'tiktok-high-value-referral-ends-2026-12-31',
      'tiktok-live-auction-referral-ends-2026-12-31',
    ])
    for (const entry of january) {
      expect(entry.effectiveDate >= '2027-01-01' && entry.effectiveDate <= '2027-01-31', entry.id).toBe(true)
      expect(UPCOMING_FEE_CHANGES).toContainEqual(entry)
    }
    expect(january.some(entry => entry.id === 'fedex-list-rates-2027-01-04')).toBe(true)
    expect(january.some(entry => entry.id === 'etsy-share-and-save-2027-01-04')).toBe(true)
    expect(january.some(entry => entry.id === 'cbp-foreign-ior-2027-01-05')).toBe(true)
    expect(january.some(entry => entry.id === 'amazon-awd-capacity-2027-01-07')).toBe(true)
    expect(january.some(entry => entry.id === 'section-301-exclusions-2027-01-09')).toBe(true)
    expect(january.some(entry => entry.id === 'amazon-peak-ends-2027-01-14')).toBe(true)
    expect(january.some(entry => entry.id.startsWith('amazon-') && entry.effectiveDate === '2027-01-15')).toBe(true)
    expect(january.every(entry => UPCOMING_FEE_CHANGES.some(row => row.id === entry.id && row.change === entry.change))).toBe(true)
  })

  it('moves a January line to recently took effect after its date', () => {
    const january = january2027FeeChanges()
    const onJan4 = partitionJanuary2027Fees(january, '2027-01-04')
    expect(onJan4.upcoming.every(entry => entry.effectiveDate >= '2027-01-04')).toBe(true)
    expect(onJan4.recent).toEqual([])
    const onJan5 = partitionJanuary2027Fees(january, '2027-01-05')
    expect(onJan5.recent.every(entry => entry.effectiveDate < '2027-01-05')).toBe(true)
    expect(onJan5.recent.some(entry => entry.id === 'etsy-share-and-save-2027-01-04')).toBe(true)
    expect(onJan5.upcoming.some(entry => entry.id === 'cbp-foreign-ior-2027-01-05')).toBe(true)
  })

  it('keeps compact table cells under 100 characters and traces figures to the calendar line', () => {
    const rows = januaryFeeTableRows()
    const expectedIds = [...tiktokEndedDecember31(), ...january2027FeeChanges()].map(entry => entry.id)
    expect(rows.map(row => row.id)).toEqual(expectedIds)
    expect(new Set(JANUARY_2027_COMPACT_IDS)).toEqual(new Set(expectedIds))
    for (const entry of [...tiktokEndedDecember31(), ...january2027FeeChanges()]) {
      const row = januaryFeeTableRow(entry)
      for (const cell of [row.date, row.party, row.change, row.whatToDo]) {
        expect(cell.length, `${entry.id}: ${cell}`).toBeLessThan(100)
      }
      expect(row.party).toBe(entry.party)
      expect(row.sourcePath).toBe(entry.sourcePath)
      const sourceBlob = `${entry.change}\n${entry.excerpts.join('\n')}`
      for (const figure of figures(row.change)) expect(sourceBlob, `${entry.id} change ${figure}`).toContain(figure)
      for (const figure of figures(row.whatToDo)) expect(sourceBlob, `${entry.id} whatToDo ${figure}`).toContain(figure)
      expect(row.change).not.toMatch(FORBIDDEN)
      expect(row.whatToDo).not.toMatch(FORBIDDEN)
    }
  })

  it('builds this week only from calendar lines in the next seven days', () => {
    const week = january2027ThisWeek('2026-12-31')
    expect(week.map(entry => entry.id)).toEqual([
      'tiktok-high-value-referral-ends-2026-12-31',
      'tiktok-live-auction-referral-ends-2026-12-31',
      'fedex-list-rates-2027-01-04',
      'fedex-extended-residential-2027-01-04',
      'ups-paper-documents-2027-01-04',
      'etsy-share-and-save-2027-01-04',
      'fedex-remote-zip-fees-2027-01-04',
      'cbp-foreign-ior-2027-01-05',
    ])
    expect(january2027ThisWeek('2027-02-01')).toEqual([])
  })
})

describe('/fees/january-2027 page', () => {
  it('keeps the title and description inside the existing limits and sets the canonical', async () => {
    const { metadata, revalidate } = await import('@/app/fees/january-2027/page')
    expect(JANUARY_2027_FEES_TITLE.length).toBeLessThanOrEqual(60)
    expect(JANUARY_2027_FEES_DESCRIPTION.length).toBeLessThan(155)
    expect(JANUARY_2027_FEES_DESCRIPTION.length).toBeLessThanOrEqual(160)
    expect(metadata.title).toBe(`${JANUARY_2027_FEES_TITLE} | MarketplaceBeta`)
    expect(String(metadata.title).length).toBeLessThanOrEqual(60)
    expect(metadata.openGraph?.images).toEqual([expect.objectContaining({
      url: SITE + '/fees/january-2027-preview.png', width: 1200, height: 630,
    })])
    expect(metadata.twitter?.images).toEqual(metadata.openGraph?.images)
    expect(metadata.description).toBe(JANUARY_2027_FEES_DESCRIPTION)
    expect(metadata.alternates?.canonical).toBe(`${SITE}${JANUARY_2027_FEES_PATH}`)
    expect(revalidate).toBe(86400)
  })

  it('renders the scenario, table, checklist, dated lines, JSON-LD, and the Brief source', async () => {
    const { default: Page } = await import('@/app/fees/january-2027/page')
    const html = renderToStaticMarkup(Page() as ReactElement)
    const builtOn = isoDateUTC()
    const january = january2027FeeChanges()
    const tiktok = tiktokEndedDecember31()
    const { upcoming, recent } = partitionJanuary2027Fees(january, builtOn)
    expect(html).toContain(JANUARY_2027_FEES_H1)
    expect(html).toContain('You sell on more than one marketplace and buy your own labels.')
    for (const file of ['january-2027-calendar.html', 'january-2027-calendar.webp', 'january-2027-preview.png']) {
      expect(existsSync('public/fees/' + file)).toBe(true)
      expect(html).toContain('/fees/' + file)
    }
    expect(html).toContain('Open full calendar')
    expect(html).toContain('Download image')
    expect(html).toContain('20% repricing fee on hold')
    expect(html).not.toContain('20% repricing fee applies')
    expect(html).toContain('Date')
    expect(html).toContain('Marketplace/carrier')
    expect(html).toContain('What to do')
    expect(html).toContain('What to do this week')
    expect(html).toContain('Just ended Dec 31, 2026')
    expect(html).toContain(`dateTime="${UPCOMING_FEES_AS_OF}"`)
    expect(html).toContain('December 24, 2026')
    expect(html).toContain('href="/fees/upcoming"')
    for (const href of ['/fees/amazon', '/fees/walmart', '/fees/ebay', '/fees/etsy', '/fees/tiktok-shop']) {
      expect(html, href).toContain(`href="${href}"`)
    }
    for (const entry of [...tiktok, ...upcoming, ...recent]) {
      expect(html, entry.id).toContain(`id="${entry.id}"`)
      expect(html, entry.id).toContain(`dateTime="${entry.effectiveDate}"`)
      expect(html, entry.id).toContain(esc(entry.change))
      expect(html, entry.id).toContain(`href="${entry.sourcePath}"`)
    }
    expect(html).toContain(`href="/newsletter?source=${JANUARY_2027_FEES_CTA}#subscribe"`)
    expect(JANUARY_2027_FEES_CTA).toBe('campaign_kw_jan_2027_fee_changes')
    expect(newsletterSource(`?source=${JANUARY_2027_FEES_CTA}`)).toBe(`newsletter_${JANUARY_2027_FEES_CTA}`)
    expect(html).not.toContain(BRIEF_CTA_KEYS.feeUpcoming)
    expect(html).not.toMatch(FORBIDDEN)

    const blocks = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].flatMap(match => {
      const parsed = JSON.parse(match[1])
      return Array.isArray(parsed) ? parsed : [parsed]
    })
    const page = blocks.find(block => block['@type'] === 'CollectionPage')
    expect(page.url).toBe(`${SITE}${JANUARY_2027_FEES_PATH}`)
    expect(page.dateModified).toBe(UPCOMING_FEES_AS_OF)
    expect(page.mainEntity['@type']).toBe('ItemList')
    expect(page.mainEntity.itemListElement).toHaveLength(tiktok.length + january.length)
    expect(blocks.some(block => block['@type'] === 'BreadcrumbList')).toBe(true)
  })

  it('is in the sitemap and llms.txt', async () => {
    const urls = (await sitemap()).map(entry => entry.url)
    expect(urls.filter(url => url === `${SITE}${JANUARY_2027_FEES_PATH}`)).toHaveLength(1)
    expect(buildLlmsTxt()).toContain(`${SITE}${JANUARY_2027_FEES_PATH}`)
  })
})
