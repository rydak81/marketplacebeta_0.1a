# Signal Lab benchmark operations

This extends the existing AI observatory. Use the private `ai_research` ledger and
the existing evidence compiler. Do not create another database, site or scheduler.

## Roles and order

1. **Coordinator:** read source briefs and study history; distinguish open questions
   from invalid executions. Select a bounded operator decision and an available,
   authorized runtime before writing a study. Record the source report, protocol
   version and case hash. No paid calls without separate approval.
2. **Designer:** create a synthetic store with products, dated source records and
   explicit reference rules. Keep the answer key and case categories out of reviewer
   packets. Include abstentions, conflicting records and plausible distractors.
3. **Key reviewer:** independently check cases against the reference rules before
   freeze. Resolve ambiguities before responses, not after seeing errors. Record
   amendments and hash the final packets, key and scorer. An internal reviewer is
   not independent third-party replication.
4. **Coordinator:** save and read back a held protocol. Include hypothesis, rival,
   denominators, scorer, permitted normalization, runtime roster, tool budgets,
   stopping rule, missing-data treatment and inference limits.
5. **Blind model reviewers:** fresh contexts; identical packet and budget; no key,
   scorer, hypothesis, prior answers or other-model responses. Record actual raw
   output and supplied model selector. Unknown provider snapshot, temperature,
   token use, price and latency remain null. Shared filesystem blinding is by
   instruction unless isolated workers are actually used.
6. **Scorer:** validate structure separately from content. Retain every attempt,
   raw hash, normalized hash and allowed lossless transformation. Never repair an
   answer, fill a missing answer, select a better retry or silently drop failures.
7. **Analyst:** report full denominators, wrong answers, holds, failures, nulls and
   ceilings. Save raw evidence, method, figure/data and practical operator aid.
   Compile transactional SQL and verify saved fields and evidence links.
8. **Publication handoff:** append a combined private Signal + Lab report. Existing
   Original commerce workflow owns release. MCP/plugin exposure consumes reviewed
   public-safe artifacts; it must not expose private tables or unreviewed raw data.

## State dimensions (do not collapse these)

- `runs.status`: operational persistence state only.
- Experiment validity: valid, partial, invalid, blocked, or not executed.
- Interpretation: improvement, adverse, no observed difference, ceiling,
  descriptive only, or unresolved. A valid tie is not an invalid experiment.
- Artifact/release state: verified private, draft, pending, blocked or published
  with an actual release receipt.

Store these distinctions in existing report text/observation conditions and run
notes. No schema migration is needed. A completed ingestion cannot certify the
science, a passing schema cannot certify the facts, and a correct answer cannot
authorize a purchase.

## Repair and rerun rules

- Harness or contract fault: preserve original failure; repair and test the
  harness; freeze a new protocol version before a user-authorized rerun.
- Missing provider: mark that arm blocked, not zero accuracy. Complete only if the
  original frozen packet/settings remain available. Otherwise start a new version.
- Wrong factual answer: valid evidence of failure if the protocol was followed;
  no retry to improve the score.
- Tie/ceiling: retain the null. Develop a separately frozen harder holdout only
  for a justified operator question; never tune cases until a preferred model wins.
- Ambiguous key found after responses: retain the original score and publish an
  explicit amendment/sensitivity analysis. Do not silently award the desired result.
- Unavailable old packet: exact replay is blocked. New fixtures must be labeled a
  follow-up, with no pooled before/after accuracy or causal improvement claim.

## Comparable model and app panels

A selectable model identifier is not an immutable provider snapshot. Report the
identifier and what is unknown. Different fresh contexts of the same model do not
constitute a cross-model comparison. Different model selectors within one provider
are a within-provider panel, not cross-provider or third-party validation.

Subscription apps can be tested without new API billing when an authorized signed-in
session is available. Record app, visible model/mode, tools, memory and browsing
controls. Keep these app-system trials separate from packet-only model trials.
Never call a browser/app comparison a clean underlying-model ranking. Coordinating
in growth-collaboration is not proof another agent accepted or ran a task.

## Continuous improvement and operator value

Maintain a versioned regression set of discovered failures plus a separately
authored, unrevealed evaluation set. Changes triggered by failures are tested on
new holdouts; report both sets separately. Track actionable dimensions: exact
SKU/variant, price/currency, available quantity, temporal validity, evidence
provenance and appropriate abstention. Do not combine these into an unexplained
single ranking. Track format errors separately from unsupported recommendations.

Choose automation only for tasks with adequate evidence, permissions and the
declared acceptance threshold. Keep uncertain cases in a review queue. Real business
trials later measure completed orders per eligible session, returns/cancellations,
contribution after incremental costs and human correction time against a control.
Synthetic accuracy is not revenue uplift, adoption, human benefit or production
safety. Existing licensing governs reviewed code/data; verify third-party rights
and download integrity before public release.
