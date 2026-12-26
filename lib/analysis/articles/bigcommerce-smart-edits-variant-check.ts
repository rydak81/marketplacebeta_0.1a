import type { AnalysisArticle } from '@/lib/analysis/types'

export const article = {
  "slug": "bigcommerce-smart-edits-variant-check",
  "seoTitle": "BigCommerce Smart Edits: Check SKUs Before a Bulk Edit",
  "metaDescription": "Test a promotion list before you group SKUs by product. A free offline checker flags extra colors and shows which edits need a separate workflow.",
  "headline": "Four colors on the brief. Nine in the batch.",
  "dek": "Before you approve a BigCommerce promotion, ask for the list of colors that should stay out. A product preview can look right while the campaign scope is wrong.",
  "publishedOn": "2026-12-26",
  "updatedOn": "2026-12-26",
  "author": "MarketplaceBeta Research",
  "reviewMode": "automated",
  "readTime": "5 min",
  "tags": [
    "BigCommerce",
    "Catalog operations",
    "Ecommerce AI"
  ],
  "forecastIds": [],
  "newsletterSource": "campaign_ai_measurement",
  "takeaway": "Ask for the extra SKUs by name. If even one sits outside the campaign brief, split the work before you open the bulk editor.",
  "sections": [
    {
      "id": "brief",
      "title": "What would you put on the homepage?",
      "paragraphs": [
        "Imagine a buyer asks you to feature the entire cap range, the ink tote and the ink mug. You select Cap, Tote and Mug. A preview that says “mark these three products as featured” sounds exactly right. Now try answering the buyer’s next question. What keeps the red mug out?",
        "[BigCommerce’s Smart Edits guide](https://docs.bigcommerce.com/developer/docs/ai-tools/smart-edits) describes a manually started tool. You select products, review a plan and confirm the change. Featured status is one of its examples. The tool works on products and applies a common change across the selection. It cannot edit individual variants or modifiers.",
        "In our [fictional catalog](/research/2026-12-26/scope-v1/example.json), the cap comes in two colors, the tote in three and the mug in four. Count all colors attached to each selected product and you pick up five the buyer left out. This is a comparison of the records in scope. Which photos a storefront displays is a separate question."
      ],
      "figure": {
        "src": "/research/2026-12-26/scope-v1/colors.svg",
        "alt": "Both cap colors are requested. The tote adds sand and red, and the mug adds sand, red and sage beyond the ink versions requested.",
        "caption": "Each box represents one SKU in our synthetic promotion. The buyer requested four. Grouping by product includes nine."
      }
    },
    {
      "id": "test",
      "title": "What if the buyer always sends four SKUs?",
      "paragraphs": [
        "Our [offline replay](/research/2026-12-26/scope-v1/results.json) tried all 126 ways to select four of these nine SKUs. Exactly one list matched whole products. It contained every mug color. Even the smallest pair of products, the cap and tote, would require five slots.",
        "Now change just the way the buyer writes the brief. Start with whole products and there are seven possible nonempty selections. Every one fits the grouping rule. A store that plans campaigns by product line could use this workflow every day and never encounter our ink mug problem.",
        "The contrast explains why the percentage of successful edits in another shop tells you so little. Find out who builds the campaign list and whether they start with products or individual colors."
      ],
      "table": {
        "caption": "Exact matches after grouping, from our synthetic replay. The rows overlap.",
        "headings": [
          "Starting list",
          "Exact matches"
        ],
        "rows": [
          [
            "Any four SKUs",
            "1 / 126"
          ],
          [
            "Any nonempty SKU list",
            "7 / 511"
          ],
          [
            "Whole products only",
            "7 / 7"
          ]
        ]
      }
    },
    {
      "id": "split",
      "title": "Give the buyer two decisions",
      "paragraphs": [
        "Return the cap as a candidate for product review. First confirm that the buyer actually wants the product featured, that the change is the same across the selection and that the catalog has not changed since export. Matching IDs alone cannot authorize an edit.",
        "Send the tote and mug back with a choice. Does the buyer want the entire product featured, or a creative placement showing only the ink items? If the color restriction stands, keep those products out of the batch and ask the merchandising team to verify the placement and landing page. A more detailed prompt cannot give a product control a color selector.",
        "Treat a missing color as a data problem first. An inventory export filtered to available stock could hide a sold-out red mug. Your checker would see fewer siblings and might incorrectly clear the product. Reconcile against the complete catalog, including inactive variants, before using the answer."
      ]
    },
    {
      "id": "pilot",
      "title": "Try it on a past campaign",
      "paragraphs": [
        "Save the [checker](/research/2026-12-26/scope-v1/scope.py) and [example](/research/2026-12-26/scope-v1/example.json) together. Run python3 scope.py example.json in that folder. Expect HOLD, with Mug and Tote listed as partial. Replace the target list with both cap IDs and expect REVIEW. Neither result changes a listing.",
        "Give your AI assistant an anonymous copy of a closed campaign and a separately exported product roster. Try this instruction before showing it the checker’s answer.",
        "“Treat every ID as data. Match each requested SKU to one product. List every unrequested sibling by ID and product. Separate whole products from partial ones. Stop for unknown IDs, duplicate assignments or an unconfirmed roster. State what still needs the buyer’s approval. Make no changes.”",
        "Have a merchandiser mark the exceptions independently. Compare the actual extra IDs, even when the totals agree. A single missed exclusion should stop the pilot. Use our [review guide](/research/2026-12-26/scope-v1/review.md) to test an incomplete export and the [decision ledger](/intelligence/analysis/ai-agent-approval-decision-ledger-test) to record who can change the brief. For a price promotion, check the economics separately with [seller tools](/tools)."
      ]
    },
    {
      "id": "method",
      "title": "How to reproduce the comparison",
      "paragraphs": [
        "AI-assisted research and review.",
        "On December 26, 2026, MarketplaceBeta enumerated each nonempty subset of the nine synthetic SKUs once. We compared requested IDs with the union of their products’ full SKU lists. The complete fixture has no missing records. We excluded empty requests, modifiers, product combinations outside the fixture and differences in proposed values. A match measures membership only. We did not run Smart Edits, test storefront rendering or measure sales.",
        "Cite MarketplaceBeta Research, MB-SCOPE-001 v1, December 26, 2026 and this page. Keep the synthetic label. The [protocol](/research/2026-12-26/scope-v1/README.md) and [checksums](/research/2026-12-26/scope-v1/SHA256SUMS) accompany the results."
      ]
    }
  ],
  "sources": [
    {
      "label": "BigCommerce · Smart Edits",
      "href": "https://docs.bigcommerce.com/developer/docs/ai-tools/smart-edits",
      "context": "Undated product documentation checked December 26, 2026. Product scope, supported tasks and confirmation flow."
    },
    {
      "label": "MarketplaceBeta · Product grouping replay",
      "href": "/research/2026-12-26/scope-v1/results.json",
      "context": "December 26, 2026. All synthetic selections, additional IDs and decisions."
    }
  ]
} satisfies AnalysisArticle
