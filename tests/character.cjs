// Copyright 2026 Farhan Ariq Fedayeen • Apache-2.0
const assert=require('node:assert/strict'), T=require('three')
const src=require('esbuild').buildSync({entryPoints:['scripts/character.js'],platform:'node',bundle:true,write:false}).outputFiles[0].text
const mod={exports:{}}
new Function('module','require',src)(mod,require)
const {sample,jaw,limbs}=mod.exports
const names=Object.keys(require('../references/emotions.json'))
for(const emotion of [...names,...Array.from({length:24},(_,i)=>i+1)]){
 const actor={pose:4,expression:[{at:.45,emotion},{at:1,emotion:'Netral'}]}
 const peak=sample(actor,.45,.9,0)
 for(const x of [.44999,.45001]){
  const f=sample(actor,x,.9,0)
  for(const k in peak)assert.ok(Number.isFinite(f[k])&&Math.abs(f[k]-peak[k])<1e-5,k)
 }
 assert.deepEqual(sample(actor,.45,.9,0),peak)
 assert.deepEqual(sample({...actor,expression:[{at:0,emotion,intensity:0}]},0,0,0),sample({...actor,expression:[{at:0,emotion:'Netral'}]},0,0,0))
}
for(const anatomy of ['soft','balanced','athletic']){
 const mesh=new T.BoxGeometry(.82,.82,.72)
 jaw(mesh,anatomy)
 const p=mesh.attributes.position
 for(let i=0;i<p.count;i++)assert.ok(p.getY(i)>0?Math.abs(p.getX(i))>.4:Math.abs(p.getX(i))<.4)
}
function node(p,x=0,y=0,z=0){
 const o=new T.Group();o.position.set(x,y,z);p.add(o);return o
}
const root=new T.Group(),arms=[node(root),node(root)],legs=[node(root,-.176,.945),node(root,.176,.945)]
const flex=limbs({node,box:(p,c,...args)=>node(p,...args),arms,legs,skin:0})
for(const action of ['walk','run'])for(const weather of ['clear','rain'])for(let f=0;f<300;f++){
 const t=f/30,w=action==='walk'?7:weather==='rain'?15:13
 flex({action,prop:'none'},{weather,actors:[{}]},0,t,Math.sin(w*t),0)
 root.position.y=-.068;root.updateMatrixWorld(true)
 const soles=[]
 root.traverse(o=>{if(o.userData.outsole)soles.push(o.getWorldPosition(new T.Vector3()).y-.048)})
 assert.ok(Math.abs(Math.min(...soles)-.001)<1e-6)
}
console.log('36 expression transitions, three jaw profiles and 1200 stride samples passed')

const base=sample({pose:4},0,0,0)
const cue={speaker:'A',emotion:'Takjub',energy:1,accent:1,weight:1}
const face=(shape,name='A')=>mod.exports.articulate(base,{...cue,shape},name)
assert.deepEqual(face('A','B'),{...base,jaw:0})
assert.equal(face('MBP').jaw,0)
assert.equal(face('rest').jaw,0)
assert.ok(face('A').jaw>face('I').jaw)
assert.ok(face('U').width<face('E').width)
assert.notEqual(face('A').brow,base.brow)
