// Copyright 2026 Farhan Ariq Fedayeen • Apache-2.0
const fs=require('fs'),path=require('path')
const [dir,mode,width]=process.argv.slice(2)
const story=JSON.parse(fs.readFileSync(path.join(dir,'timeline.json')))
const qa=mode==='qa', folder=path.join(dir,mode)
fs.mkdirSync(folder,{recursive:true})
;(async()=>{
 const executablePath=process.env.CHROMIUM||['/usr/bin/chromium','/usr/bin/google-chrome'].find(x=>fs.existsSync(x))
 const browser=await require('playwright').chromium.launch({executablePath,args:['--enable-unsafe-swiftshader']})
 let errors=[],warnings=[],done=0,checked=0
 const findings=[],review=qa&&story.storyboardGate
 let previous,frame
 function finding(frame,code,message){
  findings.push({frame,shot:story.shots.findIndex(s=>frame<s.end)+1,code,message})
 }
 try{
 const p=await browser.newPage()
 p.on('pageerror',e=>errors.push(e.message)).on('requestfailed',r=>errors.push(r.url()))
 p.on('console',m=>{if(m.type()==='error'||/fatal|INVALID_|context_lost|failed to compile/i.test(m.text()))errors.push(m.text());else if(m.type()==='warning')warnings.push(m.text())})
 await p.route('**/*',route=>route.abort())
 await p.evaluate(([s,w])=>{window.story=s;window.visualQA=true;window.WIDTH=w},[story,Number(width)])
 await p.addScriptTag({path:path.join(__dirname,'../assets/scene.js')})
 if(['telolet','rona'].includes(story.subtitleStyle)){
  const font=fs.readFileSync(path.join(__dirname,'../assets/Anton.ttf')).toString('base64')
  await p.evaluate(async data=>document.fonts.add(await new FontFace('Anton','url(data:font/ttf;base64,'+data+')').load()),font)
 }
 if(qa)for(const s of story.shots.filter(x=>review||process.env.ARIQ_FULL_QA==='1'||x.typography||x.transition||x.letterbox||x.atmosphere||story.cinema||x.worldPro||story.speech||x.lens||x.motion||x.living||x.actors.some(a=>a.facial||a.expression||story.characters[a.name].anatomy))){
  await p.evaluate(([a,b])=>{
   for(let i=a;i<b;i++)try{window.frame(i,true)}catch(e){throw Error('Frame '+i+' '+e.message)}
  },[s.start,s.end])
  checked+=s.end-s.start
 }
 if(qa&&story.shots.some(s=>s.lens)){
  const report=await p.evaluate(()=>window.directorReport)
  fs.writeFileSync(path.join(dir,'director.json'),JSON.stringify(report))
 }
 const ids=qa?story.qaFrames:Array.from({length:story.frames},(_,i)=>i)
 for(let i of ids){
 frame=i
 let data=await p.evaluate(f=>window.frame(f),i)
 const shot=story.shots.find(s=>i<s.end),tr=shot.transition
 const intentional=tr&&['fade','flash'].includes(tr.type)&&Math.abs((i-shot.start)/(tr.frames-1)-.5)<.08
 if(qa&&!intentional&&(shot.typography||shot.transition||shot.letterbox||story.quality||story.cinema||story.shots.some(s=>s.atmosphere)))await p.evaluate(()=>{const c=document.querySelector("canvas"),d=c.getContext("2d").getImageData(0,0,c.width,c.height).data;let sum=0,n=0;for(let j=0;j<d.length;j+=68){sum+=.2126*d[j]+.7152*d[j+1]+.0722*d[j+2];n++}if(sum/n<14||sum/n>246)throw Error("Eksposur di luar batas")})
 if(review&&!intentional){
  const level=await p.evaluate(()=>{
   const c=document.querySelector('canvas'),pixels=c.getContext('2d').getImageData(0,0,c.width,c.height).data
   let sum=0,count=0
   for(let j=0;j<pixels.length;j+=68){sum+=.2126*pixels[j]+.7152*pixels[j+1]+.0722*pixels[j+2];count++}
   return sum/count
  })
  if(level<25||level>235)finding(i,'exposure','Periksa pencahayaan pada gambar ini.')
  if(previous?.frame===i-1&&previous.shot===shot&&previous.data===data)
   finding(i,'repeat','Gambar ini identik dengan frame sebelumnya. Periksa apakah jeda disengaja.')
 }
 if(review)previous={frame:i,shot,data}
 if(errors.length||!data)throw Error(errors.join('\n')||'Canvas kosong')
 fs.writeFileSync(path.join(folder,String(i).padStart(8,'0')+'.jpg'),Buffer.from(data,'base64'));done++
 }
 if(errors.length)throw Error(errors.join('\n'))
 }catch(e){
  const match=/Frame (\d+) (.*)/.exec(e.message)
  if(review&&match)finding(Number(match[1]),'geometry',match[2])
  else if(review&&frame!==undefined)finding(frame,'render',e.message)
  errors.push(String(e));throw e
 }
 finally{fs.writeFileSync(path.join(dir,mode+'.json'),JSON.stringify({done,checked,errors,warnings,...(review?{findings}:{})},null,2));await browser.close()}
})()
