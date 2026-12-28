# Copyright 2026 Farhan Ariq Fedayeen • Apache-2.0
import sys,json,unittest
from pathlib import Path
sys.path.insert(0,str(Path('scripts').resolve()))
from plan import normalize
from studio import webvtt

class Text(unittest.TestCase):
    def story(self):
        return json.loads(Path('examples/typography.json').read_text())

    def test_export(self):
        d=normalize(self.story())
        self.assertEqual(webvtt(d).count(' --> '),7)
        d['subtitles']=[dict(start=1,end=31,text='A < B & C')]
        self.assertEqual(webvtt(d),'WEBVTT\n\n00:00:00.033 --> 00:00:01.033\nA &lt; B &amp; C\n\n')
        d['subtitles']=[]
        self.assertEqual(webvtt(d),'WEBVTT\n\n')

    def test_invalid(self):
        for opt in [None,dict(title=' '),dict(location='a'*41),dict(mode='x'),dict(extra=1)]:
            d=self.story()
            d['shots'][0]['typography']=opt
            with self.assertRaisesRegex(ValueError,'typography'):normalize(d)
        for colors in [{'Mia':'red'},{'Other':'#ffffff'}]:
            d=self.story()
            d['speakerColors']=colors
            with self.assertRaisesRegex(ValueError,'speakerColors'):normalize(d)

if __name__=='__main__':
    unittest.main()
