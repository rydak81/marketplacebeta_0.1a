import type { Metadata } from 'next'
import Link from 'next/link'
import Image from 'next/image'
import { PremiumSiteHeader } from '@/components/premium-site-header'
import { PremiumSiteFooter } from '@/components/premium-site-footer'
import { BriefCta } from '@/components/brief-cta'
import { JsonLd } from '@/components/json-ld'
import { ORGANIZATION_REF, SITE_URL } from '@/lib/site-jsonld'
import { UPCOMING_FEES_AS_OF, UPCOMING_FEES_PATH, isoDateUTC, upcomingFeeSource, type UpcomingFeeChange } from '@/lib/upcoming-fees'
import {
  JANUARY_2027_FEES_CTA,
  JANUARY_2027_FEES_DESCRIPTION,
  JANUARY_2027_FEES_H1,
  JANUARY_2027_FEES_PATH,
  JANUARY_2027_FEES_TITLE,
  january2027FeeChanges,
  january2027ThisWeek,
  januaryFeeTableRow,
  partitionJanuary2027Fees,
  tiktokEndedDecember31,
} from '@/lib/january-2027-fees'

const canonical = `${SITE_URL}${JANUARY_2027_FEES_PATH}`

const calendar = '/fees/january-2027-calendar.html'
const preview = '/fees/january-2027-preview.png'
const shareImage = {
  url: SITE_URL + preview,
  width: 1200,
  height: 630,
  alt: 'January 2027 U.S. seller calendar with FedEx, Amazon FBA and USPS rate changes',
}

// The upcoming and recently-took-effect split uses the generation date.
// Regenerate daily so a January line moves after its effective date without a deploy.
export const revalidate = 86400

export const metadata: Metadata = {
  title: `${JANUARY_2027_FEES_TITLE} | MarketplaceBeta`,
  description: JANUARY_2027_FEES_DESCRIPTION,
  alternates: { canonical },
  openGraph: { title: JANUARY_2027_FEES_TITLE, description: JANUARY_2027_FEES_DESCRIPTION, url: canonical, type: 'website', images: [shareImage] },
  twitter: { card: 'summary_large_image', images: [shareImage], title: JANUARY_2027_FEES_TITLE, description: JANUARY_2027_FEES_DESCRIPTION },
}

const fmt = (iso: string) => new Date(`${iso}T00:00:00Z`).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' })

function ChangeList({ entries }: { entries: UpcomingFeeChange[] }) {
  return (
    <ol className="mt-6 space-y-5">
      {entries.map(entry => {
        const source = upcomingFeeSource(entry)
        return (
          <li key={entry.id} id={entry.id} className="rounded-2xl border border-border bg-card p-6">
            <p className="text-sm font-semibold text-muted-foreground">
              <time dateTime={entry.effectiveDate}>{fmt(entry.effectiveDate)}</time>
              <span> · {entry.party}</span>
            </p>
            <h3 className="mt-2 text-lg font-semibold leading-7">{entry.change}</h3>
            <p className="mt-3 text-sm">
              <Link href={source.href} className="font-medium text-primary underline underline-offset-4">{source.title}</Link>
            </p>
          </li>
        )
      })}
    </ol>
  )
}

