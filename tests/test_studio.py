# Copyright 2026 Farhan Ariq Fedayeen • Apache-2.0
import sys,json,unittest
from pathlib import Path
sys.path.insert(0,str(Path('scripts').resolve()))
from studio import breakdown,compile_beats,captions,timestamp
from plan import normalize

def example(name):
    return json.loads(Path('examples',name+'.json').read_text())

class Studio(unittest.TestCase):
    def test_equivalence(self):
        source=example('studio')
        self.assertEqual(normalize(compile_beats(source)),normalize(example('dialogue')))
        self.assertIn('beats',source)

    def test_boundary(self):
        source=example('studio')
        source['beats'][0]['lines'][0]['end']=127
        with self.assertRaises(ValueError):compile_beats(source)
        self.assertEqual(timestamp(108001),'01:00:00,033')

    def test_subtitle(self):
        doc=normalize(example('layang'))
        self.assertIn('00:00:01,400',captions(doc))
        doc['subtitles']=[]
        self.assertEqual(captions(doc),'')

    def test_changes(self):
        doc=normalize(example('layang'))
        doc['qaFrames']=[s['start'] for s in doc['shots']]
        doc['shots'][1]['weather']='rain'
        doc['shots'][1]['actors'][0]['prop']='star'
        changes=[c['change'] for c in breakdown(doc)['continuity']]
        self.assertIn('prop',changes)
        self.assertIn('weather',changes)

if __name__=='__main__':unittest.main()
