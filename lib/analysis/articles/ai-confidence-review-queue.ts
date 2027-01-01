import type { AnalysisArticle } from '@/lib/analysis/types'

export const article = {
  "slug": "ai-confidence-review-queue",
  "seoTitle": "Which five AI listing edits should you review?",
  "headline": "Which five AI listing edits should you review?",
  "metaDescription": "Test whether an AI confidence score helps you catch bad listing edits. Replay a 20-SKU example and audit your own review order offline.",
  "dek": "You have time to check five listing edits before upload. A better confidence score still lets the same two pack-count errors through. Here’s how to find that blind spot in your own catalog.",
  "publishedOn": "2026-12-31",
  "updatedOn": "2027-01-01",
  "author": "MarketplaceBeta Research",
  "reviewMode": "automated",
  "readTime": "7 min",
  "tags": [
    "Ecommerce AI",
    "Catalog operations",
    "Human review"
  ],
  "forecastIds": [],
  "newsletterSource": "campaign_ai_measurement",
  "takeaway": "Give a new scoring system the same five review slots as your current process. Which mistakes does it bring to a human, and which mistakes would still reach the listing?",
  "cover": {
    "src": "/images/analysis-covers/ai-confidence-review-queue.jpg",
    "alt": "Gloves and socks illustrate the two pack-count mistakes that escaped both review queues. Of 20 synthetic edits, five were checked and two of four errors were caught.",
    "caption": "Both scoring systems sent the same five edits to review. The gloves and socks illustrate the two errors left outside that cutoff."
  },
  "sections": [
    {
      "id": "order",
      "title": "Five checks before the listings go live",
      "paragraphs": [
        "Your agent drafts pack counts for 20 apparel listings. You can check five against the supplier sheet before upload. If a three-pack of gloves is advertised as six, a customer could order twice the quantity you will actually ship. Which five edits should get your attention?",
        "We tested that decision on 20 synthetic edits with four known errors. The two ranked queues both selected rows 1–5. Here are apparel examples for the four wrong rows. The row IDs, right-or-wrong labels and review decisions come from the published sample. The products and quantities below are illustrations we added to make those decisions visible."
      ],
      "figure": {
        "src": "/images/analysis-covers/ai-confidence-review-queue.webp",
        "alt": "Both ranked queues check rows 1–5 of 20. They catch the shirt and hat pack-count errors on rows 3 and 5 and miss the glove and sock errors on rows 12 and 19.",
        "caption": "Five checks caught half the errors. The four row outcomes come from the synthetic dataset. The apparel examples illustrate what each error would look like on a listing."
      },
      "bullets": [
        "Caught · PACK-03, shirts. The supplier sheet lists two shirts per pack. The draft promises three. The reviewer changes the count back to two.",
        "Caught · PACK-05, hats. One beanie ships per order. The draft says two. The reviewer removes the two-pack claim.",
        "Missed · PACK-12, gloves. The carton holds six pairs, but the sellable pack holds three. The draft advertises six pairs. Both profiles put this edit below the five-review cutoff.",
        "Missed · PACK-19, socks. The source lists three pairs. The draft says three individual socks. The number matches, but the selling unit changed. Neither queue sent it to a reviewer."
      ]
    },
    {
      "id": "scores",
      "title": "Why the better score missed the same gloves",
      "paragraphs": [
        "The binary label answers one question. Did the proposed quantity AND unit match the approved sellable SKU? A human assigns y = 1 for correct and y = 0 for wrong. Before that check, p is the agent’s stated probability that the edit is correct, written as a decimal. In this experiment we assigned those probabilities ourselves.",
        "Binary Brier score = sum of (p − y)² across all edits, divided by the number of edits. Smaller is better. The scikit-learn link gives the definition. Our [replay code](/research/2026-12-31/confidence-v1/audit.py) calculates it directly with standard Python.",
        "Take the wrong glove edit, so y = 0. Bold gave it 95% confidence, so (0.95 − 0)² = 0.9025. Soft gave it 85%, so (0.85 − 0)² = 0.7225. For a correct edit at 95%, the same calculation gives (0.95 − 1)² = 0.0025. A confident wrong answer costs the score much more than a confident right one.",
        "Across all 20 rows, Bold scored 0.174375 and Soft scored 0.146875. Yet Bold put rows 1–5 at 30% and the rest at 95%. Soft put the same groups at 60% and 85%. Sorting lowest confidence first still sends the same five SKUs to a human. The glove and sock edits stay unchecked. The experiment shows why review missed them. It did not test why a model would generate either error."
      ]
    },
    {
      "id": "decision",
      "title": "Was that a good use of five reviews?",
      "paragraphs": [
        "Three of the five reviewed edits were already correct. Two needed fixing. The other two errors sat in the 15 unchecked edits. These are the numbers a catalog lead can use to evaluate a queue."
      ],
      "bullets": [
        "Review yield = errors caught ÷ edits checked = 2 ÷ 5 = 40%. This tells you what share of the reviewer’s workload produced a correction.",
        "Error coverage = errors caught ÷ all verified errors = 2 ÷ 4 = 50%. You can measure it here because every edit has a known outcome. A live log of flagged rows alone cannot tell you how many errors escaped.",
        "Random review would catch 5 × (4 ÷ 20) = 1 error on average. Both ranked queues caught two, but so did checking the first five rows in file order. Against that existing workflow, the ranked queue gained zero catches on this batch."
      ]
    },
    {
      "id": "ties",
      "title": "What if every edit gets the same confidence?",
      "paragraphs": [
        "The flat profile gave all 20 edits 80% confidence and scored 0.160000, between Bold and Soft. With all scores tied, file order decides who gets checked. The original first five catch two errors. Reverse the file and the first five catch one. Across every possible five-row selection, the average is one.",
        "Capacity matters. If you hold every edit below 50% confidence, Bold sends five edits and Soft sends none. Set your review budget before comparing systems."
      ],
      "figure": {
        "src": "/research/2026-12-31/confidence-v1/chart.svg",
        "alt": "Of 15,504 sets of five edits, 4,368 caught zero errors, 7,280 caught one, 3,360 caught two, 480 caught three and 16 caught four.",
        "caption": "All five-edit selections from the fictional batch. A random draw matches or beats the two errors found by both ranked lists in 3,856 of 15,504 cases."
      }
    },
    {
      "id": "pilot",
      "title": "Put it to work on your next catalog upload",
      "paragraphs": [
        "Start with one completed batch of pack-count edits that someone can check in full. Save the proposed quantity and unit, sellable SKU, source row, model version and original confidence before revealing the answer. Confirm labels against the approved SKU sheet. If the source is missing or describes only the outer carton, leave the edit on hold.",
        "Give the listing agent this instruction before the next time it drafts a listing. “For each pack-count edit, return the proposed quantity, selling unit and exact source row for this SKU and variant. If the only evidence is a case count, the units conflict, or the source is missing, hold the edit for a person. Keep the listing unchanged until the hold is cleared.” This rule would flag the carton-versus-pack conflict in the glove example even with 95% confidence. Test that behavior on your catalog.",
        "For an offline replay, save one row per edit as sku,correct,confidence and run python3 audit.py local.csv 5. Keep required holds separate and charge their reviews against your real capacity. Compare competing queues on the same remaining rows with the same remaining slots. Use the [offline checker](/research/2026-12-31/confidence-v1/audit.py) and [pilot instructions](/research/2026-12-31/confidence-v1/review.md).",
        "On a second fully checked batch, compare the exact SKUs caught and missed against your current order. Keep your current process if the new queue adds no catches or lets a critical quantity error through that you used to catch. If it consistently improves coverage, pilot it with human release approval and randomly audit some skipped rows. Track corrected quantities now. Measure returns or refunds separately before claiming a financial benefit."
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
