# Copyright 2026 Farhan Ariq Fedayeen • Apache-2.0
"""Build an offline review workspace from fresh QA output."""
import base64, hashlib, json, shutil, tempfile, zipfile
from pathlib import Path
from plan import BASE, check, save

def timestamp(f):
    seconds,ms=divmod(round(f*1000/30),1000)
    minutes,sec=divmod(seconds,60)
    h,m=divmod(minutes,60)
    return f'{h:02}:{m:02}:{sec:02},{ms:03}'

def captions(doc):
    cues=doc.get('subtitles')
    if cues is None:
        cues=[dict(start=s['start'],end=s['end'],text=s['caption']) for s in doc['shots'] if s['caption']]
    return ''.join(f"{i}\n{timestamp(c['start'])} --> {timestamp(c['end'])}\n{c['text']}\n\n"
                   for i,c in enumerate(cues,1))

def webvtt(doc):
    from html import escape
    cues=doc.get('subtitles')
    if cues is None:
        cues=[dict(start=s['start'],end=s['end'],text=s['caption']) for s in doc['shots'] if s['caption'].strip()]
    def stamp(f):return timestamp(f).replace(',','.')
    return 'WEBVTT\n\n'+''.join(f"{stamp(c['start'])} --> {stamp(c['end'])}\n{escape(' '.join(c['text'].split()),quote=False)}\n\n" for c in cues)

def breakdown(doc):
    rows=[];notes=[];previous={}
    for i,s in enumerate(doc['shots'],1):
        actors={a['name']:a for a in s['actors']}
        if i>1:
            before=doc['shots'][i-2]
            if before['world']==s['world']:
                for field,default in [('time','noon'),('weather','clear')]:
                    if before.get(field,default)!=s.get(field,default):
                        notes.append(dict(shot=i,change=field,old=before.get(field,default),new=s.get(field,default)))
                if len(actors)==2 and list(actors)==list(reversed(previous)):
                    notes.append(dict(shot=i,change='urutan pemeran'))
                for name,a in actors.items():
                    if name not in previous:continue
                    for field in ('prop','vehicle','helmet'):
                        old,new=previous[name].get(field),a.get(field)
                        if old!=new:notes.append(dict(shot=i,actor=name,change=field,old=old,new=new))
        previous=actors
        lens=s.get('lens',{})
        rows.append(dict(shot=i,start=s['start'],end=s['end'],world=(s['siteState']['place']+' / '+s['siteState']['view']) if 'siteState' in s else s['world'],
            move=lens.get('move',s['camera']),size=lens.get('size',''),
            beat=lens.get('beat',s.get('direction','')),actions={k:a['action'] for k,a in actors.items()},
            frames=[f for f in doc['qaFrames'] if s['start']<=f<s['end']]))
    return dict(title=doc.get('title') or 'Tanpa judul',frames=doc['frames'],shots=rows,continuity=notes,
                needsReview=bool(doc.get('needsReview')))

def encode(p):
    return base64.b64encode(p.read_bytes()).decode('ascii')

