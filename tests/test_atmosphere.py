# Copyright 2026 Farhan Ariq Fedayeen • Apache-2.0
import json, sys, unittest
from pathlib import Path
sys.path.insert(0,str(Path('scripts').resolve()))
from plan import normalize

class Atmosphere(unittest.TestCase):
    def story(self):
        return json.loads(Path('examples/atmosphere.json').read_text())

    def test_demo(self):
        story=normalize(self.story())
        self.assertEqual(story['shots'][0]['weather'],'rain')
        self.assertEqual(story['frames'],288)

    def test_invalid(self):
        for item in [None,[],{'wind':-2},{'rain':True},{'dust':float('nan')},
                     {'mist':1.2},{'fireflies':-1},{'leaf':.2}]:
            with self.subTest(item=item), self.assertRaisesRegex(ValueError,'atmosphere'):
                doc=self.story()
                doc['shots'][0]['atmosphere']=item
                normalize(doc)
        doc=self.story()
        doc['shots'][0]['weather']='snow'
        with self.assertRaisesRegex(ValueError,'atmosphere'):
            normalize(doc)

if __name__=='__main__':
    unittest.main()
