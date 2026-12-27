# Copyright 2026 Farhan Ariq Fedayeen • Apache-2.0
import json,re,subprocess as sp,math,array,sys
from pathlib import Path
BASE=Path(__file__).resolve().parents[1]
POSES=json.loads((BASE/'references/poses.json').read_text())
WORLDS='park beach classroom studio market'.split()
CAMERAS='wide push pull arc crane close'.split()
ACTIONS='idle walk run wave jump nod think talk'.split()
PROPS='none star ball book gift'.split()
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
            names=[x for x in re.findall(r'\b[A-Z][a-z]{1,20}\b',desc) if x.lower() not in 'di dan ia lalu buat buatkan animasi video cerita ketika sebuah seorang akhirnya kemudian pagi saat pada setelah sebelum taman pantai pasar kelas studio anak tiba the then in at a scene seorang sore hari malam dengan'.split()][:2] or [last]
            last=names[0]
            action=choose(desc,[('lompat|loncat|jump','jump'),('lari|run','run'),('jalan|walk','walk'),('lambai|sapa|wave','wave'),('pikir|bingung|think','think'),('angguk|nod','nod')],'talk' if dialog else 'idle')
            pose=choose(part,[('kaget|kejut|shock',22),('bingung',24),('sedih|murung|sad',10),('marah|tegas',5),('cemas',11),('tertawa|laugh',14),('senyum|smile',4),('gembira|senang|happy',1),('pikir|think',15),('lelah',9)],20 if dialog else 2)
            prop=choose(desc,[('buku|book','book'),('bola|ball','ball'),('bintang|star','star'),('kado|hadiah|gift','gift')],'none')
            for n in names:cast.setdefault(n,{'shirt':['#239ED2','#D45853','#29936B','#8257BF'][len(cast)%4]})
            shots.append(dict(duration=float(timing[1]) if timing else max(1.6,len(dialog)/13),direction=desc.strip(),caption=dialog.strip(),world=place,camera='arc' if action in ('walk','run') else 'push',actors=[dict(name=n,pose=pose,action=action,prop=prop if i==0 else 'none') for i,n in enumerate(names)]))
    return dict(title='Draf teks',characters=cast,shots=shots)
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
def geometry(data):
    check(isinstance(data,list) and len(data)<=160,'Maksimum 160 objek per daftar')
    for obj in data:
        check(isinstance(obj,dict) and obj.get('shape') in ('box','sphere','cone','cylinder'),'shape tidak valid')
        check(re.fullmatch('#[0-9a-fA-F]{6}',str(obj.get('color',''))),'Warna objek tidak valid')
        for key in ['at','size','rotation']:
            vec=obj.get(key,[0,0,0] if key=='rotation' else None)
            check(isinstance(vec,list) and len(vec)==3 and all(type(v) in [int,float] and abs(v)<=100 and (key!='size' or v>0) for v in vec),key+' perlu tiga angka yang valid')
def normalize(doc):
    check(isinstance(doc,dict) and isinstance(doc.get('shots'),list) and doc['shots'],'shots harus berupa daftar berisi adegan')
    cast=doc.get('characters');check(isinstance(cast,dict) and cast,'characters wajib diisi')
    for name,ch in cast.items():
        check(isinstance(ch,dict) and name.strip() and name not in ('__proto__','constructor','prototype'),'Nama atau karakter tidak valid')
        geometry(ch.get('accessories',[]))
        for field in ('hair','skin','shirt'):
            if field in ch:check(re.fullmatch('#[a-fA-F0-9]{6}',str(ch[field])),field+' harus #RRGGBB')
        check(ch.get('style','crop') in ('crop','bun'),'style tidak dikenal')
    check('levels' not in doc,'levels dihitung otomatis')
    frames=0;total=0.
    for i,s in enumerate(doc['shots']):
        msg=f'Shot {i+1}: '
        check(isinstance(s,dict),msg+'perlu objek')
        d=s.get('duration');check(type(d) in (float,int) and math.isfinite(d) and d>0,msg+'duration')
        total+=d;s['start']=frames;frames=round(total*30);s['end']=frames
        check(frames>s['start'],msg+'durasi < 1 frame')
        check(s.setdefault('world','studio') in WORLDS and s.setdefault('camera','wide') in CAMERAS,msg+'world/camera')
        if 'tint' in s:check(re.fullmatch('#[0-9a-fA-F]{6}',str(s['tint'])),msg+'tint')
        geometry(s.get('set',[]))
        actors=s.get('actors');check(isinstance(actors,list) and 0<=len(actors)<=2,msg+'perlu 0 hingga 2 aktor')
        names=[]
        for a in actors:
            check(isinstance(a,dict) and isinstance(a.get('name'),str) and a['name'] in cast and a['name'] not in names,msg+'nama aktor')
            names.append(a['name'])
            check(a.setdefault('prop','none') in PROPS and a.setdefault('action','idle') in ACTIONS,msg+'prop/action')
            p=a.setdefault('pose',2)
            if isinstance(p,str):a['pose']=next((i+1 for i,row in enumerate(POSES) if row[0].lower()==p.lower()),0)
            check(type(a['pose'])==int and 1<=a['pose']<=24,msg+'pose harus 1–24 atau nama preset')
        check(s.setdefault('speaker',names[0] if names else '') in (names or ['']),msg+'speaker')
        check(isinstance(s.setdefault('caption',''),str) and len(s['caption'])<=96,msg+'caption maks. 96 karakter')
    check(doc.get('referenceFrames',frames)==frames,'Durasi berubah dari referensi')
    doc.update(fps=30,frames=frames);return doc
