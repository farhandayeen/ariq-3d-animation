// Copyright 2026 Farhan Ariq Fedayeen • Apache-2.0
import poses from '../references/poses.json'
import extra from '../references/facial.json'
import emotions from '../references/emotions.json'
const {sin,cos,PI,exp}=Math
const clamp=(a,l=0,r=1)=>Math.max(l,Math.min(r,a))
const lerp=(a,b,p)=>a+(b-a)*p
function features(p){
 const type=p[3]
 return {eye:({wide:1.27,half:.48,arc:0,closed:0,squeeze:0})[type]??1,
  arc:type==='arc'?1:-1,squeeze:+(type==='squeeze'),gaze:p[4],vertical:type==='up'?-7:type==='down'?7:0,
  brow:p[5],slope:p[6],asym:p[7],width:p[8],jaw:p[9],smile:p[10],skew:p[11],tilt:p[12],
  cheek:type==='arc'?.78:.29,tear:0,spark:0,sweat:0,wink:0}
}
const presets=poses.map(features)
const moods=Object.fromEntries(Object.entries({...emotions,...extra}).map(([name,{base,...fields}])=>[name,{...presets[base-1],...fields}]))
function blend(a,b,t){
 const result={}
 for(const k in a)result[k]=lerp(a[k],b[k],t)
 return result
}
export function sample(actor,u,t,index){
 const keys=actor.expression||[]
 const base=presets[actor.pose-1]
 let state=base,start=0
 for(const key of keys){
  const primary=moods[key.emotion]||presets[key.emotion-1]
  const mix=key.secondary?blend(primary,moods[key.secondary],key.blend??.5):primary
  const next=blend(moods.Netral,mix,key.intensity??1)
  if(u<key.at){
   const p=(u-start)/(key.at-start)
   state=blend(state,next,p*p*(3-2*p));break
  }
  state=next;start=key.at
 }
 const phase=t+index*.79
 const blink=1-exp(-Math.pow(((phase%3.11)-1.17)/.057,2))
 const target=actor.lookAt
 const near=['readWA','replyWA','write','readPhone'].includes(actor.action)
 return {...state,blink,gaze:clamp(state.gaze+(target==='left'?-7:target==='right'?7:0)+.85*sin(phase*4),-9,9),
 vertical:clamp(state.vertical+(near||target==='down'?7:target==='up'?-7:0),-9,9)}
}
export function portrait(c,f,voice,t,iris){
 c.setTransform(3,0,0,3,0,0);c.clearRect(0,0,256,256)
 const brown='#39202b'
 function oval(x,y,w,h,color){
  c.fillStyle=color;c.beginPath();c.ellipse(x,y,w,h,0,0,2*PI);c.fill()
 }
 function line(x,y,a,b,u,v,w,color=brown){
  c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(a,b,u,v)
  c.lineWidth=w;c.strokeStyle=color;c.lineCap='round';c.stroke()
 }
 function drop(x,y,size){
  c.save();c.globalAlpha=size
  oval(x,y,6,9,'#77cce9');oval(x-2,y-3,2,3,'#efffff');c.restore()
 }
 for(const d of [-1,1]){
  const x=128+d*56,y=119
  const h=22*f.eye*f.blink*(d===1?1-f.wink:1)
  const by=76+f.brow*1.65+d*f.asym*1.45,rise=-d*f.slope
  const blush=c.createRadialGradient(x+12*d,154,0,x+12*d,154,34)
  blush.addColorStop(0,'rgba(250,73,64,'+f.cheek+')');blush.addColorStop(1,'#f2694c00')
  oval(x+12*d,154,34,21,blush)
  line(x-21,by+rise,x,by-8,x+21,by-rise,6)
  if(h<2){
   if(f.squeeze>.5){
    for(const sign of [-1,1])line(x+d*18,y+sign*13,x,y+sign*7,x-d*13,y,5)
   }else line(x-19,y+3,x,y-19*(d===1&&f.wink>.5?1:f.arc),x+19,y+3,5)
  }else{
   const w=20+5*(f.eye-1)
   oval(x,y,w+1,h+1,brown);oval(x,y,w,h,'#fffaf2')
   c.save();c.clip()
   const px=x+f.gaze-d*1.6,py=y+f.vertical
   const r=14-12*Math.max(0,f.eye-1)
   oval(px,py,r,r*1.27,iris||'#80452f');oval(px,py-2,r*.71,r*.99,'#281927')
   oval(px-4,py-8,4+f.spark,4+f.spark,'white');oval(px+5,py+5,2.4,2.4,'#ffefcb')
   c.restore()
   line(x-w,y,x,y-h*1.96,x+w,y,2.4)
  }
  if(f.tear>.001)drop(x+d*12,133+23*f.tear+5*sin(4*t+d),f.tear)
 }
 if(f.sweat>.001)drop(234,86+11*sin(3*t),f.sweat)
 line(122,151,128,155,134,151,3,'#b460487a')
 const w=f.width+.16*voice,h=clamp(f.jaw+voice,0,43),b=f.smile,k=f.skew,y=183
 if(h<=2)line(128-w,y-b+k,128,y+b,128+w,y-b-k,4.5)
 else{
  c.save();c.beginPath();c.moveTo(128-w,y-b+k)
  c.quadraticCurveTo(128,y+b-h*.84,128+w,y-b-k)
  c.quadraticCurveTo(128,y+b+h*1.69,128-w,y-b+k)
  c.fillStyle='#552036';c.fill();c.clip()
  oval(128,y+h*.79,w*.88,h*.47,'#ff7984')
  if(w>17)oval(128,y-h*.46,w*1.27,10,'#fff9e8')
  c.restore()
 }
}

