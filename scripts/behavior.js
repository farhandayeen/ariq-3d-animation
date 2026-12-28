// Copyright 2026 Farhan Ariq Fedayeen • Apache-2.0
import {indoor} from './worlds.js'
import * as T from 'three'
import lib from '../references/behaviors.json'
const V=(...p)=>new T.Vector3(...p),{sin,cos,PI}=Math
export const gait=a=>lib.gaits[a.action]
export const reclining=a=>['sleep','lie'].includes(a?.action)
export const groundHeight=world=>world==='park'?.0205:['street','village','mountains'].includes(world)?.03:0
export function umbrella(a,s){
 return a.umbrella??(!indoor(s)&&s.weather==='rain'&&['walk','stroll','march','tiptoe'].includes(a.action)&&['none','phone','flower'].includes(a.prop))
}
import {handle,stepAt} from './living.js'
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
 return (a,s,t,u,side,speaker=s.speaker)=>{
  cache.forEach(r=>r.g.visible=false)
  neck.position.z=0;hairGroup.visible=true;root.rotation.x=0;root.rotation.z=0
  const act=a.action
  const gaze={left:-.65,right:.65,up:-.32,down:.36,camera:0}
  if(a.lookAt||act==='chat'){
   const target=a.lookAt||(side?'partner':'camera')
   if(['up','down'].includes(target))neck.rotation.x=gaze[target]
   else neck.rotation.y=(gaze[target]??side*.93)-root.rotation.y+.035*sin(t*3)
  }
  if(act==='chat'&&speaker===a.name){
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
    const x=-.509,z=.31
    hand(g,-1)(x,.397,z)
    // Every part uses one shaft axis, including the ferrule and all 12 ribs.
    const shaft=node(g,x,0,z)
    b(shaft,0x363952,0,1.442,0,.043,2.344,.043,.021)
    b(shaft,0xffab23,0,.351,0,.079,.342,.079,.037)
    const cap=node(shaft,0,2.19,0)
    const step=PI/6,edge=1.44
    for(let i=0;i<12;i++){
     const phi=(i-.5)*step
     const mesh=new T.Mesh(new T.SphereGeometry(1,8,14,phi,step,0,edge),new T.MeshStandardMaterial({color:i%2?0xffbd32:0xe34b45,side:T.DoubleSide}))
     mesh.scale.set(.932,.424,.932);cap.add(mesh)
     const points=Array.from({length:15},(_,k)=>{
      const t=edge*k/14
      return V(-.93*cos(phi)*sin(t),.421*cos(t),.93*sin(phi)*sin(t))
     })
     cap.add(new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3(points),16,.008,5,false),new T.MeshStandardMaterial({color:0x652932})))
    }
    b(cap,0x37324d,0,.439,0,.07,.107,.07,.03)
   })
  }
  const live=s.live
  if(live?.change){
   root.rotation.y=0;torso.position.y=.94;torso.rotation.x=0
   arms[1].visible=false;neck.rotation.y=.56
   const [x,y,z]=handle(s,u)
   use('reach-panel',torso,g=>{
    const move=hand(g,1)
    g.children.at(-1).userData.panelHand=true
    return move
   })(x,y-.94,z,.427)
  }
  if(live?.route){
   const {center:[x,y,z],feet}=stepAt(live.route,u)
   root.position.set(x,y,z);root.rotation.y=PI/2
   legs.forEach(o=>o.visible=false)
   const solve=use('route',root,g=>[-1,1].map(i=>limb(g,0x343652,0x343652,.238,true,b)))
   feet.forEach(([px,py,pz],i)=>{
    const side=i?.16:-.16
    arms[i].rotation.x=(i?1:-1)*.42*sin(u*7*PI)
    solve[i](V(side,.94,0),V(side+z-pz,.075+py-y,px-x),V(0,0,1),.537)
   })
  }
  if(['sit','write'].includes(act)){
   torso.position.y=.6515
   legs.forEach(l=>l.visible=false)
   const sofa=live?.activity==='sofa'
   if(live?.activity)root.rotation.y=0
   use(sofa?'sofa':'chair',root,g=>{
    if(sofa){
     b(g,0x278d87,0,.304,-.023,2.37,.56,.79,.11)
     b(g,0x207674,0,.859,-.34,2.38,1.04,.27,.122)
     for(const d of [-1,1])b(g,0x3aaca3,d*1.056,.582,0,.271,.586,.863,.118)
    }
    if(!sofa){
    b(g,0x805032,0,.524,0,.903,.12,.697,.055)
    b(g,0xa46643,0,.934,-.334,.893,.895,.119,.052)
    }
    for(const i of [-1,1]){
     if(!sofa)for(const z of [-.236,.236])b(g,0x684535,i*.35,.24,z,.091,.48,.091,.03)
     limb(g,0x323653,0x323653,.246,true,b)(V(i*.176,.652,0),V(i*.189,.075,.504),V(0,1,1),.414)
    }
   })
  }
  if(live?.activity==='eat'){
   arms[1].visible=false
   const v=.5-.5*cos(u*4*PI)
   neck.rotation.x=.18+.12*v
   use('meal',torso,g=>{
    b(g,0xb66b38,0,.14,.89,1.68,.094,.651,.042)
    for(const d of [-1,1])b(g,0x874e34,d*.687,-.28,.89,.112,.743,.46,.04)
    b(g,0xfff4cf,0,.21,.82,.61,.062,.43,.03)
    b(g,0xf8ad39,0,.277,.821,.347,.105,.227,.051)
    const spoon=b(g,0xa7c3ce,0,0,0,.267,.041,.062,.019)
    const food=b(g,0xf5b337,0,0,0,.108,.07,.089,.032)
    const move=hand(g,1)
    return v=>{
     const y=.372+.976*v,z=.746-.32*v
     move(.235,y,z,.446);spoon.position.set(.125,y,z)
     food.position.set(.02,y+.05,z);food.visible=v<.97&&sin(u*4*PI)>=0
    }
   })(v)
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
    phone.userData.eyeTarget=true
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
   // Local Z points up after rotation. The back rests on the mattress.
   const thickness=.305,back=.249
   root.position.set(0,groundHeight(s.world)+(thickness+back)*root.scale.x,1.369*root.scale.x)
   neck.position.z=.36*head.scale.z+.122-back
   neck.rotation.x=0
   neck.rotation.y=0
   neck.rotation.z=act==='sleep'?.137:.02
   use('bed',root,g=>{
    b(g,0x4787a6,0,1.369,-back-thickness/2,1.472,3.321,thickness,.087)
    b(g,0xffedc7,0,2.24,-back+.061,1.145,.975,.122,.057)
   })
  }
 }
}
