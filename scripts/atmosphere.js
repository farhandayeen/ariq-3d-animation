// Copyright 2026 Farhan Ariq Fedayeen • Apache-2.0
import * as T from 'three'
const {sin,cos,PI}=Math
const fract=x=>x-Math.floor(x)
export function climate(s,inside,state){
 const a=s.atmosphere
 const rain=inside?0:(a.rain??state?.rain??Number(s.weather==='rain'))
 return {rain,wind:inside?0:(a.wind??state?.wind??0),dust:a.dust??0,
  splash:rain*(a.splash??.55),ripples:rain*(a.ripples??.6),
  mist:inside?0:(a.mist??Number(s.weather==='fog')),
  leaves:inside?0:(a.leaves??0),fireflies:inside?0:(a.fireflies??0)}
}

// One fixed pool per viewer. Every transform depends on the absolute frame.
export function atmosphere(){
 const root=new T.Group(),tmp=new T.Object3D()
 function batch(geo,capacity,color,opacity,options={}){
  const mat=new T.MeshBasicMaterial({color,transparent:true,opacity,depthWrite:false,side:T.DoubleSide,...options})
  const mesh=new T.InstancedMesh(geo,mat,capacity)
  mesh.frustumCulled=false
  // Keep transparent sorting independent of the first frame visited.
  mesh.boundingSphere=new T.Sphere(new T.Vector3(0,2,0),12)
  mesh.instanceMatrix.setUsage(T.DynamicDrawUsage)
  root.add(mesh)
  return (x,y,z,w,h,d,rx=0,ry=0,rz=0)=>{
   tmp.position.set(x,y,z);tmp.scale.set(w,h,d);tmp.rotation.set(rx,ry,rz)
   tmp.updateMatrix();mesh.setMatrixAt(mesh.count++,tmp.matrix)
  }
 }
 const pixels=new Uint8Array(64*64*4)
 for(let y=0;y<64;y++)for(let x=0;x<64;x++){
  const a=Math.max(0,1-Math.hypot(x-31.5,y-31.5)/31.5)
  pixels.set([255,255,255,255*a*a],4*(64*y+x))
 }
 const map=new T.DataTexture(pixels,64,64)
 map.magFilter=T.LinearFilter;map.needsUpdate=true
 const plane=new T.PlaneGeometry(),orb=new T.IcosahedronGeometry(1,0)
 const rain=[0,1,2].map(i=>batch(plane,220,0xcdeaff,.28+i*.11))
 const spray=batch(orb,1320,0xe0f6ff,.8)
 const ring=batch(new T.RingGeometry(.78,1,32),660,0xcbe7ff,.62)
 const leaf=[0xa3bc46,0xe59a36,0x947329].map(c=>batch(orb,40,c,1,{transparent:false,depthWrite:true}))
 const breeze=batch(plane,144,0xeaffff,.29)
 const fog=batch(plane,22,0xd9eeff,.32,{map})
 const mote=batch(orb,175,0xfff4bf,.88)
 const light=batch(orb,56,0xffff94,1)
 const halo=batch(plane,56,0xffd747,.85,{map,blending:T.AdditiveBlending})
 function update(a,t,floor){
  for(const m of root.children)m.count=0
  const wind=a.wind*(1+.22*sin(t*2.4)),base=floor+.009
  for(let i=0;i<660*a.rain;i++){
   const layer=i%3,z=-3.6+2.1*layer+2*fract(i*.754877+.1)
   const p=fract(t*(1.42+.15*layer)+fract(i*.618034)*13)
   const x=6*(fract(i*.414214+.23)-.5),y=5*(1-p)
   const slope=.23*wind
   rain[layer](x-y*slope,base+y,z,.005+.002*layer,Math.min(y*2,.105+.046*layer),1,0,0,Math.atan(slope))
   // The preceding drop hit (x,z) at phase zero.
   if(p<.32&&i<660*a.splash){
    const q=p/.32
    for(const side of [-1,1])spray(x+side*.084*q,base+.31*q*(1-q),z,.009,.019*(1-q),.009)
   }
   if(p<.72&&i<190*a.ripples){
    const r=.028+.205*p
    ring(x,base,z,r,r,1,-PI/2)
   }
  }
  for(let i=0;i<12*Math.abs(a.wind);i++){
   const p=fract(t*(.42+.37*Math.abs(a.wind))+i*.618)
   const x=Math.sign(a.wind)*(p*8-4)
   for(let j=0;j<12;j++){
    const dx=(j-6)*.048
    breeze(x+dx,.52+2.5*fract(i*.417)+.12*sin(2*(x+dx)+i),-1.2+i*.14,
     .05,.006*sin(PI*(j+.5)/12),1,0,0,.24*cos(2*(x+dx)+i))
   }
  }
  for(let i=0;i<120*a.leaves;i++){
   const age=fract(t*(.14+.03*sin(i))+i*.618)
   const x=7*(fract(i*.75488+age*a.wind*.74)-.5)+.18*sin(t*3+i)
   leaf[i%3](x,base+.05+4.8*(1-age),4*fract(i*.414)-2.35,.081,.041,.014,t*3+i,i+t,t*2+i)
  }
  for(let i=0;i<22*a.mist;i++){
   const x=14*(fract(.618*i+t*(.018+.042*a.wind))-.5)
   fog(x,base+.35+1.7*fract(i*.723)+.16*sin(i+t),-3+i*.19,7,2.4,1)
  }
  for(let i=0;i<175*a.dust;i++){
   const r=.006+.008*fract(i*.317)
   mote(6*(fract(.618*i+t*.045*a.wind)-.5)+.09*sin(i+t),base+4*fract(.421*i+t*.048),4*fract(i*.731)-2,r,r,r)
  }
  for(let i=0;i<56*a.fireflies;i++){
   const x=5.7*(fract(i*.618)-.5)+.27*sin(t+i)+wind*.22*sin(.8*t)
   const y=base+.38+2.7*fract(i*.723)+.22*cos(1.35*t+i),z=4*fract(i*.414)-2
   const r=.011+.008*sin(3*t+i*8)
   light(x,y,z,r,r,r);halo(x,y,z,19*r,19*r,1)
  }
  for(const m of root.children){m.visible=m.count>0;m.instanceMatrix.needsUpdate=true}
  return root
 }
 return update
}
