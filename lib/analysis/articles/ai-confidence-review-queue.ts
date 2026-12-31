import type { AnalysisArticle } from '@/lib/analysis/types'

export const article = {
  "slug": "ai-confidence-review-queue",
  "seoTitle": "Which five AI listing edits should you review?",
  "headline": "Which five AI listing edits should you review?",
  "metaDescription": "Test whether an AI confidence score helps you catch bad listing edits. Replay a 20-SKU example and audit your own review order offline.",
  "dek": "Two scorecards gave the same five SKUs to a reviewer. One scored best on the full catalog and the other scored worst. Here’s how to test the queue you actually use.",
  "publishedOn": "2026-12-31",
  "updatedOn": "2026-12-31",
  "author": "MarketplaceBeta Research",
  "reviewMode": "automated",
  "readTime": "5 min",
  "tags": [
    "Ecommerce AI",
    "Catalog operations",
    "Human review"
  ],
  "forecastIds": [],
  "newsletterSource": "campaign_ai_measurement",
  "takeaway": "Before you sort a review queue by AI confidence, freeze the number of checks you can afford. Count how many known mistakes those checks catch against your current order and a random draw.",
  "sections": [
    {
      "id": "order",
      "title": "The first five rows can fool you",
      "paragraphs": [
        "Imagine a seller updating pack counts on 20 listings. A box of six replacement filters has become a single filter in the draft copy. You have time for five checks before the upload. Should the assistant’s least confident edits go first?",
        "We built a fictional batch with four wrong counts, on rows 3, 5, 12 and 19. Give every edit the same 80% confidence that it’s correct. Sort lowest first, keep the original order for ties and check the first five. You catch two errors. Reverse the file and repeat. You catch one. The assistant’s scores never changed.",
        "That first result looks good because the export put two mistakes near the top. To see what the score alone buys you, give every possible set of five tied rows equal weight. The average falls to one error found. In 4,368 sets you miss all four."
      ],
      "figure": {
        "src": "/research/2026-12-31/confidence-v1/chart.svg",
        "alt": "Of 15,504 sets of five edits, 4,368 caught zero errors, 7,280 caught one, 3,360 caught two, 480 caught three and 16 caught four.",
        "caption": "All five-edit selections from the fictional batch. A random draw matches or beats the two errors found by both ranked lists in 3,856 of 15,504 cases."
      }
    },
    {
      "id": "scores",
      "title": "What a better score buys you",
      "paragraphs": [
        "Now let the assistant flag the first five as harder. Give those five a 30% chance of being correct and the other 15 a 95% chance. Call that the bold version. The soft version uses 60% and 85%. Both send precisely the same edits to the reviewer, even if you shuffle the file.",
        "Signal Lab’s December 30 confidence exercise prompted us to ask whether the score for a whole batch can choose the better queue. We used the binary Brier score. For each edit, subtract the actual result (1 for correct, 0 for wrong) from its confidence and square the difference. Average over all edits. Lower is better.",
        "Look at row 12. Both ranked lists leave it unchecked. Bold assigned 0.95 to a wrong edit, adding 0.9025 to the sum. Soft assigned 0.85, adding 0.7225. The score rewards the smaller miss, even though the same bad pack count gets through."
      ],
      "table": {
        "caption": "Five checks, four errors. Found is the mean across all ways to break ties.",
        "headings": [
          "Profile",
          "Brier ↓",
          "Found"
        ],
        "rows": [
          [
            "Flat",
            "0.160000",
            "1"
          ],
          [
            "Bold",
            "0.174375",
            "2"
          ],
          [
            "Soft",
            "0.146875",
            "2"
          ]
        ]
      }
    },
    {
      "id": "decision",
      "title": "When would you change the queue?",
      "paragraphs": [
        "If you select a system by its whole-batch score, you’d pick flat over bold and give up one catch on average in this example. You’d also pick soft over bold and gain no catches. Both comparisons matter when a vendor offers you a new scoring system.",
        "Ask which edits cross the review cutoff after the update. If none move, the reviewer still sees the same work. A score change can matter for a fixed threshold, though. With a rule to hold everything below 50%, bold holds five and soft holds none. Decide whether you’re buying a better order or changing the size of the queue.",
        "Capacity changes the answer too. With 20 checks every profile finds all four errors. If your real constraint is when the work arrives, use the [upload cutoff replay](/intelligence/analysis/catalog-ai-review-queue-cutoff)."
      ]
    },
    {
      "id": "pilot",
      "title": "Replay one completed upload",
      "paragraphs": [
        "Choose one field and a batch where someone checked every row against the source. Save the original order and the confidence logged before review. A file of escalations alone leaves you blind to mistakes outside the queue. Keep mandatory checks separate.",
        "Use the [offline checker](/research/2026-12-31/confidence-v1/audit.py) and [pilot instructions](/research/2026-12-31/confidence-v1/review.md). Give each row a unique anonymous SKU, a correctness label and its original confidence. Run python3 audit.py local.csv 5 for five checks. Compare its mean with the errors your team actually caught in its first five checks.",
        "Give your assistant only the totals and this instruction. “Compare the expected errors caught under the proposed order, random review and our current process at the same capacity. Show how many errors remain. Flag any tie that could change the decision. If the batch is incomplete or no errors occurred, stop and explain what we still need to test.”",
        "Repeat on an unseen batch before changing the workflow. If the proposed order loses to your current process or misses a critical issue your team would catch, keep the current order. Use the [seller tools](/tools) alongside the review log when planning the next upload."
      ]
    },
    {
      "id": "methods",
      "title": "Reproduce the comparison",
      "paragraphs": [
        "AI-assisted research and review. On December 31, 2026, we tested three invented confidence profiles on the same 20 synthetic edits at every budget from one to 20. We checked the calculation by listing every permissible set for each budget. All rows were included. Each check costs one slot and finds any error it touches. We placed two mistakes in the first group by design. This tests a decision rule and says nothing about how often a real model makes these mistakes.",
        "Start with the [method](/research/2026-12-31/confidence-v1/README.md), [plan](/research/2026-12-31/confidence-v1/plan.json) and [sample](/research/2026-12-31/confidence-v1/sample.csv). Compare the [results](/research/2026-12-31/confidence-v1/results.json) with the [chart](/research/2026-12-31/confidence-v1/chart.svg) using the [verifier](/research/2026-12-31/confidence-v1/verify.py) and [file hashes](/research/2026-12-31/confidence-v1/SHA256SUMS).",
        "Cite MarketplaceBeta, this article, December 31, 2026 and MB-CONF-001 v1. Keep the synthetic label and mark adaptations under the repository terms linked in the method."
      ]
    }
  ],
  "sources": [
    {
      "label": "scikit-learn · Binary Brier score",
      "href": "https://scikit-learn.org/stable/modules/generated/sklearn.metrics.brier_score_loss.html",
      "context": "Definition and scale checked December 31, 2026. The example uses the binary 0–1 scale."
    },
    {
      "label": "MarketplaceBeta · Confidence replay",
      "href": "/research/2026-12-31/confidence-v1/README.md",
      "context": "December 31, 2026. Original synthetic inputs, enumeration method and expected results."
    }
  ]
} satisfies AnalysisArticle
