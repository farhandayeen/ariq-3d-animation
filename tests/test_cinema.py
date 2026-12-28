# Copyright 2026 Farhan Ariq Fedayeen • Apache-2.0
import json, sys, unittest
from pathlib import Path
sys.path.insert(0,str(Path('scripts').resolve()))
from plan import normalize

class Cinema(unittest.TestCase):
    def story(self):
        return json.loads(Path('examples/cinematic.json').read_text())

    def test_opt_in(self):
        doc=self.story()
        normalize(doc)
        del doc['cinema']
        normalize(doc)
        self.assertNotIn('cinema',doc)

    def test_invalid_options(self):
        for key,value in [('style','x'),('ao',True),('shadowSize',8192),('focus',0),
                          ('rays',2),('warmth',-2),('unknown',1),('exposure',float('nan'))]:
            with self.subTest(key=key), self.assertRaisesRegex(ValueError,'style|cinema|shadowSize'):
                doc=self.story()
                doc['cinema'][key]=value
                normalize(doc)

    def test_surface(self):
        doc=self.story()
        doc['shots'][3]['set'][0]['surface']='typo'
        with self.assertRaisesRegex(ValueError,'surface'):
            normalize(doc)

if __name__=='__main__':
    unittest.main()
