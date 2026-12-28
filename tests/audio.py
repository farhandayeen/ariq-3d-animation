# Copyright 2026 Farhan Ariq Fedayeen • Apache-2.0
import sys, unittest, tempfile, wave, array
from pathlib import Path
sys.path.insert(0,str(Path(__file__).resolve().parents[1]/'scripts'))
from dialogue import validate,prepare,waveout,pcm,STEP,analyse

class Audio(unittest.TestCase):
    def setUp(self):
        self.c=dict(start=0,end=16,speaker='A',text='Ba',marks=[[0,'MBP'],[4,'A']])
        self.doc=dict(frames=16,characters={'A':{}},shots=[dict(start=0,end=16,
            actors=[dict(name='A',action='talk')],speaker='A',caption='Ba')],
            audioSync=dict(mode='source',cues=[self.c]))

    def test_invalid(self):
        for patch in [dict(start=-1),dict(end=17),dict(speaker='B'),dict(marks=[[16,'A']]),
                      dict(marks=[[2,'unknown']]),dict(emotion='?')]:
            self.doc['audioSync']['cues']=[dict(self.c,**patch)]
            with self.assertRaises(ValueError):validate(self.doc,{})
        self.doc['audioSync']['cues']=[self.c,self.c]
        with self.assertRaises(ValueError):validate(self.doc,{})
        self.doc['audioSync']['cues']=[self.c]
        self.doc['shots'][0]['actors'][0]['action']='sleep'
        with self.assertRaises(ValueError):validate(self.doc,{})

    def test_mix(self):
        with tempfile.TemporaryDirectory() as tmp:
            d=Path(tmp)
            src=d/'source.wav'
            waveout(src,array.array('h',[0]*STEP*2+[12000,-12000]*STEP*4+[0]*STEP*6),1)
            original=src.read_bytes()
            waveout(d/'ambience.wav',array.array('h',[2000]*STEP*32),2)
            validate(self.doc,{})
            report=prepare(self.doc,d)
            self.assertEqual(src.read_bytes(),original)
            self.assertEqual(report['silentFrames'],8)
            self.assertLessEqual(report['peak'],32000)
            self.assertEqual([report['track'][j]['shape'] for j in (0,3,4,10)],['rest','MBP','A','rest'])
            self.assertEqual(report['track'][-1]['weight'],0)
            with wave.open(str(d/'mix.wav')) as w:
                self.assertEqual((w.getnchannels(),w.getframerate(),w.getnframes()),(2,48000,16*STEP))
                data=pcm(w.readframes(w.getnframes()))
                self.assertLess(data[20*STEP],data[0])
            waveout(src,array.array('h',[0]*STEP*16),1)
            with self.assertRaises(ValueError):prepare(self.doc,d)

    def test_estimate(self):
        del self.c['marks']
        self.assertEqual([x['shape'] for x in analyse(self.c,[1,0,1],None)],['MBP','rest','A'])
        del self.doc['audioSync']['cues']
        validate(self.doc,{})

if __name__=='__main__':unittest.main()
