/**
 * January 2027 seller view of the same dated lines as /fees/upcoming.
 *
 * Every visible line is an UPCOMING_FEE_CHANGES row: January 2027 effective
 * dates, plus the two TikTok Shop items that end December 31, 2026. Compact
 * table cells are shortened from that row's change text. Nothing here adds a
 * figure, date, or party that the calendar row does not already carry.
 */
import {
  UPCOMING_FEE_CHANGES,
  isoDateUTC,
  upcomingFeeSource,
  type UpcomingFeeChange,
} from '@/lib/upcoming-fees'

export const JANUARY_2027_FEES_PATH = '/fees/january-2027'
export const JANUARY_2027_FEES_H1 =
  'January 2027 marketplace fee and shipping changes: what sellers need to do'
/** Fits the 60-character document-title limit used on the fee calendar. */
export const JANUARY_2027_FEES_TITLE = 'January 2027 Marketplace Fee Changes'
export const JANUARY_2027_FEES_DESCRIPTION =
  'January 2027 fee and shipping dates for FedEx, UPS, Etsy, Amazon, USPS, CBP and Walmart, each linked to its source page.'
export const JANUARY_2027_FEES_CTA = 'campaign_kw_jan_2027_fee_changes'
export const JANUARY_2027_START = '2027-01-01'
export const JANUARY_2027_END = '2027-01-31'
export const TIKTOK_ENDED_ON = '2026-12-31'

export interface JanuaryFeeTableRow {
  id: string
  date: string
  party: string
  change: string
  whatToDo: string
  sourcePath: string
}

/** Short table copy, keyed by UPCOMING_FEE_CHANGES id. Cells stay under 100 characters. */
const COMPACT: Record<string, { change: string; whatToDo: string }> = {
  'tiktok-high-value-referral-ends-2026-12-31': {
    change: '2.9% high-value referral tier ends; 5% or 6% applies up to each threshold.',
    whatToDo: 'Check the Dec 31 end time and the 5% or 6% rate on the source page.',
  },
  'tiktok-live-auction-referral-ends-2026-12-31': {
    change: 'Reduced LIVE Auction referral fee ends at 23:59 PT.',
    whatToDo: 'Check the 4% and 3% auction rates on the source page.',
  },
  'fedex-list-rates-2027-01-04': {
    change: 'List rates up an average 5.9%; residential and area charges rise.',
    whatToDo: 'Check the $6.95 to $7.35 and $6.60 to $7.00 amounts on the source page.',
  },
  'fedex-extended-residential-2027-01-04': {
    change: 'Extended residential charge goes from $8.80 to $9.60.',
    whatToDo: 'Check the $8.80 to $9.60 extended residential charge on the source page.',
  },
  'ups-paper-documents-2027-01-04': {
    change: 'Paper Air documents $5 per package; paper 3 Day Select and Ground $10.',
    whatToDo: 'Check the $5 and $10 paper-document surcharges on the source page.',
  },
  'etsy-share-and-save-2027-01-04': {
    change: 'Share & Save 6.5% holiday refund ends; the standard refund is then 4%.',
    whatToDo: 'Note the 9:00 AM Eastern Time end and the 4% refund on the source page.',
  },
  'fedex-remote-zip-fees-2027-01-04': {
    change: 'More than 2,500 ZIP codes move to remote; fee rises from $8.80 to $17.75.',
    whatToDo: 'Check the $8.80 to $17.75 remote residential fee on the source page.',
  },
  'cbp-foreign-ior-2027-01-05': {
    change: 'A foreign importer of record that is not CTPAT validated must use a CTPAT broker.',
    whatToDo: 'Read the foreign importer of record rule on the source page.',
  },
  'amazon-awd-capacity-2027-01-07': {
    change: 'Amazon enforces maximum AWD capacity; over-capacity shipments cannot be created.',
    whatToDo: 'Review AWD allocations on the source page before creating a shipment.',
  },
  'section-301-exclusions-2027-01-09': {
    change: 'All 178 China Section 301 product exclusions run through 11:59 p.m. eastern time.',
    whatToDo: 'Check the January 9 exclusion end time on the source page.',
  },
  'amazon-peak-ends-2027-01-14': {
    change: 'Holiday peak FBA and Multi-Channel Fulfillment fees run through this date.',
    whatToDo: 'Check the holiday peak FBA end date on the source page.',
  },
  'amazon-fba-average-2027-01-15': {
    change: 'FBA fulfillment fees rise $0.19 per unit on average, about 0.8% of selling price.',
    whatToDo: 'Check the $0.19 average FBA change on the source page.',
  },
  'amazon-fba-standard-size-2027-01-15': {
    change: 'Standard-size FBA fees change by price band, before the 3.5% surcharge.',
    whatToDo: 'Check the standard-size FBA amounts on the source page.',
  },
  'amazon-buy-x-get-y-2027-01-15': {
    change: 'Buy X, Get Y promotions carry a $5 upfront fee plus a 2% variable fee.',
    whatToDo: 'Check the $5 plus 2% promotion fees on the source page.',
  },
  'amazon-low-price-rate-2027-01-15': {
    change: 'Low-price FBA rate ends in named categories; those items use the $10 to $50 rate.',
    whatToDo: 'Check which categories lose the low-price FBA rate on the source page.',
  },
  'amazon-inbound-regions-2027-01-15': {
    change: 'Central inbound region merges into East, leaving two inbound regions instead of three.',
    whatToDo: 'Check the inbound-region merge on the source page.',
  },
  'amazon-mcf-buy-with-prime-2027-01-15': {
    change: 'MCF standard shipping and Buy with Prime fees rise 3.5% on average.',
    whatToDo: 'Check the 3.5% MCF and Buy with Prime change on the source page.',
  },
  'amazon-size-tiers-2027-01-15': {
    change: 'Small and Large Bulky split into four size tiers; Extra-large into six.',
    whatToDo: 'Check the new size tiers on the source page.',
  },
  'amazon-returns-apparel-2027-01-15': {
    change: 'Returns processing fees move to the new size tiers for apparel and shoes.',
    whatToDo: 'Check the apparel and shoes returns-fee date on the source page.',
  },
  'ups-demand-surcharge-last-day-2027-01-16': {
    change: 'Last day of the UPS residential peak demand surcharge; Ground is $0.50 through then.',
    whatToDo: 'Check the $0.50 UPS residential surcharge end date on the source page.',
  },
  'usps-filed-changes-2027-01-17': {
    change: '11% fuel surcharge, 5.9% base prices, 20% repricing fee; still subject to PRC review.',
    whatToDo: 'Check the USPS filing and the PRC-review caveat on the source page.',
  },
  'usps-international-prices-2027-01-17': {
    change: 'International prices rise 7.9% on average; still subject to PRC review.',
    whatToDo: 'Check the 7.9% international USPS change on the source page.',
  },
  'fedex-demand-surcharge-last-day-2027-01-17': {
    change: 'Last day of the FedEx residential peak demand surcharge; residential is $0.50.',
    whatToDo: 'Check the $0.50 FedEx residential surcharge end date on the source page.',
  },
  'fedex-paper-fees-2027-01-18': {
    change: 'Non-electronic trade documents $25 per shipment; manual paper air waybills $5.',
    whatToDo: 'Check the $25 and $5 paper-document fees on the source page.',
  },
  'fedex-additional-handling-2027-01-18': {
    change: 'Minimum billable weight for dimensional handling rises from 40 to 50 pounds.',
    whatToDo: 'Check the 40 to 50 pound handling change on the source page.',
  },
  'cbp-entry-type-13-2027-01-20': {
    change: 'Compliance date for mail-entry rules that send covered parcels to Entry Type 13.',
    whatToDo: 'Read the Entry Type 13 compliance date on the source page.',
  },
  'walmart-customer-favorites-2027-01-31': {
    change: 'Customer Favorites discounts run 90 days or until this date; 25% or 100% off referral fees.',
    whatToDo: 'Check the January 31 Customer Favorites end date on the source page.',
  },
  'walmart-new-seller-savings-2027-01-31': {
    change: 'New-Seller Savings discounts run until this date or until the seller hits the maximum.',
    whatToDo: 'Check the January 31 New-Seller Savings end date on the source page.',
  },
}

