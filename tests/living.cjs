// Copyright 2026 Farhan Ariq Fedayeen • Apache-2.0
const assert=require('node:assert/strict')
const src=require('esbuild').buildSync({entryPoints:['scripts/living.js'],platform:'node',bundle:true,external:['three'],write:false}).outputFiles[0].text
const mod={exports:{}}
new Function('module','require',src)(mod,require)
const {stepAt,angleAt,handle,trafficAt,continuity}=mod.exports
const open={world:'house',weather:'rain',living:{object:'door',change:'open',props:{plant:[1.6,.3]}}}
const revisit={world:'house',living:{}},close={world:'house',living:{change:'close'}},reset={world:'house',living:{reset:true}}
continuity([open,{world:'terminal'},revisit,close,reset])
assert.equal(angleAt(revisit,0),angleAt(open,1))
assert.equal(angleAt(close,1),angleAt(open,0))
assert.equal(revisit.weather,'rain')
assert.deepEqual(revisit.live.props,open.live.props)
assert.deepEqual(reset.live.props,{})
assert.equal(reset.live.object,undefined)
for(let i=0;i<=600;i++){
 const u=i/600
 const [x,y,z]=handle(open,u)
 assert.ok(Math.hypot(x-.378,y-1.621,z)<.854)
 assert.ok(Math.abs(Math.hypot(x-.49,z+.105)-Math.hypot(.63,.078))<1e-6)
 for(const route of ['stairs','path','avoid']){
  const {center:[x,y,z],feet}=stepAt(route,u)
  assert.ok(feet.some(([a,b,c])=>Math.abs(b-(route==='stairs'?.135*Math.max(0,Math.min(4,Math.round(a/.36)+2)):0))<1e-6))
  feet.forEach(([a,b,c])=>{
   assert.ok(Math.hypot(a-x,.865+y-b,c-z)<1.074)
   if(route==='avoid')assert.ok(Math.abs(a)>.42||c>.51)
  })
 }
 const t=i/30,{color,offset}=trafficAt(t)
 if(color===0)assert.equal(offset,trafficAt(t+.001).offset)
 assert.ok(trafficAt(t+.001).offset>=offset)
}
console.log('Living World continuity, panel reach, route support and traffic passed')
