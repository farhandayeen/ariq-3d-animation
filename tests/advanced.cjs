// Copyright 2026 Farhan Ariq Fedayeen • Apache-2.0
const assert=require('node:assert/strict'),T=require('three')
const code=require('esbuild').buildSync({entryPoints:['scripts/physics.js'],platform:'node',bundle:true,external:['three'],write:false}).outputFiles[0].text
const lib={exports:{}}
new Function('module','require',code)(lib,require)
const {travel,route,dynamics,inspect}=lib.exports
function node(p,...xyz){
 const o=new T.Group()
 if(p)p.add(o)
 if(xyz.length)o.position.set(...xyz)
 return o
}
function box(p,c,x,y,z,w,h,d){
 const o=new T.Mesh(new T.BoxGeometry(w,h,d),new T.MeshBasicMaterial())
 o.position.set(x,y,z);p.add(o);return o
}
function actor(){
 const root=node(),torso=node(root),neck=node(torso),hairGroup=node(neck)
 const arms=[node(torso),node(torso)],legs=[node(root),node(root)]
 const update=dynamics({root,torso,neck,arms,legs,hairGroup,box,node,blue:1,skin:2})
 return {root,torso,update}
}
const shots=require('../examples/advanced-motion.json').shots
const A=actor(),point=o=>o.getWorldPosition(new T.Vector3())
let drift=0,grip=0,planted=0,held=0
for(const s of shots){
 const a=s.actors[0],last=[null,null]
 const play=u=>A.update(a,s,u,u*s.duration,0)
 const first=play(.38).pose
 for(let j=0;j<=240;j++){
  const {pose,prop,contacts}=play(j/240)
  assert.ok(Number.isFinite(pose.hip))
  if(s.set&&j===120)assert.ok(Math.abs(A.root.position.z)>1)
  for(const [i,c] of contacts.entries()){
   const foot=point(c.foot)
   assert.ok(foot.y>=.075-1e-7)
   if(Math.abs(foot.y-.075)<1e-8){
    if(last[i]){drift=Math.max(drift,foot.distanceTo(last[i]));planted++}
    last[i]=foot
   }else last[i]=null
   if(c.holding){
    const offset=point(c.hand).sub(point(prop)).applyQuaternion(A.root.quaternion.clone().invert())
    const expected=a.prop==='box'?new T.Vector3((i?1:-1)*(.39*prop.scale.x+.072),0,.27*(prop.scale.x-1)):
      new T.Vector3(0,0,a.prop==='flower'?-.036:-.061)
    grip=Math.max(grip,offset.distanceTo(expected));held++
   }
  }
 }
 assert.deepEqual(play(.38).pose,first)
}
assert.ok(planted>2000&&held>1000&&drift<.005&&grip<.01)
const blocked={...shots.at(-1),set:[{size:[1,1,9],at:[0,.5,0]}]}
assert.throws(()=>A.update(blocked.actors[0],blocked,.5,0,0),/Collision/)
A.update({}, {world:'studio'},0,0,0)
assert.equal(A.torso.position.x,0)
assert.equal(A.torso.rotation.z,0)
console.log({drift,grip,planted,held})
for(const emotion of ['happy','sad','tired','angry','afraid','calm']){
 for(const size of [.75,1.18])for(const load of [0,1]){
  const s={...shots[9],advanced:{emotion,size,load,to:'run'}}
  for(let i=0;i<=120;i++)A.update(s.actors[0],s,i/120,i/30,0)
 }
}