const fmtShort = (iso: string) =>
  new Date(`${iso}T00:00:00Z`).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric', timeZone: 'UTC' })

export function january2027FeeChanges(
  entries: readonly UpcomingFeeChange[] = UPCOMING_FEE_CHANGES,
): UpcomingFeeChange[] {
  return entries.filter(entry => entry.effectiveDate >= JANUARY_2027_START && entry.effectiveDate <= JANUARY_2027_END)
}

export function tiktokEndedDecember31(
  entries: readonly UpcomingFeeChange[] = UPCOMING_FEE_CHANGES,
): UpcomingFeeChange[] {
  return entries.filter(entry => entry.effectiveDate === TIKTOK_ENDED_ON && entry.party === 'TikTok Shop')
}

/**
 * Split January lines at asOf. A date on asOf or later stays upcoming.
 * An earlier date moves to recently took effect, newest first.
 */
export function partitionJanuary2027Fees(
  entries: readonly UpcomingFeeChange[] = january2027FeeChanges(),
  asOf: string = isoDateUTC(),
): { upcoming: UpcomingFeeChange[]; recent: UpcomingFeeChange[] } {
  const upcoming = entries.filter(entry => entry.effectiveDate >= asOf)
  const recent = entries.filter(entry => entry.effectiveDate < asOf).slice().sort((a, b) => b.effectiveDate.localeCompare(a.effectiveDate) || a.id.localeCompare(b.id))
  return { upcoming, recent }
}

function addDays(iso: string, days: number): string {
  const date = new Date(`${iso}T00:00:00Z`)
  date.setUTCDate(date.getUTCDate() + days)
  return date.toISOString().slice(0, 10)
}

/** Lines whose effective date falls on asOf or in the next six days. */
export function january2027ThisWeek(
  asOf: string = isoDateUTC(),
  entries: readonly UpcomingFeeChange[] = UPCOMING_FEE_CHANGES,
): UpcomingFeeChange[] {
  const until = addDays(asOf, 6)
  const pool = [...tiktokEndedDecember31(entries), ...january2027FeeChanges(entries)]
  return pool.filter(entry => entry.effectiveDate >= asOf && entry.effectiveDate <= until)
}

export function januaryFeeTableRow(entry: UpcomingFeeChange): JanuaryFeeTableRow {
  const compact = COMPACT[entry.id]
  if (!compact) throw new Error(`No compact January 2027 table copy for ${entry.id}`)
  upcomingFeeSource(entry)
  return {
    id: entry.id,
    date: fmtShort(entry.effectiveDate),
    party: entry.party,
    change: compact.change,
    whatToDo: compact.whatToDo,
    sourcePath: entry.sourcePath,
  }
}

export function januaryFeeTableRows(
  entries: readonly UpcomingFeeChange[] = [...tiktokEndedDecember31(), ...january2027FeeChanges()],
): JanuaryFeeTableRow[] {
  return entries.map(januaryFeeTableRow)
}

export const JANUARY_2027_COMPACT_IDS = Object.keys(COMPACT)
