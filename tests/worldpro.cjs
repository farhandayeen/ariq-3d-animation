// Copyright 2026 Farhan Ariq Fedayeen • Apache-2.0
const assert=require('node:assert/strict'),T=require('three')
function load(name){
 const code=require('esbuild').buildSync({entryPoints:['scripts/'+name+'.js'],bundle:true,platform:'node',external:['three'],write:false}).outputFiles[0].text
 const mod={exports:{}}
 new Function('module','require',code)(mod,require)
 return mod.exports
}
const {blocks,stateAt}=load('worldpro'),{trafficPhase,traffic}=load('proTraffic')
assert.deepEqual(blocks(45),blocks(45))
assert.notDeepEqual(blocks(45),blocks(46))
for(const fan of [false,true]){
 const p={fan,fanStart:5,fanPhase:11,previous:{fan:!fan,door:false,rain:0,wind:0,awning:false,lamp:false},door:true,wind:1,rain:1,lamp:true,awning:true}
 let last=5
 for(let j=0;j<=120;j++){
  const state=stateAt(p,j/120)
  assert.ok(state.angle>=last&&state.rain>=0&&state.rain<=1)
  last=state.angle
 }
 assert.equal(last,11)
}
const fleet=require('../references/world-pro.json').vehicles
for(let i=0;i<fleet.length;i+=5){
 const scene=new T.Scene(),updates=[]
 function mesh(geo,x,y,z){
  const m=new T.Mesh(geo,new T.MeshStandardMaterial());m.position.set(x,y,z);scene.add(m);return m
 }
 traffic(scene,fleet.slice(i,i+5),{
  box:(_,x,y,z,w,h,d)=>mesh(new T.BoxGeometry(w,h,d),x,y,z),
  cylinder:(_,x,y,z,r,h)=>mesh(new T.CylinderGeometry(r,r,h,20),x,y,z),
  orb:(_,x,y,z,r)=>mesh(new T.SphereGeometry(r),x,y,z)
 },updates)
 const cars=scene.children.filter(o=>o.isGroup)
 assert.equal(cars.length,5)
 let old
 for(let j=0;j<=600;j++){
  const t=j/30
  updates.forEach(fn=>fn(t))
  const xs=cars.map(o=>o.position.x).sort((a,b)=>a-b)
  for(let k=1;k<xs.length;k++)assert.ok(xs[k]-xs[k-1]>4.99)
  if(old&&trafficPhase(t).lamp===0)assert.deepEqual(xs,old)
  old=xs
  if(j%30===0)for(const car of cars)for(const wheel of car.children.slice(1)){
   const center=wheel.getWorldPosition(new T.Vector3())
   assert.ok(Math.abs(center.y-wheel.children[0].geometry.parameters.radiusTop*car.scale.y-.016)<1e-6)
  }
 }
}
console.log('15 traffic models, road contact, headway, red lights, fan and seeds passed')
