# Signal Lab

Companion to Signal's existing research desk. Finds proposed experiments in private
briefs, freezes a protocol, executes supported offline tests, validates outputs,
and returns private evidence plus an integrated article draft.

## Initial pilot: decision review cards

This is a synthetic **AI reviewer** diagnostic inspired by the December 20 Signal
brief. It does not reproduce OpenAI's human comprehension study. Two fresh AI
contexts review 24 fictional tasks each: 8 catalog, 8 margin, 8 creative. Each task
appears once per arm across reviewers; each reviewer sees each task only once.
References and candidate answers are identical across arms. Only the review note
changes. Twelve candidates are safe; twelve require correction. Six notes are
deliberately misleading. Task order is shuffled and assignments balanced by domain
and candidate safety. No marketplace policy or current fee is asserted by fixtures.

Compared with the article's proposed human trial, this pilot uses separate AI
contexts and identical cases instead of human participants and matched variants.
It cannot establish human comprehension, review minutes, real-world error rates,
seller ROI or the superiority of any model. Exact model snapshot/settings may be
unavailable in the assistant runtime and must then be marked unknown.

## Run

Python 3.10+; standard library only. No install, network or paid API needed by code.

```sh
python lab.py discover exported-reports.json
python lab.py prepare /tmp/signal-lab-pilot-unique
# Agent dispatches reviewer-X.json and reviewer-Y.json to separate fresh contexts.
# Each writes responses-X.json or responses-Y.json. Never give them answer-key.json.
python lab.py score /tmp/signal-lab-pilot-unique > results.json
python -m unittest -v test_lab.py
```

The runner refuses to overwrite prepared files. Hashes protect the frozen inputs
and answer key. The scorer fails on incomplete/duplicate responses. Raw results
must be retained even when a study is invalid. Filesystem blinding is by instruction,
not enforced access control. Use isolated workers for stronger follow-up studies.

## What to measure next

The pilot's multiple-choice identification task and short sources can be too easy.
Predeclare a new version with longer records, competing evidence, abstention and
free-response scoring, then replicate on a separately identified model. Do not
combine results from changed case sets. Human benefit remains a separate trial.

See [INSTRUCTIONS.md](INSTRUCTIONS.md) for evidence storage and reporting rules.
No public posting, production action, new schema or service credentials.

## Response contracts for new study versions

See [RESPONSE-CONTRACT.md](RESPONSE-CONTRACT.md) for the new contract validator,
raw-output audit and separate execution/validity states. Original pilot commands
above remain unchanged. New studies can freeze an explicit contract using
`python lab.py prepare NEW_DIRECTORY --response-contract CONTRACT.json`, then
score with `python lab.py score NEW_DIRECTORY --use-response-contract --audit-directory NEW_AUDIT`.
Historical manifests cannot opt in after execution; preserve their original results.

