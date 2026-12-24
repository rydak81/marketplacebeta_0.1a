import type { AnalysisArticle } from '@/lib/analysis/types'

export const article: AnalysisArticle = {
  slug: '2026-ecommerce-year-in-review-marketplace-seller-report',
  seoTitle: '2026 Ecommerce Year-in-Review: 2027 Stack',
  metaDescription:
    'Audited 7,490 2026 headlines across 30 domains: AI, Amazon, and freight coverage diverged from Q1 2027 fee, parcel, and customs cost deadlines.',
  headline:
    '2026 E-Commerce Year-in-Review: what 7,490 audited headlines missed before the Q1 2027 cost stack',
  dek: 'Across 7,490 audited 2026 ecommerce headlines from 30 domains through December 24, raw volume overstates freight more than three-to-one while equal-weighted publisher share rose for AI and Amazon—and fell for logistics and customs right before January 2027 fee, postal, and border deadlines.',
  publishedOn: '2026-12-24',
  updatedOn: '2026-12-24',
  author: 'MarketplaceBeta Research',
  reviewMode: 'automated',
  readTime: '11 min',
  tags: ['Original research', '2026 in review', 'Amazon', 'Logistics', 'Ecommerce AI'],
  takeaway:
    'Stop budgeting Q1 2027 from raw news volume. Equal-weighted coverage across 30 domains shows AI and Amazon gained publisher share into Fall while logistics, customs, and Amazon fee-policy coverage shrank—even as Amazon FBA (+$0.19/unit average Jan 15, storage restructure Feb 1), USPS (+5.9% domestic average and 11% fuel surcharge Jan 17), and CBP Entry Type 13 (Jan 20) lock in higher landed costs.',
  forecastIds: ['F1', 'F2', 'F3', 'F5', 'F7', 'F8', 'F10', 'F12'],
  newsletterSource: 'campaign_kw_ecom_yir_2026',
  sections: [
    {
      id: 'decision-first',
      title: 'Decision First: bottom-line operator call',
      paragraphs: [
        '[Observed] Across 7,490 audited 2026 ecommerce headlines from 30 domains through 2026-12-24T10:00:00Z, raw volume made logistics look like the largest story (21.31% raw vs. 6.15% equal-weighted), while equal-weighted share in our matched 11-domain cohort rose for Amazon (22.11% to 26.86%) and AI (15.82% to 18.01%) and fell for logistics (12.98% to 9.67%) and trade/customs (2.92% to 1.06%). [Hypothesis] Operators should re-price every Q1 2027 SKU against dated fee, postal, and customs schedules—especially January 15 (Amazon FBA), January 17 (USPS), January 20 (CBP Entry Type 13), and February 1 (Amazon storage and low-inventory rules)—rather than treating quieter Fall cost coverage as margin relief.',
      ],
    },
    {
      id: 'key-evidence',
      title: 'Key evidence table',
      paragraphs: [
        '[Observed] Every archive metric below reflects deterministic title-regex screening and deduplication through 2026-12-24T10:00:00Z. Every fee, postal, and customs rate comes from re-reading the canonical official source on 2026-12-24 or our verified [fee changelog](/fees/changelog).',
      ],
      table: {
        caption: 'Core 2026 Year-in-Review evidence, labels, sources, and UTC cutoffs',
        headings: ['Claim', 'Label', 'Evidence / Sources', 'Cutoff'],
        rows: [
          [
            'Audited 2026 archive holds 7,490 unique eligible headlines across 30 domains; top 3 sources supply 58.06% (4,349 titles) and top 5 supply 73.95% (5,539 titles)',
            '[Observed]',
            'MarketplaceBeta 2026 archive funnel (8,517 raw -> 764 ineligible -> 40 editorial -> 223 duplicates -> 7,490 unique); freightwaves.com (2,596), a single syndicated aggregator (1,076), channelx.world (677), supplychaindive.com (630), modernretail.co (560)',
            '2026-12-24T10:00:00Z',
          ],
          [
            'Raw volume overstates logistics 3.5x vs. equal-weighted share (21.31% raw vs. 6.15% equal-weighted), while Amazon leads equal-weighted share at 27.53% and AI is the most evenly distributed pillar (11.47% raw vs. 11.63% equal-weighted)',
            '[Observed]',
            'Deterministic title-regex audit across 7,490 unique titles and 30 domains; see pillar deep-dives on [AI](/intelligence/analysis/ai-in-ecommerce-2026-agentic-commerce-archive-study), [Amazon](/intelligence/analysis/amazon-seller-fee-policy-trends-2026-archive-review), and [freight](/intelligence/analysis/ecommerce-freight-parcel-surcharges-2026-archive-review)',
            '2026-12-24T10:00:00Z',
          ],
          [
            'In the matched 11-domain Spring vs. Fall cohort (1,801 Spring titles vs. 1,562 Fall titles, excluding Oct 12-18), equal-weighted share rose for Amazon (+4.75 pp) and AI (+2.19 pp) while falling for logistics (-3.31 pp), trade/customs (-1.86 pp), and Amazon fee/policy (-0.16 pp)',
            '[Observed]',
            'Matched 11 domains with >=5 eligible titles in both Spring (Mar 1-May 29) and Fall (Sep 1-Nov 29 excl. Oct 12-18); 97 Oct 12-18 titles excluded',
            '2026-12-24T10:00:00Z',
          ],
          [
            'Amazon FBA fulfillment fees rise $0.19/unit on average (~0.8% of average selling price) on Jan 15, 2027 with the April 2026 fuel/logistics surcharge unchanged; Feb 1 eliminates the storage utilization surcharge, merges aged inventory into one age-based rate, and updates the low-inventory-level fee',
            '[Observed]',
            'Amazon Selling Partners official Nov 5, 2026 announcement (re-read 2026-12-24); [Amazon 2027 FBA analysis](/intelligence/analysis/amazon-2027-fba-fee-changes-storage-low-inventory)',
            '2026-12-24',
          ],
          [
            'USPS raises domestic shipping services prices 5.9% on average on Jan 17, 2027 and converts the April 2026 8% transportation adjustment into a permanent 8% fuel surcharge plus 3% for an 11% domestic fuel surcharge (reevaluated July 2027)',
            '[Observed]',
            'USPS Nov 12, 2026 release and 91 FR 74481 (re-read 2026-12-24); [USPS January 2027 analysis](/intelligence/analysis/usps-january-2027-price-filing-fuel-surcharge-repricing-fee)',
            '2026-12-24',
          ],
          [
            'CBP mandates electronic Entry Type 13 in ACE on Jan 20, 2027 for informal entry of international postal shipments subject to Section 201, 232, or 301 duties or PGA jurisdiction (otherwise formal entry)',
            '[Observed]',
            'CBP Oct 14, 2026 release and 91 FR 66638 (re-read 2026-12-24); [CBP Entry Type 13 analysis](/intelligence/analysis/cbp-entry-type-13-mandatory-jan-20-2027)',
            '2026-12-24',
          ],
          [
            'Verified 2026 marketplace fee baseline: eBay non-Store final value fees moved from 13.25% to 13.6% on most categories; TikTok Shop publishes 6% (5% five fine-jewelry sub-categories) while the reported, unconfirmed 8% from Aug 4, 2026 trade reports is not confirmed by TikTok',
            '[Observed]',
            'MarketplaceBeta [fee changelog](/fees/changelog) (verified Oct 16 and Oct 21, 2026) and live [eBay](/fees/ebay) and [TikTok Shop](/fees/tiktok-shop) fee tables',
            '2026-12-24',
          ],
        ],
      },
    },
    {
      id: 'archive-divergence',
      title: 'Three 2026 pillars: raw headline volume vs. equal-weighted publisher share',
      paragraphs: [
        '[Observed] Raw headline counts across an unnormalized archive reward whichever publisher posts most often. Across our 7,490 audited 2026 titles, freightwaves.com alone contributed 2,596 headlines (34.66%), a single syndicated aggregator contributed 1,076 (14.37%), and channelx.world contributed 677 (9.04%). Adding supplychaindive.com (630, 8.41%) and modernretail.co (560, 7.48%) means five sources supplied 73.95% of all 2026 headlines. Pairing raw counts with unique domain count and equal-weighted domain share (giving each of the 30 domains one equal vote) flips the year-end ranking.',
        '[Observed] On raw counts, logistics led the year at 1,596 titles (21.31% across 15 domains), ahead of Amazon (1,182 titles, 15.78% across 22 domains) and AI/agentic commerce (859 titles, 11.47% across 21 domains). On an equal-weighted 30-domain basis, Amazon ranked first at 27.53%, AI ranked second at 11.63%, and logistics fell to 6.15%. Meanwhile, Amazon fee and policy titles accounted for just 114 headlines all year (1.52% raw, 2.54% equal-weighted across 11 domains), and Etsy appeared in just 36 titles (0.48% raw, 0.81% equal-weighted across 7 domains) despite material Q1 2027 fee shifts.',
        '[Hypothesis] For operators, that split explains why 2026 felt simultaneously loud on AI and quiet on margin erosion. General ecommerce publications expanded AI and broad Amazon coverage, while fee-card mechanics, carrier surcharges, and customs compliance concentrated in a handful of specialist feeds—making it easy for sellers to miss cumulative Q1 2027 cost layers until settlement statements arrive.',
      ],
      table: {
        caption: 'Full-year 2026 archive breakdown by pillar and marketplace (7,490 unique eligible titles, 30 domains, through 2026-12-24T10:00:00Z)',
        headings: [
          'Pillar / Marketplace (title-regex)',
          'Matching Titles',
          'Raw Share (%)',
          'Unique Domains',
          'Equal-Weighted Share (%)',
        ],
        rows: [
          ['Logistics, freight, parcel & customs', '1,596', '21.31%', '15', '6.15%'],
          ['Amazon (all Amazon/FBA/AWD/Seller Central)', '1,182', '15.78%', '22', '27.53%'],
          ['AI & agentic commerce', '859', '11.47%', '21', '11.63%'],
          ['TikTok / TikTok Shop', '272', '3.63%', '10', '4.95%'],
          ['Walmart / WFS', '261', '3.48%', '14', '5.33%'],
          ['Trade, tariffs & customs (sub-bucket)', '255', '3.40%', '13', '1.64%'],
          ['Shopify', '167', '2.23%', '12', '5.26%'],
          ['eBay', '146', '1.95%', '12', '5.19%'],
          ['Amazon fee & policy (sub-bucket)', '114', '1.52%', '11', '2.54%'],
          ['Etsy', '36', '0.48%', '7', '0.81%'],
        ],
      },
    },
    {
      id: 'spring-vs-fall',
      title: 'Matched 11-domain cohort: what rose and what faded between Spring and Fall',
      paragraphs: [
        '[Observed] Because January (77 titles, 2 domains) and February (114 titles, 8 domains) reflect early-year source onboarding and September dipped to 355 titles, full-year monthly totals cannot be read as a clean trend line. To compare 2026 fairly across seasons, we isolated the 11 domains that published at least 5 eligible titles in both Spring (March 1-May 29; 1,801 titles) and Fall (September 1-November 29, excluding the 97 titles from October 12-18; 1,562 titles). This extends our [December 16 measurement study](/intelligence/analysis/2026-ecommerce-archive-year-in-review) and synthesizes our three pillar deep-dives on [AI and agentic commerce](/intelligence/analysis/ai-in-ecommerce-2026-agentic-commerce-archive-study), [Amazon seller fee and policy trends](/intelligence/analysis/amazon-seller-fee-policy-trends-2026-archive-review), and [freight, parcel surcharges, and customs](/intelligence/analysis/ecommerce-freight-parcel-surcharges-2026-archive-review).',
        '[Observed] Inside that matched 11-domain panel, raw AI share barely budged (12.22% to 12.36%), yet equal-weighted AI share climbed +2.19 percentage points (15.82% to 18.01%). Equal-weighted Amazon share climbed +4.75 percentage points (22.11% to 26.86%). In the exact same windows, equal-weighted logistics share dropped -3.31 percentage points (12.98% to 9.67%), trade and customs dropped -1.86 percentage points (2.92% to 1.06%), and Amazon fee/policy share slipped from 1.19% to 1.03% (-0.16 pp).',
        '[Observed] Coverage share measures publisher attention, never verified merchant demand, ad spend, or sales. The divergence matters operationally only when paired with primary fee and regulatory calendars.',
      ],
      table: {
        caption: 'Matched 11-domain cohort: Spring (Mar 1-May 29, n=1,801) vs. Fall (Sep 1-Nov 29 excl. Oct 12-18, n=1,562)',
        headings: [
          'Pillar',
          'Spring Raw % (n)',
          'Fall Raw % (n)',
          'Spring Equal-Weighted %',
          'Fall Equal-Weighted %',
          'Equal-Weighted Delta',
        ],
        rows: [
          ['Amazon (broad)', '16.88% (304)', '17.41% (272)', '22.11%', '26.86%', '+4.75 pp'],
          ['AI & agentic commerce', '12.22% (220)', '12.36% (193)', '15.82%', '18.01%', '+2.19 pp'],
          ['Amazon fee & policy', '1.94% (35)', '1.22% (19)', '1.19%', '1.03%', '-0.16 pp'],
          ['Trade, tariffs & customs', '3.28% (59)', '1.60% (25)', '2.92%', '1.06%', '-1.86 pp'],
          ['Logistics, freight & parcel', '21.82% (393)', '21.45% (335)', '12.98%', '9.67%', '-3.31 pp'],
        ],
      },
    },
    {
      id: 'q1-2027-cost-stack',
      title: 'From 2026 coverage to the Q1 2027 operator cost stack',
      paragraphs: [
        '[Observed] While Fall coverage shifted toward AI and general Amazon news, marketplaces, carriers, and border agencies locked in a tight sequence of dated Q1 2027 cost and compliance changes. On November 5, 2026, Amazon announced that FBA fulfillment fees increase by $0.19 per unit sold on average (approximately 0.8% of the average selling price) on January 15, 2027 while keeping the April 2026 FBA fuel and logistics surcharge unchanged; on February 1, 2027, Amazon eliminates the storage utilization surcharge, folds the aged inventory surcharge into one age-based monthly storage rate (flat or lower under six months, higher for aged stock), and updates the low-inventory-level fee from trailing 30- and 90-day sales.',
        '[Observed] Two days after Amazon’s January 15 fulfillment reset, USPS domestic shipping services prices rise 5.9% on average on January 17, 2027 (Priority Mail, Priority Mail Express, USPS Ground Advantage, and Parcel Select), and USPS converts its April 2026 8% transportation adjustment into a permanent 8% fuel surcharge plus an additional 3% for an 11% domestic fuel surcharge (not applied to international products; reevaluated July 2027). Three days later, on January 20, 2027, CBP’s mandatory electronic Entry Type 13 rule takes effect in ACE for informal entry of international postal shipments subject to Section 201, 232, or 301 duties or Partner Government Agency jurisdiction.',
        '[Observed] Operators selling across multiple channels also face dated promotional cutoffs documented in our live explainers and [fee pages](/fees/changelog): [TikTok Shop’s 2.9% high-value referral tier](/intelligence/analysis/tiktok-shop-high-value-referral-fee-2-9-percent-ends-dec-31-2026) ends December 31, 2026 (check [TikTok Shop fees](/fees/tiktok-shop), where the published table lists 6% and the reported, unconfirmed 8% from August 4, 2026 remains unconfirmed), [Etsy Share & Save](/intelligence/analysis/etsy-share-and-save-6-5-to-4-percent-jan-4-2027) resets from 6.5% to 4% on January 4, 2027 ([Etsy fees](/fees/etsy)), and [Walmart Customer Favorites](/intelligence/analysis/walmart-customer-favorites-incentive-ends-jan-31-2027) discounts cap out by January 31, 2027 ([Walmart fees](/fees/walmart)). Compare channel take-rates directly on our [Amazon](/fees/amazon) and [eBay](/fees/ebay) fee pages.',
      ],
      table: {
        caption: 'Key Q1 2027 dated cost and compliance milestones verified on 2026-12-24',
        headings: ['Effective Date', 'Platform / Agency', 'Verified Change', 'Primary Explainer'],
        rows: [
          [
            '2026-12-31',
            'TikTok Shop',
            'Temporary 2.9% high-value referral tier ends; published base table lists 6% (the reported, unconfirmed 8%)',
            '[TikTok Shop 2.9% tier](/intelligence/analysis/tiktok-shop-high-value-referral-fee-2-9-percent-ends-dec-31-2026)',
          ],
          [
            '2027-01-04',
            'Etsy',
            'Holiday Share & Save 6.5% credit steps down to the standard 4% rate',
            '[Etsy Share & Save](/intelligence/analysis/etsy-share-and-save-6-5-to-4-percent-jan-4-2027)',
          ],
          [
            '2027-01-15',
            'Amazon FBA',
            'Fulfillment fees rise $0.19/unit on average (~0.8% of ASP); April 2026 fuel/logistics surcharge remains unchanged',
            '[Amazon 2027 FBA fees](/intelligence/analysis/amazon-2027-fba-fee-changes-storage-low-inventory)',
          ],
          [
            '2027-01-17',
            'USPS',
            'Domestic shipping prices rise 5.9% on average; permanent 8% + 3% = 11% domestic fuel surcharge starts',
            '[USPS January 2027 filing](/intelligence/analysis/usps-january-2027-price-filing-fuel-surcharge-repricing-fee)',
          ],
          [
            '2027-01-20',
            'CBP',
            'Electronic Entry Type 13 mandatory in ACE for covered international postal shipments (otherwise formal entry)',
            '[CBP Entry Type 13](/intelligence/analysis/cbp-entry-type-13-mandatory-jan-20-2027)',
          ],
          [
            '2027-01-31',
            'Walmart',
            'Customer Favorites referral-fee discount window caps out no later than January 31, 2027',
            '[Walmart Customer Favorites](/intelligence/analysis/walmart-customer-favorites-incentive-ends-jan-31-2027)',
          ],
          [
            '2027-02-01',
            'Amazon FBA',
            'Storage utilization surcharge ends; aged inventory merges into age-based monthly storage; low-inventory-level fee updates',
            '[Amazon 2027 FBA fees](/intelligence/analysis/amazon-2027-fba-fee-changes-storage-low-inventory)',
          ],
        ],
      },
    },
    {
      id: 'forecast-watch',
      title: 'Forecast scorecard watch',
      paragraphs: [
        '[Forecast] All 12 forecasts logged in Edition 1 (October 14, 2026) of the [Intelligence Dossier](/intelligence/dossier) remain open on our [forecast scorecard](/intelligence/forecasts) as of 2026-12-24. Four near-term calls (F1-F4) resolve on 2027-01-31, and four structural calls across Amazon fees (F5), agentic commerce (F7, F12), and tariffs/customs (F8, F10) carry into 2027. No forecast is scored hit or miss here until its resolve-by dataset closes.',
      ],
      table: {
        caption: 'Status of the eight forecasts directly tied to this Year-in-Review (as of 2026-12-24)',
        headings: ['ID', 'Status', 'Resolve By', 'Confirm / Kill Triggers to Watch'],
        rows: [
          [
            'F1',
            'Open',
            '2027-01-31',
            'US online holiday sales (Nov 1-Dec 31) >=6% YoY. Confirm: Adobe/Salesforce/Census Q4 prints. Kill: UMich <44 plus parcel disruption.',
          ],
          [
            'F2',
            'Open',
            '2027-01-31',
            'Effective Q4 residential parcel inflation >=8% despite 5.9% GRIs. Confirm: carrier surcharge tables and shipper invoices. Kill: surcharge rollbacks.',
          ],
          [
            'F3',
            'Open',
            '2027-01-31',
            'AI-referred Cyber Week retail traffic >=2x YoY with conversion premium >=25%. Confirm: Adobe holiday telemetry. Kill: premium compresses below 25%.',
          ],
          [
            'F5',
            'Open',
            '2027-04-30',
            'Amazon 2027 US fees avoid headline referral hike while raising net cost via surcharge/restructure layering. Confirm: Nov 5 announcement kept April 2026 surcharge and raised FBA +$0.19/unit avg. Kill: flat, surcharge-free schedule.',
          ],
          [
            'F7',
            'Open',
            '2027-04-30',
            '>=1 additional top-10 US marketplace (ex-Amazon) signs formal agent-access integration (UCP/ACP successor). Confirm: platform announcements. Kill: industry-wide agent blocking.',
          ],
          [
            'F8',
            'Open',
            '2027-10-14',
            'US average effective tariff rate moves >=2 points from ~10.9%. Confirm: Yale Budget Lab series. Kill: 12 months of rate stability.',
          ],
          [
            'F10',
            'Open',
            '2027-07-01',
            'De minimis is not restored before July 2027 statutory repeal. Confirm: Federal Register / CBP enforcement (including Jan 20 Entry Type 13). Kill: Congressional reversal.',
          ],
          [
            'F12',
            'Open',
            '2027-10-31',
            'Agentic commerce exceeds 2% of US ecommerce sessions by Oct 2027. Confirm: Adobe/Contentsquare session-share data. Kill: platform-wide agent blocking or consumer disinterest.',
          ],
        ],
      },
    },
    {
      id: 'concrete-actions',
      title: 'Concrete actions for the next 30 days',
      paragraphs: [
        '[Hypothesis] Treat the week between Christmas and January 15 as a unit-economics audit window, not a wait-and-see period. Four workstreams protect Q1 2027 contribution margin before settlement deductions hit:',
      ],
      bullets: [
        'Margin protection: Run every FBA SKU through Amazon’s Fee Change Comparison dashboard in Profit Analytics and re-model lightweight residential DTC SKUs with USPS +5.9% average base rates plus the 11% domestic fuel surcharge starting January 17. Flag any SKU whose net margin falls below your floor after both changes.',
        'Bids and promotions: Lower target ACoS / TACoS ceilings on sub-$25 FBA SKUs ahead of January 15 so ad bids do not spend into a thinner post-fee margin, and verify that any TikTok Shop high-value (post-Dec 31), Etsy Share & Save (post-Jan 4), or Walmart Customer Favorites (post-Jan 31) promo rules are turned off or repriced on their cutoff dates.',
        'Fulfillment and inventory: Pull an FBA inventory-age report this week and identify every unit that will pass six months of age on February 1, 2027; liquidate, promote, or remove slow movers before the unified age-based storage rate begins, and audit 30-day forward coverage ahead of the low-inventory-level fee update.',
        'Q1 2027 launch and compliance checklist: Confirm with international postal carriers and customs brokers before January 20 that any inbound mail shipment carrying Section 201, 232, or 301 duties or PGA jurisdiction is mapped to electronic Entry Type 13 in ACE—and treat AI shopping-agent traffic as a measured test channel with conversion tracking, never as a substitute for verified paid or organic demand.',
      ],
    },
    {
      id: 'method-limits',
      title: 'Method limits and exclusions',
      paragraphs: [
        '[Observed] Archive cutoff: 2026-12-24T10:00:00Z (UTC). Starting from 8,517 records dated 2026-01-01T00:00:00Z through 2026-12-24T10:00:00Z in our [Intelligence](/intelligence) archive, we excluded 764 ineligible records (not marked relevant, relevance score below 5, or missing normalized title/domain), 40 records under our editorial source-exclusion policy, and 223 duplicate records. Deduplication key: normalized (domain, lowercase single-space trimmed title), retaining the earliest published_at and record id. Final audited dataset: 7,490 unique eligible headlines across 30 unique domains (8,517 - 764 - 40 - 223 = 7,490).',
        '[Observed] Ingestion baseline gaps and exclusions: January (77 titles, 2 domains, 26 active days) and February (114 titles, 8 domains, 26 active days) reflect early-year source onboarding. From March 1 through December 23, there were 0 zero-article days, with monthly volume ranging from 648 to 891 titles across 13-19 domains in March-August before dipping to 355 titles in September (14 domains). October totaled 615 titles (15 domains), of which 97 eligible titles dated October 12-18 are excluded from the Fall cohort and from any trend claim. November totaled 814 titles (14 domains), and December is a partial month with 621 titles (12 domains, 24 active days) through 2026-12-24T10:00:00Z.',
        '[Observed] Pillar and marketplace counts use deterministic title-regex rules rather than full-body reading or stored platform tags, so body-only mentions are undercounted and buckets overlap when one headline matches more than one pattern. Headline counts and equal-weighted domain share measure publisher attention—never verified merchant demand, ad spend, GMV, or sales. All rates and effective dates in this report were verified directly against primary official announcements or Federal Register filings on 2026-12-24. AI-assisted research and review.',
      ],
    },
    {
      id: 'faq',
      title: 'Frequently asked questions',
      paragraphs: [],
      bullets: [
        'How many 2026 headlines were audited for this Year-in-Review? [Observed] Through 2026-12-24T10:00:00Z, we screened 8,517 records dated in 2026, excluded 764 ineligible rows, 40 editorial exclusions, and 223 duplicates on normalized (domain, title), leaving 7,490 unique eligible headlines across 30 unique domains.',
        'Why do raw headline counts and equal-weighted domain shares disagree so sharply on logistics? [Observed] One freight publisher (freightwaves.com) supplied 2,596 of the 7,490 titles (34.66%), and the top five sources supplied 73.95%. Logistics accounted for 21.31% of raw headlines (1,596 titles across 15 domains) but 6.15% on an equal-weighted 30-domain basis, whereas Amazon led equal-weighted share at 27.53% (1,182 titles across 22 domains).',
        'Which Q1 2027 dates carry the highest immediate margin risk for marketplace sellers? [Observed] Amazon FBA fulfillment fees rise $0.19/unit on average on January 15, 2027 (with the April 2026 fuel/logistics surcharge unchanged); USPS domestic shipping prices rise 5.9% on average with an 11% domestic fuel surcharge on January 17; CBP Entry Type 13 becomes mandatory for covered international mail on January 20; and Amazon’s unified age-based storage and updated low-inventory-level fee take effect February 1.',
        'Does rising Fall AI headline share prove that agentic commerce already drives meaningful merchant sales? [Observed] No. In the matched 11-domain cohort, equal-weighted AI share rose from 15.82% in Spring to 18.01% in Fall, which measures publisher attention—not verified merchant demand, ad spend, or conversion. Track Forecasts F3 (resolve-by 2027-01-31) and F12 (resolve-by 2027-10-31) for session and conversion telemetry.',
      ],
    },
  ],
  sources: [
    {
      label: 'Amazon Selling Partners — Update to US Referral and Fulfillment by Amazon fees for 2027 (Nov 5, 2026)',
      href: 'https://sellingpartners.aboutamazon.com/update-to-us-referral-and-fulfillment-by-amazon-fees-for-2027',
      context: 'Re-read 2026-12-24: Jan 15, 2027 FBA +$0.19/unit average (~0.8% ASP), unchanged April 2026 fuel/logistics surcharge, and Feb 1, 2027 storage and low-inventory-level fee restructure.',
    },
    {
      label: 'USPS Newsroom — Postal Service Recommends Shipping Price Adjustments for 2027 (Nov 12, 2026)',
      href: 'https://about.usps.com/newsroom/national-releases/2026/1112-usps-recommends-shipping-price-adjustments-for-2027.htm',
      context: 'Re-read 2026-12-24: Jan 17, 2027 +5.9% domestic average increase and 11% domestic fuel surcharge (permanent 8% + 3%, reevaluated July 2027).',
    },
    {
      label: 'Federal Register — Domestic Competitive Products Pricing and Mailing Standards Changes (91 FR 74481, Nov 19, 2026)',
      href: 'https://www.federalregister.gov/documents/2026/11/19/2026-23595/domestic-competitive-products-pricing-and-mailing-standards-changes',
      context: 'Re-read 2026-12-24 via Federal Register API: confirms Jan 17, 2027 effective date for USPS competitive product price and mailing standards changes.',
    },
    {
      label: 'U.S. Customs and Border Protection — International Mail Entry Type 13 Mandatory Implementation Date Extended to Jan. 20, 2027 (Oct 14, 2026)',
      href: 'https://www.cbp.gov/newsroom/national-media-release/international-mail-entry-type-13-mandatory-implementation-date',
      context: 'Re-read 2026-12-24: extends compliance date from Oct 22, 2026 to Jan 20, 2027 for electronic Entry Type 13 in ACE on covered international postal shipments.',
    },
    {
      label: 'Federal Register — Indefinite Suspension of the De Minimis Exemption for Mail Shipments and New Postal Informal Entry Process; Delayed Compliance Extension (91 FR 66638, Oct 22, 2026)',
      href: 'https://www.federalregister.gov/documents/2026/10/22/2026-21600/indefinite-suspension-of-the-de-minimis-exemption-for-mail-shipments-and-new-postal-informal-entry',
      context: 'Re-read 2026-12-24 via Federal Register API: official Federal Register delayed-compliance extension notice for postal entry requirements.',
    },
    {
      label: 'MarketplaceBeta — Fee Changelog',
      href: 'https://marketplacebeta.com/fees/changelog',
      context: 'Verified 2026 marketplace fee history, including Oct 16 eBay 13.6% update and Oct 21 TikTok Shop published 6% vs. unconfirmed 8% note.',
    },
    {
      label: 'MarketplaceBeta — Forecast Scorecard (Edition 1)',
      href: 'https://marketplacebeta.com/intelligence/forecasts',
      context: 'Public ledger of all 12 open forecasts (F1-F12), confirm/kill indicators, and resolve-by dates.',
    },
  ],
}
