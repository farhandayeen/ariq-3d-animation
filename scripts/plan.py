# Copyright 2026 Farhan Ariq Fedayeen • Apache-2.0
import json,re,subprocess as sp,math,array,sys
from pathlib import Path
BASE=Path(__file__).resolve().parents[1]
POSES=json.loads((BASE/'references/poses.json').read_text())
EMOTIONS=json.loads((BASE/'references/emotions.json').read_text())
FACIAL={**EMOTIONS,**json.loads((BASE/'references/facial.json').read_text())}
PRESETS=json.loads((BASE/'references/worlds.json').read_text())
WORLDS='park beach classroom studio market street village mountains'.split()+list(PRESETS)
CAMERAS='wide push pull arc crane close'.split()
ACTIONS='idle walk run wave jump nod think talk'.split()
CAT=json.loads((BASE/'references/catalog.json').read_text())
PROPS='none star ball book gift'.split()+list(CAT['hands'])
def subtitle_track(path):
    def frame(ts):
        h,m,s,ms=map(int,re.split('[:,.]',ts))
        check(m<60 and s<60,'Timestamp SRT tidak valid')
        return (3600*h+60*m+s)*30+(ms*30+500)//1000
    cues=[]
    for block in re.split(r'\n[ \t]*\n+',path.read_text(encoding='utf-8-sig').strip()):
        lines=block.splitlines()
        if lines and lines[0].isdigit():lines.pop(0)
        check(len(lines)>1 and re.fullmatch(r'\d{2,}:\d\d:\d\d[,.]\d{3} *--> *\d{2,}:\d\d:\d\d[,.]\d{3}',lines[0]),'Format SRT tidak valid')
        a,b=map(frame,lines[0].split('-->'))
        cues.append(dict(start=a,end=b,text=' '.join(lines[1:])))
    return cues
LIB=json.loads((BASE/'references/behaviors.json').read_text())
ACTIONS+=list(LIB['gaits'])+LIB['actions']
def behavior(a,s,cast,msg):
    act=a['action'];v=a.get('vehicle')
    if act in ('readPhone','readWA','replyWA','call'):
        check(a['prop'] in ('none','phone'),msg+'aksi membutuhkan HP')
        a['prop']='phone'
    for key in ('message','reply'):
        if key in a:check(act in ('readWA','replyWA') and isinstance(a[key],str) and 0<len(a[key])<=64,msg+'pesan WA maksimal 64 karakter')
    if act=='hold':check(a['prop']!='none',msg+'pilih benda')
    if act in ('sleep','lie','write','raise','point'):check(a['prop']=='none',msg+'aksi memakai tangan sendiri')
    if act in ('sleep','lie'):
        check(len(s['actors'])==1,msg+'baring satu aktor per shot')
        if act=='sleep':a['pose']=18
    if 'lookAt' in a:
        check(a['lookAt'] in ['left','right','camera','down','up']+[b.get('name') for b in s['actors'] if isinstance(b,dict) and b.get('name')!=a['name']],msg+'target pandangan')
    if v=='motorcycle':
        check(type(a.setdefault('helmet',True)) is bool and a.get('model','touring') in LIB['models'],msg+'helm/model')
    else:check('helmet' not in a and 'model' not in a,msg+'helm/model khusus motor')
    if 'view' in a:check(v in ('car','bus','angkot') and a['view'] in LIB['views'],msg+'view khusus kabin')
    if 'umbrella' in a:check(type(a['umbrella']) is bool,msg+'umbrella perlu boolean')
    if a.get('umbrella',False):
        check(not v and act in ['idle','talk','walk','run',*LIB['gaits']] and a['prop'] in ('none','phone','flower'),msg+'tangan payung tidak bebas')
def check(ok,msg):
    if not ok: raise ValueError(msg)
def save(p,d): p.write_text(json.dumps(d,ensure_ascii=False,indent=2)+'\n',encoding='utf8')
def run(*args):return sp.check_output(list(map(str,args)))
def probe(file):return json.loads(run('ffprobe','-v','error','-show_streams','-show_format','-of','json',file))
def choose(s,options,default):
    return next((v for pat,v in options if re.search(pat,s,re.I)),default)
