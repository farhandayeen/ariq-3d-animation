// Copyright 2026 Farhan Ariq Fedayeen • Apache-2.0
import * as T from 'three'
import {indoor} from './worlds.js'

// Linear panorama with a broad sky, a ground bounce and a warm softbox.
// Three.js filters it into roughness mip levels for MeshStandardMaterial.
function panorama(){
 const w=128,h=64,pixels=new Float32Array(4*w*h)
 for(let j=0;j<h;j++)for(let i=0;i<w;i++){
  const x=i/w,y=j/h
  const sky=Math.max(0,y-.45),floor=Math.max(0,.5-y)
  const key=3.6*Math.exp(-(((x-.34)/.085)**2+((y-.69)/.115)**2))
  const edge=1.7*Math.exp(-(((x-.8)/.04)**2+((y-.56)/.19)**2))
  pixels.set([.24+sky*.46+floor*.35+key+edge*.46,.19+sky*.85+floor*.19+key*.79+edge*.77,
   .15+sky*1.3+floor*.12+key*.55+edge,1],4*(j*w+i))
 }
 const tex=new T.DataTexture(pixels,w,h,T.RGBAFormat,T.FloatType)
 tex.mapping=T.EquirectangularReflectionMapping;tex.needsUpdate=true
 return tex
}
const profiles={plastic:[.34,0,.001],skin:[.69,0,.00065],fabric:[.83,0,.007],wood:[.62,0,.009],metal:[.26,.79,0],
 glass:[.16,.18,0],hair:[.44,.02,.005],ceramic:[.28,.04,.003],road:[.85,0,.012],brick:[.86,0,.013],roof:[.71,.03,.009]}
export function polish(m,actor,wet=false){
 if(m.userData.signature)return
 const kind=m.userData.finish
 if(profiles[kind]){
  const [rough,metal,bump]=profiles[kind]
  m.roughness=kind==='road'&&wet?.23:rough
  m.metalness=metal
  if(bump&&m.map){m.bumpMap=m.map;m.bumpScale=bump;m.roughnessMap=m.map}
 }else m.roughness=.77
 m.userData.signature=true
 if(actor){
  const skin=kind==='skin'
  m.customProgramCacheKey=()=>skin?'ariq-skin-250':'ariq-toon-250'
  m.onBeforeCompile=shader=>{
   shader.fragmentShader=shader.fragmentShader.replace('#include <opaque_fragment>',`
    // Soften transitions between bands while retaining indirect and specular light.
    float exposureBand=dot(reflectedLight.directDiffuse,vec3(.2126,.7152,.0722))/
       max(.06,dot(diffuseColor.rgb,vec3(.2126,.7152,.0722)));
    float stepsLit=.22+.36*smoothstep(.13,.31,exposureBand)+.34*smoothstep(.48,.71,exposureBand);
    outgoingLight+=diffuseColor.rgb*(stepsLit-exposureBand)*.21;
    float fresnelEdge=pow(1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.),3.);
    outgoingLight+=vec3(.081,.052,.029)*fresnelEdge;
    ${skin?`
    float wrap=smoothstep(-.6,.55,dot(normal,normalize(vec3(-.48,.72,.4))));
    outgoingLight+=diffuseColor.rgb*vec3(.17,.063,.044)*(1.-wrap)+vec3(.16,.043,.018)*fresnelEdge;
    outgoingLight=mix(outgoingLight,diffuseColor.rgb*.86,.09);`:''}
    #include <opaque_fragment>`)
  }
 }
 m.needsUpdate=true
}
const fragmentShader=`
 varying vec2 v;
 uniform sampler2D rgb,depthMap;
 uniform vec2 texel,sun,planes;
 uniform float focus,ao,bloom,dof,shafts,exposure,warmth;
 float depthAt(vec2 p){
  float z=texture2D(depthMap,p).r;
  return planes.x*planes.y/(planes.y-z*(planes.y-planes.x));
 }
 float luma(vec3 c){return dot(c,vec3(.2126,.7152,.0722));}
 void main(){
  float d=depthAt(v);
  vec3 c=texture2D(rgb,v).rgb;
  // Edge-directed antialiasing, followed by depth-aware lens sampling.
  vec3 n=texture2D(rgb,v+vec2(0.,texel.y)).rgb;
  vec3 s=texture2D(rgb,v-vec2(0.,texel.y)).rgb;
  vec3 e=texture2D(rgb,v+vec2(texel.x,0.)).rgb;
  vec3 w=texture2D(rgb,v-vec2(texel.x,0.)).rgb;
  vec2 grad=vec2(luma(n)-luma(s),luma(w)-luma(e));
  vec2 axis=texel*grad/max(.001,length(grad))*.62;
  vec3 aa=.5*(texture2D(rgb,v+axis).rgb+texture2D(rgb,v-axis).rgb);
  c=mix(c,aa,.55*smoothstep(.055,.31,length(grad)));
  float coc=dof*smoothstep(.65,4.6,abs(d-focus));
  float occ=0.,weight=4.,beam=0.;
  vec3 lens=c*4.,glow=vec3(0.);
  vec2 ratio=vec2(1.,.5625);
  for(int i=0;i<16;i++){
   float k=float(i)+.5;
   vec2 dir=vec2(cos(k*2.4),sin(k*2.4))*ratio;
   vec2 delta=dir*sqrt(k/16.);
   float diff=d-depthAt(v+delta*clamp(.19/d,.008,.045));
   occ+=smoothstep(.018,.125,diff)*(1.-smoothstep(.24,.88,diff));
   vec2 sampleUV=v+delta*coc*.014;
   float tap=1.-smoothstep(.45,1.7,abs(depthAt(sampleUV)-d));
   lens+=texture2D(rgb,sampleUV).rgb*tap;weight+=tap;
   vec3 hot=texture2D(rgb,v+delta*.039).rgb;
   glow+=hot*smoothstep(.87,1.58,luma(hot));
   float distanceAlong=k/16.;
   float lit=depthAt(mix(v,sun,distanceAlong*.83));
   beam+=smoothstep(.63,.99,lit/planes.y)*exp(-distanceAlong*1.6);
  }
  c=mix(c,lens/weight,smoothstep(0.,.18,coc));
  c*=1.-ao*min(.52,occ*.047);
  c+=bloom*glow/16.;
  // Screen-space light scattering, attenuated behind near subjects.
  float falloff=exp(-2.85*length((sun-v)/ratio));
  c+=shafts*vec3(1.,.74,.39)*beam*.054*falloff*(1.-exp(-.11*d));
  c*=exposure*vec3(1.+.066*warmth,1.,1.-.075*warmth);
  c+=vec3(.006,.011,.022)*(1.-smoothstep(.0,.25,luma(c)));
  c=max(c,vec3(0.));
  c=c*(1.+.24*c)/(1.+.55*c);
  c=mix(vec3(luma(c)),c,1.065);
  gl_FragColor=vec4(max(c,vec3(0.)),1.);
  #include <colorspace_fragment>
 }`
