# MB-CONF-001 v1 | MarketplaceBeta | December 31, 2026

Study https://marketplacebeta.com/intelligence/analysis/ai-confidence-review-queue

Independent synthetic counterexample inspired by Signal Lab’s December 30 confidence exercise. All SKU keys, labels and confidence levels were constructed here. No seller records, model outputs, private lab data or third-party datasets. For the binary Brier definition see scikit-learn, accessed December 31, 2026.
https://scikit-learn.org/stable/modules/generated/sklearn.metrics.brier_score_loss.html

## Reproduce offline

Save all nine files together. Use Python 3.9+ standard library and a SHA-256 checker. From that folder run

    sha256sum -c SHA256SUMS
    python3 -B audit.py > replay.json
    cmp results.json replay.json
    python3 -B verify.py

Expect eight OK lines, identical JSON on LF systems and 60 distributions checked by enumeration. The manifest excludes itself. See review.md for local CSV input and a known-answer test.

## Method

plan.json fixes the three confidence pairs for rows 1–5 and 6–20, error positions and five-check budget before scoring. sample.csv provides all 20 invented pack edits with correctness labels and three confidence columns. Every edit takes one slot and review catches every checked error. No missing values, exclusions, tuning, random seed or stopping. Score each profile on all 20 rows by averaging (confidence minus correct) squared. Evaluate every budget from 1 to 20 on these same rows. These are repeated views of one constructed batch.

For each results.json entry take the lowest confidence rows first. In the cutoff group of tied rows choose seats without replacement. Multiply the ways of selecting the wrong rows there by the ways of filling the remaining seats with correct ones. Add errors already selected below cutoff to obtain the key in sets_by_errors_found. Values count distinct admissible sets. Weight each set equally to obtain mean_found. random_mean uses checks times errors divided by n. The verifier independently walks individual sets.

At five checks expect mean hits 1, 2, 2 and losses 0.16, 0.174375, 0.146875 for flat, bold and soft. Flat has 15,504 sets, of which 3,856 find at least two errors. Both other profiles force the same five choices. At 20 checks all find four. The contrast depends on placing two errors in the first five rows. A different error mix, severity, check time or fallible reviewer can change the decision. This example cannot estimate real model quality.

## Reuse

Cite MarketplaceBeta, the study URL, MB-CONF-001 v1 and date. Keep the synthetic label and identify adaptations. Apply the [existing repository terms](https://github.com/rydak81/marketplacebeta_0.1a/blob/main/README.md#license). No separate license or database rights are granted here.
