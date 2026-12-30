import type { AnalysisArticle } from '@/lib/analysis/types'

export const article = {
  "slug": "ai-catalog-variant-sampling",
  "seoTitle": "How to sample product variants after an AI edit",
  "headline": "You checked every product family. Did you check one size?",
  "metaDescription": "Test a catalog review list for skipped sizes. Replay 543 synthetic checks of three sampling plans and run the coverage checker on your own CSV.",
  "dek": "A seller can review one SKU from every family and still miss an entire size mapping error. Here’s how to spot the gap before the next bulk upload.",
  "publishedOn": "2026-12-30",
  "updatedOn": "2026-12-30",
  "author": "MarketplaceBeta Research",
  "reviewMode": "automated",
  "readTime": "5 min",
  "tags": [
    "Catalog operations",
    "Ecommerce AI",
    "Quality control"
  ],
  "forecastIds": [],
  "newsletterSource": "campaign_ai_measurement",
  "takeaway": "Before approving a bulk edit, count which values of the edited field your review actually touched. Check every affected SKU if you find a shared mapping error.",
  "sections": [
    {
      "id": "sample",
      "title": "The review that missed every bad listing",
      "paragraphs": [
        "Imagine an AI assistant rewrites the fit notes for 12 boot styles. Each style comes in 12 sizes. A lookup error gives the sixth size the wrong fit note everywhere it appears. You have 144 listings, 12 bad notes and time for 12 spot checks.",
        "The export lists sizes in the same order under each style. Starting at the top and checking every twelfth row gives you rows 1, 13, 25 and so on. You see every style. You also read the smallest size 12 times.",
        "Move the check one size to the right with each new style. On the sixth style you see the bad note. That single hit gives you a reason to pause the batch and inspect the shared lookup."
      ],
      "figure": {
        "src": "/research/2026-12-30/variant-sampling-v1/chart.svg",
        "alt": "Two grids of 12 families by 12 sizes. Checking the first size in every family misses the faulty sixth column. A diagonal sample hits it in family six.",
        "caption": "Fictional boot catalog. Each dot costs one check. Both plans review 12 SKUs."
      }
    },
    {
      "id": "evidence",
      "title": "Same number of errors found, different batches stopped",
      "paragraphs": [
        "We moved the faulty mapping through all 12 possible sizes, one at a time. That gave us 12 versions of the same catalog, each with 12 wrong notes. We kept reviewing after the first hit so every plan used the same budget.",
        "The fixed sample found all 12 bad notes when the first size was wrong. It found none in the other 11 catalogs. Rotation found one bad note in every catalog. Add up the bad notes found across all versions and the two plans tie at 12.",
        "If the reviewer’s job is to stop a defective upload, counting individual errors hides the difference. Count how many bad batches triggered a review, too. If the job is to repair every listing, that first hit is just the start."
      ]
    },
    {
      "id": "reverse",
      "title": "When rotation fails",
      "paragraphs": [
        "Now suppose the bad value moves one position with each new style, wrapping back to the first size after the last. Think of a hypothetical import that starts each family one column farther along a sheet. We tried every starting position.",
        "A diagonal sample moves at exactly the same pace as this error. It either follows the bad notes all the way down or never touches them. The fixed sample now catches every version.",
        "We also tested a third plan that visits each size once in a mixed order chosen before scoring. It catches all shared-size failures and ten of the twelve moving ones. Another order could score differently."
      ],
      "table": {
        "caption": "Bad catalogs flagged by 12 checks",
        "headings": [
          "Fault",
          "Fixed",
          "Rotate",
          "Mixed"
        ],
        "rows": [
          [
            "One size",
            "1/12",
            "12/12",
            "12/12"
          ],
          [
            "Moving",
            "12/12",
            "1/12",
            "10/12"
          ],
          [
            "One style",
            "12/12",
            "12/12",
            "12/12"
          ],
          [
            "One SKU",
            "12/144",
            "12/144",
            "12/144"
          ]
        ]
      }
    },
    {
      "id": "choose",
      "title": "Choose the sample from the suspected failure",
      "paragraphs": [
        "Ask the person who built the edit what one wrong input could change. A bad size conversion can cross styles. A paragraph copied from the parent record can affect a whole family. A single mistyped dimension might affect just one child.",
        "Every plan caught a whole-style error because every style was represented. For an isolated mistake, each caught only 12 of the 144 possible locations. Rearranging the same 12 checks cannot improve that last count. Where you have an authoritative value for every SKU, compare the full field against it.",
        "A random starting row alone still leaves a regular twelve-row step on one size in this export. [Statistics Canada’s sampling guide](https://www150.statcan.gc.ca/n1/edu/power-pouvoir/ch13/prob/5214899-eng.htm) describes the underlying problem when list order repeats at the sampling interval."
      ]
    },
    {
      "id": "work",
      "title": "Run the check on your review queue",
      "paragraphs": [
        "Download the [offline checker](/research/2026-12-30/variant-sampling-v1/coverage.py) and the [fictional export](/research/2026-12-30/variant-sampling-v1/sample.csv). In the same folder, run python3 coverage.py sample.csv. Look for 12 families covered and just one size. Keep a copy of your current review list before making swaps.",
        "Use a local export containing every SKU, including those you skipped. Replace the sample with your own family, SKU, size and selection columns following the [review instructions and optional AI prompt](/research/2026-12-30/variant-sampling-v1/review.md). Keep required checks in place. A swap that fills a size gap can leave a family uncovered.",
        "If the list cannot cover the required values, record what remains unchecked. Use the [review queue cutoff test](/intelligence/analysis/catalog-ai-review-queue-cutoff) to consider a smaller release. The checker knows which labels were selected. It cannot tell whether the fit notes are true."
      ]
    },
    {
      "id": "method",
      "title": "Reproduce the comparison",
      "paragraphs": [
        "AI-assisted research and review.",
        "On December 30, 2026, we extended Signal Lab’s December 29 question about audit timing to the order of a product feed. This independent simulation used no merchant records or AI reviewer calls. We enumerated 180 faulty catalogs and one clean control under each of three plans. All 543 outcomes were retained.",
        "The checker always detected a selected error and never flagged a clean row. All three plans passed the clean control by construction. These counts describe the chosen patterns. They cannot tell you which pattern occurs most often in a store or how often a reviewer will miss a defect.",
        "Use the [test plan](/research/2026-12-30/variant-sampling-v1/plan.json), [full results](/research/2026-12-30/variant-sampling-v1/results.json), [chart](/research/2026-12-30/variant-sampling-v1/chart.svg), [validation script](/research/2026-12-30/variant-sampling-v1/verify.py), [checksums](/research/2026-12-30/variant-sampling-v1/SHA256SUMS) and [replay guide](/research/2026-12-30/variant-sampling-v1/README.md). Cite MarketplaceBeta, this article, December 30, 2026 and MB-VAR-001 v1. Retain the synthetic label when reusing the figures."
      ]
    }
  ],
  "sources": [
    {
      "label": "Statistics Canada · Probability sampling",
      "href": "https://www150.statcan.gc.ca/n1/edu/power-pouvoir/ch13/prob/5214899-eng.htm",
      "context": "Systematic sampling and periodic list order. Updated September 2, 2021. Read December 30, 2026."
    },
    {
      "label": "MarketplaceBeta · Variant sampling experiment",
      "href": "/research/2026-12-30/variant-sampling-v1/README.md",
      "context": "December 30, 2026. Assumptions, reference cases and replay instructions."
    }
  ]
} satisfies AnalysisArticle
