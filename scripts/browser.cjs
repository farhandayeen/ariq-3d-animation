// Copyright 2026 Farhan Ariq Fedayeen • Apache-2.0
const fs=require('fs'),path=require('path')
const [dir,mode,width]=process.argv.slice(2)
const story=JSON.parse(fs.readFileSync(path.join(dir,'timeline.json')))
const qa=mode==='qa', folder=path.join(dir,mode)
fs.mkdirSync(folder,{recursive:true})
;(async()=>{
 const executablePath=process.env.CHROMIUM||['/usr/bin/chromium','/usr/bin/google-chrome'].find(x=>fs.existsSync(x))
 const browser=await require('playwright').chromium.launch({executablePath,args:['--enable-unsafe-swiftshader']})
 let errors=[],warnings=[],done=0
 try{
 const p=await browser.newPage()
 p.on('pageerror',e=>errors.push(e.message)).on('requestfailed',r=>errors.push(r.url()))
 p.on('console',m=>{if(m.type()==='error'||/fatal|INVALID_|context_lost|failed to compile/i.test(m.text()))errors.push(m.text());else if(m.type()==='warning')warnings.push(m.text())})
 await p.route('**/*',route=>route.abort())
 await p.evaluate(([s,w])=>{window.story=s;window.WIDTH=w},[story,Number(width)])
 await p.addScriptTag({path:path.join(__dirname,'../assets/scene.js')})
 const ids=qa?[...new Set(story.shots.flatMap(s=>[s.start,Math.floor((s.start+s.end)/2),s.end-1]))]:Array.from({length:story.frames},(_,i)=>i)
 for(let i of ids){
 let data=await p.evaluate(f=>window.frame(f),i)
 if(errors.length||!data)throw Error(errors.join('\n')||'Canvas kosong')
 fs.writeFileSync(path.join(folder,String(i).padStart(8,'0')+'.jpg'),Buffer.from(data,'base64'));done++
 }
 if(errors.length)throw Error(errors.join('\n'))
 }catch(e){errors.push(String(e));throw e}
 finally{fs.writeFileSync(path.join(dir,mode+'.json'),JSON.stringify({done,errors,warnings},null,2));await browser.close()}
})()
