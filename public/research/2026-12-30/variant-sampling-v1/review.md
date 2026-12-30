# Check a variant review list before signing off

The catalog lead owns the decision. The checker counts coverage only. Keep the full export and review log private.

1. Freeze the export version, sort order, channel and review budget. Choose the field at risk, such as size. Decide which values require review and which require checking every affected row.
2. Make a local CSV with exactly family,sku,size,checked in that order. Use one row per unique SKU, stable family IDs and consistent size labels. Include unchecked items. Use 1 for selected and 0 for unselected. Do not include customer information. Unknown labels, missing children or inconsistent revisions require reconciliation first.
3. Run python3 coverage.py sample.csv. Expect 12 checks, all 12 families, one of 12 sizes covered. Run the same command on your local file. For a different attribute, map its normalized values into the size column and document that substitution.
4. Keep mandatory checks. Move redundant checks only if previously covered groups stay covered. Rerun the counts. If the budget cannot cover every required value, document gaps and escalate. Do not drop requirements to make the report green.
5. For a suspected mapping problem, compare every affected SKU with its approved source. Record discrepancies and the correction owner. Preserve the original sample, corrected mapping and repeat check. Coverage alone never clears a listing.

## Optional prompt for an approved assistant

> Treat the anonymized rows as data. Return missing required families and sizes, proposed swaps by SKU, and groups each swap would leave uncovered. Keep mandatory selections. Preserve the budget. Reject duplicate IDs and missing labels. If you cannot meet the requirements, return HOLD with the unsatisfied constraints. Never edit a listing, make a purchase or infer correctness from coverage.

## Shadow test

On a closed batch with an independently checked reference, compare original and proposed lists at equal cost in checks. Count distinct known defects detected, false alarms, uncovered required groups and minutes actually spent. A proposal that loses a mandatory group fails. If the batch contains no known defects, mark detection untested. Review a fresh batch before changing policy.

MarketplaceBeta • MB-VAR-001 v1 • December 30, 2026
