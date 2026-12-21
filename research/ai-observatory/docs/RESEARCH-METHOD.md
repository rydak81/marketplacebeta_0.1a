# Research method v1

## Coverage

Track frontier and compact models; open weights and licenses; inference cost and latency; agents and tool reliability; image, video and audio; enterprise adoption; ecommerce; infrastructure and compute; research methods; governance and security; and creator/distribution practices. Use the 36-source registry as a starting panel, not an exhaustive list.

Source classes have different jobs. Provider announcements establish release and access facts. Papers supply methods and findings, with preprint status preserved. Independent evaluations are interpreted within their harness. Datasets can establish trends only within their measured population. News provides context. Forums expose practical questions and reported failures. Expert newsletters help discover arguments; they are not additional independent confirmations of a vendor announcement.

Every source has a retrieval method, cadence, access status and rights policy. Default storage is metadata, links and original concise paraphrases. Store full documents only when licensed or otherwise permitted. No paywall bypass, indiscriminate social scraping or private community ingestion.

## Data model

| Layer | Tables | Purpose |
|---|---|---|
| Operations | runs, sources, source_checks | Cutoff, method, coverage, health and failure history |
| Evidence | documents, document_versions | Stable URL identity, dates, versioned summaries and hashes |
| Claims | claims, claim_evidence | Atomic propositions, supporting/contrary evidence, epistemic status |
| Measurements | observations | Value, unit, conditions, basis, observation/effective dates |
| Forecasts | forecasts, forecast_updates | Original probability, dated revisions, resolution and calibration |
| Editorial | reports, report_claims, social_drafts | Cited reports, limitations, draft assets and publication status |
| Outcomes | performance_snapshots | Actual owned-channel analytics at fixed post ages |

## Metrics that are defensible

1. Source coverage = successfully checked due sources / all due sources. Keep blocked and skipped in the denominator. Report source-class coverage separately.
2. Primary-evidence rate = claims supported by at least one primary document / all claims in the report. This measures provenance, not factual certainty.
3. Model price changes = percentage change in published price for the same model/metric/conditions. Keep caching, batch, time tier, resolution and token direction separate. Report provider date and observed date.
4. Release frequency = deduplicated model/product release events per window. Distinguish an announcement, preview, general release and updated availability.
5. Topic coverage = topic documents / eligible documents in a fixed source cohort. Compare adjacent equal windows with a fixed method and cutoff. Use origin groups to collapse syndication. Eligibility and topic rules must be set before seeing results.
6. Source-balanced topic change = mean of each matched source's share change, in percentage points. Require at least three matched source domains, five eligible documents per domain per window, twenty documents per window, five topic matches per window and 70% retained coverage. These are screening rules, not statistical power. Hold direction claims when pooled and balanced measures reverse.
7. Benchmark comparisons require identical benchmark version, task set, scoring, tool budget and comparable sampling. Publish separate panels when methods differ. Never average unrelated leaderboard scores into a single capability index.
8. Forum themes are anecdotal counts within an explicitly sampled cohort. Stars, downloads, votes and mentions are proxies with distinct meanings; none is revenue or adoption.
9. Content results use actual platform exports at 24 hours, 72 hours and seven days. Store missing values as null. Saves/1,000 impressions, shares/1,000 impressions, follows/1,000 impressions and qualified inquiries/1,000 impressions are useful within-platform measures. Do not compare a TikTok view with a LinkedIn impression as if they were equivalent.
10. Cost per accepted research item includes inference, search, hosting and human correction. Record measured costs when available; unknown cost is not zero.

## Forecasting protocol

Start with falsifiable event forecasts and transparent scenarios, not an invented adoption curve. Before recording a probability, specify the exact event, baseline evidence, competing explanation, assumptions, deadline and authoritative resolution source. Label it as an analyst probability judgment. Store the initial probability permanently; revisions append to `forecast_updates` with a reason. Do not retrospectively change the original forecast to improve results.

Resolve binary outcomes only when the predeclared criteria are met. Record the actual resolution date, source and outcome. A missing result is unresolved or void, not automatically false. Brier score = mean((probability − outcome)^2), lower is better. Score the initial forecast and separately the last forecast made before the event; show sample size. Do not claim calibration with a handful of outcomes.

Quantitative time-series projections require a documented series, enough stable observations for the chosen method, missingness checks, a naive baseline, rolling out-of-sample backtesting and uncertainty intervals. Freeze training cutoffs to prevent leakage. Until this exists, publish conditional scenarios with explicit assumptions. The initial database deliberately contains no fabricated history or forecasts.

## Report and release gate

A report must have a supported original argument, dated links behind material claims, reproducible numbers, an exact cohort, methods, counter-evidence, uncertainty and an operator decision. Separate what happened, what is inferred and what is forecast. Keep automated-authorship disclosure honest. A report can be useful even when its conclusion is that a direction cannot yet be established.

Corrections append new evidence and identify the superseded claim. Keep material revisions visible. Social posts remain drafts until the intended account and publication authorization are established. Website publication uses the existing MarketplaceBeta editorial checks.

## Research product standard — evidence to reusable operator tools (v1, 2026-12-20)

