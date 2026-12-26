# MB-SCOPE-001 v1 · MarketplaceBeta Research · December 26, 2026

Can the requested SKU set be represented exactly by whole products? This offline exercise tests membership, without modeling any platform's interface, rendering, eligibility or edit success. BigCommerce documents product-only scope and a uniform action at https://docs.bigcommerce.com/developer/docs/ai-tools/smart-edits (undated, checked December 26, 2026).

## Reproduce

Download scope.py, example.json, results.json, colors.svg, review.md, README.md and SHA256SUMS together. Use Python 3.11 or newer, no packages.

    sha256sum -c SHA256SUMS
    python3 scope.py > replay.json
    diff results.json replay.json
    python3 scope.py example.json

Expect six checksum passes and an empty diff. The final command checks the example targets only. It must hold Mug and Tote as partial, returning M-red, M-sage, M-sand, T-red and T-sand. The figure plots exactly those five additions beside the four targets.

## Protocol and independent check

All identifiers and selections are original synthetic fixtures. The default run ignores example targets and uses all nonempty combinations of the complete roster, in increasing size and lexical order. For each subset, select all products touched and count every attached SKU as in scope. Output cases include targets, touched products, partial products, added SKUs and route. REVIEW means the sets match. HOLD means they differ. by_size summarizes cases, exact matches and maximum added SKUs. No blank, unknown or duplicate IDs are present. No weighting for actual campaigns.

The fixture has 2, 3 and 4 SKUs per product. Each SKU can be in or out, yielding 2^9 - 1 = 511 nonempty lists. A whole-product list can choose or skip each product, yielding 2^3 - 1 = 7 exact matches. Their sizes are 2, 3, 4, 5, 6, 7 and 9. Of 126 groups of four, only the complete mug set qualifies. The four-target slice is a worked example chosen to explain the buyer brief, not a separate sample. Independent variation of product sizes would change the results. If every product had just one SKU, every subset would match.

The code assumes the roster is complete, current, disjoint and trusted. It cannot prove those conditions from a file. It does not decide whether product-level status meets a merchandising requirement, infer variant inheritance or check prices. See review.md for operational controls.

Credit MarketplaceBeta Research, MB-SCOPE-001 v1, 2026-12-26, https://marketplacebeta.com/intelligence/analysis/bigcommerce-smart-edits-variant-check. Reuse the original synthetic examples with attribution and the synthetic label. Existing repository terms apply to covered code. No third-party documentation or catalog data redistributed.