export default function January2027FeesPage() {
  const builtOn = isoDateUTC()
  const january = january2027FeeChanges()
  const tiktok = tiktokEndedDecember31()
  const { upcoming, recent } = partitionJanuary2027Fees(january, builtOn)
  const thisWeek = january2027ThisWeek(builtOn)
  const tableEntries = [...tiktok, ...january]
  const listed = [...tiktok, ...upcoming, ...recent]
  const schema = [
    {
      '@context': 'https://schema.org',
      '@type': 'CollectionPage',
      name: JANUARY_2027_FEES_TITLE,
      description: JANUARY_2027_FEES_DESCRIPTION,
      url: canonical,
      dateModified: UPCOMING_FEES_AS_OF,
      image: shareImage.url,
      publisher: ORGANIZATION_REF,
      mainEntity: {
        '@type': 'ItemList',
        itemListElement: listed.map((entry, i) => ({
          '@type': 'ListItem',
          position: i + 1,
          name: `${entry.effectiveDate}: ${entry.party}. ${entry.change}`,
          url: `${SITE_URL}${entry.sourcePath}`,
        })),
      },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
        { '@type': 'ListItem', position: 2, name: 'Fees', item: `${SITE_URL}/fees` },
        { '@type': 'ListItem', position: 3, name: 'January 2027 fee and shipping changes', item: canonical },
      ],
    },
  ]

  return (
    <div className="min-h-screen bg-background">
      <JsonLd data={schema} />
      <PremiumSiteHeader active="fees" backHref="/fees" backLabel="Fees" />
      <main className="mx-auto site-width px-4 py-10 sm:px-6">
        <section className="max-w-3xl">
          <p className="text-xs font-bold uppercase tracking-[.22em] text-blue-700 dark:text-blue-300">January 2027</p>
          <h1 className="mt-4 text-4xl font-bold tracking-tight">{JANUARY_2027_FEES_H1}</h1>
          <p className="mt-4 text-lg leading-8 text-muted-foreground">
            You sell on more than one marketplace and buy your own labels. Use the calendar to spot changes that affect your margins, then check the table for deadlines and sources. For later dates, see the <Link href={UPCOMING_FEES_PATH} className="text-primary underline underline-offset-4">upcoming fee and shipping calendar</Link>.
          </p>
          <p className="mt-3 text-sm text-muted-foreground">Source calendar as of <time dateTime={UPCOMING_FEES_AS_OF}>{fmt(UPCOMING_FEES_AS_OF)}</time>. Graphic updated January 1, 2027.</p>
        </section>

        <section id="seller-calendar" aria-labelledby="seller-calendar-heading" className="mt-7 grid max-w-6xl items-center overflow-hidden rounded-2xl border border-border bg-card md:grid-cols-[1.5fr_1fr]">
          <a href={calendar} className="block focus-visible:outline-4 focus-visible:-outline-offset-4 focus-visible:outline-blue-500">
            <Image src={preview} alt={shareImage.alt} width={1200} height={630} unoptimized className="h-auto w-full" />
          </a>
          <div className="space-y-4 p-5 sm:p-7">
            <h2 id="seller-calendar-heading" className="text-2xl font-bold tracking-tight">January seller calendar</h2>
            <p className="text-base leading-6 text-muted-foreground">
              Save the 10 key dates, from TikTok Shop’s December 31 fee changes through Walmart’s January 31 incentives deadline.
            </p>
            <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
              <a href={calendar} className="rounded-lg bg-blue-700 px-4 py-3 text-sm font-semibold text-white hover:bg-blue-800">
                Open full calendar
              </a>
              <a href="/fees/january-2027-calendar.webp" download className="text-sm font-semibold underline underline-offset-4">
                Download image (WebP)
              </a>
            </div>
          </div>
        </section>

        <aside aria-label="December 31 updates" className="mt-5 max-w-4xl text-sm leading-6 text-muted-foreground">
          <strong className="text-foreground">December 31 updates.</strong>{' '}
          <a className="underline underline-offset-4" href="https://postalpro.usps.com/resources/industryoutreach/alert_and_notices">USPS</a> put the 20% repricing fee on hold.{' '}
          <a className="underline underline-offset-4" href="https://content.govdelivery.com/bulletins/gd/USDHSCBP-4382a78">U.S. Customs</a> requires importer status starting January 5, with warnings for certain CTPAT checks through May 5.
        </aside>

        <section id="january-table" aria-labelledby="january-table-heading" className="mt-10">
          <h2 id="january-table-heading" className="text-2xl font-bold">January 2027 dates at a glance</h2>
          <p className="mt-2 text-sm text-muted-foreground">Each Change cell is a short form of the dated line below. Open the source page for the full wording.</p>
          <div className="mt-4 overflow-x-auto">
            <table className="w-full min-w-[720px] text-left text-sm">
              <thead className="border-b border-border text-xs uppercase tracking-wider text-muted-foreground">
                <tr>
                  <th className="py-2 pr-4">Date</th>
                  <th className="py-2 pr-4">Marketplace/carrier</th>
                  <th className="py-2 pr-4">Change</th>
                  <th className="py-2">What to do</th>
                </tr>
              </thead>
              <tbody>
                {tableEntries.map(entry => {
                  const row = januaryFeeTableRow(entry)
                  return (
                    <tr key={entry.id} className="border-b border-border last:border-0 align-top">
                      <td className="py-2 pr-4 whitespace-nowrap"><time dateTime={entry.effectiveDate}>{row.date}</time></td>
                      <td className="py-2 pr-4 font-medium">{row.party}</td>
                      <td className="py-2 pr-4">
                        <Link href={row.sourcePath} className="text-primary underline underline-offset-4">{row.change}</Link>
                      </td>
                      <td className="py-2">{row.whatToDo}</td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        </section>

        <section id="this-week" aria-labelledby="this-week-heading" className="mt-12">
          <h2 id="this-week-heading" className="text-2xl font-bold">What to do this week</h2>
          <p className="mt-2 text-sm text-muted-foreground">Lines whose date falls on or after <time dateTime={builtOn}>{fmt(builtOn)}</time> and within the next six days. Each item is the dated calendar line.</p>
          {thisWeek.length > 0 ? (
            <ul className="mt-4 list-disc space-y-3 pl-5">
              {thisWeek.map(entry => {
                const source = upcomingFeeSource(entry)
                const row = januaryFeeTableRow(entry)
                return (
                  <li key={entry.id}>
                    <span className="font-medium">{fmt(entry.effectiveDate)} · {entry.party}.</span>{' '}
                    {row.whatToDo}{' '}
                    <Link href={source.href} className="font-medium text-primary underline underline-offset-4">{source.title}</Link>
                  </li>
                )
              })}
            </ul>
          ) : (
            <p className="mt-4 text-muted-foreground">No listed January 2027 line on this calendar falls in the next seven days from the generation date.</p>
          )}
        </section>

        <section id="ended-dec-31" aria-labelledby="ended-dec-31-heading" className="mt-12">
          <h2 id="ended-dec-31-heading" className="text-2xl font-bold">Just ended Dec 31, 2026</h2>
          <p className="mt-2 text-sm text-muted-foreground">TikTok Shop referral cuts whose published end date is December 31, 2026.</p>
          <ChangeList entries={tiktok} />
        </section>

        <section id="upcoming" aria-labelledby="upcoming-heading" className="mt-12">
          <h2 id="upcoming-heading" className="text-2xl font-bold">Upcoming in January 2027</h2>
          <p className="mt-2 text-sm text-muted-foreground">Soonest first. Dates on or after <time dateTime={builtOn}>{fmt(builtOn)}</time>.</p>
          {upcoming.length > 0 ? <ChangeList entries={upcoming} /> : <p className="mt-4 text-muted-foreground">No listed January 2027 change is still ahead of the generation date.</p>}
        </section>

        {recent.length > 0 && (
          <section id="recent" aria-labelledby="recent-heading" className="mt-12">
            <h2 id="recent-heading" className="text-2xl font-bold">Recently took effect</h2>
            <p className="mt-2 text-sm text-muted-foreground">These January 2027 effective dates are before <time dateTime={builtOn}>{fmt(builtOn)}</time>. Newest first.</p>
            <ChangeList entries={recent} />
          </section>
        )}

        <section id="fee-tables" aria-labelledby="fee-tables-heading" className="mt-12">
          <h2 id="fee-tables-heading" className="text-2xl font-bold">Fee tables by marketplace</h2>
          <ul className="mt-4 space-y-3">
            <li><Link href="/fees/amazon" className="font-medium text-primary underline underline-offset-4">Amazon</Link></li>
            <li><Link href="/fees/walmart" className="font-medium text-primary underline underline-offset-4">Walmart</Link></li>
            <li><Link href="/fees/ebay" className="font-medium text-primary underline underline-offset-4">eBay</Link></li>
            <li><Link href="/fees/etsy" className="font-medium text-primary underline underline-offset-4">Etsy</Link></li>
            <li><Link href="/fees/tiktok-shop" className="font-medium text-primary underline underline-offset-4">TikTok Shop</Link></li>
          </ul>
        </section>

        <section id="related" aria-labelledby="related-heading" className="mt-12">
          <h2 id="related-heading" className="text-2xl font-bold">Related</h2>
          <ul className="mt-4 space-y-3">
            <li><Link href={UPCOMING_FEES_PATH} className="font-medium text-primary underline underline-offset-4">Upcoming fee and shipping calendar</Link></li>
            <li><Link href="/fees" className="font-medium text-primary underline underline-offset-4">Marketplace fees by category</Link></li>
            <li><Link href="/fees/changelog" className="font-medium text-primary underline underline-offset-4">Fee change log</Link></li>
          </ul>
        </section>

        <BriefCta source={JANUARY_2027_FEES_CTA} heading="Get the next fee or shipping change in the Daily Brief" body="The free Daily Marketplace Brief flags fee and shipping changes across Amazon, Walmart, TikTok Shop, eBay, Etsy, and the parcel carriers, with the effective date and the source page." />
      </main>
      <PremiumSiteFooter />
    </div>
  )
}
