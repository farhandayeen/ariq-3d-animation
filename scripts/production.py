# Copyright 2026 Farhan Ariq Fedayeen • Apache-2.0
"""Offline production queue. The renderer is never invoked in MP4 mode."""
import hashlib, json, os, re, shutil, subprocess, sys, tempfile, zipfile
from pathlib import Path
from plan import BASE, check

CLI=BASE/'scripts/ariq.py'
VERSION=json.loads((BASE/'package.json').read_text())['version']

def read(p):
    return json.loads(p.read_text(encoding='utf-8-sig'))

def sha(stream):
    h=hashlib.sha256()
    for chunk in iter(lambda:stream.read(1048576),b''):
        h.update(chunk)
    return h.hexdigest()

def fingerprint(path):
    with path.open('rb') as stream:
        return sha(stream)

def verify(path,folder=None):
    with zipfile.ZipFile(path) as z:
        files=set(z.namelist())
        check(len(files)==len(z.namelist()) and all(re.fullmatch(r'[A-Za-z0-9][A-Za-z0-9_.-]*',k) for k in files),'Nama anggota ZIP tidak valid')
        check({'manifest.json','story.json','timeline.json','storyboard.json','qa.json','studio.html','review.sha256','dialog.srt'}<=files,'Paket tidak lengkap')
        manifest=json.loads(z.read('manifest.json'))
        check(isinstance(manifest,dict) and isinstance(manifest.get('sha256'),dict),'Manifest tidak valid')
        hashes=manifest['sha256']
        check(set(hashes)==files-{'manifest.json'},'Isi ZIP berbeda dari manifest')
        for name,expected in hashes.items():
            with z.open(name) as f:
                check(sha(f)==expected,'Isi berubah: '+name)
            if folder:
                check(fingerprint(folder/name)==expected,'Salinan lokal berbeda: '+name)
        qa=json.loads(z.read('qa.json'))
        timeline=json.loads(z.read('timeline.json'))
        check(not qa['errors'] and qa['done']==len(timeline['qaFrames'])>0,'QA paket belum lengkap')
        return dict(version=manifest['version'],files=len(hashes),samples=qa['done'],checked=qa['checked'],
                    warnings=qa['warnings'],frames=timeline['frames'],shots=len(timeline['shots']))

def doctor():
    result={'python':sys.version_info>=(3,9)}
    for app in ['node','ffmpeg','ffprobe']:
        result[app]=bool(shutil.which(app))
    result['assets']=all((BASE/'assets'/name).is_file() for name in ('scene.js','studio.html','dashboard.html','Anton.ttf'))
    script="""(async()=>{
      const fs=require('fs'),{chromium}=require('playwright')
      const executablePath=process.env.CHROMIUM||['/usr/bin/chromium','/usr/bin/google-chrome'].find(x=>fs.existsSync(x))
      const browser=await chromium.launch({executablePath,args:['--enable-unsafe-swiftshader']})
      try{const p=await browser.newPage()
        if(!await p.evaluate(()=>!!document.createElement('canvas').getContext('webgl2')))throw Error('WebGL2')
      }finally{await browser.close()}
    })().catch(e=>{console.error(e.message);process.exitCode=1})"""
    result['playwrightWebGL2']=result['node'] and subprocess.run(['node','-e',script],cwd=BASE).returncode==0
    return result

SOURCES=('prompt','json','text','beats','video')
FILES=('audio','srt','ambience','cast','sfx')
PRESETS=('rona','original','draft','high','signature')

def register(sub):
    sub.add_parser('doctor')
    sub.add_parser('check-package').add_argument('archive',type=Path)
    p=sub.add_parser('produce')
    p.add_argument('folder',type=Path)
    src=p.add_mutually_exclusive_group(required=True)
    for key in (*SOURCES,'queue'):
        src.add_argument('--'+key)
    for key in FILES:
        p.add_argument('--'+key)
    p.add_argument('--preset',choices=PRESETS)
    p.add_argument('--direct',action='store_true')
    p.add_argument('--speech',choices=['source','tts'])
    p.add_argument('--resume',action='store_true')

def atomic(path,text):
    with tempfile.NamedTemporaryFile(mode='w',encoding='utf8',dir=path.parent,delete=False) as f:
        f.write(text)
    os.replace(f.name,path)

def report(root,rows,checks):
    data=dict(version=VERSION,dependencies=checks,jobs=rows)
    atomic(root/'report.json',json.dumps(data,ensure_ascii=False,indent=2))
    template=(BASE/'assets/dashboard.html').read_text()
    atomic(root/'index.html',template.replace('/*REPORT*/',json.dumps(data).replace('<',r'\u003c')))

