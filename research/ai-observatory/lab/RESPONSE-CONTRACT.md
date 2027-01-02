# Signal Lab response-contract repair candidate

This is a new companion document intended as `RESPONSE-CONTRACT.md` in the lab
directory, not a replacement for the existing pilot README or instructions.

This new module prevents a response-envelope mismatch from silently becoming a
post-hoc repair. It does not modify or reclassify historical Signal Lab studies.
Freshness v1 remains invalid, with normalized scores exploratory. App-quality v1
remains partial and must retain its original scorer and frozen packet.

## Freeze before dispatch

For a **new protocol version**, freeze `response_contract.py`, a contract JSON,
the generated JSON Schema, reviewer instructions, packet, key, scorer and hashes
before requesting responses. Persist the held protocol first. Contracts specify
expected case IDs, exact fields, allowed types/labels and conditional nulls.
The example files are schema demonstrations, not benchmark tasks or results.

The required envelope is:

```json
{"responses":[{"case_id":"example-current","decision":"answer","quantity":7,"source_id":"snapshot-example"},{"case_id":"example-missing","decision":"hold","quantity":null,"source_id":null}]}
```

For review-v1-shaped future tasks, declare fields `case_id`, `decision`,
`assumption_id`, `evidence_id` and the original label enums. Do not alter the old
review-v1 manifest or harness. The module validates structure, not factual truth:
the frozen study-specific scorer must still compare answers to the hidden key.

## Predeclared normalization only

`allowed_transforms` may contain `remove_single_json_fence` and
`wrap_top_level_array`, or be empty for strict-envelope-only studies. The first
permits a single whole-message bare/JSON Markdown fence. The second wraps a
parsed top-level list as `responses` without changing entries. All other prose,
extra keys, malformed JSON, duplicate JSON keys, non-finite numbers, missing or
duplicate case IDs, wrong types and unknown labels fail. No case reordering,
casts, answer repair, label normalization, retries or semantic changes occur.

Raw byte SHA-256, contract hash, transformation hashes, payload hashes and error
are retained. Parsed JSON canonicalization affects serialization, not answer
values; raw bytes remain authoritative. The hash is an integrity checksum, not
proof of isolation or authentic model execution. Filesystem access is not a
reviewer security boundary.

```sh
python3 -m unittest -v test_response_contract.py
python3 response_contract.py example-contract.json example-response.json new-audit-directory
```

The CLI creates a **new directory only**. It retains exact `raw-response.bin`,
the contract and `audit.json`, including failed responses. Exit 0 means response
format valid; exit 1 means response rejected. A preexisting output directory is
an error. `audit.json.normalized` supplies validated answers to the study scorer.
Do not change the contract after outputs arrive or pass a normalized output
back through validation as though it were raw model output.

## Operational completion and scientific validity

`study_status` reports `desk_status`, `execution_status` and `experiment_validity`
separately. Desk ingestion can be complete while an experiment is invalid or
partial. `protocol_valid` requires all planned arms, valid response audits,
pre-execution freezing, unchanged frozen artifacts and no unresolved deviations.
These gates must be supplied from verified evidence; this utility cannot prove
them. Protocol validity does not establish representative sampling, independent
review, statistical power, a model ranking, human benefit or economic effects.
Keep limitations and unavailable model snapshot/usage/cost fields explicit.

## Integration candidate

Add the module alongside the lab harness. For future study runners only:

1. Prepare and hash a contract plus generated schema in the held protocol.
2. Put the exact envelope example in each reviewer packet. Validate sample
   responses on **non-study examples** before launch.
3. Preserve the first raw response. Call `audit_response(raw_bytes, contract)`.
4. Retain invalid outcomes and stop per protocol. Feed only accepted normalized
   rows to a frozen scorer and retain normalization in the result record.
5. Publish desk completion, execution coverage and protocol validity as separate
   report fields/observation conditions; keep current database schema unchanged.

`instructions-candidate.patch` proposes this addition to lab documentation only.
`lab-integration-candidate.patch` adds explicit opt-in flags while preserving the
original default prepare/score behavior. It does not authorize regrading a prior study.
This fixed review harness accepts only the exact nonnullable `case_id`, `decision`,
`assumption_id` and `evidence_id` field rules and original label enums at prepare
time; generic contracts for other tasks must use their own matching scorer.
For new studies use `lab.py prepare NEW_DIRECTORY --response-contract CONTRACT.json`
and `lab.py score NEW_DIRECTORY --use-response-contract --audit-directory NEW_AUDIT`.
The contract's case IDs must match the new packet. A future
runner should keep the same task/scorer/tool budget across model arms and record
actual provider/model identity. Multiple contexts of one model are not different
models. Completing missing v1 app arms still uses v1 rules, not this new contract.

## Verification and scope

Tests cover lossless transforms, unauthorized repairs, duplicate/missing IDs,
wrong types and labels, duplicate JSON keys, null/hold invariants, immutable CLI
outputs, partial execution and invalid experiments after completed ingestion.
Wrong but well-formed quantities remain untouched for the truth scorer to reject.
No model benchmark, customer data, paid API, database write or publication occurs.
Integer fields use strict Python JSON token typing: `7` is accepted while `7.0`
and `7e0` are rejected, even though JSON Schema validators may treat these numbers
as integers mathematically. Numeric strings and booleans are also rejected. This
lexical restriction is intentional; the Python validator is authoritative and no
numeric coercion is performed. Reviewer instructions must state it when using
integer fields. The review-specific lab integration uses string fields only.
Repository/artifact licensing still applies; this candidate grants no new rights.
