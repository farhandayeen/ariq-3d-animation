// Copyright 2026 Farhan Ariq Fedayeen • Apache-2.0
const assert=require('node:assert/strict')
const src=require('esbuild').buildSync({entryPoints:['scripts/atmosphere.js'],platform:'node',bundle:true,external:['three'],write:false}).outputFiles[0].text
const mod={exports:{}}
new Function('module','require',src)(mod,require)
const {climate,atmosphere}=mod.exports
const update=atmosphere()
const s={atmosphere:{rain:1,splash:1,ripples:1,dust:1,leaves:1,wind:-1,mist:1,fireflies:1}}
const full=climate(s,false)
const indoor=climate(s,true)
assert.equal(indoor.dust,1)
assert.equal(Object.values(indoor).reduce((x,y)=>x+y),1)
const site=climate({atmosphere:{}},false,{wind:-.7,rain:.4})
assert.equal(site.rain,.4)
assert.equal(site.wind,-.7)
function snapshot(a,t){
 return update(a,t,0).children.map(m=>{
  assert.ok(m.count<=m.instanceMatrix.count)
  const data=m.instanceMatrix.array.slice(0,m.count*16)
  assert.ok(data.every(Number.isFinite))
  return data
 })
}
const first=snapshot(full,1.5)
assert.ok(first.every(x=>x.length))
assert.notDeepEqual(snapshot(full,2),first)
assert.equal(snapshot(indoor,5).filter(x=>x.length).length,1)
assert.deepEqual(snapshot(full,1.5),first)
assert.ok(snapshot(climate({atmosphere:{}},false),0).every(x=>!x.length))
const falling=snapshot(full,1/1.42-1e-7)
const impact=snapshot(full,1/1.42+1e-7)
for(const batch of [3,4])for(const axis of [12,14])
 assert.ok(Math.abs(impact[batch][axis]-falling[0][axis])<.00001)
console.log('Atmosphere pools, seek, isolation and impacts OK')
