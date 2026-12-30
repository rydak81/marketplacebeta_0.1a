# MB-VAR-001 v1 | MarketplaceBeta | December 30, 2026

Study https://marketplacebeta.com/intelligence/analysis/ai-catalog-variant-sampling

Original synthetic simulation. Signal Lab's December 29 audit-timing exercise prompted a different question about export order. This independent study does not import the earlier stream data or report a model benchmark. For periodicity see Statistics Canada, Probability sampling, systematic sampling section, updated September 2, 2021, read December 30, 2026.
https://www150.statcan.gc.ca/n1/edu/power-pouvoir/ch13/prob/5214899-eng.htm

## Reproduce

Use the same folder for all eight files, Python 3.9+ standard library, no accounts or network calls.

    sha256sum -c SHA256SUMS
    python3 coverage.py > replay.json
    cmp results.json replay.json
    python3 verify.py
    python3 coverage.py sample.csv

The manifest covers the seven other files. Expect no comparison differences. The CSV reports 144 unique SKUs, 12 checks, 12 families and one size covered. See review.md for local use.

## Design

plan.json fixes the question, rival explanation and one-based size checked for each family before scoring. Fixed and rotate start at size 1. Mixed uses one prespecified permutation, not a random sample or a search for the best schedule. No seed. All families list sizes 1 to 12 in order. On December 30 we checked every schedule against the same 181 configurations. No missing cases, exclusions or early stops. The checker sees every sampled error and cannot produce false alarms.

In results.json each raw row gives plan, pattern, one-based case number within pattern, number of wrong SKUs and number found. Size and family cases use the corresponding label. Moving case k puts the error in family f at size 1 + ((k + f - 2) mod 12). Single cases count through the grid family first, then size within each family. Clean has no error. Any positive hit triggers one alert. The chart uses size case 6.

In fixed, rotate and mixed order, expect 1, 12 and 12 alerts in 12 shared-size cases and 12, 1 and 10 alerts in 12 moving cases. Each catches all 12 family cases, 12 of 144 single cases and zero of one clean control. The 543 rows reuse scenarios. Do not pool them into a population detection rate. Different order, error patterns, uneven families and fallible reviewers can change the comparison.

## Reuse

Cite MarketplaceBeta, the study URL, date and MB-VAR-001 v1. Preserve the synthetic label and mark changes. Follow the [existing repository terms](https://github.com/rydak81/marketplacebeta_0.1a/blob/main/README.md#license). Only original fictional records and local software are included. No third-party data or new license.
