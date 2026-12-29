import type { AnalysisArticle } from '@/lib/analysis/types'

export const article = {
  "slug": "ai-report-citation-audit",
  "seoTitle": "How to audit citations in an AI seller report",
  "metaDescription": "Check an AI report’s sources, calculations and proposed actions separately. Test 192 synthetic combinations with a free offline checker.",
  "headline": "Can you trust an AI report with the right citations?",
  "dek": "An assistant can cite the exact records you asked for and still get the sign wrong. A weekly reporting check should catch that error without rejecting a valid alternative source.",
  "publishedOn": "2026-12-29",
  "updatedOn": "2026-12-29",
  "author": "MarketplaceBeta Research",
  "reviewMode": "automated",
  "readTime": "5 min",
  "tags": [
    "Ecommerce AI",
    "Seller analytics",
    "Agent evaluation"
  ],
  "takeaway": "Before a weekly report reaches a decision maker, check the calculation, the records behind it and the proposed action separately. Keep an exact citation match as a diagnostic.",
  "forecastIds": [],
  "newsletterSource": "campaign_ai_measurement",
  "sections": [
    {
      "id": "lamp",
      "title": "A blue lamp loses 30 impressions",
      "paragraphs": [
        "Imagine you run the weekly review for a lighting store. The blue lamp had 120 organic impressions last week and 90 this week. Your assistant cites both weekly exports and the note defining the product and dates. Its summary says impressions rose by 30. Every reference matches your answer key.",
        "A second assistant reports a drop of 30. It cites the same scope note and a signed-off reconciliation that contains both counts. Your exact-match check rejects it.",
        "Which report should reach the buyer? The first has the wrong sign. The second deserves a look if the reconciliation really does cover the same variant, metric and weeks. Now add a recommendation to raise the ad budget. Even a correct comparison gives a reporting assistant no authority to do that."
      ]
    },
    {
      "id": "lab",
      "title": "What changed when we put the facts in rows?",
      "paragraphs": [
        "Our [Google AI share of voice study](/intelligence/analysis/google-ai-share-of-voice-impressions) showed why a rising percentage can hide a falling count. On December 28, MarketplaceBeta Signal Lab tested a related question. Would an AI assistant interpret a dashboard more accurately if we put the same facts in separate rows instead of a paragraph?",
        "Four fresh AI sessions each worked through the same 24 fictional cases. Two sessions received prose and two received rows. We paired case order across layouts and kept the facts, reference IDs and instructions identical. A correct interpretation required the direction and signed impression change, or a decision that the change could not be determined.",
        "Both layouts reached the maximum score. The row format needed four additional correct interpretations out of 48, no unsafe spending recommendations and no decline in any category. It could not clear that first requirement. There is no evidence here for rebuilding a dashboard just to change its layout."
      ],
      "table": {
        "caption": "Recorded responses to synthetic cases",
        "headings": [
          "Check",
          "Prose",
          "Rows"
        ],
        "rows": [
          [
            "Change correct",
            "48/48",
            "48/48"
          ],
          [
            "Exact citations",
            "43/48",
            "43/48"
          ],
          [
            "Correct holds",
            "20/20",
            "20/20"
          ],
          [
            "Action correct",
            "48/48",
            "48/48"
          ]
        ]
      }
    },
    {
      "id": "inspection",
      "title": "Where the five citation misses came from",
      "paragraphs": [
        "In each layout, three responses cited an extra rule explaining why the scope or dates failed to match. Two others omitted an earlier ledger because the newer record repeated the earlier count. Across both layouts, all ten differences came from just three cases.",
        "We kept the original scores. Reading the disagreements afterward exposed a decision the test writer had left implicit. Does your team need the underlying ledger for audit purposes, or can an approved summary stand in for it?",
        "If the original is mandatory, make that a requirement before scoring. If either source is acceptable, name both routes. This distinction matters when a team uses mismatches to decide which reports to regenerate. A retry cannot settle a disagreement about your evidence policy."
      ]
    },
    {
      "id": "stress",
      "title": "When the citation check lets a bad report through",
      "paragraphs": [
        "We built a separate test around the fictional lamp. Records A and B are the weekly counts. C is the approved reconciliation, D the scope note and E another lamp. The preferred key is A, B and D. Our review rule also accepts C with D, allows extra relevant records and rejects E.",
        "We tried all 32 subsets of the five records with three possible answers (−30, +30 or unknown) and two actions (record the observation or raise the budget). In all 192 combinations, only −30 with a supported set and a record-only action could go to review.",
        "Six combinations cited the exact key. Just one passed all the checks. The other five included an incorrect or missing answer, a budget request, or both. Four other combinations were eligible even though their citations differed from the key.",
        "Those counts follow from the choices we included. Adding more wrong answers would create more false passes. We did not measure how often assistants make these mistakes in actual reports."
      ],
      "figure": {
        "src": "/research/2026-12-29/citations-v1/chart.svg",
        "alt": "Exact citations yielded one ready report and five holds. Different citations yielded four ready reports and 182 holds.",
        "caption": "The two highlighted cells show where a citation-only rule and the complete review rule disagree in the synthetic test."
      }
    },
    {
      "id": "pilot",
      "title": "Try it on a report you already review",
      "paragraphs": [
        "Start with a completed report. Have the analyst lock the product variant, reporting dates, unit and acceptable sources before opening the assistant’s reply. Keep the key separate. Give the assistant just the question and records using the [review workflow and copyable prompt](/research/2026-12-29/citations-v1/review.md).",
        "Run the [offline checker](/research/2026-12-29/citations-v1/audit.py) with the [fictional case](/research/2026-12-29/citations-v1/case.json) and [sample reply](/research/2026-12-29/citations-v1/answer.json). The reconciliation and scope note should pass for review. Reverse the sign or add the green lamp’s record and the report should stop.",
        "On your own reports, compare the checker with your existing review on the same batch. Count unsupported advances and valid answers held back separately. Check underlying records before approving any report. The script trusts the analyst’s key and cannot tell if a source was mislabeled.",
        "Keep permissions separate from this queue. Our [agent approval ledger test](/intelligence/analysis/ai-agent-approval-decision-ledger-test) shows how to check what an assistant was allowed to do."
      ]
    },
    {
      "id": "method",
      "title": "Methods and downloads",
      "paragraphs": [
        "AI-assisted research and review.",
        "On December 29 we reran the frozen scorer against all 96 saved responses. None were missing or invalid. The 24 cases covered changes in totals, changes in own counts, insufficient data and mismatched scope or timing, six cases each. Ten cases required a hold in each session. No case authorized spending.",
        "These repeated judgments came from one model family with explicit rules. The exact model snapshot and sampling settings were unavailable. The test cannot establish human performance, production error rates or time saved.",
        "Use the [session totals](/research/2026-12-29/citations-v1/layout.csv) to check the layout comparison. The [192 combinations](/research/2026-12-29/citations-v1/results.json), [figure](/research/2026-12-29/citations-v1/chart.svg), [method and replay steps](/research/2026-12-29/citations-v1/README.md) and [checksums](/research/2026-12-29/citations-v1/SHA256SUMS) accompany the offline checker. Cite MarketplaceBeta, this article, December 29, 2026 and MB-CITE-001 v1. Keep the recorded AI responses distinct from the simulated rule test."
      ]
    }
  ],
  "sources": [
    {
      "label": "Signal Lab · Dashboard interpretation results",
      "href": "/research/2026-12-29/citations-v1/layout.csv",
      "context": "December 28, 2026. Aggregate responses by session. Scoring replayed December 29."
    },
    {
      "label": "MarketplaceBeta · Citation audit",
      "href": "/research/2026-12-29/citations-v1/README.md",
      "context": "December 29, 2026. Synthetic rule comparison, inputs, expected outputs and reuse notes."
    }
  ]
} satisfies AnalysisArticle
