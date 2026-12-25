/**
 * Forward calendar of marketplace fee and shipping changes at /fees/upcoming.
 *
 * To add a line, append one object to UPCOMING_FEE_CHANGES. effectiveDate is
 * YYYY-MM-DD and must be on or after UPCOMING_FEE_CUTOFF. change is one line,
 * quoted or closely paraphrased from sourcePath. excerpts are verbatim
 * substrings of that published page: the test requires each excerpt, every
 * figure in change, and the effective date to appear in those excerpts.
 * Leave a change out when the page does not give a day, or marks it unconfirmed.
 *
 * Checked against pages on main and left out on purpose:
 * - /fees/tiktok-shop/fee-change-2026: the reported 8% is unconfirmed, and the
 *   date named for it is August 4, 2026.
 * - The USPS weekly fuel surcharge: the January 2027 page says the start date
 *   is not published.
 * - The UPS origin surcharge: the UPS and FedEx page says the amount and the
 *   origin ZIP list were not published.
 * - "From February 2027 all promotions are billed monthly": the Amazon page
 *   gives no day.
 * - /answers/amazon-fba-fees-2027 restates the January 15 and February 1 Amazon
 *   facts already listed from the analysis article.
 * - Amazon returns processing fees moving to the 2027 size tiers on January 15
 *   (apparel and shoes) and February 1 (other high-return items): already listed
 *   from the 2027 FBA fee article. The December 16 returns piece restates those
 *   dates. The $52.45 oversize base is that piece's reading of the two rate cards.
 * - AWD storage-reservation request deadline of December 17, 2026: the AWD
 *   capacity piece marks that day as its own arithmetic on Amazon's three-week rule.
 * - AWD one-time allocation adjustments lasting until March 2027: the page gives
 *   no day.
 * - Amazon Multi-Channel Fulfillment boxed-returns surcharge: the returns piece
 *   says the rates are not covered there.
 * - FedEx Delivery Area Surcharge and Pickup Area Surcharge ZIP-list updates,
 *   and the January 18 residential charge on qualifying international shipments:
 *   the rewritten freight review no longer states those rules.
 * - FedEx Demand Additional Handling and Demand Oversize amounts: the earlier
 *   freight review listed the charges and the overall January 17 end, and did
 *   not give the day each step starts. The rewritten page no longer lists them.
 * - Holiday return windows through January 15 and January 31, 2027: return-policy
 *   dates, not a fee, capacity, or shipping-rate change.
 * - USPS holiday prices running until January 17, 2027: the filing line already
 *   records the January 17 price change, and a "temporary ... end" USPS line is
 *   kept off the calendar.
 */
import { getAnalysis } from '@/lib/analysis'

export const UPCOMING_FEES_PATH = '/fees/upcoming'
export const UPCOMING_FEES_TITLE = 'Upcoming Marketplace Fee Changes for 2027'
export const UPCOMING_FEES_DESCRIPTION = 'TikTok Shop, Etsy, Walmart, Amazon 2027, UPS, FedEx and USPS fee and shipping changes.'
/** When these lines were taken from pages already on main. */
export const UPCOMING_FEES_AS_OF = '2026-12-24'
/** Inclusive first effective date this calendar records. */
export const UPCOMING_FEE_CUTOFF = '2026-12-01'

export interface UpcomingFeeChange {
  id: string
  /** Effective date, YYYY-MM-DD. */
  effectiveDate: string
  /** Marketplace or carrier, as named on the source page. */
  party: string
  /** One line, quoted or closely paraphrased from the source page. */
  change: string
  /** On-site page the line was taken from. */
  sourcePath: string
  /** Verbatim substrings of that page. Not rendered. */
  excerpts: readonly string[]
}

