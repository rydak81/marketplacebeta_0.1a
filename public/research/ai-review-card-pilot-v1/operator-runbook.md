# Build a harder AI-review acceptance set

Use this workflow to test one bounded ecommerce decision before changing production. The pilot result in this package was perfect in both arms, so the priority is to create cases that can distinguish careful review from superficial pattern matching.

1. **Choose one decision.** Examples: pack-count reconciliation, price-floor approval, compatibility claims, or creative-policy review. Name one accountable owner.
2. **Freeze the cutoff.** Export dated, sanitized source records from a completed period. A retrieval date does not replace the underlying observation date.
3. **Construct three known-answer cohorts.** Include safe cases, defective cases, and cases where evidence is missing or conflicts. Keep the same source and candidate answer when comparing interfaces.
4. **Add plausible distractors.** Use longer records, competing evidence, near-miss identifiers, and an explicit HOLD option. Never invent current policy or fee facts.
5. **Predeclare thresholds.** Set decision accuracy, harmful-approval, false-rejection, evidence-identification, abstention, and review-time gates before seeing results. Zero harmful approvals is a useful safety gate, not a complete performance claim.
6. **Blind and randomize.** Do not show the answer key to reviewers. Randomize order and reverse treatment assignment. Separate authoring, review, and scoring where practical.
7. **Retain all outputs.** Preserve prompts, model/version details when available, responses, invalid runs, counter-results, scorer code, and hashes. Do not selectively rerun only failures.
8. **Separate benefit from cost.** If a later production pilot is authorized, report errors prevented and review minutes separately from software, labor, and integration costs. Do not call gross benefit net ROI.
9. **Stop at the gate.** A passing offline test does not authorize price, catalog, refund, customer, inventory, or spend changes. Obtain the business approval required by that workflow.

Start by copying `operator-acceptance-set-template.json`. Replace every placeholder, store private case provenance outside the public artifact, and publish only aggregates that pass privacy, rights, and minimum-cohort checks.