def arguments(job,base,legacy=False):
    check(set(job)<={'id','preset','speech','direct',*SOURCES,*FILES},'Opsi proyek tidak dikenal')
    check(sum(k in job for k in SOURCES)==1,'Perlu satu sumber')
    check(job.get('preset','rona') in PRESETS and job.get('speech','source') in ('source','tts'),'Preset atau speech tidak valid')
    check(type(job.get('direct',False)) is bool,'direct harus boolean')
    args=[]
    hashes={}
    for key,value in sorted(job.items()):
        if key=='id':continue
        if key=='direct':
            if value:args.append('--direct')
            continue
        check(isinstance(value,str) and value.strip(),'Opsi kosong: '+key)
        if key in (*FILES,*SOURCES) and key!='prompt':
            path=(base/value).resolve()
            check(path.is_file(),'Berkas tidak ada: '+value)
            hashes[key]=fingerprint(path)
            value=str(path)
        args.append('--'+key+'='+value)
    settings=job if legacy else {'preset':'rona',**job}
    if 'sfx' in job:hashes['sfxEngine']=fingerprint(BASE/'scripts/sfx.py')
    signature=hashlib.sha256(json.dumps([VERSION,settings,hashes],sort_keys=True).encode()).hexdigest()
    return args,signature

def run_job(root,job,base,resume):
    args,signature=arguments(job,base)
    folder=root/job['id']
    archive=folder/'project.zip'
    if folder.exists() or folder.is_symlink():
        check(resume and not folder.is_symlink(),'Folder proyek sudah ada')
        record=read(folder/'production.json')
        if record['signature']!=signature and 'preset' not in job and 'sfx' not in job:
            _,signature=arguments(job,base,legacy=True)
        check(record['signature']==signature,'Sumber atau opsi berubah. Gunakan folder baru.')
        check(record['archive']==fingerprint(archive),'Paket berubah. Gunakan folder baru.')
        check(record['preview']==fingerprint(folder/'qa/00000000.jpg'),'Pratinjau berubah')
        return dict(status='reused',**verify(archive,folder))
    with tempfile.TemporaryDirectory(dir=root) as tmp:
        stage=Path(tmp)/'project'
        for step in (['plan',str(stage),*args],['studio',str(stage)]):
            proc=subprocess.run([sys.executable,CLI,*step],capture_output=True,text=True,env=dict(os.environ,ARIQ_FULL_QA='1'))
            if proc.returncode:
                raise ValueError(step[0]+' '+(proc.stderr or proc.stdout)[-800:])
        details=verify(stage/'project.zip',stage)
        atomic(stage/'production.json',json.dumps(dict(signature=signature,archive=fingerprint(stage/'project.zip'),preview=fingerprint(stage/'qa/00000000.jpg'))))
        stage.rename(folder)
    return dict(status='ready',**details)

def dispatch(a):
    if a.cmd not in ('doctor','check-package','produce'):return False
    if a.cmd=='check-package':
        try:print(json.dumps(verify(a.archive),indent=2))
        except (zipfile.BadZipFile,KeyError,TypeError,RuntimeError) as e:raise ValueError('Paket tidak valid') from e
        return True
    checks=doctor()
    print(json.dumps(checks))
    check(all(checks.values()),'Dependensi belum siap')
    if a.cmd=='doctor':return True
    root=a.folder.resolve()
    opts={k:getattr(a,k) for k in (*SOURCES,*FILES,'speech','direct','preset') if getattr(a,k)}
    if a.queue:
        check(not opts,'Tulis opsi tiap proyek dalam antrean')
        source=Path(a.queue).resolve()
        jobs=read(source)
        base=source.parent
    else:
        jobs=[dict(id='main',**opts)]
        base=Path.cwd()
    check(isinstance(jobs,list) and jobs,'Antrean kosong')
    names=set()
    for job in jobs:
        name=job.get('id') if isinstance(job,dict) else None
        check(isinstance(name,str) and re.fullmatch('[A-Za-z0-9][A-Za-z0-9_-]{0,63}',name) and name.lower() not in names,'ID tidak valid atau ganda')
        names.add(name.lower())
    root.mkdir(parents=True,exist_ok=True)
    marker=root/'.ariq-queue'
    if a.resume:
        check(marker.is_file() and read(marker)==sorted(names),'Antrean tidak cocok')
    else:
        check(not any(root.iterdir()),'Gunakan folder kosong atau --resume')
        atomic(marker,json.dumps(sorted(names)))
    rows=[dict(id=j['id'],preset=j.get('preset','rona'),status='pending') for j in jobs]
    for job,row in zip(jobs,rows):
        row['status']='running'
        report(root,rows,checks)
        try:row.update(run_job(root,job,base,a.resume))
        except (OSError,ValueError,KeyError,TypeError,RuntimeError,zipfile.BadZipFile) as e:
            row.update(status='failed',error=str(e))
        report(root,rows,checks)
        print(row['id'],row['status'])
    print(root/'index.html')
    check(all(r['status']!='failed' for r in rows),'Lihat report.json untuk rincian kegagalan')
    return True