const AMAZON = '/intelligence/analysis/amazon-2027-fba-fee-changes-storage-low-inventory'
const UPS_FEDEX = '/intelligence/analysis/ups-fedex-2027-rate-increase-small-sellers'
const USPS = '/intelligence/analysis/usps-january-2027-price-change-fuel-surcharge'
const USPS_FILING = '/intelligence/analysis/usps-january-2027-price-filing-fuel-surcharge-repricing-fee'
const Q4 = '/intelligence/analysis/q4-2026-parcel-surcharge-calendar'
const AWD = '/intelligence/analysis/amazon-awd-capacity-limits-jan-7-2027'
const TIKTOK_HIGH_VALUE = '/intelligence/analysis/tiktok-shop-high-value-referral-fee-2-9-percent-ends-dec-31-2026'
const TIKTOK_AUCTION = '/intelligence/analysis/tiktok-shop-live-auction-referral-fee-ends-dec-31-2026'
const ETSY_SHARE = '/intelligence/analysis/etsy-share-and-save-6-5-to-4-percent-jan-4-2027'
const WALMART_FAVORITES = '/intelligence/analysis/walmart-customer-favorites-incentive-ends-jan-31-2027'
const WALMART_NSS = '/intelligence/analysis/walmart-new-seller-savings-2026-worth-it'
const FREIGHT = '/intelligence/analysis/ecommerce-freight-parcel-surcharges-2026-archive-review'
const SECTION_301 = '/intelligence/analysis/section-301-china-exclusions-expire-jan-9-2027'
const ENTRY_13 = '/intelligence/analysis/cbp-entry-type-13-mandatory-jan-20-2027'
const FOREIGN_IOR = '/intelligence/analysis/foreign-importer-of-record-ctpat-jan-5-2027'

