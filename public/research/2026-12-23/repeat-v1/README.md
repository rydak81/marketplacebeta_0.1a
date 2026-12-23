# MB-REPEAT-001 v1 · December 23, 2026

Protocol written before execution. Can an offline candidate with more consistently passed case types cover less of a shop's work? Contrast equal volume against a deliberately uneven synthetic inbox. The only link between the benchmark and the shop is the choice of illustrative counts. There is no mapping of models or source scenarios to fictional tickets.

Source for aggregate arithmetic only: Artificial Analysis, AA-InboxBench launch article, Dec 21 2026, accessed Dec 23, https://artificialanalysis.ai/articles/aa-inboxbench . Each row in inputs.json gives 15 scenarios, total run passes across three attempts per scenario, cases passing at least once and cases passing all three. For Astra the reported 86.7% at least once implies 13/15 after rounding. Reconstruct all integer histograms with those totals. Require unique solutions. Aggregate arithmetic does not reproduce the external model trials.

Enumerate all subsets of 8 or 9 consistently passing classes among the same 15 fictional queues. Count each subset once. Score by summing its ticket counts. Compare extrema against sorted sums. Under equal volumes, every set of nine must cover more tickets than every set of eight. No seed, customer records, missing volumes or exclusions. A case passing three times is only a screening candidate. Weights are authored, and assignments are possibilities, not frequencies, chances or cost estimates.

Run with Python 3.12 standard library in the distribution directory:
    sha256sum -c SHA256SUMS
    python3 replay.py > check.json
    diff results.json check.json
    python3 replay.py sample.csv

The default output includes all distinct totals and their multiplicities, the extremal subsets and the reconstructed histograms (zero through three passes). No intermediate cases need downloading. Generate each subset in lexicographic order with the included code. The local CSV option is a separate shadow-mode worksheet. Read card.md first. All artifacts except the aggregate arithmetic are original synthetic examples or instructions. No third-party text, raw responses, logos or private data included. Cite MarketplaceBeta Research, MB-REPEAT-001 v1, December 23, 2026 and https://marketplacebeta.com/intelligence/analysis/ai-inbox-repeatability . For inspection, citation and local replication. Repository license applies to covered code. No additional rights granted to external benchmark materials.
