# MB-PACK-001 v1 · MarketplaceBeta Research · December 25, 2026

Question fixed before execution: can a headline piece count determine the Google Merchant Center multipack field? Test one SKU family of fictional identical cable clips. Use every total from 2 through 24 inclusive and every whole-number packing arrangement at that total, once. A manufacturer sales unit can be a single clip or a factory packet. The retailer sells one or more intact, identical sales units. No mixed bundles, broken packs or missing observations in the clean grid. This is a counterexample search, not a representative sample.

Reference: follow the field definition in Google Merchant Center Help, https://support.google.com/merchants/answer/6324488?hl=en (undated live guidance read December 25, 2026). Omit the field for a single factory pack. Otherwise use the count of identical manufacturer units combined by the retailer. Our evidence checks are an internal proposal. They are not Google requirements.

Protocol: generate the key from the seller's grouping. Compare copying the headline number, omitting every field and a lookup with matched factory and assembly records. Count exact decisions and omissions. Bound any deterministic total-only rule by the number of distinct outputs per total. Stress the lookup with four separate changes on every row: missing factory count, inconsistent assembly count, wrong offer and old revision. Require HOLD for every damaged row. Finally change both counts together to a different valid arrangement. This is a deliberate negative control for arithmetic consistency.

Run in this directory with Python 3.11+ and no packages:
    sha256sum -c SHA256SUMS
    python3 check.py > check.json
    diff results.json check.json
    python3 check.py examples.json

The grid must include 23 totals and six distinct decisions at 12 pieces. Each constant strategy should get one case per total right. Inspect all clean and perturbed cases in results.json. The example decisions must be OMIT, 2, HOLD, HOLD in that order. See review.md for the contract. The calculator reads local files, takes no live actions and has no product lookup. Ground truth and the complete records share the same construction, so the clean check tests implementation only.

Credit MarketplaceBeta Research, MB-PACK-001 v1, 2026-12-25, https://marketplacebeta.com/intelligence/analysis/google-merchant-center-multipack-audit when reproducing this synthetic exercise. Local replication and adaptation of these original examples with attribution. Existing repository license for covered code. External documentation is linked only and retains its own terms.
