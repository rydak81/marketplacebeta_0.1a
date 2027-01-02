"""Predeclared, content-preserving response validation for NEW Signal Lab studies.

Standard library only. No model calls, answer correction, or historical rescoring.
"""
from __future__ import annotations

import argparse
import hashlib
import json
import math
from pathlib import Path
import re

VERSION = "signal-response-contract-v1"
TRANSFORMS = {"remove_single_json_fence", "wrap_top_level_array"}
TYPES = {"string", "integer", "number", "boolean"}


def sha256(raw):
    return hashlib.sha256(raw).hexdigest()


def canonical(value):
    return json.dumps(value, sort_keys=True, separators=(",", ":"),
                      ensure_ascii=False, allow_nan=False).encode("utf-8")


def _unique_object(pairs):
    result = {}
    for key, value in pairs:
        if key in result:
            raise ValueError(f"Duplicate JSON object key: {key}")
        result[key] = value
    return result


def parse_json(text):
    def nonfinite(value):
        raise ValueError(f"Non-finite JSON constant: {value}")
    return json.loads(text, object_pairs_hook=_unique_object,
                      parse_constant=nonfinite)


def validate_contract(contract):
    """Reject ambiguous configuration before dispatch; freeze this exact object."""
    required = {"version", "study_id", "expected_case_ids", "allowed_transforms",
                "fields", "conditional_nulls"}
    if not isinstance(contract, dict) or set(contract) != required:
        raise ValueError("Contract has missing or unexpected fields")
    if contract["version"] != VERSION or not isinstance(contract["study_id"], str) or not contract["study_id"]:
        raise ValueError("Invalid contract version/study ID")
    ids = contract["expected_case_ids"]
    if not isinstance(ids, list) or not ids or any(not isinstance(x, str) or not x for x in ids) or len(set(ids)) != len(ids):
        raise ValueError("Expected case IDs must be unique nonempty strings")
    transforms = contract["allowed_transforms"]
    if not isinstance(transforms, list) or any(not isinstance(x, str) or x not in TRANSFORMS for x in transforms) or len(set(transforms)) != len(transforms):
        raise ValueError("Invalid allowed transforms")
    fields = contract["fields"]
    if not isinstance(fields, dict) or fields.get("case_id") != {"type": "string"}:
        raise ValueError("case_id must have exactly type string")
    for name, rule in fields.items():
        if not isinstance(name, str) or not name or not isinstance(rule, dict) or not set(rule) <= {"type", "nullable", "enum", "minimum"} or rule.get("type") not in TYPES:
            raise ValueError("Invalid field rule")
        if "nullable" in rule and type(rule["nullable"]) is not bool:
            raise ValueError("nullable must be boolean")
        if "enum" in rule and (not isinstance(rule["enum"], list) or not rule["enum"]):
            raise ValueError("enum must be a nonempty list")
        if "minimum" in rule and (rule["type"] not in {"integer", "number"} or type(rule["minimum"]) not in {int, float} or not math.isfinite(rule["minimum"])):
            raise ValueError("minimum must be a finite number for a numeric field")
    conditions = contract["conditional_nulls"]
    if not isinstance(conditions, list):
        raise ValueError("conditional_nulls must be a list")
    for condition in conditions:
        if not isinstance(condition, dict) or set(condition) != {"when_field", "equals", "fields"} or condition["when_field"] not in fields or not isinstance(condition["fields"], list) or not condition["fields"] or any(x not in fields or not fields[x].get("nullable", False) for x in condition["fields"]):
            raise ValueError("Invalid conditional null rule")
    canonical(contract)  # Refuse non-finite/nonserializable configuration.


