// Copyright 2026 Farhan Ariq Fedayeen
// SPDX-License-Identifier: Apache-2.0
import * as T from 'three'
import {atmosphere,climate} from './atmosphere.js'
let particles
import {dynamics,framing,inspect,travel,registerWorld} from './physics.js'
import {behavior,gait,reclining,umbrella,groundHeight} from './behavior.js'
import {hair,rig,limb} from './motion.js'
import {sky,subtitle,ronaSubtitle,chatBubble} from './overlay.js'
import catalog from '../references/catalog.json'
import poses from '../references/poses.json'
window.poses=poses
const {cos,sin,PI}=Math, dark=0x261e32,skin=0xffb178,blue=0x239ed2
let W=window.WIDTH||360,H=W*16/9,renderer=new T.WebGLRenderer({alpha:true,antialias:true,preserveDrawingBuffer:true}),scene=new T.Scene,cam=new T.PerspectiveCamera(32,9/16,.03,25)
renderer.setSize(W,H)
function join(parent,obj,x=0,y=0,z=0){parent.add(obj);obj.position.set(x,y,z);return obj}
const node=(...p)=>join(p[0],new T.Group,...p.slice(1))
function shape(parent,color,x,y,z,w,h,d,r){
 let g=new T.BoxGeometry(w,h,d,10,10,10),a=g.attributes.position
 let bounds=new T.Vector3(w/2-r,h/2-r,d/2-r),lo=bounds.clone().negate()
 for(let i=0;i<a.count;i++){
 let p=new T.Vector3().fromBufferAttribute(a,i),q=p.clone().clamp(lo,bounds)
 p.sub(q).normalize().multiplyScalar(r).add(q);a.setXYZ(i,p.x,p.y,p.z)}
 g.computeVertexNormals()
 let m=join(parent,new T.Mesh(g,new T.MeshStandardMaterial({color,roughness:.84})),x,y,z)
 let edge=new T.Mesh(g,new T.MeshBasicMaterial({color:0x35243a,side:T.BackSide}))
 edge.scale.set(1+.012/w,1+.012/h,1+.012/d);m.add(edge);return m
}
scene.add(new T.HemisphereLight(0xfff5ee,0xffcdba,1.68))
join(scene,new T.DirectionalLight(0xffebd0,2.23),-3,5,4)
join(scene,new T.DirectionalLight(0x9eeaff,3.45),4,2,-3)
import {stateAt} from './worldpro.js'
import {built,indoor,buildWorld} from './worlds.js'
import {street} from './market.js'
import {visuals,weatherFX,validate} from './visual.js'
import {continuity,checkContact} from './living.js'
const doc=window.story,fx=visuals(renderer,doc,W,H)
continuity(doc.shots)
if(fx){
 const rim=new T.DirectionalLight(0xffd89f,1.7)
 join(scene,rim,-3,3,-4)
}
function decorate(parent,objects=[]){
 for(const obj of objects){
  const geo={box:()=>new T.BoxGeometry(),sphere:()=>new T.SphereGeometry(.5,24,14),cone:()=>new T.ConeGeometry(.5,1,16),cylinder:()=>new T.CylinderGeometry(.5,.5,1,20)}[obj.shape]()
  const piece=join(parent,new T.Mesh(geo,new T.MeshStandardMaterial({color:obj.color,roughness:.68})),...obj.at)
  piece.userData.custom=true
  if(window.story.cinema&&obj.surface)piece.userData.surface=piece.userData.signatureSurface=obj.surface
  piece.scale.set(...obj.size);piece.rotation.set(...(obj.rotation||[0,0,0]))
 }
}
import {portrait,articulate,sample,proportions,jaw,limbs} from './character.js'
import {style as wardrobe,age,radius as headRadius,contour} from './evolution.js'
import {makeRig,performanceFace,trackEyes} from './facial.js'
function build(ch){
const dna=ch.dna
const profile=proportions(ch)
let dark=ch.hair||0x261e32,blue=ch.shirt||0x239ed2,skin=ch.skin||0xffb178
let root=node(scene),torso=node(root,0,.94,0),neck=node(torso,0,.873,0),head=node(neck,0,.42,0),arms=[]
const skull=shape(head,skin,0,0,0,.82,.82,.72,dna?headRadius(dna):fx?.218:.2)
skull.userData.body=true
if(profile){
 if(dna)contour(skull.geometry,dna);else jaw(skull.geometry,ch.anatomy)
 head.scale.set(profile.head,profile.head,1)
 if(dna){
  const h=age(dna)[1]*profile.head
  head.scale.set(h,h,1)
  head.position.y+=.37*(h-1)
 }
}
root.userData.skinColor=new T.Color(skin).getHex()
const hairGroup=node(head)
if(!dna)hair(hairGroup,ch,dark,shape)
for(let s of [-1,1]){
 shape(head,skin,s*.412,-.053,.009,.141,.193,.164,.067)
 shape(head,0xf67f56,s*.437,-.055,.074,.066,.094,.043,.021)

 let leg=node(root,s*.176,.945,0)
 if(!profile){
 shape(leg,0x343652,0,.533-.945,0,.329,.89,.407,.078)
 shape(leg,0xf07839,0,.122-.945,.039,.344,.211,.531,.085)
 shape(leg,0xfff3da,0,.049-.945,.042,.359,.096,.547,.039)
 for(let i=0;i<2;i++)shape(leg,0xfff6dc,0,.194-.945,.21+i*.048,.15,.027,.021,.01)
 }
 let arm=node(torso,s*.378,.681,0);arms.push(arm)
 shape(arm,blue,0,-.075,0,.255,.325,.415,.109)
 shape(arm,0x76e1e4,0,-.196,0,.25,.059,.402,.028)
 if(!profile){
 shape(arm,skin,0,-.367,0,.215,.345,.279,.106)
 shape(arm,skin,0,-.555,.022,.243,.25,.31,.11)
 shape(arm,skin,-s*.086,-.525,.142,.098,.126,.1,.048)
 }
}
const shirt=shape(torso,blue,0,.367,0,.714,.869,.498,.119)
shirt.userData.body=true
if(profile){
 const p=shirt.geometry.attributes.position
 for(let i=0;i<p.count;i++){
  const h=p.getY(i)/.869+.5
  p.setX(i,p.getX(i)*(profile.waist+(profile.shoulder-profile.waist)*h))
 }
 shirt.geometry.computeVertexNormals()
}else if(fx){
 const p=shirt.geometry.attributes.position
 for(let i=0;i<p.count;i++)p.setX(i,p.getX(i)*(.96+.095*p.getY(i)))
 shirt.geometry.computeVertexNormals()
}
shape(torso,0x126399,0,.751,0,.477,.127,.495,.063)
shape(torso,skin,0,.816,0,.329,.185,.341,.071)
shape(torso,0x1979ad,.17,.447,.242,.199,.178,.033,.016)
shape(torso,0xffbf4a,.17,.469,.269,.069,.069,.021,.01).rotation.z=PI/4
function canvas(w,h){let e=document.createElement('canvas');e.width=w;e.height=h;return e}
const mask=canvas(768,768),c=mask.getContext('2d'),map=new T.CanvasTexture(mask)
map.colorSpace=T.SRGBColorSpace
let patch=new T.PlaneGeometry(.702,.694,36,36),a=patch.attributes.position
const radius=dna?headRadius(dna):fx?.218:.2
for(let i=0;i<a.count;i++){
 let x=Math.max(0,Math.abs(a.getX(i))-(.41-radius)),y=Math.max(0,Math.abs(a.getY(i)-.025)-(.41-radius))
 a.setZ(i,(dna||fx?.363-radius:.163)+Math.sqrt(Math.max(0,(dna||fx?radius*radius:.04)-x*x-y*y)))}
if(dna)contour(patch,dna,-.025);else if(profile)jaw(patch,ch.anatomy,-.025)
join(head,new T.Mesh(patch,new T.MeshBasicMaterial({map,transparent:true,depthWrite:false})),0,-.025,0)
function face(id,u,still,prior,weight,voice,blinkScale,actor){
 let data=poses[id],old=poses[prior],mix=weight,v=i=>old[i]+(data[i]-old[i])*mix
 let type=mix<.5?old[3]:data[3],joy=type==='arc',wide=type==='wide',blink=blinkScale
 c.setTransform(3,0,0,3,0,0);c.clearRect(0,0,256,256)
 let cocoa='#331f2b'
 function oval(x,y,w,h,col){c.fillStyle=col;c.beginPath();c.ellipse(x,y,w,h,0,0,2*PI);c.fill()}
 function stroke(w,...p){c.lineWidth=w;c.lineJoin=c.lineCap='round';c.strokeStyle=cocoa;c.beginPath();c.moveTo(...p.shift());for(let x of p)x.length===4?c.quadraticCurveTo(...x):c.lineTo(...x);c.stroke()}
 for(let s of [-1,1]){
 let x=128+s*57,y=119,by=74+v(5)*1.8+s*v(7)*1.6,b=-v(6)*s
 let blush=c.createRadialGradient(x+s*16,154,0,x+s*16,154,28);blush.addColorStop(0,joy?'#fe6953bd':'#f964505c');blush.addColorStop(1,'#f6693800');oval(x+s*16,154,28,18,blush)
 stroke(6,[x-19,by+b],[x,by-6,x+19,by-b])
 if(joy||type==='closed')stroke(5,[x-17,y+3],[x,y+(joy?-22:17),x+17,y+3])
 else if(type==='squeeze')stroke(5,[x+s*15,y-12],[x-s*13,y],[x+s*15,y+12])
 else{
 let h=(wide?26:type==='half'?9:20)*blink,w=wide?21:15
 c.save();oval(x,y,w+1,h+1,cocoa);oval(x,y,w,h,'#fffaf1');c.clip()
 let px=x+v(4)+s*(-1)+(actor.lookAt==='left'?-4:actor.lookAt==='right'?4:0),py=y+(['write','readWA','readPhone','replyWA'].includes(actor.action)?6:0)+(type==='down'?7:type==='up'?-7:0)
 oval(px,py,wide?6:10,wide?9:16,cocoa);oval(px+3,py-6,3.1,3.1,'white');if(fx)oval(px-3,py+5,2,2,'#ffe6bf');c.restore()
 if(type==='half')stroke(5,[x-17,y-8],[x+17,y-8])
 }}
 let w=v(8),b=v(10),k=v(11),h=v(9),y=183
 if(!still&&[0,13,15,19,22].includes(id))h*=.81+.19*cos(u*6*PI)
 h+=voice;if(h<2)stroke(4,[128-w,y-b+k],[128,y+b,128+w,y-b-k])
 else{
 c.save();c.beginPath();c.moveTo(128-w,y-b+k);c.quadraticCurveTo(128,y+b-h*.69,128+w,y-b-k);c.quadraticCurveTo(128,y+b+h*1.76,128-w,y-b+k);c.fillStyle='#5d2431';c.fill();c.clip()
 oval(128,y+h*.87,w*.86,h*.47,'#ff7979');if(w>=18&&h>8)oval(128,y-h*.38,w,7,'#fff8e8');c.restore()}
 map.needsUpdate=true
}
decorate(head,ch.accessories)
if(ch.style==='bun')shape(hairGroup,dark,0,.495,-.22,.469,.403,.452,.19)
if(fx){
 hairGroup.traverse(o=>{if(o.isMesh)o.userData.surface='hair'})
 for(const side of [-1,1]){
  const i=side===1?1:0
  shape(head,0xffc18b,side*.448,-.09,.081,.047,.062,.027,.012)
  if(!profile)for(let j=-1;j<=1;j++)shape(arms[i],skin,j*.062,-.611,.143,.061,.103,.054,.026)
  if(!profile)shape(root.children[i+1],0xffd27c,side*.167,-.826,.05,.017,.039,.204,.008).rotation.x=-.24
  shape(torso,blue,side*.196,.083,.238,.206,.036,.026,.012).rotation.z=.18*side
 }
}
let grip=node(arms[1],0,-.55,.217)
const props={star:node(grip),book:node(grip),gift:node(grip),ball:node(grip)}
for(const prop of Object.values(props))prop.userData.eyeTarget=true
let star=new T.Shape()
for(let i=0;i<10;i++){
 let r=i%2?.117:.239,theta=PI*.5+i*PI/5
 star[i?'lineTo':'moveTo'](r*cos(theta),r*sin(theta))}
star.closePath()
join(props.star,new T.Mesh(new T.ExtrudeGeometry(star,{depth:.066,bevelThickness:.014,bevelSize:.018,bevelSegments:3}),new T.MeshStandardMaterial({color:0xffbb21,emissive:0xff8800,emissiveIntensity:.55,metalness:.19,roughness:.31})))
shape(props.book,0xc94a3d,0,0,0,.33,.43,.12,.024)
shape(props.book,0xffefbe,0,.065,.061,.23,.063,.009,.003)
shape(props.gift,0xce3955,0,0,.04,.36,.34,.34,.035)
shape(props.gift,0xffda55,0,0,.04,.067,.356,.36,.02)
join(props.ball,new T.Mesh(new T.SphereGeometry(.202,28,16),new T.MeshStandardMaterial({color:0xfc7333})),0,0,.07)
let legs=root.children.slice(1,3)
if(dna)wardrobe(ch,head,hairGroup,torso,arms,shape,hair)
const flex=profile&&limbs({ch,node,box:shape,arms,legs,skin})
const animate=behavior({root,torso,head,neck,arms,legs,blue,skin,box:shape,node,hairGroup,limb})
const perform=rig({root,torso,arms,legs,blue,skin,ch,box:shape,node})
const solve=dynamics({ch,root,torso,neck,arms,legs,hairGroup,blue,skin,box:shape,node})
let deform,drawFace
return {root,head,finish(partner){drawFace?.(partner)},pose(a,s,u,t,i,voice){
 let k=a.pose-1,twice=s.actors.length===2,side=twice?1-i*2:0
 const style=gait(a),rain=s.weather==='rain'
 let moving=!!style||['run','walk'].includes(a.action),run=a.action==='run',wave=a.action==='wave',jump=a.action==='jump'?4*u*(1-u):0
 let cycle=sin(t*(style?.[0]??(run?(rain?15:13):7))+i+(a.action==='interval'?1.9*sin(t*3):0)),breathe=sin(t*4+i)
 let expression=(a.facial||profile||a.expression||ch.iris||doc.speech)&&sample(a,u,t,i)
 const cue=doc.speech?.[Math.round(t*30)]
 drawFace=null
 if(a.facial){
  expression=performanceFace(expression,a,s,t,i,doc.speech,articulate)
  deform??=makeRig(skull.geometry,patch)
  deform(expression)
 }else{
  if(deform){deform(null);deform=null}
  if(doc.speech)expression=articulate(expression,cue,a.name)
 }
 if(doc.speech){
  if(window.visualQA&&(!Number.isFinite(expression.jaw)||((cue?.speaker!==a.name||!cue.energy||cue.shape==='MBP')&&expression.jaw!==0)))throw Error('Lip-sync tidak valid')
 }
 if(a.facial){
  drawFace=partner=>{
   trackEyes(expression,a.facial,head,partner,cam,a,root)
   if(window.visualQA&&!Object.values(expression).every(Number.isFinite))throw Error('Rig wajah tidak valid')
   portrait(c,expression,voice,t,ch.iris)
   map.needsUpdate=true
  }
 }else if(expression){
  portrait(c,expression,voice,t,ch.iris)
  map.needsUpdate=true
 }else face(k,u,true,k,1,voice,1-.958*Math.exp(-Math.pow(((t+i*.68)%2.46-.64)/.052,2)),a)
 root.position.set(-side*.72+(!twice&&moving?.49*(u-.5):0),jump*.46+(moving?(style?.[3]??.056)*Math.abs(cycle):0),moving?.64*(u-.5):0)
 root.rotation.y=umbrella(a,s)?-.34:side*.31+(moving&&!twice?(style||rain)?.69:.37:.043*breathe)
 neck.rotation.set((a.action==='nod'?.163*sin(4*PI*u):.035*breathe),side*.135+.044*cos(t*4),(expression?.tilt??poses[k][12])+.041*breathe)
 torso.position.z=0;torso.position.y=.94+.012*breathe;torso.rotation.x=style?.[2]??(run?(rain?.254:.164):-jump*.158)
 arms.forEach((arm,n)=>{
 let sign=n*2-1
 legs[n].rotation.x=sign*(moving?cycle*(style?.[1]??(run?.73:.45)):jump*.46)
 arm.rotation.set(-.122-legs[n].rotation.x,0,sign*(.152+jump*.41+.045*breathe))
 if((side===1?0:1)===n&&wave)arm.rotation.z=sign*(2.48+.31*sin(t*10))
 if(n===1&&a.action==='think')arm.rotation.set(-2.12,0,-.63)
 if(n===1&&a.prop!=='none'&&!(wave&&side!==1))arm.rotation.x=-1.28})
 for(let [key,o] of Object.entries(props))o.visible=key===a.prop
 const outside=a.view==='exterior'||(['car','bus','angkot'].includes(a.vehicle)&&a.view!=='window'&&!s.caption&&a.action!=='talk'&&!doc.subtitles?.some(c=>c.start<s.end&&c.end>s.start))
 torso.visible=!outside
 perform((s.motion&&!a.vehicle)||['readPhone','readWA','replyWA','call'].includes(a.action)?{...a,prop:'none'}:a,t,outside,s.motion&&!s.advanced?travel(s,u,root.scale.x)/root.scale.x:undefined)
 animate(s.motion?{...a,umbrella:false}:a,s,t,u,side,doc.speech?(cue?.energy?cue.speaker:null):s.speaker)
 if(umbrella(a,s)&&!twice)root.position.x=(.395+.22*(u-.5))*root.scale.x
 if(a.vehicle){
  root.rotation.y=(outside||['motorcycle','bicycle'].includes(a.vehicle)) ? .73 : .328
  neck.rotation.y-=.22
 }
 if(flex?.(a,s,u,t,cycle,i)){
  root.position.y=groundHeight(s.world)-.068*root.scale.y
 }
 solve(a,s,u,t,i)
 if(dna&&a.turn){
  root.rotation.y=a.turn==='spin'?2*PI*u:a.turn==='side'?PI/2:0
  neck.rotation.y=0
 }
 grip.quaternion.copy(arms[1].quaternion).invert()
}}
}
const cast=new Map(Object.entries(doc.characters).map(([n,ch])=>[n,build(ch)]))
const screen=document.createElement('canvas');screen.width=W;screen.height=H
const advancedCast=Object.values(doc.characters).some(ch=>ch.anatomy||ch.iris)||doc.shots.some(s=>s.actors.some(a=>a.expression))
const ctx=screen.getContext('2d',advancedCast?{willReadFrequently:true}:undefined),back=screen.cloneNode(),bg=back.getContext('2d')
document.body.append(screen)
function scenery(s){
 let world=new T.Scene(),type=s.world
 decorate(world,s.set)
 if(built(s)){buildWorld(world,s,fx?.level);return world}
 if(type==='market'){street(world);return world}
 let beach=type==='beach',park=type==='park',room=type==='classroom'
 world.background=new T.Color(s.tint|| (beach?0x81dafa:park?0x9adbee:room?0xffdcaa:0x478995))
 world.fog=new T.FogExp2(0xffefd3,.041)
 world.add(new T.HemisphereLight(0xffffff,0xffd8bc,1.68));join(world,new T.DirectionalLight(0xffeccb,2.23),-4,6,4)
 function box(x,y,z,w,h,d,k){return join(world,new T.Mesh(new T.BoxGeometry(w,h,d),new T.MeshStandardMaterial({color:k})),x,y,z)}
 function orb(x,y,z,r,k){return join(world,new T.Mesh(new T.IcosahedronGeometry(r,1),new T.MeshStandardMaterial({color:k,flatShading:true})),x,y,z)}
 box(0,-.14,0,40,.28,38,park?0x78aa60:beach?0xefbf77:room?0xd79766:0x4c9397)
 if(['street','village','mountains'].includes(type)){
  world.background=new T.Color(0x96dafa)
  box(0,0,0,40,.02,38,0x749b52)
  box(0,.02,0,32,.02,3.8,0x565d6b)
  for(let i=-7;i<=7;i++){
   box(i*1.6,.035,.94,.81,.01,.062,0xffedb7)
   orb(i*2.3,1,-11,3.52,0x367775).scale.y=1.2+.47*cos(i*5)
   if(type==='mountains')continue
   const x=i*2.73,h=type==='street'?3.9+sin(i):1.82
   box(x,h/2,-4,2.53,h,2,[0xf5ac68,0x60a1af,0xedcf96][(i+9)%3])
   if(type==='village')join(world,new T.Mesh(new T.ConeGeometry(2,.94,4),new T.MeshStandardMaterial({color:0xb94936})),x,h+.47,-4).rotation.y=PI/4
   for(let j=.8;j<h;j+=1.13)for(const d of [-1,1])box(x+d*.69,j,-2.986,.64,.71,.04,s.time==='night'?0xffd879:0x34637a)
  }
 }else if(room){
 box(0,3,-4,24,6,.4,0xeed598);box(0,2.29,-3.69,5,2.59,.1,0x97512c);box(0,2.29,-3.59,4.81,2.42,.1,0x16605d)
 for(let i=-2;i<=2;i++){box(i*1.38,.91,-2,1.24,.13,.72,0xb27040);for(let d of [-1,1])box(i*1.38+d*.47,.44,-2,.085,.89,.09,0x3d3947)}
 for(let i=-1;i<=1;i++)box(i*.37,1.16,-3.47,.24,.047,.08,0xffffff)
 }else if(park||beach){
 for(let i=-3;i<=3;i++)orb(i*2.63,4.73+.62*sin(i*3.1+2),-8,1.12,0xfff7e4).scale.set(1.32,.38,.65)
 if(park){
 box(0,.01,0,2.23,.021,24,0xe1bc89)
 for(let i=0;i<16;i++){let x=(i%2?1:-1)*(2.1+.63*sin(i)),z=-1.8-i*.75
 box(x,1.24,z,.29,2.48,.29,0x925532)
 for(let j=0;j<3;j++)orb(x+.41*cos(j*3),2.58+j*.52,z,.94,[0x26785d,0x49a950,0x89c549][j])
 for(let j=0;j<5;j++)orb((i%2?1:-1)*(1.16+.18*j),.114,z+j*.21,.12,j%2?0xffc731:0xff7858)}
 }else{
 box(0,.08,-10,40,.2,14,0x2598bd)
 for(let i=0;i<8;i++)box(2*sin(i*2),.19,-3.24-i*.64,2.14,.02,.15,0xc2f4e9)
 orb(1.48,3.7,-8,.72,0xffdf68)
 for(let i of [-1,1]){box(i*2,1.65,-3,.22,3.3,.22,0xbd743a).rotation.z=i*.11
 for(let j=-2;j<=2;j++)orb(i*1.82+j*.46,3.32-.13*j*j,-3,.8,0x27895d).scale.set(.88,.25,.52)}
 }
 }else if(!s.set?.length)for(let i=-5;i<=5;i++)box(i*.88,1.2,-4,.78,2+.73*cos(i*3),.4,i%2?0x287e84:0x5da9a5)
 return world
}
import {direct,resetLens,prepareCamera} from './director.js'
let current,world
import {typography} from './typography.js'
import {editor} from './edit.js'
const edit=doc.shots.some(s=>s.transition||s.letterbox)?editor(screen):null
window.frame=(f,audit=false,probe=false,raw=false)=>{
 let s=doc.shots.find(a=>f<a.end),t=f/30,u=(f-s.start)/Math.max(1,s.end-s.start-1),q=(1-cos(PI*u))/2
 if(edit&&!audit&&!raw)edit.prepare(s,f,i=>window.frame(i,false,false,true))
 let pair=s.actors.length>1,mode=s.camera,close=mode==='close'&&!pair
 let z=pair?10.32:7.21,y=1.39
 if(mode==='push')z+=.9*(1-q)
 if(mode==='pull')z+=1.1*q
 if(close){z=3.96-.27*q;y=2.065}
 let angle=mode==='arc'?.58*(q-.5):0
 const actor=s.actors[0],vehicle=actor?.vehicle
 if(close&&doc.characters[actor?.name]?.anatomy)z+=.62
 const scale=doc.characters[actor?.name]?.dna?age(doc.characters[actor.name].dna)[0]:catalog.family[doc.characters[actor?.name]?.role]?.[3]||1
 if(vehicle){
  const light=['bicycle','motorcycle'].includes(vehicle)
  if(!light)angle*=.32
  z=(light?9:vehicle==='bus'?18:15)*scale+(mode==='push'?1-q:mode==='pull'?q:0);y=1.52*scale
 }else if(s.actors.some(a=>umbrella(a,s))){
  z=pair?13:9.2*scale;y=1.81*(pair?1:scale)
 }else if(!pair){z*=scale;y*=scale}
 if(s.actors.some(a=>['raise','point','write','readWA','replyWA'].includes(a.action))){
  z=Math.max(z,pair?13:8.88*scale);y=pair?1.39:1.39*scale
 }
 const custom=built(s)||!!s.lens
 if(custom&&!s.motion&&!vehicle&&!close){
  z=Math.max(z,s.builder?.overview||!actor?14.5:indoor(s)?10.1:11.9)+(mode==='push'?.9*(1-q):mode==='pull'?1.1*q:0)
  y=indoor(s)?1.74:2.03
  if(s.siteState&&!actor&&!indoor(s)){
   z+=3.5*(s.siteState.floors-1)
   y=2.18+1.05*(s.siteState.floors-1)
  }
 }
 const rest=reclining(actor),floor=groundHeight(s.world)
 if(rest)angle=0
 function bedCamera(){
  cam.position.set(.53*scale,floor+7.14*scale,3.53*scale)
  cam.lookAt(0,floor+.32*scale,.21*scale);cam.updateMatrixWorld()
 }
 function placeCamera(){
  if(s.lens)return
  cam.position.set(z*sin(angle),y+(custom?1.17:.28)+(mode==='crane'?1.75*q:0),z*cos(angle));cam.lookAt(0,y,0);cam.updateMatrixWorld()
  if(rest)bedCamera()
  if(s.motion)framing(cam,s,u,scale)
 }
 resetLens(cam)
 function poseActor(a,i){
  const model=cast.get(a.name)
  const voice=doc.speech?0:s.speaker===a.name?(doc.levels?doc.levels[f]*14:(s.caption||['talk','chat','call'].includes(a.action)?9*Math.abs(sin(14*t)):0)):0
  model.pose(a,s,u,t,i,voice)
 }
 if(s.lens){
  if(!probe)prepareCamera(s,i=>window.frame(i,true,true))
  for(const a of s.actors)cast.get(a.name).root.visible=true
  s.actors.forEach(poseActor)
  const view=direct(cam,s,cast,u)
  if(probe)return true
  if(audit){
   window.directorReport??={}
   window.directorReport[f]=view
  }
 }
 if(custom||s.motion)placeCamera()
 if(current!==s){
 if(world)world.traverse(o=>{o.shadow?.dispose();if(!o.material?.map?.userData.shared)o.material?.map?.dispose();o.geometry?.dispose();o.material?.dispose()})
 world=scenery(s);current=s;fx?.prepare(world,s)
 if(s.motion)registerWorld(s,world)}
 world.userData.tick?.(t,u)
 if(!audit&&fx?.cinema){
  ctx.setTransform(W/1080,0,0,W/1080,0,0)
  placeCamera()
 }else if(!audit){
 if(s.motion||custom){
 bg.shot=null
 if(fx)fx.background(world,cam,s,t);else renderer.render(world,cam)
 if(s.lens&&['medium','close'].includes(s.lens.size)){
  bg.filter='none';bg.drawImage(renderer.domElement,0,0)
  bg.filter='blur('+W*(s.lens.size==='close'?.019:.009)+'px)'
  bg.drawImage(renderer.domElement,-W*.03,-H*.03,W*1.06,H*1.06)
  bg.filter='none'
 }else{bg.filter='none';bg.drawImage(renderer.domElement,0,0)}
 }else if(bg.shot!==s){
 bg.shot=s
 cam.position.set(0,1.93,pair?9:6);cam.lookAt(0,1.48,0)
 if(rest)bedCamera()
 if(fx)fx.background(world,cam,s,t);else renderer.render(world,cam)
 if(rest){bg.filter='none';bg.drawImage(renderer.domElement,0,0)}
 else{bg.filter='blur('+W*(close?.008:.0028)+'px)';bg.drawImage(renderer.domElement,-10,-10,W+20,H+20)}
 }
 let darken=s.tint||'#18485e'
 ctx.setTransform(W/1080,0,0,W/1080,0,0)
 let zoom=mode==='pull'?1-q:q
 if(rest||s.motion||custom)ctx.drawImage(back,0,0,1080,1920)
 else ctx.drawImage(back,-40-24*zoom+angle*99,-44-39*zoom,1160+48*zoom,2008+78*zoom)
 if(!indoor(s)&&s.weather==='fog'){ctx.fillStyle='#d8e5ec66';ctx.fillRect(0,0,1080,1920)}
 if(s.tint){ctx.fillStyle=darken+'38';ctx.fillRect(0,0,1080,1920)}
 placeCamera()
 }
 const bodies=[]
 cast.forEach(o=>o.root.visible=false)
 for(let [i,a] of s.actors.entries()){
 let model=cast.get(a.name);model.root.visible=true
 if(!s.lens)poseActor(a,i)
 else if(['close','medium'].includes(s.lens.size)&&s.lens.target!==a.name){
  model.root.visible=false;continue
 }
 if(s.motion){
  const parts=inspect(model.root,cam,s)
  for(const l of parts)for(const r of bodies)if(l.clone().expandByScalar(-.039).intersectsBox(r))throw Error('Collision: dua karakter')
  bodies.push(...parts)
 }
 if(audit&&doc.characters[a.name].anatomy&&!s.motion&&!a.vehicle&&!s.live?.route&&a.prop==='none'&&['idle','wave','walk','run'].includes(a.action)){
  const feet=[]
  model.root.updateMatrixWorld(true)
  model.root.traverseVisible(o=>{
   if(o.userData.outsole)feet.push(new T.Box3().setFromObject(o,true).min.y)
  })
  if(feet.length!==2||Math.abs(Math.min(...feet)-floor)>.036)throw Error('Kontak telapak kaki tidak valid')
 }
 if(audit&&s.live)checkContact(world,model.root,s.live)
 if(audit||fx?.cinema)continue
 if(rest){
  // Project both contact shadows with exactly the same camera as the floor.
  for(const h of [0,.305]){
   ctx.save();ctx.beginPath()
   for(const [x,z] of [[-1,-1],[1,-1],[1,1],[-1,1]]){
    const p=new T.Vector3(x*(h?.31:.701)*scale,floor+h*scale,z*(h?1.32:1.63)*scale).project(cam)
    ctx.lineTo((1+p.x)*540,(1-p.y)*960)
   }
   ctx.closePath()
   if(advancedCast){
    // Fixed kernel avoids browser-specific shadow blur caching on random seeks.
    ctx.fillStyle='#2015290c'
    for(let j=0;j<24;j++){
     const r=39*Math.sqrt((j+.5)/24)
     ctx.save();ctx.translate(17+r*cos(j*2.4),13+r*sin(j*2.4));ctx.fill();ctx.restore()
    }
   }else{
    ctx.shadowBlur=W*.034;ctx.shadowOffsetX=W*.019;ctx.shadowOffsetY=W*.014
    ctx.shadowColor='#201529da'
   }
   ctx.fillStyle='#22173299';ctx.fill();ctx.restore()
  }
  continue
 }
 if((s.motion||fx)&&!s.live?.route)model.root.traverseVisible(o=>{
  if(!o.userData.wheel&&(!o.userData.sole||vehicle))return
  const pos=o.getWorldPosition(new T.Vector3())
  const alpha=o.userData.wheel?.74:Math.max(0,.67-(pos.y-floor-.075)*2.6)
  pos.y=floor;pos.project(cam)
  ctx.save();ctx.translate((1+pos.x)*540,(1-pos.y)*960)
  ctx.scale(vehicle?.73:1,.29)
  const contact=ctx.createRadialGradient(0,0,0,0,0,105)
  contact.addColorStop(0,'rgba(32,19,35,'+alpha+')');contact.addColorStop(1,'rgba(32,19,35,0)')
  ctx.fillStyle=contact;ctx.fillRect(-105,-105,210,210);ctx.restore()
 })
 let p=new T.Vector3(model.root.position.x,s.live?.route?model.root.position.y:s.motion?floor:0,model.root.position.z).project(cam)
 ctx.save();ctx.translate((1+p.x)*540,(1-p.y)*960);ctx.scale(pair?.72:1,.145)
 let grad=ctx.createRadialGradient(0,0,0,0,0,252);grad.addColorStop(0,'#221b2f99');grad.addColorStop(1,'#221b2f00');ctx.fillStyle=grad;ctx.fillRect(-252,-252,504,504);ctx.restore()}
 for(const [i,a] of s.actors.entries())if(a.facial&&cast.get(a.name).root.visible)
  cast.get(a.name).finish(cast.get(s.actors[1-i]?.name)?.head)
 if(audit)return true
 if(fx){
  fx.actors(scene,s)
  if(!s.atmosphere&&!s.siteState&&!fx.cinema)weatherFX(ctx,s,t,back)
  if(window.visualQA)validate(scene,world,cam,s)
 }
 const air=s.atmosphere&&climate(s,indoor(s),s.siteState&&stateAt(s.siteState,u))
 const layer=air&&(particles??=atmosphere())(air,t,floor)
 if(layer)scene.add(layer)
 try{
  if(fx?.cinema)fx.cinema.render(world,scene,cam,s,t)
  else renderer.render(scene,cam)
 }finally{if(layer)scene.remove(layer)}
 if(fx&&!fx.cinema&&s.weather==='rain'&&['city','highway','street'].includes(s.world)){
  const p=new T.Vector3(0,floor,0).project(cam)
  ctx.save();ctx.globalAlpha=.21;ctx.translate(0,(1-p.y)*1920);ctx.scale(1,-1)
  ctx.drawImage(renderer.domElement,0,0,1080,1920);ctx.restore()
 }
 ctx.drawImage(renderer.domElement,0,0,1080,1920)
 if(fx?.cinema&&s.tint){ctx.fillStyle=s.tint+'38';ctx.fillRect(0,0,1080,1920)}
 let g=ctx.createRadialGradient(540,950,445,540,950,1120);g.addColorStop(0,'#28132a00');g.addColorStop(1,'#21123655');ctx.fillStyle=g;ctx.fillRect(0,0,1080,1920)
 if(air){
  sky(ctx,indoor(s)||s.weather==='rain'?{...s,weather:'clear'}:s,t,fx)
  if(air.rain){ctx.save();ctx.globalAlpha=air.rain;ctx.fillStyle='#29456444';ctx.fillRect(0,0,1080,1920);ctx.restore()}
 }else if(s.siteState&&!indoor(s)){
  const v=stateAt(s.siteState,u)
  sky(ctx,{...s,weather:['rain','clear'].includes(s.weather)?'clear':s.weather},t,fx)
  if(v.rain>0){
   ctx.save();ctx.globalAlpha=v.rain
   ctx.fillStyle='#29456444';ctx.fillRect(0,0,1080,1920)
   ctx.strokeStyle='#e4f6ffad';ctx.lineWidth=2;ctx.beginPath()
   for(let i=0;i<220*v.rain;i++){
    const y=(i*743+t*1260+i*i)%1980-30
    const x=(i*317+2000+v.wind*y*.28)%1080
    ctx.moveTo(x,y);ctx.lineTo(x+7*v.wind,y+25)
   }
   ctx.stroke();ctx.restore()
  }
 }else sky(ctx,indoor(s)?{...s,weather:"clear"}:s,t,fx)
 if(raw)return
 edit?.draw(ctx,s,f)
 chatBubble(ctx,s.actors.find(a=>['readWA','replyWA'].includes(a.action)),u)
 const cue=doc.subtitles?.find(c=>c.start<=f&&f<c.end)
 const caption=doc.subtitles?cue?.text:s.caption
 if(s.typography)typography(ctx,doc,s,f)
 else if(caption&&doc.subtitleStyle==='rona')ronaSubtitle(ctx,caption,doc.subtitleSpeaker||cue?.speaker||s.speaker)
 else if(caption&&doc.subtitleStyle==='telolet')subtitle(ctx,caption)
 else if(caption){
 ctx.font='bold 53px sans-serif';ctx.textAlign='center'
 let lines=['']
 for(let word of caption.split(/\s+/)){let line=(lines.at(-1)+' '+word).trim();if(lines.at(-1)&&ctx.measureText(line).width>907)lines.push(word);else lines[lines.length-1]=line}
 let top=1853-lines.length*67
 ctx.fillStyle='#132038e3';ctx.beginPath();ctx.roundRect(53,top-25,974,lines.length*67+42,39);ctx.fill()
 ctx.fillStyle='#fff7d7';lines.forEach((l,i)=>ctx.fillText(l,540,top+46+i*67,914))}
 if(s.demoLabel){
 const idx=doc.shots.indexOf(s)
 ctx.save()
 ctx.fillStyle='#112233ee';ctx.beginPath();ctx.roundRect(64,1662,952,159,39);ctx.fill()
 ctx.font='bold 49px sans-serif';ctx.textAlign='left'
 ctx.fillStyle='#ffcc71';ctx.fillText(String(idx+1).padStart(2,'0'),111,1754)
 ctx.fillStyle='#fffaf2';ctx.fillText(s.demoLabel,235,1754,728)
 for(let n=0;n<doc.shots.length;n++){
  const pitch=854/doc.shots.length,x=113+pitch*n
  ctx.fillStyle=n<idx?'#ffc763':'#ffffff44';ctx.fillRect(x,1785,pitch*53/61,7)
  if(n===idx){ctx.fillStyle='#ffc763';ctx.fillRect(x,1785,pitch*53/61*u,7)}
 }
 ctx.restore()
 }
 if(renderer.getContext().getError()!==0)throw Error('WebGL')
 return screen.toDataURL('image/jpeg',.96).split(',')[1]
}
