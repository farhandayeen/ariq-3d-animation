// Copyright 2026 Farhan Ariq Fedayeen • Apache-2.0
import * as T from 'three'
const ink=0x233347,cream=0xffedc9,red=0xdf3b39
export function trafficPhase(t){
 const f=t%10,r=Math.min(1,Math.max(0,(f-3)/6))
 return {lamp:f<3?0:f<8?2:1,travel:Math.floor(t/10)+r*r*(3-2*r),brake:f<3||f>=7.5,stop:f<3||f>=9}
}
export function traffic(scene,fleet,{box,orb,cylinder},updates){
 const pole=1.85
 cylinder(ink,pole,1.48,-1.49,.053,2.96)
 box(ink,pole,2.75,-1.49,.44,1.16,.31,.071)
 const bulbs=[red,0xffb532,0x31d284].map((color,i)=>{
  const light=orb(color,pole,3.09-i*.34,-1.306,.132,.132,.045)
  light.material=light.material.clone()
  updates.push(t=>light.material.emissive.setHex(trafficPhase(t).lamp===i?color:0))
  return light
 })
 for(const b of bulbs)b.material.color.setHex(0x252b34)
 fleet.forEach((kind,i)=>{
  const bus=['coach','schoolBus'].includes(kind),truck=['truck','pickup'].includes(kind)
  const bike=['scooter','sport','bebek','bike','kidsBike','becak'].includes(kind)
  const small=kind==='bajaj',cycle=['bike','kidsBike','becak'].includes(kind)
  const c=({angkot:0x2caa82,schoolBus:0xffbb23,coach:0x347dbd,ambulance:0xfffafa,truck:0xdf7135,bajaj:0xff8734,mpv:0x3276a6,pickup:0x477775,sedan:red,sport:0xf34329,bebek:0x22a9c6,kidsBike:0xef6688})[kind]||0xe49928
  const g=new T.Group(),body=new T.Group();scene.add(g);g.add(body)
  const attach=(parent,mesh)=>{parent.add(mesh);return mesh}
  const b=(...args)=>attach(body,box(...args))
  const ball=(...args)=>attach(body,orb(...args))
  const len=bus?3.85:bike?1.46:small?1.65:truck?2.92:2.55
  const h=bus?1.62:kind==='sedan'?1.04:1.38
  const r=bike?.183:.238,span=len*.33
  const wheels=[]
  for(const d of [-1,1])for(const z of bike?[0]:[-.43,.43]){
   const wheel=new T.Group();g.add(wheel);wheel.position.set(span*d,r,z)
   for(const [color,radius,depth] of [[ink,r,.142],[cream,r*.59,.15],[ink,r*.24,.155]]){
    attach(wheel,cylinder(color,0,0,0,radius,depth)).rotation.x=Math.PI/2
   }
   attach(wheel,box(0x95b5be,0,0,.08,r*.88,.03,.014))
   wheels.push(wheel)
  }
  let door
  if(bike){
   b(c,0,.347,0,1.04,cycle?.064:.23,.22,.03)
   b(ink,.424,.58,0,.053,.77,.068).rotation.z=.15
   b(ink,-.21,.56,0,.44,.082,.245,.036)
   if(kind==='bebek')b(0x1c87ae,.065,.457,0,.526,.155,.218,.068).rotation.z=.33
   if(kind==='sport')b(c,.133,.536,0,.46,.263,.26,.08)
   if(kind==='scooter')b(c,.383,.509,0,.113,.48,.26,.045)
   if(kind==='becak'){b(0x20856c,.49,.48,0,.52,.39,.67);b(c,.49,1.07,0,.57,.08,.73);b(ink,.7,.792,0,.042,.56,.6)}
   b(0x324665,-.125,.453,.14,.136,.32,.13).rotation.z=.44
   b(ink,-.07,.295,.16,.26,.081,.16)
   b(0x3477a7,-.147,.819,0,.332,.472,.31,.085).rotation.z=-.19
   b(0xf4b580,.134,.94,.124,.49,.106,.11,.044)
   ball(0xf2a777,-.074,1.183,0,.194)
   ball(cycle?ink:red,-.099,1.279,0,.223,.15,.22)
  }else{
   b(c,0,.465,0,len,.434,.965,.108)
   const w=truck?.91:kind==='sedan'?1.67:len-.12,x=truck?len/2-.49:0
   b(c,x,(h+.59)/2,0,w,h-.59,.94,.088)
   const n=bus?6:truck?1:small?2:3
   for(let j=0;j<n;j++)b(0x24485c,x+w*((j+.5)/n-.5),h-.305,0,w/n-.055,.398,.955,.038)
   b(cream,x,h,0,w,.069,.925,.032)
   if(truck)b(kind==='truck'?0xbfcdd1:ink,-.46,kind==='truck'?.906:.69,0,1.86,kind==='truck'?.905:.198,.949)
   if(kind==='ambulance'){
    b(red,0,1.466,0,.45,.136,.293)
    for(const d of [0,1])b(red,-.78,.785,.495,d?.107:.337,d?.337:.107,.043)
   }
   if(bus||kind==='angkot'){
    b(ink,.34*len,.86,.492,.5,h-.497,.043)
    door=b(c,.34*len,.86,.52,.495,h-.504,.04)
   }
   b(cream,0,.475,.487,len-.1,.065,.018)
  }
  const end=bike?.52:len/2
  const brake=ball(red,-end,.49,bike?.089:.357,.063,.085,.079)
  const turn=ball(0xffaf14,end,.5,bike?.09:.376,.065,.079,.076)
  for(const m of [brake,turn])m.material=m.material.clone()
  const scale=kind==='kidsBike'?.69:1
  g.scale.setScalar(scale)
  const pitch=5,count=Math.max(4,fleet.length),loop=pitch*count
  updates.push(t=>{
   const p=trafficPhase(t),distance=p.travel*loop
   g.position.set(((distance-i*pitch+loop*2+loop/2)%loop)-loop/2-.65,.016,-2.85)
   for(const wheel of wheels)wheel.rotation.z=-distance/(r*scale)
   body.position.y=p.stop?0:.015*Math.sin(distance*3)
   brake.material.emissive.setHex(p.brake?red:0)
   turn.material.emissive.setHex(p.stop&&Math.sin(t*10)>0?0xffa600:0)
   if(door)door.position.x=.34*len-.49*Math.max(0,Math.min(1,(t%10)*3,(3-t%10)*3))
  })
 })
}