def response_schema(contract):
    """JSON Schema for prompting/structured output; runtime checks also enforce IDs."""
    validate_contract(contract)
    properties = {}
    for name, rule in contract["fields"].items():
        properties[name] = {k: v for k, v in rule.items() if k != "nullable"}
        if rule.get("nullable"):
            properties[name]["type"] = [rule["type"], "null"]
    properties["case_id"]["enum"] = contract["expected_case_ids"]
    item = {"type": "object", "additionalProperties": False,
            "required": list(properties), "properties": properties}
    if contract["conditional_nulls"]:
        item["allOf"] = [{"if": {"properties": {c["when_field"]: {"const": c["equals"]}}},
                          "then": {"properties": {k: {"type": "null"} for k in c["fields"]}},
                          "else": {"properties": {k: {"not": {"type": "null"}} for k in c["fields"]}}}
                         for c in contract["conditional_nulls"]]
    count = len(contract["expected_case_ids"])
    return {"$schema": "https://json-schema.org/draft/2020-12/schema",
            "type": "object", "additionalProperties": False, "required": ["responses"],
            "properties": {"responses": {"type": "array", "minItems": count,
                                         "maxItems": count, "items": item}}}


def _validate_answers(envelope, contract):
    if not isinstance(envelope, dict) or set(envelope) != {"responses"}:
        raise ValueError("Expected exactly one top-level responses field")
    rows = envelope["responses"]
    if not isinstance(rows, list):
        raise ValueError("responses must be an array")
    fields = contract["fields"]
    seen = []
    for row in rows:
        if not isinstance(row, dict) or set(row) != set(fields):
            raise ValueError("Response has missing or unexpected fields")
        for name, rule in fields.items():
            value = row[name]
            if value is None:
                if not rule.get("nullable", False):
                    raise ValueError(f"{name}: null is not allowed")
            else:
                types = {"string": {str}, "integer": {int}, "number": {int, float}, "boolean": {bool}}
                if type(value) not in types[rule["type"]]:
                    raise ValueError(f"{name}: wrong value type")
                if type(value) in {float, int} and not math.isfinite(value):
                    raise ValueError(f"{name}: non-finite number")
                if "minimum" in rule and value < rule["minimum"]:
                    raise ValueError(f"{name}: value below minimum")
            if "enum" in rule and not any(type(value) is type(x) and value == x for x in rule["enum"]):
                raise ValueError(f"{name}: invalid label")
        for condition in contract["conditional_nulls"]:
            must_be_null = (type(row[condition["when_field"]]) is type(condition["equals"])
                            and row[condition["when_field"]] == condition["equals"])
            if any((row[name] is None) != must_be_null for name in condition["fields"]):
                raise ValueError("Conditional null rule failed")
        seen.append(row["case_id"])
    if len(seen) != len(set(seen)):
        raise ValueError("Duplicate case IDs")
    if set(seen) != set(contract["expected_case_ids"]):
        raise ValueError("Missing or unexpected case IDs")


def audit_response(raw: bytes, contract: dict):
    """Only whole-message fence removal and array wrapping may be authorized.

    No casts, dropped rows, edits, reordering, label repair, prose extraction or retries.
    Invalid results remain auditable; response validity is not experiment validity.
    """
    validate_contract(contract)
    audit = {"contract_version": VERSION, "study_id": contract["study_id"],
             "contract_sha256": sha256(canonical(contract)), "raw_sha256": sha256(raw),
             "raw_bytes": len(raw), "normalization_log": [], "response_valid": False,
             "normalized_sha256": None, "answer_payload_sha256": None,
             "error": None, "normalized": None}
    try:
        text = raw.decode("utf-8")
        fenced = re.fullmatch(r"\s*```(?:json)?[ \t]*\r?\n([\s\S]*?)\r?\n```\s*", text)
        if fenced:
            if "remove_single_json_fence" not in contract["allowed_transforms"]:
                raise ValueError("JSON fence removal was not predeclared")
            before = sha256(text.encode("utf-8"))
            text = fenced.group(1)
            audit["normalization_log"].append({"operation": "remove_single_json_fence",
                "input_sha256": before, "output_sha256": sha256(text.encode("utf-8"))})
        parsed = parse_json(text)
        if isinstance(parsed, list):
            if "wrap_top_level_array" not in contract["allowed_transforms"]:
                raise ValueError("Array wrapping was not predeclared")
            payload_hash = sha256(canonical(parsed))
            parsed = {"responses": parsed}
            audit["normalization_log"].append({"operation": "wrap_top_level_array",
                "input_sha256": payload_hash, "output_sha256": sha256(canonical(parsed)),
                "answer_payload_sha256_before": payload_hash,
                "answer_payload_sha256_after": sha256(canonical(parsed["responses"]))})
        _validate_answers(parsed, contract)
        audit.update(response_valid=True, normalized=parsed,
                     normalized_sha256=sha256(canonical(parsed)),
                     answer_payload_sha256=sha256(canonical(parsed["responses"])))
    except (UnicodeError, ValueError, TypeError, OverflowError) as exc:
        audit["error"] = str(exc)
    return audit


