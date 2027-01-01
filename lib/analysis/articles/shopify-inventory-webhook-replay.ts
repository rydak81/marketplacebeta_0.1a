import type { AnalysisArticle } from '@/lib/analysis/types'

export const article = {
  "slug": "shopify-inventory-webhook-replay",
  "seoTitle": "Shopify inventory sync: test for phantom stock",
  "headline": "Can a late Shopify update put a sold-out item back on sale?",
  "metaDescription": "Replay 36 inventory sequences and check whether your listing assistant could reopen a sold-out offer. Includes a local checker and a stock review guide.",
  "dek": "A desk mat sells out at both locations. Your listing assistant still sees six available. The mistake can happen even when it rejects every older update.",
  "publishedOn": "2027-01-01",
  "updatedOn": "2027-01-01",
  "author": "MarketplaceBeta Research",
  "reviewMode": "automated",
  "readTime": "5 min",
  "tags": [
    "Shopify",
    "Inventory",
    "Ecommerce AI"
  ],
  "forecastIds": [],
  "newsletterSource": "campaign_ai_measurement",
  "takeaway": "Before an assistant proposes putting an item back on sale, check the latest available count at each eligible location. If a location is missing or the updates conflict, hold the offer and fetch fresh counts.",
  "sections": [
    {
      "id": "last-unit",
      "title": "How six desk mats reappear",
      "paragraphs": [
        "Imagine you sell the same desk mat from a shop and a warehouse. Your software receives a message whenever a location’s available count changes. It uses those messages to decide whether to reopen an offer on another channel.",
        "The shop reports six units. The warehouse reports four. Then the shop sells out, followed by the warehouse. The warehouse’s zero reaches your software before the shop’s zero.",
        "Your software remembers the newest update for the entire item. It accepts the warehouse zero and discards the shop zero because that change happened earlier. The shop still shows six. Every message arrived, and the software even knew their correct order.",
        "Shopify documents that webhook events can arrive out of order. Its inventory levels pair an item with a location. In this hypothetical integration the software remembers time for the item but quantities for each location. That mismatch creates the six phantom units."
      ]
    },
    {
      "id": "replay",
      "title": "The rule that worked until a message went missing",
      "paragraphs": [
        "Following Signal Lab’s December 31 work on source freshness, we tested a narrower seller question. If an assistant can identify the newest record, does it know which stock count to trust?",
        "We replayed all 24 ways those four updates could arrive. Each message carried the full available quantity for its own location and an invented sequence number showing when the change happened. A failure means the final total was positive after both locations had sold out.",
        "Applying every message as it arrived failed in 18 sequences. Keeping the newest change for the item failed in 12. Keeping the newest count separately for each location passed all 24."
      ],
      "figure": {
        "src": "/research/2027-01-01/stock-replay-v1/chart.svg",
        "alt": "False stock with all updates, then with a sellout missing. Arrival order failed 18 of 24 and 12 of 12. Item revision failed 12 of 24 and 12 of 12. Location revision failed zero of 24 and 12 of 12. A perfect final read cleared every case.",
        "caption": "Synthetic replay, January 1, 2027. The lower panel combines six orders missing the shop sellout and six missing the warehouse sellout. Counts describe possible delivery sequences, not their frequency in stores."
      }
    },
    {
      "id": "gap",
      "title": "A clean event log can still be incomplete",
      "paragraphs": [
        "Remove either sellout message. Now the location rule leaves false stock in every remaining sequence. It can reject an old count, but it has no way to see a missing zero. Retrying the same log won’t help.",
        "Shopify recommends a separate reconciliation process because delivery can fail. In the replay we replaced both counts with the known final values. That clears every case by construction. In a store, a second look at the same cached export would simply repeat the error.",
        "Ask the team to show where the final count came from and which locations it covers. A shop that cannot supply the offer should stay out of its total. A shop that can supply it but failed to return a count needs an investigation."
      ]
    },
    {
      "id": "pilot",
      "title": "Give your assistant a sold-out item to check",
      "paragraphs": [
        "Pick a closed period for one item with a verified ending count. Start with the [four-row example](/research/2027-01-01/stock-replay-v1/sample.csv) and the [offline checker](/research/2027-01-01/stock-replay-v1/replay.py). Run python3 replay.py sample.csv. The item rule should leave six at A. The location rule should leave zero at both sites.",
        "Then use anonymous records from your own system. Keep arrival order, location, starting count, an independently verified end count, source revision and available units. This test expects full snapshots. A message saying “subtract one” belongs in a different test. Never manufacture a source revision from arrival order.",
        "If your system has only timestamps and two changes tie, leave the decision open until you can check the source. The sequence numbers in our example are a convenience for the experiment.",
        "Give an assistant this instruction with the redacted output. “Compare each location with the independent count before adding anything up. Report false availability, false stockouts and quantity mismatches separately. If any location or reference count is missing, stop and list the evidence needed. Make no changes.”",
        "Use the [review checklist](/research/2027-01-01/stock-replay-v1/review.md) to compare the proposed rule with your current process on a second batch. Hold any unexplained mismatch for an operator. If the counts agree but the wrong size is offered, run the [variant coverage check](/intelligence/analysis/ai-catalog-variant-sampling). Its [SKU coverage tool](/research/2026-12-30/variant-sampling-v1/coverage.py) shows which product options your review skipped."
      ]
    },
    {
      "id": "methods",
      "title": "Reproduce the stock test",
      "paragraphs": [
        "AI-assisted research and review. On January 1, 2027, we tested one fictional item at two locations. We included every sequence under the complete and missing-message scenarios. We checked final counts only. Temporary mismatches, actual order losses and the behavior of any live Shopify app remain outside this test.",
        "Download the [method](/research/2027-01-01/stock-replay-v1/README.md), [test plan](/research/2027-01-01/stock-replay-v1/plan.json), [raw and aggregate results](/research/2027-01-01/stock-replay-v1/results.json), [chart](/research/2027-01-01/stock-replay-v1/chart.svg), [independent checks](/research/2027-01-01/stock-replay-v1/verify.py) and [file hashes](/research/2027-01-01/stock-replay-v1/SHA256SUMS). Cite MarketplaceBeta, this article, January 1, 2027 and MB-STOCK-001 v1. Keep the synthetic label and note changes under the terms linked in the method."
      ]
    }
  ],
  "sources": [
    {
      "label": "Shopify · Webhooks",
      "href": "https://shopify.dev/docs/apps/build/webhooks",
      "context": "Event ordering, delivery gaps and reconciliation. Checked January 1, 2027."
    },
    {
      "label": "Shopify · InventoryLevel",
      "href": "https://shopify.dev/docs/api/admin-graphql/latest/objects/InventoryLevel",
      "context": "Inventory quantities at an item and location. Checked January 1, 2027."
    },
    {
      "label": "MarketplaceBeta · Inventory replay",
      "href": "/research/2027-01-01/stock-replay-v1/README.md",
      "context": "January 1, 2027. Original synthetic test, assumptions and validation."
    }
  ]
} satisfies AnalysisArticle
