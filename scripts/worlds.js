// Copyright 2026 Farhan Ariq Fedayeen • Apache-2.0
import * as T from 'three'
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js'
import {populate,district,places} from './living.js'
import worlds from '../references/worlds.json'
import {buildPro} from './worldpro.js'
export const built=s=>!!s.siteState||Object.hasOwn(worlds,s.world)
export const indoor=s=>s.siteState?s.siteState.view!=="outside":built(s)&&worlds[s.world].indoor
const {PI,sin,cos}=Math
const white=0xfff1ce,wood=0x985337,ink=0x25374e,gold=0xffae33,leaf=0x419367
export function buildWorld(scene,s,level=0){
 const type=s.world,opts=s.builder||{},accent=s.siteState?.accent||opts.accent||worlds[type].accent
 const night=s.time==='night',late=s.time==='evening',rain=s.weather==='rain',glass=night?0xffce72:0x71bace
 const sky=night?0x22336a:rain?0x819cb7:late?0xffb47b:0x8bd8f1
 scene.background=new T.Color(sky)
 scene.fog=new T.Fog(sky,17,38)
 scene.add(new T.HemisphereLight(night?0xc5d7ff:0xfffaff,0xffd2ad,night?1.3:1.7))
 const sun=new T.DirectionalLight(late?0xffbd83:0xffeed5,night?1:2.15)
 sun.position.set(-5,8,4);scene.add(sun)
 const materials=new Map(),shapes=new Map()
 function mesh(geo,k,x,y,z){
  if(!materials.has(k))materials.set(k,new T.MeshStandardMaterial({color:k,roughness:.79}))
  const o=new T.Mesh(geo,materials.get(k));scene.add(o);o.position.set(x,y,z);return o
 }
 const cube=new T.BoxGeometry(),ball=new T.SphereGeometry(1,12,9)
 function box(k,x,y,z,w,h,d,r=0){
  if(!r){const o=mesh(cube,k,x,y,z);o.scale.set(w,h,d);return o}
  const key=[w,h,d,r].join('/')
  if(!shapes.has(key))shapes.set(key,new RoundedBoxGeometry(w,h,d,2,r))
  return mesh(shapes.get(key),k,x,y,z)
 }
 function orb(k,x,y,z,w,h=w,d=w){
  const o=mesh(ball,k,x,y,z);o.scale.set(w,h,d);return o
 }
 function cylinder(k,x,y,z,r,h,bottom=r){
  return mesh(new T.CylinderGeometry(r,bottom,h,16),k,x,y,z)
 }
 function sign(text,k,x,y,z,w,h){
  box(k,x,y,z,w,h,.105,.036)
  const c=document.createElement('canvas');c.width=1024;c.height=Math.round(1024*h/w)
  const ctx=c.getContext('2d');ctx.fillStyle='#fff7dc';ctx.textAlign='center';ctx.textBaseline='middle'
  ctx.font='bold '+Math.round(.64*c.height)+'px sans-serif';ctx.fillText(text,512,c.height*.54,924)
  const texture=new T.CanvasTexture(c);texture.colorSpace=T.SRGBColorSpace
  const face=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map:texture,transparent:true}))
  face.position.set(x,y,z+.055);scene.add(face)
 }
 function shade(x,z,w,d,y=.008){
  const o=orb(0x604938,x,y,z,w,.004,d);o.material=new T.MeshBasicMaterial({color:0x402438,transparent:true,opacity:.19,depthWrite:false});return o
 }
 function plant(x,y,z,r){
  cylinder(0xc46041,x,y+.19*r,z,.22*r,.38*r,.156*r)
  cylinder(0xe68651,x,y+.34*r,z,.246*r,.082*r)
  for(let j=-2;j<=2;j++)orb(j%2?leaf:0x75b94b,x+j*.118*r,y+(.704-.066*Math.abs(j))*r,z+.071*cos(j)*r,.111*r,.35*r,.099*r).rotation.z=-j*.43
 }
 function tree(x,z,k=1){
  cylinder(wood,x,k,z,.097*k,2*k,.15*k)
  shade(x,z,.66*k,.368*k)
  for(let j=-1;j<=1;j++)orb([leaf,0x6aac4c,0x469551][j+1],x+j*.45*k,(2.5-.414*Math.abs(j))*k,z,.637*k,.789*k,.678*k).userData.wind=true
 }
 function pane(x,y,z,w,h,frame=white){
  box(frame,x,y,z,w,h,.106,.028)
  box(glass,x,y,z+.062,w-.134,h-.132,.038)
  box(frame,x,y,z+.095,.04,h,.054)
  box(frame,x,y+.128,z+.095,w,.04,.054)
  box(frame,x,y-h/2,z+.086,w+.14,.08,.222)
 }
 function lamp(x,z){
  cylinder(ink,x,1.73,z,.045,3.46)
  cylinder(ink,x,.224,z,.114,.448)
  box(ink,x,3.45,z+.354,.094,.09,.82)
  box(ink,x,3.43,z+.742,.326,.15,.464,.045)
  box(0xffdb76,x,3.346,z+.742,.298,.044,.421)
  if(night){const bulb=new T.PointLight(0xffb84c,3,5);bulb.position.set(x,3.16,z+.74);scene.add(bulb)}
 }
 function clouds(){
  for(let j=-4;j<=4;j++){
   const x=j*3.6
   if(night){for(let i=0;i<7;i++)orb(white,x+sin(i*5+j),4+3*cos(i*7+j),-11,.028)}
   else for(let i=-1;i<=1;i++)orb(white,x+i*.62,5.72+sin(j*5)-.21*Math.abs(i),-10,.806,.465,.62).userData.cloud=true
  }
 }
 function building(school){
  box(0x72ad69,0,-.101,0,50,.2,38)
  box(0xd6b48f,0,-.05,0,school?24:3.6,.1,19)
  for(let j=-3;j<=6;j++)box(0xb3997f,0,.002,j*.85,school?20:3.6,.004,.022)
  const w=school?10:5.9
  box(school?0xffdfa2:0xffcd82,0,1.67,-4.67,w,3.34,3)
  box(accent,0,.31,-3.15,w,.62,.172)
  box(white,0,3.31,-4.5,w+.59,.17,3.67)
  const roof=school?accent:0xb84934
  const geo=new T.ConeGeometry(1,1,4);geo.rotateY(PI/4)
  mesh(geo,roof,0,4,-4.5).scale.set((w+.84)*.707,1.37,2.69)
  for(let i=0;i<3;i++)box(0xd8bea1,0,.074+i*.115,-2.358-i*.247,2.32-i*.175,.148+i*.23,.605)
  box(white,0,1.54,-3.06,1.524,2.43,.121)
  for(const i of [-1,1]){
   box(wood,i*.342,1.514,-2.971,.664,2.264,.097)
   box(0x76402f,i*.342,.838,-2.917,.504,.684,.048)
   box(glass,i*.342,2.013,-2.917,.491,.874,.048)
   orb(gold,i*.121,1.384,-2.826,.065)
   pane(i*1.85,1.714,-3.038,1.19,1.426)
   if(school)pane(i*3.83,1.714,-3.038,1.58,1.426)
   box(white,i*1.081,1.644,-2.61,.15,2.74,.15)
   plant(i*1.43,0,-2.216,1.03)
   tree(i*(school?5.8:3.29),-2.41,1.24)
  }
  box(accent,0,2.9,-2.793,school?4.14:2.8,.168,1.26,.045)
  if(school){
   sign(opts.sign||'SD NUSANTARA',0x23456b,0,3.231,-2.256,3.48,.57)
   cylinder(0xd3dee5,-1.674,1.94,-1.74,.027,3.88)
   for(let j=0;j<2;j++)box(j?white:0xeb3128,-1.248,3.71-j*.25,-1.74,.84,.25,.034)
   orb(gold,-1.674,3.93,-1.74,.06)
   for(let i=-4;i<=4;i++)box(white,i*.75,.006,1.28,.56,.011,.068)
  }else{
   for(let i=-9;i<=9;i++)if(Math.abs(i)>5)box(white,i*.344,.402,-1.62,.247,.81,.106,.045)
   for(const i of [-1,1])box(white,i*2.68,.42,-1.7,1.65,.107,.1)
   for(let j=-4;j<=4;j++)box(j%2?white:accent,j*.536,2.55,-2.702,.532,.082,.835).rotation.x=.26
   orb(0xffdc7c,0,2.66,-2.389,.129)
  }
 }
 function interior(kitchen){
  box(0xd4a26e,0,-.096,0,36,.192,32)
  for(let i=-9;i<=8;i++){
   box(0xa67958,0,.001,i*.52,30,.002,.014)
   for(let j=-3;j<4;j++)box(0xa67958,j*2.1+(i%2)*1.05,.001,i*.52+.26,.016,.002,.51)
  }
  box(kitchen?0xffe3b3:0x9fc6c2,0,level?5:3,-3.82,36,level?10:6,.2)
  box(white,0,.138,-3.66,36,.276,.12)
  const wx=kitchen?0:-.84
  pane(wx,2.48,-3.61,1.914,1.834)
  box(night?0x32416b:sky,wx,2.48,-3.523,1.767,1.682,.013)
  if(rain||s.weather==='snow')for(let j=0;j<38;j++){
   box(white,wx+sin(j*9)*.765,2.48+.711*cos(7*j),-3.511,.019,rain?.092:.027,.011).rotation.z=.24
  }
  for(const i of [-1,1]){
   for(let j=0;j<3;j++)box(j%2?white:accent,wx+i*(.894+j*.13),2.447,-3.352,.154,2.178,.122,.046)
  }
  box(wood,wx,3.59,-3.33,2.73,.058,.094)
  if(kitchen){
   for(let i=-5;i<=5;i++){
    const x=i*.855
    box(accent,x,.551,-3.104,.846,1.102,.954,.045)
    box(0x18515a,x,.621,-2.61,.759,.892,.074,.035)
    box(accent,x,.621,-2.562,.705,.823,.038)
    box(gold,x,.886,-2.514,.272,.051,.057)
    if(Math.abs(i)>1){
     box(wood,x,2.829,-3.345,.85,1.23,.616,.038)
     box(0xffd496,x,2.829,-3.018,.777,1.154,.066)
     box(wood,x+.254,2.54,-2.971,.043,.262,.047)
    }
   }
   box(white,0,1.171,-3.106,9.48,.151,1.208,.048)
   box(ink,-1.23,1.257,-3.054,1.066,.051,.75)
   cylinder(0xdd4534,-1.23,1.5,-3.015,.342,.436,.285)
   cylinder(ink,-1.23,1.741,-3.015,.368,.054)
   orb(ink,-1.23,1.809,-3.015,.079)
   for(const i of [-1,1])box(ink,-1.23+i*.397,1.594,-3.015,.182,.071,.119)
   box(0x7697ab,0,1.259,-2.938,.946,.04,.561)
   cylinder(0xb2c8ca,.246,1.511,-3.337,.039,.518)
   box(0xb2c8ca,.246,1.752,-3.166,.08,.08,.342)
   plant(.744,1.249,-3, .882)
   if(s.live?.object!=='fridge'){
   box(0xbee2dd,1.811,1.483,-2.681,1.166,2.966,1.179,.114)
   box(ink,1.811,2.115,-2.093,1.121,.035,.046)
   for(const y of [1.651,2.477])box(ink,1.455,y,-2.056,.073,.421,.079,.024)
   for(let i=0;i<3;i++)box([gold,accent,0xf26643][i],1.78+.15*i,2.36+.17*i,-2.079,.141,.15,.026).rotation.z=.29*i
   }
  }else{
   const sleeping=s.actors.some(a=>['sleep','lie'].includes(a.action))
   if(!sleeping){
    box(wood,-.805,.25,-2.446,2.42,.5,1.58,.068)
    box(white,-.805,.586,-2.446,2.43,.291,1.566,.107)
    box(accent,-.428,.746,-2.446,1.722,.183,1.569,.084)
    box(white,-1.605,.814,-2.446,.613,.211,1.161,.089)
    box(wood,-2, .67,-2.446,.115,1.334,1.64,.043)
   }
   if(s.live?.object!=='wardrobe'){
   box(wood,1.757,1.424,-2.925,1.37,2.848,1.044,.087)
   for(const i of [-1,1]){
    box(0xe0a665,1.757+i*.315,1.474,-2.378,.608,2.583,.092,.04)
    orb(gold,1.757+i*.117,1.422,-2.298,.057)
   }
   }
   const x=sleeping?.976:.831,z=sleeping?-1.436:-1.966
   box(wood,x,.364,z,.628,.728,.595,.038)
   cylinder(gold,x,.96,z,.041,.475)
   cylinder(0xffca64,x,1.245,z,.153,.319,.288)
   for(const i of [-1,1])for(let j=0;j<3;j++)orb(0xffde71,i*(.31+.135*j),.01,2.032,.06,.008,.064)
   if(sleeping){
    box(wood,0,.374,-1.88,1.752,.748,.114,.052)
    box(accent,0,.009,2.28,2.52,.016,.398,.007)
   }
  }
 }
 function avenue(city){
  box(0x495465,0,-.12,0,42,.24,22)
  for(const z of [-1.69,1.69])box(white,0,.003,z,34,.006,.074)
  for(let i=-13;i<=13;i++)box(0xffd469,i*1.29,.003,1.18,.741,.006,.061)
  box(0xa9afac,0,.101,-3.223,38,.202,2.371)
  for(let j=-20;j<=20;j++)box(j%2?white:ink,j*.634,.088,-2.017,.631,.176,.111)
  if(city){
   for(let i=-6;i<=6;i++){
    const x=i*2.899,h=4.43+2.26*(1+sin(i*41))
    const col=[0xd97553,0x6ea4ac,0xffc472,0x638097][(i+8)%4]
    box(col,x,h/2,-5.794,2.857,h,3.062)
    for(let j=3;j<h-.35;j+=.831)for(let a=-1;a<=1;a++)box(night&&cos(j*i+a)>-.2?0xffcb5a:0x304c6d,x+.776*a,j,-4.241,.501,.531,.057)
    box(ink,x,1.19,-4.213,2.477,1.958,.121)
    for(const a of [-1,1])box(glass,x+a*.621,1.19,-4.142,1.145,1.771,.035)
    sign(i===0&&opts.sign?opts.sign:['KOPI','ROTI','BUKU','KIOS'][(i+8)%4],i%2?ink:accent,x,2.401,-4.047,2.411,.477)
    for(let j=-4;j<=4;j++)box(j%2?white:accent,x+j*.29,2.031,-3.923,.286,.079,.674).rotation.x=.23
   }
   for(let i=-4;i<=4;i++){lamp(i*5+1.45,-2.667);tree(i*5-1.46,-3.184,.835)}
   for(let i=-3;i<=3;i++)box(white,2.03,.005,i*.45,1.248,.01,.196)
  }else{
   for(let i=-6;i<=6;i++){
    orb(i%2?0x468f81:0x6ca763,i*3.3,0,-10,3.5,3.2+sin(i*2),3)
    tree(i*2.7+.548,-5.76,1+.2*sin(i))
    lamp(i*5+2.16,-2.967)
   }
   box(0x87969f,0,.73,-2.558,38,.206,.109)
   for(let i=-12;i<=12;i++)box(ink,i*1.204,.452,-2.586,.087,.57,.114)
   for(const i of [-1,1])box(ink,i*1.24,1.932,-3.565,.091,3.68,.124)
   sign(opts.sign||'KOTA   ↑',accent,0,3.571,-3.49,2.92,.833)
  }
 }
 if(s.siteState){
  if(!indoor(s))clouds()
  buildPro(scene,s,{box,orb,cylinder,sign,tree,plant,pane,shade})
  return
 }
 if(level>=2){
  for(const side of [-1,1]){
   if(type==='school')box(0x745039,side*2.22,.044,-1.38,1.25,.088,1.46,.042)
   if(type==='house'||type==='school')for(let i=0;i<16;i++){
    const x=side*((type==='school'?1.67:1.89)+i*.069),z=-1.38+.53*sin(i*8)
    orb(i%3?leaf:0x9ccc51,x,.112,z,.063,.18,.043).rotation.z=.5*cos(i)
    if(i%3===0)orb(i%2?gold:0xff6470,x,.254,z,.079)
    if(i%4===0)orb(0x938476,x,type==='school'?.11:.044,z+.158,.122,.07,.083)
   }
   if(type==='highway'||type==='city'){
    cylinder(wood,side*2.12,2.56,-3.82,.044,5.12)
    for(let i=0;i<14;i++){
     const x=(i+.5)*.152
     box(ink,x*side,4.74+.082*x*x,-3.82,.16,.018,.019).rotation.z=side*.162*x
    }
   }
  }
  if(type==='bedroom'||type==='kitchen'){
   const x=type==='bedroom'?1.24:-1.48
   box(wood,x,3.61,-3.51,1.25,.074,.36)
   for(let j=0;j<4;j++)box([accent,gold,white,0xcb6654][j],x-.45+j*.129,3.83,-3.48,.118,.353,.18)
   plant(x+.317,3.65,-3.48,.53)
  }
 }
 clouds()
 const kit={box,orb,cylinder,sign,tree,plant,pane,shade}
 if(places.includes(type))district(s,kit)
 else if(type==='house'||type==='school')building(type==='school')
 else if(indoor(s))interior(type==='kitchen')
 else avenue(type==='city')
 if(s.live)populate(scene,s,kit)
}
