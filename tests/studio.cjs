// Copyright 2026 Farhan Ariq Fedayeen • Apache-2.0
const {chromium}=require('playwright'),assert=require('node:assert/strict')
;(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROMIUM||'/usr/bin/chromium'})
 try{
 const p=await browser.newPage(),errors=[]
 p.on('pageerror',e=>errors.push(e.message))
 await p.route('**/*',r=>r.abort())
 await p.setContent(require('fs').readFileSync(process.argv[2],'utf8'))
 await p.click('#next')
 assert.ok(await p.locator('#seek').inputValue()>0)
 await p.click('#prev')
 assert.equal(await p.locator('#seek').inputValue(),'0')
 await p.click('#play')
 await p.waitForFunction(()=>+document.querySelector('#seek').value>4,null,{timeout:5000})
 await p.click('#play')
 await p.fill('#note','Periksa dialog')
 const download=p.waitForEvent('download')
 await p.click('#save')
 const file=await (await download).path()
 assert.equal(JSON.parse(require('fs').readFileSync(file)).notes[1],'Periksa dialog')
 await p.locator('#list button').last().click()
 assert.equal(await p.locator('#note').inputValue(),'')
 await p.setViewportSize({width:390,height:844})
 assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth))
 assert.deepEqual(errors,[])
 console.log('Studio offline OK')
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
