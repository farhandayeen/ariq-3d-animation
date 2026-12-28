// Copyright 2026 Farhan Ariq Fedayeen • Apache-2.0
import * as T from 'three'
import {groundHeight} from './behavior.js'
import {advancedRig,sampleMotion} from './advanced.js'
import {limb,item} from './motion.js'
const V=(...args)=>new T.Vector3(...args)
const {sin,cos,PI}=Math
const smooth=x=>{x=T.MathUtils.clamp(x,0,1);return x*x*(3-2*x)}
const sides=[-1,1]
export const paired=s=>['handshake','handoff','hug'].includes(s.motion)
const moving=s=>['walk','run','depart','drive'].includes(s.motion)
const limits=new WeakMap()
const sceneryBoxes=new WeakMap()
export function registerWorld(s,world){
 if(sceneryBoxes.has(s))return
 world.updateMatrixWorld(true)
 const boxes=[]
 world.traverse(o=>{
  if(!o.isMesh||o.userData.custom)return
  const bounds=new T.Box3().setFromObject(o)
  if(bounds.max.y>groundHeight(s.world)+.06&&bounds.min.y<3.65&&(s.advanced||bounds.min.z<1.15&&bounds.max.z> -1.15))boxes.push(bounds)
 })
 sceneryBoxes.set(s,boxes)
}
export function route(s,scale){
 if(limits.has(s))return limits.get(s)
 const v=s.actors[0].vehicle
 const length=(s.distance??(v?5:1.8))*scale
 const half=(s.actors[0].prop==='box'?.93:v?(['bicycle','motorcycle'].includes(v)?1.25:1.55):.65)*scale
 const width=(v?1.1:.66)*scale
 let start=-length/2,end=length/2
 for(const o of s.set||[]){
  const m=new T.Matrix4().makeRotationFromEuler(new T.Euler(...(o.rotation||[0,0,0])))
  m.setPosition(...o.at)
  const extent=V(...o.size).multiplyScalar(.5)
  const box=new T.Box3(extent.clone().negate(),extent).applyMatrix4(m)
  if(box.min.y>3.65*scale+groundHeight(s.world)||box.max.y<=groundHeight(s.world)||box.min.z>width||box.max.z< -width)continue
  if(box.max.x<start-(v==='bus'?2.65*scale:half))continue
  if(box.min.x-half<=start)throw Error('Collision: posisi awal terhalang')
  end=Math.min(end,box.min.x-half-.06)
 }
 if(end<=start)throw Error('Collision: tidak ada ruang gerak')
 const path={start,end}
 limits.set(s,path);return path
}
export function travel(s,u,scale){
 if(!moving(s))return 0
 const {start,end}=route(s,scale)
 return (end-start)*smooth(s.motion==='depart'?(u-.42)/.58:u)
}
export function framing(cam,s,u,k){
 if(s.advanced){
  const {x,lateral}=sampleMotion(s,k,u)
  cam.position.set((x+5.8)*k,2.19*k,(lateral+8.32)*k)
  cam.lookAt(x*k,groundHeight(s.world)+1.42*k,lateral*k);cam.updateMatrixWorld()
  return
 }
 const pair=paired(s),drive=s.motion==='drive'
 const x=moving(s)?route(s,k).start+travel(s,u,k):0
 const z=(drive?(s.actors[0].vehicle==='bus'?18: ['car','angkot'].includes(s.actors[0].vehicle)?15:10):pair?11.8:s.motion==='depart'?10.2:9.5)*k
 const angle=drive?.51:pair?.24+.35*(smooth(u)-.5):.46
 cam.position.set(x+z*sin(angle),k*(drive?2.48:2.08),z*cos(angle))
 cam.lookAt(x,1.39*k,0);cam.updateMatrixWorld()
}
export function dynamics({ch,root,torso,neck,arms,legs,hairGroup,blue,skin,box,node}){
 let advanced,wasAdvanced=false
 let rig,feet,hands,chair,parcel,hem,scarf,badge,small
 const k=root.scale.x
 function setup(){
  rig=node(root)
  feet=sides.map(()=>limb(rig,0x313953,0x313953,.227,true,box))
  hands=sides.map(()=>limb(rig,blue,skin,.196,false,box))
  chair=node(rig);chair.userData.furniture=true
  box(chair,0x935532,0,.524,0,.887,.12,.65,.046)
  box(chair,0xab6334,0,.99,-.33,.88,.916,.09,.04)
  for(const x of sides)for(const z of sides)box(chair,0x573329,x*.35,.24,z*.239,.082,.48,.082,.03)
  parcel=node(rig)
  item(parcel,'box',box)
  small={}
  for(const key of ['phone','flower']){
   small[key]=node(rig)
   item(small[key],key,box)
  }
  hem=node(rig)
  box(hem,blue,0,0,0,.74,.118,.527,.051)
  scarf=node(rig)
  box(scarf,0xffab34,0,-.181,0,.144,.403,.052,.025)
  badge=node(rig)
  box(badge,0xffdc6a,0,-.111,0,.112,.118,.044,.02)
 }
 return (a,s,u,t,i)=>{
  neck.position.x=0;hairGroup.rotation.set(0,0,0)
  if(rig)rig.visible=false
  if(wasAdvanced){
   torso.position.x=0;torso.rotation.z=0
   if(!s.advanced)advanced(a,s,u,t)
  }
  wasAdvanced=!!s.advanced
  if(s.advanced){
   advanced??=advancedRig({ch,root,torso,neck,arms,legs,hairGroup,blue,skin,box,node})
   return advanced(a,s,u,t)
  }
  if(!s.motion)return
  const mode=s.motion,dir=i?-1:1,duo=paired(s),walk=['walk','run'].includes(mode)
  const depart=mode==='depart',seat=depart||['sitDown','standUp'].includes(mode)
  const stride=walk||depart
  const progress=depart?smooth((u-.42)/.58):smooth(u)
  const floor=groundHeight(s.world)
  const dist=travel(s,u,k)
  root.position.set(moving(s)?route(s,k).start+dist:0,floor,0)
  root.rotation.set(0,PI/2,0)
  if(a.vehicle)return
  if(!rig)setup()
  rig.visible=true
  chair.visible=seat
  parcel.visible=mode==='handoff'&&!i||a.prop==='box'
  for(const l of [...legs,...arms])l.visible=false
  for(const key of Object.keys(small))small[key].visible=a.prop===key
  const blend=depart?1-smooth(u/.39):seat?smooth((mode==='standUp'?1-u:u)*1.34-.17):0
  const reach=smooth(u*4)*smooth((1-u)*4)
  const hug=mode==='hug'
  const sep=hug?.638-.34*reach:mode==='handoff'?.929:.686
  if(duo){
   root.rotation.y=dir*PI/2
   root.position.x=-dir*sep*k
   if(hug)root.position.z=dir*.241*k
  }
  // Alternate support feet. Each planted shoe stays on its world anchor.
  const total=stride?(route(s,k).end-route(s,k).start)/k:0
  const steps=Math.max(2,Math.ceil(total/(mode==='run'?.299:.248)))
  const step=total/steps,phase=stride?progress*(steps+1):0
  const j=Math.min(steps,Math.floor(phase)),v=phase-j
  const pulse=sin(PI*v)**2
  const lift=mode==='run'?.222:.125
  const anchors=sides.map((_,n)=>{
   let z=0,height=0
   if(stride){
    const swing=j%2===n
    const anchor=swing?T.MathUtils.lerp(Math.max(0,j-1),Math.min(steps,j+1),smooth(v)):j
    z=anchor*step-dist/k
    height=swing?lift*pulse:0
   }
   if(hug)z=-.34*reach
   return {z,height}
  })
  const maxHip=Math.min(...anchors.map(({z,height})=>.075+height+Math.sqrt(.913**2-(z+.49*blend)**2)))
  const hip=Math.min(maxHip,.969-.3175*blend-(stride?.039*pulse+.054*sin(PI*progress)**2:0)-(hug?.082*reach:0))
  torso.position.set(0,hip,-.49*blend)
  torso.rotation.x=.24*sin(PI*blend)+(walk?.095*sin(PI*u):0)
  chair.position.z=-.49-(depart?dist/k:0)
  neck.rotation.y=duo?-.14*dir:-.26
  if(hug){neck.rotation.set(0,0,.69*reach);neck.position.x=-.105*reach}
  const follow=stride?sin(PI*phase-.58)*sin(PI*u):.42*sin(4*t)
  hairGroup.rotation.z=.057*follow
  hairGroup.rotation.x=.04*sin(5*t-.4)
  hem.position.set(0,hip+.076,torso.position.z);hem.rotation.z=.048*follow
  scarf.position.set(0,hip+.714,torso.position.z-.241)
  scarf.rotation.x=.28+.22*follow
  badge.position.set(.168,hip+.59,torso.position.z+.267+.58*sin(torso.rotation.x))
  badge.rotation.z=.32*follow
  const boxZ=.558+.046*sin(t*3)
  const boxY=hip+.32+.046*cos(t*3)
  const give=smooth((u-.21)/.58),passX=.358*(2*give-1)
  if(parcel.visible)parcel.position.set(0,mode==='handoff'?1.26:boxY,mode==='handoff'?sep+passX:boxZ)
  torso.updateMatrix()
  sides.forEach((sign,n)=>{
   const {z,height}=anchors[n]
   feet[n](V(sign*.176,hip,torso.position.z),V(sign*.181,.075+height,z),V(0,0,1),.459)
   const shoulder=V(sign*.378,.681,0).applyMatrix4(torso.matrix)
   let target=V(sign*.454,hip+.093,torso.position.z+.1+.274*sign*sin(PI*phase))
   if(seat)target.z+=.39*blend
   if(n===1&&small[a.prop]){
    small[a.prop].position.set(.45,boxY,boxZ)
    target.copy(small[a.prop].position);target.z-=.042
   }
   if(a.prop==='box')target.set(sign*.45,boxY,boxZ)
   if(mode==='handshake'&&sign===-dir)target.lerp(V(sign*.397,1.335+.069*sin(6*PI*u),sep-.082),reach)
   if(mode==='handoff'){
    const weight=i?smooth((u-.30)*5):smooth((.70-u)*5)
    target.lerp(V(sign*.401,1.26,sep+dir*passX-.211),weight)
   }
   if(hug)target.lerp(V(sign*.475+.204,1.404+dir*.131,sep+.178),reach)
   hands[n](shoulder,target,V(sign,-1,0),.46)
  })
 }
}

