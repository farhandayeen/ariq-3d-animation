// Copyright 2026 Farhan Ariq Fedayeen • Apache-2.0
import * as T from 'three'
import {indoor} from './worlds.js'
const {sin,cos}=Math
const tiles=new Map()
function tile(kind){
 if(tiles.has(kind))return tiles.get(kind)
 const n=128,data=new Uint8Array(n*n*4)
 for(let y=0;y<n;y++)for(let x=0;x<n;x++){
  const hash=sin(x*31+y*71)*4193,grain=hash-Math.floor(hash)
  const pattern={
   fabric:12*(x%4===0||y%4===0)+grain*9,
   wood:14+10*cos(y*.49+2*sin(x*.098)+sin(y*.098))+grain*6,
   hair:12+10*sin(x*1.57+2*sin(y*.049))+grain*8,
   brick:y%16===0||(x+(y>>4)%2*16)%32===0?40:grain*10,
   roof:y%16<2?56:15+13*cos(x*.3927),
    plastic:grain*5,skin:grain*6,road:grain*55,ceramic:x%32===0||y%32===0?30:grain*4
  }[kind]
  data.set([255-pattern,255-pattern,255-pattern,255],4*(y*n+x))
 }
 const tex=new T.DataTexture(data,n,n)
 tex.wrapS=tex.wrapT=T.RepeatWrapping
 const r={road:16,wood:7,roof:2,ceramic:5}[kind]||1
 tex.repeat.set(r,r);tex.generateMipmaps=true;tex.minFilter=T.LinearMipmapLinearFilter;tex.magFilter=T.LinearFilter
 tex.needsUpdate=true;tex.userData.shared=true;tiles.set(kind,tex);return tex
}
function finish(m,kind,level){
 if(m.userData.finish)return
 m.userData.finish=kind
 if(kind==='metal'||kind==='glass'){
  m.metalness=kind==='metal'?.56:.13;m.roughness=kind==='metal'?.32:.14
 }else{
  m.roughness={skin:.62,ceramic:.31,hair:.49,wood:.68}[kind]??.87
  m.map=tile(kind)
  if(level>=3){m.bumpMap=m.map;m.bumpScale=kind==='skin'?.001:.006}
 }
 m.needsUpdate=true
}
import {signature} from './signature.js'
export function visuals(renderer,doc,w,h){
 const cinema=doc.cinema&&signature(renderer,doc.cinema,w,h)
 const level=cinema?3:['','draft','standard','high','cinematic'].indexOf(doc.quality)
 if(level<1)return null
 const fine=level>=3
 renderer.shadowMap.enabled=fine
 renderer.shadowMap.type=T.PCFSoftShadowMap
 const target=fine&&!cinema&&new T.WebGLRenderTarget(w,h,{depthTexture:new T.DepthTexture(w,h),samples:level===4?4:0})
 const uniforms={farPlane:{value:25},rgb:{value:target.texture},depthMap:{value:target.depthTexture},focus:{value:10},amount:{value:level===4?1:.58},mist:{value:0},rays:{value:0},sun:{value:new T.Vector2()}}
 const mat=new T.ShaderMaterial({uniforms,vertexShader:`
 varying vec2 v;
 void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}`,
 fragmentShader:`
 varying vec2 v;
 uniform sampler2D rgb,depthMap;
 uniform float focus,amount,mist,rays,farPlane;
 uniform vec2 sun;
 float z(vec2 p){return farPlane==25.?.75/(25.-texture2D(depthMap,p).r*24.97):(.03*farPlane)/(farPlane-texture2D(depthMap,p).r*(farPlane-.03));}
 void main(){
 float d=z(v),blur=amount*smoothstep(1.4,9.,abs(d-focus));
 vec3 c=texture2D(rgb,v).rgb,soft=c*4.,glow=vec3(0.);
 float occ=0.,light=0.;
 for(int i=0;i<12;i++){
  float k=float(i),a=k*2.4;
  vec2 delta=vec2(cos(a),sin(a)*.5625)*(.003+.001*k);
  float gap=d-z(v+delta);
  occ+=smoothstep(.018,.12,gap)*(1.-smoothstep(.22,1.2,gap));
  soft+=texture2D(rgb,v+delta*blur*.44).rgb;
  glow+=max(texture2D(rgb,v+delta*2.).rgb-.76,0.);
  light+=step(19.,z(mix(v,sun,k*.045)));
 }
 c=soft/16.*(1.-occ*.035)+glow*.032*amount;
 c+=rays*vec3(1.,.75,.39)*light*.025*max(0.,1.-distance(v,sun));
 c=mix(c,vec3(.62,.75,.83),mist*smoothstep(3.,20.,d));
 c=c*(1.+.16*c)/(1.+.18*c);
 c=(c-.18)*1.065+.18+vec3(.009,.003,.006);
 gl_FragColor=vec4(c,1.);
 #include <colorspace_fragment>
 }`})
 const quad=new T.Mesh(new T.PlaneGeometry(2,2),mat),camera=new T.Camera()
 quad.frustumCulled=false
 function prepare(world,s){
  const night=s.time==='night',rain=s.weather==='rain'
  const moving=[]
  world.traverse(o=>{
   if(o.isDirectionalLight&&fine){
    o.castShadow=true
    Object.assign(o.shadow.camera,{left:-7,right:7,top:7,bottom:-7,near:.1,far:24})
    o.shadow.camera.updateProjectionMatrix()
    const size=level===4?2048:1024
    o.shadow.mapSize.set(size,size);o.shadow.normalBias=.024;o.shadow.bias=-.0003
    o.position.multiplyScalar(1.55)
   }
   if(!o.isMesh)return
   const m=o.material,k=m.color?.getHex()
   if(o.userData.wind||o.userData.cloud)moving.push([o,o.position.x])
   if(!m.isMeshStandardMaterial)return
   o.receiveShadow=fine;o.castShadow=fine&&o.position.y>.04&&!o.userData.cloud
   const kind=o.userData.signatureSurface||({0x985337:'wood',0xd4a26e:'wood',0x495465:'road',0x71bace:'glass',0x304c6d:'glass',0xffce72:'glass',0x25374e:'metal',0x87969f:'metal',0xffcd82:'brick',0xffdfa2:'brick',0xffe3b3:'ceramic'})[k]
   if(!o.userData.signatureSurface&&o.geometry.type==='ConeGeometry'){o.material=m.clone();finish(o.material,'roof',level)}
   else if(kind)finish(m,kind,level)
   if(night&&[0xffcb5a,0xffce72,0xffdb76].includes(k)){m.emissive.setHex(k);m.emissiveIntensity=1.3}
   if(kind==='road'&&rain)m.roughness=.19
  })
  cinema?.prepare(world,s)
  world.userData.moving=moving
  if(s.weather==='fog')world.fog=new T.FogExp2(0xc3daeb,.043)
  if(indoor(s)&&!night){
   const lamp=new T.SpotLight(0xffedbb,44,10,.72,.7)
   lamp.position.set(s.world==='kitchen'?0:-.84,3,-3.25)
   lamp.target.position.set(.95,.1,.6);world.add(lamp,lamp.target)
  }
 }
 function background(world,cam,s,t){
  for(const [o,x] of world.userData.moving)o.position.x=x+(o.userData.cloud?.36*sin(.64*t):.065*sin(2*t+o.position.z))
  if(!fine){renderer.render(world,cam);return}
  uniforms.farPlane.value=cam.far
  uniforms.focus.value=cam.userData.focus??cam.position.length()
  uniforms.mist.value=s.weather==='fog'?.55:0
  uniforms.rays.value=!indoor(s)&&['morning','evening'].includes(s.time)&&(!s.weather||s.weather==='clear')?1:0
  uniforms.sun.value.set(.17,.89)
  renderer.setRenderTarget(target);renderer.render(world,cam);renderer.setRenderTarget(null)
  renderer.render(quad,camera)
 }
 function actors(scene,s){
  scene.traverseVisible(o=>{
   const m=o.material
   if(!m?.isMeshStandardMaterial)return
   const k=m.color.getHex()
   if(!m.userData.finish&&!m.map)finish(m,o.userData.surface||(k===owner(o,scene).userData.skinColor?'skin':[0x9bd8ee,0x23415a].includes(k)?'glass':[0x261e32,0x332334].includes(k)?'hair':'fabric'),level)
   o.userData.baseGlow??=m.emissive.getHex()
   if(s.time==='night'&&[0xffeca1,0xffefa7,0xffdd88].includes(k))m.emissive.setHex(0xffc75d)
   else m.emissive.setHex(o.userData.baseGlow)
  })
 }
 return {level,prepare,background,actors,cinema}
}
export function weatherFX(ctx,s,t,back){
 if(indoor(s)||s.weather!=='rain')return
 ctx.save()
 if(['city','highway','street'].includes(s.world)){
  ctx.beginPath();ctx.rect(0,1110,1080,810);ctx.clip();ctx.globalAlpha=.22;ctx.translate(0,2190);ctx.scale(1,-1)
  ctx.drawImage(back,0,0,1080,1920);ctx.restore();ctx.save()
 }
 for(let i=0;i<32;i++){
  const x=(i*271)%1080,y=1185+i*169%723,p=(t*2.15+i*.618)%1
  ctx.strokeStyle='rgba(207,239,255,'+.62*(1-p)+')';ctx.lineWidth=3
  ctx.beginPath();ctx.ellipse(x,y,44*p,9*p,0,0,6.29);ctx.stroke()
  for(const side of [-1,1]){
   ctx.fillStyle=ctx.strokeStyle;ctx.fillRect(x+side*p*29,y-85*p*(1-p),4,7)
  }
 }
 ctx.restore()
}
function owner(o,scene){while(o.parent&&o.parent!==scene)o=o.parent;return o}
export function validate(scene,world,cam,s){
 scene.updateMatrixWorld(true);const parts=[]
 for(const layer of [world,scene])layer.traverseVisible(o=>{
  const m=o.material
  if(!m)return
  if((m.userData.finish&&!['metal','glass'].includes(m.userData.finish)&&!m.map)||(m.map&&!m.map.image?.width))throw Error('Tekstur hilang')
  if(o.userData.body){
   const b=o.geometry.boundingBox|| (o.geometry.computeBoundingBox(),o.geometry.boundingBox)
   const a=b.clone().applyMatrix4(o.matrixWorld)
   for(const p of parts)if(p.box.intersectsBox(a.clone().expandByScalar(-.09))&&s.actors.length>1&&!s.motion&&p.root!==owner(o,scene))throw Error('Badan bertumpuk')
   parts.push({box:a,root:owner(o,scene)})
  }
 })

 for(const root of scene.children.filter(x=>x.visible&&x.isGroup)){
  root.updateMatrixWorld(true)
  let low=Infinity;root.traverseVisible(o=>{if(o.isMesh&&o.material.side!==T.BackSide)low=Math.min(low,new T.Box3().setFromObject(o,true).min.y)})
  if(!s.motion&&!s.live?.route&&s.actors.every(a=>["idle","wave","talk","think"].includes(a.action)&&!a.vehicle)&&low>.092)throw Error("Karakter melayang")
  const p=root.position.clone().project(cam)
  if(!Number.isFinite(p.x)||Math.abs(p.x)>1)throw Error('Subjek di luar kamera')
 }
 world.traverseVisible(o=>{
  if(!o.userData.custom)return
  const prop=new T.Box3().setFromObject(o)
  if(parts.some(({box})=>box.clone().expandByScalar(-.05).intersectsBox(prop)))throw Error('Properti menembus badan')
 })
 for(const {box} of parts){
  const b=box.clone().applyMatrix4(cam.matrixWorldInverse).applyMatrix4(cam.projectionMatrix)
  if(!s.lens&&s.camera!=='close'&&(b.min.x< -1.04||b.max.x>1.04||b.max.y>1.04||b.min.y< -1.04))throw Error('Badan terpotong')
 }
}
