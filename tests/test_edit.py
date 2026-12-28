# Copyright 2026 Farhan Ariq Fedayeen • Apache-2.0
import json, sys, unittest
from pathlib import Path
sys.path.insert(0,str(Path('scripts').resolve()))
from plan import normalize
from ariq import samples

class Editing(unittest.TestCase):
    def story(self):
        return json.loads(Path('examples/edit.json').read_text())

    def test_timing(self):
        d=self.story()
        d['subtitles']=[dict(start=34,end=50,text='Halo')]
        doc=normalize(d)
        self.assertEqual(doc['frames'],288)
        self.assertEqual(doc['subtitles'][0]['end'],50)
        ids=samples(doc)
        for s in doc['shots'][1:]:
            for f in (0,6,12,18,24):
                self.assertIn(s['start']+f,ids)

    def test_invalid(self):
        for index,key,value in [(0,'transition',dict(type='iris',frames=5)),
                (1,'transition',dict(type='wipe',direction='diagonal',frames=5)),
                (1,'transition',dict(type='zoom',frames=37)),
                (1,'transition',dict(type='iris',frames=True)),
                (1,'transition',dict(type='fade',frames=3,color='red')),
                (1,'transition',dict(type='zoom',frames=3,color='#ffffff')),
                (0,'letterbox',dict(height=.1,frames=18)),
                (0,'letterbox',dict(height=.3,frames=2))]:
            d=self.story()
            d['shots'][index][key]=value
            with self.subTest(value=value),self.assertRaisesRegex(ValueError,key):
                normalize(d)
if __name__=='__main__':
    unittest.main()
