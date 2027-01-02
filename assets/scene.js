(()=>{var rd=0,fh=1,od=2;var Mu=1,gc=2,ti=3,Mi=0,ge=1,on=2,vi=0,Cs=1,bo=2,dh=3,ph=4,ad=5,Vi=100,ld=101,cd=102,hd=103,ud=104,fd=200,dd=201,pd=202,md=203,Ja=204,$a=205,gd=206,xd=207,_d=208,vd=209,yd=210,Md=211,bd=212,Sd=213,wd=214,ja=0,Ka=1,Qa=2,Ds=3,tl=4,el=5,nl=6,il=7,bu=0,Td=1,Ed=2,yi=0,Ad=1,Cd=2,Rd=3,Id=4,Pd=5,Dd=6,Ld=7;var Su=300,Ls=301,Us=302,yr=303,sl=304,Zo=306,Mr=1e3,Wi=1001,rl=1002,ln=1003,Ud=1004;var Wr=1005;var Ye=1006,ga=1007;var ni=1008;var Dn=1009,wu=1010,Tu=1011,br=1012,xc=1013,Xi=1014,Mn=1015,ji=1016,_c=1017,vc=1018,Ns=1020,Eu=35902,Au=1021,Cu=1022,an=1023,Ru=1024,Iu=1025,Rs=1026,Fs=1027,Pr=1028,yc=1029,Pu=1030,Mc=1031;var bc=1033,xo=33776,_o=33777,vo=33778,yo=33779,ol=35840,al=35841,ll=35842,cl=35843,hl=36196,ul=37492,fl=37496,dl=37808,pl=37809,ml=37810,gl=37811,xl=37812,_l=37813,vl=37814,yl=37815,Ml=37816,bl=37817,Sl=37818,wl=37819,Tl=37820,El=37821,Mo=36492,Al=36494,Cl=36495,Du=36283,Rl=36284,Il=36285,Pl=36286;var So=2300,Dl=2301,xa=2302,mh=2400,gh=2401,xh=2402;var Nd=3200,Fd=3201;var Lu=0,Od=1,_i="",Ue="srgb",Xs="srgb-linear",Jo="linear",ie="srgb";var hs=7680;var _h=519,Bd=512,zd=513,kd=514,Uu=515,Vd=516,Hd=517,Gd=518,Wd=519,vh=35044,Nu=35048;var yh="300 es",ii=2e3,wo=2001,bi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let i=this._listeners;return i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let i=this._listeners[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},De=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Mh=1234567,pr=Math.PI/180,Os=180/Math.PI;function Ki(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(De[n&255]+De[n>>8&255]+De[n>>16&255]+De[n>>24&255]+"-"+De[t&255]+De[t>>8&255]+"-"+De[t>>16&15|64]+De[t>>24&255]+"-"+De[e&63|128]+De[e>>8&255]+"-"+De[e>>16&255]+De[e>>24&255]+De[i&255]+De[i>>8&255]+De[i>>16&255]+De[i>>24&255]).toLowerCase()}function Ce(n,t,e){return Math.max(t,Math.min(e,n))}function Sc(n,t){return(n%t+t)%t}function Xd(n,t,e,i,s){return i+(n-t)*(s-i)/(e-t)}function qd(n,t,e){return n!==t?(e-n)/(t-n):0}function mr(n,t,e){return(1-e)*n+e*t}function Yd(n,t,e,i){return mr(n,t,1-Math.exp(-e*i))}function Zd(n,t=1){return t-Math.abs(Sc(n,t*2)-t)}function Jd(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function $d(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function jd(n,t){return n+Math.floor(Math.random()*(t-n+1))}function Kd(n,t){return n+Math.random()*(t-n)}function Qd(n){return n*(.5-Math.random())}function tp(n){n!==void 0&&(Mh=n);let t=Mh+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function ep(n){return n*pr}function np(n){return n*Os}function ip(n){return(n&n-1)===0&&n!==0}function sp(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function rp(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function op(n,t,e,i,s){let r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+i)/2),u=o((t+i)/2),d=r((t-i)/2),p=o((t-i)/2),m=r((i-t)/2),g=o((i-t)/2);switch(s){case"XYX":n.set(a*u,l*d,l*p,a*c);break;case"YZY":n.set(l*p,a*u,l*d,a*c);break;case"ZXZ":n.set(l*d,l*p,a*u,a*c);break;case"XZX":n.set(a*u,l*g,l*m,a*c);break;case"YXY":n.set(l*m,a*u,l*g,a*c);break;case"ZYZ":n.set(l*g,l*m,a*u,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Ts(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function He(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var li={DEG2RAD:pr,RAD2DEG:Os,generateUUID:Ki,clamp:Ce,euclideanModulo:Sc,mapLinear:Xd,inverseLerp:qd,lerp:mr,damp:Yd,pingpong:Zd,smoothstep:Jd,smootherstep:$d,randInt:jd,randFloat:Kd,randFloatSpread:Qd,seededRandom:tp,degToRad:ep,radToDeg:np,isPowerOfTwo:ip,ceilPowerOfTwo:sp,floorPowerOfTwo:rp,setQuaternionFromProperEuler:op,normalize:He,denormalize:Ts},dt=class n{constructor(t=0,e=0){n.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Ce(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ht=class n{constructor(t,e,i,s,r,o,a,l,c){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c)}set(t,e,i,s,r,o,a,l,c){let u=this.elements;return u[0]=t,u[1]=s,u[2]=a,u[3]=e,u[4]=r,u[5]=l,u[6]=i,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],u=i[4],d=i[7],p=i[2],m=i[5],g=i[8],x=s[0],f=s[3],h=s[6],b=s[1],y=s[4],M=s[7],I=s[2],S=s[5],R=s[8];return r[0]=o*x+a*b+l*I,r[3]=o*f+a*y+l*S,r[6]=o*h+a*M+l*R,r[1]=c*x+u*b+d*I,r[4]=c*f+u*y+d*S,r[7]=c*h+u*M+d*R,r[2]=p*x+m*b+g*I,r[5]=p*f+m*y+g*S,r[8]=p*h+m*M+g*R,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8];return e*o*u-e*a*c-i*r*u+i*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8],d=u*o-a*c,p=a*l-u*r,m=c*r-o*l,g=e*d+i*p+s*m;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return t[0]=d*x,t[1]=(s*c-u*i)*x,t[2]=(a*i-s*o)*x,t[3]=p*x,t[4]=(u*e-s*l)*x,t[5]=(s*r-a*e)*x,t[6]=m*x,t[7]=(i*l-c*e)*x,t[8]=(o*e-i*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(_a.makeScale(t,e)),this}rotate(t){return this.premultiply(_a.makeRotation(-t)),this}translate(t,e){return this.premultiply(_a.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},_a=new Ht;function Fu(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function To(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function ap(){let n=To("canvas");return n.style.display="block",n}var bh={};function fr(n){n in bh||(bh[n]=!0,console.warn(n))}function lp(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}function cp(n){let t=n.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function hp(n){let t=n.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var Zt={enabled:!0,workingColorSpace:Xs,spaces:{},convert:function(n,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===ie&&(n.r=si(n.r),n.g=si(n.g),n.b=si(n.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(n.applyMatrix3(this.spaces[t].toXYZ),n.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===ie&&(n.r=Is(n.r),n.g=Is(n.g),n.b=Is(n.b))),n},fromWorkingColorSpace:function(n,t){return this.convert(n,this.workingColorSpace,t)},toWorkingColorSpace:function(n,t){return this.convert(n,t,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===_i?Jo:this.spaces[n].transfer},getLuminanceCoefficients:function(n,t=this.workingColorSpace){return n.fromArray(this.spaces[t].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,t,e){return n.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}};function si(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Is(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Sh=[.64,.33,.3,.6,.15,.06],wh=[.2126,.7152,.0722],Th=[.3127,.329],Eh=new Ht().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ah=new Ht().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Zt.define({[Xs]:{primaries:Sh,whitePoint:Th,transfer:Jo,toXYZ:Eh,fromXYZ:Ah,luminanceCoefficients:wh,workingColorSpaceConfig:{unpackColorSpace:Ue},outputColorSpaceConfig:{drawingBufferColorSpace:Ue}},[Ue]:{primaries:Sh,whitePoint:Th,transfer:ie,toXYZ:Eh,fromXYZ:Ah,luminanceCoefficients:wh,outputColorSpaceConfig:{drawingBufferColorSpace:Ue}}});var us,Ll=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{us===void 0&&(us=To("canvas")),us.width=t.width,us.height=t.height;let i=us.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),e=us}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=To("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=si(r[o]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(si(e[i]/255)*255):e[i]=si(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},up=0,Eo=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:up++}),this.uuid=Ki(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(va(s[o].image)):r.push(va(s[o]))}else r=va(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function va(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Ll.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var fp=0,Ze=class n extends bi{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=Wi,s=Wi,r=Ye,o=ni,a=an,l=Dn,c=n.DEFAULT_ANISOTROPY,u=_i){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:fp++}),this.uuid=Ki(),this.name="",this.source=new Eo(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new dt(0,0),this.repeat=new dt(1,1),this.center=new dt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ht,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Su)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Mr:t.x=t.x-Math.floor(t.x);break;case Wi:t.x=t.x<0?0:1;break;case rl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Mr:t.y=t.y-Math.floor(t.y);break;case Wi:t.y=t.y<0?0:1;break;case rl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Ze.DEFAULT_IMAGE=null;Ze.DEFAULT_MAPPING=Su;Ze.DEFAULT_ANISOTROPY=1;var se=class n{constructor(t=0,e=0,i=0,s=1){n.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,l=t.elements,c=l[0],u=l[4],d=l[8],p=l[1],m=l[5],g=l[9],x=l[2],f=l[6],h=l[10];if(Math.abs(u-p)<.01&&Math.abs(d-x)<.01&&Math.abs(g-f)<.01){if(Math.abs(u+p)<.1&&Math.abs(d+x)<.1&&Math.abs(g+f)<.1&&Math.abs(c+m+h-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let y=(c+1)/2,M=(m+1)/2,I=(h+1)/2,S=(u+p)/4,R=(d+x)/4,T=(g+f)/4;return y>M&&y>I?y<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(y),s=S/i,r=R/i):M>I?M<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),i=S/s,r=T/s):I<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(I),i=R/r,s=T/r),this.set(i,s,r,e),this}let b=Math.sqrt((f-g)*(f-g)+(d-x)*(d-x)+(p-u)*(p-u));return Math.abs(b)<.001&&(b=1),this.x=(f-g)/b,this.y=(d-x)/b,this.z=(p-u)/b,this.w=Math.acos((c+m+h-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ul=class extends bi{constructor(t=1,e=1,i={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new se(0,0,t,e),this.scissorTest=!1,this.viewport=new se(0,0,t,e);let s={width:t,height:e,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ye,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);let r=new Ze(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);r.flipY=!1,r.generateMipmaps=i.generateMipmaps,r.internalFormat=i.internalFormat,this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let i=0,s=t.textures.length;i<s;i++)this.textures[i]=t.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new Eo(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},hn=class extends Ul{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},Ao=class extends Ze{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=ln,this.minFilter=ln,this.wrapR=Wi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Nl=class extends Ze{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=ln,this.minFilter=ln,this.wrapR=Wi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Si=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,o,a){let l=i[s+0],c=i[s+1],u=i[s+2],d=i[s+3],p=r[o+0],m=r[o+1],g=r[o+2],x=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=u,t[e+3]=d;return}if(a===1){t[e+0]=p,t[e+1]=m,t[e+2]=g,t[e+3]=x;return}if(d!==x||l!==p||c!==m||u!==g){let f=1-a,h=l*p+c*m+u*g+d*x,b=h>=0?1:-1,y=1-h*h;if(y>Number.EPSILON){let I=Math.sqrt(y),S=Math.atan2(I,h*b);f=Math.sin(f*S)/I,a=Math.sin(a*S)/I}let M=a*b;if(l=l*f+p*M,c=c*f+m*M,u=u*f+g*M,d=d*f+x*M,f===1-a){let I=1/Math.sqrt(l*l+c*c+u*u+d*d);l*=I,c*=I,u*=I,d*=I}}t[e]=l,t[e+1]=c,t[e+2]=u,t[e+3]=d}static multiplyQuaternionsFlat(t,e,i,s,r,o){let a=i[s],l=i[s+1],c=i[s+2],u=i[s+3],d=r[o],p=r[o+1],m=r[o+2],g=r[o+3];return t[e]=a*g+u*d+l*m-c*p,t[e+1]=l*g+u*p+c*d-a*m,t[e+2]=c*g+u*m+a*p-l*d,t[e+3]=u*g-a*d-l*p-c*m,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(i/2),u=a(s/2),d=a(r/2),p=l(i/2),m=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=p*u*d+c*m*g,this._y=c*m*d-p*u*g,this._z=c*u*g+p*m*d,this._w=c*u*d-p*m*g;break;case"YXZ":this._x=p*u*d+c*m*g,this._y=c*m*d-p*u*g,this._z=c*u*g-p*m*d,this._w=c*u*d+p*m*g;break;case"ZXY":this._x=p*u*d-c*m*g,this._y=c*m*d+p*u*g,this._z=c*u*g+p*m*d,this._w=c*u*d-p*m*g;break;case"ZYX":this._x=p*u*d-c*m*g,this._y=c*m*d+p*u*g,this._z=c*u*g-p*m*d,this._w=c*u*d+p*m*g;break;case"YZX":this._x=p*u*d+c*m*g,this._y=c*m*d+p*u*g,this._z=c*u*g-p*m*d,this._w=c*u*d-p*m*g;break;case"XZY":this._x=p*u*d-c*m*g,this._y=c*m*d-p*u*g,this._z=c*u*g+p*m*d,this._w=c*u*d+p*m*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],u=e[6],d=e[10],p=i+a+d;if(p>0){let m=.5/Math.sqrt(p+1);this._w=.25/m,this._x=(u-l)*m,this._y=(r-c)*m,this._z=(o-s)*m}else if(i>a&&i>d){let m=2*Math.sqrt(1+i-a-d);this._w=(u-l)/m,this._x=.25*m,this._y=(s+o)/m,this._z=(r+c)/m}else if(a>d){let m=2*Math.sqrt(1+a-i-d);this._w=(r-c)/m,this._x=(s+o)/m,this._y=.25*m,this._z=(l+u)/m}else{let m=2*Math.sqrt(1+d-i-a);this._w=(o-s)/m,this._x=(r+c)/m,this._y=(l+u)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<Number.EPSILON?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ce(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,u=e._w;return this._x=i*u+o*a+s*c-r*l,this._y=s*u+o*l+r*a-i*c,this._z=r*u+o*c+i*l-s*a,this._w=o*u-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let i=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+i*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let m=1-e;return this._w=m*o+e*this._w,this._x=m*i+e*this._x,this._y=m*s+e*this._y,this._z=m*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),u=Math.atan2(c,a),d=Math.sin((1-e)*u)/c,p=Math.sin(e*u)/c;return this._w=o*d+this._w*p,this._x=i*d+this._x*p,this._y=s*d+this._y*p,this._z=r*d+this._z*p,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},z=class n{constructor(t=0,e=0,i=0){n.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Ch.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Ch.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*i),u=2*(a*e-r*s),d=2*(r*i-o*e);return this.x=e+l*c+o*d-a*u,this.y=i+l*u+a*c-r*d,this.z=s+l*d+r*u-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return ya.copy(this).projectOnVector(t),this.sub(ya)}reflect(t){return this.sub(ya.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Ce(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ya=new z,Ch=new Si,_e=class{constructor(t=new z(1/0,1/0,1/0),e=new z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Rn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Rn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Rn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Rn):Rn.fromBufferAttribute(r,o),Rn.applyMatrix4(t.matrixWorld),this.expandByPoint(Rn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Xr.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Xr.copy(i.boundingBox)),Xr.applyMatrix4(t.matrixWorld),this.union(Xr)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Rn),Rn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(rr),qr.subVectors(this.max,rr),fs.subVectors(t.a,rr),ds.subVectors(t.b,rr),ps.subVectors(t.c,rr),fi.subVectors(ds,fs),di.subVectors(ps,ds),Ui.subVectors(fs,ps);let e=[0,-fi.z,fi.y,0,-di.z,di.y,0,-Ui.z,Ui.y,fi.z,0,-fi.x,di.z,0,-di.x,Ui.z,0,-Ui.x,-fi.y,fi.x,0,-di.y,di.x,0,-Ui.y,Ui.x,0];return!Ma(e,fs,ds,ps,qr)||(e=[1,0,0,0,1,0,0,0,1],!Ma(e,fs,ds,ps,qr))?!1:(Yr.crossVectors(fi,di),e=[Yr.x,Yr.y,Yr.z],Ma(e,fs,ds,ps,qr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Rn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Rn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Jn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Jn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Jn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Jn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Jn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Jn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Jn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Jn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Jn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},Jn=[new z,new z,new z,new z,new z,new z,new z,new z],Rn=new z,Xr=new _e,fs=new z,ds=new z,ps=new z,fi=new z,di=new z,Ui=new z,rr=new z,qr=new z,Yr=new z,Ni=new z;function Ma(n,t,e,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){Ni.fromArray(n,r);let a=s.x*Math.abs(Ni.x)+s.y*Math.abs(Ni.y)+s.z*Math.abs(Ni.z),l=t.dot(Ni),c=e.dot(Ni),u=i.dot(Ni);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}var dp=new _e,or=new z,ba=new z,ri=class{constructor(t=new z,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):dp.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;or.subVectors(t,this.center);let e=or.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(or,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(ba.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(or.copy(t.center).add(ba)),this.expandByPoint(or.copy(t.center).sub(ba))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},$n=new z,Sa=new z,Zr=new z,pi=new z,wa=new z,Jr=new z,Ta=new z,Fl=class{constructor(t=new z,e=new z(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,$n)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=$n.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):($n.copy(this.origin).addScaledVector(this.direction,e),$n.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){Sa.copy(t).add(e).multiplyScalar(.5),Zr.copy(e).sub(t).normalize(),pi.copy(this.origin).sub(Sa);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Zr),a=pi.dot(this.direction),l=-pi.dot(Zr),c=pi.lengthSq(),u=Math.abs(1-o*o),d,p,m,g;if(u>0)if(d=o*l-a,p=o*a-l,g=r*u,d>=0)if(p>=-g)if(p<=g){let x=1/u;d*=x,p*=x,m=d*(d+o*p+2*a)+p*(o*d+p+2*l)+c}else p=r,d=Math.max(0,-(o*p+a)),m=-d*d+p*(p+2*l)+c;else p=-r,d=Math.max(0,-(o*p+a)),m=-d*d+p*(p+2*l)+c;else p<=-g?(d=Math.max(0,-(-o*r+a)),p=d>0?-r:Math.min(Math.max(-r,-l),r),m=-d*d+p*(p+2*l)+c):p<=g?(d=0,p=Math.min(Math.max(-r,-l),r),m=p*(p+2*l)+c):(d=Math.max(0,-(o*r+a)),p=d>0?r:Math.min(Math.max(-r,-l),r),m=-d*d+p*(p+2*l)+c);else p=o>0?-r:r,d=Math.max(0,-(o*p+a)),m=-d*d+p*(p+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(Sa).addScaledVector(Zr,p),m}intersectSphere(t,e){$n.subVectors(t.center,this.origin);let i=$n.dot(this.direction),s=$n.dot($n)-i*i,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,o,a,l,c=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,p=this.origin;return c>=0?(i=(t.min.x-p.x)*c,s=(t.max.x-p.x)*c):(i=(t.max.x-p.x)*c,s=(t.min.x-p.x)*c),u>=0?(r=(t.min.y-p.y)*u,o=(t.max.y-p.y)*u):(r=(t.max.y-p.y)*u,o=(t.min.y-p.y)*u),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),d>=0?(a=(t.min.z-p.z)*d,l=(t.max.z-p.z)*d):(a=(t.max.z-p.z)*d,l=(t.min.z-p.z)*d),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,$n)!==null}intersectTriangle(t,e,i,s,r){wa.subVectors(e,t),Jr.subVectors(i,t),Ta.crossVectors(wa,Jr);let o=this.direction.dot(Ta),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;pi.subVectors(this.origin,t);let l=a*this.direction.dot(Jr.crossVectors(pi,Jr));if(l<0)return null;let c=a*this.direction.dot(wa.cross(pi));if(c<0||l+c>o)return null;let u=-a*pi.dot(Ta);return u<0?null:this.at(u/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},jt=class n{constructor(t,e,i,s,r,o,a,l,c,u,d,p,m,g,x,f){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c,u,d,p,m,g,x,f)}set(t,e,i,s,r,o,a,l,c,u,d,p,m,g,x,f){let h=this.elements;return h[0]=t,h[4]=e,h[8]=i,h[12]=s,h[1]=r,h[5]=o,h[9]=a,h[13]=l,h[2]=c,h[6]=u,h[10]=d,h[14]=p,h[3]=m,h[7]=g,h[11]=x,h[15]=f,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,i=t.elements,s=1/ms.setFromMatrixColumn(t,0).length(),r=1/ms.setFromMatrixColumn(t,1).length(),o=1/ms.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let p=o*u,m=o*d,g=a*u,x=a*d;e[0]=l*u,e[4]=-l*d,e[8]=c,e[1]=m+g*c,e[5]=p-x*c,e[9]=-a*l,e[2]=x-p*c,e[6]=g+m*c,e[10]=o*l}else if(t.order==="YXZ"){let p=l*u,m=l*d,g=c*u,x=c*d;e[0]=p+x*a,e[4]=g*a-m,e[8]=o*c,e[1]=o*d,e[5]=o*u,e[9]=-a,e[2]=m*a-g,e[6]=x+p*a,e[10]=o*l}else if(t.order==="ZXY"){let p=l*u,m=l*d,g=c*u,x=c*d;e[0]=p-x*a,e[4]=-o*d,e[8]=g+m*a,e[1]=m+g*a,e[5]=o*u,e[9]=x-p*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let p=o*u,m=o*d,g=a*u,x=a*d;e[0]=l*u,e[4]=g*c-m,e[8]=p*c+x,e[1]=l*d,e[5]=x*c+p,e[9]=m*c-g,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let p=o*l,m=o*c,g=a*l,x=a*c;e[0]=l*u,e[4]=x-p*d,e[8]=g*d+m,e[1]=d,e[5]=o*u,e[9]=-a*u,e[2]=-c*u,e[6]=m*d+g,e[10]=p-x*d}else if(t.order==="XZY"){let p=o*l,m=o*c,g=a*l,x=a*c;e[0]=l*u,e[4]=-d,e[8]=c*u,e[1]=p*d+x,e[5]=o*u,e[9]=m*d-g,e[2]=g*d-m,e[6]=a*u,e[10]=x*d+p}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(pp,t,mp)}lookAt(t,e,i){let s=this.elements;return sn.subVectors(t,e),sn.lengthSq()===0&&(sn.z=1),sn.normalize(),mi.crossVectors(i,sn),mi.lengthSq()===0&&(Math.abs(i.z)===1?sn.x+=1e-4:sn.z+=1e-4,sn.normalize(),mi.crossVectors(i,sn)),mi.normalize(),$r.crossVectors(sn,mi),s[0]=mi.x,s[4]=$r.x,s[8]=sn.x,s[1]=mi.y,s[5]=$r.y,s[9]=sn.y,s[2]=mi.z,s[6]=$r.z,s[10]=sn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],u=i[1],d=i[5],p=i[9],m=i[13],g=i[2],x=i[6],f=i[10],h=i[14],b=i[3],y=i[7],M=i[11],I=i[15],S=s[0],R=s[4],T=s[8],v=s[12],_=s[1],A=s[5],O=s[9],C=s[13],F=s[2],U=s[6],w=s[10],N=s[14],L=s[3],k=s[7],X=s[11],Q=s[15];return r[0]=o*S+a*_+l*F+c*L,r[4]=o*R+a*A+l*U+c*k,r[8]=o*T+a*O+l*w+c*X,r[12]=o*v+a*C+l*N+c*Q,r[1]=u*S+d*_+p*F+m*L,r[5]=u*R+d*A+p*U+m*k,r[9]=u*T+d*O+p*w+m*X,r[13]=u*v+d*C+p*N+m*Q,r[2]=g*S+x*_+f*F+h*L,r[6]=g*R+x*A+f*U+h*k,r[10]=g*T+x*O+f*w+h*X,r[14]=g*v+x*C+f*N+h*Q,r[3]=b*S+y*_+M*F+I*L,r[7]=b*R+y*A+M*U+I*k,r[11]=b*T+y*O+M*w+I*X,r[15]=b*v+y*C+M*N+I*Q,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],u=t[2],d=t[6],p=t[10],m=t[14],g=t[3],x=t[7],f=t[11],h=t[15];return g*(+r*l*d-s*c*d-r*a*p+i*c*p+s*a*m-i*l*m)+x*(+e*l*m-e*c*p+r*o*p-s*o*m+s*c*u-r*l*u)+f*(+e*c*d-e*a*m-r*o*d+i*o*m+r*a*u-i*c*u)+h*(-s*a*u-e*l*d+e*a*p+s*o*d-i*o*p+i*l*u)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8],d=t[9],p=t[10],m=t[11],g=t[12],x=t[13],f=t[14],h=t[15],b=d*f*c-x*p*c+x*l*m-a*f*m-d*l*h+a*p*h,y=g*p*c-u*f*c-g*l*m+o*f*m+u*l*h-o*p*h,M=u*x*c-g*d*c+g*a*m-o*x*m-u*a*h+o*d*h,I=g*d*l-u*x*l-g*a*p+o*x*p+u*a*f-o*d*f,S=e*b+i*y+s*M+r*I;if(S===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let R=1/S;return t[0]=b*R,t[1]=(x*p*r-d*f*r-x*s*m+i*f*m+d*s*h-i*p*h)*R,t[2]=(a*f*r-x*l*r+x*s*c-i*f*c-a*s*h+i*l*h)*R,t[3]=(d*l*r-a*p*r-d*s*c+i*p*c+a*s*m-i*l*m)*R,t[4]=y*R,t[5]=(u*f*r-g*p*r+g*s*m-e*f*m-u*s*h+e*p*h)*R,t[6]=(g*l*r-o*f*r-g*s*c+e*f*c+o*s*h-e*l*h)*R,t[7]=(o*p*r-u*l*r+u*s*c-e*p*c-o*s*m+e*l*m)*R,t[8]=M*R,t[9]=(g*d*r-u*x*r-g*i*m+e*x*m+u*i*h-e*d*h)*R,t[10]=(o*x*r-g*a*r+g*i*c-e*x*c-o*i*h+e*a*h)*R,t[11]=(u*a*r-o*d*r-u*i*c+e*d*c+o*i*m-e*a*m)*R,t[12]=I*R,t[13]=(u*x*s-g*d*s+g*i*p-e*x*p-u*i*f+e*d*f)*R,t[14]=(g*a*s-o*x*s-g*i*l+e*x*l+o*i*f-e*a*f)*R,t[15]=(o*d*s-u*a*s+u*i*l-e*d*l-o*i*p+e*a*p)*R,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,o=t.x,a=t.y,l=t.z,c=r*o,u=r*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,u*a+i,u*l-s*o,0,c*l-s*a,u*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,u=o+o,d=a+a,p=r*c,m=r*u,g=r*d,x=o*u,f=o*d,h=a*d,b=l*c,y=l*u,M=l*d,I=i.x,S=i.y,R=i.z;return s[0]=(1-(x+h))*I,s[1]=(m+M)*I,s[2]=(g-y)*I,s[3]=0,s[4]=(m-M)*S,s[5]=(1-(p+h))*S,s[6]=(f+b)*S,s[7]=0,s[8]=(g+y)*R,s[9]=(f-b)*R,s[10]=(1-(p+x))*R,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements,r=ms.set(s[0],s[1],s[2]).length(),o=ms.set(s[4],s[5],s[6]).length(),a=ms.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],In.copy(this);let c=1/r,u=1/o,d=1/a;return In.elements[0]*=c,In.elements[1]*=c,In.elements[2]*=c,In.elements[4]*=u,In.elements[5]*=u,In.elements[6]*=u,In.elements[8]*=d,In.elements[9]*=d,In.elements[10]*=d,e.setFromRotationMatrix(In),i.x=r,i.y=o,i.z=a,this}makePerspective(t,e,i,s,r,o,a=ii){let l=this.elements,c=2*r/(e-t),u=2*r/(i-s),d=(e+t)/(e-t),p=(i+s)/(i-s),m,g;if(a===ii)m=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===wo)m=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=u,l[9]=p,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,s,r,o,a=ii){let l=this.elements,c=1/(e-t),u=1/(i-s),d=1/(o-r),p=(e+t)*c,m=(i+s)*u,g,x;if(a===ii)g=(o+r)*d,x=-2*d;else if(a===wo)g=r*d,x=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-p,l[1]=0,l[5]=2*u,l[9]=0,l[13]=-m,l[2]=0,l[6]=0,l[10]=x,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},ms=new z,In=new jt,pp=new z(0,0,0),mp=new z(1,1,1),mi=new z,$r=new z,sn=new z,Rh=new jt,Ih=new Si,We=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],u=s[9],d=s[2],p=s[6],m=s[10];switch(e){case"XYZ":this._y=Math.asin(Ce(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,m),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(p,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ce(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,m),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ce(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-d,m),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Ce(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(p,m),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Ce(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(a,m));break;case"XZY":this._z=Math.asin(-Ce(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(p,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Rh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Rh,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Ih.setFromEuler(this),this.setFromQuaternion(Ih,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};We.DEFAULT_ORDER="XYZ";var Co=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},gp=0,Ph=new z,gs=new Si,jn=new jt,jr=new z,ar=new z,xp=new z,_p=new Si,Dh=new z(1,0,0),Lh=new z(0,1,0),Uh=new z(0,0,1),Nh={type:"added"},vp={type:"removed"},xs={type:"childadded",child:null},Ea={type:"childremoved",child:null},ve=class n extends bi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:gp++}),this.uuid=Ki(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new z,e=new We,i=new Si,s=new z(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new jt},normalMatrix:{value:new Ht}}),this.matrix=new jt,this.matrixWorld=new jt,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Co,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return gs.setFromAxisAngle(t,e),this.quaternion.multiply(gs),this}rotateOnWorldAxis(t,e){return gs.setFromAxisAngle(t,e),this.quaternion.premultiply(gs),this}rotateX(t){return this.rotateOnAxis(Dh,t)}rotateY(t){return this.rotateOnAxis(Lh,t)}rotateZ(t){return this.rotateOnAxis(Uh,t)}translateOnAxis(t,e){return Ph.copy(t).applyQuaternion(this.quaternion),this.position.add(Ph.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Dh,t)}translateY(t){return this.translateOnAxis(Lh,t)}translateZ(t){return this.translateOnAxis(Uh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(jn.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?jr.copy(t):jr.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),ar.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?jn.lookAt(ar,jr,this.up):jn.lookAt(jr,ar,this.up),this.quaternion.setFromRotationMatrix(jn),s&&(jn.extractRotation(s.matrixWorld),gs.setFromRotationMatrix(jn),this.quaternion.premultiply(gs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Nh),xs.child=t,this.dispatchEvent(xs),xs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(vp),Ea.child=t,this.dispatchEvent(Ea),Ea.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),jn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),jn.multiply(t.parent.matrixWorld)),t.applyMatrix4(jn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Nh),xs.child=t,this.dispatchEvent(xs),xs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ar,t,xp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ar,_p,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let d=l[c];r(t.shapes,d)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),u=o(t.images),d=o(t.shapes),p=o(t.skeletons),m=o(t.animations),g=o(t.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),d.length>0&&(i.shapes=d),p.length>0&&(i.skeletons=p),m.length>0&&(i.animations=m),g.length>0&&(i.nodes=g)}return i.object=s,i;function o(a){let l=[];for(let c in a){let u=a[c];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}};ve.DEFAULT_UP=new z(0,1,0);ve.DEFAULT_MATRIX_AUTO_UPDATE=!0;ve.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Pn=new z,Kn=new z,Aa=new z,Qn=new z,_s=new z,vs=new z,Fh=new z,Ca=new z,Ra=new z,Ia=new z,Pa=new se,Da=new se,La=new se,Hi=class n{constructor(t=new z,e=new z,i=new z){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),Pn.subVectors(t,e),s.cross(Pn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){Pn.subVectors(s,e),Kn.subVectors(i,e),Aa.subVectors(t,e);let o=Pn.dot(Pn),a=Pn.dot(Kn),l=Pn.dot(Aa),c=Kn.dot(Kn),u=Kn.dot(Aa),d=o*c-a*a;if(d===0)return r.set(0,0,0),null;let p=1/d,m=(c*l-a*u)*p,g=(o*u-a*l)*p;return r.set(1-m-g,g,m)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,Qn)===null?!1:Qn.x>=0&&Qn.y>=0&&Qn.x+Qn.y<=1}static getInterpolation(t,e,i,s,r,o,a,l){return this.getBarycoord(t,e,i,s,Qn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Qn.x),l.addScaledVector(o,Qn.y),l.addScaledVector(a,Qn.z),l)}static getInterpolatedAttribute(t,e,i,s,r,o){return Pa.setScalar(0),Da.setScalar(0),La.setScalar(0),Pa.fromBufferAttribute(t,e),Da.fromBufferAttribute(t,i),La.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Pa,r.x),o.addScaledVector(Da,r.y),o.addScaledVector(La,r.z),o}static isFrontFacing(t,e,i,s){return Pn.subVectors(i,e),Kn.subVectors(t,e),Pn.cross(Kn).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Pn.subVectors(this.c,this.b),Kn.subVectors(this.a,this.b),Pn.cross(Kn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,o,a;_s.subVectors(s,i),vs.subVectors(r,i),Ca.subVectors(t,i);let l=_s.dot(Ca),c=vs.dot(Ca);if(l<=0&&c<=0)return e.copy(i);Ra.subVectors(t,s);let u=_s.dot(Ra),d=vs.dot(Ra);if(u>=0&&d<=u)return e.copy(s);let p=l*d-u*c;if(p<=0&&l>=0&&u<=0)return o=l/(l-u),e.copy(i).addScaledVector(_s,o);Ia.subVectors(t,r);let m=_s.dot(Ia),g=vs.dot(Ia);if(g>=0&&m<=g)return e.copy(r);let x=m*c-l*g;if(x<=0&&c>=0&&g<=0)return a=c/(c-g),e.copy(i).addScaledVector(vs,a);let f=u*g-m*d;if(f<=0&&d-u>=0&&m-g>=0)return Fh.subVectors(r,s),a=(d-u)/(d-u+(m-g)),e.copy(s).addScaledVector(Fh,a);let h=1/(f+x+p);return o=x*h,a=p*h,e.copy(i).addScaledVector(_s,o).addScaledVector(vs,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Ou={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},gi={h:0,s:0,l:0},Kr={h:0,s:0,l:0};function Ua(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var Ft=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ue){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Zt.toWorkingColorSpace(this,e),this}setRGB(t,e,i,s=Zt.workingColorSpace){return this.r=t,this.g=e,this.b=i,Zt.toWorkingColorSpace(this,s),this}setHSL(t,e,i,s=Zt.workingColorSpace){if(t=Sc(t,1),e=Ce(e,0,1),i=Ce(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=Ua(o,r,t+1/3),this.g=Ua(o,r,t),this.b=Ua(o,r,t-1/3)}return Zt.toWorkingColorSpace(this,s),this}setStyle(t,e=Ue){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ue){let i=Ou[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=si(t.r),this.g=si(t.g),this.b=si(t.b),this}copyLinearToSRGB(t){return this.r=Is(t.r),this.g=Is(t.g),this.b=Is(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ue){return Zt.fromWorkingColorSpace(Le.copy(this),t),Math.round(Ce(Le.r*255,0,255))*65536+Math.round(Ce(Le.g*255,0,255))*256+Math.round(Ce(Le.b*255,0,255))}getHexString(t=Ue){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Zt.workingColorSpace){Zt.fromWorkingColorSpace(Le.copy(this),e);let i=Le.r,s=Le.g,r=Le.b,o=Math.max(i,s,r),a=Math.min(i,s,r),l,c,u=(a+o)/2;if(a===o)l=0,c=0;else{let d=o-a;switch(c=u<=.5?d/(o+a):d/(2-o-a),o){case i:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-i)/d+2;break;case r:l=(i-s)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=u,t}getRGB(t,e=Zt.workingColorSpace){return Zt.fromWorkingColorSpace(Le.copy(this),e),t.r=Le.r,t.g=Le.g,t.b=Le.b,t}getStyle(t=Ue){Zt.fromWorkingColorSpace(Le.copy(this),t);let e=Le.r,i=Le.g,s=Le.b;return t!==Ue?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(gi),this.setHSL(gi.h+t,gi.s+e,gi.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(gi),t.getHSL(Kr);let i=mr(gi.h,Kr.h,e),s=mr(gi.s,Kr.s,e),r=mr(gi.l,Kr.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Le=new Ft;Ft.NAMES=Ou;var yp=0,qi=class extends bi{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:yp++}),this.uuid=Ki(),this.name="",this.blending=Cs,this.side=Mi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ja,this.blendDst=$a,this.blendEquation=Vi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ft(0,0,0),this.blendAlpha=0,this.depthFunc=Ds,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=_h,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=hs,this.stencilZFail=hs,this.stencilZPass=hs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Cs&&(i.blending=this.blending),this.side!==Mi&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Ja&&(i.blendSrc=this.blendSrc),this.blendDst!==$a&&(i.blendDst=this.blendDst),this.blendEquation!==Vi&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Ds&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==_h&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==hs&&(i.stencilFail=this.stencilFail),this.stencilZFail!==hs&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==hs&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Ne=class extends qi{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new Ft(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new We,this.combine=bu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Me=new z,Qr=new dt,cn=class{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=vh,this.updateRanges=[],this.gpuType=Mn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Qr.fromBufferAttribute(this,e),Qr.applyMatrix3(t),this.setXY(e,Qr.x,Qr.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Me.fromBufferAttribute(this,e),Me.applyMatrix3(t),this.setXYZ(e,Me.x,Me.y,Me.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Me.fromBufferAttribute(this,e),Me.applyMatrix4(t),this.setXYZ(e,Me.x,Me.y,Me.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Me.fromBufferAttribute(this,e),Me.applyNormalMatrix(t),this.setXYZ(e,Me.x,Me.y,Me.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Me.fromBufferAttribute(this,e),Me.transformDirection(t),this.setXYZ(e,Me.x,Me.y,Me.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=Ts(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=He(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Ts(e,this.array)),e}setX(t,e){return this.normalized&&(e=He(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Ts(e,this.array)),e}setY(t,e){return this.normalized&&(e=He(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Ts(e,this.array)),e}setZ(t,e){return this.normalized&&(e=He(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Ts(e,this.array)),e}setW(t,e){return this.normalized&&(e=He(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=He(e,this.array),i=He(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=He(e,this.array),i=He(i,this.array),s=He(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=He(e,this.array),i=He(i,this.array),s=He(s,this.array),r=He(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==vh&&(t.usage=this.usage),t}};var Ro=class extends cn{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var Io=class extends cn{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var ne=class extends cn{constructor(t,e,i){super(new Float32Array(t),e,i)}},Mp=0,yn=new jt,Na=new ve,ys=new z,rn=new _e,lr=new _e,Te=new z,Je=class n extends bi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Mp++}),this.uuid=Ki(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Fu(t)?Io:Ro)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Ht().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return yn.makeRotationFromQuaternion(t),this.applyMatrix4(yn),this}rotateX(t){return yn.makeRotationX(t),this.applyMatrix4(yn),this}rotateY(t){return yn.makeRotationY(t),this.applyMatrix4(yn),this}rotateZ(t){return yn.makeRotationZ(t),this.applyMatrix4(yn),this}translate(t,e,i){return yn.makeTranslation(t,e,i),this.applyMatrix4(yn),this}scale(t,e,i){return yn.makeScale(t,e,i),this.applyMatrix4(yn),this}lookAt(t){return Na.lookAt(t),Na.updateMatrix(),this.applyMatrix4(Na.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ys).negate(),this.translate(ys.x,ys.y,ys.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ne(i,3))}else{for(let i=0,s=e.count;i<s;i++){let r=t[i];e.setXYZ(i,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new _e);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new z(-1/0,-1/0,-1/0),new z(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];rn.setFromBufferAttribute(r),this.morphTargetsRelative?(Te.addVectors(this.boundingBox.min,rn.min),this.boundingBox.expandByPoint(Te),Te.addVectors(this.boundingBox.max,rn.max),this.boundingBox.expandByPoint(Te)):(this.boundingBox.expandByPoint(rn.min),this.boundingBox.expandByPoint(rn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ri);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new z,1/0);return}if(t){let i=this.boundingSphere.center;if(rn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];lr.setFromBufferAttribute(a),this.morphTargetsRelative?(Te.addVectors(rn.min,lr.min),rn.expandByPoint(Te),Te.addVectors(rn.max,lr.max),rn.expandByPoint(Te)):(rn.expandByPoint(lr.min),rn.expandByPoint(lr.max))}rn.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)Te.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(Te));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)Te.fromBufferAttribute(a,c),l&&(ys.fromBufferAttribute(t,c),Te.add(ys)),s=Math.max(s,i.distanceToSquared(Te))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new cn(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let T=0;T<i.count;T++)a[T]=new z,l[T]=new z;let c=new z,u=new z,d=new z,p=new dt,m=new dt,g=new dt,x=new z,f=new z;function h(T,v,_){c.fromBufferAttribute(i,T),u.fromBufferAttribute(i,v),d.fromBufferAttribute(i,_),p.fromBufferAttribute(r,T),m.fromBufferAttribute(r,v),g.fromBufferAttribute(r,_),u.sub(c),d.sub(c),m.sub(p),g.sub(p);let A=1/(m.x*g.y-g.x*m.y);isFinite(A)&&(x.copy(u).multiplyScalar(g.y).addScaledVector(d,-m.y).multiplyScalar(A),f.copy(d).multiplyScalar(m.x).addScaledVector(u,-g.x).multiplyScalar(A),a[T].add(x),a[v].add(x),a[_].add(x),l[T].add(f),l[v].add(f),l[_].add(f))}let b=this.groups;b.length===0&&(b=[{start:0,count:t.count}]);for(let T=0,v=b.length;T<v;++T){let _=b[T],A=_.start,O=_.count;for(let C=A,F=A+O;C<F;C+=3)h(t.getX(C+0),t.getX(C+1),t.getX(C+2))}let y=new z,M=new z,I=new z,S=new z;function R(T){I.fromBufferAttribute(s,T),S.copy(I);let v=a[T];y.copy(v),y.sub(I.multiplyScalar(I.dot(v))).normalize(),M.crossVectors(S,v);let A=M.dot(l[T])<0?-1:1;o.setXYZW(T,y.x,y.y,y.z,A)}for(let T=0,v=b.length;T<v;++T){let _=b[T],A=_.start,O=_.count;for(let C=A,F=A+O;C<F;C+=3)R(t.getX(C+0)),R(t.getX(C+1)),R(t.getX(C+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new cn(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let p=0,m=i.count;p<m;p++)i.setXYZ(p,0,0,0);let s=new z,r=new z,o=new z,a=new z,l=new z,c=new z,u=new z,d=new z;if(t)for(let p=0,m=t.count;p<m;p+=3){let g=t.getX(p+0),x=t.getX(p+1),f=t.getX(p+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,f),u.subVectors(o,r),d.subVectors(s,r),u.cross(d),a.fromBufferAttribute(i,g),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,f),a.add(u),l.add(u),c.add(u),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(f,c.x,c.y,c.z)}else for(let p=0,m=e.count;p<m;p+=3)s.fromBufferAttribute(e,p+0),r.fromBufferAttribute(e,p+1),o.fromBufferAttribute(e,p+2),u.subVectors(o,r),d.subVectors(s,r),u.cross(d),i.setXYZ(p+0,u.x,u.y,u.z),i.setXYZ(p+1,u.x,u.y,u.z),i.setXYZ(p+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Te.fromBufferAttribute(t,e),Te.normalize(),t.setXYZ(e,Te.x,Te.y,Te.z)}toNonIndexed(){function t(a,l){let c=a.array,u=a.itemSize,d=a.normalized,p=new c.constructor(l.length*u),m=0,g=0;for(let x=0,f=l.length;x<f;x++){a.isInterleavedBufferAttribute?m=l[x]*a.data.stride+a.offset:m=l[x]*u;for(let h=0;h<u;h++)p[g++]=c[m++]}return new cn(p,u,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,i);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let u=0,d=c.length;u<d;u++){let p=c[u],m=t(p,i);l.push(m)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let d=0,p=c.length;d<p;d++){let m=c[d];u.push(m.toJSON(t.data))}u.length>0&&(s[l]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone(e));let s=t.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(e))}let r=t.morphAttributes;for(let c in r){let u=[],d=r[c];for(let p=0,m=d.length;p<m;p++)u.push(d[p].clone(e));this.morphAttributes[c]=u}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,u=o.length;c<u;c++){let d=o[c];this.addGroup(d.start,d.count,d.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Oh=new jt,Fi=new Fl,to=new ri,Bh=new z,eo=new z,no=new z,io=new z,Fa=new z,so=new z,zh=new z,ro=new z,Xt=class extends ve{constructor(t=new Je,e=new Ne){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){so.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let u=a[l],d=r[l];u!==0&&(Fa.fromBufferAttribute(d,t),o?so.addScaledVector(Fa,u):so.addScaledVector(Fa.sub(e),u))}e.add(so)}return e}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),to.copy(i.boundingSphere),to.applyMatrix4(r),Fi.copy(t.ray).recast(t.near),!(to.containsPoint(Fi.origin)===!1&&(Fi.intersectSphere(to,Bh)===null||Fi.origin.distanceToSquared(Bh)>(t.far-t.near)**2))&&(Oh.copy(r).invert(),Fi.copy(t.ray).applyMatrix4(Oh),!(i.boundingBox!==null&&Fi.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Fi)))}_computeIntersections(t,e,i){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,d=r.attributes.normal,p=r.groups,m=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=p.length;g<x;g++){let f=p[g],h=o[f.materialIndex],b=Math.max(f.start,m.start),y=Math.min(a.count,Math.min(f.start+f.count,m.start+m.count));for(let M=b,I=y;M<I;M+=3){let S=a.getX(M),R=a.getX(M+1),T=a.getX(M+2);s=oo(this,h,t,i,c,u,d,S,R,T),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=f.materialIndex,e.push(s))}}else{let g=Math.max(0,m.start),x=Math.min(a.count,m.start+m.count);for(let f=g,h=x;f<h;f+=3){let b=a.getX(f),y=a.getX(f+1),M=a.getX(f+2);s=oo(this,o,t,i,c,u,d,b,y,M),s&&(s.faceIndex=Math.floor(f/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,x=p.length;g<x;g++){let f=p[g],h=o[f.materialIndex],b=Math.max(f.start,m.start),y=Math.min(l.count,Math.min(f.start+f.count,m.start+m.count));for(let M=b,I=y;M<I;M+=3){let S=M,R=M+1,T=M+2;s=oo(this,h,t,i,c,u,d,S,R,T),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=f.materialIndex,e.push(s))}}else{let g=Math.max(0,m.start),x=Math.min(l.count,m.start+m.count);for(let f=g,h=x;f<h;f+=3){let b=f,y=f+1,M=f+2;s=oo(this,o,t,i,c,u,d,b,y,M),s&&(s.faceIndex=Math.floor(f/3),e.push(s))}}}};function bp(n,t,e,i,s,r,o,a){let l;if(t.side===ge?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,t.side===Mi,a),l===null)return null;ro.copy(a),ro.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(ro);return c<e.near||c>e.far?null:{distance:c,point:ro.clone(),object:n}}function oo(n,t,e,i,s,r,o,a,l,c){n.getVertexPosition(a,eo),n.getVertexPosition(l,no),n.getVertexPosition(c,io);let u=bp(n,t,e,i,eo,no,io,zh);if(u){let d=new z;Hi.getBarycoord(zh,eo,no,io,d),s&&(u.uv=Hi.getInterpolatedAttribute(s,a,l,c,d,new dt)),r&&(u.uv1=Hi.getInterpolatedAttribute(r,a,l,c,d,new dt)),o&&(u.normal=Hi.getInterpolatedAttribute(o,a,l,c,d,new z),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let p={a,b:l,c,normal:new z,materialIndex:0};Hi.getNormal(eo,no,io,p.normal),u.face=p,u.barycoord=d}return u}var Ie=class n extends Je{constructor(t=1,e=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],u=[],d=[],p=0,m=0;g("z","y","x",-1,-1,i,e,t,o,r,0),g("z","y","x",1,-1,i,e,-t,o,r,1),g("x","z","y",1,1,t,i,e,s,o,2),g("x","z","y",1,-1,t,i,-e,s,o,3),g("x","y","z",1,-1,t,e,i,s,r,4),g("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new ne(c,3)),this.setAttribute("normal",new ne(u,3)),this.setAttribute("uv",new ne(d,2));function g(x,f,h,b,y,M,I,S,R,T,v){let _=M/R,A=I/T,O=M/2,C=I/2,F=S/2,U=R+1,w=T+1,N=0,L=0,k=new z;for(let X=0;X<w;X++){let Q=X*A-C;for(let St=0;St<U;St++){let Dt=St*_-O;k[x]=Dt*b,k[f]=Q*y,k[h]=F,c.push(k.x,k.y,k.z),k[x]=0,k[f]=0,k[h]=S>0?1:-1,u.push(k.x,k.y,k.z),d.push(St/R),d.push(1-X/T),N+=1}}for(let X=0;X<T;X++)for(let Q=0;Q<R;Q++){let St=p+Q+U*X,Dt=p+Q+U*(X+1),Z=p+(Q+1)+U*(X+1),it=p+(Q+1)+U*X;l.push(St,Dt,it),l.push(Dt,Z,it),L+=6}a.addGroup(m,L,v),m+=L,p+=N}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Bs(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function Ge(n){let t={};for(let e=0;e<n.length;e++){let i=Bs(n[e]);for(let s in i)t[s]=i[s]}return t}function Sp(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Bu(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Zt.workingColorSpace}var wp={clone:Bs,merge:Ge},Tp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Ep=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,$e=class extends qi{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Tp,this.fragmentShader=Ep,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Bs(t.uniforms),this.uniformsGroups=Sp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}},wi=class extends ve{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new jt,this.projectionMatrix=new jt,this.projectionMatrixInverse=new jt,this.coordinateSystem=ii}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},xi=new z,kh=new dt,Vh=new dt,Re=class extends wi{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Os*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(pr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Os*2*Math.atan(Math.tan(pr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){xi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(xi.x,xi.y).multiplyScalar(-t/xi.z),xi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(xi.x,xi.y).multiplyScalar(-t/xi.z)}getViewSize(t,e){return this.getViewBounds(t,kh,Vh),e.subVectors(Vh,kh)}setViewOffset(t,e,i,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(pr*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Ms=-90,bs=1,Ol=class extends ve{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Re(Ms,bs,t,e);s.layers=this.layers,this.add(s);let r=new Re(Ms,bs,t,e);r.layers=this.layers,this.add(r);let o=new Re(Ms,bs,t,e);o.layers=this.layers,this.add(o);let a=new Re(Ms,bs,t,e);a.layers=this.layers,this.add(a);let l=new Re(Ms,bs,t,e);l.layers=this.layers,this.add(l);let c=new Re(Ms,bs,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===ii)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===wo)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,u]=this.children,d=t.getRenderTarget(),p=t.getActiveCubeFace(),m=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,r),t.setRenderTarget(i,1,s),t.render(e,o),t.setRenderTarget(i,2,s),t.render(e,a),t.setRenderTarget(i,3,s),t.render(e,l),t.setRenderTarget(i,4,s),t.render(e,c),i.texture.generateMipmaps=x,t.setRenderTarget(i,5,s),t.render(e,u),t.setRenderTarget(d,p,m),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},Po=class extends Ze{constructor(t,e,i,s,r,o,a,l,c,u){t=t!==void 0?t:[],e=e!==void 0?e:Ls,super(t,e,i,s,r,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Bl=class extends hn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new Po(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Ye}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ie(5,5,5),r=new $e({name:"CubemapFromEquirect",uniforms:Bs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:ge,blending:vi});r.uniforms.tEquirect.value=e;let o=new Xt(s,r),a=e.minFilter;return e.minFilter===ni&&(e.minFilter=Ye),new Ol(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,i,s){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,s);t.setRenderTarget(r)}},Oa=new z,Ap=new z,Cp=new Ht,ei=class{constructor(t=new z(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=Oa.subVectors(i,e).cross(Ap.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let i=t.delta(Oa),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||Cp.getNormalMatrix(t),s=this.coplanarPoint(Oa).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Oi=new ri,ao=new z,Sr=class{constructor(t=new ei,e=new ei,i=new ei,s=new ei,r=new ei,o=new ei){this.planes=[t,e,i,s,r,o]}set(t,e,i,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=ii){let i=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],l=s[3],c=s[4],u=s[5],d=s[6],p=s[7],m=s[8],g=s[9],x=s[10],f=s[11],h=s[12],b=s[13],y=s[14],M=s[15];if(i[0].setComponents(l-r,p-c,f-m,M-h).normalize(),i[1].setComponents(l+r,p+c,f+m,M+h).normalize(),i[2].setComponents(l+o,p+u,f+g,M+b).normalize(),i[3].setComponents(l-o,p-u,f-g,M-b).normalize(),i[4].setComponents(l-a,p-d,f-x,M-y).normalize(),e===ii)i[5].setComponents(l+a,p+d,f+x,M+y).normalize();else if(e===wo)i[5].setComponents(a,d,x,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Oi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Oi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Oi)}intersectsSprite(t){return Oi.center.set(0,0,0),Oi.radius=.7071067811865476,Oi.applyMatrix4(t.matrixWorld),this.intersectsSphere(Oi)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(ao.x=s.normal.x>0?t.max.x:t.min.x,ao.y=s.normal.y>0?t.max.y:t.min.y,ao.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(ao)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function zu(){let n=null,t=!1,e=null,i=null;function s(r,o){e(r,o),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function Rp(n){let t=new WeakMap;function e(a,l){let c=a.array,u=a.usage,d=c.byteLength,p=n.createBuffer();n.bindBuffer(l,p),n.bufferData(l,c,u),a.onUploadCallback();let m;if(c instanceof Float32Array)m=n.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?m=n.HALF_FLOAT:m=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)m=n.SHORT;else if(c instanceof Uint32Array)m=n.UNSIGNED_INT;else if(c instanceof Int32Array)m=n.INT;else if(c instanceof Int8Array)m=n.BYTE;else if(c instanceof Uint8Array)m=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)m=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:p,type:m,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:d}}function i(a,l,c){let u=l.array,d=l.updateRanges;if(n.bindBuffer(c,a),d.length===0)n.bufferSubData(c,0,u);else{d.sort((m,g)=>m.start-g.start);let p=0;for(let m=1;m<d.length;m++){let g=d[p],x=d[m];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++p,d[p]=x)}d.length=p+1;for(let m=0,g=d.length;m<g;m++){let x=d[m];n.bufferSubData(c,x.start*u.BYTES_PER_ELEMENT,u,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(n.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=t.get(a);(!u||u.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var Fe=class n extends Je{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(i),l=Math.floor(s),c=a+1,u=l+1,d=t/a,p=e/l,m=[],g=[],x=[],f=[];for(let h=0;h<u;h++){let b=h*p-o;for(let y=0;y<c;y++){let M=y*d-r;g.push(M,-b,0),x.push(0,0,1),f.push(y/a),f.push(1-h/l)}}for(let h=0;h<l;h++)for(let b=0;b<a;b++){let y=b+c*h,M=b+c*(h+1),I=b+1+c*(h+1),S=b+1+c*h;m.push(y,M,S),m.push(M,I,S)}this.setIndex(m),this.setAttribute("position",new ne(g,3)),this.setAttribute("normal",new ne(x,3)),this.setAttribute("uv",new ne(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},Ip=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Pp=`#ifdef USE_ALPHAHASH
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
#endif`,Dp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Lp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Up=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Np=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Fp=`#ifdef USE_AOMAP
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
#endif`,Op=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Bp=`#ifdef USE_BATCHING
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
#endif`,zp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,kp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Vp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Hp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Gp=`#ifdef USE_IRIDESCENCE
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
#endif`,Wp=`#ifdef USE_BUMPMAP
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
#endif`,Xp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,qp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Yp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Zp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Jp=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,$p=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,jp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Kp=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Qp=`#define PI 3.141592653589793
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
} // validated`,tm=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,em=`vec3 transformedNormal = objectNormal;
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
#endif`,nm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,im=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,sm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,rm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,om="gl_FragColor = linearToOutputTexel( gl_FragColor );",am=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,lm=`#ifdef USE_ENVMAP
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
#endif`,cm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,hm=`#ifdef USE_ENVMAP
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
#endif`,um=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,fm=`#ifdef USE_ENVMAP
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
#endif`,dm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,pm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,mm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,gm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,xm=`#ifdef USE_GRADIENTMAP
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
}`,_m=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,vm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,ym=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Mm=`uniform bool receiveShadow;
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
#endif`,bm=`#ifdef USE_ENVMAP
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
#endif`,Sm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,wm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Tm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Em=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Am=`PhysicalMaterial material;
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
#endif`,Cm=`struct PhysicalMaterial {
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
}`,Rm=`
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
#endif`,Im=`#if defined( RE_IndirectDiffuse )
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
#endif`,Pm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Dm=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Lm=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Um=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Nm=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Fm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Om=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Bm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,zm=`#if defined( USE_POINTS_UV )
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
#endif`,km=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Vm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Hm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Gm=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Wm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Xm=`#ifdef USE_MORPHTARGETS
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
#endif`,qm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ym=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Zm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Jm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,$m=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,jm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Km=`#ifdef USE_NORMALMAP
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
#endif`,Qm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,t0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,e0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,n0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,i0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,s0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,r0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,o0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,a0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,l0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,c0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,h0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,u0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,f0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,d0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,p0=`float getShadowMask() {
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
}`,m0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,g0=`#ifdef USE_SKINNING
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
#endif`,x0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,_0=`#ifdef USE_SKINNING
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
#endif`,v0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,y0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,M0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,b0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,S0=`#ifdef USE_TRANSMISSION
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
#endif`,w0=`#ifdef USE_TRANSMISSION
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
#endif`,T0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,E0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,A0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,C0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,R0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,I0=`uniform sampler2D t2D;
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
}`,P0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,D0=`#ifdef ENVMAP_TYPE_CUBE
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
}`,L0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,U0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,N0=`#include <common>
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
}`,F0=`#if DEPTH_PACKING == 3200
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
}`,O0=`#define DISTANCE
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
}`,B0=`#define DISTANCE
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
}`,z0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,k0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,V0=`uniform float scale;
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
}`,H0=`uniform vec3 diffuse;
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
}`,G0=`#include <common>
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
}`,W0=`uniform vec3 diffuse;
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
}`,X0=`#define LAMBERT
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
}`,q0=`#define LAMBERT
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
}`,Y0=`#define MATCAP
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
}`,Z0=`#define MATCAP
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
}`,J0=`#define NORMAL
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
}`,$0=`#define NORMAL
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
}`,j0=`#define PHONG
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
}`,K0=`#define PHONG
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
}`,Q0=`#define STANDARD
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
}`,tg=`#define STANDARD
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
}`,eg=`#define TOON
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
}`,ng=`#define TOON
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
}`,ig=`uniform float size;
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
}`,sg=`uniform vec3 diffuse;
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
}`,rg=`#include <common>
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
}`,og=`uniform vec3 color;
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
}`,ag=`uniform float rotation;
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
}`,lg=`uniform vec3 diffuse;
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
}`,Wt={alphahash_fragment:Ip,alphahash_pars_fragment:Pp,alphamap_fragment:Dp,alphamap_pars_fragment:Lp,alphatest_fragment:Up,alphatest_pars_fragment:Np,aomap_fragment:Fp,aomap_pars_fragment:Op,batching_pars_vertex:Bp,batching_vertex:zp,begin_vertex:kp,beginnormal_vertex:Vp,bsdfs:Hp,iridescence_fragment:Gp,bumpmap_pars_fragment:Wp,clipping_planes_fragment:Xp,clipping_planes_pars_fragment:qp,clipping_planes_pars_vertex:Yp,clipping_planes_vertex:Zp,color_fragment:Jp,color_pars_fragment:$p,color_pars_vertex:jp,color_vertex:Kp,common:Qp,cube_uv_reflection_fragment:tm,defaultnormal_vertex:em,displacementmap_pars_vertex:nm,displacementmap_vertex:im,emissivemap_fragment:sm,emissivemap_pars_fragment:rm,colorspace_fragment:om,colorspace_pars_fragment:am,envmap_fragment:lm,envmap_common_pars_fragment:cm,envmap_pars_fragment:hm,envmap_pars_vertex:um,envmap_physical_pars_fragment:bm,envmap_vertex:fm,fog_vertex:dm,fog_pars_vertex:pm,fog_fragment:mm,fog_pars_fragment:gm,gradientmap_pars_fragment:xm,lightmap_pars_fragment:_m,lights_lambert_fragment:vm,lights_lambert_pars_fragment:ym,lights_pars_begin:Mm,lights_toon_fragment:Sm,lights_toon_pars_fragment:wm,lights_phong_fragment:Tm,lights_phong_pars_fragment:Em,lights_physical_fragment:Am,lights_physical_pars_fragment:Cm,lights_fragment_begin:Rm,lights_fragment_maps:Im,lights_fragment_end:Pm,logdepthbuf_fragment:Dm,logdepthbuf_pars_fragment:Lm,logdepthbuf_pars_vertex:Um,logdepthbuf_vertex:Nm,map_fragment:Fm,map_pars_fragment:Om,map_particle_fragment:Bm,map_particle_pars_fragment:zm,metalnessmap_fragment:km,metalnessmap_pars_fragment:Vm,morphinstance_vertex:Hm,morphcolor_vertex:Gm,morphnormal_vertex:Wm,morphtarget_pars_vertex:Xm,morphtarget_vertex:qm,normal_fragment_begin:Ym,normal_fragment_maps:Zm,normal_pars_fragment:Jm,normal_pars_vertex:$m,normal_vertex:jm,normalmap_pars_fragment:Km,clearcoat_normal_fragment_begin:Qm,clearcoat_normal_fragment_maps:t0,clearcoat_pars_fragment:e0,iridescence_pars_fragment:n0,opaque_fragment:i0,packing:s0,premultiplied_alpha_fragment:r0,project_vertex:o0,dithering_fragment:a0,dithering_pars_fragment:l0,roughnessmap_fragment:c0,roughnessmap_pars_fragment:h0,shadowmap_pars_fragment:u0,shadowmap_pars_vertex:f0,shadowmap_vertex:d0,shadowmask_pars_fragment:p0,skinbase_vertex:m0,skinning_pars_vertex:g0,skinning_vertex:x0,skinnormal_vertex:_0,specularmap_fragment:v0,specularmap_pars_fragment:y0,tonemapping_fragment:M0,tonemapping_pars_fragment:b0,transmission_fragment:S0,transmission_pars_fragment:w0,uv_pars_fragment:T0,uv_pars_vertex:E0,uv_vertex:A0,worldpos_vertex:C0,background_vert:R0,background_frag:I0,backgroundCube_vert:P0,backgroundCube_frag:D0,cube_vert:L0,cube_frag:U0,depth_vert:N0,depth_frag:F0,distanceRGBA_vert:O0,distanceRGBA_frag:B0,equirect_vert:z0,equirect_frag:k0,linedashed_vert:V0,linedashed_frag:H0,meshbasic_vert:G0,meshbasic_frag:W0,meshlambert_vert:X0,meshlambert_frag:q0,meshmatcap_vert:Y0,meshmatcap_frag:Z0,meshnormal_vert:J0,meshnormal_frag:$0,meshphong_vert:j0,meshphong_frag:K0,meshphysical_vert:Q0,meshphysical_frag:tg,meshtoon_vert:eg,meshtoon_frag:ng,points_vert:ig,points_frag:sg,shadow_vert:rg,shadow_frag:og,sprite_vert:ag,sprite_frag:lg},pt={common:{diffuse:{value:new Ft(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ht},alphaMap:{value:null},alphaMapTransform:{value:new Ht},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ht}},envmap:{envMap:{value:null},envMapRotation:{value:new Ht},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ht}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ht}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ht},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ht},normalScale:{value:new dt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ht},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ht}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ht}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ht}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ft(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ft(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ht},alphaTest:{value:0},uvTransform:{value:new Ht}},sprite:{diffuse:{value:new Ft(16777215)},opacity:{value:1},center:{value:new dt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ht},alphaMap:{value:null},alphaMapTransform:{value:new Ht},alphaTest:{value:0}}},kn={basic:{uniforms:Ge([pt.common,pt.specularmap,pt.envmap,pt.aomap,pt.lightmap,pt.fog]),vertexShader:Wt.meshbasic_vert,fragmentShader:Wt.meshbasic_frag},lambert:{uniforms:Ge([pt.common,pt.specularmap,pt.envmap,pt.aomap,pt.lightmap,pt.emissivemap,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.fog,pt.lights,{emissive:{value:new Ft(0)}}]),vertexShader:Wt.meshlambert_vert,fragmentShader:Wt.meshlambert_frag},phong:{uniforms:Ge([pt.common,pt.specularmap,pt.envmap,pt.aomap,pt.lightmap,pt.emissivemap,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.fog,pt.lights,{emissive:{value:new Ft(0)},specular:{value:new Ft(1118481)},shininess:{value:30}}]),vertexShader:Wt.meshphong_vert,fragmentShader:Wt.meshphong_frag},standard:{uniforms:Ge([pt.common,pt.envmap,pt.aomap,pt.lightmap,pt.emissivemap,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.roughnessmap,pt.metalnessmap,pt.fog,pt.lights,{emissive:{value:new Ft(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Wt.meshphysical_vert,fragmentShader:Wt.meshphysical_frag},toon:{uniforms:Ge([pt.common,pt.aomap,pt.lightmap,pt.emissivemap,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.gradientmap,pt.fog,pt.lights,{emissive:{value:new Ft(0)}}]),vertexShader:Wt.meshtoon_vert,fragmentShader:Wt.meshtoon_frag},matcap:{uniforms:Ge([pt.common,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.fog,{matcap:{value:null}}]),vertexShader:Wt.meshmatcap_vert,fragmentShader:Wt.meshmatcap_frag},points:{uniforms:Ge([pt.points,pt.fog]),vertexShader:Wt.points_vert,fragmentShader:Wt.points_frag},dashed:{uniforms:Ge([pt.common,pt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Wt.linedashed_vert,fragmentShader:Wt.linedashed_frag},depth:{uniforms:Ge([pt.common,pt.displacementmap]),vertexShader:Wt.depth_vert,fragmentShader:Wt.depth_frag},normal:{uniforms:Ge([pt.common,pt.bumpmap,pt.normalmap,pt.displacementmap,{opacity:{value:1}}]),vertexShader:Wt.meshnormal_vert,fragmentShader:Wt.meshnormal_frag},sprite:{uniforms:Ge([pt.sprite,pt.fog]),vertexShader:Wt.sprite_vert,fragmentShader:Wt.sprite_frag},background:{uniforms:{uvTransform:{value:new Ht},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Wt.background_vert,fragmentShader:Wt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ht}},vertexShader:Wt.backgroundCube_vert,fragmentShader:Wt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Wt.cube_vert,fragmentShader:Wt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Wt.equirect_vert,fragmentShader:Wt.equirect_frag},distanceRGBA:{uniforms:Ge([pt.common,pt.displacementmap,{referencePosition:{value:new z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Wt.distanceRGBA_vert,fragmentShader:Wt.distanceRGBA_frag},shadow:{uniforms:Ge([pt.lights,pt.fog,{color:{value:new Ft(0)},opacity:{value:1}}]),vertexShader:Wt.shadow_vert,fragmentShader:Wt.shadow_frag}};kn.physical={uniforms:Ge([kn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ht},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ht},clearcoatNormalScale:{value:new dt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ht},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ht},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ht},sheen:{value:0},sheenColor:{value:new Ft(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ht},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ht},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ht},transmissionSamplerSize:{value:new dt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ht},attenuationDistance:{value:0},attenuationColor:{value:new Ft(0)},specularColor:{value:new Ft(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ht},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ht},anisotropyVector:{value:new dt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ht}}]),vertexShader:Wt.meshphysical_vert,fragmentShader:Wt.meshphysical_frag};var lo={r:0,b:0,g:0},Bi=new We,cg=new jt;function hg(n,t,e,i,s,r,o){let a=new Ft(0),l=r===!0?0:1,c,u,d=null,p=0,m=null;function g(b){let y=b.isScene===!0?b.background:null;return y&&y.isTexture&&(y=(b.backgroundBlurriness>0?e:t).get(y)),y}function x(b){let y=!1,M=g(b);M===null?h(a,l):M&&M.isColor&&(h(M,1),y=!0);let I=n.xr.getEnvironmentBlendMode();I==="additive"?i.buffers.color.setClear(0,0,0,1,o):I==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||y)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function f(b,y){let M=g(y);M&&(M.isCubeTexture||M.mapping===Zo)?(u===void 0&&(u=new Xt(new Ie(1,1,1),new $e({name:"BackgroundCubeMaterial",uniforms:Bs(kn.backgroundCube.uniforms),vertexShader:kn.backgroundCube.vertexShader,fragmentShader:kn.backgroundCube.fragmentShader,side:ge,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(I,S,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),Bi.copy(y.backgroundRotation),Bi.x*=-1,Bi.y*=-1,Bi.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(Bi.y*=-1,Bi.z*=-1),u.material.uniforms.envMap.value=M,u.material.uniforms.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(cg.makeRotationFromEuler(Bi)),u.material.toneMapped=Zt.getTransfer(M.colorSpace)!==ie,(d!==M||p!==M.version||m!==n.toneMapping)&&(u.material.needsUpdate=!0,d=M,p=M.version,m=n.toneMapping),u.layers.enableAll(),b.unshift(u,u.geometry,u.material,0,0,null)):M&&M.isTexture&&(c===void 0&&(c=new Xt(new Fe(2,2),new $e({name:"BackgroundMaterial",uniforms:Bs(kn.background.uniforms),vertexShader:kn.background.vertexShader,fragmentShader:kn.background.fragmentShader,side:Mi,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=M,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.toneMapped=Zt.getTransfer(M.colorSpace)!==ie,M.matrixAutoUpdate===!0&&M.updateMatrix(),c.material.uniforms.uvTransform.value.copy(M.matrix),(d!==M||p!==M.version||m!==n.toneMapping)&&(c.material.needsUpdate=!0,d=M,p=M.version,m=n.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null))}function h(b,y){b.getRGB(lo,Bu(n)),i.buffers.color.setClear(lo.r,lo.g,lo.b,y,o)}return{getClearColor:function(){return a},setClearColor:function(b,y=1){a.set(b),l=y,h(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(b){l=b,h(a,l)},render:x,addToRenderList:f}}function ug(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=p(null),r=s,o=!1;function a(_,A,O,C,F){let U=!1,w=d(C,O,A);r!==w&&(r=w,c(r.object)),U=m(_,C,O,F),U&&g(_,C,O,F),F!==null&&t.update(F,n.ELEMENT_ARRAY_BUFFER),(U||o)&&(o=!1,M(_,A,O,C),F!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(F).buffer))}function l(){return n.createVertexArray()}function c(_){return n.bindVertexArray(_)}function u(_){return n.deleteVertexArray(_)}function d(_,A,O){let C=O.wireframe===!0,F=i[_.id];F===void 0&&(F={},i[_.id]=F);let U=F[A.id];U===void 0&&(U={},F[A.id]=U);let w=U[C];return w===void 0&&(w=p(l()),U[C]=w),w}function p(_){let A=[],O=[],C=[];for(let F=0;F<e;F++)A[F]=0,O[F]=0,C[F]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:A,enabledAttributes:O,attributeDivisors:C,object:_,attributes:{},index:null}}function m(_,A,O,C){let F=r.attributes,U=A.attributes,w=0,N=O.getAttributes();for(let L in N)if(N[L].location>=0){let X=F[L],Q=U[L];if(Q===void 0&&(L==="instanceMatrix"&&_.instanceMatrix&&(Q=_.instanceMatrix),L==="instanceColor"&&_.instanceColor&&(Q=_.instanceColor)),X===void 0||X.attribute!==Q||Q&&X.data!==Q.data)return!0;w++}return r.attributesNum!==w||r.index!==C}function g(_,A,O,C){let F={},U=A.attributes,w=0,N=O.getAttributes();for(let L in N)if(N[L].location>=0){let X=U[L];X===void 0&&(L==="instanceMatrix"&&_.instanceMatrix&&(X=_.instanceMatrix),L==="instanceColor"&&_.instanceColor&&(X=_.instanceColor));let Q={};Q.attribute=X,X&&X.data&&(Q.data=X.data),F[L]=Q,w++}r.attributes=F,r.attributesNum=w,r.index=C}function x(){let _=r.newAttributes;for(let A=0,O=_.length;A<O;A++)_[A]=0}function f(_){h(_,0)}function h(_,A){let O=r.newAttributes,C=r.enabledAttributes,F=r.attributeDivisors;O[_]=1,C[_]===0&&(n.enableVertexAttribArray(_),C[_]=1),F[_]!==A&&(n.vertexAttribDivisor(_,A),F[_]=A)}function b(){let _=r.newAttributes,A=r.enabledAttributes;for(let O=0,C=A.length;O<C;O++)A[O]!==_[O]&&(n.disableVertexAttribArray(O),A[O]=0)}function y(_,A,O,C,F,U,w){w===!0?n.vertexAttribIPointer(_,A,O,F,U):n.vertexAttribPointer(_,A,O,C,F,U)}function M(_,A,O,C){x();let F=C.attributes,U=O.getAttributes(),w=A.defaultAttributeValues;for(let N in U){let L=U[N];if(L.location>=0){let k=F[N];if(k===void 0&&(N==="instanceMatrix"&&_.instanceMatrix&&(k=_.instanceMatrix),N==="instanceColor"&&_.instanceColor&&(k=_.instanceColor)),k!==void 0){let X=k.normalized,Q=k.itemSize,St=t.get(k);if(St===void 0)continue;let Dt=St.buffer,Z=St.type,it=St.bytesPerElement,mt=Z===n.INT||Z===n.UNSIGNED_INT||k.gpuType===xc;if(k.isInterleavedBufferAttribute){let ot=k.data,vt=ot.stride,Ut=k.offset;if(ot.isInstancedInterleavedBuffer){for(let Ct=0;Ct<L.locationSize;Ct++)h(L.location+Ct,ot.meshPerAttribute);_.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=ot.meshPerAttribute*ot.count)}else for(let Ct=0;Ct<L.locationSize;Ct++)f(L.location+Ct);n.bindBuffer(n.ARRAY_BUFFER,Dt);for(let Ct=0;Ct<L.locationSize;Ct++)y(L.location+Ct,Q/L.locationSize,Z,X,vt*it,(Ut+Q/L.locationSize*Ct)*it,mt)}else{if(k.isInstancedBufferAttribute){for(let ot=0;ot<L.locationSize;ot++)h(L.location+ot,k.meshPerAttribute);_.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=k.meshPerAttribute*k.count)}else for(let ot=0;ot<L.locationSize;ot++)f(L.location+ot);n.bindBuffer(n.ARRAY_BUFFER,Dt);for(let ot=0;ot<L.locationSize;ot++)y(L.location+ot,Q/L.locationSize,Z,X,Q*it,Q/L.locationSize*ot*it,mt)}}else if(w!==void 0){let X=w[N];if(X!==void 0)switch(X.length){case 2:n.vertexAttrib2fv(L.location,X);break;case 3:n.vertexAttrib3fv(L.location,X);break;case 4:n.vertexAttrib4fv(L.location,X);break;default:n.vertexAttrib1fv(L.location,X)}}}}b()}function I(){T();for(let _ in i){let A=i[_];for(let O in A){let C=A[O];for(let F in C)u(C[F].object),delete C[F];delete A[O]}delete i[_]}}function S(_){if(i[_.id]===void 0)return;let A=i[_.id];for(let O in A){let C=A[O];for(let F in C)u(C[F].object),delete C[F];delete A[O]}delete i[_.id]}function R(_){for(let A in i){let O=i[A];if(O[_.id]===void 0)continue;let C=O[_.id];for(let F in C)u(C[F].object),delete C[F];delete O[_.id]}}function T(){v(),o=!0,r!==s&&(r=s,c(r.object))}function v(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:T,resetDefaultState:v,dispose:I,releaseStatesOfGeometry:S,releaseStatesOfProgram:R,initAttributes:x,enableAttribute:f,disableUnusedAttributes:b}}function fg(n,t,e){let i;function s(c){i=c}function r(c,u){n.drawArrays(i,c,u),e.update(u,i,1)}function o(c,u,d){d!==0&&(n.drawArraysInstanced(i,c,u,d),e.update(u,i,d))}function a(c,u,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,u,0,d);let m=0;for(let g=0;g<d;g++)m+=u[g];e.update(m,i,1)}function l(c,u,d,p){if(d===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let g=0;g<c.length;g++)o(c[g],u[g],p[g]);else{m.multiDrawArraysInstancedWEBGL(i,c,0,u,0,p,0,d);let g=0;for(let x=0;x<d;x++)g+=u[x]*p[x];e.update(g,i,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function dg(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let R=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(R){return!(R!==an&&i.convert(R)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(R){let T=R===ji&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(R!==Dn&&i.convert(R)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==Mn&&!T)}function l(R){if(R==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let d=e.logarithmicDepthBuffer===!0,p=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),m=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),f=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),h=n.getParameter(n.MAX_VERTEX_ATTRIBS),b=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),y=n.getParameter(n.MAX_VARYING_VECTORS),M=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),I=g>0,S=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:d,reverseDepthBuffer:p,maxTextures:m,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:f,maxAttributes:h,maxVertexUniforms:b,maxVaryings:y,maxFragmentUniforms:M,vertexTextures:I,maxSamples:S}}function pg(n){let t=this,e=null,i=0,s=!1,r=!1,o=new ei,a=new Ht,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,p){let m=d.length!==0||p||i!==0||s;return s=p,i=d.length,m},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,p){e=u(d,p,0)},this.setState=function(d,p,m){let g=d.clippingPlanes,x=d.clipIntersection,f=d.clipShadows,h=n.get(d);if(!s||g===null||g.length===0||r&&!f)r?u(null):c();else{let b=r?0:i,y=b*4,M=h.clippingState||null;l.value=M,M=u(g,p,y,m);for(let I=0;I!==y;++I)M[I]=e[I];h.clippingState=M,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=b}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function u(d,p,m,g){let x=d!==null?d.length:0,f=null;if(x!==0){if(f=l.value,g!==!0||f===null){let h=m+x*4,b=p.matrixWorldInverse;a.getNormalMatrix(b),(f===null||f.length<h)&&(f=new Float32Array(h));for(let y=0,M=m;y!==x;++y,M+=4)o.copy(d[y]).applyMatrix4(b,a),o.normal.toArray(f,M),f[M+3]=o.constant}l.value=f,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,f}}function mg(n){let t=new WeakMap;function e(o,a){return a===yr?o.mapping=Ls:a===sl&&(o.mapping=Us),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===yr||a===sl)if(t.has(o)){let l=t.get(o).texture;return e(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new Bl(l.height);return c.fromEquirectangularTexture(n,o),t.set(o,c),o.addEventListener("dispose",s),e(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}var Do=class extends wi{constructor(t=-1,e=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,o=i+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Es=4,Hh=[.125,.215,.35,.446,.526,.582],Gi=20,Ba=new Do,Gh=new Ft,za=null,ka=0,Va=0,Ha=!1,ki=(1+Math.sqrt(5))/2,Ss=1/ki,Wh=[new z(-ki,Ss,0),new z(ki,Ss,0),new z(-Ss,0,ki),new z(Ss,0,ki),new z(0,ki,-Ss),new z(0,ki,Ss),new z(-1,1,-1),new z(1,1,-1),new z(-1,1,1),new z(1,1,1)],Lo=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,s=100){za=this._renderer.getRenderTarget(),ka=this._renderer.getActiveCubeFace(),Va=this._renderer.getActiveMipmapLevel(),Ha=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,i,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Yh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=qh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(za,ka,Va),this._renderer.xr.enabled=Ha,t.scissorTest=!1,co(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Ls||t.mapping===Us?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),za=this._renderer.getRenderTarget(),ka=this._renderer.getActiveCubeFace(),Va=this._renderer.getActiveMipmapLevel(),Ha=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:Ye,minFilter:Ye,generateMipmaps:!1,type:ji,format:an,colorSpace:Xs,depthBuffer:!1},s=Xh(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Xh(t,e,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=gg(r)),this._blurMaterial=xg(r,t,e)}return s}_compileMaterial(t){let e=new Xt(this._lodPlanes[0],t);this._renderer.compile(e,Ba)}_sceneToCubeUV(t,e,i,s){let a=new Re(90,1,e,i),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,p=u.toneMapping;u.getClearColor(Gh),u.toneMapping=yi,u.autoClear=!1;let m=new Ne({name:"PMREM.Background",side:ge,depthWrite:!1,depthTest:!1}),g=new Xt(new Ie,m),x=!1,f=t.background;f?f.isColor&&(m.color.copy(f),t.background=null,x=!0):(m.color.copy(Gh),x=!0);for(let h=0;h<6;h++){let b=h%3;b===0?(a.up.set(0,l[h],0),a.lookAt(c[h],0,0)):b===1?(a.up.set(0,0,l[h]),a.lookAt(0,c[h],0)):(a.up.set(0,l[h],0),a.lookAt(0,0,c[h]));let y=this._cubeSize;co(s,b*y,h>2?y:0,y,y),u.setRenderTarget(s),x&&u.render(g,a),u.render(t,a)}g.geometry.dispose(),g.material.dispose(),u.toneMapping=p,u.autoClear=d,t.background=f}_textureToCubeUV(t,e){let i=this._renderer,s=t.mapping===Ls||t.mapping===Us;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Yh()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=qh());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new Xt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let l=this._cubeSize;co(e,0,0,3*l,2*l),i.setRenderTarget(e),i.render(o,Ba)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Wh[(s-r-1)%Wh.length];this._blur(t,r-1,r,o,a)}e.autoClear=i}_blur(t,e,i,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,i,s,"latitudinal",r),this._halfBlur(o,t,i,i,s,"longitudinal",r)}_halfBlur(t,e,i,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,d=new Xt(this._lodPlanes[s],c),p=c.uniforms,m=this._sizeLods[i]-1,g=isFinite(r)?Math.PI/(2*m):2*Math.PI/(2*Gi-1),x=r/g,f=isFinite(r)?1+Math.floor(u*x):Gi;f>Gi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${f} samples when the maximum is set to ${Gi}`);let h=[],b=0;for(let R=0;R<Gi;++R){let T=R/x,v=Math.exp(-T*T/2);h.push(v),R===0?b+=v:R<f&&(b+=2*v)}for(let R=0;R<h.length;R++)h[R]=h[R]/b;p.envMap.value=t.texture,p.samples.value=f,p.weights.value=h,p.latitudinal.value=o==="latitudinal",a&&(p.poleAxis.value=a);let{_lodMax:y}=this;p.dTheta.value=g,p.mipInt.value=y-i;let M=this._sizeLods[s],I=3*M*(s>y-Es?s-y+Es:0),S=4*(this._cubeSize-M);co(e,I,S,3*M,2*M),l.setRenderTarget(e),l.render(d,Ba)}};function gg(n){let t=[],e=[],i=[],s=n,r=n-Es+1+Hh.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let l=1/a;o>n-Es?l=Hh[o-n+Es-1]:o===0&&(l=0),i.push(l);let c=1/(a-2),u=-c,d=1+c,p=[u,u,d,u,d,d,u,u,d,d,u,d],m=6,g=6,x=3,f=2,h=1,b=new Float32Array(x*g*m),y=new Float32Array(f*g*m),M=new Float32Array(h*g*m);for(let S=0;S<m;S++){let R=S%3*2/3-1,T=S>2?0:-1,v=[R,T,0,R+2/3,T,0,R+2/3,T+1,0,R,T,0,R+2/3,T+1,0,R,T+1,0];b.set(v,x*g*S),y.set(p,f*g*S);let _=[S,S,S,S,S,S];M.set(_,h*g*S)}let I=new Je;I.setAttribute("position",new cn(b,x)),I.setAttribute("uv",new cn(y,f)),I.setAttribute("faceIndex",new cn(M,h)),t.push(I),s>Es&&s--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function Xh(n,t,e){let i=new hn(n,t,e);return i.texture.mapping=Zo,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function co(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function xg(n,t,e){let i=new Float32Array(Gi),s=new z(0,1,0);return new $e({name:"SphericalGaussianBlur",defines:{n:Gi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:wc(),fragmentShader:`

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
		`,blending:vi,depthTest:!1,depthWrite:!1})}function qh(){return new $e({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:wc(),fragmentShader:`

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
		`,blending:vi,depthTest:!1,depthWrite:!1})}function Yh(){return new $e({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:wc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:vi,depthTest:!1,depthWrite:!1})}function wc(){return`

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
	`}function _g(n){let t=new WeakMap,e=null;function i(a){if(a&&a.isTexture){let l=a.mapping,c=l===yr||l===sl,u=l===Ls||l===Us;if(c||u){let d=t.get(a),p=d!==void 0?d.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==p)return e===null&&(e=new Lo(n)),d=c?e.fromEquirectangular(a,d):e.fromCubemap(a,d),d.texture.pmremVersion=a.pmremVersion,t.set(a,d),d.texture;if(d!==void 0)return d.texture;{let m=a.image;return c&&m&&m.height>0||u&&m&&s(m)?(e===null&&(e=new Lo(n)),d=c?e.fromEquirectangular(a):e.fromCubemap(a),d.texture.pmremVersion=a.pmremVersion,t.set(a,d),a.addEventListener("dispose",r),d.texture):null}}}return a}function s(a){let l=0,c=6;for(let u=0;u<c;u++)a[u]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:o}}function vg(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&fr("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function yg(n,t,e,i){let s={},r=new WeakMap;function o(d){let p=d.target;p.index!==null&&t.remove(p.index);for(let g in p.attributes)t.remove(p.attributes[g]);for(let g in p.morphAttributes){let x=p.morphAttributes[g];for(let f=0,h=x.length;f<h;f++)t.remove(x[f])}p.removeEventListener("dispose",o),delete s[p.id];let m=r.get(p);m&&(t.remove(m),r.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function a(d,p){return s[p.id]===!0||(p.addEventListener("dispose",o),s[p.id]=!0,e.memory.geometries++),p}function l(d){let p=d.attributes;for(let g in p)t.update(p[g],n.ARRAY_BUFFER);let m=d.morphAttributes;for(let g in m){let x=m[g];for(let f=0,h=x.length;f<h;f++)t.update(x[f],n.ARRAY_BUFFER)}}function c(d){let p=[],m=d.index,g=d.attributes.position,x=0;if(m!==null){let b=m.array;x=m.version;for(let y=0,M=b.length;y<M;y+=3){let I=b[y+0],S=b[y+1],R=b[y+2];p.push(I,S,S,R,R,I)}}else if(g!==void 0){let b=g.array;x=g.version;for(let y=0,M=b.length/3-1;y<M;y+=3){let I=y+0,S=y+1,R=y+2;p.push(I,S,S,R,R,I)}}else return;let f=new(Fu(p)?Io:Ro)(p,1);f.version=x;let h=r.get(d);h&&t.remove(h),r.set(d,f)}function u(d){let p=r.get(d);if(p){let m=d.index;m!==null&&p.version<m.version&&c(d)}else c(d);return r.get(d)}return{get:a,update:l,getWireframeAttribute:u}}function Mg(n,t,e){let i;function s(p){i=p}let r,o;function a(p){r=p.type,o=p.bytesPerElement}function l(p,m){n.drawElements(i,m,r,p*o),e.update(m,i,1)}function c(p,m,g){g!==0&&(n.drawElementsInstanced(i,m,r,p*o,g),e.update(m,i,g))}function u(p,m,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,m,0,r,p,0,g);let f=0;for(let h=0;h<g;h++)f+=m[h];e.update(f,i,1)}function d(p,m,g,x){if(g===0)return;let f=t.get("WEBGL_multi_draw");if(f===null)for(let h=0;h<p.length;h++)c(p[h]/o,m[h],x[h]);else{f.multiDrawElementsInstancedWEBGL(i,m,0,r,p,0,x,0,g);let h=0;for(let b=0;b<g;b++)h+=m[b]*x[b];e.update(h,i,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=d}function bg(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(r/3);break;case n.LINES:e.lines+=a*(r/2);break;case n.LINE_STRIP:e.lines+=a*(r-1);break;case n.LINE_LOOP:e.lines+=a*r;break;case n.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function Sg(n,t,e){let i=new WeakMap,s=new se;function r(o,a,l){let c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=u!==void 0?u.length:0,p=i.get(a);if(p===void 0||p.count!==d){let v=function(){R.dispose(),i.delete(a),a.removeEventListener("dispose",v)};p!==void 0&&p.texture.dispose();let m=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,f=a.morphAttributes.position||[],h=a.morphAttributes.normal||[],b=a.morphAttributes.color||[],y=0;m===!0&&(y=1),g===!0&&(y=2),x===!0&&(y=3);let M=a.attributes.position.count*y,I=1;M>t.maxTextureSize&&(I=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let S=new Float32Array(M*I*4*d),R=new Ao(S,M,I,d);R.type=Mn,R.needsUpdate=!0;let T=y*4;for(let _=0;_<d;_++){let A=f[_],O=h[_],C=b[_],F=M*I*4*_;for(let U=0;U<A.count;U++){let w=U*T;m===!0&&(s.fromBufferAttribute(A,U),S[F+w+0]=s.x,S[F+w+1]=s.y,S[F+w+2]=s.z,S[F+w+3]=0),g===!0&&(s.fromBufferAttribute(O,U),S[F+w+4]=s.x,S[F+w+5]=s.y,S[F+w+6]=s.z,S[F+w+7]=0),x===!0&&(s.fromBufferAttribute(C,U),S[F+w+8]=s.x,S[F+w+9]=s.y,S[F+w+10]=s.z,S[F+w+11]=C.itemSize===4?s.w:1)}}p={count:d,texture:R,size:new dt(M,I)},i.set(a,p),a.addEventListener("dispose",v)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let m=0;for(let x=0;x<c.length;x++)m+=c[x];let g=a.morphTargetsRelative?1:1-m;l.getUniforms().setValue(n,"morphTargetBaseInfluence",g),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",p.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",p.size)}return{update:r}}function wg(n,t,e,i){let s=new WeakMap;function r(l){let c=i.render.frame,u=l.geometry,d=t.get(l,u);if(s.get(d)!==c&&(t.update(d),s.set(d,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(e.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let p=l.skeleton;s.get(p)!==c&&(p.update(),s.set(p,c))}return d}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}var Ti=class extends Ze{constructor(t,e,i,s,r,o,a,l,c,u=Rs){if(u!==Rs&&u!==Fs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&u===Rs&&(i=Xi),i===void 0&&u===Fs&&(i=Ns),super(null,s,r,o,a,l,u,i,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:ln,this.minFilter=l!==void 0?l:ln,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},ku=new Ze,Zh=new Ti(1,1),Vu=new Ao,Hu=new Nl,Gu=new Po,Jh=[],$h=[],jh=new Float32Array(16),Kh=new Float32Array(9),Qh=new Float32Array(4);function qs(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=Jh[s];if(r===void 0&&(r=new Float32Array(s),Jh[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(r,a)}return r}function Se(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function we(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function $o(n,t){let e=$h[t];e===void 0&&(e=new Int32Array(t),$h[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function Tg(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function Eg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Se(e,t))return;n.uniform2fv(this.addr,t),we(e,t)}}function Ag(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Se(e,t))return;n.uniform3fv(this.addr,t),we(e,t)}}function Cg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Se(e,t))return;n.uniform4fv(this.addr,t),we(e,t)}}function Rg(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Se(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),we(e,t)}else{if(Se(e,i))return;Qh.set(i),n.uniformMatrix2fv(this.addr,!1,Qh),we(e,i)}}function Ig(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Se(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),we(e,t)}else{if(Se(e,i))return;Kh.set(i),n.uniformMatrix3fv(this.addr,!1,Kh),we(e,i)}}function Pg(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Se(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),we(e,t)}else{if(Se(e,i))return;jh.set(i),n.uniformMatrix4fv(this.addr,!1,jh),we(e,i)}}function Dg(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function Lg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Se(e,t))return;n.uniform2iv(this.addr,t),we(e,t)}}function Ug(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Se(e,t))return;n.uniform3iv(this.addr,t),we(e,t)}}function Ng(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Se(e,t))return;n.uniform4iv(this.addr,t),we(e,t)}}function Fg(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function Og(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Se(e,t))return;n.uniform2uiv(this.addr,t),we(e,t)}}function Bg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Se(e,t))return;n.uniform3uiv(this.addr,t),we(e,t)}}function zg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Se(e,t))return;n.uniform4uiv(this.addr,t),we(e,t)}}function kg(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(Zh.compareFunction=Uu,r=Zh):r=ku,e.setTexture2D(t||r,s)}function Vg(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||Hu,s)}function Hg(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||Gu,s)}function Gg(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||Vu,s)}function Wg(n){switch(n){case 5126:return Tg;case 35664:return Eg;case 35665:return Ag;case 35666:return Cg;case 35674:return Rg;case 35675:return Ig;case 35676:return Pg;case 5124:case 35670:return Dg;case 35667:case 35671:return Lg;case 35668:case 35672:return Ug;case 35669:case 35673:return Ng;case 5125:return Fg;case 36294:return Og;case 36295:return Bg;case 36296:return zg;case 35678:case 36198:case 36298:case 36306:case 35682:return kg;case 35679:case 36299:case 36307:return Vg;case 35680:case 36300:case 36308:case 36293:return Hg;case 36289:case 36303:case 36311:case 36292:return Gg}}function Xg(n,t){n.uniform1fv(this.addr,t)}function qg(n,t){let e=qs(t,this.size,2);n.uniform2fv(this.addr,e)}function Yg(n,t){let e=qs(t,this.size,3);n.uniform3fv(this.addr,e)}function Zg(n,t){let e=qs(t,this.size,4);n.uniform4fv(this.addr,e)}function Jg(n,t){let e=qs(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function $g(n,t){let e=qs(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function jg(n,t){let e=qs(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function Kg(n,t){n.uniform1iv(this.addr,t)}function Qg(n,t){n.uniform2iv(this.addr,t)}function t1(n,t){n.uniform3iv(this.addr,t)}function e1(n,t){n.uniform4iv(this.addr,t)}function n1(n,t){n.uniform1uiv(this.addr,t)}function i1(n,t){n.uniform2uiv(this.addr,t)}function s1(n,t){n.uniform3uiv(this.addr,t)}function r1(n,t){n.uniform4uiv(this.addr,t)}function o1(n,t,e){let i=this.cache,s=t.length,r=$o(e,s);Se(i,r)||(n.uniform1iv(this.addr,r),we(i,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||ku,r[o])}function a1(n,t,e){let i=this.cache,s=t.length,r=$o(e,s);Se(i,r)||(n.uniform1iv(this.addr,r),we(i,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Hu,r[o])}function l1(n,t,e){let i=this.cache,s=t.length,r=$o(e,s);Se(i,r)||(n.uniform1iv(this.addr,r),we(i,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||Gu,r[o])}function c1(n,t,e){let i=this.cache,s=t.length,r=$o(e,s);Se(i,r)||(n.uniform1iv(this.addr,r),we(i,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Vu,r[o])}function h1(n){switch(n){case 5126:return Xg;case 35664:return qg;case 35665:return Yg;case 35666:return Zg;case 35674:return Jg;case 35675:return $g;case 35676:return jg;case 5124:case 35670:return Kg;case 35667:case 35671:return Qg;case 35668:case 35672:return t1;case 35669:case 35673:return e1;case 5125:return n1;case 36294:return i1;case 36295:return s1;case 36296:return r1;case 35678:case 36198:case 36298:case 36306:case 35682:return o1;case 35679:case 36299:case 36307:return a1;case 35680:case 36300:case 36308:case 36293:return l1;case 36289:case 36303:case 36311:case 36292:return c1}}var zl=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=Wg(e.type)}},kl=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=h1(e.type)}},Vl=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],i)}}},Ga=/(\w+)(\])?(\[|\.)?/g;function tu(n,t){n.seq.push(t),n.map[t.id]=t}function u1(n,t,e){let i=n.name,s=i.length;for(Ga.lastIndex=0;;){let r=Ga.exec(i),o=Ga.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){tu(e,c===void 0?new zl(a,n,t):new kl(a,n,t));break}else{let d=e.map[a];d===void 0&&(d=new Vl(a),tu(e,d)),e=d}}}var Ps=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);u1(r,o,this)}}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&i.push(o)}return i}};function eu(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var f1=37297,d1=0;function p1(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}var nu=new Ht;function m1(n){Zt._getMatrix(nu,Zt.workingColorSpace,n);let t=`mat3( ${nu.elements.map(e=>e.toFixed(4))} )`;switch(Zt.getTransfer(n)){case Jo:return[t,"LinearTransferOETF"];case ie:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function iu(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),s=n.getShaderInfoLog(t).trim();if(i&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+p1(n.getShaderSource(t),o)}else return s}function g1(n,t){let e=m1(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function x1(n,t){let e;switch(t){case Ad:e="Linear";break;case Cd:e="Reinhard";break;case Rd:e="Cineon";break;case Id:e="ACESFilmic";break;case Dd:e="AgX";break;case Ld:e="Neutral";break;case Pd:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var ho=new z;function _1(){Zt.getLuminanceCoefficients(ho);let n=ho.x.toFixed(4),t=ho.y.toFixed(4),e=ho.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function v1(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(dr).join(`
`)}function y1(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function M1(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function dr(n){return n!==""}function su(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function ru(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var b1=/^[ \t]*#include +<([\w\d./]+)>/gm;function Hl(n){return n.replace(b1,w1)}var S1=new Map;function w1(n,t){let e=Wt[t];if(e===void 0){let i=S1.get(t);if(i!==void 0)e=Wt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return Hl(e)}var T1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ou(n){return n.replace(T1,E1)}function E1(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function au(n){let t=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?t+=`
#define HIGH_PRECISION`:n.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function A1(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Mu?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===gc?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===ti&&(t="SHADOWMAP_TYPE_VSM"),t}function C1(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Ls:case Us:t="ENVMAP_TYPE_CUBE";break;case Zo:t="ENVMAP_TYPE_CUBE_UV";break}return t}function R1(n){let t="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===Us&&(t="ENVMAP_MODE_REFRACTION"),t}function I1(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case bu:t="ENVMAP_BLENDING_MULTIPLY";break;case Td:t="ENVMAP_BLENDING_MIX";break;case Ed:t="ENVMAP_BLENDING_ADD";break}return t}function P1(n){let t=n.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function D1(n,t,e,i){let s=n.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=A1(e),c=C1(e),u=R1(e),d=I1(e),p=P1(e),m=v1(e),g=y1(r),x=s.createProgram(),f,h,b=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(f=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(dr).join(`
`),f.length>0&&(f+=`
`),h=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(dr).join(`
`),h.length>0&&(h+=`
`)):(f=[au(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(dr).join(`
`),h=[au(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",e.envMap?"#define "+d:"",p?"#define CUBEUV_TEXEL_WIDTH "+p.texelWidth:"",p?"#define CUBEUV_TEXEL_HEIGHT "+p.texelHeight:"",p?"#define CUBEUV_MAX_MIP "+p.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==yi?"#define TONE_MAPPING":"",e.toneMapping!==yi?Wt.tonemapping_pars_fragment:"",e.toneMapping!==yi?x1("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Wt.colorspace_pars_fragment,g1("linearToOutputTexel",e.outputColorSpace),_1(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(dr).join(`
`)),o=Hl(o),o=su(o,e),o=ru(o,e),a=Hl(a),a=su(a,e),a=ru(a,e),o=ou(o),a=ou(a),e.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,f=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+f,h=["#define varying in",e.glslVersion===yh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===yh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+h);let y=b+f+o,M=b+h+a,I=eu(s,s.VERTEX_SHADER,y),S=eu(s,s.FRAGMENT_SHADER,M);s.attachShader(x,I),s.attachShader(x,S),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function R(A){if(n.debug.checkShaderErrors){let O=s.getProgramInfoLog(x).trim(),C=s.getShaderInfoLog(I).trim(),F=s.getShaderInfoLog(S).trim(),U=!0,w=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(U=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,x,I,S);else{let N=iu(s,I,"vertex"),L=iu(s,S,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+O+`
`+N+`
`+L)}else O!==""?console.warn("THREE.WebGLProgram: Program Info Log:",O):(C===""||F==="")&&(w=!1);w&&(A.diagnostics={runnable:U,programLog:O,vertexShader:{log:C,prefix:f},fragmentShader:{log:F,prefix:h}})}s.deleteShader(I),s.deleteShader(S),T=new Ps(s,x),v=M1(s,x)}let T;this.getUniforms=function(){return T===void 0&&R(this),T};let v;this.getAttributes=function(){return v===void 0&&R(this),v};let _=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return _===!1&&(_=s.getProgramParameter(x,f1)),_},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=d1++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=I,this.fragmentShader=S,this}var L1=0,Gl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new Wl(t),e.set(t,i)),i}},Wl=class{constructor(t){this.id=L1++,this.code=t,this.usedTimes=0}};function U1(n,t,e,i,s,r,o){let a=new Co,l=new Gl,c=new Set,u=[],d=s.logarithmicDepthBuffer,p=s.vertexTextures,m=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(v){return c.add(v),v===0?"uv":`uv${v}`}function f(v,_,A,O,C){let F=O.fog,U=C.geometry,w=v.isMeshStandardMaterial?O.environment:null,N=(v.isMeshStandardMaterial?e:t).get(v.envMap||w),L=N&&N.mapping===Zo?N.image.height:null,k=g[v.type];v.precision!==null&&(m=s.getMaxPrecision(v.precision),m!==v.precision&&console.warn("THREE.WebGLProgram.getParameters:",v.precision,"not supported, using",m,"instead."));let X=U.morphAttributes.position||U.morphAttributes.normal||U.morphAttributes.color,Q=X!==void 0?X.length:0,St=0;U.morphAttributes.position!==void 0&&(St=1),U.morphAttributes.normal!==void 0&&(St=2),U.morphAttributes.color!==void 0&&(St=3);let Dt,Z,it,mt;if(k){let ee=kn[k];Dt=ee.vertexShader,Z=ee.fragmentShader}else Dt=v.vertexShader,Z=v.fragmentShader,l.update(v),it=l.getVertexShaderID(v),mt=l.getFragmentShaderID(v);let ot=n.getRenderTarget(),vt=n.state.buffers.depth.getReversed(),Ut=C.isInstancedMesh===!0,Ct=C.isBatchedMesh===!0,Ot=!!v.map,K=!!v.matcap,et=!!N,B=!!v.aoMap,gt=!!v.lightMap,tt=!!v.bumpMap,ht=!!v.normalMap,at=!!v.displacementMap,Tt=!!v.emissiveMap,lt=!!v.metalnessMap,D=!!v.roughnessMap,E=v.anisotropy>0,H=v.clearcoat>0,J=v.dispersion>0,nt=v.iridescence>0,j=v.sheen>0,wt=v.transmission>0,ut=E&&!!v.anisotropyMap,xt=H&&!!v.clearcoatMap,qt=H&&!!v.clearcoatNormalMap,ct=H&&!!v.clearcoatRoughnessMap,Et=nt&&!!v.iridescenceMap,Nt=nt&&!!v.iridescenceThicknessMap,Bt=j&&!!v.sheenColorMap,At=j&&!!v.sheenRoughnessMap,Yt=!!v.specularMap,Gt=!!v.specularColorMap,oe=!!v.specularIntensityMap,V=wt&&!!v.transmissionMap,_t=wt&&!!v.thicknessMap,$=!!v.gradientMap,st=!!v.alphaMap,bt=v.alphaTest>0,yt=!!v.alphaHash,kt=!!v.extensions,me=yi;v.toneMapped&&(ot===null||ot.isXRRenderTarget===!0)&&(me=n.toneMapping);let Pe={shaderID:k,shaderType:v.type,shaderName:v.name,vertexShader:Dt,fragmentShader:Z,defines:v.defines,customVertexShaderID:it,customFragmentShaderID:mt,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:m,batching:Ct,batchingColor:Ct&&C._colorsTexture!==null,instancing:Ut,instancingColor:Ut&&C.instanceColor!==null,instancingMorph:Ut&&C.morphTexture!==null,supportsVertexTextures:p,outputColorSpace:ot===null?n.outputColorSpace:ot.isXRRenderTarget===!0?ot.texture.colorSpace:Xs,alphaToCoverage:!!v.alphaToCoverage,map:Ot,matcap:K,envMap:et,envMapMode:et&&N.mapping,envMapCubeUVHeight:L,aoMap:B,lightMap:gt,bumpMap:tt,normalMap:ht,displacementMap:p&&at,emissiveMap:Tt,normalMapObjectSpace:ht&&v.normalMapType===Od,normalMapTangentSpace:ht&&v.normalMapType===Lu,metalnessMap:lt,roughnessMap:D,anisotropy:E,anisotropyMap:ut,clearcoat:H,clearcoatMap:xt,clearcoatNormalMap:qt,clearcoatRoughnessMap:ct,dispersion:J,iridescence:nt,iridescenceMap:Et,iridescenceThicknessMap:Nt,sheen:j,sheenColorMap:Bt,sheenRoughnessMap:At,specularMap:Yt,specularColorMap:Gt,specularIntensityMap:oe,transmission:wt,transmissionMap:V,thicknessMap:_t,gradientMap:$,opaque:v.transparent===!1&&v.blending===Cs&&v.alphaToCoverage===!1,alphaMap:st,alphaTest:bt,alphaHash:yt,combine:v.combine,mapUv:Ot&&x(v.map.channel),aoMapUv:B&&x(v.aoMap.channel),lightMapUv:gt&&x(v.lightMap.channel),bumpMapUv:tt&&x(v.bumpMap.channel),normalMapUv:ht&&x(v.normalMap.channel),displacementMapUv:at&&x(v.displacementMap.channel),emissiveMapUv:Tt&&x(v.emissiveMap.channel),metalnessMapUv:lt&&x(v.metalnessMap.channel),roughnessMapUv:D&&x(v.roughnessMap.channel),anisotropyMapUv:ut&&x(v.anisotropyMap.channel),clearcoatMapUv:xt&&x(v.clearcoatMap.channel),clearcoatNormalMapUv:qt&&x(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ct&&x(v.clearcoatRoughnessMap.channel),iridescenceMapUv:Et&&x(v.iridescenceMap.channel),iridescenceThicknessMapUv:Nt&&x(v.iridescenceThicknessMap.channel),sheenColorMapUv:Bt&&x(v.sheenColorMap.channel),sheenRoughnessMapUv:At&&x(v.sheenRoughnessMap.channel),specularMapUv:Yt&&x(v.specularMap.channel),specularColorMapUv:Gt&&x(v.specularColorMap.channel),specularIntensityMapUv:oe&&x(v.specularIntensityMap.channel),transmissionMapUv:V&&x(v.transmissionMap.channel),thicknessMapUv:_t&&x(v.thicknessMap.channel),alphaMapUv:st&&x(v.alphaMap.channel),vertexTangents:!!U.attributes.tangent&&(ht||E),vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!U.attributes.color&&U.attributes.color.itemSize===4,pointsUvs:C.isPoints===!0&&!!U.attributes.uv&&(Ot||st),fog:!!F,useFog:v.fog===!0,fogExp2:!!F&&F.isFogExp2,flatShading:v.flatShading===!0,sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:d,reverseDepthBuffer:vt,skinning:C.isSkinnedMesh===!0,morphTargets:U.morphAttributes.position!==void 0,morphNormals:U.morphAttributes.normal!==void 0,morphColors:U.morphAttributes.color!==void 0,morphTargetsCount:Q,morphTextureStride:St,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbes:_.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:v.dithering,shadowMapEnabled:n.shadowMap.enabled&&A.length>0,shadowMapType:n.shadowMap.type,toneMapping:me,decodeVideoTexture:Ot&&v.map.isVideoTexture===!0&&Zt.getTransfer(v.map.colorSpace)===ie,decodeVideoTextureEmissive:Tt&&v.emissiveMap.isVideoTexture===!0&&Zt.getTransfer(v.emissiveMap.colorSpace)===ie,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===on,flipSided:v.side===ge,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:kt&&v.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(kt&&v.extensions.multiDraw===!0||Ct)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return Pe.vertexUv1s=c.has(1),Pe.vertexUv2s=c.has(2),Pe.vertexUv3s=c.has(3),c.clear(),Pe}function h(v){let _=[];if(v.shaderID?_.push(v.shaderID):(_.push(v.customVertexShaderID),_.push(v.customFragmentShaderID)),v.defines!==void 0)for(let A in v.defines)_.push(A),_.push(v.defines[A]);return v.isRawShaderMaterial===!1&&(b(_,v),y(_,v),_.push(n.outputColorSpace)),_.push(v.customProgramCacheKey),_.join()}function b(v,_){v.push(_.precision),v.push(_.outputColorSpace),v.push(_.envMapMode),v.push(_.envMapCubeUVHeight),v.push(_.mapUv),v.push(_.alphaMapUv),v.push(_.lightMapUv),v.push(_.aoMapUv),v.push(_.bumpMapUv),v.push(_.normalMapUv),v.push(_.displacementMapUv),v.push(_.emissiveMapUv),v.push(_.metalnessMapUv),v.push(_.roughnessMapUv),v.push(_.anisotropyMapUv),v.push(_.clearcoatMapUv),v.push(_.clearcoatNormalMapUv),v.push(_.clearcoatRoughnessMapUv),v.push(_.iridescenceMapUv),v.push(_.iridescenceThicknessMapUv),v.push(_.sheenColorMapUv),v.push(_.sheenRoughnessMapUv),v.push(_.specularMapUv),v.push(_.specularColorMapUv),v.push(_.specularIntensityMapUv),v.push(_.transmissionMapUv),v.push(_.thicknessMapUv),v.push(_.combine),v.push(_.fogExp2),v.push(_.sizeAttenuation),v.push(_.morphTargetsCount),v.push(_.morphAttributeCount),v.push(_.numDirLights),v.push(_.numPointLights),v.push(_.numSpotLights),v.push(_.numSpotLightMaps),v.push(_.numHemiLights),v.push(_.numRectAreaLights),v.push(_.numDirLightShadows),v.push(_.numPointLightShadows),v.push(_.numSpotLightShadows),v.push(_.numSpotLightShadowsWithMaps),v.push(_.numLightProbes),v.push(_.shadowMapType),v.push(_.toneMapping),v.push(_.numClippingPlanes),v.push(_.numClipIntersection),v.push(_.depthPacking)}function y(v,_){a.disableAll(),_.supportsVertexTextures&&a.enable(0),_.instancing&&a.enable(1),_.instancingColor&&a.enable(2),_.instancingMorph&&a.enable(3),_.matcap&&a.enable(4),_.envMap&&a.enable(5),_.normalMapObjectSpace&&a.enable(6),_.normalMapTangentSpace&&a.enable(7),_.clearcoat&&a.enable(8),_.iridescence&&a.enable(9),_.alphaTest&&a.enable(10),_.vertexColors&&a.enable(11),_.vertexAlphas&&a.enable(12),_.vertexUv1s&&a.enable(13),_.vertexUv2s&&a.enable(14),_.vertexUv3s&&a.enable(15),_.vertexTangents&&a.enable(16),_.anisotropy&&a.enable(17),_.alphaHash&&a.enable(18),_.batching&&a.enable(19),_.dispersion&&a.enable(20),_.batchingColor&&a.enable(21),v.push(a.mask),a.disableAll(),_.fog&&a.enable(0),_.useFog&&a.enable(1),_.flatShading&&a.enable(2),_.logarithmicDepthBuffer&&a.enable(3),_.reverseDepthBuffer&&a.enable(4),_.skinning&&a.enable(5),_.morphTargets&&a.enable(6),_.morphNormals&&a.enable(7),_.morphColors&&a.enable(8),_.premultipliedAlpha&&a.enable(9),_.shadowMapEnabled&&a.enable(10),_.doubleSided&&a.enable(11),_.flipSided&&a.enable(12),_.useDepthPacking&&a.enable(13),_.dithering&&a.enable(14),_.transmission&&a.enable(15),_.sheen&&a.enable(16),_.opaque&&a.enable(17),_.pointsUvs&&a.enable(18),_.decodeVideoTexture&&a.enable(19),_.decodeVideoTextureEmissive&&a.enable(20),_.alphaToCoverage&&a.enable(21),v.push(a.mask)}function M(v){let _=g[v.type],A;if(_){let O=kn[_];A=wp.clone(O.uniforms)}else A=v.uniforms;return A}function I(v,_){let A;for(let O=0,C=u.length;O<C;O++){let F=u[O];if(F.cacheKey===_){A=F,++A.usedTimes;break}}return A===void 0&&(A=new D1(n,_,v,r),u.push(A)),A}function S(v){if(--v.usedTimes===0){let _=u.indexOf(v);u[_]=u[u.length-1],u.pop(),v.destroy()}}function R(v){l.remove(v)}function T(){l.dispose()}return{getParameters:f,getProgramCacheKey:h,getUniforms:M,acquireProgram:I,releaseProgram:S,releaseShaderCache:R,programs:u,dispose:T}}function N1(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,l){n.get(o)[a]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function F1(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function lu(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function cu(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function o(d,p,m,g,x,f){let h=n[t];return h===void 0?(h={id:d.id,object:d,geometry:p,material:m,groupOrder:g,renderOrder:d.renderOrder,z:x,group:f},n[t]=h):(h.id=d.id,h.object=d,h.geometry=p,h.material=m,h.groupOrder=g,h.renderOrder=d.renderOrder,h.z=x,h.group=f),t++,h}function a(d,p,m,g,x,f){let h=o(d,p,m,g,x,f);m.transmission>0?i.push(h):m.transparent===!0?s.push(h):e.push(h)}function l(d,p,m,g,x,f){let h=o(d,p,m,g,x,f);m.transmission>0?i.unshift(h):m.transparent===!0?s.unshift(h):e.unshift(h)}function c(d,p){e.length>1&&e.sort(d||F1),i.length>1&&i.sort(p||lu),s.length>1&&s.sort(p||lu)}function u(){for(let d=t,p=n.length;d<p;d++){let m=n[d];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:a,unshift:l,finish:u,sort:c}}function O1(){let n=new WeakMap;function t(i,s){let r=n.get(i),o;return r===void 0?(o=new cu,n.set(i,[o])):s>=r.length?(o=new cu,r.push(o)):o=r[s],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function B1(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new z,color:new Ft};break;case"SpotLight":e={position:new z,direction:new z,color:new Ft,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new z,color:new Ft,distance:0,decay:0};break;case"HemisphereLight":e={direction:new z,skyColor:new Ft,groundColor:new Ft};break;case"RectAreaLight":e={color:new Ft,position:new z,halfWidth:new z,halfHeight:new z};break}return n[t.id]=e,e}}}function z1(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new dt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new dt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new dt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var k1=0;function V1(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function H1(n){let t=new B1,e=z1(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new z);let s=new z,r=new jt,o=new jt;function a(c){let u=0,d=0,p=0;for(let v=0;v<9;v++)i.probe[v].set(0,0,0);let m=0,g=0,x=0,f=0,h=0,b=0,y=0,M=0,I=0,S=0,R=0;c.sort(V1);for(let v=0,_=c.length;v<_;v++){let A=c[v],O=A.color,C=A.intensity,F=A.distance,U=A.shadow&&A.shadow.map?A.shadow.map.texture:null;if(A.isAmbientLight)u+=O.r*C,d+=O.g*C,p+=O.b*C;else if(A.isLightProbe){for(let w=0;w<9;w++)i.probe[w].addScaledVector(A.sh.coefficients[w],C);R++}else if(A.isDirectionalLight){let w=t.get(A);if(w.color.copy(A.color).multiplyScalar(A.intensity),A.castShadow){let N=A.shadow,L=e.get(A);L.shadowIntensity=N.intensity,L.shadowBias=N.bias,L.shadowNormalBias=N.normalBias,L.shadowRadius=N.radius,L.shadowMapSize=N.mapSize,i.directionalShadow[m]=L,i.directionalShadowMap[m]=U,i.directionalShadowMatrix[m]=A.shadow.matrix,b++}i.directional[m]=w,m++}else if(A.isSpotLight){let w=t.get(A);w.position.setFromMatrixPosition(A.matrixWorld),w.color.copy(O).multiplyScalar(C),w.distance=F,w.coneCos=Math.cos(A.angle),w.penumbraCos=Math.cos(A.angle*(1-A.penumbra)),w.decay=A.decay,i.spot[x]=w;let N=A.shadow;if(A.map&&(i.spotLightMap[I]=A.map,I++,N.updateMatrices(A),A.castShadow&&S++),i.spotLightMatrix[x]=N.matrix,A.castShadow){let L=e.get(A);L.shadowIntensity=N.intensity,L.shadowBias=N.bias,L.shadowNormalBias=N.normalBias,L.shadowRadius=N.radius,L.shadowMapSize=N.mapSize,i.spotShadow[x]=L,i.spotShadowMap[x]=U,M++}x++}else if(A.isRectAreaLight){let w=t.get(A);w.color.copy(O).multiplyScalar(C),w.halfWidth.set(A.width*.5,0,0),w.halfHeight.set(0,A.height*.5,0),i.rectArea[f]=w,f++}else if(A.isPointLight){let w=t.get(A);if(w.color.copy(A.color).multiplyScalar(A.intensity),w.distance=A.distance,w.decay=A.decay,A.castShadow){let N=A.shadow,L=e.get(A);L.shadowIntensity=N.intensity,L.shadowBias=N.bias,L.shadowNormalBias=N.normalBias,L.shadowRadius=N.radius,L.shadowMapSize=N.mapSize,L.shadowCameraNear=N.camera.near,L.shadowCameraFar=N.camera.far,i.pointShadow[g]=L,i.pointShadowMap[g]=U,i.pointShadowMatrix[g]=A.shadow.matrix,y++}i.point[g]=w,g++}else if(A.isHemisphereLight){let w=t.get(A);w.skyColor.copy(A.color).multiplyScalar(C),w.groundColor.copy(A.groundColor).multiplyScalar(C),i.hemi[h]=w,h++}}f>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=pt.LTC_FLOAT_1,i.rectAreaLTC2=pt.LTC_FLOAT_2):(i.rectAreaLTC1=pt.LTC_HALF_1,i.rectAreaLTC2=pt.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=d,i.ambient[2]=p;let T=i.hash;(T.directionalLength!==m||T.pointLength!==g||T.spotLength!==x||T.rectAreaLength!==f||T.hemiLength!==h||T.numDirectionalShadows!==b||T.numPointShadows!==y||T.numSpotShadows!==M||T.numSpotMaps!==I||T.numLightProbes!==R)&&(i.directional.length=m,i.spot.length=x,i.rectArea.length=f,i.point.length=g,i.hemi.length=h,i.directionalShadow.length=b,i.directionalShadowMap.length=b,i.pointShadow.length=y,i.pointShadowMap.length=y,i.spotShadow.length=M,i.spotShadowMap.length=M,i.directionalShadowMatrix.length=b,i.pointShadowMatrix.length=y,i.spotLightMatrix.length=M+I-S,i.spotLightMap.length=I,i.numSpotLightShadowsWithMaps=S,i.numLightProbes=R,T.directionalLength=m,T.pointLength=g,T.spotLength=x,T.rectAreaLength=f,T.hemiLength=h,T.numDirectionalShadows=b,T.numPointShadows=y,T.numSpotShadows=M,T.numSpotMaps=I,T.numLightProbes=R,i.version=k1++)}function l(c,u){let d=0,p=0,m=0,g=0,x=0,f=u.matrixWorldInverse;for(let h=0,b=c.length;h<b;h++){let y=c[h];if(y.isDirectionalLight){let M=i.directional[d];M.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(f),d++}else if(y.isSpotLight){let M=i.spot[m];M.position.setFromMatrixPosition(y.matrixWorld),M.position.applyMatrix4(f),M.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(f),m++}else if(y.isRectAreaLight){let M=i.rectArea[g];M.position.setFromMatrixPosition(y.matrixWorld),M.position.applyMatrix4(f),o.identity(),r.copy(y.matrixWorld),r.premultiply(f),o.extractRotation(r),M.halfWidth.set(y.width*.5,0,0),M.halfHeight.set(0,y.height*.5,0),M.halfWidth.applyMatrix4(o),M.halfHeight.applyMatrix4(o),g++}else if(y.isPointLight){let M=i.point[p];M.position.setFromMatrixPosition(y.matrixWorld),M.position.applyMatrix4(f),p++}else if(y.isHemisphereLight){let M=i.hemi[x];M.direction.setFromMatrixPosition(y.matrixWorld),M.direction.transformDirection(f),x++}}}return{setup:a,setupView:l,state:i}}function hu(n){let t=new H1(n),e=[],i=[];function s(u){c.camera=u,e.length=0,i.length=0}function r(u){e.push(u)}function o(u){i.push(u)}function a(){t.setup(e)}function l(u){t.setupView(e,u)}let c={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function G1(n){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new hu(n),t.set(s,[a])):r>=o.length?(a=new hu(n),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:e,dispose:i}}var Xl=class extends qi{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Nd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},ql=class extends qi{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},W1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,X1=`uniform sampler2D shadow_pass;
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
}`;function q1(n,t,e){let i=new Sr,s=new dt,r=new dt,o=new se,a=new Xl({depthPacking:Fd}),l=new ql,c={},u=e.maxTextureSize,d={[Mi]:ge,[ge]:Mi,[on]:on},p=new $e({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new dt},radius:{value:4}},vertexShader:W1,fragmentShader:X1}),m=p.clone();m.defines.HORIZONTAL_PASS=1;let g=new Je;g.setAttribute("position",new cn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Xt(g,p),f=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Mu;let h=this.type;this.render=function(S,R,T){if(f.enabled===!1||f.autoUpdate===!1&&f.needsUpdate===!1||S.length===0)return;let v=n.getRenderTarget(),_=n.getActiveCubeFace(),A=n.getActiveMipmapLevel(),O=n.state;O.setBlending(vi),O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);let C=h!==ti&&this.type===ti,F=h===ti&&this.type!==ti;for(let U=0,w=S.length;U<w;U++){let N=S[U],L=N.shadow;if(L===void 0){console.warn("THREE.WebGLShadowMap:",N,"has no shadow.");continue}if(L.autoUpdate===!1&&L.needsUpdate===!1)continue;s.copy(L.mapSize);let k=L.getFrameExtents();if(s.multiply(k),r.copy(L.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/k.x),s.x=r.x*k.x,L.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/k.y),s.y=r.y*k.y,L.mapSize.y=r.y)),L.map===null||C===!0||F===!0){let Q=this.type!==ti?{minFilter:ln,magFilter:ln}:{};L.map!==null&&L.map.dispose(),L.map=new hn(s.x,s.y,Q),L.map.texture.name=N.name+".shadowMap",L.camera.updateProjectionMatrix()}n.setRenderTarget(L.map),n.clear();let X=L.getViewportCount();for(let Q=0;Q<X;Q++){let St=L.getViewport(Q);o.set(r.x*St.x,r.y*St.y,r.x*St.z,r.y*St.w),O.viewport(o),L.updateMatrices(N,Q),i=L.getFrustum(),M(R,T,L.camera,N,this.type)}L.isPointLightShadow!==!0&&this.type===ti&&b(L,T),L.needsUpdate=!1}h=this.type,f.needsUpdate=!1,n.setRenderTarget(v,_,A)};function b(S,R){let T=t.update(x);p.defines.VSM_SAMPLES!==S.blurSamples&&(p.defines.VSM_SAMPLES=S.blurSamples,m.defines.VSM_SAMPLES=S.blurSamples,p.needsUpdate=!0,m.needsUpdate=!0),S.mapPass===null&&(S.mapPass=new hn(s.x,s.y)),p.uniforms.shadow_pass.value=S.map.texture,p.uniforms.resolution.value=S.mapSize,p.uniforms.radius.value=S.radius,n.setRenderTarget(S.mapPass),n.clear(),n.renderBufferDirect(R,null,T,p,x,null),m.uniforms.shadow_pass.value=S.mapPass.texture,m.uniforms.resolution.value=S.mapSize,m.uniforms.radius.value=S.radius,n.setRenderTarget(S.map),n.clear(),n.renderBufferDirect(R,null,T,m,x,null)}function y(S,R,T,v){let _=null,A=T.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(A!==void 0)_=A;else if(_=T.isPointLight===!0?l:a,n.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0){let O=_.uuid,C=R.uuid,F=c[O];F===void 0&&(F={},c[O]=F);let U=F[C];U===void 0&&(U=_.clone(),F[C]=U,R.addEventListener("dispose",I)),_=U}if(_.visible=R.visible,_.wireframe=R.wireframe,v===ti?_.side=R.shadowSide!==null?R.shadowSide:R.side:_.side=R.shadowSide!==null?R.shadowSide:d[R.side],_.alphaMap=R.alphaMap,_.alphaTest=R.alphaTest,_.map=R.map,_.clipShadows=R.clipShadows,_.clippingPlanes=R.clippingPlanes,_.clipIntersection=R.clipIntersection,_.displacementMap=R.displacementMap,_.displacementScale=R.displacementScale,_.displacementBias=R.displacementBias,_.wireframeLinewidth=R.wireframeLinewidth,_.linewidth=R.linewidth,T.isPointLight===!0&&_.isMeshDistanceMaterial===!0){let O=n.properties.get(_);O.light=T}return _}function M(S,R,T,v,_){if(S.visible===!1)return;if(S.layers.test(R.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&_===ti)&&(!S.frustumCulled||i.intersectsObject(S))){S.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,S.matrixWorld);let C=t.update(S),F=S.material;if(Array.isArray(F)){let U=C.groups;for(let w=0,N=U.length;w<N;w++){let L=U[w],k=F[L.materialIndex];if(k&&k.visible){let X=y(S,k,v,_);S.onBeforeShadow(n,S,R,T,C,X,L),n.renderBufferDirect(T,null,C,X,S,L),S.onAfterShadow(n,S,R,T,C,X,L)}}}else if(F.visible){let U=y(S,F,v,_);S.onBeforeShadow(n,S,R,T,C,U,null),n.renderBufferDirect(T,null,C,U,S,null),S.onAfterShadow(n,S,R,T,C,U,null)}}let O=S.children;for(let C=0,F=O.length;C<F;C++)M(O[C],R,T,v,_)}function I(S){S.target.removeEventListener("dispose",I);for(let T in c){let v=c[T],_=S.target.uuid;_ in v&&(v[_].dispose(),delete v[_])}}}var Y1={[ja]:Ka,[Qa]:nl,[tl]:il,[Ds]:el,[Ka]:ja,[nl]:Qa,[il]:tl,[el]:Ds};function Z1(n,t){function e(){let V=!1,_t=new se,$=null,st=new se(0,0,0,0);return{setMask:function(bt){$!==bt&&!V&&(n.colorMask(bt,bt,bt,bt),$=bt)},setLocked:function(bt){V=bt},setClear:function(bt,yt,kt,me,Pe){Pe===!0&&(bt*=me,yt*=me,kt*=me),_t.set(bt,yt,kt,me),st.equals(_t)===!1&&(n.clearColor(bt,yt,kt,me),st.copy(_t))},reset:function(){V=!1,$=null,st.set(-1,0,0,0)}}}function i(){let V=!1,_t=!1,$=null,st=null,bt=null;return{setReversed:function(yt){if(_t!==yt){let kt=t.get("EXT_clip_control");_t?kt.clipControlEXT(kt.LOWER_LEFT_EXT,kt.ZERO_TO_ONE_EXT):kt.clipControlEXT(kt.LOWER_LEFT_EXT,kt.NEGATIVE_ONE_TO_ONE_EXT);let me=bt;bt=null,this.setClear(me)}_t=yt},getReversed:function(){return _t},setTest:function(yt){yt?ot(n.DEPTH_TEST):vt(n.DEPTH_TEST)},setMask:function(yt){$!==yt&&!V&&(n.depthMask(yt),$=yt)},setFunc:function(yt){if(_t&&(yt=Y1[yt]),st!==yt){switch(yt){case ja:n.depthFunc(n.NEVER);break;case Ka:n.depthFunc(n.ALWAYS);break;case Qa:n.depthFunc(n.LESS);break;case Ds:n.depthFunc(n.LEQUAL);break;case tl:n.depthFunc(n.EQUAL);break;case el:n.depthFunc(n.GEQUAL);break;case nl:n.depthFunc(n.GREATER);break;case il:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}st=yt}},setLocked:function(yt){V=yt},setClear:function(yt){bt!==yt&&(_t&&(yt=1-yt),n.clearDepth(yt),bt=yt)},reset:function(){V=!1,$=null,st=null,bt=null,_t=!1}}}function s(){let V=!1,_t=null,$=null,st=null,bt=null,yt=null,kt=null,me=null,Pe=null;return{setTest:function(ee){V||(ee?ot(n.STENCIL_TEST):vt(n.STENCIL_TEST))},setMask:function(ee){_t!==ee&&!V&&(n.stencilMask(ee),_t=ee)},setFunc:function(ee,An,Yn){($!==ee||st!==An||bt!==Yn)&&(n.stencilFunc(ee,An,Yn),$=ee,st=An,bt=Yn)},setOp:function(ee,An,Yn){(yt!==ee||kt!==An||me!==Yn)&&(n.stencilOp(ee,An,Yn),yt=ee,kt=An,me=Yn)},setLocked:function(ee){V=ee},setClear:function(ee){Pe!==ee&&(n.clearStencil(ee),Pe=ee)},reset:function(){V=!1,_t=null,$=null,st=null,bt=null,yt=null,kt=null,me=null,Pe=null}}}let r=new e,o=new i,a=new s,l=new WeakMap,c=new WeakMap,u={},d={},p=new WeakMap,m=[],g=null,x=!1,f=null,h=null,b=null,y=null,M=null,I=null,S=null,R=new Ft(0,0,0),T=0,v=!1,_=null,A=null,O=null,C=null,F=null,U=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),w=!1,N=0,L=n.getParameter(n.VERSION);L.indexOf("WebGL")!==-1?(N=parseFloat(/^WebGL (\d)/.exec(L)[1]),w=N>=1):L.indexOf("OpenGL ES")!==-1&&(N=parseFloat(/^OpenGL ES (\d)/.exec(L)[1]),w=N>=2);let k=null,X={},Q=n.getParameter(n.SCISSOR_BOX),St=n.getParameter(n.VIEWPORT),Dt=new se().fromArray(Q),Z=new se().fromArray(St);function it(V,_t,$,st){let bt=new Uint8Array(4),yt=n.createTexture();n.bindTexture(V,yt),n.texParameteri(V,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(V,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let kt=0;kt<$;kt++)V===n.TEXTURE_3D||V===n.TEXTURE_2D_ARRAY?n.texImage3D(_t,0,n.RGBA,1,1,st,0,n.RGBA,n.UNSIGNED_BYTE,bt):n.texImage2D(_t+kt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,bt);return yt}let mt={};mt[n.TEXTURE_2D]=it(n.TEXTURE_2D,n.TEXTURE_2D,1),mt[n.TEXTURE_CUBE_MAP]=it(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),mt[n.TEXTURE_2D_ARRAY]=it(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),mt[n.TEXTURE_3D]=it(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ot(n.DEPTH_TEST),o.setFunc(Ds),tt(!1),ht(fh),ot(n.CULL_FACE),B(vi);function ot(V){u[V]!==!0&&(n.enable(V),u[V]=!0)}function vt(V){u[V]!==!1&&(n.disable(V),u[V]=!1)}function Ut(V,_t){return d[V]!==_t?(n.bindFramebuffer(V,_t),d[V]=_t,V===n.DRAW_FRAMEBUFFER&&(d[n.FRAMEBUFFER]=_t),V===n.FRAMEBUFFER&&(d[n.DRAW_FRAMEBUFFER]=_t),!0):!1}function Ct(V,_t){let $=m,st=!1;if(V){$=p.get(_t),$===void 0&&($=[],p.set(_t,$));let bt=V.textures;if($.length!==bt.length||$[0]!==n.COLOR_ATTACHMENT0){for(let yt=0,kt=bt.length;yt<kt;yt++)$[yt]=n.COLOR_ATTACHMENT0+yt;$.length=bt.length,st=!0}}else $[0]!==n.BACK&&($[0]=n.BACK,st=!0);st&&n.drawBuffers($)}function Ot(V){return g!==V?(n.useProgram(V),g=V,!0):!1}let K={[Vi]:n.FUNC_ADD,[ld]:n.FUNC_SUBTRACT,[cd]:n.FUNC_REVERSE_SUBTRACT};K[hd]=n.MIN,K[ud]=n.MAX;let et={[fd]:n.ZERO,[dd]:n.ONE,[pd]:n.SRC_COLOR,[Ja]:n.SRC_ALPHA,[yd]:n.SRC_ALPHA_SATURATE,[_d]:n.DST_COLOR,[gd]:n.DST_ALPHA,[md]:n.ONE_MINUS_SRC_COLOR,[$a]:n.ONE_MINUS_SRC_ALPHA,[vd]:n.ONE_MINUS_DST_COLOR,[xd]:n.ONE_MINUS_DST_ALPHA,[Md]:n.CONSTANT_COLOR,[bd]:n.ONE_MINUS_CONSTANT_COLOR,[Sd]:n.CONSTANT_ALPHA,[wd]:n.ONE_MINUS_CONSTANT_ALPHA};function B(V,_t,$,st,bt,yt,kt,me,Pe,ee){if(V===vi){x===!0&&(vt(n.BLEND),x=!1);return}if(x===!1&&(ot(n.BLEND),x=!0),V!==ad){if(V!==f||ee!==v){if((h!==Vi||M!==Vi)&&(n.blendEquation(n.FUNC_ADD),h=Vi,M=Vi),ee)switch(V){case Cs:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case bo:n.blendFunc(n.ONE,n.ONE);break;case dh:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case ph:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",V);break}else switch(V){case Cs:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case bo:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case dh:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case ph:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",V);break}b=null,y=null,I=null,S=null,R.set(0,0,0),T=0,f=V,v=ee}return}bt=bt||_t,yt=yt||$,kt=kt||st,(_t!==h||bt!==M)&&(n.blendEquationSeparate(K[_t],K[bt]),h=_t,M=bt),($!==b||st!==y||yt!==I||kt!==S)&&(n.blendFuncSeparate(et[$],et[st],et[yt],et[kt]),b=$,y=st,I=yt,S=kt),(me.equals(R)===!1||Pe!==T)&&(n.blendColor(me.r,me.g,me.b,Pe),R.copy(me),T=Pe),f=V,v=!1}function gt(V,_t){V.side===on?vt(n.CULL_FACE):ot(n.CULL_FACE);let $=V.side===ge;_t&&($=!$),tt($),V.blending===Cs&&V.transparent===!1?B(vi):B(V.blending,V.blendEquation,V.blendSrc,V.blendDst,V.blendEquationAlpha,V.blendSrcAlpha,V.blendDstAlpha,V.blendColor,V.blendAlpha,V.premultipliedAlpha),o.setFunc(V.depthFunc),o.setTest(V.depthTest),o.setMask(V.depthWrite),r.setMask(V.colorWrite);let st=V.stencilWrite;a.setTest(st),st&&(a.setMask(V.stencilWriteMask),a.setFunc(V.stencilFunc,V.stencilRef,V.stencilFuncMask),a.setOp(V.stencilFail,V.stencilZFail,V.stencilZPass)),Tt(V.polygonOffset,V.polygonOffsetFactor,V.polygonOffsetUnits),V.alphaToCoverage===!0?ot(n.SAMPLE_ALPHA_TO_COVERAGE):vt(n.SAMPLE_ALPHA_TO_COVERAGE)}function tt(V){_!==V&&(V?n.frontFace(n.CW):n.frontFace(n.CCW),_=V)}function ht(V){V!==rd?(ot(n.CULL_FACE),V!==A&&(V===fh?n.cullFace(n.BACK):V===od?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):vt(n.CULL_FACE),A=V}function at(V){V!==O&&(w&&n.lineWidth(V),O=V)}function Tt(V,_t,$){V?(ot(n.POLYGON_OFFSET_FILL),(C!==_t||F!==$)&&(n.polygonOffset(_t,$),C=_t,F=$)):vt(n.POLYGON_OFFSET_FILL)}function lt(V){V?ot(n.SCISSOR_TEST):vt(n.SCISSOR_TEST)}function D(V){V===void 0&&(V=n.TEXTURE0+U-1),k!==V&&(n.activeTexture(V),k=V)}function E(V,_t,$){$===void 0&&(k===null?$=n.TEXTURE0+U-1:$=k);let st=X[$];st===void 0&&(st={type:void 0,texture:void 0},X[$]=st),(st.type!==V||st.texture!==_t)&&(k!==$&&(n.activeTexture($),k=$),n.bindTexture(V,_t||mt[V]),st.type=V,st.texture=_t)}function H(){let V=X[k];V!==void 0&&V.type!==void 0&&(n.bindTexture(V.type,null),V.type=void 0,V.texture=void 0)}function J(){try{n.compressedTexImage2D.apply(n,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function nt(){try{n.compressedTexImage3D.apply(n,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function j(){try{n.texSubImage2D.apply(n,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function wt(){try{n.texSubImage3D.apply(n,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function ut(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function xt(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function qt(){try{n.texStorage2D.apply(n,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function ct(){try{n.texStorage3D.apply(n,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Et(){try{n.texImage2D.apply(n,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Nt(){try{n.texImage3D.apply(n,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Bt(V){Dt.equals(V)===!1&&(n.scissor(V.x,V.y,V.z,V.w),Dt.copy(V))}function At(V){Z.equals(V)===!1&&(n.viewport(V.x,V.y,V.z,V.w),Z.copy(V))}function Yt(V,_t){let $=c.get(_t);$===void 0&&($=new WeakMap,c.set(_t,$));let st=$.get(V);st===void 0&&(st=n.getUniformBlockIndex(_t,V.name),$.set(V,st))}function Gt(V,_t){let st=c.get(_t).get(V);l.get(_t)!==st&&(n.uniformBlockBinding(_t,st,V.__bindingPointIndex),l.set(_t,st))}function oe(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),u={},k=null,X={},d={},p=new WeakMap,m=[],g=null,x=!1,f=null,h=null,b=null,y=null,M=null,I=null,S=null,R=new Ft(0,0,0),T=0,v=!1,_=null,A=null,O=null,C=null,F=null,Dt.set(0,0,n.canvas.width,n.canvas.height),Z.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ot,disable:vt,bindFramebuffer:Ut,drawBuffers:Ct,useProgram:Ot,setBlending:B,setMaterial:gt,setFlipSided:tt,setCullFace:ht,setLineWidth:at,setPolygonOffset:Tt,setScissorTest:lt,activeTexture:D,bindTexture:E,unbindTexture:H,compressedTexImage2D:J,compressedTexImage3D:nt,texImage2D:Et,texImage3D:Nt,updateUBOMapping:Yt,uniformBlockBinding:Gt,texStorage2D:qt,texStorage3D:ct,texSubImage2D:j,texSubImage3D:wt,compressedTexSubImage2D:ut,compressedTexSubImage3D:xt,scissor:Bt,viewport:At,reset:oe}}function uu(n,t,e,i){let s=J1(i);switch(e){case Au:return n*t;case Ru:return n*t;case Iu:return n*t*2;case Pr:return n*t/s.components*s.byteLength;case yc:return n*t/s.components*s.byteLength;case Pu:return n*t*2/s.components*s.byteLength;case Mc:return n*t*2/s.components*s.byteLength;case Cu:return n*t*3/s.components*s.byteLength;case an:return n*t*4/s.components*s.byteLength;case bc:return n*t*4/s.components*s.byteLength;case xo:case _o:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case vo:case yo:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case al:case cl:return Math.max(n,16)*Math.max(t,8)/4;case ol:case ll:return Math.max(n,8)*Math.max(t,8)/2;case hl:case ul:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case fl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case dl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case pl:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case ml:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case gl:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case xl:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case _l:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case vl:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case yl:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case Ml:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case bl:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case Sl:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case wl:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case Tl:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case El:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case Mo:case Al:case Cl:return Math.ceil(n/4)*Math.ceil(t/4)*16;case Du:case Rl:return Math.ceil(n/4)*Math.ceil(t/4)*8;case Il:case Pl:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function J1(n){switch(n){case Dn:case wu:return{byteLength:1,components:1};case br:case Tu:case ji:return{byteLength:2,components:1};case _c:case vc:return{byteLength:2,components:4};case Xi:case xc:case Mn:return{byteLength:4,components:1};case Eu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}function $1(n,t,e,i,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new dt,u=new WeakMap,d,p=new WeakMap,m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(D,E){return m?new OffscreenCanvas(D,E):To("canvas")}function x(D,E,H){let J=1,nt=lt(D);if((nt.width>H||nt.height>H)&&(J=H/Math.max(nt.width,nt.height)),J<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){let j=Math.floor(J*nt.width),wt=Math.floor(J*nt.height);d===void 0&&(d=g(j,wt));let ut=E?g(j,wt):d;return ut.width=j,ut.height=wt,ut.getContext("2d").drawImage(D,0,0,j,wt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+nt.width+"x"+nt.height+") to ("+j+"x"+wt+")."),ut}else return"data"in D&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+nt.width+"x"+nt.height+")."),D;return D}function f(D){return D.generateMipmaps}function h(D){n.generateMipmap(D)}function b(D){return D.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?n.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function y(D,E,H,J,nt=!1){if(D!==null){if(n[D]!==void 0)return n[D];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let j=E;if(E===n.RED&&(H===n.FLOAT&&(j=n.R32F),H===n.HALF_FLOAT&&(j=n.R16F),H===n.UNSIGNED_BYTE&&(j=n.R8)),E===n.RED_INTEGER&&(H===n.UNSIGNED_BYTE&&(j=n.R8UI),H===n.UNSIGNED_SHORT&&(j=n.R16UI),H===n.UNSIGNED_INT&&(j=n.R32UI),H===n.BYTE&&(j=n.R8I),H===n.SHORT&&(j=n.R16I),H===n.INT&&(j=n.R32I)),E===n.RG&&(H===n.FLOAT&&(j=n.RG32F),H===n.HALF_FLOAT&&(j=n.RG16F),H===n.UNSIGNED_BYTE&&(j=n.RG8)),E===n.RG_INTEGER&&(H===n.UNSIGNED_BYTE&&(j=n.RG8UI),H===n.UNSIGNED_SHORT&&(j=n.RG16UI),H===n.UNSIGNED_INT&&(j=n.RG32UI),H===n.BYTE&&(j=n.RG8I),H===n.SHORT&&(j=n.RG16I),H===n.INT&&(j=n.RG32I)),E===n.RGB_INTEGER&&(H===n.UNSIGNED_BYTE&&(j=n.RGB8UI),H===n.UNSIGNED_SHORT&&(j=n.RGB16UI),H===n.UNSIGNED_INT&&(j=n.RGB32UI),H===n.BYTE&&(j=n.RGB8I),H===n.SHORT&&(j=n.RGB16I),H===n.INT&&(j=n.RGB32I)),E===n.RGBA_INTEGER&&(H===n.UNSIGNED_BYTE&&(j=n.RGBA8UI),H===n.UNSIGNED_SHORT&&(j=n.RGBA16UI),H===n.UNSIGNED_INT&&(j=n.RGBA32UI),H===n.BYTE&&(j=n.RGBA8I),H===n.SHORT&&(j=n.RGBA16I),H===n.INT&&(j=n.RGBA32I)),E===n.RGB&&H===n.UNSIGNED_INT_5_9_9_9_REV&&(j=n.RGB9_E5),E===n.RGBA){let wt=nt?Jo:Zt.getTransfer(J);H===n.FLOAT&&(j=n.RGBA32F),H===n.HALF_FLOAT&&(j=n.RGBA16F),H===n.UNSIGNED_BYTE&&(j=wt===ie?n.SRGB8_ALPHA8:n.RGBA8),H===n.UNSIGNED_SHORT_4_4_4_4&&(j=n.RGBA4),H===n.UNSIGNED_SHORT_5_5_5_1&&(j=n.RGB5_A1)}return(j===n.R16F||j===n.R32F||j===n.RG16F||j===n.RG32F||j===n.RGBA16F||j===n.RGBA32F)&&t.get("EXT_color_buffer_float"),j}function M(D,E){let H;return D?E===null||E===Xi||E===Ns?H=n.DEPTH24_STENCIL8:E===Mn?H=n.DEPTH32F_STENCIL8:E===br&&(H=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===Xi||E===Ns?H=n.DEPTH_COMPONENT24:E===Mn?H=n.DEPTH_COMPONENT32F:E===br&&(H=n.DEPTH_COMPONENT16),H}function I(D,E){return f(D)===!0||D.isFramebufferTexture&&D.minFilter!==ln&&D.minFilter!==Ye?Math.log2(Math.max(E.width,E.height))+1:D.mipmaps!==void 0&&D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?E.mipmaps.length:1}function S(D){let E=D.target;E.removeEventListener("dispose",S),T(E),E.isVideoTexture&&u.delete(E)}function R(D){let E=D.target;E.removeEventListener("dispose",R),_(E)}function T(D){let E=i.get(D);if(E.__webglInit===void 0)return;let H=D.source,J=p.get(H);if(J){let nt=J[E.__cacheKey];nt.usedTimes--,nt.usedTimes===0&&v(D),Object.keys(J).length===0&&p.delete(H)}i.remove(D)}function v(D){let E=i.get(D);n.deleteTexture(E.__webglTexture);let H=D.source,J=p.get(H);delete J[E.__cacheKey],o.memory.textures--}function _(D){let E=i.get(D);if(D.depthTexture&&(D.depthTexture.dispose(),i.remove(D.depthTexture)),D.isWebGLCubeRenderTarget)for(let J=0;J<6;J++){if(Array.isArray(E.__webglFramebuffer[J]))for(let nt=0;nt<E.__webglFramebuffer[J].length;nt++)n.deleteFramebuffer(E.__webglFramebuffer[J][nt]);else n.deleteFramebuffer(E.__webglFramebuffer[J]);E.__webglDepthbuffer&&n.deleteRenderbuffer(E.__webglDepthbuffer[J])}else{if(Array.isArray(E.__webglFramebuffer))for(let J=0;J<E.__webglFramebuffer.length;J++)n.deleteFramebuffer(E.__webglFramebuffer[J]);else n.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&n.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&n.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let J=0;J<E.__webglColorRenderbuffer.length;J++)E.__webglColorRenderbuffer[J]&&n.deleteRenderbuffer(E.__webglColorRenderbuffer[J]);E.__webglDepthRenderbuffer&&n.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let H=D.textures;for(let J=0,nt=H.length;J<nt;J++){let j=i.get(H[J]);j.__webglTexture&&(n.deleteTexture(j.__webglTexture),o.memory.textures--),i.remove(H[J])}i.remove(D)}let A=0;function O(){A=0}function C(){let D=A;return D>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+D+" texture units while this GPU supports only "+s.maxTextures),A+=1,D}function F(D){let E=[];return E.push(D.wrapS),E.push(D.wrapT),E.push(D.wrapR||0),E.push(D.magFilter),E.push(D.minFilter),E.push(D.anisotropy),E.push(D.internalFormat),E.push(D.format),E.push(D.type),E.push(D.generateMipmaps),E.push(D.premultiplyAlpha),E.push(D.flipY),E.push(D.unpackAlignment),E.push(D.colorSpace),E.join()}function U(D,E){let H=i.get(D);if(D.isVideoTexture&&at(D),D.isRenderTargetTexture===!1&&D.version>0&&H.__version!==D.version){let J=D.image;if(J===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(J.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Z(H,D,E);return}}e.bindTexture(n.TEXTURE_2D,H.__webglTexture,n.TEXTURE0+E)}function w(D,E){let H=i.get(D);if(D.version>0&&H.__version!==D.version){Z(H,D,E);return}e.bindTexture(n.TEXTURE_2D_ARRAY,H.__webglTexture,n.TEXTURE0+E)}function N(D,E){let H=i.get(D);if(D.version>0&&H.__version!==D.version){Z(H,D,E);return}e.bindTexture(n.TEXTURE_3D,H.__webglTexture,n.TEXTURE0+E)}function L(D,E){let H=i.get(D);if(D.version>0&&H.__version!==D.version){it(H,D,E);return}e.bindTexture(n.TEXTURE_CUBE_MAP,H.__webglTexture,n.TEXTURE0+E)}let k={[Mr]:n.REPEAT,[Wi]:n.CLAMP_TO_EDGE,[rl]:n.MIRRORED_REPEAT},X={[ln]:n.NEAREST,[Ud]:n.NEAREST_MIPMAP_NEAREST,[Wr]:n.NEAREST_MIPMAP_LINEAR,[Ye]:n.LINEAR,[ga]:n.LINEAR_MIPMAP_NEAREST,[ni]:n.LINEAR_MIPMAP_LINEAR},Q={[Bd]:n.NEVER,[Wd]:n.ALWAYS,[zd]:n.LESS,[Uu]:n.LEQUAL,[kd]:n.EQUAL,[Gd]:n.GEQUAL,[Vd]:n.GREATER,[Hd]:n.NOTEQUAL};function St(D,E){if(E.type===Mn&&t.has("OES_texture_float_linear")===!1&&(E.magFilter===Ye||E.magFilter===ga||E.magFilter===Wr||E.magFilter===ni||E.minFilter===Ye||E.minFilter===ga||E.minFilter===Wr||E.minFilter===ni)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(D,n.TEXTURE_WRAP_S,k[E.wrapS]),n.texParameteri(D,n.TEXTURE_WRAP_T,k[E.wrapT]),(D===n.TEXTURE_3D||D===n.TEXTURE_2D_ARRAY)&&n.texParameteri(D,n.TEXTURE_WRAP_R,k[E.wrapR]),n.texParameteri(D,n.TEXTURE_MAG_FILTER,X[E.magFilter]),n.texParameteri(D,n.TEXTURE_MIN_FILTER,X[E.minFilter]),E.compareFunction&&(n.texParameteri(D,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(D,n.TEXTURE_COMPARE_FUNC,Q[E.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===ln||E.minFilter!==Wr&&E.minFilter!==ni||E.type===Mn&&t.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||i.get(E).__currentAnisotropy){let H=t.get("EXT_texture_filter_anisotropic");n.texParameterf(D,H.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,s.getMaxAnisotropy())),i.get(E).__currentAnisotropy=E.anisotropy}}}function Dt(D,E){let H=!1;D.__webglInit===void 0&&(D.__webglInit=!0,E.addEventListener("dispose",S));let J=E.source,nt=p.get(J);nt===void 0&&(nt={},p.set(J,nt));let j=F(E);if(j!==D.__cacheKey){nt[j]===void 0&&(nt[j]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,H=!0),nt[j].usedTimes++;let wt=nt[D.__cacheKey];wt!==void 0&&(nt[D.__cacheKey].usedTimes--,wt.usedTimes===0&&v(E)),D.__cacheKey=j,D.__webglTexture=nt[j].texture}return H}function Z(D,E,H){let J=n.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(J=n.TEXTURE_2D_ARRAY),E.isData3DTexture&&(J=n.TEXTURE_3D);let nt=Dt(D,E),j=E.source;e.bindTexture(J,D.__webglTexture,n.TEXTURE0+H);let wt=i.get(j);if(j.version!==wt.__version||nt===!0){e.activeTexture(n.TEXTURE0+H);let ut=Zt.getPrimaries(Zt.workingColorSpace),xt=E.colorSpace===_i?null:Zt.getPrimaries(E.colorSpace),qt=E.colorSpace===_i||ut===xt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,E.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,E.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,qt);let ct=x(E.image,!1,s.maxTextureSize);ct=Tt(E,ct);let Et=r.convert(E.format,E.colorSpace),Nt=r.convert(E.type),Bt=y(E.internalFormat,Et,Nt,E.colorSpace,E.isVideoTexture);St(J,E);let At,Yt=E.mipmaps,Gt=E.isVideoTexture!==!0,oe=wt.__version===void 0||nt===!0,V=j.dataReady,_t=I(E,ct);if(E.isDepthTexture)Bt=M(E.format===Fs,E.type),oe&&(Gt?e.texStorage2D(n.TEXTURE_2D,1,Bt,ct.width,ct.height):e.texImage2D(n.TEXTURE_2D,0,Bt,ct.width,ct.height,0,Et,Nt,null));else if(E.isDataTexture)if(Yt.length>0){Gt&&oe&&e.texStorage2D(n.TEXTURE_2D,_t,Bt,Yt[0].width,Yt[0].height);for(let $=0,st=Yt.length;$<st;$++)At=Yt[$],Gt?V&&e.texSubImage2D(n.TEXTURE_2D,$,0,0,At.width,At.height,Et,Nt,At.data):e.texImage2D(n.TEXTURE_2D,$,Bt,At.width,At.height,0,Et,Nt,At.data);E.generateMipmaps=!1}else Gt?(oe&&e.texStorage2D(n.TEXTURE_2D,_t,Bt,ct.width,ct.height),V&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,ct.width,ct.height,Et,Nt,ct.data)):e.texImage2D(n.TEXTURE_2D,0,Bt,ct.width,ct.height,0,Et,Nt,ct.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){Gt&&oe&&e.texStorage3D(n.TEXTURE_2D_ARRAY,_t,Bt,Yt[0].width,Yt[0].height,ct.depth);for(let $=0,st=Yt.length;$<st;$++)if(At=Yt[$],E.format!==an)if(Et!==null)if(Gt){if(V)if(E.layerUpdates.size>0){let bt=uu(At.width,At.height,E.format,E.type);for(let yt of E.layerUpdates){let kt=At.data.subarray(yt*bt/At.data.BYTES_PER_ELEMENT,(yt+1)*bt/At.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,$,0,0,yt,At.width,At.height,1,Et,kt)}E.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,$,0,0,0,At.width,At.height,ct.depth,Et,At.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,$,Bt,At.width,At.height,ct.depth,0,At.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Gt?V&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,$,0,0,0,At.width,At.height,ct.depth,Et,Nt,At.data):e.texImage3D(n.TEXTURE_2D_ARRAY,$,Bt,At.width,At.height,ct.depth,0,Et,Nt,At.data)}else{Gt&&oe&&e.texStorage2D(n.TEXTURE_2D,_t,Bt,Yt[0].width,Yt[0].height);for(let $=0,st=Yt.length;$<st;$++)At=Yt[$],E.format!==an?Et!==null?Gt?V&&e.compressedTexSubImage2D(n.TEXTURE_2D,$,0,0,At.width,At.height,Et,At.data):e.compressedTexImage2D(n.TEXTURE_2D,$,Bt,At.width,At.height,0,At.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Gt?V&&e.texSubImage2D(n.TEXTURE_2D,$,0,0,At.width,At.height,Et,Nt,At.data):e.texImage2D(n.TEXTURE_2D,$,Bt,At.width,At.height,0,Et,Nt,At.data)}else if(E.isDataArrayTexture)if(Gt){if(oe&&e.texStorage3D(n.TEXTURE_2D_ARRAY,_t,Bt,ct.width,ct.height,ct.depth),V)if(E.layerUpdates.size>0){let $=uu(ct.width,ct.height,E.format,E.type);for(let st of E.layerUpdates){let bt=ct.data.subarray(st*$/ct.data.BYTES_PER_ELEMENT,(st+1)*$/ct.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,st,ct.width,ct.height,1,Et,Nt,bt)}E.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ct.width,ct.height,ct.depth,Et,Nt,ct.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,Bt,ct.width,ct.height,ct.depth,0,Et,Nt,ct.data);else if(E.isData3DTexture)Gt?(oe&&e.texStorage3D(n.TEXTURE_3D,_t,Bt,ct.width,ct.height,ct.depth),V&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ct.width,ct.height,ct.depth,Et,Nt,ct.data)):e.texImage3D(n.TEXTURE_3D,0,Bt,ct.width,ct.height,ct.depth,0,Et,Nt,ct.data);else if(E.isFramebufferTexture){if(oe)if(Gt)e.texStorage2D(n.TEXTURE_2D,_t,Bt,ct.width,ct.height);else{let $=ct.width,st=ct.height;for(let bt=0;bt<_t;bt++)e.texImage2D(n.TEXTURE_2D,bt,Bt,$,st,0,Et,Nt,null),$>>=1,st>>=1}}else if(Yt.length>0){if(Gt&&oe){let $=lt(Yt[0]);e.texStorage2D(n.TEXTURE_2D,_t,Bt,$.width,$.height)}for(let $=0,st=Yt.length;$<st;$++)At=Yt[$],Gt?V&&e.texSubImage2D(n.TEXTURE_2D,$,0,0,Et,Nt,At):e.texImage2D(n.TEXTURE_2D,$,Bt,Et,Nt,At);E.generateMipmaps=!1}else if(Gt){if(oe){let $=lt(ct);e.texStorage2D(n.TEXTURE_2D,_t,Bt,$.width,$.height)}V&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,Et,Nt,ct)}else e.texImage2D(n.TEXTURE_2D,0,Bt,Et,Nt,ct);f(E)&&h(J),wt.__version=j.version,E.onUpdate&&E.onUpdate(E)}D.__version=E.version}function it(D,E,H){if(E.image.length!==6)return;let J=Dt(D,E),nt=E.source;e.bindTexture(n.TEXTURE_CUBE_MAP,D.__webglTexture,n.TEXTURE0+H);let j=i.get(nt);if(nt.version!==j.__version||J===!0){e.activeTexture(n.TEXTURE0+H);let wt=Zt.getPrimaries(Zt.workingColorSpace),ut=E.colorSpace===_i?null:Zt.getPrimaries(E.colorSpace),xt=E.colorSpace===_i||wt===ut?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,E.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,E.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,xt);let qt=E.isCompressedTexture||E.image[0].isCompressedTexture,ct=E.image[0]&&E.image[0].isDataTexture,Et=[];for(let st=0;st<6;st++)!qt&&!ct?Et[st]=x(E.image[st],!0,s.maxCubemapSize):Et[st]=ct?E.image[st].image:E.image[st],Et[st]=Tt(E,Et[st]);let Nt=Et[0],Bt=r.convert(E.format,E.colorSpace),At=r.convert(E.type),Yt=y(E.internalFormat,Bt,At,E.colorSpace),Gt=E.isVideoTexture!==!0,oe=j.__version===void 0||J===!0,V=nt.dataReady,_t=I(E,Nt);St(n.TEXTURE_CUBE_MAP,E);let $;if(qt){Gt&&oe&&e.texStorage2D(n.TEXTURE_CUBE_MAP,_t,Yt,Nt.width,Nt.height);for(let st=0;st<6;st++){$=Et[st].mipmaps;for(let bt=0;bt<$.length;bt++){let yt=$[bt];E.format!==an?Bt!==null?Gt?V&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+st,bt,0,0,yt.width,yt.height,Bt,yt.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+st,bt,Yt,yt.width,yt.height,0,yt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Gt?V&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+st,bt,0,0,yt.width,yt.height,Bt,At,yt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+st,bt,Yt,yt.width,yt.height,0,Bt,At,yt.data)}}}else{if($=E.mipmaps,Gt&&oe){$.length>0&&_t++;let st=lt(Et[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,_t,Yt,st.width,st.height)}for(let st=0;st<6;st++)if(ct){Gt?V&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+st,0,0,0,Et[st].width,Et[st].height,Bt,At,Et[st].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+st,0,Yt,Et[st].width,Et[st].height,0,Bt,At,Et[st].data);for(let bt=0;bt<$.length;bt++){let kt=$[bt].image[st].image;Gt?V&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+st,bt+1,0,0,kt.width,kt.height,Bt,At,kt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+st,bt+1,Yt,kt.width,kt.height,0,Bt,At,kt.data)}}else{Gt?V&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+st,0,0,0,Bt,At,Et[st]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+st,0,Yt,Bt,At,Et[st]);for(let bt=0;bt<$.length;bt++){let yt=$[bt];Gt?V&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+st,bt+1,0,0,Bt,At,yt.image[st]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+st,bt+1,Yt,Bt,At,yt.image[st])}}}f(E)&&h(n.TEXTURE_CUBE_MAP),j.__version=nt.version,E.onUpdate&&E.onUpdate(E)}D.__version=E.version}function mt(D,E,H,J,nt,j){let wt=r.convert(H.format,H.colorSpace),ut=r.convert(H.type),xt=y(H.internalFormat,wt,ut,H.colorSpace),qt=i.get(E),ct=i.get(H);if(ct.__renderTarget=E,!qt.__hasExternalTextures){let Et=Math.max(1,E.width>>j),Nt=Math.max(1,E.height>>j);nt===n.TEXTURE_3D||nt===n.TEXTURE_2D_ARRAY?e.texImage3D(nt,j,xt,Et,Nt,E.depth,0,wt,ut,null):e.texImage2D(nt,j,xt,Et,Nt,0,wt,ut,null)}e.bindFramebuffer(n.FRAMEBUFFER,D),ht(E)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,J,nt,ct.__webglTexture,0,tt(E)):(nt===n.TEXTURE_2D||nt>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&nt<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,J,nt,ct.__webglTexture,j),e.bindFramebuffer(n.FRAMEBUFFER,null)}function ot(D,E,H){if(n.bindRenderbuffer(n.RENDERBUFFER,D),E.depthBuffer){let J=E.depthTexture,nt=J&&J.isDepthTexture?J.type:null,j=M(E.stencilBuffer,nt),wt=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ut=tt(E);ht(E)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ut,j,E.width,E.height):H?n.renderbufferStorageMultisample(n.RENDERBUFFER,ut,j,E.width,E.height):n.renderbufferStorage(n.RENDERBUFFER,j,E.width,E.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,wt,n.RENDERBUFFER,D)}else{let J=E.textures;for(let nt=0;nt<J.length;nt++){let j=J[nt],wt=r.convert(j.format,j.colorSpace),ut=r.convert(j.type),xt=y(j.internalFormat,wt,ut,j.colorSpace),qt=tt(E);H&&ht(E)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,qt,xt,E.width,E.height):ht(E)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,qt,xt,E.width,E.height):n.renderbufferStorage(n.RENDERBUFFER,xt,E.width,E.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function vt(D,E){if(E&&E.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,D),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let J=i.get(E.depthTexture);J.__renderTarget=E,(!J.__webglTexture||E.depthTexture.image.width!==E.width||E.depthTexture.image.height!==E.height)&&(E.depthTexture.image.width=E.width,E.depthTexture.image.height=E.height,E.depthTexture.needsUpdate=!0),U(E.depthTexture,0);let nt=J.__webglTexture,j=tt(E);if(E.depthTexture.format===Rs)ht(E)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,nt,0,j):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,nt,0);else if(E.depthTexture.format===Fs)ht(E)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,nt,0,j):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,nt,0);else throw new Error("Unknown depthTexture format")}function Ut(D){let E=i.get(D),H=D.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==D.depthTexture){let J=D.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),J){let nt=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,J.removeEventListener("dispose",nt)};J.addEventListener("dispose",nt),E.__depthDisposeCallback=nt}E.__boundDepthTexture=J}if(D.depthTexture&&!E.__autoAllocateDepthBuffer){if(H)throw new Error("target.depthTexture not supported in Cube render targets");vt(E.__webglFramebuffer,D)}else if(H){E.__webglDepthbuffer=[];for(let J=0;J<6;J++)if(e.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer[J]),E.__webglDepthbuffer[J]===void 0)E.__webglDepthbuffer[J]=n.createRenderbuffer(),ot(E.__webglDepthbuffer[J],D,!1);else{let nt=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,j=E.__webglDepthbuffer[J];n.bindRenderbuffer(n.RENDERBUFFER,j),n.framebufferRenderbuffer(n.FRAMEBUFFER,nt,n.RENDERBUFFER,j)}}else if(e.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=n.createRenderbuffer(),ot(E.__webglDepthbuffer,D,!1);else{let J=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,nt=E.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,nt),n.framebufferRenderbuffer(n.FRAMEBUFFER,J,n.RENDERBUFFER,nt)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function Ct(D,E,H){let J=i.get(D);E!==void 0&&mt(J.__webglFramebuffer,D,D.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),H!==void 0&&Ut(D)}function Ot(D){let E=D.texture,H=i.get(D),J=i.get(E);D.addEventListener("dispose",R);let nt=D.textures,j=D.isWebGLCubeRenderTarget===!0,wt=nt.length>1;if(wt||(J.__webglTexture===void 0&&(J.__webglTexture=n.createTexture()),J.__version=E.version,o.memory.textures++),j){H.__webglFramebuffer=[];for(let ut=0;ut<6;ut++)if(E.mipmaps&&E.mipmaps.length>0){H.__webglFramebuffer[ut]=[];for(let xt=0;xt<E.mipmaps.length;xt++)H.__webglFramebuffer[ut][xt]=n.createFramebuffer()}else H.__webglFramebuffer[ut]=n.createFramebuffer()}else{if(E.mipmaps&&E.mipmaps.length>0){H.__webglFramebuffer=[];for(let ut=0;ut<E.mipmaps.length;ut++)H.__webglFramebuffer[ut]=n.createFramebuffer()}else H.__webglFramebuffer=n.createFramebuffer();if(wt)for(let ut=0,xt=nt.length;ut<xt;ut++){let qt=i.get(nt[ut]);qt.__webglTexture===void 0&&(qt.__webglTexture=n.createTexture(),o.memory.textures++)}if(D.samples>0&&ht(D)===!1){H.__webglMultisampledFramebuffer=n.createFramebuffer(),H.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let ut=0;ut<nt.length;ut++){let xt=nt[ut];H.__webglColorRenderbuffer[ut]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,H.__webglColorRenderbuffer[ut]);let qt=r.convert(xt.format,xt.colorSpace),ct=r.convert(xt.type),Et=y(xt.internalFormat,qt,ct,xt.colorSpace,D.isXRRenderTarget===!0),Nt=tt(D);n.renderbufferStorageMultisample(n.RENDERBUFFER,Nt,Et,D.width,D.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ut,n.RENDERBUFFER,H.__webglColorRenderbuffer[ut])}n.bindRenderbuffer(n.RENDERBUFFER,null),D.depthBuffer&&(H.__webglDepthRenderbuffer=n.createRenderbuffer(),ot(H.__webglDepthRenderbuffer,D,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(j){e.bindTexture(n.TEXTURE_CUBE_MAP,J.__webglTexture),St(n.TEXTURE_CUBE_MAP,E);for(let ut=0;ut<6;ut++)if(E.mipmaps&&E.mipmaps.length>0)for(let xt=0;xt<E.mipmaps.length;xt++)mt(H.__webglFramebuffer[ut][xt],D,E,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ut,xt);else mt(H.__webglFramebuffer[ut],D,E,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0);f(E)&&h(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(wt){for(let ut=0,xt=nt.length;ut<xt;ut++){let qt=nt[ut],ct=i.get(qt);e.bindTexture(n.TEXTURE_2D,ct.__webglTexture),St(n.TEXTURE_2D,qt),mt(H.__webglFramebuffer,D,qt,n.COLOR_ATTACHMENT0+ut,n.TEXTURE_2D,0),f(qt)&&h(n.TEXTURE_2D)}e.unbindTexture()}else{let ut=n.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(ut=D.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(ut,J.__webglTexture),St(ut,E),E.mipmaps&&E.mipmaps.length>0)for(let xt=0;xt<E.mipmaps.length;xt++)mt(H.__webglFramebuffer[xt],D,E,n.COLOR_ATTACHMENT0,ut,xt);else mt(H.__webglFramebuffer,D,E,n.COLOR_ATTACHMENT0,ut,0);f(E)&&h(ut),e.unbindTexture()}D.depthBuffer&&Ut(D)}function K(D){let E=D.textures;for(let H=0,J=E.length;H<J;H++){let nt=E[H];if(f(nt)){let j=b(D),wt=i.get(nt).__webglTexture;e.bindTexture(j,wt),h(j),e.unbindTexture()}}}let et=[],B=[];function gt(D){if(D.samples>0){if(ht(D)===!1){let E=D.textures,H=D.width,J=D.height,nt=n.COLOR_BUFFER_BIT,j=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,wt=i.get(D),ut=E.length>1;if(ut)for(let xt=0;xt<E.length;xt++)e.bindFramebuffer(n.FRAMEBUFFER,wt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+xt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,wt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+xt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,wt.__webglMultisampledFramebuffer),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,wt.__webglFramebuffer);for(let xt=0;xt<E.length;xt++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(nt|=n.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(nt|=n.STENCIL_BUFFER_BIT)),ut){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,wt.__webglColorRenderbuffer[xt]);let qt=i.get(E[xt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,qt,0)}n.blitFramebuffer(0,0,H,J,0,0,H,J,nt,n.NEAREST),l===!0&&(et.length=0,B.length=0,et.push(n.COLOR_ATTACHMENT0+xt),D.depthBuffer&&D.resolveDepthBuffer===!1&&(et.push(j),B.push(j),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,B)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,et))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ut)for(let xt=0;xt<E.length;xt++){e.bindFramebuffer(n.FRAMEBUFFER,wt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+xt,n.RENDERBUFFER,wt.__webglColorRenderbuffer[xt]);let qt=i.get(E[xt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,wt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+xt,n.TEXTURE_2D,qt,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,wt.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.resolveDepthBuffer===!1&&l){let E=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[E])}}}function tt(D){return Math.min(s.maxSamples,D.samples)}function ht(D){let E=i.get(D);return D.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function at(D){let E=o.render.frame;u.get(D)!==E&&(u.set(D,E),D.update())}function Tt(D,E){let H=D.colorSpace,J=D.format,nt=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||H!==Xs&&H!==_i&&(Zt.getTransfer(H)===ie?(J!==an||nt!==Dn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",H)),E}function lt(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(c.width=D.naturalWidth||D.width,c.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(c.width=D.displayWidth,c.height=D.displayHeight):(c.width=D.width,c.height=D.height),c}this.allocateTextureUnit=C,this.resetTextureUnits=O,this.setTexture2D=U,this.setTexture2DArray=w,this.setTexture3D=N,this.setTextureCube=L,this.rebindTextures=Ct,this.setupRenderTarget=Ot,this.updateRenderTargetMipmap=K,this.updateMultisampleRenderTarget=gt,this.setupDepthRenderbuffer=Ut,this.setupFrameBufferTexture=mt,this.useMultisampledRTT=ht}function j1(n,t){function e(i,s=_i){let r,o=Zt.getTransfer(s);if(i===Dn)return n.UNSIGNED_BYTE;if(i===_c)return n.UNSIGNED_SHORT_4_4_4_4;if(i===vc)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Eu)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===wu)return n.BYTE;if(i===Tu)return n.SHORT;if(i===br)return n.UNSIGNED_SHORT;if(i===xc)return n.INT;if(i===Xi)return n.UNSIGNED_INT;if(i===Mn)return n.FLOAT;if(i===ji)return n.HALF_FLOAT;if(i===Au)return n.ALPHA;if(i===Cu)return n.RGB;if(i===an)return n.RGBA;if(i===Ru)return n.LUMINANCE;if(i===Iu)return n.LUMINANCE_ALPHA;if(i===Rs)return n.DEPTH_COMPONENT;if(i===Fs)return n.DEPTH_STENCIL;if(i===Pr)return n.RED;if(i===yc)return n.RED_INTEGER;if(i===Pu)return n.RG;if(i===Mc)return n.RG_INTEGER;if(i===bc)return n.RGBA_INTEGER;if(i===xo||i===_o||i===vo||i===yo)if(o===ie)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===xo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===_o)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===vo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===yo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===xo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===_o)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===vo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===yo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===ol||i===al||i===ll||i===cl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===ol)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===al)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===ll)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===cl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===hl||i===ul||i===fl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===hl||i===ul)return o===ie?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===fl)return o===ie?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===dl||i===pl||i===ml||i===gl||i===xl||i===_l||i===vl||i===yl||i===Ml||i===bl||i===Sl||i===wl||i===Tl||i===El)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===dl)return o===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===pl)return o===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===ml)return o===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===gl)return o===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===xl)return o===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===_l)return o===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===vl)return o===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===yl)return o===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Ml)return o===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===bl)return o===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Sl)return o===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===wl)return o===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Tl)return o===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===El)return o===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Mo||i===Al||i===Cl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Mo)return o===ie?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Al)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Cl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Du||i===Rl||i===Il||i===Pl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Mo)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Rl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Il)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Pl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Ns?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var Yl=class extends Re{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},he=class extends ve{constructor(){super(),this.isGroup=!0,this.type="Group"}},K1={type:"move"},gr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new he,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new he,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new he,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new z),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let x of t.hand.values()){let f=e.getJointPose(x,i),h=this._getHandJoint(c,x);f!==null&&(h.matrix.fromArray(f.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,h.jointRadius=f.radius),h.visible=f!==null}let u=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],p=u.position.distanceTo(d.position),m=.02,g=.005;c.inputState.pinching&&p>m+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&p<=m-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(K1)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new he;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},Q1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,tx=`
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

}`,Zl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,i){if(this.texture===null){let s=new Ze,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=i.depthNear||e.depthFar!=i.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new $e({vertexShader:Q1,fragmentShader:tx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Xt(new Fe(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Jl=class extends bi{constructor(t,e){super();let i=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,u=null,d=null,p=null,m=null,g=null,x=new Zl,f=e.getContextAttributes(),h=null,b=null,y=[],M=[],I=new dt,S=null,R=new Re;R.viewport=new se;let T=new Re;T.viewport=new se;let v=[R,T],_=new Yl,A=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let it=y[Z];return it===void 0&&(it=new gr,y[Z]=it),it.getTargetRaySpace()},this.getControllerGrip=function(Z){let it=y[Z];return it===void 0&&(it=new gr,y[Z]=it),it.getGripSpace()},this.getHand=function(Z){let it=y[Z];return it===void 0&&(it=new gr,y[Z]=it),it.getHandSpace()};function C(Z){let it=M.indexOf(Z.inputSource);if(it===-1)return;let mt=y[it];mt!==void 0&&(mt.update(Z.inputSource,Z.frame,c||o),mt.dispatchEvent({type:Z.type,data:Z.inputSource}))}function F(){s.removeEventListener("select",C),s.removeEventListener("selectstart",C),s.removeEventListener("selectend",C),s.removeEventListener("squeeze",C),s.removeEventListener("squeezestart",C),s.removeEventListener("squeezeend",C),s.removeEventListener("end",F),s.removeEventListener("inputsourceschange",U);for(let Z=0;Z<y.length;Z++){let it=M[Z];it!==null&&(M[Z]=null,y[Z].disconnect(it))}A=null,O=null,x.reset(),t.setRenderTarget(h),m=null,p=null,d=null,s=null,b=null,Dt.stop(),i.isPresenting=!1,t.setPixelRatio(S),t.setSize(I.width,I.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){r=Z,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){a=Z,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(Z){c=Z},this.getBaseLayer=function(){return p!==null?p:m},this.getBinding=function(){return d},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(Z){if(s=Z,s!==null){if(h=t.getRenderTarget(),s.addEventListener("select",C),s.addEventListener("selectstart",C),s.addEventListener("selectend",C),s.addEventListener("squeeze",C),s.addEventListener("squeezestart",C),s.addEventListener("squeezeend",C),s.addEventListener("end",F),s.addEventListener("inputsourceschange",U),f.xrCompatible!==!0&&await e.makeXRCompatible(),S=t.getPixelRatio(),t.getSize(I),s.renderState.layers===void 0){let it={antialias:f.antialias,alpha:!0,depth:f.depth,stencil:f.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(s,e,it),s.updateRenderState({baseLayer:m}),t.setPixelRatio(1),t.setSize(m.framebufferWidth,m.framebufferHeight,!1),b=new hn(m.framebufferWidth,m.framebufferHeight,{format:an,type:Dn,colorSpace:t.outputColorSpace,stencilBuffer:f.stencil})}else{let it=null,mt=null,ot=null;f.depth&&(ot=f.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,it=f.stencil?Fs:Rs,mt=f.stencil?Ns:Xi);let vt={colorFormat:e.RGBA8,depthFormat:ot,scaleFactor:r};d=new XRWebGLBinding(s,e),p=d.createProjectionLayer(vt),s.updateRenderState({layers:[p]}),t.setPixelRatio(1),t.setSize(p.textureWidth,p.textureHeight,!1),b=new hn(p.textureWidth,p.textureHeight,{format:an,type:Dn,depthTexture:new Ti(p.textureWidth,p.textureHeight,mt,void 0,void 0,void 0,void 0,void 0,void 0,it),stencilBuffer:f.stencil,colorSpace:t.outputColorSpace,samples:f.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Dt.setContext(s),Dt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function U(Z){for(let it=0;it<Z.removed.length;it++){let mt=Z.removed[it],ot=M.indexOf(mt);ot>=0&&(M[ot]=null,y[ot].disconnect(mt))}for(let it=0;it<Z.added.length;it++){let mt=Z.added[it],ot=M.indexOf(mt);if(ot===-1){for(let Ut=0;Ut<y.length;Ut++)if(Ut>=M.length){M.push(mt),ot=Ut;break}else if(M[Ut]===null){M[Ut]=mt,ot=Ut;break}if(ot===-1)break}let vt=y[ot];vt&&vt.connect(mt)}}let w=new z,N=new z;function L(Z,it,mt){w.setFromMatrixPosition(it.matrixWorld),N.setFromMatrixPosition(mt.matrixWorld);let ot=w.distanceTo(N),vt=it.projectionMatrix.elements,Ut=mt.projectionMatrix.elements,Ct=vt[14]/(vt[10]-1),Ot=vt[14]/(vt[10]+1),K=(vt[9]+1)/vt[5],et=(vt[9]-1)/vt[5],B=(vt[8]-1)/vt[0],gt=(Ut[8]+1)/Ut[0],tt=Ct*B,ht=Ct*gt,at=ot/(-B+gt),Tt=at*-B;if(it.matrixWorld.decompose(Z.position,Z.quaternion,Z.scale),Z.translateX(Tt),Z.translateZ(at),Z.matrixWorld.compose(Z.position,Z.quaternion,Z.scale),Z.matrixWorldInverse.copy(Z.matrixWorld).invert(),vt[10]===-1)Z.projectionMatrix.copy(it.projectionMatrix),Z.projectionMatrixInverse.copy(it.projectionMatrixInverse);else{let lt=Ct+at,D=Ot+at,E=tt-Tt,H=ht+(ot-Tt),J=K*Ot/D*lt,nt=et*Ot/D*lt;Z.projectionMatrix.makePerspective(E,H,J,nt,lt,D),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert()}}function k(Z,it){it===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(it.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(s===null)return;let it=Z.near,mt=Z.far;x.texture!==null&&(x.depthNear>0&&(it=x.depthNear),x.depthFar>0&&(mt=x.depthFar)),_.near=T.near=R.near=it,_.far=T.far=R.far=mt,(A!==_.near||O!==_.far)&&(s.updateRenderState({depthNear:_.near,depthFar:_.far}),A=_.near,O=_.far),R.layers.mask=Z.layers.mask|2,T.layers.mask=Z.layers.mask|4,_.layers.mask=R.layers.mask|T.layers.mask;let ot=Z.parent,vt=_.cameras;k(_,ot);for(let Ut=0;Ut<vt.length;Ut++)k(vt[Ut],ot);vt.length===2?L(_,R,T):_.projectionMatrix.copy(R.projectionMatrix),X(Z,_,ot)};function X(Z,it,mt){mt===null?Z.matrix.copy(it.matrixWorld):(Z.matrix.copy(mt.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(it.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(it.projectionMatrix),Z.projectionMatrixInverse.copy(it.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=Os*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return _},this.getFoveation=function(){if(!(p===null&&m===null))return l},this.setFoveation=function(Z){l=Z,p!==null&&(p.fixedFoveation=Z),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=Z)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(_)};let Q=null;function St(Z,it){if(u=it.getViewerPose(c||o),g=it,u!==null){let mt=u.views;m!==null&&(t.setRenderTargetFramebuffer(b,m.framebuffer),t.setRenderTarget(b));let ot=!1;mt.length!==_.cameras.length&&(_.cameras.length=0,ot=!0);for(let Ut=0;Ut<mt.length;Ut++){let Ct=mt[Ut],Ot=null;if(m!==null)Ot=m.getViewport(Ct);else{let et=d.getViewSubImage(p,Ct);Ot=et.viewport,Ut===0&&(t.setRenderTargetTextures(b,et.colorTexture,p.ignoreDepthValues?void 0:et.depthStencilTexture),t.setRenderTarget(b))}let K=v[Ut];K===void 0&&(K=new Re,K.layers.enable(Ut),K.viewport=new se,v[Ut]=K),K.matrix.fromArray(Ct.transform.matrix),K.matrix.decompose(K.position,K.quaternion,K.scale),K.projectionMatrix.fromArray(Ct.projectionMatrix),K.projectionMatrixInverse.copy(K.projectionMatrix).invert(),K.viewport.set(Ot.x,Ot.y,Ot.width,Ot.height),Ut===0&&(_.matrix.copy(K.matrix),_.matrix.decompose(_.position,_.quaternion,_.scale)),ot===!0&&_.cameras.push(K)}let vt=s.enabledFeatures;if(vt&&vt.includes("depth-sensing")){let Ut=d.getDepthInformation(mt[0]);Ut&&Ut.isValid&&Ut.texture&&x.init(t,Ut,s.renderState)}}for(let mt=0;mt<y.length;mt++){let ot=M[mt],vt=y[mt];ot!==null&&vt!==void 0&&vt.update(ot,it,c||o)}Q&&Q(Z,it),it.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:it}),g=null}let Dt=new zu;Dt.setAnimationLoop(St),this.setAnimationLoop=function(Z){Q=Z},this.dispose=function(){}}},zi=new We,ex=new jt;function nx(n,t){function e(f,h){f.matrixAutoUpdate===!0&&f.updateMatrix(),h.value.copy(f.matrix)}function i(f,h){h.color.getRGB(f.fogColor.value,Bu(n)),h.isFog?(f.fogNear.value=h.near,f.fogFar.value=h.far):h.isFogExp2&&(f.fogDensity.value=h.density)}function s(f,h,b,y,M){h.isMeshBasicMaterial||h.isMeshLambertMaterial?r(f,h):h.isMeshToonMaterial?(r(f,h),d(f,h)):h.isMeshPhongMaterial?(r(f,h),u(f,h)):h.isMeshStandardMaterial?(r(f,h),p(f,h),h.isMeshPhysicalMaterial&&m(f,h,M)):h.isMeshMatcapMaterial?(r(f,h),g(f,h)):h.isMeshDepthMaterial?r(f,h):h.isMeshDistanceMaterial?(r(f,h),x(f,h)):h.isMeshNormalMaterial?r(f,h):h.isLineBasicMaterial?(o(f,h),h.isLineDashedMaterial&&a(f,h)):h.isPointsMaterial?l(f,h,b,y):h.isSpriteMaterial?c(f,h):h.isShadowMaterial?(f.color.value.copy(h.color),f.opacity.value=h.opacity):h.isShaderMaterial&&(h.uniformsNeedUpdate=!1)}function r(f,h){f.opacity.value=h.opacity,h.color&&f.diffuse.value.copy(h.color),h.emissive&&f.emissive.value.copy(h.emissive).multiplyScalar(h.emissiveIntensity),h.map&&(f.map.value=h.map,e(h.map,f.mapTransform)),h.alphaMap&&(f.alphaMap.value=h.alphaMap,e(h.alphaMap,f.alphaMapTransform)),h.bumpMap&&(f.bumpMap.value=h.bumpMap,e(h.bumpMap,f.bumpMapTransform),f.bumpScale.value=h.bumpScale,h.side===ge&&(f.bumpScale.value*=-1)),h.normalMap&&(f.normalMap.value=h.normalMap,e(h.normalMap,f.normalMapTransform),f.normalScale.value.copy(h.normalScale),h.side===ge&&f.normalScale.value.negate()),h.displacementMap&&(f.displacementMap.value=h.displacementMap,e(h.displacementMap,f.displacementMapTransform),f.displacementScale.value=h.displacementScale,f.displacementBias.value=h.displacementBias),h.emissiveMap&&(f.emissiveMap.value=h.emissiveMap,e(h.emissiveMap,f.emissiveMapTransform)),h.specularMap&&(f.specularMap.value=h.specularMap,e(h.specularMap,f.specularMapTransform)),h.alphaTest>0&&(f.alphaTest.value=h.alphaTest);let b=t.get(h),y=b.envMap,M=b.envMapRotation;y&&(f.envMap.value=y,zi.copy(M),zi.x*=-1,zi.y*=-1,zi.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(zi.y*=-1,zi.z*=-1),f.envMapRotation.value.setFromMatrix4(ex.makeRotationFromEuler(zi)),f.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,f.reflectivity.value=h.reflectivity,f.ior.value=h.ior,f.refractionRatio.value=h.refractionRatio),h.lightMap&&(f.lightMap.value=h.lightMap,f.lightMapIntensity.value=h.lightMapIntensity,e(h.lightMap,f.lightMapTransform)),h.aoMap&&(f.aoMap.value=h.aoMap,f.aoMapIntensity.value=h.aoMapIntensity,e(h.aoMap,f.aoMapTransform))}function o(f,h){f.diffuse.value.copy(h.color),f.opacity.value=h.opacity,h.map&&(f.map.value=h.map,e(h.map,f.mapTransform))}function a(f,h){f.dashSize.value=h.dashSize,f.totalSize.value=h.dashSize+h.gapSize,f.scale.value=h.scale}function l(f,h,b,y){f.diffuse.value.copy(h.color),f.opacity.value=h.opacity,f.size.value=h.size*b,f.scale.value=y*.5,h.map&&(f.map.value=h.map,e(h.map,f.uvTransform)),h.alphaMap&&(f.alphaMap.value=h.alphaMap,e(h.alphaMap,f.alphaMapTransform)),h.alphaTest>0&&(f.alphaTest.value=h.alphaTest)}function c(f,h){f.diffuse.value.copy(h.color),f.opacity.value=h.opacity,f.rotation.value=h.rotation,h.map&&(f.map.value=h.map,e(h.map,f.mapTransform)),h.alphaMap&&(f.alphaMap.value=h.alphaMap,e(h.alphaMap,f.alphaMapTransform)),h.alphaTest>0&&(f.alphaTest.value=h.alphaTest)}function u(f,h){f.specular.value.copy(h.specular),f.shininess.value=Math.max(h.shininess,1e-4)}function d(f,h){h.gradientMap&&(f.gradientMap.value=h.gradientMap)}function p(f,h){f.metalness.value=h.metalness,h.metalnessMap&&(f.metalnessMap.value=h.metalnessMap,e(h.metalnessMap,f.metalnessMapTransform)),f.roughness.value=h.roughness,h.roughnessMap&&(f.roughnessMap.value=h.roughnessMap,e(h.roughnessMap,f.roughnessMapTransform)),h.envMap&&(f.envMapIntensity.value=h.envMapIntensity)}function m(f,h,b){f.ior.value=h.ior,h.sheen>0&&(f.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),f.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(f.sheenColorMap.value=h.sheenColorMap,e(h.sheenColorMap,f.sheenColorMapTransform)),h.sheenRoughnessMap&&(f.sheenRoughnessMap.value=h.sheenRoughnessMap,e(h.sheenRoughnessMap,f.sheenRoughnessMapTransform))),h.clearcoat>0&&(f.clearcoat.value=h.clearcoat,f.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(f.clearcoatMap.value=h.clearcoatMap,e(h.clearcoatMap,f.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(f.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,e(h.clearcoatRoughnessMap,f.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(f.clearcoatNormalMap.value=h.clearcoatNormalMap,e(h.clearcoatNormalMap,f.clearcoatNormalMapTransform),f.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===ge&&f.clearcoatNormalScale.value.negate())),h.dispersion>0&&(f.dispersion.value=h.dispersion),h.iridescence>0&&(f.iridescence.value=h.iridescence,f.iridescenceIOR.value=h.iridescenceIOR,f.iridescenceThicknessMinimum.value=h.iridescenceThicknessRange[0],f.iridescenceThicknessMaximum.value=h.iridescenceThicknessRange[1],h.iridescenceMap&&(f.iridescenceMap.value=h.iridescenceMap,e(h.iridescenceMap,f.iridescenceMapTransform)),h.iridescenceThicknessMap&&(f.iridescenceThicknessMap.value=h.iridescenceThicknessMap,e(h.iridescenceThicknessMap,f.iridescenceThicknessMapTransform))),h.transmission>0&&(f.transmission.value=h.transmission,f.transmissionSamplerMap.value=b.texture,f.transmissionSamplerSize.value.set(b.width,b.height),h.transmissionMap&&(f.transmissionMap.value=h.transmissionMap,e(h.transmissionMap,f.transmissionMapTransform)),f.thickness.value=h.thickness,h.thicknessMap&&(f.thicknessMap.value=h.thicknessMap,e(h.thicknessMap,f.thicknessMapTransform)),f.attenuationDistance.value=h.attenuationDistance,f.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(f.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(f.anisotropyMap.value=h.anisotropyMap,e(h.anisotropyMap,f.anisotropyMapTransform))),f.specularIntensity.value=h.specularIntensity,f.specularColor.value.copy(h.specularColor),h.specularColorMap&&(f.specularColorMap.value=h.specularColorMap,e(h.specularColorMap,f.specularColorMapTransform)),h.specularIntensityMap&&(f.specularIntensityMap.value=h.specularIntensityMap,e(h.specularIntensityMap,f.specularIntensityMapTransform))}function g(f,h){h.matcap&&(f.matcap.value=h.matcap)}function x(f,h){let b=t.get(h).light;f.referencePosition.value.setFromMatrixPosition(b.matrixWorld),f.nearDistance.value=b.shadow.camera.near,f.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function ix(n,t,e,i){let s={},r={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(b,y){let M=y.program;i.uniformBlockBinding(b,M)}function c(b,y){let M=s[b.id];M===void 0&&(g(b),M=u(b),s[b.id]=M,b.addEventListener("dispose",f));let I=y.program;i.updateUBOMapping(b,I);let S=t.render.frame;r[b.id]!==S&&(p(b),r[b.id]=S)}function u(b){let y=d();b.__bindingPointIndex=y;let M=n.createBuffer(),I=b.__size,S=b.usage;return n.bindBuffer(n.UNIFORM_BUFFER,M),n.bufferData(n.UNIFORM_BUFFER,I,S),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,y,M),M}function d(){for(let b=0;b<a;b++)if(o.indexOf(b)===-1)return o.push(b),b;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function p(b){let y=s[b.id],M=b.uniforms,I=b.__cache;n.bindBuffer(n.UNIFORM_BUFFER,y);for(let S=0,R=M.length;S<R;S++){let T=Array.isArray(M[S])?M[S]:[M[S]];for(let v=0,_=T.length;v<_;v++){let A=T[v];if(m(A,S,v,I)===!0){let O=A.__offset,C=Array.isArray(A.value)?A.value:[A.value],F=0;for(let U=0;U<C.length;U++){let w=C[U],N=x(w);typeof w=="number"||typeof w=="boolean"?(A.__data[0]=w,n.bufferSubData(n.UNIFORM_BUFFER,O+F,A.__data)):w.isMatrix3?(A.__data[0]=w.elements[0],A.__data[1]=w.elements[1],A.__data[2]=w.elements[2],A.__data[3]=0,A.__data[4]=w.elements[3],A.__data[5]=w.elements[4],A.__data[6]=w.elements[5],A.__data[7]=0,A.__data[8]=w.elements[6],A.__data[9]=w.elements[7],A.__data[10]=w.elements[8],A.__data[11]=0):(w.toArray(A.__data,F),F+=N.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,O,A.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function m(b,y,M,I){let S=b.value,R=y+"_"+M;if(I[R]===void 0)return typeof S=="number"||typeof S=="boolean"?I[R]=S:I[R]=S.clone(),!0;{let T=I[R];if(typeof S=="number"||typeof S=="boolean"){if(T!==S)return I[R]=S,!0}else if(T.equals(S)===!1)return T.copy(S),!0}return!1}function g(b){let y=b.uniforms,M=0,I=16;for(let R=0,T=y.length;R<T;R++){let v=Array.isArray(y[R])?y[R]:[y[R]];for(let _=0,A=v.length;_<A;_++){let O=v[_],C=Array.isArray(O.value)?O.value:[O.value];for(let F=0,U=C.length;F<U;F++){let w=C[F],N=x(w),L=M%I,k=L%N.boundary,X=L+k;M+=k,X!==0&&I-X<N.storage&&(M+=I-X),O.__data=new Float32Array(N.storage/Float32Array.BYTES_PER_ELEMENT),O.__offset=M,M+=N.storage}}}let S=M%I;return S>0&&(M+=I-S),b.__size=M,b.__cache={},this}function x(b){let y={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(y.boundary=4,y.storage=4):b.isVector2?(y.boundary=8,y.storage=8):b.isVector3||b.isColor?(y.boundary=16,y.storage=12):b.isVector4?(y.boundary=16,y.storage=16):b.isMatrix3?(y.boundary=48,y.storage=48):b.isMatrix4?(y.boundary=64,y.storage=64):b.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",b),y}function f(b){let y=b.target;y.removeEventListener("dispose",f);let M=o.indexOf(y.__bindingPointIndex);o.splice(M,1),n.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function h(){for(let b in s)n.deleteBuffer(s[b]);o=[],s={},r={}}return{bind:l,update:c,dispose:h}}var Uo=class{constructor(t={}){let{canvas:e=ap(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reverseDepthBuffer:p=!1}=t;this.isWebGLRenderer=!0;let m;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=i.getContextAttributes().alpha}else m=o;let g=new Uint32Array(4),x=new Int32Array(4),f=null,h=null,b=[],y=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Ue,this.toneMapping=yi,this.toneMappingExposure=1;let M=this,I=!1,S=0,R=0,T=null,v=-1,_=null,A=new se,O=new se,C=null,F=new Ft(0),U=0,w=e.width,N=e.height,L=1,k=null,X=null,Q=new se(0,0,w,N),St=new se(0,0,w,N),Dt=!1,Z=new Sr,it=!1,mt=!1,ot=new jt,vt=new jt,Ut=new z,Ct=new se,Ot={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},K=!1;function et(){return T===null?L:1}let B=i;function gt(P,G){return e.getContext(P,G)}try{let P={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r170"),e.addEventListener("webglcontextlost",st,!1),e.addEventListener("webglcontextrestored",bt,!1),e.addEventListener("webglcontextcreationerror",yt,!1),B===null){let G="webgl2";if(B=gt(G,P),B===null)throw gt(G)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(P){throw console.error("THREE.WebGLRenderer: "+P.message),P}let tt,ht,at,Tt,lt,D,E,H,J,nt,j,wt,ut,xt,qt,ct,Et,Nt,Bt,At,Yt,Gt,oe,V;function _t(){tt=new vg(B),tt.init(),Gt=new j1(B,tt),ht=new dg(B,tt,t,Gt),at=new Z1(B,tt),ht.reverseDepthBuffer&&p&&at.buffers.depth.setReversed(!0),Tt=new bg(B),lt=new N1,D=new $1(B,tt,at,lt,ht,Gt,Tt),E=new mg(M),H=new _g(M),J=new Rp(B),oe=new ug(B,J),nt=new yg(B,J,Tt,oe),j=new wg(B,nt,J,Tt),Bt=new Sg(B,ht,D),ct=new pg(lt),wt=new U1(M,E,H,tt,ht,oe,ct),ut=new nx(M,lt),xt=new O1,qt=new G1(tt),Nt=new hg(M,E,H,at,j,m,l),Et=new q1(M,j,ht),V=new ix(B,Tt,ht,at),At=new fg(B,tt,Tt),Yt=new Mg(B,tt,Tt),Tt.programs=wt.programs,M.capabilities=ht,M.extensions=tt,M.properties=lt,M.renderLists=xt,M.shadowMap=Et,M.state=at,M.info=Tt}_t();let $=new Jl(M,B);this.xr=$,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){let P=tt.get("WEBGL_lose_context");P&&P.loseContext()},this.forceContextRestore=function(){let P=tt.get("WEBGL_lose_context");P&&P.restoreContext()},this.getPixelRatio=function(){return L},this.setPixelRatio=function(P){P!==void 0&&(L=P,this.setSize(w,N,!1))},this.getSize=function(P){return P.set(w,N)},this.setSize=function(P,G,q=!0){if($.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}w=P,N=G,e.width=Math.floor(P*L),e.height=Math.floor(G*L),q===!0&&(e.style.width=P+"px",e.style.height=G+"px"),this.setViewport(0,0,P,G)},this.getDrawingBufferSize=function(P){return P.set(w*L,N*L).floor()},this.setDrawingBufferSize=function(P,G,q){w=P,N=G,L=q,e.width=Math.floor(P*q),e.height=Math.floor(G*q),this.setViewport(0,0,P,G)},this.getCurrentViewport=function(P){return P.copy(A)},this.getViewport=function(P){return P.copy(Q)},this.setViewport=function(P,G,q,Y){P.isVector4?Q.set(P.x,P.y,P.z,P.w):Q.set(P,G,q,Y),at.viewport(A.copy(Q).multiplyScalar(L).round())},this.getScissor=function(P){return P.copy(St)},this.setScissor=function(P,G,q,Y){P.isVector4?St.set(P.x,P.y,P.z,P.w):St.set(P,G,q,Y),at.scissor(O.copy(St).multiplyScalar(L).round())},this.getScissorTest=function(){return Dt},this.setScissorTest=function(P){at.setScissorTest(Dt=P)},this.setOpaqueSort=function(P){k=P},this.setTransparentSort=function(P){X=P},this.getClearColor=function(P){return P.copy(Nt.getClearColor())},this.setClearColor=function(){Nt.setClearColor.apply(Nt,arguments)},this.getClearAlpha=function(){return Nt.getClearAlpha()},this.setClearAlpha=function(){Nt.setClearAlpha.apply(Nt,arguments)},this.clear=function(P=!0,G=!0,q=!0){let Y=0;if(P){let W=!1;if(T!==null){let ft=T.texture.format;W=ft===bc||ft===Mc||ft===yc}if(W){let ft=T.texture.type,Mt=ft===Dn||ft===Xi||ft===br||ft===Ns||ft===_c||ft===vc,Rt=Nt.getClearColor(),It=Nt.getClearAlpha(),zt=Rt.r,Vt=Rt.g,Pt=Rt.b;Mt?(g[0]=zt,g[1]=Vt,g[2]=Pt,g[3]=It,B.clearBufferuiv(B.COLOR,0,g)):(x[0]=zt,x[1]=Vt,x[2]=Pt,x[3]=It,B.clearBufferiv(B.COLOR,0,x))}else Y|=B.COLOR_BUFFER_BIT}G&&(Y|=B.DEPTH_BUFFER_BIT),q&&(Y|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),B.clear(Y)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",st,!1),e.removeEventListener("webglcontextrestored",bt,!1),e.removeEventListener("webglcontextcreationerror",yt,!1),xt.dispose(),qt.dispose(),lt.dispose(),E.dispose(),H.dispose(),j.dispose(),oe.dispose(),V.dispose(),wt.dispose(),$.dispose(),$.removeEventListener("sessionstart",sh),$.removeEventListener("sessionend",rh),Li.stop()};function st(P){P.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),I=!0}function bt(){console.log("THREE.WebGLRenderer: Context Restored."),I=!1;let P=Tt.autoReset,G=Et.enabled,q=Et.autoUpdate,Y=Et.needsUpdate,W=Et.type;_t(),Tt.autoReset=P,Et.enabled=G,Et.autoUpdate=q,Et.needsUpdate=Y,Et.type=W}function yt(P){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",P.statusMessage)}function kt(P){let G=P.target;G.removeEventListener("dispose",kt),me(G)}function me(P){Pe(P),lt.remove(P)}function Pe(P){let G=lt.get(P).programs;G!==void 0&&(G.forEach(function(q){wt.releaseProgram(q)}),P.isShaderMaterial&&wt.releaseShaderCache(P))}this.renderBufferDirect=function(P,G,q,Y,W,ft){G===null&&(G=Ot);let Mt=W.isMesh&&W.matrixWorld.determinant()<0,Rt=nd(P,G,q,Y,W);at.setMaterial(Y,Mt);let It=q.index,zt=1;if(Y.wireframe===!0){if(It=nt.getWireframeAttribute(q),It===void 0)return;zt=2}let Vt=q.drawRange,Pt=q.attributes.position,Jt=Vt.start*zt,ae=(Vt.start+Vt.count)*zt;ft!==null&&(Jt=Math.max(Jt,ft.start*zt),ae=Math.min(ae,(ft.start+ft.count)*zt)),It!==null?(Jt=Math.max(Jt,0),ae=Math.min(ae,It.count)):Pt!=null&&(Jt=Math.max(Jt,0),ae=Math.min(ae,Pt.count));let le=ae-Jt;if(le<0||le===1/0)return;oe.setup(W,Y,Rt,q,It);let qe,Qt=At;if(It!==null&&(qe=J.get(It),Qt=Yt,Qt.setIndex(qe)),W.isMesh)Y.wireframe===!0?(at.setLineWidth(Y.wireframeLinewidth*et()),Qt.setMode(B.LINES)):Qt.setMode(B.TRIANGLES);else if(W.isLine){let Lt=Y.linewidth;Lt===void 0&&(Lt=1),at.setLineWidth(Lt*et()),W.isLineSegments?Qt.setMode(B.LINES):W.isLineLoop?Qt.setMode(B.LINE_LOOP):Qt.setMode(B.LINE_STRIP)}else W.isPoints?Qt.setMode(B.POINTS):W.isSprite&&Qt.setMode(B.TRIANGLES);if(W.isBatchedMesh)if(W._multiDrawInstances!==null)Qt.renderMultiDrawInstances(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount,W._multiDrawInstances);else if(tt.get("WEBGL_multi_draw"))Qt.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else{let Lt=W._multiDrawStarts,Zn=W._multiDrawCounts,te=W._multiDrawCount,Cn=It?J.get(It).bytesPerElement:1,cs=lt.get(Y).currentProgram.getUniforms();for(let nn=0;nn<te;nn++)cs.setValue(B,"_gl_DrawID",nn),Qt.render(Lt[nn]/Cn,Zn[nn])}else if(W.isInstancedMesh)Qt.renderInstances(Jt,le,W.count);else if(q.isInstancedBufferGeometry){let Lt=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,Zn=Math.min(q.instanceCount,Lt);Qt.renderInstances(Jt,le,Zn)}else Qt.render(Jt,le)};function ee(P,G,q){P.transparent===!0&&P.side===on&&P.forceSinglePass===!1?(P.side=ge,P.needsUpdate=!0,Gr(P,G,q),P.side=Mi,P.needsUpdate=!0,Gr(P,G,q),P.side=on):Gr(P,G,q)}this.compile=function(P,G,q=null){q===null&&(q=P),h=qt.get(q),h.init(G),y.push(h),q.traverseVisible(function(W){W.isLight&&W.layers.test(G.layers)&&(h.pushLight(W),W.castShadow&&h.pushShadow(W))}),P!==q&&P.traverseVisible(function(W){W.isLight&&W.layers.test(G.layers)&&(h.pushLight(W),W.castShadow&&h.pushShadow(W))}),h.setupLights();let Y=new Set;return P.traverse(function(W){if(!(W.isMesh||W.isPoints||W.isLine||W.isSprite))return;let ft=W.material;if(ft)if(Array.isArray(ft))for(let Mt=0;Mt<ft.length;Mt++){let Rt=ft[Mt];ee(Rt,q,W),Y.add(Rt)}else ee(ft,q,W),Y.add(ft)}),y.pop(),h=null,Y},this.compileAsync=function(P,G,q=null){let Y=this.compile(P,G,q);return new Promise(W=>{function ft(){if(Y.forEach(function(Mt){lt.get(Mt).currentProgram.isReady()&&Y.delete(Mt)}),Y.size===0){W(P);return}setTimeout(ft,10)}tt.get("KHR_parallel_shader_compile")!==null?ft():setTimeout(ft,10)})};let An=null;function Yn(P){An&&An(P)}function sh(){Li.stop()}function rh(){Li.start()}let Li=new zu;Li.setAnimationLoop(Yn),typeof self<"u"&&Li.setContext(self),this.setAnimationLoop=function(P){An=P,$.setAnimationLoop(P),P===null?Li.stop():Li.start()},$.addEventListener("sessionstart",sh),$.addEventListener("sessionend",rh),this.render=function(P,G){if(G!==void 0&&G.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;if(P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),G.parent===null&&G.matrixWorldAutoUpdate===!0&&G.updateMatrixWorld(),$.enabled===!0&&$.isPresenting===!0&&($.cameraAutoUpdate===!0&&$.updateCamera(G),G=$.getCamera()),P.isScene===!0&&P.onBeforeRender(M,P,G,T),h=qt.get(P,y.length),h.init(G),y.push(h),vt.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),Z.setFromProjectionMatrix(vt),mt=this.localClippingEnabled,it=ct.init(this.clippingPlanes,mt),f=xt.get(P,b.length),f.init(),b.push(f),$.enabled===!0&&$.isPresenting===!0){let ft=M.xr.getDepthSensingMesh();ft!==null&&ma(ft,G,-1/0,M.sortObjects)}ma(P,G,0,M.sortObjects),f.finish(),M.sortObjects===!0&&f.sort(k,X),K=$.enabled===!1||$.isPresenting===!1||$.hasDepthSensing()===!1,K&&Nt.addToRenderList(f,P),this.info.render.frame++,it===!0&&ct.beginShadows();let q=h.state.shadowsArray;Et.render(q,P,G),it===!0&&ct.endShadows(),this.info.autoReset===!0&&this.info.reset();let Y=f.opaque,W=f.transmissive;if(h.setupLights(),G.isArrayCamera){let ft=G.cameras;if(W.length>0)for(let Mt=0,Rt=ft.length;Mt<Rt;Mt++){let It=ft[Mt];ah(Y,W,P,It)}K&&Nt.render(P);for(let Mt=0,Rt=ft.length;Mt<Rt;Mt++){let It=ft[Mt];oh(f,P,It,It.viewport)}}else W.length>0&&ah(Y,W,P,G),K&&Nt.render(P),oh(f,P,G);T!==null&&(D.updateMultisampleRenderTarget(T),D.updateRenderTargetMipmap(T)),P.isScene===!0&&P.onAfterRender(M,P,G),oe.resetDefaultState(),v=-1,_=null,y.pop(),y.length>0?(h=y[y.length-1],it===!0&&ct.setGlobalState(M.clippingPlanes,h.state.camera)):h=null,b.pop(),b.length>0?f=b[b.length-1]:f=null};function ma(P,G,q,Y){if(P.visible===!1)return;if(P.layers.test(G.layers)){if(P.isGroup)q=P.renderOrder;else if(P.isLOD)P.autoUpdate===!0&&P.update(G);else if(P.isLight)h.pushLight(P),P.castShadow&&h.pushShadow(P);else if(P.isSprite){if(!P.frustumCulled||Z.intersectsSprite(P)){Y&&Ct.setFromMatrixPosition(P.matrixWorld).applyMatrix4(vt);let Mt=j.update(P),Rt=P.material;Rt.visible&&f.push(P,Mt,Rt,q,Ct.z,null)}}else if((P.isMesh||P.isLine||P.isPoints)&&(!P.frustumCulled||Z.intersectsObject(P))){let Mt=j.update(P),Rt=P.material;if(Y&&(P.boundingSphere!==void 0?(P.boundingSphere===null&&P.computeBoundingSphere(),Ct.copy(P.boundingSphere.center)):(Mt.boundingSphere===null&&Mt.computeBoundingSphere(),Ct.copy(Mt.boundingSphere.center)),Ct.applyMatrix4(P.matrixWorld).applyMatrix4(vt)),Array.isArray(Rt)){let It=Mt.groups;for(let zt=0,Vt=It.length;zt<Vt;zt++){let Pt=It[zt],Jt=Rt[Pt.materialIndex];Jt&&Jt.visible&&f.push(P,Mt,Jt,q,Ct.z,Pt)}}else Rt.visible&&f.push(P,Mt,Rt,q,Ct.z,null)}}let ft=P.children;for(let Mt=0,Rt=ft.length;Mt<Rt;Mt++)ma(ft[Mt],G,q,Y)}function oh(P,G,q,Y){let W=P.opaque,ft=P.transmissive,Mt=P.transparent;h.setupLightsView(q),it===!0&&ct.setGlobalState(M.clippingPlanes,q),Y&&at.viewport(A.copy(Y)),W.length>0&&Hr(W,G,q),ft.length>0&&Hr(ft,G,q),Mt.length>0&&Hr(Mt,G,q),at.buffers.depth.setTest(!0),at.buffers.depth.setMask(!0),at.buffers.color.setMask(!0),at.setPolygonOffset(!1)}function ah(P,G,q,Y){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;h.state.transmissionRenderTarget[Y.id]===void 0&&(h.state.transmissionRenderTarget[Y.id]=new hn(1,1,{generateMipmaps:!0,type:tt.has("EXT_color_buffer_half_float")||tt.has("EXT_color_buffer_float")?ji:Dn,minFilter:ni,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Zt.workingColorSpace}));let ft=h.state.transmissionRenderTarget[Y.id],Mt=Y.viewport||A;ft.setSize(Mt.z,Mt.w);let Rt=M.getRenderTarget();M.setRenderTarget(ft),M.getClearColor(F),U=M.getClearAlpha(),U<1&&M.setClearColor(16777215,.5),M.clear(),K&&Nt.render(q);let It=M.toneMapping;M.toneMapping=yi;let zt=Y.viewport;if(Y.viewport!==void 0&&(Y.viewport=void 0),h.setupLightsView(Y),it===!0&&ct.setGlobalState(M.clippingPlanes,Y),Hr(P,q,Y),D.updateMultisampleRenderTarget(ft),D.updateRenderTargetMipmap(ft),tt.has("WEBGL_multisampled_render_to_texture")===!1){let Vt=!1;for(let Pt=0,Jt=G.length;Pt<Jt;Pt++){let ae=G[Pt],le=ae.object,qe=ae.geometry,Qt=ae.material,Lt=ae.group;if(Qt.side===on&&le.layers.test(Y.layers)){let Zn=Qt.side;Qt.side=ge,Qt.needsUpdate=!0,lh(le,q,Y,qe,Qt,Lt),Qt.side=Zn,Qt.needsUpdate=!0,Vt=!0}}Vt===!0&&(D.updateMultisampleRenderTarget(ft),D.updateRenderTargetMipmap(ft))}M.setRenderTarget(Rt),M.setClearColor(F,U),zt!==void 0&&(Y.viewport=zt),M.toneMapping=It}function Hr(P,G,q){let Y=G.isScene===!0?G.overrideMaterial:null;for(let W=0,ft=P.length;W<ft;W++){let Mt=P[W],Rt=Mt.object,It=Mt.geometry,zt=Y===null?Mt.material:Y,Vt=Mt.group;Rt.layers.test(q.layers)&&lh(Rt,G,q,It,zt,Vt)}}function lh(P,G,q,Y,W,ft){P.onBeforeRender(M,G,q,Y,W,ft),P.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,P.matrixWorld),P.normalMatrix.getNormalMatrix(P.modelViewMatrix),W.onBeforeRender(M,G,q,Y,P,ft),W.transparent===!0&&W.side===on&&W.forceSinglePass===!1?(W.side=ge,W.needsUpdate=!0,M.renderBufferDirect(q,G,Y,W,P,ft),W.side=Mi,W.needsUpdate=!0,M.renderBufferDirect(q,G,Y,W,P,ft),W.side=on):M.renderBufferDirect(q,G,Y,W,P,ft),P.onAfterRender(M,G,q,Y,W,ft)}function Gr(P,G,q){G.isScene!==!0&&(G=Ot);let Y=lt.get(P),W=h.state.lights,ft=h.state.shadowsArray,Mt=W.state.version,Rt=wt.getParameters(P,W.state,ft,G,q),It=wt.getProgramCacheKey(Rt),zt=Y.programs;Y.environment=P.isMeshStandardMaterial?G.environment:null,Y.fog=G.fog,Y.envMap=(P.isMeshStandardMaterial?H:E).get(P.envMap||Y.environment),Y.envMapRotation=Y.environment!==null&&P.envMap===null?G.environmentRotation:P.envMapRotation,zt===void 0&&(P.addEventListener("dispose",kt),zt=new Map,Y.programs=zt);let Vt=zt.get(It);if(Vt!==void 0){if(Y.currentProgram===Vt&&Y.lightsStateVersion===Mt)return hh(P,Rt),Vt}else Rt.uniforms=wt.getUniforms(P),P.onBeforeCompile(Rt,M),Vt=wt.acquireProgram(Rt,It),zt.set(It,Vt),Y.uniforms=Rt.uniforms;let Pt=Y.uniforms;return(!P.isShaderMaterial&&!P.isRawShaderMaterial||P.clipping===!0)&&(Pt.clippingPlanes=ct.uniform),hh(P,Rt),Y.needsLights=sd(P),Y.lightsStateVersion=Mt,Y.needsLights&&(Pt.ambientLightColor.value=W.state.ambient,Pt.lightProbe.value=W.state.probe,Pt.directionalLights.value=W.state.directional,Pt.directionalLightShadows.value=W.state.directionalShadow,Pt.spotLights.value=W.state.spot,Pt.spotLightShadows.value=W.state.spotShadow,Pt.rectAreaLights.value=W.state.rectArea,Pt.ltc_1.value=W.state.rectAreaLTC1,Pt.ltc_2.value=W.state.rectAreaLTC2,Pt.pointLights.value=W.state.point,Pt.pointLightShadows.value=W.state.pointShadow,Pt.hemisphereLights.value=W.state.hemi,Pt.directionalShadowMap.value=W.state.directionalShadowMap,Pt.directionalShadowMatrix.value=W.state.directionalShadowMatrix,Pt.spotShadowMap.value=W.state.spotShadowMap,Pt.spotLightMatrix.value=W.state.spotLightMatrix,Pt.spotLightMap.value=W.state.spotLightMap,Pt.pointShadowMap.value=W.state.pointShadowMap,Pt.pointShadowMatrix.value=W.state.pointShadowMatrix),Y.currentProgram=Vt,Y.uniformsList=null,Vt}function ch(P){if(P.uniformsList===null){let G=P.currentProgram.getUniforms();P.uniformsList=Ps.seqWithValue(G.seq,P.uniforms)}return P.uniformsList}function hh(P,G){let q=lt.get(P);q.outputColorSpace=G.outputColorSpace,q.batching=G.batching,q.batchingColor=G.batchingColor,q.instancing=G.instancing,q.instancingColor=G.instancingColor,q.instancingMorph=G.instancingMorph,q.skinning=G.skinning,q.morphTargets=G.morphTargets,q.morphNormals=G.morphNormals,q.morphColors=G.morphColors,q.morphTargetsCount=G.morphTargetsCount,q.numClippingPlanes=G.numClippingPlanes,q.numIntersection=G.numClipIntersection,q.vertexAlphas=G.vertexAlphas,q.vertexTangents=G.vertexTangents,q.toneMapping=G.toneMapping}function nd(P,G,q,Y,W){G.isScene!==!0&&(G=Ot),D.resetTextureUnits();let ft=G.fog,Mt=Y.isMeshStandardMaterial?G.environment:null,Rt=T===null?M.outputColorSpace:T.isXRRenderTarget===!0?T.texture.colorSpace:Xs,It=(Y.isMeshStandardMaterial?H:E).get(Y.envMap||Mt),zt=Y.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,Vt=!!q.attributes.tangent&&(!!Y.normalMap||Y.anisotropy>0),Pt=!!q.morphAttributes.position,Jt=!!q.morphAttributes.normal,ae=!!q.morphAttributes.color,le=yi;Y.toneMapped&&(T===null||T.isXRRenderTarget===!0)&&(le=M.toneMapping);let qe=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,Qt=qe!==void 0?qe.length:0,Lt=lt.get(Y),Zn=h.state.lights;if(it===!0&&(mt===!0||P!==_)){let vn=P===_&&Y.id===v;ct.setState(Y,P,vn)}let te=!1;Y.version===Lt.__version?(Lt.needsLights&&Lt.lightsStateVersion!==Zn.state.version||Lt.outputColorSpace!==Rt||W.isBatchedMesh&&Lt.batching===!1||!W.isBatchedMesh&&Lt.batching===!0||W.isBatchedMesh&&Lt.batchingColor===!0&&W.colorTexture===null||W.isBatchedMesh&&Lt.batchingColor===!1&&W.colorTexture!==null||W.isInstancedMesh&&Lt.instancing===!1||!W.isInstancedMesh&&Lt.instancing===!0||W.isSkinnedMesh&&Lt.skinning===!1||!W.isSkinnedMesh&&Lt.skinning===!0||W.isInstancedMesh&&Lt.instancingColor===!0&&W.instanceColor===null||W.isInstancedMesh&&Lt.instancingColor===!1&&W.instanceColor!==null||W.isInstancedMesh&&Lt.instancingMorph===!0&&W.morphTexture===null||W.isInstancedMesh&&Lt.instancingMorph===!1&&W.morphTexture!==null||Lt.envMap!==It||Y.fog===!0&&Lt.fog!==ft||Lt.numClippingPlanes!==void 0&&(Lt.numClippingPlanes!==ct.numPlanes||Lt.numIntersection!==ct.numIntersection)||Lt.vertexAlphas!==zt||Lt.vertexTangents!==Vt||Lt.morphTargets!==Pt||Lt.morphNormals!==Jt||Lt.morphColors!==ae||Lt.toneMapping!==le||Lt.morphTargetsCount!==Qt)&&(te=!0):(te=!0,Lt.__version=Y.version);let Cn=Lt.currentProgram;te===!0&&(Cn=Gr(Y,G,W));let cs=!1,nn=!1,ir=!1,ce=Cn.getUniforms(),zn=Lt.uniforms;if(at.useProgram(Cn.program)&&(cs=!0,nn=!0,ir=!0),Y.id!==v&&(v=Y.id,nn=!0),cs||_!==P){at.buffers.depth.getReversed()?(ot.copy(P.projectionMatrix),cp(ot),hp(ot),ce.setValue(B,"projectionMatrix",ot)):ce.setValue(B,"projectionMatrix",P.projectionMatrix),ce.setValue(B,"viewMatrix",P.matrixWorldInverse);let hi=ce.map.cameraPosition;hi!==void 0&&hi.setValue(B,Ut.setFromMatrixPosition(P.matrixWorld)),ht.logarithmicDepthBuffer&&ce.setValue(B,"logDepthBufFC",2/(Math.log(P.far+1)/Math.LN2)),(Y.isMeshPhongMaterial||Y.isMeshToonMaterial||Y.isMeshLambertMaterial||Y.isMeshBasicMaterial||Y.isMeshStandardMaterial||Y.isShaderMaterial)&&ce.setValue(B,"isOrthographic",P.isOrthographicCamera===!0),_!==P&&(_=P,nn=!0,ir=!0)}if(W.isSkinnedMesh){ce.setOptional(B,W,"bindMatrix"),ce.setOptional(B,W,"bindMatrixInverse");let vn=W.skeleton;vn&&(vn.boneTexture===null&&vn.computeBoneTexture(),ce.setValue(B,"boneTexture",vn.boneTexture,D))}W.isBatchedMesh&&(ce.setOptional(B,W,"batchingTexture"),ce.setValue(B,"batchingTexture",W._matricesTexture,D),ce.setOptional(B,W,"batchingIdTexture"),ce.setValue(B,"batchingIdTexture",W._indirectTexture,D),ce.setOptional(B,W,"batchingColorTexture"),W._colorsTexture!==null&&ce.setValue(B,"batchingColorTexture",W._colorsTexture,D));let sr=q.morphAttributes;if((sr.position!==void 0||sr.normal!==void 0||sr.color!==void 0)&&Bt.update(W,q,Cn),(nn||Lt.receiveShadow!==W.receiveShadow)&&(Lt.receiveShadow=W.receiveShadow,ce.setValue(B,"receiveShadow",W.receiveShadow)),Y.isMeshGouraudMaterial&&Y.envMap!==null&&(zn.envMap.value=It,zn.flipEnvMap.value=It.isCubeTexture&&It.isRenderTargetTexture===!1?-1:1),Y.isMeshStandardMaterial&&Y.envMap===null&&G.environment!==null&&(zn.envMapIntensity.value=G.environmentIntensity),nn&&(ce.setValue(B,"toneMappingExposure",M.toneMappingExposure),Lt.needsLights&&id(zn,ir),ft&&Y.fog===!0&&ut.refreshFogUniforms(zn,ft),ut.refreshMaterialUniforms(zn,Y,L,N,h.state.transmissionRenderTarget[P.id]),Ps.upload(B,ch(Lt),zn,D)),Y.isShaderMaterial&&Y.uniformsNeedUpdate===!0&&(Ps.upload(B,ch(Lt),zn,D),Y.uniformsNeedUpdate=!1),Y.isSpriteMaterial&&ce.setValue(B,"center",W.center),ce.setValue(B,"modelViewMatrix",W.modelViewMatrix),ce.setValue(B,"normalMatrix",W.normalMatrix),ce.setValue(B,"modelMatrix",W.matrixWorld),Y.isShaderMaterial||Y.isRawShaderMaterial){let vn=Y.uniformsGroups;for(let hi=0,ui=vn.length;hi<ui;hi++){let uh=vn[hi];V.update(uh,Cn),V.bind(uh,Cn)}}return Cn}function id(P,G){P.ambientLightColor.needsUpdate=G,P.lightProbe.needsUpdate=G,P.directionalLights.needsUpdate=G,P.directionalLightShadows.needsUpdate=G,P.pointLights.needsUpdate=G,P.pointLightShadows.needsUpdate=G,P.spotLights.needsUpdate=G,P.spotLightShadows.needsUpdate=G,P.rectAreaLights.needsUpdate=G,P.hemisphereLights.needsUpdate=G}function sd(P){return P.isMeshLambertMaterial||P.isMeshToonMaterial||P.isMeshPhongMaterial||P.isMeshStandardMaterial||P.isShadowMaterial||P.isShaderMaterial&&P.lights===!0}this.getActiveCubeFace=function(){return S},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return T},this.setRenderTargetTextures=function(P,G,q){lt.get(P.texture).__webglTexture=G,lt.get(P.depthTexture).__webglTexture=q;let Y=lt.get(P);Y.__hasExternalTextures=!0,Y.__autoAllocateDepthBuffer=q===void 0,Y.__autoAllocateDepthBuffer||tt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),Y.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(P,G){let q=lt.get(P);q.__webglFramebuffer=G,q.__useDefaultFramebuffer=G===void 0},this.setRenderTarget=function(P,G=0,q=0){T=P,S=G,R=q;let Y=!0,W=null,ft=!1,Mt=!1;if(P){let It=lt.get(P);if(It.__useDefaultFramebuffer!==void 0)at.bindFramebuffer(B.FRAMEBUFFER,null),Y=!1;else if(It.__webglFramebuffer===void 0)D.setupRenderTarget(P);else if(It.__hasExternalTextures)D.rebindTextures(P,lt.get(P.texture).__webglTexture,lt.get(P.depthTexture).__webglTexture);else if(P.depthBuffer){let Pt=P.depthTexture;if(It.__boundDepthTexture!==Pt){if(Pt!==null&&lt.has(Pt)&&(P.width!==Pt.image.width||P.height!==Pt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");D.setupDepthRenderbuffer(P)}}let zt=P.texture;(zt.isData3DTexture||zt.isDataArrayTexture||zt.isCompressedArrayTexture)&&(Mt=!0);let Vt=lt.get(P).__webglFramebuffer;P.isWebGLCubeRenderTarget?(Array.isArray(Vt[G])?W=Vt[G][q]:W=Vt[G],ft=!0):P.samples>0&&D.useMultisampledRTT(P)===!1?W=lt.get(P).__webglMultisampledFramebuffer:Array.isArray(Vt)?W=Vt[q]:W=Vt,A.copy(P.viewport),O.copy(P.scissor),C=P.scissorTest}else A.copy(Q).multiplyScalar(L).floor(),O.copy(St).multiplyScalar(L).floor(),C=Dt;if(at.bindFramebuffer(B.FRAMEBUFFER,W)&&Y&&at.drawBuffers(P,W),at.viewport(A),at.scissor(O),at.setScissorTest(C),ft){let It=lt.get(P.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+G,It.__webglTexture,q)}else if(Mt){let It=lt.get(P.texture),zt=G||0;B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,It.__webglTexture,q||0,zt)}v=-1},this.readRenderTargetPixels=function(P,G,q,Y,W,ft,Mt){if(!(P&&P.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Rt=lt.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&Mt!==void 0&&(Rt=Rt[Mt]),Rt){at.bindFramebuffer(B.FRAMEBUFFER,Rt);try{let It=P.texture,zt=It.format,Vt=It.type;if(!ht.textureFormatReadable(zt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ht.textureTypeReadable(Vt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}G>=0&&G<=P.width-Y&&q>=0&&q<=P.height-W&&B.readPixels(G,q,Y,W,Gt.convert(zt),Gt.convert(Vt),ft)}finally{let It=T!==null?lt.get(T).__webglFramebuffer:null;at.bindFramebuffer(B.FRAMEBUFFER,It)}}},this.readRenderTargetPixelsAsync=async function(P,G,q,Y,W,ft,Mt){if(!(P&&P.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Rt=lt.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&Mt!==void 0&&(Rt=Rt[Mt]),Rt){let It=P.texture,zt=It.format,Vt=It.type;if(!ht.textureFormatReadable(zt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ht.textureTypeReadable(Vt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(G>=0&&G<=P.width-Y&&q>=0&&q<=P.height-W){at.bindFramebuffer(B.FRAMEBUFFER,Rt);let Pt=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,Pt),B.bufferData(B.PIXEL_PACK_BUFFER,ft.byteLength,B.STREAM_READ),B.readPixels(G,q,Y,W,Gt.convert(zt),Gt.convert(Vt),0);let Jt=T!==null?lt.get(T).__webglFramebuffer:null;at.bindFramebuffer(B.FRAMEBUFFER,Jt);let ae=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await lp(B,ae,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,Pt),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,ft),B.deleteBuffer(Pt),B.deleteSync(ae),ft}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(P,G=null,q=0){P.isTexture!==!0&&(fr("WebGLRenderer: copyFramebufferToTexture function signature has changed."),G=arguments[0]||null,P=arguments[1]);let Y=Math.pow(2,-q),W=Math.floor(P.image.width*Y),ft=Math.floor(P.image.height*Y),Mt=G!==null?G.x:0,Rt=G!==null?G.y:0;D.setTexture2D(P,0),B.copyTexSubImage2D(B.TEXTURE_2D,q,0,0,Mt,Rt,W,ft),at.unbindTexture()},this.copyTextureToTexture=function(P,G,q=null,Y=null,W=0){P.isTexture!==!0&&(fr("WebGLRenderer: copyTextureToTexture function signature has changed."),Y=arguments[0]||null,P=arguments[1],G=arguments[2],W=arguments[3]||0,q=null);let ft,Mt,Rt,It,zt,Vt,Pt,Jt,ae,le=P.isCompressedTexture?P.mipmaps[W]:P.image;q!==null?(ft=q.max.x-q.min.x,Mt=q.max.y-q.min.y,Rt=q.isBox3?q.max.z-q.min.z:1,It=q.min.x,zt=q.min.y,Vt=q.isBox3?q.min.z:0):(ft=le.width,Mt=le.height,Rt=le.depth||1,It=0,zt=0,Vt=0),Y!==null?(Pt=Y.x,Jt=Y.y,ae=Y.z):(Pt=0,Jt=0,ae=0);let qe=Gt.convert(G.format),Qt=Gt.convert(G.type),Lt;G.isData3DTexture?(D.setTexture3D(G,0),Lt=B.TEXTURE_3D):G.isDataArrayTexture||G.isCompressedArrayTexture?(D.setTexture2DArray(G,0),Lt=B.TEXTURE_2D_ARRAY):(D.setTexture2D(G,0),Lt=B.TEXTURE_2D),B.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,G.flipY),B.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),B.pixelStorei(B.UNPACK_ALIGNMENT,G.unpackAlignment);let Zn=B.getParameter(B.UNPACK_ROW_LENGTH),te=B.getParameter(B.UNPACK_IMAGE_HEIGHT),Cn=B.getParameter(B.UNPACK_SKIP_PIXELS),cs=B.getParameter(B.UNPACK_SKIP_ROWS),nn=B.getParameter(B.UNPACK_SKIP_IMAGES);B.pixelStorei(B.UNPACK_ROW_LENGTH,le.width),B.pixelStorei(B.UNPACK_IMAGE_HEIGHT,le.height),B.pixelStorei(B.UNPACK_SKIP_PIXELS,It),B.pixelStorei(B.UNPACK_SKIP_ROWS,zt),B.pixelStorei(B.UNPACK_SKIP_IMAGES,Vt);let ir=P.isDataArrayTexture||P.isData3DTexture,ce=G.isDataArrayTexture||G.isData3DTexture;if(P.isRenderTargetTexture||P.isDepthTexture){let zn=lt.get(P),sr=lt.get(G),vn=lt.get(zn.__renderTarget),hi=lt.get(sr.__renderTarget);at.bindFramebuffer(B.READ_FRAMEBUFFER,vn.__webglFramebuffer),at.bindFramebuffer(B.DRAW_FRAMEBUFFER,hi.__webglFramebuffer);for(let ui=0;ui<Rt;ui++)ir&&B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,lt.get(P).__webglTexture,W,Vt+ui),P.isDepthTexture?(ce&&B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,lt.get(G).__webglTexture,W,ae+ui),B.blitFramebuffer(It,zt,ft,Mt,Pt,Jt,ft,Mt,B.DEPTH_BUFFER_BIT,B.NEAREST)):ce?B.copyTexSubImage3D(Lt,W,Pt,Jt,ae+ui,It,zt,ft,Mt):B.copyTexSubImage2D(Lt,W,Pt,Jt,ae+ui,It,zt,ft,Mt);at.bindFramebuffer(B.READ_FRAMEBUFFER,null),at.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else ce?P.isDataTexture||P.isData3DTexture?B.texSubImage3D(Lt,W,Pt,Jt,ae,ft,Mt,Rt,qe,Qt,le.data):G.isCompressedArrayTexture?B.compressedTexSubImage3D(Lt,W,Pt,Jt,ae,ft,Mt,Rt,qe,le.data):B.texSubImage3D(Lt,W,Pt,Jt,ae,ft,Mt,Rt,qe,Qt,le):P.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,W,Pt,Jt,ft,Mt,qe,Qt,le.data):P.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,W,Pt,Jt,le.width,le.height,qe,le.data):B.texSubImage2D(B.TEXTURE_2D,W,Pt,Jt,ft,Mt,qe,Qt,le);B.pixelStorei(B.UNPACK_ROW_LENGTH,Zn),B.pixelStorei(B.UNPACK_IMAGE_HEIGHT,te),B.pixelStorei(B.UNPACK_SKIP_PIXELS,Cn),B.pixelStorei(B.UNPACK_SKIP_ROWS,cs),B.pixelStorei(B.UNPACK_SKIP_IMAGES,nn),W===0&&G.generateMipmaps&&B.generateMipmap(Lt),at.unbindTexture()},this.copyTextureToTexture3D=function(P,G,q=null,Y=null,W=0){return P.isTexture!==!0&&(fr("WebGLRenderer: copyTextureToTexture3D function signature has changed."),q=arguments[0]||null,Y=arguments[1]||null,P=arguments[2],G=arguments[3],W=arguments[4]||0),fr('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(P,G,q,Y,W)},this.initRenderTarget=function(P){lt.get(P).__webglFramebuffer===void 0&&D.setupRenderTarget(P)},this.initTexture=function(P){P.isCubeTexture?D.setTextureCube(P,0):P.isData3DTexture?D.setTexture3D(P,0):P.isDataArrayTexture||P.isCompressedArrayTexture?D.setTexture2DArray(P,0):D.setTexture2D(P,0),at.unbindTexture()},this.resetState=function(){S=0,R=0,T=null,at.reset(),oe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ii}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=Zt._getDrawingBufferColorSpace(t),e.unpackColorSpace=Zt._getUnpackColorSpace()}},Ei=class n{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ft(t),this.density=e}clone(){return new n(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}},No=class n{constructor(t,e=1,i=1e3){this.isFog=!0,this.name="",this.color=new Ft(t),this.near=e,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},wr=class extends ve{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new We,this.environmentIntensity=1,this.environmentRotation=new We,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var Ln=class extends Ze{constructor(t=null,e=1,i=1,s,r,o,a,l,c=ln,u=ln,d,p){super(null,o,a,l,c,u,s,r,d,p),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Fo=class extends cn{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},ws=new jt,fu=new jt,uo=[],du=new _e,sx=new jt,cr=new Xt,hr=new ri,zs=class extends Xt{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Fo(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,sx)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new _e),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,ws),du.copy(t.boundingBox).applyMatrix4(ws),this.boundingBox.union(du)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ri),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,ws),hr.copy(t.boundingSphere).applyMatrix4(ws),this.boundingSphere.union(hr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=t*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(t,e){let i=this.matrixWorld,s=this.count;if(cr.geometry=this.geometry,cr.material=this.material,cr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),hr.copy(this.boundingSphere),hr.applyMatrix4(i),t.ray.intersectsSphere(hr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,ws),fu.multiplyMatrices(i,ws),cr.matrixWorld=fu,cr.raycast(t,uo);for(let o=0,a=uo.length;o<a;o++){let l=uo[o];l.instanceId=r,l.object=this,e.push(l)}uo.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Fo(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Ln(new Float32Array(s*this.count),s,this.count,Pr,Mn));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<i.length;c++)o+=i[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;r[l]=a,r.set(i,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var Ai=class extends Ze{constructor(t,e,i,s,r,o,a,l,c){super(t,e,i,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},bn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)i=this.getPoint(o/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let i=this.getLengths(),s=0,r=i.length,o;e?o=e:o=t*i[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=i[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===o)return s/(r-1);let u=i[s],p=i[s+1]-u,m=(o-u)/p;return(s+m)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new dt:new z);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e){let i=new z,s=[],r=[],o=[],a=new z,l=new jt;for(let m=0;m<=t;m++){let g=m/t;s[m]=this.getTangentAt(g,new z)}r[0]=new z,o[0]=new z;let c=Number.MAX_VALUE,u=Math.abs(s[0].x),d=Math.abs(s[0].y),p=Math.abs(s[0].z);u<=c&&(c=u,i.set(1,0,0)),d<=c&&(c=d,i.set(0,1,0)),p<=c&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let m=1;m<=t;m++){if(r[m]=r[m-1].clone(),o[m]=o[m-1].clone(),a.crossVectors(s[m-1],s[m]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(Ce(s[m-1].dot(s[m]),-1,1));r[m].applyMatrix4(l.makeRotationAxis(a,g))}o[m].crossVectors(s[m],r[m])}if(e===!0){let m=Math.acos(Ce(r[0].dot(r[t]),-1,1));m/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(m=-m);for(let g=1;g<=t;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],m*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},Tr=class extends bn{constructor(t=0,e=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new dt){let i=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),d=Math.sin(this.aRotation),p=l-this.aX,m=c-this.aY;l=p*u-m*d+this.aX,c=p*d+m*u+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},$l=class extends Tr{constructor(t,e,i,s,r,o){super(t,e,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Tc(){let n=0,t=0,e=0,i=0;function s(r,o,a,l){n=r,t=a,e=-3*r+3*o-2*a-l,i=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,u,d){let p=(o-r)/c-(a-r)/(c+u)+(a-o)/u,m=(a-o)/u-(l-o)/(u+d)+(l-a)/d;p*=u,m*=u,s(o,a,p,m)},calc:function(r){let o=r*r,a=o*r;return n+t*r+e*o+i*a}}}var fo=new z,Wa=new Tc,Xa=new Tc,qa=new Tc,Ci=class extends bn{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new z){let i=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,u;this.closed||a>0?c=s[(a-1)%r]:(fo.subVectors(s[0],s[1]).add(s[0]),c=fo);let d=s[a%r],p=s[(a+1)%r];if(this.closed||a+2<r?u=s[(a+2)%r]:(fo.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=fo),this.curveType==="centripetal"||this.curveType==="chordal"){let m=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(d),m),x=Math.pow(d.distanceToSquared(p),m),f=Math.pow(p.distanceToSquared(u),m);x<1e-4&&(x=1),g<1e-4&&(g=x),f<1e-4&&(f=x),Wa.initNonuniformCatmullRom(c.x,d.x,p.x,u.x,g,x,f),Xa.initNonuniformCatmullRom(c.y,d.y,p.y,u.y,g,x,f),qa.initNonuniformCatmullRom(c.z,d.z,p.z,u.z,g,x,f)}else this.curveType==="catmullrom"&&(Wa.initCatmullRom(c.x,d.x,p.x,u.x,this.tension),Xa.initCatmullRom(c.y,d.y,p.y,u.y,this.tension),qa.initCatmullRom(c.z,d.z,p.z,u.z,this.tension));return i.set(Wa.calc(l),Xa.calc(l),qa.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new z().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function pu(n,t,e,i,s){let r=(i-t)*.5,o=(s-e)*.5,a=n*n,l=n*a;return(2*e-2*i+r+o)*l+(-3*e+3*i-2*r-o)*a+r*n+e}function rx(n,t){let e=1-n;return e*e*t}function ox(n,t){return 2*(1-n)*n*t}function ax(n,t){return n*n*t}function xr(n,t,e,i){return rx(n,t)+ox(n,e)+ax(n,i)}function lx(n,t){let e=1-n;return e*e*e*t}function cx(n,t){let e=1-n;return 3*e*e*n*t}function hx(n,t){return 3*(1-n)*n*n*t}function ux(n,t){return n*n*n*t}function _r(n,t,e,i,s){return lx(n,t)+cx(n,e)+hx(n,i)+ux(n,s)}var Oo=class extends bn{constructor(t=new dt,e=new dt,i=new dt,s=new dt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new dt){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(_r(t,s.x,r.x,o.x,a.x),_r(t,s.y,r.y,o.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},jl=class extends bn{constructor(t=new z,e=new z,i=new z,s=new z){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new z){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(_r(t,s.x,r.x,o.x,a.x),_r(t,s.y,r.y,o.y,a.y),_r(t,s.z,r.z,o.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Bo=class extends bn{constructor(t=new dt,e=new dt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new dt){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new dt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Kl=class extends bn{constructor(t=new z,e=new z){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new z){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new z){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},zo=class extends bn{constructor(t=new dt,e=new dt,i=new dt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new dt){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(xr(t,s.x,r.x,o.x),xr(t,s.y,r.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ko=class extends bn{constructor(t=new z,e=new z,i=new z){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new z){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(xr(t,s.x,r.x,o.x),xr(t,s.y,r.y,o.y),xr(t,s.z,r.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Vo=class extends bn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new dt){let i=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],u=s[o>s.length-2?s.length-1:o+1],d=s[o>s.length-3?s.length-1:o+2];return i.set(pu(a,l.x,c.x,u.x,d.x),pu(a,l.y,c.y,u.y,d.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new dt().fromArray(s))}return this}},Ho=Object.freeze({__proto__:null,ArcCurve:$l,CatmullRomCurve3:Ci,CubicBezierCurve:Oo,CubicBezierCurve3:jl,EllipseCurve:Tr,LineCurve:Bo,LineCurve3:Kl,QuadraticBezierCurve:zo,QuadraticBezierCurve3:ko,SplineCurve:Vo}),Ql=class extends bn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ho[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let o=s[r]-i,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let u=l[c];i&&i.equals(u)||(e.push(u),i=u)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(new Ho[s.type]().fromJSON(s))}return this}},Go=class extends Ql{constructor(t){super(),this.type="Path",this.currentPoint=new dt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let i=new Bo(this.currentPoint.clone(),new dt(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,s){let r=new zo(this.currentPoint.clone(),new dt(t,e),new dt(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(t,e,i,s,r,o){let a=new Oo(this.currentPoint.clone(),new dt(t,e),new dt(i,s),new dt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),i=new Vo(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,i,s,r,o),this}absarc(t,e,i,s,r,o){return this.absellipse(t,e,i,i,s,r,o),this}ellipse(t,e,i,s,r,o,a,l){let c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(t+c,e+u,i,s,r,o,a,l),this}absellipse(t,e,i,s,r,o,a,l){let c=new Tr(t,e,i,s,r,o,a,l);if(this.curves.length>0){let d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);let u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}};var oi=class n extends Je{constructor(t=1,e=1,i=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let u=[],d=[],p=[],m=[],g=0,x=[],f=i/2,h=0;b(),o===!1&&(t>0&&y(!0),e>0&&y(!1)),this.setIndex(u),this.setAttribute("position",new ne(d,3)),this.setAttribute("normal",new ne(p,3)),this.setAttribute("uv",new ne(m,2));function b(){let M=new z,I=new z,S=0,R=(e-t)/i;for(let T=0;T<=r;T++){let v=[],_=T/r,A=_*(e-t)+t;for(let O=0;O<=s;O++){let C=O/s,F=C*l+a,U=Math.sin(F),w=Math.cos(F);I.x=A*U,I.y=-_*i+f,I.z=A*w,d.push(I.x,I.y,I.z),M.set(U,R,w).normalize(),p.push(M.x,M.y,M.z),m.push(C,1-_),v.push(g++)}x.push(v)}for(let T=0;T<s;T++)for(let v=0;v<r;v++){let _=x[v][T],A=x[v+1][T],O=x[v+1][T+1],C=x[v][T+1];(t>0||v!==0)&&(u.push(_,A,C),S+=3),(e>0||v!==r-1)&&(u.push(A,O,C),S+=3)}c.addGroup(h,S,0),h+=S}function y(M){let I=g,S=new dt,R=new z,T=0,v=M===!0?t:e,_=M===!0?1:-1;for(let O=1;O<=s;O++)d.push(0,f*_,0),p.push(0,_,0),m.push(.5,.5),g++;let A=g;for(let O=0;O<=s;O++){let F=O/s*l+a,U=Math.cos(F),w=Math.sin(F);R.x=v*w,R.y=f*_,R.z=v*U,d.push(R.x,R.y,R.z),p.push(0,_,0),S.x=U*.5+.5,S.y=w*.5*_+.5,m.push(S.x,S.y),g++}for(let O=0;O<s;O++){let C=I+O,F=A+O;M===!0?u.push(F,F+1,C):u.push(F+1,F,C),T+=3}c.addGroup(h,T,M===!0?1:2),h+=T}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Un=class n extends oi{constructor(t=1,e=1,i=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,i,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new n(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},tc=class n extends Je{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};let r=[],o=[];a(s),c(i),u(),this.setAttribute("position",new ne(r,3)),this.setAttribute("normal",new ne(r.slice(),3)),this.setAttribute("uv",new ne(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(b){let y=new z,M=new z,I=new z;for(let S=0;S<e.length;S+=3)m(e[S+0],y),m(e[S+1],M),m(e[S+2],I),l(y,M,I,b)}function l(b,y,M,I){let S=I+1,R=[];for(let T=0;T<=S;T++){R[T]=[];let v=b.clone().lerp(M,T/S),_=y.clone().lerp(M,T/S),A=S-T;for(let O=0;O<=A;O++)O===0&&T===S?R[T][O]=v:R[T][O]=v.clone().lerp(_,O/A)}for(let T=0;T<S;T++)for(let v=0;v<2*(S-T)-1;v++){let _=Math.floor(v/2);v%2===0?(p(R[T][_+1]),p(R[T+1][_]),p(R[T][_])):(p(R[T][_+1]),p(R[T+1][_+1]),p(R[T+1][_]))}}function c(b){let y=new z;for(let M=0;M<r.length;M+=3)y.x=r[M+0],y.y=r[M+1],y.z=r[M+2],y.normalize().multiplyScalar(b),r[M+0]=y.x,r[M+1]=y.y,r[M+2]=y.z}function u(){let b=new z;for(let y=0;y<r.length;y+=3){b.x=r[y+0],b.y=r[y+1],b.z=r[y+2];let M=f(b)/2/Math.PI+.5,I=h(b)/Math.PI+.5;o.push(M,1-I)}g(),d()}function d(){for(let b=0;b<o.length;b+=6){let y=o[b+0],M=o[b+2],I=o[b+4],S=Math.max(y,M,I),R=Math.min(y,M,I);S>.9&&R<.1&&(y<.2&&(o[b+0]+=1),M<.2&&(o[b+2]+=1),I<.2&&(o[b+4]+=1))}}function p(b){r.push(b.x,b.y,b.z)}function m(b,y){let M=b*3;y.x=t[M+0],y.y=t[M+1],y.z=t[M+2]}function g(){let b=new z,y=new z,M=new z,I=new z,S=new dt,R=new dt,T=new dt;for(let v=0,_=0;v<r.length;v+=9,_+=6){b.set(r[v+0],r[v+1],r[v+2]),y.set(r[v+3],r[v+4],r[v+5]),M.set(r[v+6],r[v+7],r[v+8]),S.set(o[_+0],o[_+1]),R.set(o[_+2],o[_+3]),T.set(o[_+4],o[_+5]),I.copy(b).add(y).add(M).divideScalar(3);let A=f(I);x(S,_+0,b,A),x(R,_+2,y,A),x(T,_+4,M,A)}}function x(b,y,M,I){I<0&&b.x===1&&(o[y]=b.x-1),M.x===0&&M.z===0&&(o[y]=I/2/Math.PI+.5)}function f(b){return Math.atan2(b.z,-b.x)}function h(b){return Math.atan2(-b.y,Math.sqrt(b.x*b.x+b.z*b.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.vertices,t.indices,t.radius,t.details)}};var Er=class extends Go{constructor(t){super(t),this.uuid=Ki(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let i=0,s=this.holes.length;i<s;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(new Go().fromJSON(s))}return this}},fx={triangulate:function(n,t,e=2){let i=t&&t.length,s=i?t[0]*e:n.length,r=Wu(n,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c,u,d,p,m;if(i&&(r=xx(n,t,r,e)),n.length>80*e){a=c=n[0],l=u=n[1];for(let g=e;g<s;g+=e)d=n[g],p=n[g+1],d<a&&(a=d),p<l&&(l=p),d>c&&(c=d),p>u&&(u=p);m=Math.max(c-a,u-l),m=m!==0?32767/m:0}return Ar(r,o,e,a,l,m,0),o}};function Wu(n,t,e,i,s){let r,o;if(s===Cx(n,t,e,i)>0)for(r=t;r<e;r+=i)o=mu(r,n[r],n[r+1],o);else for(r=e-i;r>=t;r-=i)o=mu(r,n[r],n[r+1],o);return o&&jo(o,o.next)&&(Rr(o),o=o.next),o}function Yi(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(jo(e,e.next)||pe(e.prev,e,e.next)===0)){if(Rr(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function Ar(n,t,e,i,s,r,o){if(!n)return;!o&&r&&bx(n,i,s,r);let a=n,l,c;for(;n.prev!==n.next;){if(l=n.prev,c=n.next,r?px(n,i,s,r):dx(n)){t.push(l.i/e|0),t.push(n.i/e|0),t.push(c.i/e|0),Rr(n),n=c.next,a=c.next;continue}if(n=c,n===a){o?o===1?(n=mx(Yi(n),t,e),Ar(n,t,e,i,s,r,2)):o===2&&gx(n,t,e,i,s,r):Ar(Yi(n),t,e,i,s,r,1);break}}}function dx(n){let t=n.prev,e=n,i=n.next;if(pe(t,e,i)>=0)return!1;let s=t.x,r=e.x,o=i.x,a=t.y,l=e.y,c=i.y,u=s<r?s<o?s:o:r<o?r:o,d=a<l?a<c?a:c:l<c?l:c,p=s>r?s>o?s:o:r>o?r:o,m=a>l?a>c?a:c:l>c?l:c,g=i.next;for(;g!==t;){if(g.x>=u&&g.x<=p&&g.y>=d&&g.y<=m&&As(s,a,r,l,o,c,g.x,g.y)&&pe(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function px(n,t,e,i){let s=n.prev,r=n,o=n.next;if(pe(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,u=s.y,d=r.y,p=o.y,m=a<l?a<c?a:c:l<c?l:c,g=u<d?u<p?u:p:d<p?d:p,x=a>l?a>c?a:c:l>c?l:c,f=u>d?u>p?u:p:d>p?d:p,h=ec(m,g,t,e,i),b=ec(x,f,t,e,i),y=n.prevZ,M=n.nextZ;for(;y&&y.z>=h&&M&&M.z<=b;){if(y.x>=m&&y.x<=x&&y.y>=g&&y.y<=f&&y!==s&&y!==o&&As(a,u,l,d,c,p,y.x,y.y)&&pe(y.prev,y,y.next)>=0||(y=y.prevZ,M.x>=m&&M.x<=x&&M.y>=g&&M.y<=f&&M!==s&&M!==o&&As(a,u,l,d,c,p,M.x,M.y)&&pe(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;y&&y.z>=h;){if(y.x>=m&&y.x<=x&&y.y>=g&&y.y<=f&&y!==s&&y!==o&&As(a,u,l,d,c,p,y.x,y.y)&&pe(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;M&&M.z<=b;){if(M.x>=m&&M.x<=x&&M.y>=g&&M.y<=f&&M!==s&&M!==o&&As(a,u,l,d,c,p,M.x,M.y)&&pe(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function mx(n,t,e){let i=n;do{let s=i.prev,r=i.next.next;!jo(s,r)&&Xu(s,i,i.next,r)&&Cr(s,r)&&Cr(r,s)&&(t.push(s.i/e|0),t.push(i.i/e|0),t.push(r.i/e|0),Rr(i),Rr(i.next),i=n=r),i=i.next}while(i!==n);return Yi(i)}function gx(n,t,e,i,s,r){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Tx(o,a)){let l=qu(o,a);o=Yi(o,o.next),l=Yi(l,l.next),Ar(o,t,e,i,s,r,0),Ar(l,t,e,i,s,r,0);return}a=a.next}o=o.next}while(o!==n)}function xx(n,t,e,i){let s=[],r,o,a,l,c;for(r=0,o=t.length;r<o;r++)a=t[r]*i,l=r<o-1?t[r+1]*i:n.length,c=Wu(n,a,l,i,!1),c===c.next&&(c.steiner=!0),s.push(wx(c));for(s.sort(_x),r=0;r<s.length;r++)e=vx(s[r],e);return e}function _x(n,t){return n.x-t.x}function vx(n,t){let e=yx(n,t);if(!e)return t;let i=qu(e,n);return Yi(i,i.next),Yi(e,e.next)}function yx(n,t){let e=t,i=-1/0,s,r=n.x,o=n.y;do{if(o<=e.y&&o>=e.next.y&&e.next.y!==e.y){let p=e.x+(o-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(p<=r&&p>i&&(i=p,s=e.x<e.next.x?e:e.next,p===r))return s}e=e.next}while(e!==t);if(!s)return null;let a=s,l=s.x,c=s.y,u=1/0,d;e=s;do r>=e.x&&e.x>=l&&r!==e.x&&As(o<c?r:i,o,l,c,o<c?i:r,o,e.x,e.y)&&(d=Math.abs(o-e.y)/(r-e.x),Cr(e,n)&&(d<u||d===u&&(e.x>s.x||e.x===s.x&&Mx(s,e)))&&(s=e,u=d)),e=e.next;while(e!==a);return s}function Mx(n,t){return pe(n.prev,n,t.prev)<0&&pe(t.next,n,n.next)<0}function bx(n,t,e,i){let s=n;do s.z===0&&(s.z=ec(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,Sx(s)}function Sx(n){let t,e,i,s,r,o,a,l,c=1;do{for(e=n,n=null,r=null,o=0;e;){for(o++,i=e,a=0,t=0;t<c&&(a++,i=i.nextZ,!!i);t++);for(l=c;a>0||l>0&&i;)a!==0&&(l===0||!i||e.z<=i.z)?(s=e,e=e.nextZ,a--):(s=i,i=i.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;e=i}r.nextZ=null,c*=2}while(o>1);return n}function ec(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function wx(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function As(n,t,e,i,s,r,o,a){return(s-o)*(t-a)>=(n-o)*(r-a)&&(n-o)*(i-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(i-a)}function Tx(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!Ex(n,t)&&(Cr(n,t)&&Cr(t,n)&&Ax(n,t)&&(pe(n.prev,n,t.prev)||pe(n,t.prev,t))||jo(n,t)&&pe(n.prev,n,n.next)>0&&pe(t.prev,t,t.next)>0)}function pe(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function jo(n,t){return n.x===t.x&&n.y===t.y}function Xu(n,t,e,i){let s=mo(pe(n,t,e)),r=mo(pe(n,t,i)),o=mo(pe(e,i,n)),a=mo(pe(e,i,t));return!!(s!==r&&o!==a||s===0&&po(n,e,t)||r===0&&po(n,i,t)||o===0&&po(e,n,i)||a===0&&po(e,t,i))}function po(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function mo(n){return n>0?1:n<0?-1:0}function Ex(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&Xu(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function Cr(n,t){return pe(n.prev,n,n.next)<0?pe(n,t,n.next)>=0&&pe(n,n.prev,t)>=0:pe(n,t,n.prev)<0||pe(n,n.next,t)<0}function Ax(n,t){let e=n,i=!1,s=(n.x+t.x)/2,r=(n.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function qu(n,t){let e=new nc(n.i,n.x,n.y),i=new nc(t.i,t.x,t.y),s=n.next,r=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function mu(n,t,e,i){let s=new nc(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function Rr(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function nc(n,t,e){this.i=n,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function Cx(n,t,e,i){let s=0;for(let r=t,o=e-i;r<e;r+=i)s+=(n[o]-n[r])*(n[r+1]+n[o+1]),o=r;return s}var vr=class n{static area(t){let e=t.length,i=0;for(let s=e-1,r=0;r<e;s=r++)i+=t[s].x*t[r].y-t[r].x*t[s].y;return i*.5}static isClockWise(t){return n.area(t)<0}static triangulateShape(t,e){let i=[],s=[],r=[];gu(t),xu(i,t);let o=t.length;e.forEach(gu);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,xu(i,e[l]);let a=fx.triangulate(i,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function gu(n){let t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function xu(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}var Wo=class n extends Je{constructor(t=new Er([new dt(.5,.5),new dt(-.5,.5),new dt(-.5,-.5),new dt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let i=this,s=[],r=[];for(let a=0,l=t.length;a<l;a++){let c=t[a];o(c)}this.setAttribute("position",new ne(s,3)),this.setAttribute("uv",new ne(r,2)),this.computeVertexNormals();function o(a){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,u=e.steps!==void 0?e.steps:1,d=e.depth!==void 0?e.depth:1,p=e.bevelEnabled!==void 0?e.bevelEnabled:!0,m=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:m-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,f=e.bevelSegments!==void 0?e.bevelSegments:3,h=e.extrudePath,b=e.UVGenerator!==void 0?e.UVGenerator:Rx,y,M=!1,I,S,R,T;h&&(y=h.getSpacedPoints(u),M=!0,p=!1,I=h.computeFrenetFrames(u,!1),S=new z,R=new z,T=new z),p||(f=0,m=0,g=0,x=0);let v=a.extractPoints(c),_=v.shape,A=v.holes;if(!vr.isClockWise(_)){_=_.reverse();for(let K=0,et=A.length;K<et;K++){let B=A[K];vr.isClockWise(B)&&(A[K]=B.reverse())}}let C=vr.triangulateShape(_,A),F=_;for(let K=0,et=A.length;K<et;K++){let B=A[K];_=_.concat(B)}function U(K,et,B){return et||console.error("THREE.ExtrudeGeometry: vec does not exist"),K.clone().addScaledVector(et,B)}let w=_.length,N=C.length;function L(K,et,B){let gt,tt,ht,at=K.x-et.x,Tt=K.y-et.y,lt=B.x-K.x,D=B.y-K.y,E=at*at+Tt*Tt,H=at*D-Tt*lt;if(Math.abs(H)>Number.EPSILON){let J=Math.sqrt(E),nt=Math.sqrt(lt*lt+D*D),j=et.x-Tt/J,wt=et.y+at/J,ut=B.x-D/nt,xt=B.y+lt/nt,qt=((ut-j)*D-(xt-wt)*lt)/(at*D-Tt*lt);gt=j+at*qt-K.x,tt=wt+Tt*qt-K.y;let ct=gt*gt+tt*tt;if(ct<=2)return new dt(gt,tt);ht=Math.sqrt(ct/2)}else{let J=!1;at>Number.EPSILON?lt>Number.EPSILON&&(J=!0):at<-Number.EPSILON?lt<-Number.EPSILON&&(J=!0):Math.sign(Tt)===Math.sign(D)&&(J=!0),J?(gt=-Tt,tt=at,ht=Math.sqrt(E)):(gt=at,tt=Tt,ht=Math.sqrt(E/2))}return new dt(gt/ht,tt/ht)}let k=[];for(let K=0,et=F.length,B=et-1,gt=K+1;K<et;K++,B++,gt++)B===et&&(B=0),gt===et&&(gt=0),k[K]=L(F[K],F[B],F[gt]);let X=[],Q,St=k.concat();for(let K=0,et=A.length;K<et;K++){let B=A[K];Q=[];for(let gt=0,tt=B.length,ht=tt-1,at=gt+1;gt<tt;gt++,ht++,at++)ht===tt&&(ht=0),at===tt&&(at=0),Q[gt]=L(B[gt],B[ht],B[at]);X.push(Q),St=St.concat(Q)}for(let K=0;K<f;K++){let et=K/f,B=m*Math.cos(et*Math.PI/2),gt=g*Math.sin(et*Math.PI/2)+x;for(let tt=0,ht=F.length;tt<ht;tt++){let at=U(F[tt],k[tt],gt);ot(at.x,at.y,-B)}for(let tt=0,ht=A.length;tt<ht;tt++){let at=A[tt];Q=X[tt];for(let Tt=0,lt=at.length;Tt<lt;Tt++){let D=U(at[Tt],Q[Tt],gt);ot(D.x,D.y,-B)}}}let Dt=g+x;for(let K=0;K<w;K++){let et=p?U(_[K],St[K],Dt):_[K];M?(R.copy(I.normals[0]).multiplyScalar(et.x),S.copy(I.binormals[0]).multiplyScalar(et.y),T.copy(y[0]).add(R).add(S),ot(T.x,T.y,T.z)):ot(et.x,et.y,0)}for(let K=1;K<=u;K++)for(let et=0;et<w;et++){let B=p?U(_[et],St[et],Dt):_[et];M?(R.copy(I.normals[K]).multiplyScalar(B.x),S.copy(I.binormals[K]).multiplyScalar(B.y),T.copy(y[K]).add(R).add(S),ot(T.x,T.y,T.z)):ot(B.x,B.y,d/u*K)}for(let K=f-1;K>=0;K--){let et=K/f,B=m*Math.cos(et*Math.PI/2),gt=g*Math.sin(et*Math.PI/2)+x;for(let tt=0,ht=F.length;tt<ht;tt++){let at=U(F[tt],k[tt],gt);ot(at.x,at.y,d+B)}for(let tt=0,ht=A.length;tt<ht;tt++){let at=A[tt];Q=X[tt];for(let Tt=0,lt=at.length;Tt<lt;Tt++){let D=U(at[Tt],Q[Tt],gt);M?ot(D.x,D.y+y[u-1].y,y[u-1].x+B):ot(D.x,D.y,d+B)}}}Z(),it();function Z(){let K=s.length/3;if(p){let et=0,B=w*et;for(let gt=0;gt<N;gt++){let tt=C[gt];vt(tt[2]+B,tt[1]+B,tt[0]+B)}et=u+f*2,B=w*et;for(let gt=0;gt<N;gt++){let tt=C[gt];vt(tt[0]+B,tt[1]+B,tt[2]+B)}}else{for(let et=0;et<N;et++){let B=C[et];vt(B[2],B[1],B[0])}for(let et=0;et<N;et++){let B=C[et];vt(B[0]+w*u,B[1]+w*u,B[2]+w*u)}}i.addGroup(K,s.length/3-K,0)}function it(){let K=s.length/3,et=0;mt(F,et),et+=F.length;for(let B=0,gt=A.length;B<gt;B++){let tt=A[B];mt(tt,et),et+=tt.length}i.addGroup(K,s.length/3-K,1)}function mt(K,et){let B=K.length;for(;--B>=0;){let gt=B,tt=B-1;tt<0&&(tt=K.length-1);for(let ht=0,at=u+f*2;ht<at;ht++){let Tt=w*ht,lt=w*(ht+1),D=et+gt+Tt,E=et+tt+Tt,H=et+tt+lt,J=et+gt+lt;Ut(D,E,H,J)}}}function ot(K,et,B){l.push(K),l.push(et),l.push(B)}function vt(K,et,B){Ct(K),Ct(et),Ct(B);let gt=s.length/3,tt=b.generateTopUV(i,s,gt-3,gt-2,gt-1);Ot(tt[0]),Ot(tt[1]),Ot(tt[2])}function Ut(K,et,B,gt){Ct(K),Ct(et),Ct(gt),Ct(et),Ct(B),Ct(gt);let tt=s.length/3,ht=b.generateSideWallUV(i,s,tt-6,tt-3,tt-2,tt-1);Ot(ht[0]),Ot(ht[1]),Ot(ht[3]),Ot(ht[1]),Ot(ht[2]),Ot(ht[3])}function Ct(K){s.push(l[K*3+0]),s.push(l[K*3+1]),s.push(l[K*3+2])}function Ot(K){r.push(K.x),r.push(K.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return Ix(e,i,t)}static fromJSON(t,e){let i=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];i.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Ho[s.type]().fromJSON(s)),new n(i,t.options)}},Rx={generateTopUV:function(n,t,e,i,s){let r=t[e*3],o=t[e*3+1],a=t[i*3],l=t[i*3+1],c=t[s*3],u=t[s*3+1];return[new dt(r,o),new dt(a,l),new dt(c,u)]},generateSideWallUV:function(n,t,e,i,s,r){let o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[i*3],u=t[i*3+1],d=t[i*3+2],p=t[s*3],m=t[s*3+1],g=t[s*3+2],x=t[r*3],f=t[r*3+1],h=t[r*3+2];return Math.abs(a-u)<Math.abs(o-c)?[new dt(o,1-l),new dt(c,1-d),new dt(p,1-g),new dt(x,1-h)]:[new dt(a,1-l),new dt(u,1-d),new dt(m,1-g),new dt(f,1-h)]}};function Ix(n,t,e){if(e.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];e.shapes.push(r.uuid)}else e.shapes.push(n.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var ks=class n extends tc{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}};var Xo=class n extends Je{constructor(t=.5,e=1,i=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:o},i=Math.max(3,i),s=Math.max(1,s);let a=[],l=[],c=[],u=[],d=t,p=(e-t)/s,m=new z,g=new dt;for(let x=0;x<=s;x++){for(let f=0;f<=i;f++){let h=r+f/i*o;m.x=d*Math.cos(h),m.y=d*Math.sin(h),l.push(m.x,m.y,m.z),c.push(0,0,1),g.x=(m.x/e+1)/2,g.y=(m.y/e+1)/2,u.push(g.x,g.y)}d+=p}for(let x=0;x<s;x++){let f=x*(i+1);for(let h=0;h<i;h++){let b=h+f,y=b,M=b+i+1,I=b+i+2,S=b+1;a.push(y,M,S),a.push(M,I,S)}}this.setIndex(a),this.setAttribute("position",new ne(l,3)),this.setAttribute("normal",new ne(c,3)),this.setAttribute("uv",new ne(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var Oe=class n extends Je{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(o+a,Math.PI),c=0,u=[],d=new z,p=new z,m=[],g=[],x=[],f=[];for(let h=0;h<=i;h++){let b=[],y=h/i,M=0;h===0&&o===0?M=.5/e:h===i&&l===Math.PI&&(M=-.5/e);for(let I=0;I<=e;I++){let S=I/e;d.x=-t*Math.cos(s+S*r)*Math.sin(o+y*a),d.y=t*Math.cos(o+y*a),d.z=t*Math.sin(s+S*r)*Math.sin(o+y*a),g.push(d.x,d.y,d.z),p.copy(d).normalize(),x.push(p.x,p.y,p.z),f.push(S+M,1-y),b.push(c++)}u.push(b)}for(let h=0;h<i;h++)for(let b=0;b<e;b++){let y=u[h][b+1],M=u[h][b],I=u[h+1][b],S=u[h+1][b+1];(h!==0||o>0)&&m.push(y,M,S),(h!==i-1||l<Math.PI)&&m.push(M,I,S)}this.setIndex(m),this.setAttribute("position",new ne(g,3)),this.setAttribute("normal",new ne(x,3)),this.setAttribute("uv",new ne(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Vs=class n extends Je{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);let o=[],a=[],l=[],c=[],u=new z,d=new z,p=new z;for(let m=0;m<=i;m++)for(let g=0;g<=s;g++){let x=g/s*r,f=m/i*Math.PI*2;d.x=(t+e*Math.cos(f))*Math.cos(x),d.y=(t+e*Math.cos(f))*Math.sin(x),d.z=e*Math.sin(f),a.push(d.x,d.y,d.z),u.x=t*Math.cos(x),u.y=t*Math.sin(x),p.subVectors(d,u).normalize(),l.push(p.x,p.y,p.z),c.push(g/s),c.push(m/i)}for(let m=1;m<=i;m++)for(let g=1;g<=s;g++){let x=(s+1)*m+g-1,f=(s+1)*(m-1)+g-1,h=(s+1)*(m-1)+g,b=(s+1)*m+g;o.push(x,f,b),o.push(f,h,b)}this.setIndex(o),this.setAttribute("position",new ne(a,3)),this.setAttribute("normal",new ne(l,3)),this.setAttribute("uv",new ne(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var Zi=class n extends Je{constructor(t=new ko(new z(-1,-1,0),new z(-1,1,0),new z(1,1,0)),e=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:i,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new z,l=new z,c=new dt,u=new z,d=[],p=[],m=[],g=[];x(),this.setIndex(g),this.setAttribute("position",new ne(d,3)),this.setAttribute("normal",new ne(p,3)),this.setAttribute("uv",new ne(m,2));function x(){for(let y=0;y<e;y++)f(y);f(r===!1?e:0),b(),h()}function f(y){u=t.getPointAt(y/e,u);let M=o.normals[y],I=o.binormals[y];for(let S=0;S<=s;S++){let R=S/s*Math.PI*2,T=Math.sin(R),v=-Math.cos(R);l.x=v*M.x+T*I.x,l.y=v*M.y+T*I.y,l.z=v*M.z+T*I.z,l.normalize(),p.push(l.x,l.y,l.z),a.x=u.x+i*l.x,a.y=u.y+i*l.y,a.z=u.z+i*l.z,d.push(a.x,a.y,a.z)}}function h(){for(let y=1;y<=e;y++)for(let M=1;M<=s;M++){let I=(s+1)*(y-1)+(M-1),S=(s+1)*y+(M-1),R=(s+1)*y+M,T=(s+1)*(y-1)+M;g.push(I,S,T),g.push(S,R,T)}}function b(){for(let y=0;y<=e;y++)for(let M=0;M<=s;M++)c.x=y/e,c.y=M/s,m.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new n(new Ho[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};var fe=class extends qi{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Ft(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ft(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Lu,this.normalScale=new dt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new We,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function go(n,t,e){return!n||!e&&n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function Px(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var Hs=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=e[++i],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(i=2,r=a);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=e[--i-1],t>=r)break t}o=i,i=0;break e}break n}for(;i<o;){let a=i+o>>>1;t<e[a]?o=a:i=a+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=i[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},ic=class extends Hs{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:mh,endingEnd:mh}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case gh:r=t,a=2*e-i;break;case xh:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case gh:o=t,l=2*i-e;break;case xh:o=1,l=i+s[1]-s[0];break;default:o=t-1,l=e}let c=(i-e)*.5,u=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-i),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,u=this._offsetPrev,d=this._offsetNext,p=this._weightPrev,m=this._weightNext,g=(i-e)/(s-e),x=g*g,f=x*g,h=-p*f+2*p*x-p*g,b=(1+p)*f+(-1.5-2*p)*x+(-.5+p)*g+1,y=(-1-m)*f+(1.5+m)*x+.5*g,M=m*f-m*x;for(let I=0;I!==a;++I)r[I]=h*o[u+I]+b*o[c+I]+y*o[l+I]+M*o[d+I];return r}},sc=class extends Hs{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,u=(i-e)/(s-e),d=1-u;for(let p=0;p!==a;++p)r[p]=o[c+p]*d+o[l+p]*u;return r}},rc=class extends Hs{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Nn=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=go(e,this.TimeBufferType),this.values=go(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:go(t.times,Array),values:go(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new rc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new sc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new ic(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case So:e=this.InterpolantFactoryMethodDiscrete;break;case Dl:e=this.InterpolantFactoryMethodLinear;break;case xa:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return So;case this.InterpolantFactoryMethodLinear:return Dl;case this.InterpolantFactoryMethodSmooth:return xa}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t}return this}trim(t,e){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<t;)++r;for(;o!==-1&&i[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&Px(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===xa,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],u=t[a+1];if(c!==u&&(a!==1||c!==t[0]))if(s)l=!0;else{let d=a*i,p=d-i,m=d+i;for(let g=0;g!==i;++g){let x=e[d+g];if(x!==e[p+g]||x!==e[m+g]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let d=a*i,p=o*i;for(let m=0;m!==i;++m)e[p+m]=e[d+m]}++o}}if(r>0){t[o]=t[r];for(let a=r*i,l=o*i,c=0;c!==i;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};Nn.prototype.TimeBufferType=Float32Array;Nn.prototype.ValueBufferType=Float32Array;Nn.prototype.DefaultInterpolation=Dl;var Ji=class extends Nn{constructor(t,e,i){super(t,e,i)}};Ji.prototype.ValueTypeName="bool";Ji.prototype.ValueBufferType=Array;Ji.prototype.DefaultInterpolation=So;Ji.prototype.InterpolantFactoryMethodLinear=void 0;Ji.prototype.InterpolantFactoryMethodSmooth=void 0;var oc=class extends Nn{};oc.prototype.ValueTypeName="color";var ac=class extends Nn{};ac.prototype.ValueTypeName="number";var lc=class extends Hs{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-e)/(s-e),c=t*a;for(let u=c+a;c!==u;c+=4)Si.slerpFlat(r,0,o,c-a,o,c,l);return r}},qo=class extends Nn{InterpolantFactoryMethodLinear(t){return new lc(this.times,this.values,this.getValueSize(),t)}};qo.prototype.ValueTypeName="quaternion";qo.prototype.InterpolantFactoryMethodSmooth=void 0;var $i=class extends Nn{constructor(t,e,i){super(t,e,i)}};$i.prototype.ValueTypeName="string";$i.prototype.ValueBufferType=Array;$i.prototype.DefaultInterpolation=So;$i.prototype.InterpolantFactoryMethodLinear=void 0;$i.prototype.InterpolantFactoryMethodSmooth=void 0;var cc=class extends Nn{};cc.prototype.ValueTypeName="vector";var hc=class{constructor(t,e,i){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,d){return c.push(u,d),this},this.removeHandler=function(u){let d=c.indexOf(u);return d!==-1&&c.splice(d,2),this},this.getHandler=function(u){for(let d=0,p=c.length;d<p;d+=2){let m=c[d],g=c[d+1];if(m.global&&(m.lastIndex=0),m.test(u))return g}return null}}},Dx=new hc,uc=class{constructor(t){this.manager=t!==void 0?t:Dx,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};uc.DEFAULT_MATERIAL_NAME="__DEFAULT";var Gs=class extends ve{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Ft(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},ai=class extends Gs{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ve.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ft(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},Ya=new jt,_u=new z,vu=new z,Ir=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new dt(512,512),this.map=null,this.mapPass=null,this.matrix=new jt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Sr,this._frameExtents=new dt(1,1),this._viewportCount=1,this._viewports=[new se(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,i=this.matrix;_u.setFromMatrixPosition(t.matrixWorld),e.position.copy(_u),vu.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(vu),e.updateMatrixWorld(),Ya.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ya),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Ya)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},fc=class extends Ir{constructor(){super(new Re(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(t){let e=this.camera,i=Os*2*t.angle*this.focus,s=this.mapSize.width/this.mapSize.height,r=t.distance||e.far;(i!==e.fov||s!==e.aspect||r!==e.far)&&(e.fov=i,e.aspect=s,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}},Yo=class extends Gs{constructor(t,e,i=0,s=Math.PI/3,r=0,o=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(ve.DEFAULT_UP),this.updateMatrix(),this.target=new ve,this.distance=i,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new fc}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}},yu=new jt,ur=new z,Za=new z,dc=class extends Ir{constructor(){super(new Re(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new dt(4,2),this._viewportCount=6,this._viewports=[new se(2,1,1,1),new se(0,1,1,1),new se(3,1,1,1),new se(1,1,1,1),new se(3,0,1,1),new se(1,0,1,1)],this._cubeDirections=[new z(1,0,0),new z(-1,0,0),new z(0,0,1),new z(0,0,-1),new z(0,1,0),new z(0,-1,0)],this._cubeUps=[new z(0,1,0),new z(0,1,0),new z(0,1,0),new z(0,1,0),new z(0,0,1),new z(0,0,-1)]}updateMatrices(t,e=0){let i=this.camera,s=this.matrix,r=t.distance||i.far;r!==i.far&&(i.far=r,i.updateProjectionMatrix()),ur.setFromMatrixPosition(t.matrixWorld),i.position.copy(ur),Za.copy(i.position),Za.add(this._cubeDirections[e]),i.up.copy(this._cubeUps[e]),i.lookAt(Za),i.updateMatrixWorld(),s.makeTranslation(-ur.x,-ur.y,-ur.z),yu.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(yu)}},Ws=class extends Gs{constructor(t,e,i=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new dc}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},pc=class extends Ir{constructor(){super(new Do(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Fn=class extends Gs{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ve.DEFAULT_UP),this.updateMatrix(),this.target=new ve,this.shadow=new pc}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var Ec="\\[\\]\\.:\\/",Lx=new RegExp("["+Ec+"]","g"),Ac="[^"+Ec+"]",Ux="[^"+Ec.replace("\\.","")+"]",Nx=/((?:WC+[\/:])*)/.source.replace("WC",Ac),Fx=/(WCOD+)?/.source.replace("WCOD",Ux),Ox=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ac),Bx=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ac),zx=new RegExp("^"+Nx+Fx+Ox+Bx+"$"),kx=["material","materials","bones","map"],mc=class{constructor(t,e,i){let s=i||ue.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},ue=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Lx,"")}static parseTrackName(t){let e=zx.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);kx.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=i(a.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===c){c=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ue.Composite=mc;ue.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ue.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ue.prototype.GetterByBindingType=[ue.prototype._getValue_direct,ue.prototype._getValue_array,ue.prototype._getValue_arrayElement,ue.prototype._getValue_toArray];ue.prototype.SetterByBindingTypeAndVersioning=[[ue.prototype._setValue_direct,ue.prototype._setValue_direct_setNeedsUpdate,ue.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ue.prototype._setValue_array,ue.prototype._setValue_array_setNeedsUpdate,ue.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ue.prototype._setValue_arrayElement,ue.prototype._setValue_arrayElement_setNeedsUpdate,ue.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ue.prototype._setValue_fromArray,ue.prototype._setValue_fromArray_setNeedsUpdate,ue.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var y_=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");var{sin:Vn,cos:Yu,PI:Zu}=Math,Ee=n=>n-Math.floor(n);function Ju(n,t,e){let i=n.atmosphere,s=t?0:i.rain??e?.rain??+(n.weather==="rain");return{rain:s,wind:t?0:i.wind??e?.wind??0,dust:i.dust??0,splash:s*(i.splash??.55),ripples:s*(i.ripples??.6),mist:t?0:i.mist??+(n.weather==="fog"),leaves:t?0:i.leaves??0,fireflies:t?0:i.fireflies??0}}function $u(){let n=new he,t=new ve;function e(h,b,y,M,I={}){let S=new Ne({color:y,transparent:!0,opacity:M,depthWrite:!1,side:on,...I}),R=new zs(h,S,b);return R.frustumCulled=!1,R.boundingSphere=new ri(new z(0,2,0),12),R.instanceMatrix.setUsage(Nu),n.add(R),(T,v,_,A,O,C,F=0,U=0,w=0)=>{t.position.set(T,v,_),t.scale.set(A,O,C),t.rotation.set(F,U,w),t.updateMatrix(),R.setMatrixAt(R.count++,t.matrix)}}let i=new Uint8Array(4096*4);for(let h=0;h<64;h++)for(let b=0;b<64;b++){let y=Math.max(0,1-Math.hypot(b-31.5,h-31.5)/31.5);i.set([255,255,255,255*y*y],4*(64*h+b))}let s=new Ln(i,64,64);s.magFilter=Ye,s.needsUpdate=!0;let r=new Fe,o=new ks(1,0),a=[0,1,2].map(h=>e(r,220,13495039,.28+h*.11)),l=e(o,1320,14743295,.8),c=e(new Xo(.78,1,32),660,13363199,.62),u=[10730566,15047222,9728809].map(h=>e(o,40,h,1,{transparent:!1,depthWrite:!0})),d=e(r,144,15400959,.29),p=e(r,22,14282495,.32,{map:s}),m=e(o,175,16774335,.88),g=e(o,56,16777108,1),x=e(r,56,16766791,.85,{map:s,blending:bo});function f(h,b,y){for(let S of n.children)S.count=0;let M=h.wind*(1+.22*Vn(b*2.4)),I=y+.009;for(let S=0;S<660*h.rain;S++){let R=S%3,T=-3.6+2.1*R+2*Ee(S*.754877+.1),v=Ee(b*(1.42+.15*R)+Ee(S*.618034)*13),_=6*(Ee(S*.414214+.23)-.5),A=5*(1-v),O=.23*M;if(a[R](_-A*O,I+A,T,.005+.002*R,Math.min(A*2,.105+.046*R),1,0,0,Math.atan(O)),v<.32&&S<660*h.splash){let C=v/.32;for(let F of[-1,1])l(_+F*.084*C,I+.31*C*(1-C),T,.009,.019*(1-C),.009)}if(v<.72&&S<190*h.ripples){let C=.028+.205*v;c(_,I,T,C,C,1,-Zu/2)}}for(let S=0;S<12*Math.abs(h.wind);S++){let R=Ee(b*(.42+.37*Math.abs(h.wind))+S*.618),T=Math.sign(h.wind)*(R*8-4);for(let v=0;v<12;v++){let _=(v-6)*.048;d(T+_,.52+2.5*Ee(S*.417)+.12*Vn(2*(T+_)+S),-1.2+S*.14,.05,.006*Vn(Zu*(v+.5)/12),1,0,0,.24*Yu(2*(T+_)+S))}}for(let S=0;S<120*h.leaves;S++){let R=Ee(b*(.14+.03*Vn(S))+S*.618),T=7*(Ee(S*.75488+R*h.wind*.74)-.5)+.18*Vn(b*3+S);u[S%3](T,I+.05+4.8*(1-R),4*Ee(S*.414)-2.35,.081,.041,.014,b*3+S,S+b,b*2+S)}for(let S=0;S<22*h.mist;S++){let R=14*(Ee(.618*S+b*(.018+.042*h.wind))-.5);p(R,I+.35+1.7*Ee(S*.723)+.16*Vn(S+b),-3+S*.19,7,2.4,1)}for(let S=0;S<175*h.dust;S++){let R=.006+.008*Ee(S*.317);m(6*(Ee(.618*S+b*.045*h.wind)-.5)+.09*Vn(S+b),I+4*Ee(.421*S+b*.048),4*Ee(S*.731)-2,R,R,R)}for(let S=0;S<56*h.fireflies;S++){let R=5.7*(Ee(S*.618)-.5)+.27*Vn(b+S)+M*.22*Vn(.8*b),T=I+.38+2.7*Ee(S*.723)+.22*Yu(1.35*b+S),v=4*Ee(S*.414)-2,_=.011+.008*Vn(3*b+S*8);g(R,T,v,_,_,_),x(R,T,v,19*_,19*_,1)}for(let S of n.children)S.visible=S.count>0,S.instanceMatrix.needsUpdate=!0;return n}return f}var Dr=new z;function Sn(n,t,e,i,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),l=Math.PI/4;Dr.copy(t),Dr[i]=0,Dr.normalize();let c=.5*o/(o+a),u=1-Dr.angleTo(n)/l;return Math.sign(Dr[e])===1?u*c:a/(o+a)+c+c*(1-u)}var Ys=class extends Ie{constructor(t=1,e=1,i=1,s=2,r=.1){if(s=s*2+1,r=Math.min(t/2,e/2,i/2,r),super(1,1,1,s,s,s),s===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let a=new z,l=new z,c=new z(t,e,i).divideScalar(2).subScalar(r),u=this.attributes.position.array,d=this.attributes.normal.array,p=this.attributes.uv.array,m=u.length/6,g=new z,x=.5/s;for(let f=0,h=0;f<u.length;f+=3,h+=2)switch(a.fromArray(u,f),l.copy(a),l.x-=Math.sign(l.x)*x,l.y-=Math.sign(l.y)*x,l.z-=Math.sign(l.z)*x,l.normalize(),u[f+0]=c.x*Math.sign(a.x)+l.x*r,u[f+1]=c.y*Math.sign(a.y)+l.y*r,u[f+2]=c.z*Math.sign(a.z)+l.z*r,d[f+0]=l.x,d[f+1]=l.y,d[f+2]=l.z,Math.floor(f/m)){case 0:g.set(1,0,0),p[h+0]=Sn(g,l,"z","y",r,i),p[h+1]=1-Sn(g,l,"y","z",r,e);break;case 1:g.set(-1,0,0),p[h+0]=1-Sn(g,l,"z","y",r,i),p[h+1]=1-Sn(g,l,"y","z",r,e);break;case 2:g.set(0,1,0),p[h+0]=1-Sn(g,l,"x","z",r,t),p[h+1]=Sn(g,l,"z","x",r,i);break;case 3:g.set(0,-1,0),p[h+0]=1-Sn(g,l,"x","z",r,t),p[h+1]=1-Sn(g,l,"z","x",r,i);break;case 4:g.set(0,0,1),p[h+0]=1-Sn(g,l,"x","y",r,t),p[h+1]=1-Sn(g,l,"y","x",r,e);break;case 5:g.set(0,0,-1),p[h+0]=Sn(g,l,"x","y",r,t),p[h+1]=1-Sn(g,l,"y","x",r,e);break}}};var{sin:un,cos:Js,PI:Ko}=Math,Rc=n=>.5-.5*Js(Ko*Math.max(0,Math.min(1,n))),Ic=["warung","minimarket","mosque","hospital","terminal","ricefield"];function ju(n){let t=new Map;for(let e of n){if(!e.living&&!Ic.includes(e.world))continue;let i=e.living||{},s=i.id||e.world,r=i.reset?{}:t.get(s)||{},o={...r,...i,props:{...r.props,...i.props},set:e.set??r.set,time:e.time??r.time,weather:e.weather??r.weather,builder:e.builder??r.builder},a=r.object?r.open:i.change==="close";o.open=i.change?i.change==="open":o.open||!1,o.object=i.object||o.object;for(let l of["set","time","weather","builder"])o[l]!=null&&(e[l]=o[l]);e.live={...o,from:a,change:i.change,activity:i.activity,route:i.route},t.set(s,o)}}function Ku(n,t){let e=n.live;return-1.19*(Number(e.from)+(Number(e.open)-Number(e.from))*Rc((t-.12)/.76))}function Qu(n,t){let e=Ku(n,t);return[.49+.63*Js(e)+.078*un(e),1.51,-.105-.63*un(e)+.078*Js(e)]}function Cc(n){let t=n%8,e=Math.floor(n/8),i=t<3?0:t<7?Rc((t-3)/4):1;return{color:t<3?0:t<6.35?2:1,offset:12*(e+i)}}function Zs(n,t){return[(t-3)*.36,n==="stairs"?.135*Math.min(4,Math.max(0,t-1)):0,n==="avoid"?.92*un(Math.PI*t/6):0]}function tf(n,t){let e=t*7,i=Math.min(6,Math.floor(e)),s=Rc(e-i),r=(l,c)=>l.map((u,d)=>u+(c[d]-u)*s),o=[0,1].map(l=>{if(l!==i%2)return Zs(n,i);let c=r(Zs(n,Math.max(0,i-1)),Zs(n,Math.min(6,i+1)));return c[1]+=(n==="stairs"?.24:.13)*un(Ko*s),c}),a=r(Zs(n,Math.max(0,i-1)),Zs(n,Math.min(6,i+1)));return{feet:o,center:a.map((l,c)=>(l+Zs(n,i)[c])/2)}}function ef(n,{box:t,orb:e,cylinder:i,sign:s,tree:r,plant:o,pane:a}){let l=n.world,c=16772558,u=1603691,d=13192249,p=2573402;if(t(14268558,0,-.1,0,45,.2,25),l==="ricefield"){t(8172348,0,-.068,-5.5,36,.15,8);for(let f=-4;f<=4;f++){e(f%2?4818012:3698534,f*3,0,-9,4.6,2.9+un(f),3),t(14992224,f*.96,.08,-4.31,.8,.15,5.41);for(let h=0;h<10;h++)e(11191605,f*.96+.27*Js(h),.3,-1.73-h*.44,.14,.36,.12).userData.wind=!0}for(let f of[-1.92,-.66])i(7948849,f,.86,-3.4,.061,1.72);t(9526586,-1.29,.71,-3.4,1.55,.28,1.16);for(let f of[-1,1])t(13005364,-1.29+f*.48,1.96,-3.4,1.22,.14,1.65).rotation.z=-f*.54;r(1.81,-3.73,1.2);return}let[m,g]={warung:["WARUNG SARI",d],minimarket:["MINI MART",1472684],mosque:["MASJID NUR",u],hospital:["RUMAH SAKIT",1476989],terminal:["TERMINAL",p]}[l],x=n.builder?.accent||g;t(c,0,1.81,-5.9,8,3.62,2.6),t(x,0,.31,-4.56,8,.62,.16),t(x,0,3.6,-5.33,8.54,.23,2.39);for(let f of[-1,1])a(f*2,1.7,-4.49,1.72,1.71),t(p,f*.44,1.25,-4.49,.864,2.5,.16),t(8568779,f*.44,1.54,-4.39,.767,1.72,.04),t(c,f*.119,1.28,-4.32,.055,.34,.054),o(f*2.5,0,-3.45,1.28);if(l==="mosque"){let f=e(u,0,3.64,-5.22,1.57,1.51,1.55);f.geometry=new Oe(1,28,12,0,2*Ko,0,Ko/2),i(16763463,0,5.31,-5.22,.04,.57),e(16763463,0,5.59,-5.22,.12);for(let h of[-1,1])i(c,2.36*h,2.52,-5,.29,5.04),i(u,2.36*h,4.74,-5,.39,.21),e(u,2.36*h,5.04,-5,.32,.43,.32)}else if(l==="hospital"){t(c,0,4.38,-5.69,6,1.58,2);for(let f of[-1,1])a(f*1.72,4.41,-4.61,1.85,1.05);for(let f of[0,1])t(d,0,4.4,-4.58,f?.32:1.16,f?1.16:.32,.12)}else if(l==="terminal"){for(let f of[-1,1]){t(p,f*2.2,1.67,-2.86,.13,3.34,.13),t(16763971,f*1.58,.49,-3.19,1.01,.19,.5);for(let h of[-1,1])t(p,f*1.58+.34*h,.245,-3.19,.08,.49,.36)}t(p,0,3.39,-3.64,7,.16,2.54);for(let f=-3;f<=3;f++)t(c,f*.55,.006,1.14,.29,.012,1.36)}else{for(let f=-8;f<=8;f++)t(f%2?c:x,f*.34,2.61,-3.96,.34,.129,1.23).rotation.x=.24;if(l==="warung"){t(9389868,-1.35,.44,-2.08,1.82,.88,.52),t(16762746,-1.35,.91,-2.08,1.92,.11,.63);for(let f=0;f<9;f++)e(f%2?16756262:15227193,-2+f*.16,1.04,-2.08,.1)}else for(let f of[-1,1])for(let h=0;h<4;h++)for(let b=-2;b<=2;b++)t([d,c,16759333,u][(b+h+2)%4],2*f+b*.29,1.08+h*.35,-4.36,.206,.27,.07)}s(n.builder?.sign||m,x,0,3.107,l==="terminal"?-2.33:-4.19,3.24,.62)}function nf(n,t,{box:e,orb:i,cylinder:s,shade:r,tree:o}){let a=t.live,l=[],c=2700617,u=16773076,d=9786424,p=16759346;function m(g,x,f){let h=new he;return h.position.set(g,x,f),n.add(h),h}for(let[g,x]of(a.npcs||[]).entries()){let f=x==="vendor",h=x==="pedestrian",b=x==="student",y=m(f?-1.35:[-1.54,1.42,-.54,.54][g],0,f?-2.83:h?-1.036:-1.56-g*.18);b&&y.scale.setScalar(.81);let M={vendor:2266741,student:u,resident:15038018,pedestrian:4360380}[x];y.add(e(M,0,.83,0,.51,.63,.34,.082),e(15969139,0,1.457,0,.62,.596,.54,.13),e(c,0,1.712,0,.65,.241,.58,.085)),(f||b)&&y.add(e(b?12204338:u,0,1.747,.078,.687,.146,.694,.054)),y.add(e(9977669,0,1.343,.273,.139,.031,.021));for(let S of[-1,1]){let R=m(S*.132,.544,0),T=m(S*.318,1.08,0);y.add(R,T,i(c,S*.134,1.474,.268,.032,.052,.021)),R.add(e(b?11942194:c,0,-.236,0,.211,.483,.253,.048),e(c,0,-.479,.035,.223,.13,.342,.034)),T.add(e(M,0,-.131,0,.154,.34,.24,.067),i(15377268,0,-.392,0,.079,.17,.097)),l.push(v=>{R.rotation.x=h?S*.44*un(6*v):0,T.rotation.x=h?-R.rotation.x:f?-.98:.12*un(3*v+g)})}let I=r(y.position.x,y.position.z,.42,.193);l.push(S=>{h?(y.position.x=(S*.81+g*1.67)%7-3.5,y.rotation.y=1.22,I.position.x=y.position.x):y.rotation.y=.19*un(S+g)})}if(a.nature){o(-2.54,-2.38,.87);for(let g=0;g<44;g++){let x=i(7315769,(g%2?1:-1)*(1.71+.051*(g%17)),.119,-1.01+.31*Js(g),.033,.164,.044);l.push(f=>x.rotation.z=.38*un(f*3+g*.22))}for(let g=0;g<5;g++){let x=g<3,f=m(0,0,x?-5:-1.36);f.add(i(c,0,0,0,.036,.074,.052));for(let h of[-1,1]){let b=i(x?c:g===3?p:15689618,h*(x?.139:.07),0,0,x?.174:.077,x?.042:.089,.027);f.add(b),l.push(y=>b.rotation.z=h*.8*un(y*(x?9:21)+g))}l.push(h=>{f.position.x=x?3.4*un(.42*h+g*.36):1.56*un(h*.87+g*3),f.position.y=x?4.29+.3*un(h+g):1.18+.58*Js(2*h+g)})}}if(a.traffic){s(c,1.34,1.57,-1.92,.048,3.14),e(c,1.34,2.664,-1.92,.459,1.179,.21,.068);for(let g=0;g<3;g++){let x=i(c,1.34,3.024-g*.36,-1.792,.144,.144,.059);x.material=new Ne,l.push(f=>x.material.color.setHex(Cc(f).color===g?[16725029,16760354,3796852][g]:4410192))}for(let g=0;g<4;g++){let x=m(0,0,-.71),f=[16097577,12863041,3704997,5742702][g];x.add(e(f,0,.506,0,2.16,.59,.96,.13),e(f,-.12,.956,0,1.46,.609,.895,.123));for(let h of[-1,1]){x.add(e(11722982,h*.319-.12,.972,.451,.56,.393,.035,.045),e(u,h*.974,.539,.473,.153,.135,.048));let b=m(h*.69,.244,.459);x.add(b),b.add(i(c,0,0,0,.244,.244,.111),i(u,0,0,.095,.112,.112,.027),e(c,0,0,.125,.167,.038,.013)),l.push(y=>b.rotation.z=-Cc(y).offset/.244)}l.push(h=>x.position.x=(Cc(h).offset+6-g*3+12)%12-6)}}for(let[g,[x,f]]of Object.entries(a.props))g==="crate"?e(d,x,.273,f,.559,.546,.557,.04):(s(12408375,x,.166,f,.192,.332),i(5544003,x,.506,f,.258,.285,.243));if(a.route==="avoid"&&e(d,0,.356,0,.49,.712,.461,.042),a.route==="stairs")for(let g=0;g<4;g++)e(d,.6+g*.18,.0675+g*.135,0,1.56-.36*g,.135,1.06);if(a.object){let g=a.object==="fridge",x=a.object==="window",f=g?11590357:x?7518427:d,h=x?1.23:a.object==="door"?2.68:2.27,b=x?1.51:h/2;e(c,.88,b,-.49,.91,h,.12);for(let I of[-1,1])e(f,.88+I*.414,b,-.28,.084,h,.432),e(f,.88,b+I*(h/2-.045),-.28,.91,.09,.432);if(g||a.object==="wardrobe")for(let I=1;I<4;I++){e(u,.88,I*.49,-.268,.79,.052,.34);for(let S=0;S<3;S++)e([p,15427654,6206616][S],.648+S*.216,I*.49+.147,-.28,.17,.242,.197,.036)}let y=m(.49,0,-.105),M=i(p,.63,1.51,.078,.066);n.userData.knob=M,y.add(e(f,.39,b,0,.78,h-.113,.084,.035),M),x&&y.add(e(u,.39,b,.047,.04,h-.11,.042),e(u,.39,b,.047,.78,.04,.042)),l.push((I,S)=>y.rotation.y=Ku(t,S))}n.userData.tick=(g,x)=>l.forEach(f=>f(g,x))}function sf(n,t,e){if(!e.change&&!e.route)return;let i=n.userData.knob?.getWorldPosition(new z),s=0,r=0,o=!1;if(t.traverseVisible(a=>{if(a.userData.panelHand){if(a.getWorldPosition(new z).distanceTo(i)>.002)throw Error("Tangan lepas dari panel");s++}if(a.userData.sole){let l=a.getWorldPosition(new z),c=e.route==="stairs"?.135*Math.max(0,Math.min(4,Math.floor(l.x/.36+2.5))):0;if(l.y-.075<c-.001)throw Error("Kaki menembus tangga");if(Math.abs(l.y-.075-c)<.002&&(o=!0),e.route==="avoid"&&Math.abs(l.x)<.422&&Math.abs(l.z)<.341)throw Error("Kaki menabrak peti");r++}}),e.change&&s!==1)throw Error("Pegangan tidak ditemukan");if(e.route&&(r!==2||!o))throw Error("Pijakan hilang")}var Qo={house:{name:"Rumah",accent:"#137D76",indoor:!1},bedroom:{name:"Kamar tidur",accent:"#367FA1",indoor:!0},kitchen:{name:"Dapur",accent:"#278677",indoor:!0},school:{name:"Sekolah",accent:"#B94439",indoor:!1},highway:{name:"Jalan raya",accent:"#007969",indoor:!1},city:{name:"Perkotaan",accent:"#C34539",indoor:!1},warung:{name:"Warung",accent:"#c94c39",indoor:!1},minimarket:{name:"Minimarket",accent:"#1678ac",indoor:!1},mosque:{name:"Masjid",accent:"#18786b",indoor:!1},hospital:{name:"Rumah sakit",accent:"#16897d",indoor:!1},terminal:{name:"Terminal",accent:"#27445a",indoor:!1},ricefield:{name:"Sawah",accent:"#7cb33c",indoor:!1}};var On=2306887,Pc=16772553,Qi=14629689;function rf(n){let t=n%10,e=Math.min(1,Math.max(0,(t-3)/6));return{lamp:t<3?0:t<8?2:1,travel:Math.floor(n/10)+e*e*(3-2*e),brake:t<3||t>=7.5,stop:t<3||t>=9}}function of(n,t,{box:e,orb:i,cylinder:s},r){s(On,1.85,1.48,-1.49,.053,2.96),e(On,1.85,2.75,-1.49,.44,1.16,.31,.071);let a=[Qi,16758066,3265156].map((l,c)=>{let u=i(l,1.85,3.09-c*.34,-1.306,.132,.132,.045);return u.material=u.material.clone(),r.push(d=>u.material.emissive.setHex(rf(d).lamp===c?l:0)),u});for(let l of a)l.material.color.setHex(2435892);t.forEach((l,c)=>{let u=["coach","schoolBus"].includes(l),d=["truck","pickup"].includes(l),p=["scooter","sport","bebek","bike","kidsBike","becak"].includes(l),m=l==="bajaj",g=["bike","kidsBike","becak"].includes(l),x={angkot:2927234,schoolBus:16759587,coach:3440061,ambulance:16775930,truck:14643509,bajaj:16746292,mpv:3307174,pickup:4683637,sedan:Qi,sport:15942441,bebek:2271686,kidsBike:15689352}[l]||14981416,f=new he,h=new he;n.add(f),f.add(h);let b=(L,k)=>(L.add(k),k),y=(...L)=>b(h,e(...L)),M=(...L)=>b(h,i(...L)),I=u?3.85:p?1.46:m?1.65:d?2.92:2.55,S=u?1.62:l==="sedan"?1.04:1.38,R=p?.183:.238,T=I*.33,v=[];for(let L of[-1,1])for(let k of p?[0]:[-.43,.43]){let X=new he;f.add(X),X.position.set(T*L,R,k);for(let[Q,St,Dt]of[[On,R,.142],[Pc,R*.59,.15],[On,R*.24,.155]])b(X,s(Q,0,0,0,St,Dt)).rotation.x=Math.PI/2;b(X,e(9811390,0,0,.08,R*.88,.03,.014)),v.push(X)}let _;if(p)y(x,0,.347,0,1.04,g?.064:.23,.22,.03),y(On,.424,.58,0,.053,.77,.068).rotation.z=.15,y(On,-.21,.56,0,.44,.082,.245,.036),l==="bebek"&&(y(1869742,.065,.457,0,.526,.155,.218,.068).rotation.z=.33),l==="sport"&&y(x,.133,.536,0,.46,.263,.26,.08),l==="scooter"&&y(x,.383,.509,0,.113,.48,.26,.045),l==="becak"&&(y(2131308,.49,.48,0,.52,.39,.67),y(x,.49,1.07,0,.57,.08,.73),y(On,.7,.792,0,.042,.56,.6)),y(3294821,-.125,.453,.14,.136,.32,.13).rotation.z=.44,y(On,-.07,.295,.16,.26,.081,.16),y(3438503,-.147,.819,0,.332,.472,.31,.085).rotation.z=-.19,y(16037248,.134,.94,.124,.49,.106,.11,.044),M(15902583,-.074,1.183,0,.194),M(g?On:Qi,-.099,1.279,0,.223,.15,.22);else{y(x,0,.465,0,I,.434,.965,.108);let L=d?.91:l==="sedan"?1.67:I-.12,k=d?I/2-.49:0;y(x,k,(S+.59)/2,0,L,S-.59,.94,.088);let X=u?6:d?1:m?2:3;for(let Q=0;Q<X;Q++)y(2377820,k+L*((Q+.5)/X-.5),S-.305,0,L/X-.055,.398,.955,.038);if(y(Pc,k,S,0,L,.069,.925,.032),d&&y(l==="truck"?12570065:On,-.46,l==="truck"?.906:.69,0,1.86,l==="truck"?.905:.198,.949),l==="ambulance"){y(Qi,0,1.466,0,.45,.136,.293);for(let Q of[0,1])y(Qi,-.78,.785,.495,Q?.107:.337,Q?.337:.107,.043)}(u||l==="angkot")&&(y(On,.34*I,.86,.492,.5,S-.497,.043),_=y(x,.34*I,.86,.52,.495,S-.504,.04)),y(Pc,0,.475,.487,I-.1,.065,.018)}let A=p?.52:I/2,O=M(Qi,-A,.49,p?.089:.357,.063,.085,.079),C=M(16756500,A,.5,p?.09:.376,.065,.079,.076);for(let L of[O,C])L.material=L.material.clone();let F=l==="kidsBike"?.69:1;f.scale.setScalar(F);let U=5,w=Math.max(4,t.length),N=U*w;r.push(L=>{let k=rf(L),X=k.travel*N;f.position.set((X-c*U+N*2+N/2)%N-N/2-.65,.016,-2.85);for(let Q of v)Q.rotation.z=-X/(R*F);h.position.y=k.stop?0:.015*Math.sin(X*3),O.material.emissive.setHex(k.brake?Qi:0),C.material.emissive.setHex(k.stop&&Math.sin(L*10)>0?16754176:0),_&&(_.position.x=.34*I-.49*Math.max(0,Math.min(1,L%10*3,(3-L%10)*3)))})})}var je=16773069,Ae=9982775,Xe=2438990,Ri=12076078,Lr=16757816,{cos:Dc,sin:$s,PI:ta}=Math;function Hx(n){let t=n>>>0,e=()=>(t=Math.imul(t,1664525)+1013904223>>>0)/4294967296;return Array.from({length:13},(i,s)=>({x:(s-6)*2.93,floors:2+Math.floor(e()*5),color:[16037224,6461358,13990242,7582611,16766101][Math.floor(e()*5)]}))}function ea(n,t){let e=.5-.5*Dc(ta*t),i={};for(let o of["door","lamp","awning","fan","rain","wind"])i[o]=Number(n.previous[o])*(1-e)+Number(n[o])*e;let s=Number(n.previous.fan),r=Number(n.fan);return i.angle=n.fanStart+(n.fanPhase-n.fanStart)*(t-(r-s)*$s(ta*t)/ta),i}function af(n,t,e){let{box:i,orb:s,cylinder:r,sign:o,tree:a,plant:l,pane:c,shade:u}=e,d=t.siteState,{place:p,kind:m,view:g,accent:x}=d,f=[],h=g!=="outside",b=m==="road"||m==="fuel",y=["river","field","play"].includes(m),M=7515745;if(i(h?14925201:b?14009772:M,0,-.105,0,60,.21,40),b){if(p==="simpang"){i(4805733,0,.005,-6.7,2.44,.01,6);for(let v=0;v<7;v++)i(je,1.666,.022,-3.79+v*.306,.551,.008,.146)}for(let{x:v,floors:_,color:A}of Hx(d.seed)){if(p==="simpang"&&v===0)continue;let O=p==="kompleks"?2.8:_*1.58;i(A,v,O/2,-8,2.82,O,3),i(je,v,O,-8,2.88,.153,3.12);for(let C=.95;C<O;C+=1.58)for(let F of[-.68,0,.68])i(t.time==="night"?16764530:3165293,v+F,C,-6.47,.464,.749,.058);p==="kompleks"&&(i(Ri,v,3,-8,3,.46,3.47),i(Ae,v,.9,-6.37,.73,1.8,.19))}i(4805733,0,.008,-2.85,48,.016,2.66);for(let v=-12;v<=12;v++)i(je,1.55*v,.018,-3.89,.803,.008,.067);for(let v=-11;v<=11;v++)i(v%2?je:Xe,v*.67,.064,-1.46,.67,.128,.168);if(p==="halte"||m==="fuel"){i(x,0,3.42,-5.25,5.73,.241,1.74);for(let v of[-1,1])i(Xe,2.08*v,1.7,-5.55,.146,3.4,.181),m==="fuel"&&(i(Ri,v,1,-5.34,.78,2,.76),i(je,v,1.423,-4.94,.59,.431,.064));if(m!=="fuel"){i(Ae,0,.75,-5.32,3.4,.123,.493);for(let v of[-1,1])i(Xe,v,.36,-5.32,.128,.72,.38)}}o(d.sign,x,0,3.69,-4.36,4.335,.68);for(let v of[-1,1])a(3.09*v,-4.66,1.12),r(Xe,1.94*v,1.68,-4.53,.056,3.36);of(n,d.traffic,e,f)}else if(y){for(let v=-4;v<=4;v++)s(v%2?5150070:5348997,v*3.3,0,-13,4,3.5+Dc(v*3+d.seed),3),a(v*2.42,-7+.5*$s(v),.82+.24*Dc(v));if(m==="play"){for(let v of[-1,1])r(Ri,v*1.51,1.51,-3,.076,3.02);i(Lr,0,3,-3,3.2,.132,.165);for(let v of[-.71,.71]){let _=new he;n.add(_),_.position.set(v,3,-3);for(let A of[-1,1])_.add(r(Xe,.37*A,-1.1,0,.025,2.2));_.add(i(x,0,-2.2,0,.86,.136,.463,.055)),f.push((A,O)=>_.rotation.x=.329*$s(A*2+v)*(1+.3*O.wind))}}else if(m==="river"){i(3378599,0,.021,-4,36,.04,4);for(let v=0;v<24;v++){let _=s(9887709,(v%6-3)*1.32,.043,-2.39-.91*(v%4),.36,.008,.043);f.push(A=>_.position.x=(v%6-3)*1.32+.57*$s(A+v))}i(Ae,0,.112,-4,1.42,.15,4.6);for(let v of[-1,1]){for(let _=0;_<5;_++)r(Ae,v*.685,.518,-2-_,.052,1.02);i(Ae,v*.685,1,-4,.084,.084,4.23)}}else for(let v=0;v<6;v++){i(10399552,0,.065*v,-2-v*.762,22,.26,.717);for(let _=-12;_<=12;_++){let A=s(_%3?12436544:15385928,_*.38,.29+v*.065,-2-v*.762,.149,.243,.102);f.push((O,C)=>A.rotation.z=.143*$s(O*2+_)+C.wind*.37)}}for(let v of[-1,1])r(Ae,v*1.77,1.84,-6,.052,3.68);o(d.sign,x,0,3.7,-6,3.86,.632)}else{i(14332547,0,-.056,.1,h?11:3.1,.116,9);for(let C=-5;C<7;C++)i(11634276,0,.004,C*.737,h?10.9:3.1,.004,.016);for(let C of[-1,1])i(h?16769971:16766359,C*2.47,2,-3.15,3.22,4,.21),i(x,C*2.47,.354,-3.15+.129,3.22,.708,.098),c(C*1.72,1.88,-3.15+.144,1.25,1.57),i(Ae,C*.883,1.389,-3.15+.156,.122,2.78,.131),h||(a(C*3.16,-1.77,1.27),l(C*1.52,0,-1.61,.93));i(je,0,3.36,-3.15,1.78,1.29,.21),i(Ae,0,2.77,-3.15+.15,1.87,.12,.131),i(h?9688801:5074295,0,1.74,-6,4,3.6,.14),i(h?M:13144930,0,.011,-4.55,3,.018,3.22),h?a(0,-5,.877):i(Ae,0,.684,-4.681,1.72,1.365,.6);let _=new he;n.add(_),_.position.set(0,0,-3.15+.264),_.add(i(x,0,1.36,0,1.708,2.72,.092,.042)),_.add(i(3165293,0,1.929,.053,1.326,1.132,.052));for(let C=0;C<4;C++)_.add(i(Ae,0,.243+C*.215,.058,1.36,.142,.053));_.add(s(Lr,.667,1.16,.124,.083)),f.push((C,F)=>_.position.x=(h?1:-1)*1.714*F.door),o(d.sign,x,0,3.465,-3.15+.309,4.02,.667);let A=s(16763738,0,2.987,-3.15+.399,.114);A.material=A.material.clone();let O=new Ws(16761208,0,6);if(O.position.set(0,2.9,-2.43),n.add(O),f.push((C,F)=>{O.intensity=19*F.lamp,A.material.emissive.setHex(16764010),A.material.emissiveIntensity=2*F.lamp}),h){i(16769971,0,5.87,-3.15,11,3.86,.22);for(let F of[-1,1])i(16769971,F*4,3,0,.2,7,9);let C=new he;n.add(C),C.position.set(0,4.39,-2.65);for(let F=0;F<3;F++){let U=new he;C.add(U),U.rotation.z=F*ta*2/3,U.add(i(x,0,.299,0,.163,.58,.065,.03))}s(Lr,0,4.39,-2.57,.124),f.push((F,U)=>C.rotation.z=U.angle)}else{for(let F=1;F<d.floors;F++){i(je,0,4+(F-.5)*2.34,-4.38,8.12,2.34,2.65);for(let U=-2;U<=2;U++)c(U*1.435,4+(F-.5)*2.34,-3,1.079,1.36,x)}let C=4+(d.floors-1)*2.34;if(i(x,0,C,-4.28,8.45,.231,3.5),d.roof==="tile")for(let F of[-1,1])i(Ri,0,C+.43,-4.28+F*.903,8.55,.169,2.163).rotation.x=F*.415;m==="prayer"&&s(3310685,0,C+.77,-4.28,1.26,1.29,1.26);for(let F=-6;F<=6;F++){let U=i(F%2?je:x,F*.397,3.939,-2.7,.398,.094,1);f.push((w,N)=>{U.scale.z=.23+1.26*N.awning,U.position.z=-2.994+U.scale.z/2,U.rotation.x=.15})}}if(!h&&["office","clinic","school","station"].includes(m)){r(Xe,-2.08,1.55,-1.259,.038,3.1);for(let C of[0,1])i(C?je:Ri,-1.61,2.91-C*.287,-1.259,.94,.287,.027)}if(!h&&m==="station"&&(s(Xe,0,4.97,-2.595,.521,.521,.106),s(je,0,4.97,-2.5,.446,.446,.055),i(Xe,0,5.125,-2.413,.043,.31,.028),i(Xe,.116,4.97,-2.413,.232,.043,.028)),!h&&m==="school")for(let C of[-1,1])i(je,C*2.386,1.98,-2.38,.204,3.96,.204);Gx(h?g:m,e,x,h)}let I=n.background.clone(),S=n.children.find(v=>v.isDirectionalLight),R=7768219,T=n.children.filter(v=>v.userData.wind);n.userData.tick=(v,_)=>{let A=ea(d,_);h||(n.background.copy(I).lerp(new Ft(R),.48*A.rain),S.intensity=(d.time==="night"?1:2.15)*(1-.4*A.rain),T.forEach((O,C)=>O.rotation.z=A.wind*.19*$s(3*v+C)));for(let O of f)O(v,A)}}function Gx(n,{box:t,cylinder:e,orb:i,sign:s,plant:r},o,a){let l=a?1.48:1.95,c=-1.81;if(n==="class"){s("2 + 3 = 5",1401678,-1.41,2.05,-2.651,1.51,.78);for(let u of[-1,1]){t(Ae,u*l,.889,c,1.112,.109,.76);for(let d of[-1,1])t(Ae,u*l+d*.414,.425,c,.099,.85,.591);t(o,u*l,.506,c+.616,.672,.112,.434),t(o,u*l,.834,c+.798,.672,.652,.097);for(let d of[-1,1])t(Xe,u*l+d*.246,.249,c+.616,.07,.501,.314)}}else if(["shop","books","food"].includes(n)){for(let u of[-1,1])t(Ae,l+u*.556,1,c,.072,2,.5);for(let u=0;u<3;u++){t(Ae,l,.279+u*.6,c,1.16,.08,.51);for(let d=0;d<5;d++)t([Ri,Lr,o,je,Xe][d],l-.414+d*.205,.514+.6*u,c,.179,.39,.258,.018)}if(n==="food")t(o,-l,.565,c,1.3,1.13,.769,.064),s("BUKA",Ri,-l,.61,c+.413,.963,.38),e(11191503,-l,1.408,c,.416,.55),e(Xe,-l,1.705,c,.44,.063),i(Ae,-l,1.775,c,.075);else if(a){t(Ae,-l,.91,c,1.207,.102,.754);for(let u of[-1,1])t(Ae,-l+u*.45,.454,c,.12,.899,.54)}}else if(n==="living")for(let u of[-1,1])t(o,u*l,.42,c,1.15,.82,.92,.142),t(o,u*l,1.03,c-.33,1.15,.74,.264,.12),t(Lr,u*l,1,c,.62,.495,.218,.091).rotation.z=.2*u;else if(n==="bath")t(je,l,.46,c,.78,.92,.581),i(10670045,l,1,c,.53,.199,.409),e(Xe,l,1.213,c-.22,.05,.433),t(7648972,-l,1.37,c,.91,2.74,.11);else if(n==="garage"){t(Xe,l,.868,c,1.1,1.735,.586);for(let u=0;u<4;u++)t(Ri,l,.269+u*.4,c+.302,.958,.315,.076);for(let u=0;u<3;u++)e(Xe,-l,.14+u*.28,c,.5,.277)}else if(n==="clinic"){for(let u of[-1,1])t(12594745,l,1.87,-2.742,u===1?.31:.92,u===1?.92:.31,.104);a&&t(je,-l,.537,c,1.09,1.07,.821,.09)}else if(n==="prayer")for(let u=-2;u<=2;u++)t(o,u*.814,.012,.189,.762,.012,1.477);else n==="office"||n==="station"?(t(Ae,l,.584,c,1.229,1.168,.728),s(n==="station"?"LOKET":"PIKET",o,l,.817,c+.387,1.13,.352)):a||r(-l,0,c,1.045)}var na=n=>!!n.siteState||Object.hasOwn(Qo,n.world),be=n=>n.siteState?n.siteState.view!=="outside":na(n)&&Qo[n.world].indoor,{PI:Wx,sin:ts,cos:Ur}=Math,xe=16773582,wn=9982775,ze=2438990,Ii=16756275,Lc=4297575;function lf(n,t,e=0){let i=t.world,s=t.builder||{},r=t.siteState?.accent||s.accent||Qo[i].accent,o=t.time==="night",a=t.time==="evening",l=t.weather==="rain",c=o?16764530:7453390,u=o?2241386:l?8494263:a?16757883:9165041;n.background=new Ft(u),n.fog=new No(u,17,38),n.add(new ai(o?12965887:16775935,16765613,o?1.3:1.7));let d=new Fn(a?16760195:16772821,o?1:2.15);d.position.set(-5,8,4),n.add(d);let p=new Map,m=new Map;function g(U,w,N,L,k){p.has(w)||p.set(w,new fe({color:w,roughness:.79}));let X=new Xt(U,p.get(w));return n.add(X),X.position.set(N,L,k),X}let x=new Ie,f=new Oe(1,12,9);function h(U,w,N,L,k,X,Q,St=0){if(!St){let Z=g(x,U,w,N,L);return Z.scale.set(k,X,Q),Z}let Dt=[k,X,Q,St].join("/");return m.has(Dt)||m.set(Dt,new Ys(k,X,Q,2,St)),g(m.get(Dt),U,w,N,L)}function b(U,w,N,L,k,X=k,Q=k){let St=g(f,U,w,N,L);return St.scale.set(k,X,Q),St}function y(U,w,N,L,k,X,Q=k){return g(new oi(k,Q,X,16),U,w,N,L)}function M(U,w,N,L,k,X,Q){h(w,N,L,k,X,Q,.105,.036);let St=document.createElement("canvas");St.width=1024,St.height=Math.round(1024*Q/X);let Dt=St.getContext("2d");Dt.fillStyle="#fff7dc",Dt.textAlign="center",Dt.textBaseline="middle",Dt.font="bold "+Math.round(.64*St.height)+"px sans-serif",Dt.fillText(U,512,St.height*.54,924);let Z=new Ai(St);Z.colorSpace=Ue;let it=new Xt(new Fe(X,Q),new Ne({map:Z,transparent:!0}));it.position.set(N,L,k+.055),n.add(it)}function I(U,w,N,L,k=.008){let X=b(6310200,U,k,w,N,.004,L);return X.material=new Ne({color:4203576,transparent:!0,opacity:.19,depthWrite:!1}),X}function S(U,w,N,L){y(12869697,U,w+.19*L,N,.22*L,.38*L,.156*L),y(15107665,U,w+.34*L,N,.246*L,.082*L);for(let k=-2;k<=2;k++)b(k%2?Lc:7715147,U+k*.118*L,w+(.704-.066*Math.abs(k))*L,N+.071*Ur(k)*L,.111*L,.35*L,.099*L).rotation.z=-k*.43}function R(U,w,N=1){y(wn,U,N,w,.097*N,2*N,.15*N),I(U,w,.66*N,.368*N);for(let L=-1;L<=1;L++)b([Lc,6990924,4625745][L+1],U+L*.45*N,(2.5-.414*Math.abs(L))*N,w,.637*N,.789*N,.678*N).userData.wind=!0}function T(U,w,N,L,k,X=xe){h(X,U,w,N,L,k,.106,.028),h(c,U,w,N+.062,L-.134,k-.132,.038),h(X,U,w,N+.095,.04,k,.054),h(X,U,w+.128,N+.095,L,.04,.054),h(X,U,w-k/2,N+.086,L+.14,.08,.222)}function v(U,w){if(y(ze,U,1.73,w,.045,3.46),y(ze,U,.224,w,.114,.448),h(ze,U,3.45,w+.354,.094,.09,.82),h(ze,U,3.43,w+.742,.326,.15,.464,.045),h(16767862,U,3.346,w+.742,.298,.044,.421),o){let N=new Ws(16758860,3,5);N.position.set(U,3.16,w+.74),n.add(N)}}function _(){for(let U=-4;U<=4;U++){let w=U*3.6;if(o)for(let N=0;N<7;N++)b(xe,w+ts(N*5+U),4+3*Ur(N*7+U),-11,.028);else for(let N=-1;N<=1;N++)b(xe,w+N*.62,5.72+ts(U*5)-.21*Math.abs(N),-10,.806,.465,.62).userData.cloud=!0}}function A(U){h(7515497,0,-.101,0,50,.2,38),h(14070927,0,-.05,0,U?24:3.6,.1,19);for(let k=-3;k<=6;k++)h(11770239,0,.002,k*.85,U?20:3.6,.004,.022);let w=U?10:5.9;h(U?16768930:16764290,0,1.67,-4.67,w,3.34,3),h(r,0,.31,-3.15,w,.62,.172),h(xe,0,3.31,-4.5,w+.59,.17,3.67);let N=U?r:12077364,L=new Un(1,1,4);L.rotateY(Wx/4),g(L,N,0,4,-4.5).scale.set((w+.84)*.707,1.37,2.69);for(let k=0;k<3;k++)h(14204577,0,.074+k*.115,-2.358-k*.247,2.32-k*.175,.148+k*.23,.605);h(xe,0,1.54,-3.06,1.524,2.43,.121);for(let k of[-1,1])h(wn,k*.342,1.514,-2.971,.664,2.264,.097),h(7749679,k*.342,.838,-2.917,.504,.684,.048),h(c,k*.342,2.013,-2.917,.491,.874,.048),b(Ii,k*.121,1.384,-2.826,.065),T(k*1.85,1.714,-3.038,1.19,1.426),U&&T(k*3.83,1.714,-3.038,1.58,1.426),h(xe,k*1.081,1.644,-2.61,.15,2.74,.15),S(k*1.43,0,-2.216,1.03),R(k*(U?5.8:3.29),-2.41,1.24);if(h(r,0,2.9,-2.793,U?4.14:2.8,.168,1.26,.045),U){M(s.sign||"SD NUSANTARA",2311531,0,3.231,-2.256,3.48,.57),y(13885157,-1.674,1.94,-1.74,.027,3.88);for(let k=0;k<2;k++)h(k?xe:15413544,-1.248,3.71-k*.25,-1.74,.84,.25,.034);b(Ii,-1.674,3.93,-1.74,.06);for(let k=-4;k<=4;k++)h(xe,k*.75,.006,1.28,.56,.011,.068)}else{for(let k=-9;k<=9;k++)Math.abs(k)>5&&h(xe,k*.344,.402,-1.62,.247,.81,.106,.045);for(let k of[-1,1])h(xe,k*2.68,.42,-1.7,1.65,.107,.1);for(let k=-4;k<=4;k++)h(k%2?xe:r,k*.536,2.55,-2.702,.532,.082,.835).rotation.x=.26;b(16768124,0,2.66,-2.389,.129)}}function O(U){h(13935214,0,-.096,0,36,.192,32);for(let N=-9;N<=8;N++){h(10910040,0,.001,N*.52,30,.002,.014);for(let L=-3;L<4;L++)h(10910040,L*2.1+N%2*1.05,.001,N*.52+.26,.016,.002,.51)}h(U?16769971:10471106,0,e?5:3,-3.82,36,e?10:6,.2),h(xe,0,.138,-3.66,36,.276,.12);let w=U?0:-.84;if(T(w,2.48,-3.61,1.914,1.834),h(o?3293547:u,w,2.48,-3.523,1.767,1.682,.013),l||t.weather==="snow")for(let N=0;N<38;N++)h(xe,w+ts(N*9)*.765,2.48+.711*Ur(7*N),-3.511,.019,l?.092:.027,.011).rotation.z=.24;for(let N of[-1,1])for(let L=0;L<3;L++)h(L%2?xe:r,w+N*(.894+L*.13),2.447,-3.352,.154,2.178,.122,.046);if(h(wn,w,3.59,-3.33,2.73,.058,.094),U){for(let N=-5;N<=5;N++){let L=N*.855;h(r,L,.551,-3.104,.846,1.102,.954,.045),h(1593690,L,.621,-2.61,.759,.892,.074,.035),h(r,L,.621,-2.562,.705,.823,.038),h(Ii,L,.886,-2.514,.272,.051,.057),Math.abs(N)>1&&(h(wn,L,2.829,-3.345,.85,1.23,.616,.038),h(16766102,L,2.829,-3.018,.777,1.154,.066),h(wn,L+.254,2.54,-2.971,.043,.262,.047))}h(xe,0,1.171,-3.106,9.48,.151,1.208,.048),h(ze,-1.23,1.257,-3.054,1.066,.051,.75),y(14501172,-1.23,1.5,-3.015,.342,.436,.285),y(ze,-1.23,1.741,-3.015,.368,.054),b(ze,-1.23,1.809,-3.015,.079);for(let N of[-1,1])h(ze,-1.23+N*.397,1.594,-3.015,.182,.071,.119);if(h(7772075,0,1.259,-2.938,.946,.04,.561),y(11716810,.246,1.511,-3.337,.039,.518),h(11716810,.246,1.752,-3.166,.08,.08,.342),S(.744,1.249,-3,.882),t.live?.object!=="fridge"){h(12509917,1.811,1.483,-2.681,1.166,2.966,1.179,.114),h(ze,1.811,2.115,-2.093,1.121,.035,.046);for(let N of[1.651,2.477])h(ze,1.455,N,-2.056,.073,.421,.079,.024);for(let N=0;N<3;N++)h([Ii,r,15885891][N],1.78+.15*N,2.36+.17*N,-2.079,.141,.15,.026).rotation.z=.29*N}}else{let N=t.actors.some(X=>["sleep","lie"].includes(X.action));if(N||(h(wn,-.805,.25,-2.446,2.42,.5,1.58,.068),h(xe,-.805,.586,-2.446,2.43,.291,1.566,.107),h(r,-.428,.746,-2.446,1.722,.183,1.569,.084),h(xe,-1.605,.814,-2.446,.613,.211,1.161,.089),h(wn,-2,.67,-2.446,.115,1.334,1.64,.043)),t.live?.object!=="wardrobe"){h(wn,1.757,1.424,-2.925,1.37,2.848,1.044,.087);for(let X of[-1,1])h(14722661,1.757+X*.315,1.474,-2.378,.608,2.583,.092,.04),b(Ii,1.757+X*.117,1.422,-2.298,.057)}let L=N?.976:.831,k=N?-1.436:-1.966;h(wn,L,.364,k,.628,.728,.595,.038),y(Ii,L,.96,k,.041,.475),y(16763492,L,1.245,k,.153,.319,.288);for(let X of[-1,1])for(let Q=0;Q<3;Q++)b(16768625,X*(.31+.135*Q),.01,2.032,.06,.008,.064);N&&(h(wn,0,.374,-1.88,1.752,.748,.114,.052),h(r,0,.009,2.28,2.52,.016,.398,.007))}}function C(U){h(4805733,0,-.12,0,42,.24,22);for(let w of[-1.69,1.69])h(xe,0,.003,w,34,.006,.074);for(let w=-13;w<=13;w++)h(16766057,w*1.29,.003,1.18,.741,.006,.061);h(11120556,0,.101,-3.223,38,.202,2.371);for(let w=-20;w<=20;w++)h(w%2?xe:ze,w*.634,.088,-2.017,.631,.176,.111);if(U){for(let w=-6;w<=6;w++){let N=w*2.899,L=4.43+2.26*(1+ts(w*41)),k=[14251347,7251116,16761970,6520983][(w+8)%4];h(k,N,L/2,-5.794,2.857,L,3.062);for(let X=3;X<L-.35;X+=.831)for(let Q=-1;Q<=1;Q++)h(o&&Ur(X*w+Q)>-.2?16763738:3165293,N+.776*Q,X,-4.241,.501,.531,.057);h(ze,N,1.19,-4.213,2.477,1.958,.121);for(let X of[-1,1])h(c,N+X*.621,1.19,-4.142,1.145,1.771,.035);M(w===0&&s.sign?s.sign:["KOPI","ROTI","BUKU","KIOS"][(w+8)%4],w%2?ze:r,N,2.401,-4.047,2.411,.477);for(let X=-4;X<=4;X++)h(X%2?xe:r,N+X*.29,2.031,-3.923,.286,.079,.674).rotation.x=.23}for(let w=-4;w<=4;w++)v(w*5+1.45,-2.667),R(w*5-1.46,-3.184,.835);for(let w=-3;w<=3;w++)h(xe,2.03,.005,w*.45,1.248,.01,.196)}else{for(let w=-6;w<=6;w++)b(w%2?4624257:7120739,w*3.3,0,-10,3.5,3.2+ts(w*2),3),R(w*2.7+.548,-5.76,1+.2*ts(w)),v(w*5+2.16,-2.967);h(8885919,0,.73,-2.558,38,.206,.109);for(let w=-12;w<=12;w++)h(ze,w*1.204,.452,-2.586,.087,.57,.114);for(let w of[-1,1])h(ze,w*1.24,1.932,-3.565,.091,3.68,.124);M(s.sign||"KOTA   \u2191",r,0,3.571,-3.49,2.92,.833)}}if(t.siteState){be(t)||_(),af(n,t,{box:h,orb:b,cylinder:y,sign:M,tree:R,plant:S,pane:T,shade:I});return}if(e>=2){for(let U of[-1,1]){if(i==="school"&&h(7622713,U*2.22,.044,-1.38,1.25,.088,1.46,.042),i==="house"||i==="school")for(let w=0;w<16;w++){let N=U*((i==="school"?1.67:1.89)+w*.069),L=-1.38+.53*ts(w*8);b(w%3?Lc:10275921,N,.112,L,.063,.18,.043).rotation.z=.5*Ur(w),w%3===0&&b(w%2?Ii:16737392,N,.254,L,.079),w%4===0&&b(9667702,N,i==="school"?.11:.044,L+.158,.122,.07,.083)}if(i==="highway"||i==="city"){y(wn,U*2.12,2.56,-3.82,.044,5.12);for(let w=0;w<14;w++){let N=(w+.5)*.152;h(ze,N*U,4.74+.082*N*N,-3.82,.16,.018,.019).rotation.z=U*.162*N}}}if(i==="bedroom"||i==="kitchen"){let U=i==="bedroom"?1.24:-1.48;h(wn,U,3.61,-3.51,1.25,.074,.36);for(let w=0;w<4;w++)h([r,Ii,xe,13330004][w],U-.45+w*.129,3.83,-3.48,.118,.353,.18);S(U+.317,3.65,-3.48,.53)}}_();let F={box:h,orb:b,cylinder:y,sign:M,tree:R,plant:S,pane:T,shade:I};Ic.includes(i)?ef(t,F):i==="house"||i==="school"?A(i==="school"):be(t)?O(i==="kitchen"):C(i==="city"),t.live&&nf(n,t,F)}var cf={gaits:{stroll:[4.6,.31,-.035,.026],march:[8,.68,0,.085],tiptoe:[6,.23,.12,.021],jog:[9,.51,.095,.072],sprint:[16,.89,.26,.115],interval:[12,.72,.18,.091]},actions:["sit","write","readPhone","readWA","replyWA","call","chat","raise","point","sleep","lie","hold"],views:["auto","window","exterior"],models:["touring","city","sport","classic"]};var Hn=(...n)=>new z(...n),{sin:Ke,cos:ia,PI:Pi}=Math,hf=n=>cf.gaits[n.action],Uc=n=>["sleep","lie"].includes(n?.action),Qe=n=>n==="park"?.0205:["street","village","mountains"].includes(n)?.03:0;function Nr(n,t){return n.umbrella??(!be(t)&&t.weather==="rain"&&["walk","stroll","march","tiptoe"].includes(n.action)&&["none","phone","flower"].includes(n.prop))}function uf({root:n,torso:t,head:e,neck:i,arms:s,legs:r,blue:o,skin:a,box:l,node:c,limb:u,hairGroup:d}){let p=new Map;function m(x,f,h){if(!p.has(x)){let y=c(f);p.set(x,{g:y,update:h(y)})}let b=p.get(x);return b.g.visible=!0,b.update}let g=(x,f)=>{let h=u(x,o,a,.18,!1,l);return(b,y,M,I=.395)=>h(Hn(f*.378,.681,0),Hn(b,y,M),Hn(f,-1,0),I)};return(x,f,h,b,y,M=f.speaker)=>{p.forEach(T=>T.g.visible=!1),i.position.z=0,d.visible=!0,n.rotation.x=0,n.rotation.z=0;let I=x.action,S={left:-.65,right:.65,up:-.32,down:.36,camera:0};if(x.lookAt||I==="chat"){let T=x.lookAt||(y?"partner":"camera");["up","down"].includes(T)?i.rotation.x=S[T]:i.rotation.y=(S[T]??y*.93)-n.rotation.y+.035*Ke(h*3)}I==="chat"&&M===x.name&&(i.rotation.x+=.083*Ke(h*6),s[0].visible&&(s[0].rotation.x=-.86+.28*Ke(8*h))),x.helmet&&(d.visible=!1,m("helmet",e,T=>{l(T,1270663,0,.352,-.046,1.046,.43,.966,.204),l(T,16757542,0,.493,0,.137,.168,.919,.068),l(T,2109508,0,.206,.389,1.002,.074,.31,.035);for(let v of[-1,1])l(T,1270663,v*.458,.059,-.048,.169,.495,.674,.082),l(T,16757542,v*.542,-.022,.054,.047,.146,.144,.023)})),Nr(x,f)&&(s[0].visible=!1,m("umbrella",t,T=>{g(T,-1)(-.509,.397,.31);let A=c(T,-.509,0,.31);l(A,3553618,0,1.442,0,.043,2.344,.043,.021),l(A,16755491,0,.351,0,.079,.342,.079,.037);let O=c(A,0,2.19,0),C=Pi/6,F=1.44;for(let U=0;U<12;U++){let w=(U-.5)*C,N=new Xt(new Oe(1,8,14,w,C,0,F),new fe({color:U%2?16760114:14895941,side:on}));N.scale.set(.932,.424,.932),O.add(N);let L=Array.from({length:15},(k,X)=>{let Q=F*X/14;return Hn(-.93*ia(w)*Ke(Q),.421*ia(Q),.93*Ke(w)*Ke(Q))});O.add(new Xt(new Zi(new Ci(L),16,.008,5,!1),new fe({color:6629682})))}l(O,3617357,0,.439,0,.07,.107,.07,.03)}));let R=f.live;if(R?.change){n.rotation.y=0,t.position.y=.94,t.rotation.x=0,s[1].visible=!1,i.rotation.y=.56;let[T,v,_]=Qu(f,b);m("reach-panel",t,A=>{let O=g(A,1);return A.children.at(-1).userData.panelHand=!0,O})(T,v-.94,_,.427)}if(R?.route){let{center:[T,v,_],feet:A}=tf(R.route,b);n.position.set(T,v,_),n.rotation.y=Pi/2,r.forEach(C=>C.visible=!1);let O=m("route",n,C=>[-1,1].map(F=>u(C,3421778,3421778,.238,!0,l)));A.forEach(([C,F,U],w)=>{let N=w?.16:-.16;s[w].rotation.x=(w?1:-1)*.42*Ke(b*7*Pi),O[w](Hn(N,.94,0),Hn(N+_-U,.075+F-v,C-T),Hn(0,0,1),.537)})}if(["sit","write"].includes(I)){t.position.y=.6515,r.forEach(v=>v.visible=!1);let T=R?.activity==="sofa";R?.activity&&(n.rotation.y=0),m(T?"sofa":"chair",n,v=>{if(T){l(v,2592135,0,.304,-.023,2.37,.56,.79,.11),l(v,2127476,0,.859,-.34,2.38,1.04,.27,.122);for(let _ of[-1,1])l(v,3845283,_*1.056,.582,0,.271,.586,.863,.118)}T||(l(v,8409138,0,.524,0,.903,.12,.697,.055),l(v,10774083,0,.934,-.334,.893,.895,.119,.052));for(let _ of[-1,1]){if(!T)for(let A of[-.236,.236])l(v,6833461,_*.35,.24,A,.091,.48,.091,.03);u(v,3290707,3290707,.246,!0,l)(Hn(_*.176,.652,0),Hn(_*.189,.075,.504),Hn(0,1,1),.414)}})}if(R?.activity==="eat"){s[1].visible=!1;let T=.5-.5*ia(b*4*Pi);i.rotation.x=.18+.12*T,m("meal",t,v=>{l(v,11955e3,0,.14,.89,1.68,.094,.651,.042);for(let C of[-1,1])l(v,8867380,C*.687,-.28,.89,.112,.743,.46,.04);l(v,16774351,0,.21,.82,.61,.062,.43,.03),l(v,16297273,0,.277,.821,.347,.105,.227,.051);let _=l(v,10994638,0,0,0,.267,.041,.062,.019),A=l(v,16102199,0,0,0,.108,.07,.089,.032),O=g(v,1);return C=>{let F=.372+.976*C,U=.746-.32*C;O(.235,F,U,.446),_.position.set(.125,F,U),A.position.set(.02,F+.05,U),A.visible=C<.97&&Ke(b*4*Pi)>=0}})(T)}if(I==="write"&&(s.forEach(T=>T.visible=!1),i.rotation.x=.44,m("desk",t,T=>{l(T,12548170,0,.133,.728,1.46,.094,.779,.037);for(let O of[-1,1])l(T,3686994,O*.61,-.28,.741,.115,.743,.551,.046);l(T,16773322,0,.192,.684,.723,.022,.51,.009),g(T,-1)(-.31,.303,.603);let v=g(T,1),_=l(T,1655163,0,0,0,.049,.392,.049,.02);_.rotation.z=-.34;let A=Array.from({length:3},(O,C)=>l(T,2705525,-.1,.207,.78-C*.079,.4,.008,.014,.003));return O=>{let C=Math.min(2,Math.floor(O*3)),F=O*3-C,U=-.1+.4*F,w=.78-C*.079+.012*Ke(O*90);_.position.set(U+.065,.391,w),v(U+.065,.36,w,.506),A.forEach((N,L)=>{N.scale.x=L<C?1:L===C?F:0,N.position.x=-.1+.2*N.scale.x})}})(b)),["readPhone","readWA","replyWA","call"].includes(I)){s[1].visible=!1;let T=I==="call",v=I==="replyWA";v&&(s[0].visible=!1),i.rotation.x=T?.04+.07*Ke(7*h):.365+.018*Ke(h*6),i.rotation.y=T?.09:.13,m(I,t,_=>{let A=c(_,T?.507:.098,T?1.207:.766,T?.095:.567);A.userData.eyeTarget=!0,A.rotation.y=T?Pi/2:0,A.rotation.x=T?0:-.339,l(A,1515576,0,0,0,.222,.393,.056,.023),l(A,4290168,-.053,.13,.03,.071,.079,.015,.007),l(A,1655617,0,0,-.031,.195,.354,.012,.005);let O=[];for(let F=0;F<4;F++)O.push(l(A,F%2?6544278:16054527,F%2?.023:-.023,.115-F*.069,-.04,.131,.048,.009,.004));T?g(_,1)(.587,1.099,.082):g(_,1)(.214,.667,.548);let C=v&&g(_,-1);return(F,U)=>{C&&C(-.015+.033*Ke(14*F),.659,.51+.036*Ke(28*F)),O[3].visible=!v||U>.68,T||(A.position.y=.766+.007*Ke(F*5))}})(h,b)}if((I==="raise"||I==="point")&&(s[1].visible=!1,I==="point"&&!x.lookAt&&(i.rotation.y=.54),m(I,t,T=>{let v=g(T,1),_=l(T,a,0,0,0,.076,.212,.076,.037);return(A,O)=>{let C=.5-.5*ia(Pi*Math.min(1,A*3)),F=I==="point"?.52+.469*C:.564,U=I==="point"?.266+.465*C:.322+1.038*C;T.scale.x=O,v(F,U,.206),_.visible=I==="point",_.rotation.z=-1.48,_.position.set(F+.136,U+.023,.206)}})(b,x.lookAt==="left"?-1:1),x.lookAt==="left"&&(s[0].visible=!1,s[1].visible=!0)),Uc(x)){n.rotation.set(-Pi/2,0,0);let T=.305,v=.249;n.position.set(0,Qe(f.world)+(T+v)*n.scale.x,1.369*n.scale.x),i.position.z=.36*e.scale.z+.122-v,i.rotation.x=0,i.rotation.y=0,i.rotation.z=I==="sleep"?.137:.02,m("bed",n,_=>{l(_,4687782,0,1.369,-v-T/2,1.472,3.321,T,.087),l(_,16772551,0,2.24,-v+.061,1.145,.975,.122,.057)})}}}var Fr={family:{kakek:["receding","#D6D4CC","#487387",1.01],nenek:["bun","#ECE2D9","#8466AC",.94],bapak:["sidepart","#342536","#2860A2",1.04],ibu:["bob","#39232A","#CB455F",.98],tante:["ponytail","#743C31","#258D81",.99],om:["spiky","#242134","#BC692F",1.02],adik_laki_laki:["curly","#432934","#199FD0",.79],adik_perempuan:["pigtails","#48272C","#DD639A",.77],bayi:["tuft","#513136","#E6AC48",.56]},styles:["crop","bun","receding","sidepart","bob","ponytail","spiky","curly","pigtails","tuft","long","buzz"],hands:{phone:1,flower:1,box:2},vehicles:["bicycle","motorcycle","car","bus","angkot"],times:["morning","noon","evening","night"],weather:["clear","rain","snow","fog","cloudy"]};var ff={ages:{baby:[.51,1.36,1.12],toddler:[.64,1.23,1.07],child:[.79,1.11,1],teen:[.93,1,.94],youngAdult:[1,.95,.98],adult:[1.06,.94,1.07],senior:[.98,.99,1.02]},cuts:["messyFringe","waves","coils","layeredBob","braids","tuft","sidepart","bun","buzz","ponytail","long","receding"],tops:["tee","schoolUniform","sweater"],bottoms:["shorts","trousers"],shoes:["sneakers","school","boots"],gear:["glasses","watch","backpack","cap","hijab"]};var ns=n=>ff.ages[n.ageGroup],Nc=n=>({softAngular:.19,square:.145,round:.27})[n.head.shape];function Fc(n,t,e=0){let i=n.attributes.position;for(let s=0;s<i.count;s++){let r=i.getY(s)+e,o=Math.exp(-((r+.12)**2)/.012)*.075*t.head.cheek;i.setX(s,i.getX(s)*(1+o-(.04+.15*t.head.jaw)*Math.max(0,-r/.41)**2))}n.computeVertexNormals()}function es(n,t,e,i,s,r,o,a){let l=new Xt(new Oe(1,16,12),new fe({color:t,roughness:.68}));return l.position.set(e,i,s),l.scale.set(r,o,a),n.add(l),l}function df(n,t,e,i,s,r,o){let a=n.dna,l=m=>a.gear.includes(m),c=3156028,u=n.hair,d=a.cut,p=a.outfit.top==="schoolUniform";if(l("hijab")){r(e,5400480,0,.017,-.119,.986,.989,.86,.28),r(e,5400480,0,.353,.178,.909,.252,.449,.122);for(let g of[-1,1])r(e,5400480,g*.416,-.104,.136,.17,.842,.55,.084).rotation.z=g*.075;r(e,5400480,0,-.419,.041,.867,.302,.726,.145),es(e,16371313,.19,-.401,.404,.052,.052,.022)}else if(l("cap"))o(e,{style:"buzz"},u,r),r(e,n.shirt,0,.367,-.012,.945,.344,.846,.168),r(e,c,0,.236,.382,.827,.062,.384,.03),es(e,16770213,0,.38,.411,.076,.076,.019);else if(["coils","messyFringe","waves","layeredBob","braids"].includes(d)){o(e,{style:d==="layeredBob"?"bob":"buzz"},u,r);for(let m=-3;m<=3;m++){let g=.347-.054*Math.abs(m/3)+.026*Math.cos(m*3);if(d==="coils")for(let x=-1;x<=1;x++)es(e,u,m*.118,g+.057,x*.254,.143,.148,.173);else{let x=d==="messyFringe"?.173+.044*Math.sin(m*4):.149;es(e,u,m*.108,g+.017,.296,.104,x,.12).rotation.z=d==="waves"?.81:.42*Math.cos(m*2),es(e,u,m*.109,g+.052,-.02,.139,.136,.29)}}if(d!=="layeredBob"){r(e,u,0,.148,-.289,.846,.57,.255,.12);for(let m of[-1,1])es(e,u,m*.372,.206,-.171,.099,.206,.225)}if(d==="braids")for(let m of[-1,1])for(let g=0;g<8;g++)es(e,g===6?n.shirt:u,m*(.43+.025*(g%2)),.18-.102*g,-.144,.097,.095,.109)}else o(e,{style:d},u,r);if(l("glasses")){for(let m of[-1,1]){let g=new Xt(new Vs(.127,.012,8,36),new fe({color:c}));g.position.set(m*.157,-.008,.388),t.add(g),r(t,c,m*.346,.015,.225,.022,.025,.37,.01).rotation.y=-m*.38}r(t,c,0,.008,.389,.067,.02,.02,.009)}if(l("backpack")){r(i,1521492,0,.39,-.343,.69,.791,.336,.119),r(i,13529399,0,.256,-.527,.531,.314,.091,.044);for(let m of[-1,1])r(i,1521492,m*.256,.532,.233,.083,.556,.115,.039)}if(p){for(let m of[-1,1])r(i,16776174,m*.103,.701,.256,.186,.148,.048,.021).rotation.z=m*.52;r(i,11873859,0,.497,.282,.082,.348,.051,.021),r(i,13840704,0,.678,.299,.092,.091,.052,.019).rotation.z=.785}else for(let m=0;m<3;m++)r(i,m===1?16764769:16708826,0,.159+m*.053,.25,.557,.029,.015,.007);for(let m of[-1,1])r(i,n.shirt,m*.151,.031,.231,.219,.036,.042,.017).rotation.z=m*.084}function sa(n,t,e,i,s){let r=[];for(let o=0;o<5;o++){let a=o===4,l=e(n,a?-s*.099:(o-1.5)*.05,a?-.036:-.104,a?.09:.025),c=[.099,.118,.107,.088,.105][o],u=e(l,0,-c*.53,0);for(let d of[l,u])t(d,i,0,-c*.25,0,a?.065:.047,c*.59,.064,.021);r.push({first:l,mid:u,thumb:a,j:o})}return(o,a=!1)=>{for(let{first:l,mid:c,thumb:u,j:d}of r)l.rotation.z=u?-s*.54:(d-1.5)*(a?.18:.025),l.rotation.x=u?o*.5:-o*.72,c.rotation.x=u?o*.72:-o}}var Tn=(...n)=>new z(...n),tn=[-1,1],ye=2697275,is=11322573,{sin:Oc,cos:Or,PI:ss}=Math;function zc(n,t,e,i,s,r){let o=new Xt(t,new fe({color:e,roughness:.68}));return n.add(o),o.position.set(i,s,r),o}function ra(n,t,e,i,s,r,o){return zc(n,new Vs(r,o,10,36),t,e,i,s)}function kc(n,t,e,i){let s=t.style||"crop";if(["kakek","nenek"].includes(t.role)){for(let r of tn)ra(n,ye,r*.156,0,.389,.112,.009);i(n,ye,0,0,.39,.084,.017,.017,.007)}if(t.role==="bayi"&&n.scale.setScalar(1.2),s==="tuft"||s==="receding"){if(s==="tuft")i(n,e,0,.421,.08,.14,.19,.14,.067).rotation.z=-.61;else for(let r of tn)i(n,e,r*.37,.23,-.09,.15,.29,.46,.07);return}i(n,e,0,.326,-.038,.889,s==="buzz"?.225:.328,.796,s==="buzz"?.11:.145);for(let r of tn)i(n,e,r*.388,.145,-.029,.104,.26,.43,.051);if(s!=="buzz"){if(["long","bob","ponytail","pigtails"].includes(s)){let r=s==="long"?.98:.59;i(n,e,0,.19-r/2,-.32,.905,r,.27,.119);for(let o of tn)if(s==="bob"||s==="long")i(n,e,o*.41,.23-r/2,0,.15,r,.44,.072);else if(s==="pigtails"||o===1){let a=s==="ponytail"?-.364:o*.48;i(n,16204401,a,s==="ponytail"?.414:.27,-.38,.23,.17,.2,.08),i(n,e,a*1.32,s==="ponytail"?.19:.06,-.45,.309,.58,.31,.15).rotation.z=s==="ponytail"?-.46:o*.29}}for(let r=0;r<5;r++){let o=(r-2)*.15;if(s==="spiky")zc(n,new Un(.15,.28,8),e,o,.52,.1).rotation.z=-.33;else if(s==="curly")i(n,e,o,.38+.05*Or(r*3),.251,.29,.29,.29,.144);else{let a=i(n,e,o,.407+.038*Or(r*1.7),.184,.219,.237,.394,.087);a.rotation.z=s==="sidepart"?-1.08:-.5+r*.037,a.rotation.x=.12,s==="sidepart"&&(a.position.y-=.08+.17*o)}}}}function Bc(n,t,e){let i=e.clone().sub(t);n.position.lerpVectors(t,e,.5),n.scale.y=i.length()+.055,n.quaternion.setFromUnitVectors(Tn(0,1,0),i.normalize())}function Gn(n,t,e,i,s,r){let o=r(n,t,0,0,0,i,1,i,i*.42),a=r(n,e,0,0,0,i*.91,1,i*.91,i*.42),l=r(n,e,0,0,0,i,i,i,i*.49),c=n.userData.shoes,u=n.userData.skin??e,d=s?r(n,c?16774106:15759417,0,0,0,c?.31:.219,.15,c?.46:.354,.064):r(n,u,0,0,0,.209,.207,.219,.1);if(s&&c){let p={boots:8933933,school:2171701,sneakers:2714281}[c];r(d,p,0,.074,0,.312,.174,.465,.078),c==="boots"&&r(d,p,0,.17,-.042,.303,.197,.326,.074);for(let m of[.095,.146])r(d,16774876,0,.162,m,.155,.018,.022,.008)}if(s&&(d.userData.sole=!0),!s&&(n.userData.grip||n.userData.freeSide)){let p=(f,h,b,y)=>{let M=new he;return f.add(M),M.position.set(h,b,y),M},m=n.userData.freeSide||n.userData.gripSide||(n.userData.grip==="box"?-1:1);n.userData.gripSide=-m;let g=n.userData.grip,x=p(d,0,0,0);g==="box"?(x.position.set(m*.019,0,.084),x.rotation.set(-Math.PI/2,0,m*Math.PI/2,"ZXY")):g&&(x.rotation.z=-m*.69),sa(x,r,p,u,m)(g?{box:.62,phone:.82,flower:1.24}[n.userData.grip]??1.07:.36)}return(p,m,g,x)=>{let f=m.clone().sub(p),h=f.length();if(h>2*x)throw Error("Target di luar jangkauan");f.normalize(),g.addScaledVector(f,-f.dot(g)).normalize();let b=l.position.lerpVectors(p,m,.5).addScaledVector(g,Math.sqrt(x**2-h*h/4));return Bc(o,p,b),Bc(a,b,m),d.position.copy(m),d}}function js(n,t,e){if(n.userData.eyeTarget=!0,t==="box"){e(n,12683856,0,0,0,.78,.58,.54,.018),e(n,15187581,0,0,0,.138,.594,.555,.006);for(let i of tn)e(n,6438445,i*.275,.147,.274,.121,.029,.012,.005)}else if(t==="phone")e(n,ye,0,.095,0,.208,.363,.06,.025),e(n,4627394,0,.095,.03,.178,.31,.012,.006),e(n,12122623,0,.18,.038,.13,.055,.01,.004);else{e(n,3708763,0,.124,0,.036,.58,.036,.017);for(let i=0;i<6;i++)e(n,16006248,.104*Or(i*ss/3),.41+.104*Oc(i*ss/3),0,.148,.148,.09,.044);e(n,16761145,0,.41,.045,.144,.144,.084,.04)}}function Zx(n,t,e,i,s,r){let o=t==="bicycle",a=o||t==="motorcycle",l=t==="bus",c=o?41371:a?{sport:13973825,classic:4633517,city:16095017,touring:1926035}[s]||1926035:l?16100644:t==="car"?13904720:2076036,u=[],d=a?.395:.343,p=(x,f,h=.063,b=c)=>Bc(e(n,b,0,0,0,h,1,h,h*.42),Tn(...x),Tn(...f));for(let x of tn)for(let f of a?[0]:[-.83,.83]){let h=i(n,f,d,a?x*.78:x<0&&l?-1.97:x*.98);h.userData.wheel=!0,u.push(h),ra(h,ye,0,0,0,d-(o?.044:.091),o?.044:.091).rotation.y=ss/2;for(let b=0;b<5;b++)e(h,is,0,0,0,.04,.59,o?.019:.057,.009).rotation.x=b*ss/5;e(h,ye,0,0,0,.181,.135,.135,.065)}let m=1.09;if(e(n,ye,0,m-.064,0,.425,.128,a?.426:.58,.058),a){let x=[0,.534,.135],f=[0,1.497,.546];for(let h of[[0,.395,-.78],[0,1.06,0],[0,1.03,.64]])p(h,x);if(p([0,.395,-.78],[0,1.06,0]),p([0,1,0],[0,1.03,.64]),p([0,.395,.78],f,.078,is),e(n,ye,...f,.963,.076,.076,.034),!o){let h=s==="sport",b=s==="classic";e(n,c,0,.843,-.251,.377,.362,.938,.147),e(n,ye,0,.96,-.353,.423,.133,.956,.062),e(n,c,0,.872,.512,.302,.87,.19,.088).rotation.x=h?-.26:.12;for(let y of tn)e(n,16768424,y*.19,.859,-.35,.019,.061,.586,.009).rotation.x=h?.19:0,p([y*.27,1.48,.588],[y*.41,1.718,.67],.028,ye),e(n,is,y*.41,1.735,.67,.152,.105,.053,.026);if(s==="touring"&&e(n,ye,0,1.148,-.754,.55,.331,.393,.058),s==="city"&&e(n,6833456,0,1.133,.825,.475,.256,.328,.057),b&&ra(n,is,0,1.334,.816,.143,.025),h)for(let y of tn)e(n,c,y*.14,.929,-.751,.113,.123,.474,.054).rotation.x=.393;e(n,ye,0,.586,0,.314,.33,.49,.115),e(n,c,0,1.326,.613,.48,.38,.296,.132),e(n,16772257,0,1.334,.757,.295,.207,.084,.041)}}else{let x=l?1.18:0,f=-x/2,h=2.85+x,b=r?2310490:10213614;l&&e(n,c,0,.76,-1.915,1.723,1.089,1.31,.094),e(n,c,0,.416,0,1.728,.212,2.92,.095);for(let y of[-.98,.98])e(n,c,0,.794,y,1.728,.69,.96,.115);e(n,ye,0,1.317,-.278,.72,.798,.145,.069),e(n,ye,0,.379,1.438,1.59,.153,.164,.064),e(n,ye,0,.68,1.458,.64,.211,.057,.025);for(let y of tn){e(n,16773031,y*.59,.801,1.46,.329,.189,.076,.036),e(n,c,y*.815,.88,0,.09,.978,2.66,.041);for(let M of[-1.24-x,-.59,1.236,...l?[-1.458]:[]])e(n,c,y*.789,2.12,M,.099,2.124,.103,.04);e(n,16771764,y*.869,1.161,f,.021,.119,h-.27,.01),e(n,ye,y*.865,1.319,.029,.042,.05,.201,.018),e(n,b,y*.758,2.19,-.926-x/2,.038,1.695,.65+x,.018),r&&e(n,b,y*.758,2.19,.323,.038,1.695,1.822,.018),e(n,is,y*.924,1.689,1.067,.237,.158,.101,.043)}if(e(n,t==="car"?c:16773073,0,3.285,f,1.76,.198,h,.084),e(n,2508636,0,2.104,-1.285-x,1.55,1.973,.11,.045),r)e(n,b,0,2.165,1.236,1.54,1.985,.042,.018);else for(let[y,M,I,S]of[[0,1.236,1.54,.026],[-.76,.323,.026,1.82],[.76,.323,.026,1.82]])zc(n,new Ie(I,1.86,S),9231085,y,2.16,M).material.setValues({transparent:!0,opacity:.103,depthWrite:!1});if(t!=="car"){e(n,ye,0,3.204,1.399,1.01,.21,.08,.034);for(let y=-2;y<=2;y++)e(n,16768392,y*.16,3.204,1.44,.094,.089,.023,.01);l||e(n,16760113,0,3.448,0,.686,.151,.47,.052)}r||ra(n,ye,0,1.497,.546,.36,.04),p([0,1.497,.546],[0,1,.92],.104,ye)}let g=tn.map(x=>{let f=i(n,x*.224,.534,.135);return o?e(f,is,0,0,0,.042,.207,.042,.02):e(n,is,x*.223,.534,.295,.226,.041,.05,.018),[f,e(n,ye,x*.305,0,0,.221,.048,.168,.018)]});return(x,f,h,b)=>{let y=o?b==null?2*ss*x:b/(2*d):0;return u.forEach(M=>M.rotation.x=b==null?x*(o?4*ss:9):b/d),tn.forEach((M,I)=>{let[S,R]=g[I],T=y+I*ss;S.rotation.x=T,S.position.set(M*.224,.534+.1*Or(T),.135+.1*Oc(T)),R.position.set(M*.305,.534+(o?.2*Or(T):0),o?.135+.2*Oc(T):.295),!r&&(f[I](Tn(M*.378,m+.0675+.681,0),Tn(M*.36,1.497,.546),Tn(M,-1,0),.344),h[I](Tn(M*.176,m+.0675,0),R.position.clone().add(Tn(0,.099,0)),Tn(M*.29,0,1),.46))}),m+.0675}}function pf({root:n,torso:t,arms:e,legs:i,blue:s,skin:r,ch:o,box:a,node:l}){let c=o.dna?ns(o.dna)[0]:Fr.family[o.role]?.[3]||1;n.scale.setScalar(c);let u=new Map;return(d,p,m=!1,g)=>{let x=d.vehicle||d.prop,f=d.vehicle?2:Fr.hands[x]||0;if(u.forEach(y=>y.group.visible=!1),e.forEach((y,M)=>y.visible=M<2-f),i.forEach(y=>y.visible=!d.vehicle),!f)return;let h=[x,d.model,m].join("/");if(!u.has(h)){let y=l(d.vehicle?n:t);o.dna&&(y.userData.grip=x);let M=m?[]:tn.map((I,S)=>S>=2-f&&Gn(y,s,r,.19,!1,a));if(d.vehicle){let I=m?[]:tn.map(()=>Gn(y,ye,ye,.188,!0,a)),S=Zx(y,x,a,l,d.model,m);u.set(h,{group:y,pose:(R,T)=>t.position.y=S(R,M,I,T)})}else{let I=l(y,f===2?0:.455,f===2?.325:.384,f===2?.554:.501);js(I,x,a),M.forEach((S,R)=>{let T=tn[R];S&&S(Tn(T*.378,.681,0),I.position.clone().add(Tn(f===2?T*.451:0,0,f===2?0:-.039)),Tn(T,-1,0),.371)}),u.set(h,{group:y})}}let b=u.get(h);b.group.visible=!0,b.pose?.(p,g)}}var Wn=(...n)=>new z(...n),{sin:Ks,cos:Z_,PI:Qs,abs:Vc,min:tr,max:rs,sqrt:mf}=Math,oa=n=>(n=li.clamp(n,0,1),n*n*(3-2*n)),Hc=new WeakMap;function Jx(n,t){if(Hc.get(n)?.k===t)return Hc.get(n);let e=n.distance??2.4,i=e/2,s=[];for(let d of n.set||[]){let p=Wn(...d.size).multiplyScalar(.5),m=new _e(p.clone().negate(),p).applyMatrix4(new jt().makeRotationFromEuler(new We(...d.rotation||[0,0,0])).setPosition(...d.at)),g=Qe(n.world);if(m.max.y<=g+.001||m.min.y>g+3.7*t)continue;let x=m.min.x/t-1.18,f=m.max.x/t+1.18;f<-i||x>i||s.push({left:x,right:f,low:m.min.z/t-1.01,high:m.max.z/t+1.01})}let r=0,o=1/0,a=-1/0,l=s.filter(d=>d.low<=0&&d.high>=0);if(l.length&&(o=tr(...l.map(p=>p.left)),a=rs(...l.map(p=>p.right)),r=[rs(...l.map(p=>p.high)),tr(...l.map(p=>p.low))].sort((p,m)=>Vc(p)-Vc(m)).find(p=>Vc(p)<=1.65&&!s.some(m=>m.right>=o-2.5&&m.left<=a+2.5&&!l.includes(m)&&m.low<rs(0,p)&&m.high>tr(0,p))),r===void 0))throw Error("Collision: koridor tidak aman, pindahkan penghalang");let u={distance:e,half:i,k:t,offset:d=>r===0?0:r*oa(1-rs(0,o-d,d-a)/2.5),lane:r};return Hc.set(n,u),u}function $x(n,t,e){let i=t==="run"?1.85:1,s=e==="run"?1.85:1,r=oa(n);return(i*r+(s-i)*r*r*r*(1-.5*r))/((i+s)/2)}var jx={calm:[0,1,1,0],happy:[-.04,1.28,1.3,-.1],sad:[.13,.57,.55,.24],afraid:[.18,.85,1.15,-.14],angry:[.145,1.24,.91,.09],tired:[.21,.49,.64,.27]};function Gc(n,t,e){let i=n.advanced,s=Jx(n,t),r=i.to??n.motion,o=$x(e,n.motion,r),a=(o-.5)*s.distance,l=li.lerp(+(n.motion==="run"),+(r==="run"),oa((e-.22)/.56)),[c,u,d,p]=jx[i.emotion??"calm"],m=rs(2,Math.ceil(s.distance/(s.lane?.23:.235+.035*Kx(n.motion,r)))),g=o*(m+1),x=tr(m,Math.floor(g)),f=g-x,h=Ks(Qs*f)**2,b=(x%2?-1:1)*h,y=s.offset(a),M=i.load??(n.actors[0].prop==="box"?.5:0),I=(.058-.018*l)*b,S=Ks(Qs*o),R=[-1,1].map((v,_)=>{let A=_===x%2,O=L=>li.clamp(L,0,m)*s.distance/m-s.half,C=O(A?x-1:x),F=O(A?x+1:x),U=oa(f),w=li.lerp(C,F,U)-a,N=y-li.lerp(s.offset(C),s.offset(F),U);return Wn(v*.181+N,.075+(A?(.108+.096*l)*h*d:0),w)}),T=tr(.956-.054*M-.03*S-.045*d*h,...R.map((v,_)=>v.y+mf(.909**2-v.z**2-(v.x-I-(_?1:-1)*.176)**2)));return{x:a,lateral:y,feet:R,hip:T,shift:I,phase:g,run:l,load:M,nod:p,weight:b,lean:c+S*(.07+.127*l)-M*.103,swing:u*(.19+.105*l)*Ks(Qs*g)*S,lag:Ks(Qs*g-.59)*S*(.75+.25*l)}}function Kx(n,t){return(+(n==="run")+ +(t==="run"))/2}function gf({ch:n,root:t,torso:e,neck:i,arms:s,legs:r,hairGroup:o,blue:a,skin:l,box:c,node:u}){let d=new Map,p=t.scale.x;function m(g){let x=u(t),f=[],h=[],b=n?.dna?.outfit,y=b?.top==="schoolUniform"?10691385:3421778;x.userData.shoes=b?.shoes??"sneakers";for(let R of[-1,1]){f.push(Gn(x,y,b?.bottom==="shorts"?l:y,.267,!0,c));let T=u(x);T.userData.freeSide=R,T.userData.skin=l,(g==="box"||g!=="none"&&R===1)&&(T.userData.grip=g,T.userData.gripSide=R),h.push(Gn(T,a,b?.top==="sweater"?a:l,.203,!1,c))}let M=u(x);g!=="none"&&js(M,g,c);let I=c(x,a,0,0,0,.732,.095,.513,.045),S=u(x);return c(S,16037193,0,-.081,0,.095,.17,.04,.018),{rig:x,hands:h,feet:f,hem:I,tag:S,prop:M}}return(g,x,f,h=0)=>{for(let U of d.values())U.rig.visible=!1;if(!x.advanced)return;let b=g.prop||"none",y=x.advanced;d.has(b)||d.set(b,m(b));let{rig:M,hands:I,feet:S,hem:R,tag:T,prop:v}=d.get(b);M.visible=!0;for(let U of[...s,...r])U.visible=!1;let _=Gc(x,p,f),A=y.size??1;t.position.set(p*_.x,Qe(x.world),p*_.lateral),t.rotation.set(0,Qs/2,0),e.position.set(_.shift,_.hip,0),e.rotation.set(_.lean,0,-.045*_.weight),e.updateMatrix(),i.rotation.x=_.nod-.35*_.lean+(g.action==="nod"?.163*Ks(4*Qs*f):.035*Ks(4*h)),i.rotation.y=-.28,i.position.x=-.26*_.shift;let O=_.lag*(y.secondary??1);o.rotation.set(.055*O,0,.052*O),R.position.set(_.shift,_.hip+.034,0),R.rotation.z=.054*O,T.position.set(_.shift+.197,_.hip+.095,.269),T.rotation.z=.31*O,v.scale.setScalar(A);let C=b==="box";if(v.position.set(_.shift+(C?0:.454),_.hip+.365-.09*_.load+.026*_.lag,C?.39+.27*A+.23*rs(0,_.lean):.51+.22*rs(0,_.lean)),C)for(let U of[-1,1]){let w=Wn(U*.378,.681,0).applyMatrix4(e.matrix),N=_.shift+U*(.39*A+.072)-w.x,L=v.position.y-w.y,k=w.z+mf(.9**2-N**2-L**2)-.27*(A-1);v.position.z=tr(v.position.z,k)}let F=[];for(let[U,w]of[-1,1].entries()){let N=S[U](Wn(w*.176+_.shift,_.hip,0),_.feet[U],Wn(0,0,1),.459),L=Wn(w*.378,.681,0).applyMatrix4(e.matrix),k=Wn(_.shift+w*.493,_.hip-.032+.11*_.run,L.z+.065+w*_.swing),X=C||b!=="none"&&U===1;C?k.copy(v.position).add(Wn(w*(.39*A+.072),0,.27*(A-1))):X&&k.copy(v.position).add(Wn(0,0,b==="phone"?-.061:-.036));let Q=I[U](L,k,Wn(w*.48,-.35,-1),.46);F.push({foot:N,hand:Q,holding:X})}return{contacts:F,prop:v,pose:_}}}var dn=(...n)=>new z(...n),{sin:fn,cos:xf,PI:Xn}=Math,En=n=>(n=li.clamp(n,0,1),n*n*(3-2*n)),er=[-1,1],_f=n=>["handshake","handoff","hug"].includes(n.motion),qc=n=>["walk","run","depart","drive"].includes(n.motion),Wc=new WeakMap,Xc=new WeakMap;function vf(n,t){if(Xc.has(n))return;t.updateMatrixWorld(!0);let e=[];t.traverse(i=>{if(!i.isMesh||i.userData.custom)return;let s=new _e().setFromObject(i);s.max.y>Qe(n.world)+.06&&s.min.y<3.65&&(n.advanced||s.min.z<1.15&&s.max.z>-1.15)&&e.push(s)}),Xc.set(n,e)}function Br(n,t){if(Wc.has(n))return Wc.get(n);let e=n.actors[0].vehicle,i=(n.distance??(e?5:1.8))*t,s=(n.actors[0].prop==="box"?.93:e?["bicycle","motorcycle"].includes(e)?1.25:1.55:.65)*t,r=(e?1.1:.66)*t,o=-i/2,a=i/2;for(let c of n.set||[]){let u=new jt().makeRotationFromEuler(new We(...c.rotation||[0,0,0]));u.setPosition(...c.at);let d=dn(...c.size).multiplyScalar(.5),p=new _e(d.clone().negate(),d).applyMatrix4(u);if(!(p.min.y>3.65*t+Qe(n.world)||p.max.y<=Qe(n.world)||p.min.z>r||p.max.z<-r)&&!(p.max.x<o-(e==="bus"?2.65*t:s))){if(p.min.x-s<=o)throw Error("Collision: posisi awal terhalang");a=Math.min(a,p.min.x-s-.06)}}if(a<=o)throw Error("Collision: tidak ada ruang gerak");let l={start:o,end:a};return Wc.set(n,l),l}function aa(n,t,e){if(!qc(n))return 0;let{start:i,end:s}=Br(n,e);return(s-i)*En(n.motion==="depart"?(t-.42)/.58:t)}function yf(n,t,e,i){if(t.advanced){let{x:c,lateral:u}=Gc(t,i,e);n.position.set((c+5.8)*i,2.19*i,(u+8.32)*i),n.lookAt(c*i,Qe(t.world)+1.42*i,u*i),n.updateMatrixWorld();return}let s=_f(t),r=t.motion==="drive",o=qc(t)?Br(t,i).start+aa(t,e,i):0,a=(r?t.actors[0].vehicle==="bus"?18:["car","angkot"].includes(t.actors[0].vehicle)?15:10:s?11.8:t.motion==="depart"?10.2:9.5)*i,l=r?.51:s?.24+.35*(En(e)-.5):.46;n.position.set(o+a*fn(l),i*(r?2.48:2.08),a*xf(l)),n.lookAt(o,1.39*i,0),n.updateMatrixWorld()}function Mf({ch:n,root:t,torso:e,neck:i,arms:s,legs:r,hairGroup:o,blue:a,skin:l,box:c,node:u}){let d,p=!1,m,g,x,f,h,b,y,M,I,S=t.scale.x;function R(){m=u(t),g=er.map(()=>Gn(m,3225939,3225939,.227,!0,c)),x=er.map(()=>Gn(m,a,l,.196,!1,c)),f=u(m),f.userData.furniture=!0,c(f,9655602,0,.524,0,.887,.12,.65,.046),c(f,11232052,0,.99,-.33,.88,.916,.09,.04);for(let T of er)for(let v of er)c(f,5714729,T*.35,.24,v*.239,.082,.48,.082,.03);h=u(m),js(h,"box",c),I={};for(let T of["phone","flower"])I[T]=u(m),js(I[T],T,c);b=u(m),c(b,a,0,0,0,.74,.118,.527,.051),y=u(m),c(y,16755508,0,-.181,0,.144,.403,.052,.025),M=u(m),c(M,16768106,0,-.111,0,.112,.118,.044,.02)}return(T,v,_,A,O)=>{if(i.position.x=0,o.rotation.set(0,0,0),m&&(m.visible=!1),p&&(e.position.x=0,e.rotation.z=0,v.advanced||d(T,v,_,A)),p=!!v.advanced,v.advanced)return d??=gf({ch:n,root:t,torso:e,neck:i,arms:s,legs:r,hairGroup:o,blue:a,skin:l,box:c,node:u}),d(T,v,_,A);if(!v.motion)return;let C=v.motion,F=O?-1:1,U=_f(v),w=["walk","run"].includes(C),N=C==="depart",L=N||["sitDown","standUp"].includes(C),k=w||N,X=En(N?(_-.42)/.58:_),Q=Qe(v.world),St=aa(v,_,S);if(t.position.set(qc(v)?Br(v,S).start+St:0,Q,0),t.rotation.set(0,Xn/2,0),T.vehicle)return;m||R(),m.visible=!0,f.visible=L,h.visible=C==="handoff"&&!O||T.prop==="box";for(let H of[...r,...s])H.visible=!1;for(let H of Object.keys(I))I[H].visible=T.prop===H;let Dt=N?1-En(_/.39):L?En((C==="standUp"?1-_:_)*1.34-.17):0,Z=En(_*4)*En((1-_)*4),it=C==="hug",mt=it?.638-.34*Z:C==="handoff"?.929:.686;U&&(t.rotation.y=F*Xn/2,t.position.x=-F*mt*S,it&&(t.position.z=F*.241*S));let ot=k?(Br(v,S).end-Br(v,S).start)/S:0,vt=Math.max(2,Math.ceil(ot/(C==="run"?.299:.248))),Ut=ot/vt,Ct=k?X*(vt+1):0,Ot=Math.min(vt,Math.floor(Ct)),K=Ct-Ot,et=fn(Xn*K)**2,B=C==="run"?.222:.125,gt=er.map((H,J)=>{let nt=0,j=0;if(k){let wt=Ot%2===J;nt=(wt?li.lerp(Math.max(0,Ot-1),Math.min(vt,Ot+1),En(K)):Ot)*Ut-St/S,j=wt?B*et:0}return it&&(nt=-.34*Z),{z:nt,height:j}}),tt=Math.min(...gt.map(({z:H,height:J})=>.075+J+Math.sqrt(.913**2-(H+.49*Dt)**2))),ht=Math.min(tt,.969-.3175*Dt-(k?.039*et+.054*fn(Xn*X)**2:0)-(it?.082*Z:0));e.position.set(0,ht,-.49*Dt),e.rotation.x=.24*fn(Xn*Dt)+(w?.095*fn(Xn*_):0),f.position.z=-.49-(N?St/S:0),i.rotation.y=U?-.14*F:-.26,it&&(i.rotation.set(0,0,.69*Z),i.position.x=-.105*Z);let at=k?fn(Xn*Ct-.58)*fn(Xn*_):.42*fn(4*A);o.rotation.z=.057*at,o.rotation.x=.04*fn(5*A-.4),b.position.set(0,ht+.076,e.position.z),b.rotation.z=.048*at,y.position.set(0,ht+.714,e.position.z-.241),y.rotation.x=.28+.22*at,M.position.set(.168,ht+.59,e.position.z+.267+.58*fn(e.rotation.x)),M.rotation.z=.32*at;let Tt=.558+.046*fn(A*3),lt=ht+.32+.046*xf(A*3),D=En((_-.21)/.58),E=.358*(2*D-1);h.visible&&h.position.set(0,C==="handoff"?1.26:lt,C==="handoff"?mt+E:Tt),e.updateMatrix(),er.forEach((H,J)=>{let{z:nt,height:j}=gt[J];g[J](dn(H*.176,ht,e.position.z),dn(H*.181,.075+j,nt),dn(0,0,1),.459);let wt=dn(H*.378,.681,0).applyMatrix4(e.matrix),ut=dn(H*.454,ht+.093,e.position.z+.1+.274*H*fn(Xn*Ct));if(L&&(ut.z+=.39*Dt),J===1&&I[T.prop]&&(I[T.prop].position.set(.45,lt,Tt),ut.copy(I[T.prop].position),ut.z-=.042),T.prop==="box"&&ut.set(H*.45,lt,Tt),C==="handshake"&&H===-F&&ut.lerp(dn(H*.397,1.335+.069*fn(6*Xn*_),mt-.082),Z),C==="handoff"){let xt=En(O?(_-.3)*5:(.7-_)*5);ut.lerp(dn(H*.401,1.26,mt+F*E-.211),xt)}it&&ut.lerp(dn(H*.475+.204,1.404+F*.131,mt+.178),Z),x[J](wt,ut,dn(H,-1,0),.46)})}}function bf(n,t,e){n.updateMatrixWorld(!0);let i=Qe(e.world),s=new _e,r=[],o=[];if(n.traverseVisible(a=>{if(!a.isMesh||a.material.side===ge)return;a.geometry.boundingBox||a.geometry.computeBoundingBox();let l=a.geometry.boundingBox.clone().applyMatrix4(a.matrixWorld);if(l.min.y<i-.001||a.geometry.type==="TorusGeometry"){let c=a.geometry.attributes.position,u=dn();l.makeEmpty();for(let d=0;d<c.count;d++)l.expandByPoint(u.fromBufferAttribute(c,d).applyMatrix4(a.matrixWorld))}if(!Number.isFinite(l.min.y+l.max.x+l.min.z))throw Error("Anatomi tidak valid");if(a.userData.sole&&r.push(l.min.y),a.userData.body&&o.push(l),s.union(l),!(e.motion==="depart"&&a.parent.userData.furniture))for(let c of[l.min.x,l.max.x])for(let u of[l.min.y,l.max.y])for(let d of[l.min.z,l.max.z]){let p=dn(c,u,d).project(t);if(Math.abs(p.x)>1||Math.abs(p.y)>1||Math.abs(p.z)>1)throw Error("Framing terpotong")}}),s.min.y<i-.038)throw Error("Menembus lantai");if(s.min.y>i+.034)throw Error("Objek melayang");if(e.motion!=="drive"&&(r.length!==2||Math.min(...r)>i+.012))throw Error("Kontak kaki");for(let a of e.set||[]){let l=dn(...a.size).multiplyScalar(.5),c=new _e(l.clone().negate(),l).applyMatrix4(new jt().makeRotationFromEuler(new We(...a.rotation||[0,0,0])).setPosition(...a.at));if(c.max.y>i+.001&&c.intersectsBox(s))throw Error("Collision: properti set")}for(let a of Xc.get(e)||[])if(s.intersectsBox(a))throw Error("Collision: lingkungan");return o}function la(n,t,e,i){let s=o=>{o&&(n.fillStyle=o,n.fillRect(0,0,1080,1920))};s({night:i?"#17205850":"#0a144682",morning:"#fff1b122",evening:"#ea652636"}[t.time]),s({rain:"#29456444",cloudy:"#54586c40",fog:"#d8e5ec38"}[t.weather]);let r=t.weather==="rain";if(!(!r&&t.weather!=="snow")){n.fillStyle="#edfbffac";for(let o=0;o<163;o++){let a=(o*317+2050+76*Math.sin(e+o*8))%1080,l=(o*743+e*(r?1260:156)+o*o)%1980-30;r?n.fillRect(a,l,2,22):(n.beginPath(),n.arc(a,l,3+o%5,0,2*Math.PI),n.fill())}}}function Sf(n,t){n.save(),n.translate(519,0),n.scale(1.16,1),n.font="56px Anton",n.textAlign="center",n.lineJoin="round";let e=[""];for(let i of t.toUpperCase().split(/\s+/)){let s=(e.at(-1)+" "+i).trim();e.at(-1)&&n.measureText(s).width>800?e.push(i):e[e.length-1]=s}n.strokeStyle="#201716",n.lineWidth=3.6,n.fillStyle="white",e.forEach((i,s)=>{let r=1557-68*(e.length-1-s);n.shadowColor="#190f0ce0",n.shadowBlur=7*n.getTransform().a,n.shadowOffsetY=3*n.getTransform().a,n.strokeText(i,0,r,800),n.shadowColor="transparent",n.fillText(i,0,r,800)}),n.restore()}function wf(n,t,e){n.save(),n.textAlign="center",n.lineJoin="round";let i=540,s=1556,r=900;n.font="53px Anton";let o=[""];for(let l of t.toLocaleUpperCase("id").trim().split(/\s+/)){let c=(o.at(-1)+" "+l).trim();o.at(-1)&&n.measureText(c).width>r?o.push(l):o[o.length-1]=c}let a=s-60*(o.length-1);if(n.lineWidth=5,n.strokeStyle="#252025",n.fillStyle="#fffdf6",n.shadowColor="#211914a8",n.shadowBlur=2,n.shadowOffsetY=2.5,o.forEach((l,c)=>{n.strokeText(l,i,a+60*c,r),n.fillText(l,i,a+60*c,r)}),e){let l=e.toLocaleUpperCase("id");n.font="23px Anton",n.letterSpacing="3px",n.fillStyle="#f1cc7f",n.strokeStyle="#30251d",n.lineWidth=2.8,n.strokeText(l,i,a-58,r),n.fillText(l,i,a-58,r)}n.restore()}function Tf(n,t,e){if(!["readWA","replyWA"].includes(t?.action))return;n.save(),n.font="bold 44px sans-serif",n.textAlign="left";function i(s,r,o,a){let l=Math.min(735,n.measureText(o).width+82);n.fillStyle=a,n.beginPath(),n.roundRect(s,r,l,95,32),n.fill(),n.fillStyle="#164238",n.fillText(o,s+41,r+63,653)}if(i(85,81,t.message||"Pesan masuk","#fafffb"),t.action==="replyWA"){let s=e>.68?t.reply||"Terkirim \u2713\u2713":".".repeat(1+Math.floor(e*12)%3);i(994-Math.min(735,n.measureText(s).width+82),190,s,"#b7f4c3")}n.restore()}var os=[["Sorak gembira",.5,"Mata melengkung tertutup, alis naik, mulut lebar dengan lidah.","arc",0,-4,0,0,36,32,9,-6,.04,1],["Menyimak",7.5,"Mata terbuka mengarah ke lawan bicara, bibir rata.","open",-6,1,0,0,14,1,0,0,-.04,0],["Heran",10.5,"Alis tinggi, mata membulat, mulut O kecil.","open",0,-8,0,0,10,14,0,0,.07,0],["Senyum ramah",11.5,"Tatapan lembut dengan ujung bibir terangkat.","open",1,1,1,0,20,1,9,0,-.04,0],["Tegas",14.5,"Pangkal alis turun dan bibir mengatup.","open",0,4,-10,0,15,1,-2,0,0,0],["Percaya diri",15.5,"Mata terpejam, satu sudut bibir naik.","closed",0,-1,2,4,19,1,6,7,.08,0],["Kewalahan",18.5,"Mata terkatup rapat, alis terangkat ke tengah dan bibir tertekuk.","squeeze",0,3,9,0,22,5,-9,0,-.08,0],["Fokus",23.5,"Mata mengarah ke bawah dan alis sedikit menukik.","down",0,3,-5,0,14,1,0,0,0,0],["Lelah",29.5,"Kelopak turun, alis berat dan ujung bibir merosot.","half",0,5,4,0,16,1,-5,0,-.04,0],["Murung",36.5,"Tatapan rendah dan bibir melengkung turun.","down",0,4,9,0,19,1,-9,0,.02,0],["Cemas",42.5,"Alis bagian dalam naik, mata terbuka, mulut sedikit terbuka.","open",0,-2,9,0,13,10,-3,0,-.05,0],["Senyum gugup",45.5,"Alis khawatir dan senyum kecil asimetris.","open",4,0,10,0,17,1,6,3,-.095,0],["Senyum hangat",52.5,"Pipi terangkat, mata melengkung dan bibir tertutup.","arc",0,0,2,0,23,1,11,0,.05,0],["Tertawa",54.5,"Mata menyipit gembira, mulut terbuka bulat.","arc",0,-4,1,0,23,21,6,0,-.05,1],["Berpikir",59.5,"Pandangan menyamping ke atas, satu alis terangkat.","up",6,-1,4,6,13,1,-2,0,.12,0],["Mengunyah",62.5,"Bibir mengerucut dengan gerakan rahang berulang.","down",0,1,2,0,12,6,1,0,-.03,0],["Meneguk",71.5,"Mata dipejamkan dan bibir membentuk lingkar kecil.","closed",0,-1,3,0,8,9,0,0,.03,0],["Terlelap",73.5,"Kelopak tertutup rileks, alis datar, bibir tenang.","closed",0,4,0,0,13,1,1,0,-.15,0],["Bertekad",85.5,"Tatapan lurus, alis menukik dengan senyum tipis.","open",0,4,-9,0,18,1,4,0,0,0],["Menyapa",92.5,"Wajah cerah, bibir berganti antara O dan senyum.","open",0,-4,1,0,19,13,6,0,.07,1],["Malu",102.5,"Mata melirik ke bawah, alis miring, bibir pendek.","down",-5,2,8,0,12,1,-4,0,.09,0],["Terkejut",115.5,"Mata terbuka lebar dengan pupil kecil, alis naik dan mulut O.","wide",0,-10,2,0,14,20,0,0,-.05,0],["Memohon maaf",157.5,"Tatapan khawatir ke samping dan mulut berbicara dengan sudut turun.","open",-6,-1,11,0,19,12,-6,0,.085,0],["Bingung",164.5,"Mata membulat, alis tidak sejajar, kepala miring dan mulut ternganga.","wide",1,-6,1,7,11,15,0,0,-.14,0]];function Ef(n){n.background=new Ft(10410481),n.fog=new Ei(16768956,.045),n.add(new ai(14742527,16764850,1.37));let t=new Fn(16768420,2.4);t.position.set(4,6,3),n.add(t),t.castShadow=!0,t.shadow.mapSize.set(1024,1024),Object.assign(t.shadow.camera,{left:-6,right:6,top:6,bottom:-6}),t.shadow.normalBias=.028;let{sin:e,cos:i,PI:s,exp:r}=Math,o=2169895,a=16759945,l=6342380,c=16755465,u=14365732,d=16772542;function p(v,_,A,O,C){return v.add(_),_.position.set(A,O,C),_}let m=(v,_=0,A=0,O=0)=>p(v,new he,_,A,O),g=Uint8Array.from({length:65536},(v,_)=>128+120*e(_*_*12.23)),x=new Ln(g,256,256,Pr);x.needsUpdate=!0;function f(v,_,A,O,C,F){let U=p(v,new Xt(_,A.isMaterial?A:new fe({color:A,roughness:.91,metalness:0,..._.type==="BoxGeometry"&&A!==o?{bumpMap:x,bumpScale:.001}:{}})),O,C,F);return U.castShadow=U.receiveShadow=!0,U}function h(v,_,A,O,C,F,U,w,N=0){return f(v,N?new Ys(F,U,w,2,N):new Ie(F,U,w),_,A,O,C)}function b(v,_,A,O,C,F,U=F,w=F){let N=f(v,new Oe(1,16,10),_,A,O,C);return N.scale.set(F,U,w),N}function y(v,_,A,O,C){let F=new z(...A),U=new z(...O),w=f(v,new oi(C,C,F.distanceTo(U),10),_,...F.clone().lerp(U,.5).toArray());return w.quaternion.setFromUnitVectors(new z(0,1,0),U.sub(F).normalize()),w}function M(v,_,A){let O=document.createElement("canvas");O.width=512,O.height=128;let C=O.getContext("2d");return C.fillStyle=_,C.fillRect(0,0,512,128),C.fillStyle=A,C.font="900 74px sans-serif",C.textAlign="center",C.fillText(v,256,92,475),new Ne({map:new Ai(O)})}let I=new fe({color:10455417,roughness:.96});I.bumpMap=x,I.bumpScale=.003;let S=h(n,I,0,-.1,-4,36,.2,40);for(let v of[-1,1]){for(let _=0;_<12;_++)h(n,11704187,v*2.18,.057,3-_*1.08,.83,.115,1.069,.025);for(let _=0;_<3;_++){let A=-3.6-5*_,O=v*2.05;y(n,7362121,[O,0,A],[O,6.7,A],.072),h(n,o,O,5.66,A,1.26,.085,.11);for(let C=-1;C<2;C++){let F=[];for(let U=0;U<=10;U++)F.push(new z(O+C*.48,5.76-.58*e(U*s/10),A-U*.5));f(n,new Zi(new Ci(F),14,.016,5),o,0,0,0)}}}for(let v=0;v<3;v++){let _=[];for(let A=0;A<=15;A++)_.push(new z(-4+A*.55,6.2+v*.24-1.19*e(A*s/15)-A*.083,-4-A*.33));f(n,new Zi(new Ci(_),20,.02,5),o,0,0,0)}h(n,14855283,0,2.3,-14,15,5,2);for(let v=-4;v<=4;v++)h(n,[15043426,16761449,7909284][(v+6)%3],v*1.48,4.73,-12.8,1.46,1.23,.33);for(let v of[-1,1])for(let _=0;_<4;_++){let A=m(n,v*(4-_*.22),0,-2-_*4),O=[u,l,c,2197366][(_+v+1)%4];A.rotation.y=-v*.45,h(A,d,0,2,0,3.8,4,3),h(A,3482680,0,1.3,1.52,3,2.6,.1),h(A,O,0,3.63,1.58,3.6,.77,.15),f(A,new Fe(3.35,.72),M(["KEDAI","SOTO","BAKSO","KOPI"][_],"#89271e","#ffdd89"),0,3.63,1.67),h(A,11880493,0,3.03,2.12,4,.18,1.59).rotation.x=.28;for(let C=-10;C<=10;C++)y(A,10698025,[C*.185,3.35,1.38],[C*.185,2.91,2.9],.056);for(let C of[-1,1])h(A,5649187,C*1.54,1.41,2.53,.125,2.82,.128);A.scale.y=1.14,h(A,O,0,.49,2,3,.98,.85,.08);for(let C=0;C<12;C++)b(A,C%3?c:u,C*.22-1.25,1.08,2.23,.14);for(let C=0;C<7;C++)b(A,C%2?5407026:9086763,1.7*i(C*5),4.4+e(C*3),0,1.25)}for(let v of[-3,-7,-11])for(let _=-9;_<=9;_++){let A=3.58+.008*_*_;y(n,o,[_*.48,A,v],[(_+1)*.48,3.58+.008*(_+1)**2,v],.014),f(n,new Un(.26,.5,3),[c,u,l,d][(_+9)%4],_*.48,A-.23,v).rotation.z=s}let R=new zs(new Oe(1,7,4),new fe,540),T=new ve;n.add(R);for(let v=0;v<540;v++)T.position.set((v%2?1:-1)*(2.53+1.15*i(v*4.1)),5.03+.66*e(v*14),-1.8-12*(v%101)/100),T.rotation.set(e(v),v,i(v*4)*1.67),T.scale.set(.115,.29,.062),T.updateMatrix(),R.setMatrixAt(v,T.matrix),R.setColorAt(v,new Ft([3956797,6386752,9283399][v%3]));for(let v of[-1,1]){let _=m(n,1.63*v,0,-3.24);h(_,v>0?3443561:u,0,.592,0,1.03,.56,1.1,.046);for(let O of[-1,1])for(let C of[-1,1])h(_,7289637,.42*O,.21,C*.45,.093,.4,.083);for(let O=0;O<25;O++)b(_,[c,8830279,u][O%3],(O%5-2)*.19,.913+.045*e(O),.19*Math.floor(O/5)-.4,.107);let A=m(n,1.24*v,0,-6);h(A,a,0,1.706,0,.689,.62,.53,.146),h(A,o,0,2,0,.73,.26,.57,.085),h(A,v>0?l:c,0,1,0,.57,.766,.416,.079);for(let O of[-1,1])b(A,o,.136*O,1.73,.266,.026,.044,.014),h(A,o,.134*O,.352,0,.25,.7,.32,.051),h(A,a,.351*O,1,0,.157,.57,.203,.068)}for(let v=-3;v<=3;v++)h(n,[16016707,7061641,16171861,7897295][(v+3)%4],v*.88,3.27,-8,.814,1,.04)}function t_(){let e=new Float32Array(32768);for(let s=0;s<64;s++)for(let r=0;r<128;r++){let o=r/128,a=s/64,l=Math.max(0,a-.45),c=Math.max(0,.5-a),u=3.6*Math.exp(-(((o-.34)/.085)**2+((a-.69)/.115)**2)),d=1.7*Math.exp(-(((o-.8)/.04)**2+((a-.56)/.19)**2));e.set([.24+l*.46+c*.35+u+d*.46,.19+l*.85+c*.19+u*.79+d*.77,.15+l*1.3+c*.12+u*.55+d,1],4*(s*128+r))}let i=new Ln(e,128,64,an,Mn);return i.mapping=yr,i.needsUpdate=!0,i}var Af={plastic:[.34,0,.001],skin:[.69,0,65e-5],fabric:[.83,0,.007],wood:[.62,0,.009],metal:[.26,.79,0],glass:[.16,.18,0],hair:[.44,.02,.005],ceramic:[.28,.04,.003],road:[.85,0,.012],brick:[.86,0,.013],roof:[.71,.03,.009]};function Cf(n,t,e=!1){if(n.userData.signature)return;let i=n.userData.finish;if(Af[i]){let[s,r,o]=Af[i];n.roughness=i==="road"&&e?.23:s,n.metalness=r,o&&n.map&&(n.bumpMap=n.map,n.bumpScale=o,n.roughnessMap=n.map)}else n.roughness=.77;if(n.userData.signature=!0,t){let s=i==="skin";n.customProgramCacheKey=()=>s?"ariq-skin-250":"ariq-toon-250",n.onBeforeCompile=r=>{r.fragmentShader=r.fragmentShader.replace("#include <opaque_fragment>",`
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
    #include <opaque_fragment>`)}}n.needsUpdate=!0}var e_=`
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
 }`;function Rf(n,t,e,i){let s=n.extensions.has("EXT_color_buffer_float"),r=t_(),o=new hn(e,i,{type:s?ji:Dn,depthTexture:new Ti(e,i),samples:0}),a={};for(let[p,m]of Object.entries({rgb:o.texture,depthMap:o.depthTexture,texel:new dt(1/e,1/i),sun:new dt(.17,.89),planes:new dt(.03,25),focus:10,ao:t.ao??.72,bloom:t.bloom??.16,dof:t.dof??.68,shafts:0,exposure:t.exposure??1.04,warmth:t.warmth??.64}))a[p]={value:m};let l=new Xt(new Fe(2,2),new $e({uniforms:a,fragmentShader:e_,vertexShader:"varying vec2 v; void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}",depthTest:!1,depthWrite:!1}));l.frustumCulled=!1;let c=new wi;function u(p,m){let g=m.time==="night";p.environment=r,p.environmentIntensity=g?.32:be(m)?.46:.61,p.traverse(x=>{x.isHemisphereLight&&(x.intensity*=.79),x.isDirectionalLight&&(x.shadow.mapSize.setScalar(t.shadowSize??1024),x.shadow.normalBias=.012,x.shadow.bias=-18e-5,x.shadow.radius=3,x.intensity*=.91),x.material?.isMeshStandardMaterial&&Cf(x.material,!1,m.weather==="rain")})}function d(p,m,g,x,f){for(let[h,b]of p.userData.moving)h.position.x=b+(h.userData.cloud?.36*Math.sin(.64*f):.065*Math.sin(2*f+h.position.z));for(let h of m.children)h.isLight&&(h.visible=h.isDirectionalLight&&h.position.z<0,h.intensity=.64);m.traverseVisible(h=>{h.material?.isMeshStandardMaterial&&(Cf(h.material,!0),h.castShadow=!0,h.receiveShadow=!0)}),a.planes.value.set(g.near,g.far),a.focus.value=t.focus??g.userData.focus??g.position.length(),a.shafts.value=!be(x)&&["morning","evening"].includes(x.time)&&(!x.weather||x.weather==="clear")?t.rays??.8:0,p.add(m);try{n.setRenderTarget(o),n.render(p,g)}finally{p.remove(m),n.setRenderTarget(null)}n.render(l,c)}return{prepare:u,render:d,hdr:s}}var{sin:as,cos:If}=Math,Yc=new Map;function n_(n){if(Yc.has(n))return Yc.get(n);let t=128,e=new Uint8Array(t*t*4);for(let r=0;r<t;r++)for(let o=0;o<t;o++){let a=as(o*31+r*71)*4193,l=a-Math.floor(a),c={fabric:12*(o%4===0||r%4===0)+l*9,wood:14+10*If(r*.49+2*as(o*.098)+as(r*.098))+l*6,hair:12+10*as(o*1.57+2*as(r*.049))+l*8,brick:r%16===0||(o+(r>>4)%2*16)%32===0?40:l*10,roof:r%16<2?56:15+13*If(o*.3927),plastic:l*5,skin:l*6,road:l*55,ceramic:o%32===0||r%32===0?30:l*4}[n];e.set([255-c,255-c,255-c,255],4*(r*t+o))}let i=new Ln(e,t,t);i.wrapS=i.wrapT=Mr;let s={road:16,wood:7,roof:2,ceramic:5}[n]||1;return i.repeat.set(s,s),i.generateMipmaps=!0,i.minFilter=ni,i.magFilter=Ye,i.needsUpdate=!0,i.userData.shared=!0,Yc.set(n,i),i}function Zc(n,t,e){n.userData.finish||(n.userData.finish=t,t==="metal"||t==="glass"?(n.metalness=t==="metal"?.56:.13,n.roughness=t==="metal"?.32:.14):(n.roughness={skin:.62,ceramic:.31,hair:.49,wood:.68}[t]??.87,n.map=n_(t),e>=3&&(n.bumpMap=n.map,n.bumpScale=t==="skin"?.001:.006)),n.needsUpdate=!0)}function Pf(n,t,e,i){let s=t.cinema&&Rf(n,t.cinema,e,i),r=s?3:["","draft","standard","high","cinematic"].indexOf(t.quality);if(r<1)return null;let o=r>=3;n.shadowMap.enabled=o,n.shadowMap.type=gc;let a=o&&!s&&new hn(e,i,{depthTexture:new Ti(e,i),samples:r===4?4:0}),l={farPlane:{value:25},rgb:{value:a.texture},depthMap:{value:a.depthTexture},focus:{value:10},amount:{value:r===4?1:.58},mist:{value:0},rays:{value:0},sun:{value:new dt}},c=new $e({uniforms:l,vertexShader:`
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
 }`}),u=new Xt(new Fe(2,2),c),d=new wi;u.frustumCulled=!1;function p(x,f){let h=f.time==="night",b=f.weather==="rain",y=[];if(x.traverse(M=>{if(M.isDirectionalLight&&o){M.castShadow=!0,Object.assign(M.shadow.camera,{left:-7,right:7,top:7,bottom:-7,near:.1,far:24}),M.shadow.camera.updateProjectionMatrix();let T=r===4?2048:1024;M.shadow.mapSize.set(T,T),M.shadow.normalBias=.024,M.shadow.bias=-3e-4,M.position.multiplyScalar(1.55)}if(!M.isMesh)return;let I=M.material,S=I.color?.getHex();if((M.userData.wind||M.userData.cloud)&&y.push([M,M.position.x]),!I.isMeshStandardMaterial)return;M.receiveShadow=o,M.castShadow=o&&M.position.y>.04&&!M.userData.cloud;let R=M.userData.signatureSurface||{9982775:"wood",13935214:"wood",4805733:"road",7453390:"glass",3165293:"glass",16764530:"glass",2438990:"metal",8885919:"metal",16764290:"brick",16768930:"brick",16769971:"ceramic"}[S];!M.userData.signatureSurface&&M.geometry.type==="ConeGeometry"?(M.material=I.clone(),Zc(M.material,"roof",r)):R&&Zc(I,R,r),h&&[16763738,16764530,16767862].includes(S)&&(I.emissive.setHex(S),I.emissiveIntensity=1.3),R==="road"&&b&&(I.roughness=.19)}),s?.prepare(x,f),x.userData.moving=y,f.weather==="fog"&&(x.fog=new Ei(12835563,.043)),be(f)&&!h){let M=new Yo(16772539,44,10,.72,.7);M.position.set(f.world==="kitchen"?0:-.84,3,-3.25),M.target.position.set(.95,.1,.6),x.add(M,M.target)}}function m(x,f,h,b){for(let[y,M]of x.userData.moving)y.position.x=M+(y.userData.cloud?.36*as(.64*b):.065*as(2*b+y.position.z));if(!o){n.render(x,f);return}l.farPlane.value=f.far,l.focus.value=f.userData.focus??f.position.length(),l.mist.value=h.weather==="fog"?.55:0,l.rays.value=!be(h)&&["morning","evening"].includes(h.time)&&(!h.weather||h.weather==="clear")?1:0,l.sun.value.set(.17,.89),n.setRenderTarget(a),n.render(x,f),n.setRenderTarget(null),n.render(u,d)}function g(x,f){x.traverseVisible(h=>{let b=h.material;if(!b?.isMeshStandardMaterial)return;let y=b.color.getHex();!b.userData.finish&&!b.map&&Zc(b,h.userData.surface||(y===Jc(h,x).userData.skinColor?"skin":[10213614,2310490].includes(y)?"glass":[2498098,3351348].includes(y)?"hair":"fabric"),r),h.userData.baseGlow??=b.emissive.getHex(),f.time==="night"&&[16772257,16773031,16768392].includes(y)?b.emissive.setHex(16762717):b.emissive.setHex(h.userData.baseGlow)})}return{level:r,prepare:p,background:m,actors:g,cinema:s}}function Df(n,t,e,i){if(!(be(t)||t.weather!=="rain")){n.save(),["city","highway","street"].includes(t.world)&&(n.beginPath(),n.rect(0,1110,1080,810),n.clip(),n.globalAlpha=.22,n.translate(0,2190),n.scale(1,-1),n.drawImage(i,0,0,1080,1920),n.restore(),n.save());for(let s=0;s<32;s++){let r=s*271%1080,o=1185+s*169%723,a=(e*2.15+s*.618)%1;n.strokeStyle="rgba(207,239,255,"+.62*(1-a)+")",n.lineWidth=3,n.beginPath(),n.ellipse(r,o,44*a,9*a,0,0,6.29),n.stroke();for(let l of[-1,1])n.fillStyle=n.strokeStyle,n.fillRect(r+l*a*29,o-85*a*(1-a),4,7)}n.restore()}}function Jc(n,t){for(;n.parent&&n.parent!==t;)n=n.parent;return n}function Lf(n,t,e,i){n.updateMatrixWorld(!0);let s=[];for(let r of[t,n])r.traverseVisible(o=>{let a=o.material;if(a){if(a.userData.finish&&!["metal","glass"].includes(a.userData.finish)&&!a.map||a.map&&!a.map.image?.width)throw Error("Tekstur hilang");if(o.userData.body){let c=(o.geometry.boundingBox||(o.geometry.computeBoundingBox(),o.geometry.boundingBox)).clone().applyMatrix4(o.matrixWorld);for(let u of s)if(u.box.intersectsBox(c.clone().expandByScalar(-.09))&&i.actors.length>1&&!i.motion&&u.root!==Jc(o,n))throw Error("Badan bertumpuk");s.push({box:c,root:Jc(o,n)})}}});for(let r of n.children.filter(o=>o.visible&&o.isGroup)){r.updateMatrixWorld(!0);let o=1/0;if(r.traverseVisible(l=>{l.isMesh&&l.material.side!==ge&&(o=Math.min(o,new _e().setFromObject(l,!0).min.y))}),!i.motion&&!i.live?.route&&i.actors.every(l=>["idle","wave","talk","think"].includes(l.action)&&!l.vehicle)&&o>.092)throw Error("Karakter melayang");let a=r.position.clone().project(e);if(!Number.isFinite(a.x)||Math.abs(a.x)>1)throw Error("Subjek di luar kamera")}t.traverseVisible(r=>{if(!r.userData.custom)return;let o=new _e().setFromObject(r);if(s.some(({box:a})=>a.clone().expandByScalar(-.05).intersectsBox(o)))throw Error("Properti menembus badan")});for(let{box:r}of s){let o=r.clone().applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix);if(!i.lens&&i.camera!=="close"&&(o.min.x<-1.04||o.max.x>1.04||o.max.y>1.04||o.min.y<-1.04))throw Error("Badan terpotong")}}var Uf={Sukacita:{base:1,spark:1,width:31,jaw:27},Gembira:{base:4,eye:1.14,jaw:13,cheek:.74,spark:1},Puas:{base:6,width:18,smile:7,tilt:.09},Lega:{base:13,eye:.58,jaw:9,slope:5,brow:-4},Kecewa:{base:10,smile:-10,eye:.74,vertical:6},Pilu:{base:23,tear:.56,jaw:4,smile:-11,eye:.82},Merajuk:{base:10,width:11,jaw:6,gaze:8,cheek:.74,asym:4},"Putus Asa":{base:7,squeeze:0,jaw:20,smile:-9,tear:.91},Geram:{base:5,smile:-7,slope:-14,jaw:10,width:27,cheek:.89},Mengomel:{base:5,jaw:25,width:21,asym:5,tilt:.12},Frustrasi:{base:7,sweat:1,brow:6,jaw:14,width:29},Jengkel:{base:15,slope:-8,eye:.49,gaze:9,skew:7,smile:-7},Murka:{base:19,smile:-10,slope:-13,eye:1.21,jaw:29,width:32,cheek:.9},Panik:{base:22,jaw:34,width:23,sweat:1,asym:5},Khawatir:{base:11,gaze:-5,slope:12,brow:-5,jaw:4},Waswas:{base:12,eye:1.18,vertical:5,sweat:.68,width:12,jaw:5},Ngeri:{base:22,eye:1.31,jaw:26,width:10,tear:.54,tilt:-.13},Kaget:{base:22,asym:3,jaw:25,width:17},Melongo:{base:3,eye:1.1,jaw:35,width:13,vertical:-5},Terpukau:{base:4,spark:1.6,jaw:15,width:15,brow:-9,vertical:-4},"Tidak Percaya":{base:24,eye:.8,asym:9,jaw:4,skew:5},Tercengang:{base:22,eye:1.33,jaw:8,width:23,brow:-8,gaze:7},Cemberut:{base:10,cheek:.78,slope:-6,width:16,smile:-13,jaw:1},Menyeringai:{base:4,skew:8,gaze:-6,eye:.68,smile:11,asym:6},"Memutar Mata":{base:15,vertical:-9,gaze:4,smile:-5,width:21},Tersipu:{base:21,cheek:.98,smile:7,tilt:.15},Usil:{base:4,wink:1,asym:6,skew:5,jaw:15,gaze:8},"Heran Sekali":{base:24,asym:9,tilt:.19,eye:1.04},Konsentrasi:{base:8,eye:.69,slope:-7,vertical:6,jaw:0},Penasaran:{base:3,gaze:7,asym:5,tilt:.16,spark:1},Merenung:{base:15,gaze:-5,vertical:-6,jaw:2,asym:3},Kelelahan:{base:9,sweat:.8,jaw:9,tilt:-.14},Kepanasan:{base:7,sweat:1,jaw:29,cheek:.99,slope:9},Kedinginan:{base:11,jaw:7,width:26,eye:.77,tear:.46,skew:4},Menguap:{base:18,jaw:37,width:16,tilt:-.15,tear:.36},Pusing:{base:7,squeeze:1,asym:6,skew:7,jaw:8,tilt:.19}};var Nf={Netral:{base:2,gaze:0,tilt:0},Takjub:{base:3,eye:1.29,jaw:19,spark:1,brow:-10},Terharu:{base:4,slope:8,tear:.84,cheek:.69,smile:10},Menangis:{base:7,tear:1,jaw:24,smile:-12,slope:11,cheek:.72},Kesal:{base:5,eye:.61,slope:-12,cheek:.84,smile:-7},Curiga:{base:15,eye:.61,gaze:-8,asym:7,smile:-4,tilt:-.11},Mengedip:{base:4,wink:1,smile:12,cheek:.83,tilt:.1},Terbahak:{base:14,jaw:34,width:35,smile:11,cheek:.94,tilt:.12},Takut:{base:22,slope:10,smile:-9,jaw:16,sweat:1,width:24},Gugup:{base:12,sweat:1,gaze:7,cheek:.64,asym:4},Mengantuk:{base:9,eye:.28,jaw:19,width:11,tilt:.17},Bangga:{base:6,smile:11,width:22,cheek:.48,tilt:-.08}};var{sin:zr,cos:Ff,PI:Of,exp:r_}=Math,kr=(n,t=0,e=1)=>Math.max(t,Math.min(e,n)),o_=(n,t,e)=>n+(t-n)*e;function a_(n){let t=n[3];return{eye:{wide:1.27,half:.48,arc:0,closed:0,squeeze:0}[t]??1,arc:t==="arc"?1:-1,squeeze:+(t==="squeeze"),gaze:n[4],vertical:t==="up"?-7:t==="down"?7:0,brow:n[5],slope:n[6],asym:n[7],width:n[8],jaw:n[9],smile:n[10],skew:n[11],tilt:n[12],cheek:t==="arc"?.78:.29,tear:0,spark:0,sweat:0,wink:0}}var $c=os.map(a_),ca=Object.fromEntries(Object.entries({...Nf,...Uf}).map(([n,{base:t,...e}])=>[n,{...$c[t-1],...e}]));function ha(n,t,e){let i={};for(let s in n)i[s]=o_(n[s],t[s],e);return i}function Bf(n,t,e,i){let s=n.expression||[],o=$c[n.pose-1],a=0;for(let p of s){let m=ca[p.emotion]||$c[p.emotion-1],g=p.secondary?ha(m,ca[p.secondary],p.blend??.5):m,x=ha(ca.Netral,g,p.intensity??1);if(t<p.at){let f=(t-a)/(p.at-a);o=ha(o,x,f*f*(3-2*f));break}o=x,a=p.at}let l=e+i*.79,c=1-r_(-Math.pow((l%3.11-1.17)/.057,2)),u=n.lookAt,d=["readWA","replyWA","write","readPhone"].includes(n.action);return{...o,blink:c,gaze:kr(o.gaze+(u==="left"?-7:u==="right"?7:0)+.85*zr(l*4),-9,9),vertical:kr(o.vertical+(d||u==="down"?7:u==="up"?-7:0),-9,9)}}function jc(n,t,e,i,s){n.setTransform(3,0,0,3,0,0),n.clearRect(0,0,256,256);let r="#39202b";function o(g,x,f,h,b){n.fillStyle=b,n.beginPath(),n.ellipse(g,x,f,h,0,0,2*Of),n.fill()}function a(g,x,f,h,b,y,M,I=r){n.beginPath(),n.moveTo(g,x),n.quadraticCurveTo(f,h,b,y),n.lineWidth=M,n.strokeStyle=I,n.lineCap="round",n.stroke()}function l(g,x,f){n.save(),n.globalAlpha=f,o(g,x,6,9,"#77cce9"),o(g-2,x-3,2,3,"#efffff"),n.restore()}for(let g of[-1,1]){let x=128+g*56,f=119,h=22*t.eye*t.blink*(g===1?1-t.wink:1),b=76+t.brow*1.65+g*t.asym*1.45,y=-g*t.slope,M=n.createRadialGradient(x+12*g,154,0,x+12*g,154,34);if(M.addColorStop(0,"rgba(250,73,64,"+t.cheek+")"),M.addColorStop(1,"#f2694c00"),o(x+12*g,154,34,21,M),a(x-21,b+y,x,b-8,x+21,b-y,6),h<2)if(t.squeeze>.5)for(let I of[-1,1])a(x+g*18,f+I*13,x,f+I*7,x-g*13,f,5);else a(x-19,f+3,x,f-19*(g===1&&t.wink>.5?1:t.arc),x+19,f+3,5);else{let I=20+5*(t.eye-1);o(x,f,I+1,h+1,r),o(x,f,I,h,"#fffaf2"),n.save(),n.clip();let S=x+t.gaze-g*1.6,R=f+t.vertical,T=14-12*Math.max(0,t.eye-1);o(S,R,T,T*1.27,s||"#80452f"),o(S,R-2,T*.71,T*.99,"#281927"),o(S-4,R-8,4+t.spark,4+t.spark,"white"),o(S+5,R+5,2.4,2.4,"#ffefcb"),n.restore(),a(x-I,f,x,f-h*1.96,x+I,f,2.4)}t.tear>.001&&l(x+g*12,133+23*t.tear+5*zr(4*i+g),t.tear)}t.sweat>.001&&l(234,86+11*zr(3*i),t.sweat),a(122,151,128,155,134,151,3,"#b460487a");let c=t.width+.16*e,u=kr(t.jaw+e,0,43),d=t.smile,p=t.skew,m=183;u<=2?a(128-c,m-d+p,128,m+d,128+c,m-d-p,4.5):(n.save(),n.beginPath(),n.moveTo(128-c,m-d+p),n.quadraticCurveTo(128,m+d-u*.84,128+c,m-d-p),n.quadraticCurveTo(128,m+d+u*1.69,128-c,m-d+p),n.fillStyle="#552036",n.fill(),n.clip(),o(128,m+u*.79,c*.88,u*.47,"#ff7984"),c>17&&o(128,m-u*.46,c*1.27,10,"#fff9e8"),n.restore())}function Kc(n,t,e=0){let i=n.attributes.position,s={soft:.072,balanced:.129,athletic:.09}[t];for(let r=0;r<i.count;r++){let o=kr((-i.getY(r)-e-.04)/.37);i.setX(r,i.getX(r)*(1-s*o*o))}n.computeVertexNormals()}function zf(n){return{soft:{head:1.065,waist:1,shoulder:.985},balanced:{head:1,waist:.87,shoulder:1.01},athletic:{head:.963,waist:.89,shoulder:1.107}}[n.anatomy]}function kf({ch:n={},node:t,box:e,arms:i,legs:s,skin:r}){let o=n.dna,a=o?.outfit,l=a?.top==="schoolUniform"?10691385:3421778,c=a?{sneakers:2714281,school:2171701,boots:8933933}[a.shoes]:15759417,u=i.map((d,p)=>{let m=p?1:-1,g=s[p],x=t(d,0,-.293,0),f=t(x,0,-.208,0);o&&(d.scale.x=g.scale.x=ns(o)[2],p===0&&o.gear.includes("watch")&&(e(x,2630713,0,-.158,0,.224,.062,.244,.029),e(x,5887690,0,-.157,.13,.085,.082,.024,.011)));let h=a?.top==="sweater"?n.shirt:r;e(d,h,0,-.253,0,.204,.216,.236,.096),e(x,h,0,-.097,0,.202,.289,.228,.098),e(f,r,0,-.048,.012,.219,.18,.213,.073);let b=o&&sa(f,e,t,r,m);o||(e(f,r,-m*.091,-.066,.092,.082,.123,.092,.041).rotation.z=-m*.31);let y=o?[]:Array.from({length:4},(S,R)=>{let T=t(f,(R-1.5)*.049,-.106,.021),v=[.096,.113,.105,.084][R];return e(T,r,0,-v/2,0,.047,v,.085,.023),T}),M=t(g,0,-.425,0),I=t(M,0,-.401,0);e(g,l,0,-.199,0,.325,.535,.405,.099),e(M,a?.bottom==="shorts"?r:l,0,-.18,0,.304,.51,.36,.092),e(M,4211551,0,-.334,0,.313,.074,.37,.033),a?.shoes==="boots"&&e(I,c,0,.112,0,.331,.189,.39,.061),e(I,c,0,.003,.039,.344,.211,.531,.085),e(I,16774106,0,-.07,.042,.359,.096,.547,.039).userData.outsole=!0,e(I,16762225,m*.167,0,.03,.022,.049,.196,.01).rotation.x=-.24;for(let S=0;S<2;S++)e(I,16774876,0,.075,.21+S*.048,.15,.027,.021,.01);return{elbow:x,palm:f,fingers:y,curl:b,knee:M,ankle:I,leg:g,d:m}});return(d,p,m,g,x,f)=>{let h=!d.vehicle&&!p.motion&&!p.live?.route&&!p.live?.change&&!p.live?.activity&&d.prop==="none",b=h&&["walk","run"].includes(d.action);for(let{elbow:y,palm:M,fingers:I,curl:S,knee:R,ankle:T,leg:v,d:_}of u){let A=h&&d.action==="wave"&&_===(p.actors.length===2&&f===0?-1:1);if(y.rotation.x=A?-.27:b?d.action==="run"?-.91:-.32:h&&d.action==="idle"?-.11:0,M.rotation.z=A?.41*zr(4*Of*m):0,S?.(A?.05:_===1&&d.prop!=="none"?.96:b?.79:.31,A),I.forEach((O,C)=>{O.rotation.x=A?-.09:b?-.94:-.39,O.rotation.z=(C-1.5)*(A?.173:.019)}),R.rotation.x=0,T.rotation.x=0,b){let O=d.action==="run"?.295:.216,C=-_*x*O,U=.826-Math.max(0,-_*Ff(g*(d.action==="run"?p.weather==="rain"?15:13:7)+f))*(d.action==="run"?.247:.149)-.068,w=Math.acos(kr((U*U+C*C-.425**2-.401**2)/(2*.425*.401),-1,1));R.rotation.x=w,v.rotation.x=Math.atan2(-C,U)-Math.atan2(.401*zr(w),.425+.401*Ff(w)),T.rotation.x=-v.rotation.x-w}}return b}}var l_={CH:[16,8],TH:[20,5],R:[13,12],KG:[21,19],N:[19,7],W:[9,12],MBP:[16,0],FV:[18,4],A:[23,32],E:[25,16],I:[27,9],O:[14,27],U:[10,19],L:[20,13],S:[21,6]};function Qc(n,t,e){let i=t?.speaker===e,s=i&&t.emotion?ha(n,{...n,...ca[t.emotion]},t.weight):{...n},r=i?t.shape:"rest";if(r==="rest")return{...s,jaw:0};let[o,a]=l_[r];return{...s,width:o,jaw:a*(.46+.54*t.energy),brow:s.brow-2.8*t.accent,cheek:Math.min(1,s.cheek+.09*t.accent),tilt:s.tilt+.029*t.accent,smile:s.smile*(r==="O"||r==="U"?.22:.7),skew:s.skew*.45}}var{sin:c_,exp:h_,abs:u_}=Math,pn=(n,t=0,e=1)=>Math.min(e,Math.max(t,n)),ua=n=>h_(-n*n);function Vf(n,t,e,i,s,r,o){let a=t.facial,l={...n},c=Math.round(i*30),u=r?.[c],d=i+s*.631,p=a.exaggeration??1,m=(a.micro??.5)*ua((d%1.71-.76)/.088);l.eye=pn(l.eye*(1+.28*(p-1)),0,1.47),l.brow=pn(l.brow*p-4*m,-14,13),l.asym=pn(l.asym*p+3*m,-11,11),l.width=pn(l.width*(1+.38*(p-1)),6,40),l.jaw=pn(l.jaw*p,0,42),l.smile=pn(l.smile*p,-16,16),l.cheek=pn(l.cheek+m*.18),l.tilt+=.035*m;let g=pn((.72-l.eye)*1.5),f=["walk","run"].includes(e.motion||t.action)?3.48:2.77,h=Math.floor(d/f),b=d%f-f*(.53+.18*c_(h*4.91+s));l.blink=a.blink===!1?1:1-ua(b/(b<0?.052:.079+.039*g));let y=r?.[c-4];if(a.listen!==!1&&y&&y.speaker!==t.name&&e.actors.some(S=>S.name===y.speaker)){let S=y.accent*y.weight;l.brow-=4*S,l.tilt+=.06*S,l.eye=pn(l.eye+.115*S,0,1.47),l.smile+=S*(["Takut","Menangis","Panik","Ngeri","Pilu","Murka","Khawatir","Kecewa"].includes(y.emotion)?-4:3)}if(!r)return l;let M=u?.speaker===t.name,I=o(l,u,t.name);if(M&&I.jaw>0)for(let S of[r[c-1],r[c+1]]){if(S?.speaker!==t.name||!S.energy||["rest","MBP"].includes(S.shape))continue;let R=o(l,S,t.name);for(let T of["width","jaw","smile"])I[T]+=.17*(R[T]-I[T])}return I}function Hf(n,t,e,i,s,r,o){let a=t.gaze??"auto";if(a==="free"||a==="auto"&&r.lookAt&&r.lookAt!=="partner")return;let l=a==="camera"?s:i;if((a==="prop"||a==="auto"&&(r.prop!=="none"||["readPhone","replyWA","readWA","write"].includes(r.action)))&&(l=null,o?.traverseVisible(d=>{d.userData.eyeTarget&&(l=d)}),!l)){n.gaze=r.prop==="box"?0:6,n.vertical=8;return}if(!l)return;let c=e.worldToLocal(l.getWorldPosition(new z)),u=Math.max(.01,c.length());n.gaze=pn(11*c.x/u,-9,9),n.vertical=pn(-12*c.y/u,-8,8)}function Gf(n,t){let e=n.attributes.normal.array.slice(),i=[n,t].map((s,r)=>{let o=s.attributes.position,a=o.array.slice(),l=[];for(let c=0;c<o.count;c++){let u=u_(o.getX(c)),d=o.getY(c)-.025*r,p=o.getZ(c),m=pn((p+.08)/.32),g=o.getX(c)<0?-1:1,x=(f,h,b,y)=>m*ua((u-f)/b)*ua((d-h)/y);l.push([g,m*pn((-d-.08)/.31),x(.19,-.105,.108,.08),x(.15,.108,.099,.051),x(.15,0,.088,.063),x(0,-.173,.113,.075)])}return{g:s,p:o,rest:a,weights:l}});return s=>{for(let{g:r,p:o,rest:a,weights:l}of i){if(!s)o.array.set(a);else for(let c=0;c<o.count;c++){let[u,d,p,m,g,x]=l[c],f=c*3,h=(s?.jaw??0)/42,b=s?-(s.brow+u*s.asym)*82e-5:0,y=s?s.eye*s.blink*(u>0?1-s.wink:1):0;o.setXYZ(c,a[f]+u*p*(s?.cheek??0)*.012,a[f+1]-d*.049*h+m*b,a[f+2]+p*(s?.cheek??0)*.012+g*y*.009+x*h*.008)}o.needsUpdate=!0,r.computeBoundingBox(),r.computeBoundingSphere()}s?n.computeVertexNormals():(n.attributes.normal.array.set(e),n.attributes.normal.needsUpdate=!0)}}var Vr=(...n)=>new z(...n),{sin:th,cos:fa,PI:eh,tan:Wf,atan:f_}=Math;function d_(n,t){let e=Math.min(1,Math.max(0,(n-t.hold)/(1-2*t.hold)));return t.ease==="linear"?e:t.ease==="in"?e*e:t.ease==="out"?1-(1-e)**2:e*e*(3-2*e)}function Xf(n){n.userData.directed&&(n.fov=32,n.far=25,n.updateProjectionMatrix(),delete n.userData.directed,delete n.userData.focus)}function p_(n){let t=[];return n.traverseVisible(e=>{if(!e.isMesh||e.material.side===ge)return;e.geometry.boundingBox||e.geometry.computeBoundingBox();let i=e.geometry.boundingBox;for(let s of[i.min.x,i.max.x])for(let r of[i.min.y,i.max.y])for(let o of[i.min.z,i.max.z])t.push(Vr(s,r,o).applyMatrix4(e.matrixWorld))}),t}function m_(n,t,e,i){let s=1-2*i,r=Wf(n.fov*eh/360)*s,o=0;for(let a of t){let l=a.clone().applyMatrix4(n.matrixWorldInverse);o=Math.max(o,l.z+Math.max(Math.abs(l.x)/n.aspect,Math.abs(l.y))/r)}return o>0&&(n.translateZ(o+.001),n.updateMatrixWorld(!0)),e+(o>0?o+.001:0)}var da=new WeakMap;function qf(n,t){if(da.has(n))return;let e={ratio:1,probing:!0};da.set(n,e);try{for(let i=n.start;i<n.end;i++)t(i);e.probing=!1}catch(i){throw da.delete(n),i}}function Yf(n,t,e,i){let s=da.get(t),r=t.lens,o=d_(i,r),a=r.side==="left"?-1:1,l=e.get(r.target),c=["close","medium"].includes(r.size),u=t.actors.length===2,d=["sleep","lie"].includes(t.actors[0]?.action),p=l?.root.scale.x||1,m=[];for(let _ of t.actors){let A=e.get(_.name);A.root.updateMatrixWorld(!0),(!c||A===l)&&m.push(...p_(c?A.head:A.root))}let g=Vr(0,2.08,0);if(l){let _=l.root.position;c?(g.copy(l.head.getWorldPosition(Vr())),g.y-=(r.size==="close"?.12:.3)*p,u&&(g.x+=t.actors[0].name===r.target?.044*p:-.044*p)):d?g.set(0,.32*p,.18*p):u?g.set(0,1.4,0):g.set(_.x,_.y+1.4*p,_.z)}["static","pan","tilt"].includes(r.move)&&(s.fixed??=g.clone(),g.copy(s.fixed));let x={establish:14.4,full:7.35,medium:5.05,close:4.4,two:10.7},f=t.actors[0]?.vehicle,h=x[r.size]*(u&&!c||r.size==="establish"?1:p);f&&(h=Math.max(h,({bus:18,car:14,angkot:15}[f]||9.6)*p)),d&&(h=Math.max(h,8.1*p));let b=u&&c?t.actors[0].name===r.target?.29:-.29:0,y=d?1.15:{eye:.063,high:.39,low:-.125,overhead:1.21}[r.angle],M=r.power,I=r.fov,S=g.clone();switch(r.move){case"push":h*=1+.32*M*(1-o);break;case"pull":h*=1+.37*M*o;break;case"arc":b+=a*(o-.5)*.89*M;break;case"crane":y+=.36*o*M,g.y+=.34*o*M;break;case"tilt":g.y+=(o-.5)*1.44*p*M;break;case"track":b+=a*.43*M;break;case"pan":g.x+=a*(o-.5)*h*.071*M;break;case"dollyZoom":{let _=1+.54*M*(1-o);h*=_,I=f_(Wf(I*eh/360)/_)*360/eh;break}}y=Math.min(1.43,y),n.fov=I,n.far=80,n.userData.directed=!0,n.updateProjectionMatrix();let R=Vr(th(b)*fa(y),th(y),fa(b)*fa(y));if(c&&r.size==="close"){let _=Vr(fa(b),0,-th(b));if(s.trim===void 0){let A=m.map(O=>O.clone().sub(g).dot(_));s.trim=(Math.min(...A)+Math.max(...A))*.43}g.addScaledVector(_,s.trim),S.addScaledVector(_,s.trim)}let T=h;if(s.probing||(h*=s.ratio),n.position.copy(r.move==="pan"||r.move==="tilt"?S:g).addScaledVector(R,h),n.position.y<.16&&(n.position.y=.16),n.lookAt(g),n.updateMatrixWorld(!0),s.probing){let _=m_(n,m,T,r.margin);_>T&&(s.ratio=Math.max(s.ratio,_/T*1.025));return}n.userData.focus=n.position.distanceTo(g);let v=0;for(let _ of m){let A=_.project(n);if(v=Math.max(v,Math.abs(A.x),Math.abs(A.y)),!Number.isFinite(v)||v>1-2*r.margin+1e-4||Math.abs(A.z)>1)throw Error("Director: bingkai tidak aman")}return{fov:I,edge:v,ratio:s.ratio,distance:n.userData.focus,position:n.position.toArray(),aim:g.toArray()}}var g_=new Intl.Segmenter("id",{granularity:"grapheme"}),nh=n=>Array.from(g_.segment(n),t=>t.segment);function Zf(n,t,e){let i=[""];for(let s of t.trim().split(/\s+/)){let r=(i.at(-1)+" "+s).trim();if(n.measureText(r).width<=e){i[i.length-1]=r;continue}i.at(-1)&&i.push("");for(let o of nh(s))i.at(-1)&&n.measureText(i.at(-1)+o).width>e&&i.push(""),i[i.length-1]+=o}return i}function Jf(n,t,e,i){let s=e.typography,r=t.speakerColors??{},o=t.subtitles?t.subtitles.find(x=>i>=x.start&&i<x.end):{text:e.caption,start:e.start,end:e.end},a=o?.speaker??e.speaker,l=Object.hasOwn(r,a)?r[a]:"#ffcd58",u=l.slice(1).match(/../g).reduce((x,f,h)=>{let b=parseInt(f,16)/255;return x+[.2126,.7152,.0722][h]*(b<=.04045?b/12.92:((b+.055)/1.055)**2.4)},0)>.179?"#000000":"#ffffff",d=Math.max(108,1920*(e.letterbox?.height??0)+26),p=d,m=Math.min(1920-d,e.demoLabel?1635:1760);n.save(),n.textAlign="left",n.textBaseline="middle";function g(x,f,h,b){n.fillStyle="#101c30ed",n.beginPath(),n.roundRect(x,f,h,b,24),n.fill()}if(s.location){n.font="bold 39px sans-serif";let x=Math.min(895,n.measureText(s.location).width);g(58,p,x+70,76),n.fillStyle="#ffce61",n.beginPath(),n.arc(89,p+38,9,0,2*Math.PI),n.fill(),n.fillStyle="#ffffff",n.fillText(s.location,111,p+39,895),p+=95}if(s.title){let x=94,f;do{if(n.font="bold "+x+"px sans-serif",f=Zf(n,s.title,870),f.length<=3||x<=38)break;x-=4}while(!0);let h=x*1.2,b=f.length*h+82;!e.actors.length&&!o?.text&&!s.name&&(p=Math.max(p,900-b/2));let y=Math.min(1,(i-e.start+1)/Math.min(10,e.end-e.start));n.save(),n.globalAlpha=y,n.translate(0,25*(1-y)),g(58,p,964,b),n.fillStyle=l,n.fillRect(454,p+25,172,8),n.fillStyle="#fff5d4",n.textAlign="center",f.forEach((M,I)=>n.fillText(M,540,p+50+(I+.5)*h,870)),n.restore()}if(o?.text?.trim()){let x=58,f;do{if(n.font="bold "+x+"px sans-serif",f=Zf(n,o.text,886),f.length<=3||x<=34)break;x-=2}while(!0);let h=x*1.32;m-=h*f.length+38,g(58,m,964,h*f.length+38);let b=f.flatMap(R=>R.split(" ")),y=(i-o.start)/Math.max(1,o.end-o.start-1),M=Math.min(b.length-1,Math.floor(y*b.length)),I=Math.ceil(Math.min(1,(i-o.start+1)/Math.max(1,.8*(o.end-o.start)))*b.reduce((R,T)=>R+nh(T).length,0)),S=0;f.forEach((R,T)=>{let v=540-n.measureText(R).width/2;for(let _ of R.split(" ")){let A=nh(_),O=m+19+(T+.5)*h,C=s.mode==="highlight"&&S===M,F=n.measureText(_).width;C&&(n.fillStyle=l,n.beginPath(),n.roundRect(v-6,O-h*.46,F+12,h*.92,10),n.fill()),n.fillStyle=C?u:"#ffffff",n.fillText(s.mode==="type"?A.slice(0,Math.max(0,I)).join(""):_,v,O),v+=F+n.measureText(" ").width,I-=A.length,S++}}),n.fillStyle=l,n.fillRect(78,m+20,6,h*f.length),m-=12}if(s.name){n.font="bold 43px sans-serif";let x=Math.min(890,n.measureText(s.name).width);n.fillStyle=l,n.beginPath(),n.roundRect(58,m-80,x+64,80,22),n.fill(),n.fillStyle=u,n.fillText(s.name,90,m-39,890)}n.restore()}var jf=n=>n*n*(3-2*n);function $f(n,t){let e=n.transition?.frames;return e?jf(Math.max(0,Math.min(1,(t-n.start)/(e-1)))):1}function Kf(n){let t=n.cloneNode(),e=n.cloneNode(),i=-1,s=a=>a.getContext("2d").drawImage(n,0,0);function r(a,l,c){$f(a,l)<1&&i!==a.start&&(c(a.start-1),s(t),i=a.start)}function o(a,l,c){let u=$f(l,c),d=l.transition,p=n.width,m=n.height;if(a.save(),a.resetTransform(),u<1){let g=d.type,x=(f,h=1)=>a.drawImage(f,p*(1-h)/2,m*(1-h)/2,p*h,m*h);if(g==="dissolve")a.globalAlpha=1-u,x(t);else if(g==="fade"||g==="flash")u<.5&&x(t),a.fillStyle=d.color??(g==="fade"?"#000000":"#fff5dc"),a.globalAlpha=g==="fade"?1-Math.abs(2*u-1):.92*Math.exp(-55*(u-.5)**2)*4*u*(1-u),a.fillRect(0,0,p,m);else{s(e);let f=d.direction??"left",h=f==="left"?-1:f==="right"?1:0,b=f==="up"?-1:f==="down"?1:0,y=Math.round(h*u*p),M=Math.round(b*u*m);g==="slide"?(a.drawImage(t,y,M),a.drawImage(e,y-h*p,M-b*m)):g==="zoom"?(x(t,1+.36*u),a.globalAlpha=u,x(e,1+.24*(1-u))):(x(t),a.beginPath(),g==="iris"?a.arc(p/2,m/2,u*Math.hypot(p,m)/2,0,Math.PI*2):a.rect(h<0?p+y:0,b<0?m+M:0,h?Math.abs(y):p,b?Math.abs(M):m),a.clip(),x(e))}}if(a.restore(),l.letterbox){let g=l.letterbox,x=Math.round(m*g.height*jf(Math.min(1,(c-l.start)/g.frames,(l.end-1-c)/g.frames)));a.save(),a.resetTransform(),a.fillStyle=g.color??"#000000",a.fillRect(0,0,p,x),a.fillRect(0,m-x,p,x),a.restore()}}return{prepare:r,draw:o}}var x_;window.poses=os;var{cos:ci,sin:xn,PI:qn}=Math;var Ve=window.WIDTH||360,nr=Ve*16/9,gn=new Uo({alpha:!0,antialias:!0,preserveDrawingBuffer:!0}),Bn=new wr,de=new Re(32,9/16,.03,25);gn.setSize(Ve,nr);function _n(n,t,e=0,i=0,s=0){return n.add(t),t.position.set(e,i,s),t}var ke=(...n)=>_n(n[0],new he,...n.slice(1));function $t(n,t,e,i,s,r,o,a,l){let c=new Ie(r,o,a,10,10,10),u=c.attributes.position,d=new z(r/2-l,o/2-l,a/2-l),p=d.clone().negate();for(let x=0;x<u.count;x++){let f=new z().fromBufferAttribute(u,x),h=f.clone().clamp(p,d);f.sub(h).normalize().multiplyScalar(l).add(h),u.setXYZ(x,f.x,f.y,f.z)}c.computeVertexNormals();let m=_n(n,new Xt(c,new fe({color:t,roughness:.84})),e,i,s),g=new Xt(c,new Ne({color:3482682,side:ge}));return g.scale.set(1+.012/r,1+.012/o,1+.012/a),m.add(g),m}Bn.add(new ai(16774638,16764346,1.68));_n(Bn,new Fn(16772048,2.23),-3,5,4);_n(Bn,new Fn(10414847,3.45),4,2,-3);var Kt=window.story,re=Pf(gn,Kt,Ve,nr);ju(Kt.shots);if(re){let n=new Fn(16767135,1.7);_n(Bn,n,-3,3,-4)}function td(n,t=[]){for(let e of t){let i={box:()=>new Ie,sphere:()=>new Oe(.5,24,14),cone:()=>new Un(.5,1,16),cylinder:()=>new oi(.5,.5,1,20)}[e.shape](),s=_n(n,new Xt(i,new fe({color:e.color,roughness:.68})),...e.at);s.userData.custom=!0,window.story.cinema&&e.surface&&(s.userData.surface=s.userData.signatureSurface=e.surface),s.scale.set(...e.size),s.rotation.set(...e.rotation||[0,0,0])}}function __(n){let t=n.dna,e=zf(n),i=n.hair||2498098,s=n.shirt||2334418,r=n.skin||16757112,o=ke(Bn),a=ke(o,0,.94,0),l=ke(a,0,.873,0),c=ke(l,0,.42,0),u=[],d=$t(c,r,0,0,0,.82,.82,.72,t?Nc(t):re?.218:.2);if(d.userData.body=!0,e&&(t?Fc(d.geometry,t):Kc(d.geometry,n.anatomy),c.scale.set(e.head,e.head,1),t)){let w=ns(t)[1]*e.head;c.scale.set(w,w,1),c.position.y+=.37*(w-1)}o.userData.skinColor=new Ft(r).getHex();let p=ke(c);t||kc(p,n,i,$t);for(let w of[-1,1]){$t(c,r,w*.412,-.053,.009,.141,.193,.164,.067),$t(c,16154454,w*.437,-.055,.074,.066,.094,.043,.021);let N=ke(o,w*.176,.945,0);if(!e){$t(N,3421778,0,.533-.945,0,.329,.89,.407,.078),$t(N,15759417,0,.122-.945,.039,.344,.211,.531,.085),$t(N,16774106,0,.049-.945,.042,.359,.096,.547,.039);for(let k=0;k<2;k++)$t(N,16774876,0,.194-.945,.21+k*.048,.15,.027,.021,.01)}let L=ke(a,w*.378,.681,0);u.push(L),$t(L,s,0,-.075,0,.255,.325,.415,.109),$t(L,7791076,0,-.196,0,.25,.059,.402,.028),e||($t(L,r,0,-.367,0,.215,.345,.279,.106),$t(L,r,0,-.555,.022,.243,.25,.31,.11),$t(L,r,-w*.086,-.525,.142,.098,.126,.1,.048))}let m=$t(a,s,0,.367,0,.714,.869,.498,.119);if(m.userData.body=!0,e){let w=m.geometry.attributes.position;for(let N=0;N<w.count;N++){let L=w.getY(N)/.869+.5;w.setX(N,w.getX(N)*(e.waist+(e.shoulder-e.waist)*L))}m.geometry.computeVertexNormals()}else if(re){let w=m.geometry.attributes.position;for(let N=0;N<w.count;N++)w.setX(N,w.getX(N)*(.96+.095*w.getY(N)));m.geometry.computeVertexNormals()}$t(a,1205145,0,.751,0,.477,.127,.495,.063),$t(a,r,0,.816,0,.329,.185,.341,.071),$t(a,1669549,.17,.447,.242,.199,.178,.033,.016),$t(a,16760650,.17,.469,.269,.069,.069,.021,.01).rotation.z=qn/4;function g(w,N){let L=document.createElement("canvas");return L.width=w,L.height=N,L}let x=g(768,768),f=x.getContext("2d"),h=new Ai(x);h.colorSpace=Ue;let b=new Fe(.702,.694,36,36),y=b.attributes.position,M=t?Nc(t):re?.218:.2;for(let w=0;w<y.count;w++){let N=Math.max(0,Math.abs(y.getX(w))-(.41-M)),L=Math.max(0,Math.abs(y.getY(w)-.025)-(.41-M));y.setZ(w,(t||re?.363-M:.163)+Math.sqrt(Math.max(0,(t||re?M*M:.04)-N*N-L*L)))}t?Fc(b,t,-.025):e&&Kc(b,n.anatomy,-.025),_n(c,new Xt(b,new Ne({map:h,transparent:!0,depthWrite:!1})),0,-.025,0);function I(w,N,L,k,X,Q,St,Dt){let Z=os[w],it=os[k],mt=X,ot=lt=>it[lt]+(Z[lt]-it[lt])*mt,vt=mt<.5?it[3]:Z[3],Ut=vt==="arc",Ct=vt==="wide",Ot=St;f.setTransform(3,0,0,3,0,0),f.clearRect(0,0,256,256);let K="#331f2b";function et(lt,D,E,H,J){f.fillStyle=J,f.beginPath(),f.ellipse(lt,D,E,H,0,0,2*qn),f.fill()}function B(lt,...D){f.lineWidth=lt,f.lineJoin=f.lineCap="round",f.strokeStyle=K,f.beginPath(),f.moveTo(...D.shift());for(let E of D)E.length===4?f.quadraticCurveTo(...E):f.lineTo(...E);f.stroke()}for(let lt of[-1,1]){let D=128+lt*57,E=119,H=74+ot(5)*1.8+lt*ot(7)*1.6,J=-ot(6)*lt,nt=f.createRadialGradient(D+lt*16,154,0,D+lt*16,154,28);if(nt.addColorStop(0,Ut?"#fe6953bd":"#f964505c"),nt.addColorStop(1,"#f6693800"),et(D+lt*16,154,28,18,nt),B(6,[D-19,H+J],[D,H-6,D+19,H-J]),Ut||vt==="closed")B(5,[D-17,E+3],[D,E+(Ut?-22:17),D+17,E+3]);else if(vt==="squeeze")B(5,[D+lt*15,E-12],[D-lt*13,E],[D+lt*15,E+12]);else{let j=(Ct?26:vt==="half"?9:20)*Ot,wt=Ct?21:15;f.save(),et(D,E,wt+1,j+1,K),et(D,E,wt,j,"#fffaf1"),f.clip();let ut=D+ot(4)+lt*-1+(Dt.lookAt==="left"?-4:Dt.lookAt==="right"?4:0),xt=E+(["write","readWA","readPhone","replyWA"].includes(Dt.action)?6:0)+(vt==="down"?7:vt==="up"?-7:0);et(ut,xt,Ct?6:10,Ct?9:16,K),et(ut+3,xt-6,3.1,3.1,"white"),re&&et(ut-3,xt+5,2,2,"#ffe6bf"),f.restore(),vt==="half"&&B(5,[D-17,E-8],[D+17,E-8])}}let gt=ot(8),tt=ot(10),ht=ot(11),at=ot(9),Tt=183;!L&&[0,13,15,19,22].includes(w)&&(at*=.81+.19*ci(N*6*qn)),at+=Q,at<2?B(4,[128-gt,Tt-tt+ht],[128,Tt+tt,128+gt,Tt-tt-ht]):(f.save(),f.beginPath(),f.moveTo(128-gt,Tt-tt+ht),f.quadraticCurveTo(128,Tt+tt-at*.69,128+gt,Tt-tt-ht),f.quadraticCurveTo(128,Tt+tt+at*1.76,128-gt,Tt-tt+ht),f.fillStyle="#5d2431",f.fill(),f.clip(),et(128,Tt+at*.87,gt*.86,at*.47,"#ff7979"),gt>=18&&at>8&&et(128,Tt-at*.38,gt,7,"#fff8e8"),f.restore()),h.needsUpdate=!0}if(td(c,n.accessories),n.style==="bun"&&$t(p,i,0,.495,-.22,.469,.403,.452,.19),re){p.traverse(w=>{w.isMesh&&(w.userData.surface="hair")});for(let w of[-1,1]){let N=w===1?1:0;if($t(c,16761227,w*.448,-.09,.081,.047,.062,.027,.012),!e)for(let L=-1;L<=1;L++)$t(u[N],r,L*.062,-.611,.143,.061,.103,.054,.026);e||($t(o.children[N+1],16765564,w*.167,-.826,.05,.017,.039,.204,.008).rotation.x=-.24),$t(a,s,w*.196,.083,.238,.206,.036,.026,.012).rotation.z=.18*w}}let S=ke(u[1],0,-.55,.217),R={star:ke(S),book:ke(S),gift:ke(S),ball:ke(S)};for(let w of Object.values(R))w.userData.eyeTarget=!0;let T=new Er;for(let w=0;w<10;w++){let N=w%2?.117:.239,L=qn*.5+w*qn/5;T[w?"lineTo":"moveTo"](N*ci(L),N*xn(L))}T.closePath(),_n(R.star,new Xt(new Wo(T,{depth:.066,bevelThickness:.014,bevelSize:.018,bevelSegments:3}),new fe({color:16759585,emissive:16746496,emissiveIntensity:.55,metalness:.19,roughness:.31}))),$t(R.book,13191741,0,0,0,.33,.43,.12,.024),$t(R.book,16773054,0,.065,.061,.23,.063,.009,.003),$t(R.gift,13515093,0,0,.04,.36,.34,.34,.035),$t(R.gift,16767573,0,0,.04,.067,.356,.36,.02),_n(R.ball,new Xt(new Oe(.202,28,16),new fe({color:16544563})),0,0,.07);let v=o.children.slice(1,3);t&&df(n,c,p,a,u,$t,kc);let _=e&&kf({ch:n,node:ke,box:$t,arms:u,legs:v,skin:r}),A=uf({root:o,torso:a,head:c,neck:l,arms:u,legs:v,blue:s,skin:r,box:$t,node:ke,hairGroup:p,limb:Gn}),O=pf({root:o,torso:a,arms:u,legs:v,blue:s,skin:r,ch:n,box:$t,node:ke}),C=Mf({ch:n,root:o,torso:a,neck:l,arms:u,legs:v,hairGroup:p,blue:s,skin:r,box:$t,node:ke}),F,U;return{root:o,head:c,finish(w){U?.(w)},pose(w,N,L,k,X,Q){let St=w.pose-1,Dt=N.actors.length===2,Z=Dt?1-X*2:0,it=hf(w),mt=N.weather==="rain",ot=!!it||["run","walk"].includes(w.action),vt=w.action==="run",Ut=w.action==="wave",Ct=w.action==="jump"?4*L*(1-L):0,Ot=xn(k*(it?.[0]??(vt?mt?15:13:7))+X+(w.action==="interval"?1.9*xn(k*3):0)),K=xn(k*4+X),et=(w.facial||e||w.expression||n.iris||Kt.speech)&&Bf(w,L,k,X),B=Kt.speech?.[Math.round(k*30)];if(U=null,w.facial?(et=Vf(et,w,N,k,X,Kt.speech,Qc),F??=Gf(d.geometry,b),F(et)):(F&&(F(null),F=null),Kt.speech&&(et=Qc(et,B,w.name))),Kt.speech&&window.visualQA&&(!Number.isFinite(et.jaw)||(B?.speaker!==w.name||!B.energy||B.shape==="MBP")&&et.jaw!==0))throw Error("Lip-sync tidak valid");w.facial?U=tt=>{if(Hf(et,w.facial,c,tt,de,w,o),window.visualQA&&!Object.values(et).every(Number.isFinite))throw Error("Rig wajah tidak valid");jc(f,et,Q,k,n.iris),h.needsUpdate=!0}:et?(jc(f,et,Q,k,n.iris),h.needsUpdate=!0):I(St,L,!0,St,1,Q,1-.958*Math.exp(-Math.pow(((k+X*.68)%2.46-.64)/.052,2)),w),o.position.set(-Z*.72+(!Dt&&ot?.49*(L-.5):0),Ct*.46+(ot?(it?.[3]??.056)*Math.abs(Ot):0),ot?.64*(L-.5):0),o.rotation.y=Nr(w,N)?-.34:Z*.31+(ot&&!Dt?it||mt?.69:.37:.043*K),l.rotation.set(w.action==="nod"?.163*xn(4*qn*L):.035*K,Z*.135+.044*ci(k*4),(et?.tilt??os[St][12])+.041*K),a.position.z=0,a.position.y=.94+.012*K,a.rotation.x=it?.[2]??(vt?mt?.254:.164:-Ct*.158),u.forEach((tt,ht)=>{let at=ht*2-1;v[ht].rotation.x=at*(ot?Ot*(it?.[1]??(vt?.73:.45)):Ct*.46),tt.rotation.set(-.122-v[ht].rotation.x,0,at*(.152+Ct*.41+.045*K)),(Z===1?0:1)===ht&&Ut&&(tt.rotation.z=at*(2.48+.31*xn(k*10))),ht===1&&w.action==="think"&&tt.rotation.set(-2.12,0,-.63),ht===1&&w.prop!=="none"&&!(Ut&&Z!==1)&&(tt.rotation.x=-1.28)});for(let[tt,ht]of Object.entries(R))ht.visible=tt===w.prop;let gt=w.view==="exterior"||["car","bus","angkot"].includes(w.vehicle)&&w.view!=="window"&&!N.caption&&w.action!=="talk"&&!Kt.subtitles?.some(tt=>tt.start<N.end&&tt.end>N.start);a.visible=!gt,O(N.motion&&!w.vehicle||["readPhone","readWA","replyWA","call"].includes(w.action)?{...w,prop:"none"}:w,k,gt,N.motion&&!N.advanced?aa(N,L,o.scale.x)/o.scale.x:void 0),A(N.motion?{...w,umbrella:!1}:w,N,k,L,Z,Kt.speech?B?.energy?B.speaker:null:N.speaker),Nr(w,N)&&!Dt&&(o.position.x=(.395+.22*(L-.5))*o.scale.x),w.vehicle&&(o.rotation.y=gt||["motorcycle","bicycle"].includes(w.vehicle)?.73:.328,l.rotation.y-=.22),_?.(w,N,L,k,Ot,X)&&(o.position.y=Qe(N.world)-.068*o.scale.y),C(w,N,L,k,X),t&&w.turn&&(o.rotation.y=w.turn==="spin"?2*qn*L:w.turn==="side"?qn/2:0,l.rotation.y=0),S.quaternion.copy(u[1].quaternion).invert()}}}var Di=new Map(Object.entries(Kt.characters).map(([n,t])=>[n,__(t)])),ls=document.createElement("canvas");ls.width=Ve;ls.height=nr;var ed=Object.values(Kt.characters).some(n=>n.anatomy||n.iris)||Kt.shots.some(n=>n.actors.some(t=>t.expression)),rt=ls.getContext("2d",ed?{willReadFrequently:!0}:void 0),pa=ls.cloneNode(),en=pa.getContext("2d");document.body.append(ls);function v_(n){let t=new wr,e=n.world;if(td(t,n.set),na(n))return lf(t,n,re?.level),t;if(e==="market")return Ef(t),t;let i=e==="beach",s=e==="park",r=e==="classroom";t.background=new Ft(n.tint||(i?8510202:s?10148846:r?16768170:4688277)),t.fog=new Ei(16773075,.041),t.add(new ai(16777215,16767164,1.68)),_n(t,new Fn(16772299,2.23),-4,6,4);function o(l,c,u,d,p,m,g){return _n(t,new Xt(new Ie(d,p,m),new fe({color:g})),l,c,u)}function a(l,c,u,d,p){return _n(t,new Xt(new ks(d,1),new fe({color:p,flatShading:!0})),l,c,u)}if(o(0,-.14,0,40,.28,38,s?7907936:i?15712119:r?14128998:5018519),["street","village","mountains"].includes(e)){t.background=new Ft(9886458),o(0,0,0,40,.02,38,7641938),o(0,.02,0,32,.02,3.8,5660011);for(let l=-7;l<=7;l++){if(o(l*1.6,.035,.94,.81,.01,.062,16772535),a(l*2.3,1,-11,3.52,3569525).scale.y=1.2+.47*ci(l*5),e==="mountains")continue;let c=l*2.73,u=e==="street"?3.9+xn(l):1.82;o(c,u/2,-4,2.53,u,2,[16100456,6332847,15585174][(l+9)%3]),e==="village"&&(_n(t,new Xt(new Un(2,.94,4),new fe({color:12142902})),c,u+.47,-4).rotation.y=qn/4);for(let d=.8;d<u;d+=1.13)for(let p of[-1,1])o(c+p*.69,d,-2.986,.64,.71,.04,n.time==="night"?16767097:3433338)}}else if(r){o(0,3,-4,24,6,.4,15652248),o(0,2.29,-3.69,5,2.59,.1,9916716),o(0,2.29,-3.59,4.81,2.42,.1,1466461);for(let l=-2;l<=2;l++){o(l*1.38,.91,-2,1.24,.13,.72,11694144);for(let c of[-1,1])o(l*1.38+c*.47,.44,-2,.085,.89,.09,4012359)}for(let l=-1;l<=1;l++)o(l*.37,1.16,-3.47,.24,.047,.08,16777215)}else if(s||i){for(let l=-3;l<=3;l++)a(l*2.63,4.73+.62*xn(l*3.1+2),-8,1.12,16775140).scale.set(1.32,.38,.65);if(s){o(0,.01,0,2.23,.021,24,14793865);for(let l=0;l<16;l++){let c=(l%2?1:-1)*(2.1+.63*xn(l)),u=-1.8-l*.75;o(c,1.24,u,.29,2.48,.29,9590066);for(let d=0;d<3;d++)a(c+.41*ci(d*3),2.58+d*.52,u,.94,[2521181,4827472,9028937][d]);for(let d=0;d<5;d++)a((l%2?1:-1)*(1.16+.18*d),.114,u+d*.21,.12,d%2?16762673:16742488)}}else{o(0,.08,-10,40,.2,14,2463933);for(let l=0;l<8;l++)o(2*xn(l*2),.19,-3.24-l*.64,2.14,.02,.15,12776681);a(1.48,3.7,-8,.72,16768872);for(let l of[-1,1]){o(l*2,1.65,-3,.22,3.3,.22,12416058).rotation.z=l*.11;for(let c=-2;c<=2;c++)a(l*1.82+c*.46,3.32-.13*c*c,-3,.8,2591069).scale.set(.88,.25,.52)}}}else if(!n.set?.length)for(let l=-5;l<=5;l++)o(l*.88,1.2,-4,.78,2+.73*ci(l*3),.4,l%2?2653828:6138277);return t}var Qf,mn,ih=Kt.shots.some(n=>n.transition||n.letterbox)?Kf(ls):null;window.frame=(n,t=!1,e=!1,i=!1)=>{let s=Kt.shots.find(C=>n<C.end),r=n/30,o=(n-s.start)/Math.max(1,s.end-s.start-1),a=(1-ci(qn*o))/2;ih&&!t&&!i&&ih.prepare(s,n,C=>window.frame(C,!1,!1,!0));let l=s.actors.length>1,c=s.camera,u=c==="close"&&!l,d=l?10.32:7.21,p=1.39;c==="push"&&(d+=.9*(1-a)),c==="pull"&&(d+=1.1*a),u&&(d=3.96-.27*a,p=2.065);let m=c==="arc"?.58*(a-.5):0,g=s.actors[0],x=g?.vehicle;u&&Kt.characters[g?.name]?.anatomy&&(d+=.62);let f=Kt.characters[g?.name]?.dna?ns(Kt.characters[g.name].dna)[0]:Fr.family[Kt.characters[g?.name]?.role]?.[3]||1;if(x){let C=["bicycle","motorcycle"].includes(x);C||(m*=.32),d=(C?9:x==="bus"?18:15)*f+(c==="push"?1-a:c==="pull"?a:0),p=1.52*f}else s.actors.some(C=>Nr(C,s))?(d=l?13:9.2*f,p=1.81*(l?1:f)):l||(d*=f,p*=f);s.actors.some(C=>["raise","point","write","readWA","replyWA"].includes(C.action))&&(d=Math.max(d,l?13:8.88*f),p=l?1.39:1.39*f);let h=na(s)||!!s.lens;h&&!s.motion&&!x&&!u&&(d=Math.max(d,s.builder?.overview||!g?14.5:be(s)?10.1:11.9)+(c==="push"?.9*(1-a):c==="pull"?1.1*a:0),p=be(s)?1.74:2.03,s.siteState&&!g&&!be(s)&&(d+=3.5*(s.siteState.floors-1),p=2.18+1.05*(s.siteState.floors-1)));let b=Uc(g),y=Qe(s.world);b&&(m=0);function M(){de.position.set(.53*f,y+7.14*f,3.53*f),de.lookAt(0,y+.32*f,.21*f),de.updateMatrixWorld()}function I(){s.lens||(de.position.set(d*xn(m),p+(h?1.17:.28)+(c==="crane"?1.75*a:0),d*ci(m)),de.lookAt(0,p,0),de.updateMatrixWorld(),b&&M(),s.motion&&yf(de,s,o,f))}Xf(de);function S(C,F){let U=Di.get(C.name),w=Kt.speech?0:s.speaker===C.name?Kt.levels?Kt.levels[n]*14:s.caption||["talk","chat","call"].includes(C.action)?9*Math.abs(xn(14*r)):0:0;U.pose(C,s,o,r,F,w)}if(s.lens){e||qf(s,F=>window.frame(F,!0,!0));for(let F of s.actors)Di.get(F.name).root.visible=!0;s.actors.forEach(S);let C=Yf(de,s,Di,o);if(e)return!0;t&&(window.directorReport??={},window.directorReport[n]=C)}if((h||s.motion)&&I(),Qf!==s&&(mn&&mn.traverse(C=>{C.shadow?.dispose(),C.material?.map?.userData.shared||C.material?.map?.dispose(),C.geometry?.dispose(),C.material?.dispose()}),mn=v_(s),Qf=s,re?.prepare(mn,s),s.motion&&vf(s,mn)),mn.userData.tick?.(r,o),!t&&re?.cinema)rt.setTransform(Ve/1080,0,0,Ve/1080,0,0),I();else if(!t){s.motion||h?(en.shot=null,re?re.background(mn,de,s,r):gn.render(mn,de),s.lens&&["medium","close"].includes(s.lens.size)?(en.filter="none",en.drawImage(gn.domElement,0,0),en.filter="blur("+Ve*(s.lens.size==="close"?.019:.009)+"px)",en.drawImage(gn.domElement,-Ve*.03,-nr*.03,Ve*1.06,nr*1.06),en.filter="none"):(en.filter="none",en.drawImage(gn.domElement,0,0))):en.shot!==s&&(en.shot=s,de.position.set(0,1.93,l?9:6),de.lookAt(0,1.48,0),b&&M(),re?re.background(mn,de,s,r):gn.render(mn,de),b?(en.filter="none",en.drawImage(gn.domElement,0,0)):(en.filter="blur("+Ve*(u?.008:.0028)+"px)",en.drawImage(gn.domElement,-10,-10,Ve+20,nr+20)));let C=s.tint||"#18485e";rt.setTransform(Ve/1080,0,0,Ve/1080,0,0);let F=c==="pull"?1-a:a;b||s.motion||h?rt.drawImage(pa,0,0,1080,1920):rt.drawImage(pa,-40-24*F+m*99,-44-39*F,1160+48*F,2008+78*F),!be(s)&&s.weather==="fog"&&(rt.fillStyle="#d8e5ec66",rt.fillRect(0,0,1080,1920)),s.tint&&(rt.fillStyle=C+"38",rt.fillRect(0,0,1080,1920)),I()}let R=[];Di.forEach(C=>C.root.visible=!1);for(let[C,F]of s.actors.entries()){let U=Di.get(F.name);if(U.root.visible=!0,!s.lens)S(F,C);else if(["close","medium"].includes(s.lens.size)&&s.lens.target!==F.name){U.root.visible=!1;continue}if(s.motion){let L=bf(U.root,de,s);for(let k of L)for(let X of R)if(k.clone().expandByScalar(-.039).intersectsBox(X))throw Error("Collision: dua karakter");R.push(...L)}if(t&&Kt.characters[F.name].anatomy&&!s.motion&&!F.vehicle&&!s.live?.route&&F.prop==="none"&&["idle","wave","walk","run"].includes(F.action)){let L=[];if(U.root.updateMatrixWorld(!0),U.root.traverseVisible(k=>{k.userData.outsole&&L.push(new _e().setFromObject(k,!0).min.y)}),L.length!==2||Math.abs(Math.min(...L)-y)>.036)throw Error("Kontak telapak kaki tidak valid")}if(t&&s.live&&sf(mn,U.root,s.live),t||re?.cinema)continue;if(b){for(let L of[0,.305]){rt.save(),rt.beginPath();for(let[k,X]of[[-1,-1],[1,-1],[1,1],[-1,1]]){let Q=new z(k*(L?.31:.701)*f,y+L*f,X*(L?1.32:1.63)*f).project(de);rt.lineTo((1+Q.x)*540,(1-Q.y)*960)}if(rt.closePath(),ed){rt.fillStyle="#2015290c";for(let k=0;k<24;k++){let X=39*Math.sqrt((k+.5)/24);rt.save(),rt.translate(17+X*ci(k*2.4),13+X*xn(k*2.4)),rt.fill(),rt.restore()}}else rt.shadowBlur=Ve*.034,rt.shadowOffsetX=Ve*.019,rt.shadowOffsetY=Ve*.014,rt.shadowColor="#201529da";rt.fillStyle="#22173299",rt.fill(),rt.restore()}continue}(s.motion||re)&&!s.live?.route&&U.root.traverseVisible(L=>{if(!L.userData.wheel&&(!L.userData.sole||x))return;let k=L.getWorldPosition(new z),X=L.userData.wheel?.74:Math.max(0,.67-(k.y-y-.075)*2.6);k.y=y,k.project(de),rt.save(),rt.translate((1+k.x)*540,(1-k.y)*960),rt.scale(x?.73:1,.29);let Q=rt.createRadialGradient(0,0,0,0,0,105);Q.addColorStop(0,"rgba(32,19,35,"+X+")"),Q.addColorStop(1,"rgba(32,19,35,0)"),rt.fillStyle=Q,rt.fillRect(-105,-105,210,210),rt.restore()});let w=new z(U.root.position.x,s.live?.route?U.root.position.y:s.motion?y:0,U.root.position.z).project(de);rt.save(),rt.translate((1+w.x)*540,(1-w.y)*960),rt.scale(l?.72:1,.145);let N=rt.createRadialGradient(0,0,0,0,0,252);N.addColorStop(0,"#221b2f99"),N.addColorStop(1,"#221b2f00"),rt.fillStyle=N,rt.fillRect(-252,-252,504,504),rt.restore()}for(let[C,F]of s.actors.entries())F.facial&&Di.get(F.name).root.visible&&Di.get(F.name).finish(Di.get(s.actors[1-C]?.name)?.head);if(t)return!0;re&&(re.actors(Bn,s),!s.atmosphere&&!s.siteState&&!re.cinema&&Df(rt,s,r,pa),window.visualQA&&Lf(Bn,mn,de,s));let T=s.atmosphere&&Ju(s,be(s),s.siteState&&ea(s.siteState,o)),v=T&&(x_??=$u())(T,r,y);v&&Bn.add(v);try{re?.cinema?re.cinema.render(mn,Bn,de,s,r):gn.render(Bn,de)}finally{v&&Bn.remove(v)}if(re&&!re.cinema&&s.weather==="rain"&&["city","highway","street"].includes(s.world)){let C=new z(0,y,0).project(de);rt.save(),rt.globalAlpha=.21,rt.translate(0,(1-C.y)*1920),rt.scale(1,-1),rt.drawImage(gn.domElement,0,0,1080,1920),rt.restore()}rt.drawImage(gn.domElement,0,0,1080,1920),re?.cinema&&s.tint&&(rt.fillStyle=s.tint+"38",rt.fillRect(0,0,1080,1920));let _=rt.createRadialGradient(540,950,445,540,950,1120);if(_.addColorStop(0,"#28132a00"),_.addColorStop(1,"#21123655"),rt.fillStyle=_,rt.fillRect(0,0,1080,1920),T)la(rt,be(s)||s.weather==="rain"?{...s,weather:"clear"}:s,r,re),T.rain&&(rt.save(),rt.globalAlpha=T.rain,rt.fillStyle="#29456444",rt.fillRect(0,0,1080,1920),rt.restore());else if(s.siteState&&!be(s)){let C=ea(s.siteState,o);if(la(rt,{...s,weather:["rain","clear"].includes(s.weather)?"clear":s.weather},r,re),C.rain>0){rt.save(),rt.globalAlpha=C.rain,rt.fillStyle="#29456444",rt.fillRect(0,0,1080,1920),rt.strokeStyle="#e4f6ffad",rt.lineWidth=2,rt.beginPath();for(let F=0;F<220*C.rain;F++){let U=(F*743+r*1260+F*F)%1980-30,w=(F*317+2e3+C.wind*U*.28)%1080;rt.moveTo(w,U),rt.lineTo(w+7*C.wind,U+25)}rt.stroke(),rt.restore()}}else la(rt,be(s)?{...s,weather:"clear"}:s,r,re);if(i)return;ih?.draw(rt,s,n),Tf(rt,s.actors.find(C=>["readWA","replyWA"].includes(C.action)),o);let A=Kt.subtitles?.find(C=>C.start<=n&&n<C.end),O=Kt.subtitles?A?.text:s.caption;if(s.typography)Jf(rt,Kt,s,n);else if(O&&Kt.subtitleStyle==="rona")wf(rt,O,Kt.subtitleSpeaker||A?.speaker||s.speaker);else if(O&&Kt.subtitleStyle==="telolet")Sf(rt,O);else if(O){rt.font="bold 53px sans-serif",rt.textAlign="center";let C=[""];for(let U of O.split(/\s+/)){let w=(C.at(-1)+" "+U).trim();C.at(-1)&&rt.measureText(w).width>907?C.push(U):C[C.length-1]=w}let F=1853-C.length*67;rt.fillStyle="#132038e3",rt.beginPath(),rt.roundRect(53,F-25,974,C.length*67+42,39),rt.fill(),rt.fillStyle="#fff7d7",C.forEach((U,w)=>rt.fillText(U,540,F+46+w*67,914))}if(s.demoLabel){let C=Kt.shots.indexOf(s);rt.save(),rt.fillStyle="#112233ee",rt.beginPath(),rt.roundRect(64,1662,952,159,39),rt.fill(),rt.font="bold 49px sans-serif",rt.textAlign="left",rt.fillStyle="#ffcc71",rt.fillText(String(C+1).padStart(2,"0"),111,1754),rt.fillStyle="#fffaf2",rt.fillText(s.demoLabel,235,1754,728);for(let F=0;F<Kt.shots.length;F++){let U=854/Kt.shots.length,w=113+U*F;rt.fillStyle=F<C?"#ffc763":"#ffffff44",rt.fillRect(w,1785,U*53/61,7),F===C&&(rt.fillStyle="#ffc763",rt.fillRect(w,1785,U*53/61*o,7))}rt.restore()}if(gn.getContext().getError()!==0)throw Error("WebGL");return ls.toDataURL("image/jpeg",.96).split(",")[1]};})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
