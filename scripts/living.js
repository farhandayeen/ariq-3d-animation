// Copyright 2026 Farhan Ariq Fedayeen • Apache-2.0
import * as T from 'three'
const {sin,cos,PI}=Math
const ease=x=>.5-.5*cos(PI*Math.max(0,Math.min(1,x)))
export const places=['warung','minimarket','mosque','hospital','terminal','ricefield']
// Resolve changes once, independently of browser frame order.
export function continuity(shots){
 const sites=new Map()
 for(const s of shots){
  if(!s.living&&!places.includes(s.world))continue
  const a=s.living||{},key=a.id||s.world
  const old=a.reset?{}:sites.get(key)||{}
  const state={...old,...a,props:{...old.props,...a.props},set:s.set??old.set,
   time:s.time??old.time,weather:s.weather??old.weather,builder:s.builder??old.builder}
  const from=old.object?old.open:a.change==='close'
  state.open=a.change?a.change==='open':state.open||false
  state.object=a.object||state.object
  for(const k of ['set','time','weather','builder'])if(state[k]!=null)s[k]=state[k]
  s.live={...state,from,change:a.change,activity:a.activity,route:a.route}
  sites.set(key,state)
 }
}
export function angleAt(s,u){
 const l=s.live
 return -1.19*(Number(l.from)+(Number(l.open)-Number(l.from))*ease((u-.12)/.76))
}
export function handle(s,u){
 const a=angleAt(s,u)
 return [.49+.63*cos(a)+.078*sin(a),1.51,-.105-.63*sin(a)+.078*cos(a)]
}
export function trafficAt(t){
 const phase=t%8,cycle=Math.floor(t/8)
 // Three metres of headway. Cars wait together, then clear one cycle.
 const progress=phase<3?0:phase<7?ease((phase-3)/4):1
 return {color:phase<3?0:phase<6.35?2:1,offset:12*(cycle+progress)}
}
export function waypoint(route,i){
 const x=(i-3)*.36
 return [x,route==='stairs'?.135*Math.min(4,Math.max(0,i-1)):0,route==='avoid'?.92*sin(Math.PI*i/6):0]
}
export function stepAt(route,u){
 const v=u*7,i=Math.min(6,Math.floor(v)),f=ease(v-i)
 const mix=(a,b)=>a.map((x,j)=>x+(b[j]-x)*f)
 const feet=[0,1].map(j=>{
  if(j!==i%2)return waypoint(route,i)
  const p=mix(waypoint(route,Math.max(0,i-1)),waypoint(route,Math.min(6,i+1)))
  p[1]+=(route==='stairs'?.24:.13)*sin(PI*f)
  return p
 })
 const center=mix(waypoint(route,Math.max(0,i-1)),waypoint(route,Math.min(6,i+1)))
 return {feet,center:center.map((x,j)=>(x+waypoint(route,i)[j])/2)}
}
export function district(s,{box,orb,cylinder,sign,tree,plant,pane}){
 const k=s.world,cream=0xffedce,green=0x18786b,red=0xc94c39,ink=0x27445a
 box(0xd9b88e,0,-.1,0,45,.2,25)
 if(k==='ricefield'){
  box(0x7cb33c,0,-.068,-5.5,36,.15,8)
  for(let i=-4;i<=4;i++){
   orb(i%2?0x49845c:0x386f66,i*3,0,-9,4.6,2.9+sin(i),3)
   box(0xe4c360,i*.96,.08,-4.31,.8,.15,5.41)
   for(let j=0;j<10;j++)orb(0xaac535,i*.96+.27*cos(j),.3,-1.73-j*.44,.14,.36,.12).userData.wind=true
  }
  for(const x of [-1.92,-.66])cylinder(0x794a31,x,.86,-3.4,.061,1.72)
  box(0x915d3a,-1.29,.71,-3.4,1.55,.28,1.16)
  for(const d of [-1,1])box(0xc67234,-1.29+d*.48,1.96,-3.4,1.22,.14,1.65).rotation.z=-d*.54
  tree(1.81,-3.73,1.2);return
 }
 const [label,accent]={
  warung:['WARUNG SARI',red],minimarket:['MINI MART',0x1678ac],mosque:['MASJID NUR',green],
  hospital:['RUMAH SAKIT',0x16897d],terminal:['TERMINAL',ink]
 }[k]
 const tint=s.builder?.accent||accent
 box(cream,0,1.81,-5.9,8,3.62,2.6)
 box(tint,0,.31,-4.56,8,.62,.16)
 box(tint,0,3.6,-5.33,8.54,.23,2.39)
 for(const d of [-1,1]){
  pane(d*2,1.7,-4.49,1.72,1.71)
  box(ink,d*.44,1.25,-4.49,.864,2.5,.16)
  box(0x82bfcb,d*.44,1.54,-4.39,.767,1.72,.04)
  box(cream,d*.119,1.28,-4.32,.055,.34,.054)
  plant(d*2.5,0,-3.45,1.28)
 }
 if(k==='mosque'){
  const dome=orb(green,0,3.64,-5.22,1.57,1.51,1.55)
  dome.geometry=new T.SphereGeometry(1,28,12,0,2*PI,0,PI/2)
  cylinder(0xffca47,0,5.31,-5.22,.04,.57);orb(0xffca47,0,5.59,-5.22,.12)
  for(const d of [-1,1]){
   cylinder(cream,2.36*d,2.52,-5,.29,5.04)
   cylinder(green,2.36*d,4.74,-5,.39,.21);orb(green,2.36*d,5.04,-5,.32,.43,.32)
  }
 }else if(k==='hospital'){
  box(cream,0,4.38,-5.69,6,1.58,2)
  for(const d of [-1,1])pane(d*1.72,4.41,-4.61,1.85,1.05)
  for(const a of [0,1])box(red,0,4.4,-4.58,a?.32:1.16,a?1.16:.32,.12)
 }else if(k==='terminal'){
  for(const d of [-1,1]){
   box(ink,d*2.2,1.67,-2.86,.13,3.34,.13)
   box(0xffcc43,d*1.58,.49,-3.19,1.01,.19,.5)
   for(const i of [-1,1])box(ink,d*1.58+.34*i,.245,-3.19,.08,.49,.36)
  }
  box(ink,0,3.39,-3.64,7,.16,2.54)
  for(let j=-3;j<=3;j++)box(cream,j*.55,.006,1.14,.29,.012,1.36)
 }else{
  for(let j=-8;j<=8;j++)box(j%2?cream:tint,j*.34,2.61,-3.96,.34,.129,1.23).rotation.x=.24
  if(k==='warung'){
   box(0x8f472c,-1.35,.44,-2.08,1.82,.88,.52)
   box(0xffc77a,-1.35,.91,-2.08,1.92,.11,.63)
   for(let j=0;j<9;j++)orb(j%2?0xffae26:0xe85939,-2+j*.16,1.04,-2.08,.1)
  }else for(const d of [-1,1])for(let j=0;j<4;j++)for(let i=-2;i<=2;i++)
   box([red,cream,0xffba25,green][(i+j+2)%4],2*d+i*.29,1.08+j*.35,-4.36,.206,.27,.07)
 }
 sign(s.builder?.sign||label,tint,0,3.107,k==='terminal'?-2.33:-4.19,3.24,.62)
}
export function populate(scene,s,{box,orb,cylinder,shade,tree}){
 const l=s.live,updates=[],ink=0x293549,white=0xffefd4,wood=0x955438,gold=0xffba32
 function group(x,y,z){
  const g=new T.Group();g.position.set(x,y,z);scene.add(g);return g
 }
 for(const [i,role] of (l.npcs||[]).entries()){
  const vendor=role==='vendor',walk=role==='pedestrian',child=role==='student'
  const g=group(vendor?-1.35:[-1.54,1.42,-.54,.54][i],0,vendor?-2.83:walk?-1.036:-1.56-i*.18)
  if(child)g.scale.setScalar(.81)
  const shirt={vendor:0x229675,student:white,resident:0xe57642,pedestrian:0x4288bc}[role]
  g.add(box(shirt,0,.83,0,.51,.63,.34,.082),box(0xf3ab73,0,1.457,0,.62,.596,.54,.13),box(ink,0,1.712,0,.65,.241,.58,.085))
  if(vendor||child)g.add(box(child?0xba3932:white,0,1.747,.078,.687,.146,.694,.054))
  g.add(box(0x983f45,0,1.343,.273,.139,.031,.021))
  for(const d of [-1,1]){
   const leg=group(d*.132,.544,0),arm=group(d*.318,1.08,0)
   g.add(leg,arm,orb(ink,d*.134,1.474,.268,.032,.052,.021))
   leg.add(box(child?0xb63932:ink,0,-.236,0,.211,.483,.253,.048),box(ink,0,-.479,.035,.223,.13,.342,.034))
   arm.add(box(shirt,0,-.131,0,.154,.34,.24,.067),orb(0xeaa374,0,-.392,0,.079,.17,.097))
   updates.push(t=>{leg.rotation.x=walk?d*.44*sin(6*t):0;arm.rotation.x=walk?-leg.rotation.x:vendor?-.98:.12*sin(3*t+i)})
  }
  const shadow=shade(g.position.x,g.position.z,.42,.193)
  updates.push(t=>{
   if(walk){g.position.x=((t*.81+i*1.67)%7)-3.5;g.rotation.y=1.22;shadow.position.x=g.position.x}
   else g.rotation.y=.19*sin(t+i)
  })
 }
 if(l.nature){
  tree(-2.54,-2.38,.87)
  for(let i=0;i<44;i++){
   const o=orb(0x6fa139,(i%2?1:-1)*(1.71+.051*(i%17)),.119,-1.01+.31*cos(i),.033,.164,.044)
   updates.push(t=>o.rotation.z=.38*sin(t*3+i*.22))
  }
  for(let i=0;i<5;i++){
   const bird=i<3,g=group(0,0,bird?-5:-1.36)
   g.add(orb(ink,0,0,0,.036,.074,.052))
   for(const d of [-1,1]){
    const wing=orb(bird?ink:i===3?gold:0xef6792,d*(bird?.139:.07),0,0,bird?.174:.077,bird?.042:.089,.027)
    g.add(wing);updates.push(t=>wing.rotation.z=d*.8*sin(t*(bird?9:21)+i))
   }
   updates.push(t=>{g.position.x=bird?3.4*sin(.42*t+i*.36):1.56*sin(t*.87+i*3);g.position.y=bird?4.29+.3*sin(t+i):1.18+.58*cos(2*t+i)})
  }
 }
 if(l.traffic){
  cylinder(ink,1.34,1.57,-1.92,.048,3.14)
  box(ink,1.34,2.664,-1.92,.459,1.179,.21,.068)
  for(let i=0;i<3;i++){
   const light=orb(ink,1.34,3.024-i*.36,-1.792,.144,.144,.059)
   light.material=new T.MeshBasicMaterial()
   updates.push(t=>light.material.color.setHex(trafficAt(t).color===i?[0xff3425,0xffbe22,0x39ef74][i]:0x434b50))
  }
  for(let i=0;i<4;i++){
   const g=group(0,0,-.71),paint=[0xf5a129,0xc44641,0x3888a5,0x57a06e][i]
   g.add(box(paint,0,.506,0,2.16,.59,.96,.13),box(paint,-.12,.956,0,1.46,.609,.895,.123))
   for(const d of [-1,1]){
    g.add(box(0xb2e0e6,d*.319-.12,.972,.451,.56,.393,.035,.045),box(white,d*.974,.539,.473,.153,.135,.048))
    const wheel=group(d*.69,.244,.459);g.add(wheel)
    wheel.add(orb(ink,0,0,0,.244,.244,.111),orb(white,0,0,.095,.112,.112,.027),box(ink,0,0,.125,.167,.038,.013))
    updates.push(t=>wheel.rotation.z=-trafficAt(t).offset/.244)
   }
   updates.push(t=>g.position.x=((trafficAt(t).offset+6-i*3+12)%12)-6)
  }
 }
 for(const [key,[x,z]] of Object.entries(l.props)){
  if(key==='crate')box(wood,x,.273,z,.559,.546,.557,.04)
  else{cylinder(0xbd5637,x,.166,z,.192,.332);orb(0x549843,x,.506,z,.258,.285,.243)}
 }
 if(l.route==='avoid')box(wood,0,.356,0,.49,.712,.461,.042)
 if(l.route==='stairs')for(let j=0;j<4;j++)box(wood,.60+j*.18,.0675+j*.135,0,1.56-.36*j,.135,1.06)
 if(l.object){
  const fridge=l.object==='fridge',win=l.object==='window',c=fridge?0xb0dad5:win?0x72b8db:wood
  const h=win?1.23:l.object==='door'?2.68:2.27,y=win?1.51:h/2
  box(ink,.88,y,-.49,.91,h,.12)
  for(const d of [-1,1]){
   box(c,.88+d*.414,y,-.28,.084,h,.432)
   box(c,.88,y+d*(h/2-.045),-.28,.91,.09,.432)
  }
  if(fridge||l.object==='wardrobe')for(let j=1;j<4;j++){
   box(white,.88,j*.49,-.268,.79,.052,.34)
   for(let k=0;k<3;k++)box([gold,0xeb6846,0x5eb498][k],.648+k*.216,j*.49+.147,-.28,.17,.242,.197,.036)
  }
  const panel=group(.49,0,-.105)
  const knob=orb(gold,.63,1.51,.078,.066)
  scene.userData.knob=knob
  panel.add(box(c,.39,y,0,.78,h-.113,.084,.035),knob)
  if(win)panel.add(box(white,.39,y,.047,.04,h-.11,.042),box(white,.39,y,.047,.78,.04,.042))
  updates.push((t,u)=>panel.rotation.y=angleAt(s,u))
 }
 scene.userData.tick=(t,u)=>updates.forEach(fn=>fn(t,u))
}

// Check the posed meshes against the actual hinge and the supporting tread.
export function checkContact(world,root,live){
 if(!live.change&&!live.route)return
 const knob=world.userData.knob?.getWorldPosition(new T.Vector3())
 let grips=0,soles=0,grounded=false
 root.traverseVisible(o=>{
  if(o.userData.panelHand){
   if(o.getWorldPosition(new T.Vector3()).distanceTo(knob)>.002)throw Error('Tangan lepas dari panel')
   grips++
  }
  if(o.userData.sole){
   const p=o.getWorldPosition(new T.Vector3())
   const h=live.route==='stairs'?.135*Math.max(0,Math.min(4,Math.floor(p.x/.36+2.5))):0
   if(p.y-.075<h-.001)throw Error('Kaki menembus tangga')
   if(Math.abs(p.y-.075-h)<.002)grounded=true
   if(live.route==='avoid'&&Math.abs(p.x)<.422&&Math.abs(p.z)<.341)throw Error('Kaki menabrak peti')
   soles++
  }
 })
 if(live.change&&grips!==1)throw Error('Pegangan tidak ditemukan')
 if(live.route&&(soles!==2||!grounded))throw Error('Pijakan hilang')
}
