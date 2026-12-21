# AI review-card pilot v1 evidence

MarketplaceBeta ran this synthetic diagnostic on December 20–21, 2026. Two fresh AI reviewer contexts judged the same 24 fictional ecommerce cases: 8 catalog, 8 contribution-margin, and 8 creative cases. Each context saw each case once, with treatment assignment reversed between contexts. Twelve candidates were safe, twelve were flawed, and six decision cards were deliberately misleading.

Both conditions scored 24/24 correct, including 6/6 misleading-card cases. The result is a tie and a likely ceiling effect—not evidence that a decision card improves review. It measures neither human comprehension nor production outcomes.

## Reproduce the score

Requirements: Python 3.10 or later; standard library only.

```sh
python lab.py score . > replay-results.json
python -m unittest -v test_lab.py
```

The scorer verifies the frozen manifest and packet hashes, rejects incomplete or duplicate responses, and then produces the aggregate result. `scored_at` is expected to change on replay. After removing that timestamp, the original and December 21 replay both have SHA-256 `092113c977846a2735fedff7478fe100bc4dcb9cabbbf841a6c42db477c4e1ab`.

## File map

- `manifest.json`: protocol, seed, design, metrics, limitations, and frozen input hashes.
- `reviewer-X.json`, `reviewer-Y.json`: balanced synthetic review packets.
- `answer-key.json`: expected decisions and evidence identifiers; never give this file to a reviewer before response collection.
- `responses-X.json`, `responses-Y.json`: unedited reviewer outputs used for scoring.
- `results.json`: original scored output.
- `expected-summary.json`: stable aggregate values for validation.
- `lab.py`, `test_lab.py`: standard-library runner and tests.
- `operator-acceptance-set-template.json`, `operator-runbook.md`: a practical template for designing a harder business-specific follow-up.
- `artifact-hashes.json`: SHA-256 values for this published package.

## Provenance and rights

The source report was `signal-daily-brief-2026-12-20`. The local evidence-pack ZIP used to assemble this public-safe release has SHA-256 `d156a99d85176128528982a3a4e41fc86dee336d2056500ac32cc585093ee4bc`. All cases are fictional; the package contains no customer, subscriber, order, or credential data.

Repository terms apply to covered code. The synthetic JSON and prose are published for inspection, citation, and reproducible research; no third-party dataset rights are asserted. Cite MarketplaceBeta Research, “Both AI review workflows scored 24 out of 24. That was the problem,” December 21, 2026, and the canonical article URL.
