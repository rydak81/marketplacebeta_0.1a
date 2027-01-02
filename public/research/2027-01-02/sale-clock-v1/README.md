# MB-CLOCK-001 v1 | Google Shopping sale windows

MarketplaceBeta Research, January 2, 2027. AI-assisted research and review.
https://marketplacebeta.com/intelligence/analysis/google-shopping-sale-time-zone

Can an equal sale amount and duration hide zero overlap? We ran a deterministic synthetic comparison locally in Python. No live feed, customer records, AI model benchmark or marketplace outcome. The plan defines the fixed design. No sampling, missing cases or exclusions. Each case is one generated offer. The CSV is a separate demonstration.

## Replay in a clean directory

Save all nine files under their original names. Use Python 3.9+ with the standard library and a SHA-256 utility. Read the scripts first.

    sha256sum -c SHA256SUMS
    python3 -B clockcheck.py > replay.json
    cmp results.json replay.json
    python3 -B verify.py
    python3 -B clockcheck.py sample.csv

On macOS use shasum -a 256 -c SHA256SUMS. Use LF line endings. The manifest covers the other eight files. The replay should be byte identical on Linux. verify.py checks the JSON, chart, sample and negative controls. The generation date, time and amounts are fixed in code. Edit a separate copy and version it for a different study.

## How to interpret results.json

Each of four exports uses all four offsets and three durations once. Read the exact inputs on each case. Checkout follows the approved window. Both intervals include the start and exclude the end. Compare endpoints as UTC instants. Overlap in minutes is the later start subtracted from the earlier end, floored at zero. Subtract overlap from each duration for its exclusive minutes. Price and duration match in all 48 cases. Retaining the offset or converting to UTC each preserves 12/12 windows. Removing the zone (UTC fallback) or relabeling the local clock Z each shifts 9/12 and leaves 4/12 disjoint. An explicit-zone requirement holds all 12 missing cases including 3 aligned windows, and 9 wrongZ cases. The chart shows wrongZ only. The separate cross-check subtracts the absolute shift from duration with a floor of zero.

The mix is deliberately balanced, not a merchant frequency estimate. The test ignores ingestion timing, regional clock changes within a window, promotions with other eligibility rules and actual buyer activity. See review.md for an independent source check.

## Sources and reuse

Google Merchant Center Help, accessed January 2, 2027. Date format and default zone at https://support.google.com/merchants/answer/6324460?hl=en and sale price at https://support.google.com/merchants/answer/6324471?hl=en . No Google text, catalog records or images are redistributed.

For reuse follow the [repository terms](https://github.com/rydak81/marketplacebeta_0.1a/blob/main/README.md#license). Cite MarketplaceBeta Research, MB-CLOCK-001 v1, January 2, 2027 and the article URL. Keep the synthetic label, document any changes and preserve original results separately. No rights to third-party content are conveyed.