def textplan(text):
    shots=[];cast={};place='studio';last='Ari'
    for line in text.splitlines():
        if not line.strip() or line.lstrip().startswith('#'):continue
        for part in ([line] if ':' in line else re.split(r'(?<=[.!?])\s+|\s+(?=lalu\b|kemudian\b|kemudian\s|then\b)',line,flags=re.I)):
            part=part.strip()
            if not part:continue
            timing=re.match(r'^\[([\d.]+)\]\s*',part)
            if timing: part=part[timing.end():]
            desc,_,dialog=part.partition(':')
            if not dialog:
                quote=re.search('["“](.*?)["”]',part)
                if quote:dialog=quote[1]
            place=choose(part,[('pantai|beach','beach'),('kelas|school|sekolah','classroom'),('pasar|market','market'),('taman|park|kebun','park'),('studio','studio')],place)
            place=choose(desc,[(r'\bdesa\b','village'),('gunung','mountains'),(r'\bjalan(?: raya)?\b','street')],place)
            place=choose(desc,[(r'\b(kamar tidur|kamar|bedroom)\b','bedroom'),(r'\b(dapur|kitchen)\b','kitchen'),(r'\b(kelas|classroom)\b','classroom'),(r'\b(sekolah|school)\b','school'),(r'\b(jalan raya|highway)\b','highway'),(r'\b(perkotaan|pusat kota|city|di kota)\b','city'),(r'\b(rumah|house)\b','house')],place)
            place=choose(desc,[(r'\b(rumah sakit|hospital)\b','hospital'),(r'\bwarung\b','warung'),(r'\bminimarket\b','minimarket'),(r'\b(masjid|mosque)\b','mosque'),(r'\bterminal\b','terminal'),(r'\b(sawah|ricefield)\b','ricefield')],place)
            if PRESETS.get(place,{}).get('indoor'):desc=re.sub(r'\bkamar tidur\b','kamar',desc,flags=re.I)
            vehicle=choose(desc,[(r'\bmotor(?:cycle)?\b','motorcycle'),('sepeda','bicycle'),(r'\bmobil\b','car'),(r'\bbus\b','bus'),('angkot','angkot')],None)
            weather=choose(desc,[(r'\bhujan\b','rain'),('salju','snow'),('kabut','fog'),('mendung','cloudy')],'clear')
            hour=choose(desc,[('pagi','morning'),('sore','evening'),('malam','night')],'noon')
            roles=[m.group().lower().replace('-','_').replace(' ','_') for m in re.finditer(r'\b(?:kakek|nenek|bapak|ibu|tante|om|adik laki[ -]laki|adik perempuan|bayi)\b',desc,re.I)]
            names=roles[:2] or [x for x in re.findall(r'\b[A-Z][a-z]{1,20}\b',desc) if x.lower() not in 'di dan ia lalu buat buatkan animasi video cerita ketika sebuah seorang akhirnya kemudian pagi saat pada setelah sebelum taman pantai pasar kelas studio anak tiba the then in at a scene seorang sore hari malam dengan sepeda motor angkot bus mobil hujan desa gunung siang mendung jalan rumah kamar tidur dapur sekolah raya kota pusat perkotaan house bedroom school kitchen city highway warung minimarket masjid mosque sakit hospital terminal sawah ricefield'.split()][:2] or [last]
            last=names[0]
            action=choose(desc,[('lompat|loncat|jump','jump'),('lari|run','run'),('jalan|walk','walk'),('lambai|sapa|wave','wave'),('pikir|bingung|think','think'),('angguk|nod','nod')],'talk' if dialog else 'idle')
            action=choose(desc,[(r'balas|membalas|mengetik','replyWA'),(r'telepon|menelepon|menelpon','call'),(r'\bwa\b|whatsapp','readWA'),(r'(lihat|baca|cek).*?(hp|ponsel|handphone)','readPhone'),('menulis|tulis','write'),('tidur','sleep'),('baring|rebahan','lie'),('duduk','sit'),('ngobrol|berbincang','chat'),('angkat tangan','raise'),('menunjuk','point'),('jinjit','tiptoe'),('berbaris|tegap','march'),('jalan santai','stroll'),('joging|jogging|lari santai','jog'),('sprint|lari cepat','sprint'),('interval','interval')],action)
            if vehicle and action in ('sit','walk','chat'):action='talk' if dialog else 'idle'
            pose=choose(part,[('kaget|kejut|shock',22),('bingung',24),('sedih|murung|sad',10),('marah|tegas',5),('cemas',11),('tertawa|laugh',14),('senyum|smile',4),('gembira|senang|happy',1),('pikir|think',15),('lelah',9)],20 if dialog else 2)
            prop=choose(desc,[(r'\bhp\b|ponsel|phone','phone'),('bunga|flower','flower'),('kardus|karton','box'),('buku|book','book'),('bola|ball','ball'),('bintang|star','star'),('kado|hadiah|gift','gift')],'none')
            if action=='write' and prop=='book':prop='none'
            for n in names:cast.setdefault(n,dict(role=n) if n in roles else {'shirt':['#239ED2','#D45853','#29936B','#8257BF'][len(cast)%4]})
            shots.append(dict(duration=float(timing[1]) if timing else max(1.6,len(dialog)/13),direction=desc.strip(),caption=dialog.strip(),world=place,camera='arc' if action in ('walk','run') else 'push',actors=[dict(name=n,pose=pose,action=action,prop=prop if i==0 else 'none') for i,n in enumerate(names)]))
            choreography=choose(desc,[('berjabat tangan|bersalaman','handshake'),('berpelukan','hug'),('serah terima kardus','handoff'),('mulai duduk','sitDown'),('bangkit dan berjalan','depart'),('bangkit dari kursi','standUp'),('berkendara maju','drive'),('berjalan maju','walk'),('berlari maju','run')],None)
            if choreography:
                shots[-1]['motion']=choreography
                for person in shots[-1]['actors']:
                    person['action']='idle'
                    if choreography=='handoff':person['prop']='none'
            shots[-1].update(weather=weather,time=hour)
            if action=='walk' and place in ('street','highway') and not re.search('berjalan|walk',desc,re.I):
                for actor in shots[-1]['actors']:actor['action']='talk' if dialog else 'idle'
            if vehicle:
                rider=shots[-1]['actors'][0]
                rider.update(vehicle=vehicle)
                if vehicle=='motorcycle':
                    rider.update(model=choose(desc,[('sport','sport'),('klasik','classic'),('kota','city')],'touring'),helmet=not re.search('tanpa helm',desc,re.I))
                elif vehicle!='bicycle':
                    rider['view']=choose(desc,[('jendela','window'),('eksterior|kendaraan saja','exterior')],'auto')
            if action=='replyWA' and dialog:
                shots[-1]['actors'][0]['reply']=dialog.strip()
                shots[-1]['caption']=''
            for actor in shots[-1]['actors']:
                direction=choose(desc,[('kiri','left'),('kanan','right'),('kamera','camera')],None)
                if direction:actor['lookAt']=direction
                if 'payung' in desc.lower():actor['umbrella']='tanpa payung' not in desc.lower()
    return dict(title='Draf teks',subtitleStyle='telolet',characters=cast,shots=shots)
