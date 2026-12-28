// Copyright 2026 Farhan Ariq Fedayeen • Apache-2.0
import * as T from 'three'
import {limb,item} from './motion.js'
import {groundHeight} from './behavior.js'
const V=(...args)=>new T.Vector3(...args)
const {sin,cos,PI,abs,min,max,sqrt}=Math
const smooth=x=>{x=T.MathUtils.clamp(x,0,1);return x*x*(3-2*x)}
const paths=new WeakMap()
// A swept safety corridor around the body, including a carried parcel.
export function planPath(s,k){
 if(paths.get(s)?.k===k)return paths.get(s)
 const distance=s.distance??2.4, half=distance/2
 const obstacles=[]
 for(const o of s.set||[]){
  const e=V(...o.size).multiplyScalar(.5)
  const b=new T.Box3(e.clone().negate(),e).applyMatrix4(new T.Matrix4()
   .makeRotationFromEuler(new T.Euler(...(o.rotation||[0,0,0]))).setPosition(...o.at))
  const floor=groundHeight(s.world)
  if(b.max.y<=floor+.001||b.min.y>floor+3.7*k)continue
  const left=b.min.x/k-1.18,right=b.max.x/k+1.18
  if(right< -half||left>half)continue
  obstacles.push({left,right,low:b.min.z/k-1.01,high:b.max.z/k+1.01})
 }
 let lane=0,lo=Infinity,hi=-Infinity
 const blocks=obstacles.filter(b=>b.low<=0&&b.high>=0)
 if(blocks.length){
  lo=min(...blocks.map(b=>b.left));hi=max(...blocks.map(b=>b.right))
  const candidates=[max(...blocks.map(b=>b.high)),min(...blocks.map(b=>b.low))]
  lane=candidates.sort((a,b)=>abs(a)-abs(b)).find(z=>abs(z)<=1.65&&!obstacles.some(
   b=>b.right>=lo-2.5&&b.left<=hi+2.5&&!blocks.includes(b)&&b.low<max(0,z)&&b.high>min(0,z)))
  if(lane===undefined)throw Error('Collision: koridor tidak aman, pindahkan penghalang')
 }
 const offset=x=>lane===0?0:lane*smooth(1-max(0,lo-x,x-hi)/2.5)
 const path={distance,half,k,offset,lane}
 paths.set(s,path);return path
}
// Integral of smoothstep velocity gives the same pose for forward and reverse seeks.
function progress(u,from,to){
 const a=from==='run'?1.85:1,b=to==='run'?1.85:1
 const q=smooth(u)
 return (a*q+(b-a)*q*q*q*(1-.5*q))/((a+b)/2)
}
const moods={
 calm:[0,1,1,0],happy:[-.04,1.28,1.3,-.1],sad:[.13,.57,.55,.24],
 afraid:[.18,.85,1.15,-.14],angry:[.145,1.24,.91,.09],tired:[.21,.49,.64,.27]
}
export function sampleMotion(s,k,u){
 const cfg=s.advanced,p=planPath(s,k),to=cfg.to??s.motion
 const q=progress(u,s.motion,to),x=(q-.5)*p.distance
 const run=T.MathUtils.lerp(+(s.motion==='run'),+(to==='run'),smooth((u-.22)/.56))
 const [lean,swing,bounce,nod]=moods[cfg.emotion??'calm']
 const steps=max(2,Math.ceil(p.distance/(p.lane?.23:.235+.035*runAtMid(s.motion,to))))
 const phase=q*(steps+1),j=min(steps,Math.floor(phase)),v=phase-j
 const pulse=sin(PI*v)**2,weight=(j%2? -1:1)*pulse
 const lateral=p.offset(x),load=cfg.load??(s.actors[0].prop==='box'?.5:0)
 const shift=(.058-.018*run)*weight,pace=sin(PI*q)
 const feet=[-1,1].map((sign,i)=>{
  const swingFoot=i===j%2
  const anchor=n=>T.MathUtils.clamp(n,0,steps)*p.distance/steps-p.half
  const a=anchor(swingFoot?j-1:j),b=anchor(swingFoot?j+1:j)
  const f=smooth(v),z=T.MathUtils.lerp(a,b,f)-x
  const dx=lateral-T.MathUtils.lerp(p.offset(a),p.offset(b),f)
  return V(sign*.181+dx,.075+(swingFoot?(.108+.096*run)*pulse*bounce:0),z)
 })
 const hip=min(.956-.054*load-.03*pace-.045*bounce*pulse,
   ...feet.map((f,i)=>f.y+sqrt(.909**2-f.z**2-(f.x-shift-(i?1:-1)*.176)**2)))
 return {x,lateral,feet,hip,shift,phase,run,load,nod,weight,
  lean:lean+pace*(.07+.127*run)-load*.103,
  swing:swing*(.19+.105*run)*sin(PI*phase)*pace,
  lag:sin(PI*phase-.59)*pace*(.75+.25*run)}
}
function runAtMid(a,b){return (+(a==='run')+ +(b==='run'))/2}
export function advancedRig({ch,root,torso,neck,arms,legs,hairGroup,blue,skin,box,node}){
 const cache=new Map(),k=root.scale.x
 function build(kind){
  const rig=node(root),feet=[],hands=[]
  const outfit=ch?.dna?.outfit
  const pants=outfit?.top==='schoolUniform'?0xa32339:0x343652
  rig.userData.shoes=outfit?.shoes??'sneakers'
  for(const sign of [-1,1]){
   feet.push(limb(rig,pants,outfit?.bottom==='shorts'?skin:pants,.267,true,box))
   const arm=node(rig)
   arm.userData.freeSide=sign
   arm.userData.skin=skin
   if(kind==='box'||(kind!=='none'&&sign===1)){
    arm.userData.grip=kind;arm.userData.gripSide=sign
   }
   hands.push(limb(arm,blue,outfit?.top==='sweater'?blue:skin,.203,false,box))
  }
  const prop=node(rig)
  if(kind!=='none')item(prop,kind,box)
  const hem=box(rig,blue,0,0,0,.732,.095,.513,.045)
  const tag=node(rig)
  box(tag,0xf4b549,0,-.081,0,.095,.17,.04,.018)
  return {rig,hands,feet,hem,tag,prop}
 }
 return (a,s,u,t=0)=>{
  for(const entry of cache.values())entry.rig.visible=false
  if(!s.advanced)return
  const kind=a.prop||'none',cfg=s.advanced
  if(!cache.has(kind))cache.set(kind,build(kind))
  const {rig,hands,feet,hem,tag,prop}=cache.get(kind)
  rig.visible=true
  for(const o of [...arms,...legs])o.visible=false
  const m=sampleMotion(s,k,u),size=cfg.size??1
  root.position.set(k*m.x,groundHeight(s.world),k*m.lateral)
  root.rotation.set(0,PI/2,0)
  torso.position.set(m.shift,m.hip,0)
  torso.rotation.set(m.lean,0,-.045*m.weight)
  torso.updateMatrix()
  neck.rotation.x=m.nod-.35*m.lean+(a.action==='nod' ? .163*sin(4*PI*u) : .035*sin(4*t))
  neck.rotation.y=-.28
  neck.position.x=-.26*m.shift
  const lag=m.lag*(cfg.secondary??1)
  hairGroup.rotation.set(.055*lag,0,.052*lag)
  hem.position.set(m.shift,m.hip+.034,0);hem.rotation.z=.054*lag
  tag.position.set(m.shift+.197,m.hip+.095,.269)
  tag.rotation.z=.31*lag
  prop.scale.setScalar(size)
  const parcel=kind==='box'
  prop.position.set(m.shift+(parcel?0:.454),m.hip+.365-.09*m.load+.026*m.lag,
    parcel?.39+.27*size+.23*max(0,m.lean):.51+.22*max(0,m.lean))
  // Move both grips together so neither elbow has to stretch.
  if(parcel){
   for(const side of [-1,1]){
    const shoulder=V(side*.378,.681,0).applyMatrix4(torso.matrix)
    const dx=m.shift+side*(.39*size+.072)-shoulder.x
    const dy=prop.position.y-shoulder.y
    const limit=shoulder.z+sqrt(.90**2-dx**2-dy**2)-.27*(size-1)
    prop.position.z=min(prop.position.z,limit)
   }
  }
  const contacts=[]
  for(const [i,d] of [-1,1].entries()){
   const foot=feet[i](V(d*.176+m.shift,m.hip,0),m.feet[i],V(0,0,1),.459)
   const shoulder=V(d*.378,.681,0).applyMatrix4(torso.matrix)
   const target=V(m.shift+d*.493,m.hip-.032+.11*m.run,shoulder.z+.065+d*m.swing)
   const holding=parcel||(kind!=='none'&&i===1)
   if(parcel)target.copy(prop.position).add(V(d*(.39*size+.072),0,.27*(size-1)))
   else if(holding)target.copy(prop.position).add(V(0,0,kind==='phone'?-.061:-.036))
   const hand=hands[i](shoulder,target,V(d*.48,-.35,-1),.46)
   contacts.push({foot,hand,holding})
  }
  return {contacts,prop,pose:m}
 }
}
