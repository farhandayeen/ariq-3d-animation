// Copyright 2026 Farhan Ariq Fedayeen • Apache-2.0
import * as T from 'three'
import catalog from '../references/catalog.json'
const V=(...a)=>new T.Vector3(...a), sides=[-1,1], ink=0x29283b, steel=0xacc4cd
const {sin,cos,PI}=Math
function mesh(parent,geometry,color,x,y,z){
 const m=new T.Mesh(geometry,new T.MeshStandardMaterial({color,roughness:.68}))
 parent.add(m);m.position.set(x,y,z);return m
}
function ring(parent,color,x,y,z,r,d){
 return mesh(parent,new T.TorusGeometry(r,d,10,36),color,x,y,z)
}
export function hair(head,ch,color,box){
 const style=ch.style||'crop'
 if(['kakek','nenek'].includes(ch.role)){
  for(const s of sides)ring(head,ink,s*.156,0,.389,.112,.009)
  box(head,ink,0,0,.39,.084,.017,.017,.007)
 }
 if(ch.role==='bayi')head.scale.setScalar(1.2)
 if(style==='tuft'||style==='receding'){
  if(style==='tuft')box(head,color,0,.421,.08,.14,.19,.14,.067).rotation.z=-.61
  else for(const s of sides)box(head,color,s*.37,.23,-.09,.15,.29,.46,.07)
  return
 }
 box(head,color,0,.326,-.038,.889,style==='buzz'?.225:.328,.796,style==='buzz'?.11:.145)
 for(const s of sides)box(head,color,s*.388,.145,-.029,.104,.26,.43,.051)
 if(style==='buzz')return
 if(['long','bob','ponytail','pigtails'].includes(style)){
  const h=style==='long'?.98:.59
  box(head,color,0,.19-h/2,-.32,.905,h,.27,.119)
  for(const s of sides){
   if(style==='bob'||style==='long')box(head,color,s*.41,.23-h/2,0,.15,h,.44,.072)
   else if(style==='pigtails'||s===1){
    const x=style==='ponytail'?-.364:s*.48
    box(head,0xf74271,x,style==='ponytail'?.414:.27,-.38,.23,.17,.2,.08)
    box(head,color,x*1.32,style==='ponytail'?.19:.06,-.45,.309,.58,.31,.15).rotation.z=style==='ponytail'?-.46:s*.29
   }
  }
 }
 for(let i=0;i<5;i++){
  const x=(i-2)*.15
  if(style==='spiky')mesh(head,new T.ConeGeometry(.15,.28,8),color,x,.52,.1).rotation.z=-.33
  else if(style==='curly')box(head,color,x,.38+.05*cos(i*3),.251,.29,.29,.29,.144)
  else{
   const lock=box(head,color,x,.407+.038*cos(i*1.7),.184,.219,.237,.394,.087)
   lock.rotation.z=style==='sidepart'?-1.08:-.5+i*.037;lock.rotation.x=.12
   if(style==='sidepart')lock.position.y-=.08+.17*x
  }
 }
}
function segment(o,a,b){
 const delta=b.clone().sub(a)
 o.position.lerpVectors(a,b,.5)
 o.scale.y=delta.length()+.055
 o.quaternion.setFromUnitVectors(V(0,1,0),delta.normalize())
}
export function limb(group,color,endColor,r,shoe,box){
 const upper=box(group,color,0,0,0,r,1,r,r*.42)
 const lower=box(group,endColor,0,0,0,r*.91,1,r*.91,r*.42)
 const joint=box(group,endColor,0,0,0,r,r,r,r*.49)
 const shoes=group.userData.shoes
 const palmColor=group.userData.skin??endColor
 const tip=shoe?box(group,shoes?0xfff3da:0xf07839,0,0,0,shoes?.31:.219,.15,shoes?.46:.354,.064):box(group,palmColor,0,0,0,.209,.207,.219,.1)
 if(shoe&&shoes){
  const color={boots:0x88522d,school:0x212335,sneakers:0x296aa9}[shoes]
  box(tip,color,0,.074,0,.312,.174,.465,.078)
  if(shoes==='boots')box(tip,color,0,.17,-.042,.303,.197,.326,.074)
  for(const z of [.095,.146])box(tip,0xfff6dc,0,.162,z,.155,.018,.022,.008)
 }
 if(shoe)tip.userData.sole=true
 if(!shoe&&(group.userData.grip||group.userData.freeSide)){
  const node=(p,x,y,z)=>{const o=new T.Group();p.add(o);o.position.set(x,y,z);return o}
  const side=group.userData.freeSide||group.userData.gripSide||(group.userData.grip==="box"?-1:1)
  group.userData.gripSide=-side
  const grip=group.userData.grip
  const palm=node(tip,0,0,0)
  if(grip==='box'){
   palm.position.set(side*.019,0,.084)
   palm.rotation.set(-Math.PI/2,0,side*Math.PI/2,'ZXY')
  }else if(grip)palm.rotation.z=-side*.69
  digits(palm,box,node,palmColor,side)(!grip?.36:({box:.62,phone:.82,flower:1.24}[group.userData.grip]??1.07))
 }
 return (a,b,pole,length)=>{
  const axis=b.clone().sub(a),d=axis.length()
  if(d>2*length)throw Error('Target di luar jangkauan')
  axis.normalize()
  pole.addScaledVector(axis,-axis.dot(pole)).normalize()
  const mid=joint.position.lerpVectors(a,b,.5).addScaledVector(pole,Math.sqrt(length**2-d*d/4))
  segment(upper,a,mid);segment(lower,mid,b);tip.position.copy(b)
  return tip
 }
}
export function item(group,kind,b){
 group.userData.eyeTarget=true
 if(kind==='box'){
  b(group,0xc18a50,0,0,0,.78,.58,.54,.018)
  b(group,0xe7be7d,0,0,0,.138,.594,.555,.006)
  for(const s of sides)b(group,0x623e2d,s*.275,.147,.274,.121,.029,.012,.005)
 }else if(kind==='phone'){
  b(group,ink,0,.095,0,.208,.363,.06,.025)
  b(group,0x469bc2,0,.095,.03,.178,.31,.012,.006)
  b(group,0xb8f9ff,0,.18,.038,.13,.055,.01,.004)
 }else{
  b(group,0x38975b,0,.124,0,.036,.58,.036,.017)
  for(let i=0;i<6;i++)b(group,0xf43c68,.104*cos(i*PI/3),.41+.104*sin(i*PI/3),0,.148,.148,.09,.044)
  b(group,0xffc139,0,.41,.045,.144,.144,.084,.04)
 }
}
function transport(g,type,b,node,model,outside){
 const bike=type==='bicycle',open=bike||type==='motorcycle',bus=type==='bus'
 const paint=bike?0x00a19b:open?({sport:0xd53941,classic:0x46b3ad,city:0xf59729,touring:0x1d6393}[model]||0x1d6393):bus?0xf5ad24:type==='car'?0xd42b50:0x1fad84
 const wheels=[],radius=open?.395:.343
 const bar=(a,c,d=.063,k=paint)=>segment(b(g,k,0,0,0,d,1,d,d*.42),V(...a),V(...c))
 for(const s of sides)for(const x of open?[0]:[-.83,.83]){
  const wheel=node(g,x,radius,open?s*.78:s<0&&bus?-1.97:s*.98)
  wheel.userData.wheel=true
  wheels.push(wheel)
  ring(wheel,ink,0,0,0,radius-(bike?.044:.091),bike?.044:.091).rotation.y=PI/2
  for(let i=0;i<5;i++)b(wheel,steel,0,0,0,.04,.59,bike?.019:.057,.009).rotation.x=i*PI/5
  b(wheel,ink,0,0,0,.181,.135,.135,.065)
 }
 const seat=1.09
 b(g,ink,0,seat-.064,0,.425,.128,open?.426:.58,.058)
 if(open){
  const crank=[0,.534,.135],top=[0,1.497,.546]
  for(const a of [[0,.395,-.78],[0,1.06,0],[0,1.03,.64]])bar(a,crank)
  bar([0,.395,-.78],[0,1.06,0]);bar([0,1,0],[0,1.03,.64])
  bar([0,.395,.78],top,.078,steel)
  b(g,ink,...top,.963,.076,.076,.034)
  if(!bike){
   const sport=model==='sport',classic=model==='classic'
   b(g,paint,0,.843,-.251,.377,.362,.938,.147)
   b(g,ink,0,.96,-.353,.423,.133,.956,.062)
   b(g,paint,0,.872,.512,.302,.87,.19,.088).rotation.x=sport?-.26:.12
   for(const i of sides){
    b(g,0xffdda8,i*.19,.859,-.35,.019,.061,.586,.009).rotation.x=sport?.19:0
    bar([i*.27,1.48,.588],[i*.41,1.718,.67],.028,ink)
    b(g,steel,i*.41,1.735,.67,.152,.105,.053,.026)
   }
   if(model==='touring')b(g,ink,0,1.148,-.754,.55,.331,.393,.058)
   if(model==='city')b(g,0x684530,0,1.133,.825,.475,.256,.328,.057)
   if(classic)ring(g,steel,0,1.334,.816,.143,.025)
   if(sport)for(const i of sides)b(g,paint,i*.14,.929,-.751,.113,.123,.474,.054).rotation.x=.393
   b(g,ink,0,.586,0,.314,.33,.49,.115)
   b(g,paint,0,1.326,.613,.48,.38,.296,.132)
   b(g,0xffeca1,0,1.334,.757,.295,.207,.084,.041)
  }
 }else{
  const tail=bus?1.18:0,mid=-tail/2,len=2.85+tail
  const glass=outside?0x23415a:0x9bd8ee
  if(bus)b(g,paint,0,.76,-1.915,1.723,1.089,1.31,.094)
  // Leave a footwell between the seat and dashboard.
  b(g,paint,0,.416,0,1.728,.212,2.92,.095)
  for(const z of [-.98,.98])b(g,paint,0,.794,z,1.728,.69,.96,.115)
  b(g,ink,0,1.317,-.278,.72,.798,.145,.069)
  b(g,ink,0,.379,1.438,1.59,.153,.164,.064)
  b(g,ink,0,.68,1.458,.64,.211,.057,.025)
  for(const s of sides){
   b(g,0xffefa7,s*.59,.801,1.46,.329,.189,.076,.036)
   b(g,paint,s*.815,.88,0,.09,.978,2.66,.041)
   for(const z of [-1.24-tail,-.59,1.236,...(bus?[-1.458]:[])])b(g,paint,s*.789,2.12,z,.099,2.124,.103,.04)
   b(g,0xffeab4,s*.869,1.161,mid,.021,.119,len-.27,.01)
   b(g,ink,s*.865,1.319,.029,.042,.05,.201,.018)
   b(g,glass,s*.758,2.19,-.926-tail/2,.038,1.695,.65+tail,.018)
   if(outside)b(g,glass,s*.758,2.19,.323,.038,1.695,1.822,.018)
   b(g,steel,s*.924,1.689,1.067,.237,.158,.101,.043)
  }
  b(g,type==='car'?paint:0xffefd1,0,3.285,mid,1.76,.198,len,.084)
  b(g,0x26475c,0,2.104,-1.285-tail,1.55,1.973,.11,.045)
  if(outside)b(g,glass,0,2.165,1.236,1.54,1.985,.042,.018)
  else{
   for(const [x,z,w,d] of [[0,1.236,1.54,.026],[-.76,.323,.026,1.82],[.76,.323,.026,1.82]]){
    mesh(g,new T.BoxGeometry(w,1.86,d),0x8cdaed,x,2.16,z).material.setValues({transparent:true,opacity:.103,depthWrite:false})
   }
  }
  if(type!=='car'){
   b(g,ink,0,3.204,1.399,1.01,.21,.08,.034)
   for(let i=-2;i<=2;i++)b(g,0xffdd88,i*.16,3.204,1.44,.094,.089,.023,.01)
   if(!bus)b(g,0xffbd31,0,3.448,0,.686,.151,.47,.052)
  }
  if(!outside)ring(g,ink,0,1.497,.546,.36,.04)
  bar([0,1.497,.546],[0,1,.92],.104,ink)
 }
 const pedals=sides.map(s=>{
  const axle=node(g,s*.224,.534,.135)
  if(bike)b(axle,steel,0,0,0,.042,.207,.042,.02)
  else b(g,steel,s*.223,.534,.295,.226,.041,.05,.018)
  return [axle,b(g,ink,s*.305,0,0,.221,.048,.168,.018)]
 })
 return (t,arms,legs,distance)=>{
  const phase=bike?(distance==null?2*PI*t:distance/(2*radius)):0
  wheels.forEach(w=>w.rotation.x=distance==null?t*(bike?4*PI:9):distance/radius)
  sides.forEach((s,i)=>{
   const [axle,pedal]=pedals[i],a=phase+i*PI
   axle.rotation.x=a
   axle.position.set(s*.224,.534+.1*cos(a),.135+.1*sin(a))
   pedal.position.set(s*.305,.534+(bike?.2*cos(a):0),bike?.135+.2*sin(a):.295)
   if(outside)return
   arms[i](V(s*.378,seat+.0675+.681,0),V(s*.36,1.497,.546),V(s,-1,0),.344)
   legs[i](V(s*.176,seat+.0675,0),pedal.position.clone().add(V(0,.099,0)),V(s*.29,0,1),.46)
  })
  return seat+.0675
 }
}
import {age,digits} from './evolution.js'
export function rig({root,torso,arms,legs,blue,skin,ch,box,node}){
 const scale=ch.dna?age(ch.dna)[0]:catalog.family[ch.role]?.[3]||1
 root.scale.setScalar(scale)
 const cache=new Map()
 return (a,t,outside=false,distance)=>{
  const kind=a.vehicle||a.prop,count=a.vehicle?2:catalog.hands[kind]||0
  cache.forEach(r=>r.group.visible=false)
  arms.forEach((o,i)=>o.visible=i<2-count)
  legs.forEach(o=>o.visible=!a.vehicle)
  if(!count)return
  const key=[kind,a.model,outside].join('/')
  if(!cache.has(key)){
   const group=node(a.vehicle?root:torso)
   if(ch.dna)group.userData.grip=kind
   const hands=outside?[]:sides.map((_,i)=>i>=2-count&&limb(group,blue,skin,.19,false,box))
   if(a.vehicle){
    const feet=outside?[]:sides.map(()=>limb(group,ink,ink,.188,true,box))
    const move=transport(group,kind,box,node,a.model,outside)
    cache.set(key,{group,pose:(t,d)=>torso.position.y=move(t,hands,feet,d)})
   }else{
    const obj=node(group,count===2?0:.455,count===2?.325:.384,count===2?.554:.501)
    item(obj,kind,box)
    hands.forEach((hand,i)=>{
     const s=sides[i]
     if(hand)hand(V(s*.378,.681,0),obj.position.clone().add(V(count===2?s*.451:0,0,count===2?0:-.039)),V(s,-1,0),.371)
    })
    cache.set(key,{group})
   }
  }
  const r=cache.get(key);r.group.visible=true;r.pose?.(t,distance)
 }
}
