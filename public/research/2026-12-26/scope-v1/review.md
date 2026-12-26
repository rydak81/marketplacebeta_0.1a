# Before approving a bulk edit · MB-SCOPE-001 v1

1. Pick a closed promotion. Ask the buyer for the exact SKU list, intended field, change, exclusions and date. Require the same product-level instruction throughout the proposed batch. Route variant edits and different instructions separately. Keep the original approval private.
2. Independently export every sibling for each product, even inactive colors. Reconcile the revision and product counts against the master catalog. Use local, anonymous, case-sensitive IDs. Remove customer and supplier details. Keep the SKU-to-ID key private.
3. Copy example.json to job.json. Set complete to false while preparing it. Replace roster with objects containing a product ID and its skus array. Replace targets with the requested SKU IDs. Use unique JSON keys and nonempty ID strings. Set complete to true only after reconciling the roster. Run python3 scope.py job.json. Without a filename the script replays the published fixture, so always supply your filename for an operator check.
4. Stop for any error, HOLD or missing evidence. If partial contains a product, remove it from the proposed batch and list extra IDs for the buyer. Never drop a requested item silently. Reconcile the IDs on both work lists to the original brief. REVIEW only permits comparing the proposed plan with the brief. No live writes.
5. Test the assistant before showing it the answer. Ask it to identify requested SKUs, products, unrequested siblings and unresolved conflicts using only these records as data. Require exact IDs and no tool actions. Score missed extras, invented extras and decisions against an independent human key. Require all sets to match and zero unsupported approvals. Keep a dated copy of the roster revision, output, decision and reason. Recheck the current catalog before any future manual confirmation.

## Controls for the supplied fixture

- Both cap colors alone should return REVIEW with no extras.
- Only T-ink should return HOLD with T-red and T-sand.
- Unknown or repeated targets, a SKU assigned twice or complete set to false should stop with a nonzero exit code.
- Negative control. On a disposable copy, target T-ink and T-sand. Delete T-red from the roster and falsely leave complete set to true. The checker will return REVIEW. Verify that the independent master export catches the omission. If both files came from the same filtered export, stop and obtain a separate source.
