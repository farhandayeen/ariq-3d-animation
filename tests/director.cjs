// Copyright 2026 Farhan Ariq Fedayeen • Apache-2.0
const assert=require('node:assert/strict'),T=require('three')
const src=require('esbuild').buildSync({entryPoints:['scripts/director.js'],platform:'node',bundle:true,external:['three'],write:false}).outputFiles[0].text
const mod={exports:{}}
new Function('module','require',src)(mod,require)
const {progress,resetLens,prepareCamera,direct}=mod.exports
const cam=new T.PerspectiveCamera(32,9/16,.03,25)
const root=new T.Group(),head=new T.Mesh(new T.BoxGeometry(.91,.9,.82))
root.add(head,new T.Mesh(new T.BoxGeometry(.8,2,.4)))
head.position.y=2.3;root.children[1].position.y=1
const cast=new Map([['Nara',{root,head}]])
for(const ease of ['linear','smooth','in','out']){
 const d={ease,hold:.12}
 assert.equal(progress(.1,d),0)
 assert.equal(progress(.91,d),1)
 for(let i=0;i<100;i++)assert.ok(progress(i/100,d)<=progress((i+1)/100,d))
}
for(const move of ['static','push','pull','crane','arc','tilt','track','pan','dollyZoom']){
 const lens={target:'Nara',move,size:'full',power:1,hold:0,ease:'smooth',angle:'eye',fov:32,margin:.08}
 const s={start:0,end:61,lens,actors:[{name:'Nara'}]}
 function frame(i){
  root.position.x=move==='track'?i*.04:0
  return direct(cam,s,cast,i/60)
 }
 prepareCamera(s,frame)
 const views=Array.from({length:61},(_,i)=>frame(i))
 for(let i=60;i>=0;i--){
  assert.deepEqual(frame(i),views[i])
  assert.ok(views[i].edge<=.84+.0001)
 }
 const first=views[0],last=views.at(-1)
 if(move==='static')assert.deepEqual(first,last)
 if(['pan','tilt'].includes(move)){assert.deepEqual(first.position,last.position);assert.notDeepEqual(first.aim,last.aim)}
 if(move==='dollyZoom'){
  const radius=v=>v.distance*Math.tan(v.fov*Math.PI/360)
  assert.ok(Math.abs(radius(first)-radius(last))<1e-7)
  assert.ok(last.fov>first.fov)
 }
 if(move==='track')assert.ok(Math.abs(last.position[0]-first.position[0]-2.4)<1e-6)
 resetLens(cam);assert.equal(cam.fov,32);assert.equal(cam.far,25)
}
console.log('Director passed nine moves, safe frame, reverse seeks and lens reset')