def video(path,folder):
    path=path.resolve();info=probe(path)
    stream=next(v for v in info['streams'] if v['codec_type']=='video')
    end=round(float(stream.get('duration') or info['format']['duration'])*30)
    check(end>0,'Video kosong')
    log=sp.run(['ffmpeg','-hide_banner','-i',str(path),'-an','-vf',"scale=160:-2,select='gt(scene,0.27)',showinfo",'-f','null','-'],capture_output=True,text=True,check=True).stderr
    marks=[0]
    for x in re.findall(r'pts_time:\s*([0-9.]+)',log):
        k=round(float(x)*30)
        if k-marks[-1]>=8 and k<end-7:marks.append(k)
    marks.append(end);shots=[]
    for i,(a,b) in enumerate(zip(marks,marks[1:])):
        at=(a+b-1)/60;key=f'key-{i:04d}.jpg'
        run('ffmpeg','-loglevel','error','-y','-ss',at,'-i',path,'-frames:v',1,'-vf',"scale=360:-2",folder/key)
        check((folder/key).exists(),'Keyframe tidak terbaca')
        rgb=run('ffmpeg','-loglevel','error','-i',folder/key,'-vf','scale=1:1','-pix_fmt','rgb24','-f','rawvideo','-')
        shots.append(dict(duration=(b-a)/30,keyframe=key,sourceTime=at,tint='#'+rgb.hex(),world='studio',camera='push',actors=[dict(name='Ari',action='talk',pose=2)],direction='Tinjau subjek, gerak, lokasi dan transisi'))
    for idx,item in enumerate(shots):
        item['transition']='cut' if idx else 'start'
        item['light']='terang' if sum(bytes.fromhex(item['tint'][1:]))>384 else 'redup'
        item['sourceRange']=[marks[idx]/30,marks[idx+1]/30]
    if any(v['codec_type']=='audio' for v in info['streams']):
        run('ffmpeg','-loglevel','error','-y','-i',path,'-map','0:a:0','-ar',48000,'-ac',2,folder/'source.wav')
    if any(v['codec_type']=='subtitle' for v in info['streams']):
        try:run('ffmpeg','-loglevel','error','-y','-i',path,'-map','0:s:0',folder/'transcript.srt')
        except sp.CalledProcessError:print('Subtitle gambar tidak dapat diekstrak')
    return dict(title=path.stem,characters={'Ari':{}},shots=shots,referenceFrames=end,needsReview=True)
