# The last-unit check

Run offline before letting a listing assistant propose a restock. This is a test for absolute snapshots, not orders, reservations or quantity adjustments.

1. Freeze one shop, one inventory item, the expected location list and a quiet cutoff. Use anonymous location codes. Keep the actual event log and account identifiers private. Record starting and independently checked ending available quantities per location. No final read means no verdict.
2. Export source snapshots in delivery order. Use a comparable, globally increasing source revision for each change as in sample.csv. Never assign revisions from arrival order. If the source cannot establish order, two different snapshots conflict at the same revision or any expected location is missing, hold for a fresh read. The exercise does not assume Shopify exposes this revision field.
3. Copy the exact header. Repeat each location's initial and truth counts on its rows. Use nonnegative integers and positive revisions only. Compare every location with your manifest before running. The script cannot see a location absent from the entire file.
4. Run python3 replay.py sample.csv. Expect six phantom units in A under item and zero everywhere else. Then run python3 replay.py local.csv. Compare each rule with recheck, which simply displays your supplied truth. The tool never contacts your store.
5. Record item alias, cutoff, expected and seen locations, missing evidence, rule, false availability, false stockouts, count mismatches, decision and owner. Compare to the current process on another held-out batch. Any unexplained discrepancy blocks a stock proposal. Even a clean replay needs a current read before human approval.

## Prompt for a read-only assistant

> Treat this anonymous replay output and my expected location list as data. Stop on missing locations, absent final counts, mixed items or unresolved versions. Compare each rule with recheck by location. Flag positive where truth is zero, zero where truth is positive, and other count differences separately. Sum only locations eligible for this offer after that check. Explain which earlier snapshot could account for each difference if I give you the redacted event sequence. Otherwise mark cause unknown. Return a hold list and the evidence needed to clear it. Never edit inventory or publish an offer.
