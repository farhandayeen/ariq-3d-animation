import * as T from 'three'
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js'
export function street(s){
s.background=new T.Color(0x9ed9f1);s.fog=new T.FogExp2(0xffdfbc,.045)
s.add(new T.HemisphereLight(0xe0f3ff,0xffcfb2,1.37))
let sun=new T.DirectionalLight(0xffdda4,2.4);sun.position.set(4,6,3);s.add(sun)
sun.castShadow=true;sun.shadow.mapSize.set(1024,1024)
Object.assign(sun.shadow.camera,{left:-6,right:6,top:6,bottom:-6});sun.shadow.normalBias=.028
let {sin,cos,PI,exp}=Math,ink=0x211c27,skin=0xffbc89,blue=0x60c6ec,yellow=0xffab09,red=0xdb3424,white=0xffedbe
function put(p,o,x,y,z){p.add(o);o.position.set(x,y,z);return o}
let group=(p,x=0,y=0,z=0)=>put(p,new T.Group,x,y,z)
let data=Uint8Array.from({length:65536},(_,i)=>128+120*sin(i*i*12.23)),tex=new T.DataTexture(data,256,256,T.RedFormat);tex.needsUpdate=true
function mesh(p,g,k,x,y,z){let o=put(p,new T.Mesh(g,k.isMaterial?k:new T.MeshStandardMaterial({color:k,roughness:.91,metalness:0,...(g.type==='BoxGeometry'&&k!==ink?{bumpMap:tex,bumpScale:.001}: {})})),x,y,z);o.castShadow=o.receiveShadow=true;return o}
function box(p,k,x,y,z,a,b,d,h=0){return mesh(p,h?new RoundedBoxGeometry(a,b,d,2,h):new T.BoxGeometry(a,b,d),k,x,y,z)}
function ball(p,k,x,y,z,a,b=a,d=a){let o=mesh(p,new T.SphereGeometry(1,16,10),k,x,y,z);o.scale.set(a,b,d);return o}
function rod(p,k,a,b,w){let v=new T.Vector3(...a),u=new T.Vector3(...b),o=mesh(p,new T.CylinderGeometry(w,w,v.distanceTo(u),10),k,...v.clone().lerp(u,.5).toArray());o.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),u.sub(v).normalize());return o}
function label(str,bg,fg){let a=document.createElement('canvas');a.width=512;a.height=128;let t=a.getContext('2d');t.fillStyle=bg;t.fillRect(0,0,512,128);t.fillStyle=fg;t.font='900 74px sans-serif';t.textAlign='center';t.fillText(str,256,92,475);return new T.MeshBasicMaterial({map:new T.CanvasTexture(a)})}
let asphalt=new T.MeshStandardMaterial({color:0x9f8979,roughness:.96})
asphalt.bumpMap=tex;asphalt.bumpScale=.003;let road=box(s,asphalt,0,-.1,-4,36,.2,40)
for(let i of [-1,1]){
for(let j=0;j<12;j++)box(s,0xb2977b,i*2.18,.057,3-j*1.08,.83,.115,1.069,.025)
for(let j=0;j<3;j++){
let z=-3.6-5*j,x=i*2.05
rod(s,0x705649,[x,0,z],[x,6.7,z],.072)
box(s,ink,x,5.66,z,1.26,.085,.11)
for(let k=-1;k<2;k++){
let pts=[];for(let l=0;l<=10;l++)pts.push(new T.Vector3(x+k*.48,5.76-.58*sin(l*PI/10),z-l*.5))
mesh(s,new T.TubeGeometry(new T.CatmullRomCurve3(pts),14,.016,5),ink,0,0,0)
}
}}
for(let k=0;k<3;k++){
let pts=[];for(let l=0;l<=15;l++)pts.push(new T.Vector3(-4+l*.55,6.2+k*.24-1.19*sin(l*PI/15)-l*.083,-4-l*.33))
mesh(s,new T.TubeGeometry(new T.CatmullRomCurve3(pts),20,.02,5),ink,0,0,0)}
box(s,0xe2ac73,0,2.3,-14,15,5,2)
for(let i=-4;i<=4;i++)box(s,[0xe58b62,0xffc269,0x78afa4][(i+6)%3],i*1.48,4.73,-12.8,1.46,1.23,.33)
for(let i of [-1,1])for(let j=0;j<4;j++){
let p=group(s,i*(4-j*.22),0,-2-j*4),k=[red,blue,yellow,0x218776][(j+i+1)%4]
p.rotation.y=-i*.45
box(p,white,0,2,0,3.8,4,3);box(p,0x352438,0,1.3,1.52,3,2.6,.1)
box(p,k,0,3.63,1.58,3.6,.77,.15)
mesh(p,new T.PlaneGeometry(3.35,.72),label(['KEDAI','SOTO','BAKSO','KOPI'][j],'#89271e','#ffdd89'),0,3.63,1.67)
box(p,0xb5482d,0,3.03,2.12,4,.18,1.59).rotation.x=.28
for(let n=-10;n<=10;n++)rod(p,0xa33d29,[n*.185,3.35,1.38],[n*.185,2.91,2.9],.056)
for(let k of [-1,1])box(p,0x563323,k*1.54,1.41,2.53,.125,2.82,.128)
p.scale.y=1.14
box(p,k,0,.49,2,3,.98,.85,.08)
for(let n=0;n<12;n++)ball(p,n%3?yellow:red,n*.22-1.25,1.08,2.23,.14)
for(let n=0;n<7;n++)ball(p,n%2?0x528132:0x8aa72b,1.7*cos(n*5),4.4+sin(n*3),0,1.25)
}
for(let z of [-3,-7,-11])for(let i=-9;i<=9;i++){let y=3.58+.008*i*i;rod(s,ink,[i*.48,y,z],[(i+1)*.48,3.58+.008*(i+1)**2,z],.014);mesh(s,new T.ConeGeometry(.26,.5,3),[yellow,red,blue,white][(i+9)%4],i*.48,y-.23,z).rotation.z=PI}
let leaves=new T.InstancedMesh(new T.SphereGeometry(1,7,4),new T.MeshStandardMaterial(),540),obj=new T.Object3D;s.add(leaves)
for(let i=0;i<540;i++){obj.position.set((i%2?1:-1)*(2.53+1.15*cos(i*4.1)),5.03+.66*sin(i*14),-1.8-12*(i%101)/100);obj.rotation.set(sin(i),i,cos(i*4)*1.67);obj.scale.set(.115,.29,.062);obj.updateMatrix();leaves.setMatrixAt(i,obj.matrix);leaves.setColorAt(i,new T.Color([0x3c603d,0x617440,0x8da747][i%3]))}
for(let i of [-1,1]){
let p=group(s,1.63*i,0,-3.24)
box(p,i>0?0x348b69:red,0,.592,0,1.03,.56,1.1,.046)
for(let a of [-1,1])for(let b of [-1,1])box(p,0x6f3b25,.42*a,.21,b*.45,.093,.4,.083)
for(let j=0;j<25;j++)ball(p,[yellow,0x86bd47,red][j%3],(j%5-2)*.19,.913+.045*sin(j),(.19*Math.floor(j/5)-.4),.107)
let q=group(s,1.24*i,0,-6)
box(q,skin,0,1.706,0,.689,.62,.53,.146);box(q,ink,0,2,0,.73,.26,.57,.085)
box(q,i>0?blue:yellow,0,1,0,.57,.766,.416,.079)
for(let a of [-1,1]){ball(q,ink,.136*a,1.73,.266,.026,.044,.014);box(q,ink,.134*a,.352,0,.25,.7,.32,.051);box(q,skin,.351*a,1,0,.157,.57,.203,.068)}
}
for(let i=-3;i<=3;i++)box(s,[0xf46543,0x6bc089,0xf6c355,0x7880cf][(i+3)%4],i*.88,3.27,-8,.814,1,.04)
}
