import copy
import json
from pathlib import Path
import subprocess
import sys
import tempfile
import unittest
import hashlib

import lab

from response_contract import (VERSION, audit_response, canonical, response_schema,
                               sha256, study_status, validate_contract)


def fixture():
    return {"version": VERSION, "study_id": "freshness-v2-example",
            "expected_case_ids": ["example-current", "example-missing"],
            "allowed_transforms": ["remove_single_json_fence", "wrap_top_level_array"],
            "fields": {"case_id": {"type": "string"},
                       "decision": {"type": "string", "enum": ["answer", "hold"]},
                       "quantity": {"type": "integer", "minimum": 0, "nullable": True},
                       "source_id": {"type": "string", "nullable": True}},
            "conditional_nulls": [{"when_field": "decision", "equals": "hold",
                                   "fields": ["quantity", "source_id"]}]}


def answers():
    return [{"case_id": "example-current", "decision": "answer", "quantity": 7,
             "source_id": "snapshot-example"},
            {"case_id": "example-missing", "decision": "hold", "quantity": None,
             "source_id": None}]


class ResponseContractTests(unittest.TestCase):
    def audit(self, rows=None, contract=None):
        return audit_response(canonical({"responses": answers() if rows is None else rows}),
                              fixture() if contract is None else contract)

    def test_exact_envelope_needs_no_repair(self):
        result = self.audit()
        self.assertTrue(result["response_valid"])
        self.assertEqual(result["normalization_log"], [])

    def test_fence_and_array_transform_are_lossless_and_logged(self):
        raw = b"```json\n" + canonical(answers()) + b"\n```\n"
        result = audit_response(raw, fixture())
        self.assertTrue(result["response_valid"])
        self.assertEqual(result["raw_sha256"], sha256(raw))
        self.assertEqual(result["normalized"]["responses"], answers())
        self.assertEqual([x["operation"] for x in result["normalization_log"]],
                         ["remove_single_json_fence", "wrap_top_level_array"])
        wrapping = result["normalization_log"][1]
        self.assertEqual(wrapping["answer_payload_sha256_before"], wrapping["answer_payload_sha256_after"])

    def test_undeclared_repairs_fail(self):
        contract = fixture()
        contract["allowed_transforms"] = []
        for raw in (canonical(answers()), b"```json\n" + canonical({"responses": answers()}) + b"\n```"):
            self.assertFalse(audit_response(raw, contract)["response_valid"])

    def test_prose_or_multiple_fences_are_not_extracted(self):
        for raw in (b"Here is the answer: " + canonical({"responses": answers()}),
                    b"```json\n[]\n```\n```json\n[]\n```", b"\xff"):
            self.assertFalse(audit_response(raw, fixture())["response_valid"])

    def test_duplicate_missing_and_unexpected_ids_fail(self):
        for rows in (answers()[:1], [answers()[0], answers()[0]],
                     [dict(answers()[0], case_id="unknown"), answers()[1]]):
            with self.subTest(rows=rows):
                self.assertFalse(self.audit(rows)["response_valid"])

    def test_no_type_label_or_field_repairs(self):
        for field, value in (("quantity", "7"), ("quantity", True), ("quantity", 7.0),
                             ("quantity", -1), ("decision", "ANSWER"),
                             ("source_id", 3), ("quantity", None)):
            rows = answers()
            rows[0][field] = value
            with self.subTest(field=field, value=value):
                result = self.audit(rows)
                self.assertFalse(result["response_valid"])
                self.assertIsNone(result["normalized"])
        rows = answers()
        rows[0]["comment"] = "extra"
        self.assertFalse(self.audit(rows)["response_valid"])

    def test_hold_requires_both_nulls(self):
        for field, value in (("quantity", 0), ("source_id", "invented")):
            rows = answers()
            rows[1][field] = value
            self.assertFalse(self.audit(rows)["response_valid"])

    def test_duplicate_json_keys_and_nonfinite_rejected(self):
        raw = canonical({"responses": answers()})
        for changed in (raw.replace(b'"quantity":7', b'"quantity":8,"quantity":7'),
                        raw.replace(b'"quantity":7', b'"quantity":NaN'),
                        raw.replace(b'"quantity":7', b'"quantity":1e999')):
            self.assertFalse(audit_response(changed, fixture())["response_valid"])

    def test_semantically_wrong_answers_are_not_corrected(self):
        rows = answers()
        rows[0]["quantity"] = 999  # Well-formed but incorrect: frozen scorer owns truth.
        result = self.audit(rows)
        self.assertTrue(result["response_valid"])
        self.assertEqual(result["normalized"]["responses"][0]["quantity"], 999)

    def test_contract_and_schema_are_explicit(self):
        contract = fixture()
        schema = response_schema(contract)
        self.assertEqual(schema["required"], ["responses"])
        self.assertEqual(schema["properties"]["responses"]["maxItems"], 2)
        self.assertFalse(schema["properties"]["responses"]["items"]["additionalProperties"])
        for key, value in (("allowed_transforms", ["fix_answers"]),
                           ("expected_case_ids", ["a", "a"]),
                           ("conditional_nulls", [{"when_field": "missing", "equals": "hold", "fields": ["quantity"]}])):
            invalid = copy.deepcopy(contract)
            invalid[key] = value
            with self.assertRaises(ValueError):
                validate_contract(invalid)

    def test_operational_completion_is_not_validity(self):
        defaults = dict(desk_status="complete", execution_status="complete",
                        planned_arms=["A", "B"], protocol_frozen_before_execution=True,
                        frozen_artifacts_match=True, unresolved_deviations=[])
        invalid = study_status(**defaults, arm_audits={"A": {"response_valid": False}, "B": {"response_valid": False}})
        self.assertEqual(invalid["desk_status"], "complete")
        self.assertEqual(invalid["experiment_validity"], "invalid")
        valid = study_status(**defaults, arm_audits={"A": {"response_valid": True}, "B": {"response_valid": True}})
        self.assertEqual(valid["experiment_validity"], "protocol_valid")
        defaults["execution_status"] = "partial"
        partial = study_status(**defaults, arm_audits={"A": {"response_valid": True}})
        self.assertEqual(partial["experiment_validity"], "partial")
        defaults["execution_status"] = "blocked"
        self.assertEqual(study_status(**defaults, arm_audits={})["experiment_validity"], "unassessed")

    def test_unresolved_deviation_or_changed_freeze_blocks_validity(self):
        defaults = dict(desk_status="complete", execution_status="complete", planned_arms=["A"],
                        protocol_frozen_before_execution=True, frozen_artifacts_match=True,
                        unresolved_deviations=[], arm_audits={"A": {"response_valid": True}})
        for field, value in (("protocol_frozen_before_execution", False), ("frozen_artifacts_match", False),
                             ("unresolved_deviations", ["unauthorized retry"])):
            changed = dict(defaults, **{field: value})
            self.assertEqual(study_status(**changed)["experiment_validity"], "invalid")
        with self.assertRaises(ValueError):
            study_status(**dict(defaults, arm_audits={}))

    def test_cli_preserves_raw_invalid_output_and_refuses_overwrite(self):
        with tempfile.TemporaryDirectory() as directory:
            root = Path(directory)
            contract_path, raw_path, output = root / "contract.json", root / "raw.txt", root / "audit"
            contract_path.write_bytes(canonical(fixture()))
            raw_path.write_bytes(b"not JSON")
            cmd = [sys.executable, str(Path(__file__).with_name("response_contract.py")),
                   str(contract_path), str(raw_path), str(output)]
            first = subprocess.run(cmd, capture_output=True)
            self.assertEqual(first.returncode, 1)
            self.assertEqual((output / "raw-response.bin").read_bytes(), b"not JSON")
            before = (output / "audit.json").read_bytes()
            raw_path.write_bytes(canonical({"responses": answers()}))
            second = subprocess.run(cmd, capture_output=True)
            self.assertNotEqual(second.returncode, 0)
            self.assertEqual((output / "audit.json").read_bytes(), before)

    def test_opt_in_lab_integration_and_frozen_default(self):
        with tempfile.TemporaryDirectory() as directory:
            root = Path(directory)
            original = root / "original"
            original_manifest = lab.prepare(original)
            self.assertEqual(original_manifest['protocol_version'], lab.VERSION)
            self.assertNotIn('response_contract_sha256', original_manifest)
            with self.assertRaisesRegex(ValueError, 'No predeclared contract'):
                lab.score(original, True, root / 'forbidden-audit')
            contract = {"version": VERSION, "study_id": "integration-software-check",
                        "expected_case_ids": ['case-'+hashlib.sha256(f'{lab.SEED}:{i}'.encode()).hexdigest()[:10] for i in range(24)],
                        "allowed_transforms": ["wrap_top_level_array", "remove_single_json_fence"],
                        "fields": {"case_id": {"type": "string"},
                                   "decision": {"type": "string", "enum": ["approve", "reject"]},
                                   "assumption_id": {"type": "string", "enum": ["A", "B", "C"]},
                                   "evidence_id": {"type": "string", "enum": ["R1", "R2", "R3"]}},
                        "conditional_nulls": []}
            for field, rule in (
                ('decision', {'type': 'string', 'enum': ['answer', 'hold']}),
                ('decision', {'type': 'string', 'enum': ['approve', 'reject'], 'nullable': True}),
                ('assumption_id', {'type': 'integer'}),
            ):
                incompatible = copy.deepcopy(contract)
                incompatible['fields'][field] = rule
                with self.assertRaisesRegex(ValueError, 'exact nonnullable review fields and enums'):
                    lab.prepare(root/'incompatible-contract', incompatible)
                self.assertFalse((root/'incompatible-contract').exists())
            incompatible = copy.deepcopy(contract)
            del incompatible['fields']['evidence_id']
            with self.assertRaisesRegex(ValueError, 'exact nonnullable review fields and enums'):
                lab.prepare(root/'missing-contract-field', incompatible)
            self.assertFalse((root/'missing-contract-field').exists())
            study = root / 'new-study'
            manifest = lab.prepare(study, contract)
            self.assertNotEqual(manifest['protocol_version'], lab.VERSION)
            packet = json.loads((study/'reviewer-X.json').read_text())
            self.assertEqual(packet['response_schema']['required'], ['responses'])
            self.assertIn('Example shape only', packet['response_contract_instructions'])
            self.assertEqual(lab.digest(packet), manifest['packet_hashes']['X'])
            key = json.loads((study/'answer-key.json').read_text())
            for reviewer in ('X', 'Y'):
                rows = [{k: row[k] for k in contract['fields']} for row in key if row['reviewer'] == reviewer]
                content = canonical(rows)
                if reviewer == 'X':
                    content = b'```json\n' + content + b'\n```'
                (study/f'responses-{reviewer}.json').write_bytes(content)
            with self.assertRaisesRegex(ValueError, 'requires --use-response-contract'):
                lab.score(study)
            result = lab.score(study, True, root/'valid-audit')
            self.assertEqual(result['totals']['baseline']['correct'], 24)
            self.assertEqual(result['experiment_validity'], 'requires_separate_protocol_assessment')
            contract['allowed_transforms'] = []
            (study/'response-contract.json').write_bytes(canonical(contract))
            with self.assertRaisesRegex(ValueError, 'contract changed'):
                lab.score(study, True, root/'tampered-audit')


if __name__ == "__main__":
    unittest.main()