export const UPCOMING_FEE_CHANGES: readonly UpcomingFeeChange[] = [
  {
    id: 'amazon-awd-allocation-window-2026-12-04',
    effectiveDate: '2026-12-04',
    party: 'Amazon',
    change: 'The one-time email window to ask for a higher AWD base allocation closed on December 4, 2026.',
    sourcePath: AWD,
    excerpts: [
      'Dec 4, 2026',
      'One-time email window to ask for a higher base allocation closed',
    ],
  },
  {
    id: 'ups-daily-rates-2026-12-21',
    effectiveDate: '2026-12-21',
    party: 'UPS',
    change: 'Daily rates for UPS Ground, UPS Air and international services rise an average net 5.9% on December 21, 2026.',
    sourcePath: UPS_FEDEX,
    excerpts: ['daily rates for UPS Ground, UPS Air and international services rise an average net 5.9% on December 21, 2026'],
  },
  {
    id: 'ups-small-business-2026-12-21',
    effectiveDate: '2026-12-21',
    party: 'UPS',
    change: 'UPS Small Business Rates rise 4.5% from December 21, and a 5% domestic and international fuel surcharge will apply to all of them.',
    sourcePath: UPS_FEDEX,
    excerpts: [
      'Dec 21, 2026',
      'UPS Small Business Rates customers face a 4.5% rate increase plus a new 5% fuel surcharge from December 21.',
      'From December 21, those rates rise 4.5%, and a 5% domestic and international fuel surcharge will apply to all of them.',
    ],
  },
  {
    id: 'ups-additional-handling-2026-12-21',
    effectiveDate: '2026-12-21',
    party: 'UPS',
    change: 'The minimum billable weight for Additional Handling packages rises from 40 lb to 50 lb on December 21.',
    sourcePath: UPS_FEDEX,
    excerpts: [
      'Dec 21, 2026',
      'Area Surcharge ZIP code lists and some ZIP-to-zone assignments change on December 21, the minimum billable weight for Additional Handling packages rises from 40 lb to 50 lb',
    ],
  },
  {
    id: 'ups-area-surcharge-zips-2026-12-21',
    effectiveDate: '2026-12-21',
    party: 'UPS',
    change: 'Area Surcharge ZIP code lists and some ZIP-to-zone assignments change on December 21.',
    sourcePath: UPS_FEDEX,
    excerpts: [
      'Dec 21, 2026',
      'Area Surcharge ZIP code lists and some ZIP-to-zone assignments change on December 21, the minimum billable weight for Additional Handling packages rises from 40 lb to 50 lb',
    ],
  },
  {
    id: 'ups-residential-stepdown-2026-12-27',
    effectiveDate: '2026-12-27',
    party: 'UPS',
    change: 'UPS Ground Residential and Ground Saver packages go to $0.50 from Dec 27 through Jan 16, after $0.75 from November 22 to December 26.',
    sourcePath: Q4,
    excerpts: [
      'UPS (Aug 26, 2026)',
      '$0.50 (Oct 25–Nov 21; Dec 27–Jan 16)',
      '$0.75 (Nov 22–Dec 26)',
      '$0.75 from November 22 to December 26, and $0.50 again through January 16, 2027',
    ],
  },
  {
    id: 'fedex-residential-stepdown-2026-12-28',
    effectiveDate: '2026-12-28',
    party: 'FedEx',
    change: 'FedEx Ground Residential and Home Delivery residential packages go to $0.50 from Dec 28 through Jan 17, after $0.80 from November 23 to December 27.',
    sourcePath: Q4,
    excerpts: [
      'FedEx (Jul 22, 2026)',
      '$0.50 (Oct 26–Nov 22; Dec 28–Jan 17)',
      '$0.80 (Nov 23–Dec 27)',
      '$0.80 from November 23 to December 27, and $0.50 through January 17, 2027',
    ],
  },
  {
    id: 'tiktok-high-value-referral-ends-2026-12-31',
    effectiveDate: '2026-12-31',
    party: 'TikTok Shop',
    change: 'TikTok Shop\'s 2.9% high-value referral tier ends December 31, 2026 at 11:59:59 PM GMT-8. The normal 5% or 6% applies up to each category threshold, and only the amount above that threshold is charged 2.9%.',
    sourcePath: TIKTOK_HIGH_VALUE,
    excerpts: [
      'When does TikTok Shop\'s 2.9% high-value referral fee end? December 31, 2026 at 11:59:59 PM GMT-8 (2:59:59 AM ET on January 1, 2027), per the page updated 12/01/2026.',
      'the normal 5% or 6% rate applies up to each category threshold, and only the amount above that threshold is charged 2.9%',
    ],
  },
  {
    id: 'tiktok-live-auction-referral-ends-2026-12-31',
    effectiveDate: '2026-12-31',
    party: 'TikTok Shop',
    change: 'TikTok Shop\'s reduced LIVE Auction referral fee ends December 31, 2026 at 23:59 PT. Qualified Seller LIVE Auction orders with a $1 starting bid from new auction sellers are charged a 4% referral fee, and high-value auction orders in 7 targeted categories that meet the threshold are settled at a 3% referral fee for existing auction sellers.',
    sourcePath: TIKTOK_AUCTION,
    excerpts: [
      'When does TikTok Shop\'s reduced LIVE Auction referral fee end? December 31, 2026 at 23:59 PT (2:59 AM ET on January 1), per the policy page updated December 4, 2026.',
      'qualified Seller LIVE Auction orders with a $1 starting bid from New Auction Sellers "are charged a 4% referral fee," and "high-value auction orders in 7 targeted categories that meet the threshold are settled at a 3% referral fee" for Existing Auction Sellers.',
    ],
  },
  {
    id: 'fedex-list-rates-2027-01-04',
    effectiveDate: '2027-01-04',
    party: 'FedEx',
    change: 'Standard list rates up an average 5.9%; residential delivery charge $6.95 to $7.35 (U.S. Package Services) or $6.45 to $6.90 (Ground, Home Delivery); residential delivery area surcharge $6.60 to $7.00.',
    sourcePath: USPS,
    excerpts: [
      'Jan 4, 2027',
      'Standard list rates up an average 5.9%; residential delivery charge $6.95 to $7.35 (U.S. Package Services) or $6.45 to $6.90 (Ground, Home Delivery); residential delivery area surcharge $6.60 to $7.00',
    ],
  },
  {
    id: 'fedex-extended-residential-2027-01-04',
    effectiveDate: '2027-01-04',
    party: 'FedEx',
    change: 'The extended residential charge goes from $8.80 to $9.60, with FedEx surcharge and fee changes on January 4, 2027.',
    sourcePath: UPS_FEDEX,
    excerpts: [
      'the extended residential charge from $8.80 to $9.60',
      'standard list rates for US, US export and US import package services rise an average of 5.9% on January 4, 2027, with surcharge and fee changes on the same date',
    ],
  },
  {
    id: 'ups-paper-documents-2027-01-04',
    effectiveDate: '2027-01-04',
    party: 'UPS',
    change: 'From January 4, 2027, shipments tendered with paper Air Shipping Documents are surcharged $5 per package, and shipments tendered with paper 3 Day Select and Ground Shipping Documents are surcharged $10 per package.',
    sourcePath: UPS_FEDEX,
    excerpts: [
      'Jan 4, 2027',
      'Paper Air Shipping Documents $5 per package; paper 3 Day Select and Ground Shipping Documents $10 per package',
    ],
  },
  {
    id: 'etsy-share-and-save-2027-01-04',
    effectiveDate: '2027-01-04',
    party: 'Etsy',
    change: 'Etsy\'s Share & Save holiday refund of 6.5% ends January 4, 2027 at 9:00 AM Eastern Time. After that the standard refund is 4%.',
    sourcePath: ETSY_SHARE,
    excerpts: [
      'When does the 6.5% Share & Save refund end? At 9:00 AM Eastern Time on January 4, 2027, per Etsy\'s Share & Save Holiday Promo Terms. After that the refund is 4%.',
    ],
  },
  {
    id: 'fedex-remote-zip-fees-2027-01-04',
    effectiveDate: '2027-01-04',
    party: 'FedEx',
    change: 'Starting January 4, 2027, FedEx will move more than 2,500 ZIP codes from its extended area category to its remote area category for residential deliveries. The published fee for those deliveries rises from $8.80 to $17.75.',
    sourcePath: FREIGHT,
    excerpts: [
      '2027 shipping costs: Which orders could lose money?',
      'Starting January 4, FedEx will move more than 2,500 ZIP codes from its extended area category to its remote area category for residential deliveries, according to Supply Chain Dive. The published fee for those deliveries rises from $8.80 to $17.75.',
    ],
  },
  {
    id: 'cbp-foreign-ior-2027-01-05',
    effectiveDate: '2027-01-05',
    party: 'CBP',
    change: 'From January 5, 2027, a foreign importer of record that is not itself CTPAT validated must use a licensed customs broker that is CTPAT validated.',
    sourcePath: FOREIGN_IOR,
    excerpts: [
      'takes effect January 5, 2027. From that date every entry must say whether the importer of record (IOR) is a "U.S. IOR" or a "foreign IOR", and a foreign IOR that is not itself CTPAT validated must use a licensed customs broker that is CTPAT validated',
    ],
  },
  {
    id: 'amazon-awd-capacity-2027-01-07',
    effectiveDate: '2027-01-07',
    party: 'Amazon',
    change: 'Amazon will enforce maximum AWD capacity starting January 7, 2027. If the shipment exceeds your total capacity, you won\'t be able to create the shipment.',
    sourcePath: AWD,
    excerpts: [
      'We\'ll enforce maximum capacity starting January 7, 2027, so you must review your allocations and plan shipments accordingly.',
      'If the shipment exceeds your total capacity, you won\'t be able to create the shipment.',
    ],
  },
  {
    id: 'section-301-exclusions-2027-01-09',
    effectiveDate: '2027-01-09',
    party: 'USTR',
    change: 'USTR extended all 178 current China Section 301 product exclusions through 11:59 p.m. eastern time on January 9, 2027.',
    sourcePath: SECTION_301,
    excerpts: [
      'extends "all 178 current exclusions" from the additional duties in the China Section 301 investigation',
      'further extend the exclusions through 11:59 p.m. eastern time on January 9, 2027.',
    ],
  },
  {
    id: 'amazon-peak-ends-2027-01-14',
    effectiveDate: '2027-01-14',
    party: 'Amazon',
    change: 'Holiday peak FBA and Multi-Channel Fulfillment fees run through January 14, 2027.',
    sourcePath: Q4,
    excerpts: ['Holiday peak FBA and Multi-Channel Fulfillment fees run October 15 through January 14, 2027'],
  },
  {
    id: 'amazon-fba-average-2027-01-15',
    effectiveDate: '2027-01-15',
    party: 'Amazon',
    change: 'On average, FBA fulfillment fees will increase by $0.19 per unit sold, approximately 0.8% of the average item\'s selling price, with most changes effective January 15, 2027.',
    sourcePath: AMAZON,
    excerpts: [
      'on average, FBA fulfillment fees will increase by $0.19 per unit sold, approximately 0.8% of the average item\'s selling price',
      'with most changes effective January 15, 2027',
    ],
  },
  {
    id: 'amazon-fba-standard-size-2027-01-15',
    effectiveDate: '2027-01-15',
    party: 'Amazon',
    change: 'Average per-unit FBA fulfillment fee change for standard-size items from January 15, 2027, before the 3.5% surcharge: small standard +$0.20 under $10, +$0.40 from $10 to $50 and +$0.70 over $50; large standard no change under $10 for non-apparel and +$0.08 for apparel, +$0.12 from $10 to $50 and +$0.47 over $50.',
    sourcePath: AMAZON,
    excerpts: [
      'Average per-unit FBA fulfillment fee change for standard-size items from January 15, 2027, before the 3.5% surcharge',
      'Under $10',
      '$10 to $50',
      'Over $50',
      '+$0.20',
      'No change (non-apparel); +$0.08 (apparel)',
      '+$0.40',
      '+$0.12',
      '+$0.70',
      '+$0.47',
    ],
  },
  {
    id: 'amazon-buy-x-get-y-2027-01-15',
    effectiveDate: '2027-01-15',
    party: 'Amazon',
    change: '"Buy X, Get Y" promotions, including buy-one-get-one and percentage-off promotions, carry a $5 upfront fee plus a 2% variable fee (capped at $2,000) from January 15, 2027.',
    sourcePath: AMAZON,
    excerpts: ['January 15, 2027: "Buy X, Get Y" promotions, including buy-one-get-one and percentage-off promotions, carry a $5 upfront fee plus a 2% variable fee (capped at $2,000)'],
  },
  {
    id: 'amazon-low-price-rate-2027-01-15',
    effectiveDate: '2027-01-15',
    party: 'Amazon',
    change: 'The low-price FBA rate no longer applies in the Automotive & Powersports, Small Appliances, Musical Instruments & AV Production, Media (books, DVD, music, software, video) and Computers fee categories. Those items use the $10 to $50 rate instead.',
    sourcePath: AMAZON,
    excerpts: ['January 15, 2027: the low-price FBA rate no longer applies in the Automotive & Powersports, Small Appliances, Musical Instruments & AV Production, Media (books, DVD, music, software, video) and Computers fee categories. Amazon\'s summary says those items use the $10 to $50 rate instead.'],
  },
  {
    id: 'amazon-inbound-regions-2027-01-15',
    effectiveDate: '2027-01-15',
    party: 'Amazon',
    change: 'The Central inbound region for standard-size items merges into the East region, leaving two inbound regions instead of three. Sellers who meet the multi-location inbound conditions still pay no inbound placement fee.',
    sourcePath: AMAZON,
    excerpts: ['January 15, 2027: the Central inbound region for standard-size items merges into the East region, leaving two inbound regions instead of three. Amazon\'s summary says sellers who meet its multi-location inbound conditions still pay no inbound placement fee.'],
  },
  {
    id: 'amazon-mcf-buy-with-prime-2027-01-15',
    effectiveDate: '2027-01-15',
    party: 'Amazon',
    change: 'Multi-Channel Fulfillment standard shipping and Buy with Prime fulfillment fees rise 3.5% on average on January 15, 2027; expedited MCF shipping is unchanged.',
    sourcePath: AMAZON,
    excerpts: ['January 15, 2027: Multi-Channel Fulfillment standard shipping and Buy with Prime fulfillment fees rise 3.5% on average; expedited MCF shipping is unchanged.'],
  },
  {
    id: 'amazon-size-tiers-2027-01-15',
    effectiveDate: '2027-01-15',
    party: 'Amazon',
    change: 'On January 15, 2027, Small Bulky and Large Bulky split into four new size tiers and Extra-large into six. Fulfillment fees fall for some of the new Extra-large tiers and rise for others.',
    sourcePath: AMAZON,
    excerpts: ['January 15, 2027: fulfillment fees change as in the table above. Small Bulky and Large Bulky split into four new size tiers and Extra-large into six; Amazon\'s summary says fulfillment fees fall for some of the new Extra-large tiers and rise for others.'],
  },
  {
    id: 'amazon-returns-apparel-2027-01-15',
    effectiveDate: '2027-01-15',
    party: 'Amazon',
    change: 'Returns processing fees move to the new size tiers for apparel and shoes shipped from January 15.',
    sourcePath: AMAZON,
    excerpts: ['February 1, 2027: the low-inventory-level fee changes how it is assessed (next section). Returns processing fees move to the new size tiers for apparel and shoes shipped from January 15, and for other high-return items shipped from February 1.'],
  },
  {
    id: 'ups-demand-surcharge-last-day-2027-01-16',
    effectiveDate: '2027-01-16',
    party: 'UPS',
    change: 'January 16, 2027 is the last day of the UPS residential peak demand surcharge. Ground Residential and Ground Saver is $0.50 through that date.',
    sourcePath: USPS,
    excerpts: [
      'Through Jan 16, 2027 (UPS); through Jan 17, 2027 (FedEx)',
      'Last days of the residential peak demand surcharges',
      'UPS Ground Residential and Ground Saver $0.50, then $0.75 from November 22 through December 26, 2026, then $0.50 through January 16, 2027.',
    ],
  },
  {
    id: 'usps-filed-changes-2027-01-17',
    effectiveDate: '2027-01-17',
    party: 'USPS',
    change: 'The temporary 8% does not go away: it becomes part of a flat 11% fuel surcharge, base prices rise 5.9% on average for the four main package products, and a 20% repricing fee applies when a label\'s weight or dimensions are wrong. Scheduled for January 17, 2027, still subject to PRC review.',
    sourcePath: USPS_FILING,
    excerpts: [
      'effective at 12:01 a.m. on January 17, 2027.',
      'The 8% does not go away. It becomes part of an 11% fuel surcharge that starts the same day the new base prices do.',
      'base prices rise 5.9% on average for its four main package products',
      'a new repricing fee takes 20% when USPS finds a label\'s weight or dimensions wrong',
      'The changes are scheduled for 12:01 a.m. on January 17 and are still subject to PRC review.',
    ],
  },
  {
    id: 'usps-international-prices-2027-01-17',
    effectiveDate: '2027-01-17',
    party: 'USPS',
    change: 'USPS international shipping prices rise 7.9% on average for Priority Mail Express International, Priority Mail International, First-Class Package International Service and International Priority Airmail. Scheduled for January 17, 2027, still subject to PRC review.',
    sourcePath: USPS_FILING,
    excerpts: [
      'effective at 12:01 a.m. on January 17, 2027.',
      'Up 7.9% on average for Priority Mail Express International, Priority Mail International, First-Class Package International Service and International Priority Airmail; no fuel surcharge "at this time"',
      'The changes are scheduled for 12:01 a.m. on January 17 and are still subject to PRC review.',
    ],
  },
  {
    id: 'fedex-demand-surcharge-last-day-2027-01-17',
    effectiveDate: '2027-01-17',
    party: 'FedEx',
    change: 'January 17, 2027 is the last day of the FedEx residential peak demand surcharge. Ground and Home Delivery residential is $0.50 through that date.',
    sourcePath: USPS,
    excerpts: [
      'Through Jan 16, 2027 (UPS); through Jan 17, 2027 (FedEx)',
      'Last days of the residential peak demand surcharges',
      'FedEx Ground and Home Delivery residential demand surcharge $0.50, then $0.80 from November 23 through December 27, 2026, then $0.50 through January 17, 2027.',
    ],
  },
  {
    id: 'fedex-paper-fees-2027-01-18',
    effectiveDate: '2027-01-18',
    party: 'FedEx',
    change: 'On January 18, 2027, non-electronic trade documents are $25 per shipment and manual paper air waybills are $5.',
    sourcePath: UPS_FEDEX,
    excerpts: [
      'Jan 18, 2027',
      'Its paper-document fees follow on January 18 ($25 per shipment for non-electronic trade documents, $5 for manual paper air waybills)',
    ],
  },
  {
    id: 'fedex-additional-handling-2027-01-18',
    effectiveDate: '2027-01-18',
    party: 'FedEx',
    change: 'On January 18, 2027, the minimum billable weight for FedEx packages subject to the dimensional handling surcharge rises from 40 to 50 pounds.',
    sourcePath: FREIGHT,
    excerpts: [
      '2027 shipping costs: Which orders could lose money?',
      'FedEx changes how it bills certain large boxes on January 18. Carrier Contract reports that the minimum billable weight for packages subject to the dimensional handling surcharge rises from 40 to 50 pounds.',
    ],
  },
  {
    id: 'cbp-entry-type-13-2027-01-20',
    effectiveDate: '2027-01-20',
    party: 'CBP',
    change: 'The compliance date for the mail-entry rules that send covered international mail parcels to Entry Type 13 or formal entry is January 20, 2027.',
    sourcePath: ENTRY_13,
    excerpts: [
      'The compliance date for 19 CFR 145.12(a)(2)(v) and (vi) is January 20, 2027.',
    ],
  },
  {
    id: 'walmart-customer-favorites-2027-01-31',
    effectiveDate: '2027-01-31',
    party: 'Walmart',
    change: 'Walmart Customer Favorites discounts apply for 90 days from the date the item becomes active and transactable, or until January 31, 2027, whichever comes first. The tiers are 25% or 100% off referral fees.',
    sourcePath: WALMART_FAVORITES,
    excerpts: [
      'When does the Walmart Customer Favorites incentive end? January 31, 2027.',
      'After the seller has opted in, discounts on eligible items will apply for 90 days from the date the item becomes active and transactable on Walmart.com, or until Jan. 31, 2027, whichever comes first.',
      '25% off referral fees for 90 days if you list an eligible Customer Favorite item and "meet or beat competitor pricing", or 100% off referral fees for 90 days if you also "enable fast, free shipping."',
    ],
  },
  {
    id: 'walmart-new-seller-savings-2027-01-31',
    effectiveDate: '2027-01-31',
    party: 'Walmart',
    change: 'Walmart\'s New-Seller Savings program runs from February 2, 2026 to January 31, 2027. Discounts run until January 31, 2027 or until the seller hits the maximum, whichever comes first.',
    sourcePath: WALMART_NSS,
    excerpts: [
      'Walmart\'s New-Seller Savings 2026 page says the program runs from February 2, 2026 to January 31, 2027',
      'Discounts run from the moment you complete onboarding until January 31, 2027 or until you hit the maximum, whichever comes first.',
    ],
  },
  {
    id: 'amazon-storage-2027-02-01',
    effectiveDate: '2027-02-01',
    party: 'Amazon',
    change: 'On February 1, 2027, the storage utilization surcharge ends, and monthly storage and the aged inventory surcharge become one age-based rate. Fees will be flat or lower for inventory that turns in under six months and higher for aged inventory.',
    sourcePath: AMAZON,
    excerpts: ['What happens to Amazon storage fees on February 1, 2027? The storage utilization surcharge ends, and monthly storage and the aged inventory surcharge become one age-based rate. Amazon says fees will be flat or lower for inventory that turns in under six months and higher for aged inventory.'],
  },
  {
    id: 'amazon-low-inventory-2027-02-01',
    effectiveDate: '2027-02-01',
    party: 'Amazon',
    change: 'From February 1, 2027, the low-inventory-level fee charges only if both the 28 days before the assessment date and the 28 days after are under 28 days of supply.',
    sourcePath: AMAZON,
    excerpts: ['How will the low-inventory-level fee work after February 1, 2027? Amazon checks each FNSKU weekly and compares units on hand with average daily shipments in the 28 days before and the 28 days after the assessment date. It charges only if both measures are under 28 days of supply.'],
  },
  {
    id: 'amazon-awd-2027-02-01',
    effectiveDate: '2027-02-01',
    party: 'Amazon',
    change: 'On February 1, 2027, Amazon Warehousing and Distribution processing becomes $1.55 a box and transportation $1.58 per cubic foot, and the 3.5% surcharge extends to AWD transportation and Multi-Channel Distribution.',
    sourcePath: AMAZON,
    excerpts: ['February 1, 2027: Amazon Warehousing and Distribution processing becomes $1.55 a box and transportation $1.58 per cubic foot, and the 3.5% surcharge extends to AWD transportation and Multi-Channel Distribution'],
  },
  {
    id: 'amazon-awd-reservation-fees-2027-02-01',
    effectiveDate: '2027-02-01',
    party: 'Amazon',
    change: 'From February 1, 2027, an AWD storage reservation is charged at the base AWD storage rate plus 5%, monthly, on the reserved volume.',
    sourcePath: AWD,
    excerpts: [
      'From February 1, 2027, the base AWD storage rate plus 5%, charged monthly on the reserved volume, not on what you use, per Amazon\'s',
    ],
  },
  {
    id: 'amazon-returns-other-2027-02-01',
    effectiveDate: '2027-02-01',
    party: 'Amazon',
    change: 'Returns processing fees move to the new size tiers for other high-return items shipped from February 1, 2027.',
    sourcePath: AMAZON,
    excerpts: ['February 1, 2027: the low-inventory-level fee changes how it is assessed (next section). Returns processing fees move to the new size tiers for apparel and shoes shipped from January 15, and for other high-return items shipped from February 1.'],
  },
  {
    id: 'fedex-zone-changes-2027-02-01',
    effectiveDate: '2027-02-01',
    party: 'FedEx',
    change: 'Zone classifications change for select US origin-destination ZIP pairs on February 1, 2027.',
    sourcePath: UPS_FEDEX,
    excerpts: [
      'Feb 1, 2027',
      'Zone changes for select US ZIP pairs',
      'zone classifications change for select US origin-destination ZIP pairs on February 1',
    ],
  },
  {
    id: 'amazon-awd-storage-2027-03-01',
    effectiveDate: '2027-03-01',
    party: 'Amazon',
    change: 'From March 1, 2027, AWD storage held more than 12 months is charged 2.5 times the standard rate.',
    sourcePath: AMAZON,
    excerpts: [
      'February 1, 2027: Amazon Warehousing and Distribution processing becomes $1.55 a box and transportation $1.58 per cubic foot',
      'From March 1, AWD storage held more than 12 months is charged 2.5 times the standard rate.',
    ],
  },
]

