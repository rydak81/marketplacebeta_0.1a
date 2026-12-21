import copy
import json
import tempfile
import unittest
from pathlib import Path
from collections import Counter
from lab import prepare, score, discover, FIXTURES

class LabTests(unittest.TestCase):
    def setUp(self):
        self.tmp=tempfile.TemporaryDirectory();self.path=Path(self.tmp.name)
        prepare(self.path);self.key=json.loads((self.path/'answer-key.json').read_text())
        for reviewer in ('X','Y'):
            rows=[{k:r[k] for k in ('case_id','decision','assumption_id','evidence_id')} for r in self.key if r['reviewer']==reviewer]
            (self.path/f'responses-{reviewer}.json').write_text(json.dumps({'responses':rows}))
    def tearDown(self):self.tmp.cleanup()
    def test_balancing(self):
        self.assertEqual(len(FIXTURES),24)
        for reviewer in ('X','Y'):
            rows=[r for r in self.key if r['reviewer']==reviewer]
            self.assertEqual(Counter((r['domain'],r['arm'],r['decision']) for r in rows),Counter({(d,a,v):2 for d in ('catalog','margin','creative') for a in ('card','baseline') for v in ('approve','reject')}))
        self.assertEqual(len({r['case_id'] for r in self.key if r['card_quality']=='misleading'}),6)
    def test_oracle_smoke_is_not_experiment(self):
        out=score(self.path)
        self.assertEqual(out['totals']['baseline']['correct'],24)
        self.assertEqual(out['decision_accuracy_difference_pp'],0)
    def test_harmful_approval(self):
        p=self.path/'responses-X.json';data=json.loads(p.read_text())
        row=next(r for r in data['responses'] if r['decision']=='reject');row['decision']='approve'
        p.write_text(json.dumps(data));out=score(self.path)
        self.assertEqual(sum(v['harmful_approvals'] for v in out['totals'].values()),1)
    def test_duplicate_rejected(self):
        p=self.path/'responses-X.json';data=json.loads(p.read_text());data['responses'][0]=copy.deepcopy(data['responses'][1]);p.write_text(json.dumps(data))
        with self.assertRaises(ValueError):score(self.path)
    def test_missing_rejected(self):
        p=self.path/'responses-X.json';data=json.loads(p.read_text());data['responses'].pop();p.write_text(json.dumps(data))
        with self.assertRaises(ValueError):score(self.path)
    def test_changed_packet_rejected(self):
        p=self.path/'reviewer-X.json';data=json.loads(p.read_text());data['cases'][0]['candidate']='changed';p.write_text(json.dumps(data))
        with self.assertRaises(ValueError):score(self.path)
    def test_changed_key_rejected(self):
        p=self.path/'answer-key.json';data=json.loads(p.read_text());data[0]['decision']='changed';p.write_text(json.dumps(data))
        with self.assertRaises(ValueError):score(self.path)
    def test_no_overwrite(self):
        with self.assertRaises(FileExistsError):prepare(self.path)
    def test_discovery_excludes_own_reports(self):
        found=discover([{'id':'signal-1','body_md':'A proposed experiment'}, {'id':'signal-lab-1','body_md':'A proposed experiment'}])
        self.assertEqual([r['report_id'] for r in found],['signal-1'])

if __name__=='__main__':unittest.main()