def publish(d):
    def read(name):return json.loads((d/name).read_text(encoding='utf8'))
    doc=read('timeline.json');qa=read('qa.json')
    check(not qa['errors'] and qa['done']==len(doc['qaFrames']),'QA belum lengkap')
    board=breakdown(doc)
    check(all(r['frames'] and r['frames'][0]==r['start'] for r in board['shots']),'Frame awal hilang')
    sound=d/('soundtrack.wav' if 'sfx' in doc else 'mix.wav' if 'audioSync' in doc else 'source.wav')
    images={f:encode(d/'qa'/f'{f:08}.jpg') for f in doc['qaFrames']}
    payload=dict(board=board,images=images,sound=encode(sound) if sound.exists() else '',
                 speech=doc.get('speech',[]),qa=qa)
    identity=json.dumps([doc,images,payload['sound']],sort_keys=True,ensure_ascii=True)
    payload['project']=hashlib.sha256(identity.encode()).hexdigest()
    payload['search']=[' '.join([s.get('caption',''),*s.get('typography',{}).values(),
        *(c['text'] for c in doc.get('subtitles',[]) if c['start']<s['end'] and c['end']>s['start'])])
        for s in doc['shots']]
    template=(BASE/'assets/studio.html').read_text(encoding='utf8')
    html=template.replace('/*DATA*/',json.dumps(payload,allow_nan=False).replace('<',r'\u003c'))
    with tempfile.TemporaryDirectory(dir=d) as tmp:
        stage=Path(tmp)
        (stage/'studio.html').write_text(html,encoding='utf8')
        save(stage/'storyboard.json',board)
        (stage/'dialog.srt').write_text(captions(doc),encoding='utf8')
        (stage/'dialog.vtt').write_text(webvtt(doc),encoding='utf8')
        if doc.get('storyboardGate'):
            for name in ('preproduction.json','storyboard-approval.json'):
                shutil.copyfile(d/name,stage/name)
        names=['story.json','timeline.json','qa.json','review.sha256']
        if any('worldPro' in s for s in doc['shots']):names.append('world-state.json')
        if 'audioSync' in doc:names+=['audio-report.json','mix.wav','dialogue.wav']
        if 'sfx' in doc:names+=['sfx-report.json','sfx.wav','soundtrack.wav']
        if any('lens' in s for s in doc['shots']):names.append('shotlist.json')
        names+=[x for x in ('source.wav','transcript.srt','ambience.wav') if (d/x).is_file()]
        for name in names:shutil.copyfile(d/name,stage/name)
        files=sorted(stage.iterdir())
        save(stage/'manifest.json',dict(version=json.loads((BASE/'package.json').read_text())['version'],sha256={
            p.name:hashlib.sha256(p.read_bytes()).hexdigest() for p in files}))
        with zipfile.ZipFile(stage/'project.zip','w') as z:
            for p in files+[stage/'manifest.json']:
                z.writestr(zipfile.ZipInfo(p.name),p.read_bytes(),compress_type=zipfile.ZIP_DEFLATED)
        for name in ('studio.html','storyboard.json','dialog.srt','dialog.vtt','project.zip'):
            (stage/name).replace(d/name)
    print(d/'studio.html',d/'project.zip')

def compile_beats(source):
    """Expand local frame offsets and shared settings before normal plan validation."""
    import copy, math
    doc=copy.deepcopy(source)
    check(isinstance(doc,dict) and 'shots' not in doc,'Gunakan beats tanpa shots')
    defaults=doc.pop('defaults',{})
    beats=doc.pop('beats',None)
    check(isinstance(defaults,dict) and isinstance(beats,list) and beats,'Perlu defaults objek dan beats berisi adegan')
    doc['shots']=[];total=0.;cues=[]
    for i,beat in enumerate(beats,1):
        check(isinstance(beat,dict),'Beat harus objek')
        shot={**copy.deepcopy(defaults),**beat}
        duration=shot.get('duration')
        check(type(duration) in (float,int) and math.isfinite(duration) and duration>0,f'Durasi beat {i}')
        start=round(total*30);total+=duration;end=round(total*30)
        lines=shot.pop('lines',[])
        check(isinstance(lines,list),'lines harus daftar')
        for line in lines:
            check(isinstance(line,dict) and 'speaker' in line,'Pembicara wajib diisi')
            a=line.get('start',0);b=line.get('end',end-start)
            check(type(a) is int and type(b) is int and 0<=a<b<=end-start,f'Dialog di luar beat {i}')
            cues.append(dict(line,start=start+a,end=start+b))
            shot.setdefault('speaker',line['speaker'])
        shot.setdefault('director',{})
        doc['shots'].append(shot)
    if cues:
        opt=doc.setdefault('audioSync',{'mode':'tts'})
        check(isinstance(opt,dict) and 'cues' not in opt,'Pilih lines atau cues')
        opt['cues']=cues
    return doc
