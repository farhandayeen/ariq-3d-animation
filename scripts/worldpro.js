// Copyright 2026 Farhan Ariq Fedayeen • Apache-2.0
import * as T from 'three'
import {traffic} from './proTraffic.js'
const cream=0xffefcd,wood=0x985337,dark=0x25374e,tile=0xb8442e,gold=0xffb438
const {cos,sin,PI}=Math
export function blocks(seed){
 let n=seed>>>0
 const next=()=>((n=(Math.imul(n,1664525)+1013904223)>>>0)/4294967296)
 return Array.from({length:13},(_,i)=>({x:(i-6)*2.93,floors:2+Math.floor(next()*5),color:[0xf4b568,0x6297ae,0xd57962,0x73b393,0xffd495][Math.floor(next()*5)]}))
}
export function stateAt(p,u){
 const q=.5-.5*cos(PI*u),out={}
 for(const key of ['door','lamp','awning','fan','rain','wind'])
  out[key]=Number(p.previous[key])*(1-q)+Number(p[key])*q
 // Integrate speed over the transition, including switch-off.
 const before=Number(p.previous.fan),after=Number(p.fan)
 out.angle=p.fanStart+(p.fanPhase-p.fanStart)*(u-(after-before)*sin(PI*u)/PI)
 return out
}
export function buildPro(scene,s,kit){
 const {box:b,orb,cylinder:cy,sign,tree,plant,pane,shade}=kit
 const p=s.siteState,{place,kind,view,accent:c}=p,updates=[]
 const inside=view!=='outside',road=kind==='road'||kind==='fuel',rural=['river','field','play'].includes(kind)
 const lawn=0x72ae61
 b(inside?0xe3bd91:road?0xd5c5ac:lawn,0,-.105,0,60,.21,40)
 if(road){
  if(place==='simpang'){
   b(0x495465,0,.005,-6.7,2.44,.01,6)
   for(let j=0;j<7;j++)b(cream,1.666,.022,-3.79+j*.306,.551,.008,.146)
  }
  for(const {x,floors,color} of blocks(p.seed)){
   if(place==='simpang'&&x===0)continue
   const h=place==='kompleks'?2.8:floors*1.58
   b(color,x,h/2,-8,2.82,h,3)
   b(cream,x,h,-8,2.88,.153,3.12)
   for(let y=.95;y<h;y+=1.58)for(const dx of [-.68,0,.68])
    b(s.time==='night'?0xffce72:0x304c6d,x+dx,y,-6.47,.464,.749,.058)
   if(place==='kompleks'){b(tile,x,3,-8,3,.46,3.47);b(wood,x,.9,-6.37,.73,1.8,.19)}
  }
  b(0x495465,0,.008,-2.85,48,.016,2.66)
  for(let j=-12;j<=12;j++)b(cream,1.55*j,.018,-3.89,.803,.008,.067)
  for(let j=-11;j<=11;j++)b(j%2?cream:dark,j*.67,.064,-1.46,.67,.128,.168)
  if(place==='halte'||kind==='fuel'){
   b(c,0,3.42,-5.25,5.73,.241,1.74)
   for(const d of [-1,1]){
    b(dark,2.08*d,1.7,-5.55,.146,3.4,.181)
    if(kind==='fuel'){b(tile,d,1,-5.34,.78,2,.76);b(cream,d,1.423,-4.94,.59,.431,.064)}
   }
   if(kind!=='fuel'){b(wood,0,.75,-5.32,3.4,.123,.493);for(const d of [-1,1])b(dark,d,.36,-5.32,.128,.72,.38)}
  }
  sign(p.sign,c,0,3.69,-4.36,4.335,.68)
  for(const d of [-1,1]){tree(3.09*d,-4.66,1.12);cy(dark,1.94*d,1.68,-4.53,.056,3.36)}
  traffic(scene,p.traffic,kit,updates)
 }else if(rural){
  for(let i=-4;i<=4;i++){
   orb(i%2?0x4e9576:0x519e85,i*3.3,0,-13,4,3.5+cos(i*3+p.seed),3)
   tree(i*2.42,-7+.5*sin(i),.82+.24*cos(i))
  }
  if(kind==='play'){
   for(const d of [-1,1])cy(tile,d*1.51,1.51,-3,.076,3.02)
   b(gold,0,3,-3,3.2,.132,.165)
   for(const x of [-.71,.71]){
    const swing=new T.Group();scene.add(swing);swing.position.set(x,3,-3)
    for(const d of [-1,1])swing.add(cy(dark,.37*d,-1.1,0,.025,2.2))
    swing.add(b(c,0,-2.2,0,.86,.136,.463,.055))
    updates.push((t,v)=>swing.rotation.x=.329*sin(t*2+x)*(1+.3*v.wind))
   }
  }else if(kind==='river'){
   b(0x338da7,0,.021,-4,36,.04,4)
   for(let i=0;i<24;i++){
    const ripple=orb(0x96dfdd,(i%6-3)*1.32,.043,-2.39-.91*(i%4),.36,.008,.043)
    updates.push(t=>ripple.position.x=(i%6-3)*1.32+.57*sin(t+i))
   }
   b(wood,0,.112,-4,1.42,.15,4.6)
   for(const d of [-1,1]){
    for(let i=0;i<5;i++)cy(wood,d*.685,.518,-2-i,.052,1.02)
    b(wood,d*.685,1,-4,.084,.084,4.23)
   }
  }else{
   for(let j=0;j<6;j++){
    b(0x9eaf40,0,.065*j,-2-j*.762,22,.26,.717)
    for(let i=-12;i<=12;i++){
     const stalk=orb(i%3?0xbdc440:0xeac548,i*.38,.29+j*.065,-2-j*.762,.149,.243,.102)
     updates.push((t,v)=>stalk.rotation.z=.143*sin(t*2+i)+v.wind*.37)
    }
   }
  }
  for(const d of [-1,1])cy(wood,d*1.77,1.84,-6,.052,3.68)
  sign(p.sign,c,0,3.7,-6,3.86,.632)
 }else{
  const z=-3.15
  b(0xdab283,0,-.056,.1,inside?11:3.1,.116,9)
  for(let i=-5;i<7;i++)b(0xb18664,0,.004,i*.737,inside?10.9:3.1,.004,.016)
  // The same opening and sliding door are seen from opposite rooms.
  for(const side of [-1,1]){
   b(inside?0xffe3b3:0xffd597,side*2.47,2,z,3.22,4,.21)
   b(c,side*2.47,.354,z+.129,3.22,.708,.098)
   pane(side*1.72,1.88,z+.144,1.25,1.57)
   b(wood,side*.883,1.389,z+.156,.122,2.78,.131)
   if(!inside){tree(side*3.16,-1.77,1.27);plant(side*1.52,0,-1.61,.93)}
  }
  b(cream,0,3.36,z,1.78,1.29,.21)
  b(wood,0,2.77,z+.15,1.87,.12,.131)
  b(inside?0x93d6e1:0x4d6d77,0,1.74,-6,4,3.6,.14)
  b(inside?lawn:0xc89362,0,.011,-4.55,3,.018,3.22)
  if(inside)tree(0,-5,.877)
  else b(wood,0,.684,-4.681,1.72,1.365,.6)
  const door=new T.Group();scene.add(door);door.position.set(0,0,z+.264)
  door.add(b(c,0,1.36,0,1.708,2.72,.092,.042))
  door.add(b(0x304c6d,0,1.929,.053,1.326,1.132,.052))
  for(let j=0;j<4;j++)door.add(b(wood,0,.243+j*.215,.058,1.36,.142,.053))
  door.add(orb(gold,.667,1.16,.124,.083))
  updates.push((t,v)=>door.position.x=(inside?1:-1)*1.714*v.door)
  sign(p.sign,c,0,3.465,z+.309,4.02,.667)
  const lamp=orb(0xffcb5a,0,2.987,z+.399,.114)
  lamp.material=lamp.material.clone()
  const bulb=new T.PointLight(0xffc178,0,6);bulb.position.set(0,2.9,-2.43);scene.add(bulb)
  updates.push((t,v)=>{bulb.intensity=19*v.lamp;lamp.material.emissive.setHex(0xffcc6a);lamp.material.emissiveIntensity=2*v.lamp})
  if(!inside){
   for(let f=1;f<p.floors;f++){
    b(cream,0,4+(f-.5)*2.34,-4.38,8.12,2.34,2.65)
    for(let j=-2;j<=2;j++)pane(j*1.435,4+(f-.5)*2.34,-3,1.079,1.36,c)
   }
   const h=4+(p.floors-1)*2.34
   b(c,0,h,-4.28,8.45,.231,3.5)
   if(p.roof==='tile')for(const d of [-1,1])b(tile,0,h+.43,-4.28+d*.903,8.55,.169,2.163).rotation.x=d*.415
   if(kind==='prayer')orb(0x32845d,0,h+.77,-4.28,1.26,1.29,1.26)
   for(let j=-6;j<=6;j++){
    const cloth=b(j%2?cream:c,j*.397,3.939,-2.7,.398,.094,1)
    updates.push((t,v)=>{cloth.scale.z=.23+1.26*v.awning;cloth.position.z=-2.994+cloth.scale.z/2;cloth.rotation.x=.15})
   }
  }else{
   b(0xffe3b3,0,5.87,-3.15,11,3.86,.22)
   for(const d of [-1,1])b(0xffe3b3,d*4,3,0,.2,7,9)
   const fan=new T.Group();scene.add(fan);fan.position.set(0,4.39,-2.65)
   for(let i=0;i<3;i++){
    const arm=new T.Group();fan.add(arm);arm.rotation.z=i*PI*2/3
    arm.add(b(c,0,.299,0,.163,.58,.065,.03))
   }
   orb(gold,0,4.39,-2.57,.124)
   updates.push((t,v)=>fan.rotation.z=v.angle)
  }
  if(!inside&&['office','clinic','school','station'].includes(kind)){
   cy(dark,-2.08,1.55,-1.259,.038,3.1)
   for(const j of [0,1])b(j?cream:tile,-1.61,2.91-j*.287,-1.259,.94,.287,.027)
  }
  if(!inside&&kind==='station'){
   orb(dark,0,4.97,-2.595,.521,.521,.106)
   orb(cream,0,4.97,-2.5,.446,.446,.055)
   b(dark,0,5.125,-2.413,.043,.31,.028)
   b(dark,.116,4.97,-2.413,.232,.043,.028)
  }
  if(!inside&&kind==='school')for(const d of [-1,1])b(cream,d*2.386,1.98,-2.38,.204,3.96,.204)
  furnishings(inside?view:kind,kit,c,inside)
 }
 const sky=scene.background.clone(),sun=scene.children.find(o=>o.isDirectionalLight)
 const wet=0x76889b
 const leaves=scene.children.filter(o=>o.userData.wind)
 scene.userData.tick=(t,u)=>{
  const v=stateAt(p,u)
  if(!inside){
   scene.background.copy(sky).lerp(new T.Color(wet),.48*v.rain)
   sun.intensity=(p.time==='night'?1:2.15)*(1-.4*v.rain)
   leaves.forEach((o,j)=>o.rotation.z=v.wind*.19*sin(3*t+j))
  }
  for(const fn of updates)fn(t,v)
 }
}
function furnishings(kind,{box:b,cylinder:cy,orb,sign,plant},c,inside){
 const x=inside?1.48:1.95,z=-1.81
 if(kind==='class'){
  sign('2 + 3 = 5',0x15634e,-1.41,2.05,-2.651,1.51,.78)
  for(const d of [-1,1]){
   b(wood,d*x,.889,z,1.112,.109,.76)
   for(const side of [-1,1])b(wood,d*x+side*.414,.425,z,.099,.85,.591)
   b(c,d*x,.506,z+.616,.672,.112,.434)
   b(c,d*x,.834,z+.798,.672,.652,.097)
   for(const side of [-1,1])b(dark,d*x+side*.246,.249,z+.616,.07,.501,.314)
  }
 }else if(['shop','books','food'].includes(kind)){
  for(const d of [-1,1])b(wood,x+d*.556,1,z,.072,2,.5)
  for(let j=0;j<3;j++){
   b(wood,x,.279+j*.6,z,1.16,.08,.51)
   for(let i=0;i<5;i++)b([tile,gold,c,cream,dark][i],x-.414+i*.205,.514+.6*j,z,.179,.39,.258,.018)
  }
  if(kind==='food'){
   b(c,-x,.565,z,1.3,1.13,.769,.064)
   sign('BUKA',tile,-x,.61,z+.413,.963,.38)
   cy(0xaac4cf,-x,1.408,z,.416,.55)
   cy(dark,-x,1.705,z,.44,.063)
   orb(wood,-x,1.775,z,.075)
  }else if(inside){b(wood,-x,.91,z,1.207,.102,.754);for(const d of [-1,1])b(wood,-x+d*.45,.454,z,.12,.899,.54)}
 }else if(kind==='living'){
  for(const d of [-1,1]){
   b(c,d*x,.42,z,1.15,.82,.92,.142);b(c,d*x,1.03,z-.33,1.15,.74,.264,.12)
   b(gold,d*x,1,z,.62,.495,.218,.091).rotation.z=.2*d
  }
 }else if(kind==='bath'){
  b(cream,x,.46,z,.78,.92,.581)
  orb(0xa2cfdd,x,1,z,.53,.199,.409);cy(dark,x,1.213,z-.22,.05,.433)
  b(0x74b6cc,-x,1.37,z,.91,2.74,.11)
 }else if(kind==='garage'){
  b(dark,x,.868,z,1.1,1.735,.586)
  for(let i=0;i<4;i++)b(tile,x,.269+i*.4,z+.302,.958,.315,.076)
  for(let i=0;i<3;i++)cy(dark,-x,.14+i*.28,z,.5,.277)
 }else if(kind==='clinic'){
  for(const d of [-1,1])b(0xc02e39,x,1.87,-2.742,d===1?.31:.92,d===1?.92:.31,.104)
  if(inside)b(cream,-x,.537,z,1.09,1.07,.821,.09)
 }else if(kind==='prayer'){
  for(let i=-2;i<=2;i++)b(c,i*.814,.012,.189,.762,.012,1.477)
 }else if(kind==='office'||kind==='station'){
  b(wood,x,.584,z,1.229,1.168,.728)
  sign(kind==='station'?'LOKET':'PIKET',c,x,.817,z+.387,1.13,.352)
 }else if(!inside)plant(-x,0,z,1.045)
}