// Validate projected bounds and contacts directly on the animated scene graph.
export function inspect(root,cam,s){
 root.updateMatrixWorld(true)
 const floor=groundHeight(s.world),bounds=new T.Box3(),soles=[]
 const parts=[]
 root.traverseVisible(o=>{
  if(!o.isMesh||o.material.side===T.BackSide)return
  if(!o.geometry.boundingBox)o.geometry.computeBoundingBox()
  const box=o.geometry.boundingBox.clone().applyMatrix4(o.matrixWorld)
  if(box.min.y<floor-.001||o.geometry.type==="TorusGeometry"){
   const pos=o.geometry.attributes.position,point=V()
   box.makeEmpty()
   for(let j=0;j<pos.count;j++)box.expandByPoint(point.fromBufferAttribute(pos,j).applyMatrix4(o.matrixWorld))
  }
  if(!Number.isFinite(box.min.y+box.max.x+box.min.z))throw Error('Anatomi tidak valid')
  if(o.userData.sole)soles.push(box.min.y)
  if(o.userData.body)parts.push(box)
  bounds.union(box)
  if(s.motion==='depart'&&o.parent.userData.furniture)return
  for(const x of [box.min.x,box.max.x])for(const y of [box.min.y,box.max.y])for(const z of [box.min.z,box.max.z]){
   const p=V(x,y,z).project(cam)
   if(Math.abs(p.x)>1||Math.abs(p.y)>1||Math.abs(p.z)>1)throw Error('Framing terpotong')
  }
 })
 if(bounds.min.y<floor-.038)throw Error('Menembus lantai')
 if(bounds.min.y>floor+.034)throw Error('Objek melayang')
 if(s.motion!=='drive'&&(soles.length!==2||Math.min(...soles)>floor+.012))throw Error('Kontak kaki')
 for(const o of s.set||[]){
  const e=V(...o.size).multiplyScalar(.5)
  const ob=new T.Box3(e.clone().negate(),e).applyMatrix4(new T.Matrix4().makeRotationFromEuler(new T.Euler(...(o.rotation||[0,0,0]))).setPosition(...o.at))
  if(ob.max.y>floor+.001&&ob.intersectsBox(bounds))throw Error('Collision: properti set')
 }
 for(const other of sceneryBoxes.get(s)||[])if(bounds.intersectsBox(other))throw Error('Collision: lingkungan')
 return parts
}