// The face decal and skull use the same jaw contour in head-local coordinates.
export function jaw(geo,profile,offset=0){
 const pos=geo.attributes.position
 const amount={soft:.072,balanced:.129,athletic:.09}[profile]
 for(let i=0;i<pos.count;i++){
  const p=clamp((-pos.getY(i)-offset-.04)/.37)
  pos.setX(i,pos.getX(i)*(1-amount*p*p))
 }
 geo.computeVertexNormals()
}
export function proportions(ch){
 return {soft:{head:1.065,waist:1,shoulder:.985},balanced:{head:1,waist:.87,shoulder:1.01},
  athletic:{head:.963,waist:.89,shoulder:1.107}}[ch.anatomy]
}
import {age,digits} from './evolution.js'
export function limbs({ch={},node,box,arms,legs,skin}){
 const dna=ch.dna,o=dna?.outfit
 const pants=o?.top==='schoolUniform'?0xa32339:0x343652
 const shoes=o?{sneakers:0x296aa9,school:0x212335,boots:0x88522d}[o.shoes]:0xf07839
 const pairs=arms.map((arm,i)=>{
  const d=i?1:-1,leg=legs[i]
  const elbow=node(arm,0,-.293,0),palm=node(elbow,0,-.208,0)
  if(dna){
   arm.scale.x=leg.scale.x=age(dna)[2]
   if(i===0&&dna.gear.includes('watch')){
    box(elbow,0x282439,0,-.158,0,.224,.062,.244,.029)
    box(elbow,0x59d6ca,0,-.157,.13,.085,.082,.024,.011)
   }
  }
  const sleeve=o?.top==='sweater'?ch.shirt:skin
  box(arm,sleeve,0,-.253,0,.204,.216,.236,.096)
  box(elbow,sleeve,0,-.097,0,.202,.289,.228,.098)
  box(palm,skin,0,-.048,.012,.219,.18,.213,.073)
  const curl=dna&&digits(palm,box,node,skin,d)
  if(!dna)box(palm,skin,-d*.091,-.066,.092,.082,.123,.092,.041).rotation.z=-d*.31
  const fingers=dna?[]:Array.from({length:4},(_,j)=>{
   const joint=node(palm,(j-1.5)*.049,-.106,.021)
   const length=[.096,.113,.105,.084][j]
   box(joint,skin,0,-length/2,0,.047,length,.085,.023)
   return joint
  })
  const knee=node(leg,0,-.425,0),ankle=node(knee,0,-.401,0)
  box(leg,pants,0,-.199,0,.325,.535,.405,.099)
  box(knee,o?.bottom==='shorts'?skin:pants,0,-.18,0,.304,.51,.36,.092)
  box(knee,0x40435f,0,-.334,0,.313,.074,.37,.033)
  if(o?.shoes==='boots')box(ankle,shoes,0,.112,0,.331,.189,.39,.061)
  box(ankle,shoes,0,.003,.039,.344,.211,.531,.085)
  box(ankle,0xfff3da,0,-.07,.042,.359,.096,.547,.039).userData.outsole=true
  box(ankle,0xffc571,d*.167,0,.03,.022,.049,.196,.01).rotation.x=-.24
  for(let j=0;j<2;j++)box(ankle,0xfff6dc,0,.075,.21+j*.048,.15,.027,.021,.01)
  return {elbow,palm,fingers,curl,knee,ankle,leg,d}
 })
 return (a,s,u,t,cycle,index)=>{
  const free=!a.vehicle&&!s.motion&&!s.live?.route&&!s.live?.change&&!s.live?.activity&&a.prop==='none'
  const walking=free&&['walk','run'].includes(a.action)
  for(const {elbow,palm,fingers,curl,knee,ankle,leg,d} of pairs){
   const wave=free&&a.action==='wave'&&d===(s.actors.length===2&&index===0?-1:1)
   elbow.rotation.x=wave?-.27:walking?(a.action==='run'?-.91:-.32):free&&a.action==='idle'?-.11:0
   palm.rotation.z=wave?.41*sin(4*PI*u):0
   curl?.(wave?.05:d===1&&a.prop!=='none'?.96:walking?.79:.31,wave)
   fingers.forEach((joint,j)=>{
    joint.rotation.x=wave?-.09:walking?-.94:-.39
    joint.rotation.z=(j-1.5)*(wave?.173:.019)
   })
   knee.rotation.x=0;ankle.rotation.x=0
   if(walking){
    // Solve two links to a level sole. Swing lifts one foot at a time.
    const stride=a.action==='run'?.295:.216
    const z=-d*cycle*stride,lift=Math.max(0,-d*cos(t*(a.action==='run'?(s.weather==='rain'?15:13):7)+index))*(a.action==='run'?.247:.149)
    const y=.826-lift-.068
    const bend=Math.acos(clamp((y*y+z*z-.425**2-.401**2)/(2*.425*.401),-1,1))
    knee.rotation.x=bend
    leg.rotation.x=Math.atan2(-z,y)-Math.atan2(.401*sin(bend),.425+.401*cos(bend))
    ankle.rotation.x=-leg.rotation.x-bend
   }
  }
  return walking
 }
}

// Audio Intelligence: keep expression and eye animation, drive mouth from one voice.
const mouths={CH:[16,8],TH:[20,5],R:[13,12],KG:[21,19],N:[19,7],W:[9,12],MBP:[16,0],FV:[18,4],A:[23,32],E:[25,16],I:[27,9],O:[14,27],U:[10,19],L:[20,13],S:[21,6]}
export function articulate(base,cue,name){
 const active=cue?.speaker===name
 const face=active&&cue.emotion?blend(base,{...base,...moods[cue.emotion]},cue.weight):{...base}
 const shape=active?cue.shape:'rest'
 if(shape==='rest')return {...face,jaw:0}
 const [width,height]=mouths[shape]
 return {...face,width,jaw:height*(.46+.54*cue.energy),brow:face.brow-2.8*cue.accent,
  cheek:Math.min(1,face.cheek+.09*cue.accent),tilt:face.tilt+.029*cue.accent,
  smile:face.smile*(shape==='O'||shape==='U'?.22:.7),skew:face.skew*.45}
}
