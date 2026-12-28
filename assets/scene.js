(()=>{var Gf=0,oh=1,Wf=2;var gu=1,hc=2,$n=3,_i=0,ge=1,Pn=2,gi=0,Ts=1,ah=2,lh=3,ch=4,Xf=5,Bi=100,qf=101,Yf=102,Zf=103,Jf=104,$f=200,jf=201,Kf=202,Qf=203,Ga=204,Wa=205,td=206,ed=207,nd=208,id=209,sd=210,rd=211,od=212,ad=213,ld=214,Xa=0,qa=1,Ya=2,Rs=3,Za=4,Ja=5,$a=6,ja=7,xu=0,cd=1,hd=2,xi=0,ud=1,fd=2,dd=3,pd=4,md=5,gd=6,xd=7;var _u=300,Ps=301,Is=302,gr=303,Ka=304,Wo=306,xr=1e3,Vi=1001,Qa=1002,sn=1003,_d=1004;var kr=1005;var _n=1006,ha=1007;var Kn=1008;var In=1009,vu=1010,yu=1011,_r=1012,uc=1013,Hi=1014,vn=1015,Ji=1016,fc=1017,dc=1018,Ds=1020,Mu=35902,bu=1021,Su=1022,nn=1023,wu=1024,Tu=1025,Es=1026,Ls=1027,Ar=1028,pc=1029,Eu=1030,mc=1031;var gc=1033,fo=33776,po=33777,mo=33778,go=33779,tl=35840,el=35841,nl=35842,il=35843,sl=36196,rl=37492,ol=37496,al=37808,ll=37809,cl=37810,hl=37811,ul=37812,fl=37813,dl=37814,pl=37815,ml=37816,gl=37817,xl=37818,_l=37819,vl=37820,yl=37821,xo=36492,Ml=36494,bl=36495,Au=36283,Sl=36284,wl=36285,Tl=36286;var _o=2300,El=2301,ua=2302,hh=2400,uh=2401,fh=2402;var vd=3200,yd=3201;var Cu=0,Md=1,mi="",Le="srgb",ks="srgb-linear",Xo="linear",ee="srgb";var as=7680;var dh=519,bd=512,Sd=513,wd=514,Ru=515,Td=516,Ed=517,Ad=518,Cd=519,ph=35044;var mh="300 es",Qn=2e3,vo=2001,vi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},Ie=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],gh=1234567,hr=Math.PI/180,Us=180/Math.PI;function $i(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ie[i&255]+Ie[i>>8&255]+Ie[i>>16&255]+Ie[i>>24&255]+"-"+Ie[t&255]+Ie[t>>8&255]+"-"+Ie[t>>16&15|64]+Ie[t>>24&255]+"-"+Ie[e&63|128]+Ie[e>>8&255]+"-"+Ie[e>>16&255]+Ie[e>>24&255]+Ie[n&255]+Ie[n>>8&255]+Ie[n>>16&255]+Ie[n>>24&255]).toLowerCase()}function Ae(i,t,e){return Math.max(t,Math.min(e,i))}function xc(i,t){return(i%t+t)%t}function Rd(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function Pd(i,t,e){return i!==t?(e-i)/(t-i):0}function ur(i,t,e){return(1-e)*i+e*t}function Id(i,t,e,n){return ur(i,t,1-Math.exp(-e*n))}function Dd(i,t=1){return t-Math.abs(xc(i,t*2)-t)}function Ld(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function Ud(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function Nd(i,t){return i+Math.floor(Math.random()*(t-i+1))}function Fd(i,t){return i+Math.random()*(t-i)}function Od(i){return i*(.5-Math.random())}function Bd(i){i!==void 0&&(gh=i);let t=gh+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function zd(i){return i*hr}function kd(i){return i*Us}function Vd(i){return(i&i-1)===0&&i!==0}function Hd(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Gd(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Wd(i,t,e,n,s){let r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+n)/2),u=o((t+n)/2),f=r((t-n)/2),p=o((t-n)/2),m=r((n-t)/2),g=o((n-t)/2);switch(s){case"XYX":i.set(a*u,l*f,l*p,a*c);break;case"YZY":i.set(l*p,a*u,l*f,a*c);break;case"ZXZ":i.set(l*f,l*p,a*u,a*c);break;case"XZX":i.set(a*u,l*g,l*m,a*c);break;case"YXY":i.set(l*m,a*u,l*g,a*c);break;case"ZYZ":i.set(l*g,l*m,a*u,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function bs(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Be(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var si={DEG2RAD:hr,RAD2DEG:Us,generateUUID:$i,clamp:Ae,euclideanModulo:xc,mapLinear:Rd,inverseLerp:Pd,lerp:ur,damp:Id,pingpong:Dd,smoothstep:Ld,smootherstep:Ud,randInt:Nd,randFloat:Fd,randFloatSpread:Od,seededRandom:Bd,degToRad:zd,radToDeg:kd,isPowerOfTwo:Vd,ceilPowerOfTwo:Hd,floorPowerOfTwo:Gd,setQuaternionFromProperEuler:Wd,normalize:Be,denormalize:bs},dt=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Ae(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ht=class i{constructor(t,e,n,s,r,o,a,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){let u=this.elements;return u[0]=t,u[1]=s,u[2]=a,u[3]=e,u[4]=r,u[5]=l,u[6]=n,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],u=n[4],f=n[7],p=n[2],m=n[5],g=n[8],x=s[0],d=s[3],h=s[6],b=s[1],y=s[4],M=s[7],P=s[2],A=s[5],I=s[8];return r[0]=o*x+a*b+l*P,r[3]=o*d+a*y+l*A,r[6]=o*h+a*M+l*I,r[1]=c*x+u*b+f*P,r[4]=c*d+u*y+f*A,r[7]=c*h+u*M+f*I,r[2]=p*x+m*b+g*P,r[5]=p*d+m*y+g*A,r[8]=p*h+m*M+g*I,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8];return e*o*u-e*a*c-n*r*u+n*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8],f=u*o-a*c,p=a*l-u*r,m=c*r-o*l,g=e*f+n*p+s*m;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return t[0]=f*x,t[1]=(s*c-u*n)*x,t[2]=(a*n-s*o)*x,t[3]=p*x,t[4]=(u*e-s*l)*x,t[5]=(s*r-a*e)*x,t[6]=m*x,t[7]=(n*l-c*e)*x,t[8]=(o*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(fa.makeScale(t,e)),this}rotate(t){return this.premultiply(fa.makeRotation(-t)),this}translate(t,e){return this.premultiply(fa.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},fa=new Ht;function Pu(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function yo(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Xd(){let i=yo("canvas");return i.style.display="block",i}var xh={};function lr(i){i in xh||(xh[i]=!0,console.warn(i))}function qd(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function Yd(i){let t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Zd(i){let t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var Zt={enabled:!0,workingColorSpace:ks,spaces:{},convert:function(i,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===ee&&(i.r=ti(i.r),i.g=ti(i.g),i.b=ti(i.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(i.applyMatrix3(this.spaces[t].toXYZ),i.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===ee&&(i.r=As(i.r),i.g=As(i.g),i.b=As(i.b))),i},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===mi?Xo:this.spaces[i].transfer},getLuminanceCoefficients:function(i,t=this.workingColorSpace){return i.fromArray(this.spaces[t].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,t,e){return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function ti(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function As(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var _h=[.64,.33,.3,.6,.15,.06],vh=[.2126,.7152,.0722],yh=[.3127,.329],Mh=new Ht().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),bh=new Ht().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Zt.define({[ks]:{primaries:_h,whitePoint:yh,transfer:Xo,toXYZ:Mh,fromXYZ:bh,luminanceCoefficients:vh,workingColorSpaceConfig:{unpackColorSpace:Le},outputColorSpaceConfig:{drawingBufferColorSpace:Le}},[Le]:{primaries:_h,whitePoint:yh,transfer:ee,toXYZ:Mh,fromXYZ:bh,luminanceCoefficients:vh,outputColorSpaceConfig:{drawingBufferColorSpace:Le}}});var ls,Al=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{ls===void 0&&(ls=yo("canvas")),ls.width=t.width,ls.height=t.height;let n=ls.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=ls}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=yo("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=ti(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(ti(e[n]/255)*255):e[n]=ti(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Jd=0,Mo=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Jd++}),this.uuid=$i(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(da(s[o].image)):r.push(da(s[o]))}else r=da(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function da(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Al.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var $d=0,We=class i extends vi{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Vi,s=Vi,r=_n,o=Kn,a=nn,l=In,c=i.DEFAULT_ANISOTROPY,u=mi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:$d++}),this.uuid=$i(),this.name="",this.source=new Mo(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new dt(0,0),this.repeat=new dt(1,1),this.center=new dt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ht,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==_u)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case xr:t.x=t.x-Math.floor(t.x);break;case Vi:t.x=t.x<0?0:1;break;case Qa:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case xr:t.y=t.y-Math.floor(t.y);break;case Vi:t.y=t.y<0?0:1;break;case Qa:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};We.DEFAULT_IMAGE=null;We.DEFAULT_MAPPING=_u;We.DEFAULT_ANISOTROPY=1;var ne=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],u=l[4],f=l[8],p=l[1],m=l[5],g=l[9],x=l[2],d=l[6],h=l[10];if(Math.abs(u-p)<.01&&Math.abs(f-x)<.01&&Math.abs(g-d)<.01){if(Math.abs(u+p)<.1&&Math.abs(f+x)<.1&&Math.abs(g+d)<.1&&Math.abs(c+m+h-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let y=(c+1)/2,M=(m+1)/2,P=(h+1)/2,A=(u+p)/4,I=(f+x)/4,E=(g+d)/4;return y>M&&y>P?y<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(y),s=A/n,r=I/n):M>P?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=A/s,r=E/s):P<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(P),n=I/r,s=E/r),this.set(n,s,r,e),this}let b=Math.sqrt((d-g)*(d-g)+(f-x)*(f-x)+(p-u)*(p-u));return Math.abs(b)<.001&&(b=1),this.x=(d-g)/b,this.y=(f-x)/b,this.z=(p-u)/b,this.w=Math.acos((c+m+h-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Cl=class extends vi{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new ne(0,0,t,e),this.scissorTest=!1,this.viewport=new ne(0,0,t,e);let s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:_n,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new We(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new Mo(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},on=class extends Cl{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},bo=class extends We{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=sn,this.minFilter=sn,this.wrapR=Vi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Rl=class extends We{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=sn,this.minFilter=sn,this.wrapR=Vi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var yi=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],u=n[s+2],f=n[s+3],p=r[o+0],m=r[o+1],g=r[o+2],x=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=u,t[e+3]=f;return}if(a===1){t[e+0]=p,t[e+1]=m,t[e+2]=g,t[e+3]=x;return}if(f!==x||l!==p||c!==m||u!==g){let d=1-a,h=l*p+c*m+u*g+f*x,b=h>=0?1:-1,y=1-h*h;if(y>Number.EPSILON){let P=Math.sqrt(y),A=Math.atan2(P,h*b);d=Math.sin(d*A)/P,a=Math.sin(a*A)/P}let M=a*b;if(l=l*d+p*M,c=c*d+m*M,u=u*d+g*M,f=f*d+x*M,d===1-a){let P=1/Math.sqrt(l*l+c*c+u*u+f*f);l*=P,c*=P,u*=P,f*=P}}t[e]=l,t[e+1]=c,t[e+2]=u,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],u=n[s+3],f=r[o],p=r[o+1],m=r[o+2],g=r[o+3];return t[e]=a*g+u*f+l*m-c*p,t[e+1]=l*g+u*p+c*f-a*m,t[e+2]=c*g+u*m+a*p-l*f,t[e+3]=u*g-a*f-l*p-c*m,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),u=a(s/2),f=a(r/2),p=l(n/2),m=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=p*u*f+c*m*g,this._y=c*m*f-p*u*g,this._z=c*u*g+p*m*f,this._w=c*u*f-p*m*g;break;case"YXZ":this._x=p*u*f+c*m*g,this._y=c*m*f-p*u*g,this._z=c*u*g-p*m*f,this._w=c*u*f+p*m*g;break;case"ZXY":this._x=p*u*f-c*m*g,this._y=c*m*f+p*u*g,this._z=c*u*g+p*m*f,this._w=c*u*f-p*m*g;break;case"ZYX":this._x=p*u*f-c*m*g,this._y=c*m*f+p*u*g,this._z=c*u*g-p*m*f,this._w=c*u*f+p*m*g;break;case"YZX":this._x=p*u*f+c*m*g,this._y=c*m*f+p*u*g,this._z=c*u*g-p*m*f,this._w=c*u*f-p*m*g;break;case"XZY":this._x=p*u*f-c*m*g,this._y=c*m*f-p*u*g,this._z=c*u*g+p*m*f,this._w=c*u*f+p*m*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],u=e[6],f=e[10],p=n+a+f;if(p>0){let m=.5/Math.sqrt(p+1);this._w=.25/m,this._x=(u-l)*m,this._y=(r-c)*m,this._z=(o-s)*m}else if(n>a&&n>f){let m=2*Math.sqrt(1+n-a-f);this._w=(u-l)/m,this._x=.25*m,this._y=(s+o)/m,this._z=(r+c)/m}else if(a>f){let m=2*Math.sqrt(1+a-n-f);this._w=(r-c)/m,this._x=(s+o)/m,this._y=.25*m,this._z=(l+u)/m}else{let m=2*Math.sqrt(1+f-n-a);this._w=(o-s)/m,this._x=(r+c)/m,this._y=(l+u)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ae(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,u=e._w;return this._x=n*u+o*a+s*c-r*l,this._y=s*u+o*l+r*a-n*c,this._z=r*u+o*c+n*l-s*a,this._w=o*u-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let m=1-e;return this._w=m*o+e*this._w,this._x=m*n+e*this._x,this._y=m*s+e*this._y,this._z=m*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),u=Math.atan2(c,a),f=Math.sin((1-e)*u)/c,p=Math.sin(e*u)/c;return this._w=o*f+this._w*p,this._x=n*f+this._x*p,this._y=s*f+this._y*p,this._z=r*f+this._z*p,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},z=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Sh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Sh.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),u=2*(a*e-r*s),f=2*(r*n-o*e);return this.x=e+l*c+o*f-a*u,this.y=n+l*u+a*c-r*f,this.z=s+l*f+r*u-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return pa.copy(this).projectOnVector(t),this.sub(pa)}reflect(t){return this.sub(pa.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Ae(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},pa=new z,Sh=new yi,_e=class{constructor(t=new z(1/0,1/0,1/0),e=new z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(An.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(An.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=An.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,An):An.fromBufferAttribute(r,o),An.applyMatrix4(t.matrixWorld),this.expandByPoint(An);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Vr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Vr.copy(n.boundingBox)),Vr.applyMatrix4(t.matrixWorld),this.union(Vr)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,An),An.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(er),Hr.subVectors(this.max,er),cs.subVectors(t.a,er),hs.subVectors(t.b,er),us.subVectors(t.c,er),ci.subVectors(hs,cs),hi.subVectors(us,hs),Ii.subVectors(cs,us);let e=[0,-ci.z,ci.y,0,-hi.z,hi.y,0,-Ii.z,Ii.y,ci.z,0,-ci.x,hi.z,0,-hi.x,Ii.z,0,-Ii.x,-ci.y,ci.x,0,-hi.y,hi.x,0,-Ii.y,Ii.x,0];return!ma(e,cs,hs,us,Hr)||(e=[1,0,0,0,1,0,0,0,1],!ma(e,cs,hs,us,Hr))?!1:(Gr.crossVectors(ci,hi),e=[Gr.x,Gr.y,Gr.z],ma(e,cs,hs,us,Hr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,An).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(An).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Xn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Xn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Xn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Xn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Xn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Xn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Xn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Xn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Xn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},Xn=[new z,new z,new z,new z,new z,new z,new z,new z],An=new z,Vr=new _e,cs=new z,hs=new z,us=new z,ci=new z,hi=new z,Ii=new z,er=new z,Hr=new z,Gr=new z,Di=new z;function ma(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Di.fromArray(i,r);let a=s.x*Math.abs(Di.x)+s.y*Math.abs(Di.y)+s.z*Math.abs(Di.z),l=t.dot(Di),c=e.dot(Di),u=n.dot(Di);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}var jd=new _e,nr=new z,ga=new z,Gi=class{constructor(t=new z,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):jd.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;nr.subVectors(t,this.center);let e=nr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(nr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(ga.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(nr.copy(t.center).add(ga)),this.expandByPoint(nr.copy(t.center).sub(ga))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},qn=new z,xa=new z,Wr=new z,ui=new z,_a=new z,Xr=new z,va=new z,Pl=class{constructor(t=new z,e=new z(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,qn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=qn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(qn.copy(this.origin).addScaledVector(this.direction,e),qn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){xa.copy(t).add(e).multiplyScalar(.5),Wr.copy(e).sub(t).normalize(),ui.copy(this.origin).sub(xa);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Wr),a=ui.dot(this.direction),l=-ui.dot(Wr),c=ui.lengthSq(),u=Math.abs(1-o*o),f,p,m,g;if(u>0)if(f=o*l-a,p=o*a-l,g=r*u,f>=0)if(p>=-g)if(p<=g){let x=1/u;f*=x,p*=x,m=f*(f+o*p+2*a)+p*(o*f+p+2*l)+c}else p=r,f=Math.max(0,-(o*p+a)),m=-f*f+p*(p+2*l)+c;else p=-r,f=Math.max(0,-(o*p+a)),m=-f*f+p*(p+2*l)+c;else p<=-g?(f=Math.max(0,-(-o*r+a)),p=f>0?-r:Math.min(Math.max(-r,-l),r),m=-f*f+p*(p+2*l)+c):p<=g?(f=0,p=Math.min(Math.max(-r,-l),r),m=p*(p+2*l)+c):(f=Math.max(0,-(o*r+a)),p=f>0?r:Math.min(Math.max(-r,-l),r),m=-f*f+p*(p+2*l)+c);else p=o>0?-r:r,f=Math.max(0,-(o*p+a)),m=-f*f+p*(p+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(xa).addScaledVector(Wr,p),m}intersectSphere(t,e){qn.subVectors(t.center,this.origin);let n=qn.dot(this.direction),s=qn.dot(qn)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l,c=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,p=this.origin;return c>=0?(n=(t.min.x-p.x)*c,s=(t.max.x-p.x)*c):(n=(t.max.x-p.x)*c,s=(t.min.x-p.x)*c),u>=0?(r=(t.min.y-p.y)*u,o=(t.max.y-p.y)*u):(r=(t.max.y-p.y)*u,o=(t.min.y-p.y)*u),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(t.min.z-p.z)*f,l=(t.max.z-p.z)*f):(a=(t.max.z-p.z)*f,l=(t.min.z-p.z)*f),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,qn)!==null}intersectTriangle(t,e,n,s,r){_a.subVectors(e,t),Xr.subVectors(n,t),va.crossVectors(_a,Xr);let o=this.direction.dot(va),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;ui.subVectors(this.origin,t);let l=a*this.direction.dot(Xr.crossVectors(ui,Xr));if(l<0)return null;let c=a*this.direction.dot(_a.cross(ui));if(c<0||l+c>o)return null;let u=-a*ui.dot(va);return u<0?null:this.at(u/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},jt=class i{constructor(t,e,n,s,r,o,a,l,c,u,f,p,m,g,x,d){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,u,f,p,m,g,x,d)}set(t,e,n,s,r,o,a,l,c,u,f,p,m,g,x,d){let h=this.elements;return h[0]=t,h[4]=e,h[8]=n,h[12]=s,h[1]=r,h[5]=o,h[9]=a,h[13]=l,h[2]=c,h[6]=u,h[10]=f,h[14]=p,h[3]=m,h[7]=g,h[11]=x,h[15]=d,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/fs.setFromMatrixColumn(t,0).length(),r=1/fs.setFromMatrixColumn(t,1).length(),o=1/fs.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let p=o*u,m=o*f,g=a*u,x=a*f;e[0]=l*u,e[4]=-l*f,e[8]=c,e[1]=m+g*c,e[5]=p-x*c,e[9]=-a*l,e[2]=x-p*c,e[6]=g+m*c,e[10]=o*l}else if(t.order==="YXZ"){let p=l*u,m=l*f,g=c*u,x=c*f;e[0]=p+x*a,e[4]=g*a-m,e[8]=o*c,e[1]=o*f,e[5]=o*u,e[9]=-a,e[2]=m*a-g,e[6]=x+p*a,e[10]=o*l}else if(t.order==="ZXY"){let p=l*u,m=l*f,g=c*u,x=c*f;e[0]=p-x*a,e[4]=-o*f,e[8]=g+m*a,e[1]=m+g*a,e[5]=o*u,e[9]=x-p*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let p=o*u,m=o*f,g=a*u,x=a*f;e[0]=l*u,e[4]=g*c-m,e[8]=p*c+x,e[1]=l*f,e[5]=x*c+p,e[9]=m*c-g,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let p=o*l,m=o*c,g=a*l,x=a*c;e[0]=l*u,e[4]=x-p*f,e[8]=g*f+m,e[1]=f,e[5]=o*u,e[9]=-a*u,e[2]=-c*u,e[6]=m*f+g,e[10]=p-x*f}else if(t.order==="XZY"){let p=o*l,m=o*c,g=a*l,x=a*c;e[0]=l*u,e[4]=-f,e[8]=c*u,e[1]=p*f+x,e[5]=o*u,e[9]=m*f-g,e[2]=g*f-m,e[6]=a*u,e[10]=x*f+p}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Kd,t,Qd)}lookAt(t,e,n){let s=this.elements;return tn.subVectors(t,e),tn.lengthSq()===0&&(tn.z=1),tn.normalize(),fi.crossVectors(n,tn),fi.lengthSq()===0&&(Math.abs(n.z)===1?tn.x+=1e-4:tn.z+=1e-4,tn.normalize(),fi.crossVectors(n,tn)),fi.normalize(),qr.crossVectors(tn,fi),s[0]=fi.x,s[4]=qr.x,s[8]=tn.x,s[1]=fi.y,s[5]=qr.y,s[9]=tn.y,s[2]=fi.z,s[6]=qr.z,s[10]=tn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],u=n[1],f=n[5],p=n[9],m=n[13],g=n[2],x=n[6],d=n[10],h=n[14],b=n[3],y=n[7],M=n[11],P=n[15],A=s[0],I=s[4],E=s[8],_=s[12],v=s[1],w=s[5],F=s[9],D=s[13],B=s[2],N=s[6],S=s[10],L=s[14],U=s[3],k=s[7],X=s[11],nt=s[15];return r[0]=o*A+a*v+l*B+c*U,r[4]=o*I+a*w+l*N+c*k,r[8]=o*E+a*F+l*S+c*X,r[12]=o*_+a*D+l*L+c*nt,r[1]=u*A+f*v+p*B+m*U,r[5]=u*I+f*w+p*N+m*k,r[9]=u*E+f*F+p*S+m*X,r[13]=u*_+f*D+p*L+m*nt,r[2]=g*A+x*v+d*B+h*U,r[6]=g*I+x*w+d*N+h*k,r[10]=g*E+x*F+d*S+h*X,r[14]=g*_+x*D+d*L+h*nt,r[3]=b*A+y*v+M*B+P*U,r[7]=b*I+y*w+M*N+P*k,r[11]=b*E+y*F+M*S+P*X,r[15]=b*_+y*D+M*L+P*nt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],u=t[2],f=t[6],p=t[10],m=t[14],g=t[3],x=t[7],d=t[11],h=t[15];return g*(+r*l*f-s*c*f-r*a*p+n*c*p+s*a*m-n*l*m)+x*(+e*l*m-e*c*p+r*o*p-s*o*m+s*c*u-r*l*u)+d*(+e*c*f-e*a*m-r*o*f+n*o*m+r*a*u-n*c*u)+h*(-s*a*u-e*l*f+e*a*p+s*o*f-n*o*p+n*l*u)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8],f=t[9],p=t[10],m=t[11],g=t[12],x=t[13],d=t[14],h=t[15],b=f*d*c-x*p*c+x*l*m-a*d*m-f*l*h+a*p*h,y=g*p*c-u*d*c-g*l*m+o*d*m+u*l*h-o*p*h,M=u*x*c-g*f*c+g*a*m-o*x*m-u*a*h+o*f*h,P=g*f*l-u*x*l-g*a*p+o*x*p+u*a*d-o*f*d,A=e*b+n*y+s*M+r*P;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let I=1/A;return t[0]=b*I,t[1]=(x*p*r-f*d*r-x*s*m+n*d*m+f*s*h-n*p*h)*I,t[2]=(a*d*r-x*l*r+x*s*c-n*d*c-a*s*h+n*l*h)*I,t[3]=(f*l*r-a*p*r-f*s*c+n*p*c+a*s*m-n*l*m)*I,t[4]=y*I,t[5]=(u*d*r-g*p*r+g*s*m-e*d*m-u*s*h+e*p*h)*I,t[6]=(g*l*r-o*d*r-g*s*c+e*d*c+o*s*h-e*l*h)*I,t[7]=(o*p*r-u*l*r+u*s*c-e*p*c-o*s*m+e*l*m)*I,t[8]=M*I,t[9]=(g*f*r-u*x*r-g*n*m+e*x*m+u*n*h-e*f*h)*I,t[10]=(o*x*r-g*a*r+g*n*c-e*x*c-o*n*h+e*a*h)*I,t[11]=(u*a*r-o*f*r-u*n*c+e*f*c+o*n*m-e*a*m)*I,t[12]=P*I,t[13]=(u*x*s-g*f*s+g*n*p-e*x*p-u*n*d+e*f*d)*I,t[14]=(g*a*s-o*x*s-g*n*l+e*x*l+o*n*d-e*a*d)*I,t[15]=(o*f*s-u*a*s+u*n*l-e*f*l-o*n*p+e*a*p)*I,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,u=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,u*a+n,u*l-s*o,0,c*l-s*a,u*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,u=o+o,f=a+a,p=r*c,m=r*u,g=r*f,x=o*u,d=o*f,h=a*f,b=l*c,y=l*u,M=l*f,P=n.x,A=n.y,I=n.z;return s[0]=(1-(x+h))*P,s[1]=(m+M)*P,s[2]=(g-y)*P,s[3]=0,s[4]=(m-M)*A,s[5]=(1-(p+h))*A,s[6]=(d+b)*A,s[7]=0,s[8]=(g+y)*I,s[9]=(d-b)*I,s[10]=(1-(p+x))*I,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=fs.set(s[0],s[1],s[2]).length(),o=fs.set(s[4],s[5],s[6]).length(),a=fs.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Cn.copy(this);let c=1/r,u=1/o,f=1/a;return Cn.elements[0]*=c,Cn.elements[1]*=c,Cn.elements[2]*=c,Cn.elements[4]*=u,Cn.elements[5]*=u,Cn.elements[6]*=u,Cn.elements[8]*=f,Cn.elements[9]*=f,Cn.elements[10]*=f,e.setFromRotationMatrix(Cn),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=Qn){let l=this.elements,c=2*r/(e-t),u=2*r/(n-s),f=(e+t)/(e-t),p=(n+s)/(n-s),m,g;if(a===Qn)m=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===vo)m=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=u,l[9]=p,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=Qn){let l=this.elements,c=1/(e-t),u=1/(n-s),f=1/(o-r),p=(e+t)*c,m=(n+s)*u,g,x;if(a===Qn)g=(o+r)*f,x=-2*f;else if(a===vo)g=r*f,x=-1*f;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-p,l[1]=0,l[5]=2*u,l[9]=0,l[13]=-m,l[2]=0,l[6]=0,l[10]=x,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},fs=new z,Cn=new jt,Kd=new z(0,0,0),Qd=new z(1,1,1),fi=new z,qr=new z,tn=new z,wh=new jt,Th=new yi,ke=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],u=s[9],f=s[2],p=s[6],m=s[10];switch(e){case"XYZ":this._y=Math.asin(Ae(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,m),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(p,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ae(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,m),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ae(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-f,m),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Ae(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(p,m),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Ae(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,m));break;case"XZY":this._z=Math.asin(-Ae(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(p,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return wh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(wh,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Th.setFromEuler(this),this.setFromQuaternion(Th,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ke.DEFAULT_ORDER="XYZ";var So=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},tp=0,Eh=new z,ds=new yi,Yn=new jt,Yr=new z,ir=new z,ep=new z,np=new yi,Ah=new z(1,0,0),Ch=new z(0,1,0),Rh=new z(0,0,1),Ph={type:"added"},ip={type:"removed"},ps={type:"childadded",child:null},ya={type:"childremoved",child:null},Me=class i extends vi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:tp++}),this.uuid=$i(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new z,e=new ke,n=new yi,s=new z(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new jt},normalMatrix:{value:new Ht}}),this.matrix=new jt,this.matrixWorld=new jt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new So,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ds.setFromAxisAngle(t,e),this.quaternion.multiply(ds),this}rotateOnWorldAxis(t,e){return ds.setFromAxisAngle(t,e),this.quaternion.premultiply(ds),this}rotateX(t){return this.rotateOnAxis(Ah,t)}rotateY(t){return this.rotateOnAxis(Ch,t)}rotateZ(t){return this.rotateOnAxis(Rh,t)}translateOnAxis(t,e){return Eh.copy(t).applyQuaternion(this.quaternion),this.position.add(Eh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Ah,t)}translateY(t){return this.translateOnAxis(Ch,t)}translateZ(t){return this.translateOnAxis(Rh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Yn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Yr.copy(t):Yr.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),ir.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Yn.lookAt(ir,Yr,this.up):Yn.lookAt(Yr,ir,this.up),this.quaternion.setFromRotationMatrix(Yn),s&&(Yn.extractRotation(s.matrixWorld),ds.setFromRotationMatrix(Yn),this.quaternion.premultiply(ds.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Ph),ps.child=t,this.dispatchEvent(ps),ps.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(ip),ya.child=t,this.dispatchEvent(ya),ya.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Yn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Yn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Yn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Ph),ps.child=t,this.dispatchEvent(ps),ps.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ir,t,ep),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ir,np,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let f=l[c];r(t.shapes,f)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),u=o(t.images),f=o(t.shapes),p=o(t.skeletons),m=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),f.length>0&&(n.shapes=f),p.length>0&&(n.skeletons=p),m.length>0&&(n.animations=m),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let l=[];for(let c in a){let u=a[c];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};Me.DEFAULT_UP=new z(0,1,0);Me.DEFAULT_MATRIX_AUTO_UPDATE=!0;Me.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Rn=new z,Zn=new z,Ma=new z,Jn=new z,ms=new z,gs=new z,Ih=new z,ba=new z,Sa=new z,wa=new z,Ta=new ne,Ea=new ne,Aa=new ne,zi=class i{constructor(t=new z,e=new z,n=new z){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Rn.subVectors(t,e),s.cross(Rn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Rn.subVectors(s,e),Zn.subVectors(n,e),Ma.subVectors(t,e);let o=Rn.dot(Rn),a=Rn.dot(Zn),l=Rn.dot(Ma),c=Zn.dot(Zn),u=Zn.dot(Ma),f=o*c-a*a;if(f===0)return r.set(0,0,0),null;let p=1/f,m=(c*l-a*u)*p,g=(o*u-a*l)*p;return r.set(1-m-g,g,m)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Jn)===null?!1:Jn.x>=0&&Jn.y>=0&&Jn.x+Jn.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,Jn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Jn.x),l.addScaledVector(o,Jn.y),l.addScaledVector(a,Jn.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return Ta.setScalar(0),Ea.setScalar(0),Aa.setScalar(0),Ta.fromBufferAttribute(t,e),Ea.fromBufferAttribute(t,n),Aa.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Ta,r.x),o.addScaledVector(Ea,r.y),o.addScaledVector(Aa,r.z),o}static isFrontFacing(t,e,n,s){return Rn.subVectors(n,e),Zn.subVectors(t,e),Rn.cross(Zn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Rn.subVectors(this.c,this.b),Zn.subVectors(this.a,this.b),Rn.cross(Zn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;ms.subVectors(s,n),gs.subVectors(r,n),ba.subVectors(t,n);let l=ms.dot(ba),c=gs.dot(ba);if(l<=0&&c<=0)return e.copy(n);Sa.subVectors(t,s);let u=ms.dot(Sa),f=gs.dot(Sa);if(u>=0&&f<=u)return e.copy(s);let p=l*f-u*c;if(p<=0&&l>=0&&u<=0)return o=l/(l-u),e.copy(n).addScaledVector(ms,o);wa.subVectors(t,r);let m=ms.dot(wa),g=gs.dot(wa);if(g>=0&&m<=g)return e.copy(r);let x=m*c-l*g;if(x<=0&&c>=0&&g<=0)return a=c/(c-g),e.copy(n).addScaledVector(gs,a);let d=u*g-m*f;if(d<=0&&f-u>=0&&m-g>=0)return Ih.subVectors(r,s),a=(f-u)/(f-u+(m-g)),e.copy(s).addScaledVector(Ih,a);let h=1/(d+x+p);return o=x*h,a=p*h,e.copy(n).addScaledVector(ms,o).addScaledVector(gs,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Iu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},di={h:0,s:0,l:0},Zr={h:0,s:0,l:0};function Ca(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Ft=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Le){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Zt.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=Zt.workingColorSpace){return this.r=t,this.g=e,this.b=n,Zt.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=Zt.workingColorSpace){if(t=xc(t,1),e=Ae(e,0,1),n=Ae(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Ca(o,r,t+1/3),this.g=Ca(o,r,t),this.b=Ca(o,r,t-1/3)}return Zt.toWorkingColorSpace(this,s),this}setStyle(t,e=Le){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Le){let n=Iu[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ti(t.r),this.g=ti(t.g),this.b=ti(t.b),this}copyLinearToSRGB(t){return this.r=As(t.r),this.g=As(t.g),this.b=As(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Le){return Zt.fromWorkingColorSpace(De.copy(this),t),Math.round(Ae(De.r*255,0,255))*65536+Math.round(Ae(De.g*255,0,255))*256+Math.round(Ae(De.b*255,0,255))}getHexString(t=Le){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Zt.workingColorSpace){Zt.fromWorkingColorSpace(De.copy(this),e);let n=De.r,s=De.g,r=De.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,u=(a+o)/2;if(a===o)l=0,c=0;else{let f=o-a;switch(c=u<=.5?f/(o+a):f/(2-o-a),o){case n:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-n)/f+2;break;case r:l=(n-s)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=u,t}getRGB(t,e=Zt.workingColorSpace){return Zt.fromWorkingColorSpace(De.copy(this),e),t.r=De.r,t.g=De.g,t.b=De.b,t}getStyle(t=Le){Zt.fromWorkingColorSpace(De.copy(this),t);let e=De.r,n=De.g,s=De.b;return t!==Le?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(di),this.setHSL(di.h+t,di.s+e,di.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(di),t.getHSL(Zr);let n=ur(di.h,Zr.h,e),s=ur(di.s,Zr.s,e),r=ur(di.l,Zr.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},De=new Ft;Ft.NAMES=Iu;var sp=0,Wi=class extends vi{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:sp++}),this.uuid=$i(),this.name="",this.blending=Ts,this.side=_i,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ga,this.blendDst=Wa,this.blendEquation=Bi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ft(0,0,0),this.blendAlpha=0,this.depthFunc=Rs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=dh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=as,this.stencilZFail=as,this.stencilZPass=as,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Ts&&(n.blending=this.blending),this.side!==_i&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Ga&&(n.blendSrc=this.blendSrc),this.blendDst!==Wa&&(n.blendDst=this.blendDst),this.blendEquation!==Bi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Rs&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==dh&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==as&&(n.stencilFail=this.stencilFail),this.stencilZFail!==as&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==as&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Xe=class extends Wi{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new Ft(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ke,this.combine=xu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var ye=new z,Jr=new dt,rn=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=ph,this.updateRanges=[],this.gpuType=vn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Jr.fromBufferAttribute(this,e),Jr.applyMatrix3(t),this.setXY(e,Jr.x,Jr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)ye.fromBufferAttribute(this,e),ye.applyMatrix3(t),this.setXYZ(e,ye.x,ye.y,ye.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)ye.fromBufferAttribute(this,e),ye.applyMatrix4(t),this.setXYZ(e,ye.x,ye.y,ye.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)ye.fromBufferAttribute(this,e),ye.applyNormalMatrix(t),this.setXYZ(e,ye.x,ye.y,ye.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)ye.fromBufferAttribute(this,e),ye.transformDirection(t),this.setXYZ(e,ye.x,ye.y,ye.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=bs(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Be(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=bs(e,this.array)),e}setX(t,e){return this.normalized&&(e=Be(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=bs(e,this.array)),e}setY(t,e){return this.normalized&&(e=Be(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=bs(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Be(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=bs(e,this.array)),e}setW(t,e){return this.normalized&&(e=Be(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Be(e,this.array),n=Be(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=Be(e,this.array),n=Be(n,this.array),s=Be(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=Be(e,this.array),n=Be(n,this.array),s=Be(s,this.array),r=Be(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==ph&&(t.usage=this.usage),t}};var wo=class extends rn{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var To=class extends rn{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var ae=class extends rn{constructor(t,e,n){super(new Float32Array(t),e,n)}},rp=0,xn=new jt,Ra=new Me,xs=new z,en=new _e,sr=new _e,we=new z,an=class i extends vi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:rp++}),this.uuid=$i(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Pu(t)?To:wo)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Ht().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return xn.makeRotationFromQuaternion(t),this.applyMatrix4(xn),this}rotateX(t){return xn.makeRotationX(t),this.applyMatrix4(xn),this}rotateY(t){return xn.makeRotationY(t),this.applyMatrix4(xn),this}rotateZ(t){return xn.makeRotationZ(t),this.applyMatrix4(xn),this}translate(t,e,n){return xn.makeTranslation(t,e,n),this.applyMatrix4(xn),this}scale(t,e,n){return xn.makeScale(t,e,n),this.applyMatrix4(xn),this}lookAt(t){return Ra.lookAt(t),Ra.updateMatrix(),this.applyMatrix4(Ra.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(xs).negate(),this.translate(xs.x,xs.y,xs.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ae(n,3))}else{for(let n=0,s=e.count;n<s;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new _e);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new z(-1/0,-1/0,-1/0),new z(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];en.setFromBufferAttribute(r),this.morphTargetsRelative?(we.addVectors(this.boundingBox.min,en.min),this.boundingBox.expandByPoint(we),we.addVectors(this.boundingBox.max,en.max),this.boundingBox.expandByPoint(we)):(this.boundingBox.expandByPoint(en.min),this.boundingBox.expandByPoint(en.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Gi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new z,1/0);return}if(t){let n=this.boundingSphere.center;if(en.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];sr.setFromBufferAttribute(a),this.morphTargetsRelative?(we.addVectors(en.min,sr.min),en.expandByPoint(we),we.addVectors(en.max,sr.max),en.expandByPoint(we)):(en.expandByPoint(sr.min),en.expandByPoint(sr.max))}en.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)we.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(we));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)we.fromBufferAttribute(a,c),l&&(xs.fromBufferAttribute(t,c),we.add(xs)),s=Math.max(s,n.distanceToSquared(we))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new rn(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let E=0;E<n.count;E++)a[E]=new z,l[E]=new z;let c=new z,u=new z,f=new z,p=new dt,m=new dt,g=new dt,x=new z,d=new z;function h(E,_,v){c.fromBufferAttribute(n,E),u.fromBufferAttribute(n,_),f.fromBufferAttribute(n,v),p.fromBufferAttribute(r,E),m.fromBufferAttribute(r,_),g.fromBufferAttribute(r,v),u.sub(c),f.sub(c),m.sub(p),g.sub(p);let w=1/(m.x*g.y-g.x*m.y);isFinite(w)&&(x.copy(u).multiplyScalar(g.y).addScaledVector(f,-m.y).multiplyScalar(w),d.copy(f).multiplyScalar(m.x).addScaledVector(u,-g.x).multiplyScalar(w),a[E].add(x),a[_].add(x),a[v].add(x),l[E].add(d),l[_].add(d),l[v].add(d))}let b=this.groups;b.length===0&&(b=[{start:0,count:t.count}]);for(let E=0,_=b.length;E<_;++E){let v=b[E],w=v.start,F=v.count;for(let D=w,B=w+F;D<B;D+=3)h(t.getX(D+0),t.getX(D+1),t.getX(D+2))}let y=new z,M=new z,P=new z,A=new z;function I(E){P.fromBufferAttribute(s,E),A.copy(P);let _=a[E];y.copy(_),y.sub(P.multiplyScalar(P.dot(_))).normalize(),M.crossVectors(A,_);let w=M.dot(l[E])<0?-1:1;o.setXYZW(E,y.x,y.y,y.z,w)}for(let E=0,_=b.length;E<_;++E){let v=b[E],w=v.start,F=v.count;for(let D=w,B=w+F;D<B;D+=3)I(t.getX(D+0)),I(t.getX(D+1)),I(t.getX(D+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new rn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let p=0,m=n.count;p<m;p++)n.setXYZ(p,0,0,0);let s=new z,r=new z,o=new z,a=new z,l=new z,c=new z,u=new z,f=new z;if(t)for(let p=0,m=t.count;p<m;p+=3){let g=t.getX(p+0),x=t.getX(p+1),d=t.getX(p+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,d),u.subVectors(o,r),f.subVectors(s,r),u.cross(f),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,d),a.add(u),l.add(u),c.add(u),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(d,c.x,c.y,c.z)}else for(let p=0,m=e.count;p<m;p+=3)s.fromBufferAttribute(e,p+0),r.fromBufferAttribute(e,p+1),o.fromBufferAttribute(e,p+2),u.subVectors(o,r),f.subVectors(s,r),u.cross(f),n.setXYZ(p+0,u.x,u.y,u.z),n.setXYZ(p+1,u.x,u.y,u.z),n.setXYZ(p+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)we.fromBufferAttribute(t,e),we.normalize(),t.setXYZ(e,we.x,we.y,we.z)}toNonIndexed(){function t(a,l){let c=a.array,u=a.itemSize,f=a.normalized,p=new c.constructor(l.length*u),m=0,g=0;for(let x=0,d=l.length;x<d;x++){a.isInterleavedBufferAttribute?m=l[x]*a.data.stride+a.offset:m=l[x]*u;for(let h=0;h<u;h++)p[g++]=c[m++]}return new rn(p,u,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let u=0,f=c.length;u<f;u++){let p=c[u],m=t(p,n);l.push(m)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let f=0,p=c.length;f<p;f++){let m=c[f];u.push(m.toJSON(t.data))}u.length>0&&(s[l]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let s=t.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(e))}let r=t.morphAttributes;for(let c in r){let u=[],f=r[c];for(let p=0,m=f.length;p<m;p++)u.push(f[p].clone(e));this.morphAttributes[c]=u}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,u=o.length;c<u;c++){let f=o[c];this.addGroup(f.start,f.count,f.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Dh=new jt,Li=new Pl,$r=new Gi,Lh=new z,jr=new z,Kr=new z,Qr=new z,Pa=new z,to=new z,Uh=new z,eo=new z,Xt=class extends Me{constructor(t=new an,e=new Xe){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){to.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let u=a[l],f=r[l];u!==0&&(Pa.fromBufferAttribute(f,t),o?to.addScaledVector(Pa,u):to.addScaledVector(Pa.sub(e),u))}e.add(to)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),$r.copy(n.boundingSphere),$r.applyMatrix4(r),Li.copy(t.ray).recast(t.near),!($r.containsPoint(Li.origin)===!1&&(Li.intersectSphere($r,Lh)===null||Li.origin.distanceToSquared(Lh)>(t.far-t.near)**2))&&(Dh.copy(r).invert(),Li.copy(t.ray).applyMatrix4(Dh),!(n.boundingBox!==null&&Li.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Li)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,f=r.attributes.normal,p=r.groups,m=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=p.length;g<x;g++){let d=p[g],h=o[d.materialIndex],b=Math.max(d.start,m.start),y=Math.min(a.count,Math.min(d.start+d.count,m.start+m.count));for(let M=b,P=y;M<P;M+=3){let A=a.getX(M),I=a.getX(M+1),E=a.getX(M+2);s=no(this,h,t,n,c,u,f,A,I,E),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=d.materialIndex,e.push(s))}}else{let g=Math.max(0,m.start),x=Math.min(a.count,m.start+m.count);for(let d=g,h=x;d<h;d+=3){let b=a.getX(d),y=a.getX(d+1),M=a.getX(d+2);s=no(this,o,t,n,c,u,f,b,y,M),s&&(s.faceIndex=Math.floor(d/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,x=p.length;g<x;g++){let d=p[g],h=o[d.materialIndex],b=Math.max(d.start,m.start),y=Math.min(l.count,Math.min(d.start+d.count,m.start+m.count));for(let M=b,P=y;M<P;M+=3){let A=M,I=M+1,E=M+2;s=no(this,h,t,n,c,u,f,A,I,E),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=d.materialIndex,e.push(s))}}else{let g=Math.max(0,m.start),x=Math.min(l.count,m.start+m.count);for(let d=g,h=x;d<h;d+=3){let b=d,y=d+1,M=d+2;s=no(this,o,t,n,c,u,f,b,y,M),s&&(s.faceIndex=Math.floor(d/3),e.push(s))}}}};function op(i,t,e,n,s,r,o,a){let l;if(t.side===ge?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===_i,a),l===null)return null;eo.copy(a),eo.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(eo);return c<e.near||c>e.far?null:{distance:c,point:eo.clone(),object:i}}function no(i,t,e,n,s,r,o,a,l,c){i.getVertexPosition(a,jr),i.getVertexPosition(l,Kr),i.getVertexPosition(c,Qr);let u=op(i,t,e,n,jr,Kr,Qr,Uh);if(u){let f=new z;zi.getBarycoord(Uh,jr,Kr,Qr,f),s&&(u.uv=zi.getInterpolatedAttribute(s,a,l,c,f,new dt)),r&&(u.uv1=zi.getInterpolatedAttribute(r,a,l,c,f,new dt)),o&&(u.normal=zi.getInterpolatedAttribute(o,a,l,c,f,new z),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let p={a,b:l,c,normal:new z,materialIndex:0};zi.getNormal(jr,Kr,Qr,p.normal),u.face=p,u.barycoord=f}return u}var Re=class i extends an{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],u=[],f=[],p=0,m=0;g("z","y","x",-1,-1,n,e,t,o,r,0),g("z","y","x",1,-1,n,e,-t,o,r,1),g("x","z","y",1,1,t,n,e,s,o,2),g("x","z","y",1,-1,t,n,-e,s,o,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new ae(c,3)),this.setAttribute("normal",new ae(u,3)),this.setAttribute("uv",new ae(f,2));function g(x,d,h,b,y,M,P,A,I,E,_){let v=M/I,w=P/E,F=M/2,D=P/2,B=A/2,N=I+1,S=E+1,L=0,U=0,k=new z;for(let X=0;X<S;X++){let nt=X*w-D;for(let St=0;St<N;St++){let Dt=St*v-F;k[x]=Dt*b,k[d]=nt*y,k[h]=B,c.push(k.x,k.y,k.z),k[x]=0,k[d]=0,k[h]=A>0?1:-1,u.push(k.x,k.y,k.z),f.push(St/I),f.push(1-X/E),L+=1}}for(let X=0;X<E;X++)for(let nt=0;nt<I;nt++){let St=p+nt+N*X,Dt=p+nt+N*(X+1),Z=p+(nt+1)+N*(X+1),it=p+(nt+1)+N*X;l.push(St,Dt,it),l.push(Dt,Z,it),U+=6}a.addGroup(m,U,_),m+=U,p+=L}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Ns(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function ze(i){let t={};for(let e=0;e<i.length;e++){let n=Ns(i[e]);for(let s in n)t[s]=n[s]}return t}function ap(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Du(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Zt.workingColorSpace}var lp={clone:Ns,merge:ze},cp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,hp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,qe=class extends Wi{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=cp,this.fragmentShader=hp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ns(t.uniforms),this.uniformsGroups=ap(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},Mi=class extends Me{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new jt,this.projectionMatrix=new jt,this.projectionMatrixInverse=new jt,this.coordinateSystem=Qn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},pi=new z,Nh=new dt,Fh=new dt,Ce=class extends Mi{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Us*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(hr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Us*2*Math.atan(Math.tan(hr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){pi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(pi.x,pi.y).multiplyScalar(-t/pi.z),pi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(pi.x,pi.y).multiplyScalar(-t/pi.z)}getViewSize(t,e){return this.getViewBounds(t,Nh,Fh),e.subVectors(Fh,Nh)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(hr*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},_s=-90,vs=1,Il=class extends Me{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Ce(_s,vs,t,e);s.layers=this.layers,this.add(s);let r=new Ce(_s,vs,t,e);r.layers=this.layers,this.add(r);let o=new Ce(_s,vs,t,e);o.layers=this.layers,this.add(o);let a=new Ce(_s,vs,t,e);a.layers=this.layers,this.add(a);let l=new Ce(_s,vs,t,e);l.layers=this.layers,this.add(l);let c=new Ce(_s,vs,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===Qn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===vo)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,u]=this.children,f=t.getRenderTarget(),p=t.getActiveCubeFace(),m=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=x,t.setRenderTarget(n,5,s),t.render(e,u),t.setRenderTarget(f,p,m),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Eo=class extends We{constructor(t,e,n,s,r,o,a,l,c,u){t=t!==void 0?t:[],e=e!==void 0?e:Ps,super(t,e,n,s,r,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Dl=class extends on{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Eo(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:_n}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new Re(5,5,5),r=new qe({name:"CubemapFromEquirect",uniforms:Ns(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:ge,blending:gi});r.uniforms.tEquirect.value=e;let o=new Xt(s,r),a=e.minFilter;return e.minFilter===Kn&&(e.minFilter=_n),new Il(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,s){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},Ia=new z,up=new z,fp=new Ht,jn=class{constructor(t=new z(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Ia.subVectors(n,e).cross(up.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(Ia),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||fp.getNormalMatrix(t),s=this.coplanarPoint(Ia).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Ui=new Gi,io=new z,vr=class{constructor(t=new jn,e=new jn,n=new jn,s=new jn,r=new jn,o=new jn){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Qn){let n=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],l=s[3],c=s[4],u=s[5],f=s[6],p=s[7],m=s[8],g=s[9],x=s[10],d=s[11],h=s[12],b=s[13],y=s[14],M=s[15];if(n[0].setComponents(l-r,p-c,d-m,M-h).normalize(),n[1].setComponents(l+r,p+c,d+m,M+h).normalize(),n[2].setComponents(l+o,p+u,d+g,M+b).normalize(),n[3].setComponents(l-o,p-u,d-g,M-b).normalize(),n[4].setComponents(l-a,p-f,d-x,M-y).normalize(),e===Qn)n[5].setComponents(l+a,p+f,d+x,M+y).normalize();else if(e===vo)n[5].setComponents(a,f,x,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ui.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ui.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ui)}intersectsSprite(t){return Ui.center.set(0,0,0),Ui.radius=.7071067811865476,Ui.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ui)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(io.x=s.normal.x>0?t.max.x:t.min.x,io.y=s.normal.y>0?t.max.y:t.min.y,io.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(io)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Lu(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function dp(i){let t=new WeakMap;function e(a,l){let c=a.array,u=a.usage,f=c.byteLength,p=i.createBuffer();i.bindBuffer(l,p),i.bufferData(l,c,u),a.onUploadCallback();let m;if(c instanceof Float32Array)m=i.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?m=i.HALF_FLOAT:m=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)m=i.SHORT;else if(c instanceof Uint32Array)m=i.UNSIGNED_INT;else if(c instanceof Int32Array)m=i.INT;else if(c instanceof Int8Array)m=i.BYTE;else if(c instanceof Uint8Array)m=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)m=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:p,type:m,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:f}}function n(a,l,c){let u=l.array,f=l.updateRanges;if(i.bindBuffer(c,a),f.length===0)i.bufferSubData(c,0,u);else{f.sort((m,g)=>m.start-g.start);let p=0;for(let m=1;m<f.length;m++){let g=f[p],x=f[m];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++p,f[p]=x)}f.length=p+1;for(let m=0,g=f.length;m<g;m++){let x=f[m];i.bufferSubData(c,x.start*u.BYTES_PER_ELEMENT,u,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(i.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=t.get(a);(!u||u.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var Ye=class i extends an{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,u=l+1,f=t/a,p=e/l,m=[],g=[],x=[],d=[];for(let h=0;h<u;h++){let b=h*p-o;for(let y=0;y<c;y++){let M=y*f-r;g.push(M,-b,0),x.push(0,0,1),d.push(y/a),d.push(1-h/l)}}for(let h=0;h<l;h++)for(let b=0;b<a;b++){let y=b+c*h,M=b+c*(h+1),P=b+1+c*(h+1),A=b+1+c*h;m.push(y,M,A),m.push(M,P,A)}this.setIndex(m),this.setAttribute("position",new ae(g,3)),this.setAttribute("normal",new ae(x,3)),this.setAttribute("uv",new ae(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},pp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,mp=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,gp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,xp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,_p=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,vp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,yp=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,Mp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,bp=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,Sp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,wp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Tp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Ep=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,Ap=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,Cp=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,Rp=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,Pp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Ip=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Dp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Lp=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Up=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Np=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Fp=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,Op=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,Bp=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,zp=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,kp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Vp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Hp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Gp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Wp="gl_FragColor = linearToOutputTexel( gl_FragColor );",Xp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,qp=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,Yp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Zp=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,Jp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,$p=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,jp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Kp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Qp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,tm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,em=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,nm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,im=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,sm=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,rm=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,om=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,am=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lm=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,cm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,hm=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,um=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,fm=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,dm=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,pm=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,mm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,gm=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,xm=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,_m=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,vm=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,ym=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Mm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,bm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,Sm=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,wm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Tm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Em=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Am=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Cm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Rm=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,Pm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Im=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Dm=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Lm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Um=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Nm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Fm=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,Om=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Bm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,zm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,km=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Vm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Hm=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,Gm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Wm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Xm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,qm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Ym=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Zm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Jm=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,$m=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,jm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,Km=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,Qm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,t0=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,e0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,n0=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,i0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,s0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,r0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,o0=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,a0=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,l0=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
		
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
		
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		
		#else
		
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,c0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,h0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,u0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,f0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,d0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,p0=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,m0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,g0=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,x0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,_0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,v0=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,y0=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,M0=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,b0=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,S0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,w0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,T0=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,E0=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,A0=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,C0=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,R0=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,P0=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,I0=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,D0=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,L0=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,U0=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,N0=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,F0=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,O0=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,B0=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,z0=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,k0=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,V0=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,H0=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,G0=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,W0=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,X0=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,q0=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Wt={alphahash_fragment:pp,alphahash_pars_fragment:mp,alphamap_fragment:gp,alphamap_pars_fragment:xp,alphatest_fragment:_p,alphatest_pars_fragment:vp,aomap_fragment:yp,aomap_pars_fragment:Mp,batching_pars_vertex:bp,batching_vertex:Sp,begin_vertex:wp,beginnormal_vertex:Tp,bsdfs:Ep,iridescence_fragment:Ap,bumpmap_pars_fragment:Cp,clipping_planes_fragment:Rp,clipping_planes_pars_fragment:Pp,clipping_planes_pars_vertex:Ip,clipping_planes_vertex:Dp,color_fragment:Lp,color_pars_fragment:Up,color_pars_vertex:Np,color_vertex:Fp,common:Op,cube_uv_reflection_fragment:Bp,defaultnormal_vertex:zp,displacementmap_pars_vertex:kp,displacementmap_vertex:Vp,emissivemap_fragment:Hp,emissivemap_pars_fragment:Gp,colorspace_fragment:Wp,colorspace_pars_fragment:Xp,envmap_fragment:qp,envmap_common_pars_fragment:Yp,envmap_pars_fragment:Zp,envmap_pars_vertex:Jp,envmap_physical_pars_fragment:om,envmap_vertex:$p,fog_vertex:jp,fog_pars_vertex:Kp,fog_fragment:Qp,fog_pars_fragment:tm,gradientmap_pars_fragment:em,lightmap_pars_fragment:nm,lights_lambert_fragment:im,lights_lambert_pars_fragment:sm,lights_pars_begin:rm,lights_toon_fragment:am,lights_toon_pars_fragment:lm,lights_phong_fragment:cm,lights_phong_pars_fragment:hm,lights_physical_fragment:um,lights_physical_pars_fragment:fm,lights_fragment_begin:dm,lights_fragment_maps:pm,lights_fragment_end:mm,logdepthbuf_fragment:gm,logdepthbuf_pars_fragment:xm,logdepthbuf_pars_vertex:_m,logdepthbuf_vertex:vm,map_fragment:ym,map_pars_fragment:Mm,map_particle_fragment:bm,map_particle_pars_fragment:Sm,metalnessmap_fragment:wm,metalnessmap_pars_fragment:Tm,morphinstance_vertex:Em,morphcolor_vertex:Am,morphnormal_vertex:Cm,morphtarget_pars_vertex:Rm,morphtarget_vertex:Pm,normal_fragment_begin:Im,normal_fragment_maps:Dm,normal_pars_fragment:Lm,normal_pars_vertex:Um,normal_vertex:Nm,normalmap_pars_fragment:Fm,clearcoat_normal_fragment_begin:Om,clearcoat_normal_fragment_maps:Bm,clearcoat_pars_fragment:zm,iridescence_pars_fragment:km,opaque_fragment:Vm,packing:Hm,premultiplied_alpha_fragment:Gm,project_vertex:Wm,dithering_fragment:Xm,dithering_pars_fragment:qm,roughnessmap_fragment:Ym,roughnessmap_pars_fragment:Zm,shadowmap_pars_fragment:Jm,shadowmap_pars_vertex:$m,shadowmap_vertex:jm,shadowmask_pars_fragment:Km,skinbase_vertex:Qm,skinning_pars_vertex:t0,skinning_vertex:e0,skinnormal_vertex:n0,specularmap_fragment:i0,specularmap_pars_fragment:s0,tonemapping_fragment:r0,tonemapping_pars_fragment:o0,transmission_fragment:a0,transmission_pars_fragment:l0,uv_pars_fragment:c0,uv_pars_vertex:h0,uv_vertex:u0,worldpos_vertex:f0,background_vert:d0,background_frag:p0,backgroundCube_vert:m0,backgroundCube_frag:g0,cube_vert:x0,cube_frag:_0,depth_vert:v0,depth_frag:y0,distanceRGBA_vert:M0,distanceRGBA_frag:b0,equirect_vert:S0,equirect_frag:w0,linedashed_vert:T0,linedashed_frag:E0,meshbasic_vert:A0,meshbasic_frag:C0,meshlambert_vert:R0,meshlambert_frag:P0,meshmatcap_vert:I0,meshmatcap_frag:D0,meshnormal_vert:L0,meshnormal_frag:U0,meshphong_vert:N0,meshphong_frag:F0,meshphysical_vert:O0,meshphysical_frag:B0,meshtoon_vert:z0,meshtoon_frag:k0,points_vert:V0,points_frag:H0,shadow_vert:G0,shadow_frag:W0,sprite_vert:X0,sprite_frag:q0},pt={common:{diffuse:{value:new Ft(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ht},alphaMap:{value:null},alphaMapTransform:{value:new Ht},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ht}},envmap:{envMap:{value:null},envMapRotation:{value:new Ht},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ht}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ht}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ht},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ht},normalScale:{value:new dt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ht},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ht}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ht}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ht}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ft(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ft(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ht},alphaTest:{value:0},uvTransform:{value:new Ht}},sprite:{diffuse:{value:new Ft(16777215)},opacity:{value:1},center:{value:new dt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ht},alphaMap:{value:null},alphaMapTransform:{value:new Ht},alphaTest:{value:0}}},On={basic:{uniforms:ze([pt.common,pt.specularmap,pt.envmap,pt.aomap,pt.lightmap,pt.fog]),vertexShader:Wt.meshbasic_vert,fragmentShader:Wt.meshbasic_frag},lambert:{uniforms:ze([pt.common,pt.specularmap,pt.envmap,pt.aomap,pt.lightmap,pt.emissivemap,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.fog,pt.lights,{emissive:{value:new Ft(0)}}]),vertexShader:Wt.meshlambert_vert,fragmentShader:Wt.meshlambert_frag},phong:{uniforms:ze([pt.common,pt.specularmap,pt.envmap,pt.aomap,pt.lightmap,pt.emissivemap,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.fog,pt.lights,{emissive:{value:new Ft(0)},specular:{value:new Ft(1118481)},shininess:{value:30}}]),vertexShader:Wt.meshphong_vert,fragmentShader:Wt.meshphong_frag},standard:{uniforms:ze([pt.common,pt.envmap,pt.aomap,pt.lightmap,pt.emissivemap,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.roughnessmap,pt.metalnessmap,pt.fog,pt.lights,{emissive:{value:new Ft(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Wt.meshphysical_vert,fragmentShader:Wt.meshphysical_frag},toon:{uniforms:ze([pt.common,pt.aomap,pt.lightmap,pt.emissivemap,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.gradientmap,pt.fog,pt.lights,{emissive:{value:new Ft(0)}}]),vertexShader:Wt.meshtoon_vert,fragmentShader:Wt.meshtoon_frag},matcap:{uniforms:ze([pt.common,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.fog,{matcap:{value:null}}]),vertexShader:Wt.meshmatcap_vert,fragmentShader:Wt.meshmatcap_frag},points:{uniforms:ze([pt.points,pt.fog]),vertexShader:Wt.points_vert,fragmentShader:Wt.points_frag},dashed:{uniforms:ze([pt.common,pt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Wt.linedashed_vert,fragmentShader:Wt.linedashed_frag},depth:{uniforms:ze([pt.common,pt.displacementmap]),vertexShader:Wt.depth_vert,fragmentShader:Wt.depth_frag},normal:{uniforms:ze([pt.common,pt.bumpmap,pt.normalmap,pt.displacementmap,{opacity:{value:1}}]),vertexShader:Wt.meshnormal_vert,fragmentShader:Wt.meshnormal_frag},sprite:{uniforms:ze([pt.sprite,pt.fog]),vertexShader:Wt.sprite_vert,fragmentShader:Wt.sprite_frag},background:{uniforms:{uvTransform:{value:new Ht},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Wt.background_vert,fragmentShader:Wt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ht}},vertexShader:Wt.backgroundCube_vert,fragmentShader:Wt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Wt.cube_vert,fragmentShader:Wt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Wt.equirect_vert,fragmentShader:Wt.equirect_frag},distanceRGBA:{uniforms:ze([pt.common,pt.displacementmap,{referencePosition:{value:new z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Wt.distanceRGBA_vert,fragmentShader:Wt.distanceRGBA_frag},shadow:{uniforms:ze([pt.lights,pt.fog,{color:{value:new Ft(0)},opacity:{value:1}}]),vertexShader:Wt.shadow_vert,fragmentShader:Wt.shadow_frag}};On.physical={uniforms:ze([On.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ht},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ht},clearcoatNormalScale:{value:new dt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ht},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ht},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ht},sheen:{value:0},sheenColor:{value:new Ft(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ht},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ht},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ht},transmissionSamplerSize:{value:new dt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ht},attenuationDistance:{value:0},attenuationColor:{value:new Ft(0)},specularColor:{value:new Ft(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ht},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ht},anisotropyVector:{value:new dt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ht}}]),vertexShader:Wt.meshphysical_vert,fragmentShader:Wt.meshphysical_frag};var so={r:0,b:0,g:0},Ni=new ke,Y0=new jt;function Z0(i,t,e,n,s,r,o){let a=new Ft(0),l=r===!0?0:1,c,u,f=null,p=0,m=null;function g(b){let y=b.isScene===!0?b.background:null;return y&&y.isTexture&&(y=(b.backgroundBlurriness>0?e:t).get(y)),y}function x(b){let y=!1,M=g(b);M===null?h(a,l):M&&M.isColor&&(h(M,1),y=!0);let P=i.xr.getEnvironmentBlendMode();P==="additive"?n.buffers.color.setClear(0,0,0,1,o):P==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||y)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function d(b,y){let M=g(y);M&&(M.isCubeTexture||M.mapping===Wo)?(u===void 0&&(u=new Xt(new Re(1,1,1),new qe({name:"BackgroundCubeMaterial",uniforms:Ns(On.backgroundCube.uniforms),vertexShader:On.backgroundCube.vertexShader,fragmentShader:On.backgroundCube.fragmentShader,side:ge,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(P,A,I){this.matrixWorld.copyPosition(I.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),Ni.copy(y.backgroundRotation),Ni.x*=-1,Ni.y*=-1,Ni.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(Ni.y*=-1,Ni.z*=-1),u.material.uniforms.envMap.value=M,u.material.uniforms.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(Y0.makeRotationFromEuler(Ni)),u.material.toneMapped=Zt.getTransfer(M.colorSpace)!==ee,(f!==M||p!==M.version||m!==i.toneMapping)&&(u.material.needsUpdate=!0,f=M,p=M.version,m=i.toneMapping),u.layers.enableAll(),b.unshift(u,u.geometry,u.material,0,0,null)):M&&M.isTexture&&(c===void 0&&(c=new Xt(new Ye(2,2),new qe({name:"BackgroundMaterial",uniforms:Ns(On.background.uniforms),vertexShader:On.background.vertexShader,fragmentShader:On.background.fragmentShader,side:_i,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=M,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.toneMapped=Zt.getTransfer(M.colorSpace)!==ee,M.matrixAutoUpdate===!0&&M.updateMatrix(),c.material.uniforms.uvTransform.value.copy(M.matrix),(f!==M||p!==M.version||m!==i.toneMapping)&&(c.material.needsUpdate=!0,f=M,p=M.version,m=i.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null))}function h(b,y){b.getRGB(so,Du(i)),n.buffers.color.setClear(so.r,so.g,so.b,y,o)}return{getClearColor:function(){return a},setClearColor:function(b,y=1){a.set(b),l=y,h(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(b){l=b,h(a,l)},render:x,addToRenderList:d}}function J0(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=p(null),r=s,o=!1;function a(v,w,F,D,B){let N=!1,S=f(D,F,w);r!==S&&(r=S,c(r.object)),N=m(v,D,F,B),N&&g(v,D,F,B),B!==null&&t.update(B,i.ELEMENT_ARRAY_BUFFER),(N||o)&&(o=!1,M(v,w,F,D),B!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(B).buffer))}function l(){return i.createVertexArray()}function c(v){return i.bindVertexArray(v)}function u(v){return i.deleteVertexArray(v)}function f(v,w,F){let D=F.wireframe===!0,B=n[v.id];B===void 0&&(B={},n[v.id]=B);let N=B[w.id];N===void 0&&(N={},B[w.id]=N);let S=N[D];return S===void 0&&(S=p(l()),N[D]=S),S}function p(v){let w=[],F=[],D=[];for(let B=0;B<e;B++)w[B]=0,F[B]=0,D[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:w,enabledAttributes:F,attributeDivisors:D,object:v,attributes:{},index:null}}function m(v,w,F,D){let B=r.attributes,N=w.attributes,S=0,L=F.getAttributes();for(let U in L)if(L[U].location>=0){let X=B[U],nt=N[U];if(nt===void 0&&(U==="instanceMatrix"&&v.instanceMatrix&&(nt=v.instanceMatrix),U==="instanceColor"&&v.instanceColor&&(nt=v.instanceColor)),X===void 0||X.attribute!==nt||nt&&X.data!==nt.data)return!0;S++}return r.attributesNum!==S||r.index!==D}function g(v,w,F,D){let B={},N=w.attributes,S=0,L=F.getAttributes();for(let U in L)if(L[U].location>=0){let X=N[U];X===void 0&&(U==="instanceMatrix"&&v.instanceMatrix&&(X=v.instanceMatrix),U==="instanceColor"&&v.instanceColor&&(X=v.instanceColor));let nt={};nt.attribute=X,X&&X.data&&(nt.data=X.data),B[U]=nt,S++}r.attributes=B,r.attributesNum=S,r.index=D}function x(){let v=r.newAttributes;for(let w=0,F=v.length;w<F;w++)v[w]=0}function d(v){h(v,0)}function h(v,w){let F=r.newAttributes,D=r.enabledAttributes,B=r.attributeDivisors;F[v]=1,D[v]===0&&(i.enableVertexAttribArray(v),D[v]=1),B[v]!==w&&(i.vertexAttribDivisor(v,w),B[v]=w)}function b(){let v=r.newAttributes,w=r.enabledAttributes;for(let F=0,D=w.length;F<D;F++)w[F]!==v[F]&&(i.disableVertexAttribArray(F),w[F]=0)}function y(v,w,F,D,B,N,S){S===!0?i.vertexAttribIPointer(v,w,F,B,N):i.vertexAttribPointer(v,w,F,D,B,N)}function M(v,w,F,D){x();let B=D.attributes,N=F.getAttributes(),S=w.defaultAttributeValues;for(let L in N){let U=N[L];if(U.location>=0){let k=B[L];if(k===void 0&&(L==="instanceMatrix"&&v.instanceMatrix&&(k=v.instanceMatrix),L==="instanceColor"&&v.instanceColor&&(k=v.instanceColor)),k!==void 0){let X=k.normalized,nt=k.itemSize,St=t.get(k);if(St===void 0)continue;let Dt=St.buffer,Z=St.type,it=St.bytesPerElement,mt=Z===i.INT||Z===i.UNSIGNED_INT||k.gpuType===uc;if(k.isInterleavedBufferAttribute){let rt=k.data,vt=rt.stride,Ut=k.offset;if(rt.isInstancedInterleavedBuffer){for(let Ct=0;Ct<U.locationSize;Ct++)h(U.location+Ct,rt.meshPerAttribute);v.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=rt.meshPerAttribute*rt.count)}else for(let Ct=0;Ct<U.locationSize;Ct++)d(U.location+Ct);i.bindBuffer(i.ARRAY_BUFFER,Dt);for(let Ct=0;Ct<U.locationSize;Ct++)y(U.location+Ct,nt/U.locationSize,Z,X,vt*it,(Ut+nt/U.locationSize*Ct)*it,mt)}else{if(k.isInstancedBufferAttribute){for(let rt=0;rt<U.locationSize;rt++)h(U.location+rt,k.meshPerAttribute);v.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=k.meshPerAttribute*k.count)}else for(let rt=0;rt<U.locationSize;rt++)d(U.location+rt);i.bindBuffer(i.ARRAY_BUFFER,Dt);for(let rt=0;rt<U.locationSize;rt++)y(U.location+rt,nt/U.locationSize,Z,X,nt*it,nt/U.locationSize*rt*it,mt)}}else if(S!==void 0){let X=S[L];if(X!==void 0)switch(X.length){case 2:i.vertexAttrib2fv(U.location,X);break;case 3:i.vertexAttrib3fv(U.location,X);break;case 4:i.vertexAttrib4fv(U.location,X);break;default:i.vertexAttrib1fv(U.location,X)}}}}b()}function P(){E();for(let v in n){let w=n[v];for(let F in w){let D=w[F];for(let B in D)u(D[B].object),delete D[B];delete w[F]}delete n[v]}}function A(v){if(n[v.id]===void 0)return;let w=n[v.id];for(let F in w){let D=w[F];for(let B in D)u(D[B].object),delete D[B];delete w[F]}delete n[v.id]}function I(v){for(let w in n){let F=n[w];if(F[v.id]===void 0)continue;let D=F[v.id];for(let B in D)u(D[B].object),delete D[B];delete F[v.id]}}function E(){_(),o=!0,r!==s&&(r=s,c(r.object))}function _(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:E,resetDefaultState:_,dispose:P,releaseStatesOfGeometry:A,releaseStatesOfProgram:I,initAttributes:x,enableAttribute:d,disableUnusedAttributes:b}}function $0(i,t,e){let n;function s(c){n=c}function r(c,u){i.drawArrays(n,c,u),e.update(u,n,1)}function o(c,u,f){f!==0&&(i.drawArraysInstanced(n,c,u,f),e.update(u,n,f))}function a(c,u,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,u,0,f);let m=0;for(let g=0;g<f;g++)m+=u[g];e.update(m,n,1)}function l(c,u,f,p){if(f===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let g=0;g<c.length;g++)o(c[g],u[g],p[g]);else{m.multiDrawArraysInstancedWEBGL(n,c,0,u,0,p,0,f);let g=0;for(let x=0;x<f;x++)g+=u[x]*p[x];e.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function j0(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let I=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(I.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(I){return!(I!==nn&&n.convert(I)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(I){let E=I===Ji&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(I!==In&&n.convert(I)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&I!==vn&&!E)}function l(I){if(I==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";I="mediump"}return I==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let f=e.logarithmicDepthBuffer===!0,p=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),m=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),d=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),h=i.getParameter(i.MAX_VERTEX_ATTRIBS),b=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),y=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),P=g>0,A=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:f,reverseDepthBuffer:p,maxTextures:m,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:d,maxAttributes:h,maxVertexUniforms:b,maxVaryings:y,maxFragmentUniforms:M,vertexTextures:P,maxSamples:A}}function K0(i){let t=this,e=null,n=0,s=!1,r=!1,o=new jn,a=new Ht,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,p){let m=f.length!==0||p||n!==0||s;return s=p,n=f.length,m},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,p){e=u(f,p,0)},this.setState=function(f,p,m){let g=f.clippingPlanes,x=f.clipIntersection,d=f.clipShadows,h=i.get(f);if(!s||g===null||g.length===0||r&&!d)r?u(null):c();else{let b=r?0:n,y=b*4,M=h.clippingState||null;l.value=M,M=u(g,p,y,m);for(let P=0;P!==y;++P)M[P]=e[P];h.clippingState=M,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=b}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(f,p,m,g){let x=f!==null?f.length:0,d=null;if(x!==0){if(d=l.value,g!==!0||d===null){let h=m+x*4,b=p.matrixWorldInverse;a.getNormalMatrix(b),(d===null||d.length<h)&&(d=new Float32Array(h));for(let y=0,M=m;y!==x;++y,M+=4)o.copy(f[y]).applyMatrix4(b,a),o.normal.toArray(d,M),d[M+3]=o.constant}l.value=d,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,d}}function Q0(i){let t=new WeakMap;function e(o,a){return a===gr?o.mapping=Ps:a===Ka&&(o.mapping=Is),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===gr||a===Ka)if(t.has(o)){let l=t.get(o).texture;return e(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new Dl(l.height);return c.fromEquirectangularTexture(i,o),t.set(o,c),o.addEventListener("dispose",s),e(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var Ao=class extends Mi{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Ss=4,Oh=[.125,.215,.35,.446,.526,.582],ki=20,Da=new Ao,Bh=new Ft,La=null,Ua=0,Na=0,Fa=!1,Oi=(1+Math.sqrt(5))/2,ys=1/Oi,zh=[new z(-Oi,ys,0),new z(Oi,ys,0),new z(-ys,0,Oi),new z(ys,0,Oi),new z(0,Oi,-ys),new z(0,Oi,ys),new z(-1,1,-1),new z(1,1,-1),new z(-1,1,1),new z(1,1,1)],Co=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){La=this._renderer.getRenderTarget(),Ua=this._renderer.getActiveCubeFace(),Na=this._renderer.getActiveMipmapLevel(),Fa=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Hh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Vh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(La,Ua,Na),this._renderer.xr.enabled=Fa,t.scissorTest=!1,ro(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Ps||t.mapping===Is?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),La=this._renderer.getRenderTarget(),Ua=this._renderer.getActiveCubeFace(),Na=this._renderer.getActiveMipmapLevel(),Fa=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:_n,minFilter:_n,generateMipmaps:!1,type:Ji,format:nn,colorSpace:ks,depthBuffer:!1},s=kh(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=kh(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=tg(r)),this._blurMaterial=eg(r,t,e)}return s}_compileMaterial(t){let e=new Xt(this._lodPlanes[0],t);this._renderer.compile(e,Da)}_sceneToCubeUV(t,e,n,s){let a=new Ce(90,1,e,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,p=u.toneMapping;u.getClearColor(Bh),u.toneMapping=xi,u.autoClear=!1;let m=new Xe({name:"PMREM.Background",side:ge,depthWrite:!1,depthTest:!1}),g=new Xt(new Re,m),x=!1,d=t.background;d?d.isColor&&(m.color.copy(d),t.background=null,x=!0):(m.color.copy(Bh),x=!0);for(let h=0;h<6;h++){let b=h%3;b===0?(a.up.set(0,l[h],0),a.lookAt(c[h],0,0)):b===1?(a.up.set(0,0,l[h]),a.lookAt(0,c[h],0)):(a.up.set(0,l[h],0),a.lookAt(0,0,c[h]));let y=this._cubeSize;ro(s,b*y,h>2?y:0,y,y),u.setRenderTarget(s),x&&u.render(g,a),u.render(t,a)}g.geometry.dispose(),g.material.dispose(),u.toneMapping=p,u.autoClear=f,t.background=d}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===Ps||t.mapping===Is;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Hh()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Vh());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new Xt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let l=this._cubeSize;ro(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(o,Da)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=zh[(s-r-1)%zh.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,f=new Xt(this._lodPlanes[s],c),p=c.uniforms,m=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*m):2*Math.PI/(2*ki-1),x=r/g,d=isFinite(r)?1+Math.floor(u*x):ki;d>ki&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${d} samples when the maximum is set to ${ki}`);let h=[],b=0;for(let I=0;I<ki;++I){let E=I/x,_=Math.exp(-E*E/2);h.push(_),I===0?b+=_:I<d&&(b+=2*_)}for(let I=0;I<h.length;I++)h[I]=h[I]/b;p.envMap.value=t.texture,p.samples.value=d,p.weights.value=h,p.latitudinal.value=o==="latitudinal",a&&(p.poleAxis.value=a);let{_lodMax:y}=this;p.dTheta.value=g,p.mipInt.value=y-n;let M=this._sizeLods[s],P=3*M*(s>y-Ss?s-y+Ss:0),A=4*(this._cubeSize-M);ro(e,P,A,3*M,2*M),l.setRenderTarget(e),l.render(f,Da)}};function tg(i){let t=[],e=[],n=[],s=i,r=i-Ss+1+Oh.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let l=1/a;o>i-Ss?l=Oh[o-i+Ss-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),u=-c,f=1+c,p=[u,u,f,u,f,f,u,u,f,f,u,f],m=6,g=6,x=3,d=2,h=1,b=new Float32Array(x*g*m),y=new Float32Array(d*g*m),M=new Float32Array(h*g*m);for(let A=0;A<m;A++){let I=A%3*2/3-1,E=A>2?0:-1,_=[I,E,0,I+2/3,E,0,I+2/3,E+1,0,I,E,0,I+2/3,E+1,0,I,E+1,0];b.set(_,x*g*A),y.set(p,d*g*A);let v=[A,A,A,A,A,A];M.set(v,h*g*A)}let P=new an;P.setAttribute("position",new rn(b,x)),P.setAttribute("uv",new rn(y,d)),P.setAttribute("faceIndex",new rn(M,h)),t.push(P),s>Ss&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function kh(i,t,e){let n=new on(i,t,e);return n.texture.mapping=Wo,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function ro(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function eg(i,t,e){let n=new Float32Array(ki),s=new z(0,1,0);return new qe({name:"SphericalGaussianBlur",defines:{n:ki,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:_c(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:gi,depthTest:!1,depthWrite:!1})}function Vh(){return new qe({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:_c(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:gi,depthTest:!1,depthWrite:!1})}function Hh(){return new qe({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:_c(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:gi,depthTest:!1,depthWrite:!1})}function _c(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function ng(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===gr||l===Ka,u=l===Ps||l===Is;if(c||u){let f=t.get(a),p=f!==void 0?f.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==p)return e===null&&(e=new Co(i)),f=c?e.fromEquirectangular(a,f):e.fromCubemap(a,f),f.texture.pmremVersion=a.pmremVersion,t.set(a,f),f.texture;if(f!==void 0)return f.texture;{let m=a.image;return c&&m&&m.height>0||u&&m&&s(m)?(e===null&&(e=new Co(i)),f=c?e.fromEquirectangular(a):e.fromCubemap(a),f.texture.pmremVersion=a.pmremVersion,t.set(a,f),a.addEventListener("dispose",r),f.texture):null}}}return a}function s(a){let l=0,c=6;for(let u=0;u<c;u++)a[u]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function ig(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&lr("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function sg(i,t,e,n){let s={},r=new WeakMap;function o(f){let p=f.target;p.index!==null&&t.remove(p.index);for(let g in p.attributes)t.remove(p.attributes[g]);for(let g in p.morphAttributes){let x=p.morphAttributes[g];for(let d=0,h=x.length;d<h;d++)t.remove(x[d])}p.removeEventListener("dispose",o),delete s[p.id];let m=r.get(p);m&&(t.remove(m),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function a(f,p){return s[p.id]===!0||(p.addEventListener("dispose",o),s[p.id]=!0,e.memory.geometries++),p}function l(f){let p=f.attributes;for(let g in p)t.update(p[g],i.ARRAY_BUFFER);let m=f.morphAttributes;for(let g in m){let x=m[g];for(let d=0,h=x.length;d<h;d++)t.update(x[d],i.ARRAY_BUFFER)}}function c(f){let p=[],m=f.index,g=f.attributes.position,x=0;if(m!==null){let b=m.array;x=m.version;for(let y=0,M=b.length;y<M;y+=3){let P=b[y+0],A=b[y+1],I=b[y+2];p.push(P,A,A,I,I,P)}}else if(g!==void 0){let b=g.array;x=g.version;for(let y=0,M=b.length/3-1;y<M;y+=3){let P=y+0,A=y+1,I=y+2;p.push(P,A,A,I,I,P)}}else return;let d=new(Pu(p)?To:wo)(p,1);d.version=x;let h=r.get(f);h&&t.remove(h),r.set(f,d)}function u(f){let p=r.get(f);if(p){let m=f.index;m!==null&&p.version<m.version&&c(f)}else c(f);return r.get(f)}return{get:a,update:l,getWireframeAttribute:u}}function rg(i,t,e){let n;function s(p){n=p}let r,o;function a(p){r=p.type,o=p.bytesPerElement}function l(p,m){i.drawElements(n,m,r,p*o),e.update(m,n,1)}function c(p,m,g){g!==0&&(i.drawElementsInstanced(n,m,r,p*o,g),e.update(m,n,g))}function u(p,m,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,m,0,r,p,0,g);let d=0;for(let h=0;h<g;h++)d+=m[h];e.update(d,n,1)}function f(p,m,g,x){if(g===0)return;let d=t.get("WEBGL_multi_draw");if(d===null)for(let h=0;h<p.length;h++)c(p[h]/o,m[h],x[h]);else{d.multiDrawElementsInstancedWEBGL(n,m,0,r,p,0,x,0,g);let h=0;for(let b=0;b<g;b++)h+=m[b]*x[b];e.update(h,n,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=f}function og(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function ag(i,t,e){let n=new WeakMap,s=new ne;function r(o,a,l){let c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=u!==void 0?u.length:0,p=n.get(a);if(p===void 0||p.count!==f){let _=function(){I.dispose(),n.delete(a),a.removeEventListener("dispose",_)};p!==void 0&&p.texture.dispose();let m=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,d=a.morphAttributes.position||[],h=a.morphAttributes.normal||[],b=a.morphAttributes.color||[],y=0;m===!0&&(y=1),g===!0&&(y=2),x===!0&&(y=3);let M=a.attributes.position.count*y,P=1;M>t.maxTextureSize&&(P=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let A=new Float32Array(M*P*4*f),I=new bo(A,M,P,f);I.type=vn,I.needsUpdate=!0;let E=y*4;for(let v=0;v<f;v++){let w=d[v],F=h[v],D=b[v],B=M*P*4*v;for(let N=0;N<w.count;N++){let S=N*E;m===!0&&(s.fromBufferAttribute(w,N),A[B+S+0]=s.x,A[B+S+1]=s.y,A[B+S+2]=s.z,A[B+S+3]=0),g===!0&&(s.fromBufferAttribute(F,N),A[B+S+4]=s.x,A[B+S+5]=s.y,A[B+S+6]=s.z,A[B+S+7]=0),x===!0&&(s.fromBufferAttribute(D,N),A[B+S+8]=s.x,A[B+S+9]=s.y,A[B+S+10]=s.z,A[B+S+11]=D.itemSize===4?s.w:1)}}p={count:f,texture:I,size:new dt(M,P)},n.set(a,p),a.addEventListener("dispose",_)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let m=0;for(let x=0;x<c.length;x++)m+=c[x];let g=a.morphTargetsRelative?1:1-m;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",p.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",p.size)}return{update:r}}function lg(i,t,e,n){let s=new WeakMap;function r(l){let c=n.render.frame,u=l.geometry,f=t.get(l,u);if(s.get(f)!==c&&(t.update(f),s.set(f,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let p=l.skeleton;s.get(p)!==c&&(p.update(),s.set(p,c))}return f}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}var bi=class extends We{constructor(t,e,n,s,r,o,a,l,c,u=Es){if(u!==Es&&u!==Ls)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&u===Es&&(n=Hi),n===void 0&&u===Ls&&(n=Ds),super(null,s,r,o,a,l,u,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:sn,this.minFilter=l!==void 0?l:sn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Uu=new We,Gh=new bi(1,1),Nu=new bo,Fu=new Rl,Ou=new Eo,Wh=[],Xh=[],qh=new Float32Array(16),Yh=new Float32Array(9),Zh=new Float32Array(4);function Vs(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Wh[s];if(r===void 0&&(r=new Float32Array(s),Wh[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function be(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Se(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function qo(i,t){let e=Xh[t];e===void 0&&(e=new Int32Array(t),Xh[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function cg(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function hg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(be(e,t))return;i.uniform2fv(this.addr,t),Se(e,t)}}function ug(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(be(e,t))return;i.uniform3fv(this.addr,t),Se(e,t)}}function fg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(be(e,t))return;i.uniform4fv(this.addr,t),Se(e,t)}}function dg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(be(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Se(e,t)}else{if(be(e,n))return;Zh.set(n),i.uniformMatrix2fv(this.addr,!1,Zh),Se(e,n)}}function pg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(be(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Se(e,t)}else{if(be(e,n))return;Yh.set(n),i.uniformMatrix3fv(this.addr,!1,Yh),Se(e,n)}}function mg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(be(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Se(e,t)}else{if(be(e,n))return;qh.set(n),i.uniformMatrix4fv(this.addr,!1,qh),Se(e,n)}}function gg(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function xg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(be(e,t))return;i.uniform2iv(this.addr,t),Se(e,t)}}function _g(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(be(e,t))return;i.uniform3iv(this.addr,t),Se(e,t)}}function vg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(be(e,t))return;i.uniform4iv(this.addr,t),Se(e,t)}}function yg(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Mg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(be(e,t))return;i.uniform2uiv(this.addr,t),Se(e,t)}}function bg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(be(e,t))return;i.uniform3uiv(this.addr,t),Se(e,t)}}function Sg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(be(e,t))return;i.uniform4uiv(this.addr,t),Se(e,t)}}function wg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Gh.compareFunction=Ru,r=Gh):r=Uu,e.setTexture2D(t||r,s)}function Tg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Fu,s)}function Eg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Ou,s)}function Ag(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Nu,s)}function Cg(i){switch(i){case 5126:return cg;case 35664:return hg;case 35665:return ug;case 35666:return fg;case 35674:return dg;case 35675:return pg;case 35676:return mg;case 5124:case 35670:return gg;case 35667:case 35671:return xg;case 35668:case 35672:return _g;case 35669:case 35673:return vg;case 5125:return yg;case 36294:return Mg;case 36295:return bg;case 36296:return Sg;case 35678:case 36198:case 36298:case 36306:case 35682:return wg;case 35679:case 36299:case 36307:return Tg;case 35680:case 36300:case 36308:case 36293:return Eg;case 36289:case 36303:case 36311:case 36292:return Ag}}function Rg(i,t){i.uniform1fv(this.addr,t)}function Pg(i,t){let e=Vs(t,this.size,2);i.uniform2fv(this.addr,e)}function Ig(i,t){let e=Vs(t,this.size,3);i.uniform3fv(this.addr,e)}function Dg(i,t){let e=Vs(t,this.size,4);i.uniform4fv(this.addr,e)}function Lg(i,t){let e=Vs(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Ug(i,t){let e=Vs(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Ng(i,t){let e=Vs(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Fg(i,t){i.uniform1iv(this.addr,t)}function Og(i,t){i.uniform2iv(this.addr,t)}function Bg(i,t){i.uniform3iv(this.addr,t)}function zg(i,t){i.uniform4iv(this.addr,t)}function kg(i,t){i.uniform1uiv(this.addr,t)}function Vg(i,t){i.uniform2uiv(this.addr,t)}function Hg(i,t){i.uniform3uiv(this.addr,t)}function Gg(i,t){i.uniform4uiv(this.addr,t)}function Wg(i,t,e){let n=this.cache,s=t.length,r=qo(e,s);be(n,r)||(i.uniform1iv(this.addr,r),Se(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||Uu,r[o])}function Xg(i,t,e){let n=this.cache,s=t.length,r=qo(e,s);be(n,r)||(i.uniform1iv(this.addr,r),Se(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Fu,r[o])}function qg(i,t,e){let n=this.cache,s=t.length,r=qo(e,s);be(n,r)||(i.uniform1iv(this.addr,r),Se(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||Ou,r[o])}function Yg(i,t,e){let n=this.cache,s=t.length,r=qo(e,s);be(n,r)||(i.uniform1iv(this.addr,r),Se(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Nu,r[o])}function Zg(i){switch(i){case 5126:return Rg;case 35664:return Pg;case 35665:return Ig;case 35666:return Dg;case 35674:return Lg;case 35675:return Ug;case 35676:return Ng;case 5124:case 35670:return Fg;case 35667:case 35671:return Og;case 35668:case 35672:return Bg;case 35669:case 35673:return zg;case 5125:return kg;case 36294:return Vg;case 36295:return Hg;case 36296:return Gg;case 35678:case 36198:case 36298:case 36306:case 35682:return Wg;case 35679:case 36299:case 36307:return Xg;case 35680:case 36300:case 36308:case 36293:return qg;case 36289:case 36303:case 36311:case 36292:return Yg}}var Ll=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Cg(e.type)}},Ul=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Zg(e.type)}},Nl=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},Oa=/(\w+)(\])?(\[|\.)?/g;function Jh(i,t){i.seq.push(t),i.map[t.id]=t}function Jg(i,t,e){let n=i.name,s=n.length;for(Oa.lastIndex=0;;){let r=Oa.exec(n),o=Oa.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Jh(e,c===void 0?new Ll(a,i,t):new Ul(a,i,t));break}else{let f=e.map[a];f===void 0&&(f=new Nl(a),Jh(e,f)),e=f}}}var Cs=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);Jg(r,o,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function $h(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var $g=37297,jg=0;function Kg(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var jh=new Ht;function Qg(i){Zt._getMatrix(jh,Zt.workingColorSpace,i);let t=`mat3( ${jh.elements.map(e=>e.toFixed(4))} )`;switch(Zt.getTransfer(i)){case Xo:return[t,"LinearTransferOETF"];case ee:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Kh(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+Kg(i.getShaderSource(t),o)}else return s}function t1(i,t){let e=Qg(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function e1(i,t){let e;switch(t){case ud:e="Linear";break;case fd:e="Reinhard";break;case dd:e="Cineon";break;case pd:e="ACESFilmic";break;case gd:e="AgX";break;case xd:e="Neutral";break;case md:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var oo=new z;function n1(){Zt.getLuminanceCoefficients(oo);let i=oo.x.toFixed(4),t=oo.y.toFixed(4),e=oo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function i1(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(cr).join(`
`)}function s1(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function r1(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function cr(i){return i!==""}function Qh(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function tu(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var o1=/^[ \t]*#include +<([\w\d./]+)>/gm;function Fl(i){return i.replace(o1,l1)}var a1=new Map;function l1(i,t){let e=Wt[t];if(e===void 0){let n=a1.get(t);if(n!==void 0)e=Wt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Fl(e)}var c1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function eu(i){return i.replace(c1,h1)}function h1(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function nu(i){let t=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function u1(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===gu?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===hc?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===$n&&(t="SHADOWMAP_TYPE_VSM"),t}function f1(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Ps:case Is:t="ENVMAP_TYPE_CUBE";break;case Wo:t="ENVMAP_TYPE_CUBE_UV";break}return t}function d1(i){let t="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===Is&&(t="ENVMAP_MODE_REFRACTION"),t}function p1(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case xu:t="ENVMAP_BLENDING_MULTIPLY";break;case cd:t="ENVMAP_BLENDING_MIX";break;case hd:t="ENVMAP_BLENDING_ADD";break}return t}function m1(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function g1(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=u1(e),c=f1(e),u=d1(e),f=p1(e),p=m1(e),m=i1(e),g=s1(r),x=s.createProgram(),d,h,b=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(d=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(cr).join(`
`),d.length>0&&(d+=`
`),h=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(cr).join(`
`),h.length>0&&(h+=`
`)):(d=[nu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(cr).join(`
`),h=[nu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",e.envMap?"#define "+f:"",p?"#define CUBEUV_TEXEL_WIDTH "+p.texelWidth:"",p?"#define CUBEUV_TEXEL_HEIGHT "+p.texelHeight:"",p?"#define CUBEUV_MAX_MIP "+p.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==xi?"#define TONE_MAPPING":"",e.toneMapping!==xi?Wt.tonemapping_pars_fragment:"",e.toneMapping!==xi?e1("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Wt.colorspace_pars_fragment,t1("linearToOutputTexel",e.outputColorSpace),n1(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(cr).join(`
`)),o=Fl(o),o=Qh(o,e),o=tu(o,e),a=Fl(a),a=Qh(a,e),a=tu(a,e),o=eu(o),a=eu(a),e.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,d=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+d,h=["#define varying in",e.glslVersion===mh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===mh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+h);let y=b+d+o,M=b+h+a,P=$h(s,s.VERTEX_SHADER,y),A=$h(s,s.FRAGMENT_SHADER,M);s.attachShader(x,P),s.attachShader(x,A),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function I(w){if(i.debug.checkShaderErrors){let F=s.getProgramInfoLog(x).trim(),D=s.getShaderInfoLog(P).trim(),B=s.getShaderInfoLog(A).trim(),N=!0,S=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(N=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,P,A);else{let L=Kh(s,P,"vertex"),U=Kh(s,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+w.name+`
Material Type: `+w.type+`

Program Info Log: `+F+`
`+L+`
`+U)}else F!==""?console.warn("THREE.WebGLProgram: Program Info Log:",F):(D===""||B==="")&&(S=!1);S&&(w.diagnostics={runnable:N,programLog:F,vertexShader:{log:D,prefix:d},fragmentShader:{log:B,prefix:h}})}s.deleteShader(P),s.deleteShader(A),E=new Cs(s,x),_=r1(s,x)}let E;this.getUniforms=function(){return E===void 0&&I(this),E};let _;this.getAttributes=function(){return _===void 0&&I(this),_};let v=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return v===!1&&(v=s.getProgramParameter(x,$g)),v},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=jg++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=P,this.fragmentShader=A,this}var x1=0,Ol=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Bl(t),e.set(t,n)),n}},Bl=class{constructor(t){this.id=x1++,this.code=t,this.usedTimes=0}};function _1(i,t,e,n,s,r,o){let a=new So,l=new Ol,c=new Set,u=[],f=s.logarithmicDepthBuffer,p=s.vertexTextures,m=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(_){return c.add(_),_===0?"uv":`uv${_}`}function d(_,v,w,F,D){let B=F.fog,N=D.geometry,S=_.isMeshStandardMaterial?F.environment:null,L=(_.isMeshStandardMaterial?e:t).get(_.envMap||S),U=L&&L.mapping===Wo?L.image.height:null,k=g[_.type];_.precision!==null&&(m=s.getMaxPrecision(_.precision),m!==_.precision&&console.warn("THREE.WebGLProgram.getParameters:",_.precision,"not supported, using",m,"instead."));let X=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,nt=X!==void 0?X.length:0,St=0;N.morphAttributes.position!==void 0&&(St=1),N.morphAttributes.normal!==void 0&&(St=2),N.morphAttributes.color!==void 0&&(St=3);let Dt,Z,it,mt;if(k){let te=On[k];Dt=te.vertexShader,Z=te.fragmentShader}else Dt=_.vertexShader,Z=_.fragmentShader,l.update(_),it=l.getVertexShaderID(_),mt=l.getFragmentShaderID(_);let rt=i.getRenderTarget(),vt=i.state.buffers.depth.getReversed(),Ut=D.isInstancedMesh===!0,Ct=D.isBatchedMesh===!0,Ot=!!_.map,K=!!_.matcap,tt=!!L,O=!!_.aoMap,gt=!!_.lightMap,Q=!!_.bumpMap,ht=!!_.normalMap,ot=!!_.displacementMap,Tt=!!_.emissiveMap,lt=!!_.metalnessMap,R=!!_.roughnessMap,T=_.anisotropy>0,H=_.clearcoat>0,J=_.dispersion>0,et=_.iridescence>0,j=_.sheen>0,wt=_.transmission>0,ut=T&&!!_.anisotropyMap,xt=H&&!!_.clearcoatMap,qt=H&&!!_.clearcoatNormalMap,ct=H&&!!_.clearcoatRoughnessMap,Et=et&&!!_.iridescenceMap,Nt=et&&!!_.iridescenceThicknessMap,Bt=j&&!!_.sheenColorMap,At=j&&!!_.sheenRoughnessMap,Yt=!!_.specularMap,Gt=!!_.specularColorMap,re=!!_.specularIntensityMap,V=wt&&!!_.transmissionMap,_t=wt&&!!_.thicknessMap,$=!!_.gradientMap,st=!!_.alphaMap,bt=_.alphaTest>0,yt=!!_.alphaHash,kt=!!_.extensions,me=xi;_.toneMapped&&(rt===null||rt.isXRRenderTarget===!0)&&(me=i.toneMapping);let Pe={shaderID:k,shaderType:_.type,shaderName:_.name,vertexShader:Dt,fragmentShader:Z,defines:_.defines,customVertexShaderID:it,customFragmentShaderID:mt,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:m,batching:Ct,batchingColor:Ct&&D._colorsTexture!==null,instancing:Ut,instancingColor:Ut&&D.instanceColor!==null,instancingMorph:Ut&&D.morphTexture!==null,supportsVertexTextures:p,outputColorSpace:rt===null?i.outputColorSpace:rt.isXRRenderTarget===!0?rt.texture.colorSpace:ks,alphaToCoverage:!!_.alphaToCoverage,map:Ot,matcap:K,envMap:tt,envMapMode:tt&&L.mapping,envMapCubeUVHeight:U,aoMap:O,lightMap:gt,bumpMap:Q,normalMap:ht,displacementMap:p&&ot,emissiveMap:Tt,normalMapObjectSpace:ht&&_.normalMapType===Md,normalMapTangentSpace:ht&&_.normalMapType===Cu,metalnessMap:lt,roughnessMap:R,anisotropy:T,anisotropyMap:ut,clearcoat:H,clearcoatMap:xt,clearcoatNormalMap:qt,clearcoatRoughnessMap:ct,dispersion:J,iridescence:et,iridescenceMap:Et,iridescenceThicknessMap:Nt,sheen:j,sheenColorMap:Bt,sheenRoughnessMap:At,specularMap:Yt,specularColorMap:Gt,specularIntensityMap:re,transmission:wt,transmissionMap:V,thicknessMap:_t,gradientMap:$,opaque:_.transparent===!1&&_.blending===Ts&&_.alphaToCoverage===!1,alphaMap:st,alphaTest:bt,alphaHash:yt,combine:_.combine,mapUv:Ot&&x(_.map.channel),aoMapUv:O&&x(_.aoMap.channel),lightMapUv:gt&&x(_.lightMap.channel),bumpMapUv:Q&&x(_.bumpMap.channel),normalMapUv:ht&&x(_.normalMap.channel),displacementMapUv:ot&&x(_.displacementMap.channel),emissiveMapUv:Tt&&x(_.emissiveMap.channel),metalnessMapUv:lt&&x(_.metalnessMap.channel),roughnessMapUv:R&&x(_.roughnessMap.channel),anisotropyMapUv:ut&&x(_.anisotropyMap.channel),clearcoatMapUv:xt&&x(_.clearcoatMap.channel),clearcoatNormalMapUv:qt&&x(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ct&&x(_.clearcoatRoughnessMap.channel),iridescenceMapUv:Et&&x(_.iridescenceMap.channel),iridescenceThicknessMapUv:Nt&&x(_.iridescenceThicknessMap.channel),sheenColorMapUv:Bt&&x(_.sheenColorMap.channel),sheenRoughnessMapUv:At&&x(_.sheenRoughnessMap.channel),specularMapUv:Yt&&x(_.specularMap.channel),specularColorMapUv:Gt&&x(_.specularColorMap.channel),specularIntensityMapUv:re&&x(_.specularIntensityMap.channel),transmissionMapUv:V&&x(_.transmissionMap.channel),thicknessMapUv:_t&&x(_.thicknessMap.channel),alphaMapUv:st&&x(_.alphaMap.channel),vertexTangents:!!N.attributes.tangent&&(ht||T),vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!N.attributes.uv&&(Ot||st),fog:!!B,useFog:_.fog===!0,fogExp2:!!B&&B.isFogExp2,flatShading:_.flatShading===!0,sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:f,reverseDepthBuffer:vt,skinning:D.isSkinnedMesh===!0,morphTargets:N.morphAttributes.position!==void 0,morphNormals:N.morphAttributes.normal!==void 0,morphColors:N.morphAttributes.color!==void 0,morphTargetsCount:nt,morphTextureStride:St,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbes:v.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&w.length>0,shadowMapType:i.shadowMap.type,toneMapping:me,decodeVideoTexture:Ot&&_.map.isVideoTexture===!0&&Zt.getTransfer(_.map.colorSpace)===ee,decodeVideoTextureEmissive:Tt&&_.emissiveMap.isVideoTexture===!0&&Zt.getTransfer(_.emissiveMap.colorSpace)===ee,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===Pn,flipSided:_.side===ge,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:kt&&_.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(kt&&_.extensions.multiDraw===!0||Ct)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Pe.vertexUv1s=c.has(1),Pe.vertexUv2s=c.has(2),Pe.vertexUv3s=c.has(3),c.clear(),Pe}function h(_){let v=[];if(_.shaderID?v.push(_.shaderID):(v.push(_.customVertexShaderID),v.push(_.customFragmentShaderID)),_.defines!==void 0)for(let w in _.defines)v.push(w),v.push(_.defines[w]);return _.isRawShaderMaterial===!1&&(b(v,_),y(v,_),v.push(i.outputColorSpace)),v.push(_.customProgramCacheKey),v.join()}function b(_,v){_.push(v.precision),_.push(v.outputColorSpace),_.push(v.envMapMode),_.push(v.envMapCubeUVHeight),_.push(v.mapUv),_.push(v.alphaMapUv),_.push(v.lightMapUv),_.push(v.aoMapUv),_.push(v.bumpMapUv),_.push(v.normalMapUv),_.push(v.displacementMapUv),_.push(v.emissiveMapUv),_.push(v.metalnessMapUv),_.push(v.roughnessMapUv),_.push(v.anisotropyMapUv),_.push(v.clearcoatMapUv),_.push(v.clearcoatNormalMapUv),_.push(v.clearcoatRoughnessMapUv),_.push(v.iridescenceMapUv),_.push(v.iridescenceThicknessMapUv),_.push(v.sheenColorMapUv),_.push(v.sheenRoughnessMapUv),_.push(v.specularMapUv),_.push(v.specularColorMapUv),_.push(v.specularIntensityMapUv),_.push(v.transmissionMapUv),_.push(v.thicknessMapUv),_.push(v.combine),_.push(v.fogExp2),_.push(v.sizeAttenuation),_.push(v.morphTargetsCount),_.push(v.morphAttributeCount),_.push(v.numDirLights),_.push(v.numPointLights),_.push(v.numSpotLights),_.push(v.numSpotLightMaps),_.push(v.numHemiLights),_.push(v.numRectAreaLights),_.push(v.numDirLightShadows),_.push(v.numPointLightShadows),_.push(v.numSpotLightShadows),_.push(v.numSpotLightShadowsWithMaps),_.push(v.numLightProbes),_.push(v.shadowMapType),_.push(v.toneMapping),_.push(v.numClippingPlanes),_.push(v.numClipIntersection),_.push(v.depthPacking)}function y(_,v){a.disableAll(),v.supportsVertexTextures&&a.enable(0),v.instancing&&a.enable(1),v.instancingColor&&a.enable(2),v.instancingMorph&&a.enable(3),v.matcap&&a.enable(4),v.envMap&&a.enable(5),v.normalMapObjectSpace&&a.enable(6),v.normalMapTangentSpace&&a.enable(7),v.clearcoat&&a.enable(8),v.iridescence&&a.enable(9),v.alphaTest&&a.enable(10),v.vertexColors&&a.enable(11),v.vertexAlphas&&a.enable(12),v.vertexUv1s&&a.enable(13),v.vertexUv2s&&a.enable(14),v.vertexUv3s&&a.enable(15),v.vertexTangents&&a.enable(16),v.anisotropy&&a.enable(17),v.alphaHash&&a.enable(18),v.batching&&a.enable(19),v.dispersion&&a.enable(20),v.batchingColor&&a.enable(21),_.push(a.mask),a.disableAll(),v.fog&&a.enable(0),v.useFog&&a.enable(1),v.flatShading&&a.enable(2),v.logarithmicDepthBuffer&&a.enable(3),v.reverseDepthBuffer&&a.enable(4),v.skinning&&a.enable(5),v.morphTargets&&a.enable(6),v.morphNormals&&a.enable(7),v.morphColors&&a.enable(8),v.premultipliedAlpha&&a.enable(9),v.shadowMapEnabled&&a.enable(10),v.doubleSided&&a.enable(11),v.flipSided&&a.enable(12),v.useDepthPacking&&a.enable(13),v.dithering&&a.enable(14),v.transmission&&a.enable(15),v.sheen&&a.enable(16),v.opaque&&a.enable(17),v.pointsUvs&&a.enable(18),v.decodeVideoTexture&&a.enable(19),v.decodeVideoTextureEmissive&&a.enable(20),v.alphaToCoverage&&a.enable(21),_.push(a.mask)}function M(_){let v=g[_.type],w;if(v){let F=On[v];w=lp.clone(F.uniforms)}else w=_.uniforms;return w}function P(_,v){let w;for(let F=0,D=u.length;F<D;F++){let B=u[F];if(B.cacheKey===v){w=B,++w.usedTimes;break}}return w===void 0&&(w=new g1(i,v,_,r),u.push(w)),w}function A(_){if(--_.usedTimes===0){let v=u.indexOf(_);u[v]=u[u.length-1],u.pop(),_.destroy()}}function I(_){l.remove(_)}function E(){l.dispose()}return{getParameters:d,getProgramCacheKey:h,getUniforms:M,acquireProgram:P,releaseProgram:A,releaseShaderCache:I,programs:u,dispose:E}}function v1(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function y1(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function iu(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function su(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(f,p,m,g,x,d){let h=i[t];return h===void 0?(h={id:f.id,object:f,geometry:p,material:m,groupOrder:g,renderOrder:f.renderOrder,z:x,group:d},i[t]=h):(h.id=f.id,h.object=f,h.geometry=p,h.material=m,h.groupOrder=g,h.renderOrder=f.renderOrder,h.z=x,h.group=d),t++,h}function a(f,p,m,g,x,d){let h=o(f,p,m,g,x,d);m.transmission>0?n.push(h):m.transparent===!0?s.push(h):e.push(h)}function l(f,p,m,g,x,d){let h=o(f,p,m,g,x,d);m.transmission>0?n.unshift(h):m.transparent===!0?s.unshift(h):e.unshift(h)}function c(f,p){e.length>1&&e.sort(f||y1),n.length>1&&n.sort(p||iu),s.length>1&&s.sort(p||iu)}function u(){for(let f=t,p=i.length;f<p;f++){let m=i[f];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:l,finish:u,sort:c}}function M1(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new su,i.set(n,[o])):s>=r.length?(o=new su,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function b1(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new z,color:new Ft};break;case"SpotLight":e={position:new z,direction:new z,color:new Ft,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new z,color:new Ft,distance:0,decay:0};break;case"HemisphereLight":e={direction:new z,skyColor:new Ft,groundColor:new Ft};break;case"RectAreaLight":e={color:new Ft,position:new z,halfWidth:new z,halfHeight:new z};break}return i[t.id]=e,e}}}function S1(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new dt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new dt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new dt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var w1=0;function T1(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function E1(i){let t=new b1,e=S1(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new z);let s=new z,r=new jt,o=new jt;function a(c){let u=0,f=0,p=0;for(let _=0;_<9;_++)n.probe[_].set(0,0,0);let m=0,g=0,x=0,d=0,h=0,b=0,y=0,M=0,P=0,A=0,I=0;c.sort(T1);for(let _=0,v=c.length;_<v;_++){let w=c[_],F=w.color,D=w.intensity,B=w.distance,N=w.shadow&&w.shadow.map?w.shadow.map.texture:null;if(w.isAmbientLight)u+=F.r*D,f+=F.g*D,p+=F.b*D;else if(w.isLightProbe){for(let S=0;S<9;S++)n.probe[S].addScaledVector(w.sh.coefficients[S],D);I++}else if(w.isDirectionalLight){let S=t.get(w);if(S.color.copy(w.color).multiplyScalar(w.intensity),w.castShadow){let L=w.shadow,U=e.get(w);U.shadowIntensity=L.intensity,U.shadowBias=L.bias,U.shadowNormalBias=L.normalBias,U.shadowRadius=L.radius,U.shadowMapSize=L.mapSize,n.directionalShadow[m]=U,n.directionalShadowMap[m]=N,n.directionalShadowMatrix[m]=w.shadow.matrix,b++}n.directional[m]=S,m++}else if(w.isSpotLight){let S=t.get(w);S.position.setFromMatrixPosition(w.matrixWorld),S.color.copy(F).multiplyScalar(D),S.distance=B,S.coneCos=Math.cos(w.angle),S.penumbraCos=Math.cos(w.angle*(1-w.penumbra)),S.decay=w.decay,n.spot[x]=S;let L=w.shadow;if(w.map&&(n.spotLightMap[P]=w.map,P++,L.updateMatrices(w),w.castShadow&&A++),n.spotLightMatrix[x]=L.matrix,w.castShadow){let U=e.get(w);U.shadowIntensity=L.intensity,U.shadowBias=L.bias,U.shadowNormalBias=L.normalBias,U.shadowRadius=L.radius,U.shadowMapSize=L.mapSize,n.spotShadow[x]=U,n.spotShadowMap[x]=N,M++}x++}else if(w.isRectAreaLight){let S=t.get(w);S.color.copy(F).multiplyScalar(D),S.halfWidth.set(w.width*.5,0,0),S.halfHeight.set(0,w.height*.5,0),n.rectArea[d]=S,d++}else if(w.isPointLight){let S=t.get(w);if(S.color.copy(w.color).multiplyScalar(w.intensity),S.distance=w.distance,S.decay=w.decay,w.castShadow){let L=w.shadow,U=e.get(w);U.shadowIntensity=L.intensity,U.shadowBias=L.bias,U.shadowNormalBias=L.normalBias,U.shadowRadius=L.radius,U.shadowMapSize=L.mapSize,U.shadowCameraNear=L.camera.near,U.shadowCameraFar=L.camera.far,n.pointShadow[g]=U,n.pointShadowMap[g]=N,n.pointShadowMatrix[g]=w.shadow.matrix,y++}n.point[g]=S,g++}else if(w.isHemisphereLight){let S=t.get(w);S.skyColor.copy(w.color).multiplyScalar(D),S.groundColor.copy(w.groundColor).multiplyScalar(D),n.hemi[h]=S,h++}}d>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=pt.LTC_FLOAT_1,n.rectAreaLTC2=pt.LTC_FLOAT_2):(n.rectAreaLTC1=pt.LTC_HALF_1,n.rectAreaLTC2=pt.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=f,n.ambient[2]=p;let E=n.hash;(E.directionalLength!==m||E.pointLength!==g||E.spotLength!==x||E.rectAreaLength!==d||E.hemiLength!==h||E.numDirectionalShadows!==b||E.numPointShadows!==y||E.numSpotShadows!==M||E.numSpotMaps!==P||E.numLightProbes!==I)&&(n.directional.length=m,n.spot.length=x,n.rectArea.length=d,n.point.length=g,n.hemi.length=h,n.directionalShadow.length=b,n.directionalShadowMap.length=b,n.pointShadow.length=y,n.pointShadowMap.length=y,n.spotShadow.length=M,n.spotShadowMap.length=M,n.directionalShadowMatrix.length=b,n.pointShadowMatrix.length=y,n.spotLightMatrix.length=M+P-A,n.spotLightMap.length=P,n.numSpotLightShadowsWithMaps=A,n.numLightProbes=I,E.directionalLength=m,E.pointLength=g,E.spotLength=x,E.rectAreaLength=d,E.hemiLength=h,E.numDirectionalShadows=b,E.numPointShadows=y,E.numSpotShadows=M,E.numSpotMaps=P,E.numLightProbes=I,n.version=w1++)}function l(c,u){let f=0,p=0,m=0,g=0,x=0,d=u.matrixWorldInverse;for(let h=0,b=c.length;h<b;h++){let y=c[h];if(y.isDirectionalLight){let M=n.directional[f];M.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(d),f++}else if(y.isSpotLight){let M=n.spot[m];M.position.setFromMatrixPosition(y.matrixWorld),M.position.applyMatrix4(d),M.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(d),m++}else if(y.isRectAreaLight){let M=n.rectArea[g];M.position.setFromMatrixPosition(y.matrixWorld),M.position.applyMatrix4(d),o.identity(),r.copy(y.matrixWorld),r.premultiply(d),o.extractRotation(r),M.halfWidth.set(y.width*.5,0,0),M.halfHeight.set(0,y.height*.5,0),M.halfWidth.applyMatrix4(o),M.halfHeight.applyMatrix4(o),g++}else if(y.isPointLight){let M=n.point[p];M.position.setFromMatrixPosition(y.matrixWorld),M.position.applyMatrix4(d),p++}else if(y.isHemisphereLight){let M=n.hemi[x];M.direction.setFromMatrixPosition(y.matrixWorld),M.direction.transformDirection(d),x++}}}return{setup:a,setupView:l,state:n}}function ru(i){let t=new E1(i),e=[],n=[];function s(u){c.camera=u,e.length=0,n.length=0}function r(u){e.push(u)}function o(u){n.push(u)}function a(){t.setup(e)}function l(u){t.setupView(e,u)}let c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function A1(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new ru(i),t.set(s,[a])):r>=o.length?(a=new ru(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var zl=class extends Wi{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=vd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},kl=class extends Wi{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},C1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,R1=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function P1(i,t,e){let n=new vr,s=new dt,r=new dt,o=new ne,a=new zl({depthPacking:yd}),l=new kl,c={},u=e.maxTextureSize,f={[_i]:ge,[ge]:_i,[Pn]:Pn},p=new qe({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new dt},radius:{value:4}},vertexShader:C1,fragmentShader:R1}),m=p.clone();m.defines.HORIZONTAL_PASS=1;let g=new an;g.setAttribute("position",new rn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Xt(g,p),d=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=gu;let h=this.type;this.render=function(A,I,E){if(d.enabled===!1||d.autoUpdate===!1&&d.needsUpdate===!1||A.length===0)return;let _=i.getRenderTarget(),v=i.getActiveCubeFace(),w=i.getActiveMipmapLevel(),F=i.state;F.setBlending(gi),F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);let D=h!==$n&&this.type===$n,B=h===$n&&this.type!==$n;for(let N=0,S=A.length;N<S;N++){let L=A[N],U=L.shadow;if(U===void 0){console.warn("THREE.WebGLShadowMap:",L,"has no shadow.");continue}if(U.autoUpdate===!1&&U.needsUpdate===!1)continue;s.copy(U.mapSize);let k=U.getFrameExtents();if(s.multiply(k),r.copy(U.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/k.x),s.x=r.x*k.x,U.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/k.y),s.y=r.y*k.y,U.mapSize.y=r.y)),U.map===null||D===!0||B===!0){let nt=this.type!==$n?{minFilter:sn,magFilter:sn}:{};U.map!==null&&U.map.dispose(),U.map=new on(s.x,s.y,nt),U.map.texture.name=L.name+".shadowMap",U.camera.updateProjectionMatrix()}i.setRenderTarget(U.map),i.clear();let X=U.getViewportCount();for(let nt=0;nt<X;nt++){let St=U.getViewport(nt);o.set(r.x*St.x,r.y*St.y,r.x*St.z,r.y*St.w),F.viewport(o),U.updateMatrices(L,nt),n=U.getFrustum(),M(I,E,U.camera,L,this.type)}U.isPointLightShadow!==!0&&this.type===$n&&b(U,E),U.needsUpdate=!1}h=this.type,d.needsUpdate=!1,i.setRenderTarget(_,v,w)};function b(A,I){let E=t.update(x);p.defines.VSM_SAMPLES!==A.blurSamples&&(p.defines.VSM_SAMPLES=A.blurSamples,m.defines.VSM_SAMPLES=A.blurSamples,p.needsUpdate=!0,m.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new on(s.x,s.y)),p.uniforms.shadow_pass.value=A.map.texture,p.uniforms.resolution.value=A.mapSize,p.uniforms.radius.value=A.radius,i.setRenderTarget(A.mapPass),i.clear(),i.renderBufferDirect(I,null,E,p,x,null),m.uniforms.shadow_pass.value=A.mapPass.texture,m.uniforms.resolution.value=A.mapSize,m.uniforms.radius.value=A.radius,i.setRenderTarget(A.map),i.clear(),i.renderBufferDirect(I,null,E,m,x,null)}function y(A,I,E,_){let v=null,w=E.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(w!==void 0)v=w;else if(v=E.isPointLight===!0?l:a,i.localClippingEnabled&&I.clipShadows===!0&&Array.isArray(I.clippingPlanes)&&I.clippingPlanes.length!==0||I.displacementMap&&I.displacementScale!==0||I.alphaMap&&I.alphaTest>0||I.map&&I.alphaTest>0){let F=v.uuid,D=I.uuid,B=c[F];B===void 0&&(B={},c[F]=B);let N=B[D];N===void 0&&(N=v.clone(),B[D]=N,I.addEventListener("dispose",P)),v=N}if(v.visible=I.visible,v.wireframe=I.wireframe,_===$n?v.side=I.shadowSide!==null?I.shadowSide:I.side:v.side=I.shadowSide!==null?I.shadowSide:f[I.side],v.alphaMap=I.alphaMap,v.alphaTest=I.alphaTest,v.map=I.map,v.clipShadows=I.clipShadows,v.clippingPlanes=I.clippingPlanes,v.clipIntersection=I.clipIntersection,v.displacementMap=I.displacementMap,v.displacementScale=I.displacementScale,v.displacementBias=I.displacementBias,v.wireframeLinewidth=I.wireframeLinewidth,v.linewidth=I.linewidth,E.isPointLight===!0&&v.isMeshDistanceMaterial===!0){let F=i.properties.get(v);F.light=E}return v}function M(A,I,E,_,v){if(A.visible===!1)return;if(A.layers.test(I.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&v===$n)&&(!A.frustumCulled||n.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,A.matrixWorld);let D=t.update(A),B=A.material;if(Array.isArray(B)){let N=D.groups;for(let S=0,L=N.length;S<L;S++){let U=N[S],k=B[U.materialIndex];if(k&&k.visible){let X=y(A,k,_,v);A.onBeforeShadow(i,A,I,E,D,X,U),i.renderBufferDirect(E,null,D,X,A,U),A.onAfterShadow(i,A,I,E,D,X,U)}}}else if(B.visible){let N=y(A,B,_,v);A.onBeforeShadow(i,A,I,E,D,N,null),i.renderBufferDirect(E,null,D,N,A,null),A.onAfterShadow(i,A,I,E,D,N,null)}}let F=A.children;for(let D=0,B=F.length;D<B;D++)M(F[D],I,E,_,v)}function P(A){A.target.removeEventListener("dispose",P);for(let E in c){let _=c[E],v=A.target.uuid;v in _&&(_[v].dispose(),delete _[v])}}}var I1={[Xa]:qa,[Ya]:$a,[Za]:ja,[Rs]:Ja,[qa]:Xa,[$a]:Ya,[ja]:Za,[Ja]:Rs};function D1(i,t){function e(){let V=!1,_t=new ne,$=null,st=new ne(0,0,0,0);return{setMask:function(bt){$!==bt&&!V&&(i.colorMask(bt,bt,bt,bt),$=bt)},setLocked:function(bt){V=bt},setClear:function(bt,yt,kt,me,Pe){Pe===!0&&(bt*=me,yt*=me,kt*=me),_t.set(bt,yt,kt,me),st.equals(_t)===!1&&(i.clearColor(bt,yt,kt,me),st.copy(_t))},reset:function(){V=!1,$=null,st.set(-1,0,0,0)}}}function n(){let V=!1,_t=!1,$=null,st=null,bt=null;return{setReversed:function(yt){if(_t!==yt){let kt=t.get("EXT_clip_control");_t?kt.clipControlEXT(kt.LOWER_LEFT_EXT,kt.ZERO_TO_ONE_EXT):kt.clipControlEXT(kt.LOWER_LEFT_EXT,kt.NEGATIVE_ONE_TO_ONE_EXT);let me=bt;bt=null,this.setClear(me)}_t=yt},getReversed:function(){return _t},setTest:function(yt){yt?rt(i.DEPTH_TEST):vt(i.DEPTH_TEST)},setMask:function(yt){$!==yt&&!V&&(i.depthMask(yt),$=yt)},setFunc:function(yt){if(_t&&(yt=I1[yt]),st!==yt){switch(yt){case Xa:i.depthFunc(i.NEVER);break;case qa:i.depthFunc(i.ALWAYS);break;case Ya:i.depthFunc(i.LESS);break;case Rs:i.depthFunc(i.LEQUAL);break;case Za:i.depthFunc(i.EQUAL);break;case Ja:i.depthFunc(i.GEQUAL);break;case $a:i.depthFunc(i.GREATER);break;case ja:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}st=yt}},setLocked:function(yt){V=yt},setClear:function(yt){bt!==yt&&(_t&&(yt=1-yt),i.clearDepth(yt),bt=yt)},reset:function(){V=!1,$=null,st=null,bt=null,_t=!1}}}function s(){let V=!1,_t=null,$=null,st=null,bt=null,yt=null,kt=null,me=null,Pe=null;return{setTest:function(te){V||(te?rt(i.STENCIL_TEST):vt(i.STENCIL_TEST))},setMask:function(te){_t!==te&&!V&&(i.stencilMask(te),_t=te)},setFunc:function(te,Tn,Gn){($!==te||st!==Tn||bt!==Gn)&&(i.stencilFunc(te,Tn,Gn),$=te,st=Tn,bt=Gn)},setOp:function(te,Tn,Gn){(yt!==te||kt!==Tn||me!==Gn)&&(i.stencilOp(te,Tn,Gn),yt=te,kt=Tn,me=Gn)},setLocked:function(te){V=te},setClear:function(te){Pe!==te&&(i.clearStencil(te),Pe=te)},reset:function(){V=!1,_t=null,$=null,st=null,bt=null,yt=null,kt=null,me=null,Pe=null}}}let r=new e,o=new n,a=new s,l=new WeakMap,c=new WeakMap,u={},f={},p=new WeakMap,m=[],g=null,x=!1,d=null,h=null,b=null,y=null,M=null,P=null,A=null,I=new Ft(0,0,0),E=0,_=!1,v=null,w=null,F=null,D=null,B=null,N=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),S=!1,L=0,U=i.getParameter(i.VERSION);U.indexOf("WebGL")!==-1?(L=parseFloat(/^WebGL (\d)/.exec(U)[1]),S=L>=1):U.indexOf("OpenGL ES")!==-1&&(L=parseFloat(/^OpenGL ES (\d)/.exec(U)[1]),S=L>=2);let k=null,X={},nt=i.getParameter(i.SCISSOR_BOX),St=i.getParameter(i.VIEWPORT),Dt=new ne().fromArray(nt),Z=new ne().fromArray(St);function it(V,_t,$,st){let bt=new Uint8Array(4),yt=i.createTexture();i.bindTexture(V,yt),i.texParameteri(V,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(V,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let kt=0;kt<$;kt++)V===i.TEXTURE_3D||V===i.TEXTURE_2D_ARRAY?i.texImage3D(_t,0,i.RGBA,1,1,st,0,i.RGBA,i.UNSIGNED_BYTE,bt):i.texImage2D(_t+kt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,bt);return yt}let mt={};mt[i.TEXTURE_2D]=it(i.TEXTURE_2D,i.TEXTURE_2D,1),mt[i.TEXTURE_CUBE_MAP]=it(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),mt[i.TEXTURE_2D_ARRAY]=it(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),mt[i.TEXTURE_3D]=it(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),rt(i.DEPTH_TEST),o.setFunc(Rs),Q(!1),ht(oh),rt(i.CULL_FACE),O(gi);function rt(V){u[V]!==!0&&(i.enable(V),u[V]=!0)}function vt(V){u[V]!==!1&&(i.disable(V),u[V]=!1)}function Ut(V,_t){return f[V]!==_t?(i.bindFramebuffer(V,_t),f[V]=_t,V===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=_t),V===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=_t),!0):!1}function Ct(V,_t){let $=m,st=!1;if(V){$=p.get(_t),$===void 0&&($=[],p.set(_t,$));let bt=V.textures;if($.length!==bt.length||$[0]!==i.COLOR_ATTACHMENT0){for(let yt=0,kt=bt.length;yt<kt;yt++)$[yt]=i.COLOR_ATTACHMENT0+yt;$.length=bt.length,st=!0}}else $[0]!==i.BACK&&($[0]=i.BACK,st=!0);st&&i.drawBuffers($)}function Ot(V){return g!==V?(i.useProgram(V),g=V,!0):!1}let K={[Bi]:i.FUNC_ADD,[qf]:i.FUNC_SUBTRACT,[Yf]:i.FUNC_REVERSE_SUBTRACT};K[Zf]=i.MIN,K[Jf]=i.MAX;let tt={[$f]:i.ZERO,[jf]:i.ONE,[Kf]:i.SRC_COLOR,[Ga]:i.SRC_ALPHA,[sd]:i.SRC_ALPHA_SATURATE,[nd]:i.DST_COLOR,[td]:i.DST_ALPHA,[Qf]:i.ONE_MINUS_SRC_COLOR,[Wa]:i.ONE_MINUS_SRC_ALPHA,[id]:i.ONE_MINUS_DST_COLOR,[ed]:i.ONE_MINUS_DST_ALPHA,[rd]:i.CONSTANT_COLOR,[od]:i.ONE_MINUS_CONSTANT_COLOR,[ad]:i.CONSTANT_ALPHA,[ld]:i.ONE_MINUS_CONSTANT_ALPHA};function O(V,_t,$,st,bt,yt,kt,me,Pe,te){if(V===gi){x===!0&&(vt(i.BLEND),x=!1);return}if(x===!1&&(rt(i.BLEND),x=!0),V!==Xf){if(V!==d||te!==_){if((h!==Bi||M!==Bi)&&(i.blendEquation(i.FUNC_ADD),h=Bi,M=Bi),te)switch(V){case Ts:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ah:i.blendFunc(i.ONE,i.ONE);break;case lh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case ch:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",V);break}else switch(V){case Ts:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ah:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case lh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case ch:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",V);break}b=null,y=null,P=null,A=null,I.set(0,0,0),E=0,d=V,_=te}return}bt=bt||_t,yt=yt||$,kt=kt||st,(_t!==h||bt!==M)&&(i.blendEquationSeparate(K[_t],K[bt]),h=_t,M=bt),($!==b||st!==y||yt!==P||kt!==A)&&(i.blendFuncSeparate(tt[$],tt[st],tt[yt],tt[kt]),b=$,y=st,P=yt,A=kt),(me.equals(I)===!1||Pe!==E)&&(i.blendColor(me.r,me.g,me.b,Pe),I.copy(me),E=Pe),d=V,_=!1}function gt(V,_t){V.side===Pn?vt(i.CULL_FACE):rt(i.CULL_FACE);let $=V.side===ge;_t&&($=!$),Q($),V.blending===Ts&&V.transparent===!1?O(gi):O(V.blending,V.blendEquation,V.blendSrc,V.blendDst,V.blendEquationAlpha,V.blendSrcAlpha,V.blendDstAlpha,V.blendColor,V.blendAlpha,V.premultipliedAlpha),o.setFunc(V.depthFunc),o.setTest(V.depthTest),o.setMask(V.depthWrite),r.setMask(V.colorWrite);let st=V.stencilWrite;a.setTest(st),st&&(a.setMask(V.stencilWriteMask),a.setFunc(V.stencilFunc,V.stencilRef,V.stencilFuncMask),a.setOp(V.stencilFail,V.stencilZFail,V.stencilZPass)),Tt(V.polygonOffset,V.polygonOffsetFactor,V.polygonOffsetUnits),V.alphaToCoverage===!0?rt(i.SAMPLE_ALPHA_TO_COVERAGE):vt(i.SAMPLE_ALPHA_TO_COVERAGE)}function Q(V){v!==V&&(V?i.frontFace(i.CW):i.frontFace(i.CCW),v=V)}function ht(V){V!==Gf?(rt(i.CULL_FACE),V!==w&&(V===oh?i.cullFace(i.BACK):V===Wf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):vt(i.CULL_FACE),w=V}function ot(V){V!==F&&(S&&i.lineWidth(V),F=V)}function Tt(V,_t,$){V?(rt(i.POLYGON_OFFSET_FILL),(D!==_t||B!==$)&&(i.polygonOffset(_t,$),D=_t,B=$)):vt(i.POLYGON_OFFSET_FILL)}function lt(V){V?rt(i.SCISSOR_TEST):vt(i.SCISSOR_TEST)}function R(V){V===void 0&&(V=i.TEXTURE0+N-1),k!==V&&(i.activeTexture(V),k=V)}function T(V,_t,$){$===void 0&&(k===null?$=i.TEXTURE0+N-1:$=k);let st=X[$];st===void 0&&(st={type:void 0,texture:void 0},X[$]=st),(st.type!==V||st.texture!==_t)&&(k!==$&&(i.activeTexture($),k=$),i.bindTexture(V,_t||mt[V]),st.type=V,st.texture=_t)}function H(){let V=X[k];V!==void 0&&V.type!==void 0&&(i.bindTexture(V.type,null),V.type=void 0,V.texture=void 0)}function J(){try{i.compressedTexImage2D.apply(i,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function et(){try{i.compressedTexImage3D.apply(i,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function j(){try{i.texSubImage2D.apply(i,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function wt(){try{i.texSubImage3D.apply(i,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function ut(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function xt(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function qt(){try{i.texStorage2D.apply(i,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function ct(){try{i.texStorage3D.apply(i,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Et(){try{i.texImage2D.apply(i,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Nt(){try{i.texImage3D.apply(i,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Bt(V){Dt.equals(V)===!1&&(i.scissor(V.x,V.y,V.z,V.w),Dt.copy(V))}function At(V){Z.equals(V)===!1&&(i.viewport(V.x,V.y,V.z,V.w),Z.copy(V))}function Yt(V,_t){let $=c.get(_t);$===void 0&&($=new WeakMap,c.set(_t,$));let st=$.get(V);st===void 0&&(st=i.getUniformBlockIndex(_t,V.name),$.set(V,st))}function Gt(V,_t){let st=c.get(_t).get(V);l.get(_t)!==st&&(i.uniformBlockBinding(_t,st,V.__bindingPointIndex),l.set(_t,st))}function re(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},k=null,X={},f={},p=new WeakMap,m=[],g=null,x=!1,d=null,h=null,b=null,y=null,M=null,P=null,A=null,I=new Ft(0,0,0),E=0,_=!1,v=null,w=null,F=null,D=null,B=null,Dt.set(0,0,i.canvas.width,i.canvas.height),Z.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:rt,disable:vt,bindFramebuffer:Ut,drawBuffers:Ct,useProgram:Ot,setBlending:O,setMaterial:gt,setFlipSided:Q,setCullFace:ht,setLineWidth:ot,setPolygonOffset:Tt,setScissorTest:lt,activeTexture:R,bindTexture:T,unbindTexture:H,compressedTexImage2D:J,compressedTexImage3D:et,texImage2D:Et,texImage3D:Nt,updateUBOMapping:Yt,uniformBlockBinding:Gt,texStorage2D:qt,texStorage3D:ct,texSubImage2D:j,texSubImage3D:wt,compressedTexSubImage2D:ut,compressedTexSubImage3D:xt,scissor:Bt,viewport:At,reset:re}}function ou(i,t,e,n){let s=L1(n);switch(e){case bu:return i*t;case wu:return i*t;case Tu:return i*t*2;case Ar:return i*t/s.components*s.byteLength;case pc:return i*t/s.components*s.byteLength;case Eu:return i*t*2/s.components*s.byteLength;case mc:return i*t*2/s.components*s.byteLength;case Su:return i*t*3/s.components*s.byteLength;case nn:return i*t*4/s.components*s.byteLength;case gc:return i*t*4/s.components*s.byteLength;case fo:case po:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case mo:case go:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case el:case il:return Math.max(i,16)*Math.max(t,8)/4;case tl:case nl:return Math.max(i,8)*Math.max(t,8)/2;case sl:case rl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ol:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case al:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ll:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case cl:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case hl:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case ul:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case fl:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case dl:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case pl:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case ml:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case gl:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case xl:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case _l:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case vl:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case yl:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case xo:case Ml:case bl:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Au:case Sl:return Math.ceil(i/4)*Math.ceil(t/4)*8;case wl:case Tl:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function L1(i){switch(i){case In:case vu:return{byteLength:1,components:1};case _r:case yu:case Ji:return{byteLength:2,components:1};case fc:case dc:return{byteLength:2,components:4};case Hi:case uc:case vn:return{byteLength:4,components:1};case Mu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function U1(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new dt,u=new WeakMap,f,p=new WeakMap,m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(R,T){return m?new OffscreenCanvas(R,T):yo("canvas")}function x(R,T,H){let J=1,et=lt(R);if((et.width>H||et.height>H)&&(J=H/Math.max(et.width,et.height)),J<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let j=Math.floor(J*et.width),wt=Math.floor(J*et.height);f===void 0&&(f=g(j,wt));let ut=T?g(j,wt):f;return ut.width=j,ut.height=wt,ut.getContext("2d").drawImage(R,0,0,j,wt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+et.width+"x"+et.height+") to ("+j+"x"+wt+")."),ut}else return"data"in R&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+et.width+"x"+et.height+")."),R;return R}function d(R){return R.generateMipmaps}function h(R){i.generateMipmap(R)}function b(R){return R.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?i.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function y(R,T,H,J,et=!1){if(R!==null){if(i[R]!==void 0)return i[R];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let j=T;if(T===i.RED&&(H===i.FLOAT&&(j=i.R32F),H===i.HALF_FLOAT&&(j=i.R16F),H===i.UNSIGNED_BYTE&&(j=i.R8)),T===i.RED_INTEGER&&(H===i.UNSIGNED_BYTE&&(j=i.R8UI),H===i.UNSIGNED_SHORT&&(j=i.R16UI),H===i.UNSIGNED_INT&&(j=i.R32UI),H===i.BYTE&&(j=i.R8I),H===i.SHORT&&(j=i.R16I),H===i.INT&&(j=i.R32I)),T===i.RG&&(H===i.FLOAT&&(j=i.RG32F),H===i.HALF_FLOAT&&(j=i.RG16F),H===i.UNSIGNED_BYTE&&(j=i.RG8)),T===i.RG_INTEGER&&(H===i.UNSIGNED_BYTE&&(j=i.RG8UI),H===i.UNSIGNED_SHORT&&(j=i.RG16UI),H===i.UNSIGNED_INT&&(j=i.RG32UI),H===i.BYTE&&(j=i.RG8I),H===i.SHORT&&(j=i.RG16I),H===i.INT&&(j=i.RG32I)),T===i.RGB_INTEGER&&(H===i.UNSIGNED_BYTE&&(j=i.RGB8UI),H===i.UNSIGNED_SHORT&&(j=i.RGB16UI),H===i.UNSIGNED_INT&&(j=i.RGB32UI),H===i.BYTE&&(j=i.RGB8I),H===i.SHORT&&(j=i.RGB16I),H===i.INT&&(j=i.RGB32I)),T===i.RGBA_INTEGER&&(H===i.UNSIGNED_BYTE&&(j=i.RGBA8UI),H===i.UNSIGNED_SHORT&&(j=i.RGBA16UI),H===i.UNSIGNED_INT&&(j=i.RGBA32UI),H===i.BYTE&&(j=i.RGBA8I),H===i.SHORT&&(j=i.RGBA16I),H===i.INT&&(j=i.RGBA32I)),T===i.RGB&&H===i.UNSIGNED_INT_5_9_9_9_REV&&(j=i.RGB9_E5),T===i.RGBA){let wt=et?Xo:Zt.getTransfer(J);H===i.FLOAT&&(j=i.RGBA32F),H===i.HALF_FLOAT&&(j=i.RGBA16F),H===i.UNSIGNED_BYTE&&(j=wt===ee?i.SRGB8_ALPHA8:i.RGBA8),H===i.UNSIGNED_SHORT_4_4_4_4&&(j=i.RGBA4),H===i.UNSIGNED_SHORT_5_5_5_1&&(j=i.RGB5_A1)}return(j===i.R16F||j===i.R32F||j===i.RG16F||j===i.RG32F||j===i.RGBA16F||j===i.RGBA32F)&&t.get("EXT_color_buffer_float"),j}function M(R,T){let H;return R?T===null||T===Hi||T===Ds?H=i.DEPTH24_STENCIL8:T===vn?H=i.DEPTH32F_STENCIL8:T===_r&&(H=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===Hi||T===Ds?H=i.DEPTH_COMPONENT24:T===vn?H=i.DEPTH_COMPONENT32F:T===_r&&(H=i.DEPTH_COMPONENT16),H}function P(R,T){return d(R)===!0||R.isFramebufferTexture&&R.minFilter!==sn&&R.minFilter!==_n?Math.log2(Math.max(T.width,T.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?T.mipmaps.length:1}function A(R){let T=R.target;T.removeEventListener("dispose",A),E(T),T.isVideoTexture&&u.delete(T)}function I(R){let T=R.target;T.removeEventListener("dispose",I),v(T)}function E(R){let T=n.get(R);if(T.__webglInit===void 0)return;let H=R.source,J=p.get(H);if(J){let et=J[T.__cacheKey];et.usedTimes--,et.usedTimes===0&&_(R),Object.keys(J).length===0&&p.delete(H)}n.remove(R)}function _(R){let T=n.get(R);i.deleteTexture(T.__webglTexture);let H=R.source,J=p.get(H);delete J[T.__cacheKey],o.memory.textures--}function v(R){let T=n.get(R);if(R.depthTexture&&(R.depthTexture.dispose(),n.remove(R.depthTexture)),R.isWebGLCubeRenderTarget)for(let J=0;J<6;J++){if(Array.isArray(T.__webglFramebuffer[J]))for(let et=0;et<T.__webglFramebuffer[J].length;et++)i.deleteFramebuffer(T.__webglFramebuffer[J][et]);else i.deleteFramebuffer(T.__webglFramebuffer[J]);T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer[J])}else{if(Array.isArray(T.__webglFramebuffer))for(let J=0;J<T.__webglFramebuffer.length;J++)i.deleteFramebuffer(T.__webglFramebuffer[J]);else i.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&i.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let J=0;J<T.__webglColorRenderbuffer.length;J++)T.__webglColorRenderbuffer[J]&&i.deleteRenderbuffer(T.__webglColorRenderbuffer[J]);T.__webglDepthRenderbuffer&&i.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let H=R.textures;for(let J=0,et=H.length;J<et;J++){let j=n.get(H[J]);j.__webglTexture&&(i.deleteTexture(j.__webglTexture),o.memory.textures--),n.remove(H[J])}n.remove(R)}let w=0;function F(){w=0}function D(){let R=w;return R>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+s.maxTextures),w+=1,R}function B(R){let T=[];return T.push(R.wrapS),T.push(R.wrapT),T.push(R.wrapR||0),T.push(R.magFilter),T.push(R.minFilter),T.push(R.anisotropy),T.push(R.internalFormat),T.push(R.format),T.push(R.type),T.push(R.generateMipmaps),T.push(R.premultiplyAlpha),T.push(R.flipY),T.push(R.unpackAlignment),T.push(R.colorSpace),T.join()}function N(R,T){let H=n.get(R);if(R.isVideoTexture&&ot(R),R.isRenderTargetTexture===!1&&R.version>0&&H.__version!==R.version){let J=R.image;if(J===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(J.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Z(H,R,T);return}}e.bindTexture(i.TEXTURE_2D,H.__webglTexture,i.TEXTURE0+T)}function S(R,T){let H=n.get(R);if(R.version>0&&H.__version!==R.version){Z(H,R,T);return}e.bindTexture(i.TEXTURE_2D_ARRAY,H.__webglTexture,i.TEXTURE0+T)}function L(R,T){let H=n.get(R);if(R.version>0&&H.__version!==R.version){Z(H,R,T);return}e.bindTexture(i.TEXTURE_3D,H.__webglTexture,i.TEXTURE0+T)}function U(R,T){let H=n.get(R);if(R.version>0&&H.__version!==R.version){it(H,R,T);return}e.bindTexture(i.TEXTURE_CUBE_MAP,H.__webglTexture,i.TEXTURE0+T)}let k={[xr]:i.REPEAT,[Vi]:i.CLAMP_TO_EDGE,[Qa]:i.MIRRORED_REPEAT},X={[sn]:i.NEAREST,[_d]:i.NEAREST_MIPMAP_NEAREST,[kr]:i.NEAREST_MIPMAP_LINEAR,[_n]:i.LINEAR,[ha]:i.LINEAR_MIPMAP_NEAREST,[Kn]:i.LINEAR_MIPMAP_LINEAR},nt={[bd]:i.NEVER,[Cd]:i.ALWAYS,[Sd]:i.LESS,[Ru]:i.LEQUAL,[wd]:i.EQUAL,[Ad]:i.GEQUAL,[Td]:i.GREATER,[Ed]:i.NOTEQUAL};function St(R,T){if(T.type===vn&&t.has("OES_texture_float_linear")===!1&&(T.magFilter===_n||T.magFilter===ha||T.magFilter===kr||T.magFilter===Kn||T.minFilter===_n||T.minFilter===ha||T.minFilter===kr||T.minFilter===Kn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(R,i.TEXTURE_WRAP_S,k[T.wrapS]),i.texParameteri(R,i.TEXTURE_WRAP_T,k[T.wrapT]),(R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY)&&i.texParameteri(R,i.TEXTURE_WRAP_R,k[T.wrapR]),i.texParameteri(R,i.TEXTURE_MAG_FILTER,X[T.magFilter]),i.texParameteri(R,i.TEXTURE_MIN_FILTER,X[T.minFilter]),T.compareFunction&&(i.texParameteri(R,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(R,i.TEXTURE_COMPARE_FUNC,nt[T.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===sn||T.minFilter!==kr&&T.minFilter!==Kn||T.type===vn&&t.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){let H=t.get("EXT_texture_filter_anisotropic");i.texParameterf(R,H.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function Dt(R,T){let H=!1;R.__webglInit===void 0&&(R.__webglInit=!0,T.addEventListener("dispose",A));let J=T.source,et=p.get(J);et===void 0&&(et={},p.set(J,et));let j=B(T);if(j!==R.__cacheKey){et[j]===void 0&&(et[j]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,H=!0),et[j].usedTimes++;let wt=et[R.__cacheKey];wt!==void 0&&(et[R.__cacheKey].usedTimes--,wt.usedTimes===0&&_(T)),R.__cacheKey=j,R.__webglTexture=et[j].texture}return H}function Z(R,T,H){let J=i.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(J=i.TEXTURE_2D_ARRAY),T.isData3DTexture&&(J=i.TEXTURE_3D);let et=Dt(R,T),j=T.source;e.bindTexture(J,R.__webglTexture,i.TEXTURE0+H);let wt=n.get(j);if(j.version!==wt.__version||et===!0){e.activeTexture(i.TEXTURE0+H);let ut=Zt.getPrimaries(Zt.workingColorSpace),xt=T.colorSpace===mi?null:Zt.getPrimaries(T.colorSpace),qt=T.colorSpace===mi||ut===xt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,qt);let ct=x(T.image,!1,s.maxTextureSize);ct=Tt(T,ct);let Et=r.convert(T.format,T.colorSpace),Nt=r.convert(T.type),Bt=y(T.internalFormat,Et,Nt,T.colorSpace,T.isVideoTexture);St(J,T);let At,Yt=T.mipmaps,Gt=T.isVideoTexture!==!0,re=wt.__version===void 0||et===!0,V=j.dataReady,_t=P(T,ct);if(T.isDepthTexture)Bt=M(T.format===Ls,T.type),re&&(Gt?e.texStorage2D(i.TEXTURE_2D,1,Bt,ct.width,ct.height):e.texImage2D(i.TEXTURE_2D,0,Bt,ct.width,ct.height,0,Et,Nt,null));else if(T.isDataTexture)if(Yt.length>0){Gt&&re&&e.texStorage2D(i.TEXTURE_2D,_t,Bt,Yt[0].width,Yt[0].height);for(let $=0,st=Yt.length;$<st;$++)At=Yt[$],Gt?V&&e.texSubImage2D(i.TEXTURE_2D,$,0,0,At.width,At.height,Et,Nt,At.data):e.texImage2D(i.TEXTURE_2D,$,Bt,At.width,At.height,0,Et,Nt,At.data);T.generateMipmaps=!1}else Gt?(re&&e.texStorage2D(i.TEXTURE_2D,_t,Bt,ct.width,ct.height),V&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,ct.width,ct.height,Et,Nt,ct.data)):e.texImage2D(i.TEXTURE_2D,0,Bt,ct.width,ct.height,0,Et,Nt,ct.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){Gt&&re&&e.texStorage3D(i.TEXTURE_2D_ARRAY,_t,Bt,Yt[0].width,Yt[0].height,ct.depth);for(let $=0,st=Yt.length;$<st;$++)if(At=Yt[$],T.format!==nn)if(Et!==null)if(Gt){if(V)if(T.layerUpdates.size>0){let bt=ou(At.width,At.height,T.format,T.type);for(let yt of T.layerUpdates){let kt=At.data.subarray(yt*bt/At.data.BYTES_PER_ELEMENT,(yt+1)*bt/At.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,$,0,0,yt,At.width,At.height,1,Et,kt)}T.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,$,0,0,0,At.width,At.height,ct.depth,Et,At.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,$,Bt,At.width,At.height,ct.depth,0,At.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Gt?V&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,$,0,0,0,At.width,At.height,ct.depth,Et,Nt,At.data):e.texImage3D(i.TEXTURE_2D_ARRAY,$,Bt,At.width,At.height,ct.depth,0,Et,Nt,At.data)}else{Gt&&re&&e.texStorage2D(i.TEXTURE_2D,_t,Bt,Yt[0].width,Yt[0].height);for(let $=0,st=Yt.length;$<st;$++)At=Yt[$],T.format!==nn?Et!==null?Gt?V&&e.compressedTexSubImage2D(i.TEXTURE_2D,$,0,0,At.width,At.height,Et,At.data):e.compressedTexImage2D(i.TEXTURE_2D,$,Bt,At.width,At.height,0,At.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Gt?V&&e.texSubImage2D(i.TEXTURE_2D,$,0,0,At.width,At.height,Et,Nt,At.data):e.texImage2D(i.TEXTURE_2D,$,Bt,At.width,At.height,0,Et,Nt,At.data)}else if(T.isDataArrayTexture)if(Gt){if(re&&e.texStorage3D(i.TEXTURE_2D_ARRAY,_t,Bt,ct.width,ct.height,ct.depth),V)if(T.layerUpdates.size>0){let $=ou(ct.width,ct.height,T.format,T.type);for(let st of T.layerUpdates){let bt=ct.data.subarray(st*$/ct.data.BYTES_PER_ELEMENT,(st+1)*$/ct.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,st,ct.width,ct.height,1,Et,Nt,bt)}T.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ct.width,ct.height,ct.depth,Et,Nt,ct.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Bt,ct.width,ct.height,ct.depth,0,Et,Nt,ct.data);else if(T.isData3DTexture)Gt?(re&&e.texStorage3D(i.TEXTURE_3D,_t,Bt,ct.width,ct.height,ct.depth),V&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ct.width,ct.height,ct.depth,Et,Nt,ct.data)):e.texImage3D(i.TEXTURE_3D,0,Bt,ct.width,ct.height,ct.depth,0,Et,Nt,ct.data);else if(T.isFramebufferTexture){if(re)if(Gt)e.texStorage2D(i.TEXTURE_2D,_t,Bt,ct.width,ct.height);else{let $=ct.width,st=ct.height;for(let bt=0;bt<_t;bt++)e.texImage2D(i.TEXTURE_2D,bt,Bt,$,st,0,Et,Nt,null),$>>=1,st>>=1}}else if(Yt.length>0){if(Gt&&re){let $=lt(Yt[0]);e.texStorage2D(i.TEXTURE_2D,_t,Bt,$.width,$.height)}for(let $=0,st=Yt.length;$<st;$++)At=Yt[$],Gt?V&&e.texSubImage2D(i.TEXTURE_2D,$,0,0,Et,Nt,At):e.texImage2D(i.TEXTURE_2D,$,Bt,Et,Nt,At);T.generateMipmaps=!1}else if(Gt){if(re){let $=lt(ct);e.texStorage2D(i.TEXTURE_2D,_t,Bt,$.width,$.height)}V&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Et,Nt,ct)}else e.texImage2D(i.TEXTURE_2D,0,Bt,Et,Nt,ct);d(T)&&h(J),wt.__version=j.version,T.onUpdate&&T.onUpdate(T)}R.__version=T.version}function it(R,T,H){if(T.image.length!==6)return;let J=Dt(R,T),et=T.source;e.bindTexture(i.TEXTURE_CUBE_MAP,R.__webglTexture,i.TEXTURE0+H);let j=n.get(et);if(et.version!==j.__version||J===!0){e.activeTexture(i.TEXTURE0+H);let wt=Zt.getPrimaries(Zt.workingColorSpace),ut=T.colorSpace===mi?null:Zt.getPrimaries(T.colorSpace),xt=T.colorSpace===mi||wt===ut?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,xt);let qt=T.isCompressedTexture||T.image[0].isCompressedTexture,ct=T.image[0]&&T.image[0].isDataTexture,Et=[];for(let st=0;st<6;st++)!qt&&!ct?Et[st]=x(T.image[st],!0,s.maxCubemapSize):Et[st]=ct?T.image[st].image:T.image[st],Et[st]=Tt(T,Et[st]);let Nt=Et[0],Bt=r.convert(T.format,T.colorSpace),At=r.convert(T.type),Yt=y(T.internalFormat,Bt,At,T.colorSpace),Gt=T.isVideoTexture!==!0,re=j.__version===void 0||J===!0,V=et.dataReady,_t=P(T,Nt);St(i.TEXTURE_CUBE_MAP,T);let $;if(qt){Gt&&re&&e.texStorage2D(i.TEXTURE_CUBE_MAP,_t,Yt,Nt.width,Nt.height);for(let st=0;st<6;st++){$=Et[st].mipmaps;for(let bt=0;bt<$.length;bt++){let yt=$[bt];T.format!==nn?Bt!==null?Gt?V&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,bt,0,0,yt.width,yt.height,Bt,yt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,bt,Yt,yt.width,yt.height,0,yt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Gt?V&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,bt,0,0,yt.width,yt.height,Bt,At,yt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,bt,Yt,yt.width,yt.height,0,Bt,At,yt.data)}}}else{if($=T.mipmaps,Gt&&re){$.length>0&&_t++;let st=lt(Et[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,_t,Yt,st.width,st.height)}for(let st=0;st<6;st++)if(ct){Gt?V&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,0,0,0,Et[st].width,Et[st].height,Bt,At,Et[st].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,0,Yt,Et[st].width,Et[st].height,0,Bt,At,Et[st].data);for(let bt=0;bt<$.length;bt++){let kt=$[bt].image[st].image;Gt?V&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,bt+1,0,0,kt.width,kt.height,Bt,At,kt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,bt+1,Yt,kt.width,kt.height,0,Bt,At,kt.data)}}else{Gt?V&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,0,0,0,Bt,At,Et[st]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,0,Yt,Bt,At,Et[st]);for(let bt=0;bt<$.length;bt++){let yt=$[bt];Gt?V&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,bt+1,0,0,Bt,At,yt.image[st]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,bt+1,Yt,Bt,At,yt.image[st])}}}d(T)&&h(i.TEXTURE_CUBE_MAP),j.__version=et.version,T.onUpdate&&T.onUpdate(T)}R.__version=T.version}function mt(R,T,H,J,et,j){let wt=r.convert(H.format,H.colorSpace),ut=r.convert(H.type),xt=y(H.internalFormat,wt,ut,H.colorSpace),qt=n.get(T),ct=n.get(H);if(ct.__renderTarget=T,!qt.__hasExternalTextures){let Et=Math.max(1,T.width>>j),Nt=Math.max(1,T.height>>j);et===i.TEXTURE_3D||et===i.TEXTURE_2D_ARRAY?e.texImage3D(et,j,xt,Et,Nt,T.depth,0,wt,ut,null):e.texImage2D(et,j,xt,Et,Nt,0,wt,ut,null)}e.bindFramebuffer(i.FRAMEBUFFER,R),ht(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,J,et,ct.__webglTexture,0,Q(T)):(et===i.TEXTURE_2D||et>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&et<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,J,et,ct.__webglTexture,j),e.bindFramebuffer(i.FRAMEBUFFER,null)}function rt(R,T,H){if(i.bindRenderbuffer(i.RENDERBUFFER,R),T.depthBuffer){let J=T.depthTexture,et=J&&J.isDepthTexture?J.type:null,j=M(T.stencilBuffer,et),wt=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ut=Q(T);ht(T)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ut,j,T.width,T.height):H?i.renderbufferStorageMultisample(i.RENDERBUFFER,ut,j,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,j,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,wt,i.RENDERBUFFER,R)}else{let J=T.textures;for(let et=0;et<J.length;et++){let j=J[et],wt=r.convert(j.format,j.colorSpace),ut=r.convert(j.type),xt=y(j.internalFormat,wt,ut,j.colorSpace),qt=Q(T);H&&ht(T)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,qt,xt,T.width,T.height):ht(T)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,qt,xt,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,xt,T.width,T.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function vt(R,T){if(T&&T.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,R),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let J=n.get(T.depthTexture);J.__renderTarget=T,(!J.__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),N(T.depthTexture,0);let et=J.__webglTexture,j=Q(T);if(T.depthTexture.format===Es)ht(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,et,0,j):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,et,0);else if(T.depthTexture.format===Ls)ht(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,et,0,j):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,et,0);else throw new Error("Unknown depthTexture format")}function Ut(R){let T=n.get(R),H=R.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==R.depthTexture){let J=R.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),J){let et=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,J.removeEventListener("dispose",et)};J.addEventListener("dispose",et),T.__depthDisposeCallback=et}T.__boundDepthTexture=J}if(R.depthTexture&&!T.__autoAllocateDepthBuffer){if(H)throw new Error("target.depthTexture not supported in Cube render targets");vt(T.__webglFramebuffer,R)}else if(H){T.__webglDepthbuffer=[];for(let J=0;J<6;J++)if(e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[J]),T.__webglDepthbuffer[J]===void 0)T.__webglDepthbuffer[J]=i.createRenderbuffer(),rt(T.__webglDepthbuffer[J],R,!1);else{let et=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,j=T.__webglDepthbuffer[J];i.bindRenderbuffer(i.RENDERBUFFER,j),i.framebufferRenderbuffer(i.FRAMEBUFFER,et,i.RENDERBUFFER,j)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=i.createRenderbuffer(),rt(T.__webglDepthbuffer,R,!1);else{let J=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,et=T.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,et),i.framebufferRenderbuffer(i.FRAMEBUFFER,J,i.RENDERBUFFER,et)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Ct(R,T,H){let J=n.get(R);T!==void 0&&mt(J.__webglFramebuffer,R,R.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),H!==void 0&&Ut(R)}function Ot(R){let T=R.texture,H=n.get(R),J=n.get(T);R.addEventListener("dispose",I);let et=R.textures,j=R.isWebGLCubeRenderTarget===!0,wt=et.length>1;if(wt||(J.__webglTexture===void 0&&(J.__webglTexture=i.createTexture()),J.__version=T.version,o.memory.textures++),j){H.__webglFramebuffer=[];for(let ut=0;ut<6;ut++)if(T.mipmaps&&T.mipmaps.length>0){H.__webglFramebuffer[ut]=[];for(let xt=0;xt<T.mipmaps.length;xt++)H.__webglFramebuffer[ut][xt]=i.createFramebuffer()}else H.__webglFramebuffer[ut]=i.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){H.__webglFramebuffer=[];for(let ut=0;ut<T.mipmaps.length;ut++)H.__webglFramebuffer[ut]=i.createFramebuffer()}else H.__webglFramebuffer=i.createFramebuffer();if(wt)for(let ut=0,xt=et.length;ut<xt;ut++){let qt=n.get(et[ut]);qt.__webglTexture===void 0&&(qt.__webglTexture=i.createTexture(),o.memory.textures++)}if(R.samples>0&&ht(R)===!1){H.__webglMultisampledFramebuffer=i.createFramebuffer(),H.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let ut=0;ut<et.length;ut++){let xt=et[ut];H.__webglColorRenderbuffer[ut]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,H.__webglColorRenderbuffer[ut]);let qt=r.convert(xt.format,xt.colorSpace),ct=r.convert(xt.type),Et=y(xt.internalFormat,qt,ct,xt.colorSpace,R.isXRRenderTarget===!0),Nt=Q(R);i.renderbufferStorageMultisample(i.RENDERBUFFER,Nt,Et,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ut,i.RENDERBUFFER,H.__webglColorRenderbuffer[ut])}i.bindRenderbuffer(i.RENDERBUFFER,null),R.depthBuffer&&(H.__webglDepthRenderbuffer=i.createRenderbuffer(),rt(H.__webglDepthRenderbuffer,R,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(j){e.bindTexture(i.TEXTURE_CUBE_MAP,J.__webglTexture),St(i.TEXTURE_CUBE_MAP,T);for(let ut=0;ut<6;ut++)if(T.mipmaps&&T.mipmaps.length>0)for(let xt=0;xt<T.mipmaps.length;xt++)mt(H.__webglFramebuffer[ut][xt],R,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,xt);else mt(H.__webglFramebuffer[ut],R,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0);d(T)&&h(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(wt){for(let ut=0,xt=et.length;ut<xt;ut++){let qt=et[ut],ct=n.get(qt);e.bindTexture(i.TEXTURE_2D,ct.__webglTexture),St(i.TEXTURE_2D,qt),mt(H.__webglFramebuffer,R,qt,i.COLOR_ATTACHMENT0+ut,i.TEXTURE_2D,0),d(qt)&&h(i.TEXTURE_2D)}e.unbindTexture()}else{let ut=i.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(ut=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(ut,J.__webglTexture),St(ut,T),T.mipmaps&&T.mipmaps.length>0)for(let xt=0;xt<T.mipmaps.length;xt++)mt(H.__webglFramebuffer[xt],R,T,i.COLOR_ATTACHMENT0,ut,xt);else mt(H.__webglFramebuffer,R,T,i.COLOR_ATTACHMENT0,ut,0);d(T)&&h(ut),e.unbindTexture()}R.depthBuffer&&Ut(R)}function K(R){let T=R.textures;for(let H=0,J=T.length;H<J;H++){let et=T[H];if(d(et)){let j=b(R),wt=n.get(et).__webglTexture;e.bindTexture(j,wt),h(j),e.unbindTexture()}}}let tt=[],O=[];function gt(R){if(R.samples>0){if(ht(R)===!1){let T=R.textures,H=R.width,J=R.height,et=i.COLOR_BUFFER_BIT,j=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,wt=n.get(R),ut=T.length>1;if(ut)for(let xt=0;xt<T.length;xt++)e.bindFramebuffer(i.FRAMEBUFFER,wt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+xt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,wt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+xt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,wt.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,wt.__webglFramebuffer);for(let xt=0;xt<T.length;xt++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(et|=i.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(et|=i.STENCIL_BUFFER_BIT)),ut){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,wt.__webglColorRenderbuffer[xt]);let qt=n.get(T[xt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,qt,0)}i.blitFramebuffer(0,0,H,J,0,0,H,J,et,i.NEAREST),l===!0&&(tt.length=0,O.length=0,tt.push(i.COLOR_ATTACHMENT0+xt),R.depthBuffer&&R.resolveDepthBuffer===!1&&(tt.push(j),O.push(j),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,O)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,tt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ut)for(let xt=0;xt<T.length;xt++){e.bindFramebuffer(i.FRAMEBUFFER,wt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+xt,i.RENDERBUFFER,wt.__webglColorRenderbuffer[xt]);let qt=n.get(T[xt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,wt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+xt,i.TEXTURE_2D,qt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,wt.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.resolveDepthBuffer===!1&&l){let T=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[T])}}}function Q(R){return Math.min(s.maxSamples,R.samples)}function ht(R){let T=n.get(R);return R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function ot(R){let T=o.render.frame;u.get(R)!==T&&(u.set(R,T),R.update())}function Tt(R,T){let H=R.colorSpace,J=R.format,et=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||H!==ks&&H!==mi&&(Zt.getTransfer(H)===ee?(J!==nn||et!==In)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",H)),T}function lt(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=D,this.resetTextureUnits=F,this.setTexture2D=N,this.setTexture2DArray=S,this.setTexture3D=L,this.setTextureCube=U,this.rebindTextures=Ct,this.setupRenderTarget=Ot,this.updateRenderTargetMipmap=K,this.updateMultisampleRenderTarget=gt,this.setupDepthRenderbuffer=Ut,this.setupFrameBufferTexture=mt,this.useMultisampledRTT=ht}function N1(i,t){function e(n,s=mi){let r,o=Zt.getTransfer(s);if(n===In)return i.UNSIGNED_BYTE;if(n===fc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===dc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Mu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===vu)return i.BYTE;if(n===yu)return i.SHORT;if(n===_r)return i.UNSIGNED_SHORT;if(n===uc)return i.INT;if(n===Hi)return i.UNSIGNED_INT;if(n===vn)return i.FLOAT;if(n===Ji)return i.HALF_FLOAT;if(n===bu)return i.ALPHA;if(n===Su)return i.RGB;if(n===nn)return i.RGBA;if(n===wu)return i.LUMINANCE;if(n===Tu)return i.LUMINANCE_ALPHA;if(n===Es)return i.DEPTH_COMPONENT;if(n===Ls)return i.DEPTH_STENCIL;if(n===Ar)return i.RED;if(n===pc)return i.RED_INTEGER;if(n===Eu)return i.RG;if(n===mc)return i.RG_INTEGER;if(n===gc)return i.RGBA_INTEGER;if(n===fo||n===po||n===mo||n===go)if(o===ee)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===fo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===po)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===mo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===go)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===fo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===po)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===mo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===go)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===tl||n===el||n===nl||n===il)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===tl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===el)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===nl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===il)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===sl||n===rl||n===ol)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===sl||n===rl)return o===ee?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===ol)return o===ee?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===al||n===ll||n===cl||n===hl||n===ul||n===fl||n===dl||n===pl||n===ml||n===gl||n===xl||n===_l||n===vl||n===yl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===al)return o===ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ll)return o===ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===cl)return o===ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===hl)return o===ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ul)return o===ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===fl)return o===ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===dl)return o===ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===pl)return o===ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ml)return o===ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===gl)return o===ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===xl)return o===ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===_l)return o===ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===vl)return o===ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===yl)return o===ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===xo||n===Ml||n===bl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===xo)return o===ee?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ml)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===bl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Au||n===Sl||n===wl||n===Tl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===xo)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Sl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===wl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Tl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ds?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Vl=class extends Ce{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},pe=class extends Me{constructor(){super(),this.isGroup=!0,this.type="Group"}},F1={type:"move"},fr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new pe,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new pe,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new pe,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new z),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let x of t.hand.values()){let d=e.getJointPose(x,n),h=this._getHandJoint(c,x);d!==null&&(h.matrix.fromArray(d.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,h.jointRadius=d.radius),h.visible=d!==null}let u=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],p=u.position.distanceTo(f.position),m=.02,g=.005;c.inputState.pinching&&p>m+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&p<=m-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(F1)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new pe;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},O1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,B1=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,Hl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let s=new We,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new qe({vertexShader:O1,fragmentShader:B1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Xt(new Ye(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Gl=class extends vi{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,u=null,f=null,p=null,m=null,g=null,x=new Hl,d=e.getContextAttributes(),h=null,b=null,y=[],M=[],P=new dt,A=null,I=new Ce;I.viewport=new ne;let E=new Ce;E.viewport=new ne;let _=[I,E],v=new Vl,w=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let it=y[Z];return it===void 0&&(it=new fr,y[Z]=it),it.getTargetRaySpace()},this.getControllerGrip=function(Z){let it=y[Z];return it===void 0&&(it=new fr,y[Z]=it),it.getGripSpace()},this.getHand=function(Z){let it=y[Z];return it===void 0&&(it=new fr,y[Z]=it),it.getHandSpace()};function D(Z){let it=M.indexOf(Z.inputSource);if(it===-1)return;let mt=y[it];mt!==void 0&&(mt.update(Z.inputSource,Z.frame,c||o),mt.dispatchEvent({type:Z.type,data:Z.inputSource}))}function B(){s.removeEventListener("select",D),s.removeEventListener("selectstart",D),s.removeEventListener("selectend",D),s.removeEventListener("squeeze",D),s.removeEventListener("squeezestart",D),s.removeEventListener("squeezeend",D),s.removeEventListener("end",B),s.removeEventListener("inputsourceschange",N);for(let Z=0;Z<y.length;Z++){let it=M[Z];it!==null&&(M[Z]=null,y[Z].disconnect(it))}w=null,F=null,x.reset(),t.setRenderTarget(h),m=null,p=null,f=null,s=null,b=null,Dt.stop(),n.isPresenting=!1,t.setPixelRatio(A),t.setSize(P.width,P.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){r=Z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){a=Z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(Z){c=Z},this.getBaseLayer=function(){return p!==null?p:m},this.getBinding=function(){return f},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(Z){if(s=Z,s!==null){if(h=t.getRenderTarget(),s.addEventListener("select",D),s.addEventListener("selectstart",D),s.addEventListener("selectend",D),s.addEventListener("squeeze",D),s.addEventListener("squeezestart",D),s.addEventListener("squeezeend",D),s.addEventListener("end",B),s.addEventListener("inputsourceschange",N),d.xrCompatible!==!0&&await e.makeXRCompatible(),A=t.getPixelRatio(),t.getSize(P),s.renderState.layers===void 0){let it={antialias:d.antialias,alpha:!0,depth:d.depth,stencil:d.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(s,e,it),s.updateRenderState({baseLayer:m}),t.setPixelRatio(1),t.setSize(m.framebufferWidth,m.framebufferHeight,!1),b=new on(m.framebufferWidth,m.framebufferHeight,{format:nn,type:In,colorSpace:t.outputColorSpace,stencilBuffer:d.stencil})}else{let it=null,mt=null,rt=null;d.depth&&(rt=d.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,it=d.stencil?Ls:Es,mt=d.stencil?Ds:Hi);let vt={colorFormat:e.RGBA8,depthFormat:rt,scaleFactor:r};f=new XRWebGLBinding(s,e),p=f.createProjectionLayer(vt),s.updateRenderState({layers:[p]}),t.setPixelRatio(1),t.setSize(p.textureWidth,p.textureHeight,!1),b=new on(p.textureWidth,p.textureHeight,{format:nn,type:In,depthTexture:new bi(p.textureWidth,p.textureHeight,mt,void 0,void 0,void 0,void 0,void 0,void 0,it),stencilBuffer:d.stencil,colorSpace:t.outputColorSpace,samples:d.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Dt.setContext(s),Dt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function N(Z){for(let it=0;it<Z.removed.length;it++){let mt=Z.removed[it],rt=M.indexOf(mt);rt>=0&&(M[rt]=null,y[rt].disconnect(mt))}for(let it=0;it<Z.added.length;it++){let mt=Z.added[it],rt=M.indexOf(mt);if(rt===-1){for(let Ut=0;Ut<y.length;Ut++)if(Ut>=M.length){M.push(mt),rt=Ut;break}else if(M[Ut]===null){M[Ut]=mt,rt=Ut;break}if(rt===-1)break}let vt=y[rt];vt&&vt.connect(mt)}}let S=new z,L=new z;function U(Z,it,mt){S.setFromMatrixPosition(it.matrixWorld),L.setFromMatrixPosition(mt.matrixWorld);let rt=S.distanceTo(L),vt=it.projectionMatrix.elements,Ut=mt.projectionMatrix.elements,Ct=vt[14]/(vt[10]-1),Ot=vt[14]/(vt[10]+1),K=(vt[9]+1)/vt[5],tt=(vt[9]-1)/vt[5],O=(vt[8]-1)/vt[0],gt=(Ut[8]+1)/Ut[0],Q=Ct*O,ht=Ct*gt,ot=rt/(-O+gt),Tt=ot*-O;if(it.matrixWorld.decompose(Z.position,Z.quaternion,Z.scale),Z.translateX(Tt),Z.translateZ(ot),Z.matrixWorld.compose(Z.position,Z.quaternion,Z.scale),Z.matrixWorldInverse.copy(Z.matrixWorld).invert(),vt[10]===-1)Z.projectionMatrix.copy(it.projectionMatrix),Z.projectionMatrixInverse.copy(it.projectionMatrixInverse);else{let lt=Ct+ot,R=Ot+ot,T=Q-Tt,H=ht+(rt-Tt),J=K*Ot/R*lt,et=tt*Ot/R*lt;Z.projectionMatrix.makePerspective(T,H,J,et,lt,R),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert()}}function k(Z,it){it===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(it.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(s===null)return;let it=Z.near,mt=Z.far;x.texture!==null&&(x.depthNear>0&&(it=x.depthNear),x.depthFar>0&&(mt=x.depthFar)),v.near=E.near=I.near=it,v.far=E.far=I.far=mt,(w!==v.near||F!==v.far)&&(s.updateRenderState({depthNear:v.near,depthFar:v.far}),w=v.near,F=v.far),I.layers.mask=Z.layers.mask|2,E.layers.mask=Z.layers.mask|4,v.layers.mask=I.layers.mask|E.layers.mask;let rt=Z.parent,vt=v.cameras;k(v,rt);for(let Ut=0;Ut<vt.length;Ut++)k(vt[Ut],rt);vt.length===2?U(v,I,E):v.projectionMatrix.copy(I.projectionMatrix),X(Z,v,rt)};function X(Z,it,mt){mt===null?Z.matrix.copy(it.matrixWorld):(Z.matrix.copy(mt.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(it.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(it.projectionMatrix),Z.projectionMatrixInverse.copy(it.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=Us*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return v},this.getFoveation=function(){if(!(p===null&&m===null))return l},this.setFoveation=function(Z){l=Z,p!==null&&(p.fixedFoveation=Z),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=Z)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(v)};let nt=null;function St(Z,it){if(u=it.getViewerPose(c||o),g=it,u!==null){let mt=u.views;m!==null&&(t.setRenderTargetFramebuffer(b,m.framebuffer),t.setRenderTarget(b));let rt=!1;mt.length!==v.cameras.length&&(v.cameras.length=0,rt=!0);for(let Ut=0;Ut<mt.length;Ut++){let Ct=mt[Ut],Ot=null;if(m!==null)Ot=m.getViewport(Ct);else{let tt=f.getViewSubImage(p,Ct);Ot=tt.viewport,Ut===0&&(t.setRenderTargetTextures(b,tt.colorTexture,p.ignoreDepthValues?void 0:tt.depthStencilTexture),t.setRenderTarget(b))}let K=_[Ut];K===void 0&&(K=new Ce,K.layers.enable(Ut),K.viewport=new ne,_[Ut]=K),K.matrix.fromArray(Ct.transform.matrix),K.matrix.decompose(K.position,K.quaternion,K.scale),K.projectionMatrix.fromArray(Ct.projectionMatrix),K.projectionMatrixInverse.copy(K.projectionMatrix).invert(),K.viewport.set(Ot.x,Ot.y,Ot.width,Ot.height),Ut===0&&(v.matrix.copy(K.matrix),v.matrix.decompose(v.position,v.quaternion,v.scale)),rt===!0&&v.cameras.push(K)}let vt=s.enabledFeatures;if(vt&&vt.includes("depth-sensing")){let Ut=f.getDepthInformation(mt[0]);Ut&&Ut.isValid&&Ut.texture&&x.init(t,Ut,s.renderState)}}for(let mt=0;mt<y.length;mt++){let rt=M[mt],vt=y[mt];rt!==null&&vt!==void 0&&vt.update(rt,it,c||o)}nt&&nt(Z,it),it.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:it}),g=null}let Dt=new Lu;Dt.setAnimationLoop(St),this.setAnimationLoop=function(Z){nt=Z},this.dispose=function(){}}},Fi=new ke,z1=new jt;function k1(i,t){function e(d,h){d.matrixAutoUpdate===!0&&d.updateMatrix(),h.value.copy(d.matrix)}function n(d,h){h.color.getRGB(d.fogColor.value,Du(i)),h.isFog?(d.fogNear.value=h.near,d.fogFar.value=h.far):h.isFogExp2&&(d.fogDensity.value=h.density)}function s(d,h,b,y,M){h.isMeshBasicMaterial||h.isMeshLambertMaterial?r(d,h):h.isMeshToonMaterial?(r(d,h),f(d,h)):h.isMeshPhongMaterial?(r(d,h),u(d,h)):h.isMeshStandardMaterial?(r(d,h),p(d,h),h.isMeshPhysicalMaterial&&m(d,h,M)):h.isMeshMatcapMaterial?(r(d,h),g(d,h)):h.isMeshDepthMaterial?r(d,h):h.isMeshDistanceMaterial?(r(d,h),x(d,h)):h.isMeshNormalMaterial?r(d,h):h.isLineBasicMaterial?(o(d,h),h.isLineDashedMaterial&&a(d,h)):h.isPointsMaterial?l(d,h,b,y):h.isSpriteMaterial?c(d,h):h.isShadowMaterial?(d.color.value.copy(h.color),d.opacity.value=h.opacity):h.isShaderMaterial&&(h.uniformsNeedUpdate=!1)}function r(d,h){d.opacity.value=h.opacity,h.color&&d.diffuse.value.copy(h.color),h.emissive&&d.emissive.value.copy(h.emissive).multiplyScalar(h.emissiveIntensity),h.map&&(d.map.value=h.map,e(h.map,d.mapTransform)),h.alphaMap&&(d.alphaMap.value=h.alphaMap,e(h.alphaMap,d.alphaMapTransform)),h.bumpMap&&(d.bumpMap.value=h.bumpMap,e(h.bumpMap,d.bumpMapTransform),d.bumpScale.value=h.bumpScale,h.side===ge&&(d.bumpScale.value*=-1)),h.normalMap&&(d.normalMap.value=h.normalMap,e(h.normalMap,d.normalMapTransform),d.normalScale.value.copy(h.normalScale),h.side===ge&&d.normalScale.value.negate()),h.displacementMap&&(d.displacementMap.value=h.displacementMap,e(h.displacementMap,d.displacementMapTransform),d.displacementScale.value=h.displacementScale,d.displacementBias.value=h.displacementBias),h.emissiveMap&&(d.emissiveMap.value=h.emissiveMap,e(h.emissiveMap,d.emissiveMapTransform)),h.specularMap&&(d.specularMap.value=h.specularMap,e(h.specularMap,d.specularMapTransform)),h.alphaTest>0&&(d.alphaTest.value=h.alphaTest);let b=t.get(h),y=b.envMap,M=b.envMapRotation;y&&(d.envMap.value=y,Fi.copy(M),Fi.x*=-1,Fi.y*=-1,Fi.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(Fi.y*=-1,Fi.z*=-1),d.envMapRotation.value.setFromMatrix4(z1.makeRotationFromEuler(Fi)),d.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,d.reflectivity.value=h.reflectivity,d.ior.value=h.ior,d.refractionRatio.value=h.refractionRatio),h.lightMap&&(d.lightMap.value=h.lightMap,d.lightMapIntensity.value=h.lightMapIntensity,e(h.lightMap,d.lightMapTransform)),h.aoMap&&(d.aoMap.value=h.aoMap,d.aoMapIntensity.value=h.aoMapIntensity,e(h.aoMap,d.aoMapTransform))}function o(d,h){d.diffuse.value.copy(h.color),d.opacity.value=h.opacity,h.map&&(d.map.value=h.map,e(h.map,d.mapTransform))}function a(d,h){d.dashSize.value=h.dashSize,d.totalSize.value=h.dashSize+h.gapSize,d.scale.value=h.scale}function l(d,h,b,y){d.diffuse.value.copy(h.color),d.opacity.value=h.opacity,d.size.value=h.size*b,d.scale.value=y*.5,h.map&&(d.map.value=h.map,e(h.map,d.uvTransform)),h.alphaMap&&(d.alphaMap.value=h.alphaMap,e(h.alphaMap,d.alphaMapTransform)),h.alphaTest>0&&(d.alphaTest.value=h.alphaTest)}function c(d,h){d.diffuse.value.copy(h.color),d.opacity.value=h.opacity,d.rotation.value=h.rotation,h.map&&(d.map.value=h.map,e(h.map,d.mapTransform)),h.alphaMap&&(d.alphaMap.value=h.alphaMap,e(h.alphaMap,d.alphaMapTransform)),h.alphaTest>0&&(d.alphaTest.value=h.alphaTest)}function u(d,h){d.specular.value.copy(h.specular),d.shininess.value=Math.max(h.shininess,1e-4)}function f(d,h){h.gradientMap&&(d.gradientMap.value=h.gradientMap)}function p(d,h){d.metalness.value=h.metalness,h.metalnessMap&&(d.metalnessMap.value=h.metalnessMap,e(h.metalnessMap,d.metalnessMapTransform)),d.roughness.value=h.roughness,h.roughnessMap&&(d.roughnessMap.value=h.roughnessMap,e(h.roughnessMap,d.roughnessMapTransform)),h.envMap&&(d.envMapIntensity.value=h.envMapIntensity)}function m(d,h,b){d.ior.value=h.ior,h.sheen>0&&(d.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),d.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(d.sheenColorMap.value=h.sheenColorMap,e(h.sheenColorMap,d.sheenColorMapTransform)),h.sheenRoughnessMap&&(d.sheenRoughnessMap.value=h.sheenRoughnessMap,e(h.sheenRoughnessMap,d.sheenRoughnessMapTransform))),h.clearcoat>0&&(d.clearcoat.value=h.clearcoat,d.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(d.clearcoatMap.value=h.clearcoatMap,e(h.clearcoatMap,d.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(d.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,e(h.clearcoatRoughnessMap,d.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(d.clearcoatNormalMap.value=h.clearcoatNormalMap,e(h.clearcoatNormalMap,d.clearcoatNormalMapTransform),d.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===ge&&d.clearcoatNormalScale.value.negate())),h.dispersion>0&&(d.dispersion.value=h.dispersion),h.iridescence>0&&(d.iridescence.value=h.iridescence,d.iridescenceIOR.value=h.iridescenceIOR,d.iridescenceThicknessMinimum.value=h.iridescenceThicknessRange[0],d.iridescenceThicknessMaximum.value=h.iridescenceThicknessRange[1],h.iridescenceMap&&(d.iridescenceMap.value=h.iridescenceMap,e(h.iridescenceMap,d.iridescenceMapTransform)),h.iridescenceThicknessMap&&(d.iridescenceThicknessMap.value=h.iridescenceThicknessMap,e(h.iridescenceThicknessMap,d.iridescenceThicknessMapTransform))),h.transmission>0&&(d.transmission.value=h.transmission,d.transmissionSamplerMap.value=b.texture,d.transmissionSamplerSize.value.set(b.width,b.height),h.transmissionMap&&(d.transmissionMap.value=h.transmissionMap,e(h.transmissionMap,d.transmissionMapTransform)),d.thickness.value=h.thickness,h.thicknessMap&&(d.thicknessMap.value=h.thicknessMap,e(h.thicknessMap,d.thicknessMapTransform)),d.attenuationDistance.value=h.attenuationDistance,d.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(d.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(d.anisotropyMap.value=h.anisotropyMap,e(h.anisotropyMap,d.anisotropyMapTransform))),d.specularIntensity.value=h.specularIntensity,d.specularColor.value.copy(h.specularColor),h.specularColorMap&&(d.specularColorMap.value=h.specularColorMap,e(h.specularColorMap,d.specularColorMapTransform)),h.specularIntensityMap&&(d.specularIntensityMap.value=h.specularIntensityMap,e(h.specularIntensityMap,d.specularIntensityMapTransform))}function g(d,h){h.matcap&&(d.matcap.value=h.matcap)}function x(d,h){let b=t.get(h).light;d.referencePosition.value.setFromMatrixPosition(b.matrixWorld),d.nearDistance.value=b.shadow.camera.near,d.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function V1(i,t,e,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(b,y){let M=y.program;n.uniformBlockBinding(b,M)}function c(b,y){let M=s[b.id];M===void 0&&(g(b),M=u(b),s[b.id]=M,b.addEventListener("dispose",d));let P=y.program;n.updateUBOMapping(b,P);let A=t.render.frame;r[b.id]!==A&&(p(b),r[b.id]=A)}function u(b){let y=f();b.__bindingPointIndex=y;let M=i.createBuffer(),P=b.__size,A=b.usage;return i.bindBuffer(i.UNIFORM_BUFFER,M),i.bufferData(i.UNIFORM_BUFFER,P,A),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,y,M),M}function f(){for(let b=0;b<a;b++)if(o.indexOf(b)===-1)return o.push(b),b;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function p(b){let y=s[b.id],M=b.uniforms,P=b.__cache;i.bindBuffer(i.UNIFORM_BUFFER,y);for(let A=0,I=M.length;A<I;A++){let E=Array.isArray(M[A])?M[A]:[M[A]];for(let _=0,v=E.length;_<v;_++){let w=E[_];if(m(w,A,_,P)===!0){let F=w.__offset,D=Array.isArray(w.value)?w.value:[w.value],B=0;for(let N=0;N<D.length;N++){let S=D[N],L=x(S);typeof S=="number"||typeof S=="boolean"?(w.__data[0]=S,i.bufferSubData(i.UNIFORM_BUFFER,F+B,w.__data)):S.isMatrix3?(w.__data[0]=S.elements[0],w.__data[1]=S.elements[1],w.__data[2]=S.elements[2],w.__data[3]=0,w.__data[4]=S.elements[3],w.__data[5]=S.elements[4],w.__data[6]=S.elements[5],w.__data[7]=0,w.__data[8]=S.elements[6],w.__data[9]=S.elements[7],w.__data[10]=S.elements[8],w.__data[11]=0):(S.toArray(w.__data,B),B+=L.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,F,w.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function m(b,y,M,P){let A=b.value,I=y+"_"+M;if(P[I]===void 0)return typeof A=="number"||typeof A=="boolean"?P[I]=A:P[I]=A.clone(),!0;{let E=P[I];if(typeof A=="number"||typeof A=="boolean"){if(E!==A)return P[I]=A,!0}else if(E.equals(A)===!1)return E.copy(A),!0}return!1}function g(b){let y=b.uniforms,M=0,P=16;for(let I=0,E=y.length;I<E;I++){let _=Array.isArray(y[I])?y[I]:[y[I]];for(let v=0,w=_.length;v<w;v++){let F=_[v],D=Array.isArray(F.value)?F.value:[F.value];for(let B=0,N=D.length;B<N;B++){let S=D[B],L=x(S),U=M%P,k=U%L.boundary,X=U+k;M+=k,X!==0&&P-X<L.storage&&(M+=P-X),F.__data=new Float32Array(L.storage/Float32Array.BYTES_PER_ELEMENT),F.__offset=M,M+=L.storage}}}let A=M%P;return A>0&&(M+=P-A),b.__size=M,b.__cache={},this}function x(b){let y={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(y.boundary=4,y.storage=4):b.isVector2?(y.boundary=8,y.storage=8):b.isVector3||b.isColor?(y.boundary=16,y.storage=12):b.isVector4?(y.boundary=16,y.storage=16):b.isMatrix3?(y.boundary=48,y.storage=48):b.isMatrix4?(y.boundary=64,y.storage=64):b.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",b),y}function d(b){let y=b.target;y.removeEventListener("dispose",d);let M=o.indexOf(y.__bindingPointIndex);o.splice(M,1),i.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function h(){for(let b in s)i.deleteBuffer(s[b]);o=[],s={},r={}}return{bind:l,update:c,dispose:h}}var Ro=class{constructor(t={}){let{canvas:e=Xd(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reverseDepthBuffer:p=!1}=t;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=o;let g=new Uint32Array(4),x=new Int32Array(4),d=null,h=null,b=[],y=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Le,this.toneMapping=xi,this.toneMappingExposure=1;let M=this,P=!1,A=0,I=0,E=null,_=-1,v=null,w=new ne,F=new ne,D=null,B=new Ft(0),N=0,S=e.width,L=e.height,U=1,k=null,X=null,nt=new ne(0,0,S,L),St=new ne(0,0,S,L),Dt=!1,Z=new vr,it=!1,mt=!1,rt=new jt,vt=new jt,Ut=new z,Ct=new ne,Ot={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},K=!1;function tt(){return E===null?U:1}let O=n;function gt(C,G){return e.getContext(C,G)}try{let C={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r170"),e.addEventListener("webglcontextlost",st,!1),e.addEventListener("webglcontextrestored",bt,!1),e.addEventListener("webglcontextcreationerror",yt,!1),O===null){let G="webgl2";if(O=gt(G,C),O===null)throw gt(G)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(C){throw console.error("THREE.WebGLRenderer: "+C.message),C}let Q,ht,ot,Tt,lt,R,T,H,J,et,j,wt,ut,xt,qt,ct,Et,Nt,Bt,At,Yt,Gt,re,V;function _t(){Q=new ig(O),Q.init(),Gt=new N1(O,Q),ht=new j0(O,Q,t,Gt),ot=new D1(O,Q),ht.reverseDepthBuffer&&p&&ot.buffers.depth.setReversed(!0),Tt=new og(O),lt=new v1,R=new U1(O,Q,ot,lt,ht,Gt,Tt),T=new Q0(M),H=new ng(M),J=new dp(O),re=new J0(O,J),et=new sg(O,J,Tt,re),j=new lg(O,et,J,Tt),Bt=new ag(O,ht,R),ct=new K0(lt),wt=new _1(M,T,H,Q,ht,re,ct),ut=new k1(M,lt),xt=new M1,qt=new A1(Q),Nt=new Z0(M,T,H,ot,j,m,l),Et=new P1(M,j,ht),V=new V1(O,Tt,ht,ot),At=new $0(O,Q,Tt),Yt=new rg(O,Q,Tt),Tt.programs=wt.programs,M.capabilities=ht,M.extensions=Q,M.properties=lt,M.renderLists=xt,M.shadowMap=Et,M.state=ot,M.info=Tt}_t();let $=new Gl(M,O);this.xr=$,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){let C=Q.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){let C=Q.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return U},this.setPixelRatio=function(C){C!==void 0&&(U=C,this.setSize(S,L,!1))},this.getSize=function(C){return C.set(S,L)},this.setSize=function(C,G,q=!0){if($.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}S=C,L=G,e.width=Math.floor(C*U),e.height=Math.floor(G*U),q===!0&&(e.style.width=C+"px",e.style.height=G+"px"),this.setViewport(0,0,C,G)},this.getDrawingBufferSize=function(C){return C.set(S*U,L*U).floor()},this.setDrawingBufferSize=function(C,G,q){S=C,L=G,U=q,e.width=Math.floor(C*q),e.height=Math.floor(G*q),this.setViewport(0,0,C,G)},this.getCurrentViewport=function(C){return C.copy(w)},this.getViewport=function(C){return C.copy(nt)},this.setViewport=function(C,G,q,Y){C.isVector4?nt.set(C.x,C.y,C.z,C.w):nt.set(C,G,q,Y),ot.viewport(w.copy(nt).multiplyScalar(U).round())},this.getScissor=function(C){return C.copy(St)},this.setScissor=function(C,G,q,Y){C.isVector4?St.set(C.x,C.y,C.z,C.w):St.set(C,G,q,Y),ot.scissor(F.copy(St).multiplyScalar(U).round())},this.getScissorTest=function(){return Dt},this.setScissorTest=function(C){ot.setScissorTest(Dt=C)},this.setOpaqueSort=function(C){k=C},this.setTransparentSort=function(C){X=C},this.getClearColor=function(C){return C.copy(Nt.getClearColor())},this.setClearColor=function(){Nt.setClearColor.apply(Nt,arguments)},this.getClearAlpha=function(){return Nt.getClearAlpha()},this.setClearAlpha=function(){Nt.setClearAlpha.apply(Nt,arguments)},this.clear=function(C=!0,G=!0,q=!0){let Y=0;if(C){let W=!1;if(E!==null){let ft=E.texture.format;W=ft===gc||ft===mc||ft===pc}if(W){let ft=E.texture.type,Mt=ft===In||ft===Hi||ft===_r||ft===Ds||ft===fc||ft===dc,Rt=Nt.getClearColor(),Pt=Nt.getClearAlpha(),zt=Rt.r,Vt=Rt.g,It=Rt.b;Mt?(g[0]=zt,g[1]=Vt,g[2]=It,g[3]=Pt,O.clearBufferuiv(O.COLOR,0,g)):(x[0]=zt,x[1]=Vt,x[2]=It,x[3]=Pt,O.clearBufferiv(O.COLOR,0,x))}else Y|=O.COLOR_BUFFER_BIT}G&&(Y|=O.DEPTH_BUFFER_BIT),q&&(Y|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),O.clear(Y)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",st,!1),e.removeEventListener("webglcontextrestored",bt,!1),e.removeEventListener("webglcontextcreationerror",yt,!1),xt.dispose(),qt.dispose(),lt.dispose(),T.dispose(),H.dispose(),j.dispose(),re.dispose(),V.dispose(),wt.dispose(),$.dispose(),$.removeEventListener("sessionstart",Kc),$.removeEventListener("sessionend",Qc),Pi.stop()};function st(C){C.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),P=!0}function bt(){console.log("THREE.WebGLRenderer: Context Restored."),P=!1;let C=Tt.autoReset,G=Et.enabled,q=Et.autoUpdate,Y=Et.needsUpdate,W=Et.type;_t(),Tt.autoReset=C,Et.enabled=G,Et.autoUpdate=q,Et.needsUpdate=Y,Et.type=W}function yt(C){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function kt(C){let G=C.target;G.removeEventListener("dispose",kt),me(G)}function me(C){Pe(C),lt.remove(C)}function Pe(C){let G=lt.get(C).programs;G!==void 0&&(G.forEach(function(q){wt.releaseProgram(q)}),C.isShaderMaterial&&wt.releaseShaderCache(C))}this.renderBufferDirect=function(C,G,q,Y,W,ft){G===null&&(G=Ot);let Mt=W.isMesh&&W.matrixWorld.determinant()<0,Rt=kf(C,G,q,Y,W);ot.setMaterial(Y,Mt);let Pt=q.index,zt=1;if(Y.wireframe===!0){if(Pt=et.getWireframeAttribute(q),Pt===void 0)return;zt=2}let Vt=q.drawRange,It=q.attributes.position,Jt=Vt.start*zt,oe=(Vt.start+Vt.count)*zt;ft!==null&&(Jt=Math.max(Jt,ft.start*zt),oe=Math.min(oe,(ft.start+ft.count)*zt)),Pt!==null?(Jt=Math.max(Jt,0),oe=Math.min(oe,Pt.count)):It!=null&&(Jt=Math.max(Jt,0),oe=Math.min(oe,It.count));let le=oe-Jt;if(le<0||le===1/0)return;re.setup(W,Y,Rt,q,Pt);let Ge,Kt=At;if(Pt!==null&&(Ge=J.get(Pt),Kt=Yt,Kt.setIndex(Ge)),W.isMesh)Y.wireframe===!0?(ot.setLineWidth(Y.wireframeLinewidth*tt()),Kt.setMode(O.LINES)):Kt.setMode(O.TRIANGLES);else if(W.isLine){let Lt=Y.linewidth;Lt===void 0&&(Lt=1),ot.setLineWidth(Lt*tt()),W.isLineSegments?Kt.setMode(O.LINES):W.isLineLoop?Kt.setMode(O.LINE_LOOP):Kt.setMode(O.LINE_STRIP)}else W.isPoints?Kt.setMode(O.POINTS):W.isSprite&&Kt.setMode(O.TRIANGLES);if(W.isBatchedMesh)if(W._multiDrawInstances!==null)Kt.renderMultiDrawInstances(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount,W._multiDrawInstances);else if(Q.get("WEBGL_multi_draw"))Kt.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else{let Lt=W._multiDrawStarts,Wn=W._multiDrawCounts,Qt=W._multiDrawCount,En=Pt?J.get(Pt).bytesPerElement:1,os=lt.get(Y).currentProgram.getUniforms();for(let Qe=0;Qe<Qt;Qe++)os.setValue(O,"_gl_DrawID",Qe),Kt.render(Lt[Qe]/En,Wn[Qe])}else if(W.isInstancedMesh)Kt.renderInstances(Jt,le,W.count);else if(q.isInstancedBufferGeometry){let Lt=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,Wn=Math.min(q.instanceCount,Lt);Kt.renderInstances(Jt,le,Wn)}else Kt.render(Jt,le)};function te(C,G,q){C.transparent===!0&&C.side===Pn&&C.forceSinglePass===!1?(C.side=ge,C.needsUpdate=!0,zr(C,G,q),C.side=_i,C.needsUpdate=!0,zr(C,G,q),C.side=Pn):zr(C,G,q)}this.compile=function(C,G,q=null){q===null&&(q=C),h=qt.get(q),h.init(G),y.push(h),q.traverseVisible(function(W){W.isLight&&W.layers.test(G.layers)&&(h.pushLight(W),W.castShadow&&h.pushShadow(W))}),C!==q&&C.traverseVisible(function(W){W.isLight&&W.layers.test(G.layers)&&(h.pushLight(W),W.castShadow&&h.pushShadow(W))}),h.setupLights();let Y=new Set;return C.traverse(function(W){if(!(W.isMesh||W.isPoints||W.isLine||W.isSprite))return;let ft=W.material;if(ft)if(Array.isArray(ft))for(let Mt=0;Mt<ft.length;Mt++){let Rt=ft[Mt];te(Rt,q,W),Y.add(Rt)}else te(ft,q,W),Y.add(ft)}),y.pop(),h=null,Y},this.compileAsync=function(C,G,q=null){let Y=this.compile(C,G,q);return new Promise(W=>{function ft(){if(Y.forEach(function(Mt){lt.get(Mt).currentProgram.isReady()&&Y.delete(Mt)}),Y.size===0){W(C);return}setTimeout(ft,10)}Q.get("KHR_parallel_shader_compile")!==null?ft():setTimeout(ft,10)})};let Tn=null;function Gn(C){Tn&&Tn(C)}function Kc(){Pi.stop()}function Qc(){Pi.start()}let Pi=new Lu;Pi.setAnimationLoop(Gn),typeof self<"u"&&Pi.setContext(self),this.setAnimationLoop=function(C){Tn=C,$.setAnimationLoop(C),C===null?Pi.stop():Pi.start()},$.addEventListener("sessionstart",Kc),$.addEventListener("sessionend",Qc),this.render=function(C,G){if(G!==void 0&&G.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),G.parent===null&&G.matrixWorldAutoUpdate===!0&&G.updateMatrixWorld(),$.enabled===!0&&$.isPresenting===!0&&($.cameraAutoUpdate===!0&&$.updateCamera(G),G=$.getCamera()),C.isScene===!0&&C.onBeforeRender(M,C,G,E),h=qt.get(C,y.length),h.init(G),y.push(h),vt.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),Z.setFromProjectionMatrix(vt),mt=this.localClippingEnabled,it=ct.init(this.clippingPlanes,mt),d=xt.get(C,b.length),d.init(),b.push(d),$.enabled===!0&&$.isPresenting===!0){let ft=M.xr.getDepthSensingMesh();ft!==null&&ca(ft,G,-1/0,M.sortObjects)}ca(C,G,0,M.sortObjects),d.finish(),M.sortObjects===!0&&d.sort(k,X),K=$.enabled===!1||$.isPresenting===!1||$.hasDepthSensing()===!1,K&&Nt.addToRenderList(d,C),this.info.render.frame++,it===!0&&ct.beginShadows();let q=h.state.shadowsArray;Et.render(q,C,G),it===!0&&ct.endShadows(),this.info.autoReset===!0&&this.info.reset();let Y=d.opaque,W=d.transmissive;if(h.setupLights(),G.isArrayCamera){let ft=G.cameras;if(W.length>0)for(let Mt=0,Rt=ft.length;Mt<Rt;Mt++){let Pt=ft[Mt];eh(Y,W,C,Pt)}K&&Nt.render(C);for(let Mt=0,Rt=ft.length;Mt<Rt;Mt++){let Pt=ft[Mt];th(d,C,Pt,Pt.viewport)}}else W.length>0&&eh(Y,W,C,G),K&&Nt.render(C),th(d,C,G);E!==null&&(R.updateMultisampleRenderTarget(E),R.updateRenderTargetMipmap(E)),C.isScene===!0&&C.onAfterRender(M,C,G),re.resetDefaultState(),_=-1,v=null,y.pop(),y.length>0?(h=y[y.length-1],it===!0&&ct.setGlobalState(M.clippingPlanes,h.state.camera)):h=null,b.pop(),b.length>0?d=b[b.length-1]:d=null};function ca(C,G,q,Y){if(C.visible===!1)return;if(C.layers.test(G.layers)){if(C.isGroup)q=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(G);else if(C.isLight)h.pushLight(C),C.castShadow&&h.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||Z.intersectsSprite(C)){Y&&Ct.setFromMatrixPosition(C.matrixWorld).applyMatrix4(vt);let Mt=j.update(C),Rt=C.material;Rt.visible&&d.push(C,Mt,Rt,q,Ct.z,null)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||Z.intersectsObject(C))){let Mt=j.update(C),Rt=C.material;if(Y&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),Ct.copy(C.boundingSphere.center)):(Mt.boundingSphere===null&&Mt.computeBoundingSphere(),Ct.copy(Mt.boundingSphere.center)),Ct.applyMatrix4(C.matrixWorld).applyMatrix4(vt)),Array.isArray(Rt)){let Pt=Mt.groups;for(let zt=0,Vt=Pt.length;zt<Vt;zt++){let It=Pt[zt],Jt=Rt[It.materialIndex];Jt&&Jt.visible&&d.push(C,Mt,Jt,q,Ct.z,It)}}else Rt.visible&&d.push(C,Mt,Rt,q,Ct.z,null)}}let ft=C.children;for(let Mt=0,Rt=ft.length;Mt<Rt;Mt++)ca(ft[Mt],G,q,Y)}function th(C,G,q,Y){let W=C.opaque,ft=C.transmissive,Mt=C.transparent;h.setupLightsView(q),it===!0&&ct.setGlobalState(M.clippingPlanes,q),Y&&ot.viewport(w.copy(Y)),W.length>0&&Br(W,G,q),ft.length>0&&Br(ft,G,q),Mt.length>0&&Br(Mt,G,q),ot.buffers.depth.setTest(!0),ot.buffers.depth.setMask(!0),ot.buffers.color.setMask(!0),ot.setPolygonOffset(!1)}function eh(C,G,q,Y){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;h.state.transmissionRenderTarget[Y.id]===void 0&&(h.state.transmissionRenderTarget[Y.id]=new on(1,1,{generateMipmaps:!0,type:Q.has("EXT_color_buffer_half_float")||Q.has("EXT_color_buffer_float")?Ji:In,minFilter:Kn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Zt.workingColorSpace}));let ft=h.state.transmissionRenderTarget[Y.id],Mt=Y.viewport||w;ft.setSize(Mt.z,Mt.w);let Rt=M.getRenderTarget();M.setRenderTarget(ft),M.getClearColor(B),N=M.getClearAlpha(),N<1&&M.setClearColor(16777215,.5),M.clear(),K&&Nt.render(q);let Pt=M.toneMapping;M.toneMapping=xi;let zt=Y.viewport;if(Y.viewport!==void 0&&(Y.viewport=void 0),h.setupLightsView(Y),it===!0&&ct.setGlobalState(M.clippingPlanes,Y),Br(C,q,Y),R.updateMultisampleRenderTarget(ft),R.updateRenderTargetMipmap(ft),Q.has("WEBGL_multisampled_render_to_texture")===!1){let Vt=!1;for(let It=0,Jt=G.length;It<Jt;It++){let oe=G[It],le=oe.object,Ge=oe.geometry,Kt=oe.material,Lt=oe.group;if(Kt.side===Pn&&le.layers.test(Y.layers)){let Wn=Kt.side;Kt.side=ge,Kt.needsUpdate=!0,nh(le,q,Y,Ge,Kt,Lt),Kt.side=Wn,Kt.needsUpdate=!0,Vt=!0}}Vt===!0&&(R.updateMultisampleRenderTarget(ft),R.updateRenderTargetMipmap(ft))}M.setRenderTarget(Rt),M.setClearColor(B,N),zt!==void 0&&(Y.viewport=zt),M.toneMapping=Pt}function Br(C,G,q){let Y=G.isScene===!0?G.overrideMaterial:null;for(let W=0,ft=C.length;W<ft;W++){let Mt=C[W],Rt=Mt.object,Pt=Mt.geometry,zt=Y===null?Mt.material:Y,Vt=Mt.group;Rt.layers.test(q.layers)&&nh(Rt,G,q,Pt,zt,Vt)}}function nh(C,G,q,Y,W,ft){C.onBeforeRender(M,G,q,Y,W,ft),C.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),W.onBeforeRender(M,G,q,Y,C,ft),W.transparent===!0&&W.side===Pn&&W.forceSinglePass===!1?(W.side=ge,W.needsUpdate=!0,M.renderBufferDirect(q,G,Y,W,C,ft),W.side=_i,W.needsUpdate=!0,M.renderBufferDirect(q,G,Y,W,C,ft),W.side=Pn):M.renderBufferDirect(q,G,Y,W,C,ft),C.onAfterRender(M,G,q,Y,W,ft)}function zr(C,G,q){G.isScene!==!0&&(G=Ot);let Y=lt.get(C),W=h.state.lights,ft=h.state.shadowsArray,Mt=W.state.version,Rt=wt.getParameters(C,W.state,ft,G,q),Pt=wt.getProgramCacheKey(Rt),zt=Y.programs;Y.environment=C.isMeshStandardMaterial?G.environment:null,Y.fog=G.fog,Y.envMap=(C.isMeshStandardMaterial?H:T).get(C.envMap||Y.environment),Y.envMapRotation=Y.environment!==null&&C.envMap===null?G.environmentRotation:C.envMapRotation,zt===void 0&&(C.addEventListener("dispose",kt),zt=new Map,Y.programs=zt);let Vt=zt.get(Pt);if(Vt!==void 0){if(Y.currentProgram===Vt&&Y.lightsStateVersion===Mt)return sh(C,Rt),Vt}else Rt.uniforms=wt.getUniforms(C),C.onBeforeCompile(Rt,M),Vt=wt.acquireProgram(Rt,Pt),zt.set(Pt,Vt),Y.uniforms=Rt.uniforms;let It=Y.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(It.clippingPlanes=ct.uniform),sh(C,Rt),Y.needsLights=Hf(C),Y.lightsStateVersion=Mt,Y.needsLights&&(It.ambientLightColor.value=W.state.ambient,It.lightProbe.value=W.state.probe,It.directionalLights.value=W.state.directional,It.directionalLightShadows.value=W.state.directionalShadow,It.spotLights.value=W.state.spot,It.spotLightShadows.value=W.state.spotShadow,It.rectAreaLights.value=W.state.rectArea,It.ltc_1.value=W.state.rectAreaLTC1,It.ltc_2.value=W.state.rectAreaLTC2,It.pointLights.value=W.state.point,It.pointLightShadows.value=W.state.pointShadow,It.hemisphereLights.value=W.state.hemi,It.directionalShadowMap.value=W.state.directionalShadowMap,It.directionalShadowMatrix.value=W.state.directionalShadowMatrix,It.spotShadowMap.value=W.state.spotShadowMap,It.spotLightMatrix.value=W.state.spotLightMatrix,It.spotLightMap.value=W.state.spotLightMap,It.pointShadowMap.value=W.state.pointShadowMap,It.pointShadowMatrix.value=W.state.pointShadowMatrix),Y.currentProgram=Vt,Y.uniformsList=null,Vt}function ih(C){if(C.uniformsList===null){let G=C.currentProgram.getUniforms();C.uniformsList=Cs.seqWithValue(G.seq,C.uniforms)}return C.uniformsList}function sh(C,G){let q=lt.get(C);q.outputColorSpace=G.outputColorSpace,q.batching=G.batching,q.batchingColor=G.batchingColor,q.instancing=G.instancing,q.instancingColor=G.instancingColor,q.instancingMorph=G.instancingMorph,q.skinning=G.skinning,q.morphTargets=G.morphTargets,q.morphNormals=G.morphNormals,q.morphColors=G.morphColors,q.morphTargetsCount=G.morphTargetsCount,q.numClippingPlanes=G.numClippingPlanes,q.numIntersection=G.numClipIntersection,q.vertexAlphas=G.vertexAlphas,q.vertexTangents=G.vertexTangents,q.toneMapping=G.toneMapping}function kf(C,G,q,Y,W){G.isScene!==!0&&(G=Ot),R.resetTextureUnits();let ft=G.fog,Mt=Y.isMeshStandardMaterial?G.environment:null,Rt=E===null?M.outputColorSpace:E.isXRRenderTarget===!0?E.texture.colorSpace:ks,Pt=(Y.isMeshStandardMaterial?H:T).get(Y.envMap||Mt),zt=Y.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,Vt=!!q.attributes.tangent&&(!!Y.normalMap||Y.anisotropy>0),It=!!q.morphAttributes.position,Jt=!!q.morphAttributes.normal,oe=!!q.morphAttributes.color,le=xi;Y.toneMapped&&(E===null||E.isXRRenderTarget===!0)&&(le=M.toneMapping);let Ge=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,Kt=Ge!==void 0?Ge.length:0,Lt=lt.get(Y),Wn=h.state.lights;if(it===!0&&(mt===!0||C!==v)){let gn=C===v&&Y.id===_;ct.setState(Y,C,gn)}let Qt=!1;Y.version===Lt.__version?(Lt.needsLights&&Lt.lightsStateVersion!==Wn.state.version||Lt.outputColorSpace!==Rt||W.isBatchedMesh&&Lt.batching===!1||!W.isBatchedMesh&&Lt.batching===!0||W.isBatchedMesh&&Lt.batchingColor===!0&&W.colorTexture===null||W.isBatchedMesh&&Lt.batchingColor===!1&&W.colorTexture!==null||W.isInstancedMesh&&Lt.instancing===!1||!W.isInstancedMesh&&Lt.instancing===!0||W.isSkinnedMesh&&Lt.skinning===!1||!W.isSkinnedMesh&&Lt.skinning===!0||W.isInstancedMesh&&Lt.instancingColor===!0&&W.instanceColor===null||W.isInstancedMesh&&Lt.instancingColor===!1&&W.instanceColor!==null||W.isInstancedMesh&&Lt.instancingMorph===!0&&W.morphTexture===null||W.isInstancedMesh&&Lt.instancingMorph===!1&&W.morphTexture!==null||Lt.envMap!==Pt||Y.fog===!0&&Lt.fog!==ft||Lt.numClippingPlanes!==void 0&&(Lt.numClippingPlanes!==ct.numPlanes||Lt.numIntersection!==ct.numIntersection)||Lt.vertexAlphas!==zt||Lt.vertexTangents!==Vt||Lt.morphTargets!==It||Lt.morphNormals!==Jt||Lt.morphColors!==oe||Lt.toneMapping!==le||Lt.morphTargetsCount!==Kt)&&(Qt=!0):(Qt=!0,Lt.__version=Y.version);let En=Lt.currentProgram;Qt===!0&&(En=zr(Y,G,W));let os=!1,Qe=!1,Qs=!1,ce=En.getUniforms(),Fn=Lt.uniforms;if(ot.useProgram(En.program)&&(os=!0,Qe=!0,Qs=!0),Y.id!==_&&(_=Y.id,Qe=!0),os||v!==C){ot.buffers.depth.getReversed()?(rt.copy(C.projectionMatrix),Yd(rt),Zd(rt),ce.setValue(O,"projectionMatrix",rt)):ce.setValue(O,"projectionMatrix",C.projectionMatrix),ce.setValue(O,"viewMatrix",C.matrixWorldInverse);let ai=ce.map.cameraPosition;ai!==void 0&&ai.setValue(O,Ut.setFromMatrixPosition(C.matrixWorld)),ht.logarithmicDepthBuffer&&ce.setValue(O,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(Y.isMeshPhongMaterial||Y.isMeshToonMaterial||Y.isMeshLambertMaterial||Y.isMeshBasicMaterial||Y.isMeshStandardMaterial||Y.isShaderMaterial)&&ce.setValue(O,"isOrthographic",C.isOrthographicCamera===!0),v!==C&&(v=C,Qe=!0,Qs=!0)}if(W.isSkinnedMesh){ce.setOptional(O,W,"bindMatrix"),ce.setOptional(O,W,"bindMatrixInverse");let gn=W.skeleton;gn&&(gn.boneTexture===null&&gn.computeBoneTexture(),ce.setValue(O,"boneTexture",gn.boneTexture,R))}W.isBatchedMesh&&(ce.setOptional(O,W,"batchingTexture"),ce.setValue(O,"batchingTexture",W._matricesTexture,R),ce.setOptional(O,W,"batchingIdTexture"),ce.setValue(O,"batchingIdTexture",W._indirectTexture,R),ce.setOptional(O,W,"batchingColorTexture"),W._colorsTexture!==null&&ce.setValue(O,"batchingColorTexture",W._colorsTexture,R));let tr=q.morphAttributes;if((tr.position!==void 0||tr.normal!==void 0||tr.color!==void 0)&&Bt.update(W,q,En),(Qe||Lt.receiveShadow!==W.receiveShadow)&&(Lt.receiveShadow=W.receiveShadow,ce.setValue(O,"receiveShadow",W.receiveShadow)),Y.isMeshGouraudMaterial&&Y.envMap!==null&&(Fn.envMap.value=Pt,Fn.flipEnvMap.value=Pt.isCubeTexture&&Pt.isRenderTargetTexture===!1?-1:1),Y.isMeshStandardMaterial&&Y.envMap===null&&G.environment!==null&&(Fn.envMapIntensity.value=G.environmentIntensity),Qe&&(ce.setValue(O,"toneMappingExposure",M.toneMappingExposure),Lt.needsLights&&Vf(Fn,Qs),ft&&Y.fog===!0&&ut.refreshFogUniforms(Fn,ft),ut.refreshMaterialUniforms(Fn,Y,U,L,h.state.transmissionRenderTarget[C.id]),Cs.upload(O,ih(Lt),Fn,R)),Y.isShaderMaterial&&Y.uniformsNeedUpdate===!0&&(Cs.upload(O,ih(Lt),Fn,R),Y.uniformsNeedUpdate=!1),Y.isSpriteMaterial&&ce.setValue(O,"center",W.center),ce.setValue(O,"modelViewMatrix",W.modelViewMatrix),ce.setValue(O,"normalMatrix",W.normalMatrix),ce.setValue(O,"modelMatrix",W.matrixWorld),Y.isShaderMaterial||Y.isRawShaderMaterial){let gn=Y.uniformsGroups;for(let ai=0,li=gn.length;ai<li;ai++){let rh=gn[ai];V.update(rh,En),V.bind(rh,En)}}return En}function Vf(C,G){C.ambientLightColor.needsUpdate=G,C.lightProbe.needsUpdate=G,C.directionalLights.needsUpdate=G,C.directionalLightShadows.needsUpdate=G,C.pointLights.needsUpdate=G,C.pointLightShadows.needsUpdate=G,C.spotLights.needsUpdate=G,C.spotLightShadows.needsUpdate=G,C.rectAreaLights.needsUpdate=G,C.hemisphereLights.needsUpdate=G}function Hf(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return I},this.getRenderTarget=function(){return E},this.setRenderTargetTextures=function(C,G,q){lt.get(C.texture).__webglTexture=G,lt.get(C.depthTexture).__webglTexture=q;let Y=lt.get(C);Y.__hasExternalTextures=!0,Y.__autoAllocateDepthBuffer=q===void 0,Y.__autoAllocateDepthBuffer||Q.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),Y.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(C,G){let q=lt.get(C);q.__webglFramebuffer=G,q.__useDefaultFramebuffer=G===void 0},this.setRenderTarget=function(C,G=0,q=0){E=C,A=G,I=q;let Y=!0,W=null,ft=!1,Mt=!1;if(C){let Pt=lt.get(C);if(Pt.__useDefaultFramebuffer!==void 0)ot.bindFramebuffer(O.FRAMEBUFFER,null),Y=!1;else if(Pt.__webglFramebuffer===void 0)R.setupRenderTarget(C);else if(Pt.__hasExternalTextures)R.rebindTextures(C,lt.get(C.texture).__webglTexture,lt.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){let It=C.depthTexture;if(Pt.__boundDepthTexture!==It){if(It!==null&&lt.has(It)&&(C.width!==It.image.width||C.height!==It.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");R.setupDepthRenderbuffer(C)}}let zt=C.texture;(zt.isData3DTexture||zt.isDataArrayTexture||zt.isCompressedArrayTexture)&&(Mt=!0);let Vt=lt.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(Vt[G])?W=Vt[G][q]:W=Vt[G],ft=!0):C.samples>0&&R.useMultisampledRTT(C)===!1?W=lt.get(C).__webglMultisampledFramebuffer:Array.isArray(Vt)?W=Vt[q]:W=Vt,w.copy(C.viewport),F.copy(C.scissor),D=C.scissorTest}else w.copy(nt).multiplyScalar(U).floor(),F.copy(St).multiplyScalar(U).floor(),D=Dt;if(ot.bindFramebuffer(O.FRAMEBUFFER,W)&&Y&&ot.drawBuffers(C,W),ot.viewport(w),ot.scissor(F),ot.setScissorTest(D),ft){let Pt=lt.get(C.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+G,Pt.__webglTexture,q)}else if(Mt){let Pt=lt.get(C.texture),zt=G||0;O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,Pt.__webglTexture,q||0,zt)}_=-1},this.readRenderTargetPixels=function(C,G,q,Y,W,ft,Mt){if(!(C&&C.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Rt=lt.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Mt!==void 0&&(Rt=Rt[Mt]),Rt){ot.bindFramebuffer(O.FRAMEBUFFER,Rt);try{let Pt=C.texture,zt=Pt.format,Vt=Pt.type;if(!ht.textureFormatReadable(zt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ht.textureTypeReadable(Vt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}G>=0&&G<=C.width-Y&&q>=0&&q<=C.height-W&&O.readPixels(G,q,Y,W,Gt.convert(zt),Gt.convert(Vt),ft)}finally{let Pt=E!==null?lt.get(E).__webglFramebuffer:null;ot.bindFramebuffer(O.FRAMEBUFFER,Pt)}}},this.readRenderTargetPixelsAsync=async function(C,G,q,Y,W,ft,Mt){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Rt=lt.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Mt!==void 0&&(Rt=Rt[Mt]),Rt){let Pt=C.texture,zt=Pt.format,Vt=Pt.type;if(!ht.textureFormatReadable(zt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ht.textureTypeReadable(Vt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(G>=0&&G<=C.width-Y&&q>=0&&q<=C.height-W){ot.bindFramebuffer(O.FRAMEBUFFER,Rt);let It=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,It),O.bufferData(O.PIXEL_PACK_BUFFER,ft.byteLength,O.STREAM_READ),O.readPixels(G,q,Y,W,Gt.convert(zt),Gt.convert(Vt),0);let Jt=E!==null?lt.get(E).__webglFramebuffer:null;ot.bindFramebuffer(O.FRAMEBUFFER,Jt);let oe=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await qd(O,oe,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,It),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,ft),O.deleteBuffer(It),O.deleteSync(oe),ft}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(C,G=null,q=0){C.isTexture!==!0&&(lr("WebGLRenderer: copyFramebufferToTexture function signature has changed."),G=arguments[0]||null,C=arguments[1]);let Y=Math.pow(2,-q),W=Math.floor(C.image.width*Y),ft=Math.floor(C.image.height*Y),Mt=G!==null?G.x:0,Rt=G!==null?G.y:0;R.setTexture2D(C,0),O.copyTexSubImage2D(O.TEXTURE_2D,q,0,0,Mt,Rt,W,ft),ot.unbindTexture()},this.copyTextureToTexture=function(C,G,q=null,Y=null,W=0){C.isTexture!==!0&&(lr("WebGLRenderer: copyTextureToTexture function signature has changed."),Y=arguments[0]||null,C=arguments[1],G=arguments[2],W=arguments[3]||0,q=null);let ft,Mt,Rt,Pt,zt,Vt,It,Jt,oe,le=C.isCompressedTexture?C.mipmaps[W]:C.image;q!==null?(ft=q.max.x-q.min.x,Mt=q.max.y-q.min.y,Rt=q.isBox3?q.max.z-q.min.z:1,Pt=q.min.x,zt=q.min.y,Vt=q.isBox3?q.min.z:0):(ft=le.width,Mt=le.height,Rt=le.depth||1,Pt=0,zt=0,Vt=0),Y!==null?(It=Y.x,Jt=Y.y,oe=Y.z):(It=0,Jt=0,oe=0);let Ge=Gt.convert(G.format),Kt=Gt.convert(G.type),Lt;G.isData3DTexture?(R.setTexture3D(G,0),Lt=O.TEXTURE_3D):G.isDataArrayTexture||G.isCompressedArrayTexture?(R.setTexture2DArray(G,0),Lt=O.TEXTURE_2D_ARRAY):(R.setTexture2D(G,0),Lt=O.TEXTURE_2D),O.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,G.flipY),O.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),O.pixelStorei(O.UNPACK_ALIGNMENT,G.unpackAlignment);let Wn=O.getParameter(O.UNPACK_ROW_LENGTH),Qt=O.getParameter(O.UNPACK_IMAGE_HEIGHT),En=O.getParameter(O.UNPACK_SKIP_PIXELS),os=O.getParameter(O.UNPACK_SKIP_ROWS),Qe=O.getParameter(O.UNPACK_SKIP_IMAGES);O.pixelStorei(O.UNPACK_ROW_LENGTH,le.width),O.pixelStorei(O.UNPACK_IMAGE_HEIGHT,le.height),O.pixelStorei(O.UNPACK_SKIP_PIXELS,Pt),O.pixelStorei(O.UNPACK_SKIP_ROWS,zt),O.pixelStorei(O.UNPACK_SKIP_IMAGES,Vt);let Qs=C.isDataArrayTexture||C.isData3DTexture,ce=G.isDataArrayTexture||G.isData3DTexture;if(C.isRenderTargetTexture||C.isDepthTexture){let Fn=lt.get(C),tr=lt.get(G),gn=lt.get(Fn.__renderTarget),ai=lt.get(tr.__renderTarget);ot.bindFramebuffer(O.READ_FRAMEBUFFER,gn.__webglFramebuffer),ot.bindFramebuffer(O.DRAW_FRAMEBUFFER,ai.__webglFramebuffer);for(let li=0;li<Rt;li++)Qs&&O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,lt.get(C).__webglTexture,W,Vt+li),C.isDepthTexture?(ce&&O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,lt.get(G).__webglTexture,W,oe+li),O.blitFramebuffer(Pt,zt,ft,Mt,It,Jt,ft,Mt,O.DEPTH_BUFFER_BIT,O.NEAREST)):ce?O.copyTexSubImage3D(Lt,W,It,Jt,oe+li,Pt,zt,ft,Mt):O.copyTexSubImage2D(Lt,W,It,Jt,oe+li,Pt,zt,ft,Mt);ot.bindFramebuffer(O.READ_FRAMEBUFFER,null),ot.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else ce?C.isDataTexture||C.isData3DTexture?O.texSubImage3D(Lt,W,It,Jt,oe,ft,Mt,Rt,Ge,Kt,le.data):G.isCompressedArrayTexture?O.compressedTexSubImage3D(Lt,W,It,Jt,oe,ft,Mt,Rt,Ge,le.data):O.texSubImage3D(Lt,W,It,Jt,oe,ft,Mt,Rt,Ge,Kt,le):C.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,W,It,Jt,ft,Mt,Ge,Kt,le.data):C.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,W,It,Jt,le.width,le.height,Ge,le.data):O.texSubImage2D(O.TEXTURE_2D,W,It,Jt,ft,Mt,Ge,Kt,le);O.pixelStorei(O.UNPACK_ROW_LENGTH,Wn),O.pixelStorei(O.UNPACK_IMAGE_HEIGHT,Qt),O.pixelStorei(O.UNPACK_SKIP_PIXELS,En),O.pixelStorei(O.UNPACK_SKIP_ROWS,os),O.pixelStorei(O.UNPACK_SKIP_IMAGES,Qe),W===0&&G.generateMipmaps&&O.generateMipmap(Lt),ot.unbindTexture()},this.copyTextureToTexture3D=function(C,G,q=null,Y=null,W=0){return C.isTexture!==!0&&(lr("WebGLRenderer: copyTextureToTexture3D function signature has changed."),q=arguments[0]||null,Y=arguments[1]||null,C=arguments[2],G=arguments[3],W=arguments[4]||0),lr('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(C,G,q,Y,W)},this.initRenderTarget=function(C){lt.get(C).__webglFramebuffer===void 0&&R.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?R.setTextureCube(C,0):C.isData3DTexture?R.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?R.setTexture2DArray(C,0):R.setTexture2D(C,0),ot.unbindTexture()},this.resetState=function(){A=0,I=0,E=null,ot.reset(),re.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Qn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=Zt._getDrawingBufferColorSpace(t),e.unpackColorSpace=Zt._getUnpackColorSpace()}},Si=class i{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ft(t),this.density=e}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}},Po=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Ft(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},yr=class extends Me{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ke,this.environmentIntensity=1,this.environmentRotation=new ke,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var ei=class extends We{constructor(t=null,e=1,n=1,s,r,o,a,l,c=sn,u=sn,f,p){super(null,o,a,l,c,u,s,r,f,p),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Io=class extends rn{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Ms=new jt,au=new jt,ao=[],lu=new _e,H1=new jt,rr=new Xt,or=new Gi,Do=class extends Xt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Io(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,H1)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new _e),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ms),lu.copy(t.boundingBox).applyMatrix4(Ms),this.boundingBox.union(lu)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Gi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ms),or.copy(t.boundingSphere).applyMatrix4(Ms),this.boundingSphere.union(or)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(rr.geometry=this.geometry,rr.material=this.material,rr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),or.copy(this.boundingSphere),or.applyMatrix4(n),t.ray.intersectsSphere(or)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ms),au.multiplyMatrices(n,Ms),rr.matrixWorld=au,rr.raycast(t,ao);for(let o=0,a=ao.length;o<a;o++){let l=ao[o];l.instanceId=r,l.object=this,e.push(l)}ao.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Io(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new ei(new Float32Array(s*this.count),s,this.count,Ar,vn));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;r[l]=a,r.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var wi=class extends We{constructor(t,e,n,s,r,o,a,l,c){super(t,e,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},yn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let u=n[s],p=n[s+1]-u,m=(o-u)/p;return(s+m)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new dt:new z);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){let n=new z,s=[],r=[],o=[],a=new z,l=new jt;for(let m=0;m<=t;m++){let g=m/t;s[m]=this.getTangentAt(g,new z)}r[0]=new z,o[0]=new z;let c=Number.MAX_VALUE,u=Math.abs(s[0].x),f=Math.abs(s[0].y),p=Math.abs(s[0].z);u<=c&&(c=u,n.set(1,0,0)),f<=c&&(c=f,n.set(0,1,0)),p<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let m=1;m<=t;m++){if(r[m]=r[m-1].clone(),o[m]=o[m-1].clone(),a.crossVectors(s[m-1],s[m]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(Ae(s[m-1].dot(s[m]),-1,1));r[m].applyMatrix4(l.makeRotationAxis(a,g))}o[m].crossVectors(s[m],r[m])}if(e===!0){let m=Math.acos(Ae(r[0].dot(r[t]),-1,1));m/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(m=-m);for(let g=1;g<=t;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],m*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},Mr=class extends yn{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new dt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),f=Math.sin(this.aRotation),p=l-this.aX,m=c-this.aY;l=p*u-m*f+this.aX,c=p*f+m*u+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Wl=class extends Mr{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function vc(){let i=0,t=0,e=0,n=0;function s(r,o,a,l){i=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,u,f){let p=(o-r)/c-(a-r)/(c+u)+(a-o)/u,m=(a-o)/u-(l-o)/(u+f)+(l-a)/f;p*=u,m*=u,s(o,a,p,m)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var lo=new z,Ba=new vc,za=new vc,ka=new vc,Ti=class extends yn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new z){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,u;this.closed||a>0?c=s[(a-1)%r]:(lo.subVectors(s[0],s[1]).add(s[0]),c=lo);let f=s[a%r],p=s[(a+1)%r];if(this.closed||a+2<r?u=s[(a+2)%r]:(lo.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=lo),this.curveType==="centripetal"||this.curveType==="chordal"){let m=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(f),m),x=Math.pow(f.distanceToSquared(p),m),d=Math.pow(p.distanceToSquared(u),m);x<1e-4&&(x=1),g<1e-4&&(g=x),d<1e-4&&(d=x),Ba.initNonuniformCatmullRom(c.x,f.x,p.x,u.x,g,x,d),za.initNonuniformCatmullRom(c.y,f.y,p.y,u.y,g,x,d),ka.initNonuniformCatmullRom(c.z,f.z,p.z,u.z,g,x,d)}else this.curveType==="catmullrom"&&(Ba.initCatmullRom(c.x,f.x,p.x,u.x,this.tension),za.initCatmullRom(c.y,f.y,p.y,u.y,this.tension),ka.initCatmullRom(c.z,f.z,p.z,u.z,this.tension));return n.set(Ba.calc(l),za.calc(l),ka.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new z().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function cu(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,l=i*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*i+e}function G1(i,t){let e=1-i;return e*e*t}function W1(i,t){return 2*(1-i)*i*t}function X1(i,t){return i*i*t}function dr(i,t,e,n){return G1(i,t)+W1(i,e)+X1(i,n)}function q1(i,t){let e=1-i;return e*e*e*t}function Y1(i,t){let e=1-i;return 3*e*e*i*t}function Z1(i,t){return 3*(1-i)*i*i*t}function J1(i,t){return i*i*i*t}function pr(i,t,e,n,s){return q1(i,t)+Y1(i,e)+Z1(i,n)+J1(i,s)}var Lo=class extends yn{constructor(t=new dt,e=new dt,n=new dt,s=new dt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new dt){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(pr(t,s.x,r.x,o.x,a.x),pr(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Xl=class extends yn{constructor(t=new z,e=new z,n=new z,s=new z){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new z){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(pr(t,s.x,r.x,o.x,a.x),pr(t,s.y,r.y,o.y,a.y),pr(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Uo=class extends yn{constructor(t=new dt,e=new dt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new dt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new dt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ql=class extends yn{constructor(t=new z,e=new z){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new z){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new z){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},No=class extends yn{constructor(t=new dt,e=new dt,n=new dt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new dt){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(dr(t,s.x,r.x,o.x),dr(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Fo=class extends yn{constructor(t=new z,e=new z,n=new z){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new z){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(dr(t,s.x,r.x,o.x),dr(t,s.y,r.y,o.y),dr(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Oo=class extends yn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new dt){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],u=s[o>s.length-2?s.length-1:o+1],f=s[o>s.length-3?s.length-1:o+2];return n.set(cu(a,l.x,c.x,u.x,f.x),cu(a,l.y,c.y,u.y,f.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new dt().fromArray(s))}return this}},Bo=Object.freeze({__proto__:null,ArcCurve:Wl,CatmullRomCurve3:Ti,CubicBezierCurve:Lo,CubicBezierCurve3:Xl,EllipseCurve:Mr,LineCurve:Uo,LineCurve3:ql,QuadraticBezierCurve:No,QuadraticBezierCurve3:Fo,SplineCurve:Oo}),Yl=class extends yn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Bo[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let u=l[c];n&&n.equals(u)||(e.push(u),n=u)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new Bo[s.type]().fromJSON(s))}return this}},zo=class extends Yl{constructor(t){super(),this.type="Path",this.currentPoint=new dt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Uo(this.currentPoint.clone(),new dt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new No(this.currentPoint.clone(),new dt(t,e),new dt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){let a=new Lo(this.currentPoint.clone(),new dt(t,e),new dt(n,s),new dt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Oo(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,l){let c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(t+c,e+u,n,s,r,o,a,l),this}absellipse(t,e,n,s,r,o,a,l){let c=new Mr(t,e,n,s,r,o,a,l);if(this.curves.length>0){let f=c.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(c);let u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}};var ni=class i extends an{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let u=[],f=[],p=[],m=[],g=0,x=[],d=n/2,h=0;b(),o===!1&&(t>0&&y(!0),e>0&&y(!1)),this.setIndex(u),this.setAttribute("position",new ae(f,3)),this.setAttribute("normal",new ae(p,3)),this.setAttribute("uv",new ae(m,2));function b(){let M=new z,P=new z,A=0,I=(e-t)/n;for(let E=0;E<=r;E++){let _=[],v=E/r,w=v*(e-t)+t;for(let F=0;F<=s;F++){let D=F/s,B=D*l+a,N=Math.sin(B),S=Math.cos(B);P.x=w*N,P.y=-v*n+d,P.z=w*S,f.push(P.x,P.y,P.z),M.set(N,I,S).normalize(),p.push(M.x,M.y,M.z),m.push(D,1-v),_.push(g++)}x.push(_)}for(let E=0;E<s;E++)for(let _=0;_<r;_++){let v=x[_][E],w=x[_+1][E],F=x[_+1][E+1],D=x[_][E+1];(t>0||_!==0)&&(u.push(v,w,D),A+=3),(e>0||_!==r-1)&&(u.push(w,F,D),A+=3)}c.addGroup(h,A,0),h+=A}function y(M){let P=g,A=new dt,I=new z,E=0,_=M===!0?t:e,v=M===!0?1:-1;for(let F=1;F<=s;F++)f.push(0,d*v,0),p.push(0,v,0),m.push(.5,.5),g++;let w=g;for(let F=0;F<=s;F++){let B=F/s*l+a,N=Math.cos(B),S=Math.sin(B);I.x=_*S,I.y=d*v,I.z=_*N,f.push(I.x,I.y,I.z),p.push(0,v,0),A.x=N*.5+.5,A.y=S*.5*v+.5,m.push(A.x,A.y),g++}for(let F=0;F<s;F++){let D=P+F,B=w+F;M===!0?u.push(B,B+1,D):u.push(B+1,B,D),E+=3}c.addGroup(h,E,M===!0?1:2),h+=E}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Dn=class i extends ni{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Zl=class i extends an{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],o=[];a(s),c(n),u(),this.setAttribute("position",new ae(r,3)),this.setAttribute("normal",new ae(r.slice(),3)),this.setAttribute("uv",new ae(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(b){let y=new z,M=new z,P=new z;for(let A=0;A<e.length;A+=3)m(e[A+0],y),m(e[A+1],M),m(e[A+2],P),l(y,M,P,b)}function l(b,y,M,P){let A=P+1,I=[];for(let E=0;E<=A;E++){I[E]=[];let _=b.clone().lerp(M,E/A),v=y.clone().lerp(M,E/A),w=A-E;for(let F=0;F<=w;F++)F===0&&E===A?I[E][F]=_:I[E][F]=_.clone().lerp(v,F/w)}for(let E=0;E<A;E++)for(let _=0;_<2*(A-E)-1;_++){let v=Math.floor(_/2);_%2===0?(p(I[E][v+1]),p(I[E+1][v]),p(I[E][v])):(p(I[E][v+1]),p(I[E+1][v+1]),p(I[E+1][v]))}}function c(b){let y=new z;for(let M=0;M<r.length;M+=3)y.x=r[M+0],y.y=r[M+1],y.z=r[M+2],y.normalize().multiplyScalar(b),r[M+0]=y.x,r[M+1]=y.y,r[M+2]=y.z}function u(){let b=new z;for(let y=0;y<r.length;y+=3){b.x=r[y+0],b.y=r[y+1],b.z=r[y+2];let M=d(b)/2/Math.PI+.5,P=h(b)/Math.PI+.5;o.push(M,1-P)}g(),f()}function f(){for(let b=0;b<o.length;b+=6){let y=o[b+0],M=o[b+2],P=o[b+4],A=Math.max(y,M,P),I=Math.min(y,M,P);A>.9&&I<.1&&(y<.2&&(o[b+0]+=1),M<.2&&(o[b+2]+=1),P<.2&&(o[b+4]+=1))}}function p(b){r.push(b.x,b.y,b.z)}function m(b,y){let M=b*3;y.x=t[M+0],y.y=t[M+1],y.z=t[M+2]}function g(){let b=new z,y=new z,M=new z,P=new z,A=new dt,I=new dt,E=new dt;for(let _=0,v=0;_<r.length;_+=9,v+=6){b.set(r[_+0],r[_+1],r[_+2]),y.set(r[_+3],r[_+4],r[_+5]),M.set(r[_+6],r[_+7],r[_+8]),A.set(o[v+0],o[v+1]),I.set(o[v+2],o[v+3]),E.set(o[v+4],o[v+5]),P.copy(b).add(y).add(M).divideScalar(3);let w=d(P);x(A,v+0,b,w),x(I,v+2,y,w),x(E,v+4,M,w)}}function x(b,y,M,P){P<0&&b.x===1&&(o[y]=b.x-1),M.x===0&&M.z===0&&(o[y]=P/2/Math.PI+.5)}function d(b){return Math.atan2(b.z,-b.x)}function h(b){return Math.atan2(-b.y,Math.sqrt(b.x*b.x+b.z*b.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.details)}};var br=class extends zo{constructor(t){super(t),this.uuid=$i(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new zo().fromJSON(s))}return this}},$1={triangulate:function(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=Bu(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c,u,f,p,m;if(n&&(r=ex(i,t,r,e)),i.length>80*e){a=c=i[0],l=u=i[1];for(let g=e;g<s;g+=e)f=i[g],p=i[g+1],f<a&&(a=f),p<l&&(l=p),f>c&&(c=f),p>u&&(u=p);m=Math.max(c-a,u-l),m=m!==0?32767/m:0}return Sr(r,o,e,a,l,m,0),o}};function Bu(i,t,e,n,s){let r,o;if(s===fx(i,t,e,n)>0)for(r=t;r<e;r+=n)o=hu(r,i[r],i[r+1],o);else for(r=e-n;r>=t;r-=n)o=hu(r,i[r],i[r+1],o);return o&&Yo(o,o.next)&&(Tr(o),o=o.next),o}function Xi(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Yo(e,e.next)||de(e.prev,e,e.next)===0)){if(Tr(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Sr(i,t,e,n,s,r,o){if(!i)return;!o&&r&&ox(i,n,s,r);let a=i,l,c;for(;i.prev!==i.next;){if(l=i.prev,c=i.next,r?K1(i,n,s,r):j1(i)){t.push(l.i/e|0),t.push(i.i/e|0),t.push(c.i/e|0),Tr(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=Q1(Xi(i),t,e),Sr(i,t,e,n,s,r,2)):o===2&&tx(i,t,e,n,s,r):Sr(Xi(i),t,e,n,s,r,1);break}}}function j1(i){let t=i.prev,e=i,n=i.next;if(de(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,a=t.y,l=e.y,c=n.y,u=s<r?s<o?s:o:r<o?r:o,f=a<l?a<c?a:c:l<c?l:c,p=s>r?s>o?s:o:r>o?r:o,m=a>l?a>c?a:c:l>c?l:c,g=n.next;for(;g!==t;){if(g.x>=u&&g.x<=p&&g.y>=f&&g.y<=m&&ws(s,a,r,l,o,c,g.x,g.y)&&de(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function K1(i,t,e,n){let s=i.prev,r=i,o=i.next;if(de(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,u=s.y,f=r.y,p=o.y,m=a<l?a<c?a:c:l<c?l:c,g=u<f?u<p?u:p:f<p?f:p,x=a>l?a>c?a:c:l>c?l:c,d=u>f?u>p?u:p:f>p?f:p,h=Jl(m,g,t,e,n),b=Jl(x,d,t,e,n),y=i.prevZ,M=i.nextZ;for(;y&&y.z>=h&&M&&M.z<=b;){if(y.x>=m&&y.x<=x&&y.y>=g&&y.y<=d&&y!==s&&y!==o&&ws(a,u,l,f,c,p,y.x,y.y)&&de(y.prev,y,y.next)>=0||(y=y.prevZ,M.x>=m&&M.x<=x&&M.y>=g&&M.y<=d&&M!==s&&M!==o&&ws(a,u,l,f,c,p,M.x,M.y)&&de(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;y&&y.z>=h;){if(y.x>=m&&y.x<=x&&y.y>=g&&y.y<=d&&y!==s&&y!==o&&ws(a,u,l,f,c,p,y.x,y.y)&&de(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;M&&M.z<=b;){if(M.x>=m&&M.x<=x&&M.y>=g&&M.y<=d&&M!==s&&M!==o&&ws(a,u,l,f,c,p,M.x,M.y)&&de(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function Q1(i,t,e){let n=i;do{let s=n.prev,r=n.next.next;!Yo(s,r)&&zu(s,n,n.next,r)&&wr(s,r)&&wr(r,s)&&(t.push(s.i/e|0),t.push(n.i/e|0),t.push(r.i/e|0),Tr(n),Tr(n.next),n=i=r),n=n.next}while(n!==i);return Xi(n)}function tx(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&cx(o,a)){let l=ku(o,a);o=Xi(o,o.next),l=Xi(l,l.next),Sr(o,t,e,n,s,r,0),Sr(l,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function ex(i,t,e,n){let s=[],r,o,a,l,c;for(r=0,o=t.length;r<o;r++)a=t[r]*n,l=r<o-1?t[r+1]*n:i.length,c=Bu(i,a,l,n,!1),c===c.next&&(c.steiner=!0),s.push(lx(c));for(s.sort(nx),r=0;r<s.length;r++)e=ix(s[r],e);return e}function nx(i,t){return i.x-t.x}function ix(i,t){let e=sx(i,t);if(!e)return t;let n=ku(e,i);return Xi(n,n.next),Xi(e,e.next)}function sx(i,t){let e=t,n=-1/0,s,r=i.x,o=i.y;do{if(o<=e.y&&o>=e.next.y&&e.next.y!==e.y){let p=e.x+(o-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(p<=r&&p>n&&(n=p,s=e.x<e.next.x?e:e.next,p===r))return s}e=e.next}while(e!==t);if(!s)return null;let a=s,l=s.x,c=s.y,u=1/0,f;e=s;do r>=e.x&&e.x>=l&&r!==e.x&&ws(o<c?r:n,o,l,c,o<c?n:r,o,e.x,e.y)&&(f=Math.abs(o-e.y)/(r-e.x),wr(e,i)&&(f<u||f===u&&(e.x>s.x||e.x===s.x&&rx(s,e)))&&(s=e,u=f)),e=e.next;while(e!==a);return s}function rx(i,t){return de(i.prev,i,t.prev)<0&&de(t.next,i,i.next)<0}function ox(i,t,e,n){let s=i;do s.z===0&&(s.z=Jl(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,ax(s)}function ax(i){let t,e,n,s,r,o,a,l,c=1;do{for(e=i,i=null,r=null,o=0;e;){for(o++,n=e,a=0,t=0;t<c&&(a++,n=n.nextZ,!!n);t++);for(l=c;a>0||l>0&&n;)a!==0&&(l===0||!n||e.z<=n.z)?(s=e,e=e.nextZ,a--):(s=n,n=n.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;e=n}r.nextZ=null,c*=2}while(o>1);return i}function Jl(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function lx(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function ws(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function cx(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!hx(i,t)&&(wr(i,t)&&wr(t,i)&&ux(i,t)&&(de(i.prev,i,t.prev)||de(i,t.prev,t))||Yo(i,t)&&de(i.prev,i,i.next)>0&&de(t.prev,t,t.next)>0)}function de(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Yo(i,t){return i.x===t.x&&i.y===t.y}function zu(i,t,e,n){let s=ho(de(i,t,e)),r=ho(de(i,t,n)),o=ho(de(e,n,i)),a=ho(de(e,n,t));return!!(s!==r&&o!==a||s===0&&co(i,e,t)||r===0&&co(i,n,t)||o===0&&co(e,i,n)||a===0&&co(e,t,n))}function co(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function ho(i){return i>0?1:i<0?-1:0}function hx(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&zu(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function wr(i,t){return de(i.prev,i,i.next)<0?de(i,t,i.next)>=0&&de(i,i.prev,t)>=0:de(i,t,i.prev)<0||de(i,i.next,t)<0}function ux(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function ku(i,t){let e=new $l(i.i,i.x,i.y),n=new $l(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function hu(i,t,e,n){let s=new $l(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Tr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function $l(i,t,e){this.i=i,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function fx(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var mr=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];uu(t),fu(n,t);let o=t.length;e.forEach(uu);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,fu(n,e[l]);let a=$1.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function uu(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function fu(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var ko=class i extends an{constructor(t=new br([new dt(.5,.5),new dt(-.5,.5),new dt(-.5,-.5),new dt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let a=0,l=t.length;a<l;a++){let c=t[a];o(c)}this.setAttribute("position",new ae(s,3)),this.setAttribute("uv",new ae(r,2)),this.computeVertexNormals();function o(a){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,u=e.steps!==void 0?e.steps:1,f=e.depth!==void 0?e.depth:1,p=e.bevelEnabled!==void 0?e.bevelEnabled:!0,m=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:m-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,d=e.bevelSegments!==void 0?e.bevelSegments:3,h=e.extrudePath,b=e.UVGenerator!==void 0?e.UVGenerator:dx,y,M=!1,P,A,I,E;h&&(y=h.getSpacedPoints(u),M=!0,p=!1,P=h.computeFrenetFrames(u,!1),A=new z,I=new z,E=new z),p||(d=0,m=0,g=0,x=0);let _=a.extractPoints(c),v=_.shape,w=_.holes;if(!mr.isClockWise(v)){v=v.reverse();for(let K=0,tt=w.length;K<tt;K++){let O=w[K];mr.isClockWise(O)&&(w[K]=O.reverse())}}let D=mr.triangulateShape(v,w),B=v;for(let K=0,tt=w.length;K<tt;K++){let O=w[K];v=v.concat(O)}function N(K,tt,O){return tt||console.error("THREE.ExtrudeGeometry: vec does not exist"),K.clone().addScaledVector(tt,O)}let S=v.length,L=D.length;function U(K,tt,O){let gt,Q,ht,ot=K.x-tt.x,Tt=K.y-tt.y,lt=O.x-K.x,R=O.y-K.y,T=ot*ot+Tt*Tt,H=ot*R-Tt*lt;if(Math.abs(H)>Number.EPSILON){let J=Math.sqrt(T),et=Math.sqrt(lt*lt+R*R),j=tt.x-Tt/J,wt=tt.y+ot/J,ut=O.x-R/et,xt=O.y+lt/et,qt=((ut-j)*R-(xt-wt)*lt)/(ot*R-Tt*lt);gt=j+ot*qt-K.x,Q=wt+Tt*qt-K.y;let ct=gt*gt+Q*Q;if(ct<=2)return new dt(gt,Q);ht=Math.sqrt(ct/2)}else{let J=!1;ot>Number.EPSILON?lt>Number.EPSILON&&(J=!0):ot<-Number.EPSILON?lt<-Number.EPSILON&&(J=!0):Math.sign(Tt)===Math.sign(R)&&(J=!0),J?(gt=-Tt,Q=ot,ht=Math.sqrt(T)):(gt=ot,Q=Tt,ht=Math.sqrt(T/2))}return new dt(gt/ht,Q/ht)}let k=[];for(let K=0,tt=B.length,O=tt-1,gt=K+1;K<tt;K++,O++,gt++)O===tt&&(O=0),gt===tt&&(gt=0),k[K]=U(B[K],B[O],B[gt]);let X=[],nt,St=k.concat();for(let K=0,tt=w.length;K<tt;K++){let O=w[K];nt=[];for(let gt=0,Q=O.length,ht=Q-1,ot=gt+1;gt<Q;gt++,ht++,ot++)ht===Q&&(ht=0),ot===Q&&(ot=0),nt[gt]=U(O[gt],O[ht],O[ot]);X.push(nt),St=St.concat(nt)}for(let K=0;K<d;K++){let tt=K/d,O=m*Math.cos(tt*Math.PI/2),gt=g*Math.sin(tt*Math.PI/2)+x;for(let Q=0,ht=B.length;Q<ht;Q++){let ot=N(B[Q],k[Q],gt);rt(ot.x,ot.y,-O)}for(let Q=0,ht=w.length;Q<ht;Q++){let ot=w[Q];nt=X[Q];for(let Tt=0,lt=ot.length;Tt<lt;Tt++){let R=N(ot[Tt],nt[Tt],gt);rt(R.x,R.y,-O)}}}let Dt=g+x;for(let K=0;K<S;K++){let tt=p?N(v[K],St[K],Dt):v[K];M?(I.copy(P.normals[0]).multiplyScalar(tt.x),A.copy(P.binormals[0]).multiplyScalar(tt.y),E.copy(y[0]).add(I).add(A),rt(E.x,E.y,E.z)):rt(tt.x,tt.y,0)}for(let K=1;K<=u;K++)for(let tt=0;tt<S;tt++){let O=p?N(v[tt],St[tt],Dt):v[tt];M?(I.copy(P.normals[K]).multiplyScalar(O.x),A.copy(P.binormals[K]).multiplyScalar(O.y),E.copy(y[K]).add(I).add(A),rt(E.x,E.y,E.z)):rt(O.x,O.y,f/u*K)}for(let K=d-1;K>=0;K--){let tt=K/d,O=m*Math.cos(tt*Math.PI/2),gt=g*Math.sin(tt*Math.PI/2)+x;for(let Q=0,ht=B.length;Q<ht;Q++){let ot=N(B[Q],k[Q],gt);rt(ot.x,ot.y,f+O)}for(let Q=0,ht=w.length;Q<ht;Q++){let ot=w[Q];nt=X[Q];for(let Tt=0,lt=ot.length;Tt<lt;Tt++){let R=N(ot[Tt],nt[Tt],gt);M?rt(R.x,R.y+y[u-1].y,y[u-1].x+O):rt(R.x,R.y,f+O)}}}Z(),it();function Z(){let K=s.length/3;if(p){let tt=0,O=S*tt;for(let gt=0;gt<L;gt++){let Q=D[gt];vt(Q[2]+O,Q[1]+O,Q[0]+O)}tt=u+d*2,O=S*tt;for(let gt=0;gt<L;gt++){let Q=D[gt];vt(Q[0]+O,Q[1]+O,Q[2]+O)}}else{for(let tt=0;tt<L;tt++){let O=D[tt];vt(O[2],O[1],O[0])}for(let tt=0;tt<L;tt++){let O=D[tt];vt(O[0]+S*u,O[1]+S*u,O[2]+S*u)}}n.addGroup(K,s.length/3-K,0)}function it(){let K=s.length/3,tt=0;mt(B,tt),tt+=B.length;for(let O=0,gt=w.length;O<gt;O++){let Q=w[O];mt(Q,tt),tt+=Q.length}n.addGroup(K,s.length/3-K,1)}function mt(K,tt){let O=K.length;for(;--O>=0;){let gt=O,Q=O-1;Q<0&&(Q=K.length-1);for(let ht=0,ot=u+d*2;ht<ot;ht++){let Tt=S*ht,lt=S*(ht+1),R=tt+gt+Tt,T=tt+Q+Tt,H=tt+Q+lt,J=tt+gt+lt;Ut(R,T,H,J)}}}function rt(K,tt,O){l.push(K),l.push(tt),l.push(O)}function vt(K,tt,O){Ct(K),Ct(tt),Ct(O);let gt=s.length/3,Q=b.generateTopUV(n,s,gt-3,gt-2,gt-1);Ot(Q[0]),Ot(Q[1]),Ot(Q[2])}function Ut(K,tt,O,gt){Ct(K),Ct(tt),Ct(gt),Ct(tt),Ct(O),Ct(gt);let Q=s.length/3,ht=b.generateSideWallUV(n,s,Q-6,Q-3,Q-2,Q-1);Ot(ht[0]),Ot(ht[1]),Ot(ht[3]),Ot(ht[1]),Ot(ht[2]),Ot(ht[3])}function Ct(K){s.push(l[K*3+0]),s.push(l[K*3+1]),s.push(l[K*3+2])}function Ot(K){r.push(K.x),r.push(K.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return px(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];n.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Bo[s.type]().fromJSON(s)),new i(n,t.options)}},dx={generateTopUV:function(i,t,e,n,s){let r=t[e*3],o=t[e*3+1],a=t[n*3],l=t[n*3+1],c=t[s*3],u=t[s*3+1];return[new dt(r,o),new dt(a,l),new dt(c,u)]},generateSideWallUV:function(i,t,e,n,s,r){let o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[n*3],u=t[n*3+1],f=t[n*3+2],p=t[s*3],m=t[s*3+1],g=t[s*3+2],x=t[r*3],d=t[r*3+1],h=t[r*3+2];return Math.abs(a-u)<Math.abs(o-c)?[new dt(o,1-l),new dt(c,1-f),new dt(p,1-g),new dt(x,1-h)]:[new dt(a,1-l),new dt(u,1-f),new dt(m,1-g),new dt(d,1-h)]}};function px(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Vo=class i extends Zl{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var Ue=class i extends an{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,u=[],f=new z,p=new z,m=[],g=[],x=[],d=[];for(let h=0;h<=n;h++){let b=[],y=h/n,M=0;h===0&&o===0?M=.5/e:h===n&&l===Math.PI&&(M=-.5/e);for(let P=0;P<=e;P++){let A=P/e;f.x=-t*Math.cos(s+A*r)*Math.sin(o+y*a),f.y=t*Math.cos(o+y*a),f.z=t*Math.sin(s+A*r)*Math.sin(o+y*a),g.push(f.x,f.y,f.z),p.copy(f).normalize(),x.push(p.x,p.y,p.z),d.push(A+M,1-y),b.push(c++)}u.push(b)}for(let h=0;h<n;h++)for(let b=0;b<e;b++){let y=u[h][b+1],M=u[h][b],P=u[h+1][b],A=u[h+1][b+1];(h!==0||o>0)&&m.push(y,M,A),(h!==n-1||l<Math.PI)&&m.push(M,P,A)}this.setIndex(m),this.setAttribute("position",new ae(g,3)),this.setAttribute("normal",new ae(x,3)),this.setAttribute("uv",new ae(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Fs=class i extends an{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let o=[],a=[],l=[],c=[],u=new z,f=new z,p=new z;for(let m=0;m<=n;m++)for(let g=0;g<=s;g++){let x=g/s*r,d=m/n*Math.PI*2;f.x=(t+e*Math.cos(d))*Math.cos(x),f.y=(t+e*Math.cos(d))*Math.sin(x),f.z=e*Math.sin(d),a.push(f.x,f.y,f.z),u.x=t*Math.cos(x),u.y=t*Math.sin(x),p.subVectors(f,u).normalize(),l.push(p.x,p.y,p.z),c.push(g/s),c.push(m/n)}for(let m=1;m<=n;m++)for(let g=1;g<=s;g++){let x=(s+1)*m+g-1,d=(s+1)*(m-1)+g-1,h=(s+1)*(m-1)+g,b=(s+1)*m+g;o.push(x,d,b),o.push(d,h,b)}this.setIndex(o),this.setAttribute("position",new ae(a,3)),this.setAttribute("normal",new ae(l,3)),this.setAttribute("uv",new ae(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var qi=class i extends an{constructor(t=new Fo(new z(-1,-1,0),new z(-1,1,0),new z(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new z,l=new z,c=new dt,u=new z,f=[],p=[],m=[],g=[];x(),this.setIndex(g),this.setAttribute("position",new ae(f,3)),this.setAttribute("normal",new ae(p,3)),this.setAttribute("uv",new ae(m,2));function x(){for(let y=0;y<e;y++)d(y);d(r===!1?e:0),b(),h()}function d(y){u=t.getPointAt(y/e,u);let M=o.normals[y],P=o.binormals[y];for(let A=0;A<=s;A++){let I=A/s*Math.PI*2,E=Math.sin(I),_=-Math.cos(I);l.x=_*M.x+E*P.x,l.y=_*M.y+E*P.y,l.z=_*M.z+E*P.z,l.normalize(),p.push(l.x,l.y,l.z),a.x=u.x+n*l.x,a.y=u.y+n*l.y,a.z=u.z+n*l.z,f.push(a.x,a.y,a.z)}}function h(){for(let y=1;y<=e;y++)for(let M=1;M<=s;M++){let P=(s+1)*(y-1)+(M-1),A=(s+1)*y+(M-1),I=(s+1)*y+M,E=(s+1)*(y-1)+M;g.push(P,A,E),g.push(A,I,E)}}function b(){for(let y=0;y<=e;y++)for(let M=0;M<=s;M++)c.x=y/e,c.y=M/s,m.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new Bo[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};var ue=class extends Wi{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Ft(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ft(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Cu,this.normalScale=new dt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ke,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function uo(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function mx(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Os=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},jl=class extends Os{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:hh,endingEnd:hh}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case uh:r=t,a=2*e-n;break;case fh:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case uh:o=t,l=2*n-e;break;case fh:o=1,l=n+s[1]-s[0];break;default:o=t-1,l=e}let c=(n-e)*.5,u=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,u=this._offsetPrev,f=this._offsetNext,p=this._weightPrev,m=this._weightNext,g=(n-e)/(s-e),x=g*g,d=x*g,h=-p*d+2*p*x-p*g,b=(1+p)*d+(-1.5-2*p)*x+(-.5+p)*g+1,y=(-1-m)*d+(1.5+m)*x+.5*g,M=m*d-m*x;for(let P=0;P!==a;++P)r[P]=h*o[u+P]+b*o[c+P]+y*o[l+P]+M*o[f+P];return r}},Kl=class extends Os{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,u=(n-e)/(s-e),f=1-u;for(let p=0;p!==a;++p)r[p]=o[c+p]*f+o[l+p]*u;return r}},Ql=class extends Os{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Ln=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=uo(e,this.TimeBufferType),this.values=uo(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:uo(t.times,Array),values:uo(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Ql(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Kl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new jl(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case _o:e=this.InterpolantFactoryMethodDiscrete;break;case El:e=this.InterpolantFactoryMethodLinear;break;case ua:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return _o;case this.InterpolantFactoryMethodLinear:return El;case this.InterpolantFactoryMethodSmooth:return ua}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&mx(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===ua,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],u=t[a+1];if(c!==u&&(a!==1||c!==t[0]))if(s)l=!0;else{let f=a*n,p=f-n,m=f+n;for(let g=0;g!==n;++g){let x=e[f+g];if(x!==e[p+g]||x!==e[m+g]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let f=a*n,p=o*n;for(let m=0;m!==n;++m)e[p+m]=e[f+m]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};Ln.prototype.TimeBufferType=Float32Array;Ln.prototype.ValueBufferType=Float32Array;Ln.prototype.DefaultInterpolation=El;var Yi=class extends Ln{constructor(t,e,n){super(t,e,n)}};Yi.prototype.ValueTypeName="bool";Yi.prototype.ValueBufferType=Array;Yi.prototype.DefaultInterpolation=_o;Yi.prototype.InterpolantFactoryMethodLinear=void 0;Yi.prototype.InterpolantFactoryMethodSmooth=void 0;var tc=class extends Ln{};tc.prototype.ValueTypeName="color";var ec=class extends Ln{};ec.prototype.ValueTypeName="number";var nc=class extends Os{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(s-e),c=t*a;for(let u=c+a;c!==u;c+=4)yi.slerpFlat(r,0,o,c-a,o,c,l);return r}},Ho=class extends Ln{InterpolantFactoryMethodLinear(t){return new nc(this.times,this.values,this.getValueSize(),t)}};Ho.prototype.ValueTypeName="quaternion";Ho.prototype.InterpolantFactoryMethodSmooth=void 0;var Zi=class extends Ln{constructor(t,e,n){super(t,e,n)}};Zi.prototype.ValueTypeName="string";Zi.prototype.ValueBufferType=Array;Zi.prototype.DefaultInterpolation=_o;Zi.prototype.InterpolantFactoryMethodLinear=void 0;Zi.prototype.InterpolantFactoryMethodSmooth=void 0;var ic=class extends Ln{};ic.prototype.ValueTypeName="vector";var sc=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,f){return c.push(u,f),this},this.removeHandler=function(u){let f=c.indexOf(u);return f!==-1&&c.splice(f,2),this},this.getHandler=function(u){for(let f=0,p=c.length;f<p;f+=2){let m=c[f],g=c[f+1];if(m.global&&(m.lastIndex=0),m.test(u))return g}return null}}},gx=new sc,rc=class{constructor(t){this.manager=t!==void 0?t:gx,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};rc.DEFAULT_MATERIAL_NAME="__DEFAULT";var Bs=class extends Me{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Ft(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},ii=class extends Bs{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Me.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ft(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},Va=new jt,du=new z,pu=new z,Er=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new dt(512,512),this.map=null,this.mapPass=null,this.matrix=new jt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new vr,this._frameExtents=new dt(1,1),this._viewportCount=1,this._viewports=[new ne(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;du.setFromMatrixPosition(t.matrixWorld),e.position.copy(du),pu.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(pu),e.updateMatrixWorld(),Va.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Va),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Va)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},oc=class extends Er{constructor(){super(new Ce(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(t){let e=this.camera,n=Us*2*t.angle*this.focus,s=this.mapSize.width/this.mapSize.height,r=t.distance||e.far;(n!==e.fov||s!==e.aspect||r!==e.far)&&(e.fov=n,e.aspect=s,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}},Go=class extends Bs{constructor(t,e,n=0,s=Math.PI/3,r=0,o=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Me.DEFAULT_UP),this.updateMatrix(),this.target=new Me,this.distance=n,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new oc}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}},mu=new jt,ar=new z,Ha=new z,ac=class extends Er{constructor(){super(new Ce(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new dt(4,2),this._viewportCount=6,this._viewports=[new ne(2,1,1,1),new ne(0,1,1,1),new ne(3,1,1,1),new ne(1,1,1,1),new ne(3,0,1,1),new ne(1,0,1,1)],this._cubeDirections=[new z(1,0,0),new z(-1,0,0),new z(0,0,1),new z(0,0,-1),new z(0,1,0),new z(0,-1,0)],this._cubeUps=[new z(0,1,0),new z(0,1,0),new z(0,1,0),new z(0,1,0),new z(0,0,1),new z(0,0,-1)]}updateMatrices(t,e=0){let n=this.camera,s=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),ar.setFromMatrixPosition(t.matrixWorld),n.position.copy(ar),Ha.copy(n.position),Ha.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(Ha),n.updateMatrixWorld(),s.makeTranslation(-ar.x,-ar.y,-ar.z),mu.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(mu)}},zs=class extends Bs{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new ac}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},lc=class extends Er{constructor(){super(new Ao(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Un=class extends Bs{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Me.DEFAULT_UP),this.updateMatrix(),this.target=new Me,this.shadow=new lc}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var yc="\\[\\]\\.:\\/",xx=new RegExp("["+yc+"]","g"),Mc="[^"+yc+"]",_x="[^"+yc.replace("\\.","")+"]",vx=/((?:WC+[\/:])*)/.source.replace("WC",Mc),yx=/(WCOD+)?/.source.replace("WCOD",_x),Mx=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Mc),bx=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Mc),Sx=new RegExp("^"+vx+yx+Mx+bx+"$"),wx=["material","materials","bones","map"],cc=class{constructor(t,e,n){let s=n||he.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},he=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(xx,"")}static parseTrackName(t){let e=Sx.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);wx.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===c){c=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};he.Composite=cc;he.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};he.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};he.prototype.GetterByBindingType=[he.prototype._getValue_direct,he.prototype._getValue_array,he.prototype._getValue_arrayElement,he.prototype._getValue_toArray];he.prototype.SetterByBindingTypeAndVersioning=[[he.prototype._setValue_direct,he.prototype._setValue_direct_setNeedsUpdate,he.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[he.prototype._setValue_array,he.prototype._setValue_array_setNeedsUpdate,he.prototype._setValue_array_setMatrixWorldNeedsUpdate],[he.prototype._setValue_arrayElement,he.prototype._setValue_arrayElement_setNeedsUpdate,he.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[he.prototype._setValue_fromArray,he.prototype._setValue_fromArray_setNeedsUpdate,he.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var n_=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");var Cr=new z;function Mn(i,t,e,n,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),l=Math.PI/4;Cr.copy(t),Cr[n]=0,Cr.normalize();let c=.5*o/(o+a),u=1-Cr.angleTo(i)/l;return Math.sign(Cr[e])===1?u*c:a/(o+a)+c+c*(1-u)}var Hs=class extends Re{constructor(t=1,e=1,n=1,s=2,r=.1){if(s=s*2+1,r=Math.min(t/2,e/2,n/2,r),super(1,1,1,s,s,s),s===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let a=new z,l=new z,c=new z(t,e,n).divideScalar(2).subScalar(r),u=this.attributes.position.array,f=this.attributes.normal.array,p=this.attributes.uv.array,m=u.length/6,g=new z,x=.5/s;for(let d=0,h=0;d<u.length;d+=3,h+=2)switch(a.fromArray(u,d),l.copy(a),l.x-=Math.sign(l.x)*x,l.y-=Math.sign(l.y)*x,l.z-=Math.sign(l.z)*x,l.normalize(),u[d+0]=c.x*Math.sign(a.x)+l.x*r,u[d+1]=c.y*Math.sign(a.y)+l.y*r,u[d+2]=c.z*Math.sign(a.z)+l.z*r,f[d+0]=l.x,f[d+1]=l.y,f[d+2]=l.z,Math.floor(d/m)){case 0:g.set(1,0,0),p[h+0]=Mn(g,l,"z","y",r,n),p[h+1]=1-Mn(g,l,"y","z",r,e);break;case 1:g.set(-1,0,0),p[h+0]=1-Mn(g,l,"z","y",r,n),p[h+1]=1-Mn(g,l,"y","z",r,e);break;case 2:g.set(0,1,0),p[h+0]=1-Mn(g,l,"x","z",r,t),p[h+1]=Mn(g,l,"z","x",r,n);break;case 3:g.set(0,-1,0),p[h+0]=1-Mn(g,l,"x","z",r,t),p[h+1]=1-Mn(g,l,"z","x",r,n);break;case 4:g.set(0,0,1),p[h+0]=1-Mn(g,l,"x","y",r,t),p[h+1]=1-Mn(g,l,"y","x",r,e);break;case 5:g.set(0,0,-1),p[h+0]=Mn(g,l,"x","y",r,t),p[h+1]=1-Mn(g,l,"y","x",r,e);break}}};var{sin:ln,cos:Ws,PI:Zo}=Math,Sc=i=>.5-.5*Ws(Zo*Math.max(0,Math.min(1,i))),wc=["warung","minimarket","mosque","hospital","terminal","ricefield"];function Vu(i){let t=new Map;for(let e of i){if(!e.living&&!wc.includes(e.world))continue;let n=e.living||{},s=n.id||e.world,r=n.reset?{}:t.get(s)||{},o={...r,...n,props:{...r.props,...n.props},set:e.set??r.set,time:e.time??r.time,weather:e.weather??r.weather,builder:e.builder??r.builder},a=r.object?r.open:n.change==="close";o.open=n.change?n.change==="open":o.open||!1,o.object=n.object||o.object;for(let l of["set","time","weather","builder"])o[l]!=null&&(e[l]=o[l]);e.live={...o,from:a,change:n.change,activity:n.activity,route:n.route},t.set(s,o)}}function Hu(i,t){let e=i.live;return-1.19*(Number(e.from)+(Number(e.open)-Number(e.from))*Sc((t-.12)/.76))}function Gu(i,t){let e=Hu(i,t);return[.49+.63*Ws(e)+.078*ln(e),1.51,-.105-.63*ln(e)+.078*Ws(e)]}function bc(i){let t=i%8,e=Math.floor(i/8),n=t<3?0:t<7?Sc((t-3)/4):1;return{color:t<3?0:t<6.35?2:1,offset:12*(e+n)}}function Gs(i,t){return[(t-3)*.36,i==="stairs"?.135*Math.min(4,Math.max(0,t-1)):0,i==="avoid"?.92*ln(Math.PI*t/6):0]}function Wu(i,t){let e=t*7,n=Math.min(6,Math.floor(e)),s=Sc(e-n),r=(l,c)=>l.map((u,f)=>u+(c[f]-u)*s),o=[0,1].map(l=>{if(l!==n%2)return Gs(i,n);let c=r(Gs(i,Math.max(0,n-1)),Gs(i,Math.min(6,n+1)));return c[1]+=(i==="stairs"?.24:.13)*ln(Zo*s),c}),a=r(Gs(i,Math.max(0,n-1)),Gs(i,Math.min(6,n+1)));return{feet:o,center:a.map((l,c)=>(l+Gs(i,n)[c])/2)}}function Xu(i,{box:t,orb:e,cylinder:n,sign:s,tree:r,plant:o,pane:a}){let l=i.world,c=16772558,u=1603691,f=13192249,p=2573402;if(t(14268558,0,-.1,0,45,.2,25),l==="ricefield"){t(8172348,0,-.068,-5.5,36,.15,8);for(let d=-4;d<=4;d++){e(d%2?4818012:3698534,d*3,0,-9,4.6,2.9+ln(d),3),t(14992224,d*.96,.08,-4.31,.8,.15,5.41);for(let h=0;h<10;h++)e(11191605,d*.96+.27*Ws(h),.3,-1.73-h*.44,.14,.36,.12).userData.wind=!0}for(let d of[-1.92,-.66])n(7948849,d,.86,-3.4,.061,1.72);t(9526586,-1.29,.71,-3.4,1.55,.28,1.16);for(let d of[-1,1])t(13005364,-1.29+d*.48,1.96,-3.4,1.22,.14,1.65).rotation.z=-d*.54;r(1.81,-3.73,1.2);return}let[m,g]={warung:["WARUNG SARI",f],minimarket:["MINI MART",1472684],mosque:["MASJID NUR",u],hospital:["RUMAH SAKIT",1476989],terminal:["TERMINAL",p]}[l],x=i.builder?.accent||g;t(c,0,1.81,-5.9,8,3.62,2.6),t(x,0,.31,-4.56,8,.62,.16),t(x,0,3.6,-5.33,8.54,.23,2.39);for(let d of[-1,1])a(d*2,1.7,-4.49,1.72,1.71),t(p,d*.44,1.25,-4.49,.864,2.5,.16),t(8568779,d*.44,1.54,-4.39,.767,1.72,.04),t(c,d*.119,1.28,-4.32,.055,.34,.054),o(d*2.5,0,-3.45,1.28);if(l==="mosque"){let d=e(u,0,3.64,-5.22,1.57,1.51,1.55);d.geometry=new Ue(1,28,12,0,2*Zo,0,Zo/2),n(16763463,0,5.31,-5.22,.04,.57),e(16763463,0,5.59,-5.22,.12);for(let h of[-1,1])n(c,2.36*h,2.52,-5,.29,5.04),n(u,2.36*h,4.74,-5,.39,.21),e(u,2.36*h,5.04,-5,.32,.43,.32)}else if(l==="hospital"){t(c,0,4.38,-5.69,6,1.58,2);for(let d of[-1,1])a(d*1.72,4.41,-4.61,1.85,1.05);for(let d of[0,1])t(f,0,4.4,-4.58,d?.32:1.16,d?1.16:.32,.12)}else if(l==="terminal"){for(let d of[-1,1]){t(p,d*2.2,1.67,-2.86,.13,3.34,.13),t(16763971,d*1.58,.49,-3.19,1.01,.19,.5);for(let h of[-1,1])t(p,d*1.58+.34*h,.245,-3.19,.08,.49,.36)}t(p,0,3.39,-3.64,7,.16,2.54);for(let d=-3;d<=3;d++)t(c,d*.55,.006,1.14,.29,.012,1.36)}else{for(let d=-8;d<=8;d++)t(d%2?c:x,d*.34,2.61,-3.96,.34,.129,1.23).rotation.x=.24;if(l==="warung"){t(9389868,-1.35,.44,-2.08,1.82,.88,.52),t(16762746,-1.35,.91,-2.08,1.92,.11,.63);for(let d=0;d<9;d++)e(d%2?16756262:15227193,-2+d*.16,1.04,-2.08,.1)}else for(let d of[-1,1])for(let h=0;h<4;h++)for(let b=-2;b<=2;b++)t([f,c,16759333,u][(b+h+2)%4],2*d+b*.29,1.08+h*.35,-4.36,.206,.27,.07)}s(i.builder?.sign||m,x,0,3.107,l==="terminal"?-2.33:-4.19,3.24,.62)}function qu(i,t,{box:e,orb:n,cylinder:s,shade:r,tree:o}){let a=t.live,l=[],c=2700617,u=16773076,f=9786424,p=16759346;function m(g,x,d){let h=new pe;return h.position.set(g,x,d),i.add(h),h}for(let[g,x]of(a.npcs||[]).entries()){let d=x==="vendor",h=x==="pedestrian",b=x==="student",y=m(d?-1.35:[-1.54,1.42,-.54,.54][g],0,d?-2.83:h?-1.036:-1.56-g*.18);b&&y.scale.setScalar(.81);let M={vendor:2266741,student:u,resident:15038018,pedestrian:4360380}[x];y.add(e(M,0,.83,0,.51,.63,.34,.082),e(15969139,0,1.457,0,.62,.596,.54,.13),e(c,0,1.712,0,.65,.241,.58,.085)),(d||b)&&y.add(e(b?12204338:u,0,1.747,.078,.687,.146,.694,.054)),y.add(e(9977669,0,1.343,.273,.139,.031,.021));for(let A of[-1,1]){let I=m(A*.132,.544,0),E=m(A*.318,1.08,0);y.add(I,E,n(c,A*.134,1.474,.268,.032,.052,.021)),I.add(e(b?11942194:c,0,-.236,0,.211,.483,.253,.048),e(c,0,-.479,.035,.223,.13,.342,.034)),E.add(e(M,0,-.131,0,.154,.34,.24,.067),n(15377268,0,-.392,0,.079,.17,.097)),l.push(_=>{I.rotation.x=h?A*.44*ln(6*_):0,E.rotation.x=h?-I.rotation.x:d?-.98:.12*ln(3*_+g)})}let P=r(y.position.x,y.position.z,.42,.193);l.push(A=>{h?(y.position.x=(A*.81+g*1.67)%7-3.5,y.rotation.y=1.22,P.position.x=y.position.x):y.rotation.y=.19*ln(A+g)})}if(a.nature){o(-2.54,-2.38,.87);for(let g=0;g<44;g++){let x=n(7315769,(g%2?1:-1)*(1.71+.051*(g%17)),.119,-1.01+.31*Ws(g),.033,.164,.044);l.push(d=>x.rotation.z=.38*ln(d*3+g*.22))}for(let g=0;g<5;g++){let x=g<3,d=m(0,0,x?-5:-1.36);d.add(n(c,0,0,0,.036,.074,.052));for(let h of[-1,1]){let b=n(x?c:g===3?p:15689618,h*(x?.139:.07),0,0,x?.174:.077,x?.042:.089,.027);d.add(b),l.push(y=>b.rotation.z=h*.8*ln(y*(x?9:21)+g))}l.push(h=>{d.position.x=x?3.4*ln(.42*h+g*.36):1.56*ln(h*.87+g*3),d.position.y=x?4.29+.3*ln(h+g):1.18+.58*Ws(2*h+g)})}}if(a.traffic){s(c,1.34,1.57,-1.92,.048,3.14),e(c,1.34,2.664,-1.92,.459,1.179,.21,.068);for(let g=0;g<3;g++){let x=n(c,1.34,3.024-g*.36,-1.792,.144,.144,.059);x.material=new Xe,l.push(d=>x.material.color.setHex(bc(d).color===g?[16725029,16760354,3796852][g]:4410192))}for(let g=0;g<4;g++){let x=m(0,0,-.71),d=[16097577,12863041,3704997,5742702][g];x.add(e(d,0,.506,0,2.16,.59,.96,.13),e(d,-.12,.956,0,1.46,.609,.895,.123));for(let h of[-1,1]){x.add(e(11722982,h*.319-.12,.972,.451,.56,.393,.035,.045),e(u,h*.974,.539,.473,.153,.135,.048));let b=m(h*.69,.244,.459);x.add(b),b.add(n(c,0,0,0,.244,.244,.111),n(u,0,0,.095,.112,.112,.027),e(c,0,0,.125,.167,.038,.013)),l.push(y=>b.rotation.z=-bc(y).offset/.244)}l.push(h=>x.position.x=(bc(h).offset+6-g*3+12)%12-6)}}for(let[g,[x,d]]of Object.entries(a.props))g==="crate"?e(f,x,.273,d,.559,.546,.557,.04):(s(12408375,x,.166,d,.192,.332),n(5544003,x,.506,d,.258,.285,.243));if(a.route==="avoid"&&e(f,0,.356,0,.49,.712,.461,.042),a.route==="stairs")for(let g=0;g<4;g++)e(f,.6+g*.18,.0675+g*.135,0,1.56-.36*g,.135,1.06);if(a.object){let g=a.object==="fridge",x=a.object==="window",d=g?11590357:x?7518427:f,h=x?1.23:a.object==="door"?2.68:2.27,b=x?1.51:h/2;e(c,.88,b,-.49,.91,h,.12);for(let P of[-1,1])e(d,.88+P*.414,b,-.28,.084,h,.432),e(d,.88,b+P*(h/2-.045),-.28,.91,.09,.432);if(g||a.object==="wardrobe")for(let P=1;P<4;P++){e(u,.88,P*.49,-.268,.79,.052,.34);for(let A=0;A<3;A++)e([p,15427654,6206616][A],.648+A*.216,P*.49+.147,-.28,.17,.242,.197,.036)}let y=m(.49,0,-.105),M=n(p,.63,1.51,.078,.066);i.userData.knob=M,y.add(e(d,.39,b,0,.78,h-.113,.084,.035),M),x&&y.add(e(u,.39,b,.047,.04,h-.11,.042),e(u,.39,b,.047,.78,.04,.042)),l.push((P,A)=>y.rotation.y=Hu(t,A))}i.userData.tick=(g,x)=>l.forEach(d=>d(g,x))}function Yu(i,t,e){if(!e.change&&!e.route)return;let n=i.userData.knob?.getWorldPosition(new z),s=0,r=0,o=!1;if(t.traverseVisible(a=>{if(a.userData.panelHand){if(a.getWorldPosition(new z).distanceTo(n)>.002)throw Error("Tangan lepas dari panel");s++}if(a.userData.sole){let l=a.getWorldPosition(new z),c=e.route==="stairs"?.135*Math.max(0,Math.min(4,Math.floor(l.x/.36+2.5))):0;if(l.y-.075<c-.001)throw Error("Kaki menembus tangga");if(Math.abs(l.y-.075-c)<.002&&(o=!0),e.route==="avoid"&&Math.abs(l.x)<.422&&Math.abs(l.z)<.341)throw Error("Kaki menabrak peti");r++}}),e.change&&s!==1)throw Error("Pegangan tidak ditemukan");if(e.route&&(r!==2||!o))throw Error("Pijakan hilang")}var Jo={house:{name:"Rumah",accent:"#137D76",indoor:!1},bedroom:{name:"Kamar tidur",accent:"#367FA1",indoor:!0},kitchen:{name:"Dapur",accent:"#278677",indoor:!0},school:{name:"Sekolah",accent:"#B94439",indoor:!1},highway:{name:"Jalan raya",accent:"#007969",indoor:!1},city:{name:"Perkotaan",accent:"#C34539",indoor:!1},warung:{name:"Warung",accent:"#c94c39",indoor:!1},minimarket:{name:"Minimarket",accent:"#1678ac",indoor:!1},mosque:{name:"Masjid",accent:"#18786b",indoor:!1},hospital:{name:"Rumah sakit",accent:"#16897d",indoor:!1},terminal:{name:"Terminal",accent:"#27445a",indoor:!1},ricefield:{name:"Sawah",accent:"#7cb33c",indoor:!1}};var Nn=2306887,Tc=16772553,ji=14629689;function Zu(i){let t=i%10,e=Math.min(1,Math.max(0,(t-3)/6));return{lamp:t<3?0:t<8?2:1,travel:Math.floor(i/10)+e*e*(3-2*e),brake:t<3||t>=7.5,stop:t<3||t>=9}}function Ju(i,t,{box:e,orb:n,cylinder:s},r){s(Nn,1.85,1.48,-1.49,.053,2.96),e(Nn,1.85,2.75,-1.49,.44,1.16,.31,.071);let a=[ji,16758066,3265156].map((l,c)=>{let u=n(l,1.85,3.09-c*.34,-1.306,.132,.132,.045);return u.material=u.material.clone(),r.push(f=>u.material.emissive.setHex(Zu(f).lamp===c?l:0)),u});for(let l of a)l.material.color.setHex(2435892);t.forEach((l,c)=>{let u=["coach","schoolBus"].includes(l),f=["truck","pickup"].includes(l),p=["scooter","sport","bebek","bike","kidsBike","becak"].includes(l),m=l==="bajaj",g=["bike","kidsBike","becak"].includes(l),x={angkot:2927234,schoolBus:16759587,coach:3440061,ambulance:16775930,truck:14643509,bajaj:16746292,mpv:3307174,pickup:4683637,sedan:ji,sport:15942441,bebek:2271686,kidsBike:15689352}[l]||14981416,d=new pe,h=new pe;i.add(d),d.add(h);let b=(U,k)=>(U.add(k),k),y=(...U)=>b(h,e(...U)),M=(...U)=>b(h,n(...U)),P=u?3.85:p?1.46:m?1.65:f?2.92:2.55,A=u?1.62:l==="sedan"?1.04:1.38,I=p?.183:.238,E=P*.33,_=[];for(let U of[-1,1])for(let k of p?[0]:[-.43,.43]){let X=new pe;d.add(X),X.position.set(E*U,I,k);for(let[nt,St,Dt]of[[Nn,I,.142],[Tc,I*.59,.15],[Nn,I*.24,.155]])b(X,s(nt,0,0,0,St,Dt)).rotation.x=Math.PI/2;b(X,e(9811390,0,0,.08,I*.88,.03,.014)),_.push(X)}let v;if(p)y(x,0,.347,0,1.04,g?.064:.23,.22,.03),y(Nn,.424,.58,0,.053,.77,.068).rotation.z=.15,y(Nn,-.21,.56,0,.44,.082,.245,.036),l==="bebek"&&(y(1869742,.065,.457,0,.526,.155,.218,.068).rotation.z=.33),l==="sport"&&y(x,.133,.536,0,.46,.263,.26,.08),l==="scooter"&&y(x,.383,.509,0,.113,.48,.26,.045),l==="becak"&&(y(2131308,.49,.48,0,.52,.39,.67),y(x,.49,1.07,0,.57,.08,.73),y(Nn,.7,.792,0,.042,.56,.6)),y(3294821,-.125,.453,.14,.136,.32,.13).rotation.z=.44,y(Nn,-.07,.295,.16,.26,.081,.16),y(3438503,-.147,.819,0,.332,.472,.31,.085).rotation.z=-.19,y(16037248,.134,.94,.124,.49,.106,.11,.044),M(15902583,-.074,1.183,0,.194),M(g?Nn:ji,-.099,1.279,0,.223,.15,.22);else{y(x,0,.465,0,P,.434,.965,.108);let U=f?.91:l==="sedan"?1.67:P-.12,k=f?P/2-.49:0;y(x,k,(A+.59)/2,0,U,A-.59,.94,.088);let X=u?6:f?1:m?2:3;for(let nt=0;nt<X;nt++)y(2377820,k+U*((nt+.5)/X-.5),A-.305,0,U/X-.055,.398,.955,.038);if(y(Tc,k,A,0,U,.069,.925,.032),f&&y(l==="truck"?12570065:Nn,-.46,l==="truck"?.906:.69,0,1.86,l==="truck"?.905:.198,.949),l==="ambulance"){y(ji,0,1.466,0,.45,.136,.293);for(let nt of[0,1])y(ji,-.78,.785,.495,nt?.107:.337,nt?.337:.107,.043)}(u||l==="angkot")&&(y(Nn,.34*P,.86,.492,.5,A-.497,.043),v=y(x,.34*P,.86,.52,.495,A-.504,.04)),y(Tc,0,.475,.487,P-.1,.065,.018)}let w=p?.52:P/2,F=M(ji,-w,.49,p?.089:.357,.063,.085,.079),D=M(16756500,w,.5,p?.09:.376,.065,.079,.076);for(let U of[F,D])U.material=U.material.clone();let B=l==="kidsBike"?.69:1;d.scale.setScalar(B);let N=5,S=Math.max(4,t.length),L=N*S;r.push(U=>{let k=Zu(U),X=k.travel*L;d.position.set((X-c*N+L*2+L/2)%L-L/2-.65,.016,-2.85);for(let nt of _)nt.rotation.z=-X/(I*B);h.position.y=k.stop?0:.015*Math.sin(X*3),F.material.emissive.setHex(k.brake?ji:0),D.material.emissive.setHex(k.stop&&Math.sin(U*10)>0?16754176:0),v&&(v.position.x=.34*P-.49*Math.max(0,Math.min(1,U%10*3,(3-U%10)*3)))})})}var Ze=16773069,Te=9982775,He=2438990,Ei=12076078,Rr=16757816,{cos:Ec,sin:Xs,PI:$o}=Math;function Ex(i){let t=i>>>0,e=()=>(t=Math.imul(t,1664525)+1013904223>>>0)/4294967296;return Array.from({length:13},(n,s)=>({x:(s-6)*2.93,floors:2+Math.floor(e()*5),color:[16037224,6461358,13990242,7582611,16766101][Math.floor(e()*5)]}))}function Ac(i,t){let e=.5-.5*Ec($o*t),n={};for(let o of["door","lamp","awning","fan","rain","wind"])n[o]=Number(i.previous[o])*(1-e)+Number(i[o])*e;let s=Number(i.previous.fan),r=Number(i.fan);return n.angle=i.fanStart+(i.fanPhase-i.fanStart)*(t-(r-s)*Xs($o*t)/$o),n}function $u(i,t,e){let{box:n,orb:s,cylinder:r,sign:o,tree:a,plant:l,pane:c,shade:u}=e,f=t.siteState,{place:p,kind:m,view:g,accent:x}=f,d=[],h=g!=="outside",b=m==="road"||m==="fuel",y=["river","field","play"].includes(m),M=7515745;if(n(h?14925201:b?14009772:M,0,-.105,0,60,.21,40),b){if(p==="simpang"){n(4805733,0,.005,-6.7,2.44,.01,6);for(let _=0;_<7;_++)n(Ze,1.666,.022,-3.79+_*.306,.551,.008,.146)}for(let{x:_,floors:v,color:w}of Ex(f.seed)){if(p==="simpang"&&_===0)continue;let F=p==="kompleks"?2.8:v*1.58;n(w,_,F/2,-8,2.82,F,3),n(Ze,_,F,-8,2.88,.153,3.12);for(let D=.95;D<F;D+=1.58)for(let B of[-.68,0,.68])n(t.time==="night"?16764530:3165293,_+B,D,-6.47,.464,.749,.058);p==="kompleks"&&(n(Ei,_,3,-8,3,.46,3.47),n(Te,_,.9,-6.37,.73,1.8,.19))}n(4805733,0,.008,-2.85,48,.016,2.66);for(let _=-12;_<=12;_++)n(Ze,1.55*_,.018,-3.89,.803,.008,.067);for(let _=-11;_<=11;_++)n(_%2?Ze:He,_*.67,.064,-1.46,.67,.128,.168);if(p==="halte"||m==="fuel"){n(x,0,3.42,-5.25,5.73,.241,1.74);for(let _ of[-1,1])n(He,2.08*_,1.7,-5.55,.146,3.4,.181),m==="fuel"&&(n(Ei,_,1,-5.34,.78,2,.76),n(Ze,_,1.423,-4.94,.59,.431,.064));if(m!=="fuel"){n(Te,0,.75,-5.32,3.4,.123,.493);for(let _ of[-1,1])n(He,_,.36,-5.32,.128,.72,.38)}}o(f.sign,x,0,3.69,-4.36,4.335,.68);for(let _ of[-1,1])a(3.09*_,-4.66,1.12),r(He,1.94*_,1.68,-4.53,.056,3.36);Ju(i,f.traffic,e,d)}else if(y){for(let _=-4;_<=4;_++)s(_%2?5150070:5348997,_*3.3,0,-13,4,3.5+Ec(_*3+f.seed),3),a(_*2.42,-7+.5*Xs(_),.82+.24*Ec(_));if(m==="play"){for(let _ of[-1,1])r(Ei,_*1.51,1.51,-3,.076,3.02);n(Rr,0,3,-3,3.2,.132,.165);for(let _ of[-.71,.71]){let v=new pe;i.add(v),v.position.set(_,3,-3);for(let w of[-1,1])v.add(r(He,.37*w,-1.1,0,.025,2.2));v.add(n(x,0,-2.2,0,.86,.136,.463,.055)),d.push((w,F)=>v.rotation.x=.329*Xs(w*2+_)*(1+.3*F.wind))}}else if(m==="river"){n(3378599,0,.021,-4,36,.04,4);for(let _=0;_<24;_++){let v=s(9887709,(_%6-3)*1.32,.043,-2.39-.91*(_%4),.36,.008,.043);d.push(w=>v.position.x=(_%6-3)*1.32+.57*Xs(w+_))}n(Te,0,.112,-4,1.42,.15,4.6);for(let _ of[-1,1]){for(let v=0;v<5;v++)r(Te,_*.685,.518,-2-v,.052,1.02);n(Te,_*.685,1,-4,.084,.084,4.23)}}else for(let _=0;_<6;_++){n(10399552,0,.065*_,-2-_*.762,22,.26,.717);for(let v=-12;v<=12;v++){let w=s(v%3?12436544:15385928,v*.38,.29+_*.065,-2-_*.762,.149,.243,.102);d.push((F,D)=>w.rotation.z=.143*Xs(F*2+v)+D.wind*.37)}}for(let _ of[-1,1])r(Te,_*1.77,1.84,-6,.052,3.68);o(f.sign,x,0,3.7,-6,3.86,.632)}else{n(14332547,0,-.056,.1,h?11:3.1,.116,9);for(let D=-5;D<7;D++)n(11634276,0,.004,D*.737,h?10.9:3.1,.004,.016);for(let D of[-1,1])n(h?16769971:16766359,D*2.47,2,-3.15,3.22,4,.21),n(x,D*2.47,.354,-3.15+.129,3.22,.708,.098),c(D*1.72,1.88,-3.15+.144,1.25,1.57),n(Te,D*.883,1.389,-3.15+.156,.122,2.78,.131),h||(a(D*3.16,-1.77,1.27),l(D*1.52,0,-1.61,.93));n(Ze,0,3.36,-3.15,1.78,1.29,.21),n(Te,0,2.77,-3.15+.15,1.87,.12,.131),n(h?9688801:5074295,0,1.74,-6,4,3.6,.14),n(h?M:13144930,0,.011,-4.55,3,.018,3.22),h?a(0,-5,.877):n(Te,0,.684,-4.681,1.72,1.365,.6);let v=new pe;i.add(v),v.position.set(0,0,-3.15+.264),v.add(n(x,0,1.36,0,1.708,2.72,.092,.042)),v.add(n(3165293,0,1.929,.053,1.326,1.132,.052));for(let D=0;D<4;D++)v.add(n(Te,0,.243+D*.215,.058,1.36,.142,.053));v.add(s(Rr,.667,1.16,.124,.083)),d.push((D,B)=>v.position.x=(h?1:-1)*1.714*B.door),o(f.sign,x,0,3.465,-3.15+.309,4.02,.667);let w=s(16763738,0,2.987,-3.15+.399,.114);w.material=w.material.clone();let F=new zs(16761208,0,6);if(F.position.set(0,2.9,-2.43),i.add(F),d.push((D,B)=>{F.intensity=19*B.lamp,w.material.emissive.setHex(16764010),w.material.emissiveIntensity=2*B.lamp}),h){n(16769971,0,5.87,-3.15,11,3.86,.22);for(let B of[-1,1])n(16769971,B*4,3,0,.2,7,9);let D=new pe;i.add(D),D.position.set(0,4.39,-2.65);for(let B=0;B<3;B++){let N=new pe;D.add(N),N.rotation.z=B*$o*2/3,N.add(n(x,0,.299,0,.163,.58,.065,.03))}s(Rr,0,4.39,-2.57,.124),d.push((B,N)=>D.rotation.z=N.angle)}else{for(let B=1;B<f.floors;B++){n(Ze,0,4+(B-.5)*2.34,-4.38,8.12,2.34,2.65);for(let N=-2;N<=2;N++)c(N*1.435,4+(B-.5)*2.34,-3,1.079,1.36,x)}let D=4+(f.floors-1)*2.34;if(n(x,0,D,-4.28,8.45,.231,3.5),f.roof==="tile")for(let B of[-1,1])n(Ei,0,D+.43,-4.28+B*.903,8.55,.169,2.163).rotation.x=B*.415;m==="prayer"&&s(3310685,0,D+.77,-4.28,1.26,1.29,1.26);for(let B=-6;B<=6;B++){let N=n(B%2?Ze:x,B*.397,3.939,-2.7,.398,.094,1);d.push((S,L)=>{N.scale.z=.23+1.26*L.awning,N.position.z=-2.994+N.scale.z/2,N.rotation.x=.15})}}if(!h&&["office","clinic","school","station"].includes(m)){r(He,-2.08,1.55,-1.259,.038,3.1);for(let D of[0,1])n(D?Ze:Ei,-1.61,2.91-D*.287,-1.259,.94,.287,.027)}if(!h&&m==="station"&&(s(He,0,4.97,-2.595,.521,.521,.106),s(Ze,0,4.97,-2.5,.446,.446,.055),n(He,0,5.125,-2.413,.043,.31,.028),n(He,.116,4.97,-2.413,.232,.043,.028)),!h&&m==="school")for(let D of[-1,1])n(Ze,D*2.386,1.98,-2.38,.204,3.96,.204);Ax(h?g:m,e,x,h)}let P=i.background.clone(),A=i.children.find(_=>_.isDirectionalLight),I=7768219,E=i.children.filter(_=>_.userData.wind);i.userData.tick=(_,v)=>{let w=Ac(f,v);h||(i.background.copy(P).lerp(new Ft(I),.48*w.rain),A.intensity=(f.time==="night"?1:2.15)*(1-.4*w.rain),E.forEach((F,D)=>F.rotation.z=w.wind*.19*Xs(3*_+D)));for(let F of d)F(_,w)}}function Ax(i,{box:t,cylinder:e,orb:n,sign:s,plant:r},o,a){let l=a?1.48:1.95,c=-1.81;if(i==="class"){s("2 + 3 = 5",1401678,-1.41,2.05,-2.651,1.51,.78);for(let u of[-1,1]){t(Te,u*l,.889,c,1.112,.109,.76);for(let f of[-1,1])t(Te,u*l+f*.414,.425,c,.099,.85,.591);t(o,u*l,.506,c+.616,.672,.112,.434),t(o,u*l,.834,c+.798,.672,.652,.097);for(let f of[-1,1])t(He,u*l+f*.246,.249,c+.616,.07,.501,.314)}}else if(["shop","books","food"].includes(i)){for(let u of[-1,1])t(Te,l+u*.556,1,c,.072,2,.5);for(let u=0;u<3;u++){t(Te,l,.279+u*.6,c,1.16,.08,.51);for(let f=0;f<5;f++)t([Ei,Rr,o,Ze,He][f],l-.414+f*.205,.514+.6*u,c,.179,.39,.258,.018)}if(i==="food")t(o,-l,.565,c,1.3,1.13,.769,.064),s("BUKA",Ei,-l,.61,c+.413,.963,.38),e(11191503,-l,1.408,c,.416,.55),e(He,-l,1.705,c,.44,.063),n(Te,-l,1.775,c,.075);else if(a){t(Te,-l,.91,c,1.207,.102,.754);for(let u of[-1,1])t(Te,-l+u*.45,.454,c,.12,.899,.54)}}else if(i==="living")for(let u of[-1,1])t(o,u*l,.42,c,1.15,.82,.92,.142),t(o,u*l,1.03,c-.33,1.15,.74,.264,.12),t(Rr,u*l,1,c,.62,.495,.218,.091).rotation.z=.2*u;else if(i==="bath")t(Ze,l,.46,c,.78,.92,.581),n(10670045,l,1,c,.53,.199,.409),e(He,l,1.213,c-.22,.05,.433),t(7648972,-l,1.37,c,.91,2.74,.11);else if(i==="garage"){t(He,l,.868,c,1.1,1.735,.586);for(let u=0;u<4;u++)t(Ei,l,.269+u*.4,c+.302,.958,.315,.076);for(let u=0;u<3;u++)e(He,-l,.14+u*.28,c,.5,.277)}else if(i==="clinic"){for(let u of[-1,1])t(12594745,l,1.87,-2.742,u===1?.31:.92,u===1?.92:.31,.104);a&&t(Ze,-l,.537,c,1.09,1.07,.821,.09)}else if(i==="prayer")for(let u=-2;u<=2;u++)t(o,u*.814,.012,.189,.762,.012,1.477);else i==="office"||i==="station"?(t(Te,l,.584,c,1.229,1.168,.728),s(i==="station"?"LOKET":"PIKET",o,l,.817,c+.387,1.13,.352)):a||r(-l,0,c,1.045)}var jo=i=>!!i.siteState||Object.hasOwn(Jo,i.world),Ee=i=>i.siteState?i.siteState.view!=="outside":jo(i)&&Jo[i.world].indoor,{PI:Cx,sin:Ki,cos:Pr}=Math,xe=16773582,bn=9982775,Ne=2438990,Ai=16756275,Cc=4297575;function ju(i,t,e=0){let n=t.world,s=t.builder||{},r=t.siteState?.accent||s.accent||Jo[n].accent,o=t.time==="night",a=t.time==="evening",l=t.weather==="rain",c=o?16764530:7453390,u=o?2241386:l?8494263:a?16757883:9165041;i.background=new Ft(u),i.fog=new Po(u,17,38),i.add(new ii(o?12965887:16775935,16765613,o?1.3:1.7));let f=new Un(a?16760195:16772821,o?1:2.15);f.position.set(-5,8,4),i.add(f);let p=new Map,m=new Map;function g(N,S,L,U,k){p.has(S)||p.set(S,new ue({color:S,roughness:.79}));let X=new Xt(N,p.get(S));return i.add(X),X.position.set(L,U,k),X}let x=new Re,d=new Ue(1,12,9);function h(N,S,L,U,k,X,nt,St=0){if(!St){let Z=g(x,N,S,L,U);return Z.scale.set(k,X,nt),Z}let Dt=[k,X,nt,St].join("/");return m.has(Dt)||m.set(Dt,new Hs(k,X,nt,2,St)),g(m.get(Dt),N,S,L,U)}function b(N,S,L,U,k,X=k,nt=k){let St=g(d,N,S,L,U);return St.scale.set(k,X,nt),St}function y(N,S,L,U,k,X,nt=k){return g(new ni(k,nt,X,16),N,S,L,U)}function M(N,S,L,U,k,X,nt){h(S,L,U,k,X,nt,.105,.036);let St=document.createElement("canvas");St.width=1024,St.height=Math.round(1024*nt/X);let Dt=St.getContext("2d");Dt.fillStyle="#fff7dc",Dt.textAlign="center",Dt.textBaseline="middle",Dt.font="bold "+Math.round(.64*St.height)+"px sans-serif",Dt.fillText(N,512,St.height*.54,924);let Z=new wi(St);Z.colorSpace=Le;let it=new Xt(new Ye(X,nt),new Xe({map:Z,transparent:!0}));it.position.set(L,U,k+.055),i.add(it)}function P(N,S,L,U,k=.008){let X=b(6310200,N,k,S,L,.004,U);return X.material=new Xe({color:4203576,transparent:!0,opacity:.19,depthWrite:!1}),X}function A(N,S,L,U){y(12869697,N,S+.19*U,L,.22*U,.38*U,.156*U),y(15107665,N,S+.34*U,L,.246*U,.082*U);for(let k=-2;k<=2;k++)b(k%2?Cc:7715147,N+k*.118*U,S+(.704-.066*Math.abs(k))*U,L+.071*Pr(k)*U,.111*U,.35*U,.099*U).rotation.z=-k*.43}function I(N,S,L=1){y(bn,N,L,S,.097*L,2*L,.15*L),P(N,S,.66*L,.368*L);for(let U=-1;U<=1;U++)b([Cc,6990924,4625745][U+1],N+U*.45*L,(2.5-.414*Math.abs(U))*L,S,.637*L,.789*L,.678*L).userData.wind=!0}function E(N,S,L,U,k,X=xe){h(X,N,S,L,U,k,.106,.028),h(c,N,S,L+.062,U-.134,k-.132,.038),h(X,N,S,L+.095,.04,k,.054),h(X,N,S+.128,L+.095,U,.04,.054),h(X,N,S-k/2,L+.086,U+.14,.08,.222)}function _(N,S){if(y(Ne,N,1.73,S,.045,3.46),y(Ne,N,.224,S,.114,.448),h(Ne,N,3.45,S+.354,.094,.09,.82),h(Ne,N,3.43,S+.742,.326,.15,.464,.045),h(16767862,N,3.346,S+.742,.298,.044,.421),o){let L=new zs(16758860,3,5);L.position.set(N,3.16,S+.74),i.add(L)}}function v(){for(let N=-4;N<=4;N++){let S=N*3.6;if(o)for(let L=0;L<7;L++)b(xe,S+Ki(L*5+N),4+3*Pr(L*7+N),-11,.028);else for(let L=-1;L<=1;L++)b(xe,S+L*.62,5.72+Ki(N*5)-.21*Math.abs(L),-10,.806,.465,.62).userData.cloud=!0}}function w(N){h(7515497,0,-.101,0,50,.2,38),h(14070927,0,-.05,0,N?24:3.6,.1,19);for(let k=-3;k<=6;k++)h(11770239,0,.002,k*.85,N?20:3.6,.004,.022);let S=N?10:5.9;h(N?16768930:16764290,0,1.67,-4.67,S,3.34,3),h(r,0,.31,-3.15,S,.62,.172),h(xe,0,3.31,-4.5,S+.59,.17,3.67);let L=N?r:12077364,U=new Dn(1,1,4);U.rotateY(Cx/4),g(U,L,0,4,-4.5).scale.set((S+.84)*.707,1.37,2.69);for(let k=0;k<3;k++)h(14204577,0,.074+k*.115,-2.358-k*.247,2.32-k*.175,.148+k*.23,.605);h(xe,0,1.54,-3.06,1.524,2.43,.121);for(let k of[-1,1])h(bn,k*.342,1.514,-2.971,.664,2.264,.097),h(7749679,k*.342,.838,-2.917,.504,.684,.048),h(c,k*.342,2.013,-2.917,.491,.874,.048),b(Ai,k*.121,1.384,-2.826,.065),E(k*1.85,1.714,-3.038,1.19,1.426),N&&E(k*3.83,1.714,-3.038,1.58,1.426),h(xe,k*1.081,1.644,-2.61,.15,2.74,.15),A(k*1.43,0,-2.216,1.03),I(k*(N?5.8:3.29),-2.41,1.24);if(h(r,0,2.9,-2.793,N?4.14:2.8,.168,1.26,.045),N){M(s.sign||"SD NUSANTARA",2311531,0,3.231,-2.256,3.48,.57),y(13885157,-1.674,1.94,-1.74,.027,3.88);for(let k=0;k<2;k++)h(k?xe:15413544,-1.248,3.71-k*.25,-1.74,.84,.25,.034);b(Ai,-1.674,3.93,-1.74,.06);for(let k=-4;k<=4;k++)h(xe,k*.75,.006,1.28,.56,.011,.068)}else{for(let k=-9;k<=9;k++)Math.abs(k)>5&&h(xe,k*.344,.402,-1.62,.247,.81,.106,.045);for(let k of[-1,1])h(xe,k*2.68,.42,-1.7,1.65,.107,.1);for(let k=-4;k<=4;k++)h(k%2?xe:r,k*.536,2.55,-2.702,.532,.082,.835).rotation.x=.26;b(16768124,0,2.66,-2.389,.129)}}function F(N){h(13935214,0,-.096,0,36,.192,32);for(let L=-9;L<=8;L++){h(10910040,0,.001,L*.52,30,.002,.014);for(let U=-3;U<4;U++)h(10910040,U*2.1+L%2*1.05,.001,L*.52+.26,.016,.002,.51)}h(N?16769971:10471106,0,e?5:3,-3.82,36,e?10:6,.2),h(xe,0,.138,-3.66,36,.276,.12);let S=N?0:-.84;if(E(S,2.48,-3.61,1.914,1.834),h(o?3293547:u,S,2.48,-3.523,1.767,1.682,.013),l||t.weather==="snow")for(let L=0;L<38;L++)h(xe,S+Ki(L*9)*.765,2.48+.711*Pr(7*L),-3.511,.019,l?.092:.027,.011).rotation.z=.24;for(let L of[-1,1])for(let U=0;U<3;U++)h(U%2?xe:r,S+L*(.894+U*.13),2.447,-3.352,.154,2.178,.122,.046);if(h(bn,S,3.59,-3.33,2.73,.058,.094),N){for(let L=-5;L<=5;L++){let U=L*.855;h(r,U,.551,-3.104,.846,1.102,.954,.045),h(1593690,U,.621,-2.61,.759,.892,.074,.035),h(r,U,.621,-2.562,.705,.823,.038),h(Ai,U,.886,-2.514,.272,.051,.057),Math.abs(L)>1&&(h(bn,U,2.829,-3.345,.85,1.23,.616,.038),h(16766102,U,2.829,-3.018,.777,1.154,.066),h(bn,U+.254,2.54,-2.971,.043,.262,.047))}h(xe,0,1.171,-3.106,9.48,.151,1.208,.048),h(Ne,-1.23,1.257,-3.054,1.066,.051,.75),y(14501172,-1.23,1.5,-3.015,.342,.436,.285),y(Ne,-1.23,1.741,-3.015,.368,.054),b(Ne,-1.23,1.809,-3.015,.079);for(let L of[-1,1])h(Ne,-1.23+L*.397,1.594,-3.015,.182,.071,.119);if(h(7772075,0,1.259,-2.938,.946,.04,.561),y(11716810,.246,1.511,-3.337,.039,.518),h(11716810,.246,1.752,-3.166,.08,.08,.342),A(.744,1.249,-3,.882),t.live?.object!=="fridge"){h(12509917,1.811,1.483,-2.681,1.166,2.966,1.179,.114),h(Ne,1.811,2.115,-2.093,1.121,.035,.046);for(let L of[1.651,2.477])h(Ne,1.455,L,-2.056,.073,.421,.079,.024);for(let L=0;L<3;L++)h([Ai,r,15885891][L],1.78+.15*L,2.36+.17*L,-2.079,.141,.15,.026).rotation.z=.29*L}}else{let L=t.actors.some(X=>["sleep","lie"].includes(X.action));if(L||(h(bn,-.805,.25,-2.446,2.42,.5,1.58,.068),h(xe,-.805,.586,-2.446,2.43,.291,1.566,.107),h(r,-.428,.746,-2.446,1.722,.183,1.569,.084),h(xe,-1.605,.814,-2.446,.613,.211,1.161,.089),h(bn,-2,.67,-2.446,.115,1.334,1.64,.043)),t.live?.object!=="wardrobe"){h(bn,1.757,1.424,-2.925,1.37,2.848,1.044,.087);for(let X of[-1,1])h(14722661,1.757+X*.315,1.474,-2.378,.608,2.583,.092,.04),b(Ai,1.757+X*.117,1.422,-2.298,.057)}let U=L?.976:.831,k=L?-1.436:-1.966;h(bn,U,.364,k,.628,.728,.595,.038),y(Ai,U,.96,k,.041,.475),y(16763492,U,1.245,k,.153,.319,.288);for(let X of[-1,1])for(let nt=0;nt<3;nt++)b(16768625,X*(.31+.135*nt),.01,2.032,.06,.008,.064);L&&(h(bn,0,.374,-1.88,1.752,.748,.114,.052),h(r,0,.009,2.28,2.52,.016,.398,.007))}}function D(N){h(4805733,0,-.12,0,42,.24,22);for(let S of[-1.69,1.69])h(xe,0,.003,S,34,.006,.074);for(let S=-13;S<=13;S++)h(16766057,S*1.29,.003,1.18,.741,.006,.061);h(11120556,0,.101,-3.223,38,.202,2.371);for(let S=-20;S<=20;S++)h(S%2?xe:Ne,S*.634,.088,-2.017,.631,.176,.111);if(N){for(let S=-6;S<=6;S++){let L=S*2.899,U=4.43+2.26*(1+Ki(S*41)),k=[14251347,7251116,16761970,6520983][(S+8)%4];h(k,L,U/2,-5.794,2.857,U,3.062);for(let X=3;X<U-.35;X+=.831)for(let nt=-1;nt<=1;nt++)h(o&&Pr(X*S+nt)>-.2?16763738:3165293,L+.776*nt,X,-4.241,.501,.531,.057);h(Ne,L,1.19,-4.213,2.477,1.958,.121);for(let X of[-1,1])h(c,L+X*.621,1.19,-4.142,1.145,1.771,.035);M(S===0&&s.sign?s.sign:["KOPI","ROTI","BUKU","KIOS"][(S+8)%4],S%2?Ne:r,L,2.401,-4.047,2.411,.477);for(let X=-4;X<=4;X++)h(X%2?xe:r,L+X*.29,2.031,-3.923,.286,.079,.674).rotation.x=.23}for(let S=-4;S<=4;S++)_(S*5+1.45,-2.667),I(S*5-1.46,-3.184,.835);for(let S=-3;S<=3;S++)h(xe,2.03,.005,S*.45,1.248,.01,.196)}else{for(let S=-6;S<=6;S++)b(S%2?4624257:7120739,S*3.3,0,-10,3.5,3.2+Ki(S*2),3),I(S*2.7+.548,-5.76,1+.2*Ki(S)),_(S*5+2.16,-2.967);h(8885919,0,.73,-2.558,38,.206,.109);for(let S=-12;S<=12;S++)h(Ne,S*1.204,.452,-2.586,.087,.57,.114);for(let S of[-1,1])h(Ne,S*1.24,1.932,-3.565,.091,3.68,.124);M(s.sign||"KOTA   \u2191",r,0,3.571,-3.49,2.92,.833)}}if(t.siteState){Ee(t)||v(),$u(i,t,{box:h,orb:b,cylinder:y,sign:M,tree:I,plant:A,pane:E,shade:P});return}if(e>=2){for(let N of[-1,1]){if(n==="school"&&h(7622713,N*2.22,.044,-1.38,1.25,.088,1.46,.042),n==="house"||n==="school")for(let S=0;S<16;S++){let L=N*((n==="school"?1.67:1.89)+S*.069),U=-1.38+.53*Ki(S*8);b(S%3?Cc:10275921,L,.112,U,.063,.18,.043).rotation.z=.5*Pr(S),S%3===0&&b(S%2?Ai:16737392,L,.254,U,.079),S%4===0&&b(9667702,L,n==="school"?.11:.044,U+.158,.122,.07,.083)}if(n==="highway"||n==="city"){y(bn,N*2.12,2.56,-3.82,.044,5.12);for(let S=0;S<14;S++){let L=(S+.5)*.152;h(Ne,L*N,4.74+.082*L*L,-3.82,.16,.018,.019).rotation.z=N*.162*L}}}if(n==="bedroom"||n==="kitchen"){let N=n==="bedroom"?1.24:-1.48;h(bn,N,3.61,-3.51,1.25,.074,.36);for(let S=0;S<4;S++)h([r,Ai,xe,13330004][S],N-.45+S*.129,3.83,-3.48,.118,.353,.18);A(N+.317,3.65,-3.48,.53)}}v();let B={box:h,orb:b,cylinder:y,sign:M,tree:I,plant:A,pane:E,shade:P};wc.includes(n)?Xu(t,B):n==="house"||n==="school"?w(n==="school"):Ee(t)?F(n==="kitchen"):D(n==="city"),t.live&&qu(i,t,B)}var Ku={gaits:{stroll:[4.6,.31,-.035,.026],march:[8,.68,0,.085],tiptoe:[6,.23,.12,.021],jog:[9,.51,.095,.072],sprint:[16,.89,.26,.115],interval:[12,.72,.18,.091]},actions:["sit","write","readPhone","readWA","replyWA","call","chat","raise","point","sleep","lie","hold"],views:["auto","window","exterior"],models:["touring","city","sport","classic"]};var Bn=(...i)=>new z(...i),{sin:Je,cos:Ko,PI:Ci}=Math,Qu=i=>Ku.gaits[i.action],Rc=i=>["sleep","lie"].includes(i?.action),$e=i=>i==="park"?.0205:["street","village","mountains"].includes(i)?.03:0;function Ir(i,t){return i.umbrella??(!Ee(t)&&t.weather==="rain"&&["walk","stroll","march","tiptoe"].includes(i.action)&&["none","phone","flower"].includes(i.prop))}function tf({root:i,torso:t,head:e,neck:n,arms:s,legs:r,blue:o,skin:a,box:l,node:c,limb:u,hairGroup:f}){let p=new Map;function m(x,d,h){if(!p.has(x)){let y=c(d);p.set(x,{g:y,update:h(y)})}let b=p.get(x);return b.g.visible=!0,b.update}let g=(x,d)=>{let h=u(x,o,a,.18,!1,l);return(b,y,M,P=.395)=>h(Bn(d*.378,.681,0),Bn(b,y,M),Bn(d,-1,0),P)};return(x,d,h,b,y,M=d.speaker)=>{p.forEach(E=>E.g.visible=!1),n.position.z=0,f.visible=!0,i.rotation.x=0,i.rotation.z=0;let P=x.action,A={left:-.65,right:.65,up:-.32,down:.36,camera:0};if(x.lookAt||P==="chat"){let E=x.lookAt||(y?"partner":"camera");["up","down"].includes(E)?n.rotation.x=A[E]:n.rotation.y=(A[E]??y*.93)-i.rotation.y+.035*Je(h*3)}P==="chat"&&M===x.name&&(n.rotation.x+=.083*Je(h*6),s[0].visible&&(s[0].rotation.x=-.86+.28*Je(8*h))),x.helmet&&(f.visible=!1,m("helmet",e,E=>{l(E,1270663,0,.352,-.046,1.046,.43,.966,.204),l(E,16757542,0,.493,0,.137,.168,.919,.068),l(E,2109508,0,.206,.389,1.002,.074,.31,.035);for(let _ of[-1,1])l(E,1270663,_*.458,.059,-.048,.169,.495,.674,.082),l(E,16757542,_*.542,-.022,.054,.047,.146,.144,.023)})),Ir(x,d)&&(s[0].visible=!1,m("umbrella",t,E=>{g(E,-1)(-.509,.397,.31);let w=c(E,-.509,0,.31);l(w,3553618,0,1.442,0,.043,2.344,.043,.021),l(w,16755491,0,.351,0,.079,.342,.079,.037);let F=c(w,0,2.19,0),D=Ci/6,B=1.44;for(let N=0;N<12;N++){let S=(N-.5)*D,L=new Xt(new Ue(1,8,14,S,D,0,B),new ue({color:N%2?16760114:14895941,side:Pn}));L.scale.set(.932,.424,.932),F.add(L);let U=Array.from({length:15},(k,X)=>{let nt=B*X/14;return Bn(-.93*Ko(S)*Je(nt),.421*Ko(nt),.93*Je(S)*Je(nt))});F.add(new Xt(new qi(new Ti(U),16,.008,5,!1),new ue({color:6629682})))}l(F,3617357,0,.439,0,.07,.107,.07,.03)}));let I=d.live;if(I?.change){i.rotation.y=0,t.position.y=.94,t.rotation.x=0,s[1].visible=!1,n.rotation.y=.56;let[E,_,v]=Gu(d,b);m("reach-panel",t,w=>{let F=g(w,1);return w.children.at(-1).userData.panelHand=!0,F})(E,_-.94,v,.427)}if(I?.route){let{center:[E,_,v],feet:w}=Wu(I.route,b);i.position.set(E,_,v),i.rotation.y=Ci/2,r.forEach(D=>D.visible=!1);let F=m("route",i,D=>[-1,1].map(B=>u(D,3421778,3421778,.238,!0,l)));w.forEach(([D,B,N],S)=>{let L=S?.16:-.16;s[S].rotation.x=(S?1:-1)*.42*Je(b*7*Ci),F[S](Bn(L,.94,0),Bn(L+v-N,.075+B-_,D-E),Bn(0,0,1),.537)})}if(["sit","write"].includes(P)){t.position.y=.6515,r.forEach(_=>_.visible=!1);let E=I?.activity==="sofa";I?.activity&&(i.rotation.y=0),m(E?"sofa":"chair",i,_=>{if(E){l(_,2592135,0,.304,-.023,2.37,.56,.79,.11),l(_,2127476,0,.859,-.34,2.38,1.04,.27,.122);for(let v of[-1,1])l(_,3845283,v*1.056,.582,0,.271,.586,.863,.118)}E||(l(_,8409138,0,.524,0,.903,.12,.697,.055),l(_,10774083,0,.934,-.334,.893,.895,.119,.052));for(let v of[-1,1]){if(!E)for(let w of[-.236,.236])l(_,6833461,v*.35,.24,w,.091,.48,.091,.03);u(_,3290707,3290707,.246,!0,l)(Bn(v*.176,.652,0),Bn(v*.189,.075,.504),Bn(0,1,1),.414)}})}if(I?.activity==="eat"){s[1].visible=!1;let E=.5-.5*Ko(b*4*Ci);n.rotation.x=.18+.12*E,m("meal",t,_=>{l(_,11955e3,0,.14,.89,1.68,.094,.651,.042);for(let D of[-1,1])l(_,8867380,D*.687,-.28,.89,.112,.743,.46,.04);l(_,16774351,0,.21,.82,.61,.062,.43,.03),l(_,16297273,0,.277,.821,.347,.105,.227,.051);let v=l(_,10994638,0,0,0,.267,.041,.062,.019),w=l(_,16102199,0,0,0,.108,.07,.089,.032),F=g(_,1);return D=>{let B=.372+.976*D,N=.746-.32*D;F(.235,B,N,.446),v.position.set(.125,B,N),w.position.set(.02,B+.05,N),w.visible=D<.97&&Je(b*4*Ci)>=0}})(E)}if(P==="write"&&(s.forEach(E=>E.visible=!1),n.rotation.x=.44,m("desk",t,E=>{l(E,12548170,0,.133,.728,1.46,.094,.779,.037);for(let F of[-1,1])l(E,3686994,F*.61,-.28,.741,.115,.743,.551,.046);l(E,16773322,0,.192,.684,.723,.022,.51,.009),g(E,-1)(-.31,.303,.603);let _=g(E,1),v=l(E,1655163,0,0,0,.049,.392,.049,.02);v.rotation.z=-.34;let w=Array.from({length:3},(F,D)=>l(E,2705525,-.1,.207,.78-D*.079,.4,.008,.014,.003));return F=>{let D=Math.min(2,Math.floor(F*3)),B=F*3-D,N=-.1+.4*B,S=.78-D*.079+.012*Je(F*90);v.position.set(N+.065,.391,S),_(N+.065,.36,S,.506),w.forEach((L,U)=>{L.scale.x=U<D?1:U===D?B:0,L.position.x=-.1+.2*L.scale.x})}})(b)),["readPhone","readWA","replyWA","call"].includes(P)){s[1].visible=!1;let E=P==="call",_=P==="replyWA";_&&(s[0].visible=!1),n.rotation.x=E?.04+.07*Je(7*h):.365+.018*Je(h*6),n.rotation.y=E?.09:.13,m(P,t,v=>{let w=c(v,E?.507:.098,E?1.207:.766,E?.095:.567);w.userData.eyeTarget=!0,w.rotation.y=E?Ci/2:0,w.rotation.x=E?0:-.339,l(w,1515576,0,0,0,.222,.393,.056,.023),l(w,4290168,-.053,.13,.03,.071,.079,.015,.007),l(w,1655617,0,0,-.031,.195,.354,.012,.005);let F=[];for(let B=0;B<4;B++)F.push(l(w,B%2?6544278:16054527,B%2?.023:-.023,.115-B*.069,-.04,.131,.048,.009,.004));E?g(v,1)(.587,1.099,.082):g(v,1)(.214,.667,.548);let D=_&&g(v,-1);return(B,N)=>{D&&D(-.015+.033*Je(14*B),.659,.51+.036*Je(28*B)),F[3].visible=!_||N>.68,E||(w.position.y=.766+.007*Je(B*5))}})(h,b)}if((P==="raise"||P==="point")&&(s[1].visible=!1,P==="point"&&!x.lookAt&&(n.rotation.y=.54),m(P,t,E=>{let _=g(E,1),v=l(E,a,0,0,0,.076,.212,.076,.037);return(w,F)=>{let D=.5-.5*Ko(Ci*Math.min(1,w*3)),B=P==="point"?.52+.469*D:.564,N=P==="point"?.266+.465*D:.322+1.038*D;E.scale.x=F,_(B,N,.206),v.visible=P==="point",v.rotation.z=-1.48,v.position.set(B+.136,N+.023,.206)}})(b,x.lookAt==="left"?-1:1),x.lookAt==="left"&&(s[0].visible=!1,s[1].visible=!0)),Rc(x)){i.rotation.set(-Ci/2,0,0);let E=.305,_=.249;i.position.set(0,$e(d.world)+(E+_)*i.scale.x,1.369*i.scale.x),n.position.z=.36*e.scale.z+.122-_,n.rotation.x=0,n.rotation.y=0,n.rotation.z=P==="sleep"?.137:.02,m("bed",i,v=>{l(v,4687782,0,1.369,-_-E/2,1.472,3.321,E,.087),l(v,16772551,0,2.24,-_+.061,1.145,.975,.122,.057)})}}}var Dr={family:{kakek:["receding","#D6D4CC","#487387",1.01],nenek:["bun","#ECE2D9","#8466AC",.94],bapak:["sidepart","#342536","#2860A2",1.04],ibu:["bob","#39232A","#CB455F",.98],tante:["ponytail","#743C31","#258D81",.99],om:["spiky","#242134","#BC692F",1.02],adik_laki_laki:["curly","#432934","#199FD0",.79],adik_perempuan:["pigtails","#48272C","#DD639A",.77],bayi:["tuft","#513136","#E6AC48",.56]},styles:["crop","bun","receding","sidepart","bob","ponytail","spiky","curly","pigtails","tuft","long","buzz"],hands:{phone:1,flower:1,box:2},vehicles:["bicycle","motorcycle","car","bus","angkot"],times:["morning","noon","evening","night"],weather:["clear","rain","snow","fog","cloudy"]};var ef={ages:{baby:[.51,1.36,1.12],toddler:[.64,1.23,1.07],child:[.79,1.11,1],teen:[.93,1,.94],youngAdult:[1,.95,.98],adult:[1.06,.94,1.07],senior:[.98,.99,1.02]},cuts:["messyFringe","waves","coils","layeredBob","braids","tuft","sidepart","bun","buzz","ponytail","long","receding"],tops:["tee","schoolUniform","sweater"],bottoms:["shorts","trousers"],shoes:["sneakers","school","boots"],gear:["glasses","watch","backpack","cap","hijab"]};var ts=i=>ef.ages[i.ageGroup],Pc=i=>({softAngular:.19,square:.145,round:.27})[i.head.shape];function Ic(i,t,e=0){let n=i.attributes.position;for(let s=0;s<n.count;s++){let r=n.getY(s)+e,o=Math.exp(-((r+.12)**2)/.012)*.075*t.head.cheek;n.setX(s,n.getX(s)*(1+o-(.04+.15*t.head.jaw)*Math.max(0,-r/.41)**2))}i.computeVertexNormals()}function Qi(i,t,e,n,s,r,o,a){let l=new Xt(new Ue(1,16,12),new ue({color:t,roughness:.68}));return l.position.set(e,n,s),l.scale.set(r,o,a),i.add(l),l}function nf(i,t,e,n,s,r,o){let a=i.dna,l=m=>a.gear.includes(m),c=3156028,u=i.hair,f=a.cut,p=a.outfit.top==="schoolUniform";if(l("hijab")){r(e,5400480,0,.017,-.119,.986,.989,.86,.28),r(e,5400480,0,.353,.178,.909,.252,.449,.122);for(let g of[-1,1])r(e,5400480,g*.416,-.104,.136,.17,.842,.55,.084).rotation.z=g*.075;r(e,5400480,0,-.419,.041,.867,.302,.726,.145),Qi(e,16371313,.19,-.401,.404,.052,.052,.022)}else if(l("cap"))o(e,{style:"buzz"},u,r),r(e,i.shirt,0,.367,-.012,.945,.344,.846,.168),r(e,c,0,.236,.382,.827,.062,.384,.03),Qi(e,16770213,0,.38,.411,.076,.076,.019);else if(["coils","messyFringe","waves","layeredBob","braids"].includes(f)){o(e,{style:f==="layeredBob"?"bob":"buzz"},u,r);for(let m=-3;m<=3;m++){let g=.347-.054*Math.abs(m/3)+.026*Math.cos(m*3);if(f==="coils")for(let x=-1;x<=1;x++)Qi(e,u,m*.118,g+.057,x*.254,.143,.148,.173);else{let x=f==="messyFringe"?.173+.044*Math.sin(m*4):.149;Qi(e,u,m*.108,g+.017,.296,.104,x,.12).rotation.z=f==="waves"?.81:.42*Math.cos(m*2),Qi(e,u,m*.109,g+.052,-.02,.139,.136,.29)}}if(f!=="layeredBob"){r(e,u,0,.148,-.289,.846,.57,.255,.12);for(let m of[-1,1])Qi(e,u,m*.372,.206,-.171,.099,.206,.225)}if(f==="braids")for(let m of[-1,1])for(let g=0;g<8;g++)Qi(e,g===6?i.shirt:u,m*(.43+.025*(g%2)),.18-.102*g,-.144,.097,.095,.109)}else o(e,{style:f},u,r);if(l("glasses")){for(let m of[-1,1]){let g=new Xt(new Fs(.127,.012,8,36),new ue({color:c}));g.position.set(m*.157,-.008,.388),t.add(g),r(t,c,m*.346,.015,.225,.022,.025,.37,.01).rotation.y=-m*.38}r(t,c,0,.008,.389,.067,.02,.02,.009)}if(l("backpack")){r(n,1521492,0,.39,-.343,.69,.791,.336,.119),r(n,13529399,0,.256,-.527,.531,.314,.091,.044);for(let m of[-1,1])r(n,1521492,m*.256,.532,.233,.083,.556,.115,.039)}if(p){for(let m of[-1,1])r(n,16776174,m*.103,.701,.256,.186,.148,.048,.021).rotation.z=m*.52;r(n,11873859,0,.497,.282,.082,.348,.051,.021),r(n,13840704,0,.678,.299,.092,.091,.052,.019).rotation.z=.785}else for(let m=0;m<3;m++)r(n,m===1?16764769:16708826,0,.159+m*.053,.25,.557,.029,.015,.007);for(let m of[-1,1])r(n,i.shirt,m*.151,.031,.231,.219,.036,.042,.017).rotation.z=m*.084}function Qo(i,t,e,n,s){let r=[];for(let o=0;o<5;o++){let a=o===4,l=e(i,a?-s*.099:(o-1.5)*.05,a?-.036:-.104,a?.09:.025),c=[.099,.118,.107,.088,.105][o],u=e(l,0,-c*.53,0);for(let f of[l,u])t(f,n,0,-c*.25,0,a?.065:.047,c*.59,.064,.021);r.push({first:l,mid:u,thumb:a,j:o})}return(o,a=!1)=>{for(let{first:l,mid:c,thumb:u,j:f}of r)l.rotation.z=u?-s*.54:(f-1.5)*(a?.18:.025),l.rotation.x=u?o*.5:-o*.72,c.rotation.x=u?o*.72:-o}}var Sn=(...i)=>new z(...i),je=[-1,1],ve=2697275,es=11322573,{sin:Dc,cos:Lr,PI:ns}=Math;function Uc(i,t,e,n,s,r){let o=new Xt(t,new ue({color:e,roughness:.68}));return i.add(o),o.position.set(n,s,r),o}function ta(i,t,e,n,s,r,o){return Uc(i,new Fs(r,o,10,36),t,e,n,s)}function Nc(i,t,e,n){let s=t.style||"crop";if(["kakek","nenek"].includes(t.role)){for(let r of je)ta(i,ve,r*.156,0,.389,.112,.009);n(i,ve,0,0,.39,.084,.017,.017,.007)}if(t.role==="bayi"&&i.scale.setScalar(1.2),s==="tuft"||s==="receding"){if(s==="tuft")n(i,e,0,.421,.08,.14,.19,.14,.067).rotation.z=-.61;else for(let r of je)n(i,e,r*.37,.23,-.09,.15,.29,.46,.07);return}n(i,e,0,.326,-.038,.889,s==="buzz"?.225:.328,.796,s==="buzz"?.11:.145);for(let r of je)n(i,e,r*.388,.145,-.029,.104,.26,.43,.051);if(s!=="buzz"){if(["long","bob","ponytail","pigtails"].includes(s)){let r=s==="long"?.98:.59;n(i,e,0,.19-r/2,-.32,.905,r,.27,.119);for(let o of je)if(s==="bob"||s==="long")n(i,e,o*.41,.23-r/2,0,.15,r,.44,.072);else if(s==="pigtails"||o===1){let a=s==="ponytail"?-.364:o*.48;n(i,16204401,a,s==="ponytail"?.414:.27,-.38,.23,.17,.2,.08),n(i,e,a*1.32,s==="ponytail"?.19:.06,-.45,.309,.58,.31,.15).rotation.z=s==="ponytail"?-.46:o*.29}}for(let r=0;r<5;r++){let o=(r-2)*.15;if(s==="spiky")Uc(i,new Dn(.15,.28,8),e,o,.52,.1).rotation.z=-.33;else if(s==="curly")n(i,e,o,.38+.05*Lr(r*3),.251,.29,.29,.29,.144);else{let a=n(i,e,o,.407+.038*Lr(r*1.7),.184,.219,.237,.394,.087);a.rotation.z=s==="sidepart"?-1.08:-.5+r*.037,a.rotation.x=.12,s==="sidepart"&&(a.position.y-=.08+.17*o)}}}}function Lc(i,t,e){let n=e.clone().sub(t);i.position.lerpVectors(t,e,.5),i.scale.y=n.length()+.055,i.quaternion.setFromUnitVectors(Sn(0,1,0),n.normalize())}function zn(i,t,e,n,s,r){let o=r(i,t,0,0,0,n,1,n,n*.42),a=r(i,e,0,0,0,n*.91,1,n*.91,n*.42),l=r(i,e,0,0,0,n,n,n,n*.49),c=i.userData.shoes,u=i.userData.skin??e,f=s?r(i,c?16774106:15759417,0,0,0,c?.31:.219,.15,c?.46:.354,.064):r(i,u,0,0,0,.209,.207,.219,.1);if(s&&c){let p={boots:8933933,school:2171701,sneakers:2714281}[c];r(f,p,0,.074,0,.312,.174,.465,.078),c==="boots"&&r(f,p,0,.17,-.042,.303,.197,.326,.074);for(let m of[.095,.146])r(f,16774876,0,.162,m,.155,.018,.022,.008)}if(s&&(f.userData.sole=!0),!s&&(i.userData.grip||i.userData.freeSide)){let p=(d,h,b,y)=>{let M=new pe;return d.add(M),M.position.set(h,b,y),M},m=i.userData.freeSide||i.userData.gripSide||(i.userData.grip==="box"?-1:1);i.userData.gripSide=-m;let g=i.userData.grip,x=p(f,0,0,0);g==="box"?(x.position.set(m*.019,0,.084),x.rotation.set(-Math.PI/2,0,m*Math.PI/2,"ZXY")):g&&(x.rotation.z=-m*.69),Qo(x,r,p,u,m)(g?{box:.62,phone:.82,flower:1.24}[i.userData.grip]??1.07:.36)}return(p,m,g,x)=>{let d=m.clone().sub(p),h=d.length();if(h>2*x)throw Error("Target di luar jangkauan");d.normalize(),g.addScaledVector(d,-d.dot(g)).normalize();let b=l.position.lerpVectors(p,m,.5).addScaledVector(g,Math.sqrt(x**2-h*h/4));return Lc(o,p,b),Lc(a,b,m),f.position.copy(m),f}}function qs(i,t,e){if(i.userData.eyeTarget=!0,t==="box"){e(i,12683856,0,0,0,.78,.58,.54,.018),e(i,15187581,0,0,0,.138,.594,.555,.006);for(let n of je)e(i,6438445,n*.275,.147,.274,.121,.029,.012,.005)}else if(t==="phone")e(i,ve,0,.095,0,.208,.363,.06,.025),e(i,4627394,0,.095,.03,.178,.31,.012,.006),e(i,12122623,0,.18,.038,.13,.055,.01,.004);else{e(i,3708763,0,.124,0,.036,.58,.036,.017);for(let n=0;n<6;n++)e(i,16006248,.104*Lr(n*ns/3),.41+.104*Dc(n*ns/3),0,.148,.148,.09,.044);e(i,16761145,0,.41,.045,.144,.144,.084,.04)}}function Dx(i,t,e,n,s,r){let o=t==="bicycle",a=o||t==="motorcycle",l=t==="bus",c=o?41371:a?{sport:13973825,classic:4633517,city:16095017,touring:1926035}[s]||1926035:l?16100644:t==="car"?13904720:2076036,u=[],f=a?.395:.343,p=(x,d,h=.063,b=c)=>Lc(e(i,b,0,0,0,h,1,h,h*.42),Sn(...x),Sn(...d));for(let x of je)for(let d of a?[0]:[-.83,.83]){let h=n(i,d,f,a?x*.78:x<0&&l?-1.97:x*.98);h.userData.wheel=!0,u.push(h),ta(h,ve,0,0,0,f-(o?.044:.091),o?.044:.091).rotation.y=ns/2;for(let b=0;b<5;b++)e(h,es,0,0,0,.04,.59,o?.019:.057,.009).rotation.x=b*ns/5;e(h,ve,0,0,0,.181,.135,.135,.065)}let m=1.09;if(e(i,ve,0,m-.064,0,.425,.128,a?.426:.58,.058),a){let x=[0,.534,.135],d=[0,1.497,.546];for(let h of[[0,.395,-.78],[0,1.06,0],[0,1.03,.64]])p(h,x);if(p([0,.395,-.78],[0,1.06,0]),p([0,1,0],[0,1.03,.64]),p([0,.395,.78],d,.078,es),e(i,ve,...d,.963,.076,.076,.034),!o){let h=s==="sport",b=s==="classic";e(i,c,0,.843,-.251,.377,.362,.938,.147),e(i,ve,0,.96,-.353,.423,.133,.956,.062),e(i,c,0,.872,.512,.302,.87,.19,.088).rotation.x=h?-.26:.12;for(let y of je)e(i,16768424,y*.19,.859,-.35,.019,.061,.586,.009).rotation.x=h?.19:0,p([y*.27,1.48,.588],[y*.41,1.718,.67],.028,ve),e(i,es,y*.41,1.735,.67,.152,.105,.053,.026);if(s==="touring"&&e(i,ve,0,1.148,-.754,.55,.331,.393,.058),s==="city"&&e(i,6833456,0,1.133,.825,.475,.256,.328,.057),b&&ta(i,es,0,1.334,.816,.143,.025),h)for(let y of je)e(i,c,y*.14,.929,-.751,.113,.123,.474,.054).rotation.x=.393;e(i,ve,0,.586,0,.314,.33,.49,.115),e(i,c,0,1.326,.613,.48,.38,.296,.132),e(i,16772257,0,1.334,.757,.295,.207,.084,.041)}}else{let x=l?1.18:0,d=-x/2,h=2.85+x,b=r?2310490:10213614;l&&e(i,c,0,.76,-1.915,1.723,1.089,1.31,.094),e(i,c,0,.416,0,1.728,.212,2.92,.095);for(let y of[-.98,.98])e(i,c,0,.794,y,1.728,.69,.96,.115);e(i,ve,0,1.317,-.278,.72,.798,.145,.069),e(i,ve,0,.379,1.438,1.59,.153,.164,.064),e(i,ve,0,.68,1.458,.64,.211,.057,.025);for(let y of je){e(i,16773031,y*.59,.801,1.46,.329,.189,.076,.036),e(i,c,y*.815,.88,0,.09,.978,2.66,.041);for(let M of[-1.24-x,-.59,1.236,...l?[-1.458]:[]])e(i,c,y*.789,2.12,M,.099,2.124,.103,.04);e(i,16771764,y*.869,1.161,d,.021,.119,h-.27,.01),e(i,ve,y*.865,1.319,.029,.042,.05,.201,.018),e(i,b,y*.758,2.19,-.926-x/2,.038,1.695,.65+x,.018),r&&e(i,b,y*.758,2.19,.323,.038,1.695,1.822,.018),e(i,es,y*.924,1.689,1.067,.237,.158,.101,.043)}if(e(i,t==="car"?c:16773073,0,3.285,d,1.76,.198,h,.084),e(i,2508636,0,2.104,-1.285-x,1.55,1.973,.11,.045),r)e(i,b,0,2.165,1.236,1.54,1.985,.042,.018);else for(let[y,M,P,A]of[[0,1.236,1.54,.026],[-.76,.323,.026,1.82],[.76,.323,.026,1.82]])Uc(i,new Re(P,1.86,A),9231085,y,2.16,M).material.setValues({transparent:!0,opacity:.103,depthWrite:!1});if(t!=="car"){e(i,ve,0,3.204,1.399,1.01,.21,.08,.034);for(let y=-2;y<=2;y++)e(i,16768392,y*.16,3.204,1.44,.094,.089,.023,.01);l||e(i,16760113,0,3.448,0,.686,.151,.47,.052)}r||ta(i,ve,0,1.497,.546,.36,.04),p([0,1.497,.546],[0,1,.92],.104,ve)}let g=je.map(x=>{let d=n(i,x*.224,.534,.135);return o?e(d,es,0,0,0,.042,.207,.042,.02):e(i,es,x*.223,.534,.295,.226,.041,.05,.018),[d,e(i,ve,x*.305,0,0,.221,.048,.168,.018)]});return(x,d,h,b)=>{let y=o?b==null?2*ns*x:b/(2*f):0;return u.forEach(M=>M.rotation.x=b==null?x*(o?4*ns:9):b/f),je.forEach((M,P)=>{let[A,I]=g[P],E=y+P*ns;A.rotation.x=E,A.position.set(M*.224,.534+.1*Lr(E),.135+.1*Dc(E)),I.position.set(M*.305,.534+(o?.2*Lr(E):0),o?.135+.2*Dc(E):.295),!r&&(d[P](Sn(M*.378,m+.0675+.681,0),Sn(M*.36,1.497,.546),Sn(M,-1,0),.344),h[P](Sn(M*.176,m+.0675,0),I.position.clone().add(Sn(0,.099,0)),Sn(M*.29,0,1),.46))}),m+.0675}}function sf({root:i,torso:t,arms:e,legs:n,blue:s,skin:r,ch:o,box:a,node:l}){let c=o.dna?ts(o.dna)[0]:Dr.family[o.role]?.[3]||1;i.scale.setScalar(c);let u=new Map;return(f,p,m=!1,g)=>{let x=f.vehicle||f.prop,d=f.vehicle?2:Dr.hands[x]||0;if(u.forEach(y=>y.group.visible=!1),e.forEach((y,M)=>y.visible=M<2-d),n.forEach(y=>y.visible=!f.vehicle),!d)return;let h=[x,f.model,m].join("/");if(!u.has(h)){let y=l(f.vehicle?i:t);o.dna&&(y.userData.grip=x);let M=m?[]:je.map((P,A)=>A>=2-d&&zn(y,s,r,.19,!1,a));if(f.vehicle){let P=m?[]:je.map(()=>zn(y,ve,ve,.188,!0,a)),A=Dx(y,x,a,l,f.model,m);u.set(h,{group:y,pose:(I,E)=>t.position.y=A(I,M,P,E)})}else{let P=l(y,d===2?0:.455,d===2?.325:.384,d===2?.554:.501);qs(P,x,a),M.forEach((A,I)=>{let E=je[I];A&&A(Sn(E*.378,.681,0),P.position.clone().add(Sn(d===2?E*.451:0,0,d===2?0:-.039)),Sn(E,-1,0),.371)}),u.set(h,{group:y})}}let b=u.get(h);b.group.visible=!0,b.pose?.(p,g)}}var kn=(...i)=>new z(...i),{sin:Ys,cos:R_,PI:Zs,abs:Fc,min:Js,max:is,sqrt:rf}=Math,ea=i=>(i=si.clamp(i,0,1),i*i*(3-2*i)),Oc=new WeakMap;function Lx(i,t){if(Oc.get(i)?.k===t)return Oc.get(i);let e=i.distance??2.4,n=e/2,s=[];for(let f of i.set||[]){let p=kn(...f.size).multiplyScalar(.5),m=new _e(p.clone().negate(),p).applyMatrix4(new jt().makeRotationFromEuler(new ke(...f.rotation||[0,0,0])).setPosition(...f.at)),g=$e(i.world);if(m.max.y<=g+.001||m.min.y>g+3.7*t)continue;let x=m.min.x/t-1.18,d=m.max.x/t+1.18;d<-n||x>n||s.push({left:x,right:d,low:m.min.z/t-1.01,high:m.max.z/t+1.01})}let r=0,o=1/0,a=-1/0,l=s.filter(f=>f.low<=0&&f.high>=0);if(l.length&&(o=Js(...l.map(p=>p.left)),a=is(...l.map(p=>p.right)),r=[is(...l.map(p=>p.high)),Js(...l.map(p=>p.low))].sort((p,m)=>Fc(p)-Fc(m)).find(p=>Fc(p)<=1.65&&!s.some(m=>m.right>=o-2.5&&m.left<=a+2.5&&!l.includes(m)&&m.low<is(0,p)&&m.high>Js(0,p))),r===void 0))throw Error("Collision: koridor tidak aman, pindahkan penghalang");let u={distance:e,half:n,k:t,offset:f=>r===0?0:r*ea(1-is(0,o-f,f-a)/2.5),lane:r};return Oc.set(i,u),u}function Ux(i,t,e){let n=t==="run"?1.85:1,s=e==="run"?1.85:1,r=ea(i);return(n*r+(s-n)*r*r*r*(1-.5*r))/((n+s)/2)}var Nx={calm:[0,1,1,0],happy:[-.04,1.28,1.3,-.1],sad:[.13,.57,.55,.24],afraid:[.18,.85,1.15,-.14],angry:[.145,1.24,.91,.09],tired:[.21,.49,.64,.27]};function Bc(i,t,e){let n=i.advanced,s=Lx(i,t),r=n.to??i.motion,o=Ux(e,i.motion,r),a=(o-.5)*s.distance,l=si.lerp(+(i.motion==="run"),+(r==="run"),ea((e-.22)/.56)),[c,u,f,p]=Nx[n.emotion??"calm"],m=is(2,Math.ceil(s.distance/(s.lane?.23:.235+.035*Fx(i.motion,r)))),g=o*(m+1),x=Js(m,Math.floor(g)),d=g-x,h=Ys(Zs*d)**2,b=(x%2?-1:1)*h,y=s.offset(a),M=n.load??(i.actors[0].prop==="box"?.5:0),P=(.058-.018*l)*b,A=Ys(Zs*o),I=[-1,1].map((_,v)=>{let w=v===x%2,F=U=>si.clamp(U,0,m)*s.distance/m-s.half,D=F(w?x-1:x),B=F(w?x+1:x),N=ea(d),S=si.lerp(D,B,N)-a,L=y-si.lerp(s.offset(D),s.offset(B),N);return kn(_*.181+L,.075+(w?(.108+.096*l)*h*f:0),S)}),E=Js(.956-.054*M-.03*A-.045*f*h,...I.map((_,v)=>_.y+rf(.909**2-_.z**2-(_.x-P-(v?1:-1)*.176)**2)));return{x:a,lateral:y,feet:I,hip:E,shift:P,phase:g,run:l,load:M,nod:p,weight:b,lean:c+A*(.07+.127*l)-M*.103,swing:u*(.19+.105*l)*Ys(Zs*g)*A,lag:Ys(Zs*g-.59)*A*(.75+.25*l)}}function Fx(i,t){return(+(i==="run")+ +(t==="run"))/2}function of({ch:i,root:t,torso:e,neck:n,arms:s,legs:r,hairGroup:o,blue:a,skin:l,box:c,node:u}){let f=new Map,p=t.scale.x;function m(g){let x=u(t),d=[],h=[],b=i?.dna?.outfit,y=b?.top==="schoolUniform"?10691385:3421778;x.userData.shoes=b?.shoes??"sneakers";for(let I of[-1,1]){d.push(zn(x,y,b?.bottom==="shorts"?l:y,.267,!0,c));let E=u(x);E.userData.freeSide=I,E.userData.skin=l,(g==="box"||g!=="none"&&I===1)&&(E.userData.grip=g,E.userData.gripSide=I),h.push(zn(E,a,b?.top==="sweater"?a:l,.203,!1,c))}let M=u(x);g!=="none"&&qs(M,g,c);let P=c(x,a,0,0,0,.732,.095,.513,.045),A=u(x);return c(A,16037193,0,-.081,0,.095,.17,.04,.018),{rig:x,hands:h,feet:d,hem:P,tag:A,prop:M}}return(g,x,d,h=0)=>{for(let N of f.values())N.rig.visible=!1;if(!x.advanced)return;let b=g.prop||"none",y=x.advanced;f.has(b)||f.set(b,m(b));let{rig:M,hands:P,feet:A,hem:I,tag:E,prop:_}=f.get(b);M.visible=!0;for(let N of[...s,...r])N.visible=!1;let v=Bc(x,p,d),w=y.size??1;t.position.set(p*v.x,$e(x.world),p*v.lateral),t.rotation.set(0,Zs/2,0),e.position.set(v.shift,v.hip,0),e.rotation.set(v.lean,0,-.045*v.weight),e.updateMatrix(),n.rotation.x=v.nod-.35*v.lean+(g.action==="nod"?.163*Ys(4*Zs*d):.035*Ys(4*h)),n.rotation.y=-.28,n.position.x=-.26*v.shift;let F=v.lag*(y.secondary??1);o.rotation.set(.055*F,0,.052*F),I.position.set(v.shift,v.hip+.034,0),I.rotation.z=.054*F,E.position.set(v.shift+.197,v.hip+.095,.269),E.rotation.z=.31*F,_.scale.setScalar(w);let D=b==="box";if(_.position.set(v.shift+(D?0:.454),v.hip+.365-.09*v.load+.026*v.lag,D?.39+.27*w+.23*is(0,v.lean):.51+.22*is(0,v.lean)),D)for(let N of[-1,1]){let S=kn(N*.378,.681,0).applyMatrix4(e.matrix),L=v.shift+N*(.39*w+.072)-S.x,U=_.position.y-S.y,k=S.z+rf(.9**2-L**2-U**2)-.27*(w-1);_.position.z=Js(_.position.z,k)}let B=[];for(let[N,S]of[-1,1].entries()){let L=A[N](kn(S*.176+v.shift,v.hip,0),v.feet[N],kn(0,0,1),.459),U=kn(S*.378,.681,0).applyMatrix4(e.matrix),k=kn(v.shift+S*.493,v.hip-.032+.11*v.run,U.z+.065+S*v.swing),X=D||b!=="none"&&N===1;D?k.copy(_.position).add(kn(S*(.39*w+.072),0,.27*(w-1))):X&&k.copy(_.position).add(kn(0,0,b==="phone"?-.061:-.036));let nt=P[N](U,k,kn(S*.48,-.35,-1),.46);B.push({foot:L,hand:nt,holding:X})}return{contacts:B,prop:_,pose:v}}}var hn=(...i)=>new z(...i),{sin:cn,cos:af,PI:Vn}=Math,wn=i=>(i=si.clamp(i,0,1),i*i*(3-2*i)),$s=[-1,1],lf=i=>["handshake","handoff","hug"].includes(i.motion),Vc=i=>["walk","run","depart","drive"].includes(i.motion),zc=new WeakMap,kc=new WeakMap;function cf(i,t){if(kc.has(i))return;t.updateMatrixWorld(!0);let e=[];t.traverse(n=>{if(!n.isMesh||n.userData.custom)return;let s=new _e().setFromObject(n);s.max.y>$e(i.world)+.06&&s.min.y<3.65&&(i.advanced||s.min.z<1.15&&s.max.z>-1.15)&&e.push(s)}),kc.set(i,e)}function Ur(i,t){if(zc.has(i))return zc.get(i);let e=i.actors[0].vehicle,n=(i.distance??(e?5:1.8))*t,s=(i.actors[0].prop==="box"?.93:e?["bicycle","motorcycle"].includes(e)?1.25:1.55:.65)*t,r=(e?1.1:.66)*t,o=-n/2,a=n/2;for(let c of i.set||[]){let u=new jt().makeRotationFromEuler(new ke(...c.rotation||[0,0,0]));u.setPosition(...c.at);let f=hn(...c.size).multiplyScalar(.5),p=new _e(f.clone().negate(),f).applyMatrix4(u);if(!(p.min.y>3.65*t+$e(i.world)||p.max.y<=$e(i.world)||p.min.z>r||p.max.z<-r)&&!(p.max.x<o-(e==="bus"?2.65*t:s))){if(p.min.x-s<=o)throw Error("Collision: posisi awal terhalang");a=Math.min(a,p.min.x-s-.06)}}if(a<=o)throw Error("Collision: tidak ada ruang gerak");let l={start:o,end:a};return zc.set(i,l),l}function na(i,t,e){if(!Vc(i))return 0;let{start:n,end:s}=Ur(i,e);return(s-n)*wn(i.motion==="depart"?(t-.42)/.58:t)}function hf(i,t,e,n){if(t.advanced){let{x:c,lateral:u}=Bc(t,n,e);i.position.set((c+5.8)*n,2.19*n,(u+8.32)*n),i.lookAt(c*n,$e(t.world)+1.42*n,u*n),i.updateMatrixWorld();return}let s=lf(t),r=t.motion==="drive",o=Vc(t)?Ur(t,n).start+na(t,e,n):0,a=(r?t.actors[0].vehicle==="bus"?18:["car","angkot"].includes(t.actors[0].vehicle)?15:10:s?11.8:t.motion==="depart"?10.2:9.5)*n,l=r?.51:s?.24+.35*(wn(e)-.5):.46;i.position.set(o+a*cn(l),n*(r?2.48:2.08),a*af(l)),i.lookAt(o,1.39*n,0),i.updateMatrixWorld()}function uf({ch:i,root:t,torso:e,neck:n,arms:s,legs:r,hairGroup:o,blue:a,skin:l,box:c,node:u}){let f,p=!1,m,g,x,d,h,b,y,M,P,A=t.scale.x;function I(){m=u(t),g=$s.map(()=>zn(m,3225939,3225939,.227,!0,c)),x=$s.map(()=>zn(m,a,l,.196,!1,c)),d=u(m),d.userData.furniture=!0,c(d,9655602,0,.524,0,.887,.12,.65,.046),c(d,11232052,0,.99,-.33,.88,.916,.09,.04);for(let E of $s)for(let _ of $s)c(d,5714729,E*.35,.24,_*.239,.082,.48,.082,.03);h=u(m),qs(h,"box",c),P={};for(let E of["phone","flower"])P[E]=u(m),qs(P[E],E,c);b=u(m),c(b,a,0,0,0,.74,.118,.527,.051),y=u(m),c(y,16755508,0,-.181,0,.144,.403,.052,.025),M=u(m),c(M,16768106,0,-.111,0,.112,.118,.044,.02)}return(E,_,v,w,F)=>{if(n.position.x=0,o.rotation.set(0,0,0),m&&(m.visible=!1),p&&(e.position.x=0,e.rotation.z=0,_.advanced||f(E,_,v,w)),p=!!_.advanced,_.advanced)return f??=of({ch:i,root:t,torso:e,neck:n,arms:s,legs:r,hairGroup:o,blue:a,skin:l,box:c,node:u}),f(E,_,v,w);if(!_.motion)return;let D=_.motion,B=F?-1:1,N=lf(_),S=["walk","run"].includes(D),L=D==="depart",U=L||["sitDown","standUp"].includes(D),k=S||L,X=wn(L?(v-.42)/.58:v),nt=$e(_.world),St=na(_,v,A);if(t.position.set(Vc(_)?Ur(_,A).start+St:0,nt,0),t.rotation.set(0,Vn/2,0),E.vehicle)return;m||I(),m.visible=!0,d.visible=U,h.visible=D==="handoff"&&!F||E.prop==="box";for(let H of[...r,...s])H.visible=!1;for(let H of Object.keys(P))P[H].visible=E.prop===H;let Dt=L?1-wn(v/.39):U?wn((D==="standUp"?1-v:v)*1.34-.17):0,Z=wn(v*4)*wn((1-v)*4),it=D==="hug",mt=it?.638-.34*Z:D==="handoff"?.929:.686;N&&(t.rotation.y=B*Vn/2,t.position.x=-B*mt*A,it&&(t.position.z=B*.241*A));let rt=k?(Ur(_,A).end-Ur(_,A).start)/A:0,vt=Math.max(2,Math.ceil(rt/(D==="run"?.299:.248))),Ut=rt/vt,Ct=k?X*(vt+1):0,Ot=Math.min(vt,Math.floor(Ct)),K=Ct-Ot,tt=cn(Vn*K)**2,O=D==="run"?.222:.125,gt=$s.map((H,J)=>{let et=0,j=0;if(k){let wt=Ot%2===J;et=(wt?si.lerp(Math.max(0,Ot-1),Math.min(vt,Ot+1),wn(K)):Ot)*Ut-St/A,j=wt?O*tt:0}return it&&(et=-.34*Z),{z:et,height:j}}),Q=Math.min(...gt.map(({z:H,height:J})=>.075+J+Math.sqrt(.913**2-(H+.49*Dt)**2))),ht=Math.min(Q,.969-.3175*Dt-(k?.039*tt+.054*cn(Vn*X)**2:0)-(it?.082*Z:0));e.position.set(0,ht,-.49*Dt),e.rotation.x=.24*cn(Vn*Dt)+(S?.095*cn(Vn*v):0),d.position.z=-.49-(L?St/A:0),n.rotation.y=N?-.14*B:-.26,it&&(n.rotation.set(0,0,.69*Z),n.position.x=-.105*Z);let ot=k?cn(Vn*Ct-.58)*cn(Vn*v):.42*cn(4*w);o.rotation.z=.057*ot,o.rotation.x=.04*cn(5*w-.4),b.position.set(0,ht+.076,e.position.z),b.rotation.z=.048*ot,y.position.set(0,ht+.714,e.position.z-.241),y.rotation.x=.28+.22*ot,M.position.set(.168,ht+.59,e.position.z+.267+.58*cn(e.rotation.x)),M.rotation.z=.32*ot;let Tt=.558+.046*cn(w*3),lt=ht+.32+.046*af(w*3),R=wn((v-.21)/.58),T=.358*(2*R-1);h.visible&&h.position.set(0,D==="handoff"?1.26:lt,D==="handoff"?mt+T:Tt),e.updateMatrix(),$s.forEach((H,J)=>{let{z:et,height:j}=gt[J];g[J](hn(H*.176,ht,e.position.z),hn(H*.181,.075+j,et),hn(0,0,1),.459);let wt=hn(H*.378,.681,0).applyMatrix4(e.matrix),ut=hn(H*.454,ht+.093,e.position.z+.1+.274*H*cn(Vn*Ct));if(U&&(ut.z+=.39*Dt),J===1&&P[E.prop]&&(P[E.prop].position.set(.45,lt,Tt),ut.copy(P[E.prop].position),ut.z-=.042),E.prop==="box"&&ut.set(H*.45,lt,Tt),D==="handshake"&&H===-B&&ut.lerp(hn(H*.397,1.335+.069*cn(6*Vn*v),mt-.082),Z),D==="handoff"){let xt=wn(F?(v-.3)*5:(.7-v)*5);ut.lerp(hn(H*.401,1.26,mt+B*T-.211),xt)}it&&ut.lerp(hn(H*.475+.204,1.404+B*.131,mt+.178),Z),x[J](wt,ut,hn(H,-1,0),.46)})}}function ff(i,t,e){i.updateMatrixWorld(!0);let n=$e(e.world),s=new _e,r=[],o=[];if(i.traverseVisible(a=>{if(!a.isMesh||a.material.side===ge)return;a.geometry.boundingBox||a.geometry.computeBoundingBox();let l=a.geometry.boundingBox.clone().applyMatrix4(a.matrixWorld);if(l.min.y<n-.001||a.geometry.type==="TorusGeometry"){let c=a.geometry.attributes.position,u=hn();l.makeEmpty();for(let f=0;f<c.count;f++)l.expandByPoint(u.fromBufferAttribute(c,f).applyMatrix4(a.matrixWorld))}if(!Number.isFinite(l.min.y+l.max.x+l.min.z))throw Error("Anatomi tidak valid");if(a.userData.sole&&r.push(l.min.y),a.userData.body&&o.push(l),s.union(l),!(e.motion==="depart"&&a.parent.userData.furniture))for(let c of[l.min.x,l.max.x])for(let u of[l.min.y,l.max.y])for(let f of[l.min.z,l.max.z]){let p=hn(c,u,f).project(t);if(Math.abs(p.x)>1||Math.abs(p.y)>1||Math.abs(p.z)>1)throw Error("Framing terpotong")}}),s.min.y<n-.038)throw Error("Menembus lantai");if(s.min.y>n+.034)throw Error("Objek melayang");if(e.motion!=="drive"&&(r.length!==2||Math.min(...r)>n+.012))throw Error("Kontak kaki");for(let a of e.set||[]){let l=hn(...a.size).multiplyScalar(.5),c=new _e(l.clone().negate(),l).applyMatrix4(new jt().makeRotationFromEuler(new ke(...a.rotation||[0,0,0])).setPosition(...a.at));if(c.max.y>n+.001&&c.intersectsBox(s))throw Error("Collision: properti set")}for(let a of kc.get(e)||[])if(s.intersectsBox(a))throw Error("Collision: lingkungan");return o}function Hc(i,t,e,n){let s=o=>{o&&(i.fillStyle=o,i.fillRect(0,0,1080,1920))};s({night:n?"#17205850":"#0a144682",morning:"#fff1b122",evening:"#ea652636"}[t.time]),s({rain:"#29456444",cloudy:"#54586c40",fog:"#d8e5ec38"}[t.weather]);let r=t.weather==="rain";if(!(!r&&t.weather!=="snow")){i.fillStyle="#edfbffac";for(let o=0;o<163;o++){let a=(o*317+2050+76*Math.sin(e+o*8))%1080,l=(o*743+e*(r?1260:156)+o*o)%1980-30;r?i.fillRect(a,l,2,22):(i.beginPath(),i.arc(a,l,3+o%5,0,2*Math.PI),i.fill())}}}function df(i,t){i.save(),i.translate(519,0),i.scale(1.16,1),i.font="56px Anton",i.textAlign="center",i.lineJoin="round";let e=[""];for(let n of t.toUpperCase().split(/\s+/)){let s=(e.at(-1)+" "+n).trim();e.at(-1)&&i.measureText(s).width>800?e.push(n):e[e.length-1]=s}i.strokeStyle="#201716",i.lineWidth=3.6,i.fillStyle="white",e.forEach((n,s)=>{let r=1557-68*(e.length-1-s);i.shadowColor="#190f0ce0",i.shadowBlur=7*i.getTransform().a,i.shadowOffsetY=3*i.getTransform().a,i.strokeText(n,0,r,800),i.shadowColor="transparent",i.fillText(n,0,r,800)}),i.restore()}function pf(i,t,e){if(!["readWA","replyWA"].includes(t?.action))return;i.save(),i.font="bold 44px sans-serif",i.textAlign="left";function n(s,r,o,a){let l=Math.min(735,i.measureText(o).width+82);i.fillStyle=a,i.beginPath(),i.roundRect(s,r,l,95,32),i.fill(),i.fillStyle="#164238",i.fillText(o,s+41,r+63,653)}if(n(85,81,t.message||"Pesan masuk","#fafffb"),t.action==="replyWA"){let s=e>.68?t.reply||"Terkirim \u2713\u2713":".".repeat(1+Math.floor(e*12)%3);n(994-Math.min(735,i.measureText(s).width+82),190,s,"#b7f4c3")}i.restore()}var ss=[["Sorak gembira",.5,"Mata melengkung tertutup, alis naik, mulut lebar dengan lidah.","arc",0,-4,0,0,36,32,9,-6,.04,1],["Menyimak",7.5,"Mata terbuka mengarah ke lawan bicara, bibir rata.","open",-6,1,0,0,14,1,0,0,-.04,0],["Heran",10.5,"Alis tinggi, mata membulat, mulut O kecil.","open",0,-8,0,0,10,14,0,0,.07,0],["Senyum ramah",11.5,"Tatapan lembut dengan ujung bibir terangkat.","open",1,1,1,0,20,1,9,0,-.04,0],["Tegas",14.5,"Pangkal alis turun dan bibir mengatup.","open",0,4,-10,0,15,1,-2,0,0,0],["Percaya diri",15.5,"Mata terpejam, satu sudut bibir naik.","closed",0,-1,2,4,19,1,6,7,.08,0],["Kewalahan",18.5,"Mata terkatup rapat, alis terangkat ke tengah dan bibir tertekuk.","squeeze",0,3,9,0,22,5,-9,0,-.08,0],["Fokus",23.5,"Mata mengarah ke bawah dan alis sedikit menukik.","down",0,3,-5,0,14,1,0,0,0,0],["Lelah",29.5,"Kelopak turun, alis berat dan ujung bibir merosot.","half",0,5,4,0,16,1,-5,0,-.04,0],["Murung",36.5,"Tatapan rendah dan bibir melengkung turun.","down",0,4,9,0,19,1,-9,0,.02,0],["Cemas",42.5,"Alis bagian dalam naik, mata terbuka, mulut sedikit terbuka.","open",0,-2,9,0,13,10,-3,0,-.05,0],["Senyum gugup",45.5,"Alis khawatir dan senyum kecil asimetris.","open",4,0,10,0,17,1,6,3,-.095,0],["Senyum hangat",52.5,"Pipi terangkat, mata melengkung dan bibir tertutup.","arc",0,0,2,0,23,1,11,0,.05,0],["Tertawa",54.5,"Mata menyipit gembira, mulut terbuka bulat.","arc",0,-4,1,0,23,21,6,0,-.05,1],["Berpikir",59.5,"Pandangan menyamping ke atas, satu alis terangkat.","up",6,-1,4,6,13,1,-2,0,.12,0],["Mengunyah",62.5,"Bibir mengerucut dengan gerakan rahang berulang.","down",0,1,2,0,12,6,1,0,-.03,0],["Meneguk",71.5,"Mata dipejamkan dan bibir membentuk lingkar kecil.","closed",0,-1,3,0,8,9,0,0,.03,0],["Terlelap",73.5,"Kelopak tertutup rileks, alis datar, bibir tenang.","closed",0,4,0,0,13,1,1,0,-.15,0],["Bertekad",85.5,"Tatapan lurus, alis menukik dengan senyum tipis.","open",0,4,-9,0,18,1,4,0,0,0],["Menyapa",92.5,"Wajah cerah, bibir berganti antara O dan senyum.","open",0,-4,1,0,19,13,6,0,.07,1],["Malu",102.5,"Mata melirik ke bawah, alis miring, bibir pendek.","down",-5,2,8,0,12,1,-4,0,.09,0],["Terkejut",115.5,"Mata terbuka lebar dengan pupil kecil, alis naik dan mulut O.","wide",0,-10,2,0,14,20,0,0,-.05,0],["Memohon maaf",157.5,"Tatapan khawatir ke samping dan mulut berbicara dengan sudut turun.","open",-6,-1,11,0,19,12,-6,0,.085,0],["Bingung",164.5,"Mata membulat, alis tidak sejajar, kepala miring dan mulut ternganga.","wide",1,-6,1,7,11,15,0,0,-.14,0]];function mf(i){i.background=new Ft(10410481),i.fog=new Si(16768956,.045),i.add(new ii(14742527,16764850,1.37));let t=new Un(16768420,2.4);t.position.set(4,6,3),i.add(t),t.castShadow=!0,t.shadow.mapSize.set(1024,1024),Object.assign(t.shadow.camera,{left:-6,right:6,top:6,bottom:-6}),t.shadow.normalBias=.028;let{sin:e,cos:n,PI:s,exp:r}=Math,o=2169895,a=16759945,l=6342380,c=16755465,u=14365732,f=16772542;function p(_,v,w,F,D){return _.add(v),v.position.set(w,F,D),v}let m=(_,v=0,w=0,F=0)=>p(_,new pe,v,w,F),g=Uint8Array.from({length:65536},(_,v)=>128+120*e(v*v*12.23)),x=new ei(g,256,256,Ar);x.needsUpdate=!0;function d(_,v,w,F,D,B){let N=p(_,new Xt(v,w.isMaterial?w:new ue({color:w,roughness:.91,metalness:0,...v.type==="BoxGeometry"&&w!==o?{bumpMap:x,bumpScale:.001}:{}})),F,D,B);return N.castShadow=N.receiveShadow=!0,N}function h(_,v,w,F,D,B,N,S,L=0){return d(_,L?new Hs(B,N,S,2,L):new Re(B,N,S),v,w,F,D)}function b(_,v,w,F,D,B,N=B,S=B){let L=d(_,new Ue(1,16,10),v,w,F,D);return L.scale.set(B,N,S),L}function y(_,v,w,F,D){let B=new z(...w),N=new z(...F),S=d(_,new ni(D,D,B.distanceTo(N),10),v,...B.clone().lerp(N,.5).toArray());return S.quaternion.setFromUnitVectors(new z(0,1,0),N.sub(B).normalize()),S}function M(_,v,w){let F=document.createElement("canvas");F.width=512,F.height=128;let D=F.getContext("2d");return D.fillStyle=v,D.fillRect(0,0,512,128),D.fillStyle=w,D.font="900 74px sans-serif",D.textAlign="center",D.fillText(_,256,92,475),new Xe({map:new wi(F)})}let P=new ue({color:10455417,roughness:.96});P.bumpMap=x,P.bumpScale=.003;let A=h(i,P,0,-.1,-4,36,.2,40);for(let _ of[-1,1]){for(let v=0;v<12;v++)h(i,11704187,_*2.18,.057,3-v*1.08,.83,.115,1.069,.025);for(let v=0;v<3;v++){let w=-3.6-5*v,F=_*2.05;y(i,7362121,[F,0,w],[F,6.7,w],.072),h(i,o,F,5.66,w,1.26,.085,.11);for(let D=-1;D<2;D++){let B=[];for(let N=0;N<=10;N++)B.push(new z(F+D*.48,5.76-.58*e(N*s/10),w-N*.5));d(i,new qi(new Ti(B),14,.016,5),o,0,0,0)}}}for(let _=0;_<3;_++){let v=[];for(let w=0;w<=15;w++)v.push(new z(-4+w*.55,6.2+_*.24-1.19*e(w*s/15)-w*.083,-4-w*.33));d(i,new qi(new Ti(v),20,.02,5),o,0,0,0)}h(i,14855283,0,2.3,-14,15,5,2);for(let _=-4;_<=4;_++)h(i,[15043426,16761449,7909284][(_+6)%3],_*1.48,4.73,-12.8,1.46,1.23,.33);for(let _ of[-1,1])for(let v=0;v<4;v++){let w=m(i,_*(4-v*.22),0,-2-v*4),F=[u,l,c,2197366][(v+_+1)%4];w.rotation.y=-_*.45,h(w,f,0,2,0,3.8,4,3),h(w,3482680,0,1.3,1.52,3,2.6,.1),h(w,F,0,3.63,1.58,3.6,.77,.15),d(w,new Ye(3.35,.72),M(["KEDAI","SOTO","BAKSO","KOPI"][v],"#89271e","#ffdd89"),0,3.63,1.67),h(w,11880493,0,3.03,2.12,4,.18,1.59).rotation.x=.28;for(let D=-10;D<=10;D++)y(w,10698025,[D*.185,3.35,1.38],[D*.185,2.91,2.9],.056);for(let D of[-1,1])h(w,5649187,D*1.54,1.41,2.53,.125,2.82,.128);w.scale.y=1.14,h(w,F,0,.49,2,3,.98,.85,.08);for(let D=0;D<12;D++)b(w,D%3?c:u,D*.22-1.25,1.08,2.23,.14);for(let D=0;D<7;D++)b(w,D%2?5407026:9086763,1.7*n(D*5),4.4+e(D*3),0,1.25)}for(let _ of[-3,-7,-11])for(let v=-9;v<=9;v++){let w=3.58+.008*v*v;y(i,o,[v*.48,w,_],[(v+1)*.48,3.58+.008*(v+1)**2,_],.014),d(i,new Dn(.26,.5,3),[c,u,l,f][(v+9)%4],v*.48,w-.23,_).rotation.z=s}let I=new Do(new Ue(1,7,4),new ue,540),E=new Me;i.add(I);for(let _=0;_<540;_++)E.position.set((_%2?1:-1)*(2.53+1.15*n(_*4.1)),5.03+.66*e(_*14),-1.8-12*(_%101)/100),E.rotation.set(e(_),_,n(_*4)*1.67),E.scale.set(.115,.29,.062),E.updateMatrix(),I.setMatrixAt(_,E.matrix),I.setColorAt(_,new Ft([3956797,6386752,9283399][_%3]));for(let _ of[-1,1]){let v=m(i,1.63*_,0,-3.24);h(v,_>0?3443561:u,0,.592,0,1.03,.56,1.1,.046);for(let F of[-1,1])for(let D of[-1,1])h(v,7289637,.42*F,.21,D*.45,.093,.4,.083);for(let F=0;F<25;F++)b(v,[c,8830279,u][F%3],(F%5-2)*.19,.913+.045*e(F),.19*Math.floor(F/5)-.4,.107);let w=m(i,1.24*_,0,-6);h(w,a,0,1.706,0,.689,.62,.53,.146),h(w,o,0,2,0,.73,.26,.57,.085),h(w,_>0?l:c,0,1,0,.57,.766,.416,.079);for(let F of[-1,1])b(w,o,.136*F,1.73,.266,.026,.044,.014),h(w,o,.134*F,.352,0,.25,.7,.32,.051),h(w,a,.351*F,1,0,.157,.57,.203,.068)}for(let _=-3;_<=3;_++)h(i,[16016707,7061641,16171861,7897295][(_+3)%4],_*.88,3.27,-8,.814,1,.04)}function Bx(){let e=new Float32Array(32768);for(let s=0;s<64;s++)for(let r=0;r<128;r++){let o=r/128,a=s/64,l=Math.max(0,a-.45),c=Math.max(0,.5-a),u=3.6*Math.exp(-(((o-.34)/.085)**2+((a-.69)/.115)**2)),f=1.7*Math.exp(-(((o-.8)/.04)**2+((a-.56)/.19)**2));e.set([.24+l*.46+c*.35+u+f*.46,.19+l*.85+c*.19+u*.79+f*.77,.15+l*1.3+c*.12+u*.55+f,1],4*(s*128+r))}let n=new ei(e,128,64,nn,vn);return n.mapping=gr,n.needsUpdate=!0,n}var gf={plastic:[.34,0,.001],skin:[.69,0,65e-5],fabric:[.83,0,.007],wood:[.62,0,.009],metal:[.26,.79,0],glass:[.16,.18,0],hair:[.44,.02,.005],ceramic:[.28,.04,.003],road:[.85,0,.012],brick:[.86,0,.013],roof:[.71,.03,.009]};function xf(i,t,e=!1){if(i.userData.signature)return;let n=i.userData.finish;if(gf[n]){let[s,r,o]=gf[n];i.roughness=n==="road"&&e?.23:s,i.metalness=r,o&&i.map&&(i.bumpMap=i.map,i.bumpScale=o,i.roughnessMap=i.map)}else i.roughness=.77;if(i.userData.signature=!0,t){let s=n==="skin";i.customProgramCacheKey=()=>s?"ariq-skin-250":"ariq-toon-250",i.onBeforeCompile=r=>{r.fragmentShader=r.fragmentShader.replace("#include <opaque_fragment>",`
    // Soften transitions between bands while retaining indirect and specular light.
    float exposureBand=dot(reflectedLight.directDiffuse,vec3(.2126,.7152,.0722))/
       max(.06,dot(diffuseColor.rgb,vec3(.2126,.7152,.0722)));
    float stepsLit=.22+.36*smoothstep(.13,.31,exposureBand)+.34*smoothstep(.48,.71,exposureBand);
    outgoingLight+=diffuseColor.rgb*(stepsLit-exposureBand)*.21;
    float fresnelEdge=pow(1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.),3.);
    outgoingLight+=vec3(.081,.052,.029)*fresnelEdge;
    ${s?`
    float wrap=smoothstep(-.6,.55,dot(normal,normalize(vec3(-.48,.72,.4))));
    outgoingLight+=diffuseColor.rgb*vec3(.17,.063,.044)*(1.-wrap)+vec3(.16,.043,.018)*fresnelEdge;
    outgoingLight=mix(outgoingLight,diffuseColor.rgb*.86,.09);`:""}
    #include <opaque_fragment>`)}}i.needsUpdate=!0}var zx=`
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
 }`;function _f(i,t,e,n){let s=i.extensions.has("EXT_color_buffer_float"),r=Bx(),o=new on(e,n,{type:s?Ji:In,depthTexture:new bi(e,n),samples:0}),a={};for(let[p,m]of Object.entries({rgb:o.texture,depthMap:o.depthTexture,texel:new dt(1/e,1/n),sun:new dt(.17,.89),planes:new dt(.03,25),focus:10,ao:t.ao??.72,bloom:t.bloom??.16,dof:t.dof??.68,shafts:0,exposure:t.exposure??1.04,warmth:t.warmth??.64}))a[p]={value:m};let l=new Xt(new Ye(2,2),new qe({uniforms:a,fragmentShader:zx,vertexShader:"varying vec2 v; void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}",depthTest:!1,depthWrite:!1}));l.frustumCulled=!1;let c=new Mi;function u(p,m){let g=m.time==="night";p.environment=r,p.environmentIntensity=g?.32:Ee(m)?.46:.61,p.traverse(x=>{x.isHemisphereLight&&(x.intensity*=.79),x.isDirectionalLight&&(x.shadow.mapSize.setScalar(t.shadowSize??1024),x.shadow.normalBias=.012,x.shadow.bias=-18e-5,x.shadow.radius=3,x.intensity*=.91),x.material?.isMeshStandardMaterial&&xf(x.material,!1,m.weather==="rain")})}function f(p,m,g,x,d){for(let[h,b]of p.userData.moving)h.position.x=b+(h.userData.cloud?.36*Math.sin(.64*d):.065*Math.sin(2*d+h.position.z));for(let h of m.children)h.isLight&&(h.visible=h.isDirectionalLight&&h.position.z<0,h.intensity=.64);m.traverseVisible(h=>{h.material?.isMeshStandardMaterial&&(xf(h.material,!0),h.castShadow=!0,h.receiveShadow=!0)}),a.planes.value.set(g.near,g.far),a.focus.value=t.focus??g.userData.focus??g.position.length(),a.shafts.value=!Ee(x)&&["morning","evening"].includes(x.time)&&(!x.weather||x.weather==="clear")?t.rays??.8:0,p.add(m);try{i.setRenderTarget(o),i.render(p,g)}finally{p.remove(m),i.setRenderTarget(null)}i.render(l,c)}return{prepare:u,render:f,hdr:s}}var{sin:rs,cos:vf}=Math,Gc=new Map;function kx(i){if(Gc.has(i))return Gc.get(i);let t=128,e=new Uint8Array(t*t*4);for(let r=0;r<t;r++)for(let o=0;o<t;o++){let a=rs(o*31+r*71)*4193,l=a-Math.floor(a),c={fabric:12*(o%4===0||r%4===0)+l*9,wood:14+10*vf(r*.49+2*rs(o*.098)+rs(r*.098))+l*6,hair:12+10*rs(o*1.57+2*rs(r*.049))+l*8,brick:r%16===0||(o+(r>>4)%2*16)%32===0?40:l*10,roof:r%16<2?56:15+13*vf(o*.3927),plastic:l*5,skin:l*6,road:l*55,ceramic:o%32===0||r%32===0?30:l*4}[i];e.set([255-c,255-c,255-c,255],4*(r*t+o))}let n=new ei(e,t,t);n.wrapS=n.wrapT=xr;let s={road:16,wood:7,roof:2,ceramic:5}[i]||1;return n.repeat.set(s,s),n.generateMipmaps=!0,n.minFilter=Kn,n.magFilter=_n,n.needsUpdate=!0,n.userData.shared=!0,Gc.set(i,n),n}function Wc(i,t,e){i.userData.finish||(i.userData.finish=t,t==="metal"||t==="glass"?(i.metalness=t==="metal"?.56:.13,i.roughness=t==="metal"?.32:.14):(i.roughness={skin:.62,ceramic:.31,hair:.49,wood:.68}[t]??.87,i.map=kx(t),e>=3&&(i.bumpMap=i.map,i.bumpScale=t==="skin"?.001:.006)),i.needsUpdate=!0)}function yf(i,t,e,n){let s=t.cinema&&_f(i,t.cinema,e,n),r=s?3:["","draft","standard","high","cinematic"].indexOf(t.quality);if(r<1)return null;let o=r>=3;i.shadowMap.enabled=o,i.shadowMap.type=hc;let a=o&&!s&&new on(e,n,{depthTexture:new bi(e,n),samples:r===4?4:0}),l={farPlane:{value:25},rgb:{value:a.texture},depthMap:{value:a.depthTexture},focus:{value:10},amount:{value:r===4?1:.58},mist:{value:0},rays:{value:0},sun:{value:new dt}},c=new qe({uniforms:l,vertexShader:`
 varying vec2 v;
 void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}`,fragmentShader:`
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
 }`}),u=new Xt(new Ye(2,2),c),f=new Mi;u.frustumCulled=!1;function p(x,d){let h=d.time==="night",b=d.weather==="rain",y=[];if(x.traverse(M=>{if(M.isDirectionalLight&&o){M.castShadow=!0,Object.assign(M.shadow.camera,{left:-7,right:7,top:7,bottom:-7,near:.1,far:24}),M.shadow.camera.updateProjectionMatrix();let E=r===4?2048:1024;M.shadow.mapSize.set(E,E),M.shadow.normalBias=.024,M.shadow.bias=-3e-4,M.position.multiplyScalar(1.55)}if(!M.isMesh)return;let P=M.material,A=P.color?.getHex();if((M.userData.wind||M.userData.cloud)&&y.push([M,M.position.x]),!P.isMeshStandardMaterial)return;M.receiveShadow=o,M.castShadow=o&&M.position.y>.04&&!M.userData.cloud;let I=M.userData.signatureSurface||{9982775:"wood",13935214:"wood",4805733:"road",7453390:"glass",3165293:"glass",16764530:"glass",2438990:"metal",8885919:"metal",16764290:"brick",16768930:"brick",16769971:"ceramic"}[A];!M.userData.signatureSurface&&M.geometry.type==="ConeGeometry"?(M.material=P.clone(),Wc(M.material,"roof",r)):I&&Wc(P,I,r),h&&[16763738,16764530,16767862].includes(A)&&(P.emissive.setHex(A),P.emissiveIntensity=1.3),I==="road"&&b&&(P.roughness=.19)}),s?.prepare(x,d),x.userData.moving=y,d.weather==="fog"&&(x.fog=new Si(12835563,.043)),Ee(d)&&!h){let M=new Go(16772539,44,10,.72,.7);M.position.set(d.world==="kitchen"?0:-.84,3,-3.25),M.target.position.set(.95,.1,.6),x.add(M,M.target)}}function m(x,d,h,b){for(let[y,M]of x.userData.moving)y.position.x=M+(y.userData.cloud?.36*rs(.64*b):.065*rs(2*b+y.position.z));if(!o){i.render(x,d);return}l.farPlane.value=d.far,l.focus.value=d.userData.focus??d.position.length(),l.mist.value=h.weather==="fog"?.55:0,l.rays.value=!Ee(h)&&["morning","evening"].includes(h.time)&&(!h.weather||h.weather==="clear")?1:0,l.sun.value.set(.17,.89),i.setRenderTarget(a),i.render(x,d),i.setRenderTarget(null),i.render(u,f)}function g(x,d){x.traverseVisible(h=>{let b=h.material;if(!b?.isMeshStandardMaterial)return;let y=b.color.getHex();!b.userData.finish&&!b.map&&Wc(b,h.userData.surface||(y===Xc(h,x).userData.skinColor?"skin":[10213614,2310490].includes(y)?"glass":[2498098,3351348].includes(y)?"hair":"fabric"),r),h.userData.baseGlow??=b.emissive.getHex(),d.time==="night"&&[16772257,16773031,16768392].includes(y)?b.emissive.setHex(16762717):b.emissive.setHex(h.userData.baseGlow)})}return{level:r,prepare:p,background:m,actors:g,cinema:s}}function Mf(i,t,e,n){if(!(Ee(t)||t.weather!=="rain")){i.save(),["city","highway","street"].includes(t.world)&&(i.beginPath(),i.rect(0,1110,1080,810),i.clip(),i.globalAlpha=.22,i.translate(0,2190),i.scale(1,-1),i.drawImage(n,0,0,1080,1920),i.restore(),i.save());for(let s=0;s<32;s++){let r=s*271%1080,o=1185+s*169%723,a=(e*2.15+s*.618)%1;i.strokeStyle="rgba(207,239,255,"+.62*(1-a)+")",i.lineWidth=3,i.beginPath(),i.ellipse(r,o,44*a,9*a,0,0,6.29),i.stroke();for(let l of[-1,1])i.fillStyle=i.strokeStyle,i.fillRect(r+l*a*29,o-85*a*(1-a),4,7)}i.restore()}}function Xc(i,t){for(;i.parent&&i.parent!==t;)i=i.parent;return i}function bf(i,t,e,n){i.updateMatrixWorld(!0);let s=[];for(let r of[t,i])r.traverseVisible(o=>{let a=o.material;if(a){if(a.userData.finish&&!["metal","glass"].includes(a.userData.finish)&&!a.map||a.map&&!a.map.image?.width)throw Error("Tekstur hilang");if(o.userData.body){let c=(o.geometry.boundingBox||(o.geometry.computeBoundingBox(),o.geometry.boundingBox)).clone().applyMatrix4(o.matrixWorld);for(let u of s)if(u.box.intersectsBox(c.clone().expandByScalar(-.09))&&n.actors.length>1&&!n.motion&&u.root!==Xc(o,i))throw Error("Badan bertumpuk");s.push({box:c,root:Xc(o,i)})}}});for(let r of i.children.filter(o=>o.visible&&o.isGroup)){r.updateMatrixWorld(!0);let o=1/0;if(r.traverseVisible(l=>{l.isMesh&&l.material.side!==ge&&(o=Math.min(o,new _e().setFromObject(l,!0).min.y))}),!n.motion&&!n.live?.route&&n.actors.every(l=>["idle","wave","talk","think"].includes(l.action)&&!l.vehicle)&&o>.092)throw Error("Karakter melayang");let a=r.position.clone().project(e);if(!Number.isFinite(a.x)||Math.abs(a.x)>1)throw Error("Subjek di luar kamera")}t.traverseVisible(r=>{if(!r.userData.custom)return;let o=new _e().setFromObject(r);if(s.some(({box:a})=>a.clone().expandByScalar(-.05).intersectsBox(o)))throw Error("Properti menembus badan")});for(let{box:r}of s){let o=r.clone().applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix);if(!n.lens&&n.camera!=="close"&&(o.min.x<-1.04||o.max.x>1.04||o.max.y>1.04||o.min.y<-1.04))throw Error("Badan terpotong")}}var Sf={Sukacita:{base:1,spark:1,width:31,jaw:27},Gembira:{base:4,eye:1.14,jaw:13,cheek:.74,spark:1},Puas:{base:6,width:18,smile:7,tilt:.09},Lega:{base:13,eye:.58,jaw:9,slope:5,brow:-4},Kecewa:{base:10,smile:-10,eye:.74,vertical:6},Pilu:{base:23,tear:.56,jaw:4,smile:-11,eye:.82},Merajuk:{base:10,width:11,jaw:6,gaze:8,cheek:.74,asym:4},"Putus Asa":{base:7,squeeze:0,jaw:20,smile:-9,tear:.91},Geram:{base:5,smile:-7,slope:-14,jaw:10,width:27,cheek:.89},Mengomel:{base:5,jaw:25,width:21,asym:5,tilt:.12},Frustrasi:{base:7,sweat:1,brow:6,jaw:14,width:29},Jengkel:{base:15,slope:-8,eye:.49,gaze:9,skew:7,smile:-7},Murka:{base:19,smile:-10,slope:-13,eye:1.21,jaw:29,width:32,cheek:.9},Panik:{base:22,jaw:34,width:23,sweat:1,asym:5},Khawatir:{base:11,gaze:-5,slope:12,brow:-5,jaw:4},Waswas:{base:12,eye:1.18,vertical:5,sweat:.68,width:12,jaw:5},Ngeri:{base:22,eye:1.31,jaw:26,width:10,tear:.54,tilt:-.13},Kaget:{base:22,asym:3,jaw:25,width:17},Melongo:{base:3,eye:1.1,jaw:35,width:13,vertical:-5},Terpukau:{base:4,spark:1.6,jaw:15,width:15,brow:-9,vertical:-4},"Tidak Percaya":{base:24,eye:.8,asym:9,jaw:4,skew:5},Tercengang:{base:22,eye:1.33,jaw:8,width:23,brow:-8,gaze:7},Cemberut:{base:10,cheek:.78,slope:-6,width:16,smile:-13,jaw:1},Menyeringai:{base:4,skew:8,gaze:-6,eye:.68,smile:11,asym:6},"Memutar Mata":{base:15,vertical:-9,gaze:4,smile:-5,width:21},Tersipu:{base:21,cheek:.98,smile:7,tilt:.15},Usil:{base:4,wink:1,asym:6,skew:5,jaw:15,gaze:8},"Heran Sekali":{base:24,asym:9,tilt:.19,eye:1.04},Konsentrasi:{base:8,eye:.69,slope:-7,vertical:6,jaw:0},Penasaran:{base:3,gaze:7,asym:5,tilt:.16,spark:1},Merenung:{base:15,gaze:-5,vertical:-6,jaw:2,asym:3},Kelelahan:{base:9,sweat:.8,jaw:9,tilt:-.14},Kepanasan:{base:7,sweat:1,jaw:29,cheek:.99,slope:9},Kedinginan:{base:11,jaw:7,width:26,eye:.77,tear:.46,skew:4},Menguap:{base:18,jaw:37,width:16,tilt:-.15,tear:.36},Pusing:{base:7,squeeze:1,asym:6,skew:7,jaw:8,tilt:.19}};var wf={Netral:{base:2,gaze:0,tilt:0},Takjub:{base:3,eye:1.29,jaw:19,spark:1,brow:-10},Terharu:{base:4,slope:8,tear:.84,cheek:.69,smile:10},Menangis:{base:7,tear:1,jaw:24,smile:-12,slope:11,cheek:.72},Kesal:{base:5,eye:.61,slope:-12,cheek:.84,smile:-7},Curiga:{base:15,eye:.61,gaze:-8,asym:7,smile:-4,tilt:-.11},Mengedip:{base:4,wink:1,smile:12,cheek:.83,tilt:.1},Terbahak:{base:14,jaw:34,width:35,smile:11,cheek:.94,tilt:.12},Takut:{base:22,slope:10,smile:-9,jaw:16,sweat:1,width:24},Gugup:{base:12,sweat:1,gaze:7,cheek:.64,asym:4},Mengantuk:{base:9,eye:.28,jaw:19,width:11,tilt:.17},Bangga:{base:6,smile:11,width:22,cheek:.48,tilt:-.08}};var{sin:Nr,cos:Tf,PI:Ef,exp:Gx}=Math,Fr=(i,t=0,e=1)=>Math.max(t,Math.min(e,i)),Wx=(i,t,e)=>i+(t-i)*e;function Xx(i){let t=i[3];return{eye:{wide:1.27,half:.48,arc:0,closed:0,squeeze:0}[t]??1,arc:t==="arc"?1:-1,squeeze:+(t==="squeeze"),gaze:i[4],vertical:t==="up"?-7:t==="down"?7:0,brow:i[5],slope:i[6],asym:i[7],width:i[8],jaw:i[9],smile:i[10],skew:i[11],tilt:i[12],cheek:t==="arc"?.78:.29,tear:0,spark:0,sweat:0,wink:0}}var qc=ss.map(Xx),ia=Object.fromEntries(Object.entries({...wf,...Sf}).map(([i,{base:t,...e}])=>[i,{...qc[t-1],...e}]));function sa(i,t,e){let n={};for(let s in i)n[s]=Wx(i[s],t[s],e);return n}function Af(i,t,e,n){let s=i.expression||[],o=qc[i.pose-1],a=0;for(let p of s){let m=ia[p.emotion]||qc[p.emotion-1],g=p.secondary?sa(m,ia[p.secondary],p.blend??.5):m,x=sa(ia.Netral,g,p.intensity??1);if(t<p.at){let d=(t-a)/(p.at-a);o=sa(o,x,d*d*(3-2*d));break}o=x,a=p.at}let l=e+n*.79,c=1-Gx(-Math.pow((l%3.11-1.17)/.057,2)),u=i.lookAt,f=["readWA","replyWA","write","readPhone"].includes(i.action);return{...o,blink:c,gaze:Fr(o.gaze+(u==="left"?-7:u==="right"?7:0)+.85*Nr(l*4),-9,9),vertical:Fr(o.vertical+(f||u==="down"?7:u==="up"?-7:0),-9,9)}}function Yc(i,t,e,n,s){i.setTransform(3,0,0,3,0,0),i.clearRect(0,0,256,256);let r="#39202b";function o(g,x,d,h,b){i.fillStyle=b,i.beginPath(),i.ellipse(g,x,d,h,0,0,2*Ef),i.fill()}function a(g,x,d,h,b,y,M,P=r){i.beginPath(),i.moveTo(g,x),i.quadraticCurveTo(d,h,b,y),i.lineWidth=M,i.strokeStyle=P,i.lineCap="round",i.stroke()}function l(g,x,d){i.save(),i.globalAlpha=d,o(g,x,6,9,"#77cce9"),o(g-2,x-3,2,3,"#efffff"),i.restore()}for(let g of[-1,1]){let x=128+g*56,d=119,h=22*t.eye*t.blink*(g===1?1-t.wink:1),b=76+t.brow*1.65+g*t.asym*1.45,y=-g*t.slope,M=i.createRadialGradient(x+12*g,154,0,x+12*g,154,34);if(M.addColorStop(0,"rgba(250,73,64,"+t.cheek+")"),M.addColorStop(1,"#f2694c00"),o(x+12*g,154,34,21,M),a(x-21,b+y,x,b-8,x+21,b-y,6),h<2)if(t.squeeze>.5)for(let P of[-1,1])a(x+g*18,d+P*13,x,d+P*7,x-g*13,d,5);else a(x-19,d+3,x,d-19*(g===1&&t.wink>.5?1:t.arc),x+19,d+3,5);else{let P=20+5*(t.eye-1);o(x,d,P+1,h+1,r),o(x,d,P,h,"#fffaf2"),i.save(),i.clip();let A=x+t.gaze-g*1.6,I=d+t.vertical,E=14-12*Math.max(0,t.eye-1);o(A,I,E,E*1.27,s||"#80452f"),o(A,I-2,E*.71,E*.99,"#281927"),o(A-4,I-8,4+t.spark,4+t.spark,"white"),o(A+5,I+5,2.4,2.4,"#ffefcb"),i.restore(),a(x-P,d,x,d-h*1.96,x+P,d,2.4)}t.tear>.001&&l(x+g*12,133+23*t.tear+5*Nr(4*n+g),t.tear)}t.sweat>.001&&l(234,86+11*Nr(3*n),t.sweat),a(122,151,128,155,134,151,3,"#b460487a");let c=t.width+.16*e,u=Fr(t.jaw+e,0,43),f=t.smile,p=t.skew,m=183;u<=2?a(128-c,m-f+p,128,m+f,128+c,m-f-p,4.5):(i.save(),i.beginPath(),i.moveTo(128-c,m-f+p),i.quadraticCurveTo(128,m+f-u*.84,128+c,m-f-p),i.quadraticCurveTo(128,m+f+u*1.69,128-c,m-f+p),i.fillStyle="#552036",i.fill(),i.clip(),o(128,m+u*.79,c*.88,u*.47,"#ff7984"),c>17&&o(128,m-u*.46,c*1.27,10,"#fff9e8"),i.restore())}function Zc(i,t,e=0){let n=i.attributes.position,s={soft:.072,balanced:.129,athletic:.09}[t];for(let r=0;r<n.count;r++){let o=Fr((-n.getY(r)-e-.04)/.37);n.setX(r,n.getX(r)*(1-s*o*o))}i.computeVertexNormals()}function Cf(i){return{soft:{head:1.065,waist:1,shoulder:.985},balanced:{head:1,waist:.87,shoulder:1.01},athletic:{head:.963,waist:.89,shoulder:1.107}}[i.anatomy]}function Rf({ch:i={},node:t,box:e,arms:n,legs:s,skin:r}){let o=i.dna,a=o?.outfit,l=a?.top==="schoolUniform"?10691385:3421778,c=a?{sneakers:2714281,school:2171701,boots:8933933}[a.shoes]:15759417,u=n.map((f,p)=>{let m=p?1:-1,g=s[p],x=t(f,0,-.293,0),d=t(x,0,-.208,0);o&&(f.scale.x=g.scale.x=ts(o)[2],p===0&&o.gear.includes("watch")&&(e(x,2630713,0,-.158,0,.224,.062,.244,.029),e(x,5887690,0,-.157,.13,.085,.082,.024,.011)));let h=a?.top==="sweater"?i.shirt:r;e(f,h,0,-.253,0,.204,.216,.236,.096),e(x,h,0,-.097,0,.202,.289,.228,.098),e(d,r,0,-.048,.012,.219,.18,.213,.073);let b=o&&Qo(d,e,t,r,m);o||(e(d,r,-m*.091,-.066,.092,.082,.123,.092,.041).rotation.z=-m*.31);let y=o?[]:Array.from({length:4},(A,I)=>{let E=t(d,(I-1.5)*.049,-.106,.021),_=[.096,.113,.105,.084][I];return e(E,r,0,-_/2,0,.047,_,.085,.023),E}),M=t(g,0,-.425,0),P=t(M,0,-.401,0);e(g,l,0,-.199,0,.325,.535,.405,.099),e(M,a?.bottom==="shorts"?r:l,0,-.18,0,.304,.51,.36,.092),e(M,4211551,0,-.334,0,.313,.074,.37,.033),a?.shoes==="boots"&&e(P,c,0,.112,0,.331,.189,.39,.061),e(P,c,0,.003,.039,.344,.211,.531,.085),e(P,16774106,0,-.07,.042,.359,.096,.547,.039).userData.outsole=!0,e(P,16762225,m*.167,0,.03,.022,.049,.196,.01).rotation.x=-.24;for(let A=0;A<2;A++)e(P,16774876,0,.075,.21+A*.048,.15,.027,.021,.01);return{elbow:x,palm:d,fingers:y,curl:b,knee:M,ankle:P,leg:g,d:m}});return(f,p,m,g,x,d)=>{let h=!f.vehicle&&!p.motion&&!p.live?.route&&!p.live?.change&&!p.live?.activity&&f.prop==="none",b=h&&["walk","run"].includes(f.action);for(let{elbow:y,palm:M,fingers:P,curl:A,knee:I,ankle:E,leg:_,d:v}of u){let w=h&&f.action==="wave"&&v===(p.actors.length===2&&d===0?-1:1);if(y.rotation.x=w?-.27:b?f.action==="run"?-.91:-.32:h&&f.action==="idle"?-.11:0,M.rotation.z=w?.41*Nr(4*Ef*m):0,A?.(w?.05:v===1&&f.prop!=="none"?.96:b?.79:.31,w),P.forEach((F,D)=>{F.rotation.x=w?-.09:b?-.94:-.39,F.rotation.z=(D-1.5)*(w?.173:.019)}),I.rotation.x=0,E.rotation.x=0,b){let F=f.action==="run"?.295:.216,D=-v*x*F,N=.826-Math.max(0,-v*Tf(g*(f.action==="run"?p.weather==="rain"?15:13:7)+d))*(f.action==="run"?.247:.149)-.068,S=Math.acos(Fr((N*N+D*D-.425**2-.401**2)/(2*.425*.401),-1,1));I.rotation.x=S,_.rotation.x=Math.atan2(-D,N)-Math.atan2(.401*Nr(S),.425+.401*Tf(S)),E.rotation.x=-_.rotation.x-S}}return b}}var qx={CH:[16,8],TH:[20,5],R:[13,12],KG:[21,19],N:[19,7],W:[9,12],MBP:[16,0],FV:[18,4],A:[23,32],E:[25,16],I:[27,9],O:[14,27],U:[10,19],L:[20,13],S:[21,6]};function Jc(i,t,e){let n=t?.speaker===e,s=n&&t.emotion?sa(i,{...i,...ia[t.emotion]},t.weight):{...i},r=n?t.shape:"rest";if(r==="rest")return{...s,jaw:0};let[o,a]=qx[r];return{...s,width:o,jaw:a*(.46+.54*t.energy),brow:s.brow-2.8*t.accent,cheek:Math.min(1,s.cheek+.09*t.accent),tilt:s.tilt+.029*t.accent,smile:s.smile*(r==="O"||r==="U"?.22:.7),skew:s.skew*.45}}var{sin:Yx,exp:Zx,abs:Jx}=Math,un=(i,t=0,e=1)=>Math.min(e,Math.max(t,i)),ra=i=>Zx(-i*i);function Pf(i,t,e,n,s,r,o){let a=t.facial,l={...i},c=Math.round(n*30),u=r?.[c],f=n+s*.631,p=a.exaggeration??1,m=(a.micro??.5)*ra((f%1.71-.76)/.088);l.eye=un(l.eye*(1+.28*(p-1)),0,1.47),l.brow=un(l.brow*p-4*m,-14,13),l.asym=un(l.asym*p+3*m,-11,11),l.width=un(l.width*(1+.38*(p-1)),6,40),l.jaw=un(l.jaw*p,0,42),l.smile=un(l.smile*p,-16,16),l.cheek=un(l.cheek+m*.18),l.tilt+=.035*m;let g=un((.72-l.eye)*1.5),d=["walk","run"].includes(e.motion||t.action)?3.48:2.77,h=Math.floor(f/d),b=f%d-d*(.53+.18*Yx(h*4.91+s));l.blink=a.blink===!1?1:1-ra(b/(b<0?.052:.079+.039*g));let y=r?.[c-4];if(a.listen!==!1&&y&&y.speaker!==t.name&&e.actors.some(A=>A.name===y.speaker)){let A=y.accent*y.weight;l.brow-=4*A,l.tilt+=.06*A,l.eye=un(l.eye+.115*A,0,1.47),l.smile+=A*(["Takut","Menangis","Panik","Ngeri","Pilu","Murka","Khawatir","Kecewa"].includes(y.emotion)?-4:3)}if(!r)return l;let M=u?.speaker===t.name,P=o(l,u,t.name);if(M&&P.jaw>0)for(let A of[r[c-1],r[c+1]]){if(A?.speaker!==t.name||!A.energy||["rest","MBP"].includes(A.shape))continue;let I=o(l,A,t.name);for(let E of["width","jaw","smile"])P[E]+=.17*(I[E]-P[E])}return P}function If(i,t,e,n,s,r,o){let a=t.gaze??"auto";if(a==="free"||a==="auto"&&r.lookAt&&r.lookAt!=="partner")return;let l=a==="camera"?s:n;if((a==="prop"||a==="auto"&&(r.prop!=="none"||["readPhone","replyWA","readWA","write"].includes(r.action)))&&(l=null,o?.traverseVisible(f=>{f.userData.eyeTarget&&(l=f)}),!l)){i.gaze=r.prop==="box"?0:6,i.vertical=8;return}if(!l)return;let c=e.worldToLocal(l.getWorldPosition(new z)),u=Math.max(.01,c.length());i.gaze=un(11*c.x/u,-9,9),i.vertical=un(-12*c.y/u,-8,8)}function Df(i,t){let e=i.attributes.normal.array.slice(),n=[i,t].map((s,r)=>{let o=s.attributes.position,a=o.array.slice(),l=[];for(let c=0;c<o.count;c++){let u=Jx(o.getX(c)),f=o.getY(c)-.025*r,p=o.getZ(c),m=un((p+.08)/.32),g=o.getX(c)<0?-1:1,x=(d,h,b,y)=>m*ra((u-d)/b)*ra((f-h)/y);l.push([g,m*un((-f-.08)/.31),x(.19,-.105,.108,.08),x(.15,.108,.099,.051),x(.15,0,.088,.063),x(0,-.173,.113,.075)])}return{g:s,p:o,rest:a,weights:l}});return s=>{for(let{g:r,p:o,rest:a,weights:l}of n){if(!s)o.array.set(a);else for(let c=0;c<o.count;c++){let[u,f,p,m,g,x]=l[c],d=c*3,h=(s?.jaw??0)/42,b=s?-(s.brow+u*s.asym)*82e-5:0,y=s?s.eye*s.blink*(u>0?1-s.wink:1):0;o.setXYZ(c,a[d]+u*p*(s?.cheek??0)*.012,a[d+1]-f*.049*h+m*b,a[d+2]+p*(s?.cheek??0)*.012+g*y*.009+x*h*.008)}o.needsUpdate=!0,r.computeBoundingBox(),r.computeBoundingSphere()}s?i.computeVertexNormals():(i.attributes.normal.array.set(e),i.attributes.normal.needsUpdate=!0)}}var Or=(...i)=>new z(...i),{sin:$c,cos:oa,PI:jc,tan:Lf,atan:$x}=Math;function jx(i,t){let e=Math.min(1,Math.max(0,(i-t.hold)/(1-2*t.hold)));return t.ease==="linear"?e:t.ease==="in"?e*e:t.ease==="out"?1-(1-e)**2:e*e*(3-2*e)}function Uf(i){i.userData.directed&&(i.fov=32,i.far=25,i.updateProjectionMatrix(),delete i.userData.directed,delete i.userData.focus)}function Kx(i){let t=[];return i.traverseVisible(e=>{if(!e.isMesh||e.material.side===ge)return;e.geometry.boundingBox||e.geometry.computeBoundingBox();let n=e.geometry.boundingBox;for(let s of[n.min.x,n.max.x])for(let r of[n.min.y,n.max.y])for(let o of[n.min.z,n.max.z])t.push(Or(s,r,o).applyMatrix4(e.matrixWorld))}),t}function Qx(i,t,e,n){let s=1-2*n,r=Lf(i.fov*jc/360)*s,o=0;for(let a of t){let l=a.clone().applyMatrix4(i.matrixWorldInverse);o=Math.max(o,l.z+Math.max(Math.abs(l.x)/i.aspect,Math.abs(l.y))/r)}return o>0&&(i.translateZ(o+.001),i.updateMatrixWorld(!0)),e+(o>0?o+.001:0)}var aa=new WeakMap;function Nf(i,t){if(aa.has(i))return;let e={ratio:1,probing:!0};aa.set(i,e);try{for(let n=i.start;n<i.end;n++)t(n);e.probing=!1}catch(n){throw aa.delete(i),n}}function Ff(i,t,e,n){let s=aa.get(t),r=t.lens,o=jx(n,r),a=r.side==="left"?-1:1,l=e.get(r.target),c=["close","medium"].includes(r.size),u=t.actors.length===2,f=["sleep","lie"].includes(t.actors[0]?.action),p=l?.root.scale.x||1,m=[];for(let v of t.actors){let w=e.get(v.name);w.root.updateMatrixWorld(!0),(!c||w===l)&&m.push(...Kx(c?w.head:w.root))}let g=Or(0,2.08,0);if(l){let v=l.root.position;c?(g.copy(l.head.getWorldPosition(Or())),g.y-=(r.size==="close"?.12:.3)*p,u&&(g.x+=t.actors[0].name===r.target?.044*p:-.044*p)):f?g.set(0,.32*p,.18*p):u?g.set(0,1.4,0):g.set(v.x,v.y+1.4*p,v.z)}["static","pan","tilt"].includes(r.move)&&(s.fixed??=g.clone(),g.copy(s.fixed));let x={establish:14.4,full:7.35,medium:5.05,close:4.4,two:10.7},d=t.actors[0]?.vehicle,h=x[r.size]*(u&&!c||r.size==="establish"?1:p);d&&(h=Math.max(h,({bus:18,car:14,angkot:15}[d]||9.6)*p)),f&&(h=Math.max(h,8.1*p));let b=u&&c?t.actors[0].name===r.target?.29:-.29:0,y=f?1.15:{eye:.063,high:.39,low:-.125,overhead:1.21}[r.angle],M=r.power,P=r.fov,A=g.clone();switch(r.move){case"push":h*=1+.32*M*(1-o);break;case"pull":h*=1+.37*M*o;break;case"arc":b+=a*(o-.5)*.89*M;break;case"crane":y+=.36*o*M,g.y+=.34*o*M;break;case"tilt":g.y+=(o-.5)*1.44*p*M;break;case"track":b+=a*.43*M;break;case"pan":g.x+=a*(o-.5)*h*.071*M;break;case"dollyZoom":{let v=1+.54*M*(1-o);h*=v,P=$x(Lf(P*jc/360)/v)*360/jc;break}}y=Math.min(1.43,y),i.fov=P,i.far=80,i.userData.directed=!0,i.updateProjectionMatrix();let I=Or($c(b)*oa(y),$c(y),oa(b)*oa(y));if(c&&r.size==="close"){let v=Or(oa(b),0,-$c(b));if(s.trim===void 0){let w=m.map(F=>F.clone().sub(g).dot(v));s.trim=(Math.min(...w)+Math.max(...w))*.43}g.addScaledVector(v,s.trim),A.addScaledVector(v,s.trim)}let E=h;if(s.probing||(h*=s.ratio),i.position.copy(r.move==="pan"||r.move==="tilt"?A:g).addScaledVector(I,h),i.position.y<.16&&(i.position.y=.16),i.lookAt(g),i.updateMatrixWorld(!0),s.probing){let v=Qx(i,m,E,r.margin);v>E&&(s.ratio=Math.max(s.ratio,v/E*1.025));return}i.userData.focus=i.position.distanceTo(g);let _=0;for(let v of m){let w=v.project(i);if(_=Math.max(_,Math.abs(w.x),Math.abs(w.y)),!Number.isFinite(_)||_>1-2*r.margin+1e-4||Math.abs(w.z)>1)throw Error("Director: bingkai tidak aman")}return{fov:P,edge:_,ratio:s.ratio,distance:i.userData.focus,position:i.position.toArray(),aim:g.toArray()}}window.poses=ss;var{cos:oi,sin:pn,PI:Hn}=Math;var Oe=window.WIDTH||360,js=Oe*16/9,dn=new Ro({alpha:!0,antialias:!0,preserveDrawingBuffer:!0}),ri=new yr,fe=new Ce(32,9/16,.03,25);dn.setSize(Oe,js);function mn(i,t,e=0,n=0,s=0){return i.add(t),t.position.set(e,n,s),t}var Fe=(...i)=>mn(i[0],new pe,...i.slice(1));function $t(i,t,e,n,s,r,o,a,l){let c=new Re(r,o,a,10,10,10),u=c.attributes.position,f=new z(r/2-l,o/2-l,a/2-l),p=f.clone().negate();for(let x=0;x<u.count;x++){let d=new z().fromBufferAttribute(u,x),h=d.clone().clamp(p,f);d.sub(h).normalize().multiplyScalar(l).add(h),u.setXYZ(x,d.x,d.y,d.z)}c.computeVertexNormals();let m=mn(i,new Xt(c,new ue({color:t,roughness:.84})),e,n,s),g=new Xt(c,new Xe({color:3482682,side:ge}));return g.scale.set(1+.012/r,1+.012/o,1+.012/a),m.add(g),m}ri.add(new ii(16774638,16764346,1.68));mn(ri,new Un(16772048,2.23),-3,5,4);mn(ri,new Un(10414847,3.45),4,2,-3);var se=window.story,ie=yf(dn,se,Oe,js);Vu(se.shots);if(ie){let i=new Un(16767135,1.7);mn(ri,i,-3,3,-4)}function Bf(i,t=[]){for(let e of t){let n={box:()=>new Re,sphere:()=>new Ue(.5,24,14),cone:()=>new Dn(.5,1,16),cylinder:()=>new ni(.5,.5,1,20)}[e.shape](),s=mn(i,new Xt(n,new ue({color:e.color,roughness:.68})),...e.at);s.userData.custom=!0,window.story.cinema&&e.surface&&(s.userData.surface=s.userData.signatureSurface=e.surface),s.scale.set(...e.size),s.rotation.set(...e.rotation||[0,0,0])}}function t_(i){let t=i.dna,e=Cf(i),n=i.hair||2498098,s=i.shirt||2334418,r=i.skin||16757112,o=Fe(ri),a=Fe(o,0,.94,0),l=Fe(a,0,.873,0),c=Fe(l,0,.42,0),u=[],f=$t(c,r,0,0,0,.82,.82,.72,t?Pc(t):ie?.218:.2);if(f.userData.body=!0,e&&(t?Ic(f.geometry,t):Zc(f.geometry,i.anatomy),c.scale.set(e.head,e.head,1),t)){let S=ts(t)[1]*e.head;c.scale.set(S,S,1),c.position.y+=.37*(S-1)}o.userData.skinColor=new Ft(r).getHex();let p=Fe(c);t||Nc(p,i,n,$t);for(let S of[-1,1]){$t(c,r,S*.412,-.053,.009,.141,.193,.164,.067),$t(c,16154454,S*.437,-.055,.074,.066,.094,.043,.021);let L=Fe(o,S*.176,.945,0);if(!e){$t(L,3421778,0,.533-.945,0,.329,.89,.407,.078),$t(L,15759417,0,.122-.945,.039,.344,.211,.531,.085),$t(L,16774106,0,.049-.945,.042,.359,.096,.547,.039);for(let k=0;k<2;k++)$t(L,16774876,0,.194-.945,.21+k*.048,.15,.027,.021,.01)}let U=Fe(a,S*.378,.681,0);u.push(U),$t(U,s,0,-.075,0,.255,.325,.415,.109),$t(U,7791076,0,-.196,0,.25,.059,.402,.028),e||($t(U,r,0,-.367,0,.215,.345,.279,.106),$t(U,r,0,-.555,.022,.243,.25,.31,.11),$t(U,r,-S*.086,-.525,.142,.098,.126,.1,.048))}let m=$t(a,s,0,.367,0,.714,.869,.498,.119);if(m.userData.body=!0,e){let S=m.geometry.attributes.position;for(let L=0;L<S.count;L++){let U=S.getY(L)/.869+.5;S.setX(L,S.getX(L)*(e.waist+(e.shoulder-e.waist)*U))}m.geometry.computeVertexNormals()}else if(ie){let S=m.geometry.attributes.position;for(let L=0;L<S.count;L++)S.setX(L,S.getX(L)*(.96+.095*S.getY(L)));m.geometry.computeVertexNormals()}$t(a,1205145,0,.751,0,.477,.127,.495,.063),$t(a,r,0,.816,0,.329,.185,.341,.071),$t(a,1669549,.17,.447,.242,.199,.178,.033,.016),$t(a,16760650,.17,.469,.269,.069,.069,.021,.01).rotation.z=Hn/4;function g(S,L){let U=document.createElement("canvas");return U.width=S,U.height=L,U}let x=g(768,768),d=x.getContext("2d"),h=new wi(x);h.colorSpace=Le;let b=new Ye(.702,.694,36,36),y=b.attributes.position,M=t?Pc(t):ie?.218:.2;for(let S=0;S<y.count;S++){let L=Math.max(0,Math.abs(y.getX(S))-(.41-M)),U=Math.max(0,Math.abs(y.getY(S)-.025)-(.41-M));y.setZ(S,(t||ie?.363-M:.163)+Math.sqrt(Math.max(0,(t||ie?M*M:.04)-L*L-U*U)))}t?Ic(b,t,-.025):e&&Zc(b,i.anatomy,-.025),mn(c,new Xt(b,new Xe({map:h,transparent:!0,depthWrite:!1})),0,-.025,0);function P(S,L,U,k,X,nt,St,Dt){let Z=ss[S],it=ss[k],mt=X,rt=lt=>it[lt]+(Z[lt]-it[lt])*mt,vt=mt<.5?it[3]:Z[3],Ut=vt==="arc",Ct=vt==="wide",Ot=St;d.setTransform(3,0,0,3,0,0),d.clearRect(0,0,256,256);let K="#331f2b";function tt(lt,R,T,H,J){d.fillStyle=J,d.beginPath(),d.ellipse(lt,R,T,H,0,0,2*Hn),d.fill()}function O(lt,...R){d.lineWidth=lt,d.lineJoin=d.lineCap="round",d.strokeStyle=K,d.beginPath(),d.moveTo(...R.shift());for(let T of R)T.length===4?d.quadraticCurveTo(...T):d.lineTo(...T);d.stroke()}for(let lt of[-1,1]){let R=128+lt*57,T=119,H=74+rt(5)*1.8+lt*rt(7)*1.6,J=-rt(6)*lt,et=d.createRadialGradient(R+lt*16,154,0,R+lt*16,154,28);if(et.addColorStop(0,Ut?"#fe6953bd":"#f964505c"),et.addColorStop(1,"#f6693800"),tt(R+lt*16,154,28,18,et),O(6,[R-19,H+J],[R,H-6,R+19,H-J]),Ut||vt==="closed")O(5,[R-17,T+3],[R,T+(Ut?-22:17),R+17,T+3]);else if(vt==="squeeze")O(5,[R+lt*15,T-12],[R-lt*13,T],[R+lt*15,T+12]);else{let j=(Ct?26:vt==="half"?9:20)*Ot,wt=Ct?21:15;d.save(),tt(R,T,wt+1,j+1,K),tt(R,T,wt,j,"#fffaf1"),d.clip();let ut=R+rt(4)+lt*-1+(Dt.lookAt==="left"?-4:Dt.lookAt==="right"?4:0),xt=T+(["write","readWA","readPhone","replyWA"].includes(Dt.action)?6:0)+(vt==="down"?7:vt==="up"?-7:0);tt(ut,xt,Ct?6:10,Ct?9:16,K),tt(ut+3,xt-6,3.1,3.1,"white"),ie&&tt(ut-3,xt+5,2,2,"#ffe6bf"),d.restore(),vt==="half"&&O(5,[R-17,T-8],[R+17,T-8])}}let gt=rt(8),Q=rt(10),ht=rt(11),ot=rt(9),Tt=183;!U&&[0,13,15,19,22].includes(S)&&(ot*=.81+.19*oi(L*6*Hn)),ot+=nt,ot<2?O(4,[128-gt,Tt-Q+ht],[128,Tt+Q,128+gt,Tt-Q-ht]):(d.save(),d.beginPath(),d.moveTo(128-gt,Tt-Q+ht),d.quadraticCurveTo(128,Tt+Q-ot*.69,128+gt,Tt-Q-ht),d.quadraticCurveTo(128,Tt+Q+ot*1.76,128-gt,Tt-Q+ht),d.fillStyle="#5d2431",d.fill(),d.clip(),tt(128,Tt+ot*.87,gt*.86,ot*.47,"#ff7979"),gt>=18&&ot>8&&tt(128,Tt-ot*.38,gt,7,"#fff8e8"),d.restore()),h.needsUpdate=!0}if(Bf(c,i.accessories),i.style==="bun"&&$t(p,n,0,.495,-.22,.469,.403,.452,.19),ie){p.traverse(S=>{S.isMesh&&(S.userData.surface="hair")});for(let S of[-1,1]){let L=S===1?1:0;if($t(c,16761227,S*.448,-.09,.081,.047,.062,.027,.012),!e)for(let U=-1;U<=1;U++)$t(u[L],r,U*.062,-.611,.143,.061,.103,.054,.026);e||($t(o.children[L+1],16765564,S*.167,-.826,.05,.017,.039,.204,.008).rotation.x=-.24),$t(a,s,S*.196,.083,.238,.206,.036,.026,.012).rotation.z=.18*S}}let A=Fe(u[1],0,-.55,.217),I={star:Fe(A),book:Fe(A),gift:Fe(A),ball:Fe(A)};for(let S of Object.values(I))S.userData.eyeTarget=!0;let E=new br;for(let S=0;S<10;S++){let L=S%2?.117:.239,U=Hn*.5+S*Hn/5;E[S?"lineTo":"moveTo"](L*oi(U),L*pn(U))}E.closePath(),mn(I.star,new Xt(new ko(E,{depth:.066,bevelThickness:.014,bevelSize:.018,bevelSegments:3}),new ue({color:16759585,emissive:16746496,emissiveIntensity:.55,metalness:.19,roughness:.31}))),$t(I.book,13191741,0,0,0,.33,.43,.12,.024),$t(I.book,16773054,0,.065,.061,.23,.063,.009,.003),$t(I.gift,13515093,0,0,.04,.36,.34,.34,.035),$t(I.gift,16767573,0,0,.04,.067,.356,.36,.02),mn(I.ball,new Xt(new Ue(.202,28,16),new ue({color:16544563})),0,0,.07);let _=o.children.slice(1,3);t&&nf(i,c,p,a,u,$t,Nc);let v=e&&Rf({ch:i,node:Fe,box:$t,arms:u,legs:_,skin:r}),w=tf({root:o,torso:a,head:c,neck:l,arms:u,legs:_,blue:s,skin:r,box:$t,node:Fe,hairGroup:p,limb:zn}),F=sf({root:o,torso:a,arms:u,legs:_,blue:s,skin:r,ch:i,box:$t,node:Fe}),D=uf({ch:i,root:o,torso:a,neck:l,arms:u,legs:_,hairGroup:p,blue:s,skin:r,box:$t,node:Fe}),B,N;return{root:o,head:c,finish(S){N?.(S)},pose(S,L,U,k,X,nt){let St=S.pose-1,Dt=L.actors.length===2,Z=Dt?1-X*2:0,it=Qu(S),mt=L.weather==="rain",rt=!!it||["run","walk"].includes(S.action),vt=S.action==="run",Ut=S.action==="wave",Ct=S.action==="jump"?4*U*(1-U):0,Ot=pn(k*(it?.[0]??(vt?mt?15:13:7))+X+(S.action==="interval"?1.9*pn(k*3):0)),K=pn(k*4+X),tt=(S.facial||e||S.expression||i.iris||se.speech)&&Af(S,U,k,X),O=se.speech?.[Math.round(k*30)];if(N=null,S.facial?(tt=Pf(tt,S,L,k,X,se.speech,Jc),B??=Df(f.geometry,b),B(tt)):(B&&(B(null),B=null),se.speech&&(tt=Jc(tt,O,S.name))),se.speech&&window.visualQA&&(!Number.isFinite(tt.jaw)||(O?.speaker!==S.name||!O.energy||O.shape==="MBP")&&tt.jaw!==0))throw Error("Lip-sync tidak valid");S.facial?N=Q=>{if(If(tt,S.facial,c,Q,fe,S,o),window.visualQA&&!Object.values(tt).every(Number.isFinite))throw Error("Rig wajah tidak valid");Yc(d,tt,nt,k,i.iris),h.needsUpdate=!0}:tt?(Yc(d,tt,nt,k,i.iris),h.needsUpdate=!0):P(St,U,!0,St,1,nt,1-.958*Math.exp(-Math.pow(((k+X*.68)%2.46-.64)/.052,2)),S),o.position.set(-Z*.72+(!Dt&&rt?.49*(U-.5):0),Ct*.46+(rt?(it?.[3]??.056)*Math.abs(Ot):0),rt?.64*(U-.5):0),o.rotation.y=Ir(S,L)?-.34:Z*.31+(rt&&!Dt?it||mt?.69:.37:.043*K),l.rotation.set(S.action==="nod"?.163*pn(4*Hn*U):.035*K,Z*.135+.044*oi(k*4),(tt?.tilt??ss[St][12])+.041*K),a.position.z=0,a.position.y=.94+.012*K,a.rotation.x=it?.[2]??(vt?mt?.254:.164:-Ct*.158),u.forEach((Q,ht)=>{let ot=ht*2-1;_[ht].rotation.x=ot*(rt?Ot*(it?.[1]??(vt?.73:.45)):Ct*.46),Q.rotation.set(-.122-_[ht].rotation.x,0,ot*(.152+Ct*.41+.045*K)),(Z===1?0:1)===ht&&Ut&&(Q.rotation.z=ot*(2.48+.31*pn(k*10))),ht===1&&S.action==="think"&&Q.rotation.set(-2.12,0,-.63),ht===1&&S.prop!=="none"&&!(Ut&&Z!==1)&&(Q.rotation.x=-1.28)});for(let[Q,ht]of Object.entries(I))ht.visible=Q===S.prop;let gt=S.view==="exterior"||["car","bus","angkot"].includes(S.vehicle)&&S.view!=="window"&&!L.caption&&S.action!=="talk"&&!se.subtitles?.some(Q=>Q.start<L.end&&Q.end>L.start);a.visible=!gt,F(L.motion&&!S.vehicle||["readPhone","readWA","replyWA","call"].includes(S.action)?{...S,prop:"none"}:S,k,gt,L.motion&&!L.advanced?na(L,U,o.scale.x)/o.scale.x:void 0),w(L.motion?{...S,umbrella:!1}:S,L,k,U,Z,se.speech?O?.energy?O.speaker:null:L.speaker),Ir(S,L)&&!Dt&&(o.position.x=(.395+.22*(U-.5))*o.scale.x),S.vehicle&&(o.rotation.y=gt||["motorcycle","bicycle"].includes(S.vehicle)?.73:.328,l.rotation.y-=.22),v?.(S,L,U,k,Ot,X)&&(o.position.y=$e(L.world)-.068*o.scale.y),D(S,L,U,k,X),t&&S.turn&&(o.rotation.y=S.turn==="spin"?2*Hn*U:S.turn==="side"?Hn/2:0,l.rotation.y=0),A.quaternion.copy(u[1].quaternion).invert()}}}var Ri=new Map(Object.entries(se.characters).map(([i,t])=>[i,t_(t)])),Ks=document.createElement("canvas");Ks.width=Oe;Ks.height=js;var zf=Object.values(se.characters).some(i=>i.anatomy||i.iris)||se.shots.some(i=>i.actors.some(t=>t.expression)),at=Ks.getContext("2d",zf?{willReadFrequently:!0}:void 0),la=Ks.cloneNode(),Ke=la.getContext("2d");document.body.append(Ks);function e_(i){let t=new yr,e=i.world;if(Bf(t,i.set),jo(i))return ju(t,i,ie?.level),t;if(e==="market")return mf(t),t;let n=e==="beach",s=e==="park",r=e==="classroom";t.background=new Ft(i.tint||(n?8510202:s?10148846:r?16768170:4688277)),t.fog=new Si(16773075,.041),t.add(new ii(16777215,16767164,1.68)),mn(t,new Un(16772299,2.23),-4,6,4);function o(l,c,u,f,p,m,g){return mn(t,new Xt(new Re(f,p,m),new ue({color:g})),l,c,u)}function a(l,c,u,f,p){return mn(t,new Xt(new Vo(f,1),new ue({color:p,flatShading:!0})),l,c,u)}if(o(0,-.14,0,40,.28,38,s?7907936:n?15712119:r?14128998:5018519),["street","village","mountains"].includes(e)){t.background=new Ft(9886458),o(0,0,0,40,.02,38,7641938),o(0,.02,0,32,.02,3.8,5660011);for(let l=-7;l<=7;l++){if(o(l*1.6,.035,.94,.81,.01,.062,16772535),a(l*2.3,1,-11,3.52,3569525).scale.y=1.2+.47*oi(l*5),e==="mountains")continue;let c=l*2.73,u=e==="street"?3.9+pn(l):1.82;o(c,u/2,-4,2.53,u,2,[16100456,6332847,15585174][(l+9)%3]),e==="village"&&(mn(t,new Xt(new Dn(2,.94,4),new ue({color:12142902})),c,u+.47,-4).rotation.y=Hn/4);for(let f=.8;f<u;f+=1.13)for(let p of[-1,1])o(c+p*.69,f,-2.986,.64,.71,.04,i.time==="night"?16767097:3433338)}}else if(r){o(0,3,-4,24,6,.4,15652248),o(0,2.29,-3.69,5,2.59,.1,9916716),o(0,2.29,-3.59,4.81,2.42,.1,1466461);for(let l=-2;l<=2;l++){o(l*1.38,.91,-2,1.24,.13,.72,11694144);for(let c of[-1,1])o(l*1.38+c*.47,.44,-2,.085,.89,.09,4012359)}for(let l=-1;l<=1;l++)o(l*.37,1.16,-3.47,.24,.047,.08,16777215)}else if(s||n){for(let l=-3;l<=3;l++)a(l*2.63,4.73+.62*pn(l*3.1+2),-8,1.12,16775140).scale.set(1.32,.38,.65);if(s){o(0,.01,0,2.23,.021,24,14793865);for(let l=0;l<16;l++){let c=(l%2?1:-1)*(2.1+.63*pn(l)),u=-1.8-l*.75;o(c,1.24,u,.29,2.48,.29,9590066);for(let f=0;f<3;f++)a(c+.41*oi(f*3),2.58+f*.52,u,.94,[2521181,4827472,9028937][f]);for(let f=0;f<5;f++)a((l%2?1:-1)*(1.16+.18*f),.114,u+f*.21,.12,f%2?16762673:16742488)}}else{o(0,.08,-10,40,.2,14,2463933);for(let l=0;l<8;l++)o(2*pn(l*2),.19,-3.24-l*.64,2.14,.02,.15,12776681);a(1.48,3.7,-8,.72,16768872);for(let l of[-1,1]){o(l*2,1.65,-3,.22,3.3,.22,12416058).rotation.z=l*.11;for(let c=-2;c<=2;c++)a(l*1.82+c*.46,3.32-.13*c*c,-3,.8,2591069).scale.set(.88,.25,.52)}}}else if(!i.set?.length)for(let l=-5;l<=5;l++)o(l*.88,1.2,-4,.78,2+.73*oi(l*3),.4,l%2?2653828:6138277);return t}var Of,fn;window.frame=(i,t=!1,e=!1)=>{let n=se.shots.find(_=>i<_.end),s=i/30,r=(i-n.start)/Math.max(1,n.end-n.start-1),o=(1-oi(Hn*r))/2,a=n.actors.length>1,l=n.camera,c=l==="close"&&!a,u=a?10.32:7.21,f=1.39;l==="push"&&(u+=.9*(1-o)),l==="pull"&&(u+=1.1*o),c&&(u=3.96-.27*o,f=2.065);let p=l==="arc"?.58*(o-.5):0,m=n.actors[0],g=m?.vehicle;c&&se.characters[m?.name]?.anatomy&&(u+=.62);let x=se.characters[m?.name]?.dna?ts(se.characters[m.name].dna)[0]:Dr.family[se.characters[m?.name]?.role]?.[3]||1;if(g){let _=["bicycle","motorcycle"].includes(g);_||(p*=.32),u=(_?9:g==="bus"?18:15)*x+(l==="push"?1-o:l==="pull"?o:0),f=1.52*x}else n.actors.some(_=>Ir(_,n))?(u=a?13:9.2*x,f=1.81*(a?1:x)):a||(u*=x,f*=x);n.actors.some(_=>["raise","point","write","readWA","replyWA"].includes(_.action))&&(u=Math.max(u,a?13:8.88*x),f=a?1.39:1.39*x);let d=jo(n)||!!n.lens;d&&!n.motion&&!g&&!c&&(u=Math.max(u,n.builder?.overview||!m?14.5:Ee(n)?10.1:11.9)+(l==="push"?.9*(1-o):l==="pull"?1.1*o:0),f=Ee(n)?1.74:2.03,n.siteState&&!m&&!Ee(n)&&(u+=3.5*(n.siteState.floors-1),f=2.18+1.05*(n.siteState.floors-1)));let h=Rc(m),b=$e(n.world);h&&(p=0);function y(){fe.position.set(.53*x,b+7.14*x,3.53*x),fe.lookAt(0,b+.32*x,.21*x),fe.updateMatrixWorld()}function M(){n.lens||(fe.position.set(u*pn(p),f+(d?1.17:.28)+(l==="crane"?1.75*o:0),u*oi(p)),fe.lookAt(0,f,0),fe.updateMatrixWorld(),h&&y(),n.motion&&hf(fe,n,r,x))}Uf(fe);function P(_,v){let w=Ri.get(_.name),F=se.speech?0:n.speaker===_.name?se.levels?se.levels[i]*14:n.caption||["talk","chat","call"].includes(_.action)?9*Math.abs(pn(14*s)):0:0;w.pose(_,n,r,s,v,F)}if(n.lens){e||Nf(n,v=>window.frame(v,!0,!0));for(let v of n.actors)Ri.get(v.name).root.visible=!0;n.actors.forEach(P);let _=Ff(fe,n,Ri,r);if(e)return!0;t&&(window.directorReport??={},window.directorReport[i]=_)}if((d||n.motion)&&M(),Of!==n&&(fn&&fn.traverse(_=>{_.shadow?.dispose(),_.material?.map?.userData.shared||_.material?.map?.dispose(),_.geometry?.dispose(),_.material?.dispose()}),fn=e_(n),Of=n,ie?.prepare(fn,n),n.motion&&cf(n,fn)),fn.userData.tick?.(s,r),!t&&ie?.cinema)at.setTransform(Oe/1080,0,0,Oe/1080,0,0),M();else if(!t){n.motion||d?(Ke.shot=null,ie?ie.background(fn,fe,n,s):dn.render(fn,fe),n.lens&&["medium","close"].includes(n.lens.size)?(Ke.filter="none",Ke.drawImage(dn.domElement,0,0),Ke.filter="blur("+Oe*(n.lens.size==="close"?.019:.009)+"px)",Ke.drawImage(dn.domElement,-Oe*.03,-js*.03,Oe*1.06,js*1.06),Ke.filter="none"):(Ke.filter="none",Ke.drawImage(dn.domElement,0,0))):Ke.shot!==n&&(Ke.shot=n,fe.position.set(0,1.93,a?9:6),fe.lookAt(0,1.48,0),h&&y(),ie?ie.background(fn,fe,n,s):dn.render(fn,fe),h?(Ke.filter="none",Ke.drawImage(dn.domElement,0,0)):(Ke.filter="blur("+Oe*(c?.008:.0028)+"px)",Ke.drawImage(dn.domElement,-10,-10,Oe+20,js+20)));let _=n.tint||"#18485e";at.setTransform(Oe/1080,0,0,Oe/1080,0,0);let v=l==="pull"?1-o:o;h||n.motion||d?at.drawImage(la,0,0,1080,1920):at.drawImage(la,-40-24*v+p*99,-44-39*v,1160+48*v,2008+78*v),!Ee(n)&&n.weather==="fog"&&(at.fillStyle="#d8e5ec66",at.fillRect(0,0,1080,1920)),n.tint&&(at.fillStyle=_+"38",at.fillRect(0,0,1080,1920)),M()}let A=[];Ri.forEach(_=>_.root.visible=!1);for(let[_,v]of n.actors.entries()){let w=Ri.get(v.name);if(w.root.visible=!0,!n.lens)P(v,_);else if(["close","medium"].includes(n.lens.size)&&n.lens.target!==v.name){w.root.visible=!1;continue}if(n.motion){let B=ff(w.root,fe,n);for(let N of B)for(let S of A)if(N.clone().expandByScalar(-.039).intersectsBox(S))throw Error("Collision: dua karakter");A.push(...B)}if(t&&se.characters[v.name].anatomy&&!n.motion&&!v.vehicle&&!n.live?.route&&v.prop==="none"&&["idle","wave","walk","run"].includes(v.action)){let B=[];if(w.root.updateMatrixWorld(!0),w.root.traverseVisible(N=>{N.userData.outsole&&B.push(new _e().setFromObject(N,!0).min.y)}),B.length!==2||Math.abs(Math.min(...B)-b)>.036)throw Error("Kontak telapak kaki tidak valid")}if(t&&n.live&&Yu(fn,w.root,n.live),t||ie?.cinema)continue;if(h){for(let B of[0,.305]){at.save(),at.beginPath();for(let[N,S]of[[-1,-1],[1,-1],[1,1],[-1,1]]){let L=new z(N*(B?.31:.701)*x,b+B*x,S*(B?1.32:1.63)*x).project(fe);at.lineTo((1+L.x)*540,(1-L.y)*960)}if(at.closePath(),zf){at.fillStyle="#2015290c";for(let N=0;N<24;N++){let S=39*Math.sqrt((N+.5)/24);at.save(),at.translate(17+S*oi(N*2.4),13+S*pn(N*2.4)),at.fill(),at.restore()}}else at.shadowBlur=Oe*.034,at.shadowOffsetX=Oe*.019,at.shadowOffsetY=Oe*.014,at.shadowColor="#201529da";at.fillStyle="#22173299",at.fill(),at.restore()}continue}(n.motion||ie)&&!n.live?.route&&w.root.traverseVisible(B=>{if(!B.userData.wheel&&(!B.userData.sole||g))return;let N=B.getWorldPosition(new z),S=B.userData.wheel?.74:Math.max(0,.67-(N.y-b-.075)*2.6);N.y=b,N.project(fe),at.save(),at.translate((1+N.x)*540,(1-N.y)*960),at.scale(g?.73:1,.29);let L=at.createRadialGradient(0,0,0,0,0,105);L.addColorStop(0,"rgba(32,19,35,"+S+")"),L.addColorStop(1,"rgba(32,19,35,0)"),at.fillStyle=L,at.fillRect(-105,-105,210,210),at.restore()});let F=new z(w.root.position.x,n.live?.route?w.root.position.y:n.motion?b:0,w.root.position.z).project(fe);at.save(),at.translate((1+F.x)*540,(1-F.y)*960),at.scale(a?.72:1,.145);let D=at.createRadialGradient(0,0,0,0,0,252);D.addColorStop(0,"#221b2f99"),D.addColorStop(1,"#221b2f00"),at.fillStyle=D,at.fillRect(-252,-252,504,504),at.restore()}for(let[_,v]of n.actors.entries())v.facial&&Ri.get(v.name).root.visible&&Ri.get(v.name).finish(Ri.get(n.actors[1-_]?.name)?.head);if(t)return!0;if(ie&&(ie.actors(ri,n),!n.siteState&&!ie.cinema&&Mf(at,n,s,la),window.visualQA&&bf(ri,fn,fe,n)),ie?.cinema?ie.cinema.render(fn,ri,fe,n,s):dn.render(ri,fe),ie&&!ie.cinema&&n.weather==="rain"&&["city","highway","street"].includes(n.world)){let _=new z(0,b,0).project(fe);at.save(),at.globalAlpha=.21,at.translate(0,(1-_.y)*1920),at.scale(1,-1),at.drawImage(dn.domElement,0,0,1080,1920),at.restore()}at.drawImage(dn.domElement,0,0,1080,1920),ie?.cinema&&n.tint&&(at.fillStyle=n.tint+"38",at.fillRect(0,0,1080,1920));let I=at.createRadialGradient(540,950,445,540,950,1120);if(I.addColorStop(0,"#28132a00"),I.addColorStop(1,"#21123655"),at.fillStyle=I,at.fillRect(0,0,1080,1920),n.siteState&&!Ee(n)){let _=Ac(n.siteState,r);if(Hc(at,{...n,weather:["rain","clear"].includes(n.weather)?"clear":n.weather},s,ie),_.rain>0){at.save(),at.globalAlpha=_.rain,at.fillStyle="#29456444",at.fillRect(0,0,1080,1920),at.strokeStyle="#e4f6ffad",at.lineWidth=2,at.beginPath();for(let v=0;v<220*_.rain;v++){let w=(v*743+s*1260+v*v)%1980-30,F=(v*317+2e3+_.wind*w*.28)%1080;at.moveTo(F,w),at.lineTo(F+7*_.wind,w+25)}at.stroke(),at.restore()}}else Hc(at,Ee(n)?{...n,weather:"clear"}:n,s,ie);pf(at,n.actors.find(_=>["readWA","replyWA"].includes(_.action)),r);let E=se.subtitles?se.subtitles.find(_=>_.start<=i&&i<_.end)?.text:n.caption;if(E&&se.subtitleStyle==="telolet")df(at,E);else if(E){at.font="bold 53px sans-serif",at.textAlign="center";let _=[""];for(let w of E.split(/\s+/)){let F=(_.at(-1)+" "+w).trim();_.at(-1)&&at.measureText(F).width>907?_.push(w):_[_.length-1]=F}let v=1853-_.length*67;at.fillStyle="#132038e3",at.beginPath(),at.roundRect(53,v-25,974,_.length*67+42,39),at.fill(),at.fillStyle="#fff7d7",_.forEach((w,F)=>at.fillText(w,540,v+46+F*67,914))}if(n.demoLabel){let _=se.shots.indexOf(n);at.save(),at.fillStyle="#112233ee",at.beginPath(),at.roundRect(64,1662,952,159,39),at.fill(),at.font="bold 49px sans-serif",at.textAlign="left",at.fillStyle="#ffcc71",at.fillText(String(_+1).padStart(2,"0"),111,1754),at.fillStyle="#fffaf2",at.fillText(n.demoLabel,235,1754,728);for(let v=0;v<se.shots.length;v++){let w=854/se.shots.length,F=113+w*v;at.fillStyle=v<_?"#ffc763":"#ffffff44",at.fillRect(F,1785,w*53/61,7),v===_&&(at.fillStyle="#ffc763",at.fillRect(F,1785,w*53/61*r,7))}at.restore()}if(dn.getContext().getError()!==0)throw Error("WebGL");return Ks.toDataURL("image/jpeg",.96).split(",")[1]};})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
