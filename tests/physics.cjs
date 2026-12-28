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
const A=actor(),B=actor(),near=(a,b)=>assert(Math.abs(a-b)<1e-7,`${a} != ${b}`)
const world=o=>o.getWorldPosition(new T.Vector3())
for(const motion of ['walk','run','depart']){
 const s={motion,distance:3,actors:[{}]}
 const prev=[null,null]
 let fixed=0
 for(let j=0;j<=300;j++){
  A.update({},s,j/300,j/30,0)
  const rig=A.root.children.at(-1)
  const shoes=rig.children.filter(o=>o.userData.sole).map(world)
  near(Math.min(...shoes.map(p=>p.y)),.075)
  shoes.forEach((p,i)=>{
   if(Math.abs(p.y-.075)<1e-9&&prev[i]){near(p.x,prev[i].x);fixed++}
   prev[i]=Math.abs(p.y-.075)<1e-9?p:null
  })
  if(motion==='depart')near(world(rig.children.find(o=>o.userData.furniture)).x,-1.99)
 }
 assert(fixed>275)
 near(A.root.position.x,1.5)
}
const obstacle={at:[1,.4,0],size:[.5,.8,.8]}
const blocked={actors:[{}],motion:'walk',distance:4,set:[obstacle]}
assert(route(blocked,1).end<.1)
assert.throws(()=>route({...blocked,set:[{...obstacle,at:[-2,.4,0]}]},1),/Collision/)
for(const motion of ['handoff','handshake','hug']){
 const s={motion,actors:[{},{}]}
 for(let j=0;j<=100;j++){
  for(const [i,actor] of [A,B].entries())actor.update({},s,j/100,j/30,i)
  const rig=A.root.children.at(-1),other=B.root.children.at(-1)
  if(motion==='handoff'){
   const parcel=rig.children[17]
   assert(parcel.visible&&!other.children[17].visible)
   const hand=world((j<=50?rig:other).children[11]),center=world(parcel)
   near(hand.y,center.y);near(Math.abs(hand.x-center.x),.211)
   near(Math.abs(hand.z-center.z),.401)
  }
  if(motion==='handshake'&&j===50)near(world(rig.children[11]).distanceTo(world(other.children[15])),.164)
 }
}
const cam=new T.PerspectiveCamera(32,9/16,.03,25)
cam.position.set(0,1,8);cam.lookAt(0,1,0);cam.updateMatrixWorld()
const mock=node(),sole=box(mock,1,0,.2,0,.4,.4,.4)
assert.throws(()=>inspect(mock,cam,{}),/Kontak kaki/)
sole.position.y=1;assert.throws(()=>inspect(mock,cam,{}),/melayang/)
sole.position.y=0;assert.throws(()=>inspect(mock,cam,{}),/lantai/)
sole.position.x=30;assert.throws(()=>inspect(mock,cam,{}),/Framing/)
console.log('Stride anchors, fixed chair, shared grips, obstacles and QA rejection passed')
