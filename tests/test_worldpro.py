# Copyright 2026 Farhan Ariq Fedayeen • Apache-2.0
import json,unittest,sys,copy
from pathlib import Path
sys.path.insert(0,str(Path('scripts').resolve()))
from plan import normalize
from worldpro import resolve

class World(unittest.TestCase):
    def setUp(self):
        self.doc=json.loads(Path('examples/world-pro.json').read_text())
    def test_state(self):
        doc=normalize(self.doc)
        states=resolve(doc)
        self.assertEqual(len(states),16)
        self.assertEqual(states,resolve(doc,True))
        self.assertTrue(states['home']['lamp'])
        self.assertFalse(states['home']['door'])
        self.assertEqual(doc['shots'][-1]['siteState']['previous']['rain'],1)
        self.assertAlmostEqual(doc['shots'][1]['siteState']['fanPhase']+6/30,doc['shots'][2]['siteState']['fanStart'])
    def test_invalid(self):
        for key,value in [('floors',4),('traffic',['car']),('view','class'),('wind',2),('door',False),('lamp',3)]:
            doc=copy.deepcopy(self.doc)
            doc['shots'][0]['worldPro'][key]=value
            with self.assertRaises(ValueError):normalize(doc)
        self.doc['shots'][1]['worldPro']['seed']=9
        with self.assertRaises(ValueError):normalize(self.doc)
    def test_reset(self):
        self.doc['shots'][-1]['worldPro'].update(reset=True,place='rumah')
        self.assertFalse(resolve(normalize(self.doc))['home']['lamp'])
if __name__=='__main__':unittest.main()
