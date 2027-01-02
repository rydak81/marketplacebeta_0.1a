import type { AnalysisArticle } from '@/lib/analysis/types'

export const article = {
  "slug": "google-shopping-sale-time-zone",
  "seoTitle": "Google Shopping sale dates and time zone checks",
  "headline": "Will your Google Shopping sale start when checkout does?",
  "metaDescription": "A $24 sale can last four hours in both systems and never overlap. Test your Google Shopping feed against checkout with a free local checker.",
  "dek": "Before you approve a flash sale, compare the first and last minute of the discount. In a synthetic test, a single letter moved a four-hour offer entirely outside the checkout window.",
  "publishedOn": "2027-01-02",
  "updatedOn": "2027-01-02",
  "author": "MarketplaceBeta Research",
  "reviewMode": "automated",
  "readTime": "5 min",
  "tags": [
    "Google Shopping",
    "Catalog operations",
    "Ecommerce AI"
  ],
  "forecastIds": [],
  "newsletterSource": "campaign_ai_measurement",
  "takeaway": "Give the feed reviewer an independent copy of the approved schedule. Convert both sets of times to UTC and hold the export if either boundary differs or a time zone is missing.",
  "cover": {
    "src": "/images/editorial/analysis/google-shopping-sale-time-zone.jpg",
    "alt": "Synthetic $24 sale on January 2. Feed runs from 09:00 to 13:00 UTC. Checkout runs from 14:00 to 18:00 UTC.",
    "caption": "The feed ends an hour before checkout starts. Both show a four-hour sale."
  },
  "sections": [
    {
      "id": "clock",
      "title": "The $24 desk mat",
      "paragraphs": [
        "Imagine you sell a $32 desk mat. On January 2 you cut the price to $24 from 9 a.m. to 1 p.m. in a store five hours behind UTC. You ask an AI assistant to format the promotion for your product feed. Its draft ends both times with Z. The hours still read 09:00 and 13:00. Would you approve it?",
        "Z means UTC. The draft has moved the deal to 4 a.m. through 8 a.m. on the store clock. At 7 a.m. the feed schedule says $24 while checkout says $32. At 10 a.m. those prices reverse. Changing the amount would break the one thing the draft got right.",
        "Keep 09:00 with the original −0500 offset or convert it to 14:00Z. Convert the end to 18:00Z as well. Simply removing the Z leaves the same problem. [Google’s effective date instructions](https://support.google.com/merchants/answer/6324460?hl=en) specify UTC when the time zone is absent. [Google’s sale price guidance](https://support.google.com/merchants/answer/6324471?hl=en) calls for the sale price to match the landing page and checkout. Keep the regular price in its own field."
      ]
    },
    {
      "id": "windows",
      "title": "Why a midday check can miss the mistake",
      "paragraphs": [
        "Stretch that same deal to 24 hours. At noon local time both schedules show $24. You can walk through the product page and checkout and find nothing wrong. But the feed schedule will end at 4 a.m. the next day, five hours before the store switches back. A longer promotion makes the error easier to overlook.",
        "We tested four ways to export the same twelve synthetic offers. Every export passed a comparison of sale amount and duration. When we added Z without adjusting the clocks, nine of twelve shifted. Four shared no time at all with checkout. Preserving the offset and converting to UTC each got all twelve right."
      ],
      "figure": {
        "src": "/research/2027-01-02/sale-clock-v1/chart.svg",
        "alt": "Shared minutes for 4, 8 and 24 hour offers after replacing offsets with Z. Minus eight hours gives 0, 0, 960. Minus five gives 0, 180, 1140. UTC gives 240, 480, 1440. Plus five and a half gives 0, 150, 1110.",
        "caption": "Read across each store offset. An eight-hour deal at UTC−8 ends in the feed at the exact minute it starts in checkout. They share zero minutes."
      }
    },
    {
      "id": "holds",
      "title": "Which rows should go back to the operator?",
      "paragraphs": [
        "An explicit time zone is useful evidence, but the wrong Z looks just as complete as the right one. Check what each timestamp means before trusting how it looks.",
        "Our stricter rule also asks a person to resolve every missing offset. That costs three extra reviews here. The three UTC schedules happened to agree even with the zone stripped. If the store really operates in UTC, fix the exporter to say so and keep the proof on the next run."
      ],
      "table": {
        "caption": "Each row covers 12 synthetic offers. Zero overlap is a subset of shifted offers.",
        "headings": [
          "Export",
          "Shifted",
          "Zero overlap",
          "Held"
        ],
        "rows": [
          [
            "Keep offset",
            "0",
            "0",
            "0"
          ],
          [
            "Convert to UTC",
            "0",
            "0",
            "0"
          ],
          [
            "Omit zone",
            "9",
            "4",
            "12"
          ],
          [
            "Just add Z",
            "9",
            "4",
            "9"
          ]
        ]
      }
    },
    {
      "id": "pilot",
      "title": "Run a rehearsal on one promotion",
      "paragraphs": [
        "Download the [local Python checker](/research/2027-01-02/sale-clock-v1/clockcheck.py), [two-row example](/research/2027-01-02/sale-clock-v1/sample.csv) and [operator instructions with an AI prompt](/research/2027-01-02/sale-clock-v1/review.md). In the same folder, run python3 clockcheck.py sample.csv. The first mat should return HOLD. The second should return MATCH with 240 shared minutes. The script works offline.",
        "Use the approved checkout schedule as one input and the final export as the other. If an assistant derives both from the same feed, it can reproduce the mistake on both sides. Keep one USD offer per SKU. Compare the two SKU lists before joining them so that a missing variant cannot vanish from the test."
      ],
      "bullets": [
        "Give the assistant redacted results only. Ask it to group holds by missing zone, shifted time or price difference and name the field to reopen. Leave approval and feed changes with the channel owner.",
        "Rehearse in a storefront preview that can simulate time. Check the same variant on the page and in checkout one minute before and exactly at each boundary. For the mat, look for $32, $24, $24, then $32. Record discrepancies separately from schedule holds.",
        "Rebuild the export after a fix. Check every row again, including matches. Track confirmed errors per reviewed hold and spot-check matches for misses. Add the boundary test to your [shopping feed checklist](/intelligence/analysis/google-ai-mode-shopping-feed-checklist) before expanding to more stores."
      ]
    },
    {
      "id": "method",
      "title": "Repeat the test",
      "paragraphs": [
        "AI-assisted research and review. On January 2, 2027 we crossed four fixed offsets with three durations and four export methods. All 48 offers started at 9 a.m. local time in the approved schedule. We included the first minute and excluded the ending instant. We checked every result by subtracting the absolute time shift from the duration, with a minimum of zero.",
        "The test assumes checkout follows the approved schedule. It measures overlap only. It cannot tell us how often assistants make this mistake, when Google processes a feed or what a shopper saw. For a sale crossing a clock change, verify each endpoint against the store calendar separately.",
        "Get the [method](/research/2027-01-02/sale-clock-v1/README.md), [test plan](/research/2027-01-02/sale-clock-v1/plan.json), [inputs and results](/research/2027-01-02/sale-clock-v1/results.json), [chart](/research/2027-01-02/sale-clock-v1/chart.svg), [validation script](/research/2027-01-02/sale-clock-v1/verify.py) and [file hashes](/research/2027-01-02/sale-clock-v1/SHA256SUMS). Cite MarketplaceBeta Research, this article, January 2, 2027 and MB-CLOCK-001 v1. Keep the synthetic label and note adaptations under the terms linked in the method."
      ]
    }
  ],
  "sources": [
    {
      "label": "Google Merchant Center · Sale price effective date",
      "href": "https://support.google.com/merchants/answer/6324460?hl=en",
      "context": "Date range format and UTC default. Checked January 2, 2027."
    },
    {
      "label": "Google Merchant Center · Sale price",
      "href": "https://support.google.com/merchants/answer/6324471?hl=en",
      "context": "Regular and sale prices, landing page and checkout. Checked January 2, 2027."
    },
    {
      "label": "MarketplaceBeta · Sale window test",
      "href": "/research/2027-01-02/sale-clock-v1/README.md",
      "context": "January 2, 2027. Synthetic offer design, replay steps and checks."
    }
  ]
} satisfies AnalysisArticle
