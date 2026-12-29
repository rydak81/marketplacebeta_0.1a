# MB-CITE-001 v1 | MarketplaceBeta | 2026-12-29

Study https://marketplacebeta.com/intelligence/analysis/ai-report-citation-audit

## Two distinct sources

layout.csv is an original aggregate of recorded AI judgments on synthetic data from MarketplaceBeta Signal Lab, metric-interpretation-v1, December 28, 2026. Rechecked December 29 by executing the frozen scorer on the retained responses and comparing the entire saved result. All 29 inventory hashes and six software checks passed. Source manifest SHA-256 11a73f11c209d08c0937bc7b4336f1b9369aca9421039d13ed3d66d589225871. No individual responses, private packets or model calls are distributed. Summing within layout reproduces the article totals, not the original generation. Each repeat is one AI context with the same 24 cases. Do not treat the rows as independent sellers. Expect 48 changes correct, 43 exact citation sets, 48 correct actions, 20 correct holds out of 20 unresolved, zero invalid responses in each layout. The last two columns are descriptive post hoc classifications of mismatches, three additions and two omissions per layout. They do not revise the frozen score.

All other data here describe a new offline rule test using a fictional lamp. No AI generated the 192 combinations at runtime. Python enumerates all 32 subsets of five records crossed with all three deltas and two actions, once per combination. No rows excluded. Null means no numerical answer. The synthetic key requires A, B and D for exact matching. The review rule accepts D plus either both A and B or C, with no E, correct signed change and record-only action. All known compatible additions allowed. IDs are case sensitive. This is a policy comparison, not an estimate of production accuracy.

## Replay

Use Python 3.9+ with the standard library. Download all files together. From that directory run

    sha256sum -c SHA256SUMS
    python3 audit.py > replay.json
    cmp results.json replay.json
    python3 audit.py case.json answer.json

The first commands check the eight files and byte-for-byte output. The example should return exact false and all other flags true. The script checks all five qualifying sets, totals and four bad references. The chart cross-tabulates exact against ready_for_review. Expect 1 and 5 for exact, 4 and 182 otherwise. A correct number without support, an unknown, or a budget request cannot advance. The rule trusts a human-approved key and does not check record text.

## Reuse

Cite MarketplaceBeta, the study URL, date, ID and version. Preserve both evidence labels, credit modifications and follow the existing repository terms at https://github.com/rydak81/marketplacebeta_0.1a/blob/main/README.md#license. This release includes original aggregates and fictional examples only. No separate license for private evidence is offered.
