# MB-STOCK-001 v1 | January 1, 2027

Study https://marketplacebeta.com/intelligence/analysis/shopify-inventory-webhook-replay

The December 31 Signal Lab freshness exercise prompted this independent business question. No lab outputs or vendor records were imported. All quantities, locations and events are fictional. Protocol and input choices were fixed before scoring. No platform traffic, lost orders or AI model performance were measured.

## Reproduce

Save all nine files in one directory. Use Python 3.9+ standard library with assertions enabled. No network or credentials needed.

    sha256sum -c SHA256SUMS
    python3 -B replay.py > replay.json
    cmp results.json replay.json
    python3 -B verify.py
    python3 -B replay.py sample.csv

Expect eight matching hashes, no comparison differences on LF systems and 36 sequences plus eight chart rows verified. See review.md for an offline pilot. The manifest excludes itself.

## Inputs and scoring

The plan gives location, global revision and absolute available units. A and B start at 3 and 2. Both can supply the same offer. A updates to 6 then 0 and B to 4 then 0. The final independent count is zero in both locations. Exhaust all delivery permutations, then remove only A’s final update and repeat, then remove only B’s instead. No other missing inputs, filtering, randomness, cancellations, safety stock or concurrent changes. The synthetic revisions provide an ordering oracle. No claim that event timestamps provide unique versions.

Arrival overwrites the named location. Item accepts a snapshot only above the greatest revision seen for the entire item, and updates only the location named. Location keeps a separate maximum for each site. Recheck uses the supplied final reference as a perfect replacement after deliveries. It is a control and requires a complete, accurate, timely read. The script neither retrieves nor authenticates the reference.

Each results.json row gives revision order and final quantities in A,B order by rule. Positive counts sequences with phantom availability. Wrong_locations counts mismatched location cells across the sequences, with twice as many cells as sequences. With all four updates expect positive counts 18, 12, 0, 0 out of 24 in rule order above. Each omission produces 6, 6, 6, 0 out of 6. Chart pools only the two omission scenarios. Sequences are possibilities, not frequencies. The verifier checks exact rows against an independent selection of eligible revisions and includes in-order, positive-stock and malformed-input controls.

## Sources and reuse

Shopify developer documentation checked January 1, 2027. Event ordering and reconciliation https://shopify.dev/docs/apps/build/webhooks and location semantics https://shopify.dev/docs/api/admin-graphql/latest/objects/InventoryLevel

Cite MarketplaceBeta, the study URL, date and MB-STOCK-001 v1. Retain the synthetic label and mark changes. Follow the [existing repository terms](https://github.com/rydak81/marketplacebeta_0.1a/blob/main/README.md#license). No separate license or database rights are granted here.
