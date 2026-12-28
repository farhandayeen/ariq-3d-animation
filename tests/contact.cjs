// Apache-2.0 • Farhan Ariq Fedayeen
const T=require('three'), assert=require('node:assert/strict')
const src=require('esbuild').buildSync({entryPoints:['scripts/motion.js'],platform:'node',bundle:true,external:['three'],write:false}).outputFiles[0].text
const mod={exports:{}}
new Function('module','require',src)(mod,require)
const node=(p,...xyz)=>{
 const o=new T.Group()
 if(p)p.add(o)
 if(xyz.length)o.position.set(...xyz)
 return o
}
const box=(p,k,x,y,z,w,h,d)=>{
 const o=node(p,x,y,z)
 o.dim=[w,h,d]
 return o
}
const close=(x,y)=>assert(Math.abs(x-y)<1e-8,`${x} != ${y}`)
const root=node(),torso=node(root),arms=[node(torso),node(torso)],legs=[node(root),node(root)]
const pose=mod.exports.rig({root,torso,arms,legs,blue:1,skin:2,ch:{},box,node})
for(const vehicle of ['bicycle','motorcycle','car','bus','angkot']){
 for(let k=0;k<120;k++){
  pose({vehicle},k/120)
  const list=root.children.at(-1).children
  const pieces=w=>list.filter(o=>o.dim?.[0]===w)
  const seat=pieces(.425)[0]
  close(torso.position.y-.869/2+.367,seat.position.y+.064)
  const pedals=pieces(.221),feet=pieces(.219),hands=pieces(.209)
  for(let i=0;i<2;i++){
   const h=hands[i].position,p=pedals[i].position,f=feet[i].position
   close(h.x,(2*i-1)*.36);close(h.y,1.497);close(h.z,.546)
   close(f.y-.075,p.y+.024);close(f.x,p.x);close(f.z,p.z)
   if(vehicle==='bicycle')close(Math.hypot(p.y-.534,p.z-.135),.2)
  }
  close(pedals[0].position.y+pedals[1].position.y,1.068)
  if(vehicle==='bicycle')close(pedals[0].position.z+pedals[1].position.z,.27)
 }
}
pose({prop:'box'},0)
assert(arms.every(a=>!a.visible)&&legs.every(a=>a.visible))
const hands=torso.children.at(-1).children.filter(o=>o.dim?.[0]===.209)
assert.equal(hands.length,2)
hands.forEach((o,i)=>close(o.position.x,(2*i-1)*.451))
pose({prop:'none'},0)
assert([...legs,...arms].every(o=>o.visible))
assert(root.children.slice(3).every(o=>!o.visible))
console.log('600 poses and carry/reset passed')

const source=require('esbuild').buildSync({entryPoints:['scripts/behavior.js'],platform:'node',bundle:true,external:['three'],write:false}).outputFiles[0].text
const behaviorMod={exports:{}}
new Function('module','require',source)(behaviorMod,require)
const {behavior,umbrella}=behaviorMod.exports
const neck=node(torso),head=node(neck),hairGroup=node(head)
const animate=behavior({root,torso,head,hairGroup,neck,legs,arms,skin:1,blue:2,node,box,limb:mod.exports.limb})
const shots=require('../examples/gerak.json').shots
assert(umbrella({action:'walk',prop:'none'},{weather:'rain'}))
assert(!umbrella({action:'walk',prop:'box'},{weather:'rain'}))
for(const shot of shots){
 const a={prop:'none',...shot.actors[0]}
 if(a.vehicle==='motorcycle')a.helmet=true
 for(let i=0;i<=60;i++){
  const u=i/60
  pose({...a,prop:a.action==='hold'?'box':'none'},u,a.view==='exterior')
  animate(a,shot,u,u,0)
  root.updateMatrixWorld()
  root.traverseVisible(o=>assert(o.matrixWorld.elements.every(Number.isFinite)))
  assert.equal(hairGroup.visible,!a.helmet)
  if(a.action==='write')assert(![...arms,...legs].some(o=>o.visible))
  if(a.action==='sleep')close(root.rotation.x,-Math.PI/2)
 }
}
pose({prop:'none'},0)
animate({action:'idle'},{},0,0,0)
assert([...arms,...legs,hairGroup].every(o=>o.visible))
close(root.rotation.x,0)
console.log('28 shots x 61 samples and reset passed')

// The base and back must meet the floor and mattress at every character scale.
for(const [, , ,scale] of Object.values(require('../references/catalog.json').family)){
 root.scale.setScalar(scale)
 for(const world of ['studio','park','street','classroom'])for(const action of ['sleep','lie']){
  animate({action},{world},0,0,0)
  root.updateMatrixWorld()
  const bed=root.children.find(o=>o.children.some(m=>m.dim?.[0]===1.472))
  const [pad,pillow]=bed.children
  const surface=(o,sign)=>o.localToWorld(new T.Vector3(0,0,sign*o.dim[2]/2)).y
  close(surface(pad,-1),world==='park'?.0205:world==='street'?.03:0)
  close(surface(pad,1),torso.localToWorld(new T.Vector3(0,0,-.249)).y)
  close(surface(pillow,-1),surface(pad,1))
  close(surface(pillow,1),head.localToWorld(new T.Vector3(0,0,-.36)).y)
 }
}
console.log('72 floor, mattress and pillow contact checks passed')
animate({action:'walk',prop:'none'},{weather:'rain'},0,0,0)
const shaft=torso.children.at(-1).children.at(-1)
const canopy=shaft.children.at(-1)
const panels=canopy.children.filter(o=>o.geometry?.type==='SphereGeometry')
assert.equal(panels.length,12)
for(const o of [...shaft.children,...canopy.children]){
 close(o.position.x,0);close(o.position.z,0)
}
for(let i=0;i<6;i++)close(panels[i+6].geometry.parameters.phiStart-panels[i].geometry.parameters.phiStart,Math.PI)
console.log('Umbrella axis and opposite panels passed')
// Wheel phase must follow distance, independent of playback time.
for(const vehicle of ['bicycle','motorcycle','car','bus','angkot']){
 const radius=['bicycle','motorcycle'].includes(vehicle)?.395:.343
 for(const distance of [0,.3,2,6]){
  pose({vehicle},77,false,distance)
  const vehicleGroup=root.children.find(g=>g.visible&&g.children.some(w=>w.children.some(m=>m.geometry?.type==='TorusGeometry')))
  const wheels=vehicleGroup.children.filter(w=>w.children.some(m=>m.geometry?.type==='TorusGeometry'))
  assert.equal(wheels.length,radius===.395?2:4)
  for(const w of wheels)close(w.rotation.x*radius,distance)
 }
}
console.log('Wheel distance and rotation passed for five vehicles')