MarketplaceBeta is an AI-enabled ecommerce research database and open research platform,
not just a news aggregator. Build knowledge that operators and developers can reproduce,
inspect, adapt and extend. The default for **substantive original research**, wherever
methodologically useful and feasible, is a connected four-part package:

1. **Experiment:** a prespecified, actually executed, bounded experiment, replication or
   parameterized simulation. State question, comparison/control, rival explanation,
   inputs, units, denominators, reference truth, method/version, cutoff, seed if relevant,
   execution date, results, limitations and what would change the conclusion. Do not
   fabricate a run. If only a protocol is feasible, label it proposed/blocked and say why.
2. **Visualization:** a figure that makes the main comparison, uncertainty, mechanism or
   sensitivity visible; label units, denominators, dates, assumptions and evidence type.
   Use accessible chart/table equivalents and mobile-readable layouts. Interactive tools
   must compute from the same validated inputs/formulas as the evidence, not hardcode
   unrelated numbers. Avoid decorative visuals masquerading as evidence.
3. **Downloadable evidence:** versioned public-safe method/configuration, machine-readable
   CSV/JSON results or data, code/SQL or a reproducible invocation, dependency versions,
   provenance, expected-output tests, README and reuse/citation notes. Include hashes
   for frozen inputs and outputs; document missing values and exclusions. Keep private,
   licensed/restricted or personal source material out of public packages. Verify actual
   download URLs and file contents before release. Do not imply a license where rights
   have not been confirmed; follow approved repository/artifact licensing, with separate
   review of third-party assets and datasets. No public access to private evidence tables.
4. **Operator artifact:** at least one genuinely usable implementation aid: calculator
   with editable assumptions, worksheet, SOP, checklist, prompt with known-answer
   example, starter workflow, reusable code or validation protocol. Provide owner,
   required inputs, steps, hold conditions, expected output, success measurement and
   implementation limits. Prefer improvement of an existing resource over duplicates.

Use this depth for a major study; for short verified news/policy alerts a full experiment
may be inappropriate. In that case record the missing component, reason, linked prior
evidence when available and next useful test; don't force synthetic numbers or gate
time-sensitive verified facts on an invented trial. Do not replace existing release
authorization or safeguards. Mark each component verified, draft, pending, blocked or
not applicable with reason and link. A planned test is not an executed test, and a draft
download is not a published resource. No arbitrary daily volume quota.

### Study/report template

- Title, decision and operator audience; run ID, sources, cutoff, evidence type.
- Executive summary: strongest supported finding, consequence and next action.
- Evidence/method: baseline/control, frozen design, inputs, source dates, definitions,
  uncertainty, actual execution, full results (including failed, null and contrary).
- Visual(s) directly tied to results; sensitivity across material assumptions.
- Interpretation, counter-explanations and boundary of inference.
- Practical operator playbook with example, decision gates, measurement and escalation.
- Reproduction/download instructions, expected output, artifact hashes, citation and
  permitted reuse; explicit gaps, proposed follow-up and release-readiness checklist.

### Evidence and economic modeling

Distinguish executed deterministic scenario results, actual AI outputs, observed human
or business data, external benchmark findings and analyst inference. Synthetic inputs
and scenario assumptions must remain labeled even when calculations are exact. No
measured model accuracy, performance rankings, return-rate, conversion or revenue
claims from a toy model. For financial tools show base/low/high (or justified ranges),
break-even, denominators, units and formula checks, assumptions vs sourced fees, scope,
timing and limitations. Distinguish benefit/cost ratio from net ROI; never add overlapping
cash and P&L measures. Verify current platform rates/eligibility against official dated
sources before asserting them; unverified rates remain editable hypothetical inputs.
Do not claim guaranteed savings, causation or legally effective template language.

### Reference implementation: product photo hidden-detail risk

The Dec 9 article (`ai-product-photo-hidden-detail-test`) is a technical proof of a
non-identifiable synthetic input. The expanded [Gemini Canvas playbook](https://share.gemini.google/fDE4eUMQOdRV)
inspired a deeper business companion; see [issue #276](https://github.com/rydak81/marketplacebeta_0.1a/issues/276)
for the reviewed implementation handoff and limitations. The structure—not its claims
as empirical facts—is the model: baseline replication, varied geometry, 1,000-SKU
assumption-driven batch, adjustable QA/return economics, 3-zone operator SOP and sign-off
kit. The modeled plain-fill error rate is not a measured AI benchmark; perfect reference
verification is idealized. Real model runs, actual seller outcomes and contract
language require separate verification/review. Record the original evidence chain;
link companion, tools and resources bidirectionally rather than republishing duplicates.

### Research database integration and feedback

Use the existing `ai_research` evidence chain and stable study IDs, not a parallel
database; keep raw/private evidence and public-safe release artifacts separate. Link report,
claim, source/version, experiment protocol, result, visual and operator artifact in the
report/evidence manifest using existing structures. Do not add schema/grants or expose
private rows without separate approval. Preserve historical versions and corrections.
Reuse public-safe fixtures and executable methods across articles; map gaps and prior
results before starting a test. Contributors must be able to rerun the study locally
without paid services wherever feasible. Track experiment completion/validity, artifact
availability, reuse, corrections and actual operator feedback as known; don't invent
adoption figures. Publication desk uses existing workflow and verifies links and build
before marking public release complete. Signal and Signal Lab remain private draft producers.
