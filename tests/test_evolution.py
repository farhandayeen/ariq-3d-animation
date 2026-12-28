# Copyright 2026 Farhan Ariq Fedayeen • Apache-2.0
import copy,sys,tempfile,subprocess,json,unittest
from pathlib import Path
sys.path.insert(0,str(Path('scripts').resolve()))
from plan import normalize
from evolution import CAT,scale

def scene(**fields):
    return dict(characters={'A':dict(dna=dict(id='ari',**fields))},
                shots=[dict(duration=1,actors=[dict(name='A')])])

class Evolution(unittest.TestCase):
    def test_repeat(self):
        first=normalize(scene(seed=78))
        self.assertEqual(first,normalize(copy.deepcopy(first)))
        self.assertNotEqual(first['characters']['A']['iris']+first['characters']['A']['shirt'],
                            normalize(scene(seed=19))['characters']['A']['iris']+normalize(scene(seed=19))['characters']['A']['shirt'])
        for age,(k,_,_) in CAT['ages'].items():
            self.assertEqual(scale(normalize(scene(ageGroup=age))['characters']['A']),k)
    def test_invalid(self):
        for d in [dict(seed=True),dict(ageGroup='old'),dict(cut='?'),dict(gear=['cap','hijab']),
                  dict(head={'jaw':2}),dict(outfit={'shoes':'??'})]:
            with self.assertRaises(ValueError):normalize(scene(**d))
        duplicate=scene()
        duplicate['characters']['B']=dict(dna=dict(id='ari'))
        with self.assertRaises(ValueError):normalize(duplicate)
    def test_library(self):
        with tempfile.TemporaryDirectory() as tmp:
            root=Path(tmp)
            story=scene()
            for i in range(2):
                src=root/'in.json';src.write_text(json.dumps(story))
                subprocess.run([sys.executable,'scripts/ariq.py','plan',root/str(i),'--json',src]+
                    (['--cast',root/'0/cast.json'] if i else []),check=True)
                story['characters']['A']={'dnaRef':'ari'}
            self.assertEqual((root/'0/cast.json').read_bytes(),(root/'1/cast.json').read_bytes())

if __name__=='__main__':unittest.main()
