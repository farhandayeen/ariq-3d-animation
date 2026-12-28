# Copyright 2026 Farhan Ariq Fedayeen • Apache-2.0
"""Frame-locked dialogue, optional offline speech and side-chain mixing."""
import array, bisect, json, math, re, subprocess, sys, wave
from pathlib import Path

RATE=48000
STEP=RATE//30
SHAPES=('rest','MBP','FV','A','E','I','O','U','L','S','CH','TH','R','KG','N','W')
def require(ok,why):
    if not ok:raise ValueError('audioSync — '+why)

def turns(doc):
    opt=doc['audioSync']
    if 'cues' in opt:return opt['cues']
    if doc.get('subtitles'):
        return [dict(c,speaker=next(s['speaker'] for s in doc['shots'] if s['end']>c['start'])) for c in doc['subtitles']]
    return [dict(start=s['start'],end=s['end'],speaker=s['speaker'],text=s['caption'])
            for s in doc['shots'] if s['caption'] or (opt['mode']=='source' and s['speaker'])]

def validate(doc,emotions):
    opt=doc['audioSync']
    require(isinstance(opt,dict) and set(opt)<=set('mode cues voices gate duck captions'.split()),'opsi tidak dikenal')
    require(opt.get('mode') in ('tts','source'),'pilih tts atau source')
    require(type(opt.get('captions',True)) is bool,'captions boolean')
    for k,lo,hi in [('gate',-80,-15),('duck',0,36)]:
        if k in opt:require(type(opt[k]) in (float,int) and lo<=opt[k]<=hi,k)
    voices=opt.get('voices',{})
    require(isinstance(voices,dict),'voices harus objek')
    for name,v in voices.items():
        require(name in doc['characters'] and isinstance(v,dict) and set(v)<={'voice','pitch','speed'},'profil suara')
        require(isinstance(v.get('voice','id'),str) and re.fullmatch('[a-z]{2,3}(-[a-z]{2,6})?([+][mf][1-7])?',v.get('voice','id')),'kode suara')
        for k,lo,hi in [('pitch',0,99),('speed',90,300)]:
            if k in v:require(type(v[k]) is int and lo<=v[k]<=hi,k)
    cues=turns(doc)
    require(isinstance(cues,list) and cues,'dialog kosong, isi cues, caption atau SRT')
    last=0
    for c in cues:
        require(isinstance(c,dict) and set(c)<=set('speaker start end text emotion marks'.split()),'format cue')
        require(all(type(c.get(k)) is int for k in ('start','end')) and last<=c['start']<c['end']<=doc['frames'],'interval tumpang tindih atau di luar cerita')
        last=c['end']
        require(isinstance(c.get('text',''),str) and len(c.get('text',''))<=96 and (opt['mode']=='source' or c.get('text','').strip()),'teks dialog')
        if 'emotion' in c:require(isinstance(c['emotion'],str) and c['emotion'] in emotions,'nama emosi')
        for s in doc['shots']:
            if s['start']<last and s['end']>c['start']:
                require(any(a['name']==c.get('speaker') and a['action']!='sleep' for a in s['actors']),'pembicara harus hadir dan terjaga')
        if 'marks' in c:
            require(isinstance(c['marks'],list) and c['marks'],'marks kosong')
            prev=-1
            for mark in c['marks']:
                require(isinstance(mark,list) and len(mark)==2 and type(mark[0]) is int and prev<mark[0]<last-c['start'] and mark[1] in SHAPES,'marks perlu [offset frame, viseme] berurutan')
                prev=mark[0]

def viseme(phone,rich=False):
    p=phone.strip("'%,:").lower()
    if not p or p.startswith('_'):return 'rest'
    if rich:
        if p.startswith(('tʃ','ts','dʒ','ch','sh','c','j')):return 'CH'
        if p.startswith(('th','θ','ð','t','d')):return 'TH'
        for chars,key in [('r','R'),('kgq','KG'),('nŋ','N'),('w','W')]:
            if p[0] in chars:return key
    for letters,key in [('mbp','MBP'),('fv','FV'),('a','A'),('e@','E'),('iy','I'),('o','O'),('uw','U'),('lrntd','L')]:
        if p[0] in letters:return key
    return 'S'

def ff(*args,data=None):
    return subprocess.run(['ffmpeg','-v','error','-nostdin',*map(str,args)],input=data,stdout=subprocess.PIPE,check=True).stdout

def pcm(raw):
    a=array.array('h',raw)
    if sys.byteorder!='little':a.byteswap()
    return a

def synth(c,settings,rich=False):
    args=dict(voice='id',pitch=50,speed=155,text=c['text'])
    args.update(settings)
    proc=subprocess.run([sys.executable,str(Path(__file__).with_name('speech_local.py'))],
        input=json.dumps(args).encode(),stdout=subprocess.PIPE,stderr=subprocess.PIPE,timeout=30)
    require(proc.returncode==0,'sintesis gagal, periksa profil suara dan instal requirements-speech.txt. '+proc.stderr.decode(errors='replace')[-145:])
    meta,raw=proc.stdout.split(b'\n',1)
    sr,events=json.loads(meta)
    limit=(c['end']-c['start'])*STEP
    tempo=max(1,len(raw)*RATE/(2*sr*limit))
    require(tempo<=1.55,'dialog terlalu panjang, perpanjang cue '+str(c['start']))
    audio=pcm(ff('-f','s16le','-ar',sr,'-ac',1,'-i','-', '-af',f'atempo={tempo},aresample={RATE}', '-f','s16le','-',data=raw))
    require(audio and events,'suara atau fonem kosong')
    if len(audio)>limit:
        require(max(map(abs,audio[limit:]),default=0)<500,'ujung dialog terpotong, perpanjang cue')
        del audio[limit:]
    return audio,[(ms*.03/tempo,viseme(ph,rich)) for ms,ph in events]

