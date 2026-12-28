// Copyright 2026 Farhan Ariq Fedayeen • Apache-2.0
import * as T from 'three'
const {sin,exp,abs}=Math
const clamp=(x,l=0,h=1)=>Math.min(h,Math.max(l,x))
const bell=x=>exp(-x*x)
export function performanceFace(base,actor,shot,t,index,track,articulate){
 const opt=actor.facial,f={...base},frame=Math.round(t*30),cue=track?.[frame]
 const phase=t+index*.631, power=opt.exaggeration??1
 const tick=(opt.micro??.5)*bell(((phase%1.71)-.76)/.088)
 f.eye=clamp(f.eye*(1+.28*(power-1)),0,1.47)
 f.brow=clamp(f.brow*power-4*tick,-14,13)
 f.asym=clamp(f.asym*power+3*tick,-11,11)
 f.width=clamp(f.width*(1+.38*(power-1)),6,40)
 f.jaw=clamp(f.jaw*power,0,42)
 f.smile=clamp(f.smile*power,-16,16)
 f.cheek=clamp(f.cheek+tick*.18)
 f.tilt+=.035*tick
 const tired=clamp((.72-f.eye)*1.5),active=['walk','run'].includes(shot.motion||actor.action)
 const period=active?3.48:2.77
 const n=Math.floor(phase/period),offset=phase%period-period*(.53+.18*sin(n*4.91+index))
 f.blink=opt.blink===false?1:1-bell(offset/(offset<0?.052:.079+.039*tired))
 const heard=track?.[frame-4]
 if(opt.listen!==false&&heard&&heard.speaker!==actor.name&&shot.actors.some(a=>a.name===heard.speaker)){
  const react=heard.accent*heard.weight
  f.brow-=4*react;f.tilt+=.06*react
  f.eye=clamp(f.eye+.115*react,0,1.47)
  f.smile+=react*(['Takut','Menangis','Panik','Ngeri','Pilu','Murka','Khawatir','Kecewa'].includes(heard.emotion)?-4:3)
 }
 if(!track)return f
 const speaking=cue?.speaker===actor.name
 const result=articulate(f,cue,actor.name)
 if(speaking&&result.jaw>0){
  for(const neighbor of [track[frame-1],track[frame+1]]){
   if(neighbor?.speaker!==actor.name||!neighbor.energy||['rest','MBP'].includes(neighbor.shape))continue
   const side=articulate(f,neighbor,actor.name)
   for(const k of ['width','jaw','smile'])result[k]+=.17*(side[k]-result[k])
  }
 }
 return result
}
// Compute the gaze in head space after both actors and the camera have been placed.
export function trackEyes(f,opt,head,partner,camera,actor,root){
 const mode=opt.gaze??'auto'
 if(mode==='free'||(mode==='auto'&&actor.lookAt&&actor.lookAt!=='partner'))return
 let target=mode==='camera'?camera:partner
 if(mode==='prop'||(mode==='auto'&&(actor.prop!=='none'||['readPhone','replyWA','readWA','write'].includes(actor.action)))){
  target=null
  root?.traverseVisible(o=>{if(o.userData.eyeTarget)target=o})
  if(!target){f.gaze=actor.prop==='box'?0:6;f.vertical=8;return}
 }
 if(!target)return
 const p=head.worldToLocal(target.getWorldPosition(new T.Vector3()))
 const span=Math.max(.01,p.length())
 f.gaze=clamp(11*p.x/span,-9,9);f.vertical=clamp(-12*p.y/span,-8,8)
}
// Shared head-local displacements keep the face surface aligned to the skull.
export function makeRig(skull,patch){
 const normals=skull.attributes.normal.array.slice()
 const parts=[skull,patch].map((g,j)=>{
  const p=g.attributes.position
  const rest=p.array.slice(),weights=[]
  for(let i=0;i<p.count;i++){
   const x=abs(p.getX(i)),y=p.getY(i)-.025*j,z=p.getZ(i)
   const front=clamp((z+.08)/.32),side=p.getX(i)<0?-1:1
   const zone=(cx,cy,w,h)=>front*bell((x-cx)/w)*bell((y-cy)/h)
   weights.push([side,front*clamp((-y-.08)/.31),zone(.19,-.105,.108,.08),
    zone(.15,.108,.099,.051),zone(.15,0,.088,.063),zone(0,-.173,.113,.075)])
  }
  return {g,p,rest,weights}
 })
 return f=>{
  for(const {g,p,rest,weights} of parts){
   if(!f)p.array.set(rest)
   else for(let i=0;i<p.count;i++){
    const [side,jaw,cheek,brow,eye,lip]=weights[i]
    const j=i*3,open=(f?.jaw??0)/42
    const raise=f?-(f.brow+side*f.asym)*.00082:0
    const bulge=f?f.eye*f.blink*(side>0?1-f.wink:1):0
    p.setXYZ(i,rest[j]+side*cheek*(f?.cheek??0)*.012,
     rest[j+1]-jaw*.049*open+brow*raise,
     rest[j+2]+cheek*(f?.cheek??0)*.012+eye*bulge*.009+lip*open*.008)
   }
   p.needsUpdate=true;g.computeBoundingBox();g.computeBoundingSphere()
  }
  if(f)skull.computeVertexNormals()
  else{skull.attributes.normal.array.set(normals);skull.attributes.normal.needsUpdate=true}
 }
}
