import type { AnalysisArticle } from '@/lib/analysis/types'

export const article = {
  "slug": "google-ai-share-of-voice-impressions",
  "seoTitle": "Google AI share of voice doubled. Did impressions fall?",
  "metaDescription": "A seller’s guide to reading Google Merchant Center AI share of voice. Test three explanations for the same gain and run a free offline reporting check.",
  "headline": "Google AI share of voice doubled. Did impressions fall?",
  "dek": "Before you roll out a product feed edit, check what changed in the comparison. Three very different outcomes can produce the same chart.",
  "publishedOn": "2026-12-28",
  "updatedOn": "2026-12-28",
  "author": "MarketplaceBeta Research",
  "reviewMode": "automated",
  "readTime": "4 min",
  "tags": [
    "Google Merchant Center",
    "Ecommerce AI",
    "Measurement"
  ],
  "forecastIds": [],
  "newsletterSource": "campaign_ai_measurement",
  "takeaway": "Report the gain in share. Hold the wider rollout until you have separate evidence for the outcome you wanted.",
  "sections": [
    {
      "id": "decision",
      "title": "Would you rewrite the rest of the catalog?",
      "paragraphs": [
        "Imagine you added seat width to the product data for a group of dining chairs. The next Merchant Center report shows your category’s AI share of voice rising from 10% to 20%. An assistant drafts the headline “Our updated chairs got twice as many impressions.”",
        "Cross out that sentence. Even if the percentage is exact, your impressions could have fallen by half. And the category can include chairs you never touched.",
        "Google’s [AI performance guide](https://support.google.com/merchants/answer/17200695?hl=en) defines share using your AI impressions divided by the combined impressions for you and your defined competitors on related queries. The report covers organic AI traffic. To see why that matters, hold your new share steady and change only the size of the pool."
      ]
    },
    {
      "id": "experiment",
      "title": "The break-even point is half the original pool",
      "paragraphs": [
        "Start with 100 impressions for your products out of 1,000 combined. Now give your products exactly one in five impressions. A pool of 500 puts you right back at 100. Anything below 500 leaves you with fewer impressions despite the bigger share.",
        "We tested every multiple of five from 5 to 2,000 so each case had a whole number of impressions. The three cases below all produce the same 20%."
      ],
      "figure": {
        "src": "/research/2026-12-28/voice-v1/chart.svg",
        "alt": "At 20% share, your impressions fall to 50, stay at 100 or rise to 200 as the total increases from 250 to 500 to 1,000.",
        "caption": "Synthetic examples. Bar length shows your impressions. The dashed line marks your starting count."
      },
      "table": {
        "caption": "Three possible results after a 10-point gain",
        "headings": [
          "Total",
          "Yours",
          "Change"
        ],
        "rows": [
          [
            "250",
            "50",
            "−50"
          ],
          [
            "500",
            "100",
            "0"
          ],
          [
            "1,000",
            "200",
            "+100"
          ]
        ]
      }
    },
    {
      "id": "interpretation",
      "title": "What to put in the weekly report",
      "paragraphs": [
        "Use the old share divided by the new share to find the fraction of the original pool that would keep your count flat. Here, 10 divided by 20 gives one half. If a share rises from 12% to 15%, a much smaller contraction of the pool, just 20%, would erase the apparent gain in impressions.",
        "That boundary assumes exact shares. Rounded figures make it approximate. If you cannot observe the matching totals, leave impression direction unknown. Subtracting the average competitor share from 100% won’t recover the total. Google averages across competitors, and the competitor set can change.",
        "A defensible update for the hypothetical chair seller reads “Organic AI share for this category rose 10 percentage points. We still need a comparable impression count and a way to isolate the edited chairs.”"
      ]
    },
    {
      "id": "audit",
      "title": "Check the report before an assistant summarizes it",
      "paragraphs": [
        "Save the category, country, shopping stage and period alongside the edit log. Use equally long windows with the same filters. Google says data can lag by a few days. Compare complete windows and record any known competitor changes.",
        "Keep the original display. Google can show zero when impressions are insufficient. A dash can reflect missing impression data or too few competitors. Treat either as a reason to inspect the report before computing a growth rate.",
        "Try the [review instructions and AI prompt](/research/2026-12-28/voice-v1/review.md) with the [offline checker](/research/2026-12-28/voice-v1/check.py). Give it 10 and 20 as percentages with both checks marked true. Expect a conditional ratio of one half and an unknown impression direction. Change the second value to zero. The checker should stop the comparison. Reject a summary that calls that a total loss."
      ]
    },
    {
      "id": "pilot",
      "title": "Test the chair edit on its own terms",
      "paragraphs": [
        "Before the next edit, choose a group of comparable chairs. Randomly assign some to receive the verified width attribute first and leave the rest unchanged during the pilot. Save the assignment, prices, promotions and availability. Check that each intended change actually appears.",
        "If the goal is fewer sizing questions, count those questions per 100 product views in each group before and after the edit. Track missing views and stockouts separately. Read a sample of the questions to check the classification. Fewer questions alongside fewer orders deserves investigation before you expand.",
        "If the goal is orders, use a separate [order ledger](/intelligence/analysis/chatgpt-discovery-metrics-order-ledger) and review costs in the [seller tools](/tools). If you cannot connect an outcome to the assigned products, narrow the claim to the category observation."
      ]
    },
    {
      "id": "method",
      "title": "Reproduce all 400 cases",
      "paragraphs": [
        "AI-assisted research and review.",
        "On December 28, 2026, we ran a deterministic simulation with synthetic inputs. All 400 cases were retained. Impressions fell in 99, stayed flat in one and rose in 300. Extending the grid above 2,000 would add only increases. Those counts tell you how we chose the range, not how often sellers gain impressions.",
        "Seven additional checks covered positive shares, unchanged share, ambiguous displays, timing and scope. We tested the arithmetic and the reporting rules. The chair pilot and prompt are templates for your own test.",
        "Download the [method](/research/2026-12-28/voice-v1/README.md), [inputs](/research/2026-12-28/voice-v1/job.json), [full results](/research/2026-12-28/voice-v1/results.json), [chart](/research/2026-12-28/voice-v1/chart.svg) and [checksums](/research/2026-12-28/voice-v1/SHA256SUMS) alongside the checker and instructions above. Cite MarketplaceBeta, this article, December 28, 2026 and version 1. Keep the synthetic label with any excerpt."
      ]
    }
  ],
  "sources": [
    {
      "label": "Google Merchant Center Help · About AI performance insights",
      "href": "https://support.google.com/merchants/answer/17200695?hl=en",
      "context": "Checked December 28, 2026 for the share definition, filters, reporting lag and missing values."
    },
    {
      "label": "MarketplaceBeta · Share of voice simulation and method",
      "href": "/research/2026-12-28/voice-v1/README.md",
      "context": "December 28, 2026. Synthetic test with full inputs and expected results."
    }
  ]
} satisfies AnalysisArticle
