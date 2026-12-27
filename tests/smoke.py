from pathlib import Path
import sys,json,unittest,copy
root=Path(__file__).resolve().parents[1]
sys.path.insert(0,str(root/'scripts'))
from plan import subtitle_track,normalize,textplan,POSES
def read(name):return (root/'examples'/name).read_text(encoding='utf-8')
class TestPlan(unittest.TestCase):
    def test_family(self):
        d=normalize(json.loads(read('keluarga.json')))
        self.assertEqual(len(d['characters']),9)
        self.assertEqual(d['frames'],324)
        for changes in [dict(action='wave'),dict(prop='phone'),dict(vehicle='typo'),dict(name='bayi')]:
            bad=copy.deepcopy(d)
            bad['shots'][3]['actors'][0].update(changes)
            with self.assertRaises(ValueError):normalize(bad)
    def test_roles(self):
        d=normalize(textplan('Adik laki-laki naik sepeda di jalan saat hujan malam.'))
        self.assertEqual(d['shots'][0]['actors'][0]['vehicle'],'bicycle')
        self.assertEqual(d['shots'][0]['weather'],'rain')
        self.assertEqual(d['characters']['adik_laki_laki']['style'],'curly')
        with self.assertRaises(ValueError):normalize(textplan('Ibu melambai membawa kardus.'))
    def test_srt(self):
        import tempfile
        with tempfile.TemporaryDirectory() as d:
            p=Path(d)/'test.srt'
            p.write_text('1\n00:00:00,800 --> 00:00:03,567\nHalo!')
            cues=subtitle_track(p)
            self.assertEqual(cues,[dict(start=24,end=107,text='Halo!')])
            doc=json.loads(read('layang.json'))
            doc.update(subtitles=cues*2)
            with self.assertRaises(ValueError):normalize(doc)
    def test_behaviors(self):
        d=normalize(json.loads(read('gerak.json')))
        self.assertEqual(len(d['shots']),28)
        for text,action in [('Rina menulis di buku','write'),('Bapak melihat HP','readPhone'),('Ibu membalas WA: Oke','replyWA'),('Dito berlari saat hujan','run'),('Kakek berjalan santai','stroll'),('Rani menelepon','call'),('Ari mengangkat tangan','raise')]:
            self.assertEqual(normalize(textplan(text))['shots'][0]['actors'][0]['action'],action)
        for fields in [dict(action='hold'),dict(action='write',prop='box'),dict(action='replyWA',prop='flower'),dict(helmet=True),dict(vehicle='car',view='wrong'),dict(vehicle='bus',umbrella=True),dict(lookAt='missing')]:
            d=normalize(textplan('Rani diam'))
            d['shots'][0]['actors'][0].update(fields)
            with self.assertRaises(ValueError):normalize(d)
    def test_cabin(self):
        for text,field,val in [('Ari naik motor','helmet',True),('Ari naik motor tanpa helm','helmet',False),('Ari duduk di mobil terlihat dari jendela','view','window'),('Ari naik bus eksterior','view','exterior')]:
            self.assertEqual(normalize(textplan(text))['shots'][0]['actors'][0][field],val)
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