export function signature(renderer,options,w,h){
 const hdr=renderer.extensions.has('EXT_color_buffer_float')
 const env=panorama()
 const target=new T.WebGLRenderTarget(w,h,{type:hdr?T.HalfFloatType:T.UnsignedByteType,
  depthTexture:new T.DepthTexture(w,h),samples:0})
 const uniforms={}
 for(const [key,value] of Object.entries({rgb:target.texture,depthMap:target.depthTexture,
  texel:new T.Vector2(1/w,1/h),sun:new T.Vector2(.17,.89),planes:new T.Vector2(.03,25),
  focus:10,ao:options.ao??.72,bloom:options.bloom??.16,dof:options.dof??.68,
  shafts:0,exposure:options.exposure??1.04,warmth:options.warmth??.64}))uniforms[key]={value}
 const quad=new T.Mesh(new T.PlaneGeometry(2,2),new T.ShaderMaterial({uniforms,fragmentShader,
  vertexShader:'varying vec2 v; void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}',depthTest:false,depthWrite:false}))
 quad.frustumCulled=false
 const camera=new T.Camera()
 function prepare(world,s){
  const night=s.time==='night'
  world.environment=env;world.environmentIntensity=night?.32:indoor(s)?.46:.61
  world.traverse(o=>{
   if(o.isHemisphereLight)o.intensity*=.79
   if(o.isDirectionalLight){
    o.shadow.mapSize.setScalar(options.shadowSize??1024)
    o.shadow.normalBias=.012;o.shadow.bias=-.00018
    o.shadow.radius=3
    o.intensity*=.91
   }
   if(o.material?.isMeshStandardMaterial)polish(o.material,false,s.weather==='rain')
  })
 }
 function render(world,actors,cam,s,t){
  for(const [o,x] of world.userData.moving)o.position.x=x+(o.userData.cloud?.36*Math.sin(.64*t):.065*Math.sin(2*t+o.position.z))
  for(const light of actors.children)if(light.isLight){
   light.visible=light.isDirectionalLight&&light.position.z<0
   light.intensity=.64
  }
  actors.traverseVisible(o=>{
   if(!o.material?.isMeshStandardMaterial)return
   polish(o.material,true)
   o.castShadow=true;o.receiveShadow=true
  })
  uniforms.planes.value.set(cam.near,cam.far)
  uniforms.focus.value=options.focus??cam.userData.focus??cam.position.length()
  uniforms.shafts.value=!indoor(s)&&['morning','evening'].includes(s.time)&&(!s.weather||s.weather==='clear')?(options.rays??.8):0
  world.add(actors)
  try{renderer.setRenderTarget(target);renderer.render(world,cam)}
  finally{world.remove(actors);renderer.setRenderTarget(null)}
  renderer.render(quad,camera)
 }
 return {prepare,render,hdr}
}
