# Google AI share of voice | MB-SOV-001 v1

MarketplaceBeta Research, 2026-12-28. AI-assisted analysis and review.
Study https://marketplacebeta.com/intelligence/analysis/google-ai-share-of-voice-impressions
Metric definition and display conditions checked 2026-12-28 at https://support.google.com/merchants/answer/17200695?hl=en

All inputs and scenarios are original synthetic examples. No merchant data, API traffic or model output. This is a sensitivity test of an exact fraction, independent of how a dashboard rounds or aggregates it.

From this directory with Python 3.9+ and standard library only, run

    sha256sum -c SHA256SUMS
    python3 check.py > replay.json
    cmp results.json replay.json

A successful check exits zero. The manifest covers the other six files. Use review.md for the separate single-record mode.

job.json fixes starting own and combined impressions at 100 and 1000. The new share is 20 percent. Python range uses start, exclusive stop and step. For every combined total from 5 through 2000 in steps of 5, multiply by 0.20 and compare with 100. All 400 totals allow whole impressions. No missing grid rows or exclusions. results.json includes every row in column order, counts and seven screen outputs in changes order, each change overlaid on reference. Expect 99 down, one flat and 300 up. Choosing a different upper bound changes the mix. This grid has no probability weights. chart.svg uses rows 50, 100 and 200 counting from one. Compare total and own counts of 250/50, 500/100 and 1000/200. Three ambiguous displays stop, one late window waits, one scope change stops, two positive pairs permit share reporting only. The prompt is a template, not a model benchmark.

For reuse cite MarketplaceBeta, the study URL, date and version. Keep the synthetic label and identify modifications. Existing site and repository terms apply. No third-party content or additional rights are granted here.
