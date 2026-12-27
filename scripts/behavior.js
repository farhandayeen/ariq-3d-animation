// Copyright 2026 Farhan Ariq Fedayeen • Apache-2.0
import * as T from 'three'
import lib from '../references/behaviors.json'
const V=(...p)=>new T.Vector3(...p),{sin,cos,PI}=Math
export const gait=a=>lib.gaits[a.action]
export const reclining=a=>['sleep','lie'].includes(a?.action)
export function umbrella(a,s){
 return a.umbrella??(s.weather==='rain'&&['walk','stroll','march','tiptoe'].includes(a.action)&&['none','phone','flower'].includes(a.prop))
}
export function behavior({root,torso,head,neck,arms,legs,blue,skin,box:b,node,limb,hairGroup}){
 const cache=new Map()
 function use(key,parent,make){
  if(!cache.has(key)){
   const g=node(parent)
   cache.set(key,{g,update:make(g)})
  }
  const r=cache.get(key);r.g.visible=true;return r.update
 }
 const hand=(g,i)=>{
  const reach=limb(g,blue,skin,.18,false,b)
  return (x,y,z,l=.395)=>reach(V(i*.378,.681,0),V(x,y,z),V(i,-1,0),l)
 }
 return (a,s,t,u,side)=>{
  cache.forEach(r=>r.g.visible=false)
  hairGroup.visible=true;root.rotation.x=0;root.rotation.z=0
  const act=a.action
  const gaze={left:-.65,right:.65,up:-.32,down:.36,camera:0}
  if(a.lookAt||act==='chat'){
   const target=a.lookAt||(side?'partner':'camera')
   if(['up','down'].includes(target))neck.rotation.x=gaze[target]
   else neck.rotation.y=(gaze[target]??side*.93)-root.rotation.y+.035*sin(t*3)
  }
  if(act==='chat'&&s.speaker===a.name){
   neck.rotation.x+=.083*sin(t*6)
   if(arms[0].visible)arms[0].rotation.x=-.86+.28*sin(8*t)
  }
  if(a.helmet){
   hairGroup.visible=false
   use('helmet',head,g=>{
    b(g,0x136387,0,.352,-.046,1.046,.43,.966,.204)
    b(g,0xffb326,0,.493,0,.137,.168,.919,.068)
    b(g,0x203044,0,.206,.389,1.002,.074,.31,.035)
    for(const i of [-1,1]){
     b(g,0x136387,i*.458,.059,-.048,.169,.495,.674,.082)
     b(g,0xffb326,i*.542,-.022,.054,.047,.146,.144,.023)
    }
   })
  }
  if(umbrella(a,s)){
   arms[0].visible=false
   use('umbrella',torso,g=>{
    hand(g,-1)(-.488,.397,.485)
    b(g,0x363952,-.488,1.279,.485,.043,2.071,.043,.021)
    b(g,0xffab23,-.488,.351,.485,.079,.342,.079,.037)
    const cap=node(g,-.085,2.19,0)
    for(let i=0;i<10;i++){
     const mesh=new T.Mesh(new T.SphereGeometry(1,5,10,i*PI/5,PI/5,0,1.44),new T.MeshStandardMaterial({color:i%2?0xffbd32:0xe34b45,side:T.DoubleSide}))
     mesh.scale.set(.932,.424,.932);cap.add(mesh)
    }
    b(cap,0x37324d,0,.439,0,.07,.107,.07,.03)
   })
  }
  if(['sit','write'].includes(act)){
   torso.position.y=.6515
   legs.forEach(l=>l.visible=false)
   use('chair',root,g=>{
    b(g,0x805032,0,.524,0,.903,.12,.697,.055)
    b(g,0xa46643,0,.934,-.334,.893,.895,.119,.052)
    for(const i of [-1,1]){
     for(const z of [-.236,.236])b(g,0x684535,i*.35,.24,z,.091,.48,.091,.03)
     limb(g,0x323653,0x323653,.246,true,b)(V(i*.176,.652,0),V(i*.189,.075,.504),V(0,1,1),.414)
    }
   })
  }
  if(act==='write'){
   arms.forEach(o=>o.visible=false);neck.rotation.x=.44
   use('desk',torso,g=>{
    b(g,0xbf784a,0,.133,.728,1.46,.094,.779,.037)
    for(const i of [-1,1])b(g,0x384252,i*.61,-.28,.741,.115,.743,.551,.046)
    b(g,0xfff0ca,0,.192,.684,.723,.022,.51,.009)
    hand(g,-1)(-.31,.303,.603)
    const move=hand(g,1),pen=b(g,0x19417b,0,0,0,.049,.392,.049,.02)
    pen.rotation.z=-.34
    const lines=Array.from({length:3},(_,i)=>b(g,0x294875,-.1,.207,.78-i*.079,.4,.008,.014,.003))
    return u=>{
     const j=Math.min(2,Math.floor(u*3)),v=u*3-j,x=-.1+.4*v,z=.78-j*.079+.012*sin(u*90)
     pen.position.set(x+.065,.391,z);move(x+.065,.36,z,.506)
     lines.forEach((l,i)=>{l.scale.x=i<j?1:i===j?v:0;l.position.x=-.1+.2*l.scale.x})
    }
   })(u)
  }
  if(['readPhone','readWA','replyWA','call'].includes(act)){
   arms[1].visible=false
   const call=act==='call',reply=act==='replyWA'
   if(reply)arms[0].visible=false
   neck.rotation.x=call?.04+.07*sin(7*t):.365+.018*sin(t*6)
   neck.rotation.y=call?.09:.13
   use(act,torso,g=>{
    const phone=node(g,call?.507:.098,call?1.207:.766,call?.095:.567)
    phone.rotation.y=call?PI/2:0;phone.rotation.x=call?0:-.339
    b(phone,0x172038,0,0,0,.222,.393,.056,.023)
    b(phone,0x417678,-.053,.13,.03,.071,.079,.015,.007)
    b(phone,0x194341,0,0,-.031,.195,.354,.012,.005)
    const messages=[]
    for(let j=0;j<4;j++)messages.push(b(phone,j%2?0x63db96:0xf4f8ff,j%2?.023:-.023,.115-j*.069,-.04,.131,.048,.009,.004))
    if(call)hand(g,1)(.587,1.099,.082)
    else hand(g,1)(.214,.667,.548)
    const tap=reply&&hand(g,-1)
    return (t,u)=>{
     if(tap)tap(-.015+.033*sin(14*t),.659,.51+.036*sin(28*t))
     messages[3].visible=!reply||u>.68
     if(!call)phone.position.y=.766+.007*sin(t*5)
    }
   })(t,u)
  }
  if(act==='raise'||act==='point'){
   arms[1].visible=false
   if(act==='point'&&!a.lookAt)neck.rotation.y=.54
   use(act,torso,g=>{
    const move=hand(g,1),finger=b(g,skin,0,0,0,.076,.212,.076,.037)
    return (u,sign)=>{
     const f=.5-.5*cos(PI*Math.min(1,u*3))
     const x=act==='point'?.52+.469*f:.564,y=act==='point'?.266+.465*f:.322+1.038*f
     g.scale.x=sign;move(x,y,.206)
     finger.visible=act==='point';finger.rotation.z=-1.48;finger.position.set(x+.136,y+.023,.206)
    }
   })(u,a.lookAt==='left'?-1:1)
   if(a.lookAt==='left'){arms[0].visible=false;arms[1].visible=true}
  }
  if(reclining(a)){
   root.rotation.set(-PI/2,0,0)
   root.position.set(0,.43,1.36*root.scale.x)
   neck.rotation.z=act==='sleep'?.137:.02
   use('bed',root,g=>{
    b(g,0x4787a6,0,1.369,-.58,1.472,3.321,.305,.131)
    b(g,0xffedc7,0,2.24,-.413,1.145,.975,.16,.077)
   })
  }
 }
}