def levels(a,n):
    return [math.sqrt(sum(x*x for x in a[i*STEP:(i+1)*STEP])/STEP) for i in range(n)]

def estimated(text,energy,rich=False):
    # Allocate graphemes over voiced time only. Silences do not consume letters.
    phones=[viseme(x,rich) for x in text if x.isalpha()]
    voiced=[i for i,x in enumerate(energy) if x]
    if not phones or not voiced:return [(0,'A')]
    return [(voiced[j*len(voiced)//len(phones)],shape) for j,shape in enumerate(phones)]

def analyse(c,energy,marks,rich=False):
    if 'marks' in c:marks=c['marks']
    if not marks:marks=estimated(c.get('text',''),energy,rich)
    times=[k for k,_ in marks]
    voiced=[j for j,e in enumerate(energy) if e]
    first,last=voiced[0],voiced[-1]
    out=[]
    for j,e in enumerate(energy):
        idx=bisect.bisect_right(times,j+.5)-1
        shape=marks[idx][1] if e and idx>=0 else 'rest'
        stress=.25*energy[max(0,j-1)]+.5*e+.25*energy[min(j+1,len(energy)-1)]
        out.append(dict(speaker=c['speaker'],shape=shape,energy=round(e,4),accent=round(stress,4),
            emotion=c.get('emotion'),weight=round(max(0,min(1,(j-first+3)/5,(last-j+4)/5))*(.58+.42*stress),4)))
    return out

def waveout(path,a,channels):
    if sys.byteorder!='little':a.byteswap()
    with wave.open(str(path),'wb') as w:
        w.setparams((channels,2,RATE,0,'NONE','NONE'));w.writeframes(a.tobytes())

def prepare(doc,d):
    opt=doc['audioSync'];n=doc['frames'];length=n*STEP
    source=d/'source.wav';bed=d/'ambience.wav';cues=turns(doc)
    require((opt['mode']=='source')==source.exists(),'source membutuhkan rekaman, tts membutuhkan proyek tanpa source.wav')
    voice=array.array('h',[0])*length
    def rich(c):
        return any('facial' in actor and actor['name']==c['speaker'] for shot in doc['shots']
                   if shot.get('start',0)<c['end'] and shot.get('end',n)>c['start'] for actor in shot['actors'])
    spans=[]
    if source.exists():
        decoded=pcm(ff('-i',source,'-ac',1,'-ar',RATE,'-f','s16le','-'))
        require(abs(len(decoded)-length)<=STEP,'durasi rekaman meleset lebih dari satu frame')
        voice[:min(length,len(decoded))]=decoded[:length]
    for c in cues:
        marks=None
        if opt['mode']=='tts':
            clip,marks=synth(c,opt.get('voices',{}).get(c['speaker'],{}),rich(c))
            start=c['start']*STEP
            voice[start:start+len(clip)]=clip
        spans.append(marks)
    rms=levels(voice,n)
    gate=32768*10**(opt.get('gate',-48)/20)
    active=sorted(x for x in rms if x>=gate)
    require(active,'rekaman senyap atau ambang gate terlalu tinggi')
    ref=active[int(.9*len(active))]
    energy=[min(1,(x/ref)**.68) if x>=gate else 0 for x in rms]
    track=[None]*n;summary=[]
    for c,marks in zip(cues,spans):
        a,b=c['start'],c['end']
        segment=energy[a:b]
        if not max(segment) and opt['mode']=='source' and 'cues' not in opt and not c.get('text'):
            continue
        require(max(segment)>0,'tidak ada suara untuk '+c['speaker']+' pada frame '+str(a))
        track[a:b]=analyse(c,segment,marks,rich(c))
        peak=max(range(a,b),key=lambda i:(track[i]['shape'] not in ('rest','MBP'),rms[i]))
        summary.append(dict(speaker=c['speaker'],start=a,end=b,peak=peak,
          method='manual' if 'marks' in c else 'phoneme' if marks else 'estimated'))
    require(summary,'tidak ada dialog aktif')
    if opt.get('captions',True) and not doc.get('subtitles'):
        doc['subtitles']=[dict(start=c['start'],end=c['end'],text=c['text']) for c in cues if c.get('text')]
    if not opt.get('captions',True):doc['subtitles']=[]
    doc['speech']=track
    doc['speechPeaks']=[c['peak'] for c in summary]
    # Normalize peaks without changing pitch or frame count. Keep a separate dry stem.
    gain=min(6,26000/max(map(abs,voice)))
    dry=array.array('h',(round(x*gain) for x in voice))
    mixed=array.array('h')
    has_bed=bed.exists()
    if has_bed:
        bg=pcm(ff('-i',bed,'-ac',2,'-ar',RATE,'-f','s16le','-'))
        bg.extend(array.array('h',[0])*max(0,2*length-len(bg)))
    depth=10**(-opt.get('duck',13)/20);vol=1
    for i,x in enumerate(dry):
        if not has_bed:mixed.extend((x,x));continue
        target=depth if energy[i//STEP] else 1
        vol+=(target-vol)/(.012*RATE if target<vol else .18*RATE)
        for j in (0,1):
            y=x+bg[2*i+j]*vol
            if abs(y)>28000:y=math.copysign(28000+4000*math.tanh((abs(y)-28000)/4000),y)
            mixed.append(round(y))
    peak=max(map(abs,mixed))
    waveout(d/'dialogue.wav',dry,1);waveout(d/'mix.wav',mixed,2)
    return dict(frames=n,samplesPerChannel=length,sampleRate=RATE,peak=peak,ambience=bed.exists(),
                silentFrames=sum(not x for x in energy),cues=summary,track=track)
