(()=>{var Tf=0,Yc=1,Ef=2;var iu=1,ec=2,Xn=3,fi=0,pe=1,wn=2,hi=0,gs=1,Zc=2,Jc=3,$c=4,Af=5,Ii=100,Cf=101,Rf=102,If=103,Pf=104,Df=200,Lf=201,Uf=202,Nf=203,Lo=204,Uo=205,Ff=206,Of=207,Bf=208,zf=209,kf=210,Vf=211,Hf=212,Gf=213,Wf=214,No=0,Fo=1,Oo=2,ys=3,Bo=4,zo=5,ko=6,Vo=7,su=0,Xf=1,qf=2,ui=0,Yf=1,Zf=2,Jf=3,$f=4,Kf=5,jf=6,Qf=7;var ru=300,Ms=301,bs=302,Ho=303,Go=304,Ua=306,or=1e3,Li=1001,Wo=1002,Je=1003,td=1004;var Ir=1005;var ln=1006,Qa=1007;var Yn=1008;var $n=1009,au=1010,ou=1011,lr=1012,nc=1013,Ui=1014,Dn=1015,xr=1016,ic=1017,sc=1018,Ss=1020,lu=35902,cu=1021,hu=1022,Tn=1023,uu=1024,fu=1025,xs=1026,ws=1027,_r=1028,rc=1029,du=1030,ac=1031;var oc=1033,na=33776,ia=33777,sa=33778,ra=33779,Xo=35840,qo=35841,Yo=35842,Zo=35843,Jo=36196,$o=37492,Ko=37496,jo=37808,Qo=37809,tl=37810,el=37811,nl=37812,il=37813,sl=37814,rl=37815,al=37816,ol=37817,ll=37818,cl=37819,hl=37820,ul=37821,aa=36492,fl=36494,dl=36495,pu=36283,pl=36284,ml=36285,gl=36286;var oa=2300,xl=2301,to=2302,Kc=2400,jc=2401,Qc=2402;var ed=3200,nd=3201;var mu=0,id=1,ci="",Ie="srgb",Ds="srgb-linear",Na="linear",ee="srgb";var ji=7680;var th=519,sd=512,rd=513,ad=514,gu=515,od=516,ld=517,cd=518,hd=519,eh=35044;var nh="300 es",Zn=2e3,la=2001,di=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},Ce=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],ih=1234567,er=Math.PI/180,Ts=180/Math.PI;function Hi(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ce[i&255]+Ce[i>>8&255]+Ce[i>>16&255]+Ce[i>>24&255]+"-"+Ce[t&255]+Ce[t>>8&255]+"-"+Ce[t>>16&15|64]+Ce[t>>24&255]+"-"+Ce[e&63|128]+Ce[e>>8&255]+"-"+Ce[e>>16&255]+Ce[e>>24&255]+Ce[n&255]+Ce[n>>8&255]+Ce[n>>16&255]+Ce[n>>24&255]).toLowerCase()}function we(i,t,e){return Math.max(t,Math.min(e,i))}function lc(i,t){return(i%t+t)%t}function ud(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function fd(i,t,e){return i!==t?(e-i)/(t-i):0}function nr(i,t,e){return(1-e)*i+e*t}function dd(i,t,e,n){return nr(i,t,1-Math.exp(-e*n))}function pd(i,t=1){return t-Math.abs(lc(i,t*2)-t)}function md(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function gd(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function xd(i,t){return i+Math.floor(Math.random()*(t-i+1))}function _d(i,t){return i+Math.random()*(t-i)}function vd(i){return i*(.5-Math.random())}function yd(i){i!==void 0&&(ih=i);let t=ih+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Md(i){return i*er}function bd(i){return i*Ts}function Sd(i){return(i&i-1)===0&&i!==0}function wd(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Td(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Ed(i,t,e,n,s){let r=Math.cos,a=Math.sin,o=r(e/2),l=a(e/2),c=r((t+n)/2),u=a((t+n)/2),d=r((t-n)/2),p=a((t-n)/2),m=r((n-t)/2),g=a((n-t)/2);switch(s){case"XYX":i.set(o*u,l*d,l*p,o*c);break;case"YZY":i.set(l*p,o*u,l*d,o*c);break;case"ZXZ":i.set(l*d,l*p,o*u,o*c);break;case"XZX":i.set(o*u,l*g,l*m,o*c);break;case"YXY":i.set(l*m,o*u,l*g,o*c);break;case"ZYZ":i.set(l*g,l*m,o*u,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function ds(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Ue(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Qn={DEG2RAD:er,RAD2DEG:Ts,generateUUID:Hi,clamp:we,euclideanModulo:lc,mapLinear:ud,inverseLerp:fd,lerp:nr,damp:dd,pingpong:pd,smoothstep:md,smootherstep:gd,randInt:xd,randFloat:_d,randFloatSpread:vd,seededRandom:yd,degToRad:Md,radToDeg:bd,isPowerOfTwo:Sd,ceilPowerOfTwo:wd,floorPowerOfTwo:Td,setQuaternionFromProperEuler:Ed,normalize:Ue,denormalize:ds},ft=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(we(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ht=class i{constructor(t,e,n,s,r,a,o,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let u=this.elements;return u[0]=t,u[1]=s,u[2]=o,u[3]=e,u[4]=r,u[5]=l,u[6]=n,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],u=n[4],d=n[7],p=n[2],m=n[5],g=n[8],x=s[0],f=s[3],h=s[6],b=s[1],y=s[4],M=s[7],P=s[2],A=s[5],I=s[8];return r[0]=a*x+o*b+l*P,r[3]=a*f+o*y+l*A,r[6]=a*h+o*M+l*I,r[1]=c*x+u*b+d*P,r[4]=c*f+u*y+d*A,r[7]=c*h+u*M+d*I,r[2]=p*x+m*b+g*P,r[5]=p*f+m*y+g*A,r[8]=p*h+m*M+g*I,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8];return e*a*u-e*o*c-n*r*u+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8],d=u*a-o*c,p=o*l-u*r,m=c*r-a*l,g=e*d+n*p+s*m;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return t[0]=d*x,t[1]=(s*c-u*n)*x,t[2]=(o*n-s*a)*x,t[3]=p*x,t[4]=(u*e-s*l)*x,t[5]=(s*r-o*e)*x,t[6]=m*x,t[7]=(n*l-c*e)*x,t[8]=(a*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(eo.makeScale(t,e)),this}rotate(t){return this.premultiply(eo.makeRotation(-t)),this}translate(t,e){return this.premultiply(eo.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},eo=new Ht;function xu(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function ca(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Ad(){let i=ca("canvas");return i.style.display="block",i}var sh={};function Qs(i){i in sh||(sh[i]=!0,console.warn(i))}function Cd(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function Rd(i){let t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Id(i){let t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var Zt={enabled:!0,workingColorSpace:Ds,spaces:{},convert:function(i,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===ee&&(i.r=Jn(i.r),i.g=Jn(i.g),i.b=Jn(i.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(i.applyMatrix3(this.spaces[t].toXYZ),i.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===ee&&(i.r=_s(i.r),i.g=_s(i.g),i.b=_s(i.b))),i},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===ci?Na:this.spaces[i].transfer},getLuminanceCoefficients:function(i,t=this.workingColorSpace){return i.fromArray(this.spaces[t].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,t,e){return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function Jn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function _s(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var rh=[.64,.33,.3,.6,.15,.06],ah=[.2126,.7152,.0722],oh=[.3127,.329],lh=new Ht().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ch=new Ht().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Zt.define({[Ds]:{primaries:rh,whitePoint:oh,transfer:Na,toXYZ:lh,fromXYZ:ch,luminanceCoefficients:ah,workingColorSpaceConfig:{unpackColorSpace:Ie},outputColorSpaceConfig:{drawingBufferColorSpace:Ie}},[Ie]:{primaries:rh,whitePoint:oh,transfer:ee,toXYZ:lh,fromXYZ:ch,luminanceCoefficients:ah,outputColorSpaceConfig:{drawingBufferColorSpace:Ie}}});var Qi,_l=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Qi===void 0&&(Qi=ca("canvas")),Qi.width=t.width,Qi.height=t.height;let n=Qi.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Qi}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=ca("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Jn(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Jn(e[n]/255)*255):e[n]=Jn(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Pd=0,ha=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Pd++}),this.uuid=Hi(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(no(s[a].image)):r.push(no(s[a]))}else r=no(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function no(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?_l.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Dd=0,ze=class i extends di{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Li,s=Li,r=ln,a=Yn,o=Tn,l=$n,c=i.DEFAULT_ANISOTROPY,u=ci){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Dd++}),this.uuid=Hi(),this.name="",this.source=new ha(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ft(0,0),this.repeat=new ft(1,1),this.center=new ft(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ht,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==ru)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case or:t.x=t.x-Math.floor(t.x);break;case Li:t.x=t.x<0?0:1;break;case Wo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case or:t.y=t.y-Math.floor(t.y);break;case Li:t.y=t.y<0?0:1;break;case Wo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};ze.DEFAULT_IMAGE=null;ze.DEFAULT_MAPPING=ru;ze.DEFAULT_ANISOTROPY=1;var ne=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],u=l[4],d=l[8],p=l[1],m=l[5],g=l[9],x=l[2],f=l[6],h=l[10];if(Math.abs(u-p)<.01&&Math.abs(d-x)<.01&&Math.abs(g-f)<.01){if(Math.abs(u+p)<.1&&Math.abs(d+x)<.1&&Math.abs(g+f)<.1&&Math.abs(c+m+h-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let y=(c+1)/2,M=(m+1)/2,P=(h+1)/2,A=(u+p)/4,I=(d+x)/4,E=(g+f)/4;return y>M&&y>P?y<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(y),s=A/n,r=I/n):M>P?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=A/s,r=E/s):P<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(P),n=I/r,s=E/r),this.set(n,s,r,e),this}let b=Math.sqrt((f-g)*(f-g)+(d-x)*(d-x)+(p-u)*(p-u));return Math.abs(b)<.001&&(b=1),this.x=(f-g)/b,this.y=(d-x)/b,this.z=(p-u)/b,this.w=Math.acos((c+m+h-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},vl=class extends di{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new ne(0,0,t,e),this.scissorTest=!1,this.viewport=new ne(0,0,t,e);let s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ln,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new ze(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new ha(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},En=class extends vl{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},ua=class extends ze{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Je,this.minFilter=Je,this.wrapR=Li,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var yl=class extends ze{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Je,this.minFilter=Je,this.wrapR=Li,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var pi=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],u=n[s+2],d=n[s+3],p=r[a+0],m=r[a+1],g=r[a+2],x=r[a+3];if(o===0){t[e+0]=l,t[e+1]=c,t[e+2]=u,t[e+3]=d;return}if(o===1){t[e+0]=p,t[e+1]=m,t[e+2]=g,t[e+3]=x;return}if(d!==x||l!==p||c!==m||u!==g){let f=1-o,h=l*p+c*m+u*g+d*x,b=h>=0?1:-1,y=1-h*h;if(y>Number.EPSILON){let P=Math.sqrt(y),A=Math.atan2(P,h*b);f=Math.sin(f*A)/P,o=Math.sin(o*A)/P}let M=o*b;if(l=l*f+p*M,c=c*f+m*M,u=u*f+g*M,d=d*f+x*M,f===1-o){let P=1/Math.sqrt(l*l+c*c+u*u+d*d);l*=P,c*=P,u*=P,d*=P}}t[e]=l,t[e+1]=c,t[e+2]=u,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],u=n[s+3],d=r[a],p=r[a+1],m=r[a+2],g=r[a+3];return t[e]=o*g+u*d+l*m-c*p,t[e+1]=l*g+u*p+c*d-o*m,t[e+2]=c*g+u*m+o*p-l*d,t[e+3]=u*g-o*d-l*p-c*m,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),u=o(s/2),d=o(r/2),p=l(n/2),m=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=p*u*d+c*m*g,this._y=c*m*d-p*u*g,this._z=c*u*g+p*m*d,this._w=c*u*d-p*m*g;break;case"YXZ":this._x=p*u*d+c*m*g,this._y=c*m*d-p*u*g,this._z=c*u*g-p*m*d,this._w=c*u*d+p*m*g;break;case"ZXY":this._x=p*u*d-c*m*g,this._y=c*m*d+p*u*g,this._z=c*u*g+p*m*d,this._w=c*u*d-p*m*g;break;case"ZYX":this._x=p*u*d-c*m*g,this._y=c*m*d+p*u*g,this._z=c*u*g-p*m*d,this._w=c*u*d+p*m*g;break;case"YZX":this._x=p*u*d+c*m*g,this._y=c*m*d+p*u*g,this._z=c*u*g-p*m*d,this._w=c*u*d-p*m*g;break;case"XZY":this._x=p*u*d-c*m*g,this._y=c*m*d-p*u*g,this._z=c*u*g+p*m*d,this._w=c*u*d+p*m*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],u=e[6],d=e[10],p=n+o+d;if(p>0){let m=.5/Math.sqrt(p+1);this._w=.25/m,this._x=(u-l)*m,this._y=(r-c)*m,this._z=(a-s)*m}else if(n>o&&n>d){let m=2*Math.sqrt(1+n-o-d);this._w=(u-l)/m,this._x=.25*m,this._y=(s+a)/m,this._z=(r+c)/m}else if(o>d){let m=2*Math.sqrt(1+o-n-d);this._w=(r-c)/m,this._x=(s+a)/m,this._y=.25*m,this._z=(l+u)/m}else{let m=2*Math.sqrt(1+d-n-o);this._w=(a-s)/m,this._x=(r+c)/m,this._y=(l+u)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(we(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,u=e._w;return this._x=n*u+a*o+s*c-r*l,this._y=s*u+a*l+r*o-n*c,this._z=r*u+a*c+n*l-s*o,this._w=a*u-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,a=this._w,o=a*t._w+n*t._x+s*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;let l=1-o*o;if(l<=Number.EPSILON){let m=1-e;return this._w=m*a+e*this._w,this._x=m*n+e*this._x,this._y=m*s+e*this._y,this._z=m*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),u=Math.atan2(c,o),d=Math.sin((1-e)*u)/c,p=Math.sin(e*u)/c;return this._w=a*d+this._w*p,this._x=n*d+this._x*p,this._y=s*d+this._y*p,this._z=r*d+this._z*p,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},O=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(hh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(hh.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),u=2*(o*e-r*s),d=2*(r*n-a*e);return this.x=e+l*c+a*d-o*u,this.y=n+l*u+o*c-r*d,this.z=s+l*d+r*u-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return io.copy(this).projectOnVector(t),this.sub(io)}reflect(t){return this.sub(io.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(we(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},io=new O,hh=new pi,ge=class{constructor(t=new O(1/0,1/0,1/0),e=new O(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Mn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Mn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Mn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Mn):Mn.fromBufferAttribute(r,a),Mn.applyMatrix4(t.matrixWorld),this.expandByPoint(Mn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Pr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Pr.copy(n.boundingBox)),Pr.applyMatrix4(t.matrixWorld),this.union(Pr)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Mn),Mn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(qs),Dr.subVectors(this.max,qs),ts.subVectors(t.a,qs),es.subVectors(t.b,qs),ns.subVectors(t.c,qs),ii.subVectors(es,ts),si.subVectors(ns,es),Si.subVectors(ts,ns);let e=[0,-ii.z,ii.y,0,-si.z,si.y,0,-Si.z,Si.y,ii.z,0,-ii.x,si.z,0,-si.x,Si.z,0,-Si.x,-ii.y,ii.x,0,-si.y,si.x,0,-Si.y,Si.x,0];return!so(e,ts,es,ns,Dr)||(e=[1,0,0,0,1,0,0,0,1],!so(e,ts,es,ns,Dr))?!1:(Lr.crossVectors(ii,si),e=[Lr.x,Lr.y,Lr.z],so(e,ts,es,ns,Dr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Mn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Mn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(kn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),kn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),kn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),kn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),kn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),kn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),kn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),kn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(kn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},kn=[new O,new O,new O,new O,new O,new O,new O,new O],Mn=new O,Pr=new ge,ts=new O,es=new O,ns=new O,ii=new O,si=new O,Si=new O,qs=new O,Dr=new O,Lr=new O,wi=new O;function so(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){wi.fromArray(i,r);let o=s.x*Math.abs(wi.x)+s.y*Math.abs(wi.y)+s.z*Math.abs(wi.z),l=t.dot(wi),c=e.dot(wi),u=n.dot(wi);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}var Ld=new ge,Ys=new O,ro=new O,Ni=class{constructor(t=new O,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Ld.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ys.subVectors(t,this.center);let e=Ys.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Ys,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(ro.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ys.copy(t.center).add(ro)),this.expandByPoint(Ys.copy(t.center).sub(ro))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},Vn=new O,ao=new O,Ur=new O,ri=new O,oo=new O,Nr=new O,lo=new O,Ml=class{constructor(t=new O,e=new O(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Vn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Vn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Vn.copy(this.origin).addScaledVector(this.direction,e),Vn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){ao.copy(t).add(e).multiplyScalar(.5),Ur.copy(e).sub(t).normalize(),ri.copy(this.origin).sub(ao);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Ur),o=ri.dot(this.direction),l=-ri.dot(Ur),c=ri.lengthSq(),u=Math.abs(1-a*a),d,p,m,g;if(u>0)if(d=a*l-o,p=a*o-l,g=r*u,d>=0)if(p>=-g)if(p<=g){let x=1/u;d*=x,p*=x,m=d*(d+a*p+2*o)+p*(a*d+p+2*l)+c}else p=r,d=Math.max(0,-(a*p+o)),m=-d*d+p*(p+2*l)+c;else p=-r,d=Math.max(0,-(a*p+o)),m=-d*d+p*(p+2*l)+c;else p<=-g?(d=Math.max(0,-(-a*r+o)),p=d>0?-r:Math.min(Math.max(-r,-l),r),m=-d*d+p*(p+2*l)+c):p<=g?(d=0,p=Math.min(Math.max(-r,-l),r),m=p*(p+2*l)+c):(d=Math.max(0,-(a*r+o)),p=d>0?r:Math.min(Math.max(-r,-l),r),m=-d*d+p*(p+2*l)+c);else p=a>0?-r:r,d=Math.max(0,-(a*p+o)),m=-d*d+p*(p+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(ao).addScaledVector(Ur,p),m}intersectSphere(t,e){Vn.subVectors(t.center,this.origin);let n=Vn.dot(this.direction),s=Vn.dot(Vn)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,p=this.origin;return c>=0?(n=(t.min.x-p.x)*c,s=(t.max.x-p.x)*c):(n=(t.max.x-p.x)*c,s=(t.min.x-p.x)*c),u>=0?(r=(t.min.y-p.y)*u,a=(t.max.y-p.y)*u):(r=(t.max.y-p.y)*u,a=(t.min.y-p.y)*u),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(t.min.z-p.z)*d,l=(t.max.z-p.z)*d):(o=(t.max.z-p.z)*d,l=(t.min.z-p.z)*d),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Vn)!==null}intersectTriangle(t,e,n,s,r){oo.subVectors(e,t),Nr.subVectors(n,t),lo.crossVectors(oo,Nr);let a=this.direction.dot(lo),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;ri.subVectors(this.origin,t);let l=o*this.direction.dot(Nr.crossVectors(ri,Nr));if(l<0)return null;let c=o*this.direction.dot(oo.cross(ri));if(c<0||l+c>a)return null;let u=-o*ri.dot(lo);return u<0?null:this.at(u/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Kt=class i{constructor(t,e,n,s,r,a,o,l,c,u,d,p,m,g,x,f){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,u,d,p,m,g,x,f)}set(t,e,n,s,r,a,o,l,c,u,d,p,m,g,x,f){let h=this.elements;return h[0]=t,h[4]=e,h[8]=n,h[12]=s,h[1]=r,h[5]=a,h[9]=o,h[13]=l,h[2]=c,h[6]=u,h[10]=d,h[14]=p,h[3]=m,h[7]=g,h[11]=x,h[15]=f,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/is.setFromMatrixColumn(t,0).length(),r=1/is.setFromMatrixColumn(t,1).length(),a=1/is.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let p=a*u,m=a*d,g=o*u,x=o*d;e[0]=l*u,e[4]=-l*d,e[8]=c,e[1]=m+g*c,e[5]=p-x*c,e[9]=-o*l,e[2]=x-p*c,e[6]=g+m*c,e[10]=a*l}else if(t.order==="YXZ"){let p=l*u,m=l*d,g=c*u,x=c*d;e[0]=p+x*o,e[4]=g*o-m,e[8]=a*c,e[1]=a*d,e[5]=a*u,e[9]=-o,e[2]=m*o-g,e[6]=x+p*o,e[10]=a*l}else if(t.order==="ZXY"){let p=l*u,m=l*d,g=c*u,x=c*d;e[0]=p-x*o,e[4]=-a*d,e[8]=g+m*o,e[1]=m+g*o,e[5]=a*u,e[9]=x-p*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let p=a*u,m=a*d,g=o*u,x=o*d;e[0]=l*u,e[4]=g*c-m,e[8]=p*c+x,e[1]=l*d,e[5]=x*c+p,e[9]=m*c-g,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let p=a*l,m=a*c,g=o*l,x=o*c;e[0]=l*u,e[4]=x-p*d,e[8]=g*d+m,e[1]=d,e[5]=a*u,e[9]=-o*u,e[2]=-c*u,e[6]=m*d+g,e[10]=p-x*d}else if(t.order==="XZY"){let p=a*l,m=a*c,g=o*l,x=o*c;e[0]=l*u,e[4]=-d,e[8]=c*u,e[1]=p*d+x,e[5]=a*u,e[9]=m*d-g,e[2]=g*d-m,e[6]=o*u,e[10]=x*d+p}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Ud,t,Nd)}lookAt(t,e,n){let s=this.elements;return Ye.subVectors(t,e),Ye.lengthSq()===0&&(Ye.z=1),Ye.normalize(),ai.crossVectors(n,Ye),ai.lengthSq()===0&&(Math.abs(n.z)===1?Ye.x+=1e-4:Ye.z+=1e-4,Ye.normalize(),ai.crossVectors(n,Ye)),ai.normalize(),Fr.crossVectors(Ye,ai),s[0]=ai.x,s[4]=Fr.x,s[8]=Ye.x,s[1]=ai.y,s[5]=Fr.y,s[9]=Ye.y,s[2]=ai.z,s[6]=Fr.z,s[10]=Ye.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],u=n[1],d=n[5],p=n[9],m=n[13],g=n[2],x=n[6],f=n[10],h=n[14],b=n[3],y=n[7],M=n[11],P=n[15],A=s[0],I=s[4],E=s[8],v=s[12],_=s[1],T=s[5],B=s[9],U=s[13],z=s[2],L=s[6],S=s[10],D=s[14],N=s[3],k=s[7],Z=s[11],at=s[15];return r[0]=a*A+o*_+l*z+c*N,r[4]=a*I+o*T+l*L+c*k,r[8]=a*E+o*B+l*S+c*Z,r[12]=a*v+o*U+l*D+c*at,r[1]=u*A+d*_+p*z+m*N,r[5]=u*I+d*T+p*L+m*k,r[9]=u*E+d*B+p*S+m*Z,r[13]=u*v+d*U+p*D+m*at,r[2]=g*A+x*_+f*z+h*N,r[6]=g*I+x*T+f*L+h*k,r[10]=g*E+x*B+f*S+h*Z,r[14]=g*v+x*U+f*D+h*at,r[3]=b*A+y*_+M*z+P*N,r[7]=b*I+y*T+M*L+P*k,r[11]=b*E+y*B+M*S+P*Z,r[15]=b*v+y*U+M*D+P*at,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],u=t[2],d=t[6],p=t[10],m=t[14],g=t[3],x=t[7],f=t[11],h=t[15];return g*(+r*l*d-s*c*d-r*o*p+n*c*p+s*o*m-n*l*m)+x*(+e*l*m-e*c*p+r*a*p-s*a*m+s*c*u-r*l*u)+f*(+e*c*d-e*o*m-r*a*d+n*a*m+r*o*u-n*c*u)+h*(-s*o*u-e*l*d+e*o*p+s*a*d-n*a*p+n*l*u)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8],d=t[9],p=t[10],m=t[11],g=t[12],x=t[13],f=t[14],h=t[15],b=d*f*c-x*p*c+x*l*m-o*f*m-d*l*h+o*p*h,y=g*p*c-u*f*c-g*l*m+a*f*m+u*l*h-a*p*h,M=u*x*c-g*d*c+g*o*m-a*x*m-u*o*h+a*d*h,P=g*d*l-u*x*l-g*o*p+a*x*p+u*o*f-a*d*f,A=e*b+n*y+s*M+r*P;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let I=1/A;return t[0]=b*I,t[1]=(x*p*r-d*f*r-x*s*m+n*f*m+d*s*h-n*p*h)*I,t[2]=(o*f*r-x*l*r+x*s*c-n*f*c-o*s*h+n*l*h)*I,t[3]=(d*l*r-o*p*r-d*s*c+n*p*c+o*s*m-n*l*m)*I,t[4]=y*I,t[5]=(u*f*r-g*p*r+g*s*m-e*f*m-u*s*h+e*p*h)*I,t[6]=(g*l*r-a*f*r-g*s*c+e*f*c+a*s*h-e*l*h)*I,t[7]=(a*p*r-u*l*r+u*s*c-e*p*c-a*s*m+e*l*m)*I,t[8]=M*I,t[9]=(g*d*r-u*x*r-g*n*m+e*x*m+u*n*h-e*d*h)*I,t[10]=(a*x*r-g*o*r+g*n*c-e*x*c-a*n*h+e*o*h)*I,t[11]=(u*o*r-a*d*r-u*n*c+e*d*c+a*n*m-e*o*m)*I,t[12]=P*I,t[13]=(u*x*s-g*d*s+g*n*p-e*x*p-u*n*f+e*d*f)*I,t[14]=(g*o*s-a*x*s-g*n*l+e*x*l+a*n*f-e*o*f)*I,t[15]=(a*d*s-u*o*s+u*n*l-e*d*l-a*n*p+e*o*p)*I,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,u=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,u*o+n,u*l-s*a,0,c*l-s*o,u*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,u=a+a,d=o+o,p=r*c,m=r*u,g=r*d,x=a*u,f=a*d,h=o*d,b=l*c,y=l*u,M=l*d,P=n.x,A=n.y,I=n.z;return s[0]=(1-(x+h))*P,s[1]=(m+M)*P,s[2]=(g-y)*P,s[3]=0,s[4]=(m-M)*A,s[5]=(1-(p+h))*A,s[6]=(f+b)*A,s[7]=0,s[8]=(g+y)*I,s[9]=(f-b)*I,s[10]=(1-(p+x))*I,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=is.set(s[0],s[1],s[2]).length(),a=is.set(s[4],s[5],s[6]).length(),o=is.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],bn.copy(this);let c=1/r,u=1/a,d=1/o;return bn.elements[0]*=c,bn.elements[1]*=c,bn.elements[2]*=c,bn.elements[4]*=u,bn.elements[5]*=u,bn.elements[6]*=u,bn.elements[8]*=d,bn.elements[9]*=d,bn.elements[10]*=d,e.setFromRotationMatrix(bn),n.x=r,n.y=a,n.z=o,this}makePerspective(t,e,n,s,r,a,o=Zn){let l=this.elements,c=2*r/(e-t),u=2*r/(n-s),d=(e+t)/(e-t),p=(n+s)/(n-s),m,g;if(o===Zn)m=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===la)m=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=u,l[9]=p,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=Zn){let l=this.elements,c=1/(e-t),u=1/(n-s),d=1/(a-r),p=(e+t)*c,m=(n+s)*u,g,x;if(o===Zn)g=(a+r)*d,x=-2*d;else if(o===la)g=r*d,x=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-p,l[1]=0,l[5]=2*u,l[9]=0,l[13]=-m,l[2]=0,l[6]=0,l[10]=x,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},is=new O,bn=new Kt,Ud=new O(0,0,0),Nd=new O(1,1,1),ai=new O,Fr=new O,Ye=new O,uh=new Kt,fh=new pi,Fe=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],u=s[9],d=s[2],p=s[6],m=s[10];switch(e){case"XYZ":this._y=Math.asin(we(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,m),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(p,c),this._z=0);break;case"YXZ":this._x=Math.asin(-we(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,m),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(we(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-d,m),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-we(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(p,m),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(we(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,m));break;case"XZY":this._z=Math.asin(-we(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(p,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return uh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(uh,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return fh.setFromEuler(this),this.setFromQuaternion(fh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Fe.DEFAULT_ORDER="XYZ";var fa=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Fd=0,dh=new O,ss=new pi,Hn=new Kt,Or=new O,Zs=new O,Od=new O,Bd=new pi,ph=new O(1,0,0),mh=new O(0,1,0),gh=new O(0,0,1),xh={type:"added"},zd={type:"removed"},rs={type:"childadded",child:null},co={type:"childremoved",child:null},ve=class i extends di{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Fd++}),this.uuid=Hi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new O,e=new Fe,n=new pi,s=new O(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Kt},normalMatrix:{value:new Ht}}),this.matrix=new Kt,this.matrixWorld=new Kt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new fa,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ss.setFromAxisAngle(t,e),this.quaternion.multiply(ss),this}rotateOnWorldAxis(t,e){return ss.setFromAxisAngle(t,e),this.quaternion.premultiply(ss),this}rotateX(t){return this.rotateOnAxis(ph,t)}rotateY(t){return this.rotateOnAxis(mh,t)}rotateZ(t){return this.rotateOnAxis(gh,t)}translateOnAxis(t,e){return dh.copy(t).applyQuaternion(this.quaternion),this.position.add(dh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(ph,t)}translateY(t){return this.translateOnAxis(mh,t)}translateZ(t){return this.translateOnAxis(gh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Hn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Or.copy(t):Or.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Zs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Hn.lookAt(Zs,Or,this.up):Hn.lookAt(Or,Zs,this.up),this.quaternion.setFromRotationMatrix(Hn),s&&(Hn.extractRotation(s.matrixWorld),ss.setFromRotationMatrix(Hn),this.quaternion.premultiply(ss.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(xh),rs.child=t,this.dispatchEvent(rs),rs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(zd),co.child=t,this.dispatchEvent(co),co.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Hn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Hn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Hn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(xh),rs.child=t,this.dispatchEvent(rs),rs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Zs,t,Od),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Zs,Bd,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let d=l[c];r(t.shapes,d)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),u=a(t.images),d=a(t.shapes),p=a(t.skeletons),m=a(t.animations),g=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),d.length>0&&(n.shapes=d),p.length>0&&(n.skeletons=p),m.length>0&&(n.animations=m),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){let l=[];for(let c in o){let u=o[c];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};ve.DEFAULT_UP=new O(0,1,0);ve.DEFAULT_MATRIX_AUTO_UPDATE=!0;ve.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Sn=new O,Gn=new O,ho=new O,Wn=new O,as=new O,os=new O,_h=new O,uo=new O,fo=new O,po=new O,mo=new ne,go=new ne,xo=new ne,Pi=class i{constructor(t=new O,e=new O,n=new O){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Sn.subVectors(t,e),s.cross(Sn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Sn.subVectors(s,e),Gn.subVectors(n,e),ho.subVectors(t,e);let a=Sn.dot(Sn),o=Sn.dot(Gn),l=Sn.dot(ho),c=Gn.dot(Gn),u=Gn.dot(ho),d=a*c-o*o;if(d===0)return r.set(0,0,0),null;let p=1/d,m=(c*l-o*u)*p,g=(a*u-o*l)*p;return r.set(1-m-g,g,m)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Wn)===null?!1:Wn.x>=0&&Wn.y>=0&&Wn.x+Wn.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,Wn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Wn.x),l.addScaledVector(a,Wn.y),l.addScaledVector(o,Wn.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return mo.setScalar(0),go.setScalar(0),xo.setScalar(0),mo.fromBufferAttribute(t,e),go.fromBufferAttribute(t,n),xo.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(mo,r.x),a.addScaledVector(go,r.y),a.addScaledVector(xo,r.z),a}static isFrontFacing(t,e,n,s){return Sn.subVectors(n,e),Gn.subVectors(t,e),Sn.cross(Gn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Sn.subVectors(this.c,this.b),Gn.subVectors(this.a,this.b),Sn.cross(Gn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;as.subVectors(s,n),os.subVectors(r,n),uo.subVectors(t,n);let l=as.dot(uo),c=os.dot(uo);if(l<=0&&c<=0)return e.copy(n);fo.subVectors(t,s);let u=as.dot(fo),d=os.dot(fo);if(u>=0&&d<=u)return e.copy(s);let p=l*d-u*c;if(p<=0&&l>=0&&u<=0)return a=l/(l-u),e.copy(n).addScaledVector(as,a);po.subVectors(t,r);let m=as.dot(po),g=os.dot(po);if(g>=0&&m<=g)return e.copy(r);let x=m*c-l*g;if(x<=0&&c>=0&&g<=0)return o=c/(c-g),e.copy(n).addScaledVector(os,o);let f=u*g-m*d;if(f<=0&&d-u>=0&&m-g>=0)return _h.subVectors(r,s),o=(d-u)/(d-u+(m-g)),e.copy(s).addScaledVector(_h,o);let h=1/(f+x+p);return a=x*h,o=p*h,e.copy(n).addScaledVector(as,a).addScaledVector(os,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},_u={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},oi={h:0,s:0,l:0},Br={h:0,s:0,l:0};function _o(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Bt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ie){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Zt.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=Zt.workingColorSpace){return this.r=t,this.g=e,this.b=n,Zt.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=Zt.workingColorSpace){if(t=lc(t,1),e=we(e,0,1),n=we(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=_o(a,r,t+1/3),this.g=_o(a,r,t),this.b=_o(a,r,t-1/3)}return Zt.toWorkingColorSpace(this,s),this}setStyle(t,e=Ie){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ie){let n=_u[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Jn(t.r),this.g=Jn(t.g),this.b=Jn(t.b),this}copyLinearToSRGB(t){return this.r=_s(t.r),this.g=_s(t.g),this.b=_s(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ie){return Zt.fromWorkingColorSpace(Re.copy(this),t),Math.round(we(Re.r*255,0,255))*65536+Math.round(we(Re.g*255,0,255))*256+Math.round(we(Re.b*255,0,255))}getHexString(t=Ie){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Zt.workingColorSpace){Zt.fromWorkingColorSpace(Re.copy(this),e);let n=Re.r,s=Re.g,r=Re.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,u=(o+a)/2;if(o===a)l=0,c=0;else{let d=a-o;switch(c=u<=.5?d/(a+o):d/(2-a-o),a){case n:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-n)/d+2;break;case r:l=(n-s)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=u,t}getRGB(t,e=Zt.workingColorSpace){return Zt.fromWorkingColorSpace(Re.copy(this),e),t.r=Re.r,t.g=Re.g,t.b=Re.b,t}getStyle(t=Ie){Zt.fromWorkingColorSpace(Re.copy(this),t);let e=Re.r,n=Re.g,s=Re.b;return t!==Ie?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(oi),this.setHSL(oi.h+t,oi.s+e,oi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(oi),t.getHSL(Br);let n=nr(oi.h,Br.h,e),s=nr(oi.s,Br.s,e),r=nr(oi.l,Br.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Re=new Bt;Bt.NAMES=_u;var kd=0,Fi=class extends di{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:kd++}),this.uuid=Hi(),this.name="",this.blending=gs,this.side=fi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Lo,this.blendDst=Uo,this.blendEquation=Ii,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Bt(0,0,0),this.blendAlpha=0,this.depthFunc=ys,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=th,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ji,this.stencilZFail=ji,this.stencilZPass=ji,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==gs&&(n.blending=this.blending),this.side!==fi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Lo&&(n.blendSrc=this.blendSrc),this.blendDst!==Uo&&(n.blendDst=this.blendDst),this.blendEquation!==Ii&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==ys&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==th&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ji&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ji&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ji&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},ke=class extends Fi{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new Bt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Fe,this.combine=su,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var _e=new O,zr=new ft,$e=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=eh,this.updateRanges=[],this.gpuType=Dn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)zr.fromBufferAttribute(this,e),zr.applyMatrix3(t),this.setXY(e,zr.x,zr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)_e.fromBufferAttribute(this,e),_e.applyMatrix3(t),this.setXYZ(e,_e.x,_e.y,_e.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)_e.fromBufferAttribute(this,e),_e.applyMatrix4(t),this.setXYZ(e,_e.x,_e.y,_e.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)_e.fromBufferAttribute(this,e),_e.applyNormalMatrix(t),this.setXYZ(e,_e.x,_e.y,_e.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)_e.fromBufferAttribute(this,e),_e.transformDirection(t),this.setXYZ(e,_e.x,_e.y,_e.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=ds(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Ue(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=ds(e,this.array)),e}setX(t,e){return this.normalized&&(e=Ue(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=ds(e,this.array)),e}setY(t,e){return this.normalized&&(e=Ue(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=ds(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Ue(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=ds(e,this.array)),e}setW(t,e){return this.normalized&&(e=Ue(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Ue(e,this.array),n=Ue(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=Ue(e,this.array),n=Ue(n,this.array),s=Ue(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=Ue(e,this.array),n=Ue(n,this.array),s=Ue(s,this.array),r=Ue(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==eh&&(t.usage=this.usage),t}};var da=class extends $e{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var pa=class extends $e{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var ae=class extends $e{constructor(t,e,n){super(new Float32Array(t),e,n)}},Vd=0,on=new Kt,vo=new ve,ls=new O,Ze=new ge,Js=new ge,Se=new O,Ke=class i extends di{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Vd++}),this.uuid=Hi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(xu(t)?pa:da)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Ht().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return on.makeRotationFromQuaternion(t),this.applyMatrix4(on),this}rotateX(t){return on.makeRotationX(t),this.applyMatrix4(on),this}rotateY(t){return on.makeRotationY(t),this.applyMatrix4(on),this}rotateZ(t){return on.makeRotationZ(t),this.applyMatrix4(on),this}translate(t,e,n){return on.makeTranslation(t,e,n),this.applyMatrix4(on),this}scale(t,e,n){return on.makeScale(t,e,n),this.applyMatrix4(on),this}lookAt(t){return vo.lookAt(t),vo.updateMatrix(),this.applyMatrix4(vo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ls).negate(),this.translate(ls.x,ls.y,ls.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ae(n,3))}else{for(let n=0,s=e.count;n<s;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ge);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new O(-1/0,-1/0,-1/0),new O(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Ze.setFromBufferAttribute(r),this.morphTargetsRelative?(Se.addVectors(this.boundingBox.min,Ze.min),this.boundingBox.expandByPoint(Se),Se.addVectors(this.boundingBox.max,Ze.max),this.boundingBox.expandByPoint(Se)):(this.boundingBox.expandByPoint(Ze.min),this.boundingBox.expandByPoint(Ze.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ni);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new O,1/0);return}if(t){let n=this.boundingSphere.center;if(Ze.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Js.setFromBufferAttribute(o),this.morphTargetsRelative?(Se.addVectors(Ze.min,Js.min),Ze.expandByPoint(Se),Se.addVectors(Ze.max,Js.max),Ze.expandByPoint(Se)):(Ze.expandByPoint(Js.min),Ze.expandByPoint(Js.max))}Ze.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)Se.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Se));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)Se.fromBufferAttribute(o,c),l&&(ls.fromBufferAttribute(t,c),Se.add(ls)),s=Math.max(s,n.distanceToSquared(Se))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new $e(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let E=0;E<n.count;E++)o[E]=new O,l[E]=new O;let c=new O,u=new O,d=new O,p=new ft,m=new ft,g=new ft,x=new O,f=new O;function h(E,v,_){c.fromBufferAttribute(n,E),u.fromBufferAttribute(n,v),d.fromBufferAttribute(n,_),p.fromBufferAttribute(r,E),m.fromBufferAttribute(r,v),g.fromBufferAttribute(r,_),u.sub(c),d.sub(c),m.sub(p),g.sub(p);let T=1/(m.x*g.y-g.x*m.y);isFinite(T)&&(x.copy(u).multiplyScalar(g.y).addScaledVector(d,-m.y).multiplyScalar(T),f.copy(d).multiplyScalar(m.x).addScaledVector(u,-g.x).multiplyScalar(T),o[E].add(x),o[v].add(x),o[_].add(x),l[E].add(f),l[v].add(f),l[_].add(f))}let b=this.groups;b.length===0&&(b=[{start:0,count:t.count}]);for(let E=0,v=b.length;E<v;++E){let _=b[E],T=_.start,B=_.count;for(let U=T,z=T+B;U<z;U+=3)h(t.getX(U+0),t.getX(U+1),t.getX(U+2))}let y=new O,M=new O,P=new O,A=new O;function I(E){P.fromBufferAttribute(s,E),A.copy(P);let v=o[E];y.copy(v),y.sub(P.multiplyScalar(P.dot(v))).normalize(),M.crossVectors(A,v);let T=M.dot(l[E])<0?-1:1;a.setXYZW(E,y.x,y.y,y.z,T)}for(let E=0,v=b.length;E<v;++E){let _=b[E],T=_.start,B=_.count;for(let U=T,z=T+B;U<z;U+=3)I(t.getX(U+0)),I(t.getX(U+1)),I(t.getX(U+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new $e(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let p=0,m=n.count;p<m;p++)n.setXYZ(p,0,0,0);let s=new O,r=new O,a=new O,o=new O,l=new O,c=new O,u=new O,d=new O;if(t)for(let p=0,m=t.count;p<m;p+=3){let g=t.getX(p+0),x=t.getX(p+1),f=t.getX(p+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,x),a.fromBufferAttribute(e,f),u.subVectors(a,r),d.subVectors(s,r),u.cross(d),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,f),o.add(u),l.add(u),c.add(u),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(f,c.x,c.y,c.z)}else for(let p=0,m=e.count;p<m;p+=3)s.fromBufferAttribute(e,p+0),r.fromBufferAttribute(e,p+1),a.fromBufferAttribute(e,p+2),u.subVectors(a,r),d.subVectors(s,r),u.cross(d),n.setXYZ(p+0,u.x,u.y,u.z),n.setXYZ(p+1,u.x,u.y,u.z),n.setXYZ(p+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Se.fromBufferAttribute(t,e),Se.normalize(),t.setXYZ(e,Se.x,Se.y,Se.z)}toNonIndexed(){function t(o,l){let c=o.array,u=o.itemSize,d=o.normalized,p=new c.constructor(l.length*u),m=0,g=0;for(let x=0,f=l.length;x<f;x++){o.isInterleavedBufferAttribute?m=l[x]*o.data.stride+o.offset:m=l[x]*u;for(let h=0;h<u;h++)p[g++]=c[m++]}return new $e(p,u,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let u=0,d=c.length;u<d;u++){let p=c[u],m=t(p,n);l.push(m)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let d=0,p=c.length;d<p;d++){let m=c[d];u.push(m.toJSON(t.data))}u.length>0&&(s[l]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let s=t.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(e))}let r=t.morphAttributes;for(let c in r){let u=[],d=r[c];for(let p=0,m=d.length;p<m;p++)u.push(d[p].clone(e));this.morphAttributes[c]=u}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,u=a.length;c<u;c++){let d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},vh=new Kt,Ti=new Ml,kr=new Ni,yh=new O,Vr=new O,Hr=new O,Gr=new O,yo=new O,Wr=new O,Mh=new O,Xr=new O,Xt=class extends ve{constructor(t=new Ke,e=new ke){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){Wr.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let u=o[l],d=r[l];u!==0&&(yo.fromBufferAttribute(d,t),a?Wr.addScaledVector(yo,u):Wr.addScaledVector(yo.sub(e),u))}e.add(Wr)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),kr.copy(n.boundingSphere),kr.applyMatrix4(r),Ti.copy(t.ray).recast(t.near),!(kr.containsPoint(Ti.origin)===!1&&(Ti.intersectSphere(kr,yh)===null||Ti.origin.distanceToSquared(yh)>(t.far-t.near)**2))&&(vh.copy(r).invert(),Ti.copy(t.ray).applyMatrix4(vh),!(n.boundingBox!==null&&Ti.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Ti)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,d=r.attributes.normal,p=r.groups,m=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,x=p.length;g<x;g++){let f=p[g],h=a[f.materialIndex],b=Math.max(f.start,m.start),y=Math.min(o.count,Math.min(f.start+f.count,m.start+m.count));for(let M=b,P=y;M<P;M+=3){let A=o.getX(M),I=o.getX(M+1),E=o.getX(M+2);s=qr(this,h,t,n,c,u,d,A,I,E),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=f.materialIndex,e.push(s))}}else{let g=Math.max(0,m.start),x=Math.min(o.count,m.start+m.count);for(let f=g,h=x;f<h;f+=3){let b=o.getX(f),y=o.getX(f+1),M=o.getX(f+2);s=qr(this,a,t,n,c,u,d,b,y,M),s&&(s.faceIndex=Math.floor(f/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,x=p.length;g<x;g++){let f=p[g],h=a[f.materialIndex],b=Math.max(f.start,m.start),y=Math.min(l.count,Math.min(f.start+f.count,m.start+m.count));for(let M=b,P=y;M<P;M+=3){let A=M,I=M+1,E=M+2;s=qr(this,h,t,n,c,u,d,A,I,E),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=f.materialIndex,e.push(s))}}else{let g=Math.max(0,m.start),x=Math.min(l.count,m.start+m.count);for(let f=g,h=x;f<h;f+=3){let b=f,y=f+1,M=f+2;s=qr(this,a,t,n,c,u,d,b,y,M),s&&(s.faceIndex=Math.floor(f/3),e.push(s))}}}};function Hd(i,t,e,n,s,r,a,o){let l;if(t.side===pe?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===fi,o),l===null)return null;Xr.copy(o),Xr.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Xr);return c<e.near||c>e.far?null:{distance:c,point:Xr.clone(),object:i}}function qr(i,t,e,n,s,r,a,o,l,c){i.getVertexPosition(o,Vr),i.getVertexPosition(l,Hr),i.getVertexPosition(c,Gr);let u=Hd(i,t,e,n,Vr,Hr,Gr,Mh);if(u){let d=new O;Pi.getBarycoord(Mh,Vr,Hr,Gr,d),s&&(u.uv=Pi.getInterpolatedAttribute(s,o,l,c,d,new ft)),r&&(u.uv1=Pi.getInterpolatedAttribute(r,o,l,c,d,new ft)),a&&(u.normal=Pi.getInterpolatedAttribute(a,o,l,c,d,new O),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let p={a:o,b:l,c,normal:new O,materialIndex:0};Pi.getNormal(Vr,Hr,Gr,p.normal),u.face=p,u.barycoord=d}return u}var Ee=class i extends Ke{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],u=[],d=[],p=0,m=0;g("z","y","x",-1,-1,n,e,t,a,r,0),g("z","y","x",1,-1,n,e,-t,a,r,1),g("x","z","y",1,1,t,n,e,s,a,2),g("x","z","y",1,-1,t,n,-e,s,a,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new ae(c,3)),this.setAttribute("normal",new ae(u,3)),this.setAttribute("uv",new ae(d,2));function g(x,f,h,b,y,M,P,A,I,E,v){let _=M/I,T=P/E,B=M/2,U=P/2,z=A/2,L=I+1,S=E+1,D=0,N=0,k=new O;for(let Z=0;Z<S;Z++){let at=Z*T-U;for(let wt=0;wt<L;wt++){let Lt=wt*_-B;k[x]=Lt*b,k[f]=at*y,k[h]=z,c.push(k.x,k.y,k.z),k[x]=0,k[f]=0,k[h]=A>0?1:-1,u.push(k.x,k.y,k.z),d.push(wt/I),d.push(1-Z/E),D+=1}}for(let Z=0;Z<E;Z++)for(let at=0;at<I;at++){let wt=p+at+L*Z,Lt=p+at+L*(Z+1),Y=p+(at+1)+L*(Z+1),nt=p+(at+1)+L*Z;l.push(wt,Lt,nt),l.push(Lt,Y,nt),N+=6}o.addGroup(m,N,v),m+=N,p+=D}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Es(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function Ne(i){let t={};for(let e=0;e<i.length;e++){let n=Es(i[e]);for(let s in n)t[s]=n[s]}return t}function Gd(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function vu(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Zt.workingColorSpace}var Wd={clone:Es,merge:Ne},Xd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,qd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,cn=class extends Fi{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Xd,this.fragmentShader=qd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Es(t.uniforms),this.uniformsGroups=Gd(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},As=class extends ve{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Kt,this.projectionMatrix=new Kt,this.projectionMatrixInverse=new Kt,this.coordinateSystem=Zn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},li=new O,bh=new ft,Sh=new ft,Te=class extends As{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Ts*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(er*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ts*2*Math.atan(Math.tan(er*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){li.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(li.x,li.y).multiplyScalar(-t/li.z),li.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(li.x,li.y).multiplyScalar(-t/li.z)}getViewSize(t,e){return this.getViewBounds(t,bh,Sh),e.subVectors(Sh,bh)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(er*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},cs=-90,hs=1,bl=class extends ve{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Te(cs,hs,t,e);s.layers=this.layers,this.add(s);let r=new Te(cs,hs,t,e);r.layers=this.layers,this.add(r);let a=new Te(cs,hs,t,e);a.layers=this.layers,this.add(a);let o=new Te(cs,hs,t,e);o.layers=this.layers,this.add(o);let l=new Te(cs,hs,t,e);l.layers=this.layers,this.add(l);let c=new Te(cs,hs,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===Zn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===la)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,u]=this.children,d=t.getRenderTarget(),p=t.getActiveCubeFace(),m=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,a),t.setRenderTarget(n,2,s),t.render(e,o),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=x,t.setRenderTarget(n,5,s),t.render(e,u),t.setRenderTarget(d,p,m),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},ma=class extends ze{constructor(t,e,n,s,r,a,o,l,c,u){t=t!==void 0?t:[],e=e!==void 0?e:Ms,super(t,e,n,s,r,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Sl=class extends En{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new ma(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:ln}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ee(5,5,5),r=new cn({name:"CubemapFromEquirect",uniforms:Es(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:pe,blending:hi});r.uniforms.tEquirect.value=e;let a=new Xt(s,r),o=e.minFilter;return e.minFilter===Yn&&(e.minFilter=ln),new bl(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,n,s){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},Mo=new O,Yd=new O,Zd=new Ht,qn=class{constructor(t=new O(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Mo.subVectors(n,e).cross(Yd.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(Mo),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Zd.getNormalMatrix(t),s=this.coplanarPoint(Mo).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Ei=new Ni,Yr=new O,cr=class{constructor(t=new qn,e=new qn,n=new qn,s=new qn,r=new qn,a=new qn){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Zn){let n=this.planes,s=t.elements,r=s[0],a=s[1],o=s[2],l=s[3],c=s[4],u=s[5],d=s[6],p=s[7],m=s[8],g=s[9],x=s[10],f=s[11],h=s[12],b=s[13],y=s[14],M=s[15];if(n[0].setComponents(l-r,p-c,f-m,M-h).normalize(),n[1].setComponents(l+r,p+c,f+m,M+h).normalize(),n[2].setComponents(l+a,p+u,f+g,M+b).normalize(),n[3].setComponents(l-a,p-u,f-g,M-b).normalize(),n[4].setComponents(l-o,p-d,f-x,M-y).normalize(),e===Zn)n[5].setComponents(l+o,p+d,f+x,M+y).normalize();else if(e===la)n[5].setComponents(o,d,x,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ei.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ei.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ei)}intersectsSprite(t){return Ei.center.set(0,0,0),Ei.radius=.7071067811865476,Ei.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ei)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Yr.x=s.normal.x>0?t.max.x:t.min.x,Yr.y=s.normal.y>0?t.max.y:t.min.y,Yr.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Yr)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function yu(){let i=null,t=!1,e=null,n=null;function s(r,a){e(r,a),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Jd(i){let t=new WeakMap;function e(o,l){let c=o.array,u=o.usage,d=c.byteLength,p=i.createBuffer();i.bindBuffer(l,p),i.bufferData(l,c,u),o.onUploadCallback();let m;if(c instanceof Float32Array)m=i.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?m=i.HALF_FLOAT:m=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)m=i.SHORT;else if(c instanceof Uint32Array)m=i.UNSIGNED_INT;else if(c instanceof Int32Array)m=i.INT;else if(c instanceof Int8Array)m=i.BYTE;else if(c instanceof Uint8Array)m=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)m=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:p,type:m,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:d}}function n(o,l,c){let u=l.array,d=l.updateRanges;if(i.bindBuffer(c,o),d.length===0)i.bufferSubData(c,0,u);else{d.sort((m,g)=>m.start-g.start);let p=0;for(let m=1;m<d.length;m++){let g=d[p],x=d[m];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++p,d[p]=x)}d.length=p+1;for(let m=0,g=d.length;m<g;m++){let x=d[m];i.bufferSubData(c,x.start*u.BYTES_PER_ELEMENT,u,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(i.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let u=t.get(o);(!u||u.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var hn=class i extends Ke{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,u=l+1,d=t/o,p=e/l,m=[],g=[],x=[],f=[];for(let h=0;h<u;h++){let b=h*p-a;for(let y=0;y<c;y++){let M=y*d-r;g.push(M,-b,0),x.push(0,0,1),f.push(y/o),f.push(1-h/l)}}for(let h=0;h<l;h++)for(let b=0;b<o;b++){let y=b+c*h,M=b+c*(h+1),P=b+1+c*(h+1),A=b+1+c*h;m.push(y,M,A),m.push(M,P,A)}this.setIndex(m),this.setAttribute("position",new ae(g,3)),this.setAttribute("normal",new ae(x,3)),this.setAttribute("uv",new ae(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},$d=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Kd=`#ifdef USE_ALPHAHASH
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
#endif`,jd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Qd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,tp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,ep=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,np=`#ifdef USE_AOMAP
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
#endif`,ip=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,sp=`#ifdef USE_BATCHING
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
#endif`,rp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,ap=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,op=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,lp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,cp=`#ifdef USE_IRIDESCENCE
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
#endif`,hp=`#ifdef USE_BUMPMAP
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
#endif`,up=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,fp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,dp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,pp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,mp=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,gp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,xp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,_p=`#if defined( USE_COLOR_ALPHA )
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
#endif`,vp=`#define PI 3.141592653589793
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
} // validated`,yp=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Mp=`vec3 transformedNormal = objectNormal;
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
#endif`,bp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Sp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,wp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Tp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Ep="gl_FragColor = linearToOutputTexel( gl_FragColor );",Ap=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Cp=`#ifdef USE_ENVMAP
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
#endif`,Rp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Ip=`#ifdef USE_ENVMAP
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
#endif`,Pp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Dp=`#ifdef USE_ENVMAP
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
#endif`,Lp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Up=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Np=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Fp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Op=`#ifdef USE_GRADIENTMAP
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
}`,Bp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,zp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,kp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Vp=`uniform bool receiveShadow;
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
#endif`,Hp=`#ifdef USE_ENVMAP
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
#endif`,Gp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Wp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Xp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,qp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Yp=`PhysicalMaterial material;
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
#endif`,Zp=`struct PhysicalMaterial {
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
}`,Jp=`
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
#endif`,$p=`#if defined( RE_IndirectDiffuse )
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
#endif`,Kp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,jp=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Qp=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,tm=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,em=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,nm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,im=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,sm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,rm=`#if defined( USE_POINTS_UV )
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
#endif`,am=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,om=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,lm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,cm=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,hm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,um=`#ifdef USE_MORPHTARGETS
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
#endif`,fm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,dm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,pm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,mm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,gm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,xm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,_m=`#ifdef USE_NORMALMAP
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
#endif`,vm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,ym=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Mm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,bm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Sm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,wm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Tm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Em=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Am=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Cm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Rm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Im=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Pm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Dm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Lm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Um=`float getShadowMask() {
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
}`,Nm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Fm=`#ifdef USE_SKINNING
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
#endif`,Om=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Bm=`#ifdef USE_SKINNING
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
#endif`,zm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,km=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Vm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Hm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Gm=`#ifdef USE_TRANSMISSION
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
#endif`,Wm=`#ifdef USE_TRANSMISSION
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
#endif`,Xm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,qm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ym=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Zm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Jm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,$m=`uniform sampler2D t2D;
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
}`,Km=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,jm=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Qm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,t0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,e0=`#include <common>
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
}`,n0=`#if DEPTH_PACKING == 3200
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
}`,i0=`#define DISTANCE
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
}`,s0=`#define DISTANCE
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
}`,r0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,a0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,o0=`uniform float scale;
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
}`,l0=`uniform vec3 diffuse;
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
}`,c0=`#include <common>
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
}`,h0=`uniform vec3 diffuse;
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
}`,u0=`#define LAMBERT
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
}`,f0=`#define LAMBERT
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
}`,d0=`#define MATCAP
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
}`,p0=`#define MATCAP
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
}`,m0=`#define NORMAL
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
}`,g0=`#define NORMAL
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
}`,x0=`#define PHONG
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
}`,_0=`#define PHONG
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
}`,v0=`#define STANDARD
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
}`,y0=`#define STANDARD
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
}`,M0=`#define TOON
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
}`,b0=`#define TOON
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
}`,S0=`uniform float size;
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
}`,w0=`uniform vec3 diffuse;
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
}`,T0=`#include <common>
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
}`,E0=`uniform vec3 color;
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
}`,A0=`uniform float rotation;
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
}`,C0=`uniform vec3 diffuse;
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
}`,Wt={alphahash_fragment:$d,alphahash_pars_fragment:Kd,alphamap_fragment:jd,alphamap_pars_fragment:Qd,alphatest_fragment:tp,alphatest_pars_fragment:ep,aomap_fragment:np,aomap_pars_fragment:ip,batching_pars_vertex:sp,batching_vertex:rp,begin_vertex:ap,beginnormal_vertex:op,bsdfs:lp,iridescence_fragment:cp,bumpmap_pars_fragment:hp,clipping_planes_fragment:up,clipping_planes_pars_fragment:fp,clipping_planes_pars_vertex:dp,clipping_planes_vertex:pp,color_fragment:mp,color_pars_fragment:gp,color_pars_vertex:xp,color_vertex:_p,common:vp,cube_uv_reflection_fragment:yp,defaultnormal_vertex:Mp,displacementmap_pars_vertex:bp,displacementmap_vertex:Sp,emissivemap_fragment:wp,emissivemap_pars_fragment:Tp,colorspace_fragment:Ep,colorspace_pars_fragment:Ap,envmap_fragment:Cp,envmap_common_pars_fragment:Rp,envmap_pars_fragment:Ip,envmap_pars_vertex:Pp,envmap_physical_pars_fragment:Hp,envmap_vertex:Dp,fog_vertex:Lp,fog_pars_vertex:Up,fog_fragment:Np,fog_pars_fragment:Fp,gradientmap_pars_fragment:Op,lightmap_pars_fragment:Bp,lights_lambert_fragment:zp,lights_lambert_pars_fragment:kp,lights_pars_begin:Vp,lights_toon_fragment:Gp,lights_toon_pars_fragment:Wp,lights_phong_fragment:Xp,lights_phong_pars_fragment:qp,lights_physical_fragment:Yp,lights_physical_pars_fragment:Zp,lights_fragment_begin:Jp,lights_fragment_maps:$p,lights_fragment_end:Kp,logdepthbuf_fragment:jp,logdepthbuf_pars_fragment:Qp,logdepthbuf_pars_vertex:tm,logdepthbuf_vertex:em,map_fragment:nm,map_pars_fragment:im,map_particle_fragment:sm,map_particle_pars_fragment:rm,metalnessmap_fragment:am,metalnessmap_pars_fragment:om,morphinstance_vertex:lm,morphcolor_vertex:cm,morphnormal_vertex:hm,morphtarget_pars_vertex:um,morphtarget_vertex:fm,normal_fragment_begin:dm,normal_fragment_maps:pm,normal_pars_fragment:mm,normal_pars_vertex:gm,normal_vertex:xm,normalmap_pars_fragment:_m,clearcoat_normal_fragment_begin:vm,clearcoat_normal_fragment_maps:ym,clearcoat_pars_fragment:Mm,iridescence_pars_fragment:bm,opaque_fragment:Sm,packing:wm,premultiplied_alpha_fragment:Tm,project_vertex:Em,dithering_fragment:Am,dithering_pars_fragment:Cm,roughnessmap_fragment:Rm,roughnessmap_pars_fragment:Im,shadowmap_pars_fragment:Pm,shadowmap_pars_vertex:Dm,shadowmap_vertex:Lm,shadowmask_pars_fragment:Um,skinbase_vertex:Nm,skinning_pars_vertex:Fm,skinning_vertex:Om,skinnormal_vertex:Bm,specularmap_fragment:zm,specularmap_pars_fragment:km,tonemapping_fragment:Vm,tonemapping_pars_fragment:Hm,transmission_fragment:Gm,transmission_pars_fragment:Wm,uv_pars_fragment:Xm,uv_pars_vertex:qm,uv_vertex:Ym,worldpos_vertex:Zm,background_vert:Jm,background_frag:$m,backgroundCube_vert:Km,backgroundCube_frag:jm,cube_vert:Qm,cube_frag:t0,depth_vert:e0,depth_frag:n0,distanceRGBA_vert:i0,distanceRGBA_frag:s0,equirect_vert:r0,equirect_frag:a0,linedashed_vert:o0,linedashed_frag:l0,meshbasic_vert:c0,meshbasic_frag:h0,meshlambert_vert:u0,meshlambert_frag:f0,meshmatcap_vert:d0,meshmatcap_frag:p0,meshnormal_vert:m0,meshnormal_frag:g0,meshphong_vert:x0,meshphong_frag:_0,meshphysical_vert:v0,meshphysical_frag:y0,meshtoon_vert:M0,meshtoon_frag:b0,points_vert:S0,points_frag:w0,shadow_vert:T0,shadow_frag:E0,sprite_vert:A0,sprite_frag:C0},pt={common:{diffuse:{value:new Bt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ht},alphaMap:{value:null},alphaMapTransform:{value:new Ht},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ht}},envmap:{envMap:{value:null},envMapRotation:{value:new Ht},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ht}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ht}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ht},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ht},normalScale:{value:new ft(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ht},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ht}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ht}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ht}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Bt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Bt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ht},alphaTest:{value:0},uvTransform:{value:new Ht}},sprite:{diffuse:{value:new Bt(16777215)},opacity:{value:1},center:{value:new ft(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ht},alphaMap:{value:null},alphaMapTransform:{value:new Ht},alphaTest:{value:0}}},Pn={basic:{uniforms:Ne([pt.common,pt.specularmap,pt.envmap,pt.aomap,pt.lightmap,pt.fog]),vertexShader:Wt.meshbasic_vert,fragmentShader:Wt.meshbasic_frag},lambert:{uniforms:Ne([pt.common,pt.specularmap,pt.envmap,pt.aomap,pt.lightmap,pt.emissivemap,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.fog,pt.lights,{emissive:{value:new Bt(0)}}]),vertexShader:Wt.meshlambert_vert,fragmentShader:Wt.meshlambert_frag},phong:{uniforms:Ne([pt.common,pt.specularmap,pt.envmap,pt.aomap,pt.lightmap,pt.emissivemap,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.fog,pt.lights,{emissive:{value:new Bt(0)},specular:{value:new Bt(1118481)},shininess:{value:30}}]),vertexShader:Wt.meshphong_vert,fragmentShader:Wt.meshphong_frag},standard:{uniforms:Ne([pt.common,pt.envmap,pt.aomap,pt.lightmap,pt.emissivemap,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.roughnessmap,pt.metalnessmap,pt.fog,pt.lights,{emissive:{value:new Bt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Wt.meshphysical_vert,fragmentShader:Wt.meshphysical_frag},toon:{uniforms:Ne([pt.common,pt.aomap,pt.lightmap,pt.emissivemap,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.gradientmap,pt.fog,pt.lights,{emissive:{value:new Bt(0)}}]),vertexShader:Wt.meshtoon_vert,fragmentShader:Wt.meshtoon_frag},matcap:{uniforms:Ne([pt.common,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.fog,{matcap:{value:null}}]),vertexShader:Wt.meshmatcap_vert,fragmentShader:Wt.meshmatcap_frag},points:{uniforms:Ne([pt.points,pt.fog]),vertexShader:Wt.points_vert,fragmentShader:Wt.points_frag},dashed:{uniforms:Ne([pt.common,pt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Wt.linedashed_vert,fragmentShader:Wt.linedashed_frag},depth:{uniforms:Ne([pt.common,pt.displacementmap]),vertexShader:Wt.depth_vert,fragmentShader:Wt.depth_frag},normal:{uniforms:Ne([pt.common,pt.bumpmap,pt.normalmap,pt.displacementmap,{opacity:{value:1}}]),vertexShader:Wt.meshnormal_vert,fragmentShader:Wt.meshnormal_frag},sprite:{uniforms:Ne([pt.sprite,pt.fog]),vertexShader:Wt.sprite_vert,fragmentShader:Wt.sprite_frag},background:{uniforms:{uvTransform:{value:new Ht},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Wt.background_vert,fragmentShader:Wt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ht}},vertexShader:Wt.backgroundCube_vert,fragmentShader:Wt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Wt.cube_vert,fragmentShader:Wt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Wt.equirect_vert,fragmentShader:Wt.equirect_frag},distanceRGBA:{uniforms:Ne([pt.common,pt.displacementmap,{referencePosition:{value:new O},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Wt.distanceRGBA_vert,fragmentShader:Wt.distanceRGBA_frag},shadow:{uniforms:Ne([pt.lights,pt.fog,{color:{value:new Bt(0)},opacity:{value:1}}]),vertexShader:Wt.shadow_vert,fragmentShader:Wt.shadow_frag}};Pn.physical={uniforms:Ne([Pn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ht},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ht},clearcoatNormalScale:{value:new ft(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ht},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ht},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ht},sheen:{value:0},sheenColor:{value:new Bt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ht},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ht},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ht},transmissionSamplerSize:{value:new ft},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ht},attenuationDistance:{value:0},attenuationColor:{value:new Bt(0)},specularColor:{value:new Bt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ht},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ht},anisotropyVector:{value:new ft},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ht}}]),vertexShader:Wt.meshphysical_vert,fragmentShader:Wt.meshphysical_frag};var Zr={r:0,b:0,g:0},Ai=new Fe,R0=new Kt;function I0(i,t,e,n,s,r,a){let o=new Bt(0),l=r===!0?0:1,c,u,d=null,p=0,m=null;function g(b){let y=b.isScene===!0?b.background:null;return y&&y.isTexture&&(y=(b.backgroundBlurriness>0?e:t).get(y)),y}function x(b){let y=!1,M=g(b);M===null?h(o,l):M&&M.isColor&&(h(M,1),y=!0);let P=i.xr.getEnvironmentBlendMode();P==="additive"?n.buffers.color.setClear(0,0,0,1,a):P==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||y)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function f(b,y){let M=g(y);M&&(M.isCubeTexture||M.mapping===Ua)?(u===void 0&&(u=new Xt(new Ee(1,1,1),new cn({name:"BackgroundCubeMaterial",uniforms:Es(Pn.backgroundCube.uniforms),vertexShader:Pn.backgroundCube.vertexShader,fragmentShader:Pn.backgroundCube.fragmentShader,side:pe,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(P,A,I){this.matrixWorld.copyPosition(I.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),Ai.copy(y.backgroundRotation),Ai.x*=-1,Ai.y*=-1,Ai.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(Ai.y*=-1,Ai.z*=-1),u.material.uniforms.envMap.value=M,u.material.uniforms.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(R0.makeRotationFromEuler(Ai)),u.material.toneMapped=Zt.getTransfer(M.colorSpace)!==ee,(d!==M||p!==M.version||m!==i.toneMapping)&&(u.material.needsUpdate=!0,d=M,p=M.version,m=i.toneMapping),u.layers.enableAll(),b.unshift(u,u.geometry,u.material,0,0,null)):M&&M.isTexture&&(c===void 0&&(c=new Xt(new hn(2,2),new cn({name:"BackgroundMaterial",uniforms:Es(Pn.background.uniforms),vertexShader:Pn.background.vertexShader,fragmentShader:Pn.background.fragmentShader,side:fi,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=M,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.toneMapped=Zt.getTransfer(M.colorSpace)!==ee,M.matrixAutoUpdate===!0&&M.updateMatrix(),c.material.uniforms.uvTransform.value.copy(M.matrix),(d!==M||p!==M.version||m!==i.toneMapping)&&(c.material.needsUpdate=!0,d=M,p=M.version,m=i.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null))}function h(b,y){b.getRGB(Zr,vu(i)),n.buffers.color.setClear(Zr.r,Zr.g,Zr.b,y,a)}return{getClearColor:function(){return o},setClearColor:function(b,y=1){o.set(b),l=y,h(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(b){l=b,h(o,l)},render:x,addToRenderList:f}}function P0(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=p(null),r=s,a=!1;function o(_,T,B,U,z){let L=!1,S=d(U,B,T);r!==S&&(r=S,c(r.object)),L=m(_,U,B,z),L&&g(_,U,B,z),z!==null&&t.update(z,i.ELEMENT_ARRAY_BUFFER),(L||a)&&(a=!1,M(_,T,B,U),z!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(z).buffer))}function l(){return i.createVertexArray()}function c(_){return i.bindVertexArray(_)}function u(_){return i.deleteVertexArray(_)}function d(_,T,B){let U=B.wireframe===!0,z=n[_.id];z===void 0&&(z={},n[_.id]=z);let L=z[T.id];L===void 0&&(L={},z[T.id]=L);let S=L[U];return S===void 0&&(S=p(l()),L[U]=S),S}function p(_){let T=[],B=[],U=[];for(let z=0;z<e;z++)T[z]=0,B[z]=0,U[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:T,enabledAttributes:B,attributeDivisors:U,object:_,attributes:{},index:null}}function m(_,T,B,U){let z=r.attributes,L=T.attributes,S=0,D=B.getAttributes();for(let N in D)if(D[N].location>=0){let Z=z[N],at=L[N];if(at===void 0&&(N==="instanceMatrix"&&_.instanceMatrix&&(at=_.instanceMatrix),N==="instanceColor"&&_.instanceColor&&(at=_.instanceColor)),Z===void 0||Z.attribute!==at||at&&Z.data!==at.data)return!0;S++}return r.attributesNum!==S||r.index!==U}function g(_,T,B,U){let z={},L=T.attributes,S=0,D=B.getAttributes();for(let N in D)if(D[N].location>=0){let Z=L[N];Z===void 0&&(N==="instanceMatrix"&&_.instanceMatrix&&(Z=_.instanceMatrix),N==="instanceColor"&&_.instanceColor&&(Z=_.instanceColor));let at={};at.attribute=Z,Z&&Z.data&&(at.data=Z.data),z[N]=at,S++}r.attributes=z,r.attributesNum=S,r.index=U}function x(){let _=r.newAttributes;for(let T=0,B=_.length;T<B;T++)_[T]=0}function f(_){h(_,0)}function h(_,T){let B=r.newAttributes,U=r.enabledAttributes,z=r.attributeDivisors;B[_]=1,U[_]===0&&(i.enableVertexAttribArray(_),U[_]=1),z[_]!==T&&(i.vertexAttribDivisor(_,T),z[_]=T)}function b(){let _=r.newAttributes,T=r.enabledAttributes;for(let B=0,U=T.length;B<U;B++)T[B]!==_[B]&&(i.disableVertexAttribArray(B),T[B]=0)}function y(_,T,B,U,z,L,S){S===!0?i.vertexAttribIPointer(_,T,B,z,L):i.vertexAttribPointer(_,T,B,U,z,L)}function M(_,T,B,U){x();let z=U.attributes,L=B.getAttributes(),S=T.defaultAttributeValues;for(let D in L){let N=L[D];if(N.location>=0){let k=z[D];if(k===void 0&&(D==="instanceMatrix"&&_.instanceMatrix&&(k=_.instanceMatrix),D==="instanceColor"&&_.instanceColor&&(k=_.instanceColor)),k!==void 0){let Z=k.normalized,at=k.itemSize,wt=t.get(k);if(wt===void 0)continue;let Lt=wt.buffer,Y=wt.type,nt=wt.bytesPerElement,mt=Y===i.INT||Y===i.UNSIGNED_INT||k.gpuType===nc;if(k.isInterleavedBufferAttribute){let st=k.data,vt=st.stride,Ut=k.offset;if(st.isInstancedInterleavedBuffer){for(let Ct=0;Ct<N.locationSize;Ct++)h(N.location+Ct,st.meshPerAttribute);_.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=st.meshPerAttribute*st.count)}else for(let Ct=0;Ct<N.locationSize;Ct++)f(N.location+Ct);i.bindBuffer(i.ARRAY_BUFFER,Lt);for(let Ct=0;Ct<N.locationSize;Ct++)y(N.location+Ct,at/N.locationSize,Y,Z,vt*nt,(Ut+at/N.locationSize*Ct)*nt,mt)}else{if(k.isInstancedBufferAttribute){for(let st=0;st<N.locationSize;st++)h(N.location+st,k.meshPerAttribute);_.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=k.meshPerAttribute*k.count)}else for(let st=0;st<N.locationSize;st++)f(N.location+st);i.bindBuffer(i.ARRAY_BUFFER,Lt);for(let st=0;st<N.locationSize;st++)y(N.location+st,at/N.locationSize,Y,Z,at*nt,at/N.locationSize*st*nt,mt)}}else if(S!==void 0){let Z=S[D];if(Z!==void 0)switch(Z.length){case 2:i.vertexAttrib2fv(N.location,Z);break;case 3:i.vertexAttrib3fv(N.location,Z);break;case 4:i.vertexAttrib4fv(N.location,Z);break;default:i.vertexAttrib1fv(N.location,Z)}}}}b()}function P(){E();for(let _ in n){let T=n[_];for(let B in T){let U=T[B];for(let z in U)u(U[z].object),delete U[z];delete T[B]}delete n[_]}}function A(_){if(n[_.id]===void 0)return;let T=n[_.id];for(let B in T){let U=T[B];for(let z in U)u(U[z].object),delete U[z];delete T[B]}delete n[_.id]}function I(_){for(let T in n){let B=n[T];if(B[_.id]===void 0)continue;let U=B[_.id];for(let z in U)u(U[z].object),delete U[z];delete B[_.id]}}function E(){v(),a=!0,r!==s&&(r=s,c(r.object))}function v(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:E,resetDefaultState:v,dispose:P,releaseStatesOfGeometry:A,releaseStatesOfProgram:I,initAttributes:x,enableAttribute:f,disableUnusedAttributes:b}}function D0(i,t,e){let n;function s(c){n=c}function r(c,u){i.drawArrays(n,c,u),e.update(u,n,1)}function a(c,u,d){d!==0&&(i.drawArraysInstanced(n,c,u,d),e.update(u,n,d))}function o(c,u,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,u,0,d);let m=0;for(let g=0;g<d;g++)m+=u[g];e.update(m,n,1)}function l(c,u,d,p){if(d===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let g=0;g<c.length;g++)a(c[g],u[g],p[g]);else{m.multiDrawArraysInstancedWEBGL(n,c,0,u,0,p,0,d);let g=0;for(let x=0;x<d;x++)g+=u[x]*p[x];e.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function L0(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let I=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(I.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(I){return!(I!==Tn&&n.convert(I)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(I){let E=I===xr&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(I!==$n&&n.convert(I)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&I!==Dn&&!E)}function l(I){if(I==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";I="mediump"}return I==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let d=e.logarithmicDepthBuffer===!0,p=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),m=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),f=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),h=i.getParameter(i.MAX_VERTEX_ATTRIBS),b=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),y=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),P=g>0,A=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reverseDepthBuffer:p,maxTextures:m,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:f,maxAttributes:h,maxVertexUniforms:b,maxVaryings:y,maxFragmentUniforms:M,vertexTextures:P,maxSamples:A}}function U0(i){let t=this,e=null,n=0,s=!1,r=!1,a=new qn,o=new Ht,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,p){let m=d.length!==0||p||n!==0||s;return s=p,n=d.length,m},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,p){e=u(d,p,0)},this.setState=function(d,p,m){let g=d.clippingPlanes,x=d.clipIntersection,f=d.clipShadows,h=i.get(d);if(!s||g===null||g.length===0||r&&!f)r?u(null):c();else{let b=r?0:n,y=b*4,M=h.clippingState||null;l.value=M,M=u(g,p,y,m);for(let P=0;P!==y;++P)M[P]=e[P];h.clippingState=M,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=b}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(d,p,m,g){let x=d!==null?d.length:0,f=null;if(x!==0){if(f=l.value,g!==!0||f===null){let h=m+x*4,b=p.matrixWorldInverse;o.getNormalMatrix(b),(f===null||f.length<h)&&(f=new Float32Array(h));for(let y=0,M=m;y!==x;++y,M+=4)a.copy(d[y]).applyMatrix4(b,o),a.normal.toArray(f,M),f[M+3]=a.constant}l.value=f,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,f}}function N0(i){let t=new WeakMap;function e(a,o){return o===Ho?a.mapping=Ms:o===Go&&(a.mapping=bs),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===Ho||o===Go)if(t.has(a)){let l=t.get(a).texture;return e(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let c=new Sl(l.height);return c.fromEquirectangularTexture(i,a),t.set(a,c),a.addEventListener("dispose",s),e(c.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var ga=class extends As{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},ps=4,wh=[.125,.215,.35,.446,.526,.582],Di=20,bo=new ga,Th=new Bt,So=null,wo=0,To=0,Eo=!1,Ri=(1+Math.sqrt(5))/2,us=1/Ri,Eh=[new O(-Ri,us,0),new O(Ri,us,0),new O(-us,0,Ri),new O(us,0,Ri),new O(0,Ri,-us),new O(0,Ri,us),new O(-1,1,-1),new O(1,1,-1),new O(-1,1,1),new O(1,1,1)],xa=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){So=this._renderer.getRenderTarget(),wo=this._renderer.getActiveCubeFace(),To=this._renderer.getActiveMipmapLevel(),Eo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Rh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ch(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(So,wo,To),this._renderer.xr.enabled=Eo,t.scissorTest=!1,Jr(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Ms||t.mapping===bs?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),So=this._renderer.getRenderTarget(),wo=this._renderer.getActiveCubeFace(),To=this._renderer.getActiveMipmapLevel(),Eo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:ln,minFilter:ln,generateMipmaps:!1,type:xr,format:Tn,colorSpace:Ds,depthBuffer:!1},s=Ah(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Ah(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=F0(r)),this._blurMaterial=O0(r,t,e)}return s}_compileMaterial(t){let e=new Xt(this._lodPlanes[0],t);this._renderer.compile(e,bo)}_sceneToCubeUV(t,e,n,s){let o=new Te(90,1,e,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,p=u.toneMapping;u.getClearColor(Th),u.toneMapping=ui,u.autoClear=!1;let m=new ke({name:"PMREM.Background",side:pe,depthWrite:!1,depthTest:!1}),g=new Xt(new Ee,m),x=!1,f=t.background;f?f.isColor&&(m.color.copy(f),t.background=null,x=!0):(m.color.copy(Th),x=!0);for(let h=0;h<6;h++){let b=h%3;b===0?(o.up.set(0,l[h],0),o.lookAt(c[h],0,0)):b===1?(o.up.set(0,0,l[h]),o.lookAt(0,c[h],0)):(o.up.set(0,l[h],0),o.lookAt(0,0,c[h]));let y=this._cubeSize;Jr(s,b*y,h>2?y:0,y,y),u.setRenderTarget(s),x&&u.render(g,o),u.render(t,o)}g.geometry.dispose(),g.material.dispose(),u.toneMapping=p,u.autoClear=d,t.background=f}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===Ms||t.mapping===bs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Rh()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Ch());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new Xt(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;let l=this._cubeSize;Jr(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(a,bo)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=Eh[(s-r-1)%Eh.length];this._blur(t,r-1,r,a,o)}e.autoClear=n}_blur(t,e,n,s,r){let a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,s,"latitudinal",r),this._halfBlur(a,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,d=new Xt(this._lodPlanes[s],c),p=c.uniforms,m=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*m):2*Math.PI/(2*Di-1),x=r/g,f=isFinite(r)?1+Math.floor(u*x):Di;f>Di&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${f} samples when the maximum is set to ${Di}`);let h=[],b=0;for(let I=0;I<Di;++I){let E=I/x,v=Math.exp(-E*E/2);h.push(v),I===0?b+=v:I<f&&(b+=2*v)}for(let I=0;I<h.length;I++)h[I]=h[I]/b;p.envMap.value=t.texture,p.samples.value=f,p.weights.value=h,p.latitudinal.value=a==="latitudinal",o&&(p.poleAxis.value=o);let{_lodMax:y}=this;p.dTheta.value=g,p.mipInt.value=y-n;let M=this._sizeLods[s],P=3*M*(s>y-ps?s-y+ps:0),A=4*(this._cubeSize-M);Jr(e,P,A,3*M,2*M),l.setRenderTarget(e),l.render(d,bo)}};function F0(i){let t=[],e=[],n=[],s=i,r=i-ps+1+wh.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);e.push(o);let l=1/o;a>i-ps?l=wh[a-i+ps-1]:a===0&&(l=0),n.push(l);let c=1/(o-2),u=-c,d=1+c,p=[u,u,d,u,d,d,u,u,d,d,u,d],m=6,g=6,x=3,f=2,h=1,b=new Float32Array(x*g*m),y=new Float32Array(f*g*m),M=new Float32Array(h*g*m);for(let A=0;A<m;A++){let I=A%3*2/3-1,E=A>2?0:-1,v=[I,E,0,I+2/3,E,0,I+2/3,E+1,0,I,E,0,I+2/3,E+1,0,I,E+1,0];b.set(v,x*g*A),y.set(p,f*g*A);let _=[A,A,A,A,A,A];M.set(_,h*g*A)}let P=new Ke;P.setAttribute("position",new $e(b,x)),P.setAttribute("uv",new $e(y,f)),P.setAttribute("faceIndex",new $e(M,h)),t.push(P),s>ps&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Ah(i,t,e){let n=new En(i,t,e);return n.texture.mapping=Ua,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Jr(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function O0(i,t,e){let n=new Float32Array(Di),s=new O(0,1,0);return new cn({name:"SphericalGaussianBlur",defines:{n:Di,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:cc(),fragmentShader:`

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
		`,blending:hi,depthTest:!1,depthWrite:!1})}function Ch(){return new cn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:cc(),fragmentShader:`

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
		`,blending:hi,depthTest:!1,depthWrite:!1})}function Rh(){return new cn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:cc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:hi,depthTest:!1,depthWrite:!1})}function cc(){return`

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
	`}function B0(i){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){let l=o.mapping,c=l===Ho||l===Go,u=l===Ms||l===bs;if(c||u){let d=t.get(o),p=d!==void 0?d.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==p)return e===null&&(e=new xa(i)),d=c?e.fromEquirectangular(o,d):e.fromCubemap(o,d),d.texture.pmremVersion=o.pmremVersion,t.set(o,d),d.texture;if(d!==void 0)return d.texture;{let m=o.image;return c&&m&&m.height>0||u&&m&&s(m)?(e===null&&(e=new xa(i)),d=c?e.fromEquirectangular(o):e.fromCubemap(o),d.texture.pmremVersion=o.pmremVersion,t.set(o,d),o.addEventListener("dispose",r),d.texture):null}}}return o}function s(o){let l=0,c=6;for(let u=0;u<c;u++)o[u]!==void 0&&l++;return l===c}function r(o){let l=o.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function z0(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Qs("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function k0(i,t,e,n){let s={},r=new WeakMap;function a(d){let p=d.target;p.index!==null&&t.remove(p.index);for(let g in p.attributes)t.remove(p.attributes[g]);for(let g in p.morphAttributes){let x=p.morphAttributes[g];for(let f=0,h=x.length;f<h;f++)t.remove(x[f])}p.removeEventListener("dispose",a),delete s[p.id];let m=r.get(p);m&&(t.remove(m),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function o(d,p){return s[p.id]===!0||(p.addEventListener("dispose",a),s[p.id]=!0,e.memory.geometries++),p}function l(d){let p=d.attributes;for(let g in p)t.update(p[g],i.ARRAY_BUFFER);let m=d.morphAttributes;for(let g in m){let x=m[g];for(let f=0,h=x.length;f<h;f++)t.update(x[f],i.ARRAY_BUFFER)}}function c(d){let p=[],m=d.index,g=d.attributes.position,x=0;if(m!==null){let b=m.array;x=m.version;for(let y=0,M=b.length;y<M;y+=3){let P=b[y+0],A=b[y+1],I=b[y+2];p.push(P,A,A,I,I,P)}}else if(g!==void 0){let b=g.array;x=g.version;for(let y=0,M=b.length/3-1;y<M;y+=3){let P=y+0,A=y+1,I=y+2;p.push(P,A,A,I,I,P)}}else return;let f=new(xu(p)?pa:da)(p,1);f.version=x;let h=r.get(d);h&&t.remove(h),r.set(d,f)}function u(d){let p=r.get(d);if(p){let m=d.index;m!==null&&p.version<m.version&&c(d)}else c(d);return r.get(d)}return{get:o,update:l,getWireframeAttribute:u}}function V0(i,t,e){let n;function s(p){n=p}let r,a;function o(p){r=p.type,a=p.bytesPerElement}function l(p,m){i.drawElements(n,m,r,p*a),e.update(m,n,1)}function c(p,m,g){g!==0&&(i.drawElementsInstanced(n,m,r,p*a,g),e.update(m,n,g))}function u(p,m,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,m,0,r,p,0,g);let f=0;for(let h=0;h<g;h++)f+=m[h];e.update(f,n,1)}function d(p,m,g,x){if(g===0)return;let f=t.get("WEBGL_multi_draw");if(f===null)for(let h=0;h<p.length;h++)c(p[h]/a,m[h],x[h]);else{f.multiDrawElementsInstancedWEBGL(n,m,0,r,p,0,x,0,g);let h=0;for(let b=0;b<g;b++)h+=m[b]*x[b];e.update(h,n,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=d}function H0(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function G0(i,t,e){let n=new WeakMap,s=new ne;function r(a,o,l){let c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=u!==void 0?u.length:0,p=n.get(o);if(p===void 0||p.count!==d){let v=function(){I.dispose(),n.delete(o),o.removeEventListener("dispose",v)};p!==void 0&&p.texture.dispose();let m=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,f=o.morphAttributes.position||[],h=o.morphAttributes.normal||[],b=o.morphAttributes.color||[],y=0;m===!0&&(y=1),g===!0&&(y=2),x===!0&&(y=3);let M=o.attributes.position.count*y,P=1;M>t.maxTextureSize&&(P=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let A=new Float32Array(M*P*4*d),I=new ua(A,M,P,d);I.type=Dn,I.needsUpdate=!0;let E=y*4;for(let _=0;_<d;_++){let T=f[_],B=h[_],U=b[_],z=M*P*4*_;for(let L=0;L<T.count;L++){let S=L*E;m===!0&&(s.fromBufferAttribute(T,L),A[z+S+0]=s.x,A[z+S+1]=s.y,A[z+S+2]=s.z,A[z+S+3]=0),g===!0&&(s.fromBufferAttribute(B,L),A[z+S+4]=s.x,A[z+S+5]=s.y,A[z+S+6]=s.z,A[z+S+7]=0),x===!0&&(s.fromBufferAttribute(U,L),A[z+S+8]=s.x,A[z+S+9]=s.y,A[z+S+10]=s.z,A[z+S+11]=U.itemSize===4?s.w:1)}}p={count:d,texture:I,size:new ft(M,P)},n.set(o,p),o.addEventListener("dispose",v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let m=0;for(let x=0;x<c.length;x++)m+=c[x];let g=o.morphTargetsRelative?1:1-m;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",p.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",p.size)}return{update:r}}function W0(i,t,e,n){let s=new WeakMap;function r(l){let c=n.render.frame,u=l.geometry,d=t.get(l,u);if(s.get(d)!==c&&(t.update(d),s.set(d,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let p=l.skeleton;s.get(p)!==c&&(p.update(),s.set(p,c))}return d}function a(){s=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:a}}var Cs=class extends ze{constructor(t,e,n,s,r,a,o,l,c,u=xs){if(u!==xs&&u!==ws)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&u===xs&&(n=Ui),n===void 0&&u===ws&&(n=Ss),super(null,s,r,a,o,l,u,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:Je,this.minFilter=l!==void 0?l:Je,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Mu=new ze,Ih=new Cs(1,1),bu=new ua,Su=new yl,wu=new ma,Ph=[],Dh=[],Lh=new Float32Array(16),Uh=new Float32Array(9),Nh=new Float32Array(4);function Ls(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Ph[s];if(r===void 0&&(r=new Float32Array(s),Ph[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function ye(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Me(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Fa(i,t){let e=Dh[t];e===void 0&&(e=new Int32Array(t),Dh[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function X0(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function q0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ye(e,t))return;i.uniform2fv(this.addr,t),Me(e,t)}}function Y0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(ye(e,t))return;i.uniform3fv(this.addr,t),Me(e,t)}}function Z0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ye(e,t))return;i.uniform4fv(this.addr,t),Me(e,t)}}function J0(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(ye(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Me(e,t)}else{if(ye(e,n))return;Nh.set(n),i.uniformMatrix2fv(this.addr,!1,Nh),Me(e,n)}}function $0(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(ye(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Me(e,t)}else{if(ye(e,n))return;Uh.set(n),i.uniformMatrix3fv(this.addr,!1,Uh),Me(e,n)}}function K0(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(ye(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Me(e,t)}else{if(ye(e,n))return;Lh.set(n),i.uniformMatrix4fv(this.addr,!1,Lh),Me(e,n)}}function j0(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Q0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ye(e,t))return;i.uniform2iv(this.addr,t),Me(e,t)}}function tg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ye(e,t))return;i.uniform3iv(this.addr,t),Me(e,t)}}function eg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ye(e,t))return;i.uniform4iv(this.addr,t),Me(e,t)}}function ng(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function ig(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ye(e,t))return;i.uniform2uiv(this.addr,t),Me(e,t)}}function sg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ye(e,t))return;i.uniform3uiv(this.addr,t),Me(e,t)}}function rg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ye(e,t))return;i.uniform4uiv(this.addr,t),Me(e,t)}}function ag(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Ih.compareFunction=gu,r=Ih):r=Mu,e.setTexture2D(t||r,s)}function og(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Su,s)}function lg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||wu,s)}function cg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||bu,s)}function hg(i){switch(i){case 5126:return X0;case 35664:return q0;case 35665:return Y0;case 35666:return Z0;case 35674:return J0;case 35675:return $0;case 35676:return K0;case 5124:case 35670:return j0;case 35667:case 35671:return Q0;case 35668:case 35672:return tg;case 35669:case 35673:return eg;case 5125:return ng;case 36294:return ig;case 36295:return sg;case 36296:return rg;case 35678:case 36198:case 36298:case 36306:case 35682:return ag;case 35679:case 36299:case 36307:return og;case 35680:case 36300:case 36308:case 36293:return lg;case 36289:case 36303:case 36311:case 36292:return cg}}function ug(i,t){i.uniform1fv(this.addr,t)}function fg(i,t){let e=Ls(t,this.size,2);i.uniform2fv(this.addr,e)}function dg(i,t){let e=Ls(t,this.size,3);i.uniform3fv(this.addr,e)}function pg(i,t){let e=Ls(t,this.size,4);i.uniform4fv(this.addr,e)}function mg(i,t){let e=Ls(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function gg(i,t){let e=Ls(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function xg(i,t){let e=Ls(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function _g(i,t){i.uniform1iv(this.addr,t)}function vg(i,t){i.uniform2iv(this.addr,t)}function yg(i,t){i.uniform3iv(this.addr,t)}function Mg(i,t){i.uniform4iv(this.addr,t)}function bg(i,t){i.uniform1uiv(this.addr,t)}function Sg(i,t){i.uniform2uiv(this.addr,t)}function wg(i,t){i.uniform3uiv(this.addr,t)}function Tg(i,t){i.uniform4uiv(this.addr,t)}function Eg(i,t,e){let n=this.cache,s=t.length,r=Fa(e,s);ye(n,r)||(i.uniform1iv(this.addr,r),Me(n,r));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||Mu,r[a])}function Ag(i,t,e){let n=this.cache,s=t.length,r=Fa(e,s);ye(n,r)||(i.uniform1iv(this.addr,r),Me(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Su,r[a])}function Cg(i,t,e){let n=this.cache,s=t.length,r=Fa(e,s);ye(n,r)||(i.uniform1iv(this.addr,r),Me(n,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||wu,r[a])}function Rg(i,t,e){let n=this.cache,s=t.length,r=Fa(e,s);ye(n,r)||(i.uniform1iv(this.addr,r),Me(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||bu,r[a])}function Ig(i){switch(i){case 5126:return ug;case 35664:return fg;case 35665:return dg;case 35666:return pg;case 35674:return mg;case 35675:return gg;case 35676:return xg;case 5124:case 35670:return _g;case 35667:case 35671:return vg;case 35668:case 35672:return yg;case 35669:case 35673:return Mg;case 5125:return bg;case 36294:return Sg;case 36295:return wg;case 36296:return Tg;case 35678:case 36198:case 36298:case 36306:case 35682:return Eg;case 35679:case 36299:case 36307:return Ag;case 35680:case 36300:case 36308:case 36293:return Cg;case 36289:case 36303:case 36311:case 36292:return Rg}}var wl=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=hg(e.type)}},Tl=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Ig(e.type)}},El=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},Ao=/(\w+)(\])?(\[|\.)?/g;function Fh(i,t){i.seq.push(t),i.map[t.id]=t}function Pg(i,t,e){let n=i.name,s=n.length;for(Ao.lastIndex=0;;){let r=Ao.exec(n),a=Ao.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Fh(e,c===void 0?new wl(o,i,t):new Tl(o,i,t));break}else{let d=e.map[o];d===void 0&&(d=new El(o),Fh(e,d)),e=d}}}var vs=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),a=t.getUniformLocation(e,r.name);Pg(r,a,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function Oh(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var Dg=37297,Lg=0;function Ug(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var Bh=new Ht;function Ng(i){Zt._getMatrix(Bh,Zt.workingColorSpace,i);let t=`mat3( ${Bh.elements.map(e=>e.toFixed(4))} )`;switch(Zt.getTransfer(i)){case Na:return[t,"LinearTransferOETF"];case ee:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function zh(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let a=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+Ug(i.getShaderSource(t),a)}else return s}function Fg(i,t){let e=Ng(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Og(i,t){let e;switch(t){case Yf:e="Linear";break;case Zf:e="Reinhard";break;case Jf:e="Cineon";break;case $f:e="ACESFilmic";break;case jf:e="AgX";break;case Qf:e="Neutral";break;case Kf:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var $r=new O;function Bg(){Zt.getLuminanceCoefficients($r);let i=$r.x.toFixed(4),t=$r.y.toFixed(4),e=$r.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function zg(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(tr).join(`
`)}function kg(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Vg(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function tr(i){return i!==""}function kh(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Vh(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Hg=/^[ \t]*#include +<([\w\d./]+)>/gm;function Al(i){return i.replace(Hg,Wg)}var Gg=new Map;function Wg(i,t){let e=Wt[t];if(e===void 0){let n=Gg.get(t);if(n!==void 0)e=Wt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Al(e)}var Xg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Hh(i){return i.replace(Xg,qg)}function qg(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Gh(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function Yg(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===iu?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===ec?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Xn&&(t="SHADOWMAP_TYPE_VSM"),t}function Zg(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Ms:case bs:t="ENVMAP_TYPE_CUBE";break;case Ua:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Jg(i){let t="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===bs&&(t="ENVMAP_MODE_REFRACTION"),t}function $g(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case su:t="ENVMAP_BLENDING_MULTIPLY";break;case Xf:t="ENVMAP_BLENDING_MIX";break;case qf:t="ENVMAP_BLENDING_ADD";break}return t}function Kg(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function jg(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=Yg(e),c=Zg(e),u=Jg(e),d=$g(e),p=Kg(e),m=zg(e),g=kg(r),x=s.createProgram(),f,h,b=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(f=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(tr).join(`
`),f.length>0&&(f+=`
`),h=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(tr).join(`
`),h.length>0&&(h+=`
`)):(f=[Gh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(tr).join(`
`),h=[Gh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",e.envMap?"#define "+d:"",p?"#define CUBEUV_TEXEL_WIDTH "+p.texelWidth:"",p?"#define CUBEUV_TEXEL_HEIGHT "+p.texelHeight:"",p?"#define CUBEUV_MAX_MIP "+p.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ui?"#define TONE_MAPPING":"",e.toneMapping!==ui?Wt.tonemapping_pars_fragment:"",e.toneMapping!==ui?Og("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Wt.colorspace_pars_fragment,Fg("linearToOutputTexel",e.outputColorSpace),Bg(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(tr).join(`
`)),a=Al(a),a=kh(a,e),a=Vh(a,e),o=Al(o),o=kh(o,e),o=Vh(o,e),a=Hh(a),o=Hh(o),e.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,f=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+f,h=["#define varying in",e.glslVersion===nh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===nh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+h);let y=b+f+a,M=b+h+o,P=Oh(s,s.VERTEX_SHADER,y),A=Oh(s,s.FRAGMENT_SHADER,M);s.attachShader(x,P),s.attachShader(x,A),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function I(T){if(i.debug.checkShaderErrors){let B=s.getProgramInfoLog(x).trim(),U=s.getShaderInfoLog(P).trim(),z=s.getShaderInfoLog(A).trim(),L=!0,S=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(L=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,P,A);else{let D=zh(s,P,"vertex"),N=zh(s,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+B+`
`+D+`
`+N)}else B!==""?console.warn("THREE.WebGLProgram: Program Info Log:",B):(U===""||z==="")&&(S=!1);S&&(T.diagnostics={runnable:L,programLog:B,vertexShader:{log:U,prefix:f},fragmentShader:{log:z,prefix:h}})}s.deleteShader(P),s.deleteShader(A),E=new vs(s,x),v=Vg(s,x)}let E;this.getUniforms=function(){return E===void 0&&I(this),E};let v;this.getAttributes=function(){return v===void 0&&I(this),v};let _=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return _===!1&&(_=s.getProgramParameter(x,Dg)),_},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Lg++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=P,this.fragmentShader=A,this}var Qg=0,Cl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Rl(t),e.set(t,n)),n}},Rl=class{constructor(t){this.id=Qg++,this.code=t,this.usedTimes=0}};function tx(i,t,e,n,s,r,a){let o=new fa,l=new Cl,c=new Set,u=[],d=s.logarithmicDepthBuffer,p=s.vertexTextures,m=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(v){return c.add(v),v===0?"uv":`uv${v}`}function f(v,_,T,B,U){let z=B.fog,L=U.geometry,S=v.isMeshStandardMaterial?B.environment:null,D=(v.isMeshStandardMaterial?e:t).get(v.envMap||S),N=D&&D.mapping===Ua?D.image.height:null,k=g[v.type];v.precision!==null&&(m=s.getMaxPrecision(v.precision),m!==v.precision&&console.warn("THREE.WebGLProgram.getParameters:",v.precision,"not supported, using",m,"instead."));let Z=L.morphAttributes.position||L.morphAttributes.normal||L.morphAttributes.color,at=Z!==void 0?Z.length:0,wt=0;L.morphAttributes.position!==void 0&&(wt=1),L.morphAttributes.normal!==void 0&&(wt=2),L.morphAttributes.color!==void 0&&(wt=3);let Lt,Y,nt,mt;if(k){let te=Pn[k];Lt=te.vertexShader,Y=te.fragmentShader}else Lt=v.vertexShader,Y=v.fragmentShader,l.update(v),nt=l.getVertexShaderID(v),mt=l.getFragmentShaderID(v);let st=i.getRenderTarget(),vt=i.state.buffers.depth.getReversed(),Ut=U.isInstancedMesh===!0,Ct=U.isBatchedMesh===!0,Ft=!!v.map,j=!!v.matcap,tt=!!D,F=!!v.aoMap,gt=!!v.lightMap,Q=!!v.bumpMap,ct=!!v.normalMap,rt=!!v.displacementMap,Tt=!!v.emissiveMap,ot=!!v.metalnessMap,R=!!v.roughnessMap,w=v.anisotropy>0,H=v.clearcoat>0,J=v.dispersion>0,et=v.iridescence>0,K=v.sheen>0,St=v.transmission>0,ht=w&&!!v.anisotropyMap,xt=H&&!!v.clearcoatMap,qt=H&&!!v.clearcoatNormalMap,lt=H&&!!v.clearcoatRoughnessMap,Et=et&&!!v.iridescenceMap,Nt=et&&!!v.iridescenceThicknessMap,Ot=K&&!!v.sheenColorMap,At=K&&!!v.sheenRoughnessMap,Yt=!!v.specularMap,Gt=!!v.specularColorMap,se=!!v.specularIntensityMap,V=St&&!!v.transmissionMap,_t=St&&!!v.thicknessMap,$=!!v.gradientMap,it=!!v.alphaMap,bt=v.alphaTest>0,yt=!!v.alphaHash,kt=!!v.extensions,de=ui;v.toneMapped&&(st===null||st.isXRRenderTarget===!0)&&(de=i.toneMapping);let Ae={shaderID:k,shaderType:v.type,shaderName:v.name,vertexShader:Lt,fragmentShader:Y,defines:v.defines,customVertexShaderID:nt,customFragmentShaderID:mt,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:m,batching:Ct,batchingColor:Ct&&U._colorsTexture!==null,instancing:Ut,instancingColor:Ut&&U.instanceColor!==null,instancingMorph:Ut&&U.morphTexture!==null,supportsVertexTextures:p,outputColorSpace:st===null?i.outputColorSpace:st.isXRRenderTarget===!0?st.texture.colorSpace:Ds,alphaToCoverage:!!v.alphaToCoverage,map:Ft,matcap:j,envMap:tt,envMapMode:tt&&D.mapping,envMapCubeUVHeight:N,aoMap:F,lightMap:gt,bumpMap:Q,normalMap:ct,displacementMap:p&&rt,emissiveMap:Tt,normalMapObjectSpace:ct&&v.normalMapType===id,normalMapTangentSpace:ct&&v.normalMapType===mu,metalnessMap:ot,roughnessMap:R,anisotropy:w,anisotropyMap:ht,clearcoat:H,clearcoatMap:xt,clearcoatNormalMap:qt,clearcoatRoughnessMap:lt,dispersion:J,iridescence:et,iridescenceMap:Et,iridescenceThicknessMap:Nt,sheen:K,sheenColorMap:Ot,sheenRoughnessMap:At,specularMap:Yt,specularColorMap:Gt,specularIntensityMap:se,transmission:St,transmissionMap:V,thicknessMap:_t,gradientMap:$,opaque:v.transparent===!1&&v.blending===gs&&v.alphaToCoverage===!1,alphaMap:it,alphaTest:bt,alphaHash:yt,combine:v.combine,mapUv:Ft&&x(v.map.channel),aoMapUv:F&&x(v.aoMap.channel),lightMapUv:gt&&x(v.lightMap.channel),bumpMapUv:Q&&x(v.bumpMap.channel),normalMapUv:ct&&x(v.normalMap.channel),displacementMapUv:rt&&x(v.displacementMap.channel),emissiveMapUv:Tt&&x(v.emissiveMap.channel),metalnessMapUv:ot&&x(v.metalnessMap.channel),roughnessMapUv:R&&x(v.roughnessMap.channel),anisotropyMapUv:ht&&x(v.anisotropyMap.channel),clearcoatMapUv:xt&&x(v.clearcoatMap.channel),clearcoatNormalMapUv:qt&&x(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:lt&&x(v.clearcoatRoughnessMap.channel),iridescenceMapUv:Et&&x(v.iridescenceMap.channel),iridescenceThicknessMapUv:Nt&&x(v.iridescenceThicknessMap.channel),sheenColorMapUv:Ot&&x(v.sheenColorMap.channel),sheenRoughnessMapUv:At&&x(v.sheenRoughnessMap.channel),specularMapUv:Yt&&x(v.specularMap.channel),specularColorMapUv:Gt&&x(v.specularColorMap.channel),specularIntensityMapUv:se&&x(v.specularIntensityMap.channel),transmissionMapUv:V&&x(v.transmissionMap.channel),thicknessMapUv:_t&&x(v.thicknessMap.channel),alphaMapUv:it&&x(v.alphaMap.channel),vertexTangents:!!L.attributes.tangent&&(ct||w),vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!L.attributes.color&&L.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!L.attributes.uv&&(Ft||it),fog:!!z,useFog:v.fog===!0,fogExp2:!!z&&z.isFogExp2,flatShading:v.flatShading===!0,sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:d,reverseDepthBuffer:vt,skinning:U.isSkinnedMesh===!0,morphTargets:L.morphAttributes.position!==void 0,morphNormals:L.morphAttributes.normal!==void 0,morphColors:L.morphAttributes.color!==void 0,morphTargetsCount:at,morphTextureStride:wt,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbes:_.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:v.dithering,shadowMapEnabled:i.shadowMap.enabled&&T.length>0,shadowMapType:i.shadowMap.type,toneMapping:de,decodeVideoTexture:Ft&&v.map.isVideoTexture===!0&&Zt.getTransfer(v.map.colorSpace)===ee,decodeVideoTextureEmissive:Tt&&v.emissiveMap.isVideoTexture===!0&&Zt.getTransfer(v.emissiveMap.colorSpace)===ee,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===wn,flipSided:v.side===pe,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:kt&&v.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(kt&&v.extensions.multiDraw===!0||Ct)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return Ae.vertexUv1s=c.has(1),Ae.vertexUv2s=c.has(2),Ae.vertexUv3s=c.has(3),c.clear(),Ae}function h(v){let _=[];if(v.shaderID?_.push(v.shaderID):(_.push(v.customVertexShaderID),_.push(v.customFragmentShaderID)),v.defines!==void 0)for(let T in v.defines)_.push(T),_.push(v.defines[T]);return v.isRawShaderMaterial===!1&&(b(_,v),y(_,v),_.push(i.outputColorSpace)),_.push(v.customProgramCacheKey),_.join()}function b(v,_){v.push(_.precision),v.push(_.outputColorSpace),v.push(_.envMapMode),v.push(_.envMapCubeUVHeight),v.push(_.mapUv),v.push(_.alphaMapUv),v.push(_.lightMapUv),v.push(_.aoMapUv),v.push(_.bumpMapUv),v.push(_.normalMapUv),v.push(_.displacementMapUv),v.push(_.emissiveMapUv),v.push(_.metalnessMapUv),v.push(_.roughnessMapUv),v.push(_.anisotropyMapUv),v.push(_.clearcoatMapUv),v.push(_.clearcoatNormalMapUv),v.push(_.clearcoatRoughnessMapUv),v.push(_.iridescenceMapUv),v.push(_.iridescenceThicknessMapUv),v.push(_.sheenColorMapUv),v.push(_.sheenRoughnessMapUv),v.push(_.specularMapUv),v.push(_.specularColorMapUv),v.push(_.specularIntensityMapUv),v.push(_.transmissionMapUv),v.push(_.thicknessMapUv),v.push(_.combine),v.push(_.fogExp2),v.push(_.sizeAttenuation),v.push(_.morphTargetsCount),v.push(_.morphAttributeCount),v.push(_.numDirLights),v.push(_.numPointLights),v.push(_.numSpotLights),v.push(_.numSpotLightMaps),v.push(_.numHemiLights),v.push(_.numRectAreaLights),v.push(_.numDirLightShadows),v.push(_.numPointLightShadows),v.push(_.numSpotLightShadows),v.push(_.numSpotLightShadowsWithMaps),v.push(_.numLightProbes),v.push(_.shadowMapType),v.push(_.toneMapping),v.push(_.numClippingPlanes),v.push(_.numClipIntersection),v.push(_.depthPacking)}function y(v,_){o.disableAll(),_.supportsVertexTextures&&o.enable(0),_.instancing&&o.enable(1),_.instancingColor&&o.enable(2),_.instancingMorph&&o.enable(3),_.matcap&&o.enable(4),_.envMap&&o.enable(5),_.normalMapObjectSpace&&o.enable(6),_.normalMapTangentSpace&&o.enable(7),_.clearcoat&&o.enable(8),_.iridescence&&o.enable(9),_.alphaTest&&o.enable(10),_.vertexColors&&o.enable(11),_.vertexAlphas&&o.enable(12),_.vertexUv1s&&o.enable(13),_.vertexUv2s&&o.enable(14),_.vertexUv3s&&o.enable(15),_.vertexTangents&&o.enable(16),_.anisotropy&&o.enable(17),_.alphaHash&&o.enable(18),_.batching&&o.enable(19),_.dispersion&&o.enable(20),_.batchingColor&&o.enable(21),v.push(o.mask),o.disableAll(),_.fog&&o.enable(0),_.useFog&&o.enable(1),_.flatShading&&o.enable(2),_.logarithmicDepthBuffer&&o.enable(3),_.reverseDepthBuffer&&o.enable(4),_.skinning&&o.enable(5),_.morphTargets&&o.enable(6),_.morphNormals&&o.enable(7),_.morphColors&&o.enable(8),_.premultipliedAlpha&&o.enable(9),_.shadowMapEnabled&&o.enable(10),_.doubleSided&&o.enable(11),_.flipSided&&o.enable(12),_.useDepthPacking&&o.enable(13),_.dithering&&o.enable(14),_.transmission&&o.enable(15),_.sheen&&o.enable(16),_.opaque&&o.enable(17),_.pointsUvs&&o.enable(18),_.decodeVideoTexture&&o.enable(19),_.decodeVideoTextureEmissive&&o.enable(20),_.alphaToCoverage&&o.enable(21),v.push(o.mask)}function M(v){let _=g[v.type],T;if(_){let B=Pn[_];T=Wd.clone(B.uniforms)}else T=v.uniforms;return T}function P(v,_){let T;for(let B=0,U=u.length;B<U;B++){let z=u[B];if(z.cacheKey===_){T=z,++T.usedTimes;break}}return T===void 0&&(T=new jg(i,_,v,r),u.push(T)),T}function A(v){if(--v.usedTimes===0){let _=u.indexOf(v);u[_]=u[u.length-1],u.pop(),v.destroy()}}function I(v){l.remove(v)}function E(){l.dispose()}return{getParameters:f,getProgramCacheKey:h,getUniforms:M,acquireProgram:P,releaseProgram:A,releaseShaderCache:I,programs:u,dispose:E}}function ex(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function nx(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Wh(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Xh(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(d,p,m,g,x,f){let h=i[t];return h===void 0?(h={id:d.id,object:d,geometry:p,material:m,groupOrder:g,renderOrder:d.renderOrder,z:x,group:f},i[t]=h):(h.id=d.id,h.object=d,h.geometry=p,h.material=m,h.groupOrder=g,h.renderOrder=d.renderOrder,h.z=x,h.group=f),t++,h}function o(d,p,m,g,x,f){let h=a(d,p,m,g,x,f);m.transmission>0?n.push(h):m.transparent===!0?s.push(h):e.push(h)}function l(d,p,m,g,x,f){let h=a(d,p,m,g,x,f);m.transmission>0?n.unshift(h):m.transparent===!0?s.unshift(h):e.unshift(h)}function c(d,p){e.length>1&&e.sort(d||nx),n.length>1&&n.sort(p||Wh),s.length>1&&s.sort(p||Wh)}function u(){for(let d=t,p=i.length;d<p;d++){let m=i[d];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:o,unshift:l,finish:u,sort:c}}function ix(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new Xh,i.set(n,[a])):s>=r.length?(a=new Xh,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function sx(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new O,color:new Bt};break;case"SpotLight":e={position:new O,direction:new O,color:new Bt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new O,color:new Bt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new O,skyColor:new Bt,groundColor:new Bt};break;case"RectAreaLight":e={color:new Bt,position:new O,halfWidth:new O,halfHeight:new O};break}return i[t.id]=e,e}}}function rx(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ft};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ft};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ft,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var ax=0;function ox(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function lx(i){let t=new sx,e=rx(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new O);let s=new O,r=new Kt,a=new Kt;function o(c){let u=0,d=0,p=0;for(let v=0;v<9;v++)n.probe[v].set(0,0,0);let m=0,g=0,x=0,f=0,h=0,b=0,y=0,M=0,P=0,A=0,I=0;c.sort(ox);for(let v=0,_=c.length;v<_;v++){let T=c[v],B=T.color,U=T.intensity,z=T.distance,L=T.shadow&&T.shadow.map?T.shadow.map.texture:null;if(T.isAmbientLight)u+=B.r*U,d+=B.g*U,p+=B.b*U;else if(T.isLightProbe){for(let S=0;S<9;S++)n.probe[S].addScaledVector(T.sh.coefficients[S],U);I++}else if(T.isDirectionalLight){let S=t.get(T);if(S.color.copy(T.color).multiplyScalar(T.intensity),T.castShadow){let D=T.shadow,N=e.get(T);N.shadowIntensity=D.intensity,N.shadowBias=D.bias,N.shadowNormalBias=D.normalBias,N.shadowRadius=D.radius,N.shadowMapSize=D.mapSize,n.directionalShadow[m]=N,n.directionalShadowMap[m]=L,n.directionalShadowMatrix[m]=T.shadow.matrix,b++}n.directional[m]=S,m++}else if(T.isSpotLight){let S=t.get(T);S.position.setFromMatrixPosition(T.matrixWorld),S.color.copy(B).multiplyScalar(U),S.distance=z,S.coneCos=Math.cos(T.angle),S.penumbraCos=Math.cos(T.angle*(1-T.penumbra)),S.decay=T.decay,n.spot[x]=S;let D=T.shadow;if(T.map&&(n.spotLightMap[P]=T.map,P++,D.updateMatrices(T),T.castShadow&&A++),n.spotLightMatrix[x]=D.matrix,T.castShadow){let N=e.get(T);N.shadowIntensity=D.intensity,N.shadowBias=D.bias,N.shadowNormalBias=D.normalBias,N.shadowRadius=D.radius,N.shadowMapSize=D.mapSize,n.spotShadow[x]=N,n.spotShadowMap[x]=L,M++}x++}else if(T.isRectAreaLight){let S=t.get(T);S.color.copy(B).multiplyScalar(U),S.halfWidth.set(T.width*.5,0,0),S.halfHeight.set(0,T.height*.5,0),n.rectArea[f]=S,f++}else if(T.isPointLight){let S=t.get(T);if(S.color.copy(T.color).multiplyScalar(T.intensity),S.distance=T.distance,S.decay=T.decay,T.castShadow){let D=T.shadow,N=e.get(T);N.shadowIntensity=D.intensity,N.shadowBias=D.bias,N.shadowNormalBias=D.normalBias,N.shadowRadius=D.radius,N.shadowMapSize=D.mapSize,N.shadowCameraNear=D.camera.near,N.shadowCameraFar=D.camera.far,n.pointShadow[g]=N,n.pointShadowMap[g]=L,n.pointShadowMatrix[g]=T.shadow.matrix,y++}n.point[g]=S,g++}else if(T.isHemisphereLight){let S=t.get(T);S.skyColor.copy(T.color).multiplyScalar(U),S.groundColor.copy(T.groundColor).multiplyScalar(U),n.hemi[h]=S,h++}}f>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=pt.LTC_FLOAT_1,n.rectAreaLTC2=pt.LTC_FLOAT_2):(n.rectAreaLTC1=pt.LTC_HALF_1,n.rectAreaLTC2=pt.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=d,n.ambient[2]=p;let E=n.hash;(E.directionalLength!==m||E.pointLength!==g||E.spotLength!==x||E.rectAreaLength!==f||E.hemiLength!==h||E.numDirectionalShadows!==b||E.numPointShadows!==y||E.numSpotShadows!==M||E.numSpotMaps!==P||E.numLightProbes!==I)&&(n.directional.length=m,n.spot.length=x,n.rectArea.length=f,n.point.length=g,n.hemi.length=h,n.directionalShadow.length=b,n.directionalShadowMap.length=b,n.pointShadow.length=y,n.pointShadowMap.length=y,n.spotShadow.length=M,n.spotShadowMap.length=M,n.directionalShadowMatrix.length=b,n.pointShadowMatrix.length=y,n.spotLightMatrix.length=M+P-A,n.spotLightMap.length=P,n.numSpotLightShadowsWithMaps=A,n.numLightProbes=I,E.directionalLength=m,E.pointLength=g,E.spotLength=x,E.rectAreaLength=f,E.hemiLength=h,E.numDirectionalShadows=b,E.numPointShadows=y,E.numSpotShadows=M,E.numSpotMaps=P,E.numLightProbes=I,n.version=ax++)}function l(c,u){let d=0,p=0,m=0,g=0,x=0,f=u.matrixWorldInverse;for(let h=0,b=c.length;h<b;h++){let y=c[h];if(y.isDirectionalLight){let M=n.directional[d];M.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(f),d++}else if(y.isSpotLight){let M=n.spot[m];M.position.setFromMatrixPosition(y.matrixWorld),M.position.applyMatrix4(f),M.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(f),m++}else if(y.isRectAreaLight){let M=n.rectArea[g];M.position.setFromMatrixPosition(y.matrixWorld),M.position.applyMatrix4(f),a.identity(),r.copy(y.matrixWorld),r.premultiply(f),a.extractRotation(r),M.halfWidth.set(y.width*.5,0,0),M.halfHeight.set(0,y.height*.5,0),M.halfWidth.applyMatrix4(a),M.halfHeight.applyMatrix4(a),g++}else if(y.isPointLight){let M=n.point[p];M.position.setFromMatrixPosition(y.matrixWorld),M.position.applyMatrix4(f),p++}else if(y.isHemisphereLight){let M=n.hemi[x];M.direction.setFromMatrixPosition(y.matrixWorld),M.direction.transformDirection(f),x++}}}return{setup:o,setupView:l,state:n}}function qh(i){let t=new lx(i),e=[],n=[];function s(u){c.camera=u,e.length=0,n.length=0}function r(u){e.push(u)}function a(u){n.push(u)}function o(){t.setup(e)}function l(u){t.setupView(e,u)}let c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function cx(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new qh(i),t.set(s,[o])):r>=a.length?(o=new qh(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var Il=class extends Fi{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=ed,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Pl=class extends Fi{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},hx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ux=`uniform sampler2D shadow_pass;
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
}`;function fx(i,t,e){let n=new cr,s=new ft,r=new ft,a=new ne,o=new Il({depthPacking:nd}),l=new Pl,c={},u=e.maxTextureSize,d={[fi]:pe,[pe]:fi,[wn]:wn},p=new cn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ft},radius:{value:4}},vertexShader:hx,fragmentShader:ux}),m=p.clone();m.defines.HORIZONTAL_PASS=1;let g=new Ke;g.setAttribute("position",new $e(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Xt(g,p),f=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=iu;let h=this.type;this.render=function(A,I,E){if(f.enabled===!1||f.autoUpdate===!1&&f.needsUpdate===!1||A.length===0)return;let v=i.getRenderTarget(),_=i.getActiveCubeFace(),T=i.getActiveMipmapLevel(),B=i.state;B.setBlending(hi),B.buffers.color.setClear(1,1,1,1),B.buffers.depth.setTest(!0),B.setScissorTest(!1);let U=h!==Xn&&this.type===Xn,z=h===Xn&&this.type!==Xn;for(let L=0,S=A.length;L<S;L++){let D=A[L],N=D.shadow;if(N===void 0){console.warn("THREE.WebGLShadowMap:",D,"has no shadow.");continue}if(N.autoUpdate===!1&&N.needsUpdate===!1)continue;s.copy(N.mapSize);let k=N.getFrameExtents();if(s.multiply(k),r.copy(N.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/k.x),s.x=r.x*k.x,N.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/k.y),s.y=r.y*k.y,N.mapSize.y=r.y)),N.map===null||U===!0||z===!0){let at=this.type!==Xn?{minFilter:Je,magFilter:Je}:{};N.map!==null&&N.map.dispose(),N.map=new En(s.x,s.y,at),N.map.texture.name=D.name+".shadowMap",N.camera.updateProjectionMatrix()}i.setRenderTarget(N.map),i.clear();let Z=N.getViewportCount();for(let at=0;at<Z;at++){let wt=N.getViewport(at);a.set(r.x*wt.x,r.y*wt.y,r.x*wt.z,r.y*wt.w),B.viewport(a),N.updateMatrices(D,at),n=N.getFrustum(),M(I,E,N.camera,D,this.type)}N.isPointLightShadow!==!0&&this.type===Xn&&b(N,E),N.needsUpdate=!1}h=this.type,f.needsUpdate=!1,i.setRenderTarget(v,_,T)};function b(A,I){let E=t.update(x);p.defines.VSM_SAMPLES!==A.blurSamples&&(p.defines.VSM_SAMPLES=A.blurSamples,m.defines.VSM_SAMPLES=A.blurSamples,p.needsUpdate=!0,m.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new En(s.x,s.y)),p.uniforms.shadow_pass.value=A.map.texture,p.uniforms.resolution.value=A.mapSize,p.uniforms.radius.value=A.radius,i.setRenderTarget(A.mapPass),i.clear(),i.renderBufferDirect(I,null,E,p,x,null),m.uniforms.shadow_pass.value=A.mapPass.texture,m.uniforms.resolution.value=A.mapSize,m.uniforms.radius.value=A.radius,i.setRenderTarget(A.map),i.clear(),i.renderBufferDirect(I,null,E,m,x,null)}function y(A,I,E,v){let _=null,T=E.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(T!==void 0)_=T;else if(_=E.isPointLight===!0?l:o,i.localClippingEnabled&&I.clipShadows===!0&&Array.isArray(I.clippingPlanes)&&I.clippingPlanes.length!==0||I.displacementMap&&I.displacementScale!==0||I.alphaMap&&I.alphaTest>0||I.map&&I.alphaTest>0){let B=_.uuid,U=I.uuid,z=c[B];z===void 0&&(z={},c[B]=z);let L=z[U];L===void 0&&(L=_.clone(),z[U]=L,I.addEventListener("dispose",P)),_=L}if(_.visible=I.visible,_.wireframe=I.wireframe,v===Xn?_.side=I.shadowSide!==null?I.shadowSide:I.side:_.side=I.shadowSide!==null?I.shadowSide:d[I.side],_.alphaMap=I.alphaMap,_.alphaTest=I.alphaTest,_.map=I.map,_.clipShadows=I.clipShadows,_.clippingPlanes=I.clippingPlanes,_.clipIntersection=I.clipIntersection,_.displacementMap=I.displacementMap,_.displacementScale=I.displacementScale,_.displacementBias=I.displacementBias,_.wireframeLinewidth=I.wireframeLinewidth,_.linewidth=I.linewidth,E.isPointLight===!0&&_.isMeshDistanceMaterial===!0){let B=i.properties.get(_);B.light=E}return _}function M(A,I,E,v,_){if(A.visible===!1)return;if(A.layers.test(I.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&_===Xn)&&(!A.frustumCulled||n.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,A.matrixWorld);let U=t.update(A),z=A.material;if(Array.isArray(z)){let L=U.groups;for(let S=0,D=L.length;S<D;S++){let N=L[S],k=z[N.materialIndex];if(k&&k.visible){let Z=y(A,k,v,_);A.onBeforeShadow(i,A,I,E,U,Z,N),i.renderBufferDirect(E,null,U,Z,A,N),A.onAfterShadow(i,A,I,E,U,Z,N)}}}else if(z.visible){let L=y(A,z,v,_);A.onBeforeShadow(i,A,I,E,U,L,null),i.renderBufferDirect(E,null,U,L,A,null),A.onAfterShadow(i,A,I,E,U,L,null)}}let B=A.children;for(let U=0,z=B.length;U<z;U++)M(B[U],I,E,v,_)}function P(A){A.target.removeEventListener("dispose",P);for(let E in c){let v=c[E],_=A.target.uuid;_ in v&&(v[_].dispose(),delete v[_])}}}var dx={[No]:Fo,[Oo]:ko,[Bo]:Vo,[ys]:zo,[Fo]:No,[ko]:Oo,[Vo]:Bo,[zo]:ys};function px(i,t){function e(){let V=!1,_t=new ne,$=null,it=new ne(0,0,0,0);return{setMask:function(bt){$!==bt&&!V&&(i.colorMask(bt,bt,bt,bt),$=bt)},setLocked:function(bt){V=bt},setClear:function(bt,yt,kt,de,Ae){Ae===!0&&(bt*=de,yt*=de,kt*=de),_t.set(bt,yt,kt,de),it.equals(_t)===!1&&(i.clearColor(bt,yt,kt,de),it.copy(_t))},reset:function(){V=!1,$=null,it.set(-1,0,0,0)}}}function n(){let V=!1,_t=!1,$=null,it=null,bt=null;return{setReversed:function(yt){if(_t!==yt){let kt=t.get("EXT_clip_control");_t?kt.clipControlEXT(kt.LOWER_LEFT_EXT,kt.ZERO_TO_ONE_EXT):kt.clipControlEXT(kt.LOWER_LEFT_EXT,kt.NEGATIVE_ONE_TO_ONE_EXT);let de=bt;bt=null,this.setClear(de)}_t=yt},getReversed:function(){return _t},setTest:function(yt){yt?st(i.DEPTH_TEST):vt(i.DEPTH_TEST)},setMask:function(yt){$!==yt&&!V&&(i.depthMask(yt),$=yt)},setFunc:function(yt){if(_t&&(yt=dx[yt]),it!==yt){switch(yt){case No:i.depthFunc(i.NEVER);break;case Fo:i.depthFunc(i.ALWAYS);break;case Oo:i.depthFunc(i.LESS);break;case ys:i.depthFunc(i.LEQUAL);break;case Bo:i.depthFunc(i.EQUAL);break;case zo:i.depthFunc(i.GEQUAL);break;case ko:i.depthFunc(i.GREATER);break;case Vo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}it=yt}},setLocked:function(yt){V=yt},setClear:function(yt){bt!==yt&&(_t&&(yt=1-yt),i.clearDepth(yt),bt=yt)},reset:function(){V=!1,$=null,it=null,bt=null,_t=!1}}}function s(){let V=!1,_t=null,$=null,it=null,bt=null,yt=null,kt=null,de=null,Ae=null;return{setTest:function(te){V||(te?st(i.STENCIL_TEST):vt(i.STENCIL_TEST))},setMask:function(te){_t!==te&&!V&&(i.stencilMask(te),_t=te)},setFunc:function(te,vn,Bn){($!==te||it!==vn||bt!==Bn)&&(i.stencilFunc(te,vn,Bn),$=te,it=vn,bt=Bn)},setOp:function(te,vn,Bn){(yt!==te||kt!==vn||de!==Bn)&&(i.stencilOp(te,vn,Bn),yt=te,kt=vn,de=Bn)},setLocked:function(te){V=te},setClear:function(te){Ae!==te&&(i.clearStencil(te),Ae=te)},reset:function(){V=!1,_t=null,$=null,it=null,bt=null,yt=null,kt=null,de=null,Ae=null}}}let r=new e,a=new n,o=new s,l=new WeakMap,c=new WeakMap,u={},d={},p=new WeakMap,m=[],g=null,x=!1,f=null,h=null,b=null,y=null,M=null,P=null,A=null,I=new Bt(0,0,0),E=0,v=!1,_=null,T=null,B=null,U=null,z=null,L=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),S=!1,D=0,N=i.getParameter(i.VERSION);N.indexOf("WebGL")!==-1?(D=parseFloat(/^WebGL (\d)/.exec(N)[1]),S=D>=1):N.indexOf("OpenGL ES")!==-1&&(D=parseFloat(/^OpenGL ES (\d)/.exec(N)[1]),S=D>=2);let k=null,Z={},at=i.getParameter(i.SCISSOR_BOX),wt=i.getParameter(i.VIEWPORT),Lt=new ne().fromArray(at),Y=new ne().fromArray(wt);function nt(V,_t,$,it){let bt=new Uint8Array(4),yt=i.createTexture();i.bindTexture(V,yt),i.texParameteri(V,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(V,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let kt=0;kt<$;kt++)V===i.TEXTURE_3D||V===i.TEXTURE_2D_ARRAY?i.texImage3D(_t,0,i.RGBA,1,1,it,0,i.RGBA,i.UNSIGNED_BYTE,bt):i.texImage2D(_t+kt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,bt);return yt}let mt={};mt[i.TEXTURE_2D]=nt(i.TEXTURE_2D,i.TEXTURE_2D,1),mt[i.TEXTURE_CUBE_MAP]=nt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),mt[i.TEXTURE_2D_ARRAY]=nt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),mt[i.TEXTURE_3D]=nt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),st(i.DEPTH_TEST),a.setFunc(ys),Q(!1),ct(Yc),st(i.CULL_FACE),F(hi);function st(V){u[V]!==!0&&(i.enable(V),u[V]=!0)}function vt(V){u[V]!==!1&&(i.disable(V),u[V]=!1)}function Ut(V,_t){return d[V]!==_t?(i.bindFramebuffer(V,_t),d[V]=_t,V===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=_t),V===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=_t),!0):!1}function Ct(V,_t){let $=m,it=!1;if(V){$=p.get(_t),$===void 0&&($=[],p.set(_t,$));let bt=V.textures;if($.length!==bt.length||$[0]!==i.COLOR_ATTACHMENT0){for(let yt=0,kt=bt.length;yt<kt;yt++)$[yt]=i.COLOR_ATTACHMENT0+yt;$.length=bt.length,it=!0}}else $[0]!==i.BACK&&($[0]=i.BACK,it=!0);it&&i.drawBuffers($)}function Ft(V){return g!==V?(i.useProgram(V),g=V,!0):!1}let j={[Ii]:i.FUNC_ADD,[Cf]:i.FUNC_SUBTRACT,[Rf]:i.FUNC_REVERSE_SUBTRACT};j[If]=i.MIN,j[Pf]=i.MAX;let tt={[Df]:i.ZERO,[Lf]:i.ONE,[Uf]:i.SRC_COLOR,[Lo]:i.SRC_ALPHA,[kf]:i.SRC_ALPHA_SATURATE,[Bf]:i.DST_COLOR,[Ff]:i.DST_ALPHA,[Nf]:i.ONE_MINUS_SRC_COLOR,[Uo]:i.ONE_MINUS_SRC_ALPHA,[zf]:i.ONE_MINUS_DST_COLOR,[Of]:i.ONE_MINUS_DST_ALPHA,[Vf]:i.CONSTANT_COLOR,[Hf]:i.ONE_MINUS_CONSTANT_COLOR,[Gf]:i.CONSTANT_ALPHA,[Wf]:i.ONE_MINUS_CONSTANT_ALPHA};function F(V,_t,$,it,bt,yt,kt,de,Ae,te){if(V===hi){x===!0&&(vt(i.BLEND),x=!1);return}if(x===!1&&(st(i.BLEND),x=!0),V!==Af){if(V!==f||te!==v){if((h!==Ii||M!==Ii)&&(i.blendEquation(i.FUNC_ADD),h=Ii,M=Ii),te)switch(V){case gs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Zc:i.blendFunc(i.ONE,i.ONE);break;case Jc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case $c:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",V);break}else switch(V){case gs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Zc:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Jc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case $c:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",V);break}b=null,y=null,P=null,A=null,I.set(0,0,0),E=0,f=V,v=te}return}bt=bt||_t,yt=yt||$,kt=kt||it,(_t!==h||bt!==M)&&(i.blendEquationSeparate(j[_t],j[bt]),h=_t,M=bt),($!==b||it!==y||yt!==P||kt!==A)&&(i.blendFuncSeparate(tt[$],tt[it],tt[yt],tt[kt]),b=$,y=it,P=yt,A=kt),(de.equals(I)===!1||Ae!==E)&&(i.blendColor(de.r,de.g,de.b,Ae),I.copy(de),E=Ae),f=V,v=!1}function gt(V,_t){V.side===wn?vt(i.CULL_FACE):st(i.CULL_FACE);let $=V.side===pe;_t&&($=!$),Q($),V.blending===gs&&V.transparent===!1?F(hi):F(V.blending,V.blendEquation,V.blendSrc,V.blendDst,V.blendEquationAlpha,V.blendSrcAlpha,V.blendDstAlpha,V.blendColor,V.blendAlpha,V.premultipliedAlpha),a.setFunc(V.depthFunc),a.setTest(V.depthTest),a.setMask(V.depthWrite),r.setMask(V.colorWrite);let it=V.stencilWrite;o.setTest(it),it&&(o.setMask(V.stencilWriteMask),o.setFunc(V.stencilFunc,V.stencilRef,V.stencilFuncMask),o.setOp(V.stencilFail,V.stencilZFail,V.stencilZPass)),Tt(V.polygonOffset,V.polygonOffsetFactor,V.polygonOffsetUnits),V.alphaToCoverage===!0?st(i.SAMPLE_ALPHA_TO_COVERAGE):vt(i.SAMPLE_ALPHA_TO_COVERAGE)}function Q(V){_!==V&&(V?i.frontFace(i.CW):i.frontFace(i.CCW),_=V)}function ct(V){V!==Tf?(st(i.CULL_FACE),V!==T&&(V===Yc?i.cullFace(i.BACK):V===Ef?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):vt(i.CULL_FACE),T=V}function rt(V){V!==B&&(S&&i.lineWidth(V),B=V)}function Tt(V,_t,$){V?(st(i.POLYGON_OFFSET_FILL),(U!==_t||z!==$)&&(i.polygonOffset(_t,$),U=_t,z=$)):vt(i.POLYGON_OFFSET_FILL)}function ot(V){V?st(i.SCISSOR_TEST):vt(i.SCISSOR_TEST)}function R(V){V===void 0&&(V=i.TEXTURE0+L-1),k!==V&&(i.activeTexture(V),k=V)}function w(V,_t,$){$===void 0&&(k===null?$=i.TEXTURE0+L-1:$=k);let it=Z[$];it===void 0&&(it={type:void 0,texture:void 0},Z[$]=it),(it.type!==V||it.texture!==_t)&&(k!==$&&(i.activeTexture($),k=$),i.bindTexture(V,_t||mt[V]),it.type=V,it.texture=_t)}function H(){let V=Z[k];V!==void 0&&V.type!==void 0&&(i.bindTexture(V.type,null),V.type=void 0,V.texture=void 0)}function J(){try{i.compressedTexImage2D.apply(i,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function et(){try{i.compressedTexImage3D.apply(i,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function K(){try{i.texSubImage2D.apply(i,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function St(){try{i.texSubImage3D.apply(i,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function ht(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function xt(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function qt(){try{i.texStorage2D.apply(i,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function lt(){try{i.texStorage3D.apply(i,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Et(){try{i.texImage2D.apply(i,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Nt(){try{i.texImage3D.apply(i,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Ot(V){Lt.equals(V)===!1&&(i.scissor(V.x,V.y,V.z,V.w),Lt.copy(V))}function At(V){Y.equals(V)===!1&&(i.viewport(V.x,V.y,V.z,V.w),Y.copy(V))}function Yt(V,_t){let $=c.get(_t);$===void 0&&($=new WeakMap,c.set(_t,$));let it=$.get(V);it===void 0&&(it=i.getUniformBlockIndex(_t,V.name),$.set(V,it))}function Gt(V,_t){let it=c.get(_t).get(V);l.get(_t)!==it&&(i.uniformBlockBinding(_t,it,V.__bindingPointIndex),l.set(_t,it))}function se(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},k=null,Z={},d={},p=new WeakMap,m=[],g=null,x=!1,f=null,h=null,b=null,y=null,M=null,P=null,A=null,I=new Bt(0,0,0),E=0,v=!1,_=null,T=null,B=null,U=null,z=null,Lt.set(0,0,i.canvas.width,i.canvas.height),Y.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:st,disable:vt,bindFramebuffer:Ut,drawBuffers:Ct,useProgram:Ft,setBlending:F,setMaterial:gt,setFlipSided:Q,setCullFace:ct,setLineWidth:rt,setPolygonOffset:Tt,setScissorTest:ot,activeTexture:R,bindTexture:w,unbindTexture:H,compressedTexImage2D:J,compressedTexImage3D:et,texImage2D:Et,texImage3D:Nt,updateUBOMapping:Yt,uniformBlockBinding:Gt,texStorage2D:qt,texStorage3D:lt,texSubImage2D:K,texSubImage3D:St,compressedTexSubImage2D:ht,compressedTexSubImage3D:xt,scissor:Ot,viewport:At,reset:se}}function Yh(i,t,e,n){let s=mx(n);switch(e){case cu:return i*t;case uu:return i*t;case fu:return i*t*2;case _r:return i*t/s.components*s.byteLength;case rc:return i*t/s.components*s.byteLength;case du:return i*t*2/s.components*s.byteLength;case ac:return i*t*2/s.components*s.byteLength;case hu:return i*t*3/s.components*s.byteLength;case Tn:return i*t*4/s.components*s.byteLength;case oc:return i*t*4/s.components*s.byteLength;case na:case ia:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case sa:case ra:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case qo:case Zo:return Math.max(i,16)*Math.max(t,8)/4;case Xo:case Yo:return Math.max(i,8)*Math.max(t,8)/2;case Jo:case $o:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ko:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case jo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Qo:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case tl:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case el:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case nl:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case il:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case sl:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case rl:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case al:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case ol:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case ll:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case cl:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case hl:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case ul:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case aa:case fl:case dl:return Math.ceil(i/4)*Math.ceil(t/4)*16;case pu:case pl:return Math.ceil(i/4)*Math.ceil(t/4)*8;case ml:case gl:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function mx(i){switch(i){case $n:case au:return{byteLength:1,components:1};case lr:case ou:case xr:return{byteLength:2,components:1};case ic:case sc:return{byteLength:2,components:4};case Ui:case nc:case Dn:return{byteLength:4,components:1};case lu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function gx(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ft,u=new WeakMap,d,p=new WeakMap,m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(R,w){return m?new OffscreenCanvas(R,w):ca("canvas")}function x(R,w,H){let J=1,et=ot(R);if((et.width>H||et.height>H)&&(J=H/Math.max(et.width,et.height)),J<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let K=Math.floor(J*et.width),St=Math.floor(J*et.height);d===void 0&&(d=g(K,St));let ht=w?g(K,St):d;return ht.width=K,ht.height=St,ht.getContext("2d").drawImage(R,0,0,K,St),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+et.width+"x"+et.height+") to ("+K+"x"+St+")."),ht}else return"data"in R&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+et.width+"x"+et.height+")."),R;return R}function f(R){return R.generateMipmaps}function h(R){i.generateMipmap(R)}function b(R){return R.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?i.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function y(R,w,H,J,et=!1){if(R!==null){if(i[R]!==void 0)return i[R];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let K=w;if(w===i.RED&&(H===i.FLOAT&&(K=i.R32F),H===i.HALF_FLOAT&&(K=i.R16F),H===i.UNSIGNED_BYTE&&(K=i.R8)),w===i.RED_INTEGER&&(H===i.UNSIGNED_BYTE&&(K=i.R8UI),H===i.UNSIGNED_SHORT&&(K=i.R16UI),H===i.UNSIGNED_INT&&(K=i.R32UI),H===i.BYTE&&(K=i.R8I),H===i.SHORT&&(K=i.R16I),H===i.INT&&(K=i.R32I)),w===i.RG&&(H===i.FLOAT&&(K=i.RG32F),H===i.HALF_FLOAT&&(K=i.RG16F),H===i.UNSIGNED_BYTE&&(K=i.RG8)),w===i.RG_INTEGER&&(H===i.UNSIGNED_BYTE&&(K=i.RG8UI),H===i.UNSIGNED_SHORT&&(K=i.RG16UI),H===i.UNSIGNED_INT&&(K=i.RG32UI),H===i.BYTE&&(K=i.RG8I),H===i.SHORT&&(K=i.RG16I),H===i.INT&&(K=i.RG32I)),w===i.RGB_INTEGER&&(H===i.UNSIGNED_BYTE&&(K=i.RGB8UI),H===i.UNSIGNED_SHORT&&(K=i.RGB16UI),H===i.UNSIGNED_INT&&(K=i.RGB32UI),H===i.BYTE&&(K=i.RGB8I),H===i.SHORT&&(K=i.RGB16I),H===i.INT&&(K=i.RGB32I)),w===i.RGBA_INTEGER&&(H===i.UNSIGNED_BYTE&&(K=i.RGBA8UI),H===i.UNSIGNED_SHORT&&(K=i.RGBA16UI),H===i.UNSIGNED_INT&&(K=i.RGBA32UI),H===i.BYTE&&(K=i.RGBA8I),H===i.SHORT&&(K=i.RGBA16I),H===i.INT&&(K=i.RGBA32I)),w===i.RGB&&H===i.UNSIGNED_INT_5_9_9_9_REV&&(K=i.RGB9_E5),w===i.RGBA){let St=et?Na:Zt.getTransfer(J);H===i.FLOAT&&(K=i.RGBA32F),H===i.HALF_FLOAT&&(K=i.RGBA16F),H===i.UNSIGNED_BYTE&&(K=St===ee?i.SRGB8_ALPHA8:i.RGBA8),H===i.UNSIGNED_SHORT_4_4_4_4&&(K=i.RGBA4),H===i.UNSIGNED_SHORT_5_5_5_1&&(K=i.RGB5_A1)}return(K===i.R16F||K===i.R32F||K===i.RG16F||K===i.RG32F||K===i.RGBA16F||K===i.RGBA32F)&&t.get("EXT_color_buffer_float"),K}function M(R,w){let H;return R?w===null||w===Ui||w===Ss?H=i.DEPTH24_STENCIL8:w===Dn?H=i.DEPTH32F_STENCIL8:w===lr&&(H=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===Ui||w===Ss?H=i.DEPTH_COMPONENT24:w===Dn?H=i.DEPTH_COMPONENT32F:w===lr&&(H=i.DEPTH_COMPONENT16),H}function P(R,w){return f(R)===!0||R.isFramebufferTexture&&R.minFilter!==Je&&R.minFilter!==ln?Math.log2(Math.max(w.width,w.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?w.mipmaps.length:1}function A(R){let w=R.target;w.removeEventListener("dispose",A),E(w),w.isVideoTexture&&u.delete(w)}function I(R){let w=R.target;w.removeEventListener("dispose",I),_(w)}function E(R){let w=n.get(R);if(w.__webglInit===void 0)return;let H=R.source,J=p.get(H);if(J){let et=J[w.__cacheKey];et.usedTimes--,et.usedTimes===0&&v(R),Object.keys(J).length===0&&p.delete(H)}n.remove(R)}function v(R){let w=n.get(R);i.deleteTexture(w.__webglTexture);let H=R.source,J=p.get(H);delete J[w.__cacheKey],a.memory.textures--}function _(R){let w=n.get(R);if(R.depthTexture&&(R.depthTexture.dispose(),n.remove(R.depthTexture)),R.isWebGLCubeRenderTarget)for(let J=0;J<6;J++){if(Array.isArray(w.__webglFramebuffer[J]))for(let et=0;et<w.__webglFramebuffer[J].length;et++)i.deleteFramebuffer(w.__webglFramebuffer[J][et]);else i.deleteFramebuffer(w.__webglFramebuffer[J]);w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer[J])}else{if(Array.isArray(w.__webglFramebuffer))for(let J=0;J<w.__webglFramebuffer.length;J++)i.deleteFramebuffer(w.__webglFramebuffer[J]);else i.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&i.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let J=0;J<w.__webglColorRenderbuffer.length;J++)w.__webglColorRenderbuffer[J]&&i.deleteRenderbuffer(w.__webglColorRenderbuffer[J]);w.__webglDepthRenderbuffer&&i.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let H=R.textures;for(let J=0,et=H.length;J<et;J++){let K=n.get(H[J]);K.__webglTexture&&(i.deleteTexture(K.__webglTexture),a.memory.textures--),n.remove(H[J])}n.remove(R)}let T=0;function B(){T=0}function U(){let R=T;return R>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+s.maxTextures),T+=1,R}function z(R){let w=[];return w.push(R.wrapS),w.push(R.wrapT),w.push(R.wrapR||0),w.push(R.magFilter),w.push(R.minFilter),w.push(R.anisotropy),w.push(R.internalFormat),w.push(R.format),w.push(R.type),w.push(R.generateMipmaps),w.push(R.premultiplyAlpha),w.push(R.flipY),w.push(R.unpackAlignment),w.push(R.colorSpace),w.join()}function L(R,w){let H=n.get(R);if(R.isVideoTexture&&rt(R),R.isRenderTargetTexture===!1&&R.version>0&&H.__version!==R.version){let J=R.image;if(J===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(J.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Y(H,R,w);return}}e.bindTexture(i.TEXTURE_2D,H.__webglTexture,i.TEXTURE0+w)}function S(R,w){let H=n.get(R);if(R.version>0&&H.__version!==R.version){Y(H,R,w);return}e.bindTexture(i.TEXTURE_2D_ARRAY,H.__webglTexture,i.TEXTURE0+w)}function D(R,w){let H=n.get(R);if(R.version>0&&H.__version!==R.version){Y(H,R,w);return}e.bindTexture(i.TEXTURE_3D,H.__webglTexture,i.TEXTURE0+w)}function N(R,w){let H=n.get(R);if(R.version>0&&H.__version!==R.version){nt(H,R,w);return}e.bindTexture(i.TEXTURE_CUBE_MAP,H.__webglTexture,i.TEXTURE0+w)}let k={[or]:i.REPEAT,[Li]:i.CLAMP_TO_EDGE,[Wo]:i.MIRRORED_REPEAT},Z={[Je]:i.NEAREST,[td]:i.NEAREST_MIPMAP_NEAREST,[Ir]:i.NEAREST_MIPMAP_LINEAR,[ln]:i.LINEAR,[Qa]:i.LINEAR_MIPMAP_NEAREST,[Yn]:i.LINEAR_MIPMAP_LINEAR},at={[sd]:i.NEVER,[hd]:i.ALWAYS,[rd]:i.LESS,[gu]:i.LEQUAL,[ad]:i.EQUAL,[cd]:i.GEQUAL,[od]:i.GREATER,[ld]:i.NOTEQUAL};function wt(R,w){if(w.type===Dn&&t.has("OES_texture_float_linear")===!1&&(w.magFilter===ln||w.magFilter===Qa||w.magFilter===Ir||w.magFilter===Yn||w.minFilter===ln||w.minFilter===Qa||w.minFilter===Ir||w.minFilter===Yn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(R,i.TEXTURE_WRAP_S,k[w.wrapS]),i.texParameteri(R,i.TEXTURE_WRAP_T,k[w.wrapT]),(R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY)&&i.texParameteri(R,i.TEXTURE_WRAP_R,k[w.wrapR]),i.texParameteri(R,i.TEXTURE_MAG_FILTER,Z[w.magFilter]),i.texParameteri(R,i.TEXTURE_MIN_FILTER,Z[w.minFilter]),w.compareFunction&&(i.texParameteri(R,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(R,i.TEXTURE_COMPARE_FUNC,at[w.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===Je||w.minFilter!==Ir&&w.minFilter!==Yn||w.type===Dn&&t.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){let H=t.get("EXT_texture_filter_anisotropic");i.texParameterf(R,H.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function Lt(R,w){let H=!1;R.__webglInit===void 0&&(R.__webglInit=!0,w.addEventListener("dispose",A));let J=w.source,et=p.get(J);et===void 0&&(et={},p.set(J,et));let K=z(w);if(K!==R.__cacheKey){et[K]===void 0&&(et[K]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,H=!0),et[K].usedTimes++;let St=et[R.__cacheKey];St!==void 0&&(et[R.__cacheKey].usedTimes--,St.usedTimes===0&&v(w)),R.__cacheKey=K,R.__webglTexture=et[K].texture}return H}function Y(R,w,H){let J=i.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(J=i.TEXTURE_2D_ARRAY),w.isData3DTexture&&(J=i.TEXTURE_3D);let et=Lt(R,w),K=w.source;e.bindTexture(J,R.__webglTexture,i.TEXTURE0+H);let St=n.get(K);if(K.version!==St.__version||et===!0){e.activeTexture(i.TEXTURE0+H);let ht=Zt.getPrimaries(Zt.workingColorSpace),xt=w.colorSpace===ci?null:Zt.getPrimaries(w.colorSpace),qt=w.colorSpace===ci||ht===xt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,qt);let lt=x(w.image,!1,s.maxTextureSize);lt=Tt(w,lt);let Et=r.convert(w.format,w.colorSpace),Nt=r.convert(w.type),Ot=y(w.internalFormat,Et,Nt,w.colorSpace,w.isVideoTexture);wt(J,w);let At,Yt=w.mipmaps,Gt=w.isVideoTexture!==!0,se=St.__version===void 0||et===!0,V=K.dataReady,_t=P(w,lt);if(w.isDepthTexture)Ot=M(w.format===ws,w.type),se&&(Gt?e.texStorage2D(i.TEXTURE_2D,1,Ot,lt.width,lt.height):e.texImage2D(i.TEXTURE_2D,0,Ot,lt.width,lt.height,0,Et,Nt,null));else if(w.isDataTexture)if(Yt.length>0){Gt&&se&&e.texStorage2D(i.TEXTURE_2D,_t,Ot,Yt[0].width,Yt[0].height);for(let $=0,it=Yt.length;$<it;$++)At=Yt[$],Gt?V&&e.texSubImage2D(i.TEXTURE_2D,$,0,0,At.width,At.height,Et,Nt,At.data):e.texImage2D(i.TEXTURE_2D,$,Ot,At.width,At.height,0,Et,Nt,At.data);w.generateMipmaps=!1}else Gt?(se&&e.texStorage2D(i.TEXTURE_2D,_t,Ot,lt.width,lt.height),V&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,lt.width,lt.height,Et,Nt,lt.data)):e.texImage2D(i.TEXTURE_2D,0,Ot,lt.width,lt.height,0,Et,Nt,lt.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){Gt&&se&&e.texStorage3D(i.TEXTURE_2D_ARRAY,_t,Ot,Yt[0].width,Yt[0].height,lt.depth);for(let $=0,it=Yt.length;$<it;$++)if(At=Yt[$],w.format!==Tn)if(Et!==null)if(Gt){if(V)if(w.layerUpdates.size>0){let bt=Yh(At.width,At.height,w.format,w.type);for(let yt of w.layerUpdates){let kt=At.data.subarray(yt*bt/At.data.BYTES_PER_ELEMENT,(yt+1)*bt/At.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,$,0,0,yt,At.width,At.height,1,Et,kt)}w.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,$,0,0,0,At.width,At.height,lt.depth,Et,At.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,$,Ot,At.width,At.height,lt.depth,0,At.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Gt?V&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,$,0,0,0,At.width,At.height,lt.depth,Et,Nt,At.data):e.texImage3D(i.TEXTURE_2D_ARRAY,$,Ot,At.width,At.height,lt.depth,0,Et,Nt,At.data)}else{Gt&&se&&e.texStorage2D(i.TEXTURE_2D,_t,Ot,Yt[0].width,Yt[0].height);for(let $=0,it=Yt.length;$<it;$++)At=Yt[$],w.format!==Tn?Et!==null?Gt?V&&e.compressedTexSubImage2D(i.TEXTURE_2D,$,0,0,At.width,At.height,Et,At.data):e.compressedTexImage2D(i.TEXTURE_2D,$,Ot,At.width,At.height,0,At.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Gt?V&&e.texSubImage2D(i.TEXTURE_2D,$,0,0,At.width,At.height,Et,Nt,At.data):e.texImage2D(i.TEXTURE_2D,$,Ot,At.width,At.height,0,Et,Nt,At.data)}else if(w.isDataArrayTexture)if(Gt){if(se&&e.texStorage3D(i.TEXTURE_2D_ARRAY,_t,Ot,lt.width,lt.height,lt.depth),V)if(w.layerUpdates.size>0){let $=Yh(lt.width,lt.height,w.format,w.type);for(let it of w.layerUpdates){let bt=lt.data.subarray(it*$/lt.data.BYTES_PER_ELEMENT,(it+1)*$/lt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,it,lt.width,lt.height,1,Et,Nt,bt)}w.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,lt.width,lt.height,lt.depth,Et,Nt,lt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Ot,lt.width,lt.height,lt.depth,0,Et,Nt,lt.data);else if(w.isData3DTexture)Gt?(se&&e.texStorage3D(i.TEXTURE_3D,_t,Ot,lt.width,lt.height,lt.depth),V&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,lt.width,lt.height,lt.depth,Et,Nt,lt.data)):e.texImage3D(i.TEXTURE_3D,0,Ot,lt.width,lt.height,lt.depth,0,Et,Nt,lt.data);else if(w.isFramebufferTexture){if(se)if(Gt)e.texStorage2D(i.TEXTURE_2D,_t,Ot,lt.width,lt.height);else{let $=lt.width,it=lt.height;for(let bt=0;bt<_t;bt++)e.texImage2D(i.TEXTURE_2D,bt,Ot,$,it,0,Et,Nt,null),$>>=1,it>>=1}}else if(Yt.length>0){if(Gt&&se){let $=ot(Yt[0]);e.texStorage2D(i.TEXTURE_2D,_t,Ot,$.width,$.height)}for(let $=0,it=Yt.length;$<it;$++)At=Yt[$],Gt?V&&e.texSubImage2D(i.TEXTURE_2D,$,0,0,Et,Nt,At):e.texImage2D(i.TEXTURE_2D,$,Ot,Et,Nt,At);w.generateMipmaps=!1}else if(Gt){if(se){let $=ot(lt);e.texStorage2D(i.TEXTURE_2D,_t,Ot,$.width,$.height)}V&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Et,Nt,lt)}else e.texImage2D(i.TEXTURE_2D,0,Ot,Et,Nt,lt);f(w)&&h(J),St.__version=K.version,w.onUpdate&&w.onUpdate(w)}R.__version=w.version}function nt(R,w,H){if(w.image.length!==6)return;let J=Lt(R,w),et=w.source;e.bindTexture(i.TEXTURE_CUBE_MAP,R.__webglTexture,i.TEXTURE0+H);let K=n.get(et);if(et.version!==K.__version||J===!0){e.activeTexture(i.TEXTURE0+H);let St=Zt.getPrimaries(Zt.workingColorSpace),ht=w.colorSpace===ci?null:Zt.getPrimaries(w.colorSpace),xt=w.colorSpace===ci||St===ht?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,xt);let qt=w.isCompressedTexture||w.image[0].isCompressedTexture,lt=w.image[0]&&w.image[0].isDataTexture,Et=[];for(let it=0;it<6;it++)!qt&&!lt?Et[it]=x(w.image[it],!0,s.maxCubemapSize):Et[it]=lt?w.image[it].image:w.image[it],Et[it]=Tt(w,Et[it]);let Nt=Et[0],Ot=r.convert(w.format,w.colorSpace),At=r.convert(w.type),Yt=y(w.internalFormat,Ot,At,w.colorSpace),Gt=w.isVideoTexture!==!0,se=K.__version===void 0||J===!0,V=et.dataReady,_t=P(w,Nt);wt(i.TEXTURE_CUBE_MAP,w);let $;if(qt){Gt&&se&&e.texStorage2D(i.TEXTURE_CUBE_MAP,_t,Yt,Nt.width,Nt.height);for(let it=0;it<6;it++){$=Et[it].mipmaps;for(let bt=0;bt<$.length;bt++){let yt=$[bt];w.format!==Tn?Ot!==null?Gt?V&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,bt,0,0,yt.width,yt.height,Ot,yt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,bt,Yt,yt.width,yt.height,0,yt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Gt?V&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,bt,0,0,yt.width,yt.height,Ot,At,yt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,bt,Yt,yt.width,yt.height,0,Ot,At,yt.data)}}}else{if($=w.mipmaps,Gt&&se){$.length>0&&_t++;let it=ot(Et[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,_t,Yt,it.width,it.height)}for(let it=0;it<6;it++)if(lt){Gt?V&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,0,0,Et[it].width,Et[it].height,Ot,At,Et[it].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,Yt,Et[it].width,Et[it].height,0,Ot,At,Et[it].data);for(let bt=0;bt<$.length;bt++){let kt=$[bt].image[it].image;Gt?V&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,bt+1,0,0,kt.width,kt.height,Ot,At,kt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,bt+1,Yt,kt.width,kt.height,0,Ot,At,kt.data)}}else{Gt?V&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,0,0,Ot,At,Et[it]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,Yt,Ot,At,Et[it]);for(let bt=0;bt<$.length;bt++){let yt=$[bt];Gt?V&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,bt+1,0,0,Ot,At,yt.image[it]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,bt+1,Yt,Ot,At,yt.image[it])}}}f(w)&&h(i.TEXTURE_CUBE_MAP),K.__version=et.version,w.onUpdate&&w.onUpdate(w)}R.__version=w.version}function mt(R,w,H,J,et,K){let St=r.convert(H.format,H.colorSpace),ht=r.convert(H.type),xt=y(H.internalFormat,St,ht,H.colorSpace),qt=n.get(w),lt=n.get(H);if(lt.__renderTarget=w,!qt.__hasExternalTextures){let Et=Math.max(1,w.width>>K),Nt=Math.max(1,w.height>>K);et===i.TEXTURE_3D||et===i.TEXTURE_2D_ARRAY?e.texImage3D(et,K,xt,Et,Nt,w.depth,0,St,ht,null):e.texImage2D(et,K,xt,Et,Nt,0,St,ht,null)}e.bindFramebuffer(i.FRAMEBUFFER,R),ct(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,J,et,lt.__webglTexture,0,Q(w)):(et===i.TEXTURE_2D||et>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&et<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,J,et,lt.__webglTexture,K),e.bindFramebuffer(i.FRAMEBUFFER,null)}function st(R,w,H){if(i.bindRenderbuffer(i.RENDERBUFFER,R),w.depthBuffer){let J=w.depthTexture,et=J&&J.isDepthTexture?J.type:null,K=M(w.stencilBuffer,et),St=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ht=Q(w);ct(w)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ht,K,w.width,w.height):H?i.renderbufferStorageMultisample(i.RENDERBUFFER,ht,K,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,K,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,St,i.RENDERBUFFER,R)}else{let J=w.textures;for(let et=0;et<J.length;et++){let K=J[et],St=r.convert(K.format,K.colorSpace),ht=r.convert(K.type),xt=y(K.internalFormat,St,ht,K.colorSpace),qt=Q(w);H&&ct(w)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,qt,xt,w.width,w.height):ct(w)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,qt,xt,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,xt,w.width,w.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function vt(R,w){if(w&&w.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,R),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let J=n.get(w.depthTexture);J.__renderTarget=w,(!J.__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),L(w.depthTexture,0);let et=J.__webglTexture,K=Q(w);if(w.depthTexture.format===xs)ct(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,et,0,K):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,et,0);else if(w.depthTexture.format===ws)ct(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,et,0,K):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,et,0);else throw new Error("Unknown depthTexture format")}function Ut(R){let w=n.get(R),H=R.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==R.depthTexture){let J=R.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),J){let et=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,J.removeEventListener("dispose",et)};J.addEventListener("dispose",et),w.__depthDisposeCallback=et}w.__boundDepthTexture=J}if(R.depthTexture&&!w.__autoAllocateDepthBuffer){if(H)throw new Error("target.depthTexture not supported in Cube render targets");vt(w.__webglFramebuffer,R)}else if(H){w.__webglDepthbuffer=[];for(let J=0;J<6;J++)if(e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[J]),w.__webglDepthbuffer[J]===void 0)w.__webglDepthbuffer[J]=i.createRenderbuffer(),st(w.__webglDepthbuffer[J],R,!1);else{let et=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,K=w.__webglDepthbuffer[J];i.bindRenderbuffer(i.RENDERBUFFER,K),i.framebufferRenderbuffer(i.FRAMEBUFFER,et,i.RENDERBUFFER,K)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=i.createRenderbuffer(),st(w.__webglDepthbuffer,R,!1);else{let J=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,et=w.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,et),i.framebufferRenderbuffer(i.FRAMEBUFFER,J,i.RENDERBUFFER,et)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Ct(R,w,H){let J=n.get(R);w!==void 0&&mt(J.__webglFramebuffer,R,R.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),H!==void 0&&Ut(R)}function Ft(R){let w=R.texture,H=n.get(R),J=n.get(w);R.addEventListener("dispose",I);let et=R.textures,K=R.isWebGLCubeRenderTarget===!0,St=et.length>1;if(St||(J.__webglTexture===void 0&&(J.__webglTexture=i.createTexture()),J.__version=w.version,a.memory.textures++),K){H.__webglFramebuffer=[];for(let ht=0;ht<6;ht++)if(w.mipmaps&&w.mipmaps.length>0){H.__webglFramebuffer[ht]=[];for(let xt=0;xt<w.mipmaps.length;xt++)H.__webglFramebuffer[ht][xt]=i.createFramebuffer()}else H.__webglFramebuffer[ht]=i.createFramebuffer()}else{if(w.mipmaps&&w.mipmaps.length>0){H.__webglFramebuffer=[];for(let ht=0;ht<w.mipmaps.length;ht++)H.__webglFramebuffer[ht]=i.createFramebuffer()}else H.__webglFramebuffer=i.createFramebuffer();if(St)for(let ht=0,xt=et.length;ht<xt;ht++){let qt=n.get(et[ht]);qt.__webglTexture===void 0&&(qt.__webglTexture=i.createTexture(),a.memory.textures++)}if(R.samples>0&&ct(R)===!1){H.__webglMultisampledFramebuffer=i.createFramebuffer(),H.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let ht=0;ht<et.length;ht++){let xt=et[ht];H.__webglColorRenderbuffer[ht]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,H.__webglColorRenderbuffer[ht]);let qt=r.convert(xt.format,xt.colorSpace),lt=r.convert(xt.type),Et=y(xt.internalFormat,qt,lt,xt.colorSpace,R.isXRRenderTarget===!0),Nt=Q(R);i.renderbufferStorageMultisample(i.RENDERBUFFER,Nt,Et,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ht,i.RENDERBUFFER,H.__webglColorRenderbuffer[ht])}i.bindRenderbuffer(i.RENDERBUFFER,null),R.depthBuffer&&(H.__webglDepthRenderbuffer=i.createRenderbuffer(),st(H.__webglDepthRenderbuffer,R,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(K){e.bindTexture(i.TEXTURE_CUBE_MAP,J.__webglTexture),wt(i.TEXTURE_CUBE_MAP,w);for(let ht=0;ht<6;ht++)if(w.mipmaps&&w.mipmaps.length>0)for(let xt=0;xt<w.mipmaps.length;xt++)mt(H.__webglFramebuffer[ht][xt],R,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,xt);else mt(H.__webglFramebuffer[ht],R,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0);f(w)&&h(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(St){for(let ht=0,xt=et.length;ht<xt;ht++){let qt=et[ht],lt=n.get(qt);e.bindTexture(i.TEXTURE_2D,lt.__webglTexture),wt(i.TEXTURE_2D,qt),mt(H.__webglFramebuffer,R,qt,i.COLOR_ATTACHMENT0+ht,i.TEXTURE_2D,0),f(qt)&&h(i.TEXTURE_2D)}e.unbindTexture()}else{let ht=i.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(ht=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(ht,J.__webglTexture),wt(ht,w),w.mipmaps&&w.mipmaps.length>0)for(let xt=0;xt<w.mipmaps.length;xt++)mt(H.__webglFramebuffer[xt],R,w,i.COLOR_ATTACHMENT0,ht,xt);else mt(H.__webglFramebuffer,R,w,i.COLOR_ATTACHMENT0,ht,0);f(w)&&h(ht),e.unbindTexture()}R.depthBuffer&&Ut(R)}function j(R){let w=R.textures;for(let H=0,J=w.length;H<J;H++){let et=w[H];if(f(et)){let K=b(R),St=n.get(et).__webglTexture;e.bindTexture(K,St),h(K),e.unbindTexture()}}}let tt=[],F=[];function gt(R){if(R.samples>0){if(ct(R)===!1){let w=R.textures,H=R.width,J=R.height,et=i.COLOR_BUFFER_BIT,K=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,St=n.get(R),ht=w.length>1;if(ht)for(let xt=0;xt<w.length;xt++)e.bindFramebuffer(i.FRAMEBUFFER,St.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+xt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,St.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+xt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,St.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,St.__webglFramebuffer);for(let xt=0;xt<w.length;xt++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(et|=i.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(et|=i.STENCIL_BUFFER_BIT)),ht){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,St.__webglColorRenderbuffer[xt]);let qt=n.get(w[xt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,qt,0)}i.blitFramebuffer(0,0,H,J,0,0,H,J,et,i.NEAREST),l===!0&&(tt.length=0,F.length=0,tt.push(i.COLOR_ATTACHMENT0+xt),R.depthBuffer&&R.resolveDepthBuffer===!1&&(tt.push(K),F.push(K),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,F)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,tt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ht)for(let xt=0;xt<w.length;xt++){e.bindFramebuffer(i.FRAMEBUFFER,St.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+xt,i.RENDERBUFFER,St.__webglColorRenderbuffer[xt]);let qt=n.get(w[xt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,St.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+xt,i.TEXTURE_2D,qt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,St.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.resolveDepthBuffer===!1&&l){let w=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[w])}}}function Q(R){return Math.min(s.maxSamples,R.samples)}function ct(R){let w=n.get(R);return R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function rt(R){let w=a.render.frame;u.get(R)!==w&&(u.set(R,w),R.update())}function Tt(R,w){let H=R.colorSpace,J=R.format,et=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||H!==Ds&&H!==ci&&(Zt.getTransfer(H)===ee?(J!==Tn||et!==$n)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",H)),w}function ot(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=U,this.resetTextureUnits=B,this.setTexture2D=L,this.setTexture2DArray=S,this.setTexture3D=D,this.setTextureCube=N,this.rebindTextures=Ct,this.setupRenderTarget=Ft,this.updateRenderTargetMipmap=j,this.updateMultisampleRenderTarget=gt,this.setupDepthRenderbuffer=Ut,this.setupFrameBufferTexture=mt,this.useMultisampledRTT=ct}function xx(i,t){function e(n,s=ci){let r,a=Zt.getTransfer(s);if(n===$n)return i.UNSIGNED_BYTE;if(n===ic)return i.UNSIGNED_SHORT_4_4_4_4;if(n===sc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===lu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===au)return i.BYTE;if(n===ou)return i.SHORT;if(n===lr)return i.UNSIGNED_SHORT;if(n===nc)return i.INT;if(n===Ui)return i.UNSIGNED_INT;if(n===Dn)return i.FLOAT;if(n===xr)return i.HALF_FLOAT;if(n===cu)return i.ALPHA;if(n===hu)return i.RGB;if(n===Tn)return i.RGBA;if(n===uu)return i.LUMINANCE;if(n===fu)return i.LUMINANCE_ALPHA;if(n===xs)return i.DEPTH_COMPONENT;if(n===ws)return i.DEPTH_STENCIL;if(n===_r)return i.RED;if(n===rc)return i.RED_INTEGER;if(n===du)return i.RG;if(n===ac)return i.RG_INTEGER;if(n===oc)return i.RGBA_INTEGER;if(n===na||n===ia||n===sa||n===ra)if(a===ee)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===na)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ia)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===sa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ra)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===na)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ia)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===sa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ra)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Xo||n===qo||n===Yo||n===Zo)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Xo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===qo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Yo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Zo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Jo||n===$o||n===Ko)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Jo||n===$o)return a===ee?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Ko)return a===ee?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===jo||n===Qo||n===tl||n===el||n===nl||n===il||n===sl||n===rl||n===al||n===ol||n===ll||n===cl||n===hl||n===ul)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===jo)return a===ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Qo)return a===ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===tl)return a===ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===el)return a===ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===nl)return a===ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===il)return a===ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===sl)return a===ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===rl)return a===ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===al)return a===ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ol)return a===ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ll)return a===ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===cl)return a===ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===hl)return a===ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===ul)return a===ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===aa||n===fl||n===dl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===aa)return a===ee?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===fl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===dl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===pu||n===pl||n===ml||n===gl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===aa)return r.COMPRESSED_RED_RGTC1_EXT;if(n===pl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ml)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===gl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ss?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Dl=class extends Te{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},Be=class extends ve{constructor(){super(),this.isGroup=!0,this.type="Group"}},_x={type:"move"},ir=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Be,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Be,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new O,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new O),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Be,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new O,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new O),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let x of t.hand.values()){let f=e.getJointPose(x,n),h=this._getHandJoint(c,x);f!==null&&(h.matrix.fromArray(f.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,h.jointRadius=f.radius),h.visible=f!==null}let u=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],p=u.position.distanceTo(d.position),m=.02,g=.005;c.inputState.pinching&&p>m+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&p<=m-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(_x)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Be;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},vx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,yx=`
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

}`,Ll=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let s=new ze,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new cn({vertexShader:vx,fragmentShader:yx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Xt(new hn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ul=class extends di{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,u=null,d=null,p=null,m=null,g=null,x=new Ll,f=e.getContextAttributes(),h=null,b=null,y=[],M=[],P=new ft,A=null,I=new Te;I.viewport=new ne;let E=new Te;E.viewport=new ne;let v=[I,E],_=new Dl,T=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let nt=y[Y];return nt===void 0&&(nt=new ir,y[Y]=nt),nt.getTargetRaySpace()},this.getControllerGrip=function(Y){let nt=y[Y];return nt===void 0&&(nt=new ir,y[Y]=nt),nt.getGripSpace()},this.getHand=function(Y){let nt=y[Y];return nt===void 0&&(nt=new ir,y[Y]=nt),nt.getHandSpace()};function U(Y){let nt=M.indexOf(Y.inputSource);if(nt===-1)return;let mt=y[nt];mt!==void 0&&(mt.update(Y.inputSource,Y.frame,c||a),mt.dispatchEvent({type:Y.type,data:Y.inputSource}))}function z(){s.removeEventListener("select",U),s.removeEventListener("selectstart",U),s.removeEventListener("selectend",U),s.removeEventListener("squeeze",U),s.removeEventListener("squeezestart",U),s.removeEventListener("squeezeend",U),s.removeEventListener("end",z),s.removeEventListener("inputsourceschange",L);for(let Y=0;Y<y.length;Y++){let nt=M[Y];nt!==null&&(M[Y]=null,y[Y].disconnect(nt))}T=null,B=null,x.reset(),t.setRenderTarget(h),m=null,p=null,d=null,s=null,b=null,Lt.stop(),n.isPresenting=!1,t.setPixelRatio(A),t.setSize(P.width,P.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){r=Y,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){o=Y,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Y){c=Y},this.getBaseLayer=function(){return p!==null?p:m},this.getBinding=function(){return d},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(Y){if(s=Y,s!==null){if(h=t.getRenderTarget(),s.addEventListener("select",U),s.addEventListener("selectstart",U),s.addEventListener("selectend",U),s.addEventListener("squeeze",U),s.addEventListener("squeezestart",U),s.addEventListener("squeezeend",U),s.addEventListener("end",z),s.addEventListener("inputsourceschange",L),f.xrCompatible!==!0&&await e.makeXRCompatible(),A=t.getPixelRatio(),t.getSize(P),s.renderState.layers===void 0){let nt={antialias:f.antialias,alpha:!0,depth:f.depth,stencil:f.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(s,e,nt),s.updateRenderState({baseLayer:m}),t.setPixelRatio(1),t.setSize(m.framebufferWidth,m.framebufferHeight,!1),b=new En(m.framebufferWidth,m.framebufferHeight,{format:Tn,type:$n,colorSpace:t.outputColorSpace,stencilBuffer:f.stencil})}else{let nt=null,mt=null,st=null;f.depth&&(st=f.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,nt=f.stencil?ws:xs,mt=f.stencil?Ss:Ui);let vt={colorFormat:e.RGBA8,depthFormat:st,scaleFactor:r};d=new XRWebGLBinding(s,e),p=d.createProjectionLayer(vt),s.updateRenderState({layers:[p]}),t.setPixelRatio(1),t.setSize(p.textureWidth,p.textureHeight,!1),b=new En(p.textureWidth,p.textureHeight,{format:Tn,type:$n,depthTexture:new Cs(p.textureWidth,p.textureHeight,mt,void 0,void 0,void 0,void 0,void 0,void 0,nt),stencilBuffer:f.stencil,colorSpace:t.outputColorSpace,samples:f.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Lt.setContext(s),Lt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function L(Y){for(let nt=0;nt<Y.removed.length;nt++){let mt=Y.removed[nt],st=M.indexOf(mt);st>=0&&(M[st]=null,y[st].disconnect(mt))}for(let nt=0;nt<Y.added.length;nt++){let mt=Y.added[nt],st=M.indexOf(mt);if(st===-1){for(let Ut=0;Ut<y.length;Ut++)if(Ut>=M.length){M.push(mt),st=Ut;break}else if(M[Ut]===null){M[Ut]=mt,st=Ut;break}if(st===-1)break}let vt=y[st];vt&&vt.connect(mt)}}let S=new O,D=new O;function N(Y,nt,mt){S.setFromMatrixPosition(nt.matrixWorld),D.setFromMatrixPosition(mt.matrixWorld);let st=S.distanceTo(D),vt=nt.projectionMatrix.elements,Ut=mt.projectionMatrix.elements,Ct=vt[14]/(vt[10]-1),Ft=vt[14]/(vt[10]+1),j=(vt[9]+1)/vt[5],tt=(vt[9]-1)/vt[5],F=(vt[8]-1)/vt[0],gt=(Ut[8]+1)/Ut[0],Q=Ct*F,ct=Ct*gt,rt=st/(-F+gt),Tt=rt*-F;if(nt.matrixWorld.decompose(Y.position,Y.quaternion,Y.scale),Y.translateX(Tt),Y.translateZ(rt),Y.matrixWorld.compose(Y.position,Y.quaternion,Y.scale),Y.matrixWorldInverse.copy(Y.matrixWorld).invert(),vt[10]===-1)Y.projectionMatrix.copy(nt.projectionMatrix),Y.projectionMatrixInverse.copy(nt.projectionMatrixInverse);else{let ot=Ct+rt,R=Ft+rt,w=Q-Tt,H=ct+(st-Tt),J=j*Ft/R*ot,et=tt*Ft/R*ot;Y.projectionMatrix.makePerspective(w,H,J,et,ot,R),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert()}}function k(Y,nt){nt===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(nt.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(s===null)return;let nt=Y.near,mt=Y.far;x.texture!==null&&(x.depthNear>0&&(nt=x.depthNear),x.depthFar>0&&(mt=x.depthFar)),_.near=E.near=I.near=nt,_.far=E.far=I.far=mt,(T!==_.near||B!==_.far)&&(s.updateRenderState({depthNear:_.near,depthFar:_.far}),T=_.near,B=_.far),I.layers.mask=Y.layers.mask|2,E.layers.mask=Y.layers.mask|4,_.layers.mask=I.layers.mask|E.layers.mask;let st=Y.parent,vt=_.cameras;k(_,st);for(let Ut=0;Ut<vt.length;Ut++)k(vt[Ut],st);vt.length===2?N(_,I,E):_.projectionMatrix.copy(I.projectionMatrix),Z(Y,_,st)};function Z(Y,nt,mt){mt===null?Y.matrix.copy(nt.matrixWorld):(Y.matrix.copy(mt.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(nt.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(nt.projectionMatrix),Y.projectionMatrixInverse.copy(nt.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=Ts*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return _},this.getFoveation=function(){if(!(p===null&&m===null))return l},this.setFoveation=function(Y){l=Y,p!==null&&(p.fixedFoveation=Y),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=Y)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(_)};let at=null;function wt(Y,nt){if(u=nt.getViewerPose(c||a),g=nt,u!==null){let mt=u.views;m!==null&&(t.setRenderTargetFramebuffer(b,m.framebuffer),t.setRenderTarget(b));let st=!1;mt.length!==_.cameras.length&&(_.cameras.length=0,st=!0);for(let Ut=0;Ut<mt.length;Ut++){let Ct=mt[Ut],Ft=null;if(m!==null)Ft=m.getViewport(Ct);else{let tt=d.getViewSubImage(p,Ct);Ft=tt.viewport,Ut===0&&(t.setRenderTargetTextures(b,tt.colorTexture,p.ignoreDepthValues?void 0:tt.depthStencilTexture),t.setRenderTarget(b))}let j=v[Ut];j===void 0&&(j=new Te,j.layers.enable(Ut),j.viewport=new ne,v[Ut]=j),j.matrix.fromArray(Ct.transform.matrix),j.matrix.decompose(j.position,j.quaternion,j.scale),j.projectionMatrix.fromArray(Ct.projectionMatrix),j.projectionMatrixInverse.copy(j.projectionMatrix).invert(),j.viewport.set(Ft.x,Ft.y,Ft.width,Ft.height),Ut===0&&(_.matrix.copy(j.matrix),_.matrix.decompose(_.position,_.quaternion,_.scale)),st===!0&&_.cameras.push(j)}let vt=s.enabledFeatures;if(vt&&vt.includes("depth-sensing")){let Ut=d.getDepthInformation(mt[0]);Ut&&Ut.isValid&&Ut.texture&&x.init(t,Ut,s.renderState)}}for(let mt=0;mt<y.length;mt++){let st=M[mt],vt=y[mt];st!==null&&vt!==void 0&&vt.update(st,nt,c||a)}at&&at(Y,nt),nt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:nt}),g=null}let Lt=new yu;Lt.setAnimationLoop(wt),this.setAnimationLoop=function(Y){at=Y},this.dispose=function(){}}},Ci=new Fe,Mx=new Kt;function bx(i,t){function e(f,h){f.matrixAutoUpdate===!0&&f.updateMatrix(),h.value.copy(f.matrix)}function n(f,h){h.color.getRGB(f.fogColor.value,vu(i)),h.isFog?(f.fogNear.value=h.near,f.fogFar.value=h.far):h.isFogExp2&&(f.fogDensity.value=h.density)}function s(f,h,b,y,M){h.isMeshBasicMaterial||h.isMeshLambertMaterial?r(f,h):h.isMeshToonMaterial?(r(f,h),d(f,h)):h.isMeshPhongMaterial?(r(f,h),u(f,h)):h.isMeshStandardMaterial?(r(f,h),p(f,h),h.isMeshPhysicalMaterial&&m(f,h,M)):h.isMeshMatcapMaterial?(r(f,h),g(f,h)):h.isMeshDepthMaterial?r(f,h):h.isMeshDistanceMaterial?(r(f,h),x(f,h)):h.isMeshNormalMaterial?r(f,h):h.isLineBasicMaterial?(a(f,h),h.isLineDashedMaterial&&o(f,h)):h.isPointsMaterial?l(f,h,b,y):h.isSpriteMaterial?c(f,h):h.isShadowMaterial?(f.color.value.copy(h.color),f.opacity.value=h.opacity):h.isShaderMaterial&&(h.uniformsNeedUpdate=!1)}function r(f,h){f.opacity.value=h.opacity,h.color&&f.diffuse.value.copy(h.color),h.emissive&&f.emissive.value.copy(h.emissive).multiplyScalar(h.emissiveIntensity),h.map&&(f.map.value=h.map,e(h.map,f.mapTransform)),h.alphaMap&&(f.alphaMap.value=h.alphaMap,e(h.alphaMap,f.alphaMapTransform)),h.bumpMap&&(f.bumpMap.value=h.bumpMap,e(h.bumpMap,f.bumpMapTransform),f.bumpScale.value=h.bumpScale,h.side===pe&&(f.bumpScale.value*=-1)),h.normalMap&&(f.normalMap.value=h.normalMap,e(h.normalMap,f.normalMapTransform),f.normalScale.value.copy(h.normalScale),h.side===pe&&f.normalScale.value.negate()),h.displacementMap&&(f.displacementMap.value=h.displacementMap,e(h.displacementMap,f.displacementMapTransform),f.displacementScale.value=h.displacementScale,f.displacementBias.value=h.displacementBias),h.emissiveMap&&(f.emissiveMap.value=h.emissiveMap,e(h.emissiveMap,f.emissiveMapTransform)),h.specularMap&&(f.specularMap.value=h.specularMap,e(h.specularMap,f.specularMapTransform)),h.alphaTest>0&&(f.alphaTest.value=h.alphaTest);let b=t.get(h),y=b.envMap,M=b.envMapRotation;y&&(f.envMap.value=y,Ci.copy(M),Ci.x*=-1,Ci.y*=-1,Ci.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(Ci.y*=-1,Ci.z*=-1),f.envMapRotation.value.setFromMatrix4(Mx.makeRotationFromEuler(Ci)),f.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,f.reflectivity.value=h.reflectivity,f.ior.value=h.ior,f.refractionRatio.value=h.refractionRatio),h.lightMap&&(f.lightMap.value=h.lightMap,f.lightMapIntensity.value=h.lightMapIntensity,e(h.lightMap,f.lightMapTransform)),h.aoMap&&(f.aoMap.value=h.aoMap,f.aoMapIntensity.value=h.aoMapIntensity,e(h.aoMap,f.aoMapTransform))}function a(f,h){f.diffuse.value.copy(h.color),f.opacity.value=h.opacity,h.map&&(f.map.value=h.map,e(h.map,f.mapTransform))}function o(f,h){f.dashSize.value=h.dashSize,f.totalSize.value=h.dashSize+h.gapSize,f.scale.value=h.scale}function l(f,h,b,y){f.diffuse.value.copy(h.color),f.opacity.value=h.opacity,f.size.value=h.size*b,f.scale.value=y*.5,h.map&&(f.map.value=h.map,e(h.map,f.uvTransform)),h.alphaMap&&(f.alphaMap.value=h.alphaMap,e(h.alphaMap,f.alphaMapTransform)),h.alphaTest>0&&(f.alphaTest.value=h.alphaTest)}function c(f,h){f.diffuse.value.copy(h.color),f.opacity.value=h.opacity,f.rotation.value=h.rotation,h.map&&(f.map.value=h.map,e(h.map,f.mapTransform)),h.alphaMap&&(f.alphaMap.value=h.alphaMap,e(h.alphaMap,f.alphaMapTransform)),h.alphaTest>0&&(f.alphaTest.value=h.alphaTest)}function u(f,h){f.specular.value.copy(h.specular),f.shininess.value=Math.max(h.shininess,1e-4)}function d(f,h){h.gradientMap&&(f.gradientMap.value=h.gradientMap)}function p(f,h){f.metalness.value=h.metalness,h.metalnessMap&&(f.metalnessMap.value=h.metalnessMap,e(h.metalnessMap,f.metalnessMapTransform)),f.roughness.value=h.roughness,h.roughnessMap&&(f.roughnessMap.value=h.roughnessMap,e(h.roughnessMap,f.roughnessMapTransform)),h.envMap&&(f.envMapIntensity.value=h.envMapIntensity)}function m(f,h,b){f.ior.value=h.ior,h.sheen>0&&(f.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),f.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(f.sheenColorMap.value=h.sheenColorMap,e(h.sheenColorMap,f.sheenColorMapTransform)),h.sheenRoughnessMap&&(f.sheenRoughnessMap.value=h.sheenRoughnessMap,e(h.sheenRoughnessMap,f.sheenRoughnessMapTransform))),h.clearcoat>0&&(f.clearcoat.value=h.clearcoat,f.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(f.clearcoatMap.value=h.clearcoatMap,e(h.clearcoatMap,f.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(f.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,e(h.clearcoatRoughnessMap,f.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(f.clearcoatNormalMap.value=h.clearcoatNormalMap,e(h.clearcoatNormalMap,f.clearcoatNormalMapTransform),f.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===pe&&f.clearcoatNormalScale.value.negate())),h.dispersion>0&&(f.dispersion.value=h.dispersion),h.iridescence>0&&(f.iridescence.value=h.iridescence,f.iridescenceIOR.value=h.iridescenceIOR,f.iridescenceThicknessMinimum.value=h.iridescenceThicknessRange[0],f.iridescenceThicknessMaximum.value=h.iridescenceThicknessRange[1],h.iridescenceMap&&(f.iridescenceMap.value=h.iridescenceMap,e(h.iridescenceMap,f.iridescenceMapTransform)),h.iridescenceThicknessMap&&(f.iridescenceThicknessMap.value=h.iridescenceThicknessMap,e(h.iridescenceThicknessMap,f.iridescenceThicknessMapTransform))),h.transmission>0&&(f.transmission.value=h.transmission,f.transmissionSamplerMap.value=b.texture,f.transmissionSamplerSize.value.set(b.width,b.height),h.transmissionMap&&(f.transmissionMap.value=h.transmissionMap,e(h.transmissionMap,f.transmissionMapTransform)),f.thickness.value=h.thickness,h.thicknessMap&&(f.thicknessMap.value=h.thicknessMap,e(h.thicknessMap,f.thicknessMapTransform)),f.attenuationDistance.value=h.attenuationDistance,f.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(f.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(f.anisotropyMap.value=h.anisotropyMap,e(h.anisotropyMap,f.anisotropyMapTransform))),f.specularIntensity.value=h.specularIntensity,f.specularColor.value.copy(h.specularColor),h.specularColorMap&&(f.specularColorMap.value=h.specularColorMap,e(h.specularColorMap,f.specularColorMapTransform)),h.specularIntensityMap&&(f.specularIntensityMap.value=h.specularIntensityMap,e(h.specularIntensityMap,f.specularIntensityMapTransform))}function g(f,h){h.matcap&&(f.matcap.value=h.matcap)}function x(f,h){let b=t.get(h).light;f.referencePosition.value.setFromMatrixPosition(b.matrixWorld),f.nearDistance.value=b.shadow.camera.near,f.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Sx(i,t,e,n){let s={},r={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(b,y){let M=y.program;n.uniformBlockBinding(b,M)}function c(b,y){let M=s[b.id];M===void 0&&(g(b),M=u(b),s[b.id]=M,b.addEventListener("dispose",f));let P=y.program;n.updateUBOMapping(b,P);let A=t.render.frame;r[b.id]!==A&&(p(b),r[b.id]=A)}function u(b){let y=d();b.__bindingPointIndex=y;let M=i.createBuffer(),P=b.__size,A=b.usage;return i.bindBuffer(i.UNIFORM_BUFFER,M),i.bufferData(i.UNIFORM_BUFFER,P,A),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,y,M),M}function d(){for(let b=0;b<o;b++)if(a.indexOf(b)===-1)return a.push(b),b;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function p(b){let y=s[b.id],M=b.uniforms,P=b.__cache;i.bindBuffer(i.UNIFORM_BUFFER,y);for(let A=0,I=M.length;A<I;A++){let E=Array.isArray(M[A])?M[A]:[M[A]];for(let v=0,_=E.length;v<_;v++){let T=E[v];if(m(T,A,v,P)===!0){let B=T.__offset,U=Array.isArray(T.value)?T.value:[T.value],z=0;for(let L=0;L<U.length;L++){let S=U[L],D=x(S);typeof S=="number"||typeof S=="boolean"?(T.__data[0]=S,i.bufferSubData(i.UNIFORM_BUFFER,B+z,T.__data)):S.isMatrix3?(T.__data[0]=S.elements[0],T.__data[1]=S.elements[1],T.__data[2]=S.elements[2],T.__data[3]=0,T.__data[4]=S.elements[3],T.__data[5]=S.elements[4],T.__data[6]=S.elements[5],T.__data[7]=0,T.__data[8]=S.elements[6],T.__data[9]=S.elements[7],T.__data[10]=S.elements[8],T.__data[11]=0):(S.toArray(T.__data,z),z+=D.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,B,T.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function m(b,y,M,P){let A=b.value,I=y+"_"+M;if(P[I]===void 0)return typeof A=="number"||typeof A=="boolean"?P[I]=A:P[I]=A.clone(),!0;{let E=P[I];if(typeof A=="number"||typeof A=="boolean"){if(E!==A)return P[I]=A,!0}else if(E.equals(A)===!1)return E.copy(A),!0}return!1}function g(b){let y=b.uniforms,M=0,P=16;for(let I=0,E=y.length;I<E;I++){let v=Array.isArray(y[I])?y[I]:[y[I]];for(let _=0,T=v.length;_<T;_++){let B=v[_],U=Array.isArray(B.value)?B.value:[B.value];for(let z=0,L=U.length;z<L;z++){let S=U[z],D=x(S),N=M%P,k=N%D.boundary,Z=N+k;M+=k,Z!==0&&P-Z<D.storage&&(M+=P-Z),B.__data=new Float32Array(D.storage/Float32Array.BYTES_PER_ELEMENT),B.__offset=M,M+=D.storage}}}let A=M%P;return A>0&&(M+=P-A),b.__size=M,b.__cache={},this}function x(b){let y={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(y.boundary=4,y.storage=4):b.isVector2?(y.boundary=8,y.storage=8):b.isVector3||b.isColor?(y.boundary=16,y.storage=12):b.isVector4?(y.boundary=16,y.storage=16):b.isMatrix3?(y.boundary=48,y.storage=48):b.isMatrix4?(y.boundary=64,y.storage=64):b.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",b),y}function f(b){let y=b.target;y.removeEventListener("dispose",f);let M=a.indexOf(y.__bindingPointIndex);a.splice(M,1),i.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function h(){for(let b in s)i.deleteBuffer(s[b]);a=[],s={},r={}}return{bind:l,update:c,dispose:h}}var _a=class{constructor(t={}){let{canvas:e=Ad(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reverseDepthBuffer:p=!1}=t;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=a;let g=new Uint32Array(4),x=new Int32Array(4),f=null,h=null,b=[],y=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Ie,this.toneMapping=ui,this.toneMappingExposure=1;let M=this,P=!1,A=0,I=0,E=null,v=-1,_=null,T=new ne,B=new ne,U=null,z=new Bt(0),L=0,S=e.width,D=e.height,N=1,k=null,Z=null,at=new ne(0,0,S,D),wt=new ne(0,0,S,D),Lt=!1,Y=new cr,nt=!1,mt=!1,st=new Kt,vt=new Kt,Ut=new O,Ct=new ne,Ft={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},j=!1;function tt(){return E===null?N:1}let F=n;function gt(C,G){return e.getContext(C,G)}try{let C={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r170"),e.addEventListener("webglcontextlost",it,!1),e.addEventListener("webglcontextrestored",bt,!1),e.addEventListener("webglcontextcreationerror",yt,!1),F===null){let G="webgl2";if(F=gt(G,C),F===null)throw gt(G)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(C){throw console.error("THREE.WebGLRenderer: "+C.message),C}let Q,ct,rt,Tt,ot,R,w,H,J,et,K,St,ht,xt,qt,lt,Et,Nt,Ot,At,Yt,Gt,se,V;function _t(){Q=new z0(F),Q.init(),Gt=new xx(F,Q),ct=new L0(F,Q,t,Gt),rt=new px(F,Q),ct.reverseDepthBuffer&&p&&rt.buffers.depth.setReversed(!0),Tt=new H0(F),ot=new ex,R=new gx(F,Q,rt,ot,ct,Gt,Tt),w=new N0(M),H=new B0(M),J=new Jd(F),se=new P0(F,J),et=new k0(F,J,Tt,se),K=new W0(F,et,J,Tt),Ot=new G0(F,ct,R),lt=new U0(ot),St=new tx(M,w,H,Q,ct,se,lt),ht=new bx(M,ot),xt=new ix,qt=new cx(Q),Nt=new I0(M,w,H,rt,K,m,l),Et=new fx(M,K,ct),V=new Sx(F,Tt,ct,rt),At=new D0(F,Q,Tt),Yt=new V0(F,Q,Tt),Tt.programs=St.programs,M.capabilities=ct,M.extensions=Q,M.properties=ot,M.renderLists=xt,M.shadowMap=Et,M.state=rt,M.info=Tt}_t();let $=new Ul(M,F);this.xr=$,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let C=Q.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){let C=Q.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return N},this.setPixelRatio=function(C){C!==void 0&&(N=C,this.setSize(S,D,!1))},this.getSize=function(C){return C.set(S,D)},this.setSize=function(C,G,X=!0){if($.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}S=C,D=G,e.width=Math.floor(C*N),e.height=Math.floor(G*N),X===!0&&(e.style.width=C+"px",e.style.height=G+"px"),this.setViewport(0,0,C,G)},this.getDrawingBufferSize=function(C){return C.set(S*N,D*N).floor()},this.setDrawingBufferSize=function(C,G,X){S=C,D=G,N=X,e.width=Math.floor(C*X),e.height=Math.floor(G*X),this.setViewport(0,0,C,G)},this.getCurrentViewport=function(C){return C.copy(T)},this.getViewport=function(C){return C.copy(at)},this.setViewport=function(C,G,X,q){C.isVector4?at.set(C.x,C.y,C.z,C.w):at.set(C,G,X,q),rt.viewport(T.copy(at).multiplyScalar(N).round())},this.getScissor=function(C){return C.copy(wt)},this.setScissor=function(C,G,X,q){C.isVector4?wt.set(C.x,C.y,C.z,C.w):wt.set(C,G,X,q),rt.scissor(B.copy(wt).multiplyScalar(N).round())},this.getScissorTest=function(){return Lt},this.setScissorTest=function(C){rt.setScissorTest(Lt=C)},this.setOpaqueSort=function(C){k=C},this.setTransparentSort=function(C){Z=C},this.getClearColor=function(C){return C.copy(Nt.getClearColor())},this.setClearColor=function(){Nt.setClearColor.apply(Nt,arguments)},this.getClearAlpha=function(){return Nt.getClearAlpha()},this.setClearAlpha=function(){Nt.setClearAlpha.apply(Nt,arguments)},this.clear=function(C=!0,G=!0,X=!0){let q=0;if(C){let W=!1;if(E!==null){let ut=E.texture.format;W=ut===oc||ut===ac||ut===rc}if(W){let ut=E.texture.type,Mt=ut===$n||ut===Ui||ut===lr||ut===Ss||ut===ic||ut===sc,Rt=Nt.getClearColor(),It=Nt.getClearAlpha(),zt=Rt.r,Vt=Rt.g,Pt=Rt.b;Mt?(g[0]=zt,g[1]=Vt,g[2]=Pt,g[3]=It,F.clearBufferuiv(F.COLOR,0,g)):(x[0]=zt,x[1]=Vt,x[2]=Pt,x[3]=It,F.clearBufferiv(F.COLOR,0,x))}else q|=F.COLOR_BUFFER_BIT}G&&(q|=F.DEPTH_BUFFER_BIT),X&&(q|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),F.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",it,!1),e.removeEventListener("webglcontextrestored",bt,!1),e.removeEventListener("webglcontextcreationerror",yt,!1),xt.dispose(),qt.dispose(),ot.dispose(),w.dispose(),H.dispose(),K.dispose(),se.dispose(),V.dispose(),St.dispose(),$.dispose(),$.removeEventListener("sessionstart",zc),$.removeEventListener("sessionend",kc),bi.stop()};function it(C){C.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),P=!0}function bt(){console.log("THREE.WebGLRenderer: Context Restored."),P=!1;let C=Tt.autoReset,G=Et.enabled,X=Et.autoUpdate,q=Et.needsUpdate,W=Et.type;_t(),Tt.autoReset=C,Et.enabled=G,Et.autoUpdate=X,Et.needsUpdate=q,Et.type=W}function yt(C){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function kt(C){let G=C.target;G.removeEventListener("dispose",kt),de(G)}function de(C){Ae(C),ot.remove(C)}function Ae(C){let G=ot.get(C).programs;G!==void 0&&(G.forEach(function(X){St.releaseProgram(X)}),C.isShaderMaterial&&St.releaseShaderCache(C))}this.renderBufferDirect=function(C,G,X,q,W,ut){G===null&&(G=Ft);let Mt=W.isMesh&&W.matrixWorld.determinant()<0,Rt=bf(C,G,X,q,W);rt.setMaterial(q,Mt);let It=X.index,zt=1;if(q.wireframe===!0){if(It=et.getWireframeAttribute(X),It===void 0)return;zt=2}let Vt=X.drawRange,Pt=X.attributes.position,Jt=Vt.start*zt,re=(Vt.start+Vt.count)*zt;ut!==null&&(Jt=Math.max(Jt,ut.start*zt),re=Math.min(re,(ut.start+ut.count)*zt)),It!==null?(Jt=Math.max(Jt,0),re=Math.min(re,It.count)):Pt!=null&&(Jt=Math.max(Jt,0),re=Math.min(re,Pt.count));let oe=re-Jt;if(oe<0||oe===1/0)return;se.setup(W,q,Rt,X,It);let Oe,jt=At;if(It!==null&&(Oe=J.get(It),jt=Yt,jt.setIndex(Oe)),W.isMesh)q.wireframe===!0?(rt.setLineWidth(q.wireframeLinewidth*tt()),jt.setMode(F.LINES)):jt.setMode(F.TRIANGLES);else if(W.isLine){let Dt=q.linewidth;Dt===void 0&&(Dt=1),rt.setLineWidth(Dt*tt()),W.isLineSegments?jt.setMode(F.LINES):W.isLineLoop?jt.setMode(F.LINE_LOOP):jt.setMode(F.LINE_STRIP)}else W.isPoints?jt.setMode(F.POINTS):W.isSprite&&jt.setMode(F.TRIANGLES);if(W.isBatchedMesh)if(W._multiDrawInstances!==null)jt.renderMultiDrawInstances(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount,W._multiDrawInstances);else if(Q.get("WEBGL_multi_draw"))jt.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else{let Dt=W._multiDrawStarts,zn=W._multiDrawCounts,Qt=W._multiDrawCount,yn=It?J.get(It).bytesPerElement:1,Ki=ot.get(q).currentProgram.getUniforms();for(let qe=0;qe<Qt;qe++)Ki.setValue(F,"_gl_DrawID",qe),jt.render(Dt[qe]/yn,zn[qe])}else if(W.isInstancedMesh)jt.renderInstances(Jt,oe,W.count);else if(X.isInstancedBufferGeometry){let Dt=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,zn=Math.min(X.instanceCount,Dt);jt.renderInstances(Jt,oe,zn)}else jt.render(Jt,oe)};function te(C,G,X){C.transparent===!0&&C.side===wn&&C.forceSinglePass===!1?(C.side=pe,C.needsUpdate=!0,Rr(C,G,X),C.side=fi,C.needsUpdate=!0,Rr(C,G,X),C.side=wn):Rr(C,G,X)}this.compile=function(C,G,X=null){X===null&&(X=C),h=qt.get(X),h.init(G),y.push(h),X.traverseVisible(function(W){W.isLight&&W.layers.test(G.layers)&&(h.pushLight(W),W.castShadow&&h.pushShadow(W))}),C!==X&&C.traverseVisible(function(W){W.isLight&&W.layers.test(G.layers)&&(h.pushLight(W),W.castShadow&&h.pushShadow(W))}),h.setupLights();let q=new Set;return C.traverse(function(W){if(!(W.isMesh||W.isPoints||W.isLine||W.isSprite))return;let ut=W.material;if(ut)if(Array.isArray(ut))for(let Mt=0;Mt<ut.length;Mt++){let Rt=ut[Mt];te(Rt,X,W),q.add(Rt)}else te(ut,X,W),q.add(ut)}),y.pop(),h=null,q},this.compileAsync=function(C,G,X=null){let q=this.compile(C,G,X);return new Promise(W=>{function ut(){if(q.forEach(function(Mt){ot.get(Mt).currentProgram.isReady()&&q.delete(Mt)}),q.size===0){W(C);return}setTimeout(ut,10)}Q.get("KHR_parallel_shader_compile")!==null?ut():setTimeout(ut,10)})};let vn=null;function Bn(C){vn&&vn(C)}function zc(){bi.stop()}function kc(){bi.start()}let bi=new yu;bi.setAnimationLoop(Bn),typeof self<"u"&&bi.setContext(self),this.setAnimationLoop=function(C){vn=C,$.setAnimationLoop(C),C===null?bi.stop():bi.start()},$.addEventListener("sessionstart",zc),$.addEventListener("sessionend",kc),this.render=function(C,G){if(G!==void 0&&G.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),G.parent===null&&G.matrixWorldAutoUpdate===!0&&G.updateMatrixWorld(),$.enabled===!0&&$.isPresenting===!0&&($.cameraAutoUpdate===!0&&$.updateCamera(G),G=$.getCamera()),C.isScene===!0&&C.onBeforeRender(M,C,G,E),h=qt.get(C,y.length),h.init(G),y.push(h),vt.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),Y.setFromProjectionMatrix(vt),mt=this.localClippingEnabled,nt=lt.init(this.clippingPlanes,mt),f=xt.get(C,b.length),f.init(),b.push(f),$.enabled===!0&&$.isPresenting===!0){let ut=M.xr.getDepthSensingMesh();ut!==null&&ja(ut,G,-1/0,M.sortObjects)}ja(C,G,0,M.sortObjects),f.finish(),M.sortObjects===!0&&f.sort(k,Z),j=$.enabled===!1||$.isPresenting===!1||$.hasDepthSensing()===!1,j&&Nt.addToRenderList(f,C),this.info.render.frame++,nt===!0&&lt.beginShadows();let X=h.state.shadowsArray;Et.render(X,C,G),nt===!0&&lt.endShadows(),this.info.autoReset===!0&&this.info.reset();let q=f.opaque,W=f.transmissive;if(h.setupLights(),G.isArrayCamera){let ut=G.cameras;if(W.length>0)for(let Mt=0,Rt=ut.length;Mt<Rt;Mt++){let It=ut[Mt];Hc(q,W,C,It)}j&&Nt.render(C);for(let Mt=0,Rt=ut.length;Mt<Rt;Mt++){let It=ut[Mt];Vc(f,C,It,It.viewport)}}else W.length>0&&Hc(q,W,C,G),j&&Nt.render(C),Vc(f,C,G);E!==null&&(R.updateMultisampleRenderTarget(E),R.updateRenderTargetMipmap(E)),C.isScene===!0&&C.onAfterRender(M,C,G),se.resetDefaultState(),v=-1,_=null,y.pop(),y.length>0?(h=y[y.length-1],nt===!0&&lt.setGlobalState(M.clippingPlanes,h.state.camera)):h=null,b.pop(),b.length>0?f=b[b.length-1]:f=null};function ja(C,G,X,q){if(C.visible===!1)return;if(C.layers.test(G.layers)){if(C.isGroup)X=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(G);else if(C.isLight)h.pushLight(C),C.castShadow&&h.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||Y.intersectsSprite(C)){q&&Ct.setFromMatrixPosition(C.matrixWorld).applyMatrix4(vt);let Mt=K.update(C),Rt=C.material;Rt.visible&&f.push(C,Mt,Rt,X,Ct.z,null)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||Y.intersectsObject(C))){let Mt=K.update(C),Rt=C.material;if(q&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),Ct.copy(C.boundingSphere.center)):(Mt.boundingSphere===null&&Mt.computeBoundingSphere(),Ct.copy(Mt.boundingSphere.center)),Ct.applyMatrix4(C.matrixWorld).applyMatrix4(vt)),Array.isArray(Rt)){let It=Mt.groups;for(let zt=0,Vt=It.length;zt<Vt;zt++){let Pt=It[zt],Jt=Rt[Pt.materialIndex];Jt&&Jt.visible&&f.push(C,Mt,Jt,X,Ct.z,Pt)}}else Rt.visible&&f.push(C,Mt,Rt,X,Ct.z,null)}}let ut=C.children;for(let Mt=0,Rt=ut.length;Mt<Rt;Mt++)ja(ut[Mt],G,X,q)}function Vc(C,G,X,q){let W=C.opaque,ut=C.transmissive,Mt=C.transparent;h.setupLightsView(X),nt===!0&&lt.setGlobalState(M.clippingPlanes,X),q&&rt.viewport(T.copy(q)),W.length>0&&Cr(W,G,X),ut.length>0&&Cr(ut,G,X),Mt.length>0&&Cr(Mt,G,X),rt.buffers.depth.setTest(!0),rt.buffers.depth.setMask(!0),rt.buffers.color.setMask(!0),rt.setPolygonOffset(!1)}function Hc(C,G,X,q){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;h.state.transmissionRenderTarget[q.id]===void 0&&(h.state.transmissionRenderTarget[q.id]=new En(1,1,{generateMipmaps:!0,type:Q.has("EXT_color_buffer_half_float")||Q.has("EXT_color_buffer_float")?xr:$n,minFilter:Yn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Zt.workingColorSpace}));let ut=h.state.transmissionRenderTarget[q.id],Mt=q.viewport||T;ut.setSize(Mt.z,Mt.w);let Rt=M.getRenderTarget();M.setRenderTarget(ut),M.getClearColor(z),L=M.getClearAlpha(),L<1&&M.setClearColor(16777215,.5),M.clear(),j&&Nt.render(X);let It=M.toneMapping;M.toneMapping=ui;let zt=q.viewport;if(q.viewport!==void 0&&(q.viewport=void 0),h.setupLightsView(q),nt===!0&&lt.setGlobalState(M.clippingPlanes,q),Cr(C,X,q),R.updateMultisampleRenderTarget(ut),R.updateRenderTargetMipmap(ut),Q.has("WEBGL_multisampled_render_to_texture")===!1){let Vt=!1;for(let Pt=0,Jt=G.length;Pt<Jt;Pt++){let re=G[Pt],oe=re.object,Oe=re.geometry,jt=re.material,Dt=re.group;if(jt.side===wn&&oe.layers.test(q.layers)){let zn=jt.side;jt.side=pe,jt.needsUpdate=!0,Gc(oe,X,q,Oe,jt,Dt),jt.side=zn,jt.needsUpdate=!0,Vt=!0}}Vt===!0&&(R.updateMultisampleRenderTarget(ut),R.updateRenderTargetMipmap(ut))}M.setRenderTarget(Rt),M.setClearColor(z,L),zt!==void 0&&(q.viewport=zt),M.toneMapping=It}function Cr(C,G,X){let q=G.isScene===!0?G.overrideMaterial:null;for(let W=0,ut=C.length;W<ut;W++){let Mt=C[W],Rt=Mt.object,It=Mt.geometry,zt=q===null?Mt.material:q,Vt=Mt.group;Rt.layers.test(X.layers)&&Gc(Rt,G,X,It,zt,Vt)}}function Gc(C,G,X,q,W,ut){C.onBeforeRender(M,G,X,q,W,ut),C.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),W.onBeforeRender(M,G,X,q,C,ut),W.transparent===!0&&W.side===wn&&W.forceSinglePass===!1?(W.side=pe,W.needsUpdate=!0,M.renderBufferDirect(X,G,q,W,C,ut),W.side=fi,W.needsUpdate=!0,M.renderBufferDirect(X,G,q,W,C,ut),W.side=wn):M.renderBufferDirect(X,G,q,W,C,ut),C.onAfterRender(M,G,X,q,W,ut)}function Rr(C,G,X){G.isScene!==!0&&(G=Ft);let q=ot.get(C),W=h.state.lights,ut=h.state.shadowsArray,Mt=W.state.version,Rt=St.getParameters(C,W.state,ut,G,X),It=St.getProgramCacheKey(Rt),zt=q.programs;q.environment=C.isMeshStandardMaterial?G.environment:null,q.fog=G.fog,q.envMap=(C.isMeshStandardMaterial?H:w).get(C.envMap||q.environment),q.envMapRotation=q.environment!==null&&C.envMap===null?G.environmentRotation:C.envMapRotation,zt===void 0&&(C.addEventListener("dispose",kt),zt=new Map,q.programs=zt);let Vt=zt.get(It);if(Vt!==void 0){if(q.currentProgram===Vt&&q.lightsStateVersion===Mt)return Xc(C,Rt),Vt}else Rt.uniforms=St.getUniforms(C),C.onBeforeCompile(Rt,M),Vt=St.acquireProgram(Rt,It),zt.set(It,Vt),q.uniforms=Rt.uniforms;let Pt=q.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(Pt.clippingPlanes=lt.uniform),Xc(C,Rt),q.needsLights=wf(C),q.lightsStateVersion=Mt,q.needsLights&&(Pt.ambientLightColor.value=W.state.ambient,Pt.lightProbe.value=W.state.probe,Pt.directionalLights.value=W.state.directional,Pt.directionalLightShadows.value=W.state.directionalShadow,Pt.spotLights.value=W.state.spot,Pt.spotLightShadows.value=W.state.spotShadow,Pt.rectAreaLights.value=W.state.rectArea,Pt.ltc_1.value=W.state.rectAreaLTC1,Pt.ltc_2.value=W.state.rectAreaLTC2,Pt.pointLights.value=W.state.point,Pt.pointLightShadows.value=W.state.pointShadow,Pt.hemisphereLights.value=W.state.hemi,Pt.directionalShadowMap.value=W.state.directionalShadowMap,Pt.directionalShadowMatrix.value=W.state.directionalShadowMatrix,Pt.spotShadowMap.value=W.state.spotShadowMap,Pt.spotLightMatrix.value=W.state.spotLightMatrix,Pt.spotLightMap.value=W.state.spotLightMap,Pt.pointShadowMap.value=W.state.pointShadowMap,Pt.pointShadowMatrix.value=W.state.pointShadowMatrix),q.currentProgram=Vt,q.uniformsList=null,Vt}function Wc(C){if(C.uniformsList===null){let G=C.currentProgram.getUniforms();C.uniformsList=vs.seqWithValue(G.seq,C.uniforms)}return C.uniformsList}function Xc(C,G){let X=ot.get(C);X.outputColorSpace=G.outputColorSpace,X.batching=G.batching,X.batchingColor=G.batchingColor,X.instancing=G.instancing,X.instancingColor=G.instancingColor,X.instancingMorph=G.instancingMorph,X.skinning=G.skinning,X.morphTargets=G.morphTargets,X.morphNormals=G.morphNormals,X.morphColors=G.morphColors,X.morphTargetsCount=G.morphTargetsCount,X.numClippingPlanes=G.numClippingPlanes,X.numIntersection=G.numClipIntersection,X.vertexAlphas=G.vertexAlphas,X.vertexTangents=G.vertexTangents,X.toneMapping=G.toneMapping}function bf(C,G,X,q,W){G.isScene!==!0&&(G=Ft),R.resetTextureUnits();let ut=G.fog,Mt=q.isMeshStandardMaterial?G.environment:null,Rt=E===null?M.outputColorSpace:E.isXRRenderTarget===!0?E.texture.colorSpace:Ds,It=(q.isMeshStandardMaterial?H:w).get(q.envMap||Mt),zt=q.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,Vt=!!X.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),Pt=!!X.morphAttributes.position,Jt=!!X.morphAttributes.normal,re=!!X.morphAttributes.color,oe=ui;q.toneMapped&&(E===null||E.isXRRenderTarget===!0)&&(oe=M.toneMapping);let Oe=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,jt=Oe!==void 0?Oe.length:0,Dt=ot.get(q),zn=h.state.lights;if(nt===!0&&(mt===!0||C!==_)){let an=C===_&&q.id===v;lt.setState(q,C,an)}let Qt=!1;q.version===Dt.__version?(Dt.needsLights&&Dt.lightsStateVersion!==zn.state.version||Dt.outputColorSpace!==Rt||W.isBatchedMesh&&Dt.batching===!1||!W.isBatchedMesh&&Dt.batching===!0||W.isBatchedMesh&&Dt.batchingColor===!0&&W.colorTexture===null||W.isBatchedMesh&&Dt.batchingColor===!1&&W.colorTexture!==null||W.isInstancedMesh&&Dt.instancing===!1||!W.isInstancedMesh&&Dt.instancing===!0||W.isSkinnedMesh&&Dt.skinning===!1||!W.isSkinnedMesh&&Dt.skinning===!0||W.isInstancedMesh&&Dt.instancingColor===!0&&W.instanceColor===null||W.isInstancedMesh&&Dt.instancingColor===!1&&W.instanceColor!==null||W.isInstancedMesh&&Dt.instancingMorph===!0&&W.morphTexture===null||W.isInstancedMesh&&Dt.instancingMorph===!1&&W.morphTexture!==null||Dt.envMap!==It||q.fog===!0&&Dt.fog!==ut||Dt.numClippingPlanes!==void 0&&(Dt.numClippingPlanes!==lt.numPlanes||Dt.numIntersection!==lt.numIntersection)||Dt.vertexAlphas!==zt||Dt.vertexTangents!==Vt||Dt.morphTargets!==Pt||Dt.morphNormals!==Jt||Dt.morphColors!==re||Dt.toneMapping!==oe||Dt.morphTargetsCount!==jt)&&(Qt=!0):(Qt=!0,Dt.__version=q.version);let yn=Dt.currentProgram;Qt===!0&&(yn=Rr(q,G,W));let Ki=!1,qe=!1,Ws=!1,le=yn.getUniforms(),In=Dt.uniforms;if(rt.useProgram(yn.program)&&(Ki=!0,qe=!0,Ws=!0),q.id!==v&&(v=q.id,qe=!0),Ki||_!==C){rt.buffers.depth.getReversed()?(st.copy(C.projectionMatrix),Rd(st),Id(st),le.setValue(F,"projectionMatrix",st)):le.setValue(F,"projectionMatrix",C.projectionMatrix),le.setValue(F,"viewMatrix",C.matrixWorldInverse);let ei=le.map.cameraPosition;ei!==void 0&&ei.setValue(F,Ut.setFromMatrixPosition(C.matrixWorld)),ct.logarithmicDepthBuffer&&le.setValue(F,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&le.setValue(F,"isOrthographic",C.isOrthographicCamera===!0),_!==C&&(_=C,qe=!0,Ws=!0)}if(W.isSkinnedMesh){le.setOptional(F,W,"bindMatrix"),le.setOptional(F,W,"bindMatrixInverse");let an=W.skeleton;an&&(an.boneTexture===null&&an.computeBoneTexture(),le.setValue(F,"boneTexture",an.boneTexture,R))}W.isBatchedMesh&&(le.setOptional(F,W,"batchingTexture"),le.setValue(F,"batchingTexture",W._matricesTexture,R),le.setOptional(F,W,"batchingIdTexture"),le.setValue(F,"batchingIdTexture",W._indirectTexture,R),le.setOptional(F,W,"batchingColorTexture"),W._colorsTexture!==null&&le.setValue(F,"batchingColorTexture",W._colorsTexture,R));let Xs=X.morphAttributes;if((Xs.position!==void 0||Xs.normal!==void 0||Xs.color!==void 0)&&Ot.update(W,X,yn),(qe||Dt.receiveShadow!==W.receiveShadow)&&(Dt.receiveShadow=W.receiveShadow,le.setValue(F,"receiveShadow",W.receiveShadow)),q.isMeshGouraudMaterial&&q.envMap!==null&&(In.envMap.value=It,In.flipEnvMap.value=It.isCubeTexture&&It.isRenderTargetTexture===!1?-1:1),q.isMeshStandardMaterial&&q.envMap===null&&G.environment!==null&&(In.envMapIntensity.value=G.environmentIntensity),qe&&(le.setValue(F,"toneMappingExposure",M.toneMappingExposure),Dt.needsLights&&Sf(In,Ws),ut&&q.fog===!0&&ht.refreshFogUniforms(In,ut),ht.refreshMaterialUniforms(In,q,N,D,h.state.transmissionRenderTarget[C.id]),vs.upload(F,Wc(Dt),In,R)),q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&(vs.upload(F,Wc(Dt),In,R),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&le.setValue(F,"center",W.center),le.setValue(F,"modelViewMatrix",W.modelViewMatrix),le.setValue(F,"normalMatrix",W.normalMatrix),le.setValue(F,"modelMatrix",W.matrixWorld),q.isShaderMaterial||q.isRawShaderMaterial){let an=q.uniformsGroups;for(let ei=0,ni=an.length;ei<ni;ei++){let qc=an[ei];V.update(qc,yn),V.bind(qc,yn)}}return yn}function Sf(C,G){C.ambientLightColor.needsUpdate=G,C.lightProbe.needsUpdate=G,C.directionalLights.needsUpdate=G,C.directionalLightShadows.needsUpdate=G,C.pointLights.needsUpdate=G,C.pointLightShadows.needsUpdate=G,C.spotLights.needsUpdate=G,C.spotLightShadows.needsUpdate=G,C.rectAreaLights.needsUpdate=G,C.hemisphereLights.needsUpdate=G}function wf(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return I},this.getRenderTarget=function(){return E},this.setRenderTargetTextures=function(C,G,X){ot.get(C.texture).__webglTexture=G,ot.get(C.depthTexture).__webglTexture=X;let q=ot.get(C);q.__hasExternalTextures=!0,q.__autoAllocateDepthBuffer=X===void 0,q.__autoAllocateDepthBuffer||Q.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),q.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(C,G){let X=ot.get(C);X.__webglFramebuffer=G,X.__useDefaultFramebuffer=G===void 0},this.setRenderTarget=function(C,G=0,X=0){E=C,A=G,I=X;let q=!0,W=null,ut=!1,Mt=!1;if(C){let It=ot.get(C);if(It.__useDefaultFramebuffer!==void 0)rt.bindFramebuffer(F.FRAMEBUFFER,null),q=!1;else if(It.__webglFramebuffer===void 0)R.setupRenderTarget(C);else if(It.__hasExternalTextures)R.rebindTextures(C,ot.get(C.texture).__webglTexture,ot.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){let Pt=C.depthTexture;if(It.__boundDepthTexture!==Pt){if(Pt!==null&&ot.has(Pt)&&(C.width!==Pt.image.width||C.height!==Pt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");R.setupDepthRenderbuffer(C)}}let zt=C.texture;(zt.isData3DTexture||zt.isDataArrayTexture||zt.isCompressedArrayTexture)&&(Mt=!0);let Vt=ot.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(Vt[G])?W=Vt[G][X]:W=Vt[G],ut=!0):C.samples>0&&R.useMultisampledRTT(C)===!1?W=ot.get(C).__webglMultisampledFramebuffer:Array.isArray(Vt)?W=Vt[X]:W=Vt,T.copy(C.viewport),B.copy(C.scissor),U=C.scissorTest}else T.copy(at).multiplyScalar(N).floor(),B.copy(wt).multiplyScalar(N).floor(),U=Lt;if(rt.bindFramebuffer(F.FRAMEBUFFER,W)&&q&&rt.drawBuffers(C,W),rt.viewport(T),rt.scissor(B),rt.setScissorTest(U),ut){let It=ot.get(C.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+G,It.__webglTexture,X)}else if(Mt){let It=ot.get(C.texture),zt=G||0;F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,It.__webglTexture,X||0,zt)}v=-1},this.readRenderTargetPixels=function(C,G,X,q,W,ut,Mt){if(!(C&&C.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Rt=ot.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Mt!==void 0&&(Rt=Rt[Mt]),Rt){rt.bindFramebuffer(F.FRAMEBUFFER,Rt);try{let It=C.texture,zt=It.format,Vt=It.type;if(!ct.textureFormatReadable(zt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ct.textureTypeReadable(Vt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}G>=0&&G<=C.width-q&&X>=0&&X<=C.height-W&&F.readPixels(G,X,q,W,Gt.convert(zt),Gt.convert(Vt),ut)}finally{let It=E!==null?ot.get(E).__webglFramebuffer:null;rt.bindFramebuffer(F.FRAMEBUFFER,It)}}},this.readRenderTargetPixelsAsync=async function(C,G,X,q,W,ut,Mt){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Rt=ot.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Mt!==void 0&&(Rt=Rt[Mt]),Rt){let It=C.texture,zt=It.format,Vt=It.type;if(!ct.textureFormatReadable(zt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ct.textureTypeReadable(Vt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(G>=0&&G<=C.width-q&&X>=0&&X<=C.height-W){rt.bindFramebuffer(F.FRAMEBUFFER,Rt);let Pt=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,Pt),F.bufferData(F.PIXEL_PACK_BUFFER,ut.byteLength,F.STREAM_READ),F.readPixels(G,X,q,W,Gt.convert(zt),Gt.convert(Vt),0);let Jt=E!==null?ot.get(E).__webglFramebuffer:null;rt.bindFramebuffer(F.FRAMEBUFFER,Jt);let re=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await Cd(F,re,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,Pt),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,ut),F.deleteBuffer(Pt),F.deleteSync(re),ut}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(C,G=null,X=0){C.isTexture!==!0&&(Qs("WebGLRenderer: copyFramebufferToTexture function signature has changed."),G=arguments[0]||null,C=arguments[1]);let q=Math.pow(2,-X),W=Math.floor(C.image.width*q),ut=Math.floor(C.image.height*q),Mt=G!==null?G.x:0,Rt=G!==null?G.y:0;R.setTexture2D(C,0),F.copyTexSubImage2D(F.TEXTURE_2D,X,0,0,Mt,Rt,W,ut),rt.unbindTexture()},this.copyTextureToTexture=function(C,G,X=null,q=null,W=0){C.isTexture!==!0&&(Qs("WebGLRenderer: copyTextureToTexture function signature has changed."),q=arguments[0]||null,C=arguments[1],G=arguments[2],W=arguments[3]||0,X=null);let ut,Mt,Rt,It,zt,Vt,Pt,Jt,re,oe=C.isCompressedTexture?C.mipmaps[W]:C.image;X!==null?(ut=X.max.x-X.min.x,Mt=X.max.y-X.min.y,Rt=X.isBox3?X.max.z-X.min.z:1,It=X.min.x,zt=X.min.y,Vt=X.isBox3?X.min.z:0):(ut=oe.width,Mt=oe.height,Rt=oe.depth||1,It=0,zt=0,Vt=0),q!==null?(Pt=q.x,Jt=q.y,re=q.z):(Pt=0,Jt=0,re=0);let Oe=Gt.convert(G.format),jt=Gt.convert(G.type),Dt;G.isData3DTexture?(R.setTexture3D(G,0),Dt=F.TEXTURE_3D):G.isDataArrayTexture||G.isCompressedArrayTexture?(R.setTexture2DArray(G,0),Dt=F.TEXTURE_2D_ARRAY):(R.setTexture2D(G,0),Dt=F.TEXTURE_2D),F.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,G.flipY),F.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),F.pixelStorei(F.UNPACK_ALIGNMENT,G.unpackAlignment);let zn=F.getParameter(F.UNPACK_ROW_LENGTH),Qt=F.getParameter(F.UNPACK_IMAGE_HEIGHT),yn=F.getParameter(F.UNPACK_SKIP_PIXELS),Ki=F.getParameter(F.UNPACK_SKIP_ROWS),qe=F.getParameter(F.UNPACK_SKIP_IMAGES);F.pixelStorei(F.UNPACK_ROW_LENGTH,oe.width),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,oe.height),F.pixelStorei(F.UNPACK_SKIP_PIXELS,It),F.pixelStorei(F.UNPACK_SKIP_ROWS,zt),F.pixelStorei(F.UNPACK_SKIP_IMAGES,Vt);let Ws=C.isDataArrayTexture||C.isData3DTexture,le=G.isDataArrayTexture||G.isData3DTexture;if(C.isRenderTargetTexture||C.isDepthTexture){let In=ot.get(C),Xs=ot.get(G),an=ot.get(In.__renderTarget),ei=ot.get(Xs.__renderTarget);rt.bindFramebuffer(F.READ_FRAMEBUFFER,an.__webglFramebuffer),rt.bindFramebuffer(F.DRAW_FRAMEBUFFER,ei.__webglFramebuffer);for(let ni=0;ni<Rt;ni++)Ws&&F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,ot.get(C).__webglTexture,W,Vt+ni),C.isDepthTexture?(le&&F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,ot.get(G).__webglTexture,W,re+ni),F.blitFramebuffer(It,zt,ut,Mt,Pt,Jt,ut,Mt,F.DEPTH_BUFFER_BIT,F.NEAREST)):le?F.copyTexSubImage3D(Dt,W,Pt,Jt,re+ni,It,zt,ut,Mt):F.copyTexSubImage2D(Dt,W,Pt,Jt,re+ni,It,zt,ut,Mt);rt.bindFramebuffer(F.READ_FRAMEBUFFER,null),rt.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else le?C.isDataTexture||C.isData3DTexture?F.texSubImage3D(Dt,W,Pt,Jt,re,ut,Mt,Rt,Oe,jt,oe.data):G.isCompressedArrayTexture?F.compressedTexSubImage3D(Dt,W,Pt,Jt,re,ut,Mt,Rt,Oe,oe.data):F.texSubImage3D(Dt,W,Pt,Jt,re,ut,Mt,Rt,Oe,jt,oe):C.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,W,Pt,Jt,ut,Mt,Oe,jt,oe.data):C.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,W,Pt,Jt,oe.width,oe.height,Oe,oe.data):F.texSubImage2D(F.TEXTURE_2D,W,Pt,Jt,ut,Mt,Oe,jt,oe);F.pixelStorei(F.UNPACK_ROW_LENGTH,zn),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,Qt),F.pixelStorei(F.UNPACK_SKIP_PIXELS,yn),F.pixelStorei(F.UNPACK_SKIP_ROWS,Ki),F.pixelStorei(F.UNPACK_SKIP_IMAGES,qe),W===0&&G.generateMipmaps&&F.generateMipmap(Dt),rt.unbindTexture()},this.copyTextureToTexture3D=function(C,G,X=null,q=null,W=0){return C.isTexture!==!0&&(Qs("WebGLRenderer: copyTextureToTexture3D function signature has changed."),X=arguments[0]||null,q=arguments[1]||null,C=arguments[2],G=arguments[3],W=arguments[4]||0),Qs('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(C,G,X,q,W)},this.initRenderTarget=function(C){ot.get(C).__webglFramebuffer===void 0&&R.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?R.setTextureCube(C,0):C.isData3DTexture?R.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?R.setTexture2DArray(C,0):R.setTexture2D(C,0),rt.unbindTexture()},this.resetState=function(){A=0,I=0,E=null,rt.reset(),se.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Zn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=Zt._getDrawingBufferColorSpace(t),e.unpackColorSpace=Zt._getUnpackColorSpace()}},mi=class i{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Bt(t),this.density=e}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}},va=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Bt(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},hr=class extends ve{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Fe,this.environmentIntensity=1,this.environmentRotation=new Fe,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var Oi=class extends ze{constructor(t=null,e=1,n=1,s,r,a,o,l,c=Je,u=Je,d,p){super(null,a,o,l,c,u,s,r,d,p),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ya=class extends $e{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},fs=new Kt,Zh=new Kt,Kr=[],Jh=new ge,wx=new Kt,$s=new Xt,Ks=new Ni,Ma=class extends Xt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new ya(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,wx)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new ge),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,fs),Jh.copy(t.boundingBox).applyMatrix4(fs),this.boundingBox.union(Jh)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ni),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,fs),Ks.copy(t.boundingSphere).applyMatrix4(fs),this.boundingSphere.union(Ks)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if($s.geometry=this.geometry,$s.material=this.material,$s.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ks.copy(this.boundingSphere),Ks.applyMatrix4(n),t.ray.intersectsSphere(Ks)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,fs),Zh.multiplyMatrices(n,fs),$s.matrixWorld=Zh,$s.raycast(t,Kr);for(let a=0,o=Kr.length;a<o;a++){let l=Kr[a];l.instanceId=r,l.object=this,e.push(l)}Kr.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new ya(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Oi(new Float32Array(s*this.count),s,this.count,_r,Dn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;r[l]=o,r.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var gi=class extends ze{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},un=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let u=n[s],p=n[s+1]-u,m=(a-u)/p;return(s+m)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new ft:new O);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){let n=new O,s=[],r=[],a=[],o=new O,l=new Kt;for(let m=0;m<=t;m++){let g=m/t;s[m]=this.getTangentAt(g,new O)}r[0]=new O,a[0]=new O;let c=Number.MAX_VALUE,u=Math.abs(s[0].x),d=Math.abs(s[0].y),p=Math.abs(s[0].z);u<=c&&(c=u,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),p<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let m=1;m<=t;m++){if(r[m]=r[m-1].clone(),a[m]=a[m-1].clone(),o.crossVectors(s[m-1],s[m]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(we(s[m-1].dot(s[m]),-1,1));r[m].applyMatrix4(l.makeRotationAxis(o,g))}a[m].crossVectors(s[m],r[m])}if(e===!0){let m=Math.acos(we(r[0].dot(r[t]),-1,1));m/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(m=-m);for(let g=1;g<=t;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],m*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},ur=class extends un{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new ft){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let u=Math.cos(this.aRotation),d=Math.sin(this.aRotation),p=l-this.aX,m=c-this.aY;l=p*u-m*d+this.aX,c=p*d+m*u+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Nl=class extends ur{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function hc(){let i=0,t=0,e=0,n=0;function s(r,a,o,l){i=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,u,d){let p=(a-r)/c-(o-r)/(c+u)+(o-a)/u,m=(o-a)/u-(l-a)/(u+d)+(l-o)/d;p*=u,m*=u,s(a,o,p,m)},calc:function(r){let a=r*r,o=a*r;return i+t*r+e*a+n*o}}}var jr=new O,Co=new hc,Ro=new hc,Io=new hc,xi=class extends un{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new O){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,u;this.closed||o>0?c=s[(o-1)%r]:(jr.subVectors(s[0],s[1]).add(s[0]),c=jr);let d=s[o%r],p=s[(o+1)%r];if(this.closed||o+2<r?u=s[(o+2)%r]:(jr.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=jr),this.curveType==="centripetal"||this.curveType==="chordal"){let m=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(d),m),x=Math.pow(d.distanceToSquared(p),m),f=Math.pow(p.distanceToSquared(u),m);x<1e-4&&(x=1),g<1e-4&&(g=x),f<1e-4&&(f=x),Co.initNonuniformCatmullRom(c.x,d.x,p.x,u.x,g,x,f),Ro.initNonuniformCatmullRom(c.y,d.y,p.y,u.y,g,x,f),Io.initNonuniformCatmullRom(c.z,d.z,p.z,u.z,g,x,f)}else this.curveType==="catmullrom"&&(Co.initCatmullRom(c.x,d.x,p.x,u.x,this.tension),Ro.initCatmullRom(c.y,d.y,p.y,u.y,this.tension),Io.initCatmullRom(c.z,d.z,p.z,u.z,this.tension));return n.set(Co.calc(l),Ro.calc(l),Io.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new O().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function $h(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,o=i*i,l=i*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*i+e}function Tx(i,t){let e=1-i;return e*e*t}function Ex(i,t){return 2*(1-i)*i*t}function Ax(i,t){return i*i*t}function sr(i,t,e,n){return Tx(i,t)+Ex(i,e)+Ax(i,n)}function Cx(i,t){let e=1-i;return e*e*e*t}function Rx(i,t){let e=1-i;return 3*e*e*i*t}function Ix(i,t){return 3*(1-i)*i*i*t}function Px(i,t){return i*i*i*t}function rr(i,t,e,n,s){return Cx(i,t)+Rx(i,e)+Ix(i,n)+Px(i,s)}var ba=class extends un{constructor(t=new ft,e=new ft,n=new ft,s=new ft){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new ft){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(rr(t,s.x,r.x,a.x,o.x),rr(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Fl=class extends un{constructor(t=new O,e=new O,n=new O,s=new O){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new O){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(rr(t,s.x,r.x,a.x,o.x),rr(t,s.y,r.y,a.y,o.y),rr(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Sa=class extends un{constructor(t=new ft,e=new ft){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new ft){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ft){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ol=class extends un{constructor(t=new O,e=new O){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new O){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new O){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},wa=class extends un{constructor(t=new ft,e=new ft,n=new ft){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new ft){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(sr(t,s.x,r.x,a.x),sr(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ta=class extends un{constructor(t=new O,e=new O,n=new O){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new O){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(sr(t,s.x,r.x,a.x),sr(t,s.y,r.y,a.y),sr(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ea=class extends un{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new ft){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],u=s[a>s.length-2?s.length-1:a+1],d=s[a>s.length-3?s.length-1:a+2];return n.set($h(o,l.x,c.x,u.x,d.x),$h(o,l.y,c.y,u.y,d.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new ft().fromArray(s))}return this}},Aa=Object.freeze({__proto__:null,ArcCurve:Nl,CatmullRomCurve3:xi,CubicBezierCurve:ba,CubicBezierCurve3:Fl,EllipseCurve:ur,LineCurve:Sa,LineCurve3:Ol,QuadraticBezierCurve:wa,QuadraticBezierCurve3:Ta,SplineCurve:Ea}),Bl=class extends un{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Aa[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let u=l[c];n&&n.equals(u)||(e.push(u),n=u)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new Aa[s.type]().fromJSON(s))}return this}},Ca=class extends Bl{constructor(t){super(),this.type="Path",this.currentPoint=new ft,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Sa(this.currentPoint.clone(),new ft(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new wa(this.currentPoint.clone(),new ft(t,e),new ft(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){let o=new ba(this.currentPoint.clone(),new ft(t,e),new ft(n,s),new ft(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Ea(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,l){let c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(t+c,e+u,n,s,r,a,o,l),this}absellipse(t,e,n,s,r,a,o,l){let c=new ur(t,e,n,s,r,a,o,l);if(this.curves.length>0){let d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);let u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}};var Kn=class i extends Ke{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let u=[],d=[],p=[],m=[],g=0,x=[],f=n/2,h=0;b(),a===!1&&(t>0&&y(!0),e>0&&y(!1)),this.setIndex(u),this.setAttribute("position",new ae(d,3)),this.setAttribute("normal",new ae(p,3)),this.setAttribute("uv",new ae(m,2));function b(){let M=new O,P=new O,A=0,I=(e-t)/n;for(let E=0;E<=r;E++){let v=[],_=E/r,T=_*(e-t)+t;for(let B=0;B<=s;B++){let U=B/s,z=U*l+o,L=Math.sin(z),S=Math.cos(z);P.x=T*L,P.y=-_*n+f,P.z=T*S,d.push(P.x,P.y,P.z),M.set(L,I,S).normalize(),p.push(M.x,M.y,M.z),m.push(U,1-_),v.push(g++)}x.push(v)}for(let E=0;E<s;E++)for(let v=0;v<r;v++){let _=x[v][E],T=x[v+1][E],B=x[v+1][E+1],U=x[v][E+1];(t>0||v!==0)&&(u.push(_,T,U),A+=3),(e>0||v!==r-1)&&(u.push(T,B,U),A+=3)}c.addGroup(h,A,0),h+=A}function y(M){let P=g,A=new ft,I=new O,E=0,v=M===!0?t:e,_=M===!0?1:-1;for(let B=1;B<=s;B++)d.push(0,f*_,0),p.push(0,_,0),m.push(.5,.5),g++;let T=g;for(let B=0;B<=s;B++){let z=B/s*l+o,L=Math.cos(z),S=Math.sin(z);I.x=v*S,I.y=f*_,I.z=v*L,d.push(I.x,I.y,I.z),p.push(0,_,0),A.x=L*.5+.5,A.y=S*.5*_+.5,m.push(A.x,A.y),g++}for(let B=0;B<s;B++){let U=P+B,z=T+B;M===!0?u.push(z,z+1,U):u.push(z+1,z,U),E+=3}c.addGroup(h,E,M===!0?1:2),h+=E}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},An=class i extends Kn{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},zl=class i extends Ke{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],a=[];o(s),c(n),u(),this.setAttribute("position",new ae(r,3)),this.setAttribute("normal",new ae(r.slice(),3)),this.setAttribute("uv",new ae(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(b){let y=new O,M=new O,P=new O;for(let A=0;A<e.length;A+=3)m(e[A+0],y),m(e[A+1],M),m(e[A+2],P),l(y,M,P,b)}function l(b,y,M,P){let A=P+1,I=[];for(let E=0;E<=A;E++){I[E]=[];let v=b.clone().lerp(M,E/A),_=y.clone().lerp(M,E/A),T=A-E;for(let B=0;B<=T;B++)B===0&&E===A?I[E][B]=v:I[E][B]=v.clone().lerp(_,B/T)}for(let E=0;E<A;E++)for(let v=0;v<2*(A-E)-1;v++){let _=Math.floor(v/2);v%2===0?(p(I[E][_+1]),p(I[E+1][_]),p(I[E][_])):(p(I[E][_+1]),p(I[E+1][_+1]),p(I[E+1][_]))}}function c(b){let y=new O;for(let M=0;M<r.length;M+=3)y.x=r[M+0],y.y=r[M+1],y.z=r[M+2],y.normalize().multiplyScalar(b),r[M+0]=y.x,r[M+1]=y.y,r[M+2]=y.z}function u(){let b=new O;for(let y=0;y<r.length;y+=3){b.x=r[y+0],b.y=r[y+1],b.z=r[y+2];let M=f(b)/2/Math.PI+.5,P=h(b)/Math.PI+.5;a.push(M,1-P)}g(),d()}function d(){for(let b=0;b<a.length;b+=6){let y=a[b+0],M=a[b+2],P=a[b+4],A=Math.max(y,M,P),I=Math.min(y,M,P);A>.9&&I<.1&&(y<.2&&(a[b+0]+=1),M<.2&&(a[b+2]+=1),P<.2&&(a[b+4]+=1))}}function p(b){r.push(b.x,b.y,b.z)}function m(b,y){let M=b*3;y.x=t[M+0],y.y=t[M+1],y.z=t[M+2]}function g(){let b=new O,y=new O,M=new O,P=new O,A=new ft,I=new ft,E=new ft;for(let v=0,_=0;v<r.length;v+=9,_+=6){b.set(r[v+0],r[v+1],r[v+2]),y.set(r[v+3],r[v+4],r[v+5]),M.set(r[v+6],r[v+7],r[v+8]),A.set(a[_+0],a[_+1]),I.set(a[_+2],a[_+3]),E.set(a[_+4],a[_+5]),P.copy(b).add(y).add(M).divideScalar(3);let T=f(P);x(A,_+0,b,T),x(I,_+2,y,T),x(E,_+4,M,T)}}function x(b,y,M,P){P<0&&b.x===1&&(a[y]=b.x-1),M.x===0&&M.z===0&&(a[y]=P/2/Math.PI+.5)}function f(b){return Math.atan2(b.z,-b.x)}function h(b){return Math.atan2(-b.y,Math.sqrt(b.x*b.x+b.z*b.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.details)}};var fr=class extends Ca{constructor(t){super(t),this.uuid=Hi(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new Ca().fromJSON(s))}return this}},Dx={triangulate:function(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=Tu(i,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c,u,d,p,m;if(n&&(r=Ox(i,t,r,e)),i.length>80*e){o=c=i[0],l=u=i[1];for(let g=e;g<s;g+=e)d=i[g],p=i[g+1],d<o&&(o=d),p<l&&(l=p),d>c&&(c=d),p>u&&(u=p);m=Math.max(c-o,u-l),m=m!==0?32767/m:0}return dr(r,a,e,o,l,m,0),a}};function Tu(i,t,e,n,s){let r,a;if(s===Zx(i,t,e,n)>0)for(r=t;r<e;r+=n)a=Kh(r,i[r],i[r+1],a);else for(r=e-n;r>=t;r-=n)a=Kh(r,i[r],i[r+1],a);return a&&Oa(a,a.next)&&(mr(a),a=a.next),a}function Bi(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Oa(e,e.next)||ue(e.prev,e,e.next)===0)){if(mr(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function dr(i,t,e,n,s,r,a){if(!i)return;!a&&r&&Hx(i,n,s,r);let o=i,l,c;for(;i.prev!==i.next;){if(l=i.prev,c=i.next,r?Ux(i,n,s,r):Lx(i)){t.push(l.i/e|0),t.push(i.i/e|0),t.push(c.i/e|0),mr(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=Nx(Bi(i),t,e),dr(i,t,e,n,s,r,2)):a===2&&Fx(i,t,e,n,s,r):dr(Bi(i),t,e,n,s,r,1);break}}}function Lx(i){let t=i.prev,e=i,n=i.next;if(ue(t,e,n)>=0)return!1;let s=t.x,r=e.x,a=n.x,o=t.y,l=e.y,c=n.y,u=s<r?s<a?s:a:r<a?r:a,d=o<l?o<c?o:c:l<c?l:c,p=s>r?s>a?s:a:r>a?r:a,m=o>l?o>c?o:c:l>c?l:c,g=n.next;for(;g!==t;){if(g.x>=u&&g.x<=p&&g.y>=d&&g.y<=m&&ms(s,o,r,l,a,c,g.x,g.y)&&ue(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Ux(i,t,e,n){let s=i.prev,r=i,a=i.next;if(ue(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,u=s.y,d=r.y,p=a.y,m=o<l?o<c?o:c:l<c?l:c,g=u<d?u<p?u:p:d<p?d:p,x=o>l?o>c?o:c:l>c?l:c,f=u>d?u>p?u:p:d>p?d:p,h=kl(m,g,t,e,n),b=kl(x,f,t,e,n),y=i.prevZ,M=i.nextZ;for(;y&&y.z>=h&&M&&M.z<=b;){if(y.x>=m&&y.x<=x&&y.y>=g&&y.y<=f&&y!==s&&y!==a&&ms(o,u,l,d,c,p,y.x,y.y)&&ue(y.prev,y,y.next)>=0||(y=y.prevZ,M.x>=m&&M.x<=x&&M.y>=g&&M.y<=f&&M!==s&&M!==a&&ms(o,u,l,d,c,p,M.x,M.y)&&ue(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;y&&y.z>=h;){if(y.x>=m&&y.x<=x&&y.y>=g&&y.y<=f&&y!==s&&y!==a&&ms(o,u,l,d,c,p,y.x,y.y)&&ue(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;M&&M.z<=b;){if(M.x>=m&&M.x<=x&&M.y>=g&&M.y<=f&&M!==s&&M!==a&&ms(o,u,l,d,c,p,M.x,M.y)&&ue(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function Nx(i,t,e){let n=i;do{let s=n.prev,r=n.next.next;!Oa(s,r)&&Eu(s,n,n.next,r)&&pr(s,r)&&pr(r,s)&&(t.push(s.i/e|0),t.push(n.i/e|0),t.push(r.i/e|0),mr(n),mr(n.next),n=i=r),n=n.next}while(n!==i);return Bi(n)}function Fx(i,t,e,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Xx(a,o)){let l=Au(a,o);a=Bi(a,a.next),l=Bi(l,l.next),dr(a,t,e,n,s,r,0),dr(l,t,e,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function Ox(i,t,e,n){let s=[],r,a,o,l,c;for(r=0,a=t.length;r<a;r++)o=t[r]*n,l=r<a-1?t[r+1]*n:i.length,c=Tu(i,o,l,n,!1),c===c.next&&(c.steiner=!0),s.push(Wx(c));for(s.sort(Bx),r=0;r<s.length;r++)e=zx(s[r],e);return e}function Bx(i,t){return i.x-t.x}function zx(i,t){let e=kx(i,t);if(!e)return t;let n=Au(e,i);return Bi(n,n.next),Bi(e,e.next)}function kx(i,t){let e=t,n=-1/0,s,r=i.x,a=i.y;do{if(a<=e.y&&a>=e.next.y&&e.next.y!==e.y){let p=e.x+(a-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(p<=r&&p>n&&(n=p,s=e.x<e.next.x?e:e.next,p===r))return s}e=e.next}while(e!==t);if(!s)return null;let o=s,l=s.x,c=s.y,u=1/0,d;e=s;do r>=e.x&&e.x>=l&&r!==e.x&&ms(a<c?r:n,a,l,c,a<c?n:r,a,e.x,e.y)&&(d=Math.abs(a-e.y)/(r-e.x),pr(e,i)&&(d<u||d===u&&(e.x>s.x||e.x===s.x&&Vx(s,e)))&&(s=e,u=d)),e=e.next;while(e!==o);return s}function Vx(i,t){return ue(i.prev,i,t.prev)<0&&ue(t.next,i,i.next)<0}function Hx(i,t,e,n){let s=i;do s.z===0&&(s.z=kl(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Gx(s)}function Gx(i){let t,e,n,s,r,a,o,l,c=1;do{for(e=i,i=null,r=null,a=0;e;){for(a++,n=e,o=0,t=0;t<c&&(o++,n=n.nextZ,!!n);t++);for(l=c;o>0||l>0&&n;)o!==0&&(l===0||!n||e.z<=n.z)?(s=e,e=e.nextZ,o--):(s=n,n=n.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;e=n}r.nextZ=null,c*=2}while(a>1);return i}function kl(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function Wx(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function ms(i,t,e,n,s,r,a,o){return(s-a)*(t-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(n-o)}function Xx(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!qx(i,t)&&(pr(i,t)&&pr(t,i)&&Yx(i,t)&&(ue(i.prev,i,t.prev)||ue(i,t.prev,t))||Oa(i,t)&&ue(i.prev,i,i.next)>0&&ue(t.prev,t,t.next)>0)}function ue(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Oa(i,t){return i.x===t.x&&i.y===t.y}function Eu(i,t,e,n){let s=ta(ue(i,t,e)),r=ta(ue(i,t,n)),a=ta(ue(e,n,i)),o=ta(ue(e,n,t));return!!(s!==r&&a!==o||s===0&&Qr(i,e,t)||r===0&&Qr(i,n,t)||a===0&&Qr(e,i,n)||o===0&&Qr(e,t,n))}function Qr(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function ta(i){return i>0?1:i<0?-1:0}function qx(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Eu(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function pr(i,t){return ue(i.prev,i,i.next)<0?ue(i,t,i.next)>=0&&ue(i,i.prev,t)>=0:ue(i,t,i.prev)<0||ue(i,i.next,t)<0}function Yx(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Au(i,t){let e=new Vl(i.i,i.x,i.y),n=new Vl(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Kh(i,t,e,n){let s=new Vl(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function mr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Vl(i,t,e){this.i=i,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function Zx(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var ar=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];jh(t),Qh(n,t);let a=t.length;e.forEach(jh);for(let l=0;l<e.length;l++)s.push(a),a+=e[l].length,Qh(n,e[l]);let o=Dx.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function jh(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Qh(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var Ra=class i extends Ke{constructor(t=new fr([new ft(.5,.5),new ft(-.5,.5),new ft(-.5,-.5),new ft(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let o=0,l=t.length;o<l;o++){let c=t[o];a(c)}this.setAttribute("position",new ae(s,3)),this.setAttribute("uv",new ae(r,2)),this.computeVertexNormals();function a(o){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,u=e.steps!==void 0?e.steps:1,d=e.depth!==void 0?e.depth:1,p=e.bevelEnabled!==void 0?e.bevelEnabled:!0,m=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:m-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,f=e.bevelSegments!==void 0?e.bevelSegments:3,h=e.extrudePath,b=e.UVGenerator!==void 0?e.UVGenerator:Jx,y,M=!1,P,A,I,E;h&&(y=h.getSpacedPoints(u),M=!0,p=!1,P=h.computeFrenetFrames(u,!1),A=new O,I=new O,E=new O),p||(f=0,m=0,g=0,x=0);let v=o.extractPoints(c),_=v.shape,T=v.holes;if(!ar.isClockWise(_)){_=_.reverse();for(let j=0,tt=T.length;j<tt;j++){let F=T[j];ar.isClockWise(F)&&(T[j]=F.reverse())}}let U=ar.triangulateShape(_,T),z=_;for(let j=0,tt=T.length;j<tt;j++){let F=T[j];_=_.concat(F)}function L(j,tt,F){return tt||console.error("THREE.ExtrudeGeometry: vec does not exist"),j.clone().addScaledVector(tt,F)}let S=_.length,D=U.length;function N(j,tt,F){let gt,Q,ct,rt=j.x-tt.x,Tt=j.y-tt.y,ot=F.x-j.x,R=F.y-j.y,w=rt*rt+Tt*Tt,H=rt*R-Tt*ot;if(Math.abs(H)>Number.EPSILON){let J=Math.sqrt(w),et=Math.sqrt(ot*ot+R*R),K=tt.x-Tt/J,St=tt.y+rt/J,ht=F.x-R/et,xt=F.y+ot/et,qt=((ht-K)*R-(xt-St)*ot)/(rt*R-Tt*ot);gt=K+rt*qt-j.x,Q=St+Tt*qt-j.y;let lt=gt*gt+Q*Q;if(lt<=2)return new ft(gt,Q);ct=Math.sqrt(lt/2)}else{let J=!1;rt>Number.EPSILON?ot>Number.EPSILON&&(J=!0):rt<-Number.EPSILON?ot<-Number.EPSILON&&(J=!0):Math.sign(Tt)===Math.sign(R)&&(J=!0),J?(gt=-Tt,Q=rt,ct=Math.sqrt(w)):(gt=rt,Q=Tt,ct=Math.sqrt(w/2))}return new ft(gt/ct,Q/ct)}let k=[];for(let j=0,tt=z.length,F=tt-1,gt=j+1;j<tt;j++,F++,gt++)F===tt&&(F=0),gt===tt&&(gt=0),k[j]=N(z[j],z[F],z[gt]);let Z=[],at,wt=k.concat();for(let j=0,tt=T.length;j<tt;j++){let F=T[j];at=[];for(let gt=0,Q=F.length,ct=Q-1,rt=gt+1;gt<Q;gt++,ct++,rt++)ct===Q&&(ct=0),rt===Q&&(rt=0),at[gt]=N(F[gt],F[ct],F[rt]);Z.push(at),wt=wt.concat(at)}for(let j=0;j<f;j++){let tt=j/f,F=m*Math.cos(tt*Math.PI/2),gt=g*Math.sin(tt*Math.PI/2)+x;for(let Q=0,ct=z.length;Q<ct;Q++){let rt=L(z[Q],k[Q],gt);st(rt.x,rt.y,-F)}for(let Q=0,ct=T.length;Q<ct;Q++){let rt=T[Q];at=Z[Q];for(let Tt=0,ot=rt.length;Tt<ot;Tt++){let R=L(rt[Tt],at[Tt],gt);st(R.x,R.y,-F)}}}let Lt=g+x;for(let j=0;j<S;j++){let tt=p?L(_[j],wt[j],Lt):_[j];M?(I.copy(P.normals[0]).multiplyScalar(tt.x),A.copy(P.binormals[0]).multiplyScalar(tt.y),E.copy(y[0]).add(I).add(A),st(E.x,E.y,E.z)):st(tt.x,tt.y,0)}for(let j=1;j<=u;j++)for(let tt=0;tt<S;tt++){let F=p?L(_[tt],wt[tt],Lt):_[tt];M?(I.copy(P.normals[j]).multiplyScalar(F.x),A.copy(P.binormals[j]).multiplyScalar(F.y),E.copy(y[j]).add(I).add(A),st(E.x,E.y,E.z)):st(F.x,F.y,d/u*j)}for(let j=f-1;j>=0;j--){let tt=j/f,F=m*Math.cos(tt*Math.PI/2),gt=g*Math.sin(tt*Math.PI/2)+x;for(let Q=0,ct=z.length;Q<ct;Q++){let rt=L(z[Q],k[Q],gt);st(rt.x,rt.y,d+F)}for(let Q=0,ct=T.length;Q<ct;Q++){let rt=T[Q];at=Z[Q];for(let Tt=0,ot=rt.length;Tt<ot;Tt++){let R=L(rt[Tt],at[Tt],gt);M?st(R.x,R.y+y[u-1].y,y[u-1].x+F):st(R.x,R.y,d+F)}}}Y(),nt();function Y(){let j=s.length/3;if(p){let tt=0,F=S*tt;for(let gt=0;gt<D;gt++){let Q=U[gt];vt(Q[2]+F,Q[1]+F,Q[0]+F)}tt=u+f*2,F=S*tt;for(let gt=0;gt<D;gt++){let Q=U[gt];vt(Q[0]+F,Q[1]+F,Q[2]+F)}}else{for(let tt=0;tt<D;tt++){let F=U[tt];vt(F[2],F[1],F[0])}for(let tt=0;tt<D;tt++){let F=U[tt];vt(F[0]+S*u,F[1]+S*u,F[2]+S*u)}}n.addGroup(j,s.length/3-j,0)}function nt(){let j=s.length/3,tt=0;mt(z,tt),tt+=z.length;for(let F=0,gt=T.length;F<gt;F++){let Q=T[F];mt(Q,tt),tt+=Q.length}n.addGroup(j,s.length/3-j,1)}function mt(j,tt){let F=j.length;for(;--F>=0;){let gt=F,Q=F-1;Q<0&&(Q=j.length-1);for(let ct=0,rt=u+f*2;ct<rt;ct++){let Tt=S*ct,ot=S*(ct+1),R=tt+gt+Tt,w=tt+Q+Tt,H=tt+Q+ot,J=tt+gt+ot;Ut(R,w,H,J)}}}function st(j,tt,F){l.push(j),l.push(tt),l.push(F)}function vt(j,tt,F){Ct(j),Ct(tt),Ct(F);let gt=s.length/3,Q=b.generateTopUV(n,s,gt-3,gt-2,gt-1);Ft(Q[0]),Ft(Q[1]),Ft(Q[2])}function Ut(j,tt,F,gt){Ct(j),Ct(tt),Ct(gt),Ct(tt),Ct(F),Ct(gt);let Q=s.length/3,ct=b.generateSideWallUV(n,s,Q-6,Q-3,Q-2,Q-1);Ft(ct[0]),Ft(ct[1]),Ft(ct[3]),Ft(ct[1]),Ft(ct[2]),Ft(ct[3])}function Ct(j){s.push(l[j*3+0]),s.push(l[j*3+1]),s.push(l[j*3+2])}function Ft(j){r.push(j.x),r.push(j.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return $x(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];n.push(o)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Aa[s.type]().fromJSON(s)),new i(n,t.options)}},Jx={generateTopUV:function(i,t,e,n,s){let r=t[e*3],a=t[e*3+1],o=t[n*3],l=t[n*3+1],c=t[s*3],u=t[s*3+1];return[new ft(r,a),new ft(o,l),new ft(c,u)]},generateSideWallUV:function(i,t,e,n,s,r){let a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[n*3],u=t[n*3+1],d=t[n*3+2],p=t[s*3],m=t[s*3+1],g=t[s*3+2],x=t[r*3],f=t[r*3+1],h=t[r*3+2];return Math.abs(o-u)<Math.abs(a-c)?[new ft(a,1-l),new ft(c,1-d),new ft(p,1-g),new ft(x,1-h)]:[new ft(o,1-l),new ft(u,1-d),new ft(m,1-g),new ft(f,1-h)]}};function $x(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Ia=class i extends zl{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var Pe=class i extends Ke{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,u=[],d=new O,p=new O,m=[],g=[],x=[],f=[];for(let h=0;h<=n;h++){let b=[],y=h/n,M=0;h===0&&a===0?M=.5/e:h===n&&l===Math.PI&&(M=-.5/e);for(let P=0;P<=e;P++){let A=P/e;d.x=-t*Math.cos(s+A*r)*Math.sin(a+y*o),d.y=t*Math.cos(a+y*o),d.z=t*Math.sin(s+A*r)*Math.sin(a+y*o),g.push(d.x,d.y,d.z),p.copy(d).normalize(),x.push(p.x,p.y,p.z),f.push(A+M,1-y),b.push(c++)}u.push(b)}for(let h=0;h<n;h++)for(let b=0;b<e;b++){let y=u[h][b+1],M=u[h][b],P=u[h+1][b],A=u[h+1][b+1];(h!==0||a>0)&&m.push(y,M,A),(h!==n-1||l<Math.PI)&&m.push(M,P,A)}this.setIndex(m),this.setAttribute("position",new ae(g,3)),this.setAttribute("normal",new ae(x,3)),this.setAttribute("uv",new ae(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Rs=class i extends Ke{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let a=[],o=[],l=[],c=[],u=new O,d=new O,p=new O;for(let m=0;m<=n;m++)for(let g=0;g<=s;g++){let x=g/s*r,f=m/n*Math.PI*2;d.x=(t+e*Math.cos(f))*Math.cos(x),d.y=(t+e*Math.cos(f))*Math.sin(x),d.z=e*Math.sin(f),o.push(d.x,d.y,d.z),u.x=t*Math.cos(x),u.y=t*Math.sin(x),p.subVectors(d,u).normalize(),l.push(p.x,p.y,p.z),c.push(g/s),c.push(m/n)}for(let m=1;m<=n;m++)for(let g=1;g<=s;g++){let x=(s+1)*m+g-1,f=(s+1)*(m-1)+g-1,h=(s+1)*(m-1)+g,b=(s+1)*m+g;a.push(x,f,b),a.push(f,h,b)}this.setIndex(a),this.setAttribute("position",new ae(o,3)),this.setAttribute("normal",new ae(l,3)),this.setAttribute("uv",new ae(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var zi=class i extends Ke{constructor(t=new Ta(new O(-1,-1,0),new O(-1,1,0),new O(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let a=t.computeFrenetFrames(e,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new O,l=new O,c=new ft,u=new O,d=[],p=[],m=[],g=[];x(),this.setIndex(g),this.setAttribute("position",new ae(d,3)),this.setAttribute("normal",new ae(p,3)),this.setAttribute("uv",new ae(m,2));function x(){for(let y=0;y<e;y++)f(y);f(r===!1?e:0),b(),h()}function f(y){u=t.getPointAt(y/e,u);let M=a.normals[y],P=a.binormals[y];for(let A=0;A<=s;A++){let I=A/s*Math.PI*2,E=Math.sin(I),v=-Math.cos(I);l.x=v*M.x+E*P.x,l.y=v*M.y+E*P.y,l.z=v*M.z+E*P.z,l.normalize(),p.push(l.x,l.y,l.z),o.x=u.x+n*l.x,o.y=u.y+n*l.y,o.z=u.z+n*l.z,d.push(o.x,o.y,o.z)}}function h(){for(let y=1;y<=e;y++)for(let M=1;M<=s;M++){let P=(s+1)*(y-1)+(M-1),A=(s+1)*y+(M-1),I=(s+1)*y+M,E=(s+1)*(y-1)+M;g.push(P,A,E),g.push(A,I,E)}}function b(){for(let y=0;y<=e;y++)for(let M=0;M<=s;M++)c.x=y/e,c.y=M/s,m.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new Aa[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};var he=class extends Fi{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Bt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Bt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=mu,this.normalScale=new ft(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Fe,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function ea(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Kx(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Is=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Hl=class extends Is{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Kc,endingEnd:Kc}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case jc:r=t,o=2*e-n;break;case Qc:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case jc:a=t,l=2*n-e;break;case Qc:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,u=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=this._offsetPrev,d=this._offsetNext,p=this._weightPrev,m=this._weightNext,g=(n-e)/(s-e),x=g*g,f=x*g,h=-p*f+2*p*x-p*g,b=(1+p)*f+(-1.5-2*p)*x+(-.5+p)*g+1,y=(-1-m)*f+(1.5+m)*x+.5*g,M=m*f-m*x;for(let P=0;P!==o;++P)r[P]=h*a[u+P]+b*a[c+P]+y*a[l+P]+M*a[d+P];return r}},Gl=class extends Is{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=(n-e)/(s-e),d=1-u;for(let p=0;p!==o;++p)r[p]=a[c+p]*d+a[l+p]*u;return r}},Wl=class extends Is{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Cn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=ea(e,this.TimeBufferType),this.values=ea(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:ea(t.times,Array),values:ea(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Wl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Gl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Hl(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case oa:e=this.InterpolantFactoryMethodDiscrete;break;case xl:e=this.InterpolantFactoryMethodLinear;break;case to:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return oa;case this.InterpolantFactoryMethodLinear:return xl;case this.InterpolantFactoryMethodSmooth:return to}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&Kx(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===to,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],u=t[o+1];if(c!==u&&(o!==1||c!==t[0]))if(s)l=!0;else{let d=o*n,p=d-n,m=d+n;for(let g=0;g!==n;++g){let x=e[d+g];if(x!==e[p+g]||x!==e[m+g]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let d=o*n,p=a*n;for(let m=0;m!==n;++m)e[p+m]=e[d+m]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};Cn.prototype.TimeBufferType=Float32Array;Cn.prototype.ValueBufferType=Float32Array;Cn.prototype.DefaultInterpolation=xl;var ki=class extends Cn{constructor(t,e,n){super(t,e,n)}};ki.prototype.ValueTypeName="bool";ki.prototype.ValueBufferType=Array;ki.prototype.DefaultInterpolation=oa;ki.prototype.InterpolantFactoryMethodLinear=void 0;ki.prototype.InterpolantFactoryMethodSmooth=void 0;var Xl=class extends Cn{};Xl.prototype.ValueTypeName="color";var ql=class extends Cn{};ql.prototype.ValueTypeName="number";var Yl=class extends Is{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let u=c+o;c!==u;c+=4)pi.slerpFlat(r,0,a,c-o,a,c,l);return r}},Pa=class extends Cn{InterpolantFactoryMethodLinear(t){return new Yl(this.times,this.values,this.getValueSize(),t)}};Pa.prototype.ValueTypeName="quaternion";Pa.prototype.InterpolantFactoryMethodSmooth=void 0;var Vi=class extends Cn{constructor(t,e,n){super(t,e,n)}};Vi.prototype.ValueTypeName="string";Vi.prototype.ValueBufferType=Array;Vi.prototype.DefaultInterpolation=oa;Vi.prototype.InterpolantFactoryMethodLinear=void 0;Vi.prototype.InterpolantFactoryMethodSmooth=void 0;var Zl=class extends Cn{};Zl.prototype.ValueTypeName="vector";var Jl=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,d){return c.push(u,d),this},this.removeHandler=function(u){let d=c.indexOf(u);return d!==-1&&c.splice(d,2),this},this.getHandler=function(u){for(let d=0,p=c.length;d<p;d+=2){let m=c[d],g=c[d+1];if(m.global&&(m.lastIndex=0),m.test(u))return g}return null}}},jx=new Jl,$l=class{constructor(t){this.manager=t!==void 0?t:jx,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};$l.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ps=class extends ve{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Bt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},jn=class extends Ps{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ve.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Bt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},Po=new Kt,tu=new O,eu=new O,gr=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ft(512,512),this.map=null,this.mapPass=null,this.matrix=new Kt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new cr,this._frameExtents=new ft(1,1),this._viewportCount=1,this._viewports=[new ne(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;tu.setFromMatrixPosition(t.matrixWorld),e.position.copy(tu),eu.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(eu),e.updateMatrixWorld(),Po.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Po),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Po)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Kl=class extends gr{constructor(){super(new Te(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(t){let e=this.camera,n=Ts*2*t.angle*this.focus,s=this.mapSize.width/this.mapSize.height,r=t.distance||e.far;(n!==e.fov||s!==e.aspect||r!==e.far)&&(e.fov=n,e.aspect=s,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}},Da=class extends Ps{constructor(t,e,n=0,s=Math.PI/3,r=0,a=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(ve.DEFAULT_UP),this.updateMatrix(),this.target=new ve,this.distance=n,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new Kl}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}},nu=new Kt,js=new O,Do=new O,jl=class extends gr{constructor(){super(new Te(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ft(4,2),this._viewportCount=6,this._viewports=[new ne(2,1,1,1),new ne(0,1,1,1),new ne(3,1,1,1),new ne(1,1,1,1),new ne(3,0,1,1),new ne(1,0,1,1)],this._cubeDirections=[new O(1,0,0),new O(-1,0,0),new O(0,0,1),new O(0,0,-1),new O(0,1,0),new O(0,-1,0)],this._cubeUps=[new O(0,1,0),new O(0,1,0),new O(0,1,0),new O(0,1,0),new O(0,0,1),new O(0,0,-1)]}updateMatrices(t,e=0){let n=this.camera,s=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),js.setFromMatrixPosition(t.matrixWorld),n.position.copy(js),Do.copy(n.position),Do.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(Do),n.updateMatrixWorld(),s.makeTranslation(-js.x,-js.y,-js.z),nu.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(nu)}},La=class extends Ps{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new jl}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},Ql=class extends gr{constructor(){super(new ga(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Rn=class extends Ps{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ve.DEFAULT_UP),this.updateMatrix(),this.target=new ve,this.shadow=new Ql}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var uc="\\[\\]\\.:\\/",Qx=new RegExp("["+uc+"]","g"),fc="[^"+uc+"]",t_="[^"+uc.replace("\\.","")+"]",e_=/((?:WC+[\/:])*)/.source.replace("WC",fc),n_=/(WCOD+)?/.source.replace("WCOD",t_),i_=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",fc),s_=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",fc),r_=new RegExp("^"+e_+n_+i_+s_+"$"),a_=["material","materials","bones","map"],tc=class{constructor(t,e,n){let s=n||ce.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},ce=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Qx,"")}static parseTrackName(t){let e=r_.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);a_.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===c){c=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ce.Composite=tc;ce.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ce.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ce.prototype.GetterByBindingType=[ce.prototype._getValue_direct,ce.prototype._getValue_array,ce.prototype._getValue_arrayElement,ce.prototype._getValue_toArray];ce.prototype.SetterByBindingTypeAndVersioning=[[ce.prototype._setValue_direct,ce.prototype._setValue_direct_setNeedsUpdate,ce.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ce.prototype._setValue_array,ce.prototype._setValue_array_setNeedsUpdate,ce.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ce.prototype._setValue_arrayElement,ce.prototype._setValue_arrayElement_setNeedsUpdate,ce.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ce.prototype._setValue_fromArray,ce.prototype._setValue_fromArray_setNeedsUpdate,ce.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var U_=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");var vr=new O;function dn(i,t,e,n,s,r){let a=2*Math.PI*s/4,o=Math.max(r-2*s,0),l=Math.PI/4;vr.copy(t),vr[n]=0,vr.normalize();let c=.5*a/(a+o),u=1-vr.angleTo(i)/l;return Math.sign(vr[e])===1?u*c:o/(a+o)+c+c*(1-u)}var Us=class extends Ee{constructor(t=1,e=1,n=1,s=2,r=.1){if(s=s*2+1,r=Math.min(t/2,e/2,n/2,r),super(1,1,1,s,s,s),s===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let o=new O,l=new O,c=new O(t,e,n).divideScalar(2).subScalar(r),u=this.attributes.position.array,d=this.attributes.normal.array,p=this.attributes.uv.array,m=u.length/6,g=new O,x=.5/s;for(let f=0,h=0;f<u.length;f+=3,h+=2)switch(o.fromArray(u,f),l.copy(o),l.x-=Math.sign(l.x)*x,l.y-=Math.sign(l.y)*x,l.z-=Math.sign(l.z)*x,l.normalize(),u[f+0]=c.x*Math.sign(o.x)+l.x*r,u[f+1]=c.y*Math.sign(o.y)+l.y*r,u[f+2]=c.z*Math.sign(o.z)+l.z*r,d[f+0]=l.x,d[f+1]=l.y,d[f+2]=l.z,Math.floor(f/m)){case 0:g.set(1,0,0),p[h+0]=dn(g,l,"z","y",r,n),p[h+1]=1-dn(g,l,"y","z",r,e);break;case 1:g.set(-1,0,0),p[h+0]=1-dn(g,l,"z","y",r,n),p[h+1]=1-dn(g,l,"y","z",r,e);break;case 2:g.set(0,1,0),p[h+0]=1-dn(g,l,"x","z",r,t),p[h+1]=dn(g,l,"z","x",r,n);break;case 3:g.set(0,-1,0),p[h+0]=1-dn(g,l,"x","z",r,t),p[h+1]=1-dn(g,l,"z","x",r,n);break;case 4:g.set(0,0,1),p[h+0]=1-dn(g,l,"x","y",r,t),p[h+1]=1-dn(g,l,"y","x",r,e);break;case 5:g.set(0,0,-1),p[h+0]=dn(g,l,"x","y",r,t),p[h+1]=1-dn(g,l,"y","x",r,e);break}}};var{sin:je,cos:Fs,PI:Ba}=Math,pc=i=>.5-.5*Fs(Ba*Math.max(0,Math.min(1,i))),mc=["warung","minimarket","mosque","hospital","terminal","ricefield"];function Cu(i){let t=new Map;for(let e of i){if(!e.living&&!mc.includes(e.world))continue;let n=e.living||{},s=n.id||e.world,r=n.reset?{}:t.get(s)||{},a={...r,...n,props:{...r.props,...n.props},set:e.set??r.set,time:e.time??r.time,weather:e.weather??r.weather,builder:e.builder??r.builder},o=r.object?r.open:n.change==="close";a.open=n.change?n.change==="open":a.open||!1,a.object=n.object||a.object;for(let l of["set","time","weather","builder"])a[l]!=null&&(e[l]=a[l]);e.live={...a,from:o,change:n.change,activity:n.activity,route:n.route},t.set(s,a)}}function Ru(i,t){let e=i.live;return-1.19*(Number(e.from)+(Number(e.open)-Number(e.from))*pc((t-.12)/.76))}function Iu(i,t){let e=Ru(i,t);return[.49+.63*Fs(e)+.078*je(e),1.51,-.105-.63*je(e)+.078*Fs(e)]}function dc(i){let t=i%8,e=Math.floor(i/8),n=t<3?0:t<7?pc((t-3)/4):1;return{color:t<3?0:t<6.35?2:1,offset:12*(e+n)}}function Ns(i,t){return[(t-3)*.36,i==="stairs"?.135*Math.min(4,Math.max(0,t-1)):0,i==="avoid"?.92*je(Math.PI*t/6):0]}function Pu(i,t){let e=t*7,n=Math.min(6,Math.floor(e)),s=pc(e-n),r=(l,c)=>l.map((u,d)=>u+(c[d]-u)*s),a=[0,1].map(l=>{if(l!==n%2)return Ns(i,n);let c=r(Ns(i,Math.max(0,n-1)),Ns(i,Math.min(6,n+1)));return c[1]+=(i==="stairs"?.24:.13)*je(Ba*s),c}),o=r(Ns(i,Math.max(0,n-1)),Ns(i,Math.min(6,n+1)));return{feet:a,center:o.map((l,c)=>(l+Ns(i,n)[c])/2)}}function Du(i,{box:t,orb:e,cylinder:n,sign:s,tree:r,plant:a,pane:o}){let l=i.world,c=16772558,u=1603691,d=13192249,p=2573402;if(t(14268558,0,-.1,0,45,.2,25),l==="ricefield"){t(8172348,0,-.068,-5.5,36,.15,8);for(let f=-4;f<=4;f++){e(f%2?4818012:3698534,f*3,0,-9,4.6,2.9+je(f),3),t(14992224,f*.96,.08,-4.31,.8,.15,5.41);for(let h=0;h<10;h++)e(11191605,f*.96+.27*Fs(h),.3,-1.73-h*.44,.14,.36,.12).userData.wind=!0}for(let f of[-1.92,-.66])n(7948849,f,.86,-3.4,.061,1.72);t(9526586,-1.29,.71,-3.4,1.55,.28,1.16);for(let f of[-1,1])t(13005364,-1.29+f*.48,1.96,-3.4,1.22,.14,1.65).rotation.z=-f*.54;r(1.81,-3.73,1.2);return}let[m,g]={warung:["WARUNG SARI",d],minimarket:["MINI MART",1472684],mosque:["MASJID NUR",u],hospital:["RUMAH SAKIT",1476989],terminal:["TERMINAL",p]}[l],x=i.builder?.accent||g;t(c,0,1.81,-5.9,8,3.62,2.6),t(x,0,.31,-4.56,8,.62,.16),t(x,0,3.6,-5.33,8.54,.23,2.39);for(let f of[-1,1])o(f*2,1.7,-4.49,1.72,1.71),t(p,f*.44,1.25,-4.49,.864,2.5,.16),t(8568779,f*.44,1.54,-4.39,.767,1.72,.04),t(c,f*.119,1.28,-4.32,.055,.34,.054),a(f*2.5,0,-3.45,1.28);if(l==="mosque"){let f=e(u,0,3.64,-5.22,1.57,1.51,1.55);f.geometry=new Pe(1,28,12,0,2*Ba,0,Ba/2),n(16763463,0,5.31,-5.22,.04,.57),e(16763463,0,5.59,-5.22,.12);for(let h of[-1,1])n(c,2.36*h,2.52,-5,.29,5.04),n(u,2.36*h,4.74,-5,.39,.21),e(u,2.36*h,5.04,-5,.32,.43,.32)}else if(l==="hospital"){t(c,0,4.38,-5.69,6,1.58,2);for(let f of[-1,1])o(f*1.72,4.41,-4.61,1.85,1.05);for(let f of[0,1])t(d,0,4.4,-4.58,f?.32:1.16,f?1.16:.32,.12)}else if(l==="terminal"){for(let f of[-1,1]){t(p,f*2.2,1.67,-2.86,.13,3.34,.13),t(16763971,f*1.58,.49,-3.19,1.01,.19,.5);for(let h of[-1,1])t(p,f*1.58+.34*h,.245,-3.19,.08,.49,.36)}t(p,0,3.39,-3.64,7,.16,2.54);for(let f=-3;f<=3;f++)t(c,f*.55,.006,1.14,.29,.012,1.36)}else{for(let f=-8;f<=8;f++)t(f%2?c:x,f*.34,2.61,-3.96,.34,.129,1.23).rotation.x=.24;if(l==="warung"){t(9389868,-1.35,.44,-2.08,1.82,.88,.52),t(16762746,-1.35,.91,-2.08,1.92,.11,.63);for(let f=0;f<9;f++)e(f%2?16756262:15227193,-2+f*.16,1.04,-2.08,.1)}else for(let f of[-1,1])for(let h=0;h<4;h++)for(let b=-2;b<=2;b++)t([d,c,16759333,u][(b+h+2)%4],2*f+b*.29,1.08+h*.35,-4.36,.206,.27,.07)}s(i.builder?.sign||m,x,0,3.107,l==="terminal"?-2.33:-4.19,3.24,.62)}function Lu(i,t,{box:e,orb:n,cylinder:s,shade:r,tree:a}){let o=t.live,l=[],c=2700617,u=16773076,d=9786424,p=16759346;function m(g,x,f){let h=new Be;return h.position.set(g,x,f),i.add(h),h}for(let[g,x]of(o.npcs||[]).entries()){let f=x==="vendor",h=x==="pedestrian",b=x==="student",y=m(f?-1.35:[-1.54,1.42,-.54,.54][g],0,f?-2.83:h?-1.036:-1.56-g*.18);b&&y.scale.setScalar(.81);let M={vendor:2266741,student:u,resident:15038018,pedestrian:4360380}[x];y.add(e(M,0,.83,0,.51,.63,.34,.082),e(15969139,0,1.457,0,.62,.596,.54,.13),e(c,0,1.712,0,.65,.241,.58,.085)),(f||b)&&y.add(e(b?12204338:u,0,1.747,.078,.687,.146,.694,.054)),y.add(e(9977669,0,1.343,.273,.139,.031,.021));for(let A of[-1,1]){let I=m(A*.132,.544,0),E=m(A*.318,1.08,0);y.add(I,E,n(c,A*.134,1.474,.268,.032,.052,.021)),I.add(e(b?11942194:c,0,-.236,0,.211,.483,.253,.048),e(c,0,-.479,.035,.223,.13,.342,.034)),E.add(e(M,0,-.131,0,.154,.34,.24,.067),n(15377268,0,-.392,0,.079,.17,.097)),l.push(v=>{I.rotation.x=h?A*.44*je(6*v):0,E.rotation.x=h?-I.rotation.x:f?-.98:.12*je(3*v+g)})}let P=r(y.position.x,y.position.z,.42,.193);l.push(A=>{h?(y.position.x=(A*.81+g*1.67)%7-3.5,y.rotation.y=1.22,P.position.x=y.position.x):y.rotation.y=.19*je(A+g)})}if(o.nature){a(-2.54,-2.38,.87);for(let g=0;g<44;g++){let x=n(7315769,(g%2?1:-1)*(1.71+.051*(g%17)),.119,-1.01+.31*Fs(g),.033,.164,.044);l.push(f=>x.rotation.z=.38*je(f*3+g*.22))}for(let g=0;g<5;g++){let x=g<3,f=m(0,0,x?-5:-1.36);f.add(n(c,0,0,0,.036,.074,.052));for(let h of[-1,1]){let b=n(x?c:g===3?p:15689618,h*(x?.139:.07),0,0,x?.174:.077,x?.042:.089,.027);f.add(b),l.push(y=>b.rotation.z=h*.8*je(y*(x?9:21)+g))}l.push(h=>{f.position.x=x?3.4*je(.42*h+g*.36):1.56*je(h*.87+g*3),f.position.y=x?4.29+.3*je(h+g):1.18+.58*Fs(2*h+g)})}}if(o.traffic){s(c,1.34,1.57,-1.92,.048,3.14),e(c,1.34,2.664,-1.92,.459,1.179,.21,.068);for(let g=0;g<3;g++){let x=n(c,1.34,3.024-g*.36,-1.792,.144,.144,.059);x.material=new ke,l.push(f=>x.material.color.setHex(dc(f).color===g?[16725029,16760354,3796852][g]:4410192))}for(let g=0;g<4;g++){let x=m(0,0,-.71),f=[16097577,12863041,3704997,5742702][g];x.add(e(f,0,.506,0,2.16,.59,.96,.13),e(f,-.12,.956,0,1.46,.609,.895,.123));for(let h of[-1,1]){x.add(e(11722982,h*.319-.12,.972,.451,.56,.393,.035,.045),e(u,h*.974,.539,.473,.153,.135,.048));let b=m(h*.69,.244,.459);x.add(b),b.add(n(c,0,0,0,.244,.244,.111),n(u,0,0,.095,.112,.112,.027),e(c,0,0,.125,.167,.038,.013)),l.push(y=>b.rotation.z=-dc(y).offset/.244)}l.push(h=>x.position.x=(dc(h).offset+6-g*3+12)%12-6)}}for(let[g,[x,f]]of Object.entries(o.props))g==="crate"?e(d,x,.273,f,.559,.546,.557,.04):(s(12408375,x,.166,f,.192,.332),n(5544003,x,.506,f,.258,.285,.243));if(o.route==="avoid"&&e(d,0,.356,0,.49,.712,.461,.042),o.route==="stairs")for(let g=0;g<4;g++)e(d,.6+g*.18,.0675+g*.135,0,1.56-.36*g,.135,1.06);if(o.object){let g=o.object==="fridge",x=o.object==="window",f=g?11590357:x?7518427:d,h=x?1.23:o.object==="door"?2.68:2.27,b=x?1.51:h/2;e(c,.88,b,-.49,.91,h,.12);for(let P of[-1,1])e(f,.88+P*.414,b,-.28,.084,h,.432),e(f,.88,b+P*(h/2-.045),-.28,.91,.09,.432);if(g||o.object==="wardrobe")for(let P=1;P<4;P++){e(u,.88,P*.49,-.268,.79,.052,.34);for(let A=0;A<3;A++)e([p,15427654,6206616][A],.648+A*.216,P*.49+.147,-.28,.17,.242,.197,.036)}let y=m(.49,0,-.105),M=n(p,.63,1.51,.078,.066);i.userData.knob=M,y.add(e(f,.39,b,0,.78,h-.113,.084,.035),M),x&&y.add(e(u,.39,b,.047,.04,h-.11,.042),e(u,.39,b,.047,.78,.04,.042)),l.push((P,A)=>y.rotation.y=Ru(t,A))}i.userData.tick=(g,x)=>l.forEach(f=>f(g,x))}function Uu(i,t,e){if(!e.change&&!e.route)return;let n=i.userData.knob?.getWorldPosition(new O),s=0,r=0,a=!1;if(t.traverseVisible(o=>{if(o.userData.panelHand){if(o.getWorldPosition(new O).distanceTo(n)>.002)throw Error("Tangan lepas dari panel");s++}if(o.userData.sole){let l=o.getWorldPosition(new O),c=e.route==="stairs"?.135*Math.max(0,Math.min(4,Math.floor(l.x/.36+2.5))):0;if(l.y-.075<c-.001)throw Error("Kaki menembus tangga");if(Math.abs(l.y-.075-c)<.002&&(a=!0),e.route==="avoid"&&Math.abs(l.x)<.422&&Math.abs(l.z)<.341)throw Error("Kaki menabrak peti");r++}}),e.change&&s!==1)throw Error("Pegangan tidak ditemukan");if(e.route&&(r!==2||!a))throw Error("Pijakan hilang")}var za={house:{name:"Rumah",accent:"#137D76",indoor:!1},bedroom:{name:"Kamar tidur",accent:"#367FA1",indoor:!0},kitchen:{name:"Dapur",accent:"#278677",indoor:!0},school:{name:"Sekolah",accent:"#B94439",indoor:!1},highway:{name:"Jalan raya",accent:"#007969",indoor:!1},city:{name:"Perkotaan",accent:"#C34539",indoor:!1},warung:{name:"Warung",accent:"#c94c39",indoor:!1},minimarket:{name:"Minimarket",accent:"#1678ac",indoor:!1},mosque:{name:"Masjid",accent:"#18786b",indoor:!1},hospital:{name:"Rumah sakit",accent:"#16897d",indoor:!1},terminal:{name:"Terminal",accent:"#27445a",indoor:!1},ricefield:{name:"Sawah",accent:"#7cb33c",indoor:!1}};var ka=i=>Object.hasOwn(za,i.world),mn=i=>ka(i)&&za[i.world].indoor,{PI:l_,sin:Gi,cos:yr}=Math,me=16773582,pn=9982775,De=2438990,_i=16756275,gc=4297575;function Nu(i,t,e=0){let n=t.world,s=t.builder||{},r=s.accent||za[n].accent,a=t.time==="night",o=t.time==="evening",l=t.weather==="rain",c=a?16764530:7453390,u=a?2241386:l?8494263:o?16757883:9165041;i.background=new Bt(u),i.fog=new va(u,17,38),i.add(new jn(a?12965887:16775935,16765613,a?1.3:1.7));let d=new Rn(o?16760195:16772821,a?1:2.15);d.position.set(-5,8,4),i.add(d);let p=new Map,m=new Map;function g(L,S,D,N,k){p.has(S)||p.set(S,new he({color:S,roughness:.79}));let Z=new Xt(L,p.get(S));return i.add(Z),Z.position.set(D,N,k),Z}let x=new Ee,f=new Pe(1,12,9);function h(L,S,D,N,k,Z,at,wt=0){if(!wt){let Y=g(x,L,S,D,N);return Y.scale.set(k,Z,at),Y}let Lt=[k,Z,at,wt].join("/");return m.has(Lt)||m.set(Lt,new Us(k,Z,at,2,wt)),g(m.get(Lt),L,S,D,N)}function b(L,S,D,N,k,Z=k,at=k){let wt=g(f,L,S,D,N);return wt.scale.set(k,Z,at),wt}function y(L,S,D,N,k,Z,at=k){return g(new Kn(k,at,Z,16),L,S,D,N)}function M(L,S,D,N,k,Z,at){h(S,D,N,k,Z,at,.105,.036);let wt=document.createElement("canvas");wt.width=1024,wt.height=Math.round(1024*at/Z);let Lt=wt.getContext("2d");Lt.fillStyle="#fff7dc",Lt.textAlign="center",Lt.textBaseline="middle",Lt.font="bold "+Math.round(.64*wt.height)+"px sans-serif",Lt.fillText(L,512,wt.height*.54,924);let Y=new gi(wt);Y.colorSpace=Ie;let nt=new Xt(new hn(Z,at),new ke({map:Y,transparent:!0}));nt.position.set(D,N,k+.055),i.add(nt)}function P(L,S,D,N,k=.008){let Z=b(6310200,L,k,S,D,.004,N);return Z.material=new ke({color:4203576,transparent:!0,opacity:.19,depthWrite:!1}),Z}function A(L,S,D,N){y(12869697,L,S+.19*N,D,.22*N,.38*N,.156*N),y(15107665,L,S+.34*N,D,.246*N,.082*N);for(let k=-2;k<=2;k++)b(k%2?gc:7715147,L+k*.118*N,S+(.704-.066*Math.abs(k))*N,D+.071*yr(k)*N,.111*N,.35*N,.099*N).rotation.z=-k*.43}function I(L,S,D=1){y(pn,L,D,S,.097*D,2*D,.15*D),P(L,S,.66*D,.368*D);for(let N=-1;N<=1;N++)b([gc,6990924,4625745][N+1],L+N*.45*D,(2.5-.414*Math.abs(N))*D,S,.637*D,.789*D,.678*D).userData.wind=!0}function E(L,S,D,N,k,Z=me){h(Z,L,S,D,N,k,.106,.028),h(c,L,S,D+.062,N-.134,k-.132,.038),h(Z,L,S,D+.095,.04,k,.054),h(Z,L,S+.128,D+.095,N,.04,.054),h(Z,L,S-k/2,D+.086,N+.14,.08,.222)}function v(L,S){if(y(De,L,1.73,S,.045,3.46),y(De,L,.224,S,.114,.448),h(De,L,3.45,S+.354,.094,.09,.82),h(De,L,3.43,S+.742,.326,.15,.464,.045),h(16767862,L,3.346,S+.742,.298,.044,.421),a){let D=new La(16758860,3,5);D.position.set(L,3.16,S+.74),i.add(D)}}function _(){for(let L=-4;L<=4;L++){let S=L*3.6;if(a)for(let D=0;D<7;D++)b(me,S+Gi(D*5+L),4+3*yr(D*7+L),-11,.028);else for(let D=-1;D<=1;D++)b(me,S+D*.62,5.72+Gi(L*5)-.21*Math.abs(D),-10,.806,.465,.62).userData.cloud=!0}}function T(L){h(7515497,0,-.101,0,50,.2,38),h(14070927,0,-.05,0,L?24:3.6,.1,19);for(let k=-3;k<=6;k++)h(11770239,0,.002,k*.85,L?20:3.6,.004,.022);let S=L?10:5.9;h(L?16768930:16764290,0,1.67,-4.67,S,3.34,3),h(r,0,.31,-3.15,S,.62,.172),h(me,0,3.31,-4.5,S+.59,.17,3.67);let D=L?r:12077364,N=new An(1,1,4);N.rotateY(l_/4),g(N,D,0,4,-4.5).scale.set((S+.84)*.707,1.37,2.69);for(let k=0;k<3;k++)h(14204577,0,.074+k*.115,-2.358-k*.247,2.32-k*.175,.148+k*.23,.605);h(me,0,1.54,-3.06,1.524,2.43,.121);for(let k of[-1,1])h(pn,k*.342,1.514,-2.971,.664,2.264,.097),h(7749679,k*.342,.838,-2.917,.504,.684,.048),h(c,k*.342,2.013,-2.917,.491,.874,.048),b(_i,k*.121,1.384,-2.826,.065),E(k*1.85,1.714,-3.038,1.19,1.426),L&&E(k*3.83,1.714,-3.038,1.58,1.426),h(me,k*1.081,1.644,-2.61,.15,2.74,.15),A(k*1.43,0,-2.216,1.03),I(k*(L?5.8:3.29),-2.41,1.24);if(h(r,0,2.9,-2.793,L?4.14:2.8,.168,1.26,.045),L){M(s.sign||"SD NUSANTARA",2311531,0,3.231,-2.256,3.48,.57),y(13885157,-1.674,1.94,-1.74,.027,3.88);for(let k=0;k<2;k++)h(k?me:15413544,-1.248,3.71-k*.25,-1.74,.84,.25,.034);b(_i,-1.674,3.93,-1.74,.06);for(let k=-4;k<=4;k++)h(me,k*.75,.006,1.28,.56,.011,.068)}else{for(let k=-9;k<=9;k++)Math.abs(k)>5&&h(me,k*.344,.402,-1.62,.247,.81,.106,.045);for(let k of[-1,1])h(me,k*2.68,.42,-1.7,1.65,.107,.1);for(let k=-4;k<=4;k++)h(k%2?me:r,k*.536,2.55,-2.702,.532,.082,.835).rotation.x=.26;b(16768124,0,2.66,-2.389,.129)}}function B(L){h(13935214,0,-.096,0,36,.192,32);for(let D=-9;D<=8;D++){h(10910040,0,.001,D*.52,30,.002,.014);for(let N=-3;N<4;N++)h(10910040,N*2.1+D%2*1.05,.001,D*.52+.26,.016,.002,.51)}h(L?16769971:10471106,0,e?5:3,-3.82,36,e?10:6,.2),h(me,0,.138,-3.66,36,.276,.12);let S=L?0:-.84;if(E(S,2.48,-3.61,1.914,1.834),h(a?3293547:u,S,2.48,-3.523,1.767,1.682,.013),l||t.weather==="snow")for(let D=0;D<38;D++)h(me,S+Gi(D*9)*.765,2.48+.711*yr(7*D),-3.511,.019,l?.092:.027,.011).rotation.z=.24;for(let D of[-1,1])for(let N=0;N<3;N++)h(N%2?me:r,S+D*(.894+N*.13),2.447,-3.352,.154,2.178,.122,.046);if(h(pn,S,3.59,-3.33,2.73,.058,.094),L){for(let D=-5;D<=5;D++){let N=D*.855;h(r,N,.551,-3.104,.846,1.102,.954,.045),h(1593690,N,.621,-2.61,.759,.892,.074,.035),h(r,N,.621,-2.562,.705,.823,.038),h(_i,N,.886,-2.514,.272,.051,.057),Math.abs(D)>1&&(h(pn,N,2.829,-3.345,.85,1.23,.616,.038),h(16766102,N,2.829,-3.018,.777,1.154,.066),h(pn,N+.254,2.54,-2.971,.043,.262,.047))}h(me,0,1.171,-3.106,9.48,.151,1.208,.048),h(De,-1.23,1.257,-3.054,1.066,.051,.75),y(14501172,-1.23,1.5,-3.015,.342,.436,.285),y(De,-1.23,1.741,-3.015,.368,.054),b(De,-1.23,1.809,-3.015,.079);for(let D of[-1,1])h(De,-1.23+D*.397,1.594,-3.015,.182,.071,.119);if(h(7772075,0,1.259,-2.938,.946,.04,.561),y(11716810,.246,1.511,-3.337,.039,.518),h(11716810,.246,1.752,-3.166,.08,.08,.342),A(.744,1.249,-3,.882),t.live?.object!=="fridge"){h(12509917,1.811,1.483,-2.681,1.166,2.966,1.179,.114),h(De,1.811,2.115,-2.093,1.121,.035,.046);for(let D of[1.651,2.477])h(De,1.455,D,-2.056,.073,.421,.079,.024);for(let D=0;D<3;D++)h([_i,r,15885891][D],1.78+.15*D,2.36+.17*D,-2.079,.141,.15,.026).rotation.z=.29*D}}else{let D=t.actors.some(Z=>["sleep","lie"].includes(Z.action));if(D||(h(pn,-.805,.25,-2.446,2.42,.5,1.58,.068),h(me,-.805,.586,-2.446,2.43,.291,1.566,.107),h(r,-.428,.746,-2.446,1.722,.183,1.569,.084),h(me,-1.605,.814,-2.446,.613,.211,1.161,.089),h(pn,-2,.67,-2.446,.115,1.334,1.64,.043)),t.live?.object!=="wardrobe"){h(pn,1.757,1.424,-2.925,1.37,2.848,1.044,.087);for(let Z of[-1,1])h(14722661,1.757+Z*.315,1.474,-2.378,.608,2.583,.092,.04),b(_i,1.757+Z*.117,1.422,-2.298,.057)}let N=D?.976:.831,k=D?-1.436:-1.966;h(pn,N,.364,k,.628,.728,.595,.038),y(_i,N,.96,k,.041,.475),y(16763492,N,1.245,k,.153,.319,.288);for(let Z of[-1,1])for(let at=0;at<3;at++)b(16768625,Z*(.31+.135*at),.01,2.032,.06,.008,.064);D&&(h(pn,0,.374,-1.88,1.752,.748,.114,.052),h(r,0,.009,2.28,2.52,.016,.398,.007))}}function U(L){h(4805733,0,-.12,0,42,.24,22);for(let S of[-1.69,1.69])h(me,0,.003,S,34,.006,.074);for(let S=-13;S<=13;S++)h(16766057,S*1.29,.003,1.18,.741,.006,.061);h(11120556,0,.101,-3.223,38,.202,2.371);for(let S=-20;S<=20;S++)h(S%2?me:De,S*.634,.088,-2.017,.631,.176,.111);if(L){for(let S=-6;S<=6;S++){let D=S*2.899,N=4.43+2.26*(1+Gi(S*41)),k=[14251347,7251116,16761970,6520983][(S+8)%4];h(k,D,N/2,-5.794,2.857,N,3.062);for(let Z=3;Z<N-.35;Z+=.831)for(let at=-1;at<=1;at++)h(a&&yr(Z*S+at)>-.2?16763738:3165293,D+.776*at,Z,-4.241,.501,.531,.057);h(De,D,1.19,-4.213,2.477,1.958,.121);for(let Z of[-1,1])h(c,D+Z*.621,1.19,-4.142,1.145,1.771,.035);M(S===0&&s.sign?s.sign:["KOPI","ROTI","BUKU","KIOS"][(S+8)%4],S%2?De:r,D,2.401,-4.047,2.411,.477);for(let Z=-4;Z<=4;Z++)h(Z%2?me:r,D+Z*.29,2.031,-3.923,.286,.079,.674).rotation.x=.23}for(let S=-4;S<=4;S++)v(S*5+1.45,-2.667),I(S*5-1.46,-3.184,.835);for(let S=-3;S<=3;S++)h(me,2.03,.005,S*.45,1.248,.01,.196)}else{for(let S=-6;S<=6;S++)b(S%2?4624257:7120739,S*3.3,0,-10,3.5,3.2+Gi(S*2),3),I(S*2.7+.548,-5.76,1+.2*Gi(S)),v(S*5+2.16,-2.967);h(8885919,0,.73,-2.558,38,.206,.109);for(let S=-12;S<=12;S++)h(De,S*1.204,.452,-2.586,.087,.57,.114);for(let S of[-1,1])h(De,S*1.24,1.932,-3.565,.091,3.68,.124);M(s.sign||"KOTA   \u2191",r,0,3.571,-3.49,2.92,.833)}}if(e>=2){for(let L of[-1,1]){if(n==="school"&&h(7622713,L*2.22,.044,-1.38,1.25,.088,1.46,.042),n==="house"||n==="school")for(let S=0;S<16;S++){let D=L*((n==="school"?1.67:1.89)+S*.069),N=-1.38+.53*Gi(S*8);b(S%3?gc:10275921,D,.112,N,.063,.18,.043).rotation.z=.5*yr(S),S%3===0&&b(S%2?_i:16737392,D,.254,N,.079),S%4===0&&b(9667702,D,n==="school"?.11:.044,N+.158,.122,.07,.083)}if(n==="highway"||n==="city"){y(pn,L*2.12,2.56,-3.82,.044,5.12);for(let S=0;S<14;S++){let D=(S+.5)*.152;h(De,D*L,4.74+.082*D*D,-3.82,.16,.018,.019).rotation.z=L*.162*D}}}if(n==="bedroom"||n==="kitchen"){let L=n==="bedroom"?1.24:-1.48;h(pn,L,3.61,-3.51,1.25,.074,.36);for(let S=0;S<4;S++)h([r,_i,me,13330004][S],L-.45+S*.129,3.83,-3.48,.118,.353,.18);A(L+.317,3.65,-3.48,.53)}}_();let z={box:h,orb:b,cylinder:y,sign:M,tree:I,plant:A,pane:E,shade:P};mc.includes(n)?Du(t,z):n==="house"||n==="school"?T(n==="school"):mn(t)?B(n==="kitchen"):U(n==="city"),t.live&&Lu(i,t,z)}var Fu={gaits:{stroll:[4.6,.31,-.035,.026],march:[8,.68,0,.085],tiptoe:[6,.23,.12,.021],jog:[9,.51,.095,.072],sprint:[16,.89,.26,.115],interval:[12,.72,.18,.091]},actions:["sit","write","readPhone","readWA","replyWA","call","chat","raise","point","sleep","lie","hold"],views:["auto","window","exterior"],models:["touring","city","sport","classic"]};var Ln=(...i)=>new O(...i),{sin:Ve,cos:Va,PI:vi}=Math,Ou=i=>Fu.gaits[i.action],xc=i=>["sleep","lie"].includes(i?.action),He=i=>i==="park"?.0205:["street","village","mountains"].includes(i)?.03:0;function Mr(i,t){return i.umbrella??(!mn(t)&&t.weather==="rain"&&["walk","stroll","march","tiptoe"].includes(i.action)&&["none","phone","flower"].includes(i.prop))}function Bu({root:i,torso:t,head:e,neck:n,arms:s,legs:r,blue:a,skin:o,box:l,node:c,limb:u,hairGroup:d}){let p=new Map;function m(x,f,h){if(!p.has(x)){let y=c(f);p.set(x,{g:y,update:h(y)})}let b=p.get(x);return b.g.visible=!0,b.update}let g=(x,f)=>{let h=u(x,a,o,.18,!1,l);return(b,y,M,P=.395)=>h(Ln(f*.378,.681,0),Ln(b,y,M),Ln(f,-1,0),P)};return(x,f,h,b,y,M=f.speaker)=>{p.forEach(E=>E.g.visible=!1),n.position.z=0,d.visible=!0,i.rotation.x=0,i.rotation.z=0;let P=x.action,A={left:-.65,right:.65,up:-.32,down:.36,camera:0};if(x.lookAt||P==="chat"){let E=x.lookAt||(y?"partner":"camera");["up","down"].includes(E)?n.rotation.x=A[E]:n.rotation.y=(A[E]??y*.93)-i.rotation.y+.035*Ve(h*3)}P==="chat"&&M===x.name&&(n.rotation.x+=.083*Ve(h*6),s[0].visible&&(s[0].rotation.x=-.86+.28*Ve(8*h))),x.helmet&&(d.visible=!1,m("helmet",e,E=>{l(E,1270663,0,.352,-.046,1.046,.43,.966,.204),l(E,16757542,0,.493,0,.137,.168,.919,.068),l(E,2109508,0,.206,.389,1.002,.074,.31,.035);for(let v of[-1,1])l(E,1270663,v*.458,.059,-.048,.169,.495,.674,.082),l(E,16757542,v*.542,-.022,.054,.047,.146,.144,.023)})),Mr(x,f)&&(s[0].visible=!1,m("umbrella",t,E=>{g(E,-1)(-.509,.397,.31);let T=c(E,-.509,0,.31);l(T,3553618,0,1.442,0,.043,2.344,.043,.021),l(T,16755491,0,.351,0,.079,.342,.079,.037);let B=c(T,0,2.19,0),U=vi/6,z=1.44;for(let L=0;L<12;L++){let S=(L-.5)*U,D=new Xt(new Pe(1,8,14,S,U,0,z),new he({color:L%2?16760114:14895941,side:wn}));D.scale.set(.932,.424,.932),B.add(D);let N=Array.from({length:15},(k,Z)=>{let at=z*Z/14;return Ln(-.93*Va(S)*Ve(at),.421*Va(at),.93*Ve(S)*Ve(at))});B.add(new Xt(new zi(new xi(N),16,.008,5,!1),new he({color:6629682})))}l(B,3617357,0,.439,0,.07,.107,.07,.03)}));let I=f.live;if(I?.change){i.rotation.y=0,t.position.y=.94,t.rotation.x=0,s[1].visible=!1,n.rotation.y=.56;let[E,v,_]=Iu(f,b);m("reach-panel",t,T=>{let B=g(T,1);return T.children.at(-1).userData.panelHand=!0,B})(E,v-.94,_,.427)}if(I?.route){let{center:[E,v,_],feet:T}=Pu(I.route,b);i.position.set(E,v,_),i.rotation.y=vi/2,r.forEach(U=>U.visible=!1);let B=m("route",i,U=>[-1,1].map(z=>u(U,3421778,3421778,.238,!0,l)));T.forEach(([U,z,L],S)=>{let D=S?.16:-.16;s[S].rotation.x=(S?1:-1)*.42*Ve(b*7*vi),B[S](Ln(D,.94,0),Ln(D+_-L,.075+z-v,U-E),Ln(0,0,1),.537)})}if(["sit","write"].includes(P)){t.position.y=.6515,r.forEach(v=>v.visible=!1);let E=I?.activity==="sofa";I?.activity&&(i.rotation.y=0),m(E?"sofa":"chair",i,v=>{if(E){l(v,2592135,0,.304,-.023,2.37,.56,.79,.11),l(v,2127476,0,.859,-.34,2.38,1.04,.27,.122);for(let _ of[-1,1])l(v,3845283,_*1.056,.582,0,.271,.586,.863,.118)}E||(l(v,8409138,0,.524,0,.903,.12,.697,.055),l(v,10774083,0,.934,-.334,.893,.895,.119,.052));for(let _ of[-1,1]){if(!E)for(let T of[-.236,.236])l(v,6833461,_*.35,.24,T,.091,.48,.091,.03);u(v,3290707,3290707,.246,!0,l)(Ln(_*.176,.652,0),Ln(_*.189,.075,.504),Ln(0,1,1),.414)}})}if(I?.activity==="eat"){s[1].visible=!1;let E=.5-.5*Va(b*4*vi);n.rotation.x=.18+.12*E,m("meal",t,v=>{l(v,11955e3,0,.14,.89,1.68,.094,.651,.042);for(let U of[-1,1])l(v,8867380,U*.687,-.28,.89,.112,.743,.46,.04);l(v,16774351,0,.21,.82,.61,.062,.43,.03),l(v,16297273,0,.277,.821,.347,.105,.227,.051);let _=l(v,10994638,0,0,0,.267,.041,.062,.019),T=l(v,16102199,0,0,0,.108,.07,.089,.032),B=g(v,1);return U=>{let z=.372+.976*U,L=.746-.32*U;B(.235,z,L,.446),_.position.set(.125,z,L),T.position.set(.02,z+.05,L),T.visible=U<.97&&Ve(b*4*vi)>=0}})(E)}if(P==="write"&&(s.forEach(E=>E.visible=!1),n.rotation.x=.44,m("desk",t,E=>{l(E,12548170,0,.133,.728,1.46,.094,.779,.037);for(let B of[-1,1])l(E,3686994,B*.61,-.28,.741,.115,.743,.551,.046);l(E,16773322,0,.192,.684,.723,.022,.51,.009),g(E,-1)(-.31,.303,.603);let v=g(E,1),_=l(E,1655163,0,0,0,.049,.392,.049,.02);_.rotation.z=-.34;let T=Array.from({length:3},(B,U)=>l(E,2705525,-.1,.207,.78-U*.079,.4,.008,.014,.003));return B=>{let U=Math.min(2,Math.floor(B*3)),z=B*3-U,L=-.1+.4*z,S=.78-U*.079+.012*Ve(B*90);_.position.set(L+.065,.391,S),v(L+.065,.36,S,.506),T.forEach((D,N)=>{D.scale.x=N<U?1:N===U?z:0,D.position.x=-.1+.2*D.scale.x})}})(b)),["readPhone","readWA","replyWA","call"].includes(P)){s[1].visible=!1;let E=P==="call",v=P==="replyWA";v&&(s[0].visible=!1),n.rotation.x=E?.04+.07*Ve(7*h):.365+.018*Ve(h*6),n.rotation.y=E?.09:.13,m(P,t,_=>{let T=c(_,E?.507:.098,E?1.207:.766,E?.095:.567);T.userData.eyeTarget=!0,T.rotation.y=E?vi/2:0,T.rotation.x=E?0:-.339,l(T,1515576,0,0,0,.222,.393,.056,.023),l(T,4290168,-.053,.13,.03,.071,.079,.015,.007),l(T,1655617,0,0,-.031,.195,.354,.012,.005);let B=[];for(let z=0;z<4;z++)B.push(l(T,z%2?6544278:16054527,z%2?.023:-.023,.115-z*.069,-.04,.131,.048,.009,.004));E?g(_,1)(.587,1.099,.082):g(_,1)(.214,.667,.548);let U=v&&g(_,-1);return(z,L)=>{U&&U(-.015+.033*Ve(14*z),.659,.51+.036*Ve(28*z)),B[3].visible=!v||L>.68,E||(T.position.y=.766+.007*Ve(z*5))}})(h,b)}if((P==="raise"||P==="point")&&(s[1].visible=!1,P==="point"&&!x.lookAt&&(n.rotation.y=.54),m(P,t,E=>{let v=g(E,1),_=l(E,o,0,0,0,.076,.212,.076,.037);return(T,B)=>{let U=.5-.5*Va(vi*Math.min(1,T*3)),z=P==="point"?.52+.469*U:.564,L=P==="point"?.266+.465*U:.322+1.038*U;E.scale.x=B,v(z,L,.206),_.visible=P==="point",_.rotation.z=-1.48,_.position.set(z+.136,L+.023,.206)}})(b,x.lookAt==="left"?-1:1),x.lookAt==="left"&&(s[0].visible=!1,s[1].visible=!0)),xc(x)){i.rotation.set(-vi/2,0,0);let E=.305,v=.249;i.position.set(0,He(f.world)+(E+v)*i.scale.x,1.369*i.scale.x),n.position.z=.36*e.scale.z+.122-v,n.rotation.x=0,n.rotation.y=0,n.rotation.z=P==="sleep"?.137:.02,m("bed",i,_=>{l(_,4687782,0,1.369,-v-E/2,1.472,3.321,E,.087),l(_,16772551,0,2.24,-v+.061,1.145,.975,.122,.057)})}}}var br={family:{kakek:["receding","#D6D4CC","#487387",1.01],nenek:["bun","#ECE2D9","#8466AC",.94],bapak:["sidepart","#342536","#2860A2",1.04],ibu:["bob","#39232A","#CB455F",.98],tante:["ponytail","#743C31","#258D81",.99],om:["spiky","#242134","#BC692F",1.02],adik_laki_laki:["curly","#432934","#199FD0",.79],adik_perempuan:["pigtails","#48272C","#DD639A",.77],bayi:["tuft","#513136","#E6AC48",.56]},styles:["crop","bun","receding","sidepart","bob","ponytail","spiky","curly","pigtails","tuft","long","buzz"],hands:{phone:1,flower:1,box:2},vehicles:["bicycle","motorcycle","car","bus","angkot"],times:["morning","noon","evening","night"],weather:["clear","rain","snow","fog","cloudy"]};var zu={ages:{baby:[.51,1.36,1.12],toddler:[.64,1.23,1.07],child:[.79,1.11,1],teen:[.93,1,.94],youngAdult:[1,.95,.98],adult:[1.06,.94,1.07],senior:[.98,.99,1.02]},cuts:["messyFringe","waves","coils","layeredBob","braids","tuft","sidepart","bun","buzz","ponytail","long","receding"],tops:["tee","schoolUniform","sweater"],bottoms:["shorts","trousers"],shoes:["sneakers","school","boots"],gear:["glasses","watch","backpack","cap","hijab"]};var Xi=i=>zu.ages[i.ageGroup],_c=i=>({softAngular:.19,square:.145,round:.27})[i.head.shape];function vc(i,t,e=0){let n=i.attributes.position;for(let s=0;s<n.count;s++){let r=n.getY(s)+e,a=Math.exp(-((r+.12)**2)/.012)*.075*t.head.cheek;n.setX(s,n.getX(s)*(1+a-(.04+.15*t.head.jaw)*Math.max(0,-r/.41)**2))}i.computeVertexNormals()}function Wi(i,t,e,n,s,r,a,o){let l=new Xt(new Pe(1,16,12),new he({color:t,roughness:.68}));return l.position.set(e,n,s),l.scale.set(r,a,o),i.add(l),l}function ku(i,t,e,n,s,r,a){let o=i.dna,l=m=>o.gear.includes(m),c=3156028,u=i.hair,d=o.cut,p=o.outfit.top==="schoolUniform";if(l("hijab")){r(e,5400480,0,.017,-.119,.986,.989,.86,.28),r(e,5400480,0,.353,.178,.909,.252,.449,.122);for(let g of[-1,1])r(e,5400480,g*.416,-.104,.136,.17,.842,.55,.084).rotation.z=g*.075;r(e,5400480,0,-.419,.041,.867,.302,.726,.145),Wi(e,16371313,.19,-.401,.404,.052,.052,.022)}else if(l("cap"))a(e,{style:"buzz"},u,r),r(e,i.shirt,0,.367,-.012,.945,.344,.846,.168),r(e,c,0,.236,.382,.827,.062,.384,.03),Wi(e,16770213,0,.38,.411,.076,.076,.019);else if(["coils","messyFringe","waves","layeredBob","braids"].includes(d)){a(e,{style:d==="layeredBob"?"bob":"buzz"},u,r);for(let m=-3;m<=3;m++){let g=.347-.054*Math.abs(m/3)+.026*Math.cos(m*3);if(d==="coils")for(let x=-1;x<=1;x++)Wi(e,u,m*.118,g+.057,x*.254,.143,.148,.173);else{let x=d==="messyFringe"?.173+.044*Math.sin(m*4):.149;Wi(e,u,m*.108,g+.017,.296,.104,x,.12).rotation.z=d==="waves"?.81:.42*Math.cos(m*2),Wi(e,u,m*.109,g+.052,-.02,.139,.136,.29)}}if(d!=="layeredBob"){r(e,u,0,.148,-.289,.846,.57,.255,.12);for(let m of[-1,1])Wi(e,u,m*.372,.206,-.171,.099,.206,.225)}if(d==="braids")for(let m of[-1,1])for(let g=0;g<8;g++)Wi(e,g===6?i.shirt:u,m*(.43+.025*(g%2)),.18-.102*g,-.144,.097,.095,.109)}else a(e,{style:d},u,r);if(l("glasses")){for(let m of[-1,1]){let g=new Xt(new Rs(.127,.012,8,36),new he({color:c}));g.position.set(m*.157,-.008,.388),t.add(g),r(t,c,m*.346,.015,.225,.022,.025,.37,.01).rotation.y=-m*.38}r(t,c,0,.008,.389,.067,.02,.02,.009)}if(l("backpack")){r(n,1521492,0,.39,-.343,.69,.791,.336,.119),r(n,13529399,0,.256,-.527,.531,.314,.091,.044);for(let m of[-1,1])r(n,1521492,m*.256,.532,.233,.083,.556,.115,.039)}if(p){for(let m of[-1,1])r(n,16776174,m*.103,.701,.256,.186,.148,.048,.021).rotation.z=m*.52;r(n,11873859,0,.497,.282,.082,.348,.051,.021),r(n,13840704,0,.678,.299,.092,.091,.052,.019).rotation.z=.785}else for(let m=0;m<3;m++)r(n,m===1?16764769:16708826,0,.159+m*.053,.25,.557,.029,.015,.007);for(let m of[-1,1])r(n,i.shirt,m*.151,.031,.231,.219,.036,.042,.017).rotation.z=m*.084}function Ha(i,t,e,n,s){let r=[];for(let a=0;a<5;a++){let o=a===4,l=e(i,o?-s*.099:(a-1.5)*.05,o?-.036:-.104,o?.09:.025),c=[.099,.118,.107,.088,.105][a],u=e(l,0,-c*.53,0);for(let d of[l,u])t(d,n,0,-c*.25,0,o?.065:.047,c*.59,.064,.021);r.push({first:l,mid:u,thumb:o,j:a})}return(a,o=!1)=>{for(let{first:l,mid:c,thumb:u,j:d}of r)l.rotation.z=u?-s*.54:(d-1.5)*(o?.18:.025),l.rotation.x=u?a*.5:-a*.72,c.rotation.x=u?a*.72:-a}}var gn=(...i)=>new O(...i),Ge=[-1,1],xe=2697275,qi=11322573,{sin:yc,cos:Sr,PI:Yi}=Math;function bc(i,t,e,n,s,r){let a=new Xt(t,new he({color:e,roughness:.68}));return i.add(a),a.position.set(n,s,r),a}function Ga(i,t,e,n,s,r,a){return bc(i,new Rs(r,a,10,36),t,e,n,s)}function Sc(i,t,e,n){let s=t.style||"crop";if(["kakek","nenek"].includes(t.role)){for(let r of Ge)Ga(i,xe,r*.156,0,.389,.112,.009);n(i,xe,0,0,.39,.084,.017,.017,.007)}if(t.role==="bayi"&&i.scale.setScalar(1.2),s==="tuft"||s==="receding"){if(s==="tuft")n(i,e,0,.421,.08,.14,.19,.14,.067).rotation.z=-.61;else for(let r of Ge)n(i,e,r*.37,.23,-.09,.15,.29,.46,.07);return}n(i,e,0,.326,-.038,.889,s==="buzz"?.225:.328,.796,s==="buzz"?.11:.145);for(let r of Ge)n(i,e,r*.388,.145,-.029,.104,.26,.43,.051);if(s!=="buzz"){if(["long","bob","ponytail","pigtails"].includes(s)){let r=s==="long"?.98:.59;n(i,e,0,.19-r/2,-.32,.905,r,.27,.119);for(let a of Ge)if(s==="bob"||s==="long")n(i,e,a*.41,.23-r/2,0,.15,r,.44,.072);else if(s==="pigtails"||a===1){let o=s==="ponytail"?-.364:a*.48;n(i,16204401,o,s==="ponytail"?.414:.27,-.38,.23,.17,.2,.08),n(i,e,o*1.32,s==="ponytail"?.19:.06,-.45,.309,.58,.31,.15).rotation.z=s==="ponytail"?-.46:a*.29}}for(let r=0;r<5;r++){let a=(r-2)*.15;if(s==="spiky")bc(i,new An(.15,.28,8),e,a,.52,.1).rotation.z=-.33;else if(s==="curly")n(i,e,a,.38+.05*Sr(r*3),.251,.29,.29,.29,.144);else{let o=n(i,e,a,.407+.038*Sr(r*1.7),.184,.219,.237,.394,.087);o.rotation.z=s==="sidepart"?-1.08:-.5+r*.037,o.rotation.x=.12,s==="sidepart"&&(o.position.y-=.08+.17*a)}}}}function Mc(i,t,e){let n=e.clone().sub(t);i.position.lerpVectors(t,e,.5),i.scale.y=n.length()+.055,i.quaternion.setFromUnitVectors(gn(0,1,0),n.normalize())}function Un(i,t,e,n,s,r){let a=r(i,t,0,0,0,n,1,n,n*.42),o=r(i,e,0,0,0,n*.91,1,n*.91,n*.42),l=r(i,e,0,0,0,n,n,n,n*.49),c=i.userData.shoes,u=i.userData.skin??e,d=s?r(i,c?16774106:15759417,0,0,0,c?.31:.219,.15,c?.46:.354,.064):r(i,u,0,0,0,.209,.207,.219,.1);if(s&&c){let p={boots:8933933,school:2171701,sneakers:2714281}[c];r(d,p,0,.074,0,.312,.174,.465,.078),c==="boots"&&r(d,p,0,.17,-.042,.303,.197,.326,.074);for(let m of[.095,.146])r(d,16774876,0,.162,m,.155,.018,.022,.008)}if(s&&(d.userData.sole=!0),!s&&(i.userData.grip||i.userData.freeSide)){let p=(f,h,b,y)=>{let M=new Be;return f.add(M),M.position.set(h,b,y),M},m=i.userData.freeSide||i.userData.gripSide||(i.userData.grip==="box"?-1:1);i.userData.gripSide=-m;let g=i.userData.grip,x=p(d,0,0,0);g==="box"?(x.position.set(m*.019,0,.084),x.rotation.set(-Math.PI/2,0,m*Math.PI/2,"ZXY")):g&&(x.rotation.z=-m*.69),Ha(x,r,p,u,m)(g?{box:.62,phone:.82,flower:1.24}[i.userData.grip]??1.07:.36)}return(p,m,g,x)=>{let f=m.clone().sub(p),h=f.length();if(h>2*x)throw Error("Target di luar jangkauan");f.normalize(),g.addScaledVector(f,-f.dot(g)).normalize();let b=l.position.lerpVectors(p,m,.5).addScaledVector(g,Math.sqrt(x**2-h*h/4));return Mc(a,p,b),Mc(o,b,m),d.position.copy(m),d}}function Os(i,t,e){if(i.userData.eyeTarget=!0,t==="box"){e(i,12683856,0,0,0,.78,.58,.54,.018),e(i,15187581,0,0,0,.138,.594,.555,.006);for(let n of Ge)e(i,6438445,n*.275,.147,.274,.121,.029,.012,.005)}else if(t==="phone")e(i,xe,0,.095,0,.208,.363,.06,.025),e(i,4627394,0,.095,.03,.178,.31,.012,.006),e(i,12122623,0,.18,.038,.13,.055,.01,.004);else{e(i,3708763,0,.124,0,.036,.58,.036,.017);for(let n=0;n<6;n++)e(i,16006248,.104*Sr(n*Yi/3),.41+.104*yc(n*Yi/3),0,.148,.148,.09,.044);e(i,16761145,0,.41,.045,.144,.144,.084,.04)}}function f_(i,t,e,n,s,r){let a=t==="bicycle",o=a||t==="motorcycle",l=t==="bus",c=a?41371:o?{sport:13973825,classic:4633517,city:16095017,touring:1926035}[s]||1926035:l?16100644:t==="car"?13904720:2076036,u=[],d=o?.395:.343,p=(x,f,h=.063,b=c)=>Mc(e(i,b,0,0,0,h,1,h,h*.42),gn(...x),gn(...f));for(let x of Ge)for(let f of o?[0]:[-.83,.83]){let h=n(i,f,d,o?x*.78:x<0&&l?-1.97:x*.98);h.userData.wheel=!0,u.push(h),Ga(h,xe,0,0,0,d-(a?.044:.091),a?.044:.091).rotation.y=Yi/2;for(let b=0;b<5;b++)e(h,qi,0,0,0,.04,.59,a?.019:.057,.009).rotation.x=b*Yi/5;e(h,xe,0,0,0,.181,.135,.135,.065)}let m=1.09;if(e(i,xe,0,m-.064,0,.425,.128,o?.426:.58,.058),o){let x=[0,.534,.135],f=[0,1.497,.546];for(let h of[[0,.395,-.78],[0,1.06,0],[0,1.03,.64]])p(h,x);if(p([0,.395,-.78],[0,1.06,0]),p([0,1,0],[0,1.03,.64]),p([0,.395,.78],f,.078,qi),e(i,xe,...f,.963,.076,.076,.034),!a){let h=s==="sport",b=s==="classic";e(i,c,0,.843,-.251,.377,.362,.938,.147),e(i,xe,0,.96,-.353,.423,.133,.956,.062),e(i,c,0,.872,.512,.302,.87,.19,.088).rotation.x=h?-.26:.12;for(let y of Ge)e(i,16768424,y*.19,.859,-.35,.019,.061,.586,.009).rotation.x=h?.19:0,p([y*.27,1.48,.588],[y*.41,1.718,.67],.028,xe),e(i,qi,y*.41,1.735,.67,.152,.105,.053,.026);if(s==="touring"&&e(i,xe,0,1.148,-.754,.55,.331,.393,.058),s==="city"&&e(i,6833456,0,1.133,.825,.475,.256,.328,.057),b&&Ga(i,qi,0,1.334,.816,.143,.025),h)for(let y of Ge)e(i,c,y*.14,.929,-.751,.113,.123,.474,.054).rotation.x=.393;e(i,xe,0,.586,0,.314,.33,.49,.115),e(i,c,0,1.326,.613,.48,.38,.296,.132),e(i,16772257,0,1.334,.757,.295,.207,.084,.041)}}else{let x=l?1.18:0,f=-x/2,h=2.85+x,b=r?2310490:10213614;l&&e(i,c,0,.76,-1.915,1.723,1.089,1.31,.094),e(i,c,0,.416,0,1.728,.212,2.92,.095);for(let y of[-.98,.98])e(i,c,0,.794,y,1.728,.69,.96,.115);e(i,xe,0,1.317,-.278,.72,.798,.145,.069),e(i,xe,0,.379,1.438,1.59,.153,.164,.064),e(i,xe,0,.68,1.458,.64,.211,.057,.025);for(let y of Ge){e(i,16773031,y*.59,.801,1.46,.329,.189,.076,.036),e(i,c,y*.815,.88,0,.09,.978,2.66,.041);for(let M of[-1.24-x,-.59,1.236,...l?[-1.458]:[]])e(i,c,y*.789,2.12,M,.099,2.124,.103,.04);e(i,16771764,y*.869,1.161,f,.021,.119,h-.27,.01),e(i,xe,y*.865,1.319,.029,.042,.05,.201,.018),e(i,b,y*.758,2.19,-.926-x/2,.038,1.695,.65+x,.018),r&&e(i,b,y*.758,2.19,.323,.038,1.695,1.822,.018),e(i,qi,y*.924,1.689,1.067,.237,.158,.101,.043)}if(e(i,t==="car"?c:16773073,0,3.285,f,1.76,.198,h,.084),e(i,2508636,0,2.104,-1.285-x,1.55,1.973,.11,.045),r)e(i,b,0,2.165,1.236,1.54,1.985,.042,.018);else for(let[y,M,P,A]of[[0,1.236,1.54,.026],[-.76,.323,.026,1.82],[.76,.323,.026,1.82]])bc(i,new Ee(P,1.86,A),9231085,y,2.16,M).material.setValues({transparent:!0,opacity:.103,depthWrite:!1});if(t!=="car"){e(i,xe,0,3.204,1.399,1.01,.21,.08,.034);for(let y=-2;y<=2;y++)e(i,16768392,y*.16,3.204,1.44,.094,.089,.023,.01);l||e(i,16760113,0,3.448,0,.686,.151,.47,.052)}r||Ga(i,xe,0,1.497,.546,.36,.04),p([0,1.497,.546],[0,1,.92],.104,xe)}let g=Ge.map(x=>{let f=n(i,x*.224,.534,.135);return a?e(f,qi,0,0,0,.042,.207,.042,.02):e(i,qi,x*.223,.534,.295,.226,.041,.05,.018),[f,e(i,xe,x*.305,0,0,.221,.048,.168,.018)]});return(x,f,h,b)=>{let y=a?b==null?2*Yi*x:b/(2*d):0;return u.forEach(M=>M.rotation.x=b==null?x*(a?4*Yi:9):b/d),Ge.forEach((M,P)=>{let[A,I]=g[P],E=y+P*Yi;A.rotation.x=E,A.position.set(M*.224,.534+.1*Sr(E),.135+.1*yc(E)),I.position.set(M*.305,.534+(a?.2*Sr(E):0),a?.135+.2*yc(E):.295),!r&&(f[P](gn(M*.378,m+.0675+.681,0),gn(M*.36,1.497,.546),gn(M,-1,0),.344),h[P](gn(M*.176,m+.0675,0),I.position.clone().add(gn(0,.099,0)),gn(M*.29,0,1),.46))}),m+.0675}}function Vu({root:i,torso:t,arms:e,legs:n,blue:s,skin:r,ch:a,box:o,node:l}){let c=a.dna?Xi(a.dna)[0]:br.family[a.role]?.[3]||1;i.scale.setScalar(c);let u=new Map;return(d,p,m=!1,g)=>{let x=d.vehicle||d.prop,f=d.vehicle?2:br.hands[x]||0;if(u.forEach(y=>y.group.visible=!1),e.forEach((y,M)=>y.visible=M<2-f),n.forEach(y=>y.visible=!d.vehicle),!f)return;let h=[x,d.model,m].join("/");if(!u.has(h)){let y=l(d.vehicle?i:t);a.dna&&(y.userData.grip=x);let M=m?[]:Ge.map((P,A)=>A>=2-f&&Un(y,s,r,.19,!1,o));if(d.vehicle){let P=m?[]:Ge.map(()=>Un(y,xe,xe,.188,!0,o)),A=f_(y,x,o,l,d.model,m);u.set(h,{group:y,pose:(I,E)=>t.position.y=A(I,M,P,E)})}else{let P=l(y,f===2?0:.455,f===2?.325:.384,f===2?.554:.501);Os(P,x,o),M.forEach((A,I)=>{let E=Ge[I];A&&A(gn(E*.378,.681,0),P.position.clone().add(gn(f===2?E*.451:0,0,f===2?0:-.039)),gn(E,-1,0),.371)}),u.set(h,{group:y})}}let b=u.get(h);b.group.visible=!0,b.pose?.(p,g)}}var Nn=(...i)=>new O(...i),{sin:Bs,cos:i1,PI:zs,abs:wc,min:ks,max:Zi,sqrt:Hu}=Math,Wa=i=>(i=Qn.clamp(i,0,1),i*i*(3-2*i)),Tc=new WeakMap;function d_(i,t){if(Tc.get(i)?.k===t)return Tc.get(i);let e=i.distance??2.4,n=e/2,s=[];for(let d of i.set||[]){let p=Nn(...d.size).multiplyScalar(.5),m=new ge(p.clone().negate(),p).applyMatrix4(new Kt().makeRotationFromEuler(new Fe(...d.rotation||[0,0,0])).setPosition(...d.at)),g=He(i.world);if(m.max.y<=g+.001||m.min.y>g+3.7*t)continue;let x=m.min.x/t-1.18,f=m.max.x/t+1.18;f<-n||x>n||s.push({left:x,right:f,low:m.min.z/t-1.01,high:m.max.z/t+1.01})}let r=0,a=1/0,o=-1/0,l=s.filter(d=>d.low<=0&&d.high>=0);if(l.length&&(a=ks(...l.map(p=>p.left)),o=Zi(...l.map(p=>p.right)),r=[Zi(...l.map(p=>p.high)),ks(...l.map(p=>p.low))].sort((p,m)=>wc(p)-wc(m)).find(p=>wc(p)<=1.65&&!s.some(m=>m.right>=a-2.5&&m.left<=o+2.5&&!l.includes(m)&&m.low<Zi(0,p)&&m.high>ks(0,p))),r===void 0))throw Error("Collision: koridor tidak aman, pindahkan penghalang");let u={distance:e,half:n,k:t,offset:d=>r===0?0:r*Wa(1-Zi(0,a-d,d-o)/2.5),lane:r};return Tc.set(i,u),u}function p_(i,t,e){let n=t==="run"?1.85:1,s=e==="run"?1.85:1,r=Wa(i);return(n*r+(s-n)*r*r*r*(1-.5*r))/((n+s)/2)}var m_={calm:[0,1,1,0],happy:[-.04,1.28,1.3,-.1],sad:[.13,.57,.55,.24],afraid:[.18,.85,1.15,-.14],angry:[.145,1.24,.91,.09],tired:[.21,.49,.64,.27]};function Ec(i,t,e){let n=i.advanced,s=d_(i,t),r=n.to??i.motion,a=p_(e,i.motion,r),o=(a-.5)*s.distance,l=Qn.lerp(+(i.motion==="run"),+(r==="run"),Wa((e-.22)/.56)),[c,u,d,p]=m_[n.emotion??"calm"],m=Zi(2,Math.ceil(s.distance/(s.lane?.23:.235+.035*g_(i.motion,r)))),g=a*(m+1),x=ks(m,Math.floor(g)),f=g-x,h=Bs(zs*f)**2,b=(x%2?-1:1)*h,y=s.offset(o),M=n.load??(i.actors[0].prop==="box"?.5:0),P=(.058-.018*l)*b,A=Bs(zs*a),I=[-1,1].map((v,_)=>{let T=_===x%2,B=N=>Qn.clamp(N,0,m)*s.distance/m-s.half,U=B(T?x-1:x),z=B(T?x+1:x),L=Wa(f),S=Qn.lerp(U,z,L)-o,D=y-Qn.lerp(s.offset(U),s.offset(z),L);return Nn(v*.181+D,.075+(T?(.108+.096*l)*h*d:0),S)}),E=ks(.956-.054*M-.03*A-.045*d*h,...I.map((v,_)=>v.y+Hu(.909**2-v.z**2-(v.x-P-(_?1:-1)*.176)**2)));return{x:o,lateral:y,feet:I,hip:E,shift:P,phase:g,run:l,load:M,nod:p,weight:b,lean:c+A*(.07+.127*l)-M*.103,swing:u*(.19+.105*l)*Bs(zs*g)*A,lag:Bs(zs*g-.59)*A*(.75+.25*l)}}function g_(i,t){return(+(i==="run")+ +(t==="run"))/2}function Gu({ch:i,root:t,torso:e,neck:n,arms:s,legs:r,hairGroup:a,blue:o,skin:l,box:c,node:u}){let d=new Map,p=t.scale.x;function m(g){let x=u(t),f=[],h=[],b=i?.dna?.outfit,y=b?.top==="schoolUniform"?10691385:3421778;x.userData.shoes=b?.shoes??"sneakers";for(let I of[-1,1]){f.push(Un(x,y,b?.bottom==="shorts"?l:y,.267,!0,c));let E=u(x);E.userData.freeSide=I,E.userData.skin=l,(g==="box"||g!=="none"&&I===1)&&(E.userData.grip=g,E.userData.gripSide=I),h.push(Un(E,o,b?.top==="sweater"?o:l,.203,!1,c))}let M=u(x);g!=="none"&&Os(M,g,c);let P=c(x,o,0,0,0,.732,.095,.513,.045),A=u(x);return c(A,16037193,0,-.081,0,.095,.17,.04,.018),{rig:x,hands:h,feet:f,hem:P,tag:A,prop:M}}return(g,x,f,h=0)=>{for(let L of d.values())L.rig.visible=!1;if(!x.advanced)return;let b=g.prop||"none",y=x.advanced;d.has(b)||d.set(b,m(b));let{rig:M,hands:P,feet:A,hem:I,tag:E,prop:v}=d.get(b);M.visible=!0;for(let L of[...s,...r])L.visible=!1;let _=Ec(x,p,f),T=y.size??1;t.position.set(p*_.x,He(x.world),p*_.lateral),t.rotation.set(0,zs/2,0),e.position.set(_.shift,_.hip,0),e.rotation.set(_.lean,0,-.045*_.weight),e.updateMatrix(),n.rotation.x=_.nod-.35*_.lean+(g.action==="nod"?.163*Bs(4*zs*f):.035*Bs(4*h)),n.rotation.y=-.28,n.position.x=-.26*_.shift;let B=_.lag*(y.secondary??1);a.rotation.set(.055*B,0,.052*B),I.position.set(_.shift,_.hip+.034,0),I.rotation.z=.054*B,E.position.set(_.shift+.197,_.hip+.095,.269),E.rotation.z=.31*B,v.scale.setScalar(T);let U=b==="box";if(v.position.set(_.shift+(U?0:.454),_.hip+.365-.09*_.load+.026*_.lag,U?.39+.27*T+.23*Zi(0,_.lean):.51+.22*Zi(0,_.lean)),U)for(let L of[-1,1]){let S=Nn(L*.378,.681,0).applyMatrix4(e.matrix),D=_.shift+L*(.39*T+.072)-S.x,N=v.position.y-S.y,k=S.z+Hu(.9**2-D**2-N**2)-.27*(T-1);v.position.z=ks(v.position.z,k)}let z=[];for(let[L,S]of[-1,1].entries()){let D=A[L](Nn(S*.176+_.shift,_.hip,0),_.feet[L],Nn(0,0,1),.459),N=Nn(S*.378,.681,0).applyMatrix4(e.matrix),k=Nn(_.shift+S*.493,_.hip-.032+.11*_.run,N.z+.065+S*_.swing),Z=U||b!=="none"&&L===1;U?k.copy(v.position).add(Nn(S*(.39*T+.072),0,.27*(T-1))):Z&&k.copy(v.position).add(Nn(0,0,b==="phone"?-.061:-.036));let at=P[L](N,k,Nn(S*.48,-.35,-1),.46);z.push({foot:D,hand:at,holding:Z})}return{contacts:z,prop:v,pose:_}}}var tn=(...i)=>new O(...i),{sin:Qe,cos:Wu,PI:Fn}=Math,xn=i=>(i=Qn.clamp(i,0,1),i*i*(3-2*i)),Vs=[-1,1],Xu=i=>["handshake","handoff","hug"].includes(i.motion),Rc=i=>["walk","run","depart","drive"].includes(i.motion),Ac=new WeakMap,Cc=new WeakMap;function qu(i,t){if(Cc.has(i))return;t.updateMatrixWorld(!0);let e=[];t.traverse(n=>{if(!n.isMesh||n.userData.custom)return;let s=new ge().setFromObject(n);s.max.y>He(i.world)+.06&&s.min.y<3.65&&(i.advanced||s.min.z<1.15&&s.max.z>-1.15)&&e.push(s)}),Cc.set(i,e)}function wr(i,t){if(Ac.has(i))return Ac.get(i);let e=i.actors[0].vehicle,n=(i.distance??(e?5:1.8))*t,s=(i.actors[0].prop==="box"?.93:e?["bicycle","motorcycle"].includes(e)?1.25:1.55:.65)*t,r=(e?1.1:.66)*t,a=-n/2,o=n/2;for(let c of i.set||[]){let u=new Kt().makeRotationFromEuler(new Fe(...c.rotation||[0,0,0]));u.setPosition(...c.at);let d=tn(...c.size).multiplyScalar(.5),p=new ge(d.clone().negate(),d).applyMatrix4(u);if(!(p.min.y>3.65*t+He(i.world)||p.max.y<=He(i.world)||p.min.z>r||p.max.z<-r)&&!(p.max.x<a-(e==="bus"?2.65*t:s))){if(p.min.x-s<=a)throw Error("Collision: posisi awal terhalang");o=Math.min(o,p.min.x-s-.06)}}if(o<=a)throw Error("Collision: tidak ada ruang gerak");let l={start:a,end:o};return Ac.set(i,l),l}function Xa(i,t,e){if(!Rc(i))return 0;let{start:n,end:s}=wr(i,e);return(s-n)*xn(i.motion==="depart"?(t-.42)/.58:t)}function Yu(i,t,e,n){if(t.advanced){let{x:c,lateral:u}=Ec(t,n,e);i.position.set((c+5.8)*n,2.19*n,(u+8.32)*n),i.lookAt(c*n,He(t.world)+1.42*n,u*n),i.updateMatrixWorld();return}let s=Xu(t),r=t.motion==="drive",a=Rc(t)?wr(t,n).start+Xa(t,e,n):0,o=(r?t.actors[0].vehicle==="bus"?18:["car","angkot"].includes(t.actors[0].vehicle)?15:10:s?11.8:t.motion==="depart"?10.2:9.5)*n,l=r?.51:s?.24+.35*(xn(e)-.5):.46;i.position.set(a+o*Qe(l),n*(r?2.48:2.08),o*Wu(l)),i.lookAt(a,1.39*n,0),i.updateMatrixWorld()}function Zu({ch:i,root:t,torso:e,neck:n,arms:s,legs:r,hairGroup:a,blue:o,skin:l,box:c,node:u}){let d,p=!1,m,g,x,f,h,b,y,M,P,A=t.scale.x;function I(){m=u(t),g=Vs.map(()=>Un(m,3225939,3225939,.227,!0,c)),x=Vs.map(()=>Un(m,o,l,.196,!1,c)),f=u(m),f.userData.furniture=!0,c(f,9655602,0,.524,0,.887,.12,.65,.046),c(f,11232052,0,.99,-.33,.88,.916,.09,.04);for(let E of Vs)for(let v of Vs)c(f,5714729,E*.35,.24,v*.239,.082,.48,.082,.03);h=u(m),Os(h,"box",c),P={};for(let E of["phone","flower"])P[E]=u(m),Os(P[E],E,c);b=u(m),c(b,o,0,0,0,.74,.118,.527,.051),y=u(m),c(y,16755508,0,-.181,0,.144,.403,.052,.025),M=u(m),c(M,16768106,0,-.111,0,.112,.118,.044,.02)}return(E,v,_,T,B)=>{if(n.position.x=0,a.rotation.set(0,0,0),m&&(m.visible=!1),p&&(e.position.x=0,e.rotation.z=0,v.advanced||d(E,v,_,T)),p=!!v.advanced,v.advanced)return d??=Gu({ch:i,root:t,torso:e,neck:n,arms:s,legs:r,hairGroup:a,blue:o,skin:l,box:c,node:u}),d(E,v,_,T);if(!v.motion)return;let U=v.motion,z=B?-1:1,L=Xu(v),S=["walk","run"].includes(U),D=U==="depart",N=D||["sitDown","standUp"].includes(U),k=S||D,Z=xn(D?(_-.42)/.58:_),at=He(v.world),wt=Xa(v,_,A);if(t.position.set(Rc(v)?wr(v,A).start+wt:0,at,0),t.rotation.set(0,Fn/2,0),E.vehicle)return;m||I(),m.visible=!0,f.visible=N,h.visible=U==="handoff"&&!B||E.prop==="box";for(let H of[...r,...s])H.visible=!1;for(let H of Object.keys(P))P[H].visible=E.prop===H;let Lt=D?1-xn(_/.39):N?xn((U==="standUp"?1-_:_)*1.34-.17):0,Y=xn(_*4)*xn((1-_)*4),nt=U==="hug",mt=nt?.638-.34*Y:U==="handoff"?.929:.686;L&&(t.rotation.y=z*Fn/2,t.position.x=-z*mt*A,nt&&(t.position.z=z*.241*A));let st=k?(wr(v,A).end-wr(v,A).start)/A:0,vt=Math.max(2,Math.ceil(st/(U==="run"?.299:.248))),Ut=st/vt,Ct=k?Z*(vt+1):0,Ft=Math.min(vt,Math.floor(Ct)),j=Ct-Ft,tt=Qe(Fn*j)**2,F=U==="run"?.222:.125,gt=Vs.map((H,J)=>{let et=0,K=0;if(k){let St=Ft%2===J;et=(St?Qn.lerp(Math.max(0,Ft-1),Math.min(vt,Ft+1),xn(j)):Ft)*Ut-wt/A,K=St?F*tt:0}return nt&&(et=-.34*Y),{z:et,height:K}}),Q=Math.min(...gt.map(({z:H,height:J})=>.075+J+Math.sqrt(.913**2-(H+.49*Lt)**2))),ct=Math.min(Q,.969-.3175*Lt-(k?.039*tt+.054*Qe(Fn*Z)**2:0)-(nt?.082*Y:0));e.position.set(0,ct,-.49*Lt),e.rotation.x=.24*Qe(Fn*Lt)+(S?.095*Qe(Fn*_):0),f.position.z=-.49-(D?wt/A:0),n.rotation.y=L?-.14*z:-.26,nt&&(n.rotation.set(0,0,.69*Y),n.position.x=-.105*Y);let rt=k?Qe(Fn*Ct-.58)*Qe(Fn*_):.42*Qe(4*T);a.rotation.z=.057*rt,a.rotation.x=.04*Qe(5*T-.4),b.position.set(0,ct+.076,e.position.z),b.rotation.z=.048*rt,y.position.set(0,ct+.714,e.position.z-.241),y.rotation.x=.28+.22*rt,M.position.set(.168,ct+.59,e.position.z+.267+.58*Qe(e.rotation.x)),M.rotation.z=.32*rt;let Tt=.558+.046*Qe(T*3),ot=ct+.32+.046*Wu(T*3),R=xn((_-.21)/.58),w=.358*(2*R-1);h.visible&&h.position.set(0,U==="handoff"?1.26:ot,U==="handoff"?mt+w:Tt),e.updateMatrix(),Vs.forEach((H,J)=>{let{z:et,height:K}=gt[J];g[J](tn(H*.176,ct,e.position.z),tn(H*.181,.075+K,et),tn(0,0,1),.459);let St=tn(H*.378,.681,0).applyMatrix4(e.matrix),ht=tn(H*.454,ct+.093,e.position.z+.1+.274*H*Qe(Fn*Ct));if(N&&(ht.z+=.39*Lt),J===1&&P[E.prop]&&(P[E.prop].position.set(.45,ot,Tt),ht.copy(P[E.prop].position),ht.z-=.042),E.prop==="box"&&ht.set(H*.45,ot,Tt),U==="handshake"&&H===-z&&ht.lerp(tn(H*.397,1.335+.069*Qe(6*Fn*_),mt-.082),Y),U==="handoff"){let xt=xn(B?(_-.3)*5:(.7-_)*5);ht.lerp(tn(H*.401,1.26,mt+z*w-.211),xt)}nt&&ht.lerp(tn(H*.475+.204,1.404+z*.131,mt+.178),Y),x[J](St,ht,tn(H,-1,0),.46)})}}function Ju(i,t,e){i.updateMatrixWorld(!0);let n=He(e.world),s=new ge,r=[],a=[];if(i.traverseVisible(o=>{if(!o.isMesh||o.material.side===pe)return;o.geometry.boundingBox||o.geometry.computeBoundingBox();let l=o.geometry.boundingBox.clone().applyMatrix4(o.matrixWorld);if(l.min.y<n-.001||o.geometry.type==="TorusGeometry"){let c=o.geometry.attributes.position,u=tn();l.makeEmpty();for(let d=0;d<c.count;d++)l.expandByPoint(u.fromBufferAttribute(c,d).applyMatrix4(o.matrixWorld))}if(!Number.isFinite(l.min.y+l.max.x+l.min.z))throw Error("Anatomi tidak valid");if(o.userData.sole&&r.push(l.min.y),o.userData.body&&a.push(l),s.union(l),!(e.motion==="depart"&&o.parent.userData.furniture))for(let c of[l.min.x,l.max.x])for(let u of[l.min.y,l.max.y])for(let d of[l.min.z,l.max.z]){let p=tn(c,u,d).project(t);if(Math.abs(p.x)>1||Math.abs(p.y)>1||Math.abs(p.z)>1)throw Error("Framing terpotong")}}),s.min.y<n-.038)throw Error("Menembus lantai");if(s.min.y>n+.034)throw Error("Objek melayang");if(e.motion!=="drive"&&(r.length!==2||Math.min(...r)>n+.012))throw Error("Kontak kaki");for(let o of e.set||[]){let l=tn(...o.size).multiplyScalar(.5),c=new ge(l.clone().negate(),l).applyMatrix4(new Kt().makeRotationFromEuler(new Fe(...o.rotation||[0,0,0])).setPosition(...o.at));if(c.max.y>n+.001&&c.intersectsBox(s))throw Error("Collision: properti set")}for(let o of Cc.get(e)||[])if(s.intersectsBox(o))throw Error("Collision: lingkungan");return a}function $u(i,t,e,n){let s=a=>{a&&(i.fillStyle=a,i.fillRect(0,0,1080,1920))};s({night:n?"#17205850":"#0a144682",morning:"#fff1b122",evening:"#ea652636"}[t.time]),s({rain:"#29456444",cloudy:"#54586c40",fog:"#d8e5ec38"}[t.weather]);let r=t.weather==="rain";if(!(!r&&t.weather!=="snow")){i.fillStyle="#edfbffac";for(let a=0;a<163;a++){let o=(a*317+2050+76*Math.sin(e+a*8))%1080,l=(a*743+e*(r?1260:156)+a*a)%1980-30;r?i.fillRect(o,l,2,22):(i.beginPath(),i.arc(o,l,3+a%5,0,2*Math.PI),i.fill())}}}function Ku(i,t){i.save(),i.translate(519,0),i.scale(1.16,1),i.font="56px Anton",i.textAlign="center",i.lineJoin="round";let e=[""];for(let n of t.toUpperCase().split(/\s+/)){let s=(e.at(-1)+" "+n).trim();e.at(-1)&&i.measureText(s).width>800?e.push(n):e[e.length-1]=s}i.strokeStyle="#201716",i.lineWidth=3.6,i.fillStyle="white",e.forEach((n,s)=>{let r=1557-68*(e.length-1-s);i.shadowColor="#190f0ce0",i.shadowBlur=7*i.getTransform().a,i.shadowOffsetY=3*i.getTransform().a,i.strokeText(n,0,r,800),i.shadowColor="transparent",i.fillText(n,0,r,800)}),i.restore()}function ju(i,t,e){if(!["readWA","replyWA"].includes(t?.action))return;i.save(),i.font="bold 44px sans-serif",i.textAlign="left";function n(s,r,a,o){let l=Math.min(735,i.measureText(a).width+82);i.fillStyle=o,i.beginPath(),i.roundRect(s,r,l,95,32),i.fill(),i.fillStyle="#164238",i.fillText(a,s+41,r+63,653)}if(n(85,81,t.message||"Pesan masuk","#fafffb"),t.action==="replyWA"){let s=e>.68?t.reply||"Terkirim \u2713\u2713":".".repeat(1+Math.floor(e*12)%3);n(994-Math.min(735,i.measureText(s).width+82),190,s,"#b7f4c3")}i.restore()}var Ji=[["Sorak gembira",.5,"Mata melengkung tertutup, alis naik, mulut lebar dengan lidah.","arc",0,-4,0,0,36,32,9,-6,.04,1],["Menyimak",7.5,"Mata terbuka mengarah ke lawan bicara, bibir rata.","open",-6,1,0,0,14,1,0,0,-.04,0],["Heran",10.5,"Alis tinggi, mata membulat, mulut O kecil.","open",0,-8,0,0,10,14,0,0,.07,0],["Senyum ramah",11.5,"Tatapan lembut dengan ujung bibir terangkat.","open",1,1,1,0,20,1,9,0,-.04,0],["Tegas",14.5,"Pangkal alis turun dan bibir mengatup.","open",0,4,-10,0,15,1,-2,0,0,0],["Percaya diri",15.5,"Mata terpejam, satu sudut bibir naik.","closed",0,-1,2,4,19,1,6,7,.08,0],["Kewalahan",18.5,"Mata terkatup rapat, alis terangkat ke tengah dan bibir tertekuk.","squeeze",0,3,9,0,22,5,-9,0,-.08,0],["Fokus",23.5,"Mata mengarah ke bawah dan alis sedikit menukik.","down",0,3,-5,0,14,1,0,0,0,0],["Lelah",29.5,"Kelopak turun, alis berat dan ujung bibir merosot.","half",0,5,4,0,16,1,-5,0,-.04,0],["Murung",36.5,"Tatapan rendah dan bibir melengkung turun.","down",0,4,9,0,19,1,-9,0,.02,0],["Cemas",42.5,"Alis bagian dalam naik, mata terbuka, mulut sedikit terbuka.","open",0,-2,9,0,13,10,-3,0,-.05,0],["Senyum gugup",45.5,"Alis khawatir dan senyum kecil asimetris.","open",4,0,10,0,17,1,6,3,-.095,0],["Senyum hangat",52.5,"Pipi terangkat, mata melengkung dan bibir tertutup.","arc",0,0,2,0,23,1,11,0,.05,0],["Tertawa",54.5,"Mata menyipit gembira, mulut terbuka bulat.","arc",0,-4,1,0,23,21,6,0,-.05,1],["Berpikir",59.5,"Pandangan menyamping ke atas, satu alis terangkat.","up",6,-1,4,6,13,1,-2,0,.12,0],["Mengunyah",62.5,"Bibir mengerucut dengan gerakan rahang berulang.","down",0,1,2,0,12,6,1,0,-.03,0],["Meneguk",71.5,"Mata dipejamkan dan bibir membentuk lingkar kecil.","closed",0,-1,3,0,8,9,0,0,.03,0],["Terlelap",73.5,"Kelopak tertutup rileks, alis datar, bibir tenang.","closed",0,4,0,0,13,1,1,0,-.15,0],["Bertekad",85.5,"Tatapan lurus, alis menukik dengan senyum tipis.","open",0,4,-9,0,18,1,4,0,0,0],["Menyapa",92.5,"Wajah cerah, bibir berganti antara O dan senyum.","open",0,-4,1,0,19,13,6,0,.07,1],["Malu",102.5,"Mata melirik ke bawah, alis miring, bibir pendek.","down",-5,2,8,0,12,1,-4,0,.09,0],["Terkejut",115.5,"Mata terbuka lebar dengan pupil kecil, alis naik dan mulut O.","wide",0,-10,2,0,14,20,0,0,-.05,0],["Memohon maaf",157.5,"Tatapan khawatir ke samping dan mulut berbicara dengan sudut turun.","open",-6,-1,11,0,19,12,-6,0,.085,0],["Bingung",164.5,"Mata membulat, alis tidak sejajar, kepala miring dan mulut ternganga.","wide",1,-6,1,7,11,15,0,0,-.14,0]];function Qu(i){i.background=new Bt(10410481),i.fog=new mi(16768956,.045),i.add(new jn(14742527,16764850,1.37));let t=new Rn(16768420,2.4);t.position.set(4,6,3),i.add(t),t.castShadow=!0,t.shadow.mapSize.set(1024,1024),Object.assign(t.shadow.camera,{left:-6,right:6,top:6,bottom:-6}),t.shadow.normalBias=.028;let{sin:e,cos:n,PI:s,exp:r}=Math,a=2169895,o=16759945,l=6342380,c=16755465,u=14365732,d=16772542;function p(v,_,T,B,U){return v.add(_),_.position.set(T,B,U),_}let m=(v,_=0,T=0,B=0)=>p(v,new Be,_,T,B),g=Uint8Array.from({length:65536},(v,_)=>128+120*e(_*_*12.23)),x=new Oi(g,256,256,_r);x.needsUpdate=!0;function f(v,_,T,B,U,z){let L=p(v,new Xt(_,T.isMaterial?T:new he({color:T,roughness:.91,metalness:0,..._.type==="BoxGeometry"&&T!==a?{bumpMap:x,bumpScale:.001}:{}})),B,U,z);return L.castShadow=L.receiveShadow=!0,L}function h(v,_,T,B,U,z,L,S,D=0){return f(v,D?new Us(z,L,S,2,D):new Ee(z,L,S),_,T,B,U)}function b(v,_,T,B,U,z,L=z,S=z){let D=f(v,new Pe(1,16,10),_,T,B,U);return D.scale.set(z,L,S),D}function y(v,_,T,B,U){let z=new O(...T),L=new O(...B),S=f(v,new Kn(U,U,z.distanceTo(L),10),_,...z.clone().lerp(L,.5).toArray());return S.quaternion.setFromUnitVectors(new O(0,1,0),L.sub(z).normalize()),S}function M(v,_,T){let B=document.createElement("canvas");B.width=512,B.height=128;let U=B.getContext("2d");return U.fillStyle=_,U.fillRect(0,0,512,128),U.fillStyle=T,U.font="900 74px sans-serif",U.textAlign="center",U.fillText(v,256,92,475),new ke({map:new gi(B)})}let P=new he({color:10455417,roughness:.96});P.bumpMap=x,P.bumpScale=.003;let A=h(i,P,0,-.1,-4,36,.2,40);for(let v of[-1,1]){for(let _=0;_<12;_++)h(i,11704187,v*2.18,.057,3-_*1.08,.83,.115,1.069,.025);for(let _=0;_<3;_++){let T=-3.6-5*_,B=v*2.05;y(i,7362121,[B,0,T],[B,6.7,T],.072),h(i,a,B,5.66,T,1.26,.085,.11);for(let U=-1;U<2;U++){let z=[];for(let L=0;L<=10;L++)z.push(new O(B+U*.48,5.76-.58*e(L*s/10),T-L*.5));f(i,new zi(new xi(z),14,.016,5),a,0,0,0)}}}for(let v=0;v<3;v++){let _=[];for(let T=0;T<=15;T++)_.push(new O(-4+T*.55,6.2+v*.24-1.19*e(T*s/15)-T*.083,-4-T*.33));f(i,new zi(new xi(_),20,.02,5),a,0,0,0)}h(i,14855283,0,2.3,-14,15,5,2);for(let v=-4;v<=4;v++)h(i,[15043426,16761449,7909284][(v+6)%3],v*1.48,4.73,-12.8,1.46,1.23,.33);for(let v of[-1,1])for(let _=0;_<4;_++){let T=m(i,v*(4-_*.22),0,-2-_*4),B=[u,l,c,2197366][(_+v+1)%4];T.rotation.y=-v*.45,h(T,d,0,2,0,3.8,4,3),h(T,3482680,0,1.3,1.52,3,2.6,.1),h(T,B,0,3.63,1.58,3.6,.77,.15),f(T,new hn(3.35,.72),M(["KEDAI","SOTO","BAKSO","KOPI"][_],"#89271e","#ffdd89"),0,3.63,1.67),h(T,11880493,0,3.03,2.12,4,.18,1.59).rotation.x=.28;for(let U=-10;U<=10;U++)y(T,10698025,[U*.185,3.35,1.38],[U*.185,2.91,2.9],.056);for(let U of[-1,1])h(T,5649187,U*1.54,1.41,2.53,.125,2.82,.128);T.scale.y=1.14,h(T,B,0,.49,2,3,.98,.85,.08);for(let U=0;U<12;U++)b(T,U%3?c:u,U*.22-1.25,1.08,2.23,.14);for(let U=0;U<7;U++)b(T,U%2?5407026:9086763,1.7*n(U*5),4.4+e(U*3),0,1.25)}for(let v of[-3,-7,-11])for(let _=-9;_<=9;_++){let T=3.58+.008*_*_;y(i,a,[_*.48,T,v],[(_+1)*.48,3.58+.008*(_+1)**2,v],.014),f(i,new An(.26,.5,3),[c,u,l,d][(_+9)%4],_*.48,T-.23,v).rotation.z=s}let I=new Ma(new Pe(1,7,4),new he,540),E=new ve;i.add(I);for(let v=0;v<540;v++)E.position.set((v%2?1:-1)*(2.53+1.15*n(v*4.1)),5.03+.66*e(v*14),-1.8-12*(v%101)/100),E.rotation.set(e(v),v,n(v*4)*1.67),E.scale.set(.115,.29,.062),E.updateMatrix(),I.setMatrixAt(v,E.matrix),I.setColorAt(v,new Bt([3956797,6386752,9283399][v%3]));for(let v of[-1,1]){let _=m(i,1.63*v,0,-3.24);h(_,v>0?3443561:u,0,.592,0,1.03,.56,1.1,.046);for(let B of[-1,1])for(let U of[-1,1])h(_,7289637,.42*B,.21,U*.45,.093,.4,.083);for(let B=0;B<25;B++)b(_,[c,8830279,u][B%3],(B%5-2)*.19,.913+.045*e(B),.19*Math.floor(B/5)-.4,.107);let T=m(i,1.24*v,0,-6);h(T,o,0,1.706,0,.689,.62,.53,.146),h(T,a,0,2,0,.73,.26,.57,.085),h(T,v>0?l:c,0,1,0,.57,.766,.416,.079);for(let B of[-1,1])b(T,a,.136*B,1.73,.266,.026,.044,.014),h(T,a,.134*B,.352,0,.25,.7,.32,.051),h(T,o,.351*B,1,0,.157,.57,.203,.068)}for(let v=-3;v<=3;v++)h(i,[16016707,7061641,16171861,7897295][(v+3)%4],v*.88,3.27,-8,.814,1,.04)}var{sin:$i,cos:tf}=Math,Ic=new Map;function __(i){if(Ic.has(i))return Ic.get(i);let t=128,e=new Uint8Array(t*t*4);for(let r=0;r<t;r++)for(let a=0;a<t;a++){let o=$i(a*31+r*71)*4193,l=o-Math.floor(o),c={fabric:12*(a%4===0||r%4===0)+l*9,wood:14+10*tf(r*.49+2*$i(a*.098)+$i(r*.098))+l*6,hair:12+10*$i(a*1.57+2*$i(r*.049))+l*8,brick:r%16===0||(a+(r>>4)%2*16)%32===0?40:l*10,roof:r%16<2?56:15+13*tf(a*.3927),skin:l*6,road:l*55,ceramic:a%32===0||r%32===0?30:l*4}[i];e.set([255-c,255-c,255-c,255],4*(r*t+a))}let n=new Oi(e,t,t);n.wrapS=n.wrapT=or;let s={road:16,wood:7,roof:2,ceramic:5}[i]||1;return n.repeat.set(s,s),n.generateMipmaps=!0,n.minFilter=Yn,n.magFilter=ln,n.needsUpdate=!0,n.userData.shared=!0,Ic.set(i,n),n}function Pc(i,t,e){i.userData.finish||(i.userData.finish=t,t==="metal"||t==="glass"?(i.metalness=t==="metal"?.56:.13,i.roughness=t==="metal"?.32:.14):(i.roughness={skin:.62,ceramic:.31,hair:.49,wood:.68}[t]??.87,i.map=__(t),e>=3&&(i.bumpMap=i.map,i.bumpScale=t==="skin"?.001:.006)),i.needsUpdate=!0)}function ef(i,t,e,n){let s=["","draft","standard","high","cinematic"].indexOf(t.quality);if(s<1)return null;let r=s>=3;i.shadowMap.enabled=r,i.shadowMap.type=ec;let a=r&&new En(e,n,{depthTexture:new Cs(e,n),samples:s===4?4:0}),o={farPlane:{value:25},rgb:{value:a.texture},depthMap:{value:a.depthTexture},focus:{value:10},amount:{value:s===4?1:.58},mist:{value:0},rays:{value:0},sun:{value:new ft}},l=new cn({uniforms:o,vertexShader:`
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
 }`}),c=new Xt(new hn(2,2),l),u=new As;c.frustumCulled=!1;function d(g,x){let f=x.time==="night",h=x.weather==="rain",b=[];if(g.traverse(y=>{if(y.isDirectionalLight&&r){y.castShadow=!0,Object.assign(y.shadow.camera,{left:-7,right:7,top:7,bottom:-7,near:.1,far:24}),y.shadow.camera.updateProjectionMatrix();let I=s===4?2048:1024;y.shadow.mapSize.set(I,I),y.shadow.normalBias=.024,y.shadow.bias=-3e-4,y.position.multiplyScalar(1.55)}if(!y.isMesh)return;let M=y.material,P=M.color?.getHex();if((y.userData.wind||y.userData.cloud)&&b.push([y,y.position.x]),!M.isMeshStandardMaterial)return;y.receiveShadow=r,y.castShadow=r&&y.position.y>.04&&!y.userData.cloud;let A={9982775:"wood",13935214:"wood",4805733:"road",7453390:"glass",3165293:"glass",16764530:"glass",2438990:"metal",8885919:"metal",16764290:"brick",16768930:"brick",16769971:"ceramic"}[P];y.geometry.type==="ConeGeometry"?(y.material=M.clone(),Pc(y.material,"roof",s)):A&&Pc(M,A,s),f&&[16763738,16764530,16767862].includes(P)&&(M.emissive.setHex(P),M.emissiveIntensity=1.3),A==="road"&&h&&(M.roughness=.19)}),g.userData.moving=b,x.weather==="fog"&&(g.fog=new mi(12835563,.043)),mn(x)&&!f){let y=new Da(16772539,44,10,.72,.7);y.position.set(x.world==="kitchen"?0:-.84,3,-3.25),y.target.position.set(.95,.1,.6),g.add(y,y.target)}}function p(g,x,f,h){for(let[b,y]of g.userData.moving)b.position.x=y+(b.userData.cloud?.36*$i(.64*h):.065*$i(2*h+b.position.z));if(!r){i.render(g,x);return}o.farPlane.value=x.far,o.focus.value=x.userData.focus??x.position.length(),o.mist.value=f.weather==="fog"?.55:0,o.rays.value=!mn(f)&&["morning","evening"].includes(f.time)&&(!f.weather||f.weather==="clear")?1:0,o.sun.value.set(.17,.89),i.setRenderTarget(a),i.render(g,x),i.setRenderTarget(null),i.render(c,u)}function m(g,x){g.traverseVisible(f=>{let h=f.material;if(!h?.isMeshStandardMaterial)return;let b=h.color.getHex();!h.userData.finish&&!h.map&&Pc(h,f.userData.surface||(b===Dc(f,g).userData.skinColor?"skin":[10213614,2310490].includes(b)?"glass":[2498098,3351348].includes(b)?"hair":"fabric"),s),f.userData.baseGlow??=h.emissive.getHex(),x.time==="night"&&[16772257,16773031,16768392].includes(b)?h.emissive.setHex(16762717):h.emissive.setHex(f.userData.baseGlow)})}return{level:s,prepare:d,background:p,actors:m}}function nf(i,t,e,n){if(!(mn(t)||t.weather!=="rain")){i.save(),["city","highway","street"].includes(t.world)&&(i.beginPath(),i.rect(0,1110,1080,810),i.clip(),i.globalAlpha=.22,i.translate(0,2190),i.scale(1,-1),i.drawImage(n,0,0,1080,1920),i.restore(),i.save());for(let s=0;s<32;s++){let r=s*271%1080,a=1185+s*169%723,o=(e*2.15+s*.618)%1;i.strokeStyle="rgba(207,239,255,"+.62*(1-o)+")",i.lineWidth=3,i.beginPath(),i.ellipse(r,a,44*o,9*o,0,0,6.29),i.stroke();for(let l of[-1,1])i.fillStyle=i.strokeStyle,i.fillRect(r+l*o*29,a-85*o*(1-o),4,7)}i.restore()}}function Dc(i,t){for(;i.parent&&i.parent!==t;)i=i.parent;return i}function sf(i,t,e,n){i.updateMatrixWorld(!0);let s=[];for(let r of[t,i])r.traverseVisible(a=>{let o=a.material;if(o){if(o.userData.finish&&!["metal","glass"].includes(o.userData.finish)&&!o.map||o.map&&!o.map.image?.width)throw Error("Tekstur hilang");if(a.userData.body){let c=(a.geometry.boundingBox||(a.geometry.computeBoundingBox(),a.geometry.boundingBox)).clone().applyMatrix4(a.matrixWorld);for(let u of s)if(u.box.intersectsBox(c.clone().expandByScalar(-.09))&&n.actors.length>1&&!n.motion&&u.root!==Dc(a,i))throw Error("Badan bertumpuk");s.push({box:c,root:Dc(a,i)})}}});for(let r of i.children.filter(a=>a.visible&&a.isGroup)){r.updateMatrixWorld(!0);let a=1/0;if(r.traverseVisible(l=>{l.isMesh&&l.material.side!==pe&&(a=Math.min(a,new ge().setFromObject(l,!0).min.y))}),!n.motion&&!n.live?.route&&n.actors.every(l=>["idle","wave","talk","think"].includes(l.action)&&!l.vehicle)&&a>.092)throw Error("Karakter melayang");let o=r.position.clone().project(e);if(!Number.isFinite(o.x)||Math.abs(o.x)>1)throw Error("Subjek di luar kamera")}t.traverseVisible(r=>{if(!r.userData.custom)return;let a=new ge().setFromObject(r);if(s.some(({box:o})=>o.clone().expandByScalar(-.05).intersectsBox(a)))throw Error("Properti menembus badan")});for(let{box:r}of s){let a=r.clone().applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix);if(!n.lens&&n.camera!=="close"&&(a.min.x<-1.04||a.max.x>1.04||a.max.y>1.04||a.min.y<-1.04))throw Error("Badan terpotong")}}var rf={Sukacita:{base:1,spark:1,width:31,jaw:27},Gembira:{base:4,eye:1.14,jaw:13,cheek:.74,spark:1},Puas:{base:6,width:18,smile:7,tilt:.09},Lega:{base:13,eye:.58,jaw:9,slope:5,brow:-4},Kecewa:{base:10,smile:-10,eye:.74,vertical:6},Pilu:{base:23,tear:.56,jaw:4,smile:-11,eye:.82},Merajuk:{base:10,width:11,jaw:6,gaze:8,cheek:.74,asym:4},"Putus Asa":{base:7,squeeze:0,jaw:20,smile:-9,tear:.91},Geram:{base:5,smile:-7,slope:-14,jaw:10,width:27,cheek:.89},Mengomel:{base:5,jaw:25,width:21,asym:5,tilt:.12},Frustrasi:{base:7,sweat:1,brow:6,jaw:14,width:29},Jengkel:{base:15,slope:-8,eye:.49,gaze:9,skew:7,smile:-7},Murka:{base:19,smile:-10,slope:-13,eye:1.21,jaw:29,width:32,cheek:.9},Panik:{base:22,jaw:34,width:23,sweat:1,asym:5},Khawatir:{base:11,gaze:-5,slope:12,brow:-5,jaw:4},Waswas:{base:12,eye:1.18,vertical:5,sweat:.68,width:12,jaw:5},Ngeri:{base:22,eye:1.31,jaw:26,width:10,tear:.54,tilt:-.13},Kaget:{base:22,asym:3,jaw:25,width:17},Melongo:{base:3,eye:1.1,jaw:35,width:13,vertical:-5},Terpukau:{base:4,spark:1.6,jaw:15,width:15,brow:-9,vertical:-4},"Tidak Percaya":{base:24,eye:.8,asym:9,jaw:4,skew:5},Tercengang:{base:22,eye:1.33,jaw:8,width:23,brow:-8,gaze:7},Cemberut:{base:10,cheek:.78,slope:-6,width:16,smile:-13,jaw:1},Menyeringai:{base:4,skew:8,gaze:-6,eye:.68,smile:11,asym:6},"Memutar Mata":{base:15,vertical:-9,gaze:4,smile:-5,width:21},Tersipu:{base:21,cheek:.98,smile:7,tilt:.15},Usil:{base:4,wink:1,asym:6,skew:5,jaw:15,gaze:8},"Heran Sekali":{base:24,asym:9,tilt:.19,eye:1.04},Konsentrasi:{base:8,eye:.69,slope:-7,vertical:6,jaw:0},Penasaran:{base:3,gaze:7,asym:5,tilt:.16,spark:1},Merenung:{base:15,gaze:-5,vertical:-6,jaw:2,asym:3},Kelelahan:{base:9,sweat:.8,jaw:9,tilt:-.14},Kepanasan:{base:7,sweat:1,jaw:29,cheek:.99,slope:9},Kedinginan:{base:11,jaw:7,width:26,eye:.77,tear:.46,skew:4},Menguap:{base:18,jaw:37,width:16,tilt:-.15,tear:.36},Pusing:{base:7,squeeze:1,asym:6,skew:7,jaw:8,tilt:.19}};var af={Netral:{base:2,gaze:0,tilt:0},Takjub:{base:3,eye:1.29,jaw:19,spark:1,brow:-10},Terharu:{base:4,slope:8,tear:.84,cheek:.69,smile:10},Menangis:{base:7,tear:1,jaw:24,smile:-12,slope:11,cheek:.72},Kesal:{base:5,eye:.61,slope:-12,cheek:.84,smile:-7},Curiga:{base:15,eye:.61,gaze:-8,asym:7,smile:-4,tilt:-.11},Mengedip:{base:4,wink:1,smile:12,cheek:.83,tilt:.1},Terbahak:{base:14,jaw:34,width:35,smile:11,cheek:.94,tilt:.12},Takut:{base:22,slope:10,smile:-9,jaw:16,sweat:1,width:24},Gugup:{base:12,sweat:1,gaze:7,cheek:.64,asym:4},Mengantuk:{base:9,eye:.28,jaw:19,width:11,tilt:.17},Bangga:{base:6,smile:11,width:22,cheek:.48,tilt:-.08}};var{sin:Tr,cos:of,PI:lf,exp:M_}=Math,Er=(i,t=0,e=1)=>Math.max(t,Math.min(e,i)),b_=(i,t,e)=>i+(t-i)*e;function S_(i){let t=i[3];return{eye:{wide:1.27,half:.48,arc:0,closed:0,squeeze:0}[t]??1,arc:t==="arc"?1:-1,squeeze:+(t==="squeeze"),gaze:i[4],vertical:t==="up"?-7:t==="down"?7:0,brow:i[5],slope:i[6],asym:i[7],width:i[8],jaw:i[9],smile:i[10],skew:i[11],tilt:i[12],cheek:t==="arc"?.78:.29,tear:0,spark:0,sweat:0,wink:0}}var Lc=Ji.map(S_),qa=Object.fromEntries(Object.entries({...af,...rf}).map(([i,{base:t,...e}])=>[i,{...Lc[t-1],...e}]));function Ya(i,t,e){let n={};for(let s in i)n[s]=b_(i[s],t[s],e);return n}function cf(i,t,e,n){let s=i.expression||[],a=Lc[i.pose-1],o=0;for(let p of s){let m=qa[p.emotion]||Lc[p.emotion-1],g=p.secondary?Ya(m,qa[p.secondary],p.blend??.5):m,x=Ya(qa.Netral,g,p.intensity??1);if(t<p.at){let f=(t-o)/(p.at-o);a=Ya(a,x,f*f*(3-2*f));break}a=x,o=p.at}let l=e+n*.79,c=1-M_(-Math.pow((l%3.11-1.17)/.057,2)),u=i.lookAt,d=["readWA","replyWA","write","readPhone"].includes(i.action);return{...a,blink:c,gaze:Er(a.gaze+(u==="left"?-7:u==="right"?7:0)+.85*Tr(l*4),-9,9),vertical:Er(a.vertical+(d||u==="down"?7:u==="up"?-7:0),-9,9)}}function Uc(i,t,e,n,s){i.setTransform(3,0,0,3,0,0),i.clearRect(0,0,256,256);let r="#39202b";function a(g,x,f,h,b){i.fillStyle=b,i.beginPath(),i.ellipse(g,x,f,h,0,0,2*lf),i.fill()}function o(g,x,f,h,b,y,M,P=r){i.beginPath(),i.moveTo(g,x),i.quadraticCurveTo(f,h,b,y),i.lineWidth=M,i.strokeStyle=P,i.lineCap="round",i.stroke()}function l(g,x,f){i.save(),i.globalAlpha=f,a(g,x,6,9,"#77cce9"),a(g-2,x-3,2,3,"#efffff"),i.restore()}for(let g of[-1,1]){let x=128+g*56,f=119,h=22*t.eye*t.blink*(g===1?1-t.wink:1),b=76+t.brow*1.65+g*t.asym*1.45,y=-g*t.slope,M=i.createRadialGradient(x+12*g,154,0,x+12*g,154,34);if(M.addColorStop(0,"rgba(250,73,64,"+t.cheek+")"),M.addColorStop(1,"#f2694c00"),a(x+12*g,154,34,21,M),o(x-21,b+y,x,b-8,x+21,b-y,6),h<2)if(t.squeeze>.5)for(let P of[-1,1])o(x+g*18,f+P*13,x,f+P*7,x-g*13,f,5);else o(x-19,f+3,x,f-19*(g===1&&t.wink>.5?1:t.arc),x+19,f+3,5);else{let P=20+5*(t.eye-1);a(x,f,P+1,h+1,r),a(x,f,P,h,"#fffaf2"),i.save(),i.clip();let A=x+t.gaze-g*1.6,I=f+t.vertical,E=14-12*Math.max(0,t.eye-1);a(A,I,E,E*1.27,s||"#80452f"),a(A,I-2,E*.71,E*.99,"#281927"),a(A-4,I-8,4+t.spark,4+t.spark,"white"),a(A+5,I+5,2.4,2.4,"#ffefcb"),i.restore(),o(x-P,f,x,f-h*1.96,x+P,f,2.4)}t.tear>.001&&l(x+g*12,133+23*t.tear+5*Tr(4*n+g),t.tear)}t.sweat>.001&&l(234,86+11*Tr(3*n),t.sweat),o(122,151,128,155,134,151,3,"#b460487a");let c=t.width+.16*e,u=Er(t.jaw+e,0,43),d=t.smile,p=t.skew,m=183;u<=2?o(128-c,m-d+p,128,m+d,128+c,m-d-p,4.5):(i.save(),i.beginPath(),i.moveTo(128-c,m-d+p),i.quadraticCurveTo(128,m+d-u*.84,128+c,m-d-p),i.quadraticCurveTo(128,m+d+u*1.69,128-c,m-d+p),i.fillStyle="#552036",i.fill(),i.clip(),a(128,m+u*.79,c*.88,u*.47,"#ff7984"),c>17&&a(128,m-u*.46,c*1.27,10,"#fff9e8"),i.restore())}function Nc(i,t,e=0){let n=i.attributes.position,s={soft:.072,balanced:.129,athletic:.09}[t];for(let r=0;r<n.count;r++){let a=Er((-n.getY(r)-e-.04)/.37);n.setX(r,n.getX(r)*(1-s*a*a))}i.computeVertexNormals()}function hf(i){return{soft:{head:1.065,waist:1,shoulder:.985},balanced:{head:1,waist:.87,shoulder:1.01},athletic:{head:.963,waist:.89,shoulder:1.107}}[i.anatomy]}function uf({ch:i={},node:t,box:e,arms:n,legs:s,skin:r}){let a=i.dna,o=a?.outfit,l=o?.top==="schoolUniform"?10691385:3421778,c=o?{sneakers:2714281,school:2171701,boots:8933933}[o.shoes]:15759417,u=n.map((d,p)=>{let m=p?1:-1,g=s[p],x=t(d,0,-.293,0),f=t(x,0,-.208,0);a&&(d.scale.x=g.scale.x=Xi(a)[2],p===0&&a.gear.includes("watch")&&(e(x,2630713,0,-.158,0,.224,.062,.244,.029),e(x,5887690,0,-.157,.13,.085,.082,.024,.011)));let h=o?.top==="sweater"?i.shirt:r;e(d,h,0,-.253,0,.204,.216,.236,.096),e(x,h,0,-.097,0,.202,.289,.228,.098),e(f,r,0,-.048,.012,.219,.18,.213,.073);let b=a&&Ha(f,e,t,r,m);a||(e(f,r,-m*.091,-.066,.092,.082,.123,.092,.041).rotation.z=-m*.31);let y=a?[]:Array.from({length:4},(A,I)=>{let E=t(f,(I-1.5)*.049,-.106,.021),v=[.096,.113,.105,.084][I];return e(E,r,0,-v/2,0,.047,v,.085,.023),E}),M=t(g,0,-.425,0),P=t(M,0,-.401,0);e(g,l,0,-.199,0,.325,.535,.405,.099),e(M,o?.bottom==="shorts"?r:l,0,-.18,0,.304,.51,.36,.092),e(M,4211551,0,-.334,0,.313,.074,.37,.033),o?.shoes==="boots"&&e(P,c,0,.112,0,.331,.189,.39,.061),e(P,c,0,.003,.039,.344,.211,.531,.085),e(P,16774106,0,-.07,.042,.359,.096,.547,.039).userData.outsole=!0,e(P,16762225,m*.167,0,.03,.022,.049,.196,.01).rotation.x=-.24;for(let A=0;A<2;A++)e(P,16774876,0,.075,.21+A*.048,.15,.027,.021,.01);return{elbow:x,palm:f,fingers:y,curl:b,knee:M,ankle:P,leg:g,d:m}});return(d,p,m,g,x,f)=>{let h=!d.vehicle&&!p.motion&&!p.live?.route&&!p.live?.change&&!p.live?.activity&&d.prop==="none",b=h&&["walk","run"].includes(d.action);for(let{elbow:y,palm:M,fingers:P,curl:A,knee:I,ankle:E,leg:v,d:_}of u){let T=h&&d.action==="wave"&&_===(p.actors.length===2&&f===0?-1:1);if(y.rotation.x=T?-.27:b?d.action==="run"?-.91:-.32:h&&d.action==="idle"?-.11:0,M.rotation.z=T?.41*Tr(4*lf*m):0,A?.(T?.05:_===1&&d.prop!=="none"?.96:b?.79:.31,T),P.forEach((B,U)=>{B.rotation.x=T?-.09:b?-.94:-.39,B.rotation.z=(U-1.5)*(T?.173:.019)}),I.rotation.x=0,E.rotation.x=0,b){let B=d.action==="run"?.295:.216,U=-_*x*B,L=.826-Math.max(0,-_*of(g*(d.action==="run"?p.weather==="rain"?15:13:7)+f))*(d.action==="run"?.247:.149)-.068,S=Math.acos(Er((L*L+U*U-.425**2-.401**2)/(2*.425*.401),-1,1));I.rotation.x=S,v.rotation.x=Math.atan2(-U,L)-Math.atan2(.401*Tr(S),.425+.401*of(S)),E.rotation.x=-v.rotation.x-S}}return b}}var w_={CH:[16,8],TH:[20,5],R:[13,12],KG:[21,19],N:[19,7],W:[9,12],MBP:[16,0],FV:[18,4],A:[23,32],E:[25,16],I:[27,9],O:[14,27],U:[10,19],L:[20,13],S:[21,6]};function Fc(i,t,e){let n=t?.speaker===e,s=n&&t.emotion?Ya(i,{...i,...qa[t.emotion]},t.weight):{...i},r=n?t.shape:"rest";if(r==="rest")return{...s,jaw:0};let[a,o]=w_[r];return{...s,width:a,jaw:o*(.46+.54*t.energy),brow:s.brow-2.8*t.accent,cheek:Math.min(1,s.cheek+.09*t.accent),tilt:s.tilt+.029*t.accent,smile:s.smile*(r==="O"||r==="U"?.22:.7),skew:s.skew*.45}}var{sin:T_,exp:E_,abs:A_}=Math,en=(i,t=0,e=1)=>Math.min(e,Math.max(t,i)),Za=i=>E_(-i*i);function ff(i,t,e,n,s,r,a){let o=t.facial,l={...i},c=Math.round(n*30),u=r?.[c],d=n+s*.631,p=o.exaggeration??1,m=(o.micro??.5)*Za((d%1.71-.76)/.088);l.eye=en(l.eye*(1+.28*(p-1)),0,1.47),l.brow=en(l.brow*p-4*m,-14,13),l.asym=en(l.asym*p+3*m,-11,11),l.width=en(l.width*(1+.38*(p-1)),6,40),l.jaw=en(l.jaw*p,0,42),l.smile=en(l.smile*p,-16,16),l.cheek=en(l.cheek+m*.18),l.tilt+=.035*m;let g=en((.72-l.eye)*1.5),f=["walk","run"].includes(e.motion||t.action)?3.48:2.77,h=Math.floor(d/f),b=d%f-f*(.53+.18*T_(h*4.91+s));l.blink=o.blink===!1?1:1-Za(b/(b<0?.052:.079+.039*g));let y=r?.[c-4];if(o.listen!==!1&&y&&y.speaker!==t.name&&e.actors.some(A=>A.name===y.speaker)){let A=y.accent*y.weight;l.brow-=4*A,l.tilt+=.06*A,l.eye=en(l.eye+.115*A,0,1.47),l.smile+=A*(["Takut","Menangis","Panik","Ngeri","Pilu","Murka","Khawatir","Kecewa"].includes(y.emotion)?-4:3)}if(!r)return l;let M=u?.speaker===t.name,P=a(l,u,t.name);if(M&&P.jaw>0)for(let A of[r[c-1],r[c+1]]){if(A?.speaker!==t.name||!A.energy||["rest","MBP"].includes(A.shape))continue;let I=a(l,A,t.name);for(let E of["width","jaw","smile"])P[E]+=.17*(I[E]-P[E])}return P}function df(i,t,e,n,s,r,a){let o=t.gaze??"auto";if(o==="free"||o==="auto"&&r.lookAt&&r.lookAt!=="partner")return;let l=o==="camera"?s:n;if((o==="prop"||o==="auto"&&(r.prop!=="none"||["readPhone","replyWA","readWA","write"].includes(r.action)))&&(l=null,a?.traverseVisible(d=>{d.userData.eyeTarget&&(l=d)}),!l)){i.gaze=r.prop==="box"?0:6,i.vertical=8;return}if(!l)return;let c=e.worldToLocal(l.getWorldPosition(new O)),u=Math.max(.01,c.length());i.gaze=en(11*c.x/u,-9,9),i.vertical=en(-12*c.y/u,-8,8)}function pf(i,t){let e=i.attributes.normal.array.slice(),n=[i,t].map((s,r)=>{let a=s.attributes.position,o=a.array.slice(),l=[];for(let c=0;c<a.count;c++){let u=A_(a.getX(c)),d=a.getY(c)-.025*r,p=a.getZ(c),m=en((p+.08)/.32),g=a.getX(c)<0?-1:1,x=(f,h,b,y)=>m*Za((u-f)/b)*Za((d-h)/y);l.push([g,m*en((-d-.08)/.31),x(.19,-.105,.108,.08),x(.15,.108,.099,.051),x(.15,0,.088,.063),x(0,-.173,.113,.075)])}return{g:s,p:a,rest:o,weights:l}});return s=>{for(let{g:r,p:a,rest:o,weights:l}of n){if(!s)a.array.set(o);else for(let c=0;c<a.count;c++){let[u,d,p,m,g,x]=l[c],f=c*3,h=(s?.jaw??0)/42,b=s?-(s.brow+u*s.asym)*82e-5:0,y=s?s.eye*s.blink*(u>0?1-s.wink:1):0;a.setXYZ(c,o[f]+u*p*(s?.cheek??0)*.012,o[f+1]-d*.049*h+m*b,o[f+2]+p*(s?.cheek??0)*.012+g*y*.009+x*h*.008)}a.needsUpdate=!0,r.computeBoundingBox(),r.computeBoundingSphere()}s?i.computeVertexNormals():(i.attributes.normal.array.set(e),i.attributes.normal.needsUpdate=!0)}}var Ar=(...i)=>new O(...i),{sin:Oc,cos:Ja,PI:Bc,tan:mf,atan:C_}=Math;function R_(i,t){let e=Math.min(1,Math.max(0,(i-t.hold)/(1-2*t.hold)));return t.ease==="linear"?e:t.ease==="in"?e*e:t.ease==="out"?1-(1-e)**2:e*e*(3-2*e)}function gf(i){i.userData.directed&&(i.fov=32,i.far=25,i.updateProjectionMatrix(),delete i.userData.directed,delete i.userData.focus)}function I_(i){let t=[];return i.traverseVisible(e=>{if(!e.isMesh||e.material.side===pe)return;e.geometry.boundingBox||e.geometry.computeBoundingBox();let n=e.geometry.boundingBox;for(let s of[n.min.x,n.max.x])for(let r of[n.min.y,n.max.y])for(let a of[n.min.z,n.max.z])t.push(Ar(s,r,a).applyMatrix4(e.matrixWorld))}),t}function P_(i,t,e,n){let s=1-2*n,r=mf(i.fov*Bc/360)*s,a=0;for(let o of t){let l=o.clone().applyMatrix4(i.matrixWorldInverse);a=Math.max(a,l.z+Math.max(Math.abs(l.x)/i.aspect,Math.abs(l.y))/r)}return a>0&&(i.translateZ(a+.001),i.updateMatrixWorld(!0)),e+(a>0?a+.001:0)}var $a=new WeakMap;function xf(i,t){if($a.has(i))return;let e={ratio:1,probing:!0};$a.set(i,e);try{for(let n=i.start;n<i.end;n++)t(n);e.probing=!1}catch(n){throw $a.delete(i),n}}function _f(i,t,e,n){let s=$a.get(t),r=t.lens,a=R_(n,r),o=r.side==="left"?-1:1,l=e.get(r.target),c=["close","medium"].includes(r.size),u=t.actors.length===2,d=["sleep","lie"].includes(t.actors[0]?.action),p=l?.root.scale.x||1,m=[];for(let _ of t.actors){let T=e.get(_.name);T.root.updateMatrixWorld(!0),(!c||T===l)&&m.push(...I_(c?T.head:T.root))}let g=Ar(0,2.08,0);if(l){let _=l.root.position;c?(g.copy(l.head.getWorldPosition(Ar())),g.y-=(r.size==="close"?.12:.3)*p,u&&(g.x+=t.actors[0].name===r.target?.044*p:-.044*p)):d?g.set(0,.32*p,.18*p):u?g.set(0,1.4,0):g.set(_.x,_.y+1.4*p,_.z)}["static","pan","tilt"].includes(r.move)&&(s.fixed??=g.clone(),g.copy(s.fixed));let x={establish:14.4,full:7.35,medium:5.05,close:4.4,two:10.7},f=t.actors[0]?.vehicle,h=x[r.size]*(u&&!c||r.size==="establish"?1:p);f&&(h=Math.max(h,({bus:18,car:14,angkot:15}[f]||9.6)*p)),d&&(h=Math.max(h,8.1*p));let b=u&&c?t.actors[0].name===r.target?.29:-.29:0,y=d?1.15:{eye:.063,high:.39,low:-.125,overhead:1.21}[r.angle],M=r.power,P=r.fov,A=g.clone();switch(r.move){case"push":h*=1+.32*M*(1-a);break;case"pull":h*=1+.37*M*a;break;case"arc":b+=o*(a-.5)*.89*M;break;case"crane":y+=.36*a*M,g.y+=.34*a*M;break;case"tilt":g.y+=(a-.5)*1.44*p*M;break;case"track":b+=o*.43*M;break;case"pan":g.x+=o*(a-.5)*h*.071*M;break;case"dollyZoom":{let _=1+.54*M*(1-a);h*=_,P=C_(mf(P*Bc/360)/_)*360/Bc;break}}y=Math.min(1.43,y),i.fov=P,i.far=80,i.userData.directed=!0,i.updateProjectionMatrix();let I=Ar(Oc(b)*Ja(y),Oc(y),Ja(b)*Ja(y));if(c&&r.size==="close"){let _=Ar(Ja(b),0,-Oc(b));if(s.trim===void 0){let T=m.map(B=>B.clone().sub(g).dot(_));s.trim=(Math.min(...T)+Math.max(...T))*.43}g.addScaledVector(_,s.trim),A.addScaledVector(_,s.trim)}let E=h;if(s.probing||(h*=s.ratio),i.position.copy(r.move==="pan"||r.move==="tilt"?A:g).addScaledVector(I,h),i.position.y<.16&&(i.position.y=.16),i.lookAt(g),i.updateMatrixWorld(!0),s.probing){let _=P_(i,m,E,r.margin);_>E&&(s.ratio=Math.max(s.ratio,_/E*1.025));return}i.userData.focus=i.position.distanceTo(g);let v=0;for(let _ of m){let T=_.project(i);if(v=Math.max(v,Math.abs(T.x),Math.abs(T.y)),!Number.isFinite(v)||v>1-2*r.margin+1e-4||Math.abs(T.z)>1)throw Error("Director: bingkai tidak aman")}return{fov:P,edge:v,ratio:s.ratio,distance:i.userData.focus,position:i.position.toArray(),aim:g.toArray()}}window.poses=Ji;var{cos:ti,sin:sn,PI:On}=Math;var Xe=window.WIDTH||360,Hs=Xe*16/9,nn=new _a({alpha:!0,antialias:!0,preserveDrawingBuffer:!0}),Mi=new hr,fe=new Te(32,9/16,.03,25);nn.setSize(Xe,Hs);function rn(i,t,e=0,n=0,s=0){return i.add(t),t.position.set(e,n,s),t}var Le=(...i)=>rn(i[0],new Be,...i.slice(1));function $t(i,t,e,n,s,r,a,o,l){let c=new Ee(r,a,o,10,10,10),u=c.attributes.position,d=new O(r/2-l,a/2-l,o/2-l),p=d.clone().negate();for(let x=0;x<u.count;x++){let f=new O().fromBufferAttribute(u,x),h=f.clone().clamp(p,d);f.sub(h).normalize().multiplyScalar(l).add(h),u.setXYZ(x,f.x,f.y,f.z)}c.computeVertexNormals();let m=rn(i,new Xt(c,new he({color:t,roughness:.84})),e,n,s),g=new Xt(c,new ke({color:3482682,side:pe}));return g.scale.set(1+.012/r,1+.012/a,1+.012/o),m.add(g),m}Mi.add(new jn(16774638,16764346,1.68));rn(Mi,new Rn(16772048,2.23),-3,5,4);rn(Mi,new Rn(10414847,3.45),4,2,-3);var ie=window.story,be=ef(nn,ie,Xe,Hs);Cu(ie.shots);if(be){let i=new Rn(16767135,1.7);rn(Mi,i,-3,3,-4)}function yf(i,t=[]){for(let e of t){let n={box:()=>new Ee,sphere:()=>new Pe(.5,24,14),cone:()=>new An(.5,1,16),cylinder:()=>new Kn(.5,.5,1,20)}[e.shape](),s=rn(i,new Xt(n,new he({color:e.color,roughness:.68})),...e.at);s.userData.custom=!0,s.scale.set(...e.size),s.rotation.set(...e.rotation||[0,0,0])}}function D_(i){let t=i.dna,e=hf(i),n=i.hair||2498098,s=i.shirt||2334418,r=i.skin||16757112,a=Le(Mi),o=Le(a,0,.94,0),l=Le(o,0,.873,0),c=Le(l,0,.42,0),u=[],d=$t(c,r,0,0,0,.82,.82,.72,t?_c(t):be?.218:.2);if(d.userData.body=!0,e&&(t?vc(d.geometry,t):Nc(d.geometry,i.anatomy),c.scale.set(e.head,e.head,1),t)){let S=Xi(t)[1]*e.head;c.scale.set(S,S,1),c.position.y+=.37*(S-1)}a.userData.skinColor=new Bt(r).getHex();let p=Le(c);t||Sc(p,i,n,$t);for(let S of[-1,1]){$t(c,r,S*.412,-.053,.009,.141,.193,.164,.067),$t(c,16154454,S*.437,-.055,.074,.066,.094,.043,.021);let D=Le(a,S*.176,.945,0);if(!e){$t(D,3421778,0,.533-.945,0,.329,.89,.407,.078),$t(D,15759417,0,.122-.945,.039,.344,.211,.531,.085),$t(D,16774106,0,.049-.945,.042,.359,.096,.547,.039);for(let k=0;k<2;k++)$t(D,16774876,0,.194-.945,.21+k*.048,.15,.027,.021,.01)}let N=Le(o,S*.378,.681,0);u.push(N),$t(N,s,0,-.075,0,.255,.325,.415,.109),$t(N,7791076,0,-.196,0,.25,.059,.402,.028),e||($t(N,r,0,-.367,0,.215,.345,.279,.106),$t(N,r,0,-.555,.022,.243,.25,.31,.11),$t(N,r,-S*.086,-.525,.142,.098,.126,.1,.048))}let m=$t(o,s,0,.367,0,.714,.869,.498,.119);if(m.userData.body=!0,e){let S=m.geometry.attributes.position;for(let D=0;D<S.count;D++){let N=S.getY(D)/.869+.5;S.setX(D,S.getX(D)*(e.waist+(e.shoulder-e.waist)*N))}m.geometry.computeVertexNormals()}else if(be){let S=m.geometry.attributes.position;for(let D=0;D<S.count;D++)S.setX(D,S.getX(D)*(.96+.095*S.getY(D)));m.geometry.computeVertexNormals()}$t(o,1205145,0,.751,0,.477,.127,.495,.063),$t(o,r,0,.816,0,.329,.185,.341,.071),$t(o,1669549,.17,.447,.242,.199,.178,.033,.016),$t(o,16760650,.17,.469,.269,.069,.069,.021,.01).rotation.z=On/4;function g(S,D){let N=document.createElement("canvas");return N.width=S,N.height=D,N}let x=g(768,768),f=x.getContext("2d"),h=new gi(x);h.colorSpace=Ie;let b=new hn(.702,.694,36,36),y=b.attributes.position,M=t?_c(t):be?.218:.2;for(let S=0;S<y.count;S++){let D=Math.max(0,Math.abs(y.getX(S))-(.41-M)),N=Math.max(0,Math.abs(y.getY(S)-.025)-(.41-M));y.setZ(S,(t||be?.363-M:.163)+Math.sqrt(Math.max(0,(t||be?M*M:.04)-D*D-N*N)))}t?vc(b,t,-.025):e&&Nc(b,i.anatomy,-.025),rn(c,new Xt(b,new ke({map:h,transparent:!0,depthWrite:!1})),0,-.025,0);function P(S,D,N,k,Z,at,wt,Lt){let Y=Ji[S],nt=Ji[k],mt=Z,st=ot=>nt[ot]+(Y[ot]-nt[ot])*mt,vt=mt<.5?nt[3]:Y[3],Ut=vt==="arc",Ct=vt==="wide",Ft=wt;f.setTransform(3,0,0,3,0,0),f.clearRect(0,0,256,256);let j="#331f2b";function tt(ot,R,w,H,J){f.fillStyle=J,f.beginPath(),f.ellipse(ot,R,w,H,0,0,2*On),f.fill()}function F(ot,...R){f.lineWidth=ot,f.lineJoin=f.lineCap="round",f.strokeStyle=j,f.beginPath(),f.moveTo(...R.shift());for(let w of R)w.length===4?f.quadraticCurveTo(...w):f.lineTo(...w);f.stroke()}for(let ot of[-1,1]){let R=128+ot*57,w=119,H=74+st(5)*1.8+ot*st(7)*1.6,J=-st(6)*ot,et=f.createRadialGradient(R+ot*16,154,0,R+ot*16,154,28);if(et.addColorStop(0,Ut?"#fe6953bd":"#f964505c"),et.addColorStop(1,"#f6693800"),tt(R+ot*16,154,28,18,et),F(6,[R-19,H+J],[R,H-6,R+19,H-J]),Ut||vt==="closed")F(5,[R-17,w+3],[R,w+(Ut?-22:17),R+17,w+3]);else if(vt==="squeeze")F(5,[R+ot*15,w-12],[R-ot*13,w],[R+ot*15,w+12]);else{let K=(Ct?26:vt==="half"?9:20)*Ft,St=Ct?21:15;f.save(),tt(R,w,St+1,K+1,j),tt(R,w,St,K,"#fffaf1"),f.clip();let ht=R+st(4)+ot*-1+(Lt.lookAt==="left"?-4:Lt.lookAt==="right"?4:0),xt=w+(["write","readWA","readPhone","replyWA"].includes(Lt.action)?6:0)+(vt==="down"?7:vt==="up"?-7:0);tt(ht,xt,Ct?6:10,Ct?9:16,j),tt(ht+3,xt-6,3.1,3.1,"white"),be&&tt(ht-3,xt+5,2,2,"#ffe6bf"),f.restore(),vt==="half"&&F(5,[R-17,w-8],[R+17,w-8])}}let gt=st(8),Q=st(10),ct=st(11),rt=st(9),Tt=183;!N&&[0,13,15,19,22].includes(S)&&(rt*=.81+.19*ti(D*6*On)),rt+=at,rt<2?F(4,[128-gt,Tt-Q+ct],[128,Tt+Q,128+gt,Tt-Q-ct]):(f.save(),f.beginPath(),f.moveTo(128-gt,Tt-Q+ct),f.quadraticCurveTo(128,Tt+Q-rt*.69,128+gt,Tt-Q-ct),f.quadraticCurveTo(128,Tt+Q+rt*1.76,128-gt,Tt-Q+ct),f.fillStyle="#5d2431",f.fill(),f.clip(),tt(128,Tt+rt*.87,gt*.86,rt*.47,"#ff7979"),gt>=18&&rt>8&&tt(128,Tt-rt*.38,gt,7,"#fff8e8"),f.restore()),h.needsUpdate=!0}if(yf(c,i.accessories),i.style==="bun"&&$t(p,n,0,.495,-.22,.469,.403,.452,.19),be){p.traverse(S=>{S.isMesh&&(S.userData.surface="hair")});for(let S of[-1,1]){let D=S===1?1:0;if($t(c,16761227,S*.448,-.09,.081,.047,.062,.027,.012),!e)for(let N=-1;N<=1;N++)$t(u[D],r,N*.062,-.611,.143,.061,.103,.054,.026);e||($t(a.children[D+1],16765564,S*.167,-.826,.05,.017,.039,.204,.008).rotation.x=-.24),$t(o,s,S*.196,.083,.238,.206,.036,.026,.012).rotation.z=.18*S}}let A=Le(u[1],0,-.55,.217),I={star:Le(A),book:Le(A),gift:Le(A),ball:Le(A)};for(let S of Object.values(I))S.userData.eyeTarget=!0;let E=new fr;for(let S=0;S<10;S++){let D=S%2?.117:.239,N=On*.5+S*On/5;E[S?"lineTo":"moveTo"](D*ti(N),D*sn(N))}E.closePath(),rn(I.star,new Xt(new Ra(E,{depth:.066,bevelThickness:.014,bevelSize:.018,bevelSegments:3}),new he({color:16759585,emissive:16746496,emissiveIntensity:.55,metalness:.19,roughness:.31}))),$t(I.book,13191741,0,0,0,.33,.43,.12,.024),$t(I.book,16773054,0,.065,.061,.23,.063,.009,.003),$t(I.gift,13515093,0,0,.04,.36,.34,.34,.035),$t(I.gift,16767573,0,0,.04,.067,.356,.36,.02),rn(I.ball,new Xt(new Pe(.202,28,16),new he({color:16544563})),0,0,.07);let v=a.children.slice(1,3);t&&ku(i,c,p,o,u,$t,Sc);let _=e&&uf({ch:i,node:Le,box:$t,arms:u,legs:v,skin:r}),T=Bu({root:a,torso:o,head:c,neck:l,arms:u,legs:v,blue:s,skin:r,box:$t,node:Le,hairGroup:p,limb:Un}),B=Vu({root:a,torso:o,arms:u,legs:v,blue:s,skin:r,ch:i,box:$t,node:Le}),U=Zu({ch:i,root:a,torso:o,neck:l,arms:u,legs:v,hairGroup:p,blue:s,skin:r,box:$t,node:Le}),z,L;return{root:a,head:c,finish(S){L?.(S)},pose(S,D,N,k,Z,at){let wt=S.pose-1,Lt=D.actors.length===2,Y=Lt?1-Z*2:0,nt=Ou(S),mt=D.weather==="rain",st=!!nt||["run","walk"].includes(S.action),vt=S.action==="run",Ut=S.action==="wave",Ct=S.action==="jump"?4*N*(1-N):0,Ft=sn(k*(nt?.[0]??(vt?mt?15:13:7))+Z+(S.action==="interval"?1.9*sn(k*3):0)),j=sn(k*4+Z),tt=(S.facial||e||S.expression||i.iris||ie.speech)&&cf(S,N,k,Z),F=ie.speech?.[Math.round(k*30)];if(L=null,S.facial?(tt=ff(tt,S,D,k,Z,ie.speech,Fc),z??=pf(d.geometry,b),z(tt)):(z&&(z(null),z=null),ie.speech&&(tt=Fc(tt,F,S.name))),ie.speech&&window.visualQA&&(!Number.isFinite(tt.jaw)||(F?.speaker!==S.name||!F.energy||F.shape==="MBP")&&tt.jaw!==0))throw Error("Lip-sync tidak valid");S.facial?L=Q=>{if(df(tt,S.facial,c,Q,fe,S,a),window.visualQA&&!Object.values(tt).every(Number.isFinite))throw Error("Rig wajah tidak valid");Uc(f,tt,at,k,i.iris),h.needsUpdate=!0}:tt?(Uc(f,tt,at,k,i.iris),h.needsUpdate=!0):P(wt,N,!0,wt,1,at,1-.958*Math.exp(-Math.pow(((k+Z*.68)%2.46-.64)/.052,2)),S),a.position.set(-Y*.72+(!Lt&&st?.49*(N-.5):0),Ct*.46+(st?(nt?.[3]??.056)*Math.abs(Ft):0),st?.64*(N-.5):0),a.rotation.y=Mr(S,D)?-.34:Y*.31+(st&&!Lt?nt||mt?.69:.37:.043*j),l.rotation.set(S.action==="nod"?.163*sn(4*On*N):.035*j,Y*.135+.044*ti(k*4),(tt?.tilt??Ji[wt][12])+.041*j),o.position.z=0,o.position.y=.94+.012*j,o.rotation.x=nt?.[2]??(vt?mt?.254:.164:-Ct*.158),u.forEach((Q,ct)=>{let rt=ct*2-1;v[ct].rotation.x=rt*(st?Ft*(nt?.[1]??(vt?.73:.45)):Ct*.46),Q.rotation.set(-.122-v[ct].rotation.x,0,rt*(.152+Ct*.41+.045*j)),(Y===1?0:1)===ct&&Ut&&(Q.rotation.z=rt*(2.48+.31*sn(k*10))),ct===1&&S.action==="think"&&Q.rotation.set(-2.12,0,-.63),ct===1&&S.prop!=="none"&&!(Ut&&Y!==1)&&(Q.rotation.x=-1.28)});for(let[Q,ct]of Object.entries(I))ct.visible=Q===S.prop;let gt=S.view==="exterior"||["car","bus","angkot"].includes(S.vehicle)&&S.view!=="window"&&!D.caption&&S.action!=="talk"&&!ie.subtitles?.some(Q=>Q.start<D.end&&Q.end>D.start);o.visible=!gt,B(D.motion&&!S.vehicle||["readPhone","readWA","replyWA","call"].includes(S.action)?{...S,prop:"none"}:S,k,gt,D.motion&&!D.advanced?Xa(D,N,a.scale.x)/a.scale.x:void 0),T(D.motion?{...S,umbrella:!1}:S,D,k,N,Y,ie.speech?F?.energy?F.speaker:null:D.speaker),Mr(S,D)&&!Lt&&(a.position.x=(.395+.22*(N-.5))*a.scale.x),S.vehicle&&(a.rotation.y=gt||["motorcycle","bicycle"].includes(S.vehicle)?.73:.328,l.rotation.y-=.22),_?.(S,D,N,k,Ft,Z)&&(a.position.y=He(D.world)-.068*a.scale.y),U(S,D,N,k,Z),t&&S.turn&&(a.rotation.y=S.turn==="spin"?2*On*N:S.turn==="side"?On/2:0,l.rotation.y=0),A.quaternion.copy(u[1].quaternion).invert()}}}var yi=new Map(Object.entries(ie.characters).map(([i,t])=>[i,D_(t)])),Gs=document.createElement("canvas");Gs.width=Xe;Gs.height=Hs;var Mf=Object.values(ie.characters).some(i=>i.anatomy||i.iris)||ie.shots.some(i=>i.actors.some(t=>t.expression)),dt=Gs.getContext("2d",Mf?{willReadFrequently:!0}:void 0),Ka=Gs.cloneNode(),We=Ka.getContext("2d");document.body.append(Gs);function L_(i){let t=new hr,e=i.world;if(yf(t,i.set),ka(i))return Nu(t,i,be?.level),t;if(e==="market")return Qu(t),t;let n=e==="beach",s=e==="park",r=e==="classroom";t.background=new Bt(i.tint||(n?8510202:s?10148846:r?16768170:4688277)),t.fog=new mi(16773075,.041),t.add(new jn(16777215,16767164,1.68)),rn(t,new Rn(16772299,2.23),-4,6,4);function a(l,c,u,d,p,m,g){return rn(t,new Xt(new Ee(d,p,m),new he({color:g})),l,c,u)}function o(l,c,u,d,p){return rn(t,new Xt(new Ia(d,1),new he({color:p,flatShading:!0})),l,c,u)}if(a(0,-.14,0,40,.28,38,s?7907936:n?15712119:r?14128998:5018519),["street","village","mountains"].includes(e)){t.background=new Bt(9886458),a(0,0,0,40,.02,38,7641938),a(0,.02,0,32,.02,3.8,5660011);for(let l=-7;l<=7;l++){if(a(l*1.6,.035,.94,.81,.01,.062,16772535),o(l*2.3,1,-11,3.52,3569525).scale.y=1.2+.47*ti(l*5),e==="mountains")continue;let c=l*2.73,u=e==="street"?3.9+sn(l):1.82;a(c,u/2,-4,2.53,u,2,[16100456,6332847,15585174][(l+9)%3]),e==="village"&&(rn(t,new Xt(new An(2,.94,4),new he({color:12142902})),c,u+.47,-4).rotation.y=On/4);for(let d=.8;d<u;d+=1.13)for(let p of[-1,1])a(c+p*.69,d,-2.986,.64,.71,.04,i.time==="night"?16767097:3433338)}}else if(r){a(0,3,-4,24,6,.4,15652248),a(0,2.29,-3.69,5,2.59,.1,9916716),a(0,2.29,-3.59,4.81,2.42,.1,1466461);for(let l=-2;l<=2;l++){a(l*1.38,.91,-2,1.24,.13,.72,11694144);for(let c of[-1,1])a(l*1.38+c*.47,.44,-2,.085,.89,.09,4012359)}for(let l=-1;l<=1;l++)a(l*.37,1.16,-3.47,.24,.047,.08,16777215)}else if(s||n){for(let l=-3;l<=3;l++)o(l*2.63,4.73+.62*sn(l*3.1+2),-8,1.12,16775140).scale.set(1.32,.38,.65);if(s){a(0,.01,0,2.23,.021,24,14793865);for(let l=0;l<16;l++){let c=(l%2?1:-1)*(2.1+.63*sn(l)),u=-1.8-l*.75;a(c,1.24,u,.29,2.48,.29,9590066);for(let d=0;d<3;d++)o(c+.41*ti(d*3),2.58+d*.52,u,.94,[2521181,4827472,9028937][d]);for(let d=0;d<5;d++)o((l%2?1:-1)*(1.16+.18*d),.114,u+d*.21,.12,d%2?16762673:16742488)}}else{a(0,.08,-10,40,.2,14,2463933);for(let l=0;l<8;l++)a(2*sn(l*2),.19,-3.24-l*.64,2.14,.02,.15,12776681);o(1.48,3.7,-8,.72,16768872);for(let l of[-1,1]){a(l*2,1.65,-3,.22,3.3,.22,12416058).rotation.z=l*.11;for(let c=-2;c<=2;c++)o(l*1.82+c*.46,3.32-.13*c*c,-3,.8,2591069).scale.set(.88,.25,.52)}}}else if(!i.set?.length)for(let l=-5;l<=5;l++)a(l*.88,1.2,-4,.78,2+.73*ti(l*3),.4,l%2?2653828:6138277);return t}var vf,_n;window.frame=(i,t=!1,e=!1)=>{let n=ie.shots.find(v=>i<v.end),s=i/30,r=(i-n.start)/Math.max(1,n.end-n.start-1),a=(1-ti(On*r))/2,o=n.actors.length>1,l=n.camera,c=l==="close"&&!o,u=o?10.32:7.21,d=1.39;l==="push"&&(u+=.9*(1-a)),l==="pull"&&(u+=1.1*a),c&&(u=3.96-.27*a,d=2.065);let p=l==="arc"?.58*(a-.5):0,m=n.actors[0],g=m?.vehicle;c&&ie.characters[m?.name]?.anatomy&&(u+=.62);let x=ie.characters[m?.name]?.dna?Xi(ie.characters[m.name].dna)[0]:br.family[ie.characters[m?.name]?.role]?.[3]||1;if(g){let v=["bicycle","motorcycle"].includes(g);v||(p*=.32),u=(v?9:g==="bus"?18:15)*x+(l==="push"?1-a:l==="pull"?a:0),d=1.52*x}else n.actors.some(v=>Mr(v,n))?(u=o?13:9.2*x,d=1.81*(o?1:x)):o||(u*=x,d*=x);n.actors.some(v=>["raise","point","write","readWA","replyWA"].includes(v.action))&&(u=Math.max(u,o?13:8.88*x),d=o?1.39:1.39*x);let f=ka(n)||!!n.lens;f&&!n.motion&&!g&&!c&&(u=Math.max(u,n.builder?.overview||!m?14.5:mn(n)?10.1:11.9)+(l==="push"?.9*(1-a):l==="pull"?1.1*a:0),d=mn(n)?1.74:2.03);let h=xc(m),b=He(n.world);h&&(p=0);function y(){fe.position.set(.53*x,b+7.14*x,3.53*x),fe.lookAt(0,b+.32*x,.21*x),fe.updateMatrixWorld()}function M(){n.lens||(fe.position.set(u*sn(p),d+(f?1.17:.28)+(l==="crane"?1.75*a:0),u*ti(p)),fe.lookAt(0,d,0),fe.updateMatrixWorld(),h&&y(),n.motion&&Yu(fe,n,r,x))}gf(fe);function P(v,_){let T=yi.get(v.name),B=ie.speech?0:n.speaker===v.name?ie.levels?ie.levels[i]*14:n.caption||["talk","chat","call"].includes(v.action)?9*Math.abs(sn(14*s)):0:0;T.pose(v,n,r,s,_,B)}if(n.lens){e||xf(n,_=>window.frame(_,!0,!0));for(let _ of n.actors)yi.get(_.name).root.visible=!0;n.actors.forEach(P);let v=_f(fe,n,yi,r);if(e)return!0;t&&(window.directorReport??={},window.directorReport[i]=v)}if((f||n.motion)&&M(),vf!==n&&(_n&&_n.traverse(v=>{v.shadow?.dispose(),v.material?.map?.userData.shared||v.material?.map?.dispose(),v.geometry?.dispose(),v.material?.dispose()}),_n=L_(n),vf=n,be?.prepare(_n,n),n.motion&&qu(n,_n)),_n.userData.tick?.(s,r),!t){n.motion||f?(We.shot=null,be?be.background(_n,fe,n,s):nn.render(_n,fe),n.lens&&["medium","close"].includes(n.lens.size)?(We.filter="none",We.drawImage(nn.domElement,0,0),We.filter="blur("+Xe*(n.lens.size==="close"?.019:.009)+"px)",We.drawImage(nn.domElement,-Xe*.03,-Hs*.03,Xe*1.06,Hs*1.06),We.filter="none"):(We.filter="none",We.drawImage(nn.domElement,0,0))):We.shot!==n&&(We.shot=n,fe.position.set(0,1.93,o?9:6),fe.lookAt(0,1.48,0),h&&y(),be?be.background(_n,fe,n,s):nn.render(_n,fe),h?(We.filter="none",We.drawImage(nn.domElement,0,0)):(We.filter="blur("+Xe*(c?.008:.0028)+"px)",We.drawImage(nn.domElement,-10,-10,Xe+20,Hs+20)));let v=n.tint||"#18485e";dt.setTransform(Xe/1080,0,0,Xe/1080,0,0);let _=l==="pull"?1-a:a;h||n.motion||f?dt.drawImage(Ka,0,0,1080,1920):dt.drawImage(Ka,-40-24*_+p*99,-44-39*_,1160+48*_,2008+78*_),!mn(n)&&n.weather==="fog"&&(dt.fillStyle="#d8e5ec66",dt.fillRect(0,0,1080,1920)),n.tint&&(dt.fillStyle=v+"38",dt.fillRect(0,0,1080,1920)),M()}let A=[];yi.forEach(v=>v.root.visible=!1);for(let[v,_]of n.actors.entries()){let T=yi.get(_.name);if(T.root.visible=!0,!n.lens)P(_,v);else if(["close","medium"].includes(n.lens.size)&&n.lens.target!==_.name){T.root.visible=!1;continue}if(n.motion){let z=Ju(T.root,fe,n);for(let L of z)for(let S of A)if(L.clone().expandByScalar(-.039).intersectsBox(S))throw Error("Collision: dua karakter");A.push(...z)}if(t&&ie.characters[_.name].anatomy&&!n.motion&&!_.vehicle&&!n.live?.route&&_.prop==="none"&&["idle","wave","walk","run"].includes(_.action)){let z=[];if(T.root.updateMatrixWorld(!0),T.root.traverseVisible(L=>{L.userData.outsole&&z.push(new ge().setFromObject(L,!0).min.y)}),z.length!==2||Math.abs(Math.min(...z)-b)>.036)throw Error("Kontak telapak kaki tidak valid")}if(t&&n.live&&Uu(_n,T.root,n.live),t)continue;if(h){for(let z of[0,.305]){dt.save(),dt.beginPath();for(let[L,S]of[[-1,-1],[1,-1],[1,1],[-1,1]]){let D=new O(L*(z?.31:.701)*x,b+z*x,S*(z?1.32:1.63)*x).project(fe);dt.lineTo((1+D.x)*540,(1-D.y)*960)}if(dt.closePath(),Mf){dt.fillStyle="#2015290c";for(let L=0;L<24;L++){let S=39*Math.sqrt((L+.5)/24);dt.save(),dt.translate(17+S*ti(L*2.4),13+S*sn(L*2.4)),dt.fill(),dt.restore()}}else dt.shadowBlur=Xe*.034,dt.shadowOffsetX=Xe*.019,dt.shadowOffsetY=Xe*.014,dt.shadowColor="#201529da";dt.fillStyle="#22173299",dt.fill(),dt.restore()}continue}(n.motion||be)&&!n.live?.route&&T.root.traverseVisible(z=>{if(!z.userData.wheel&&(!z.userData.sole||g))return;let L=z.getWorldPosition(new O),S=z.userData.wheel?.74:Math.max(0,.67-(L.y-b-.075)*2.6);L.y=b,L.project(fe),dt.save(),dt.translate((1+L.x)*540,(1-L.y)*960),dt.scale(g?.73:1,.29);let D=dt.createRadialGradient(0,0,0,0,0,105);D.addColorStop(0,"rgba(32,19,35,"+S+")"),D.addColorStop(1,"rgba(32,19,35,0)"),dt.fillStyle=D,dt.fillRect(-105,-105,210,210),dt.restore()});let B=new O(T.root.position.x,n.live?.route?T.root.position.y:n.motion?b:0,T.root.position.z).project(fe);dt.save(),dt.translate((1+B.x)*540,(1-B.y)*960),dt.scale(o?.72:1,.145);let U=dt.createRadialGradient(0,0,0,0,0,252);U.addColorStop(0,"#221b2f99"),U.addColorStop(1,"#221b2f00"),dt.fillStyle=U,dt.fillRect(-252,-252,504,504),dt.restore()}for(let[v,_]of n.actors.entries())_.facial&&yi.get(_.name).root.visible&&yi.get(_.name).finish(yi.get(n.actors[1-v]?.name)?.head);if(t)return!0;if(be&&(be.actors(Mi,n),nf(dt,n,s,Ka),window.visualQA&&sf(Mi,_n,fe,n)),nn.render(Mi,fe),be&&n.weather==="rain"&&["city","highway","street"].includes(n.world)){let v=new O(0,b,0).project(fe);dt.save(),dt.globalAlpha=.21,dt.translate(0,(1-v.y)*1920),dt.scale(1,-1),dt.drawImage(nn.domElement,0,0,1080,1920),dt.restore()}dt.drawImage(nn.domElement,0,0,1080,1920);let I=dt.createRadialGradient(540,950,445,540,950,1120);I.addColorStop(0,"#28132a00"),I.addColorStop(1,"#21123655"),dt.fillStyle=I,dt.fillRect(0,0,1080,1920),$u(dt,mn(n)?{...n,weather:"clear"}:n,s,be),ju(dt,n.actors.find(v=>["readWA","replyWA"].includes(v.action)),r);let E=ie.subtitles?ie.subtitles.find(v=>v.start<=i&&i<v.end)?.text:n.caption;if(E&&ie.subtitleStyle==="telolet")Ku(dt,E);else if(E){dt.font="bold 53px sans-serif",dt.textAlign="center";let v=[""];for(let T of E.split(/\s+/)){let B=(v.at(-1)+" "+T).trim();v.at(-1)&&dt.measureText(B).width>907?v.push(T):v[v.length-1]=B}let _=1853-v.length*67;dt.fillStyle="#132038e3",dt.beginPath(),dt.roundRect(53,_-25,974,v.length*67+42,39),dt.fill(),dt.fillStyle="#fff7d7",v.forEach((T,B)=>dt.fillText(T,540,_+46+B*67,914))}if(n.demoLabel){let v=ie.shots.indexOf(n);dt.save(),dt.fillStyle="#112233ee",dt.beginPath(),dt.roundRect(64,1662,952,159,39),dt.fill(),dt.font="bold 49px sans-serif",dt.textAlign="left",dt.fillStyle="#ffcc71",dt.fillText(String(v+1).padStart(2,"0"),111,1754),dt.fillStyle="#fffaf2",dt.fillText(n.demoLabel,235,1754,728);for(let _=0;_<ie.shots.length;_++){let T=854/ie.shots.length,B=113+T*_;dt.fillStyle=_<v?"#ffc763":"#ffffff44",dt.fillRect(B,1785,T*53/61,7),_===v&&(dt.fillStyle="#ffc763",dt.fillRect(B,1785,T*53/61*r,7))}dt.restore()}if(nn.getContext().getError()!==0)throw Error("WebGL");return Gs.toDataURL("image/jpeg",.96).split(",")[1]};})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
