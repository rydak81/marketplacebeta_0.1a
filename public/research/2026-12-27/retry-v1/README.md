# MB-RETRY-001 v1 · MarketplaceBeta Research · December 27, 2026

Question: how much extra work can a catalog team spend recovering an inside width before the average work per supported width rises? Compare identical SKU records. This is a deterministic synthetic simulation. Neither an AI model nor a merchant system is called.

## Reproduce

Save the seven files together. Python 3.11+ requires no packages.

    sha256sum -c SHA256SUMS
    python3 retry.py > replay.json
    diff results.json replay.json
    python3 retry.py job.json

Expect six checksum passes, an empty diff and fractions 5/3 before and 3/2 after with status lower. Use the interpreter directly and keep the script offline. The JSON job is an aggregate worksheet. Do not upload a catalog.

## Inputs and ground truth

The script generates 100 fictional drawer bins in fixed order. For zero-based index i the reference width is 100+i mm for the first 80. The first 60 use mm, the next 20 use millimeters. The next 10 have empty lists. The last 10 have two conflicting widths five millimeters apart. The last 20 require abstention. No exclusions or random sampling. The keys and strings are constructed together. This can check routing arithmetic but cannot independently validate supplier accuracy.

Both parsers require exactly one string with a positive integer, one space and an allowed unit. Narrow recognizes mm. Extended adds millimeters. Stop uses narrow once. All invokes extended on every unresolved record. Single invokes extended only on unresolved records with exactly one value. Expanded uses extended first and stops. No retry overwrites an accepted value. No decimals, unit conversions, duplicate normalization, product matching or conflict resolution. A lone ambiguous value still needs review.

Inspect inputs and results by ID. A null output is a hold. Resolved means a non-null exact match to the key. A wrong non-null answer is counted separately. Attempts are first calls plus retries. Expect (attempts, resolved, held) of (100,60,40), (140,80,20), (120,80,20), (100,80,20) with no wrong answers. The figure divides attempts by resolved and rounds to two decimals. All three extended routes recover BIN-060 through BIN-079. This fixture deliberately makes the extended parser a superset. If input formats vary unpredictably or the broader pass degrades accepted rows, re-score the full outputs rather than applying the worksheet to a replacement workflow.

## Costs

Use one consistent integer unit. First-pass spend F = rows × first_cost. For A accepted widths and G incremental supported recoveries, additional spend must be strictly below F × G / A to lower average cost per resolution. Include routing and incremental review in extra_cost. Retain every failed attempt. Fixed fees, the cost of obtaining missing source data, downstream corrections and the value of different fields can change a business decision. Compare actual cash charges separately from estimated labor. Neither represents net ROI.

The extended-price sensitivity can be reproduced in quarter units. For 100 rows and 60 initial acceptances, set first_cost to 4, retry_cost to 5, retries and recovered to 20 each, and extra_cost to 0. Total 500 quarter units equals 100 extended-first calls at 5 each.

Accounting inspiration: NVIDIA, December 22, 2026, https://research.nvidia.com/labs/nemotron/dory2.0/ (read December 27). No provider scores or prices used as inputs.

Credit MarketplaceBeta Research, MB-RETRY-001 v1, December 27, 2026, https://marketplacebeta.com/intelligence/analysis/ai-catalog-retry-cost. Reproduce and adapt these original synthetic examples with attribution. Existing repository terms apply to covered code. External material remains with its source.
