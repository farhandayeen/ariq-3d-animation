# Copyright 2026 Farhan Ariq Fedayeen • Apache-2.0
from plan import *
import argparse,hashlib,shutil
def load(p):return json.loads(p.read_text(encoding='utf-8-sig'))
def digest(*files):
    h=hashlib.sha256()
    for f in files:
        with f.open('rb') as fp:
            for block in iter(lambda:fp.read(1048576),b''):h.update(block)
    return h.hexdigest()
def ff(*args):return run('ffmpeg','-loglevel','error','-y',*args)
def montage(paths,file):
    # Feed only the requested stills in sequence, without shell expansion.
    cols=min(6,len(paths));rows=math.ceil(len(paths)/cols)
    sp.run(['ffmpeg','-loglevel','error','-y','-f','image2pipe','-vcodec','mjpeg','-i','-','-vf',f'scale=144:256,tile={cols}x{rows}:padding=2','-frames:v','1',str(file)],input=b''.join(p.read_bytes() for p in paths),check=True)
def samples(doc):
    ids={i for s in doc['shots'] for i in (s['start'],(s['start']+s['end'])//2,s['end']-1)}
    for s in doc['shots']:
        if 'transition' in s:
            n=s['transition']['frames']
            ids.update(s['start']+round((n-1)*q) for q in (.25,.5,.75,1))
        if 'letterbox' in s:
            n=s['letterbox']['frames']
            ids.update([s['start']+n//2,s['end']-1-n//2])
        for a in s['actors']:
            for key in a.get('expression',[]):
                ids.add(s['start']+round(key['at']*(s['end']-s['start']-1)))
        if 'worldPro' in s or 'director' in s or s.get('motion') or any(k in s.get('living',{}) for k in ('activity','route','change','traffic')):ids.update(s['start']+int((s['end']-s['start']-1)*q) for q in (.25,.75))
    if doc.get('storyboardGate'):
        from story_review import samples as review_samples
        ids.update(review_samples(doc))
    ids.update(doc.get('speechPeaks',[]))
    for c in doc.get('subtitles',[]):
        ids.update([c['start']-1,c['start'],c['end']-1,c['end']])
    for cue in doc.get('sfx',{}).get('cues',[]):
        ids.update((cue['frame']-1,cue['frame'],cue['frame']+1))
    return sorted(i for i in ids if 0<=i<doc['frames'])
def main():
    ap=argparse.ArgumentParser(description='ariq-3d-animation')
    sub=ap.add_subparsers(dest='cmd',required=True)
    from production import PRESETS,register,dispatch
    register(sub)
    p=sub.add_parser('plan')
    p.add_argument('--preset',choices=PRESETS,default='rona')
    inp=p.add_mutually_exclusive_group(required=True)
    for key in ['prompt','text','json','video','beats']:inp.add_argument('--'+key)
    p.add_argument('--storyboard-gate',action='store_true')
    p.add_argument('--direct',action='store_true',help='Aktifkan arahan otomatis untuk tiap shot')
    p.add_argument('--speech',choices=['tts','source'])
    p.add_argument('--ambience')
    p.add_argument('--cast',type=Path)
    p.add_argument('--audio');p.add_argument('--srt');p.add_argument('--sfx')
    for key in ['qa','studio','render','verify','storyboard','approve-storyboard']:
        q=sub.add_parser(key);q.add_argument('folder',type=Path)
        if key=='render':
            q.add_argument('--reviewed',action='store_true',required=True)
            q.add_argument('--width',type=int,choices=[180,360,540,720,1080,2160],default=1080)
    p.add_argument('folder',type=Path)
    args=ap.parse_args()
    if dispatch(args):return
    d=args.folder.resolve();cmd=args.cmd
    src=d/'story.json';plan=d/'timeline.json';audio=d/'source.wav';out=d/'film.mp4';stamp=d/'review.sha256'
    if cmd=='plan':
        check(not d.exists() or not any(d.iterdir()),'Pilih folder proyek baru')
        d.mkdir(parents=True,exist_ok=True)
        if args.video:doc=video(Path(args.video),d)
        elif args.beats:
            from studio import compile_beats
            doc=compile_beats(load(Path(args.beats)))
        elif args.json:doc=load(Path(args.json))
        else:doc=textplan(args.prompt or Path(args.text).read_text(encoding='utf-8-sig'))
        check(isinstance(doc,dict),'Naskah perlu objek JSON')
        if isinstance(doc,dict) and isinstance(doc.get('characters'),dict) and args.cast:
            library=load(args.cast)
            check(isinstance(library,dict),'cast harus objek')
            for name,ch in doc.get('characters',{}).items():
                if isinstance(ch,dict) and 'dnaRef' in ch:
                    ref=ch.pop('dnaRef')
                    check(isinstance(ref,str) and ref in library and not ch and isinstance(library[ref],dict) and isinstance(library[ref].get('dna'),dict) and library[ref]['dna'].get('id')==ref,'dnaRef tidak sesuai')
                    doc['characters'][name]=library[ref]
        if args.preset=='signature':doc.setdefault('cinema',{})
        elif args.preset=='rona':
            doc.setdefault('styleProfile','rona-3.1')
        elif args.preset!='original':
            doc.pop('cinema',None)
            doc['quality']=args.preset
        if args.preset!='original':
            if args.prompt or args.text:doc.pop('subtitleStyle',None)
            doc.setdefault('subtitleStyle','rona')
        if args.speech:doc.setdefault('audioSync',{})['mode']=args.speech
        if args.ambience:
            check('audioSync' in doc,'--ambience membutuhkan audioSync atau --speech')
            ff('-i',Path(args.ambience).resolve(),'-vn','-ar',48000,'-ac',2,d/'ambience.wav')
        if args.direct:
            for shot in doc['shots']:shot.setdefault('director',{})
        if args.srt:
            shutil.copyfile(args.srt,d/'transcript.srt')
            doc['subtitles']=subtitle_track(d/'transcript.srt')
            doc.setdefault('subtitleStyle','telolet')
        if args.audio:ff('-i',Path(args.audio).resolve(),'-vn','-ar',48000,'-ac',2,audio)
        if args.sfx:doc['sfx']=load(Path(args.sfx))
        if audio.exists():doc['audioSeconds']=float(probe(audio)['format']['duration'])
        if args.storyboard_gate:doc['storyboardGate']=True
        normalize(doc)
        for s in doc['shots']:
            del s['start'],s['end']
        library={ch['dna']['id']:ch for ch in doc['characters'].values() if 'dna' in ch}
        if library:save(d/'cast.json',library)
        save(src,doc);print(src);return
    doc=normalize(load(src));n=doc['frames']
    if cmd in ('storyboard','approve-storyboard') or doc.get('storyboardGate'):
        from story_review import review
        review(d,doc,cmd)
        if cmd in ('storyboard','approve-storyboard'):return
    if cmd=='studio':
        from studio import publish
        sp.run([sys.executable,BASE/'scripts/ariq.py','qa',d],check=True)
        publish(d)
        return
    if cmd=='qa':
        stamp.unlink(missing_ok=True)
        if any('worldPro' in s for s in doc['shots']):
            from worldpro import resolve
            save(d/'world-state.json',resolve(doc,True))
        if 'audioSync' in doc:
            from dialogue import prepare
            save(d/'audio-report.json',prepare(doc,d))
        elif audio.exists():
            data=array.array('h',ff('-i',audio,'-ac',1,'-ar',24000,'-f','s16le','-'))
            if sys.byteorder!='little':data.byteswap()
            def rms(a):return round(min(1,math.sqrt(sum(x*x for x in a)/800)/5200),3)
            doc['levels']=[rms(data[f*800:(f+1)*800]) for f in range(n)]
        if 'sfx' in doc:
            from sfx import prepare
            prepare(doc,d)
        from director import resolve
        for s in doc['shots']:
            if 'director' in s:s['lens']=resolve(s)
        doc['qaFrames']=samples(doc)
        save(plan,doc)
        sp.run(['node',BASE/'scripts/browser.cjs',d,'qa','360'],check=True)
        if any('lens' in s for s in doc['shots']):
            frames=load(d/'director.json')
            save(d/'shotlist.json',[
                dict(shot=j+1,world=s['world'],start=s['start'],end=s['end'],**s['lens'],
                     safetyScale=frames[str(s['start'])]['ratio'],
                     minBorder=round((1-max(frames[str(i)]['edge'] for i in range(s['start'],s['end'])))/2,5) if s['actors'] else None)
                for j,s in enumerate(doc['shots']) if 'lens' in s])
        ids=samples(doc)
        for i in range(0,len(ids),60):montage([d/'qa'/f'{x:08}.jpg' for x in ids[i:i+60]],d/f'qa-{i//60:03}.jpg')
    extra=[]
    if 'audioSync' in doc:
        extra=[p for p in (audio,d/'ambience.wav') if p.exists()]
        audio=d/'mix.wav'
        check(audio.exists(),'mix.wav tidak ditemukan, jalankan qa')
    if 'sfx' in doc:
        extra.extend([BASE/'scripts/sfx.py',d/'sfx-report.json'])
        if audio.exists():extra.append(audio)
        audio=d/'soundtrack.wav'
        check(audio.exists(),'soundtrack.wav tidak ditemukan, jalankan qa')
    sig=digest(src,plan,*extra,BASE/'assets/scene.js',BASE/'assets/Anton.ttf',BASE/'scripts/browser.cjs',*([audio] if audio.exists() else []))
    if cmd=='qa':
        stamp.write_text(sig);print('Periksa qa-*.jpg dan qa.json',d);return
    check(stamp.exists() and stamp.read_text()==sig,'Jalankan qa ulang setelah perubahan')
    if cmd=='render':
        check(not doc.get('needsReview'),'Lengkapi dan tinjau story.json dari referensi, set needsReview=false lalu qa ulang')
        sp.run(['node',BASE/'scripts/browser.cjs',d,'frames',str(args.width)],check=True)
        sound=['-i',audio,'-af','apad','-c:a','aac','-b:a','160k'] if audio.exists() else []
        ff('-framerate',30,'-i',d/'frames/%08d.jpg',*sound,'-t',f'{n/30:.8f}','-pix_fmt','yuv420p','-c:v','libx264','-crf',16,'-preset','veryfast','-movflags','+faststart',out)
        save(d/'render.json',{'signature':sig,'width':args.width})
    meta=load(d/'render.json');check(meta['signature']==sig,'Render kedaluwarsa')
    streams=probe(out)['streams'];v=streams[0]
    check(int(v['nb_frames'])==n and v['width']==meta['width'] and v['height']*9==16*v['width'] and v['r_frame_rate']=='30/1','Format keluaran salah')
    check(audio.exists()==(len(streams)>1),'Trek audio tidak sesuai')
    if audio.exists():check(abs(float(streams[1]['duration'])-n/30)<.05,'Durasi audio tidak sesuai')
    cmdline=['ffmpeg','-hide_banner','-i',str(out),'-vf','freezedetect=n=-55dB:d=0.2','-an','-f','null','-']
    log=sp.run(cmdline,capture_output=True,text=True,check=True).stderr
    freezes=re.findall('freeze_start: ([0-9.]+)',log)
    save(d/'validation.json',dict(width=v['width'],height=v['height'],fps=30,frames=n,seconds=n/30,audio=audio.exists(),freezeCandidates=freezes))
    ids=samples(load(plan))
    for i in range(0,len(ids),60):
        group=ids[i:i+60];cols=min(6,len(group))
        filt="select='"+"+".join(f'eq(n,{x})' for x in group)+f"',scale=144:256,tile={cols}x{math.ceil(len(group)/cols)}:padding=2"
        ff('-i',out,'-vf',filt,'-frames:v',1,d/f'final-{i//60:03}.jpg')
    print(out,'Periksa final-*.jpg. Kandidat beku:',freezes)
if __name__=='__main__':
    try:main()
    except (ValueError,OSError,sp.CalledProcessError,StopIteration) as e:sys.exit('Gagal: '+str(e))
