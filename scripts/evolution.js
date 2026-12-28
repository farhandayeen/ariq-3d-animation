// Copyright 2026 Farhan Ariq Fedayeen • Apache-2.0
import * as T from 'three'
import catalog from '../references/evolution.json'
export const age=d=>catalog.ages[d.ageGroup]
export const radius=d=>({softAngular:.19,square:.145,round:.27})[d.head.shape]
export function contour(g,d,offset=0){
 const p=g.attributes.position
 for(let i=0;i<p.count;i++){
  const y=p.getY(i)+offset
  const cheek=Math.exp(-((y+.12)**2)/.012)*.075*d.head.cheek
  p.setX(i,p.getX(i)*(1+cheek-(.04+.15*d.head.jaw)*Math.max(0,-y/.41)**2))
 }
 g.computeVertexNormals()
}
function oval(parent,color,x,y,z,w,h,l){
 const m=new T.Mesh(new T.SphereGeometry(1,16,12),new T.MeshStandardMaterial({color,roughness:.68}))
 m.position.set(x,y,z);m.scale.set(w,h,l);parent.add(m);return m
}
export function style(ch,head,group,torso,arms,b,hair){
 const d=ch.dna,has=k=>d.gear.includes(k),ink=0x30283c,c=ch.hair
 const cut=d.cut,uniform=d.outfit.top==='schoolUniform'
 if(has('hijab')){
  const veil=0x5267a0
  b(group,veil,0,.017,-.119,.986,.989,.86,.28)
  b(group,veil,0,.353,.178,.909,.252,.449,.122)
  for(const i of [-1,1])b(group,veil,i*.416,-.104,.136,.17,.842,.55,.084).rotation.z=i*.075
  b(group,veil,0,-.419,.041,.867,.302,.726,.145)
  oval(group,0xf9ce71,.19,-.401,.404,.052,.052,.022)
 }else if(has('cap')){
  hair(group,{style:'buzz'},c,b)
  b(group,ch.shirt,0,.367,-.012,.945,.344,.846,.168)
  b(group,ink,0,.236,.382,.827,.062,.384,.03)
  oval(group,0xffe4a5,0,.38,.411,.076,.076,.019)
 }else if(['coils','messyFringe','waves','layeredBob','braids'].includes(cut)){
  hair(group,{style:cut==='layeredBob'?'bob':'buzz'},c,b)
  for(let j=-3;j<=3;j++){
   const y=.347-.054*Math.abs(j/3)+.026*Math.cos(j*3)
   if(cut==='coils'){
    for(let k=-1;k<=1;k++)oval(group,c,j*.118,y+.057,k*.254,.143,.148,.173)
   }else{
    const h=cut==='messyFringe'?.173+.044*Math.sin(j*4):.149
    oval(group,c,j*.108,y+.017,.296,.104,h,.12).rotation.z=cut==='waves'?.81:.42*Math.cos(j*2)
    oval(group,c,j*.109,y+.052,-.02,.139,.136,.29)
   }
  }
  if(cut!=='layeredBob'){
   b(group,c,0,.148,-.289,.846,.57,.255,.12)
   for(const side of [-1,1])oval(group,c,side*.372,.206,-.171,.099,.206,.225)
  }
  if(cut==='braids')for(const i of [-1,1])for(let j=0;j<8;j++)
   oval(group,j===6?ch.shirt:c,i*(.43+.025*(j%2)),.18-.102*j,-.144,.097,.095,.109)
 }else hair(group,{style:cut},c,b)
 if(has('glasses')){
  for(const s of [-1,1]){
   const rim=new T.Mesh(new T.TorusGeometry(.127,.012,8,36),new T.MeshStandardMaterial({color:ink}))
   rim.position.set(s*.157,-.008,.388);head.add(rim)
   b(head,ink,s*.346,.015,.225,.022,.025,.37,.01).rotation.y=-s*.38
  }
  b(head,ink,0,.008,.389,.067,.02,.02,.009)
 }
 if(has('backpack')){
  b(torso,0x173754,0,.39,-.343,.69,.791,.336,.119)
  b(torso,0xce7137,0,.256,-.527,.531,.314,.091,.044)
  for(const i of [-1,1])b(torso,0x173754,i*.256,.532,.233,.083,.556,.115,.039)
 }
 if(uniform){
  for(const i of [-1,1])b(torso,0xfffbee,i*.103,.701,.256,.186,.148,.048,.021).rotation.z=i*.52
  b(torso,0xb52e43,0,.497,.282,.082,.348,.051,.021)
  b(torso,0xd33140,0,.678,.299,.092,.091,.052,.019).rotation.z=.785
 }else{
  for(let j=0;j<3;j++)b(torso,j===1?0xffcf61:0xfef4da,0,.159+j*.053,.25,.557,.029,.015,.007)
 }
 for(const i of [-1,1])b(torso,ch.shirt,i*.151,.031,.231,.219,.036,.042,.017).rotation.z=i*.084
}
export function digits(parent,b,node,skin,side){
 const joints=[]
 for(let j=0;j<5;j++){
  const thumb=j===4
  const first=node(parent,thumb?-side*.099:(j-1.5)*.05,thumb?-.036:-.104,thumb?.09:.025)
  const length=[.099,.118,.107,.088,.105][j]
  const mid=node(first,0,-length*.53,0)
  for(const part of [first,mid])b(part,skin,0,-length*.25,0,thumb?.065:.047,length*.59,.064,.021)
  joints.push({first,mid,thumb,j})
 }
 return (curl,spread=false)=>{
  for(const {first,mid,thumb,j} of joints){
   first.rotation.z=thumb?-side*.54:(j-1.5)*(spread?.18:.025)
   first.rotation.x=thumb?curl*.5:-curl*.72
   mid.rotation.x=thumb?curl*.72:-curl
  }
 }
}
