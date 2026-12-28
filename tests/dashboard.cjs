// Copyright 2026 Farhan Ariq Fedayeen • Apache-2.0
const assert=require('node:assert/strict'),{chromium}=require('playwright')
const path=require('node:path')
;(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROMIUM||'/usr/bin/chromium'})
 try{
  const p=await browser.newPage({viewport:{width:1100,height:1000}}),errors=[]
  p.on('pageerror',e=>errors.push(e.message))
  const root=path.dirname(path.resolve(process.argv[2]))
  await p.route('**/*',r=>{
   const u=new URL(r.request().url())
   const local=path.resolve(root,'.'+u.pathname)
   if(u.origin!=='https://studio.test'||!local.startsWith(root+path.sep))return r.abort()
   return r.fulfill({path:local})
  })
  await p.goto('https://studio.test/index.html')
  assert.equal(await p.locator('article').count(),2)
  assert.ok(await p.evaluate(()=>Array.from(document.images).every(img=>img.naturalWidth>0)))
  if(process.argv[3])await p.screenshot({path:process.argv[3],fullPage:true})
  await p.selectOption('select','failed')
  assert.equal(await p.locator('article').count(),0)
  await p.selectOption('select','ok')
  await p.setViewportSize({width:360,height:800})
  assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth))
  await p.locator('nav a').first().click()
  await p.waitForSelector('#seek',{timeout:5000})
  assert.deepEqual(errors,[])
  console.log('Dashboard offline OK')
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
