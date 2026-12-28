// Copyright 2026 Farhan Ariq Fedayeen • Apache-2.0
const assert=require('node:assert/strict'),T=require('three')
function load(file){
 const code=require('esbuild').buildSync({entryPoints:['scripts/'+file+'.js'],bundle:true,platform:'node',external:['three'],write:false}).outputFiles[0].text
 const mod={exports:{}}
 new Function('module','require',code)(mod,require)
 return mod.exports
}
const {sample,articulate}=load('character'),{performanceFace,trackEyes,makeRig}=load('facial')
const names=Object.keys({...require('../references/emotions.json'),...require('../references/facial.json')})
const actor={pose:2,name:'A',prop:'none',facial:{micro:1,exaggeration:1.6}}
const shot={actors:[actor,{name:'B'}]}
const run=(time,track,options=actor)=>performanceFace(sample(options,.5,time,0),options,shot,time,0,track,articulate)
const skull=new T.BoxGeometry(.82,.82,.72,10,10,10),patch=new T.PlaneGeometry(.702,.694,36,36)
const original=skull.attributes.position.array.slice()
const rig=makeRig(skull,patch),unique=new Set()
for(const emotion of names){
 const a={...actor,expression:[{at:0,emotion}]}
 const f=run(.76,null,a)
 assert.ok(Object.values(f).every(Number.isFinite))
 unique.add(JSON.stringify(f))
 rig(f);const current=skull.attributes.position.array.slice()
 assert.notDeepEqual(current,original)
 rig(null);assert.deepEqual(skull.attributes.position.array,original)
 rig(f);assert.deepEqual(skull.attributes.position.array,current)
}
assert.equal(unique.size,48)
const blend=sample({...actor,expression:[{at:0,emotion:'Netral',secondary:'Panik',blend:.5}]},.3,0,0)
assert.equal(blend.jaw,17.5)
const speak={speaker:'A',energy:1,accent:.9,weight:1,shape:'A',emotion:'Gembira'}
for(const shape of 'rest MBP FV A E I O U L S CH TH R KG N W'.split(' ')){
 const f=run(1/30,[speak,{...speak,shape},speak])
 assert.ok(Number.isFinite(f.jaw))
 assert.equal(f.jaw===0,['rest','MBP'].includes(shape))
}
const listen=[{...speak,speaker:'B'}]
assert.equal(run(4/30,listen).jaw,0)
assert.ok(run(4/30,listen).brow<run(4/30,[]).brow)
assert.ok(run(1.4681).blink<.001)
assert.equal(run(1.4681,null,{...actor,facial:{blink:false}}).blink,1)
const head=new T.Group(),other=new T.Group(),face={}
other.position.set(1,1,1)
trackEyes(face,{},head,other,null,actor)
assert.ok(face.gaze>0&&face.vertical<0)
other.position.x=-1
trackEyes(face,{},head,other,null,actor)
assert.ok(face.gaze<0)
other.userData.eyeTarget=true
other.position.y=-1
trackEyes(face,{gaze:'prop'},head,null,null,actor,other)
assert.ok(face.vertical>0)
console.log('48 expressions, 16 visemes, mesh reset, gaze, blink and listener passed')