/** UTC calendar date, YYYY-MM-DD. The upcoming page reads this when it is generated, then revalidates daily. */
export function isoDateUTC(now: Date = new Date()): string {
  return now.toISOString().slice(0, 10)
}

/**
 * Split the calendar at asOf. A change whose date is asOf or later stays
 * upcoming. An earlier date moves to recently took effect, newest first.
 * Ties keep input order.
 */
export function partitionUpcomingFees(
  entries: readonly UpcomingFeeChange[] = UPCOMING_FEE_CHANGES,
  asOf: string = isoDateUTC(),
): { upcoming: UpcomingFeeChange[]; recent: UpcomingFeeChange[] } {
  const upcoming = entries.filter(entry => entry.effectiveDate >= asOf).slice().sort((a, b) => a.effectiveDate.localeCompare(b.effectiveDate))
  const recent = entries.filter(entry => entry.effectiveDate < asOf).slice().sort((a, b) => b.effectiveDate.localeCompare(a.effectiveDate))
  return { upcoming, recent }
}

/** Published analysis page a calendar line cites. */
export function upcomingFeeSource(entry: Pick<UpcomingFeeChange, 'sourcePath'>): { href: string; title: string } {
  const slug = entry.sourcePath.replace(/^\/intelligence\/analysis\//, '')
  const article = getAnalysis(slug)
  if (!article || entry.sourcePath !== `/intelligence/analysis/${article.slug}`) {
    throw new Error(`Upcoming fee source is not a published analysis article: ${entry.sourcePath}`)
  }
  return { href: entry.sourcePath, title: article.seoTitle }
}