def study_status(*, desk_status, execution_status, planned_arms, arm_audits,
                 protocol_frozen_before_execution, frozen_artifacts_match,
                 unresolved_deviations):
    """Protocol-valid means compliant execution, not representative/scientific proof."""
    if desk_status not in {"pending", "complete"} or execution_status not in {"blocked", "partial", "complete"}:
        raise ValueError("Invalid operational status")
    if not isinstance(planned_arms, list) or not planned_arms or any(not isinstance(x, str) or not x for x in planned_arms) or len(set(planned_arms)) != len(planned_arms) or not set(arm_audits) <= set(planned_arms):
        raise ValueError("Invalid planned/executed arms")
    if type(protocol_frozen_before_execution) is not bool or type(frozen_artifacts_match) is not bool or not isinstance(unresolved_deviations, list):
        raise ValueError("Validity gates must be explicit")
    if any(type(a.get("response_valid")) is not bool for a in arm_audits.values()):
        raise ValueError("Each audit needs an explicit response_valid boolean")
    complete = set(arm_audits) == set(planned_arms)
    if execution_status == "complete" and not complete:
        raise ValueError("Complete execution requires every planned arm")
    if execution_status == "blocked" and arm_audits:
        raise ValueError("Blocked execution cannot contain completed responses")
    if (not protocol_frozen_before_execution or not frozen_artifacts_match
            or unresolved_deviations or any(not a["response_valid"] for a in arm_audits.values())):
        validity = "invalid"
    elif not arm_audits:
        validity = "unassessed"
    elif not complete or execution_status != "complete":
        validity = "partial"
    else:
        validity = "protocol_valid"
    return {"desk_status": desk_status, "execution_status": execution_status,
            "experiment_validity": validity, "planned_arms": len(planned_arms),
            "received_arms": len(arm_audits),
            "valid_response_arms": sum(a["response_valid"] for a in arm_audits.values()),
            "unresolved_deviations": unresolved_deviations,
            "interpretation_status": "requires_separate_review",
            "limit": "Protocol validity does not establish model superiority, generalization, human benefit or economics."}


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("contract", type=Path)
    parser.add_argument("raw_response", type=Path)
    parser.add_argument("new_audit_directory", type=Path)
    args = parser.parse_args()
    contract = parse_json(args.contract.read_text())
    raw = args.raw_response.read_bytes()
    result = audit_response(raw, contract)
    args.new_audit_directory.mkdir(parents=True, exist_ok=False)
    (args.new_audit_directory / "raw-response.bin").write_bytes(raw)
    (args.new_audit_directory / "contract.json").write_bytes(canonical(contract) + b"\n")
    (args.new_audit_directory / "audit.json").write_bytes(canonical(result) + b"\n")
    print(json.dumps({k: result[k] for k in ("response_valid", "raw_sha256", "error")}))
    return 0 if result["response_valid"] else 1


if __name__ == "__main__":
    raise SystemExit(main())