def geometry(data,cinema=False):
    check(isinstance(data,list) and len(data)<=160,'Maksimum 160 objek per daftar')
    for obj in data:
        check(isinstance(obj,dict) and obj.get('shape') in ('box','sphere','cone','cylinder'),'shape tidak valid')
        if cinema:check(obj.get('surface','plastic') in ('plastic','skin','wood','metal','glass','fabric','ceramic','brick','road','roof','hair'),'surface tidak valid')
        check(re.fullmatch('#[0-9a-fA-F]{6}',str(obj.get('color',''))),'Warna objek tidak valid')
        for key in ['at','size','rotation']:
            vec=obj.get(key,[0,0,0] if key=='rotation' else None)
            check(isinstance(vec,list) and len(vec)==3 and all(type(v) in [int,float] and abs(v)<=100 and (key!='size' or v>0) for v in vec),key+' perlu tiga angka yang valid')
MOTIONS=['depart','walk','run','sitDown','standUp','handshake','handoff','hug','drive']
def normalize(doc):
    check(isinstance(doc,dict) and isinstance(doc.get('shots'),list) and doc['shots'],'shots harus berupa daftar berisi adegan')
    if 'cinema' in doc:
        opts=doc['cinema']
        ranges=dict(ao=(0,1),rays=(0,1.5),bloom=(0,1),dof=(0,1.5),warmth=(-1,1),exposure=(.45,1.8),focus=(.1,100))
        check(isinstance(opts,dict) and set(opts)<=set(ranges)|{'style','shadowSize'},'opsi cinema tidak dikenal')
        check(opts.get('style','ariq-signature')=='ariq-signature','style cinema')
        check(type(opts.get('shadowSize',1024)) is int and opts.get('shadowSize',1024) in (512,1024,2048),'shadowSize')
        for k,(lo,hi) in ranges.items():
            if k in opts:check(type(opts[k]) in (float,int) and lo<=opts[k]<=hi,'cinema '+k)
    check('quality' not in doc or doc['quality'] in ('draft','standard','high','cinematic'),'quality tidak valid')
    cast=doc.get('characters');check(isinstance(cast,dict) and cast,'characters wajib diisi')
    check(type(doc.get('storyboardGate',False)) is bool,'storyboardGate harus boolean')
    colors=doc.get('speakerColors',{})
    check(isinstance(colors,dict) and all(k in cast and isinstance(v,str) and re.fullmatch('#[0-9a-fA-F]{6}',v) for k,v in colors.items()),'speakerColors tidak valid')
    import evolution
    ids=set()
    for name,ch in cast.items():
        check(isinstance(ch,dict) and name.strip() and name not in ('__proto__','constructor','prototype'),'Nama atau karakter tidak valid')
        check('dnaRef' not in ch,'gunakan --cast saat plan')
        if 'dna' in ch:evolution.resolve(ch,ids)
        geometry(ch.get('accessories',[]),'cinema' in doc)
        if 'anatomy' in ch:check(ch['anatomy'] in ('soft','balanced','athletic'),'anatomy tidak valid')
        for field in ('hair','skin','shirt','iris'):
            if field in ch:check(re.fullmatch('#[a-fA-F0-9]{6}',str(ch[field])),field+' harus #RRGGBB')
        if 'role' in ch:
            check(isinstance(ch['role'],str) and ch['role'] in CAT['family'],'role tidak dikenal')
            style,hair,shirt,_=CAT['family'][ch['role']]
            ch.setdefault('style',style);ch.setdefault('hair',hair);ch.setdefault('shirt',shirt)
        check(ch.get('style','crop') in CAT['styles'],'style tidak dikenal')
    check('levels' not in doc,'levels dihitung otomatis')
    sites={}
    frames=0;total=0.
    for i,s in enumerate(doc['shots']):
        msg=f'Shot {i+1}: '
        check(isinstance(s,dict),msg+'perlu objek')
        d=s.get('duration');check(type(d) in (float,int) and math.isfinite(d) and d>0,msg+'duration')
        total+=d;s['start']=frames;frames=round(total*30);s['end']=frames
        check(frames>s['start'],msg+'durasi < 1 frame')
        if 'typography' in s:
            opt=s['typography']
            check(isinstance(opt,dict) and set(opt)<=set('title location name mode'.split()),msg+'typography')
            check(opt.get('mode','plain') in ('plain','type','highlight'),msg+'typography.mode')
            for key,limit in [('title',48),('name',32),('location',40)]:
                if key in opt:check(isinstance(opt[key],str) and opt[key].strip() and len(opt[key])<=limit,msg+'typography.'+key)
        length=frames-s['start']
        for key in ('transition','letterbox'):
            if key not in s:continue
            opt=s[key]
            check(isinstance(opt,dict),msg+key)
            n=opt.get('frames')
            fields={'frames'}
            if key=='transition':
                kind=opt.get('type')
                fields.add('type')
                check(i>0 and kind in ('dissolve','fade','wipe','iris','slide','zoom','flash'),msg+key)
                check(type(n)==int and 3<=n<=length,msg+'transition.frames')
                if kind in ('fade','flash'):fields.add('color')
                if kind in ('wipe','slide'):
                    fields.add('direction')
                    check(opt.get('direction','left') in ('left','right','up','down'),msg+'transition.direction')
            else:
                fields.update(('height','color'))
                check(type(n)==int and 1<=n and 2*n<length,msg+'letterbox.frames')
                height=opt.get('height')
                check(type(height) in (float,int) and 0<height<=.2,msg+'letterbox.height')
            check(set(opt)<=fields and re.fullmatch('#[0-9A-Fa-f]{6}',str(opt.get('color','#000000'))),msg+key+' opsi')
        check(s.setdefault('world','studio') in WORLDS and s.setdefault('camera','push' if s['world'] in PRESETS and s.get('actors')==[] else 'wide') in CAMERAS,msg+'world/camera')
        check(s.get('time','noon') in CAT['times'] and s.get('weather','clear') in CAT['weather'],msg+'time/weather')
        if 'tint'  in s:check(re.fullmatch('#[0-9a-fA-F]{6}',str(s['tint'])),msg+'tint')
        if 'atmosphere' in s:
            air=s['atmosphere']
            check(isinstance(air,dict) and set(air)<=set('rain splash ripples mist leaves dust fireflies wind'.split()),msg+'atmosphere tidak valid')
            for key,value in air.items():
                check(type(value) in (float,int) and (-1 if key=='wind' else 0)<=value<=1,msg+'atmosphere.'+key)
            if air.get('rain',0)>0:
                check(s.setdefault('weather','rain')=='rain',msg+'atmosphere.rain memerlukan weather rain')
        geometry(s.get('set',[]),'cinema' in doc)
        actors=s.get('actors');check(isinstance(actors,list) and 0<=len(actors)<=2,msg+'perlu 0 hingga 2 aktor')
        names=[]
        for a in actors:
            check(isinstance(a,dict) and isinstance(a.get('name'),str) and a['name'] in cast and a['name'] not in names,msg+'nama aktor')
            names.append(a['name'])
            dna=cast[a['name']].get('dna')
            if dna and a.get('vehicle'):check(dna['ageGroup'] not in ('baby','toddler'),msg+'usia pengendara')
            if 'turn' in a:check(dna and a['turn'] in ('front','side','spin') and a.get('action','idle')=='idle' and not a.get('vehicle') and not s.get('motion'),msg+'turn perlu DNA dan idle')
            check(a.setdefault('prop','none') in PROPS and a.setdefault('action','idle') in ACTIONS,msg+'prop/action')
            behavior(a,s,cast,msg)
            if 'vehicle' in a:
                if a['action']=='sit':a['action']='idle'
                check(a['vehicle'] in CAT['vehicles'] and len(actors)==1,msg+'kendaraan membutuhkan satu pengendara')
                check(a['prop']=='none' and a['action'] in ('idle','nod','talk') and cast[a['name']].get('role')!='bayi',msg+'pengendara harus bebas tangan, duduk, dan bukan bayi')
            if str(a['prop']) in CAT['hands']:
                check(a['action'] not in ('wave','think'),msg+'tangan sudah dipakai properti')
            if 'facial' in a:
                opt=a['facial']
                check(isinstance(opt,dict) and set(opt)<=set('micro blink listen gaze exaggeration'.split()) and a['action']!='sleep',msg+'facial tidak valid')
                for key in ('listen','blink'):check(type(opt.get(key,True)) is bool,msg+key)
                for key,lo,hi in [('micro',0,1),('exaggeration',.5,1.6)]:
                    value=opt.get(key,1)
                    check(type(value) in (int,float) and lo<=value<=hi,msg+key)
                check(opt.get('gaze','auto') in ('auto','free','partner','camera','prop'),msg+'gaze')
                check(opt.get('gaze')!='partner' or len(actors)==2,msg+'partner perlu dua aktor')
            if 'expression' in a:
                keys=a['expression']
                check(a['action']!='sleep' and isinstance(keys,list) and 0<len(keys)<=32,msg+'expression perlu 1–32 titik di luar aksi tidur')
                prev=-1
                for key in keys:
                    check(isinstance(key,dict) and set(key)<={'at','emotion','intensity','secondary','blend'},msg+'format expression')
                    at=key.get('at');v=key.get('intensity',1);e=key.get('emotion')
                    check(type(at) in (int,float) and 0<=at<=1 and at>prev,msg+'at harus naik dari 0 sampai 1')
                    check(type(v) in (int,float) and 0<=v<=1,msg+'intensity harus 0–1')
                    if 'secondary' in key or 'blend' in key:
                        mix=key.get('blend',.5)
                        check('facial' in a and isinstance(key.get('secondary'),str) and key['secondary'] in FACIAL and type(mix) in (int,float) and 0<=mix<=1,msg+'secondary/blend')
                    allowed=FACIAL if 'facial' in a else EMOTIONS
                    if isinstance(e,str) and e not in allowed:
                        e=next((j+1 for j,row in enumerate(POSES) if row[0].casefold()==e.casefold()),0)
                        key['emotion']=e
                    check((type(e)==int and 1<=e<=24) or (isinstance(e,str) and e in allowed),msg+'emotion tidak dikenal')
                    prev=at
            p=a.setdefault('pose',2)
            if isinstance(p,str):a['pose']=next((i+1 for i,row in enumerate(POSES) if row[0].lower()==p.lower()),0)
            check(type(a['pose'])==int and 1<=a['pose']<=24,msg+'pose harus 1–24 atau nama preset')
        if 'builder' in s:
            b=s['builder']
            check(s['world'] in PRESETS and isinstance(b,dict) and set(b)<=set(['sign','accent','overview']),msg+'builder tidak valid')
            if 'accent' in b:check(re.fullmatch('#[a-fA-F0-9]{6}',str(b['accent'])),msg+'accent perlu warna hex')
            if 'overview' in b:check(type(b['overview']) is bool,msg+'overview boolean')
            if 'sign' in b:check(s['world'] in ('city','school','highway','warung','minimarket','mosque','hospital','terminal') and isinstance(b['sign'],str) and 0<len(b['sign'].strip())<=22,msg+'sign maks. 22 karakter pada city, school atau highway')
        if 'demoLabel' in s:
            check(isinstance(s['demoLabel'],str) and 0<len(s['demoLabel'].strip())<=48,msg+'demoLabel perlu 1–48 karakter')
        if 'advanced' in s:
            cfg=s['advanced']
            check(s.get('motion') in ('walk','run') and 'living' not in s,msg+'advanced perlu walk/run tanpa living')
            check(isinstance(cfg,dict) and set(cfg)<=set('to emotion load size secondary'.split()),msg+'opsi advanced')
            check(cfg.get('to','walk') in ('walk','run'),msg+'tujuan transisi')
            check(cfg.get('emotion','calm') in ('calm','happy','sad','afraid','angry','tired'),msg+'emosi gerak')
            for key,lo,hi in [('size',.75,1.18),('load',0,1),('secondary',0,1.5)]:
                if key in cfg:check(type(cfg[key]) in (int,float) and lo<=cfg[key]<=hi,msg+key)
            if 'size' in cfg:check(actors and actors[0]['prop']!='none',msg+'size perlu properti')
        if 'motion' in s:
            m=s['motion']
            for obj in s.get('set',[]):
                if 'grounded' in obj:
                    check(type(obj['grounded']) is bool,msg+'grounded harus boolean')
                    if obj['grounded']:
                        check(not any(obj.get('rotation',[])),msg+'grounded untuk objek tanpa rotasi')
                        floor=.0205 if s['world']=='park' else .03 if s['world'] in ('street','village','mountains') else 0
                        bottom=obj['at'][1]-obj['size'][1]/2
                        check(abs(bottom-floor)<.005,msg+'objek melayang atau menembus lantai')
            check(m in MOTIONS,msg+'motion tidak dikenal')
            pair=m in ('hug','handoff','handshake')
            check(len(actors)==(2 if pair else 1),msg+'jumlah pemeran motion')
            sizes=[evolution.scale(cast[n]) if 'dna' in cast[n] else CAT['family'][cast[n]['role']][3] if 'role' in cast[n] else 1 for n in names]
            check(max(sizes)==min(sizes),msg+'gunakan dua tokoh berskala sama')
            for a in actors:
                check(('vehicle' in a)==(m=='drive') and not a.get('umbrella'),msg+'kombinasi kendaraan/payung')
                check(a['action'] in ('idle','talk','nod',m) and a['prop'] in (['none','box','phone','flower'] if m in ('walk','run') else ['none']),msg+'aksi/properti motion')
            if 'distance' in s:check(m in ('walk','run','depart','drive') and type(s['distance']) in (int,float) and 0<s['distance']<=12,msg+'distance')
        if 'living' in s:
            from living import validate
            validate(s,sites,cast,PRESETS,msg)
        check('lens' not in s,msg+'lens dihitung otomatis')
        check(s.setdefault('speaker',names[0] if names else '') in (names or ['']),msg+'speaker')
        if 'director' in s:
            from director import validate
            validate(s['director'],s,doc['shots'][i-1] if i else None,msg)
        check(isinstance(s.setdefault('caption',''),str) and len(s['caption'])<=96,msg+'caption maks. 96 karakter')
    check(doc.get('referenceFrames',frames)==frames,'Durasi berubah dari referensi')
    check(doc.get('subtitleStyle','classic') in ('classic','telolet','rona'),'subtitleStyle tidak dikenal')
    if 'subtitleSpeaker' in doc:
        label=doc['subtitleSpeaker']
        check(isinstance(label,str) and 0<len(label.strip())<=36,'subtitleSpeaker perlu label sampai 36 karakter')
    if 'subtitles' in doc:
        check(isinstance(doc['subtitles'],list),'subtitles perlu daftar')
        last=0
        for cue in doc['subtitles']:
            check(isinstance(cue,dict) and all(type(cue.get(k))==int for k in ('start','end')) and last<=cue['start']<cue['end']<=frames and isinstance(cue.get('text'),str) and 0<len(cue['text'].strip())<=96,'Subtitle tidak valid, tumpang tindih atau di luar durasi')
            if 'speaker' in cue and (doc.get('subtitleStyle')=='rona' or any(x.get('typography') is not None for x in doc['shots'])):
                check(isinstance(cue['speaker'],str) and cue['speaker'] in cast,'subtitle speaker')
            last=cue['end']
    if any('worldPro' in s or 'siteState' in s for s in doc['shots']):
        from worldpro import resolve
        resolve(doc)
    doc.update(fps=30,frames=frames)
    if 'sfx' in doc:
        from sfx import validate
        validate(doc['sfx'],frames)
    check('speech' not in doc and 'speechPeaks' not in doc,'speech dihitung otomatis')
    if 'audioSync' in doc:
        from dialogue import validate
        validate(doc,FACIAL)
    return doc
