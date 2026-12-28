// Copyright 2026 Farhan Ariq Fedayeen • Apache-2.0
import * as T from 'three'
const V=(...p)=>new T.Vector3(...p)
const {sin,cos,PI,tan,atan}=Math
export function progress(u,d){
 const x=Math.min(1,Math.max(0,(u-d.hold)/(1-2*d.hold)))
 return d.ease==='linear'?x:d.ease==='in'?x*x:d.ease==='out'?1-(1-x)**2:x*x*(3-2*x)
}
export function resetLens(cam){
 if(cam.userData.directed){
  cam.fov=32;cam.far=25;cam.updateProjectionMatrix()
  delete cam.userData.directed;delete cam.userData.focus
 }
}
function corners(group){
 const points=[]
 group.traverseVisible(o=>{
  if(!o.isMesh||o.material.side===T.BackSide)return
  if(!o.geometry.boundingBox)o.geometry.computeBoundingBox()
  const b=o.geometry.boundingBox
  for(const x of [b.min.x,b.max.x])for(const y of [b.min.y,b.max.y])for(const z of [b.min.z,b.max.z])
   points.push(V(x,y,z).applyMatrix4(o.matrixWorld))
 })
 return points
}
// Solve the minimum camera distance in view space for the requested safe margins.
export function fit(cam,points,distance,margin){
 const lim=1-2*margin
 const slope=tan(cam.fov*PI/360)*lim
 let required=0
 for(const p of points){
  const v=p.clone().applyMatrix4(cam.matrixWorldInverse)
  required=Math.max(required,v.z+Math.max(Math.abs(v.x)/cam.aspect,Math.abs(v.y))/slope)
 }
 if(required>0){
  cam.translateZ(required+.001);cam.updateMatrixWorld(true)
 }
 return distance+(required>0?required+.001:0)
}
const plans=new WeakMap()
export function prepareCamera(s,probe){
 if(plans.has(s))return
 const plan={ratio:1,probing:true}
 plans.set(s,plan)
 try{
  for(let f=s.start;f<s.end;f++)probe(f)
  plan.probing=false
 }catch(err){plans.delete(s);throw err}
}
export function direct(cam,s,cast,u){
 const plan=plans.get(s)
 const d=s.lens,p=progress(u,d),sign=d.side==='left'?-1:1
 const focus=cast.get(d.target),portrait=['close','medium'].includes(d.size)
 const duo=s.actors.length===2,rest=['sleep','lie'].includes(s.actors[0]?.action)
 const k=focus?.root.scale.x||1
 const points=[]
 for(const a of s.actors){
  const model=cast.get(a.name)
  model.root.updateMatrixWorld(true)
  if(!portrait||model===focus)points.push(...corners(portrait?model.head:model.root))
 }
 const aim=V(0,2.08,0)
 if(focus){
  const base=focus.root.position
  if(portrait){
   aim.copy(focus.head.getWorldPosition(V()))
   aim.y-=(d.size==='close'?.12:.30)*k
   if(duo)aim.x+=s.actors[0].name===d.target?.044*k:-.044*k
  }else if(rest)aim.set(0,.32*k,.18*k)
  else if(duo)aim.set(0,1.4,0)
  else aim.set(base.x,base.y+1.4*k,base.z)
 }
 if(['static','pan','tilt'].includes(d.move)){
  plan.fixed??=aim.clone()
  aim.copy(plan.fixed)
 }
 const spacing={establish:14.4,full:7.35,medium:5.05,close:4.4,two:10.7}
 const vehicle=s.actors[0]?.vehicle
 let range=spacing[d.size]*(duo&&!portrait||d.size==='establish'?1:k)
 if(vehicle)range=Math.max(range,({bus:18,car:14,angkot:15}[vehicle]||9.6)*k)
 if(rest)range=Math.max(range,8.1*k)
 let yaw=duo&&portrait?(s.actors[0].name===d.target?.29:-.29):0
 let pitch=rest?1.15:({eye:.063,high:.39,low:-.125,overhead:1.21}[d.angle])
 const a=d.power
 let fov=d.fov
 const pivot=aim.clone()
 switch(d.move){
  case 'push':range*=1+.32*a*(1-p);break
  case 'pull':range*=1+.37*a*p;break
  case 'arc':yaw+=sign*(p-.5)*.89*a;break
  case 'crane':pitch+=.36*p*a;aim.y+=.34*p*a;break
  case 'tilt':aim.y+=(p-.5)*1.44*k*a;break
  case 'track':yaw+=sign*.43*a;break
  case 'pan':aim.x+=sign*(p-.5)*range*.071*a;break
  case 'dollyZoom':{
   const factor=1+.54*a*(1-p)
   range*=factor
   fov=atan(tan(fov*PI/360)/factor)*360/PI
   break
  }
 }
 pitch=Math.min(1.43,pitch)
 cam.fov=fov;cam.far=80;cam.userData.directed=true;cam.updateProjectionMatrix()
 const direction=V(sin(yaw)*cos(pitch),sin(pitch),cos(yaw)*cos(pitch))
 // Center asymmetric hairstyles once in camera space, preserving eye direction.
 if(portrait&&d.size==='close'){
  const right=V(cos(yaw),0,-sin(yaw))
  if(plan.trim===undefined){
   const offsets=points.map(point=>point.clone().sub(aim).dot(right))
   plan.trim=(Math.min(...offsets)+Math.max(...offsets))*.43
  }
  aim.addScaledVector(right,plan.trim);pivot.addScaledVector(right,plan.trim)
 }
 const base=range
 if(!plan.probing)range*=plan.ratio
 cam.position.copy(d.move==='pan'||d.move==='tilt'?pivot:aim).addScaledVector(direction,range)
 if(cam.position.y<.16)cam.position.y=.16
 cam.lookAt(aim);cam.updateMatrixWorld(true)
 // Keep the same safety correction over the whole shot, including random seeks.
 if(plan.probing){
  const required=fit(cam,points,base,d.margin)
  if(required>base)plan.ratio=Math.max(plan.ratio,required/base*1.025)
  return
 }
 cam.userData.focus=cam.position.distanceTo(aim)
 let edge=0
 for(const point of points){
  const v=point.project(cam)
  edge=Math.max(edge,Math.abs(v.x),Math.abs(v.y))
  if(!Number.isFinite(edge)||edge>1-2*d.margin+.0001||Math.abs(v.z)>1)throw Error('Director: bingkai tidak aman')
 }
 return {fov,edge,ratio:plan.ratio,distance:cam.userData.focus,position:cam.position.toArray(),aim:aim.toArray()}
}
