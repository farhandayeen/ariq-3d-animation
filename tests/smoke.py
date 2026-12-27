from pathlib import Path
import sys,json,unittest,copy
root=Path(__file__).resolve().parents[1]
sys.path.insert(0,str(root/'scripts'))
from plan import normalize,textplan,POSES
def read(name):return (root/'examples'/name).read_text(encoding='utf-8')
class TestPlan(unittest.TestCase):
    def test_examples(self):
        for name,n in [('layang.json',120),('wisuda.json',177)]:
            self.assertEqual(normalize(json.loads(read(name)))['frames'],n)
    def test_parser(self):
        doc=normalize(textplan(read('prompt.txt')))
        self.assertEqual([s['actors'][0]['action'] for s in doc['shots']],['walk','idle','jump'])
        self.assertEqual(doc['shots'][1]['actors'][0]['pose'],22)
        self.assertEqual(doc['shots'][2]['world'],'beach')
    def test_text(self):
        d=normalize(textplan(read('dialog.txt')))
        self.assertEqual(d['frames'],126)
        self.assertEqual(d['shots'][1]['caption'],'Aku tahu!')
        self.assertEqual(len(d['shots'][2]['actors']),2)
    def test_bad(self):
        for data in [{'duration':0},{'camera':'typo'},{'actors':[{'name':'Ari','pose':25}]},{'world':'kode'},{'actors':[{'name':'Nia'}]},{'set':[{'shape':'script'}]}]:
            d=json.loads(read('layang.json'));d['shots'][0].update(data)
            with self.assertRaises(ValueError):normalize(d)
    def test_rounding(self):
        d=normalize(textplan('[0.15] Adit berjalan.\n'*20))
        self.assertEqual(d['frames'],90)
    def test_pose_names(self):
        for k,row in enumerate(POSES):
            d=json.loads(read('layang.json'));a=d['shots'][0]['actors'][0]
            a['pose']=row[0];normalize(d);self.assertEqual(a['pose'],k+1)
if __name__=='__main__':unittest.main()
