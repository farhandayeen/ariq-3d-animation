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
    def test_demo_labels(self):
        d=json.loads(read('physics.json'))
        self.assertEqual(len({s['demoLabel'] for s in d['shots']}),14)
        for value in ['', '  ', 1, 'a'*49]:
            d['shots'][0]['demoLabel']=value
            with self.assertRaisesRegex(ValueError,'demoLabel'):normalize(d)
    def test_physics(self):
        source=json.loads(read('physics.json'))
        self.assertEqual(normalize(source)['frames'],726)
        for prompt,m in [('Ari dan Nia bersalaman','handshake'),('Ari dan Nia berpelukan','hug'),('Ari dan Nia serah terima kardus','handoff'),('Ari berkendara maju dengan motor','drive'),('Dita bangkit dan berjalan','depart')]:
            self.assertEqual(normalize(textplan(prompt))['shots'][0]['motion'],m)
        for bad in [dict(motion='oops'),dict(motion='hug'),dict(motion='drive'),dict(distance=-1)]:
            d=copy.deepcopy(source)
            d['shots'][0].update(bad)
            with self.assertRaises(ValueError):normalize(d)
        source['shots'][-1]['set'][0]['at'][1]+=1
        with self.assertRaisesRegex(ValueError,'melayang'):normalize(source)
    def test_director(self):
        from director import resolve
        doc=normalize(json.loads(read('director.json')))
        shots=doc['shots']
        self.assertEqual([resolve(s)['move'] for s in shots[:3]],['crane','track','arc'])
        self.assertEqual(resolve(shots[4])['target'],'Adi')
        self.assertEqual(resolve(shots[5])['target'],'Nara')
        for invalid in [dict(move='bad'),dict(target='Adi'),dict(margin=.3),dict(size='two'),dict(fov=True),dict(hold=-1),dict(unknown=1)]:
            bad=copy.deepcopy(doc);bad['shots'][2]['director']=invalid
            with self.assertRaises(ValueError):normalize(bad)
        shots[5]['actors'].reverse()
        with self.assertRaisesRegex(ValueError,'urutan aktor'):normalize(doc)
        shots[5]['director']['resetAxis']=True
        normalize(doc)
        self.assertNotIn('director',normalize(json.loads(read('worlds.json')))['shots'][0])
    def test_character(self):
        doc=json.loads(read('character.json'))
        self.assertEqual(normalize(copy.deepcopy(doc))['frames'],792)
        for field,value in [('anatomy','other'),('iris','#fu0000')]:
            bad=copy.deepcopy(doc)
            bad['characters']['Nara'][field]=value
            with self.assertRaises(ValueError):normalize(bad)
        actor=doc['shots'][0]['actors'][0]
        for bad in [[],[dict(at=.5,emotion='other')],[dict(at=-1,emotion=4)],[dict(at=.5,emotion=4)]*2,[dict(at=1,intensity=2,emotion=4)]]:
            actor['expression']=bad
            with self.assertRaises(ValueError):normalize(copy.deepcopy(doc))
        actor['expression']=[dict(at=.5,emotion='Senyum ramah')]
        self.assertEqual(normalize(doc)['shots'][0]['actors'][0]['expression'][0]['emotion'],4)
    def test_living(self):
        doc=json.loads(read('living.json'))
        self.assertEqual(len(normalize(copy.deepcopy(doc))['shots']),18)
        for name,world in zip(['warung','minimarket','masjid','rumah sakit','terminal','sawah'],['warung','minimarket','mosque','hospital','terminal','ricefield']):
            self.assertEqual(normalize(textplan('Nara berdiri di '+name+'.'))['shots'][0]['world'],world)
        for bad in [dict(npcs=['typo']),dict(route='stairs'),dict(change='open'),dict(traffic=True),dict(props={'plant':[0,0]}),dict(reset=1)]:
            test=copy.deepcopy(doc)
            test['shots'][0]['living']=bad
            with self.assertRaises(ValueError):normalize(test)
    def test_quality(self):
        doc=json.loads(read('visual.json'))
        for level in ('draft','standard','high','cinematic'):
            self.assertEqual(normalize(dict(doc,quality=level))['quality'],level)
        for bad in (None,'ultra',True,[]):
            with self.assertRaises(ValueError):normalize(dict(doc,quality=bad))
        self.assertNotIn('quality',normalize(json.loads(read('worlds.json'))))
    def test_world_camera(self):
        story=json.loads(read('worlds.json'))
        shots=normalize(copy.deepcopy(story))['shots']
        self.assertEqual([s['camera'] for s in shots],['push','wide']*6)
        story['shots'][0]['camera']='wide'
        story['shots'][2]={'world':'park','actors':[],'duration':1}
        shots=normalize(story)['shots']
        self.assertEqual([shots[i]['camera'] for i in (0,2)],['wide','wide'])
    def test_world_builder(self):
        story=json.loads(read('worlds.json'))
        self.assertEqual(len(normalize(copy.deepcopy(story))['shots']),12)
        for label,world in zip(['rumah','kamar tidur','dapur','sekolah','jalan raya','perkotaan','kelas','jalan'],['house','bedroom','kitchen','school','highway','city','classroom','street']):
            shot=normalize(textplan('Nara berdiri di '+label+'.'))['shots'][0]
            self.assertEqual(shot['world'],world)
            self.assertNotEqual(shot['actors'][0]['action'],'sleep')
        for bad in [dict(accent='red'),dict(overview=1),dict(sign='X'),dict(foo=1)]:
            story['shots'][0]['builder']=bad
            with self.assertRaises(ValueError):normalize(copy.deepcopy(story))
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
