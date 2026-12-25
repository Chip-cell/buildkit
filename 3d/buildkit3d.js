var BuildKit3D=(()=>{var ba=Object.defineProperty;var sd=Object.getOwnPropertyDescriptor;var rd=Object.getOwnPropertyNames;var od=Object.prototype.hasOwnProperty;var ad=(i,t)=>{for(var e in t)ba(i,e,{get:t[e],enumerable:!0})},ld=(i,t,e,n)=>{if(t&&typeof t=="object"||typeof t=="function")for(let s of rd(t))!od.call(i,s)&&s!==e&&ba(i,s,{get:()=>t[s],enumerable:!(n=sd(t,s))||n.enumerable});return i};var cd=i=>ld(ba({},"__esModule",{value:!0}),i);var R_={};ad(R_,{DEFAULT:()=>ga,NAMES:()=>ps,PARTS:()=>te,VIEWS:()=>va,Viewer:()=>ya,boardOf:()=>Zn,caseOf:()=>ie,fanOptions:()=>Wu,gpuRoom:()=>ma,mount:()=>C_,place:()=>xa,radiators:()=>fs,resolve:()=>rr,slotsUsed:()=>_a});var Jc=0,rl=1,Kc=2;var Ai=1,jc=2,rs=3,Dn=0,ke=1,He=2,Ti=0,ai=1,ol=2,al=3,ll=4,Qc=5;var Ei=100,th=101,eh=102,nh=103,ih=104,sh=200,rh=201,oh=202,ah=203,cl=204,hl=205,lh=206,ch=207,hh=208,uh=209,dh=210,fh=211,ph=212,mh=213,gh=214,zr=0,kr=1,Vr=2,Yi=3,Gr=4,Hr=5,Wr=6,Xr=7,ul=0,_h=1,xh=2,un=0,dl=1,fl=2,pl=3,ml=4,gl=5,_l=6,xl=7;var vl=300,qn=301,li=302,Ws=303,Xs=304,qr=1e3,Cn=1001,Yr=1002,jt=1003,xo=1004;var yl=1005;var me=1006,vh=1007;var Yn=1008;var Ne=1009,Ml=1010,Sl=1011,os=1012,vo=1013,en=1014,dn=1015,We=1016,yo=1017,Mo=1018,Ci=1020,bl=35902,wl=35899,Al=1021,Tl=1022,Sn=1023,Pn=1026,Nn=1027,El=1028,So=1029,ci=1030,bo=1031;var wo=1033,qs=33776,Ys=33777,$s=33778,Zs=33779,Ao=35840,To=35841,Eo=35842,Co=35843,Ro=36196,Po=37492,Io=37496,Lo=37488,Do=37489,Js=37490,No=37491,Uo=37808,Fo=37809,Oo=37810,Bo=37811,zo=37812,ko=37813,Vo=37814,Go=37815,Ho=37816,Wo=37817,Xo=37818,qo=37819,Yo=37820,$o=37821,Zo=36492,Jo=36494,Ko=36495,jo=36283,Qo=36284,Ks=36285,ta=36286;var Ss=2300,$r=2301,Or=2302,$a=2303,Za=2400,Ja=2401,Ka=2402;var yh=3200;var ea=0,Mh=1,bn="",Je="srgb",Mi="srgb-linear",bs="linear",Kt="srgb";var Br=7680;var Sh=519,bh=512,wh=513,Ah=514,Cl=515,Th=516,Eh=517,Rl=518,Pl=519,Ch=35044;var Il="300 es",cn=2e3,$i=2001;function hd(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var ud={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(ud.Float16Array=Float16Array);function dd(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function ws(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Rh(){let i=ws("canvas");return i.style.display="block",i}var vc={},Zi=null;function Ll(...i){let t="THREE."+i.shift();Zi?Zi("log",t,...i):console.log(t,...i)}function Ph(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Nt(...i){i=Ph(i);let t="THREE."+i.shift();if(Zi)Zi("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Ct(...i){i=Ph(i);let t="THREE."+i.shift();if(Zi)Zi("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Rn(...i){let t=i.join(" ");t in vc||(vc[t]=!0,Nt(...i))}function Ih(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Lh={[zr]:zr,[Vr]:Wr,[Gr]:Gr,[Yi]:Hr,[kr]:kr,[Wr]:Vr,[Xr]:Xr,[Hr]:Yi},In=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},Le=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var wa=Math.PI/180,Zr=180/Math.PI;function js(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Le[i&255]+Le[i>>8&255]+Le[i>>16&255]+Le[i>>24&255]+"-"+Le[t&255]+Le[t>>8&255]+"-"+Le[t>>16&15|64]+Le[t>>24&255]+"-"+Le[e&63|128]+Le[e>>8&255]+"-"+Le[e>>16&255]+Le[e>>24&255]+Le[n&255]+Le[n>>8&255]+Le[n>>16&255]+Le[n>>24&255]).toLowerCase()}function Yt(i,t,e){return Math.max(t,Math.min(e,i))}function fd(i,t){return(i%t+t)%t}function Aa(i,t,e){return(1-e)*i+e*t}function na(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Dl(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function pd(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Dl(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function md(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Dl(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var Bl=class Bl{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Yt(this.x,t.x,e.x),this.y=Yt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Yt(this.x,t,e),this.y=Yt(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Yt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Yt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Bl.prototype.isVector2=!0;var Bt=Bl,Ln=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],p=n[s+3],d=r[o+0],f=r[o+1],g=r[o+2],x=r[o+3];if(p!==x||l!==d||c!==f||h!==g){let u=l*d+c*f+h*g+p*x;u<0&&(d=-d,f=-f,g=-g,x=-x,u=-u);let m=1-a;if(u<.9995){let S=Math.acos(u),v=Math.sin(S);m=Math.sin(m*S)/v,a=Math.sin(a*S)/v,l=l*m+d*a,c=c*m+f*a,h=h*m+g*a,p=p*m+x*a}else{l=l*m+d*a,c=c*m+f*a,h=h*m+g*a,p=p*m+x*a;let S=1/Math.sqrt(l*l+c*c+h*h+p*p);l*=S,c*=S,h*=S,p*=S}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=p}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],p=r[o],d=r[o+1],f=r[o+2],g=r[o+3];return t[e]=a*g+h*p+l*f-c*d,t[e+1]=l*g+h*d+c*p-a*f,t[e+2]=c*g+h*f+a*d-l*p,t[e+3]=h*g-a*p-l*d-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),p=a(r/2),d=l(n/2),f=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=d*h*p+c*f*g,this._y=c*f*p-d*h*g,this._z=c*h*g+d*f*p,this._w=c*h*p-d*f*g;break;case"YXZ":this._x=d*h*p+c*f*g,this._y=c*f*p-d*h*g,this._z=c*h*g-d*f*p,this._w=c*h*p+d*f*g;break;case"ZXY":this._x=d*h*p-c*f*g,this._y=c*f*p+d*h*g,this._z=c*h*g+d*f*p,this._w=c*h*p-d*f*g;break;case"ZYX":this._x=d*h*p-c*f*g,this._y=c*f*p+d*h*g,this._z=c*h*g-d*f*p,this._w=c*h*p+d*f*g;break;case"YZX":this._x=d*h*p+c*f*g,this._y=c*f*p+d*h*g,this._z=c*h*g-d*f*p,this._w=c*h*p-d*f*g;break;case"XZY":this._x=d*h*p-c*f*g,this._y=c*f*p-d*h*g,this._z=c*h*g+d*f*p,this._w=c*h*p+d*f*g;break;default:Nt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],p=e[10],d=n+a+p;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(o-s)*f}else if(n>a&&n>p){let f=2*Math.sqrt(1+n-a-p);this._w=(h-l)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+c)/f}else if(a>p){let f=2*Math.sqrt(1+a-n-p);this._w=(r-c)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+p-n-a);this._w=(o-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Yt(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-e;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},zl=class zl{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(yc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(yc.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),h=2*(a*e-r*s),p=2*(r*n-o*e);return this.x=e+l*c+o*p-a*h,this.y=n+l*h+a*c-r*p,this.z=s+l*p+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Yt(this.x,t.x,e.x),this.y=Yt(this.y,t.y,e.y),this.z=Yt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Yt(this.x,t,e),this.y=Yt(this.y,t,e),this.z=Yt(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Yt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Ta.copy(this).projectOnVector(t),this.sub(Ta)}reflect(t){return this.sub(Ta.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Yt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};zl.prototype.isVector3=!0;var G=zl,Ta=new G,yc=new Ln,kl=class kl{constructor(t,e,n,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],p=n[7],d=n[2],f=n[5],g=n[8],x=s[0],u=s[3],m=s[6],S=s[1],v=s[4],y=s[7],T=s[2],b=s[5],_=s[8];return r[0]=o*x+a*S+l*T,r[3]=o*u+a*v+l*b,r[6]=o*m+a*y+l*_,r[1]=c*x+h*S+p*T,r[4]=c*u+h*v+p*b,r[7]=c*m+h*y+p*_,r[2]=d*x+f*S+g*T,r[5]=d*u+f*v+g*b,r[8]=d*m+f*y+g*_,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],p=h*o-a*c,d=a*l-h*r,f=c*r-o*l,g=e*p+n*d+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return t[0]=p*x,t[1]=(s*c-h*n)*x,t[2]=(a*n-s*o)*x,t[3]=d*x,t[4]=(h*e-s*l)*x,t[5]=(s*r-a*e)*x,t[6]=f*x,t[7]=(n*l-c*e)*x,t[8]=(o*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return Rn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Ea.makeScale(t,e)),this}rotate(t){return Rn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Ea.makeRotation(-t)),this}translate(t,e){return Rn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Ea.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};kl.prototype.isMatrix3=!0;var Ut=kl,Ea=new Ut,Mc=new Ut().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Sc=new Ut().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function gd(){let i={enabled:!0,workingColorSpace:Mi,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Kt&&(s.r=Wn(s.r),s.g=Wn(s.g),s.b=Wn(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Kt&&(s.r=qi(s.r),s.g=qi(s.g),s.b=qi(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===bn?bs:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Mi]:{primaries:t,whitePoint:n,transfer:bs,toXYZ:Mc,fromXYZ:Sc,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Je},outputColorSpaceConfig:{drawingBufferColorSpace:Je}},[Je]:{primaries:t,whitePoint:n,transfer:Kt,toXYZ:Mc,fromXYZ:Sc,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Je}}}),i}var qt=gd();function Wn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function qi(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Di,Jr=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Di===void 0&&(Di=ws("canvas")),Di.width=t.width,Di.height=t.height;let s=Di.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Di}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=ws("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Wn(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Wn(e[n]/255)*255):e[n]=Wn(e[n]);return{data:e,width:t.width,height:t.height}}else return Nt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},_d=0,Ji=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:_d++}),this.uuid=js(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Ca(s[o].image)):r.push(Ca(s[o]))}else r=Ca(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Ca(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Jr.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Nt("Texture: Unable to serialize Texture."),{})}var xd=0,Ra=new G,ze=class i extends In{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Cn,s=Cn,r=me,o=Yn,a=Sn,l=Ne,c=i.DEFAULT_ANISOTROPY,h=bn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:xd++}),this.uuid=js(),this.name="",this.source=new Ji(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Bt(0,0),this.repeat=new Bt(1,1),this.center=new Bt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ut,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Ra).x}get height(){return this.source.getSize(Ra).y}get depth(){return this.source.getSize(Ra).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Nt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Nt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==vl)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case qr:t.x=t.x-Math.floor(t.x);break;case Cn:t.x=t.x<0?0:1;break;case Yr:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case qr:t.y=t.y-Math.floor(t.y);break;case Cn:t.y=t.y<0?0:1;break;case Yr:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};ze.DEFAULT_IMAGE=null;ze.DEFAULT_MAPPING=vl;ze.DEFAULT_ANISOTROPY=1;var Vl=class Vl{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=Yt(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],p=l[8],d=l[1],f=l[5],g=l[9],x=l[2],u=l[6],m=l[10];if(Math.abs(h-d)<.01&&Math.abs(p-x)<.01&&Math.abs(g-u)<.01){if(Math.abs(h+d)<.1&&Math.abs(p+x)<.1&&Math.abs(g+u)<.1&&Math.abs(c+f+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let v=(c+1)/2,y=(f+1)/2,T=(m+1)/2,b=(h+d)/4,_=(p+x)/4,C=(g+u)/4;return v>y&&v>T?v<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(v),s=b/n,r=_/n):y>T?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=b/s,r=C/s):T<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),n=_/r,s=C/r),this.set(n,s,r,e),this}let S=Math.sqrt((u-g)*(u-g)+(p-x)*(p-x)+(d-h)*(d-h));return Math.abs(S)<.001&&(S=1),this.x=(u-g)/S,this.y=(p-x)/S,this.z=(d-h)/S,this.w=Math.acos((c+f+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Yt(this.x,t.x,e.x),this.y=Yt(this.y,t.y,e.y),this.z=Yt(this.z,t.z,e.z),this.w=Yt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Yt(this.x,t,e),this.y=Yt(this.y,t,e),this.z=Yt(this.z,t,e),this.w=Yt(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Yt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Vl.prototype.isVector4=!0;var Qt=Vl,Kr=class extends In{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:me,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Qt(0,0,t,e),this.scissorTest=!1,this.viewport=new Qt(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new ze({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:me,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],l=a.images?a.images[0]:a.image;l.width=t,l.height=e,l.depth=n,a.isData3DTexture!==!0&&(a.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Ji(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ee=class extends Kr{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},As=class extends ze{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=jt,this.minFilter=jt,this.wrapR=Cn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var jr=class extends ze{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=jt,this.minFilter=jt,this.wrapR=Cn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var _o=class _o{constructor(t,e,n,s,r,o,a,l,c,h,p,d,f,g,x,u){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,h,p,d,f,g,x,u)}set(t,e,n,s,r,o,a,l,c,h,p,d,f,g,x,u){let m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=l,m[2]=c,m[6]=h,m[10]=p,m[14]=d,m[3]=f,m[7]=g,m[11]=x,m[15]=u,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new _o().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/Ni.setFromMatrixColumn(t,0).length(),r=1/Ni.setFromMatrixColumn(t,1).length(),o=1/Ni.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),p=Math.sin(r);if(t.order==="XYZ"){let d=o*h,f=o*p,g=a*h,x=a*p;e[0]=l*h,e[4]=-l*p,e[8]=c,e[1]=f+g*c,e[5]=d-x*c,e[9]=-a*l,e[2]=x-d*c,e[6]=g+f*c,e[10]=o*l}else if(t.order==="YXZ"){let d=l*h,f=l*p,g=c*h,x=c*p;e[0]=d+x*a,e[4]=g*a-f,e[8]=o*c,e[1]=o*p,e[5]=o*h,e[9]=-a,e[2]=f*a-g,e[6]=x+d*a,e[10]=o*l}else if(t.order==="ZXY"){let d=l*h,f=l*p,g=c*h,x=c*p;e[0]=d-x*a,e[4]=-o*p,e[8]=g+f*a,e[1]=f+g*a,e[5]=o*h,e[9]=x-d*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let d=o*h,f=o*p,g=a*h,x=a*p;e[0]=l*h,e[4]=g*c-f,e[8]=d*c+x,e[1]=l*p,e[5]=x*c+d,e[9]=f*c-g,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let d=o*l,f=o*c,g=a*l,x=a*c;e[0]=l*h,e[4]=x-d*p,e[8]=g*p+f,e[1]=p,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=f*p+g,e[10]=d-x*p}else if(t.order==="XZY"){let d=o*l,f=o*c,g=a*l,x=a*c;e[0]=l*h,e[4]=-p,e[8]=c*h,e[1]=d*p+x,e[5]=o*h,e[9]=f*p-g,e[2]=g*p-f,e[6]=a*h,e[10]=x*p+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(vd,t,yd)}lookAt(t,e,n){let s=this.elements;return $e.subVectors(t,e),$e.lengthSq()===0&&($e.z=1),$e.normalize(),jn.crossVectors(n,$e),jn.lengthSq()===0&&(Math.abs(n.z)===1?$e.x+=1e-4:$e.z+=1e-4,$e.normalize(),jn.crossVectors(n,$e)),jn.normalize(),hr.crossVectors($e,jn),s[0]=jn.x,s[4]=hr.x,s[8]=$e.x,s[1]=jn.y,s[5]=hr.y,s[9]=$e.y,s[2]=jn.z,s[6]=hr.z,s[10]=$e.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],p=n[5],d=n[9],f=n[13],g=n[2],x=n[6],u=n[10],m=n[14],S=n[3],v=n[7],y=n[11],T=n[15],b=s[0],_=s[4],C=s[8],P=s[12],R=s[1],M=s[5],L=s[9],E=s[13],D=s[2],U=s[6],B=s[10],O=s[14],z=s[3],V=s[7],q=s[11],J=s[15];return r[0]=o*b+a*R+l*D+c*z,r[4]=o*_+a*M+l*U+c*V,r[8]=o*C+a*L+l*B+c*q,r[12]=o*P+a*E+l*O+c*J,r[1]=h*b+p*R+d*D+f*z,r[5]=h*_+p*M+d*U+f*V,r[9]=h*C+p*L+d*B+f*q,r[13]=h*P+p*E+d*O+f*J,r[2]=g*b+x*R+u*D+m*z,r[6]=g*_+x*M+u*U+m*V,r[10]=g*C+x*L+u*B+m*q,r[14]=g*P+x*E+u*O+m*J,r[3]=S*b+v*R+y*D+T*z,r[7]=S*_+v*M+y*U+T*V,r[11]=S*C+v*L+y*B+T*q,r[15]=S*P+v*E+y*O+T*J,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],p=t[6],d=t[10],f=t[14],g=t[3],x=t[7],u=t[11],m=t[15],S=l*f-c*d,v=a*f-c*p,y=a*d-l*p,T=o*f-c*h,b=o*d-l*h,_=o*p-a*h;return e*(x*S-u*v+m*y)-n*(g*S-u*T+m*b)+s*(g*v-x*T+m*_)-r*(g*y-x*b+u*_)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],o=t[5],a=t[9],l=t[2],c=t[6],h=t[10];return e*(o*h-a*c)-n*(r*h-a*l)+s*(r*c-o*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],p=t[9],d=t[10],f=t[11],g=t[12],x=t[13],u=t[14],m=t[15],S=e*a-n*o,v=e*l-s*o,y=e*c-r*o,T=n*l-s*a,b=n*c-r*a,_=s*c-r*l,C=h*x-p*g,P=h*u-d*g,R=h*m-f*g,M=p*u-d*x,L=p*m-f*x,E=d*m-f*u,D=S*E-v*L+y*M+T*R-b*P+_*C;if(D===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let U=1/D;return t[0]=(a*E-l*L+c*M)*U,t[1]=(s*L-n*E-r*M)*U,t[2]=(x*_-u*b+m*T)*U,t[3]=(d*b-p*_-f*T)*U,t[4]=(l*R-o*E-c*P)*U,t[5]=(e*E-s*R+r*P)*U,t[6]=(u*y-g*_-m*v)*U,t[7]=(h*_-d*y+f*v)*U,t[8]=(o*L-a*R+c*C)*U,t[9]=(n*R-e*L-r*C)*U,t[10]=(g*b-x*y+m*S)*U,t[11]=(p*y-h*b-f*S)*U,t[12]=(a*P-o*M-l*C)*U,t[13]=(e*M-n*P+s*C)*U,t[14]=(x*v-g*T-u*S)*U,t[15]=(h*T-p*v+d*S)*U,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,p=a+a,d=r*c,f=r*h,g=r*p,x=o*h,u=o*p,m=a*p,S=l*c,v=l*h,y=l*p,T=n.x,b=n.y,_=n.z;return s[0]=(1-(x+m))*T,s[1]=(f+y)*T,s[2]=(g-v)*T,s[3]=0,s[4]=(f-y)*b,s[5]=(1-(d+m))*b,s[6]=(u+S)*b,s[7]=0,s[8]=(g+v)*_,s[9]=(u-S)*_,s[10]=(1-(d+x))*_,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let o=Ni.set(s[0],s[1],s[2]).length(),a=Ni.set(s[4],s[5],s[6]).length(),l=Ni.set(s[8],s[9],s[10]).length();r<0&&(o=-o),gn.copy(this);let c=1/o,h=1/a,p=1/l;return gn.elements[0]*=c,gn.elements[1]*=c,gn.elements[2]*=c,gn.elements[4]*=h,gn.elements[5]*=h,gn.elements[6]*=h,gn.elements[8]*=p,gn.elements[9]*=p,gn.elements[10]*=p,e.setFromRotationMatrix(gn),n.x=o,n.y=a,n.z=l,this}makePerspective(t,e,n,s,r,o,a=cn,l=!1){let c=this.elements,h=2*r/(e-t),p=2*r/(n-s),d=(e+t)/(e-t),f=(n+s)/(n-s),g,x;if(l)g=r/(o-r),x=o*r/(o-r);else if(a===cn)g=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===$i)g=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=p,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=cn,l=!1){let c=this.elements,h=2/(e-t),p=2/(n-s),d=-(e+t)/(e-t),f=-(n+s)/(n-s),g,x;if(l)g=1/(o-r),x=o/(o-r);else if(a===cn)g=-2/(o-r),x=-(o+r)/(o-r);else if(a===$i)g=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=p,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};_o.prototype.isMatrix4=!0;var Ht=_o,Ni=new G,gn=new Ht,vd=new G(0,0,0),yd=new G(1,1,1),jn=new G,hr=new G,$e=new G,bc=new Ht,wc=new Ln,je=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],p=s[2],d=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(Yt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Yt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-p,r),this._z=0);break;case"ZXY":this._x=Math.asin(Yt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-p,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Yt(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Yt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-p,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-Yt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:Nt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return bc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(bc,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return wc.setFromEuler(this),this.setFromQuaternion(wc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};je.DEFAULT_ORDER="XYZ";var Ki=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Md=0,Ac=new G,Ui=new Ln,zn=new Ht,ur=new G,_s=new G,Sd=new G,bd=new Ln,Tc=new G(1,0,0),Ec=new G(0,1,0),Cc=new G(0,0,1),Rc={type:"added"},wd={type:"removed"},Fi={type:"childadded",child:null},Pa={type:"childremoved",child:null},Ia=!0,La=!0,Ve=class i extends In{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Md++}),this.uuid=js(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new G,e=new je,n=new Ln,s=new G(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ht},normalMatrix:{value:new Ut}}),this.matrix=new Ht,this.matrixWorld=new Ht,this.matrixAutoUpdate=Ia,this.matrixWorldAutoUpdate=La,this.matrixWorldNeedsUpdate=!1,this.layers=new Ki,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ui.setFromAxisAngle(t,e),this.quaternion.multiply(Ui),this}rotateOnWorldAxis(t,e){return Ui.setFromAxisAngle(t,e),this.quaternion.premultiply(Ui),this}rotateX(t){return this.rotateOnAxis(Tc,t)}rotateY(t){return this.rotateOnAxis(Ec,t)}rotateZ(t){return this.rotateOnAxis(Cc,t)}translateOnAxis(t,e){return Ac.copy(t).applyQuaternion(this.quaternion),this.position.add(Ac.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Tc,t)}translateY(t){return this.translateOnAxis(Ec,t)}translateZ(t){return this.translateOnAxis(Cc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(zn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?ur.copy(t):ur.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),_s.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?zn.lookAt(_s,ur,this.up):zn.lookAt(ur,_s,this.up),this.quaternion.setFromRotationMatrix(zn),s&&(zn.extractRotation(s.matrixWorld),Ui.setFromRotationMatrix(zn),this.quaternion.premultiply(Ui.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Ct("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Rc),Fi.child=t,this.dispatchEvent(Fi),Fi.child=null):Ct("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(wd),Pa.child=t,this.dispatchEvent(Pa),Pa.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),zn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),zn.multiply(t.parent.matrixWorld)),t.applyMatrix4(zn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Rc),Fi.child=t,this.dispatchEvent(Fi),Fi.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_s,t,Sd),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_s,bd,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let p=l[c];r(t.shapes,p)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),p=o(t.shapes),d=o(t.skeletons),f=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),p.length>0&&(n.shapes=p),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Rn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Ia}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Rn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Ia=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Rn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),La}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Rn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),La=t}};Ve.DEFAULT_UP=new G(0,1,0);var Ke=class extends Ve{constructor(){super(),this.isGroup=!0,this.type="Group"}},Ad={type:"move"},ji=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ke,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ke,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new G,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new G),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ke,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new G,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new G,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let x of t.hand.values()){let u=e.getJointPose(x,n),m=this._getHandJoint(c,x);u!==null&&(m.matrix.fromArray(u.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=u.radius),m.visible=u!==null}let h=c.joints["index-finger-tip"],p=c.joints["thumb-tip"],d=h.position.distanceTo(p.position),f=.02,g=.005;c.inputState.pinching&&d>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Ad)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Ke;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Dh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},_n={h:0,s:0,l:0},gi={h:0,s:0,l:0};function Da(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Ft=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Je){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,qt.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=qt.workingColorSpace){return this.r=t,this.g=e,this.b=n,qt.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=qt.workingColorSpace){if(t=fd(t,1),e=Yt(e,0,1),n=Yt(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Da(o,r,t+1/3),this.g=Da(o,r,t),this.b=Da(o,r,t-1/3)}return qt.colorSpaceToWorking(this,s),this}setStyle(t,e=Je){function n(r){r!==void 0&&parseFloat(r)<1&&Nt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Nt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);Nt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Je){let n=Dh[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Nt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Wn(t.r),this.g=Wn(t.g),this.b=Wn(t.b),this}copyLinearToSRGB(t){return this.r=qi(t.r),this.g=qi(t.g),this.b=qi(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Je){return qt.workingToColorSpace(De.copy(this),t),Math.round(Yt(De.r*255,0,255))*65536+Math.round(Yt(De.g*255,0,255))*256+Math.round(Yt(De.b*255,0,255))}getHexString(t=Je){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=qt.workingColorSpace){qt.workingToColorSpace(De.copy(this),e);let n=De.r,s=De.g,r=De.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let p=o-a;switch(c=h<=.5?p/(o+a):p/(2-o-a),o){case n:l=(s-r)/p+(s<r?6:0);break;case s:l=(r-n)/p+2;break;case r:l=(n-s)/p+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=qt.workingColorSpace){return qt.workingToColorSpace(De.copy(this),e),t.r=De.r,t.g=De.g,t.b=De.b,t}getStyle(t=Je){qt.workingToColorSpace(De.copy(this),t);let e=De.r,n=De.g,s=De.b;return t!==Je?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(_n),this.setHSL(_n.h+t,_n.s+e,_n.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(_n),t.getHSL(gi),_n.s===0&&(_n.h=gi.h),gi.s===0&&(gi.h=_n.h);let n=Aa(_n.h,gi.h,e),s=Aa(_n.s,gi.s,e),r=Aa(_n.l,gi.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},De=new Ft;Ft.NAMES=Dh;var Si=class extends Ve{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new je,this.environmentIntensity=1,this.environmentRotation=new je,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},xn=new G,kn=new G,Na=new G,Vn=new G,Oi=new G,Bi=new G,Pc=new G,Ua=new G,Fa=new G,Oa=new G,Ba=new Qt,za=new Qt,ka=new Qt,Ts=class i{constructor(t=new G,e=new G,n=new G){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),xn.subVectors(t,e),s.cross(xn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){xn.subVectors(s,e),kn.subVectors(n,e),Na.subVectors(t,e);let o=xn.dot(xn),a=xn.dot(kn),l=xn.dot(Na),c=kn.dot(kn),h=kn.dot(Na),p=o*c-a*a;if(p===0)return r.set(0,0,0),null;let d=1/p,f=(c*l-a*h)*d,g=(o*h-a*l)*d;return r.set(1-f-g,g,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Vn)===null?!1:Vn.x>=0&&Vn.y>=0&&Vn.x+Vn.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,Vn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Vn.x),l.addScaledVector(o,Vn.y),l.addScaledVector(a,Vn.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return Ba.setScalar(0),za.setScalar(0),ka.setScalar(0),Ba.fromBufferAttribute(t,e),za.fromBufferAttribute(t,n),ka.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Ba,r.x),o.addScaledVector(za,r.y),o.addScaledVector(ka,r.z),o}static isFrontFacing(t,e,n,s){return xn.subVectors(n,e),kn.subVectors(t,e),xn.cross(kn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return xn.subVectors(this.c,this.b),kn.subVectors(this.a,this.b),xn.cross(kn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;Oi.subVectors(s,n),Bi.subVectors(r,n),Ua.subVectors(t,n);let l=Oi.dot(Ua),c=Bi.dot(Ua);if(l<=0&&c<=0)return e.copy(n);Fa.subVectors(t,s);let h=Oi.dot(Fa),p=Bi.dot(Fa);if(h>=0&&p<=h)return e.copy(s);let d=l*p-h*c;if(d<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),e.copy(n).addScaledVector(Oi,o);Oa.subVectors(t,r);let f=Oi.dot(Oa),g=Bi.dot(Oa);if(g>=0&&f<=g)return e.copy(r);let x=f*c-l*g;if(x<=0&&c>=0&&g<=0)return a=c/(c-g),e.copy(n).addScaledVector(Bi,a);let u=h*g-f*p;if(u<=0&&p-h>=0&&f-g>=0)return Pc.subVectors(r,s),a=(p-h)/(p-h+(f-g)),e.copy(s).addScaledVector(Pc,a);let m=1/(u+x+d);return o=x*m,a=d*m,e.copy(n).addScaledVector(Oi,o).addScaledVector(Bi,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Qe=class{constructor(t=new G(1/0,1/0,1/0),e=new G(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(vn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(vn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=vn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,vn):vn.fromBufferAttribute(r,o),vn.applyMatrix4(t.matrixWorld),this.expandByPoint(vn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),dr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),dr.copy(n.boundingBox)),dr.applyMatrix4(t.matrixWorld),this.union(dr)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,vn),vn.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(xs),fr.subVectors(this.max,xs),zi.subVectors(t.a,xs),ki.subVectors(t.b,xs),Vi.subVectors(t.c,xs),!Va(Td,zi,ki,Vi,fr)))return!1;Qn.subVectors(ki,zi),ti.subVectors(Vi,ki),_i.subVectors(zi,Vi);let e=[0,-Qn.z,Qn.y,0,-ti.z,ti.y,0,-_i.z,_i.y,Qn.z,0,-Qn.x,ti.z,0,-ti.x,_i.z,0,-_i.x,-Qn.y,Qn.x,0,-ti.y,ti.x,0,-_i.y,_i.x,0];return Va(e,zi,ki,Vi,fr)?(pr.crossVectors(Qn,ti),e=[pr.x,pr.y,pr.z],Va(e,zi,ki,Vi,fr)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,vn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(vn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Gn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Gn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Gn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Gn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Gn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Gn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Gn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Gn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Gn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Gn=[new G,new G,new G,new G,new G,new G,new G,new G],vn=new G,dr=new Qe,zi=new G,ki=new G,Vi=new G,Qn=new G,ti=new G,_i=new G,xs=new G,fr=new G,pr=new G,xi=new G,Td=[1,0,0,0,1,0,0,0,1];function Va(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){xi.fromArray(i,r);let a=s.x*Math.abs(xi.x)+s.y*Math.abs(xi.y)+s.z*Math.abs(xi.z),l=t.dot(xi),c=e.dot(xi),h=n.dot(xi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var Me=new G,mr=new Bt,Ed=0,pe=class extends In{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Ed++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Ch,this.updateRanges=[],this.gpuType=dn,this.version=0,this._normalizationScale=t!==void 0?Dl(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)mr.fromBufferAttribute(this,e),mr.applyMatrix3(t),this.setXY(e,mr.x,mr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Me.fromBufferAttribute(this,e),Me.applyMatrix3(t),this.setXYZ(e,Me.x,Me.y,Me.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Me.fromBufferAttribute(this,e),Me.applyMatrix4(t),this.setXYZ(e,Me.x,Me.y,Me.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Me.fromBufferAttribute(this,e),Me.applyNormalMatrix(t),this.setXYZ(e,Me.x,Me.y,Me.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Me.fromBufferAttribute(this,e),Me.transformDirection(t),this.setXYZ(e,Me.x,Me.y,Me.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):pd(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):md(t,this.array)}};var Es=class extends pe{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Cs=class extends pe{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var hn=class extends pe{constructor(t,e,n){super(new Float32Array(t),e,n)}},Cd=new Qe,vs=new G,Ga=new G,Qi=class{constructor(t=new G,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Cd.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;vs.subVectors(t,this.center);let e=vs.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(vs,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Ga.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(vs.copy(t.center).add(Ga)),this.expandByPoint(vs.copy(t.center).sub(Ga))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Rd=0,ln=new Ht,Ha=new Ve,Gi=new G,Ze=new Qe,ys=new Qe,Tn=new G,gr=new G,_r=new G,Ge=class i extends In{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Rd++}),this.uuid=js(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(hd(t)?Cs:Es)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Ut().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return ln.makeRotationFromQuaternion(t),this.applyMatrix4(ln),this}rotateX(t){return ln.makeRotationX(t),this.applyMatrix4(ln),this}rotateY(t){return ln.makeRotationY(t),this.applyMatrix4(ln),this}rotateZ(t){return ln.makeRotationZ(t),this.applyMatrix4(ln),this}translate(t,e,n){return ln.makeTranslation(t,e,n),this.applyMatrix4(ln),this}scale(t,e,n){return ln.makeScale(t,e,n),this.applyMatrix4(ln),this}lookAt(t){return Ha.lookAt(t),Ha.updateMatrix(),this.applyMatrix4(Ha.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Gi).negate(),this.translate(Gi.x,Gi.y,Gi.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new hn(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Nt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Qe);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ct("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new G(-1/0,-1/0,-1/0),new G(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Ze.setFromBufferAttribute(r),this.morphTargetsRelative?(gr.addVectors(this.boundingBox.min,Ze.min),_r.addVectors(this.boundingBox.max,Ze.max),this.boundingBox.expandByPoint(gr),this.boundingBox.expandByPoint(_r)):(this.boundingBox.expandByPoint(Ze.min),this.boundingBox.expandByPoint(Ze.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ct('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Qi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ct("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new G,1/0);return}if(t){let n=this.boundingSphere.center;if(Ze.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];ys.setFromBufferAttribute(a),this.morphTargetsRelative?(gr.addVectors(Ze.min,ys.min),_r.addVectors(Ze.max,ys.max),Ze.expandByPoint(gr),Ze.expandByPoint(_r)):(Ze.expandByPoint(ys.min),Ze.expandByPoint(ys.max))}Ze.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)Tn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Tn));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Tn.fromBufferAttribute(a,c),l&&(Gi.fromBufferAttribute(t,c),Tn.add(Gi)),s=Math.max(s,n.distanceToSquared(Tn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Ct('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Ct("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new pe(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let P=0;P<n.count;P++)a[P]=new G,l[P]=new G;let h=new G,p=new G,d=new G,f=new Bt,g=new Bt,x=new Bt,u=new G,m=new G;function S(P,R,M){c[P]=c[R]=c[M]=1,h.fromBufferAttribute(n,P),p.fromBufferAttribute(n,R),d.fromBufferAttribute(n,M),f.fromBufferAttribute(r,P),g.fromBufferAttribute(r,R),x.fromBufferAttribute(r,M),p.sub(h),d.sub(h),g.sub(f),x.sub(f);let L=1/(g.x*x.y-x.x*g.y);isFinite(L)&&(u.copy(p).multiplyScalar(x.y).addScaledVector(d,-g.y).multiplyScalar(L),m.copy(d).multiplyScalar(g.x).addScaledVector(p,-x.x).multiplyScalar(L),a[P].add(u),a[R].add(u),a[M].add(u),l[P].add(m),l[R].add(m),l[M].add(m))}let v=this.groups;v.length===0&&(v=[{start:0,count:t.count}]);for(let P=0,R=v.length;P<R;++P){let M=v[P],L=M.start,E=M.count;for(let D=L,U=Math.min(t.count,L+E);D<U;D+=3)S(t.getX(D+0),t.getX(D+1),t.getX(D+2))}let y=new G,T=new G,b=new G,_=new G;function C(P){b.fromBufferAttribute(s,P),_.copy(b);let R=a[P];y.copy(R),y.sub(b.multiplyScalar(b.dot(R))).normalize(),y.lengthSq()===0&&(Math.abs(_.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(_,y).normalize()),T.crossVectors(_,R);let L=T.dot(l[P])<0?-1:1;o.setXYZW(P,y.x,y.y,y.z,L)}for(let P=0,R=n.count;P<R;++P)c[P]&&C(P);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new pe(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let s=new G,r=new G,o=new G,a=new G,l=new G,c=new G,h=new G,p=new G;if(t)for(let d=0,f=t.count;d<f;d+=3){let g=t.getX(d+0),x=t.getX(d+1),u=t.getX(d+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,u),h.subVectors(o,r),p.subVectors(s,r),h.cross(p),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,u),a.add(h),l.add(h),c.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(u,c.x,c.y,c.z)}else for(let d=0,f=e.count;d<f;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),h.subVectors(o,r),p.subVectors(s,r),h.cross(p),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Tn.fromBufferAttribute(t,e),Tn.normalize(),t.setXYZ(e,Tn.x,Tn.y,Tn.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,p=a.normalized,d=new c.constructor(l.length*h),f=0,g=0;for(let x=0,u=l.length;x<u;x++){a.isInterleavedBufferAttribute?f=l[x]*a.data.stride+a.offset:f=l[x]*h;for(let m=0;m<h;m++)d[g++]=c[f++]}return new pe(d,h,p)}if(this.index===null)return Nt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,p=c.length;h<p;h++){let d=c[h],f=t(d,n);l.push(f)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let p=0,d=c.length;p<d;p++){let f=c[p];h.push(f.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],p=r[c];for(let d=0,f=p.length;d<f;d++)h.push(p[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let p=o[c];this.addGroup(p.start,p.count,p.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Wa=new G,Pd=new G,Id=new Ut,yn=class{constructor(t=new G(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Wa.subVectors(n,e).cross(Pd.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(Wa),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Id.getNormalMatrix(t),s=this.coplanarPoint(Wa).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Ld=0,ni=class extends In{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Ld++}),this.uuid=js(),this.name="",this.type="Material",this.blending=ai,this.side=Dn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=cl,this.blendDst=hl,this.blendEquation=Ei,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ft(0,0,0),this.blendAlpha=0,this.depthFunc=Yi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Sh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Br,this.stencilZFail=Br,this.stencilZPass=Br,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Nt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Nt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Ft().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new yn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Bt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Bt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Hn=new G,Xa=new G,xr=new G,vr=new G,Rs=class{constructor(t=new G,e=new G(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Hn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Hn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Hn.copy(this.origin).addScaledVector(this.direction,e),Hn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Xa.copy(t).add(e).multiplyScalar(.5),xr.copy(e).sub(t).normalize(),vr.copy(this.origin).sub(Xa);let r=t.distanceTo(e)*.5,o=-this.direction.dot(xr),a=vr.dot(this.direction),l=-vr.dot(xr),c=vr.lengthSq(),h=Math.abs(1-o*o),p,d,f,g;if(h>0)if(p=o*l-a,d=o*a-l,g=r*h,p>=0)if(d>=-g)if(d<=g){let x=1/h;p*=x,d*=x,f=p*(p+o*d+2*a)+d*(o*p+d+2*l)+c}else d=r,p=Math.max(0,-(o*d+a)),f=-p*p+d*(d+2*l)+c;else d=-r,p=Math.max(0,-(o*d+a)),f=-p*p+d*(d+2*l)+c;else d<=-g?(p=Math.max(0,-(-o*r+a)),d=p>0?-r:Math.min(Math.max(-r,-l),r),f=-p*p+d*(d+2*l)+c):d<=g?(p=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(p=Math.max(0,-(o*r+a)),d=p>0?r:Math.min(Math.max(-r,-l),r),f=-p*p+d*(d+2*l)+c);else d=o>0?-r:r,p=Math.max(0,-(o*d+a)),f=-p*p+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,p),s&&s.copy(Xa).addScaledVector(xr,d),f}intersectSphere(t,e){if(t.radius<0)return null;Hn.subVectors(t.center,this.origin);let n=Hn.dot(this.direction),s=Hn.dot(Hn)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,p=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,o=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,o=(t.min.y-d.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),p>=0?(a=(t.min.z-d.z)*p,l=(t.max.z-d.z)*p):(a=(t.max.z-d.z)*p,l=(t.min.z-d.z)*p),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Hn)!==null}intersectTriangle(t,e,n,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,p=t.x-o.x,d=t.y-o.y,f=t.z-o.z,g=e.x-o.x,x=e.y-o.y,u=e.z-o.z,m=n.x-o.x,S=n.y-o.y,v=n.z-o.z,y=Math.abs(l),T=Math.abs(c),b=Math.abs(h),_,C,P,R,M,L,E,D,U,B,O,z;if(y>=T&&y>=b?(P=l,L=p,U=g,z=m,l>=0?(_=c,C=h,R=d,M=f,E=x,D=u,B=S,O=v):(_=h,C=c,R=f,M=d,E=u,D=x,B=v,O=S)):T>=b?(P=c,L=d,U=x,z=S,c>=0?(_=h,C=l,R=f,M=p,E=u,D=g,B=v,O=m):(_=l,C=h,R=p,M=f,E=g,D=u,B=m,O=v)):(P=h,L=f,U=u,z=v,h>=0?(_=l,C=c,R=p,M=d,E=g,D=x,B=m,O=S):(_=c,C=l,R=d,M=p,E=x,D=g,B=S,O=m)),P===0)return null;let V=_/P,q=C/P,J=1/P,it=R-V*L,wt=M-q*L,Y=E-V*U,ot=D-q*U,_t=B-V*z,At=O-q*z,rt=_t*ot-At*Y,Rt=it*At-wt*_t,he=Y*wt-ot*it;if(s){if(rt<0||Rt<0||he<0)return null}else if((rt<0||Rt<0||he<0)&&(rt>0||Rt>0||he>0))return null;let Et=rt+Rt+he;if(Et===0)return null;let Zt=J*(rt*L+Rt*U+he*z);return(Et>0?Zt<0:Zt>0)?null:this.at(Zt/Et,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ts=class extends ni{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ft(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new je,this.combine=ul,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Ic=new Ht,vi=new Rs,yr=new Qi,Lc=new G,Mr=new G,Sr=new G,br=new G,Dc=new G,Nc=new G,Uc=new G,wr=new Bt,Ar=new Bt,Tr=new Bt,qa=new Qt,Er=new Qt,Fc=new G,Cr=new G,ge=class extends Ve{constructor(t=new Ge,e=new ts){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],o=s.morphAttributes[t],a=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(o&&l){Er.setScalar(0);for(let c=0,h=o.length;c<h;c++){let p=l[c];p!==0&&(qa.fromBufferAttribute(o[c],e),a?Er.addScaledVector(qa,p):Er.addScaledVector(qa.sub(n),p))}n.add(Er)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),yr.copy(n.boundingSphere),yr.applyMatrix4(r),vi.copy(t.ray).recast(t.near),!(yr.containsPoint(vi.origin)===!1&&(vi.intersectSphere(yr,Lc)===null||vi.origin.distanceToSquared(Lc)>(t.far-t.near)**2))&&(Ic.copy(r).invert(),vi.copy(t.ray).applyMatrix4(Ic),!(n.boundingBox!==null&&vi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,vi)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,p=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=d.length;g<x;g++){let u=d[g],m=o[u.materialIndex],S=Math.max(u.start,f.start),v=Math.min(a.count,Math.min(u.start+u.count,f.start+f.count));for(let y=S,T=v;y<T;y+=3){let b=a.getX(y),_=a.getX(y+1),C=a.getX(y+2);s=Rr(this,m,t,n,c,h,p,b,_,C),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=u.materialIndex,e.push(s))}}else{let g=Math.max(0,f.start),x=Math.min(a.count,f.start+f.count);for(let u=g,m=x;u<m;u+=3){let S=a.getX(u),v=a.getX(u+1),y=a.getX(u+2);s=Rr(this,o,t,n,c,h,p,S,v,y),s&&(s.faceIndex=Math.floor(u/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,x=d.length;g<x;g++){let u=d[g],m=o[u.materialIndex],S=Math.max(u.start,f.start),v=Math.min(l.count,Math.min(u.start+u.count,f.start+f.count));for(let y=S,T=v;y<T;y+=3){let b=y,_=y+1,C=y+2;s=Rr(this,m,t,n,c,h,p,b,_,C),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=u.materialIndex,e.push(s))}}else{let g=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let u=g,m=x;u<m;u+=3){let S=u,v=u+1,y=u+2;s=Rr(this,o,t,n,c,h,p,S,v,y),s&&(s.faceIndex=Math.floor(u/3),e.push(s))}}}};function Dd(i,t,e,n,s,r,o,a){let l;if(t.side===ke?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===Dn,a),l===null)return null;Cr.copy(a),Cr.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Cr);return c<e.near||c>e.far?null:{distance:c,point:Cr.clone(),object:i}}function Rr(i,t,e,n,s,r,o,a,l,c){i.getVertexAttribute("position",a,Mr),i.getVertexAttribute("position",l,Sr),i.getVertexAttribute("position",c,br);let h=Dd(i,t,e,n,Mr,Sr,br,Fc);if(h){let p=new G;Ts.getBarycoord(Fc,Mr,Sr,br,p),s&&(i.getVertexAttribute("uv",a,wr),i.getVertexAttribute("uv",l,Ar),i.getVertexAttribute("uv",c,Tr),h.uv=new Bt().addScaledVector(wr,p.x).addScaledVector(Ar,p.y).addScaledVector(Tr,p.z)),r&&(i.getVertexAttribute("uv1",a,wr),i.getVertexAttribute("uv1",l,Ar),i.getVertexAttribute("uv1",c,Tr),h.uv1=new Bt().addScaledVector(wr,p.x).addScaledVector(Ar,p.y).addScaledVector(Tr,p.z)),o&&(i.getVertexAttribute("normal",a,Dc),i.getVertexAttribute("normal",l,Nc),i.getVertexAttribute("normal",c,Uc),h.normal=new G().addScaledVector(Dc,p.x).addScaledVector(Nc,p.y).addScaledVector(Uc,p.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new G,materialIndex:0};Ts.getNormal(Mr,Sr,br,d.normal),h.face=d,h.barycoord=p}return h}var Qr=class extends ze{constructor(t=null,e=1,n=1,s,r,o,a,l,c=jt,h=jt,p,d){super(null,o,a,l,c,h,s,r,p,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var yi=new Qi,Nd=new Bt(.5,.5),Pr=new G,ii=class{constructor(t=new yn,e=new yn,n=new yn,s=new yn,r=new yn,o=new yn){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=cn,n=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],p=r[5],d=r[6],f=r[7],g=r[8],x=r[9],u=r[10],m=r[11],S=r[12],v=r[13],y=r[14],T=r[15];if(s[0].setComponents(c-o,f-h,m-g,T-S).normalize(),s[1].setComponents(c+o,f+h,m+g,T+S).normalize(),s[2].setComponents(c+a,f+p,m+x,T+v).normalize(),s[3].setComponents(c-a,f-p,m-x,T-v).normalize(),n)s[4].setComponents(l,d,u,y).normalize(),s[5].setComponents(c-l,f-d,m-u,T-y).normalize();else if(s[4].setComponents(c-l,f-d,m-u,T-y).normalize(),e===cn)s[5].setComponents(c+l,f+d,m+u,T+y).normalize();else if(e===$i)s[5].setComponents(l,d,u,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),yi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),yi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(yi)}intersectsSprite(t){yi.center.set(0,0,0);let e=Nd.distanceTo(t.center);return yi.radius=.7071067811865476+e,yi.applyMatrix4(t.matrixWorld),this.intersectsSphere(yi)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Pr.x=s.normal.x>0?t.max.x:t.min.x,Pr.y=s.normal.y>0?t.max.y:t.min.y,Pr.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Pr)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Oc=new Ht,to=class i{constructor(){this.coordinateSystem=cn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Oc.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new ii),n[s].setFromProjectionMatrix(Oc,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new ii),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var Ps=class extends ze{constructor(t=[],e=qn,n,s,r,o,a,l,c,h){super(t,e,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Is=class extends ze{constructor(t,e,n,s,r,o,a,l,c){super(t,e,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Mn=class extends ze{constructor(t,e,n=en,s,r,o,a=jt,l=jt,c,h=Pn,p=1){if(h!==Pn&&h!==Nn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:p};super(d,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Ji(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Ls=class extends Mn{constructor(t,e=en,n=qn,s,r,o=jt,a=jt,l,c=Pn){let h={width:t,height:t,depth:1},p=[h,h,h,h,h,h];super(t,t,e,n,s,r,o,a,l,c),this.image=p,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Ds=class extends ze{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},es=class i extends Ge{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],p=[],d=0,f=0;g("z","y","x",-1,-1,n,e,t,o,r,0),g("z","y","x",1,-1,n,e,-t,o,r,1),g("x","z","y",1,1,t,n,e,s,o,2),g("x","z","y",1,-1,t,n,-e,s,o,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new hn(c,3)),this.setAttribute("normal",new hn(h,3)),this.setAttribute("uv",new hn(p,2));function g(x,u,m,S,v,y,T,b,_,C,P){let R=y/_,M=T/C,L=y/2,E=T/2,D=b/2,U=_+1,B=C+1,O=0,z=0,V=new G;for(let q=0;q<B;q++){let J=q*M-E;for(let it=0;it<U;it++){let wt=it*R-L;V[x]=wt*S,V[u]=J*v,V[m]=D,c.push(V.x,V.y,V.z),V[x]=0,V[u]=0,V[m]=b>0?1:-1,h.push(V.x,V.y,V.z),p.push(it/_),p.push(1-q/C),O+=1}}for(let q=0;q<C;q++)for(let J=0;J<_;J++){let it=d+J+U*q,wt=d+J+U*(q+1),Y=d+(J+1)+U*(q+1),ot=d+(J+1)+U*q;l.push(it,wt,ot),l.push(wt,Y,ot),z+=6}a.addGroup(f,z,P),f+=z,d+=O}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Ud(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=Nh(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=kd(i,t,r,e)),i.length>80*e){a=i[0],l=i[1];let h=a,p=l;for(let d=e;d<s;d+=e){let f=i[d],g=i[d+1];f<a&&(a=f),g<l&&(l=g),f>h&&(h=f),g>p&&(p=g)}c=Math.max(h-a,p-l),c=c!==0?32767/c:0}return Ns(r,o,e,a,l,c,0),o}function Nh(i,t,e,n,s){let r;if(s===Kd(i,t,e,n)>0)for(let o=t;o<e;o+=n)r=Bc(o/n|0,i[o],i[o+1],r);else for(let o=e-n;o>=t;o-=n)r=Bc(o/n|0,i[o],i[o+1],r);return r&&ns(r,r.next)&&(Fs(r),r=r.next),r}function bi(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(ns(e,e.next)||ue(e.prev,e,e.next)===0)){if(Fs(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Ns(i,t,e,n,s,r,o){if(!i)return;!o&&r&&Xd(i,n,s,r);let a=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?Od(i,n,s,r):Fd(i)){t.push(l.i,i.i,c.i),Fs(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=Bd(bi(i),t),Ns(i,t,e,n,s,r,2)):o===2&&zd(i,t,e,n,s,r):Ns(bi(i),t,e,n,s,r,1);break}}}function Fd(i){let t=i.prev,e=i,n=i.next;if(ue(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,a=t.y,l=e.y,c=n.y,h=Math.min(s,r,o),p=Math.min(a,l,c),d=Math.max(s,r,o),f=Math.max(a,l,c),g=n.next;for(;g!==t;){if(g.x>=h&&g.x<=d&&g.y>=p&&g.y<=f&&Ms(s,a,r,l,o,c,g.x,g.y)&&ue(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Od(i,t,e,n){let s=i.prev,r=i,o=i.next;if(ue(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,p=r.y,d=o.y,f=Math.min(a,l,c),g=Math.min(h,p,d),x=Math.max(a,l,c),u=Math.max(h,p,d),m=ja(f,g,t,e,n),S=ja(x,u,t,e,n),v=i.prevZ,y=i.nextZ;for(;v&&v.z>=m&&y&&y.z<=S;){if(v.x>=f&&v.x<=x&&v.y>=g&&v.y<=u&&v!==s&&v!==o&&Ms(a,h,l,p,c,d,v.x,v.y)&&ue(v.prev,v,v.next)>=0||(v=v.prevZ,y.x>=f&&y.x<=x&&y.y>=g&&y.y<=u&&y!==s&&y!==o&&Ms(a,h,l,p,c,d,y.x,y.y)&&ue(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;v&&v.z>=m;){if(v.x>=f&&v.x<=x&&v.y>=g&&v.y<=u&&v!==s&&v!==o&&Ms(a,h,l,p,c,d,v.x,v.y)&&ue(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;y&&y.z<=S;){if(y.x>=f&&y.x<=x&&y.y>=g&&y.y<=u&&y!==s&&y!==o&&Ms(a,h,l,p,c,d,y.x,y.y)&&ue(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function Bd(i,t){let e=i;do{let n=e.prev,s=e.next.next;!ns(n,s)&&Fh(n,e,e.next,s)&&Us(n,s)&&Us(s,n)&&(t.push(n.i,e.i,s.i),Fs(e),Fs(e.next),e=i=s),e=e.next}while(e!==i);return bi(e)}function zd(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&$d(o,a)){let l=Oh(o,a);o=bi(o,o.next),l=bi(l,l.next),Ns(o,t,e,n,s,r,0),Ns(l,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function kd(i,t,e,n){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*n,l=r<o-1?t[r+1]*n:i.length,c=Nh(i,a,l,n,!1);c===c.next&&(c.steiner=!0),s.push(Yd(c))}s.sort(Vd);for(let r=0;r<s.length;r++)e=Gd(s[r],e);return e}function Vd(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function Gd(i,t){let e=Hd(i,t);if(!e)return t;let n=Oh(e,i);return bi(n,n.next),bi(e,e.next)}function Hd(i,t){let e=t,n=i.x,s=i.y,r=-1/0,o;if(ns(i,e))return e;do{if(ns(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let p=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(p<=n&&p>r&&(r=p,o=e.x<e.next.x?e:e.next,p===n))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;e=o;do{if(n>=e.x&&e.x>=l&&n!==e.x&&Uh(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){let p=Math.abs(s-e.y)/(n-e.x);Us(e,i)&&(p<h||p===h&&(e.x>o.x||e.x===o.x&&Wd(o,e)))&&(o=e,h=p)}e=e.next}while(e!==a);return o}function Wd(i,t){return ue(i.prev,i,t.prev)<0&&ue(t.next,i,i.next)<0}function Xd(i,t,e,n){let s=i;do s.z===0&&(s.z=ja(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,qd(s)}function qd(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let o=n,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,e*=2}while(t>1);return i}function ja(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function Yd(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Uh(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function Ms(i,t,e,n,s,r,o,a){return!(i===o&&t===a)&&Uh(i,t,e,n,s,r,o,a)}function $d(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Zd(i,t)&&(Us(i,t)&&Us(t,i)&&Jd(i,t)&&(ue(i.prev,i,t.prev)||ue(i,t.prev,t))||ns(i,t)&&ue(i.prev,i,i.next)>0&&ue(t.prev,t,t.next)>0)}function ue(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function ns(i,t){return i.x===t.x&&i.y===t.y}function Fh(i,t,e,n){let s=Lr(ue(i,t,e)),r=Lr(ue(i,t,n)),o=Lr(ue(e,n,i)),a=Lr(ue(e,n,t));return!!(s!==r&&o!==a||s===0&&Ir(i,e,t)||r===0&&Ir(i,n,t)||o===0&&Ir(e,i,n)||a===0&&Ir(e,t,n))}function Ir(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Lr(i){return i>0?1:i<0?-1:0}function Zd(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Fh(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Us(i,t){return ue(i.prev,i,i.next)<0?ue(i,t,i.next)>=0&&ue(i,i.prev,t)>=0:ue(i,t,i.prev)<0||ue(i,i.next,t)<0}function Jd(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Oh(i,t){let e=Qa(i.i,i.x,i.y),n=Qa(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Bc(i,t,e,n){let s=Qa(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Fs(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Qa(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Kd(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var tl=class{static triangulate(t,e,n=2){return Ud(t,e,n)}},is=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];zc(t),kc(n,t);let o=t.length;e.forEach(zc);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,kc(n,e[l]);let a=tl.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function zc(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function kc(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var Xn=class i extends Ge{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,p=t/a,d=e/l,f=[],g=[],x=[],u=[];for(let m=0;m<h;m++){let S=m*d-o;for(let v=0;v<c;v++){let y=v*p-r;g.push(y,-S,0),x.push(0,0,1),u.push(v/a),u.push(1-m/l)}}for(let m=0;m<l;m++)for(let S=0;S<a;S++){let v=S+c*m,y=S+c*(m+1),T=S+1+c*(m+1),b=S+1+c*m;f.push(v,y,b),f.push(y,T,b)}this.setIndex(f),this.setAttribute("position",new hn(g,3)),this.setAttribute("normal",new hn(x,3)),this.setAttribute("uv",new hn(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};function Ri(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(Vc(s))s.isRenderTargetTexture?(Nt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Vc(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function Ue(i){let t={};for(let e=0;e<i.length;e++){let n=Ri(i[e]);for(let s in n)t[s]=n[s]}return t}function Vc(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function jd(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Nl(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:qt.workingColorSpace}var Bh={clone:Ri,merge:Ue},Qd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,tf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,_e=class extends ni{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Qd,this.fragmentShader=tf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ri(t.uniforms),this.uniformsGroups=jd(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Ft().setHex(s.value);break;case"v2":this.uniforms[n].value=new Bt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new G().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Qt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Ut().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Ht().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},eo=class extends _e{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Os=class extends ni{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ft(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ft(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ea,this.normalScale=new Bt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new je,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var no=class extends ni{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=yh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},io=class extends ni{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Hi(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Dr(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var si=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},so=class extends si{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Za,endingEnd:Za}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Ja:r=t,a=2*e-n;break;case Ka:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Ja:o=t,l=2*n-e;break;case Ka:o=1,l=n+s[1]-s[0];break;default:o=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,p=this._offsetNext,d=this._weightPrev,f=this._weightNext,g=(n-e)/(s-e),x=g*g,u=x*g,m=-d*u+2*d*x-d*g,S=(1+d)*u+(-1.5-2*d)*x+(-.5+d)*g+1,v=(-1-f)*u+(1.5+f)*x+.5*g,y=f*u-f*x;for(let T=0;T!==a;++T)r[T]=m*o[h+T]+S*o[c+T]+v*o[l+T]+y*o[p+T];return r}},ro=class extends si{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(n-e)/(s-e),p=1-h;for(let d=0;d!==a;++d)r[d]=o[c+d]*p+o[l+d]*h;return r}},oo=class extends si{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},ao=class extends si{interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this.inTangents,p=this.outTangents;if(!h||!p){let g=(n-e)/(s-e),x=1-g;for(let u=0;u!==a;++u)r[u]=o[c+u]*x+o[l+u]*g;return r}let d=a*2,f=t-1;for(let g=0;g!==a;++g){let x=o[c+g],u=o[l+g],m=f*d+g*2,S=p[m],v=p[m+1],y=t*d+g*2,T=h[y],b=h[y+1],_=nf(n,e,S,T,s);r[g]=zh(_,x,v,b,u)}return r}};function zh(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function ef(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function nf(i,t,e,n,s){let r=(i-t)/(s-t);for(let o=0;o<8;o++){let a=zh(r,t,e,n,s)-i;if(Math.abs(a)<1e-10)break;let l=ef(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var tn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Hi(e,this.TimeBufferType),this.values=Hi(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Hi(t.times,Array),values:Hi(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),Dr(t.settings)&&(n.settings={inTangents:Hi(t.settings.inTangents,Array),outTangents:Hi(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new oo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new ro(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new so(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new ao(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Ss:e=this.InterpolantFactoryMethodDiscrete;break;case $r:e=this.InterpolantFactoryMethodLinear;break;case Or:e=this.InterpolantFactoryMethodSmooth;break;case $a:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Nt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ss;case this.InterpolantFactoryMethodLinear:return $r;case this.InterpolantFactoryMethodSmooth:return Or;case this.InterpolantFactoryMethodBezier:return $a}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;Dr(this.settings)&&(Gc(this.settings.inTangents,t),Gc(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;Dr(this.settings)&&(Hc(this.settings.inTangents,t),Hc(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Ct("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Ct("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){Ct("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){Ct("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&dd(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){Ct("KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Or,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let p=a*n,d=p-n,f=p+n;for(let g=0;g!==n;++g){let x=e[p+g];if(x!==e[d+g]||x!==e[f+g]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let p=a*n,d=o*n;for(let f=0;f!==n;++f)e[d+f]=e[p+f]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,Dr(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Gc(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function Hc(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}tn.prototype.ValueTypeName="";tn.prototype.TimeBufferType=Float32Array;tn.prototype.ValueBufferType=Float32Array;tn.prototype.DefaultInterpolation=$r;var ri=class extends tn{constructor(t,e,n){super(t,e,n)}};ri.prototype.ValueTypeName="bool";ri.prototype.ValueBufferType=Array;ri.prototype.DefaultInterpolation=Ss;ri.prototype.InterpolantFactoryMethodLinear=void 0;ri.prototype.InterpolantFactoryMethodSmooth=void 0;var lo=class extends tn{constructor(t,e,n,s){super(t,e,n,s)}};lo.prototype.ValueTypeName="color";var co=class extends tn{constructor(t,e,n,s){super(t,e,n,s)}};co.prototype.ValueTypeName="number";var ho=class extends si{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)Ln.slerpFlat(r,0,o,c-a,o,c,l);return r}},Bs=class extends tn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new ho(this.times,this.values,this.getValueSize(),t)}};Bs.prototype.ValueTypeName="quaternion";Bs.prototype.InterpolantFactoryMethodSmooth=void 0;var oi=class extends tn{constructor(t,e,n){super(t,e,n)}};oi.prototype.ValueTypeName="string";oi.prototype.ValueBufferType=Array;oi.prototype.DefaultInterpolation=Ss;oi.prototype.InterpolantFactoryMethodLinear=void 0;oi.prototype.InterpolantFactoryMethodSmooth=void 0;var uo=class extends tn{constructor(t,e,n,s){super(t,e,n,s)}};uo.prototype.ValueTypeName="vector";var fo=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,p){return c.push(h,p),this},this.removeHandler=function(h){let p=c.indexOf(h);return p!==-1&&c.splice(p,2),this},this.getHandler=function(h){for(let p=0,d=c.length;p<d;p+=2){let f=c[p],g=c[p+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},kh=new fo,po=class{constructor(t){this.manager=t!==void 0?t:kh,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};po.DEFAULT_MATERIAL_NAME="__DEFAULT";var zs=class extends Ve{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Ft(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},ks=class extends zs{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ve.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ft(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Ya=new Ht,Wc=new G,Xc=new G,mo=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Bt(512,512),this.mapType=Ne,this.map=null,this.mapPass=null,this.matrix=new Ht,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ii,this._frameExtents=new Bt(1,1),this._viewportCount=1,this._viewports=[new Qt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Wc.setFromMatrixPosition(t.matrixWorld),e.position.copy(Wc),Xc.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Xc),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){Ya.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Ya,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===$i||t.reversedDepth?e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),e.multiply(Ya)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Nr=new G,Ur=new Ln,En=new G,Vs=class extends Ve{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ht,this.projectionMatrix=new Ht,this.projectionMatrixInverse=new Ht,this.coordinateSystem=cn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Nr,Ur,En),En.x===1&&En.y===1&&En.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Nr,Ur,En.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(Nr,Ur,En),En.x===1&&En.y===1&&En.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Nr,Ur,En.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},ei=new G,qc=new Bt,Yc=new Bt,Be=class extends Vs{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Zr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(wa*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Zr*2*Math.atan(Math.tan(wa*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){ei.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ei.x,ei.y).multiplyScalar(-t/ei.z),ei.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ei.x,ei.y).multiplyScalar(-t/ei.z)}getViewSize(t,e){return this.getViewBounds(t,qc,Yc),e.subVectors(Yc,qc)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(wa*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var wi=class extends Vs{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},el=class extends mo{constructor(){super(new wi(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Gs=class extends zs{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ve.DEFAULT_UP),this.updateMatrix(),this.target=new Ve,this.shadow=new el}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Wi=-90,Xi=1,ss=class extends Ve{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Be(Wi,Xi,t,e);s.layers=this.layers,this.add(s);let r=new Be(Wi,Xi,t,e);r.layers=this.layers,this.add(r);let o=new Be(Wi,Xi,t,e);o.layers=this.layers,this.add(o);let a=new Be(Wi,Xi,t,e);a.layers=this.layers,this.add(a);let l=new Be(Wi,Xi,t,e);l.layers=this.layers,this.add(l);let c=new Be(Wi,Xi,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===cn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===$i)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,p=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let u=!1;t.isWebGLRenderer===!0?u=t.state.buffers.depth.getReversed():u=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),u&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),u&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,s),u&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,3,s),u&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),u&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=x,t.setRenderTarget(n,5,s),u&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(p,d,f),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},go=class extends Be{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Ul="\\[\\]\\.:\\/",sf=new RegExp("["+Ul+"]","g"),Fl="[^"+Ul+"]",rf="[^"+Ul.replace("\\.","")+"]",of=/((?:WC+[\/:])*)/.source.replace("WC",Fl),af=/(WCOD+)?/.source.replace("WCOD",rf),lf=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Fl),cf=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Fl),hf=new RegExp("^"+of+af+lf+cf+"$"),uf=["material","materials","bones","map"],Fr=["__proto__","constructor","prototype"],nl=class{constructor(t,e,n){let s=n||oe.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},oe=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(sf,"")}static parseTrackName(t){let e=hf.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);uf.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Nt("PropertyBinding: No target node found for track: "+this.path+".");return}if(Fr.includes(n)||Fr.includes(e.objectIndex)||Fr.includes(s)||Fr.includes(r)){Ct("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){Ct("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Ct("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Ct("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Ct("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Ct("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Ct("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){Ct("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;Ct("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Ct("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Ct("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(o[r]===void 0){Ct("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};oe.Composite=nl;oe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};oe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};oe.prototype.GetterByBindingType=[oe.prototype._getValue_direct,oe.prototype._getValue_array,oe.prototype._getValue_arrayElement,oe.prototype._getValue_toArray];oe.prototype.SetterByBindingTypeAndVersioning=[[oe.prototype._setValue_direct,oe.prototype._setValue_direct_setNeedsUpdate,oe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[oe.prototype._setValue_array,oe.prototype._setValue_array_setNeedsUpdate,oe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[oe.prototype._setValue_arrayElement,oe.prototype._setValue_arrayElement_setNeedsUpdate,oe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[oe.prototype._setValue_fromArray,oe.prototype._setValue_fromArray_setNeedsUpdate,oe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var I_=new Float32Array(1);var $c=new Ht,Hs=class{constructor(t,e,n=0,s=1/0){this.ray=new Rs(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new Ki,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):Ct("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return $c.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4($c),this}intersectObject(t,e=!0,n=[]){return il(t,this,n,e),n.sort(Zc),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)il(t[s],this,n,e);return n.sort(Zc),n}};function Zc(i,t){return i.distance-t.distance}function il(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)il(r[o],t,e,!0)}}var Gl=class Gl{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};Gl.prototype.isMatrix2=!0;var sl=Gl;function Ol(i,t,e,n){let s=df(n);switch(e){case Al:return i*t;case El:return i*t/s.components*s.byteLength;case So:return i*t/s.components*s.byteLength;case ci:return i*t*2/s.components*s.byteLength;case bo:return i*t*2/s.components*s.byteLength;case Tl:return i*t*3/s.components*s.byteLength;case Sn:return i*t*4/s.components*s.byteLength;case wo:return i*t*4/s.components*s.byteLength;case qs:case Ys:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case $s:case Zs:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case To:case Co:return Math.max(i,16)*Math.max(t,8)/4;case Ao:case Eo:return Math.max(i,8)*Math.max(t,8)/2;case Ro:case Po:case Lo:case Do:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Io:case Js:case No:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Uo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Fo:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Oo:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Bo:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case zo:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case ko:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Vo:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Go:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Ho:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Wo:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Xo:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case qo:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Yo:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case $o:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Zo:case Jo:case Ko:return Math.ceil(i/4)*Math.ceil(t/4)*16;case jo:case Qo:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Ks:case ta:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function df(i){switch(i){case Ne:case Ml:return{byteLength:1,components:1};case os:case Sl:case We:return{byteLength:2,components:1};case yo:case Mo:return{byteLength:2,components:4};case en:case vo:case dn:return{byteLength:4,components:1};case bl:case wl:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&({}.r?Nt("WARNING: Multiple instances of Three.js being imported."):{}.r="188");function lu(){let i=null,t=!1,e=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function pf(i){let t=new WeakMap;function e(l,c){let h=l.array,p=l.usage,d=h.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,h,p),l.onUploadCallback();let g;if(h instanceof Float32Array)g=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)g=i.HALF_FLOAT;else if(h instanceof Uint16Array)g=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)g=i.SHORT;else if(h instanceof Uint32Array)g=i.UNSIGNED_INT;else if(h instanceof Int32Array)g=i.INT;else if(h instanceof Int8Array)g=i.BYTE;else if(h instanceof Uint8Array)g=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)g=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:f,type:g,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:d}}function n(l,c,h){let p=c.array,d=c.updateRanges;if(i.bindBuffer(h,l),d.length===0)i.bufferSubData(h,0,p);else{d.sort(s);let f=0;for(let g=1;g<d.length;g++){let x=d[f],u=d[g];u.start<=x.start+x.count+1?x.count=Math.max(x.count,u.start+u.count-x.start):(++f,d[f]=u)}d.length=f+1;for(let g=0,x=d.length;g<x;g++){let u=d[g];i.bufferSubData(h,u.start*p.BYTES_PER_ELEMENT,p,u.start,u.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(i.deleteBuffer(c.buffer),t.delete(l))}function a(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let p=t.get(l);(!p||p.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:o,update:a}}var mf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,gf=`#ifdef USE_ALPHAHASH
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
#endif`,_f=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,xf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,vf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,yf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Mf=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,Sf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,bf=`#ifdef USE_BATCHING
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
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,wf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Af=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Tf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Ef=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Cf=`#ifdef USE_IRIDESCENCE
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
#endif`,Rf=`#ifdef USE_BUMPMAP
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
#endif`,Pf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,If=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Lf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Df=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Nf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Uf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Ff=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Of=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,Bf=`#define PI 3.141592653589793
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
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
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
} // validated`,zf=`vec3 transformedNormal = objectNormal;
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
#endif`,kf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Vf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Gf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Hf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Wf="gl_FragColor = linearToOutputTexel( gl_FragColor );",Xf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,qf=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,Yf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,$f=`#ifdef USE_ENVMAP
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
#endif`,Zf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Jf=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Kf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,jf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Qf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,tp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,ep=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,np=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,ip=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,sp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,rp=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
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
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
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
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,op=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,ap=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,cp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,hp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,up=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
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
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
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
#endif`,dp=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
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
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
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
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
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
		return 0.5 / max( gv + gl, EPSILON );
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
		float roughness = max( material.clearcoatRoughness, 0.045 );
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
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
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
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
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
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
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
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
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
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,fp=`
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
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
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
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,pp=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,mp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,gp=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,_p=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,xp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,vp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,yp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Mp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Sp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,bp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,wp=`#if defined( USE_POINTS_UV )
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
#endif`,Ap=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Tp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Ep=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Cp=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Rp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Pp=`#ifdef USE_MORPHTARGETS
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
#endif`,Ip=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Lp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#ifdef DOUBLE_SIDED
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
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Dp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Np=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Up=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Fp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Op=`#ifdef USE_NORMALMAP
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
#endif`,Bp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,zp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,kp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Vp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Gp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Hp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,Wp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Xp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,qp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Yp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,$p=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Zp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Jp=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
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
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,Kp=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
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
#endif`,jp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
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
#endif`,Qp=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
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
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
}`,tm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,em=`#ifdef USE_SKINNING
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
#endif`,nm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,im=`#ifdef USE_SKINNING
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
#endif`,sm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,rm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,om=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,am=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,lm=`#ifdef USE_TRANSMISSION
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
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,cm=`#ifdef USE_TRANSMISSION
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
#endif`,hm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,um=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,dm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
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
#endif`,fm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,pm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,mm=`uniform sampler2D t2D;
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
}`,gm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,_m=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,xm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,vm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ym=`#include <common>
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
}`,Mm=`#if DEPTH_PACKING == 3200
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
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Sm=`#define DISTANCE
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
}`,bm=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,wm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Am=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Tm=`uniform float scale;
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
}`,Em=`uniform vec3 diffuse;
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
}`,Cm=`#include <common>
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
}`,Rm=`uniform vec3 diffuse;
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
}`,Pm=`#define LAMBERT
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
}`,Im=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,Lm=`#define MATCAP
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
}`,Dm=`#define MATCAP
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
}`,Nm=`#define NORMAL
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
}`,Um=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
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
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Fm=`#define PHONG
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
}`,Om=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,Bm=`#define STANDARD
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
}`,zm=`#define STANDARD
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
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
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
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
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
}`,km=`#define TOON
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
}`,Vm=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
}`,Gm=`uniform float size;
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
}`,Hm=`uniform vec3 diffuse;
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
}`,Wm=`#include <common>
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
}`,Xm=`uniform vec3 color;
uniform float opacity;
#include <common>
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
	#include <premultiplied_alpha_fragment>
}`,qm=`uniform float rotation;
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
}`,Ym=`uniform vec3 diffuse;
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
}`,Vt={alphahash_fragment:mf,alphahash_pars_fragment:gf,alphamap_fragment:_f,alphamap_pars_fragment:xf,alphatest_fragment:vf,alphatest_pars_fragment:yf,aomap_fragment:Mf,aomap_pars_fragment:Sf,batching_pars_vertex:bf,batching_vertex:wf,begin_vertex:Af,beginnormal_vertex:Tf,bsdfs:Ef,iridescence_fragment:Cf,bumpmap_pars_fragment:Rf,clipping_planes_fragment:Pf,clipping_planes_pars_fragment:If,clipping_planes_pars_vertex:Lf,clipping_planes_vertex:Df,color_fragment:Nf,color_pars_fragment:Uf,color_pars_vertex:Ff,color_vertex:Of,common:Bf,defaultnormal_vertex:zf,displacementmap_pars_vertex:kf,displacementmap_vertex:Vf,emissivemap_fragment:Gf,emissivemap_pars_fragment:Hf,colorspace_fragment:Wf,colorspace_pars_fragment:Xf,envmap_fragment:qf,envmap_common_pars_fragment:Yf,envmap_pars_fragment:$f,envmap_pars_vertex:Zf,envmap_physical_pars_fragment:op,envmap_vertex:Jf,fog_vertex:Kf,fog_pars_vertex:jf,fog_fragment:Qf,fog_pars_fragment:tp,gradientmap_pars_fragment:ep,lightmap_pars_fragment:np,lights_lambert_fragment:ip,lights_lambert_pars_fragment:sp,lights_pars_begin:rp,lights_toon_fragment:ap,lights_toon_pars_fragment:lp,lights_phong_fragment:cp,lights_phong_pars_fragment:hp,lights_physical_fragment:up,lights_physical_pars_fragment:dp,lights_fragment_begin:fp,lights_fragment_maps:pp,lights_fragment_end:mp,lightprobes_pars_fragment:gp,logdepthbuf_fragment:_p,logdepthbuf_pars_fragment:xp,logdepthbuf_pars_vertex:vp,logdepthbuf_vertex:yp,map_fragment:Mp,map_pars_fragment:Sp,map_particle_fragment:bp,map_particle_pars_fragment:wp,metalnessmap_fragment:Ap,metalnessmap_pars_fragment:Tp,morphinstance_vertex:Ep,morphcolor_vertex:Cp,morphnormal_vertex:Rp,morphtarget_pars_vertex:Pp,morphtarget_vertex:Ip,normal_fragment_begin:Lp,normal_fragment_maps:Dp,normal_pars_fragment:Np,normal_pars_vertex:Up,normal_vertex:Fp,normalmap_pars_fragment:Op,clearcoat_normal_fragment_begin:Bp,clearcoat_normal_fragment_maps:zp,clearcoat_pars_fragment:kp,iridescence_pars_fragment:Vp,opaque_fragment:Gp,packing:Hp,premultiplied_alpha_fragment:Wp,project_vertex:Xp,dithering_fragment:qp,dithering_pars_fragment:Yp,roughnessmap_fragment:$p,roughnessmap_pars_fragment:Zp,shadowmap_pars_fragment:Jp,shadowmap_pars_vertex:Kp,shadowmap_vertex:jp,shadowmask_pars_fragment:Qp,skinbase_vertex:tm,skinning_pars_vertex:em,skinning_vertex:nm,skinnormal_vertex:im,specularmap_fragment:sm,specularmap_pars_fragment:rm,tonemapping_fragment:om,tonemapping_pars_fragment:am,transmission_fragment:lm,transmission_pars_fragment:cm,uv_pars_fragment:hm,uv_pars_vertex:um,uv_vertex:dm,worldpos_vertex:fm,background_vert:pm,background_frag:mm,backgroundCube_vert:gm,backgroundCube_frag:_m,cube_vert:xm,cube_frag:vm,depth_vert:ym,depth_frag:Mm,distance_vert:Sm,distance_frag:bm,equirect_vert:wm,equirect_frag:Am,linedashed_vert:Tm,linedashed_frag:Em,meshbasic_vert:Cm,meshbasic_frag:Rm,meshlambert_vert:Pm,meshlambert_frag:Im,meshmatcap_vert:Lm,meshmatcap_frag:Dm,meshnormal_vert:Nm,meshnormal_frag:Um,meshphong_vert:Fm,meshphong_frag:Om,meshphysical_vert:Bm,meshphysical_frag:zm,meshtoon_vert:km,meshtoon_frag:Vm,points_vert:Gm,points_frag:Hm,shadow_vert:Wm,shadow_frag:Xm,sprite_vert:qm,sprite_frag:Ym},er=class extends Ee{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Ps(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new es(5,5,5),r=new _e({name:"CubemapFromEquirect",uniforms:Ri(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:ke,blending:Ti});r.uniforms.tEquirect.value=e;let o=new ge(s,r),a=e.minFilter;return e.minFilter===Yn&&(e.minFilter=me),new ss(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},ra=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new ss(1,10,null),this._boxMesh=new ge(new es(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===qn||t.mapping===li?(this._cubemapMaterial===null&&(this._cubemapMaterial=Gh(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Vh(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Gh(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Vh(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function oa(i,t,e){return new er(i,{minFilter:Yn,generateMipmaps:t,type:We,colorSpace:Mi,depthBuffer:e})}function cs(i,t,e){return new _e({name:i,uniforms:t,vertexShader:Vt.cube_vert,fragmentShader:e,side:ke,blending:Ti,depthTest:!1,depthWrite:!1})}function Vh(i){return cs(i+"EquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function Gh(i){return cs(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var $m=256,Hh=256,Zm=512,Xl=class{constructor(t){this._cubeMapGenerator=new ra(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(na(6/r),16),$m),a=Math.min(2*o,Hh),l=2/a,c=2/o,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=oa(o,!1,!1),n.texture.minFilter=me);let p=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=Jm());let d=this._blurMaterial.uniforms;return d.envMap.value=p.texture,d.falloff.value=-.5/(h*h),d.level.value=Math.log2(p.width/a),d.sourceSize.value=a,d.radius.value=o>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===qn||t.mapping===li?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(na(s),Hh),Zm);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=oa(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function Jm(){return cs("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var gt={common:{diffuse:{value:new Ft(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ut},alphaMap:{value:null},alphaMapTransform:{value:new Ut},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ut}},envmap:{envMap:{value:null},envMapRotation:{value:new Ut},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ut}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ut}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ut},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ut},normalScale:{value:new Bt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ut},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ut}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ut}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ut}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ft(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Ft(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ut},alphaTest:{value:0},uvTransform:{value:new Ut}},sprite:{diffuse:{value:new Ft(16777215)},opacity:{value:1},center:{value:new Bt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ut},alphaMap:{value:null},alphaMapTransform:{value:new Ut},alphaTest:{value:0}}},Fn={basic:{uniforms:Ue([gt.common,gt.specularmap,gt.envmap,gt.aomap,gt.lightmap,gt.fog]),vertexShader:Vt.meshbasic_vert,fragmentShader:Vt.meshbasic_frag},lambert:{uniforms:Ue([gt.common,gt.specularmap,gt.envmap,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.fog,gt.lights,{emissive:{value:new Ft(0)},envMapIntensity:{value:1}}]),vertexShader:Vt.meshlambert_vert,fragmentShader:Vt.meshlambert_frag},phong:{uniforms:Ue([gt.common,gt.specularmap,gt.envmap,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.fog,gt.lights,{emissive:{value:new Ft(0)},specular:{value:new Ft(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Vt.meshphong_vert,fragmentShader:Vt.meshphong_frag},standard:{uniforms:Ue([gt.common,gt.envmap,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.roughnessmap,gt.metalnessmap,gt.fog,gt.lights,{emissive:{value:new Ft(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Vt.meshphysical_vert,fragmentShader:Vt.meshphysical_frag},toon:{uniforms:Ue([gt.common,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.gradientmap,gt.fog,gt.lights,{emissive:{value:new Ft(0)}}]),vertexShader:Vt.meshtoon_vert,fragmentShader:Vt.meshtoon_frag},matcap:{uniforms:Ue([gt.common,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.fog,{matcap:{value:null}}]),vertexShader:Vt.meshmatcap_vert,fragmentShader:Vt.meshmatcap_frag},points:{uniforms:Ue([gt.points,gt.fog]),vertexShader:Vt.points_vert,fragmentShader:Vt.points_frag},dashed:{uniforms:Ue([gt.common,gt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Vt.linedashed_vert,fragmentShader:Vt.linedashed_frag},depth:{uniforms:Ue([gt.common,gt.displacementmap]),vertexShader:Vt.depth_vert,fragmentShader:Vt.depth_frag},normal:{uniforms:Ue([gt.common,gt.bumpmap,gt.normalmap,gt.displacementmap,{opacity:{value:1}}]),vertexShader:Vt.meshnormal_vert,fragmentShader:Vt.meshnormal_frag},sprite:{uniforms:Ue([gt.sprite,gt.fog]),vertexShader:Vt.sprite_vert,fragmentShader:Vt.sprite_frag},background:{uniforms:{uvTransform:{value:new Ut},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Vt.background_vert,fragmentShader:Vt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ut}},vertexShader:Vt.backgroundCube_vert,fragmentShader:Vt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Vt.cube_vert,fragmentShader:Vt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Vt.equirect_vert,fragmentShader:Vt.equirect_frag},distance:{uniforms:Ue([gt.common,gt.displacementmap,{referencePosition:{value:new G},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Vt.distance_vert,fragmentShader:Vt.distance_frag},shadow:{uniforms:Ue([gt.lights,gt.fog,{color:{value:new Ft(0)},opacity:{value:1}}]),vertexShader:Vt.shadow_vert,fragmentShader:Vt.shadow_frag}};Fn.physical={uniforms:Ue([Fn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ut},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ut},clearcoatNormalScale:{value:new Bt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ut},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ut},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ut},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ut},sheen:{value:0},sheenColor:{value:new Ft(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ut},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ut},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ut},transmissionSamplerSize:{value:new Bt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ut},attenuationDistance:{value:0},attenuationColor:{value:new Ft(0)},specularColor:{value:new Ft(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ut},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ut},anisotropyVector:{value:new Bt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ut}}]),vertexShader:Vt.meshphysical_vert,fragmentShader:Vt.meshphysical_frag};var ia={r:0,b:0,g:0},Km=new Ht,cu=new Ut;cu.set(-1,0,0,0,1,0,0,0,1);function jm(i,t,e,n,s,r){let o=new Ft(0),a=s===!0?0:1,l,c,h=null,p=0,d=null,f=new WeakMap,g=null;function x(T){let b=T.isScene===!0?T.background:null;if(b&&b.isTexture){let _=b.mapping;(_===qn||_===li||_===Ws||_===Xs)&&T.backgroundBlurriness>0&&b.isPMREMTexture===!1?b=u(T):b=t.get(b)}return b}function u(T){let b=T.background,_=f.get(T);_===void 0&&(_={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){_.texture.removeEventListener("dispose",_.onTextureDispose),_.texture=null,_.renderTarget.dispose(),_.renderTarget=null}},f.set(T,_));let C=T.backgroundBlurriness;if(_.texture!==b||_.version!==b.pmremVersion||_.blurriness!==C){let P=b.image;if(!(P&&(b.isCubeTexture===!0?P.length===6&&P.includes(void 0)===!1:P.height>0)))return null;g===null&&(g=new Xl(i)),_.renderTarget=g.fromTexture(b,C,_.renderTarget),_.texture!==b&&(_.texture!==null&&_.texture.removeEventListener("dispose",_.onTextureDispose),b.addEventListener("dispose",_.onTextureDispose),_.texture=b),_.version=b.pmremVersion,_.blurriness=C}return _.renderTarget.texture}function m(T){let b=!1,_=x(T);_===null?v(o,a):_&&_.isColor&&(v(_,1),b=!0);let C=i.xr.getEnvironmentBlendMode();C==="additive"?e.buffers.color.setClear(0,0,0,1,r):C==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||b)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function S(T,b){let _=x(b);_&&_.isCubeTexture?(c===void 0&&(c=new ge(new es(1,1,1),new _e({name:"BackgroundCubeMaterial",uniforms:Ri(Fn.backgroundCube.uniforms),vertexShader:Fn.backgroundCube.vertexShader,fragmentShader:Fn.backgroundCube.fragmentShader,side:ke,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(C,P,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=_,c.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Km.makeRotationFromEuler(b.backgroundRotation)).transpose(),_.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(cu),c.material.toneMapped=qt.getTransfer(_.colorSpace)!==Kt,(h!==_||p!==_.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,h=_,p=_.version,d=i.toneMapping),c.layers.enableAll(),T.unshift(c,c.geometry,c.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new ge(new Xn(2,2),new _e({name:"BackgroundMaterial",uniforms:Ri(Fn.background.uniforms),vertexShader:Fn.background.vertexShader,fragmentShader:Fn.background.fragmentShader,side:Dn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.toneMapped=qt.getTransfer(_.colorSpace)!==Kt,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(h!==_||p!==_.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,h=_,p=_.version,d=i.toneMapping),l.layers.enableAll(),T.unshift(l,l.geometry,l.material,0,0,null))}function v(T,b){T.getRGB(ia,Nl(i)),e.buffers.color.setClear(ia.r,ia.g,ia.b,b,r)}function y(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),f=new WeakMap,g!==null&&(g.dispose(),g=null)}return{getClearColor:function(){return o},setClearColor:function(T,b=1){o.set(T),a=b,v(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(T){a=T,v(o,a)},render:m,addToRenderList:S,dispose:y}}function Qm(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,o=!1;function a(M,L,E,D,U){let B=!1,O=p(M,D,E,L);r!==O&&(r=O,c(r.object)),B=f(M,D,E,U),B&&g(M,D,E,U),U!==null&&t.update(U,i.ELEMENT_ARRAY_BUFFER),(B||o)&&(o=!1,y(M,L,E,D),U!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(U).buffer))}function l(){return i.createVertexArray()}function c(M){return i.bindVertexArray(M)}function h(M){return i.deleteVertexArray(M)}function p(M,L,E,D){let U=D.wireframe===!0,B=n[L.id];B===void 0&&(B={},n[L.id]=B);let O=M.isInstancedMesh===!0?M.id:0,z=B[O];z===void 0&&(z={},B[O]=z);let V=z[E.id];V===void 0&&(V={},z[E.id]=V);let q=V[U];return q===void 0&&(q=d(l()),V[U]=q),q}function d(M){let L=[],E=[],D=[];for(let U=0;U<e;U++)L[U]=0,E[U]=0,D[U]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:E,attributeDivisors:D,object:M,attributes:{},index:null}}function f(M,L,E,D){let U=r.attributes,B=L.attributes,O=0,z=E.getAttributes();for(let V in z)if(z[V].location>=0){let J=U[V],it=B[V];if(it===void 0&&(V==="instanceMatrix"&&M.instanceMatrix&&(it=M.instanceMatrix),V==="instanceColor"&&M.instanceColor&&(it=M.instanceColor)),J===void 0||J.attribute!==it||it&&J.data!==it.data)return!0;O++}return r.attributesNum!==O||r.index!==D}function g(M,L,E,D){let U={},B=L.attributes,O=0,z=E.getAttributes();for(let V in z)if(z[V].location>=0){let J=B[V];J===void 0&&(V==="instanceMatrix"&&M.instanceMatrix&&(J=M.instanceMatrix),V==="instanceColor"&&M.instanceColor&&(J=M.instanceColor));let it={};it.attribute=J,J&&J.data&&(it.data=J.data),U[V]=it,O++}r.attributes=U,r.attributesNum=O,r.index=D}function x(){let M=r.newAttributes;for(let L=0,E=M.length;L<E;L++)M[L]=0}function u(M){m(M,0)}function m(M,L){let E=r.newAttributes,D=r.enabledAttributes,U=r.attributeDivisors;E[M]=1,D[M]===0&&(i.enableVertexAttribArray(M),D[M]=1),U[M]!==L&&(i.vertexAttribDivisor(M,L),U[M]=L)}function S(){let M=r.newAttributes,L=r.enabledAttributes;for(let E=0,D=L.length;E<D;E++)L[E]!==M[E]&&(i.disableVertexAttribArray(E),L[E]=0)}function v(M,L,E,D,U,B,O){O===!0?i.vertexAttribIPointer(M,L,E,U,B):i.vertexAttribPointer(M,L,E,D,U,B)}function y(M,L,E,D){x();let U=D.attributes,B=E.getAttributes(),O=L.defaultAttributeValues;for(let z in B){let V=B[z];if(V.location>=0){let q=U[z];if(q===void 0&&(z==="instanceMatrix"&&M.instanceMatrix&&(q=M.instanceMatrix),z==="instanceColor"&&M.instanceColor&&(q=M.instanceColor)),q!==void 0){let J=q.normalized,it=q.itemSize,wt=t.get(q);if(wt===void 0)continue;let Y=wt.buffer,ot=wt.type,_t=wt.bytesPerElement,At=ot===i.INT||ot===i.UNSIGNED_INT||q.gpuType===vo;if(q.isInterleavedBufferAttribute){let rt=q.data,Rt=rt.isInterleavedBuffer===!0?rt.stride:rt.itemSize,he=q.offset;if(rt.isInstancedInterleavedBuffer||rt.isInstancedBufferAttribute){for(let Et=0;Et<V.locationSize;Et++)m(V.location+Et,rt.meshPerAttribute);M.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=rt.meshPerAttribute*rt.count)}else for(let Et=0;Et<V.locationSize;Et++)u(V.location+Et);i.bindBuffer(i.ARRAY_BUFFER,Y);for(let Et=0;Et<V.locationSize;Et++)v(V.location+Et,it/V.locationSize,ot,J,Rt*_t,(he+it/V.locationSize*Et)*_t,At)}else{if(q.isInstancedBufferAttribute){for(let rt=0;rt<V.locationSize;rt++)m(V.location+rt,q.meshPerAttribute);M.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=q.meshPerAttribute*q.count)}else for(let rt=0;rt<V.locationSize;rt++)u(V.location+rt);i.bindBuffer(i.ARRAY_BUFFER,Y);for(let rt=0;rt<V.locationSize;rt++)v(V.location+rt,it/V.locationSize,ot,J,it*_t,it/V.locationSize*rt*_t,At)}}else if(O!==void 0){let J=O[z];if(J!==void 0)switch(J.length){case 2:i.vertexAttrib2fv(V.location,J);break;case 3:i.vertexAttrib3fv(V.location,J);break;case 4:i.vertexAttrib4fv(V.location,J);break;default:i.vertexAttrib1fv(V.location,J)}}}}S()}function T(){P();for(let M in n){let L=n[M];for(let E in L){let D=L[E];for(let U in D){let B=D[U];for(let O in B)h(B[O].object),delete B[O];delete D[U]}}delete n[M]}}function b(M){if(n[M.id]===void 0)return;let L=n[M.id];for(let E in L){let D=L[E];for(let U in D){let B=D[U];for(let O in B)h(B[O].object),delete B[O];delete D[U]}}delete n[M.id]}function _(M){for(let L in n){let E=n[L];for(let D in E){let U=E[D];if(U[M.id]===void 0)continue;let B=U[M.id];for(let O in B)h(B[O].object),delete B[O];delete U[M.id]}}}function C(M){for(let L in n){let E=n[L],D=M.isInstancedMesh===!0?M.id:0,U=E[D];if(U!==void 0){for(let B in U){let O=U[B];for(let z in O)h(O[z].object),delete O[z];delete U[B]}delete E[D],Object.keys(E).length===0&&delete n[L]}}}function P(){R(),o=!0,r!==s&&(r=s,c(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:P,resetDefaultState:R,dispose:T,releaseStatesOfGeometry:b,releaseStatesOfObject:C,releaseStatesOfProgram:_,initAttributes:x,enableAttribute:u,disableUnusedAttributes:S}}function t0(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function o(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function a(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let d=0;for(let f=0;f<h;f++)d+=c[f];e.update(d,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function e0(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let _=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(_){return!(_!==Sn&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(_){let C=_===We&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(_!==Ne&&_!==dn&&!C&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(_){if(_==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(Nt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let p=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=e.logarithmicDepthBuffer===!0&&p===!1;e.reversedDepthBuffer===!0&&p===!1&&Nt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&p===!0&&Nt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),u=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),S=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),v=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),T=i.getParameter(i.MAX_SAMPLES),b=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:p,maxTextures:f,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:u,maxAttributes:m,maxVertexUniforms:S,maxVaryings:v,maxFragmentUniforms:y,maxSamples:T,samples:b}}function n0(i){let t=this,e=null,n=0,s=!1,r=!1,o=new yn,a=new Ut,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(p,d){let f=p.length!==0||d||n!==0||s;return s=d,n=p.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(p,d){e=h(p,d,0)},this.setState=function(p,d,f){let g=p.clippingPlanes,x=p.clipIntersection,u=p.clipShadows,m=i.get(p);if(!s||g===null||g.length===0||r&&!u)r?h(null):c();else{let S=r?0:n,v=S*4,y=m.clippingState||null;l.value=y,y=h(g,d,v,f);for(let T=0;T!==v;++T)y[T]=e[T];m.clippingState=y,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=S}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(p,d,f,g){let x=p!==null?p.length:0,u=null;if(x!==0){if(u=l.value,g!==!0||u===null){let m=f+x*4,S=d.matrixWorldInverse;a.getNormalMatrix(S),(u===null||u.length<m)&&(u=new Float32Array(m));for(let v=0,y=f;v!==x;++v,y+=4)o.copy(p[v]).applyMatrix4(S,a),o.normal.toArray(u,y),u[y+3]=o.constant}l.value=u,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,u}}var Wh=256,i0=3,s0=20,hu=256,uu=16,r0=3,o0=new G,a0=new Ft,ls=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new ra(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=o0}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let p=l.autoClear,d=l.autoClearColor,f=l.autoClearDepth,g=l.autoClearStencil,x=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(t.background=l.getClearColor(a0));let u=new ss(n,s,h);return u.position.copy(a),u.update(l,t),l.autoClear=p,l.autoClearColor=d,l.autoClearDepth=f,l.autoClearStencil=g,t.background=x,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Wh,na(t))}_fromTexture(t,e){t.mapping===qn||t.mapping===li?this._setSize(t.image.length===0?Wh:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=oa(t,!1,!1),n=Math.log2(t)-i0;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=oa(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=l0(),this._integrationMaterial=c0());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/uu);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-r0)r.roughness.value=a,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let l=a>0?Math.log2(e)+.5*Math.log2(6/(hu*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=h0());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function l0(){return cs("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${hu}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function c0(){return cs("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:uu}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function h0(){return cs("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${s0}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function u0(i){let t=new WeakMap,e=new WeakMap,n=null;function s(d,f=!1){return d==null?null:f?o(d):r(d)}function r(d){if(d&&d.isTexture){let f=d.mapping;if(f===Ws||f===Xs)if(t.has(d)){let g=t.get(d).texture;return a(g,d.mapping)}else{let g=d.image;if(g&&g.height>0){let x=new er(g.height);return x.fromEquirectangularTexture(i,d),t.set(d,x),d.addEventListener("dispose",c),a(x.texture,d.mapping)}else return null}}return d}function o(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,g=f===Ws||f===Xs,x=f===qn||f===li;if(g||x){let u=e.get(d),m=u!==void 0?u.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==m)return n===null&&(n=new ls(i)),u=g?n.fromEquirectangular(d,u):n.fromCubemap(d,u),u.texture.pmremVersion=d.pmremVersion,e.set(d,u),u.texture;if(u!==void 0)return u.texture;{let S=d.image;return g&&S&&S.height>0||x&&S&&l(S)?(n===null&&(n=new ls(i)),u=g?n.fromEquirectangular(d):n.fromCubemap(d),u.texture.pmremVersion=d.pmremVersion,e.set(d,u),d.addEventListener("dispose",h),u.texture):null}}}return d}function a(d,f){return f===Ws?d.mapping=qn:f===Xs&&(d.mapping=li),d}function l(d){let f=0,g=6;for(let x=0;x<g;x++)d[x]!==void 0&&f++;return f===g}function c(d){let f=d.target;f.removeEventListener("dispose",c);let g=t.get(f);g!==void 0&&(t.delete(f),g.dispose())}function h(d){let f=d.target;f.removeEventListener("dispose",h);let g=e.get(f);g!==void 0&&(e.delete(f),g.dispose())}function p(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:p}}function d0(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Rn("WebGLRenderer: "+n+" extension not supported."),s}}}function f0(i,t,e,n){let s={},r=new WeakMap,o=new FinalizationRegistry(g=>delete s[g]);function a(g){l(g.target)}function l(g){g.index!==null&&t.remove(g.index);for(let u in g.attributes)t.remove(g.attributes[u]);g.removeEventListener("dispose",a),delete s[g.id],o.unregister(g);let x=r.get(g);x&&(t.remove(x),r.delete(g)),n.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,e.memory.geometries--}function c(g,x){return s[x.id]!==void 0||(x.addEventListener("dispose",a),s[x.id]=new WeakRef(x),o.register(x,x.id,x),e.memory.geometries++),x}function h(g){let x=g.attributes;for(let u in x)t.update(x[u],i.ARRAY_BUFFER)}function p(g){let x=g.index,u=g.attributes.position,m=0;if(u===void 0)return;let S=x!==null?x.count:u.count-1,v=u.count>=65535?Cs:Es,y=new v(Math.ceil(S/3)*6,1),T=y.array;if(x!==null){let _=x.array;m=x.version;for(let C=0,P=0;C<S;C+=3){let R=_[C+0],M=_[C+1],L=_[C+2];T[P++]=R,T[P++]=M,T[P++]=M,T[P++]=L,T[P++]=L,T[P++]=R}}else{m=u.version;for(let _=0,C=0;_<S;_+=3){let P=_+0,R=_+1,M=_+2;T[C++]=P,T[C++]=R,T[C++]=R,T[C++]=M,T[C++]=M,T[C++]=P}}y.version=m;let b=r.get(g);b&&t.remove(b),r.set(g,y)}function d(g){let x=r.get(g);if(x){let u=g.index;u!==null&&x.version<u.version&&p(g)}else p(g);return r.get(g)}function f(){for(let g in s){let x=s[g].deref();x!==void 0&&l(x)}}return{get:c,update:h,getWireframeAttribute:d,dispose:f}}function p0(i,t,e){let n;function s(p){n=p}let r,o;function a(p){r=p.type,o=p.bytesPerElement}function l(p,d){i.drawElements(n,d,r,p*o),e.update(d,n,1)}function c(p,d,f){f!==0&&(i.drawElementsInstanced(n,d,r,p*o,f),e.update(d,n,f))}function h(p,d,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,p,0,f);let x=0;for(let u=0;u<f;u++)x+=d[u];e.update(x,n,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function m0(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:Ct("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function g0(i,t,e){let n=new WeakMap,s=new Qt;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,p=h!==void 0?h.length:0,d=n.get(a);if(d===void 0||d.count!==p){let P=function(){_.dispose(),n.delete(a),a.removeEventListener("dispose",P)};d!==void 0&&d.texture.dispose();let f=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,u=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],S=a.morphAttributes.color||[],v=0;f===!0&&(v=1),g===!0&&(v=2),x===!0&&(v=3);let y=a.attributes.position.count*v,T=1;y>t.maxTextureSize&&(T=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let b=new Float32Array(y*T*4*p),_=new As(b,y,T,p);_.type=dn,_.needsUpdate=!0;let C=v*4;for(let R=0;R<p;R++){let M=u[R],L=m[R],E=S[R],D=y*T*4*R;for(let U=0;U<M.count;U++){let B=U*C;f===!0&&(s.fromBufferAttribute(M,U),b[D+B+0]=s.x,b[D+B+1]=s.y,b[D+B+2]=s.z,b[D+B+3]=0),g===!0&&(s.fromBufferAttribute(L,U),b[D+B+4]=s.x,b[D+B+5]=s.y,b[D+B+6]=s.z,b[D+B+7]=0),x===!0&&(s.fromBufferAttribute(E,U),b[D+B+8]=s.x,b[D+B+9]=s.y,b[D+B+10]=s.z,b[D+B+11]=E.itemSize===4?s.w:1)}}d={count:p,texture:_,size:new Bt(y,T)},n.set(a,d),a.addEventListener("dispose",P)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let f=0;for(let x=0;x<c.length;x++)f+=c[x];let g=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function _0(i,t,e,n,s){let r=new WeakMap;function o(c){let h=s.render.frame,p=c.geometry,d=t.get(c,p);if(r.get(d)!==h&&(t.update(d),r.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return d}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:o,dispose:a}}var x0={[dl]:"LINEAR_TONE_MAPPING",[fl]:"REINHARD_TONE_MAPPING",[pl]:"CINEON_TONE_MAPPING",[ml]:"ACES_FILMIC_TONE_MAPPING",[_l]:"AGX_TONE_MAPPING",[xl]:"NEUTRAL_TONE_MAPPING",[gl]:"CUSTOM_TONE_MAPPING"};function v0(i,t,e,n,s,r){let o=new Ee(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new Ge;h.setAttribute("position",new hn([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new hn([0,2,0,0,2,0],2));let p=new eo({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),d=new ge(h,p),f=new wi(-1,1,1,-1,0,1),g=null,x=null,u=!1,m,S=null,v=[],y=!1,T=performance.now();this.setSize=function(b,_){o.setSize(b,_),a!==null&&a.setSize(b,_),l!==null&&l.setSize(b,_);for(let C=0;C<v.length;C++){let P=v[C];P.setSize&&P.setSize(b,_)}},this.setEffects=function(b){v=b,y=v.length>0&&v[0].isRenderPass===!0;let _=o.width,C=o.height;v.length>0&&a===null&&(a=new Ee(_,C,{type:We,depthBuffer:!1,stencilBuffer:!1}),l=new Ee(_,C,{type:We,depthBuffer:!1,stencilBuffer:!1}));let P=s===!0&&v.some(R=>R.needsDepthTexture===!0);P!==(o.depthTexture!==null)&&(P===!0&&c===null&&(c=new Mn(_,C),r===!0&&(c.format=Nn,c.type=Ci)),o.dispose(),o.depthTexture=P?c:null,o.resolveDepthBuffer=P,o.storeMultisampledDepthBuffer=P);for(let R=0;R<v.length;R++){let M=v[R];M.setSize&&M.setSize(_,C),P&&M.needsDepthTexture===!0&&M.setDepthTexture&&M.setDepthTexture(c)}},this.begin=function(b,_){if(u||b.toneMapping===un&&v.length===0)return!1;if(S=_,_!==null){let C=_.width,P=_.height;(o.width!==C||o.height!==P)&&this.setSize(C,P)}return y===!1&&b.setRenderTarget(o),m=b.toneMapping,b.toneMapping=un,!0},this.hasRenderPass=function(){return y},this.end=function(b){b.toneMapping=m,u=!0;let _=performance.now(),C=(_-T)/1e3;T=_;let P=o,R=a;for(let M=0;M<v.length;M++){let L=v[M];L.enabled!==!1&&(L.render(b,R,P,C),L.needsSwap!==!1&&(P=R,R=R===a?l:a))}if(g!==b.outputColorSpace||x!==b.toneMapping){g=b.outputColorSpace,x=b.toneMapping,p.defines={},qt.getTransfer(g)===Kt&&(p.defines.SRGB_TRANSFER="");let M=x0[x];M&&(p.defines[M]=""),p.needsUpdate=!0}p.uniforms.tDiffuse.value=P.texture,b.setRenderTarget(S),b.render(d,f),S=null,u=!1},this.isCompositing=function(){return u},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),p.dispose()}}var du=new ze,fu=new Mn(1,1),pu=new Ls(1),mu=new As,gu=new jr,_u=new Ps,Xh=[],qh=[],Yh=new Float32Array(16),$h=new Float32Array(9),Zh=new Float32Array(4);function hs(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Xh[s];if(r===void 0&&(r=new Float32Array(s),Xh[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function we(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Ae(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function la(i,t){let e=qh[t];e===void 0&&(e=new Int32Array(t),qh[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function y0(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function M0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(we(e,t))return;i.uniform2fv(this.addr,t),Ae(e,t)}}function S0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(we(e,t))return;i.uniform3fv(this.addr,t),Ae(e,t)}}function b0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(we(e,t))return;i.uniform4fv(this.addr,t),Ae(e,t)}}function w0(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(we(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Ae(e,t)}else{if(we(e,n))return;Zh.set(n),i.uniformMatrix2fv(this.addr,!1,Zh),Ae(e,n)}}function A0(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(we(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Ae(e,t)}else{if(we(e,n))return;$h.set(n),i.uniformMatrix3fv(this.addr,!1,$h),Ae(e,n)}}function T0(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(we(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Ae(e,t)}else{if(we(e,n))return;Yh.set(n),i.uniformMatrix4fv(this.addr,!1,Yh),Ae(e,n)}}function E0(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function C0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(we(e,t))return;i.uniform2iv(this.addr,t),Ae(e,t)}}function R0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(we(e,t))return;i.uniform3iv(this.addr,t),Ae(e,t)}}function P0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(we(e,t))return;i.uniform4iv(this.addr,t),Ae(e,t)}}function I0(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function L0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(we(e,t))return;i.uniform2uiv(this.addr,t),Ae(e,t)}}function D0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(we(e,t))return;i.uniform3uiv(this.addr,t),Ae(e,t)}}function N0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(we(e,t))return;i.uniform4uiv(this.addr,t),Ae(e,t)}}function ca(i){return i.version===0&&(i.compareFunction=Pl,i.needsUpdate=!0),i}function U0(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=ca(fu):r=du,e.setTexture2D(t||r,s)}function F0(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||gu,s)}function O0(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=ca(pu):r=_u,e.setTextureCube(t||r,s)}function B0(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||mu,s)}function z0(i){switch(i){case 5126:return y0;case 35664:return M0;case 35665:return S0;case 35666:return b0;case 35674:return w0;case 35675:return A0;case 35676:return T0;case 5124:case 35670:return E0;case 35667:case 35671:return C0;case 35668:case 35672:return R0;case 35669:case 35673:return P0;case 5125:return I0;case 36294:return L0;case 36295:return D0;case 36296:return N0;case 35678:case 36198:case 36298:case 36306:case 35682:return U0;case 35679:case 36299:case 36307:return F0;case 35680:case 36300:case 36308:case 36293:return O0;case 36289:case 36303:case 36311:case 36292:return B0}}function k0(i,t){i.uniform1fv(this.addr,t)}function V0(i,t){let e=hs(t,this.size,2);i.uniform2fv(this.addr,e)}function G0(i,t){let e=hs(t,this.size,3);i.uniform3fv(this.addr,e)}function H0(i,t){let e=hs(t,this.size,4);i.uniform4fv(this.addr,e)}function W0(i,t){let e=hs(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function X0(i,t){let e=hs(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function q0(i,t){let e=hs(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Y0(i,t){i.uniform1iv(this.addr,t)}function $0(i,t){i.uniform2iv(this.addr,t)}function Z0(i,t){i.uniform3iv(this.addr,t)}function J0(i,t){i.uniform4iv(this.addr,t)}function K0(i,t){i.uniform1uiv(this.addr,t)}function j0(i,t){i.uniform2uiv(this.addr,t)}function Q0(i,t){i.uniform3uiv(this.addr,t)}function tg(i,t){i.uniform4uiv(this.addr,t)}function eg(i,t,e){let n=this.cache,s=t.length,r=la(e,s);we(n,r)||(i.uniform1iv(this.addr,r),Ae(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=ca(fu):o=du;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function ng(i,t,e){let n=this.cache,s=t.length,r=la(e,s);we(n,r)||(i.uniform1iv(this.addr,r),Ae(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||gu,r[o])}function ig(i,t,e){let n=this.cache,s=t.length,r=la(e,s);we(n,r)||(i.uniform1iv(this.addr,r),Ae(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=ca(pu):o=_u;for(let a=0;a!==s;++a)e.setTextureCube(t[a]||o,r[a])}function sg(i,t,e){let n=this.cache,s=t.length,r=la(e,s);we(n,r)||(i.uniform1iv(this.addr,r),Ae(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||mu,r[o])}function rg(i){switch(i){case 5126:return k0;case 35664:return V0;case 35665:return G0;case 35666:return H0;case 35674:return W0;case 35675:return X0;case 35676:return q0;case 5124:case 35670:return Y0;case 35667:case 35671:return $0;case 35668:case 35672:return Z0;case 35669:case 35673:return J0;case 5125:return K0;case 36294:return j0;case 36295:return Q0;case 36296:return tg;case 35678:case 36198:case 36298:case 36306:case 35682:return eg;case 35679:case 36299:case 36307:return ng;case 35680:case 36300:case 36308:case 36293:return ig;case 36289:case 36303:case 36311:case 36292:return sg}}var ql=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=z0(e.type)}},Yl=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=rg(e.type)}},$l=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},Hl=/(\w+)(\])?(\[|\.)?/g;function Jh(i,t){i.seq.push(t),i.map[t.id]=t}function og(i,t,e){let n=i.name,s=n.length;for(Hl.lastIndex=0;;){let r=Hl.exec(n),o=Hl.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Jh(e,c===void 0?new ql(a,i,t):new Yl(a,i,t));break}else{let p=e.map[a];p===void 0&&(p=new $l(a),Jh(e,p)),e=p}}}var as=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);og(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function Kh(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var ag=37297,lg=0;function cg(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var jh=new Ut;function hg(i){qt._getMatrix(jh,qt.workingColorSpace,i);let t=`mat3( ${jh.elements.map(e=>e.toFixed(4))} )`;switch(qt.getTransfer(i)){case bs:return[t,"LinearTransferOETF"];case Kt:return[t,"sRGBTransferOETF"];default:return Nt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Qh(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+cg(i.getShaderSource(t),a)}else return r}function ug(i,t){let e=hg(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var dg={[dl]:"Linear",[fl]:"Reinhard",[pl]:"Cineon",[ml]:"ACESFilmic",[_l]:"AgX",[xl]:"Neutral",[gl]:"Custom"};function fg(i,t){let e=dg[t];return e===void 0?(Nt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var sa=new G;function pg(){qt.getLuminanceCoefficients(sa);let i=sa.x.toFixed(4),t=sa.y.toFixed(4),e=sa.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function mg(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(tr).join(`
`)}function gg(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function _g(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function tr(i){return i!==""}function tu(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function eu(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var xg=/^[ \t]*#include +<([\w\d./]+)>/gm;function Zl(i){return i.replace(xg,vg)}function vg(i,t){let e=Vt[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Zl(e)}var yg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function nu(i){return i.replace(yg,Mg)}function Mg(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function iu(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var Sg={[Ai]:"SHADOWMAP_TYPE_PCF",[rs]:"SHADOWMAP_TYPE_VSM"};function bg(i){return Sg[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var wg={[li]:"ENVMAP_MODE_REFRACTION"};function Ag(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":wg[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Tg={[ul]:"ENVMAP_BLENDING_MULTIPLY",[_h]:"ENVMAP_BLENDING_MIX",[xh]:"ENVMAP_BLENDING_ADD"};function Eg(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Tg[i.combine]||"ENVMAP_BLENDING_NONE"}function Cg(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=bg(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Ag(e),p=Eg(e),d=mg(e),f=gg(r),g=s.createProgram(),x,u,m=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(tr).join(`
`),x.length>0&&(x+=`
`),u=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(tr).join(`
`),u.length>0&&(u+=`
`)):(x=[iu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(tr).join(`
`),u=[iu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+p:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==un?"#define TONE_MAPPING":"",e.toneMapping!==un?Vt.tonemapping_pars_fragment:"",e.toneMapping!==un?fg("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Vt.colorspace_pars_fragment,ug("linearToOutputTexel",e.outputColorSpace),pg(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(tr).join(`
`)),o=Zl(o),o=tu(o,e),o=eu(o,e),a=Zl(a),a=tu(a,e),a=eu(a,e),o=nu(o),a=nu(a),e.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,x=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,u=["#define varying in",e.glslVersion===Il?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Il?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+u);let S=m+x+o,v=m+u+a,y=Kh(s,s.VERTEX_SHADER,S),T=Kh(s,s.FRAGMENT_SHADER,v);s.attachShader(g,y),s.attachShader(g,T),e.index0AttributeName!==void 0?s.bindAttribLocation(g,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function b(R){if(i.debug.checkShaderErrors){let M=s.getProgramInfoLog(g)||"",L=s.getShaderInfoLog(y)||"",E=s.getShaderInfoLog(T)||"",D=M.trim(),U=L.trim(),B=E.trim(),O=!0,z=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(O=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,y,T);else{let V=Qh(s,y,"vertex"),q=Qh(s,T,"fragment");Ct("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+D+`
`+V+`
`+q)}else D!==""?Nt("WebGLProgram: Program Info Log:",D):(U===""||B==="")&&(z=!1);z&&(R.diagnostics={runnable:O,programLog:D,vertexShader:{log:U,prefix:x},fragmentShader:{log:B,prefix:u}})}s.deleteShader(y),s.deleteShader(T),_=new as(s,g),C=_g(s,g)}let _;this.getUniforms=function(){return _===void 0&&b(this),_};let C;this.getAttributes=function(){return C===void 0&&b(this),C};let P=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=s.getProgramParameter(g,ag)),P},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=lg++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=y,this.fragmentShader=T,this}var Rg=0,Jl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Kl(t),e.set(t,n)),n}},Kl=class{constructor(t){this.id=Rg++,this.code=t,this.usedTimes=0}};function Pg(i){return i===ci||i===Js||i===Ks}function Ig(i,t,e,n,s,r){let o=new Ki,a=new Jl,l=new Set,c=[],h=new Map,p=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(_){return l.add(_),_===0?"uv":`uv${_}`}function g(_,C,P,R,M,L){let E=R.fog,D=M.geometry,U=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?R.environment:null,B=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,O=t.get(_.envMap||U,B),z=d[_.type],V=n.precision;_.precision!==null&&(V=n.getMaxPrecision(_.precision),V!==_.precision&&Nt("WebGLProgram.getParameters:",_.precision,"not supported, using",V,"instead."));let q=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,J=q!==void 0?q.length:0,it=0;D.morphAttributes.position!==void 0&&(it=1),D.morphAttributes.normal!==void 0&&(it=2),D.morphAttributes.color!==void 0&&(it=3);let wt,Y,ot,_t;if(z){let mt=Fn[z];wt=mt.vertexShader,Y=mt.fragmentShader}else{wt=_.vertexShader,Y=_.fragmentShader;let mt=a.getVertexShaderStage(_),kt=a.getFragmentShaderStage(_);a.update(_,mt,kt),ot=mt.id,_t=kt.id}let At=i.getRenderTarget(),rt=i.state.buffers.depth.getReversed(),Rt=M.isInstancedMesh===!0,he=M.isBatchedMesh===!0,Et=!!_.map,Zt=!!_.matcap,ee=!!O,Gt=ee&&O.isPMREMTexture===!0,ve=!!_.aoMap,de=!!_.lightMap,sn=!!_.bumpMap&&_.wireframe===!1,ae=!!_.normalMap,fn=!!_.displacementMap,Ce=!!_.emissiveMap,Ye=!!_.metalnessMap,rn=!!_.roughnessMap,on=_.anisotropy>0,k=_.clearcoat>0,an=_.diffuseRoughness>0,le=_.dispersion>0,ce=_.retroreflectivity>0,ct=_.iridescence>0,Se=_.sheen>0,Pt=_.transmission>0,Ot=on&&!!_.anisotropyMap,I=k&&!!_.clearcoatMap,w=k&&!!_.clearcoatNormalMap,H=k&&!!_.clearcoatRoughnessMap,tt=an&&!!_.diffuseRoughnessMap,Q=ct&&!!_.iridescenceMap,at=ct&&!!_.iridescenceThicknessMap,ht=Se&&!!_.sheenColorMap,K=Se&&!!_.sheenRoughnessMap,j=!!_.specularMap,lt=!!_.specularColorMap,vt=!!_.specularIntensityMap,N=Pt&&!!_.transmissionMap,Z=Pt&&!!_.thicknessMap,et=!!_.gradientMap,st=!!_.alphaMap,ft=_.alphaTest>0,pt=!!_.alphaHash,It=!!_.extensions,nt=un;_.toneMapped&&(At===null||At.isXRRenderTarget===!0)&&(nt=i.toneMapping);let zt=Gt?O.isCompressedCubeTexture?O.image[0].mipmaps:O.mipmaps:null,bt={shaderID:z,shaderType:_.type,shaderName:_.name,vertexShader:wt,fragmentShader:Y,defines:_.defines,customVertexShaderID:ot,customFragmentShaderID:_t,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:V,batching:he,batchingColor:he&&M._colorsTexture!==null,instancing:Rt,instancingColor:Rt&&M.instanceColor!==null,instancingMorph:Rt&&M.morphTexture!==null,outputColorSpace:At===null?i.outputColorSpace:At.isXRRenderTarget===!0?At.texture.colorSpace:qt.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:Et,matcap:Zt,envMap:ee,envMapMode:ee&&O.mapping,envMapPMREM:Gt,envMapMaxLod:Gt?zt.length-1:null,envMapSize:Gt?zt[0].width:null,aoMap:ve,lightMap:de,bumpMap:sn,normalMap:ae,displacementMap:fn,emissiveMap:Ce,normalMapObjectSpace:ae&&_.normalMapType===Mh,normalMapTangentSpace:ae&&_.normalMapType===ea,packedNormalMap:ae&&_.normalMapType===ea&&Pg(_.normalMap.format),metalnessMap:Ye,roughnessMap:rn,anisotropy:on,anisotropyMap:Ot,clearcoat:k,clearcoatMap:I,clearcoatNormalMap:w,clearcoatRoughnessMap:H,diffuseRoughness:an,diffuseRoughnessMap:tt,dispersion:le,retroreflection:ce,iridescence:ct,iridescenceMap:Q,iridescenceThicknessMap:at,sheen:Se,sheenColorMap:ht,sheenRoughnessMap:K,specularMap:j,specularColorMap:lt,specularIntensityMap:vt,transmission:Pt,transmissionMap:N,thicknessMap:Z,gradientMap:et,opaque:_.transparent===!1&&_.blending===ai&&_.alphaToCoverage===!1,alphaMap:st,alphaTest:ft,alphaHash:pt,combine:_.combine,mapUv:Et&&f(_.map.channel),aoMapUv:ve&&f(_.aoMap.channel),lightMapUv:de&&f(_.lightMap.channel),bumpMapUv:sn&&f(_.bumpMap.channel),normalMapUv:ae&&f(_.normalMap.channel),displacementMapUv:fn&&f(_.displacementMap.channel),emissiveMapUv:Ce&&f(_.emissiveMap.channel),metalnessMapUv:Ye&&f(_.metalnessMap.channel),roughnessMapUv:rn&&f(_.roughnessMap.channel),anisotropyMapUv:Ot&&f(_.anisotropyMap.channel),clearcoatMapUv:I&&f(_.clearcoatMap.channel),clearcoatNormalMapUv:w&&f(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:H&&f(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:tt&&f(_.diffuseRoughnessMap.channel),iridescenceMapUv:Q&&f(_.iridescenceMap.channel),iridescenceThicknessMapUv:at&&f(_.iridescenceThicknessMap.channel),sheenColorMapUv:ht&&f(_.sheenColorMap.channel),sheenRoughnessMapUv:K&&f(_.sheenRoughnessMap.channel),specularMapUv:j&&f(_.specularMap.channel),specularColorMapUv:lt&&f(_.specularColorMap.channel),specularIntensityMapUv:vt&&f(_.specularIntensityMap.channel),transmissionMapUv:N&&f(_.transmissionMap.channel),thicknessMapUv:Z&&f(_.thicknessMap.channel),alphaMapUv:st&&f(_.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&(ae||on),vertexNormals:!!D.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,pointsUvs:M.isPoints===!0&&!!D.attributes.uv&&(Et||st),fog:!!E,useFog:_.fog===!0,fogExp2:!!E&&E.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||D.attributes.normal===void 0&&ae===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:p,reversedDepthBuffer:rt,skinning:M.isSkinnedMesh===!0,hasPositionAttribute:D.attributes.position!==void 0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:J,morphTextureStride:it,numSunLights:C.sun.length,numDirLights:C.directional.length,numPointLights:C.point.length,numSpotLights:C.spot.length,numSpotLightMaps:C.spotLightMap.length,numRectAreaLights:C.rectArea.length,numHemiLights:C.hemi.length,numSunLightShadows:C.sunShadowMap.length,numDirLightShadows:C.directionalShadowMap.length,numPointLightShadows:C.pointShadowMap.length,numSpotLightShadows:C.spotShadowMap.length,numSpotLightShadowsWithMaps:C.numSpotLightShadowsWithMaps,numLightProbeGrids:L.filter(mt=>mt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&P.length>0,shadowMapType:i.shadowMap.type,toneMapping:nt,decodeVideoTexture:Et&&_.map.isVideoTexture===!0&&qt.getTransfer(_.map.colorSpace)===Kt,decodeVideoTextureEmissive:Ce&&_.emissiveMap.isVideoTexture===!0&&qt.getTransfer(_.emissiveMap.colorSpace)===Kt,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===He,flipSided:_.side===ke,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:It&&_.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(It&&_.extensions.multiDraw===!0||he)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return bt.vertexUv1s=l.has(1),bt.vertexUv2s=l.has(2),bt.vertexUv3s=l.has(3),l.clear(),bt}function x(_){let C=[];if(_.shaderID?C.push(_.shaderID):(C.push(_.customVertexShaderID),C.push(_.customFragmentShaderID)),_.defines!==void 0)for(let P in _.defines)C.push(P),C.push(_.defines[P]);return _.isRawShaderMaterial===!1&&(u(C,_),m(C,_)),C.push(_.customProgramCacheKey),C.join()}function u(_,C){_.push(C.precision),_.push(C.outputColorSpace),_.push(C.envMapMode),_.push(C.envMapPMREM),_.push(C.envMapMaxLod),_.push(C.envMapSize),_.push(C.mapUv),_.push(C.alphaMapUv),_.push(C.lightMapUv),_.push(C.aoMapUv),_.push(C.bumpMapUv),_.push(C.normalMapUv),_.push(C.displacementMapUv),_.push(C.emissiveMapUv),_.push(C.metalnessMapUv),_.push(C.roughnessMapUv),_.push(C.anisotropyMapUv),_.push(C.clearcoatMapUv),_.push(C.clearcoatNormalMapUv),_.push(C.clearcoatRoughnessMapUv),_.push(C.diffuseRoughnessMapUv),_.push(C.iridescenceMapUv),_.push(C.iridescenceThicknessMapUv),_.push(C.sheenColorMapUv),_.push(C.sheenRoughnessMapUv),_.push(C.specularMapUv),_.push(C.specularColorMapUv),_.push(C.specularIntensityMapUv),_.push(C.transmissionMapUv),_.push(C.thicknessMapUv),_.push(C.combine),_.push(C.fogExp2),_.push(C.sizeAttenuation),_.push(C.morphTargetsCount),_.push(C.numSunLights),_.push(C.numDirLights),_.push(C.numPointLights),_.push(C.numSpotLights),_.push(C.numSpotLightMaps),_.push(C.numHemiLights),_.push(C.numRectAreaLights),_.push(C.numSunLightShadows),_.push(C.numDirLightShadows),_.push(C.numPointLightShadows),_.push(C.numSpotLightShadows),_.push(C.numSpotLightShadowsWithMaps),_.push(C.numLightProbeGrids),_.push(C.shadowMapType),_.push(C.toneMapping),_.push(C.numClippingPlanes),_.push(C.numClipIntersection),_.push(C.depthPacking)}function m(_,C){o.disableAll(),C.instancing&&o.enable(0),C.instancingColor&&o.enable(1),C.instancingMorph&&o.enable(2),C.matcap&&o.enable(3),C.envMap&&o.enable(4),C.normalMapObjectSpace&&o.enable(5),C.normalMapTangentSpace&&o.enable(6),C.clearcoat&&o.enable(7),C.iridescence&&o.enable(8),C.alphaTest&&o.enable(9),C.vertexColors&&o.enable(10),C.vertexAlphas&&o.enable(11),C.vertexUv1s&&o.enable(12),C.vertexUv2s&&o.enable(13),C.vertexUv3s&&o.enable(14),C.vertexTangents&&o.enable(15),C.anisotropy&&o.enable(16),C.alphaHash&&o.enable(17),C.batching&&o.enable(18),C.dispersion&&o.enable(19),C.retroreflection&&o.enable(24),C.diffuseRoughness&&o.enable(25),C.batchingColor&&o.enable(20),C.gradientMap&&o.enable(21),C.packedNormalMap&&o.enable(22),C.vertexNormals&&o.enable(23),_.push(o.mask),o.disableAll(),C.fog&&o.enable(0),C.useFog&&o.enable(1),C.flatShading&&o.enable(2),C.logarithmicDepthBuffer&&o.enable(3),C.reversedDepthBuffer&&o.enable(4),C.skinning&&o.enable(5),C.morphTargets&&o.enable(6),C.morphNormals&&o.enable(7),C.morphColors&&o.enable(8),C.premultipliedAlpha&&o.enable(9),C.shadowMapEnabled&&o.enable(10),C.doubleSided&&o.enable(11),C.flipSided&&o.enable(12),C.useDepthPacking&&o.enable(13),C.dithering&&o.enable(14),C.transmission&&o.enable(15),C.sheen&&o.enable(16),C.opaque&&o.enable(17),C.pointsUvs&&o.enable(18),C.decodeVideoTexture&&o.enable(19),C.decodeVideoTextureEmissive&&o.enable(20),C.alphaToCoverage&&o.enable(21),C.numLightProbeGrids>0&&o.enable(22),C.hasPositionAttribute&&o.enable(23),_.push(o.mask)}function S(_){let C=d[_.type],P;if(C){let R=Fn[C];P=Bh.clone(R.uniforms)}else P=_.uniforms;return P}function v(_,C){let P=h.get(C);return P!==void 0?++P.usedTimes:(P=new Cg(i,C,_,s),c.push(P),h.set(C,P)),P}function y(_){if(--_.usedTimes===0){let C=c.indexOf(_);c[C]=c[c.length-1],c.pop(),h.delete(_.cacheKey),_.destroy()}}function T(_){a.remove(_)}function b(){a.dispose()}return{getParameters:g,getProgramCacheKey:x,getUniforms:S,acquireProgram:v,releaseProgram:y,releaseShaderCache:T,programs:c,dispose:b}}function Lg(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Dg(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function su(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function ru(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function a(d,f,g,x,u,m){let S=i[t];return S===void 0?(S={id:d.id,object:d,geometry:f,material:g,materialVariant:o(d),groupOrder:x,renderOrder:d.renderOrder,z:u,group:m},i[t]=S):(S.id=d.id,S.object=d,S.geometry=f,S.material=g,S.materialVariant=o(d),S.groupOrder=x,S.renderOrder=d.renderOrder,S.z=u,S.group=m),t++,S}function l(d,f,g,x,u,m,S){S.reversedDepth===!0&&(u=-u);let v=a(d,f,g,x,u,m);g.transmission>0?n.push(v):g.transparent===!0?s.push(v):e.push(v)}function c(d,f,g,x,u,m){let S=a(d,f,g,x,u,m);g.transmission>0?n.unshift(S):g.transparent===!0?s.unshift(S):e.unshift(S)}function h(d,f){e.length>1&&e.sort(d||Dg),n.length>1&&n.sort(f||su),s.length>1&&s.sort(f||su)}function p(){for(let d=t,f=i.length;d<f;d++){let g=i[d];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:p,sort:h}}function Ng(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new ru,i.set(n,[o])):s>=r.length?(o=new ru,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function Ug(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new G,color:new Ft};break;case"SpotLight":e={position:new G,direction:new G,color:new Ft,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new G,color:new Ft,distance:0,decay:0};break;case"HemisphereLight":e={direction:new G,skyColor:new Ft,groundColor:new Ft};break;case"RectAreaLight":e={color:new Ft,position:new G,halfWidth:new G,halfHeight:new G};break}return i[t.id]=e,e}}}function Fg(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Bt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Bt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Bt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var Og=0;function Bg(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function zg(i){let t=new Ug,e=Fg(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new G,r=new Ht,o=new Ht;function a(c){let h=0,p=0,d=0,f=0,g=0,x=0,u=0,m=0,S=0,v=0,y=0,T=0,b=0,_=0,C=0,P=0;c.sort(Bg);for(let M=0,L=c.length;M<L;M++){let E=c[M],D=E.color,U=E.intensity,B=E.distance,O=null;if(E.shadow&&E.shadow.map&&(E.shadow.map.texture.format===ci?O=E.shadow.map.texture:O=E.shadow.map.depthTexture||E.shadow.map.texture),E.isAmbientLight)h+=D.r*U,p+=D.g*U,d+=D.b*U;else if(E.isSunLight){let z=t.get(E);if(z.color.copy(E.color).multiplyScalar(E.intensity),E.castShadow){let V=E.shadow,q=e.get(E);q.shadowIntensity=V.intensity,q.shadowBias=V.bias,q.shadowNormalBias=V.normalBias,q.shadowRadius=V.radius,q.shadowMapSize.copy(V.mapSize).multiply(V.getFrameExtents()),n.sunShadow[g]=q,n.sunShadowMap[g]=O;let J=V.getViewportCount();for(let it=0;it<J;it++)n.sunShadowMatrix[x+it]=V.getMatrix(it),n.sunShadowCascade[x+it]=V._cascadeData[it];x+=J,g++}n.sun[f]=z,f++}else if(E.isDirectionalLight){let z=t.get(E);if(z.color.copy(E.color).multiplyScalar(E.intensity),E.castShadow){let V=E.shadow,q=e.get(E);q.shadowIntensity=V.intensity,q.shadowBias=V.bias,q.shadowNormalBias=V.normalBias,q.shadowRadius=V.radius,q.shadowMapSize=V.mapSize,n.directionalShadow[u]=q,n.directionalShadowMap[u]=O,n.directionalShadowMatrix[u]=E.shadow.matrix,T++}n.directional[u]=z,u++}else if(E.isSpotLight){let z=t.get(E);z.position.setFromMatrixPosition(E.matrixWorld),z.color.copy(D).multiplyScalar(U),z.distance=B,z.coneCos=Math.cos(E.angle),z.penumbraCos=Math.cos(E.angle*(1-E.penumbra)),z.decay=E.decay,n.spot[S]=z;let V=E.shadow;if(E.map&&(n.spotLightMap[C]=E.map,C++,V.updateMatrices(E),E.castShadow&&P++),n.spotLightMatrix[S]=V.matrix,E.castShadow){let q=e.get(E);q.shadowIntensity=V.intensity,q.shadowBias=V.bias,q.shadowNormalBias=V.normalBias,q.shadowRadius=V.radius,q.shadowMapSize=V.mapSize,n.spotShadow[S]=q,n.spotShadowMap[S]=O,_++}S++}else if(E.isRectAreaLight){let z=t.get(E);z.color.copy(D).multiplyScalar(U),z.halfWidth.set(E.width*.5,0,0),z.halfHeight.set(0,E.height*.5,0),n.rectArea[v]=z,v++}else if(E.isPointLight){let z=t.get(E);if(z.color.copy(E.color).multiplyScalar(E.intensity),z.distance=E.distance,z.decay=E.decay,E.castShadow){let V=E.shadow,q=e.get(E);q.shadowIntensity=V.intensity,q.shadowBias=V.bias,q.shadowNormalBias=V.normalBias,q.shadowRadius=V.radius,q.shadowMapSize=V.mapSize,q.shadowCameraNear=V.camera.near,q.shadowCameraFar=V.camera.far,n.pointShadow[m]=q,n.pointShadowMap[m]=O,n.pointShadowMatrix[m]=E.shadow.matrix,b++}n.point[m]=z,m++}else if(E.isHemisphereLight){let z=t.get(E);z.skyColor.copy(E.color).multiplyScalar(U),z.groundColor.copy(E.groundColor).multiplyScalar(U),n.hemi[y]=z,y++}}v>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=gt.LTC_FLOAT_1,n.rectAreaLTC2=gt.LTC_FLOAT_2):(n.rectAreaLTC1=gt.LTC_HALF_1,n.rectAreaLTC2=gt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=p,n.ambient[2]=d;let R=n.hash;(R.sunLength!==f||R.directionalLength!==u||R.pointLength!==m||R.spotLength!==S||R.rectAreaLength!==v||R.hemiLength!==y||R.numSunShadows!==g||R.numDirectionalShadows!==T||R.numPointShadows!==b||R.numSpotShadows!==_||R.numSpotMaps!==C)&&(n.sun.length=f,n.directional.length=u,n.spot.length=S,n.rectArea.length=v,n.point.length=m,n.hemi.length=y,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=T,n.directionalShadowMap.length=T,n.directionalShadowMatrix.length=T,n.pointShadow.length=b,n.pointShadowMap.length=b,n.pointShadowMatrix.length=b,n.spotShadow.length=_,n.spotShadowMap.length=_,n.spotLightMatrix.length=_+C-P,n.spotLightMap.length=C,n.numSpotLightShadowsWithMaps=P,R.sunLength=f,R.directionalLength=u,R.pointLength=m,R.spotLength=S,R.rectAreaLength=v,R.hemiLength=y,R.numSunShadows=g,R.numDirectionalShadows=T,R.numPointShadows=b,R.numSpotShadows=_,R.numSpotMaps=C,n.version=Og++)}function l(c,h){let p=0,d=0,f=0,g=0,x=0,u=0,m=h.matrixWorldInverse;for(let S=0,v=c.length;S<v;S++){let y=c[S];if(y.isSunLight){let T=n.sun[p];T.direction.setFromMatrixPosition(y.matrixWorld),T.direction.transformDirection(m),p++}else if(y.isDirectionalLight){let T=n.directional[d];T.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(m),d++}else if(y.isSpotLight){let T=n.spot[g];T.position.setFromMatrixPosition(y.matrixWorld),T.position.applyMatrix4(m),T.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(m),g++}else if(y.isRectAreaLight){let T=n.rectArea[x];T.position.setFromMatrixPosition(y.matrixWorld),T.position.applyMatrix4(m),o.identity(),r.copy(y.matrixWorld),r.premultiply(m),o.extractRotation(r),T.halfWidth.set(y.width*.5,0,0),T.halfHeight.set(0,y.height*.5,0),T.halfWidth.applyMatrix4(o),T.halfHeight.applyMatrix4(o),x++}else if(y.isPointLight){let T=n.point[f];T.position.setFromMatrixPosition(y.matrixWorld),T.position.applyMatrix4(m),f++}else if(y.isHemisphereLight){let T=n.hemi[u];T.direction.setFromMatrixPosition(y.matrixWorld),T.direction.transformDirection(m),u++}}}return{setup:a,setupView:l,state:n}}function ou(i){let t=new zg(i),e=[],n=[],s=[];function r(p){h.camera=p,e.length=0,n.length=0,s.length=0}function o(p){p.isLightProbeGrid?s.push(p):e.push(p)}function a(p){n.push(p)}function l(){t.setup(e),s.sort((p,d)=>p.priority-d.priority||p.id-d.id)}function c(p){t.setupView(e,p)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function kg(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new ou(i),t.set(s,[a])):r>=o.length?(a=new ou(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var Vg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Gg=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,Hg=[new G(1,0,0),new G(-1,0,0),new G(0,1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1)],Wg=[new G(0,-1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1),new G(0,-1,0),new G(0,-1,0)],au=new Ht,Qs=new G,Wl=new G;function Xg(i,t,e){let n=new ii,s=new Bt,r=new Bt,o=new Qt,a=new no,l=new io,c={},h=e.maxTextureSize,p={[Dn]:ke,[ke]:Dn,[He]:He},d=new _e({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Bt},radius:{value:4}},vertexShader:Vg,fragmentShader:Gg}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let g=new Ge;g.setAttribute("position",new pe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new ge(g,d),u=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ai;let m=this.type;this.render=function(b,_,C){if(u.enabled===!1||u.autoUpdate===!1&&u.needsUpdate===!1||b.length===0)return;this.type===jc&&(Nt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ai);let P=i.getRenderTarget(),R=i.getActiveCubeFace(),M=i.getActiveMipmapLevel(),L=i.state;L.setBlending(Ti),L.buffers.depth.getReversed()===!0?L.buffers.color.setClear(0,0,0,0):L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);let E=m!==this.type;E&&_.traverse(function(D){D.material&&(Array.isArray(D.material)?D.material.forEach(U=>U.needsUpdate=!0):D.material.needsUpdate=!0)});for(let D=0,U=b.length;D<U;D++){let B=b[D],O=B.shadow;if(O===void 0){Nt("WebGLShadowMap:",B,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;s.copy(O.mapSize);let z=O.getFrameExtents();s.multiply(z),r.copy(O.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/z.x),s.x=r.x*z.x,O.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/z.y),s.y=r.y*z.y,O.mapSize.y=r.y));let V=i.state.buffers.depth.getReversed();if(O.camera._reversedDepth=V,O.map===null||E===!0){if(O.map!==null&&(O.map.depthTexture!==null&&(O.map.depthTexture.dispose(),O.map.depthTexture=null),O.map.dispose()),this.type===rs){if(B.isPointLight){Nt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}O.map=new Ee(s.x,s.y,{format:ci,type:We,minFilter:me,magFilter:me,generateMipmaps:!1}),O.map.texture.name=B.name+".shadowMap",O.map.depthTexture=new Mn(s.x,s.y,dn),O.map.depthTexture.name=B.name+".shadowMapDepth",O.map.depthTexture.format=Pn,O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=jt,O.map.depthTexture.magFilter=jt}else B.isPointLight?(O.map=new er(s.x),O.map.depthTexture=new Ls(s.x,en)):(O.map=new Ee(s.x,s.y),O.map.depthTexture=new Mn(s.x,s.y,en)),O.map.depthTexture.name=B.name+".shadowMap",O.map.depthTexture.format=Pn,this.type===Ai?(O.map.depthTexture.compareFunction=V?Rl:Cl,O.map.depthTexture.minFilter=me,O.map.depthTexture.magFilter=me):(O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=jt,O.map.depthTexture.magFilter=jt);O.camera.updateProjectionMatrix()}O.map.isWebGLCubeRenderTarget!==!0&&(O.map.width!==s.x||O.map.height!==s.y)&&O.map.setSize(s.x,s.y);let q=O.map.isWebGLCubeRenderTarget?6:O.getViewportCount();B.isPointLight!==!0&&O.updateMatrices(B,C);let J=(O.camera.layers.mask&4294967294)!==0?O.camera.layers:C.layers;for(let it=0;it<q;it++){let wt=O.getCamera(it);if(B.isPointLight){let Y=O.camera,ot=O.matrix,_t=B.distance||Y.far;_t!==Y.far&&(Y.far=_t,Y.updateProjectionMatrix()),Qs.setFromMatrixPosition(B.matrixWorld),Y.position.copy(Qs),Wl.copy(Y.position),Wl.add(Hg[it]),Y.up.copy(Wg[it]),Y.lookAt(Wl),Y.updateMatrixWorld(),ot.makeTranslation(-Qs.x,-Qs.y,-Qs.z),au.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),O._frustum.setFromProjectionMatrix(au,Y.coordinateSystem,Y.reversedDepth)}if(O.map.isWebGLCubeRenderTarget)i.setRenderTarget(O.map,it),i.clear();else{it===0&&(i.setRenderTarget(O.map),i.clear());let Y=O.getViewport(it);o.set(r.x*Y.x,r.y*Y.y,r.x*Y.z,r.y*Y.w),L.viewport(o)}n=O.getFrustum(it),y(_,C,wt,B,J,this.type)}O.isPointLightShadow!==!0&&this.type===rs&&S(O,C),O.needsUpdate=!1}m=this.type,u.needsUpdate=!1,i.setRenderTarget(P,R,M)};function S(b,_){let C=t.update(x);d.defines.VSM_SAMPLES!==b.blurSamples&&(d.defines.VSM_SAMPLES=b.blurSamples,f.defines.VSM_SAMPLES=b.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),b.mapPass===null?b.mapPass=new Ee(s.x,s.y,{format:ci,type:We}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),d.uniforms.shadow_pass.value=b.map.depthTexture,d.uniforms.resolution.value.set(b.map.width,b.map.height),d.uniforms.radius.value=b.radius,i.setRenderTarget(b.mapPass),i.clear(),i.renderBufferDirect(_,null,C,d,x,null),f.uniforms.shadow_pass.value=b.mapPass.texture,f.uniforms.resolution.value.set(b.map.width,b.map.height),f.uniforms.radius.value=b.radius,i.setRenderTarget(b.map),i.clear(),i.renderBufferDirect(_,null,C,f,x,null)}function v(b,_,C,P){let R=null,M=C.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(M!==void 0)R=M;else if(R=C.isPointLight===!0?l:a,i.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let L=R.uuid,E=_.uuid,D=c[L];D===void 0&&(D={},c[L]=D);let U=D[E];U===void 0&&(U=R.clone(),D[E]=U,_.addEventListener("dispose",T)),R=U}if(R.visible=_.visible,R.wireframe=_.wireframe,P===rs?R.side=_.shadowSide!==null?_.shadowSide:_.side:R.side=_.shadowSide!==null?_.shadowSide:p[_.side],R.alphaMap=_.alphaMap,R.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,R.map=_.map,R.clipShadows=_.clipShadows,R.clippingPlanes=_.clippingPlanes,R.clipIntersection=_.clipIntersection,R.displacementMap=_.displacementMap,R.displacementScale=_.displacementScale,R.displacementBias=_.displacementBias,R.wireframeLinewidth=_.wireframeLinewidth,R.linewidth=_.linewidth,C.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let L=i.properties.get(R);L.light=C}return R}function y(b,_,C,P,R,M){if(b.visible===!1)return;if(b.layers.test(R)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&M===rs)&&(!b.frustumCulled||b.intersectsFrustum(n))){b.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,b.matrixWorld);let D=t.update(b),U=b.material;if(Array.isArray(U)){let B=D.groups;for(let O=0,z=B.length;O<z;O++){let V=B[O],q=U[V.materialIndex];if(q&&q.visible){let J=v(b,q,P,M);b.onBeforeShadow(i,b,_,C,D,J,V),i.renderBufferDirect(C,null,D,J,b,V),b.onAfterShadow(i,b,_,C,D,J,V)}}}else if(U.visible){let B=v(b,U,P,M);b.onBeforeShadow(i,b,_,C,D,B,null),i.renderBufferDirect(C,null,D,B,b,null),b.onAfterShadow(i,b,_,C,D,B,null)}}let E=b.children;for(let D=0,U=E.length;D<U;D++)y(E[D],_,C,P,R,M)}function T(b){b.target.removeEventListener("dispose",T);for(let C in c){let P=c[C],R=b.target.uuid;R in P&&(P[R].dispose(),delete P[R])}}}function qg(i,t){function e(){let N=!1,Z=new Qt,et=null,st=new Qt(0,0,0,0);return{setMask:function(ft){et!==ft&&!N&&(i.colorMask(ft,ft,ft,ft),et=ft)},setLocked:function(ft){N=ft},setClear:function(ft,pt,It,nt,zt){zt===!0&&(ft*=nt,pt*=nt,It*=nt),Z.set(ft,pt,It,nt),st.equals(Z)===!1&&(i.clearColor(ft,pt,It,nt),st.copy(Z))},reset:function(){N=!1,et=null,st.set(-1,0,0,0)}}}function n(){let N=!1,Z=!1,et=null,st=null,ft=null;return{setReversed:function(pt){if(Z!==pt){let It=t.get("EXT_clip_control");pt?It.clipControlEXT(It.LOWER_LEFT_EXT,It.ZERO_TO_ONE_EXT):It.clipControlEXT(It.LOWER_LEFT_EXT,It.NEGATIVE_ONE_TO_ONE_EXT),Z=pt;let nt=ft;ft=null,this.setClear(nt)}},getReversed:function(){return Z},setTest:function(pt){pt?rt(i.DEPTH_TEST):Rt(i.DEPTH_TEST)},setMask:function(pt){et!==pt&&!N&&(i.depthMask(pt),et=pt)},setFunc:function(pt){if(Z&&(pt=Lh[pt]),st!==pt){switch(pt){case zr:i.depthFunc(i.NEVER);break;case kr:i.depthFunc(i.ALWAYS);break;case Vr:i.depthFunc(i.LESS);break;case Yi:i.depthFunc(i.LEQUAL);break;case Gr:i.depthFunc(i.EQUAL);break;case Hr:i.depthFunc(i.GEQUAL);break;case Wr:i.depthFunc(i.GREATER);break;case Xr:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}st=pt}},setLocked:function(pt){N=pt},setClear:function(pt){ft!==pt&&(ft=pt,Z&&(pt=1-pt),i.clearDepth(pt))},reset:function(){N=!1,et=null,st=null,ft=null,Z=!1}}}function s(){let N=!1,Z=null,et=null,st=null,ft=null,pt=null,It=null,nt=null,zt=null;return{setTest:function(bt){N||(bt?rt(i.STENCIL_TEST):Rt(i.STENCIL_TEST))},setMask:function(bt){Z!==bt&&!N&&(i.stencilMask(bt),Z=bt)},setFunc:function(bt,mt,kt){(et!==bt||st!==mt||ft!==kt)&&(i.stencilFunc(bt,mt,kt),et=bt,st=mt,ft=kt)},setOp:function(bt,mt,kt){(pt!==bt||It!==mt||nt!==kt)&&(i.stencilOp(bt,mt,kt),pt=bt,It=mt,nt=kt)},setLocked:function(bt){N=bt},setClear:function(bt){zt!==bt&&(i.clearStencil(bt),zt=bt)},reset:function(){N=!1,Z=null,et=null,st=null,ft=null,pt=null,It=null,nt=null,zt=null}}}let r=new e,o=new n,a=new s,l={},c=new WeakMap,h={},p={},d={},f=new WeakMap,g=[],x=null,u=!1,m=null,S=null,v=null,y=null,T=null,b=null,_=null,C=new Ft(0,0,0),P=0,R=!1,M=null,L=null,E=null,D=null,U=null,B=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),O=!1,z=0,V=i.getParameter(i.VERSION);V.indexOf("WebGL")!==-1?(z=parseFloat(/^WebGL (\d)/.exec(V)[1]),O=z>=1):V.indexOf("OpenGL ES")!==-1&&(z=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),O=z>=2);let q=null,J={},it=i.getParameter(i.SCISSOR_BOX),wt=i.getParameter(i.VIEWPORT),Y=new Qt().fromArray(it),ot=new Qt().fromArray(wt);function _t(N,Z,et,st){let ft=new Uint8Array(4),pt=i.createTexture();i.bindTexture(N,pt),i.texParameteri(N,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(N,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let It=0;It<et;It++)N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY?i.texImage3D(Z,0,i.RGBA,1,1,st,0,i.RGBA,i.UNSIGNED_BYTE,ft):i.texImage2D(Z+It,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ft);return pt}let At={};At[i.TEXTURE_2D]=_t(i.TEXTURE_2D,i.TEXTURE_2D,1),At[i.TEXTURE_CUBE_MAP]=_t(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),At[i.TEXTURE_2D_ARRAY]=_t(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),At[i.TEXTURE_3D]=_t(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),rt(i.DEPTH_TEST),o.setFunc(Yi),ae(!1),fn(rl),rt(i.CULL_FACE),de(Ti);function rt(N){h[N]!==!0&&(i.enable(N),h[N]=!0)}function Rt(N){h[N]!==!1&&(i.disable(N),h[N]=!1)}function he(N,Z){return N===i.FRAMEBUFFER?d[i.DRAW_FRAMEBUFFER]===Z&&d[i.READ_FRAMEBUFFER]===Z?!1:(i.bindFramebuffer(i.FRAMEBUFFER,Z),d[i.DRAW_FRAMEBUFFER]=Z,d[i.READ_FRAMEBUFFER]=Z,!0):d[N]===Z?!1:(i.bindFramebuffer(N,Z),d[N]=Z,!0)}function Et(N){return N===i.FRAMEBUFFER&&(N=i.DRAW_FRAMEBUFFER),d[N]||null}function Zt(N,Z){let et=g,st=!1;if(N){et=f.get(Z),et===void 0&&(et=[],f.set(Z,et));let ft=N.textures;if(et.length!==ft.length||et[0]!==i.COLOR_ATTACHMENT0){for(let pt=0,It=ft.length;pt<It;pt++)et[pt]=i.COLOR_ATTACHMENT0+pt;et.length=ft.length,st=!0}}else et[0]!==i.BACK&&(et[0]=i.BACK,st=!0);st&&i.drawBuffers(et)}function ee(N){return x!==N?(i.useProgram(N),x=N,!0):!1}let Gt={[Ei]:i.FUNC_ADD,[th]:i.FUNC_SUBTRACT,[eh]:i.FUNC_REVERSE_SUBTRACT};Gt[nh]=i.MIN,Gt[ih]=i.MAX;let ve={[sh]:i.ZERO,[rh]:i.ONE,[oh]:i.SRC_COLOR,[cl]:i.SRC_ALPHA,[dh]:i.SRC_ALPHA_SATURATE,[hh]:i.DST_COLOR,[lh]:i.DST_ALPHA,[ah]:i.ONE_MINUS_SRC_COLOR,[hl]:i.ONE_MINUS_SRC_ALPHA,[uh]:i.ONE_MINUS_DST_COLOR,[ch]:i.ONE_MINUS_DST_ALPHA,[fh]:i.CONSTANT_COLOR,[ph]:i.ONE_MINUS_CONSTANT_COLOR,[mh]:i.CONSTANT_ALPHA,[gh]:i.ONE_MINUS_CONSTANT_ALPHA};function de(N,Z,et,st,ft,pt,It,nt,zt,bt){if(N===Ti){u===!0&&(Rt(i.BLEND),u=!1);return}if(u===!1&&(rt(i.BLEND),u=!0),N!==Qc){if(N!==m||bt!==R){if((S!==Ei||T!==Ei)&&(i.blendEquation(i.FUNC_ADD),S=Ei,T=Ei),bt)switch(N){case ai:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ol:i.blendFunc(i.ONE,i.ONE);break;case al:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case ll:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Ct("WebGLState: Invalid blending: ",N);break}else switch(N){case ai:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ol:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case al:Ct("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ll:Ct("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ct("WebGLState: Invalid blending: ",N);break}v=null,y=null,b=null,_=null,C.set(0,0,0),P=0,m=N,R=bt}return}ft=ft||Z,pt=pt||et,It=It||st,(Z!==S||ft!==T)&&(i.blendEquationSeparate(Gt[Z],Gt[ft]),S=Z,T=ft),(et!==v||st!==y||pt!==b||It!==_)&&(i.blendFuncSeparate(ve[et],ve[st],ve[pt],ve[It]),v=et,y=st,b=pt,_=It),(nt.equals(C)===!1||zt!==P)&&(i.blendColor(nt.r,nt.g,nt.b,zt),C.copy(nt),P=zt),m=N,R=!1}function sn(N,Z){N.side===He?Rt(i.CULL_FACE):rt(i.CULL_FACE);let et=N.side===ke;Z&&(et=!et),ae(et),N.blending===ai&&N.transparent===!1?de(Ti):de(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),o.setFunc(N.depthFunc),o.setTest(N.depthTest),o.setMask(N.depthWrite),r.setMask(N.colorWrite);let st=N.stencilWrite;a.setTest(st),st&&(a.setMask(N.stencilWriteMask),a.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),a.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),Ye(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?rt(i.SAMPLE_ALPHA_TO_COVERAGE):Rt(i.SAMPLE_ALPHA_TO_COVERAGE)}function ae(N){M!==N&&(N?i.frontFace(i.CW):i.frontFace(i.CCW),M=N)}function fn(N){N!==Jc?(rt(i.CULL_FACE),N!==L&&(N===rl?i.cullFace(i.BACK):N===Kc?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Rt(i.CULL_FACE),L=N}function Ce(N){N!==E&&(O&&i.lineWidth(N),E=N)}function Ye(N,Z,et){N?(rt(i.POLYGON_OFFSET_FILL),(D!==Z||U!==et)&&(D=Z,U=et,o.getReversed()&&(Z=-Z,et=-et),i.polygonOffset(Z,et))):Rt(i.POLYGON_OFFSET_FILL)}function rn(N){N?rt(i.SCISSOR_TEST):Rt(i.SCISSOR_TEST)}function on(N){N===void 0&&(N=i.TEXTURE0+B-1),q!==N&&(i.activeTexture(N),q=N)}function k(N,Z,et){et===void 0&&(q===null?et=i.TEXTURE0+B-1:et=q);let st=J[et];st===void 0&&(st={type:void 0,texture:void 0},J[et]=st),(st.type!==N||st.texture!==Z)&&(q!==et&&(i.activeTexture(et),q=et),i.bindTexture(N,Z||At[N]),st.type=N,st.texture=Z)}function an(){let N=J[q];N!==void 0&&N.type!==void 0&&(i.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function le(){try{i.compressedTexImage2D(...arguments)}catch(N){Ct("WebGLState:",N)}}function ce(){try{i.compressedTexImage3D(...arguments)}catch(N){Ct("WebGLState:",N)}}function ct(){try{i.texSubImage2D(...arguments)}catch(N){Ct("WebGLState:",N)}}function Se(){try{i.texSubImage3D(...arguments)}catch(N){Ct("WebGLState:",N)}}function Pt(){try{i.compressedTexSubImage2D(...arguments)}catch(N){Ct("WebGLState:",N)}}function Ot(){try{i.compressedTexSubImage3D(...arguments)}catch(N){Ct("WebGLState:",N)}}function I(){try{i.texStorage2D(...arguments)}catch(N){Ct("WebGLState:",N)}}function w(){try{i.texStorage3D(...arguments)}catch(N){Ct("WebGLState:",N)}}function H(){try{i.texImage2D(...arguments)}catch(N){Ct("WebGLState:",N)}}function tt(){try{i.texImage3D(...arguments)}catch(N){Ct("WebGLState:",N)}}function Q(N){return p[N]!==void 0?p[N]:i.getParameter(N)}function at(N,Z){p[N]!==Z&&(i.pixelStorei(N,Z),p[N]=Z)}function ht(N){Y.equals(N)===!1&&(i.scissor(N.x,N.y,N.z,N.w),Y.copy(N))}function K(N){ot.equals(N)===!1&&(i.viewport(N.x,N.y,N.z,N.w),ot.copy(N))}function j(N,Z){let et=c.get(Z);et===void 0&&(et=new WeakMap,c.set(Z,et));let st=et.get(N);st===void 0&&(st=i.getUniformBlockIndex(Z,N.name),i.uniformBlockBinding(Z,st,st),et.set(N,st))}function lt(N,Z,et){let ft=c.get(Z).get(N);l[ft]!==et&&(i.bindBufferBase(i.UNIFORM_BUFFER,ft,et),l[ft]=et)}function vt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},p={},q=null,J={},d={},l={},f=new WeakMap,g=[],x=null,u=!1,m=null,S=null,v=null,y=null,T=null,b=null,_=null,C=new Ft(0,0,0),P=0,R=!1,M=null,L=null,E=null,D=null,U=null,Y.set(0,0,i.canvas.width,i.canvas.height),ot.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:rt,disable:Rt,bindFramebuffer:he,getBoundFramebuffer:Et,drawBuffers:Zt,useProgram:ee,setBlending:de,setMaterial:sn,setFlipSided:ae,setCullFace:fn,setLineWidth:Ce,setPolygonOffset:Ye,setScissorTest:rn,activeTexture:on,bindTexture:k,unbindTexture:an,compressedTexImage2D:le,compressedTexImage3D:ce,texImage2D:H,texImage3D:tt,pixelStorei:at,getParameter:Q,updateUBOMapping:j,uniformBlockBinding:lt,texStorage2D:I,texStorage3D:w,texSubImage2D:ct,texSubImage3D:Se,compressedTexSubImage2D:Pt,compressedTexSubImage3D:Ot,scissor:ht,viewport:K,reset:vt}}function Yg(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Bt,h=new WeakMap,p=new Set,d,f=new WeakMap,g=new Set,x=new FinalizationRegistry(I=>g.delete(I)),u=!1;try{u=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(I,w){return u?new OffscreenCanvas(I,w):ws("canvas")}function S(I,w,H){let tt=1,Q=Ot(I);if((Q.width>H||Q.height>H)&&(tt=H/Math.max(Q.width,Q.height)),tt<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let at=Math.floor(tt*Q.width),ht=Math.floor(tt*Q.height);d===void 0&&(d=m(at,ht));let K=w?m(at,ht):d;return K.width=at,K.height=ht,K.getContext("2d").drawImage(I,0,0,at,ht),Nt("WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+at+"x"+ht+")."),K}else return"data"in I&&Nt("WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),I;return I}function v(I){return I.type===dn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:I.generateMipmaps}function y(I){i.generateMipmap(I)}function T(I){return I.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?i.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function b(I,w,H,tt,Q,at=!1){if(I!==null){if(i[I]!==void 0)return i[I];Nt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let ht;tt&&(ht=t.get("EXT_texture_norm16"),ht||Nt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let K=w;if(w===i.RED&&(H===i.FLOAT&&(K=i.R32F),H===i.HALF_FLOAT&&(K=i.R16F),H===i.UNSIGNED_BYTE&&(K=i.R8),H===i.UNSIGNED_SHORT&&ht&&(K=ht.R16_EXT),H===i.SHORT&&ht&&(K=ht.R16_SNORM_EXT)),w===i.RED_INTEGER&&(H===i.UNSIGNED_BYTE&&(K=i.R8UI),H===i.UNSIGNED_SHORT&&(K=i.R16UI),H===i.UNSIGNED_INT&&(K=i.R32UI),H===i.BYTE&&(K=i.R8I),H===i.SHORT&&(K=i.R16I),H===i.INT&&(K=i.R32I)),w===i.RG&&(H===i.FLOAT&&(K=i.RG32F),H===i.HALF_FLOAT&&(K=i.RG16F),H===i.UNSIGNED_BYTE&&(K=i.RG8),H===i.UNSIGNED_SHORT&&ht&&(K=ht.RG16_EXT),H===i.SHORT&&ht&&(K=ht.RG16_SNORM_EXT)),w===i.RG_INTEGER&&(H===i.UNSIGNED_BYTE&&(K=i.RG8UI),H===i.UNSIGNED_SHORT&&(K=i.RG16UI),H===i.UNSIGNED_INT&&(K=i.RG32UI),H===i.BYTE&&(K=i.RG8I),H===i.SHORT&&(K=i.RG16I),H===i.INT&&(K=i.RG32I)),w===i.RGB_INTEGER&&(H===i.UNSIGNED_BYTE&&(K=i.RGB8UI),H===i.UNSIGNED_SHORT&&(K=i.RGB16UI),H===i.UNSIGNED_INT&&(K=i.RGB32UI),H===i.BYTE&&(K=i.RGB8I),H===i.SHORT&&(K=i.RGB16I),H===i.INT&&(K=i.RGB32I)),w===i.RGBA_INTEGER&&(H===i.UNSIGNED_BYTE&&(K=i.RGBA8UI),H===i.UNSIGNED_SHORT&&(K=i.RGBA16UI),H===i.UNSIGNED_INT&&(K=i.RGBA32UI),H===i.BYTE&&(K=i.RGBA8I),H===i.SHORT&&(K=i.RGBA16I),H===i.INT&&(K=i.RGBA32I)),w===i.RGB&&(H===i.UNSIGNED_SHORT&&ht&&(K=ht.RGB16_EXT),H===i.SHORT&&ht&&(K=ht.RGB16_SNORM_EXT),H===i.UNSIGNED_INT_5_9_9_9_REV&&(K=i.RGB9_E5),H===i.UNSIGNED_INT_10F_11F_11F_REV&&(K=i.R11F_G11F_B10F)),w===i.RGBA){let j=at?bs:qt.getTransfer(Q);H===i.FLOAT&&(K=i.RGBA32F),H===i.HALF_FLOAT&&(K=i.RGBA16F),H===i.UNSIGNED_BYTE&&(K=j===Kt?i.SRGB8_ALPHA8:i.RGBA8),H===i.UNSIGNED_SHORT&&ht&&(K=ht.RGBA16_EXT),H===i.SHORT&&ht&&(K=ht.RGBA16_SNORM_EXT),H===i.UNSIGNED_SHORT_4_4_4_4&&(K=i.RGBA4),H===i.UNSIGNED_SHORT_5_5_5_1&&(K=i.RGB5_A1)}return(K===i.R16F||K===i.R32F||K===i.RG16F||K===i.RG32F||K===i.RGBA16F||K===i.RGBA32F)&&t.get("EXT_color_buffer_float"),K}function _(I,w){let H;return I?w===null||w===en||w===Ci?H=i.DEPTH24_STENCIL8:w===dn?H=i.DEPTH32F_STENCIL8:w===os&&(H=i.DEPTH24_STENCIL8,Nt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===en||w===Ci?H=i.DEPTH_COMPONENT24:w===dn?H=i.DEPTH_COMPONENT32F:w===os&&(H=i.DEPTH_COMPONENT16),H}function C(I,w){return v(I)===!0||I.isFramebufferTexture&&I.minFilter!==jt&&I.minFilter!==me?Math.log2(Math.max(w.width,w.height))+1:I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?w.mipmaps.length:1}function P(I){let w=new WeakRef(I);n.get(I).__ref=w,g.add(w),x.register(I,w,w)}function R(I){let w=n.get(I).__ref;w!==void 0&&(g.delete(w),x.unregister(w))}function M(I){E(I.target)}function L(I){D(I.target)}function E(I){I.removeEventListener("dispose",M),R(I),B(I),I.isVideoTexture&&h.delete(I),I.isHTMLTexture&&p.delete(I)}function D(I){I.removeEventListener("dispose",L),R(I),z(I)}function U(){for(let I of g){let w=I.deref();w!==void 0&&(w.isRenderTarget===!0?D(w):E(w))}g.clear(),p.clear()}function B(I){let w=n.get(I);if(w.__webglInit===void 0)return;let H=I.source,tt=f.get(H);if(tt){let Q=tt[w.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&O(I),Object.keys(tt).length===0&&f.delete(H)}n.remove(I)}function O(I){let w=n.get(I);i.deleteTexture(w.__webglTexture);let H=I.source,tt=f.get(H);delete tt[w.__cacheKey],o.memory.textures--}function z(I){let w=n.get(I);w.__depthDisposeCallback&&w.__depthDisposeCallback();let H=I.depthTexture;if(H&&H.renderTarget===I&&E(H),I.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(w.__webglFramebuffer[Q]))for(let at=0;at<w.__webglFramebuffer[Q].length;at++)i.deleteFramebuffer(w.__webglFramebuffer[Q][at]);else i.deleteFramebuffer(w.__webglFramebuffer[Q]);w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer[Q])}else{if(Array.isArray(w.__webglFramebuffer))for(let Q=0;Q<w.__webglFramebuffer.length;Q++)i.deleteFramebuffer(w.__webglFramebuffer[Q]);else i.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&i.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let Q=0;Q<w.__webglColorRenderbuffer.length;Q++)w.__webglColorRenderbuffer[Q]&&i.deleteRenderbuffer(w.__webglColorRenderbuffer[Q]);w.__webglDepthRenderbuffer&&i.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let tt=I.textures;for(let Q=0,at=tt.length;Q<at;Q++){let ht=n.get(tt[Q]);ht.__webglTexture&&(i.deleteTexture(ht.__webglTexture),o.memory.textures--),n.remove(tt[Q])}n.remove(I)}let V=0;function q(){V=0}function J(){return V}function it(I){V=I}function wt(){let I=V;return I>=s.maxTextures&&Nt("WebGLTextures: Trying to use "+(I+1)+" texture units while this GPU supports only "+s.maxTextures),V+=1,I}function Y(I){let w=[];return w.push(I.wrapS),w.push(I.wrapT),w.push(I.wrapR||0),w.push(I.magFilter),w.push(I.minFilter),w.push(I.anisotropy),w.push(I.internalFormat),w.push(I.format),w.push(I.type),w.push(I.generateMipmaps),w.push(I.mipmapsAutoUpdate),w.push(I.premultiplyAlpha),w.push(I.flipY),w.push(I.unpackAlignment),w.push(I.colorSpace),w.join()}function ot(I,w){let H=n.get(I);if(I.isVideoTexture&&Se(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&H.__version!==I.version){let tt=I.image;if(tt===null)Nt("WebGLRenderer: Texture marked for update but no image data found.");else if(tt.complete===!1)Nt("WebGLRenderer: Texture marked for update but image is incomplete");else{de(H,I,w);return}}else I.isExternalTexture&&(H.__webglTexture=I.sourceTexture?I.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,H.__webglTexture,i.TEXTURE0+w)}function _t(I,w){let H=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&H.__version!==I.version){de(H,I,w);return}else I.isExternalTexture&&(H.__webglTexture=I.sourceTexture?I.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,H.__webglTexture,i.TEXTURE0+w)}function At(I,w){let H=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&H.__version!==I.version){de(H,I,w);return}e.bindTexture(i.TEXTURE_3D,H.__webglTexture,i.TEXTURE0+w)}function rt(I,w){let H=n.get(I);if(I.version>0&&H.__version!==I.version){sn(H,I,w);return}e.bindTexture(i.TEXTURE_CUBE_MAP,H.__webglTexture,i.TEXTURE0+w)}let Rt={[qr]:i.REPEAT,[Cn]:i.CLAMP_TO_EDGE,[Yr]:i.MIRRORED_REPEAT},he={[jt]:i.NEAREST,[xo]:i.NEAREST_MIPMAP_NEAREST,[yl]:i.NEAREST_MIPMAP_LINEAR,[me]:i.LINEAR,[vh]:i.LINEAR_MIPMAP_NEAREST,[Yn]:i.LINEAR_MIPMAP_LINEAR},Et={[bh]:i.NEVER,[Pl]:i.ALWAYS,[wh]:i.LESS,[Cl]:i.LEQUAL,[Ah]:i.EQUAL,[Rl]:i.GEQUAL,[Th]:i.GREATER,[Eh]:i.NOTEQUAL};function Zt(I,w){let H=w.magFilter,tt=w.minFilter;if(w.type===dn&&w.format!==Pn&&w.format!==Nn&&t.has("OES_texture_float_linear")===!1&&((H!==jt||tt!==jt&&tt!==xo)&&Rn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),H=jt,tt=tt!==jt&&tt!==me&&w.mipmaps.length>0?xo:jt),i.texParameteri(I,i.TEXTURE_WRAP_S,Rt[w.wrapS]),i.texParameteri(I,i.TEXTURE_WRAP_T,Rt[w.wrapT]),(I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY)&&i.texParameteri(I,i.TEXTURE_WRAP_R,Rt[w.wrapR]),i.texParameteri(I,i.TEXTURE_MAG_FILTER,he[H]),i.texParameteri(I,i.TEXTURE_MIN_FILTER,he[tt]),w.compareFunction&&(i.texParameteri(I,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(I,i.TEXTURE_COMPARE_FUNC,Et[w.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===jt||w.minFilter!==yl&&w.minFilter!==Yn||w.type===dn&&t.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){let Q=t.get("EXT_texture_filter_anisotropic");i.texParameterf(I,Q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function ee(I,w){let H=!1;I.__webglInit===void 0&&(I.__webglInit=!0,w.addEventListener("dispose",M),P(w));let tt=w.source,Q=f.get(tt);Q===void 0&&(Q={},f.set(tt,Q));let at=Y(w);if(at!==I.__cacheKey){Q[at]===void 0&&(Q[at]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,H=!0),Q[at].usedTimes++;let ht=Q[I.__cacheKey];ht!==void 0&&(Q[I.__cacheKey].usedTimes--,ht.usedTimes===0&&O(w)),I.__cacheKey=at,I.__webglTexture=Q[at].texture}return H}function Gt(I,w,H){return Math.floor(Math.floor(I/H)/w)}function ve(I,w,H,tt){let at=I.updateRanges;if(at.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,w.width,w.height,H,tt,w.data);else{at.sort((vt,N)=>vt.start-N.start);let ht=0;for(let vt=1;vt<at.length;vt++){let N=at[ht],Z=at[vt],et=N.start+N.count,st=Gt(Z.start,w.width,4),ft=Gt(N.start,w.width,4);Z.start<=et+1&&st===ft&&Gt(Z.start+Z.count-1,w.width,4)===st?N.count=Math.max(N.count,Z.start+Z.count-N.start):(++ht,at[ht]=Z)}at.length=ht+1;let K=e.getParameter(i.UNPACK_ROW_LENGTH),j=e.getParameter(i.UNPACK_SKIP_PIXELS),lt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,w.width);for(let vt=0,N=at.length;vt<N;vt++){let Z=at[vt],et=Math.floor(Z.start/4),st=Math.ceil(Z.count/4),ft=et%w.width,pt=Math.floor(et/w.width),It=st,nt=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,ft),e.pixelStorei(i.UNPACK_SKIP_ROWS,pt),e.texSubImage2D(i.TEXTURE_2D,0,ft,pt,It,nt,H,tt,w.data)}I.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,K),e.pixelStorei(i.UNPACK_SKIP_PIXELS,j),e.pixelStorei(i.UNPACK_SKIP_ROWS,lt)}}function de(I,w,H){let tt=i.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(tt=i.TEXTURE_2D_ARRAY),w.isData3DTexture&&(tt=i.TEXTURE_3D);let Q=ee(I,w),at=w.source;e.bindTexture(tt,I.__webglTexture,i.TEXTURE0+H);let ht=n.get(at);if(at.version!==ht.__version||Q===!0){if(e.activeTexture(i.TEXTURE0+H),(typeof ImageBitmap<"u"&&w.image instanceof ImageBitmap)===!1){let nt=qt.getPrimaries(qt.workingColorSpace),zt=w.colorSpace===bn?null:qt.getPrimaries(w.colorSpace),bt=w.colorSpace===bn||nt===zt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,bt)}e.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment);let j=S(w.image,!1,s.maxTextureSize);j=Pt(w,j);let lt=r.convert(w.format,w.colorSpace),vt=r.convert(w.type),N=b(w.internalFormat,lt,vt,w.normalized,w.colorSpace,w.isVideoTexture);Zt(tt,w);let Z,et=w.mipmaps,st=w.isVideoTexture!==!0,ft=ht.__version===void 0||Q===!0,pt=at.dataReady,It=C(w,j);if(w.isDepthTexture)N=_(w.format===Nn,w.type),ft&&(st?e.texStorage2D(i.TEXTURE_2D,1,N,j.width,j.height):e.texImage2D(i.TEXTURE_2D,0,N,j.width,j.height,0,lt,vt,null));else if(w.isDataTexture)if(et.length>0){st&&ft&&e.texStorage2D(i.TEXTURE_2D,It,N,et[0].width,et[0].height);for(let nt=0,zt=et.length;nt<zt;nt++)Z=et[nt],st?pt&&e.texSubImage2D(i.TEXTURE_2D,nt,0,0,Z.width,Z.height,lt,vt,Z.data):e.texImage2D(i.TEXTURE_2D,nt,N,Z.width,Z.height,0,lt,vt,Z.data);w.generateMipmaps=!1}else st?(ft&&e.texStorage2D(i.TEXTURE_2D,It,N,j.width,j.height),pt&&ve(w,j,lt,vt)):e.texImage2D(i.TEXTURE_2D,0,N,j.width,j.height,0,lt,vt,j.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){st&&ft&&e.texStorage3D(i.TEXTURE_2D_ARRAY,It,N,et[0].width,et[0].height,j.depth);for(let nt=0,zt=et.length;nt<zt;nt++)if(Z=et[nt],w.format!==Sn)if(lt!==null)if(st){if(pt)if(w.layerUpdates.size>0){let bt=Ol(Z.width,Z.height,w.format,w.type);for(let mt of w.layerUpdates){let kt=Z.data.subarray(mt*bt/Z.data.BYTES_PER_ELEMENT,(mt+1)*bt/Z.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,nt,0,0,mt,Z.width,Z.height,1,lt,kt)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,nt,0,0,0,Z.width,Z.height,j.depth,lt,Z.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,nt,N,Z.width,Z.height,j.depth,0,Z.data,0,0);else Nt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else st?pt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,nt,0,0,0,Z.width,Z.height,j.depth,lt,vt,Z.data):e.texImage3D(i.TEXTURE_2D_ARRAY,nt,N,Z.width,Z.height,j.depth,0,lt,vt,Z.data);w.layerUpdates.size>0&&w.clearLayerUpdates()}else{st&&ft&&e.texStorage2D(i.TEXTURE_2D,It,N,et[0].width,et[0].height);for(let nt=0,zt=et.length;nt<zt;nt++)Z=et[nt],w.format!==Sn?lt!==null?st?pt&&e.compressedTexSubImage2D(i.TEXTURE_2D,nt,0,0,Z.width,Z.height,lt,Z.data):e.compressedTexImage2D(i.TEXTURE_2D,nt,N,Z.width,Z.height,0,Z.data):Nt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):st?pt&&e.texSubImage2D(i.TEXTURE_2D,nt,0,0,Z.width,Z.height,lt,vt,Z.data):e.texImage2D(i.TEXTURE_2D,nt,N,Z.width,Z.height,0,lt,vt,Z.data)}else if(w.isDataArrayTexture)if(st){if(ft&&e.texStorage3D(i.TEXTURE_2D_ARRAY,It,N,j.width,j.height,j.depth),pt)if(w.layerUpdates.size>0){let nt=Ol(j.width,j.height,w.format,w.type);for(let zt of w.layerUpdates){let bt=j.data.subarray(zt*nt/j.data.BYTES_PER_ELEMENT,(zt+1)*nt/j.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,zt,j.width,j.height,1,lt,vt,bt)}w.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,j.width,j.height,j.depth,lt,vt,j.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,N,j.width,j.height,j.depth,0,lt,vt,j.data);else if(w.isData3DTexture)st?(ft&&e.texStorage3D(i.TEXTURE_3D,It,N,j.width,j.height,j.depth),pt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,j.width,j.height,j.depth,lt,vt,j.data)):e.texImage3D(i.TEXTURE_3D,0,N,j.width,j.height,j.depth,0,lt,vt,j.data);else if(w.isFramebufferTexture){if(ft)if(st)e.texStorage2D(i.TEXTURE_2D,It,N,j.width,j.height);else{let nt=j.width,zt=j.height;for(let bt=0;bt<It;bt++)e.texImage2D(i.TEXTURE_2D,bt,N,nt,zt,0,lt,vt,null),nt>>=1,zt>>=1}}else if(w.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let nt=i.canvas;if(nt.getAttribute("content")!=="drawable"&&nt.setAttribute("content","drawable"),j.hasAttribute("drawable")||j.setAttribute("drawable",""),j.parentNode!==nt){nt.appendChild(j),p.add(w),nt.onpaint=kt=>{let ye=kt.changedElements;for(let pn of p)ye.includes(pn.image)&&(pn.needsUpdate=!0)},nt.requestPaint();return}let zt;try{zt=nt.getElementImageDefaultSize(j)}catch(kt){if(kt.name!=="InvalidStateError")throw kt;nt.requestPaint();return}let bt=Math.ceil(zt.width),mt=Math.ceil(zt.height);if(bt===0||mt===0)return;(ft||I.__width!==bt||I.__height!==mt)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,bt,mt,0,i.RGBA,i.UNSIGNED_BYTE,null),I.__width=bt,I.__height=mt),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,j,{width:bt,height:mt}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(et.length>0){if(st&&ft){let nt=Ot(et[0]);e.texStorage2D(i.TEXTURE_2D,It,N,nt.width,nt.height)}for(let nt=0,zt=et.length;nt<zt;nt++)Z=et[nt],st?pt&&e.texSubImage2D(i.TEXTURE_2D,nt,0,0,lt,vt,Z):e.texImage2D(i.TEXTURE_2D,nt,N,lt,vt,Z);w.generateMipmaps=!1}else if(st){if(ft){let nt=Ot(j);e.texStorage2D(i.TEXTURE_2D,It,N,nt.width,nt.height)}pt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,lt,vt,j)}else e.texImage2D(i.TEXTURE_2D,0,N,lt,vt,j);v(w)&&w.mipmapsAutoUpdate===!0&&y(tt),ht.__version=at.version,w.onUpdate&&w.onUpdate(w)}I.__version=w.version}function sn(I,w,H){if(w.image.length!==6)return;let tt=ee(I,w),Q=w.source;e.bindTexture(i.TEXTURE_CUBE_MAP,I.__webglTexture,i.TEXTURE0+H);let at=n.get(Q);if(Q.version!==at.__version||tt===!0){e.activeTexture(i.TEXTURE0+H);let ht=qt.getPrimaries(qt.workingColorSpace),K=w.colorSpace===bn?null:qt.getPrimaries(w.colorSpace),j=w.colorSpace===bn||ht===K?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,j);let lt=w.isCompressedTexture||w.image[0].isCompressedTexture,vt=w.image[0]&&w.image[0].isDataTexture,N=[];for(let mt=0;mt<6;mt++)!lt&&!vt?N[mt]=S(w.image[mt],!0,s.maxCubemapSize):N[mt]=vt?w.image[mt].image:w.image[mt],N[mt]=Pt(w,N[mt]);let Z=N[0],et=r.convert(w.format,w.colorSpace),st=r.convert(w.type),ft=b(w.internalFormat,et,st,w.normalized,w.colorSpace),pt=w.isVideoTexture!==!0,It=at.__version===void 0||tt===!0,nt=Q.dataReady,zt=C(w,Z);Zt(i.TEXTURE_CUBE_MAP,w);let bt;if(w.isDepthTexture){if(ft=_(w.format===Nn,w.type),It)if(pt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,ft,Z.width,Z.height);else for(let mt=0;mt<6;mt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,0,ft,Z.width,Z.height,0,et,st,null)}else if(lt){pt&&It&&e.texStorage2D(i.TEXTURE_CUBE_MAP,zt,ft,Z.width,Z.height);for(let mt=0;mt<6;mt++){bt=N[mt].mipmaps;for(let kt=0;kt<bt.length;kt++){let ye=bt[kt];w.format!==Sn?et!==null?pt?nt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,kt,0,0,ye.width,ye.height,et,ye.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,kt,ft,ye.width,ye.height,0,ye.data):Nt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):pt?nt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,kt,0,0,ye.width,ye.height,et,st,ye.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,kt,ft,ye.width,ye.height,0,et,st,ye.data)}}}else{if(bt=w.mipmaps,pt&&It){bt.length>0&&zt++;let mt=Ot(N[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,zt,ft,mt.width,mt.height)}for(let mt=0;mt<6;mt++)if(vt){pt?nt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,0,0,0,N[mt].width,N[mt].height,et,st,N[mt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,0,ft,N[mt].width,N[mt].height,0,et,st,N[mt].data);for(let kt=0;kt<bt.length;kt++){let pn=bt[kt].image[mt].image;pt?nt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,kt+1,0,0,pn.width,pn.height,et,st,pn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,kt+1,ft,pn.width,pn.height,0,et,st,pn.data)}}else{pt?nt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,0,0,0,et,st,N[mt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,0,ft,et,st,N[mt]);for(let kt=0;kt<bt.length;kt++){let ye=bt[kt];pt?nt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,kt+1,0,0,et,st,ye.image[mt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,kt+1,ft,et,st,ye.image[mt])}}}v(w)&&w.mipmapsAutoUpdate===!0&&y(i.TEXTURE_CUBE_MAP),at.__version=Q.version,w.onUpdate&&w.onUpdate(w)}I.__version=w.version}function ae(I,w,H,tt,Q,at){let ht=r.convert(H.format,H.colorSpace),K=r.convert(H.type),j=b(H.internalFormat,ht,K,H.normalized,H.colorSpace),lt=n.get(w),vt=n.get(H);if(vt.__renderTarget=w,!lt.__hasExternalTextures){let N=Math.max(1,w.width>>at),Z=Math.max(1,w.height>>at);Q===i.TEXTURE_3D||Q===i.TEXTURE_2D_ARRAY?e.texImage3D(Q,at,j,N,Z,w.depth,0,ht,K,null):e.texImage2D(Q,at,j,N,Z,0,ht,K,null)}e.bindFramebuffer(i.FRAMEBUFFER,I),ct(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,tt,Q,vt.__webglTexture,0,ce(w)):(Q===i.TEXTURE_2D||Q>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,tt,Q,vt.__webglTexture,at),e.bindFramebuffer(i.FRAMEBUFFER,null)}function fn(I,w,H){if(i.bindRenderbuffer(i.RENDERBUFFER,I),w.depthBuffer){let tt=w.depthTexture,Q=tt&&tt.isDepthTexture?tt.type:null,at=_(w.stencilBuffer,Q),ht=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;ct(w)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ce(w),at,w.width,w.height):H?i.renderbufferStorageMultisample(i.RENDERBUFFER,ce(w),at,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,at,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ht,i.RENDERBUFFER,I)}else{let tt=w.textures;for(let Q=0;Q<tt.length;Q++){let at=tt[Q],ht=r.convert(at.format,at.colorSpace),K=r.convert(at.type),j=b(at.internalFormat,ht,K,at.normalized,at.colorSpace);ct(w)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ce(w),j,w.width,w.height):H?i.renderbufferStorageMultisample(i.RENDERBUFFER,ce(w),j,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,j,w.width,w.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ce(I,w,H){let tt=w.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,I),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let Q=n.get(w.depthTexture);Q.__renderTarget=w;let at=tt?w.depthTexture.image[0]:w.depthTexture.image;(!Q.__webglTexture||at.width!==w.width||at.height!==w.height)&&(at.width=w.width,at.height=w.height,w.depthTexture.needsUpdate=!0),tt?rt(w.depthTexture,0):ot(w.depthTexture,0);let ht=Q.__webglTexture,K=ce(w),j=tt?i.TEXTURE_CUBE_MAP_POSITIVE_X+H:i.TEXTURE_2D,lt=w.depthTexture.format===Nn?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(w.depthTexture.format===Pn)ct(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,lt,j,ht,0,K):i.framebufferTexture2D(i.FRAMEBUFFER,lt,j,ht,0);else if(w.depthTexture.format===Nn)ct(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,lt,j,ht,0,K):i.framebufferTexture2D(i.FRAMEBUFFER,lt,j,ht,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Ye(I){let w=n.get(I),H=I.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==I.depthTexture){let tt=I.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),tt){let Q=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,tt.removeEventListener("dispose",Q)};tt.addEventListener("dispose",Q),w.__depthDisposeCallback=Q}w.__boundDepthTexture=tt}if(I.depthTexture&&!w.__autoAllocateDepthBuffer)if(H)for(let tt=0;tt<6;tt++)Ce(w.__webglFramebuffer[tt],I,tt);else I.texture.mipmaps.length>0?Ce(w.__webglFramebuffer[0],I,0):Ce(w.__webglFramebuffer,I,0);else if(H){w.__webglDepthbuffer=[];for(let tt=0;tt<6;tt++)if(e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[tt]),w.__webglDepthbuffer[tt]===void 0)w.__webglDepthbuffer[tt]=i.createRenderbuffer(),fn(w.__webglDepthbuffer[tt],I,!1);else{let Q=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,at=w.__webglDepthbuffer[tt];i.bindRenderbuffer(i.RENDERBUFFER,at),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,at)}}else if(I.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=i.createRenderbuffer(),fn(w.__webglDepthbuffer,I,!1);else{let Q=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,at=w.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,at),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,at)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function rn(I,w,H){let tt=n.get(I);w!==void 0&&ae(tt.__webglFramebuffer,I,I.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),H!==void 0&&Ye(I)}function on(I){let w=I.texture,H=n.get(I),tt=n.get(w);I.addEventListener("dispose",L),P(I);let Q=I.textures,at=I.isWebGLCubeRenderTarget===!0,ht=Q.length>1;if(ht||(tt.__webglTexture===void 0&&(tt.__webglTexture=i.createTexture()),tt.__version=w.version,o.memory.textures++),at){H.__webglFramebuffer=[];for(let K=0;K<6;K++)if(w.mipmaps.length>0){H.__webglFramebuffer[K]=[];for(let j=0;j<w.mipmaps.length;j++)H.__webglFramebuffer[K][j]=i.createFramebuffer()}else H.__webglFramebuffer[K]=i.createFramebuffer()}else{if(w.mipmaps.length>0){H.__webglFramebuffer=[];for(let K=0;K<w.mipmaps.length;K++)H.__webglFramebuffer[K]=i.createFramebuffer()}else H.__webglFramebuffer=i.createFramebuffer();if(ht)for(let K=0,j=Q.length;K<j;K++){let lt=n.get(Q[K]);lt.__webglTexture===void 0&&(lt.__webglTexture=i.createTexture(),o.memory.textures++)}if(I.samples>0&&ct(I)===!1){H.__webglMultisampledFramebuffer=i.createFramebuffer(),H.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let K=0;K<Q.length;K++){let j=Q[K];H.__webglColorRenderbuffer[K]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,H.__webglColorRenderbuffer[K]);let lt=r.convert(j.format,j.colorSpace),vt=r.convert(j.type),N=b(j.internalFormat,lt,vt,j.normalized,j.colorSpace,I.isXRRenderTarget===!0),Z=ce(I);i.renderbufferStorageMultisample(i.RENDERBUFFER,Z,N,I.width,I.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+K,i.RENDERBUFFER,H.__webglColorRenderbuffer[K])}i.bindRenderbuffer(i.RENDERBUFFER,null),I.depthBuffer&&(H.__webglDepthRenderbuffer=i.createRenderbuffer(),fn(H.__webglDepthRenderbuffer,I,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(at){e.bindTexture(i.TEXTURE_CUBE_MAP,tt.__webglTexture),Zt(i.TEXTURE_CUBE_MAP,w);for(let K=0;K<6;K++)if(w.mipmaps.length>0)for(let j=0;j<w.mipmaps.length;j++)ae(H.__webglFramebuffer[K][j],I,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+K,j);else ae(H.__webglFramebuffer[K],I,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+K,0);v(w)?y(i.TEXTURE_CUBE_MAP):w.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),e.unbindTexture()}else if(ht){for(let K=0,j=Q.length;K<j;K++){let lt=Q[K],vt=n.get(lt),N=i.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(N=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(N,vt.__webglTexture),Zt(N,lt),ae(H.__webglFramebuffer,I,lt,i.COLOR_ATTACHMENT0+K,N,0),v(lt)&&y(N)}e.unbindTexture()}else{let K=i.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(K=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(K,tt.__webglTexture),Zt(K,w),w.mipmaps.length>0)for(let j=0;j<w.mipmaps.length;j++)ae(H.__webglFramebuffer[j],I,w,i.COLOR_ATTACHMENT0,K,j);else ae(H.__webglFramebuffer,I,w,i.COLOR_ATTACHMENT0,K,0);v(w)?y(K):w.mipmaps.length>0&&i.texParameteri(K,i.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),e.unbindTexture()}I.depthBuffer&&Ye(I)}function k(I){let w=I.textures;for(let H=0,tt=w.length;H<tt;H++){let Q=w[H];if(v(Q)&&Q.mipmapsAutoUpdate===!0){let at=T(I),ht=n.get(Q).__webglTexture;e.bindTexture(at,ht),y(at),e.unbindTexture()}}}let an=[];function le(I){if(I.samples>0){if(ct(I)===!1){let w=I.textures,H=I.width,tt=I.height,Q=i.COLOR_BUFFER_BIT,at=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ht=n.get(I),K=w.length>1;if(K)for(let lt=0;lt<w.length;lt++)e.bindFramebuffer(i.FRAMEBUFFER,ht.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+lt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,ht.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+lt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,ht.__webglMultisampledFramebuffer),I.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ht.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ht.__webglFramebuffer);for(let lt=0;lt<w.length;lt++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(Q|=i.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(Q|=i.STENCIL_BUFFER_BIT)),K){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ht.__webglColorRenderbuffer[lt]);let vt=n.get(w[lt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,vt,0)}i.blitFramebuffer(0,0,H,tt,0,0,H,tt,Q,i.NEAREST),l===!0&&(an.length=0,an.push(i.COLOR_ATTACHMENT0+lt),I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&an.push(at),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,an))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),K)for(let lt=0;lt<w.length;lt++){e.bindFramebuffer(i.FRAMEBUFFER,ht.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+lt,i.RENDERBUFFER,ht.__webglColorRenderbuffer[lt]);let vt=n.get(w[lt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,ht.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+lt,i.TEXTURE_2D,vt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ht.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&l){let w=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[w])}}}function ce(I){return Math.min(s.maxSamples,I.samples)}function ct(I){let w=n.get(I);return I.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function Se(I){let w=o.render.frame;h.get(I)!==w&&(h.set(I,w),I.update())}function Pt(I,w){let H=I.colorSpace,tt=I.format,Q=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||H!==Mi&&H!==bn&&(qt.getTransfer(H)===Kt?(tt!==Sn||Q!==Ne)&&Nt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ct("WebGLTextures: Unsupported texture color space:",H)),w}function Ot(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(c.width=I.naturalWidth||I.width,c.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(c.width=I.displayWidth,c.height=I.displayHeight):(c.width=I.width,c.height=I.height),c}this.allocateTextureUnit=wt,this.resetTextureUnits=q,this.getTextureUnits=J,this.setTextureUnits=it,this.setTexture2D=ot,this.setTexture2DArray=_t,this.setTexture3D=At,this.setTextureCube=rt,this.rebindTextures=rn,this.setupRenderTarget=on,this.updateRenderTargetMipmap=k,this.updateMultisampleRenderTarget=le,this.setupDepthRenderbuffer=Ye,this.setupFrameBufferTexture=ae,this.useMultisampledRTT=ct,this.dispose=U}function $g(i,t){function e(n,s=bn){let r,o=qt.getTransfer(s);if(n===Ne)return i.UNSIGNED_BYTE;if(n===yo)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Mo)return i.UNSIGNED_SHORT_5_5_5_1;if(n===bl)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===wl)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Ml)return i.BYTE;if(n===Sl)return i.SHORT;if(n===os)return i.UNSIGNED_SHORT;if(n===vo)return i.INT;if(n===en)return i.UNSIGNED_INT;if(n===dn)return i.FLOAT;if(n===We)return i.HALF_FLOAT;if(n===Al)return i.ALPHA;if(n===Tl)return i.RGB;if(n===Sn)return i.RGBA;if(n===Pn)return i.DEPTH_COMPONENT;if(n===Nn)return i.DEPTH_STENCIL;if(n===El)return i.RED;if(n===So)return i.RED_INTEGER;if(n===ci)return i.RG;if(n===bo)return i.RG_INTEGER;if(n===wo)return i.RGBA_INTEGER;if(n===qs||n===Ys||n===$s||n===Zs)if(o===Kt)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===qs)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ys)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===$s)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Zs)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===qs)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ys)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===$s)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Zs)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ao||n===To||n===Eo||n===Co)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Ao)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===To)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Eo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Co)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ro||n===Po||n===Io||n===Lo||n===Do||n===Js||n===No)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Ro||n===Po)return o===Kt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Io)return o===Kt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Lo)return r.COMPRESSED_R11_EAC;if(n===Do)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Js)return r.COMPRESSED_RG11_EAC;if(n===No)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Uo||n===Fo||n===Oo||n===Bo||n===zo||n===ko||n===Vo||n===Go||n===Ho||n===Wo||n===Xo||n===qo||n===Yo||n===$o)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Uo)return o===Kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Fo)return o===Kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Oo)return o===Kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Bo)return o===Kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===zo)return o===Kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ko)return o===Kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Vo)return o===Kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Go)return o===Kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ho)return o===Kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Wo)return o===Kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Xo)return o===Kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===qo)return o===Kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Yo)return o===Kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===$o)return o===Kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Zo||n===Jo||n===Ko)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Zo)return o===Kt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Jo)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ko)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===jo||n===Qo||n===Ks||n===ta)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===jo)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Qo)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ks)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===ta)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ci?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Zg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Jg=`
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

}`,jl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Ds(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new _e({vertexShader:Zg,fragmentShader:Jg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ge(new Xn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ql=class extends In{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,p=null,d=null,f=null,g=null,x=typeof XRWebGLBinding<"u",u=new jl,m={},S=e.getContextAttributes(),v=null,y=null,T=[],b=[],_=new Bt,C=null,P=null,R=new Be;R.viewport=new Qt;let M=new Be;M.viewport=new Qt;let L=[R,M],E=new go,D=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let ot=T[Y];return ot===void 0&&(ot=new ji,T[Y]=ot),ot.getTargetRaySpace()},this.getControllerGrip=function(Y){let ot=T[Y];return ot===void 0&&(ot=new ji,T[Y]=ot),ot.getGripSpace()},this.getHand=function(Y){let ot=T[Y];return ot===void 0&&(ot=new ji,T[Y]=ot),ot.getHandSpace()};function B(Y){let ot=b.indexOf(Y.inputSource);if(ot===-1)return;let _t=T[ot];_t!==void 0&&(_t.update(Y.inputSource,Y.frame,c||o),_t.dispatchEvent({type:Y.type,data:Y.inputSource}))}function O(){s.removeEventListener("select",B),s.removeEventListener("selectstart",B),s.removeEventListener("selectend",B),s.removeEventListener("squeeze",B),s.removeEventListener("squeezestart",B),s.removeEventListener("squeezeend",B),s.removeEventListener("end",O),s.removeEventListener("inputsourceschange",z);for(let Y=0;Y<T.length;Y++){let ot=b[Y];ot!==null&&(b[Y]=null,T[Y].disconnect(ot))}D=null,U=null,u.reset();for(let Y in m)delete m[Y];if(t.setRenderTarget(v),f=null,d=null,p=null,s=null,y=null,wt.stop(),n.isPresenting=!1,t.setPixelRatio(C),t.setSize(_.width,_.height,!1),P!==null){let Y=P.camera;Y.fov=P.fov,Y.zoom=P.zoom,Y.updateProjectionMatrix(),P=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){r=Y,n.isPresenting===!0&&Nt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){a=Y,n.isPresenting===!0&&Nt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(Y){c=Y},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return p===null&&x&&(p=new XRWebGLBinding(s,e)),p},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(Y){if(s=Y,s!==null){if(v=t.getRenderTarget(),s.addEventListener("select",B),s.addEventListener("selectstart",B),s.addEventListener("selectend",B),s.addEventListener("squeeze",B),s.addEventListener("squeezestart",B),s.addEventListener("squeezeend",B),s.addEventListener("end",O),s.addEventListener("inputsourceschange",z),S.xrCompatible!==!0&&await e.makeXRCompatible(),C=t.getPixelRatio(),t.getSize(_),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let _t=null,At=null,rt=null;S.depth&&(rt=S.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,_t=S.stencil?Nn:Pn,At=S.stencil?Ci:en);let Rt={colorFormat:e.RGBA8,depthFormat:rt,scaleFactor:r};p=this.getBinding(),d=p.createProjectionLayer(Rt),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),y=new Ee(d.textureWidth,d.textureHeight,{format:Sn,type:Ne,depthTexture:new Mn(d.textureWidth,d.textureHeight,At,void 0,void 0,void 0,void 0,void 0,void 0,_t),stencilBuffer:S.stencil,colorSpace:t.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let _t={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,_t),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new Ee(f.framebufferWidth,f.framebufferHeight,{format:Sn,type:Ne,colorSpace:t.outputColorSpace,stencilBuffer:S.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),wt.setContext(s),wt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return u.getDepthTexture()};function z(Y){for(let ot=0;ot<Y.removed.length;ot++){let _t=Y.removed[ot],At=b.indexOf(_t);At>=0&&(b[At]=null,T[At].disconnect(_t))}for(let ot=0;ot<Y.added.length;ot++){let _t=Y.added[ot],At=b.indexOf(_t);if(At===-1){for(let Rt=0;Rt<T.length;Rt++)if(Rt>=b.length){b.push(_t),At=Rt;break}else if(b[Rt]===null){b[Rt]=_t,At=Rt;break}if(At===-1)break}let rt=T[At];rt&&rt.connect(_t)}}function V(Y,ot){ot===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(ot.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(s===null)return;let ot=Y.near,_t=Y.far;u.texture!==null&&(u.depthNear>0&&(ot=u.depthNear),u.depthFar>0&&(_t=u.depthFar)),E.near=M.near=R.near=ot,E.far=M.far=R.far=_t,(D!==E.near||U!==E.far)&&(s.updateRenderState({depthNear:E.near,depthFar:E.far}),D=E.near,U=E.far),E.layers.mask=Y.layers.mask|6,R.layers.mask=E.layers.mask&-5,M.layers.mask=E.layers.mask&-3;let At=Y.parent,rt=E.cameras;V(E,At);for(let Rt=0;Rt<rt.length;Rt++)V(rt[Rt],At);E.projectionMatrix.copy(R.projectionMatrix),E.projectionMatrixInverse.copy(R.projectionMatrixInverse),P===null&&Y.isPerspectiveCamera&&(P={camera:Y,fov:Y.fov,zoom:Y.zoom}),q(Y,E,At)};function q(Y,ot,_t){_t===null?Y.matrix.copy(ot.matrixWorld):(Y.matrix.copy(_t.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(ot.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(ot.projectionMatrix),Y.projectionMatrixInverse.copy(ot.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=Zr*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return E},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(Y){l=Y,d!==null&&(d.fixedFoveation=Y),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Y)},this.hasDepthSensing=function(){return u.texture!==null},this.getDepthSensingMesh=function(){return u.getMesh(E)},this.getCameraTexture=function(Y){return m[Y]};let J=null;function it(Y,ot){if(h=ot.getViewerPose(c||o),g=ot,h!==null){let _t=h.views;f!==null&&(t.setRenderTargetFramebuffer(y,f.framebuffer),t.setRenderTarget(y));let At=!1;_t.length!==E.cameras.length&&(E.cameras.length=0,At=!0);for(let Et=0;Et<_t.length;Et++){let Zt=_t[Et],ee=null;if(f!==null)ee=f.getViewport(Zt);else{let ve=p.getViewSubImage(d,Zt);ee=ve.viewport,Et===0&&(t.setRenderTargetTextures(y,ve.colorTexture,ve.depthStencilTexture),t.setRenderTarget(y))}let Gt=L[Et];Gt===void 0&&(Gt=new Be,Gt.layers.enable(Et),Gt.viewport=new Qt,L[Et]=Gt),Gt.matrix.fromArray(Zt.transform.matrix),Gt.matrix.decompose(Gt.position,Gt.quaternion,Gt.scale),Gt.projectionMatrix.fromArray(Zt.projectionMatrix),Gt.projectionMatrixInverse.copy(Gt.projectionMatrix).invert(),Gt.viewport.set(ee.x,ee.y,ee.width,ee.height),Et===0&&(E.matrix.copy(Gt.matrix),E.matrix.decompose(E.position,E.quaternion,E.scale)),At===!0&&E.cameras.push(Gt)}let rt=s.enabledFeatures;if(rt&&rt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){p=n.getBinding();let Et=p.getDepthInformation(_t[0]);Et&&Et.isValid&&Et.texture&&u.init(Et,s.renderState)}if(rt&&rt.includes("camera-access")&&x){t.state.unbindTexture(),p=n.getBinding();for(let Et=0;Et<_t.length;Et++){let Zt=_t[Et].camera;if(Zt){let ee=m[Zt];ee||(ee=new Ds,m[Zt]=ee);let Gt=p.getCameraImage(Zt);ee.sourceTexture=Gt}}}}for(let _t=0;_t<T.length;_t++){let At=b[_t],rt=T[_t];At!==null&&rt!==void 0&&rt.update(At,ot,c||o)}J&&J(Y,ot),ot.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ot}),g=null}let wt=new lu;wt.setAnimationLoop(it),this.setAnimationLoop=function(Y){J=Y},this.dispose=function(){}}},Kg=new Ht,xu=new Ut;xu.set(-1,0,0,0,1,0,0,0,1);function jg(i,t){function e(u,m){u.matrixAutoUpdate===!0&&u.updateMatrix(),m.value.copy(u.matrix)}function n(u,m){m.color.getRGB(u.fogColor.value,Nl(i)),m.isFog?(u.fogNear.value=m.near,u.fogFar.value=m.far):m.isFogExp2&&(u.fogDensity.value=m.density)}function s(u,m,S,v,y){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(u,m):m.isMeshLambertMaterial?(r(u,m),m.envMap&&(u.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(u,m),p(u,m)):m.isMeshPhongMaterial?(r(u,m),h(u,m),m.envMap&&(u.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(u,m),d(u,m),m.isMeshPhysicalMaterial&&f(u,m,y)):m.isMeshMatcapMaterial?(r(u,m),g(u,m)):m.isMeshDepthMaterial?r(u,m):m.isMeshDistanceMaterial?(r(u,m),x(u,m)):m.isMeshNormalMaterial?r(u,m):m.isLineBasicMaterial?(o(u,m),m.isLineDashedMaterial&&a(u,m)):m.isPointsMaterial?l(u,m,S,v):m.isSpriteMaterial?c(u,m):m.isShadowMaterial?(u.color.value.copy(m.color),u.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(u,m){u.opacity.value=m.opacity,m.color&&u.diffuse.value.copy(m.color),m.emissive&&u.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(u.map.value=m.map,e(m.map,u.mapTransform)),m.alphaMap&&(u.alphaMap.value=m.alphaMap,e(m.alphaMap,u.alphaMapTransform)),m.bumpMap&&(u.bumpMap.value=m.bumpMap,e(m.bumpMap,u.bumpMapTransform),u.bumpScale.value=m.bumpScale,m.side===ke&&(u.bumpScale.value*=-1)),m.normalMap&&(u.normalMap.value=m.normalMap,e(m.normalMap,u.normalMapTransform),u.normalScale.value.copy(m.normalScale),m.side===ke&&u.normalScale.value.negate()),m.displacementMap&&(u.displacementMap.value=m.displacementMap,e(m.displacementMap,u.displacementMapTransform),u.displacementScale.value=m.displacementScale,u.displacementBias.value=m.displacementBias),m.emissiveMap&&(u.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,u.emissiveMapTransform)),m.specularMap&&(u.specularMap.value=m.specularMap,e(m.specularMap,u.specularMapTransform)),m.alphaTest>0&&(u.alphaTest.value=m.alphaTest);let S=t.get(m),v=S.envMap,y=S.envMapRotation;v&&(u.envMap.value=v,u.envMapRotation.value.setFromMatrix4(Kg.makeRotationFromEuler(y)).transpose(),v.isCubeTexture&&v.isRenderTargetTexture===!1&&u.envMapRotation.value.premultiply(xu),u.reflectivity.value=m.reflectivity,u.ior.value=m.ior,u.refractionRatio.value=m.refractionRatio),m.lightMap&&(u.lightMap.value=m.lightMap,u.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,u.lightMapTransform)),m.aoMap&&(u.aoMap.value=m.aoMap,u.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,u.aoMapTransform))}function o(u,m){u.diffuse.value.copy(m.color),u.opacity.value=m.opacity,m.map&&(u.map.value=m.map,e(m.map,u.mapTransform))}function a(u,m){u.dashSize.value=m.dashSize,u.totalSize.value=m.dashSize+m.gapSize,u.scale.value=m.scale}function l(u,m,S,v){u.diffuse.value.copy(m.color),u.opacity.value=m.opacity,u.size.value=m.size*S,u.scale.value=v*.5,m.map&&(u.map.value=m.map,e(m.map,u.uvTransform)),m.alphaMap&&(u.alphaMap.value=m.alphaMap,e(m.alphaMap,u.alphaMapTransform)),m.alphaTest>0&&(u.alphaTest.value=m.alphaTest)}function c(u,m){u.diffuse.value.copy(m.color),u.opacity.value=m.opacity,u.rotation.value=m.rotation,m.map&&(u.map.value=m.map,e(m.map,u.mapTransform)),m.alphaMap&&(u.alphaMap.value=m.alphaMap,e(m.alphaMap,u.alphaMapTransform)),m.alphaTest>0&&(u.alphaTest.value=m.alphaTest)}function h(u,m){u.specular.value.copy(m.specular),u.shininess.value=Math.max(m.shininess,1e-4)}function p(u,m){m.gradientMap&&(u.gradientMap.value=m.gradientMap)}function d(u,m){u.metalness.value=m.metalness,m.metalnessMap&&(u.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,u.metalnessMapTransform)),u.roughness.value=m.roughness,m.roughnessMap&&(u.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,u.roughnessMapTransform)),m.envMap&&(u.envMapIntensity.value=m.envMapIntensity)}function f(u,m,S){u.ior.value=m.ior,m.diffuseRoughness>0&&(u.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(u.diffuseRoughnessMap.value=m.diffuseRoughnessMap,e(m.diffuseRoughnessMap,u.diffuseRoughnessMapTransform))),m.sheen>0&&(u.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),u.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(u.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,u.sheenColorMapTransform)),m.sheenRoughnessMap&&(u.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,u.sheenRoughnessMapTransform))),m.clearcoat>0&&(u.clearcoat.value=m.clearcoat,u.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(u.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,u.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(u.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,u.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(u.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,u.clearcoatNormalMapTransform),u.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===ke&&u.clearcoatNormalScale.value.negate())),m.dispersion>0&&(u.dispersion.value=m.dispersion),m.retroreflectivity>0&&(u.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(u.iridescence.value=m.iridescence,u.iridescenceIOR.value=m.iridescenceIOR,u.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,u.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(u.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,u.iridescenceMapTransform)),m.iridescenceThicknessMap&&(u.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,u.iridescenceThicknessMapTransform))),m.transmission>0&&(u.transmission.value=m.transmission,u.transmissionSamplerMap.value=S.texture,u.transmissionSamplerSize.value.set(S.width,S.height),m.transmissionMap&&(u.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,u.transmissionMapTransform)),u.thickness.value=m.thickness,m.thicknessMap&&(u.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,u.thicknessMapTransform)),u.attenuationDistance.value=m.attenuationDistance,u.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(u.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(u.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,u.anisotropyMapTransform))),u.specularIntensity.value=m.specularIntensity,u.specularColor.value.copy(m.specularColor),m.specularColorMap&&(u.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,u.specularColorMapTransform)),m.specularIntensityMap&&(u.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,u.specularIntensityMapTransform))}function g(u,m){m.matcap&&(u.matcap.value=m.matcap)}function x(u,m){let S=t.get(m).light;u.referencePosition.value.setFromMatrixPosition(S.matrixWorld),u.nearDistance.value=S.shadow.camera.near,u.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Qg(i,t,e,n){let s={},r={};function o(S,v){let y=v.program;n.uniformBlockBinding(S,y,s[S.id])}function a(S,v){let y=s[S.id];y===void 0&&(g(S),y=l(S),s[S.id]=y,S.addEventListener("dispose",u));let T=v.program;n.updateUBOMapping(S,T);let b=t.render.frame;r[S.id]!==b&&(c(S),r[S.id]=b)}function l(S){let v=i.createBuffer(),y=S.__size,T=S.usage;return i.bindBuffer(i.UNIFORM_BUFFER,v),i.bufferData(i.UNIFORM_BUFFER,y,T),i.bindBuffer(i.UNIFORM_BUFFER,null),v}function c(S){let v=s[S.id],y=S.uniforms,T=S.__cache;i.bindBuffer(i.UNIFORM_BUFFER,v);for(let b=0,_=y.length;b<_;b++){let C=y[b];if(Array.isArray(C))for(let P=0,R=C.length;P<R;P++)h(C[P],b,P,T);else h(C,b,0,T)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(S,v,y,T){if(d(S,v,y,T)===!0){let b=S.__offset,_=S.value;if(Array.isArray(_)){let C=0;for(let P=0;P<_.length;P++){let R=_[P],M=x(R,!0);p(R,S.__data,C),C+=M.storage/Float32Array.BYTES_PER_ELEMENT}}else p(_,S.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,b,S.__data)}}function p(S,v,y){typeof S=="number"||typeof S=="boolean"?v[y]=S:S.isMatrix3?(v[y]=S.elements[0],v[y+1]=S.elements[1],v[y+2]=S.elements[2],v[y+3]=0,v[y+4]=S.elements[3],v[y+5]=S.elements[4],v[y+6]=S.elements[5],v[y+7]=0,v[y+8]=S.elements[6],v[y+9]=S.elements[7],v[y+10]=S.elements[8],v[y+11]=0):ArrayBuffer.isView(S)?v.set(S.subarray(0,v.length-y),y):S.toArray(v,y)}function d(S,v,y,T){let b=S.value,_=v+"_"+y;if(Array.isArray(b)){T[_]===void 0&&(T[_]=[]);let C=T[_],P=!1;for(let R=0;R<b.length;R++)f(b[R],C,R)===!0&&(P=!0);return P}return f(b,T,_)}function f(S,v,y){if(v[y]===void 0)return typeof S=="number"||typeof S=="boolean"?v[y]=S:ArrayBuffer.isView(S)?v[y]=S.slice():v[y]=S.clone(),!0;{let T=v[y];if(typeof S=="number"||typeof S=="boolean"){if(T!==S)return v[y]=S,!0}else{if(ArrayBuffer.isView(S))return!0;if(T.equals(S)===!1)return T.copy(S),!0}}return!1}function g(S){let v=S.uniforms,y=0,T=16;for(let _=0,C=v.length;_<C;_++){let P=Array.isArray(v[_])?v[_]:[v[_]];for(let R=0,M=P.length;R<M;R++){let L=P[R],E=Array.isArray(L.value)?L.value:[L.value],D=Array.isArray(v[_])||Array.isArray(L.value),U=y;for(let O=0,z=E.length;O<z;O++){let V=E[O],q=x(V,D),J=y%T,it=J%q.boundary,wt=J+it;y+=it,wt!==0&&T-wt<q.storage&&(y+=T-wt),O===0&&(U=y),y+=q.storage}let B=L.type==="int"?Int32Array:L.type==="uint"?Uint32Array:Float32Array;L.__data=new B((y-U)/Float32Array.BYTES_PER_ELEMENT),L.__offset=U}}let b=y%T;return b>0&&(y+=T-b),S.__size=y,S.__cache={},this}function x(S,v){let y={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(y.boundary=4,y.storage=4):S.isVector2?(y.boundary=8,y.storage=8):S.isVector3||S.isColor?(y.boundary=16,y.storage=12):S.isVector4?(y.boundary=16,y.storage=16):S.isMatrix3?(y.boundary=16,y.storage=48):S.isMatrix4?(y.boundary=16,y.storage=64):S.isTexture?Nt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(S)?(y.boundary=16,y.storage=S.byteLength):Nt("WebGLRenderer: Unsupported uniform value type.",S),v===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function u(S){let v=S.target;v.removeEventListener("dispose",u),i.deleteBuffer(s[v.id]),delete s[v.id],delete r[v.id]}function m(){for(let S in s)i.deleteBuffer(s[S]);s={},r={}}return{bind:o,update:a,dispose:m}}var t_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Un=null;function e_(){return Un===null&&(Un=new Qr(t_,16,16,ci,We),Un.name="DFG_LUT",Un.minFilter=me,Un.magFilter=me,Un.wrapS=Cn,Un.wrapT=Cn,Un.generateMipmaps=!1,Un.needsUpdate=!0),Un}var aa=class{constructor(t={}){let{canvas:e=Rh(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:d=!1,outputBufferType:f=Ne}=t;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=o;let x=f,u=new Set([wo,bo,So]),m=new Set([Ne,en,os,Ci,yo,Mo]),S=new Uint32Array(4),v=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[],intensity:[]},T=null,b=null,_=[],C=[],P=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=un,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,M=!1,L=null,E=null,D=null,U=null;this._outputColorSpace=Je;let B=0,O=0,z=null,V=-1,q=null,J=new Qt,it=new Qt,wt=null,Y=new Ft(0),ot=0,_t=e.width,At=e.height,rt=1,Rt=null,he=null,Et=new Qt(0,0,_t,At),Zt=new Qt(0,0,_t,At),ee=!1,Gt=new ii,ve=new to,de=!1,sn=!1,ae=new Ht,fn=new G,Ce=new Qt,Ye={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},rn=!1;function on(){return z===null?rt:1}let k=n;function an(A,F){return e.getContext(A,F)}let le,ce,ct,Se,Pt,Ot,I,w,H,tt,Q,at,ht,K,j,lt,vt,N,Z,et,st,ft,pt;try{let A={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:p};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",zt,!1),e.addEventListener("webglcontextrestored",bt,!1),e.addEventListener("webglcontextcreationerror",mt,!1),k===null){let F="webgl2";if(k=an(F,A),k===null)throw an(F)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}It()}catch(A){throw e.removeEventListener("webglcontextlost",zt,!1),e.removeEventListener("webglcontextrestored",bt,!1),e.removeEventListener("webglcontextcreationerror",mt,!1),Ct("WebGLRenderer: "+A.message),A}function It(){le=new d0(k),le.init(),st=new $g(k,le),ce=new e0(k,le,t,st),ct=new qg(k,le),ce.reversedDepthBuffer&&d&&ct.buffers.depth.setReversed(!0),E=k.createFramebuffer(),D=k.createFramebuffer(),U=k.createFramebuffer(),Se=new m0(k),Pt=new Lg,Ot=new Yg(k,le,ct,Pt,ce,st,Se),I=new u0(R),w=new pf(k),ft=new Qm(k,w),H=new f0(k,w,Se,ft),tt=new _0(k,H,w,ft,Se),N=new g0(k,ce,Ot),j=new n0(Pt),Q=new Ig(R,I,le,ce,ft,j),at=new jg(R,Pt),ht=new Ng,K=new kg(le),vt=new jm(R,I,ct,tt,g,l),lt=new Xg(R,tt,ce),pt=new Qg(k,Se,ce,ct),Z=new t0(k,le,Se),et=new p0(k,le,Se),Se.programs=Q.programs,R.capabilities=ce,R.extensions=le,R.properties=Pt,R.renderLists=ht,R.shadowMap=lt,R.state=ct,R.info=Se}x!==Ne&&(P=new v0(x,e.width,e.height,a,s,r));let nt=new Ql(R,k);this.xr=nt,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){let A=le.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=le.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return rt},this.setPixelRatio=function(A){A===void 0||A===rt||(rt=A,this.setSize(_t,At,!1))},this.getSize=function(A){return A.set(_t,At)},this.setSize=function(A,F,$=!0){if(nt.isPresenting){Nt("WebGLRenderer: Can't change size while VR device is presenting.");return}_t=A,At=F,e.width=Math.floor(A*rt),e.height=Math.floor(F*rt),$===!0&&(e.style.width=A+"px",e.style.height=F+"px"),P!==null&&P.setSize(e.width,e.height),this.setViewport(0,0,A,F)},this.getDrawingBufferSize=function(A){return A.set(_t*rt,At*rt).floor()},this.setDrawingBufferSize=function(A,F,$){_t=A,At=F,rt=$,e.width=Math.floor(A*$),e.height=Math.floor(F*$),P!==null&&P.setSize(e.width,e.height),this.setViewport(0,0,A,F)},this.setEffects=function(A){if(x===Ne){Ct("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let F=0;F<A.length;F++)if(A[F].isOutputPass===!0){Nt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}P.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(J)},this.getViewport=function(A){return A.copy(Et)},this.setViewport=function(A,F,$,W){A.isVector4?Et.set(A.x,A.y,A.z,A.w):Et.set(A,F,$,W),ct.viewport(J.copy(Et).multiplyScalar(on()).round())},this.getScissor=function(A){return A.copy(Zt)},this.setScissor=function(A,F,$,W){A.isVector4?Zt.set(A.x,A.y,A.z,A.w):Zt.set(A,F,$,W),ct.scissor(it.copy(Zt).multiplyScalar(on()).round())},this.getScissorTest=function(){return ee},this.setScissorTest=function(A){ct.setScissorTest(ee=A)},this.setOpaqueSort=function(A){Rt=A},this.setTransparentSort=function(A){he=A},this.getClearColor=function(A){return A.copy(vt.getClearColor())},this.setClearColor=function(){vt.setClearColor(...arguments)},this.getClearAlpha=function(){return vt.getClearAlpha()},this.setClearAlpha=function(){vt.setClearAlpha(...arguments)},this.clear=function(A=!0,F=!0,$=!0){let W=0;if(A){let X=!1;if(z!==null){let ut=z.texture.format;X=u.has(ut)}if(X){let ut=z.texture.type,yt=m.has(ut),dt=vt.getClearColor(),xt=vt.getClearAlpha(),Tt=dt.r,Dt=dt.g,Xt=dt.b;yt?(S[0]=Tt,S[1]=Dt,S[2]=Xt,S[3]=xt,k.clearBufferuiv(k.COLOR,0,S)):(v[0]=Tt,v[1]=Dt,v[2]=Xt,v[3]=xt,k.clearBufferiv(k.COLOR,0,v))}else W|=k.COLOR_BUFFER_BIT}F&&(W|=k.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),$&&(W|=k.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),W!==0&&k.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),L=A},this.dispose=function(){e.removeEventListener("webglcontextlost",zt,!1),e.removeEventListener("webglcontextrestored",bt,!1),e.removeEventListener("webglcontextcreationerror",mt,!1),P!==null&&P.dispose(),vt.dispose(),ht.dispose(),K.dispose(),Ot.dispose(),Pt.dispose(),I.dispose(),tt.dispose(),H.dispose(),ft.dispose(),pt.dispose(),Q.dispose(),nt.dispose(),nt.removeEventListener("sessionstart",cc),nt.removeEventListener("sessionend",hc),fi.stop()};function zt(A){A.preventDefault(),Ll("WebGLRenderer: Context Lost."),M=!0}function bt(){Ll("WebGLRenderer: Context Restored."),M=!1;let A=Se.autoReset,F=lt.enabled,$=lt.autoUpdate,W=lt.needsUpdate,X=lt.type;It(),Se.autoReset=A,lt.enabled=F,lt.autoUpdate=$,lt.needsUpdate=W,lt.type=X}function mt(A){Ct("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function kt(A){let F=A.target;F.removeEventListener("dispose",kt),ye(F)}function ye(A){pn(A),Pt.remove(A)}function pn(A){let F=Pt.get(A).programs;F!==void 0&&(F.forEach(function($){Q.releaseProgram($)}),(A.isShaderMaterial||A.isNodeMaterial)&&Q.releaseShaderCache(A))}this.renderBufferDirect=function(A,F,$,W,X,ut){F===null&&(F=Ye);let yt=X.isMesh&&X.matrixWorld.determinantAffine()<0,dt=ed(A,F,$,W,X);ct.setMaterial(W,yt);let xt=$.index,Tt=1;if(W.wireframe===!0){if(xt=H.getWireframeAttribute($),xt===void 0)return;Tt=2}let Dt=$.drawRange,Xt=$.attributes.position,St=Dt.start*Tt,Wt=(Dt.start+Dt.count)*Tt;ut!==null&&(St=Math.max(St,ut.start*Tt),Wt=Math.min(Wt,(ut.start+ut.count)*Tt)),xt!==null?(St=Math.max(St,0),Wt=Math.min(Wt,xt.count)):Xt!=null&&(St=Math.max(St,0),Wt=Math.min(Wt,Xt.count));let fe=Wt-St;if(fe<0||fe===1/0)return;ft.setup(X,W,dt,$,xt);let se,ne=Z;if(xt!==null&&(se=w.get(xt),ne=et,ne.setIndex(se)),X.isMesh)W.wireframe===!0?(ct.setLineWidth(W.wireframeLinewidth*on()),ne.setMode(k.LINES)):ne.setMode(k.TRIANGLES);else if(X.isLine){let Pe=W.linewidth;Pe===void 0&&(Pe=1),ct.setLineWidth(Pe*on()),X.isLineSegments?ne.setMode(k.LINES):X.isLineLoop?ne.setMode(k.LINE_LOOP):ne.setMode(k.LINE_STRIP)}else X.isPoints?ne.setMode(k.POINTS):X.isSprite&&ne.setMode(k.TRIANGLES);if(X.isBatchedMesh)if(le.get("WEBGL_multi_draw"))ne.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{let Pe=X._multiDrawStarts,Mt=X._multiDrawCounts,Oe=X._multiDrawCount,Jt=xt?w.get(xt).bytesPerElement:1,pi=Pt.get(W).currentProgram.getUniforms();for(let Ie=0;Ie<Oe;Ie++)pi.setValue(k,"_gl_DrawID",Ie),ne.render(Pe[Ie]/Jt,Mt[Ie])}else if(X.isInstancedMesh)ne.renderInstances(St,fe,X.count);else if($.isInstancedBufferGeometry){let Pe=$._maxInstanceCount!==void 0?$._maxInstanceCount:1/0,Mt=Math.min($.instanceCount,Pe);ne.renderInstances(St,fe,Mt)}else ne.render(St,fe)};function lc(A,F,$,W){L!==null&&A.isNodeMaterial&&L.setObject(W,A),de===!0&&j.setState(A,$,!1),A.transparent===!0&&A.side===He&&A.forceSinglePass===!1?(A.side=ke,A.needsUpdate=!0,gs(A,F,W),A.side=Dn,A.needsUpdate=!0,gs(A,F,W),A.side=He):gs(A,F,W)}this.compile=function(A,F,$=null){$===null&&($=A),L!==null&&L.renderStart(A,F,$),b=K.get($),b.init(F),C.push(b),$.traverseVisible(function(X){X.isLight&&X.layers.test(F.layers)&&(b.pushLight(X),X.castShadow&&b.pushShadow(X))}),A!==$&&A.traverseVisible(function(X){X.isLight&&X.layers.test(F.layers)&&(b.pushLight(X),X.castShadow&&b.pushShadow(X))}),b.setupLights(),L!==null&&L.updateLights(b.state.lightsArray),sn=this.localClippingEnabled,de=j.init(this.clippingPlanes,sn),de===!0&&j.setGlobalState(this.clippingPlanes,F),L!==null&&lt.render(b.state.shadowsArray,$,F);let W=new Set;return A.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;let ut=X.material;if(ut)if(Array.isArray(ut))for(let yt=0;yt<ut.length;yt++){let dt=ut[yt];lc(dt,$,F,X),W.add(dt)}else lc(ut,$,F,X),W.add(ut)}),b=C.pop(),L!==null&&L.renderEnd(),W},this.compileAsync=function(A,F,$=null){let W=this.compile(A,F,$);return new Promise(X=>{function ut(){if(W.forEach(function(yt){let xt=Pt.get(yt).currentProgram;(xt===void 0||xt.isReady())&&W.delete(yt)}),W.size===0){X(A);return}setTimeout(ut,10)}le.get("KHR_parallel_shader_compile")!==null?ut():setTimeout(ut,10)})};let Ma=null;function Qu(A){Ma&&Ma(A)}function cc(){fi.stop()}function hc(){fi.start()}let fi=new lu;fi.setAnimationLoop(Qu),typeof self<"u"&&fi.setContext(self),this.setAnimationLoop=function(A){Ma=A,nt.setAnimationLoop(A),A===null?fi.stop():fi.start()},nt.addEventListener("sessionstart",cc),nt.addEventListener("sessionend",hc),this.render=function(A,F){if(F!==void 0&&F.isCamera!==!0){Ct("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(M===!0)return;L!==null&&L.renderStart(A,F);let $=nt.enabled===!0&&nt.isPresenting===!0,W=P!==null&&(z===null||$)&&P.begin(R,z);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),nt.enabled===!0&&nt.isPresenting===!0&&(P===null||P.isCompositing()===!1)&&(nt.cameraAutoUpdate===!0&&nt.updateCamera(F),F=nt.getCamera()),A.isScene===!0&&A.onBeforeRender(R,A,F,z),b=K.get(A,C.length),b.init(F),b.state.textureUnits=Ot.getTextureUnits(),C.push(b),ae.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),F.isArrayCamera?ve.setFromArrayCamera(F):Gt.setFromProjectionMatrix(ae,cn,F.reversedDepth),sn=this.localClippingEnabled,de=j.init(this.clippingPlanes,sn),T=ht.get(A,_.length),T.init(),_.push(T),this.info.render.frame++,nt.enabled===!0&&nt.isPresenting===!0){let yt=R.xr.getDepthSensingMesh();yt!==null&&Sa(yt,F,-1/0,R.sortObjects)}Sa(A,F,0,R.sortObjects),T.finish(),L!==null&&L.updateLights(b.state.lightsArray),R.sortObjects===!0&&T.sort(Rt,he),rn=nt.enabled===!1||nt.isPresenting===!1||nt.hasDepthSensing()===!1,rn&&vt.addToRenderList(T,A),this.info.autoReset===!0&&this.info.reset(),de===!0&&j.beginShadows();let X=b.state.shadowsArray;if(lt.render(X,A,F),de===!0&&j.endShadows(),(W&&P.hasRenderPass())===!1){let yt=T.opaque,dt=T.transmissive;if(b.setupLights(),F.isArrayCamera){let xt=F.cameras;if(dt.length>0)for(let Tt=0,Dt=xt.length;Tt<Dt;Tt++){let Xt=xt[Tt];dc(yt,dt,A,Xt)}rn&&vt.render(A);for(let Tt=0,Dt=xt.length;Tt<Dt;Tt++){let Xt=xt[Tt];uc(T,A,Xt,Xt.viewport)}}else dt.length>0&&dc(yt,dt,A,F),rn&&vt.render(A),uc(T,A,F)}z!==null&&O===0&&(Ot.updateMultisampleRenderTarget(z),Ot.updateRenderTargetMipmap(z)),W&&P.end(R),A.isScene===!0&&A.onAfterRender(R,A,F),ft.resetDefaultState(),V=-1,q=null,C.pop(),C.length>0?(b=C[C.length-1],Ot.setTextureUnits(b.state.textureUnits),de===!0&&j.setGlobalState(R.clippingPlanes,b.state.camera)):b=null,_.pop(),_.length>0?T=_[_.length-1]:T=null,L!==null&&L.renderEnd()};function Sa(A,F,$,W){if(A.visible===!1)return;if(A.layers.test(F.layers)){if(A.isGroup)$=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(F);else if(A.isLight)b.pushLight(A),A.castShadow&&b.pushShadow(A);else if(A.isSprite){let yt=F.isArrayCamera?ve:Gt;if(!A.frustumCulled||A.intersectsFrustum(yt)){W&&Ce.setFromMatrixPosition(A.matrixWorld).applyMatrix4(ae);let dt=tt.update(A),xt=A.material;xt.visible&&T.push(A,dt,xt,$,Ce.z,null,F)}}else if(A.isMesh||A.isLine||A.isPoints){let yt=F.isArrayCamera?ve:Gt;if(!A.frustumCulled||A.intersectsFrustum(yt)){let dt=tt.update(A),xt=A.material;if(W&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),Ce.copy(A.boundingSphere.center)):(dt.boundingSphere===null&&dt.computeBoundingSphere(),Ce.copy(dt.boundingSphere.center)),Ce.applyMatrix4(A.matrixWorld).applyMatrix4(ae)),Array.isArray(xt)){let Tt=dt.groups;for(let Dt=0,Xt=Tt.length;Dt<Xt;Dt++){let St=Tt[Dt],Wt=xt[St.materialIndex];Wt&&Wt.visible&&T.push(A,dt,Wt,$,Ce.z,St,F)}}else xt.visible&&T.push(A,dt,xt,$,Ce.z,null,F)}}}let ut=A.children;for(let yt=0,dt=ut.length;yt<dt;yt++)Sa(ut[yt],F,$,W)}function uc(A,F,$,W){let{opaque:X,transmissive:ut,transparent:yt}=A;b.setupLightsView($),de===!0&&j.setGlobalState(R.clippingPlanes,$),W&&ct.viewport(J.copy(W)),X.length>0&&lr(X,F,$),ut.length>0&&lr(ut,F,$),yt.length>0&&lr(yt,F,$),ct.buffers.depth.setTest(!0),ct.buffers.depth.setMask(!0),ct.buffers.color.setMask(!0),ct.setPolygonOffset(!1)}function dc(A,F,$,W){if(($.isScene===!0?$.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[W.id]===void 0){let St=le.has("EXT_color_buffer_half_float")||le.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[W.id]=new Ee(1,1,{generateMipmaps:!0,type:St?We:Ne,minFilter:Yn,samples:Math.max(4,ce.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:qt.workingColorSpace})}let ut=b.state.transmissionRenderTarget[W.id],yt=W.viewport||J;ut.setSize(yt.z*R.transmissionResolutionScale,yt.w*R.transmissionResolutionScale);let dt=R.getRenderTarget(),xt=R.getActiveCubeFace(),Tt=R.getActiveMipmapLevel();R.setRenderTarget(ut),R.getClearColor(Y),ot=R.getClearAlpha(),ot<1&&R.setClearColor(16777215,.5),R.clear(),rn&&vt.render($);let Dt=R.toneMapping;R.toneMapping=un;let Xt=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),b.setupLightsView(W),de===!0&&j.setGlobalState(R.clippingPlanes,W),lr(A,$,W),Ot.updateMultisampleRenderTarget(ut),Ot.updateRenderTargetMipmap(ut),le.has("WEBGL_multisampled_render_to_texture")===!1){let St=!1;for(let Wt=0,fe=F.length;Wt<fe;Wt++){let se=F[Wt],{object:ne,geometry:Pe,material:Mt,group:Oe}=se;if(Mt.side===He&&ne.layers.test(W.layers)){let Jt=Mt.side;Mt.side=ke,Mt.needsUpdate=!0,fc(ne,$,W,Pe,Mt,Oe),Mt.side=Jt,Mt.needsUpdate=!0,St=!0}}St===!0&&(Ot.updateMultisampleRenderTarget(ut),Ot.updateRenderTargetMipmap(ut))}R.setRenderTarget(dt,xt,Tt),R.setClearColor(Y,ot),Xt!==void 0&&(W.viewport=Xt),R.toneMapping=Dt}function lr(A,F,$){let W=F.isScene===!0?F.overrideMaterial:null;for(let X=0,ut=A.length;X<ut;X++){let yt=A[X],{object:dt,geometry:xt,group:Tt}=yt,Dt=yt.material;Dt.allowOverride===!0&&W!==null&&(Dt=W),dt.layers.test($.layers)&&fc(dt,F,$,xt,Dt,Tt)}}function fc(A,F,$,W,X,ut){L!==null&&X.isNodeMaterial&&L.setObject(A,X),A.onBeforeRender(R,F,$,W,X,ut),A.modelViewMatrix.multiplyMatrices($.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),X.onBeforeRender(R,F,$,W,A,ut),X.transparent===!0&&X.side===He&&X.forceSinglePass===!1?(X.side=ke,X.needsUpdate=!0,R.renderBufferDirect($,F,W,X,A,ut),X.side=Dn,X.needsUpdate=!0,R.renderBufferDirect($,F,W,X,A,ut),X.side=He):R.renderBufferDirect($,F,W,X,A,ut),A.onAfterRender(R,F,$,W,X,ut)}function pc(A){let F=0;for(let $ of A)$.texture!==null&&F++;return F}function gs(A,F,$){F.isScene!==!0&&(F=Ye);let W=Pt.get(A),X=b.state.lights,ut=b.state.shadowsArray,yt=X.state.version,dt=Q.getParameters(A,X.state,ut,F,$,b.state.lightProbeGridArray),xt=Q.getProgramCacheKey(dt),Tt=W.programs;W.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?F.environment:null,W.fog=F.fog;let Dt=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;W.envMap=I.get(A.envMap||W.environment,Dt),W.envMapRotation=W.environment!==null&&A.envMap===null?F.environmentRotation:A.envMapRotation,Tt===void 0&&(A.addEventListener("dispose",kt),Tt=new Map,W.programs=Tt,W.programVariants=new Map);let Xt=Tt.get(xt);if(Xt!==void 0){if(W.currentProgram===Xt&&W.lightsStateVersion===yt)return gc(A,dt),Xt}else dt.uniforms=Q.getUniforms(A),L!==null&&A.isNodeMaterial&&L.build(A,$,dt),A.onBeforeCompile(dt,R),Xt=Q.acquireProgram(dt,xt),Tt.set(xt,Xt),W.uniforms=dt.uniforms;let St=W.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(St.clippingPlanes=j.uniform),gc(A,dt),W.needsLights=id(A),W.lightsStateVersion=yt,W.needsLights&&(St.ambientLightColor.value=X.state.ambient,St.sunLights.value=X.state.sun,St.sunLightShadows.value=X.state.sunShadow,St.directionalLights.value=X.state.directional,St.directionalLightShadows.value=X.state.directionalShadow,St.spotLights.value=X.state.spot,St.spotLightShadows.value=X.state.spotShadow,St.rectAreaLights.value=X.state.rectArea,St.ltc_1.value=X.state.rectAreaLTC1,St.ltc_2.value=X.state.rectAreaLTC2,St.pointLights.value=X.state.point,St.pointLightShadows.value=X.state.pointShadow,St.hemisphereLights.value=X.state.hemi,St.sunShadowMatrix.value=X.state.sunShadowMatrix,St.sunShadowCascade.value=X.state.sunShadowCascade,St.directionalShadowMatrix.value=X.state.directionalShadowMatrix,St.spotLightMatrix.value=X.state.spotLightMatrix,St.spotLightMap.value=X.state.spotLightMap,St.pointShadowMatrix.value=X.state.pointShadowMatrix),W.numLightProbeGrids=pc(b.state.lightProbeGridArray),W.currentProgram=Xt,W.uniformsList=null,Xt}function td(A,F,$,W,X){let ut=Pt.get(A),yt=ut.currentProgram.id+","+W+","+X,dt=ut.programVariants.get(yt);return dt===void 0?(dt=gs(A,F,$),ut.programVariants.set(yt,dt)):(ut.currentProgram=dt,ut.uniformsList=null,ut.outputColorSpace=W,ut.toneMapping=X),dt}function mc(A){if(A.uniformsList===null){let F=A.currentProgram.getUniforms();A.uniformsList=as.seqWithValue(F.seq,A.uniforms)}return A.uniformsList}function gc(A,F){let $=Pt.get(A);$.outputColorSpace=F.outputColorSpace,$.batching=F.batching,$.batchingColor=F.batchingColor,$.instancing=F.instancing,$.instancingColor=F.instancingColor,$.instancingMorph=F.instancingMorph,$.skinning=F.skinning,$.morphTargets=F.morphTargets,$.morphNormals=F.morphNormals,$.morphColors=F.morphColors,$.morphTargetsCount=F.morphTargetsCount,$.numClippingPlanes=F.numClippingPlanes,$.numIntersection=F.numClipIntersection,$.vertexAlphas=F.vertexAlphas,$.vertexTangents=F.vertexTangents,$.toneMapping=F.toneMapping}function ed(A,F,$,W,X){F.isScene!==!0&&(F=Ye),Ot.resetTextureUnits();let ut=F.fog,yt=W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial?F.environment:null,dt=z===null?R.outputColorSpace:z.isXRRenderTarget===!0?z.texture.colorSpace:qt.workingColorSpace,xt=W.isMeshStandardMaterial||W.isMeshLambertMaterial&&!W.envMap||W.isMeshPhongMaterial&&!W.envMap,Tt=I.get(W.envMap||yt,xt),Dt=W.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,Xt=!!$.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),St=!!$.morphAttributes.position,Wt=!!$.morphAttributes.normal,fe=!!$.morphAttributes.color,se=un;W.toneMapped&&(z===null||z.isXRRenderTarget===!0)&&(se=R.toneMapping);let ne=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,Pe=ne!==void 0?ne.length:0,Mt=Pt.get(W),Oe=b.state.lights;if(de===!0&&(sn===!0||A!==q)){let re=A===q&&W.id===V;j.setState(W,A,re)}let Jt=!1,pi=!1;W.version===Mt.__version?Mt.needsLights&&Mt.lightsStateVersion!==Oe.state.version||X.isBatchedMesh&&Mt.batching===!1||!X.isBatchedMesh&&Mt.batching===!0||X.isBatchedMesh&&Mt.batchingColor===!0&&X._colorsTexture===null||X.isBatchedMesh&&Mt.batchingColor===!1&&X._colorsTexture!==null||X.isInstancedMesh&&Mt.instancing===!1||!X.isInstancedMesh&&Mt.instancing===!0||X.isSkinnedMesh&&Mt.skinning===!1||!X.isSkinnedMesh&&Mt.skinning===!0||X.isInstancedMesh&&Mt.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&Mt.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&Mt.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&Mt.instancingMorph===!1&&X.morphTexture!==null||Mt.envMap!==Tt||W.fog===!0&&Mt.fog!==ut||Mt.numClippingPlanes!==void 0&&(Mt.numClippingPlanes!==j.numPlanes||Mt.numIntersection!==j.numIntersection)||Mt.vertexAlphas!==Dt||Mt.vertexTangents!==Xt||Mt.morphTargets!==St||Mt.morphNormals!==Wt||Mt.morphColors!==fe||Mt.morphTargetsCount!==Pe||Mt.numLightProbeGrids!==pc(b.state.lightProbeGridArray)?Jt=!0:(Mt.outputColorSpace!==dt||Mt.toneMapping!==se)&&(pi=!0):(Jt=!0,Mt.__version=W.version);let Ie=Mt.currentProgram;(Jt===!0||pi===!0)&&(Ie=pi===!0?td(W,F,X,dt,se):gs(W,F,X),L&&W.isNodeMaterial&&L.onUpdateProgram(W,Ie,Mt));let cr=!1,Kn=!1,mi=!1,$t=Ie.getUniforms(),Te=Mt.uniforms;if(ct.useProgram(Ie.program)&&(cr=!0,Kn=!0,mi=!0),W.id!==V&&(V=W.id,Kn=!0),cr||q!==A){ct.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),$t.setValue(k,"projectionMatrix",A.projectionMatrix),$t.setValue(k,"viewMatrix",A.matrixWorldInverse);let be=$t.map.cameraPosition;be!==void 0&&be.setValue(k,fn.setFromMatrixPosition(A.matrixWorld)),ce.logarithmicDepthBuffer&&$t.setValue(k,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&$t.setValue(k,"isOrthographic",A.isOrthographicCamera===!0),q!==A&&(q=A,Kn=!0,mi=!0)}if(Mt.needsLights&&(Oe.state.sunShadowMap.length>0&&$t.setValue(k,"sunShadowMap",Oe.state.sunShadowMap,Ot),Oe.state.directionalShadowMap.length>0&&$t.setValue(k,"directionalShadowMap",Oe.state.directionalShadowMap,Ot),Oe.state.spotShadowMap.length>0&&$t.setValue(k,"spotShadowMap",Oe.state.spotShadowMap,Ot),Oe.state.pointShadowMap.length>0&&$t.setValue(k,"pointShadowMap",Oe.state.pointShadowMap,Ot)),X.isSkinnedMesh){$t.setOptional(k,X,"bindMatrix"),$t.setOptional(k,X,"bindMatrixInverse");let re=X.skeleton;re&&(re.boneTexture===null&&re.computeBoneTexture(),$t.setValue(k,"boneTexture",re.boneTexture,Ot))}X.isBatchedMesh&&($t.setOptional(k,X,"batchingTexture"),$t.setValue(k,"batchingTexture",X._matricesTexture,Ot),$t.setOptional(k,X,"batchingIdTexture"),$t.setValue(k,"batchingIdTexture",X._indirectTexture,Ot),$t.setOptional(k,X,"batchingColorTexture"),X._colorsTexture!==null&&$t.setValue(k,"batchingColorTexture",X._colorsTexture,Ot));let mn=$.morphAttributes;if((mn.position!==void 0||mn.normal!==void 0||mn.color!==void 0)&&N.update(X,$,Ie),(Kn||Mt.receiveShadow!==X.receiveShadow)&&(Mt.receiveShadow=X.receiveShadow,$t.setValue(k,"receiveShadow",X.receiveShadow)),(W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial)&&W.envMap===null&&F.environment!==null&&(Te.envMapIntensity.value=F.environmentIntensity),Te.dfgLUT!==void 0&&(Te.dfgLUT.value=e_()),Kn){if($t.setValue(k,"toneMappingExposure",R.toneMappingExposure),Mt.needsLights&&nd(Te,mi),ut&&W.fog===!0&&at.refreshFogUniforms(Te,ut),at.refreshMaterialUniforms(Te,W,rt,At,b.state.transmissionRenderTarget[A.id]),Mt.needsLights&&Mt.numLightProbeGrids>0){let re=y,be=0;for(let An of b.state.lightProbeGridArray)An.texture!==null&&(re.textures[be]=An.texture,re.min[be]=An.boundingBox.min,re.max[be]=An.boundingBox.max,re.resolution[be]=An.resolution,re.intensity[be]=An.intensity,be++);for(let An in re)re[An].length=be;Te.probesSH.value=re.textures,Te.probesMin.value=re.min,Te.probesMax.value=re.max,Te.probesResolution.value=re.resolution,Te.probesIntensity.value=re.intensity}as.upload(k,mc(Mt),Te,Ot)}if(W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(as.upload(k,mc(Mt),Te,Ot),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&$t.setValue(k,"center",X.center),$t.setValue(k,"modelViewMatrix",X.modelViewMatrix),$t.setValue(k,"normalMatrix",X.normalMatrix),$t.setValue(k,"modelMatrix",X.matrixWorld),W.uniformsGroups!==void 0){let re=W.uniformsGroups;for(let be=0,An=re.length;be<An;be++){let xc=re[be];pt.update(xc,Ie),pt.bind(xc,Ie)}}return Ie}function nd(A,F){A.ambientLightColor.needsUpdate=F,A.sunLights.needsUpdate=F,A.sunLightShadows.needsUpdate=F,A.directionalLights.needsUpdate=F,A.directionalLightShadows.needsUpdate=F,A.pointLights.needsUpdate=F,A.pointLightShadows.needsUpdate=F,A.spotLights.needsUpdate=F,A.spotLightShadows.needsUpdate=F,A.rectAreaLights.needsUpdate=F,A.hemisphereLights.needsUpdate=F}function id(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return B},this.getActiveMipmapLevel=function(){return O},this.getRenderTarget=function(){return z},this.setRenderTargetTextures=function(A,F,$){let W=Pt.get(A);W.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,W.__autoAllocateDepthBuffer===!1&&(W.__useRenderToTexture=!1),Pt.get(A.texture).__webglTexture=F,Pt.get(A.depthTexture).__webglTexture=W.__autoAllocateDepthBuffer?void 0:$,W.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,F){let $=Pt.get(A);$.__webglFramebuffer=F,$.__useDefaultFramebuffer=F===void 0},this.setRenderTarget=function(A,F=0,$=0){z=A,B=F,O=$;let W=null,X=!1,ut=!1;if(A){let dt=Pt.get(A);if(dt.__useDefaultFramebuffer!==void 0){ct.bindFramebuffer(k.FRAMEBUFFER,dt.__webglFramebuffer),J.copy(A.viewport),it.copy(A.scissor),wt=A.scissorTest,ct.viewport(J),ct.scissor(it),ct.setScissorTest(wt),V=-1;return}else if(dt.__webglFramebuffer===void 0)Ot.setupRenderTarget(A);else if(dt.__hasExternalTextures)Ot.rebindTextures(A,Pt.get(A.texture).__webglTexture,Pt.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let Dt=A.depthTexture;if(dt.__boundDepthTexture!==Dt){if(Dt!==null&&Pt.has(Dt)&&(A.width!==Dt.image.width||A.height!==Dt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ot.setupDepthRenderbuffer(A)}}let xt=A.texture;(xt.isData3DTexture||xt.isDataArrayTexture||xt.isCompressedArrayTexture)&&(ut=!0);let Tt=Pt.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Tt[F])?W=Tt[F][$]:W=Tt[F],X=!0):A.samples>0&&Ot.useMultisampledRTT(A)===!1?W=Pt.get(A).__webglMultisampledFramebuffer:Array.isArray(Tt)?W=Tt[$]:W=Tt,J.copy(A.viewport),it.copy(A.scissor),wt=A.scissorTest}else J.copy(Et).multiplyScalar(rt).round(),it.copy(Zt).multiplyScalar(rt).round(),wt=ee;if($!==0&&(W=E),ct.bindFramebuffer(k.FRAMEBUFFER,W)&&ct.drawBuffers(A,W),ct.viewport(J),ct.scissor(it),ct.setScissorTest(wt),X){let dt=Pt.get(A.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+F,dt.__webglTexture,$)}else if(ut){let dt=F;for(let xt=0;xt<A.textures.length;xt++){let Tt=Pt.get(A.textures[xt]);k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0+xt,Tt.__webglTexture,$,dt)}}else if(A!==null&&$!==0){let dt=Pt.get(A.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,dt.__webglTexture,$)}V=-1};function _c(A){let F=Pt.get(A);return(F.__readFormat!==A.format||F.__readType!==A.type)&&(F.__readFormat=A.format,F.__readType=A.type,F.__formatReadable=ce.textureFormatReadable(A.format),F.__typeReadable=ce.textureTypeReadable(A.type)),F}this.readRenderTargetPixels=function(A,F,$,W,X,ut,yt,dt=0){if(!(A&&A.isWebGLRenderTarget)){Ct("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let xt=Pt.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&yt!==void 0&&(xt=xt[yt]),Array.isArray(xt)&&(xt=xt[0]),xt){let Tt=ct.getBoundFramebuffer(k.READ_FRAMEBUFFER);ct.bindFramebuffer(k.READ_FRAMEBUFFER,xt);try{let Dt=A.textures[dt],Xt=Dt.format,St=Dt.type;A.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+dt);let Wt=_c(Dt);if(Wt.__formatReadable===!1){Ct("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Wt.__typeReadable===!1){Ct("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=A.width-W&&$>=0&&$<=A.height-X&&k.readPixels(F,$,W,X,st.convert(Xt),st.convert(St),ut)}finally{ct.bindFramebuffer(k.READ_FRAMEBUFFER,Tt)}}},this.readRenderTargetPixelsAsync=async function(A,F,$,W,X,ut,yt,dt=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let xt=Pt.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&yt!==void 0&&(xt=xt[yt]),Array.isArray(xt)&&(xt=xt[0]),xt)if(F>=0&&F<=A.width-W&&$>=0&&$<=A.height-X){let Tt=ct.getBoundFramebuffer(k.READ_FRAMEBUFFER);ct.bindFramebuffer(k.READ_FRAMEBUFFER,xt);let Dt=A.textures[dt],Xt=Dt.format,St=Dt.type;A.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+dt);let Wt=_c(Dt);if(Wt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Wt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let fe=k.createBuffer();k.bindBuffer(k.PIXEL_PACK_BUFFER,fe),k.bufferData(k.PIXEL_PACK_BUFFER,ut.byteLength,k.STREAM_READ),k.readPixels(F,$,W,X,st.convert(Xt),st.convert(St),0),k.bindBuffer(k.PIXEL_PACK_BUFFER,null),ct.bindFramebuffer(k.READ_FRAMEBUFFER,Tt);let se=k.fenceSync(k.SYNC_GPU_COMMANDS_COMPLETE,0);return k.flush(),await Ih(k,se,4),k.bindBuffer(k.PIXEL_PACK_BUFFER,fe),k.getBufferSubData(k.PIXEL_PACK_BUFFER,0,ut),k.bindBuffer(k.PIXEL_PACK_BUFFER,null),k.deleteBuffer(fe),k.deleteSync(se),ut}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,F=null,$=0){let W=Math.pow(2,-$),X=Math.floor(A.image.width*W),ut=Math.floor(A.image.height*W),yt=F!==null?F.x:0,dt=F!==null?F.y:0;Ot.setTexture2D(A,0),ct.activeTexture(k.TEXTURE0),k.copyTexSubImage2D(k.TEXTURE_2D,$,0,0,yt,dt,X,ut),ct.unbindTexture()},this.copyTextureToTexture=function(A,F,$=null,W=null,X=0,ut=0){let yt,dt,xt,Tt,Dt,Xt,St,Wt,fe,se=A.isCompressedTexture?A.mipmaps[ut]:A.image;if($!==null)yt=$.max.x-$.min.x,dt=$.max.y-$.min.y,xt=$.isBox3?$.max.z-$.min.z:1,Tt=$.min.x,Dt=$.min.y,Xt=$.isBox3?$.min.z:0;else{let $t=Math.pow(2,-X);yt=Math.floor(A.width*$t),dt=Math.floor(A.height*$t),A.isDataArrayTexture?xt=se.depth:A.isData3DTexture?xt=Math.floor(se.depth*$t):xt=1,Tt=0,Dt=0,Xt=0}W!==null?(St=W.x,Wt=W.y,fe=W.z):(St=0,Wt=0,fe=0);let ne=st.convert(F.format),Pe=st.convert(F.type),Mt;F.isData3DTexture?(Ot.setTexture3D(F,0),Mt=k.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(Ot.setTexture2DArray(F,0),Mt=k.TEXTURE_2D_ARRAY):(Ot.setTexture2D(F,0),Mt=k.TEXTURE_2D),ct.activeTexture(k.TEXTURE0),ct.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,F.flipY),ct.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),ct.pixelStorei(k.UNPACK_ALIGNMENT,F.unpackAlignment);let Oe=ct.getParameter(k.UNPACK_ROW_LENGTH),Jt=ct.getParameter(k.UNPACK_IMAGE_HEIGHT),pi=ct.getParameter(k.UNPACK_SKIP_PIXELS),Ie=ct.getParameter(k.UNPACK_SKIP_ROWS),cr=ct.getParameter(k.UNPACK_SKIP_IMAGES);ct.pixelStorei(k.UNPACK_ROW_LENGTH,se.width),ct.pixelStorei(k.UNPACK_IMAGE_HEIGHT,se.height),ct.pixelStorei(k.UNPACK_SKIP_PIXELS,Tt),ct.pixelStorei(k.UNPACK_SKIP_ROWS,Dt),ct.pixelStorei(k.UNPACK_SKIP_IMAGES,Xt);let Kn=A.isDataArrayTexture||A.isData3DTexture,mi=F.isDataArrayTexture||F.isData3DTexture;if(A.isDepthTexture){let $t=Pt.get(A),Te=Pt.get(F),mn=Pt.get($t.__renderTarget),re=Pt.get(Te.__renderTarget);ct.bindFramebuffer(k.READ_FRAMEBUFFER,mn.__webglFramebuffer),ct.bindFramebuffer(k.DRAW_FRAMEBUFFER,re.__webglFramebuffer);for(let be=0;be<xt;be++)Kn&&(k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Pt.get(A).__webglTexture,X,Xt+be),k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Pt.get(F).__webglTexture,ut,fe+be)),k.blitFramebuffer(Tt,Dt,Tt+yt,Dt+dt,St,Wt,St+yt,Wt+dt,k.DEPTH_BUFFER_BIT,k.NEAREST);ct.bindFramebuffer(k.READ_FRAMEBUFFER,null),ct.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else if(X!==0||A.isRenderTargetTexture||Pt.has(A)){let $t=Pt.get(A),Te=Pt.get(F);ct.bindFramebuffer(k.READ_FRAMEBUFFER,D),ct.bindFramebuffer(k.DRAW_FRAMEBUFFER,U);for(let mn=0;mn<xt;mn++)Kn?k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,$t.__webglTexture,X,Xt+mn):k.framebufferTexture2D(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,$t.__webglTexture,X),mi?k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Te.__webglTexture,ut,fe+mn):k.framebufferTexture2D(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,Te.__webglTexture,ut),X!==0?k.blitFramebuffer(Tt,Dt,Tt+yt,Dt+dt,St,Wt,St+yt,Wt+dt,k.COLOR_BUFFER_BIT,k.NEAREST):mi?k.copyTexSubImage3D(Mt,ut,St,Wt,fe+mn,Tt,Dt,yt,dt):k.copyTexSubImage2D(Mt,ut,St,Wt,Tt,Dt,yt,dt);ct.bindFramebuffer(k.READ_FRAMEBUFFER,null),ct.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else mi?A.isDataTexture||A.isData3DTexture?k.texSubImage3D(Mt,ut,St,Wt,fe,yt,dt,xt,ne,Pe,se.data):F.isCompressedArrayTexture?k.compressedTexSubImage3D(Mt,ut,St,Wt,fe,se.width,se.height,xt,ne,se.data):k.texSubImage3D(Mt,ut,St,Wt,fe,yt,dt,xt,ne,Pe,se):A.isDataTexture?k.texSubImage2D(k.TEXTURE_2D,ut,St,Wt,yt,dt,ne,Pe,se.data):A.isCompressedTexture?k.compressedTexSubImage2D(k.TEXTURE_2D,ut,St,Wt,se.width,se.height,ne,se.data):k.texSubImage2D(k.TEXTURE_2D,ut,St,Wt,yt,dt,ne,Pe,se);ct.pixelStorei(k.UNPACK_ROW_LENGTH,Oe),ct.pixelStorei(k.UNPACK_IMAGE_HEIGHT,Jt),ct.pixelStorei(k.UNPACK_SKIP_PIXELS,pi),ct.pixelStorei(k.UNPACK_SKIP_ROWS,Ie),ct.pixelStorei(k.UNPACK_SKIP_IMAGES,cr),ut===0&&F.generateMipmaps===!0&&F.mipmapsAutoUpdate===!0&&k.generateMipmap(Mt),ct.unbindTexture()},this.initRenderTarget=function(A){Pt.get(A).__webglFramebuffer===void 0&&Ot.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?Ot.setTextureCube(A,0):A.isData3DTexture?Ot.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?Ot.setTexture2DArray(A,0):Ot.setTexture2D(A,0),ct.unbindTexture()},this.resetState=function(){B=0,O=0,z=null,ct.reset(),ft.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return cn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=qt._getDrawingBufferColorSpace(t),e.unpackColorSpace=qt._getUnpackColorSpace()}};var vu={light:{env:1.22,key:2.6,hemi:.12,exp:1.04,bar:2.3,sheen:.34,tint:"#0c1a1e",ta:.1,shadow:.5,shadowC:"#0d1719",bounce:.85,dome:[.62,.4,.2],cards:1},dark:{env:1.28,key:2.1,hemi:.08,exp:1.06,bar:2.5,sheen:.26,tint:"#070d0f",ta:.1,shadow:.62,shadowC:"#020405",bounce:.1,dome:[.16,.09,.03],cards:1.05}};function Pi(i,t,e,n,s,r=0,o=[0,.22,0]){let l=[],c=[],h=[];for(let f=0;f<=24;f++){let g=f/24,x=0;for(let u=0;u<s.length-1;u++){let[m,S]=s[u],[v,y]=s[u+1];if(g>=m&&g<=v){let T=(g-m)/(v-m||1),b=T*T*(3-2*T);x=S+(y-S)*b}}for(let u of[-.5,.5])l.push(u*e[0],(g-.5)*e[1],0),c.push(x*n,x*n*1,x*n*1.005);if(f<24){let u=f*2;h.push(u,u+1,u+3,u,u+3,u+2)}}let p=new Ge;p.setAttribute("position",new pe(new Float32Array(l),3)),p.setAttribute("color",new pe(new Float32Array(c),3)),p.setIndex(h);let d=new ge(p,new ts({vertexColors:!0,side:He}));return d.position.set(...t),d.lookAt(...o),d.rotateZ(r*Math.PI/180),i.add(d),d}function n_(i){let t=new Si,e=i.cards,n=(r,o)=>[[0,.02],[r,1],[o,1],[1,.02]],s=new ge(new Xn(2,2),new _e({depthTest:!1,depthWrite:!1,uniforms:{d:{value:new G(...i.dome)},b:{value:i.bounce},i:{value:new Ht}},vertexShader:"varying vec3 r; void main(){ vec4 q=inverse(projectionMatrix)*vec4(position.xy,1.,1.); r=(inverse(viewMatrix)*vec4(q.xyz,0.)).xyz; gl_Position=vec4(position.xy,.9999,1.); }",fragmentShader:"varying vec3 r; uniform vec3 d; uniform float b; void main(){ vec3 v=normalize(r); float u=v.y; float c=u>0.?mix(d.y,d.x,smoothstep(0.,.9,u)):mix(d.y,b*.62,smoothstep(0.,.35,-u)); c=mix(c,d.z,exp(-u*u*60.)*.75); gl_FragColor=vec4(vec3(c)*vec3(.985,1.,1.005),1.); }"}));return s.frustumCulled=!1,s.renderOrder=-1,t.add(s),Pi(t,[2.6,.75,-1.5],[1.9,2.8],5.2*e,[[0,.04],[.22,.12],[.45,.7],[.62,1],[.72,.42],[.82,.1],[.92,.45],[1,.05]],12),Pi(t,[2.9,.6,1.3],[.8,2.2],4.2*e,n(.35,.7),6),Pi(t,[-.4,3.1,.5],[3.2,1.7],4.6*e,n(.3,.7),0),Pi(t,[-1.4,1.5,3],[2.2,1.5],3.4*e,n(.4,.7),-24),Pi(t,[-3,.8,-.4],[.7,2.4],4.6*e,n(.3,.7),0),Pi(t,[-1.6,1,-2.9],[1.6,2.2],3.2*e,n(.4,.75),10),Pi(t,[1.2,.35,3.1],[.35,2],2.6*e,n(.3,.7),0),t}var tc="varying vec2 vUv; void main(){ vUv=position.xy*.5+.5; gl_Position=vec4(position.xy,0.,1.); }",yu="uniform mat4 uIP; float ld(vec2 u){return texture2D(tD,u).x;} vec3 vp(vec2 u,float d){vec4 q=uIP*vec4(u*2.-1.,d*2.-1.,1.);return q.xyz/q.w;}",ha=class{constructor(t,{theme:e="light",phone:n=!1}={}){this.phone=n;let s=this.r=new aa({canvas:t,antialias:!1,alpha:!0,powerPreference:"high-performance",premultipliedAlpha:!0,stencil:!1,depth:!1});s.setClearColor(0,0),s.toneMapping=un,s.outputColorSpace=Mi,s.shadowMap.enabled=!0,s.shadowMap.type=Ai,s.shadowMap.autoUpdate=!1,s.info.autoReset=!1,this.scene=new Si,this.cam=new Be(28,1,.05,14),this.hemi=new ks(16777215,10465460,.1),this.scene.add(this.hemi);let r=this.key=new Gs(16777215,2);r.castShadow=!0,r.shadow.mapSize.set(n?1024:2048,n?1024:2048),r.shadow.bias=-4e-4,r.shadow.normalBias=.0012,r.shadow.radius=n?2.2:2.6,this.keyPos=new G(1.25,1.75,1.75),r.position.copy(this.keyPos),this.scene.add(r,r.target),this.setShadowBox(.46,new G(0,.24,0)),this.quad=new ge(new Xn(2,2)),this.quad.frustumCulled=!1,this.qs=new Si,this.qs.add(this.quad),this.qc=new wi(-1,1,1,-1,0,1),this.aoM=new _e({depthTest:!1,depthWrite:!1,uniforms:{tD:{value:null},uIP:{value:new Ht},uP:{value:new Bt},uPx:{value:new Bt},uF:{value:0},uR:{value:.042}},defines:{NS:n?8:14},vertexShader:tc,fragmentShader:`varying vec2 vUv; uniform sampler2D tD; uniform vec2 uP,uPx; uniform float uF,uR; ${yu}
void main(){ float d=ld(vUv); if(d>=1.){gl_FragColor=vec4(1.);return;} vec3 p=vp(vUv,d); vec2 e=uPx; float dl=ld(vUv-vec2(e.x,0.)),dr=ld(vUv+vec2(e.x,0.)),dt=ld(vUv+vec2(0.,e.y)),db=ld(vUv-vec2(0.,e.y)); vec3 dx=abs(dl-d)<abs(dr-d)?p-vp(vUv-vec2(e.x,0.),dl):vp(vUv+vec2(e.x,0.),dr)-p; vec3 dy=abs(db-d)<abs(dt-d)?p-vp(vUv-vec2(0.,e.y),db):vp(vUv+vec2(0.,e.y),dt)-p; vec3 n=normalize(cross(dx,dy));
 float ph=fract(52.9829189*fract(dot(gl_FragCoord.xy+uF*5.588238,vec2(.06711056,.00583715))))*6.2831853; vec2 rad=uP*uR/-p.z; float mx=.09; rad*=min(1.,mx/max(rad.x,rad.y)); float s=0.,wt=0.; for(int i=0;i<NS;i++){ float a=(float(i)+.5)/float(NS); float t=ph+float(i)*2.399963; vec2 u=vUv+vec2(cos(t),sin(t))*rad*a; float q=ld(u); if(q>=1.) continue; vec3 v=vp(u,q)-p; float vv=dot(v,v),vn_=dot(v,n)-.0004; float f=max(0.,1.-vv/(uR*uR)); s+=f*f*max(0.,vn_)/(sqrt(vv)+.0006); } gl_FragColor=vec4(vec3(clamp(1.-s*2.5/float(NS),0.,1.)),1.); }`}),this.cpM=new _e({depthTest:!1,depthWrite:!1,blending:0,uniforms:{tC:{value:null},tA:{value:null},tD:{value:null},tP:{value:null},uIP:{value:new Ht},uE:{value:1},uAO:{value:1},uAx:{value:new Bt},uW:{value:1},uFl:{value:0}},vertexShader:tc,fragmentShader:`varying vec2 vUv; uniform sampler2D tC,tA,tD,tP; uniform float uE,uAO,uW; uniform vec2 uAx; ${yu}
float ao(){ float d=ld(vUv); if(d>=1.) return 1.; float z=vp(vUv,d).z,s=0.,w=0.; for(int j=0;j<4;j++) for(int i=0;i<4;i++){ vec2 u=vUv+(vec2(float(i),float(j))-1.5)*uAx; float q=ld(u),k=exp(-abs(vp(u,q).z-z)*220.); s+=k*texture2D(tA,u).x; w+=k; } return w>0.?s/w:1.; }
vec3 tm(vec3 c){ c*=uE; float x=min(c.r,min(c.g,c.b)); float o=x<.08?x-6.25*x*x:.04; c-=o; float p=max(c.r,max(c.g,c.b)); const float st=.76; if(p<st) return c; float d=1.-st; float np=1.-d*d/(p+d-st); c*=np/p; float g=1.-1./(.15*(p-np)+1.); return mix(c,vec3(np),g); }
vec3 srgb(vec3 c){ return mix(1.055*pow(max(c,vec3(.0031308)),vec3(1./2.4))-.055,12.92*c,step(c,vec3(.0031308))); }
void main(){ vec4 c=texture2D(tC,vUv); vec3 k=c.a>0.?c.rgb/c.a:vec3(0.); float a=mix(1.,ao(),uAO); k*=mix(vec3(a),vec3(1.),vec3(.02,.05,.055)*(1.-a)); vec4 o=vec4(srgb(clamp(tm(k),0.,1.))*c.a,c.a); gl_FragColor=mix(texture2D(tP,vUv),o,uW); }`}),this.blM=new _e({depthTest:!1,depthWrite:!1,blending:0,uniforms:{tC:{value:null}},vertexShader:tc,fragmentShader:"varying vec2 vUv; uniform sampler2D tC; void main(){ gl_FragColor=texture2D(tC,vUv); }"}),this.floor=new ge(new Xn(6,6),new _e({transparent:!0,depthWrite:!1,uniforms:{uB:{value:[0,0,.2,.1].slice()},uC:{value:new Ft},uK:{value:.5},uH:{value:1}},vertexShader:"varying vec2 p; void main(){ p=position.xy; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:`varying vec2 p; uniform float uB[4]; uniform vec3 uC; uniform float uK,uH; float bx(vec2 q,vec2 b,float r){ vec2 d=abs(q)-b+r; return length(max(d,0.))+min(max(d.x,d.y),0.)-r; }
void main(){ vec2 q=p-vec2(uB[0],-uB[1]),b=vec2(uB[2],uB[3]); float c=1.-smoothstep(-.010,.030,bx(q,b-.012,.02)); float m=1.-smoothstep(-.07,.15,bx(q-vec2(-.02,.02),b,.05)); float w=1.-smoothstep(-.16,.46,bx(q-vec2(-.08,.07),b*vec2(1.05,1.15),.12)); float a=uK*(.62*c*uH+.42*m*m+.30*w*w); a=1.-exp(-a*1.35); gl_FragColor=vec4(uC,a); }`})),this.floor.rotation.x=-Math.PI/2,this.floor.renderOrder=-5,this.scene.add(this.floor),this.n=0,this.setTheme(e)}setShadowBox(t,e){let n=this.key.shadow.camera;n.left=n.bottom=-t,n.right=n.top=t,n.near=.6,n.far=5.2,n.updateProjectionMatrix(),this.key.target.position.copy(e),this.key.position.copy(this.keyPos).add(e),this.key.target.updateMatrixWorld(),this.shadowC=e}setTheme(t){let e=this.L=vu[t]||vu.light;this.theme=t;let n=new ls(this.r),s=n_(e),r=n.fromScene(s,.012,.1,20);s.traverse(a=>{a.geometry&&a.geometry.dispose(),a.material&&a.material.dispose()}),n.dispose(),this.env&&this.env.dispose(),this.env=r,this.scene.environment=r.texture,this.scene.environmentIntensity=e.env,this.key.intensity=e.key,this.hemi.intensity=e.hemi,this.cpM.uniforms.uE.value=e.exp;let o=this.floor.material.uniforms;o.uC.value.set(e.shadowC),o.uK.value=e.shadow}size(t,e,n){let s=Math.max(2,Math.round(t*n)),r=Math.max(2,Math.round(e*n));if(this.W===s&&this.H===r)return;this.W=s,this.H=r,this.r.setPixelRatio(1),this.r.setSize(s,r,!1),this.cam.aspect=t/e,this.freeTargets();let o=new Mn(s,r,en);o.minFilter=o.magFilter=jt,this.rt=new Ee(s,r,{type:We,samples:4,depthTexture:o,minFilter:me,magFilter:me,generateMipmaps:!1});let a=this.phone?.5:1;this.aw=Math.ceil(s*a),this.ah=Math.ceil(r*a),this.ao=new Ee(this.aw,this.ah,{type:Ne,depthBuffer:!1,minFilter:this.phone?me:jt,magFilter:this.phone?me:jt});let l={type:We,depthBuffer:!1,minFilter:jt,magFilter:jt};this.A=new Ee(s,r,l),this.B=new Ee(s,r,l),this.n=0}freeTargets(){for(let t of["rt","ao","A","B"])this[t]&&(this[t].depthTexture&&this[t].depthTexture.dispose(),this[t].dispose(),this[t]=null)}pass(t,e){this.quad.material=t,this.r.setRenderTarget(e),this.r.render(this.qs,this.qc)}draw(t,e){let{r:n,cam:s,W:r,H:o}=this,a=t?this.n:0;if(!this.rt)return 0;if(n.info.reset(),t){let p=(d,f)=>{let g=1,x=0;for(;d>0;)g/=f,x+=g*(d%f),d=d/f|0;return x};if(s.setViewOffset(r,o,p(a+1,2)-.5,p(a+1,3)-.5,r,o),!this.phone){let d=2.399963*a,f=Math.sqrt((a%32+.5)/32)*.19;this.key.position.copy(this.keyPos).add(this.shadowC),this.key.position.x+=Math.cos(d)*f,this.key.position.z+=Math.sin(d)*f*.8,this.key.position.y+=Math.sin(d*1.7)*f*.4,this.key.updateMatrixWorld(),e=!0}}else s.clearViewOffset(),this.moved&&(this.key.position.copy(this.keyPos).add(this.shadowC),e=!0);this.moved=t&&!this.phone,e&&(n.shadowMap.needsUpdate=!0),n.setRenderTarget(this.rt),n.clear(),n.render(this.scene,s);let l=this.aoM.uniforms,c=this.cpM.uniforms,h=s.projectionMatrix.elements;return l.tD.value=c.tD.value=this.rt.depthTexture,l.uIP.value.copy(s.projectionMatrixInverse),c.uIP.value.copy(s.projectionMatrixInverse),l.uP.value.set(h[0]*.5,h[5]*.5),l.uPx.value.set(1/r,1/o),l.uF.value=a%64,this.noAO||this.pass(this.aoM,this.ao),c.tC.value=this.rt.texture,c.tA.value=this.ao.texture,c.uAx.value.set(1/this.aw,1/this.ah),c.uAO.value=this.noAO?0:.92,c.uW.value=1/(a+1),c.tP.value=this.A.texture,this.pass(this.cpM,this.B),[this.A,this.B]=[this.B,this.A],this.blM.uniforms.tC.value=this.A.texture,this.pass(this.blM,null),this.n=a+1,this.stats={tris:n.info.render.triangles,calls:n.info.render.calls},this.n}destroy(){this.freeTargets(),this.env&&this.env.dispose();for(let t of[this.aoM,this.cpM,this.blM,this.floor.material])t.dispose();this.floor.geometry.dispose(),this.quad.geometry.dispose(),this.key.shadow.map&&this.key.shadow.map.dispose(),this.r.dispose(),this.r.forceContextLoss&&this.r.forceContextLoss()}};var ec={ti:["#B4BEC3",.29,1,1,1],ti_z:["#B4BEC3",.29,1,2,1],ti_edge:["#C9D1D5",.16,1,0,0],ti_mesh:["#949FA5",.36,1,0,0],ti_part:["#AEB8BD",.31,1,1,.9],ti_party:["#A8B2B7",.31,1,2,.9],gun:["#4C5B61",.38,1,1,.6],gun_dark:["#3B484E",.42,1,1,.45],teal:["#2F8C8A",.3,1,1,.5],teal_ink:["#3B9C99",.5,0,0,0],alu:["#A0AAAF",.36,1,0,0],fin:["#9BA6AB",.4,1,0,0],fin_dk:["#39454A",.5,1,0,0],finblk:["#0D1214",.8,.3,0,0],nickel:["#C9CFD2",.19,1,0,0],steel:["#929B9F",.35,1,1,.7],gold:["#D9B36A",.28,1,0,0],brass:["#B99A5B",.34,1,0,0],tin:["#C4CACD",.28,1,0,0],powder:["#1C2427",.58,0,3,1],powder_lt:["#232D31",.56,0,3,1],black:["#0E1315",.45,0,4,1],rubber:["#0B0E10",.85,0,4,1],blade:["#3A474C",.34,0,0,0],frame:["#192124",.5,0,4,1],pkg:["#14191C",.46,0,0,0],pkg2:["#0F1315",.38,0,0,0],choke:["#353B3E",.62,.3,4,1],mlcc:["#8D7A5C",.45,0,0,0],res:["#0D0F10",.38,0,0,0],void:["#050708",.95,0,0,0],jack:["#0A0D0F",.5,0,0,0],jack2:["#11181B",.4,0,0,0],sleeve:["#20282C",.8,0,6,1],sleeve_ti:["#4B585E",.76,0,6,1],label:["#C9D1D4",.55,0,0,0],label_dk:["#1C2629",.45,0,0,0],frit:["#080B0C",.2,0,0,0],glass_edge:["#5F8587",.2,.4,0,0],filter:["#0E1315",.85,0,0,0],die:["#39434A",.1,.8,0,0],led_white:["#F3F7F7",.5,0,5,2.4],led_teal:["#58C9C2",.5,0,5,.9],led_soft:["#BFE6E3",.6,0,5,.55],ringlit:["#192124",.5,0,4,1],acrylic:["#2E3A3F",.3,0,0,0],coolant:["#101719",.55,0,6,1]},us=Object.keys(ec),On=Object.fromEntries(us.map((i,t)=>[i,t]));var Su=i=>new Ft(i),Mu=()=>us.map(()=>new Qt);function i_(){let i=Mu(),t=Mu();return us.forEach((e,n)=>{let[s,r,o,a,l]=ec[e],c=Su(s);i[n].set(c.r,c.g,c.b,r),t[n].set(o,a,l,0)}),{a:i,b:t}}function bu(){let i=i_();return{uMA:{value:i.a},uMB:{value:i.b},uLo:{value:new G},uHi:{value:new G},uIn:{value:0},uBar:{value:new Qt(0,0,0,1)},uBarW:{value:1},uEnvK:{value:1},uSelC:{value:Su("#58C9C2")}}}var s_=`attribute float aM; flat varying vec4 vA; flat varying vec4 vB; varying vec3 vP; varying vec3 vN0; varying vec3 vW; uniform vec4 uMA[${us.length}]; uniform vec4 uMB[${us.length}];
#ifdef PERF
attribute vec4 aP; varying vec4 vQ;
#endif
`,r_=`
int mi=int(aM+.5); vA=uMA[mi]; vB=uMB[mi]; vP=position; vN0=normal; vec4 wq=modelMatrix*vec4(position,1.); vW=vec3(wq.x*1000.,-wq.z*1000.,wq.y*1000.-13.4);
#ifdef PERF
vQ=aP;
#endif
`,o_=`flat varying vec4 vA; flat varying vec4 vB; varying vec3 vP; varying vec3 vN0; varying vec3 vW; uniform vec3 uLo,uHi,uSelC; uniform float uIn,uBarW,uEnvK,uSel; uniform vec4 uBar; uniform mat3 normalMatrix;
float h21(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y);}
float inside(){vec3 a=smoothstep(uLo-2.,uLo+3.,vW)*(1.-smoothstep(uHi-3.,uHi+2.,vW));return a.x*a.y*a.z*uIn;}
#ifdef PERF
varying vec4 vQ; float hx(vec2 p,float s){vec2 q=vec2(s,s*1.7320508),a=mod(p,q)-q*.5,b=mod(p-q*.5,q)-q*.5;return min(length(a),length(b));}
#endif
#ifdef PCB
uniform sampler2D uPcb; uniform vec2 uPS;
#endif
`;function a_(i,t,e){return n=>{Object.assign(n.uniforms,t,i),n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
`+s_).replace("#include <begin_vertex>",`#include <begin_vertex>
`+r_),n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
`+o_).replace("vec4 diffuseColor = vec4( diffuse, opacity );",`vec4 diffuseColor=vec4(vA.rgb,1.); float gRough=vA.w, gMet=vB.x, wall=0.; vec3 gN=vec3(0.); vec3 n0=normalize(vN0); float px=length(fwidth(vP));
#ifdef PERF
{ float s=vQ.z,r=vQ.w; vec2 uv=vQ.xy; vec3 dx=dFdx(vViewPosition),dy=dFdy(vViewPosition); vec2 ux=dFdx(uv),uy=dFdy(uv); vec3 Nf=normalize(cross(dx,dy)); vec3 r1=cross(dy,Nf),r2=cross(Nf,dx); float dt=dot(dx,r1); vec3 Tu=(r1*ux.x+r2*uy.x),Tv=(r1*ux.y+r2*uy.y); Tu/=max(1e-12,length(Tu)); Tv/=max(1e-12,length(Tv)); vec3 V=normalize(vViewPosition); float vn_=max(.18,abs(dot(V,Nf))); vec2 off=vec2(dot(V,Tu),dot(V,Tv))*sign(dt)/vn_*.9;
  float w=max(length(ux)+length(uy),1e-4)*.6; float d0=hx(uv,s),d1=hx(uv+off,s); float a0=smoothstep(r-w,r+w,d0),a1=smoothstep(r-w,r+w,d1); float av=1.-3.6276*r*r/(s*s); av=mix(av,1.,1.-smoothstep(.12,.5,vn_)*1.); float far=smoothstep(.22,.55,w/s); float al=max(a0,a1); wall=(1.-a0)*a1; al=mix(al,av,far); wall*=1.-far; if(al<.02) discard; diffuseColor.a=al; diffuseColor.rgb*=1.-.62*wall; float ed=smoothstep(r,r+.35,d0); gRough=mix(gRough*.75,gRough,ed); }
#endif
#ifdef PCB
{ vec3 t=texture2D(uPcb,vec2(vP.x/uPS.x,1.+vP.y/uPS.y)).rgb; float top=step(.5,n0.z); t*=top; vec3 c=mix(vec3(.0048,.0072,.0086),vec3(.0205,.0395,.0452),t.r); c=mix(c,vec3(.48,.55,.58),t.g*.92); c=mix(c,vec3(.58,.50,.32),t.b); diffuseColor.rgb=c; gMet=t.b; gRough=mix(mix(.36,.6,t.g),.34,t.b); }
#endif
int pt=int(vB.y+.5);
if(pt==1||pt==2){ vec3 ax=pt==1?vec3(1,0,0):vec3(0,0,1); if(abs(dot(n0,ax))>.9) ax=pt==1?vec3(0,0,1):vec3(1,0,0); vec3 cr=normalize(cross(n0,ax)); float c=dot(vP,cr),l=dot(vP,ax); float f=1.-smoothstep(.10,.55,px),f2=1.-smoothstep(.5,2.6,px); float a=vn(vec2(c*3.1,l*.012))-.5,b=vn(vec2(c*.62+7.,l*.004))-.5,g=vn(vec2(c*7.5,l*.03))-.5; float k=vB.z; diffuseColor.rgb*=1.+k*(.10*a*f+.07*b*f2); gRough+=k*(.10*a*f+.05*b*f2+.03*(1.-f)); gN+=cr*k*(a*.085*f+g*.06*f+b*.03*f2); }
else if(pt==3){ float f=1.-smoothstep(.12,.5,px); gN+=(vec3(vn(vP.xy*3.2+vP.z*2.1),vn(vP.yz*3.2+vP.x*1.7),vn(vP.zx*3.2+vP.y*1.9))-.5)*.22*f; }
else if(pt==4){ float f=1.-smoothstep(.06,.28,px); gN+=(vec3(vn(vP.xy*6.+vP.z*4.),vn(vP.yz*6.+vP.x*3.),vn(vP.zx*6.+vP.y*5.))-.5)*.12*f; }
else if(pt==6){ float f=1.-smoothstep(.10,.45,px); float a=vn(vec2(dot(vP,vec3(2.6,1.7,2.2)),dot(vP,vec3(-1.9,2.4,1.5)))); diffuseColor.rgb*=1.+(a-.5)*.7*f; }`).replace("#include <roughnessmap_fragment>","float roughnessFactor=clamp(gRough+.10*wall,.04,1.);").replace("#include <metalnessmap_fragment>","float metalnessFactor=gMet;").replace("#include <normal_fragment_maps>","normal=normalize(normal+normalMatrix*gN*(1./length(normalMatrix[0])));").replace("#include <emissivemap_fragment>","if(pt==5) totalEmissiveRadiance+=vA.rgb*vB.z; { float fr=pow(1.-abs(dot(normal,normalize(vViewPosition))),2.); totalEmissiveRadiance+=uSelC*uSel*(.045+.55*fr); }").replace("#include <lights_fragment_begin>",`#include <lights_fragment_begin>
float ins=inside();
if(ins>.001){ vec3 bp=vec3(clamp(vW.x,uBar.x,uBar.w),uBar.y,uBar.z)-vW; float d2=dot(bp,bp); vec3 ld=bp/sqrt(d2); vec3 wl=vec3(ld.x,ld.z,-ld.y); IncidentLight il; il.direction=normalize((viewMatrix*vec4(wl,0.)).xyz); il.color=vec3(.93,.985,1.)*uBarW*ins*22000./(d2+9000.); il.visible=true; RE_Direct(il,geometryPosition,geometryNormal,geometryViewDir,geometryClearcoatNormal,material,reflectedLight); }`).replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
{ float dp=clamp((vW.y-uLo.y)/max(1.,uHi.y-uLo.y),0.,1.); float hgt=clamp((vW.z-uLo.z)/max(1.,uHi.z-uLo.z),0.,1.); float fx=smoothstep(uHi.x-75.,uHi.x-8.,vW.x); float oc=mix(1.,mix(mix(.95,.62,smoothstep(.0,1.,dp))*mix(.78,1.,hgt),2.3,fx),ins); vec3 rw=(vec4(reflect(-geometryViewDir,geometryNormal),0.)*viewMatrix).xyz; float op=max(smoothstep(-.25,.75,rw.z),smoothstep(.1,.9,rw.x)*(.35+.65*fx)); float so=mix(1.,mix(.40,1.05+.75*fx,op)*mix(1.,.70,smoothstep(.35,.95,rw.y)),ins); reflectedLight.indirectDiffuse*=oc*uEnvK; reflectedLight.indirectSpecular*=so*uEnvK; reflectedLight.directDiffuse*=1.-.5*wall; }`),e&&e.fs&&(n.fragmentShader=e.fs(n.fragmentShader))}}function wu(i){let t={uSel:{value:0}},e=(s,r,o,a={})=>{let l=new Os({color:16777215,...a});return l.defines={...l.defines,...r},l.onBeforeCompile=a_({...t,...o},i),l.customProgramCacheKey=()=>"bk-"+s,l},n={uPcb:{value:null},uPS:{value:null}};return{own:t,pcbU:n,op:e("op",{},{}),perf:e("perf",{PERF:1},{},{transparent:!0,depthWrite:!0,side:Dn}),pcb:e("pcb",{PCB:1},n)}}var Au=i=>new _e({transparent:!0,depthWrite:!1,uniforms:i,vertexShader:"varying vec3 vV; varying vec3 vN; varying vec3 vR; varying vec3 vp; void main(){ vec4 w=modelMatrix*vec4(position,1.); vN=normalize(mat3(modelMatrix)*normal); vV=normalize(cameraPosition-w.xyz); vp=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }",fragmentShader:"varying vec3 vV; varying vec3 vN; varying vec3 vp; uniform float uSheen; uniform vec3 uTint; uniform float uTA; void main(){ vec3 V=normalize(vV),N=normalize(vN); float c=abs(dot(V,N)); vec3 R=reflect(-V,N); float fr=.045+.955*pow(1.-c,5.); float t=R.y*.82+R.x*.42*sign(N.z+.001)+R.z*.3*N.x+vp.x*.55*abs(N.z)+vp.z*.55*abs(N.x)-vp.y*.25; float s=smoothstep(.02,.05,t)*(1.-smoothstep(.17,.42,t))+.55*smoothstep(-.10,-.085,t)*(1.-smoothstep(-.055,-.04,t)); float top=smoothstep(.35,.95,R.y)*.8; vec3 col=vec3(.93,.98,1.)*(s*uSheen+top*uSheen*.6+.10); float a=clamp(fr*1.5*(.25+s*uSheen+top),0.,.85); gl_FragColor=vec4(mix(uTint,col,a/(a+uTA)),a+uTA*(1.-a)); }"}),Tu=i=>new _e({transparent:!0,depthWrite:!1,side:He,uniforms:i,vertexShader:"varying vec3 vV; varying vec3 vN; void main(){ vec4 w=modelMatrix*vec4(position,1.); vN=normalize(mat3(modelMatrix)*normal); vV=normalize(cameraPosition-w.xyz); gl_Position=projectionMatrix*viewMatrix*w; }",fragmentShader:"varying vec3 vV; varying vec3 vN; uniform vec3 uC; uniform float uK; void main(){ float f=pow(1.-abs(dot(normalize(vV),normalize(vN))),1.8); gl_FragColor=vec4(uC,(.022+.17*f)*uK); }",blending:ai});var Lt=1/50,Re=Math.PI,$n=Math.hypot,wn=class{constructor(){this.p=[],this.n=[],this.m=[],this.i=[],this.uv=null}v(t,e,n,s,r,o){return this.p.push(t,e,n),this.n.push(s,r,o),this.m.push(this.mat),this.p.length/3-1}t(t,e,n){this.i.push(t,e,n)}q(t,e,n,s){this.i.push(t,e,n,t,n,s)}},nc=(i,t)=>t?i<1.2?8:i<4?14:i<9?22:i<24?36:i<60?64:80:i<4?8:i<9?12:i<24?20:i<60?36:44,l_=(i,t)=>t?i<1?2:i<4?4:i<10?6:9:i<1.5?1:i<5?2:i<10?3:5;function Eu(i,t,e,n,s,r){let o=[];s=Math.max(0,Math.min(s,(e-i)/2,(n-t)/2));for(let[a,l,c]of[[e-s,t+s,-.5],[e-s,n-s,0],[i+s,n-s,.5],[i+s,t+s,1]])for(let h=0;h<=r;h++){let p=Re*(c+.5*h/r);o.push([a+s*Math.cos(p),l+s*Math.sin(p)])}return o}function Cu(i,t,e){let n=i[0],s=e?-1:1;if(n==="r"){let[l,c,h,p,d]=i.slice(1).map(x=>x*Lt);if(d<.05){let x=u=>[[l+u,c+u],[h-u,c+u],[h-u,p-u],[l+u,p-u]];return{P:x(0),I:u=>x(u*s)}}let g=l_(d,t);return{P:Eu(l,c,h,p,d,g),I:x=>Eu(l+x*s,c+x*s,h-x*s,p-x*s,Math.max(d-x*s,.001),g)}}if(n==="c"){let[l,c,h]=i.slice(1).map(f=>f*Lt),p=nc(h,t),d=f=>Array.from({length:p},(g,x)=>[l+f*Math.cos(2*Re*x/p),c+f*Math.sin(2*Re*x/p)]);return{P:d(h),I:f=>d(h-f*s)}}let r=[],o=0,a=0;for(let l=1;l<i.length;l+=2)o+=i[l],a+=i[l+1],r.push([o*Lt,a*Lt]);return is.area(r.map(([l,c])=>({x:l,y:c})))<0&&r.reverse(),{P:r,I:l=>{l*=s;let c=r.length;return r.map((h,p)=>{let d=r[(p+c-1)%c],f=r[(p+1)%c],g=h[0]-d[0],x=h[1]-d[1],u=f[0]-h[0],m=f[1]-h[1],S=$n(g,x)||1,v=$n(u,m)||1;g/=S,x/=S,u/=v,m/=v;let y=-x-m,T=g+u,b=Math.max(.35,1+g*u+x*m);return[h[0]+y*l/b,h[1]+T*l/b]})}}}var c_=()=>!1,Ru=([i,t])=>({x:i,y:t,equals:c_}),h_=[(i,t,e)=>[i,t,e],(i,t,e)=>[e,i,t],(i,t,e)=>[i,e,t]];function u_(i){let t=i.length,e=i.map((n,s)=>{let r=i[(s+1)%t],o=r[1]-n[1],a=n[0]-r[0],l=$n(o,a);return l<1e-5?null:[o/l,a/l]});for(let n=0;n<t;n++)if(!e[n]){let s=n;for(;!e[s=(s+t-1)%t]&&s!==n;);e[n]=e[s]||[1,0]}return i.map((n,s)=>{let r=e[(s+t-1)%t],o=e[s];if(r[0]*o[0]+r[1]*o[1]>.76){let a=r[0]+o[0],l=r[1]+o[1],c=$n(a,l);return[[a/c,l/c],[a/c,l/c]]}return[r,o]})}function Pu(i,t,e,n,s,r,o,a,l,c){let h=h_[n],p=n===2,d=Cu(o,t,!1),f=a.map(_=>Cu(_,t,!0)),g=l?0:Math.min(e,(r-s)/2*.98),x=g>=(t?.1:.4)?g:0,u=[d,...f],m=u.map(_=>x?_.I(x):_.P),S=m[0].map(Ru),v=m.slice(1).map(_=>_.map(Ru)),y=is.triangulateShape(S,v),T=m.flat();for(let[_,C]of[[r,1],[s,-1]]){let P=i.p.length/3;for(let[R,M]of T){let L=h(R,M,_),E=h(0,0,C);i.v(...L,...E),c&&i.uv.push(R,M,c[0],c[1])}for(let[R,M,L]of y)C>0!==p?i.t(P+R,P+M,P+L):i.t(P+R,P+L,P+M);u.capStart=u.capStart||[],u.capStart.push(P)}if(l)return;let b=0;u.forEach((_,C)=>{let P=_.P,R=P.length,M=u_(C?P.map(z=>z):P),L=C?-1:1,E=s+x,D=r-x,U=[],B=[],O=(z,V,q)=>{let[J,it]=P[z],wt=M[z][V];return i.v(...h(J,it,q),...h(wt[0]*L,wt[1]*L,0))};for(let z=0;z<R;z++){let V=M[z][0]===M[z][1]||M[z][0][0]===M[z][1][0]&&M[z][0][1]===M[z][1][1],q=O(z,0,E),J=O(z,0,D);U.push([q,V?q:O(z,1,E)]),B.push([J,V?J:O(z,1,D)])}for(let z=0;z<R;z++){let V=(z+1)%R,q=U[z][1],J=U[V][0],it=B[V][0],wt=B[z][1],Y=u.capStart[0]+b,ot=u.capStart[1]+b,_t=C>0!==p;$n(P[z][0]-P[V][0],P[z][1]-P[V][1])<1e-4||(_t?i.q(q,wt,it,J):i.q(q,J,it,wt),x&&(_t?i.q(wt,Y+z,Y+V,it):i.q(wt,it,Y+V,Y+z),_t?i.q(ot+z,q,J,ot+V):i.q(ot+z,ot+V,J,q)))}b+=R})}function d_(i,t,e,n){let s=0,r=0,o=0;for(let a=0;a<n.length;a+=6){s+=n[a],r+=n[a+1],o+=n[a+2];let l=[s*Lt,r*Lt,o*Lt],c=[l[0]+n[a+3]*Lt,l[1]+n[a+4]*Lt,l[2]+n[a+5]*Lt],h=Math.min(n[a+3],n[a+4],n[a+5])*Lt,p=Math.min(e,h*.45),d=p>=(t?.1:.45)?p:0,f=i.p.length/3,g=(x,u,m)=>f+x*8+(u?4:0)+m;for(let x=0;x<3;x++){let u=(x+1)%3,m=(x+2)%3;for(let S=0;S<2;S++)for(let v=0;v<4;v++){let y=[0,0,0],T=[0,0,0];y[x]=S?c[x]:l[x],y[u]=v&1?c[u]-d:l[u]+d,y[m]=v&2?c[m]-d:l[m]+d,T[x]=S?1:-1,i.v(...y,...T)}i.q(g(x,1,0),g(x,1,1),g(x,1,3),g(x,1,2)),i.q(g(x,0,0),g(x,0,2),g(x,0,3),g(x,0,1))}if(d){for(let x=0;x<3;x++){let u=(x+1)%3;for(let m=0;m<2;m++)for(let S=0;S<2;S++){let v=g(x,m,S?1:0),y=g(x,m,S?3:2),T=g(u,S,m?2:0),b=g(u,S,m?3:1);m===S?i.q(v,T,b,y):i.q(v,y,b,T)}}for(let x=0;x<8;x++){let u=x&1,m=x>>1&1,S=x>>2&1,v=g(0,u,m|S<<1),y=g(1,m,S|u<<1),T=g(2,S,u|m<<1);u^m^S?i.t(v,y,T):i.t(v,T,y)}}}}var f_=[(i,t,e)=>[e,i,t],(i,t,e)=>[t,e,i],(i,t,e)=>[i,t,e]];function ua(i,t,e,n,s){let r=f_[t],o=null;for(let a of n){if(!a){o=null;continue}let[l,c,h,p]=a,d=i.p.length/3;for(let f=0;f<s;f++){let g=2*Re*f/s,x=Math.cos(g),u=Math.sin(g),m=r(l*x,l*u,c),S=r(h*x,h*u,p);i.v(e[0]+m[0],e[1]+m[1],e[2]+m[2],...S)}if(o!==null)for(let f=0;f<s;f++){let g=(f+1)%s;i.q(o+f,o+g,d+g,d+f)}o=d}}function p_(i,t,e,n,s){for(let r=0;r<s.length;r+=6){let o=s[r+4]*Lt,a=s[r+5]*Lt,l=[s[r+1]*Lt,s[r+2]*Lt,s[r+3]*Lt],c=Math.min(e,o*.4,Math.abs(a)*.45),h=c>=(t?.15:.5)?c:0,p=n&&(n<8||t)?n:nc(o,t),d=Math.min(0,a),f=Math.max(0,a);ua(i,s[r],l,[[0,d,0,-1],[o-h,d,0,-1],...h?[]:[null],[o,d+h,1,0],[o,f-h,1,0],...h?[]:[null],[o-h,f,0,1],[0,f,0,1]],p)}}function m_(i,t,e,n){let s=n[4]*Lt,r=n[5]*Lt,o=n[6]*Lt,a=$n(o,s-r),l=o/a,c=(s-r)/a;ua(i,n[0],[n[1]*Lt,n[2]*Lt,n[3]*Lt],[[0,0,0,-1],[s,0,0,-1],null,[s,0,l,c],[r,o,l,c],null,[r,o,0,1],[0,o,0,1]],e||nc(Math.max(s,r),t))}var hi=(i,t)=>[i[0]-t[0],i[1]-t[1],i[2]-t[2]],Xe=(i,t,e=1)=>[i[0]+t[0]*e,i[1]+t[1]*e,i[2]+t[2]*e],Iu=(i,t)=>i[0]*t[0]+i[1]*t[1]+i[2]*t[2],nr=(i,t)=>[i[1]*t[2]-i[2]*t[1],i[2]*t[0]-i[0]*t[2],i[0]*t[1]-i[1]*t[0]],Bn=i=>{let t=$n(...i)||1;return[i[0]/t,i[1]/t,i[2]/t]};function ds(i,t,e){let n=[i[0]];for(let s=1;s<i.length-1;s++){let r=i[s],o=hi(i[s-1],r),a=hi(i[s+1],r),l=$n(...o),c=$n(...a),h=Bn(o),p=Bn(a),d=Math.acos(Math.max(-1,Math.min(1,Iu(h,p))));if(d>Re-.01||!t){n.push(r);continue}let f=Math.min(t/Math.tan(d/2),l*.49,c*.49),g=f*Math.tan(d/2),x=Xe(r,Bn(Xe(h,p)),g/Math.sin(d/2)),u=hi(Xe(r,h,f),x),m=hi(Xe(r,p,f),x),S=Re-d,v=Math.max(2,Math.round(e*S/(Re/2)));for(let y=0;y<=v;y++){let T=y/v,b=Math.sin((1-T)*S)/Math.sin(S),_=Math.sin(T*S)/Math.sin(S);n.push(Xe(x,[u[0]*b+m[0]*_,u[1]*b+m[1]*_,u[2]*b+m[2]*_]))}}return n.push(i[i.length-1]),n}function ui(i,t,e,n,s=!0){let r=null,o=null,a=t.length;for(let l=0;l<a;l++){let c=Bn(hi(t[Math.min(l+1,a-1)],t[Math.max(l-1,0)]));r||(r=Math.abs(c[2])<.9?Bn(nr(c,[0,0,1])):Bn(nr(c,[1,0,0]))),r=Bn(Xe(r,c,-Iu(r,c)));let h=nr(c,r),p=i.p.length/3;if(s&&l===0){let f=i.p.length/3;for(let g=0;g<n;g++){let x=2*Re*g/n;i.v(...Xe(Xe(t[0],r,e*Math.cos(x)),h,e*Math.sin(x)),-c[0],-c[1],-c[2])}for(let g=1;g<n-1;g++)i.t(f,f+g+1,f+g)}let d=i.p.length/3;for(let f=0;f<n;f++){let g=2*Re*f/n,x=Xe([r[0]*Math.cos(g),r[1]*Math.cos(g),r[2]*Math.cos(g)],h,Math.sin(g));i.v(...Xe(t[l],x,e),...x)}if(o!==null)for(let f=0;f<n;f++){let g=(f+1)%n;i.q(o+f,o+g,d+g,d+f)}if(o=d,s&&l===a-1){let f=i.p.length/3;for(let g=0;g<n;g++){let x=2*Re*g/n;i.v(...Xe(Xe(t[l],r,e*Math.cos(x)),h,e*Math.sin(x)),...c)}for(let g=1;g<n-1;g++)i.t(f,f+g,f+g+1)}}}function ic(i,t,{pts:e,r:n,pitch:s,rowp:r,R:o,cols:a,rows:l,side:c,mat:h,alt:p}){let d=ds(e,o,t?10:5),f=Bn(c),g=d.map((x,u)=>Bn(hi(d[Math.min(u+1,d.length-1)],d[Math.max(u-1,0)])));for(let x=0;x<l;x++)for(let u=0;u<a;u++){let m=(u-(a-1)/2)*s,S=(x-(l-1)/2)*r;i.mat=p!==void 0&&(u===0||u===a-1)?p:h,ui(i,d.map((v,y)=>Xe(Xe(v,f,m),nr(g[y],f),S)),n,t?8:5)}}function g_(i,t,e){let[n,s,r,o,a,l,c,h,p,d,f,g]=e,x=t?14:6,u=t?9:5,m=[];for(let y=0;y<u;y++)m.push([y/(u-1),1]);for(let y=u-2;y>0;y--)m.push([y/(u-1),-1]);let S=m.length,v=Re/180;for(let y=0;y<n;y++){let T=2*Re*y/n,b=[];for(let P=0;P<=x;P++){let R=P/x,M=s-.6+(r-s+.6)*R,L=o+(a-o)*Math.sin(R*Re/2),E=(l+(c-l)*R**.8)*v,D=h*v*R**1.35,U=R<.93?1:Math.sqrt(Math.max(0,1-((R-.93)/.07)**2*.12));b.push(m.map(([B,O])=>{let z=(1-Math.cos(Re*B))/2,V=5*d*(.2969*Math.sqrt(z)-.126*z-.3516*z*z+.2843*z**3-.1015*z**4)*(1-.35*R),q=p*L*4*z*(1-z)+O*(V+.12),J=(z-.5)*L*U,it=J*Math.cos(E)-q*Math.sin(E),wt=J*Math.sin(E)+q*Math.cos(E),Y=T+D+it/M;return[M*Math.cos(Y),f*M*Math.sin(Y),g+wt]}))}let _=i.p.length/3;for(let P=0;P<=x;P++)for(let R=0;R<S;R++){let M=hi(b[Math.min(P+1,x)][R],b[Math.max(P-1,0)][R]),L=hi(b[P][(R+1)%S],b[P][(R+S-1)%S]),E=Bn(nr(L,M));i.v(...b[P][R],E[0]*f,E[1]*f,E[2]*f)}for(let P=0;P<x;P++)for(let R=0;R<S;R++){let M=(R+1)%S,L=[_+P*S+R,_+P*S+M,_+(P+1)*S+M,_+(P+1)*S+R];f>0?i.q(...L):i.q(L[3],L[2],L[1],L[0])}let C=_+x*S;for(let P=1;P<S-1;P++)f>0?i.t(C,C+P,C+P+1):i.t(C,C+P+1,C+P)}}var __=i=>i==="pcb"?"pcb":i==="glass"?"glass":"op";function Lu(i,t,e,n){if(e[0]==="x"){let[,a,l,c,h,p]=e,d={};Lu(d,t,p,n);for(let f in d){let g=d[f],x=i[f]||(i[f]=new wn),u=g.p.length/3;g.uv&&(x.uv=x.uv||[]);for(let m=0;m<a;m++){let S=x.p.length/3;for(let v=0;v<u;v++)x.p.push(g.p[v*3]+m*l*Lt,g.p[v*3+1]+m*c*Lt,g.p[v*3+2]+m*h*Lt),x.n.push(g.n[v*3],g.n[v*3+1],g.n[v*3+2]),x.m.push(g.m[v]);if(g.uv)for(let v of g.uv)x.uv.push(v);for(let v of g.i)x.i.push(S+v)}}return}if(e[2]>t)return;let s=n&&n[e[1]]||e[1],r=e[0]==="f"?"perf":__(s),o=i[r]||(i[r]=new wn);switch(o.mat=On[s]??0,e[0]){case"b":d_(o,t,e[3]*Lt,e[4]);break;case"c":p_(o,t,e[3]*Lt,e[4],e[5]);break;case"n":m_(o,t,e[3],e[4]);break;case"e":Pu(o,t,e[3]*Lt,e[4],e[5]*Lt,e[6]*Lt,e[7],e[8]);break;case"f":{o.uv=o.uv||[];let a=e[4]*Lt,l=e[5]*Lt;Pu(o,t,0,e[3],Math.min(a,l),Math.max(a,l),e[6],e[7],!0,[e[8]*Lt,e[9]*Lt]);break}case"t":{let a=[];for(let c=0;c<e[5].length;c+=3)a.push([e[5][c]*Lt,e[5][c+1]*Lt,e[5][c+2]*Lt]);let l=e[3]*Lt;ui(o,e[4]?ds(a,e[4]*Lt,t?8:4):a,l,t?l>4?18:l>1.5?12:8:l>4?12:l>1.5?8:5);break}case"k":{let a=[];for(let l=0;l<e[10].length;l+=3)a.push([e[10][l]*Lt,e[10][l+1]*Lt,e[10][l+2]*Lt]);ic(o,t,{pts:a,r:e[3]*Lt,pitch:e[4]*Lt,rowp:e[5]*Lt,R:e[6]*Lt,cols:e[7],rows:e[8],side:e[9],mat:o.mat,alt:On[e[11]]});break}case"l":g_(o,t,e[3]);break}}function da(i){let t=new Ge,e=i.p.length/3,n=new Int8Array(e*4);for(let s=0;s<e;s++)for(let r=0;r<3;r++)n[s*4+r]=Math.round(i.n[s*3+r]*127);return t.setAttribute("position",new pe(new Float32Array(i.p),3)),t.setAttribute("normal",new pe(n,4,!0)),t.setAttribute("aM",new pe(new Uint8Array(i.m),1)),i.uv&&t.setAttribute("aP",new pe(new Float32Array(i.uv),4)),t.setIndex(new pe(e>65535?new Uint32Array(i.i):new Uint16Array(i.i),1)),t.computeBoundingSphere(),t.computeBoundingBox(),t}function Du(i,t,e){let n=[],s=[],r=[];return i.n.forEach(([o,a,l,c,h,p],d)=>{let f=new Ht().makeRotationFromEuler(new je(c[0]*Re/180,c[1]*Re/180,c[2]*Re/180,"ZYX")).setPosition(l[0]*Lt,l[1]*Lt,l[2]*Lt),g=a<0||Object.keys(h).length>0;g?(s[d]=d,r[d]=new Ht,n[d]={name:o,parent:a<0?-1:s[a],matrix:a<0?f:r[a].clone().multiply(f),flags:h,S:{}}):(s[d]=s[a],r[d]=r[a].clone().multiply(f));let x={};for(let u of p)Lu(g?n[d].S:x,t,u,e);if(!g){let u=new G,m=new Ut().getNormalMatrix(r[d]),S=n[s[d]].S;for(let v in x){let y=x[v],T=S[v]||(S[v]=new wn),b=T.p.length/3;y.uv&&(T.uv=T.uv||[]);for(let _=0;_<y.p.length;_+=3)u.set(y.p[_],y.p[_+1],y.p[_+2]).applyMatrix4(r[d]),T.p.push(u.x,u.y,u.z),u.set(y.n[_],y.n[_+1],y.n[_+2]).applyMatrix3(m).normalize(),T.n.push(u.x,u.y,u.z),T.m.push(y.m[_/3]);if(y.uv)for(let _ of y.uv)T.uv.push(_);for(let _ of y.i)T.i.push(b+_)}}}),n.map(o=>o&&{name:o.name,parent:o.parent,matrix:o.matrix,flags:o.flags,geo:Object.fromEntries(Object.entries(o.S).map(([a,l])=>[a,da(l)]))})}var Nu=i=>()=>{i|=0,i=i+1831565813|0;let t=Math.imul(i^i>>>15,1|i);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296},Uu=i=>i.form.length*31+i.tier.charCodeAt(0)*7+i.W|0,Fu={x16:[28,118.4],x4:[28,67],x1:[28,53]},ir=i=>163.83+20.32*i;function fa(i,t,e,n=1.2){if(t<3+n||e<3+n||t>i.W-3-n||e>i.H-3-n)return!1;for(let s of i.occ)if(t>s[0]-n&&t<s[2]+n&&e>s[1]-n&&e<s[3]+n)return!1;for(let s of i.holes)if(Math.hypot(t-s[0],e-s[1])<6.4+n)return!1;return!0}function Ou(i){let t=Nu(Uu(i)),e=[],n=[],s=[],r=1.57,o=50,a=(f,g,x,u,m)=>{let[S,v,y]=x===4?[1,.5,.5]:x===6?[1.6,.8,.75]:[2,1.25,1.1];u&&([S,v]=[v,S]),m&&(y*=.55),(m?n:e).push([f-S/2,g-v/2,r,S,v,y]);let T=x===4?.24:.34;for(let b of[-1,1])u?s.push([f-S/2-.02,g+b*(v/2-T/2)-T/2,r,S+.04,T,y+.02]):s.push([f+b*(S/2-T/2)-T/2,g-v/2-.02,r,T,v+.04,y+.02])},l=(f,g,x,u,m,S,v,y)=>{for(let T=0;T<x;T++)fa(i,f+T*u,g+T*m,.2)&&a(f+T*u,g+T*m,S,v,y)},[c,h]=i.cpu;if(l(c-34.5,h-32,30,0,2.15,6),l(c+34.6,h-32,30,0,2.15,4),l(c-30,h+43,28,2.2,0,6,1),l(c-29,h+45.6,20,3,0,4,1,1),i.dimm_x.forEach(f=>l(f+5.6,20,34,0,3.9,4)),i.pcie.forEach(([f,g])=>l(Fu[g][0]+13,ir(f)-8.6,28,2.6,0,4,1)),i.chipset){let f=i.chipset;l(f[0]+2,f[1]-3,22,2.5,0,6,1),l(f[0]+2,f[3]+3.2,22,2.5,0,6,1),l(f[0]-3,f[1]+4,20,0,2.4,4,0,1),l(f[2]+3,f[1]+4,20,0,2.4,4)}let p=i.W*i.H/74e3*520;for(let f=0;f<p;f++){let g=4+t()*(i.W-8),x=4+t()*(i.H-8),u=t()<.5,m=1+(t()*4|0),S=t()<.7?4:6,v=t()<.45;for(let y=0;y<m;y++){let T=g+(u?y*1.5:0),b=x+(u?0:y*1.5);fa(i,T,b,.8)&&a(T,b,S,u,v)}}let d=f=>{let g=[],x=[0,0,0];for(let[u,m,S,v,y,T]of f){let b=[Math.round(u*o),Math.round(-(m+y)*o),Math.round(S*o)];g.push(b[0]-x[0],b[1]-x[1],b[2]-x[2],Math.round(v*o),Math.round(y*o),Math.round(T*o)),x=b}return g};return[["b","mlcc",1,0,d(e)],["b","res",1,0,d(n)],["b","tin",1,0,d(s)]]}function Bu(i,t,e){let n=document.createElement("canvas"),s=i.W,r=i.H;n.width=Math.round(s*t),n.height=Math.round(r*t);let o=n.getContext("2d"),a=Nu(Uu(i)+9);o.fillStyle="#000",o.fillRect(0,0,n.width,n.height),o.scale(t,t),o.globalCompositeOperation="lighter",o.lineJoin=o.lineCap="round";let[l,c]=i.cpu,h="#b40000",p="#440000",d="#00ff00",f="#0000ff",g=M=>{o.fillStyle=p,o.beginPath(),M.forEach(([L,E],D)=>D?o.lineTo(L,E):o.moveTo(L,E)),o.closePath(),o.fill()},x=(M,L,E=h)=>{o.strokeStyle=E,o.lineWidth=L,o.beginPath(),M.forEach(([D,U],B)=>B?o.lineTo(D,U):o.moveTo(D,U)),o.stroke()},u=(M,L,E,D)=>{o.fillStyle=D,o.beginPath(),o.arc(M,L,E,0,7),o.fill()},m=(M,L,E=.3)=>{u(M,L,E,h),u(M,L,E*.5,f)},S=(M,L)=>M.map((E,D)=>{let U=M[Math.max(0,D-1)],B=M[Math.min(M.length-1,D+1)],O=(J,it)=>{let wt=Math.hypot(it[0]-J[0],it[1]-J[1])||1;return[-(it[1]-J[1])/wt,(it[0]-J[0])/wt]};if(!D){let J=O(E,B);return[E[0]+J[0]*L,E[1]+J[1]*L]}if(D===M.length-1){let J=O(U,E);return[E[0]+J[0]*L,E[1]+J[1]*L]}let z=O(U,E),V=O(E,B),q=1+z[0]*V[0]+z[1]*V[1];return[E[0]+(z[0]+V[0])*L/q,E[1]+(z[1]+V[1])*L/q]}),v=(M,L,E=.6,D=.2,U=0)=>{for(let B=0;B<L;B++){let O=U?((B>>1)-(L/2-1)/2)*E*2.6+(B%2?.5:-.5)*E*.62:(B-(L-1)/2)*E,z=S(M,O);x(z,D),m(...z[0],.24),m(...z[z.length-1],.24)}};if(g([[l-60,2],[l+40,2],[l+40,c-48],[l-34,c-48],[l-40,c-38],[l-40,c+44],[l-52,c+50],[l-60,c+50]].map(([M,L])=>[Math.max(2,M),Math.max(2,L)])),g([[i.atx24[0]-22,20],[s-1.5,20],[s-1.5,142],[i.atx24[0]-12,142],[i.atx24[0]-22,128]]),i.chipset){let M=i.chipset;g([[M[0]-30,M[1]-34],[M[0]-4,M[1]-34],[M[0]-4,M[1]-4],[M[0]-20,M[1]+10],[M[0]-30,M[1]+10]]),g([[M[0]-2,M[3]+4],[s-18,M[3]+4],[s-14,M[3]+10],[s-14,r-12],[M[0]-2,r-12]])}let y=l+34,T=72;for(let M=0;M<T;M++){let L=c-58+M*1.62,E=i.dimm_x[M%i.dimm_x.length]-3,D=y+(E-y)*(.15+a()*.25),U=y+(E-y)*(.5+a()*.35),B=[[y,L],[D,L]];if(L<6||L>r-6)continue;let O=D,z=1;for(;O<U;){let V=z?L-.8:L;B.push([O,V],[O+1,V]),O+=1,z^=1}B.push([O,L],[E,L]),x(B,.18),m(y,L,.25)}i.dimm_x.forEach(M=>{for(let L=0;L<40;L++)x([[M+2.4,i.dimm_cy-64+L*3.3],[M+7.2,i.dimm_cy-63.2+L*3.3]],.18)});let b=ir(0);if(v([[l-27,c+36],[l-27,c+48],[l-41,c+62],[l-41,b-5]],16,.55,.2,1),v([[l-11,c+36],[l-11,c+52],[l-15,c+56],[l-15,b-5]],16,.55,.2,1),i.chipset){let M=i.chipset,L=(M[0]+M[2])/2;v([[l+19,c+36],[l+19,M[1]-28],[L-16,M[1]-4-(L-16-l-19>24?0:6)],[L-16,M[1]-1]],20,.6),v([[l+30,c+36],[l+30,M[1]-38],[L+2,M[1]-14],[L+2,M[1]-1]],18,.6),i.m2.forEach(E=>{let D=E[1];E[2]!==2&&v([[M[0]-1,(M[1]+M[3])/2],[M[0]-14,(M[1]+M[3])/2],[M[0]-14-6,D+6*Math.sign((M[1]+M[3])/2-D)],[E[0]+86,D]],8,.55,.2,1)}),v([[M[2]+1,M[1]+10],[s-20,M[1]+10]],14,.8,.2,1),v([[L-12,M[3]+1],[L-12,M[3]+14],[L-26,r-18],[Math.max(100,L-70),r-18],[Math.max(92,L-78),r-10]],10,.6,.2,1),v([[L+6,M[3]+1],[L+6,M[3]+16],[L+16,r-14]],12,.6),v([[M[2]-6,M[3]+1],[M[2]-6,M[3]+8],[s-14,r-20]],9,.8)}v([[30,30],[35,60],[35,150],[26,160],[26,Math.min(214,r-30)],[34,Math.min(222,r-22)]],14,.6),v([[22,152],[22,Math.min(206,r-40)],[30,Math.min(214,r-32)],[30,r-22],[38,r-14],[66,r-14]],12,.62);for(let M=0;M<12;M++)v([[i.atx24[0]-7,i.atx24[1]-23+M*4.2],[i.atx24[0]-15-M%3*2,i.atx24[1]-23+M*4.2],[i.atx24[0]-20-M%4,i.atx24[1]-18+M*4.2]],2,.7,.34);let _=s*r/74e3*900;for(let M=0;M<_;M++){let L=3+a()*(s-6),E=3+a()*(r-6);if(!fa(i,L,E,0))continue;let D=[0,90,45,135][a()*4|0]*Math.PI/180,U=1.5+a()*5.5,B=[[L,E],[L+U*Math.cos(D),E+U*Math.sin(D)]],O=D+(a()<.5?-.785:.785),z=1+a()*4;B.push([B[1][0]+z*Math.cos(O),B[1][1]+z*Math.sin(O)]),x(B,[.18,.2,.3][a()*3|0]),m(...B[0],.27),m(...B[2],.27)}for(let M=1.6;M<s;M+=3.2)m(M,1.4,.27),m(M,r-1.4,.27);for(let M=1.6;M<r;M+=3.2)m(1.4,M,.27),m(s-1.4,M,.27);for(let[M,L]of i.holes){u(M,L,4.2,f);for(let E=0;E<8;E++)m(M+5.2*Math.cos(E*.785+.39),L+5.2*Math.sin(E*.785+.39),.3);o.strokeStyle=d,o.lineWidth=.18,o.beginPath(),o.arc(M,L,6.1,0,7),o.stroke()}let C=(M,L,E,D,U=.16)=>{o.strokeStyle=d,o.lineWidth=U,o.strokeRect(M,L,E-M,D-L)},P=(M,L,E,D=1.7,U=0)=>{o.save(),o.translate(M,L),o.rotate(U*Math.PI/180),o.fillStyle=d,o.font=`600 ${D}px ui-monospace,Menlo,Consolas,monospace`,o.fillText(E,0,0),o.restore()};i.dimm_x.forEach((M,L)=>{C(M-4.2,i.dimm_cy-76.5,M+4.2,i.dimm_cy+76.5),P(M-2.6,i.dimm_cy+79.6,(i.dimm_x.length>2?["A1","A2","B1","B2"]:["A","B"])[L],1.9)}),i.pcie.forEach(([M,L],E)=>{let[D,U]=Fu[L];C(D-2.6,ir(M)-5.4,U+9,ir(M)+5.4),P(U+11,ir(M)+.7,`PCIEX${L.slice(1)}_${E+1}`)}),i.m2.forEach((M,L)=>{M[2]!==2&&(C(M[0]-4,M[1]-12,M[0]+86,M[1]+12,.14),P(M[0]+88,M[1]+.6,`M.2_${L+1}`,1.8),[[42,"2242"],[60,"2260"],[80,"2280"]].forEach(([E,D])=>P(M[0]+E-1.6,M[1]+14,D,1.2)))}),i.chipset&&C(...i.chipset,.2),C(i.atx24[0]-6.4,i.atx24[1]-27.4,i.atx24[0]+6.4,i.atx24[1]+27.4),P(i.atx24[0]-7.4,i.atx24[1]+30.4,"ATX_PWR"),i.eps.forEach(([M,L])=>P(M-9,L+8,"CPU_PWR",1.6)),i.hdr.forEach(([M,L,E,D,U])=>{P(M-E*1.27,L-4.4,U,1.5),C(M-E*1.27-.6,L-D*1.27-.6,M+E*1.27+.6,L+D*1.27+.6)}),i.fans.forEach(([M,L,E])=>P(M-5.4,L+5.4,E,1.5)),i.sata.forEach(([M,L,E],D)=>E==="h"&&P(M-27,L-7.8,`SATA6G_${D*2+1}_${D*2+2}`,1.4)),i.ics.forEach(([M,L,E,D])=>u(M-.8,L-.8,.3,d));for(let M=0;M<420*s*r/74e3;M++){let L=4+a()*(s-13),E=4+a()*(r-8);fa(i,L,E,.6)&&P(L,E,"CRLUQD"[a()*6|0]+(10+a()*980|0),.95,a()<.33?90:0)}let R=new Is(n);return R.colorSpace=bn,R.generateMipmaps=!0,R.minFilter=Yn,R.magFilter=me,R.anisotropy=e,R}var pa={parts:{fan_80_airflow:{size:80,depth:25,style:"airflow"},fan_80_pressure:{size:80,depth:25,style:"pressure"},fan_80_standard:{size:80,depth:25,style:"standard"},fan_92_airflow:{size:92,depth:25,style:"airflow"},fan_92_pressure:{size:92,depth:25,style:"pressure"},fan_92_standard:{size:92,depth:25,style:"standard"},fan_120_airflow:{size:120,depth:25,style:"airflow"},fan_120_pressure:{size:120,depth:25,style:"pressure"},fan_120_standard:{size:120,depth:25,style:"standard"},fan_140_airflow:{size:140,depth:25,style:"airflow"},fan_140_pressure:{size:140,depth:25,style:"pressure"},fan_140_standard:{size:140,depth:25,style:"standard"},fan_92_slim:{size:92,depth:15,style:"airflow"},socket_am5:{mount:[54,90]},cpu_am5:{},socket_lga1700:{mount:[78,78]},cpu_lga1700:{},cooler_tower_s:{fans:[{size:120,pos:[40.8,-94,0],rot:[0,90,0],style:"pressure",lift:!0}],box:[-28,54.6,64],height:154.8,under:[34,0]},cooler_tower_d1:{fans:[{size:120,pos:[0,-94,0],rot:[0,90,0],style:"pressure"}],box:[-62,62,68.5],height:157.8,under:[42,0]},cooler_tower_d2:{fans:[{size:120,pos:[0,-94,0],rot:[0,90,0],style:"pressure"},{size:120,pos:[75.6,-94,0],rot:[0,90,0],style:"pressure",lift:!0}],box:[-62,89,68.5],height:157.8,under:[34,0]},cooler_stock_amd:{fans:[],box:[-49.5,49.5,52],height:55,socket:"am5",mount:[54,90]},cooler_stock_intel:{fans:[],box:[-43.5,43.5,43.5],height:45,socket:"lga1700",mount:[78,78]},cooler_low:{fans:[{size:92,depth:15,pos:[0,-34.4,0],rot:[90,0,0],style:"airflow"}],box:[-47,47,50],height:42.6},cooler_aio:{fans:[],box:[-37,37,37],height:46.5,ports:[[-13,-33,49],[13,-33,49]],tube:6.2},rad_120:{size:120,L:155,W:120,T:27,count:1,fan:120,centre:4.5,ports:[[-66.5,-18,-26.5],[-66.5,18,-26.5]]},rad_240:{size:240,L:277,W:120,T:27,count:2,fan:120,centre:4.5,ports:[[-127.5,-18,-26.5],[-127.5,18,-26.5]]},rad_280:{size:280,L:315,W:140,T:27,count:2,fan:140,centre:4.5,ports:[[-146.5,-18,-26.5],[-146.5,18,-26.5]]},rad_360:{size:360,L:397,W:120,T:27,count:3,fan:120,centre:4.5,ports:[[-187.5,-18,-26.5],[-187.5,18,-26.5]]},rad_420:{size:420,L:457,W:140,T:27,count:3,fan:140,centre:4.5,ports:[[-217.5,-18,-26.5],[-217.5,18,-26.5]]},ram_ddr4_std:{height:34,gen:"ddr4",w:8},ram_ddr4_lp:{height:31.6,gen:"ddr4",w:8},ram_ddr4_tall:{height:44,gen:"ddr4",w:8},ram_ddr4_lit:{height:41,gen:"ddr4",w:8},ram_ddr4_ws:{height:31.25,gen:"ddr4",w:3.6},ram_ddr5_std:{height:34,gen:"ddr5",w:8},ram_ddr5_lp:{height:31.6,gen:"ddr5",w:8},ram_ddr5_tall:{height:44,gen:"ddr5",w:8},ram_ddr5_lit:{height:41,gen:"ddr5",w:8},ram_ddr5_ws:{height:31.25,gen:"ddr5",w:3.6},ssd_m2:{height:4.5,L:80},ssd_m2hs:{height:11.4,L:80},drive_ssd25:{L:100,W:69.85,H:7,port:[-50,-5.424999999999997,3.9]},drive_hdd35:{L:147,W:101.6,H:26.1,port:[-73.5,-14.299999999999997,3.9]},psu_atx_140_non:{form:"atx",W:150,H:86,L:140,mod:"non",sockets:[],bundle:[142,-34,43]},psu_atx_140_semi:{form:"atx",W:150,H:86,L:140,mod:"semi",sockets:[[147,6,60,5,2],[147,34,60,5,2],[147,-54,32,4,2],[147,-32,32,4,2],[147,-10,32,4,2],[147,14,32,6,2],[147,42,32,6,2]],bundle:[142,-34,60.199999999999996]},psu_atx_140_full:{form:"atx",W:150,H:86,L:140,mod:"full",sockets:[[147,-52,60,13,2],[147,6,60,5,2],[147,34,60,5,2],[147,-54,32,4,2],[147,-32,32,4,2],[147,-10,32,4,2],[147,14,32,6,2],[147,42,32,6,2]],bundle:[142,-34,60.199999999999996]},psu_atx_160_non:{form:"atx",W:150,H:86,L:160,mod:"non",sockets:[],bundle:[162,-34,43]},psu_atx_160_semi:{form:"atx",W:150,H:86,L:160,mod:"semi",sockets:[[167,6,60,5,2],[167,34,60,5,2],[167,-54,32,4,2],[167,-32,32,4,2],[167,-10,32,4,2],[167,14,32,6,2],[167,42,32,6,2]],bundle:[162,-34,60.199999999999996]},psu_atx_160_full:{form:"atx",W:150,H:86,L:160,mod:"full",sockets:[[167,-52,60,13,2],[167,6,60,5,2],[167,34,60,5,2],[167,-54,32,4,2],[167,-32,32,4,2],[167,-10,32,4,2],[167,14,32,6,2],[167,42,32,6,2]],bundle:[162,-34,60.199999999999996]},psu_atx_180_non:{form:"atx",W:150,H:86,L:180,mod:"non",sockets:[],bundle:[182,-34,43]},psu_atx_180_semi:{form:"atx",W:150,H:86,L:180,mod:"semi",sockets:[[187,6,60,5,2],[187,34,60,5,2],[187,-54,32,4,2],[187,-32,32,4,2],[187,-10,32,4,2],[187,14,32,6,2],[187,42,32,6,2]],bundle:[182,-34,60.199999999999996]},psu_atx_180_full:{form:"atx",W:150,H:86,L:180,mod:"full",sockets:[[187,-52,60,13,2],[187,6,60,5,2],[187,34,60,5,2],[187,-54,32,4,2],[187,-32,32,4,2],[187,-10,32,4,2],[187,14,32,6,2],[187,42,32,6,2]],bundle:[182,-34,60.199999999999996]},psu_sfx_100_non:{form:"sfx",W:125,H:63.5,L:100,mod:"non",sockets:[],bundle:[102,-29.087209302325583,31.75]},psu_sfx_100_semi:{form:"sfx",W:125,H:63.5,L:100,mod:"semi",sockets:[[107,14,46,5,2],[107,40,46,4,2],[107,-44,22,4,2],[107,-22,22,4,2],[107,2,22,6,2],[107,32,22,6,2]],bundle:[102,-29.087209302325583,44.449999999999996]},psu_sfx_100_full:{form:"sfx",W:125,H:63.5,L:100,mod:"full",sockets:[[107,-32,46,12,2],[107,14,46,5,2],[107,40,46,4,2],[107,-44,22,4,2],[107,-22,22,4,2],[107,2,22,6,2],[107,32,22,6,2]],bundle:[102,-29.087209302325583,44.449999999999996]},psu_sfxl_130_non:{form:"sfxl",W:125,H:63.5,L:130,mod:"non",sockets:[],bundle:[132,-29.087209302325583,31.75]},psu_sfxl_130_semi:{form:"sfxl",W:125,H:63.5,L:130,mod:"semi",sockets:[[137,14,46,5,2],[137,40,46,4,2],[137,-44,22,4,2],[137,-22,22,4,2],[137,2,22,6,2],[137,32,22,6,2]],bundle:[132,-29.087209302325583,44.449999999999996]},psu_sfxl_130_full:{form:"sfxl",W:125,H:63.5,L:130,mod:"full",sockets:[[137,-32,46,12,2],[137,14,46,5,2],[137,40,46,4,2],[137,-44,22,4,2],[137,-22,22,4,2],[137,2,22,6,2],[137,32,22,6,2]],bundle:[132,-29.087209302325583,44.449999999999996]},board_itx_low:{form:"itx",tier:"low",W:170.18,H:170.18,T:1.57,holes:[[33.02,6.35],[165.1,6.35],[10.16,163.83],[165.1,163.83]],cpu:[88,72],dimm_x:[142.5,152],dimm_cy:77,pcie:[[0,"x16"]],slots:1,m2:[[39.2,138.5,0]],atx24:[163.70000000000002,74.3],eps:[[50.5,7.9]],sata:[[135,159.20000000000002,"v"]],usb3:[164,116],usbc:null,hdr:[[151,161,4,2,"F_PANEL"]],fans:[[124,26,"CPU_FAN"],[40,119,"SYS_FAN"]],chipset:null,cmos:null,ioh:41.6},board_itx_mid:{form:"itx",tier:"mid",W:170.18,H:170.18,T:1.57,holes:[[33.02,6.35],[165.1,6.35],[10.16,163.83],[165.1,163.83]],cpu:[88,72],dimm_x:[142.5,152],dimm_cy:77,pcie:[[0,"x16"]],slots:1,m2:[[39.2,138.5,2]],atx24:[163.70000000000002,74.3],eps:[[50.5,7.9]],sata:[[135,159.20000000000002,"v"],[135,166.20000000000002,"v"]],usb3:[164,116],usbc:[163.7,144.2],hdr:[[151,161,4,2,"F_PANEL"]],fans:[[124,26,"CPU_FAN"],[128,119.5,"SYS_FAN"]],chipset:null,cmos:null,ioh:41.6},board_itx_high:{form:"itx",tier:"high",W:170.18,H:170.18,T:1.57,holes:[[33.02,6.35],[165.1,6.35],[10.16,163.83],[165.1,163.83]],cpu:[88,72],dimm_x:[142.5,152],dimm_cy:77,pcie:[[0,"x16"]],slots:1,m2:[[39.2,138.5,2]],atx24:[163.70000000000002,74.3],eps:[[50.5,7.9]],sata:[[135,159.20000000000002,"v"],[135,166.20000000000002,"v"]],usb3:[164,116],usbc:[163.7,144.2],hdr:[[151,161,4,2,"F_PANEL"]],fans:[[124,26,"CPU_FAN"],[128,119.5,"SYS_FAN"]],chipset:null,cmos:null,ioh:43.2},board_matx_low:{form:"matx",tier:"low",W:243.84,H:243.84,T:1.57,holes:[[33.02,6.35],[165.1,6.35],[237.49,6.35],[10.16,163.83],[165.1,163.83],[237.49,163.83],[10.16,209.55],[165.1,229.87],[237.49,229.87]],cpu:[115,84],dimm_x:[184.5,203.5],dimm_cy:79,pcie:[[0,"x16"],[2,"x1"],[3,"x1"]],slots:4,m2:[[42.2,185,0]],atx24:[234.94000000000003,104.3],eps:[[50.5,7.9]],sata:[[242.54,191,"h"],[242.54,207,"h"]],usb3:[236.04,146],usbc:null,hdr:[[30,237.2,5,2,"AUDIO"],[78,237.2,5,2,"USB2_A"],[100,237.2,5,2,"USB2_B"],[122,237.2,4,1,"FAN_3"],[212,237.2,5,2,"F_PANEL"]],fans:[[156,30.5,"CPU_FAN"],[176,6.5,"FAN_1"]],chipset:[168,178,200,210],cmos:[138,214],ioh:41.6},board_matx_mid:{form:"matx",tier:"mid",W:243.84,H:243.84,T:1.57,holes:[[33.02,6.35],[165.1,6.35],[237.49,6.35],[10.16,163.83],[165.1,163.83],[237.49,163.83],[10.16,209.55],[165.1,229.87],[237.49,229.87]],cpu:[115,84],dimm_x:[175,184.5,194,203.5],dimm_cy:79,pcie:[[0,"x16"],[3,"x16"]],slots:4,m2:[[42.2,146,1],[42.2,192,0]],atx24:[234.94000000000003,104.3],eps:[[50.5,7.9]],sata:[[242.54,191,"h"],[242.54,207,"h"]],usb3:[236.04,146],usbc:[235.23999999999998,180.2],hdr:[[30,237.2,5,2,"AUDIO"],[56,237.2,4,1,"ARGB"],[78,237.2,5,2,"USB2_A"],[100,237.2,5,2,"USB2_B"],[122,237.2,4,1,"FAN_3"],[190,237.2,4,1,"FAN_4"],[212,237.2,5,2,"F_PANEL"]],fans:[[156,30.5,"CPU_FAN"],[214,6.5,"FAN_1"],[216,160.5,"FAN_2"]],chipset:[160,174,208,218],cmos:[138,214],ioh:41.6},board_matx_high:{form:"matx",tier:"high",W:243.84,H:243.84,T:1.57,holes:[[33.02,6.35],[165.1,6.35],[237.49,6.35],[10.16,163.83],[165.1,163.83],[237.49,163.83],[10.16,209.55],[165.1,229.87],[237.49,229.87]],cpu:[115,84],dimm_x:[175,184.5,194,203.5],dimm_cy:79,pcie:[[0,"x16"],[3,"x16"]],slots:4,m2:[[42.2,146,1],[42.2,194,1]],atx24:[234.94000000000003,104.3],eps:[[50.5,7.9]],sata:[[242.54,191,"h"],[242.54,207,"h"]],usb3:[236.04,146],usbc:[235.23999999999998,180.2],hdr:[[30,237.2,5,2,"AUDIO"],[56,237.2,4,1,"ARGB"],[78,237.2,5,2,"USB2_A"],[100,237.2,5,2,"USB2_B"],[122,237.2,4,1,"FAN_3"],[190,237.2,4,1,"FAN_4"],[212,237.2,5,2,"F_PANEL"]],fans:[[156,30.5,"CPU_FAN"],[214,6.5,"FAN_1"],[216,160.5,"FAN_2"]],chipset:[156,172,212,222],cmos:[138,214],ioh:43.2},board_atx_low:{form:"atx",tier:"low",W:243.84,H:304.8,T:1.57,holes:[[33.02,6.35],[165.1,6.35],[237.49,6.35],[10.16,163.83],[165.1,163.83],[237.49,163.83],[10.16,288.29],[165.1,288.29],[237.49,288.29]],cpu:[115,84],dimm_x:[175,184.5,194,203.5],dimm_cy:79,pcie:[[0,"x16"],[2,"x1"],[4,"x16"],[5,"x1"]],slots:7,m2:[[42.2,184.5,0]],atx24:[234.94000000000003,110.3],eps:[[50.5,7.9]],sata:[[242.54,203,"h"],[242.54,219,"h"]],usb3:[236.04,150.4],usbc:null,hdr:[[30,297.5,5,2,"AUDIO"],[78,297.5,5,2,"USB2_A"],[100,297.5,5,2,"USB2_B"],[122,297.5,4,1,"FAN_3"],[212,297.5,5,2,"F_PANEL"]],fans:[[156,30.5,"CPU_FAN"],[176,6.5,"FAN_1"]],chipset:[166,214,200,248],cmos:[143,276],ioh:41.6},board_atx_mid:{form:"atx",tier:"mid",W:243.84,H:304.8,T:1.57,holes:[[33.02,6.35],[165.1,6.35],[237.49,6.35],[10.16,163.83],[165.1,163.83],[237.49,163.83],[10.16,288.29],[165.1,288.29],[237.49,288.29]],cpu:[115,84],dimm_x:[175,184.5,194,203.5],dimm_cy:79,pcie:[[0,"x16"],[2,"x1"],[4,"x16"],[6,"x4"]],slots:7,m2:[[42.2,146,1],[63.2,225,0]],atx24:[234.94000000000003,110.3],eps:[[50.5,7.9]],sata:[[242.54,199,"h"],[242.54,215,"h"],[242.54,231,"h"]],usb3:[236.04,150.4],usbc:[235.23999999999998,180.2],hdr:[[30,297.5,5,2,"AUDIO"],[56,297.5,4,1,"ARGB"],[78,297.5,5,2,"USB2_A"],[100,297.5,5,2,"USB2_B"],[122,297.5,4,1,"FAN_3"],[190,297.5,4,1,"FAN_4"],[212,297.5,5,2,"F_PANEL"]],fans:[[156,30.5,"CPU_FAN"],[214,6.5,"FAN_1"],[216,160.5,"FAN_2"]],chipset:[156,206,210,258],cmos:[143,276],ioh:41.6},board_atx_high:{form:"atx",tier:"high",W:243.84,H:304.8,T:1.57,holes:[[33.02,6.35],[165.1,6.35],[237.49,6.35],[10.16,163.83],[165.1,163.83],[237.49,163.83],[10.16,288.29],[165.1,288.29],[237.49,288.29]],cpu:[115,84],dimm_x:[175,184.5,194,203.5],dimm_cy:79,pcie:[[0,"x16"],[3,"x16"],[6,"x4"]],slots:7,m2:[[42.2,185,1],[42.2,255,0]],atx24:[234.94000000000003,110.3],eps:[[50.5,7.9]],sata:[[242.54,203,"h"],[242.54,219,"h"]],usb3:[236.04,150.4],usbc:[235.23999999999998,180.2],hdr:[[30,297.5,5,2,"AUDIO"],[56,297.5,4,1,"ARGB"],[78,297.5,5,2,"USB2_A"],[100,297.5,5,2,"USB2_B"],[122,297.5,4,1,"FAN_3"],[190,297.5,4,1,"FAN_4"],[212,297.5,5,2,"F_PANEL"]],fans:[[156,30.5,"CPU_FAN"],[214,6.5,"FAN_1"],[216,160.5,"FAN_2"]],chipset:[150,204,214,262],cmos:[143,276],ioh:43.2},board_eatx_low:{form:"eatx",tier:"low",W:276.86,H:304.8,T:1.57,holes:[[33.02,6.35],[165.1,6.35],[237.49,6.35],[10.16,163.83],[165.1,163.83],[237.49,163.83],[10.16,288.29],[165.1,288.29],[237.49,288.29]],cpu:[115,84],dimm_x:[175,184.5,194,203.5],dimm_cy:79,pcie:[[0,"x16"],[3,"x16"],[5,"x1"]],slots:7,m2:[[42.2,184.5,0]],atx24:[267.96000000000004,110.3],eps:[[50.5,7.9],[71.5,7.9]],sata:[[275.56,207,"h"],[275.56,223,"h"]],usb3:[269.06,150.4],usbc:null,hdr:[[30,297.5,5,2,"AUDIO"],[78,297.5,5,2,"USB2_A"],[100,297.5,5,2,"USB2_B"],[122,297.5,4,1,"FAN_3"],[245.02,297.5,5,2,"F_PANEL"]],fans:[[156,30.5,"CPU_FAN"],[176,6.5,"FAN_1"]],chipset:[176,212,214,250],cmos:[143,282],ioh:41.6},board_eatx_mid:{form:"eatx",tier:"mid",W:276.86,H:304.8,T:1.57,holes:[[33.02,6.35],[165.1,6.35],[237.49,6.35],[10.16,163.83],[165.1,163.83],[237.49,163.83],[10.16,288.29],[165.1,288.29],[237.49,288.29]],cpu:[115,84],dimm_x:[175,184.5,194,203.5],dimm_cy:79,pcie:[[0,"x16"],[3,"x16"],[6,"x4"]],slots:7,m2:[[42.2,146,1],[42.2,255,0]],atx24:[267.96000000000004,110.3],eps:[[50.5,7.9],[71.5,7.9]],sata:[[275.56,207,"h"],[275.56,223,"h"],[275.56,239,"h"]],usb3:[269.06,150.4],usbc:[268.26,180.2],hdr:[[30,297.5,5,2,"AUDIO"],[56,297.5,4,1,"ARGB"],[78,297.5,5,2,"USB2_A"],[100,297.5,5,2,"USB2_B"],[122,297.5,4,1,"FAN_3"],[223.02,297.5,4,1,"FAN_4"],[245.02,297.5,5,2,"F_PANEL"]],fans:[[156,30.5,"CPU_FAN"],[214,6.5,"FAN_1"],[225.906,160.5,"FAN_2"]],chipset:[166,204,232,262],cmos:[143,282],ioh:41.6},board_eatx_high:{form:"eatx",tier:"high",W:276.86,H:304.8,T:1.57,holes:[[33.02,6.35],[165.1,6.35],[237.49,6.35],[10.16,163.83],[165.1,163.83],[237.49,163.83],[10.16,288.29],[165.1,288.29],[237.49,288.29]],cpu:[115,84],dimm_x:[175,184.5,194,203.5],dimm_cy:79,pcie:[[0,"x16"],[2,"x16"],[5,"x16"]],slots:7,m2:[[42.2,184.5,1],[42.2,245,0]],atx24:[267.96000000000004,110.3],eps:[[50.5,7.9],[71.5,7.9]],sata:[[275.56,211,"h"],[275.56,227,"h"],[275.56,243,"h"]],usb3:[269.06,150.4],usbc:[268.26,180.2],hdr:[[30,297.5,5,2,"AUDIO"],[56,297.5,4,1,"ARGB"],[78,297.5,5,2,"USB2_A"],[100,297.5,5,2,"USB2_B"],[122,297.5,4,1,"FAN_3"],[223.02,297.5,4,1,"FAN_4"],[245.02,297.5,5,2,"F_PANEL"]],fans:[[156,30.5,"CPU_FAN"],[214,6.5,"FAN_1"],[225.906,160.5,"FAN_2"]],chipset:[156,198,240,270],cmos:[143,282],ioh:43.2},gpu_lp:{L:168,H:69,D:34,slots:2,power:null,wires:0,fans:1,exhaust:"open"},gpu_single:{L:172,H:118,D:38,slots:2,power:[142,-117.4,-3],wires:1,fans:1,exhaust:"open"},gpu_dualc:{L:202,H:120,D:38,slots:2,power:[172,-119.4,-3],wires:1,fans:2,exhaust:"open"},gpu_dual:{L:250,H:126,D:42,slots:2.5,power:[215,-122,-3],wires:1,fans:2,exhaust:"open"},gpu_triple:{L:330,H:137,D:42,slots:2.5,power:[283.8,-122,-3],wires:1,fans:3,exhaust:"open"},gpu_over:{L:352,H:150,D:64,slots:3.5,power:[302.71999999999997,-122,-3],wires:1,fans:3,exhaust:"open"},gpu_blower:{L:267,H:111,D:36,slots:2,power:[229.62,-110.4,-3],wires:1,fans:1,exhaust:"rear"},gpu_liquid:{L:242,H:124,D:36,slots:2,power:[208.12,-122,-3],wires:1,fans:0,exhaust:"open",ports:[[255,-81.75,-19],[255,-53.75,-19]],tube:5.6,rad:[120,240]},case_sff:{kind:"sff",L:372,W:202,H:338,xr:-174.4,forms:["itx"],slots:3,BX:-172.29,tray:86,BY:79.5,BZ:277,fans:{front:{n:{},c:[0,0,0],ax:"z",rot:[0,90,0],dir:1},top:{n:{"120":2,"140":0},c:[-7,0,320.1],ax:"x",rot:[180,0,0],dir:-1},bottom:{n:{"120":2},c:[-8,0,18.2],ax:"x",rot:[180,0,0],dir:1},rear:{n:{"92":1},c:[-161.4,-34,225],ax:"z",rot:[0,90,0],dir:-1}},rad:{top:[120,240]},topz:332.6,frontx:180,psu:{forms:["sfx","sfxl"],pos:[173,-8,264],rot:"sff",max:130},gpu_max:344,cooler_max:162,shroud:0,drives:[{type:"ssd25",pos:[60,86,72],rot:[90,0,0]}],cab:{p24:[14.89,86,199],eps:[-122.29,86,286],gpu:null,fp:[],hide:null,sata:[14.89,86,177]}},case_mini:{kind:"tower",L:404,W:220,H:446,xr:-190.4,forms:["itx","matx"],slots:5,BX:-188.29,tray:94.4,BY:87.9,BZ:384,fans:{front:{n:{"120":3,"140":2},c:[182.6,0,223],ax:"z",rot:[0,90,0],dir:1},top:{n:{"120":2,"140":2},c:[-13,-6,428.1],ax:"x",rot:[180,0,0],dir:-1},rear:{n:{"120":1},c:[-177.4,-22.67,300],ax:"z",rot:[0,90,0],dir:-1}},rad:{top:[120,240,280],front:[120,240,280,360],rear:[120]},topz:440.6,frontx:192.6,cage:-15,psu:{forms:["atx"],pos:[-190.4,-25,20],rot:[0,0,0],max:165},gpu_max:356,cooler_max:179,drives:[{type:"hdd35",pos:[61,33,10.4],rot:[0,0,180]},{type:"hdd35",pos:[61,33,52.4],rot:[0,0,180]}],shroud:112.8,cab:{p24:[77.55,94.4,274],eps:[-138.29,94.4,392.25],gpu:[80,-79,112.8],fp:[[-158.29,63.4,112.8],[-110.29,63.4,112.8],[23.71,63.4,112.8]],hide:[0,0,72.8],sata:[77.55,94.4,154.8]}},case_mid:{kind:"tower",L:430,W:230,H:500,xr:-203.4,forms:["itx","matx","atx"],slots:7,BX:-201.29,tray:99.4,BY:92.9,BZ:438,fans:{front:{n:{"120":3,"140":3},c:[195.6,0,250],ax:"z",rot:[0,90,0],dir:1},top:{n:{"120":3,"140":2},c:[-13,-6,482.1],ax:"x",rot:[180,0,0],dir:-1},rear:{n:{"120":1},c:[-190.4,-17.67,354],ax:"z",rot:[0,90,0],dir:-1}},rad:{top:[120,240,280,360],front:[120,240,280,360,420],rear:[120]},topz:494.6,frontx:205.6,cage:-2,psu:{forms:["atx"],pos:[-203.4,-25,20],rot:[0,0,0],max:180},gpu_max:382,cooler_max:189,drives:[{type:"ssd25",pos:[118.78,96.6,368],rot:[90,-90,0]},{type:"ssd25",pos:[118.78,96.6,250],rot:[90,-90,0]},{type:"hdd35",pos:[74,33,10.4],rot:[0,0,180]},{type:"hdd35",pos:[74,33,52.4],rot:[0,0,180]}],shroud:112.8,cab:{p24:[64.55,99.4,328],eps:[-151.29,99.4,446.25],gpu:[81.4,-84,112.8],fp:[[-171.29,68.4,112.8],[-123.29,68.4,112.8],[10.71,68.4,112.8]],hide:[0,0,72.8],sata:[64.55,99.4,158]}},case_full:{kind:"tower",L:520,W:244,H:566,xr:-248.4,forms:["itx","matx","atx","eatx"],slots:8,BX:-246.29,tray:106.4,BY:99.9,BZ:502,fans:{front:{n:{"120":3,"140":3},c:[236,0,283],ax:"z",rot:[0,90,0],dir:1},top:{n:{"120":3,"140":3},c:[-13,-6,548.1],ax:"x",rot:[180,0,0],dir:-1},rear:{n:{"120":1},c:[-235.4,-10.67,418],ax:"z",rot:[0,90,0],dir:-1}},rad:{top:[120,240,280,360,420],front:[120,240,280,360,420],rear:[120]},topz:560.6,frontx:250.6,cage:43,psu:{forms:["atx"],pos:[-248.4,-25,20],rot:[0,0,0],max:180},gpu_max:468,cooler_max:203,drives:[{type:"ssd25",pos:[135.29,103.6,432],rot:[90,-90,0]},{type:"ssd25",pos:[135.29,103.6,314],rot:[90,-90,0]},{type:"hdd35",pos:[119,33,10.4],rot:[0,0,180]},{type:"hdd35",pos:[119,33,52.4],rot:[0,0,180]}],shroud:112.8,cab:{p24:[52.57,106.4,392],eps:[-196.29,106.4,510.25],gpu:[36.4,-91,112.8],fp:[[-216.29,75.4,112.8],[-168.29,75.4,112.8],[-34.29,75.4,112.8]],hide:[0,0,72.8],sata:[52.57,106.4,222]}},case_eatx:{kind:"tower",L:560,W:256,H:604,xr:-268.4,forms:["itx","matx","atx","eatx"],slots:8,BX:-266.29,tray:112.4,BY:105.9,BZ:538,fans:{front:{n:{"120":3,"140":3},c:[260.6,0,302],ax:"z",rot:[0,90,0],dir:1},top:{n:{"120":3,"140":3},c:[-13,-6,586.1],ax:"x",rot:[180,0,0],dir:-1},rear:{n:{"120":1},c:[-255.4,-8,454],ax:"z",rot:[0,90,0],dir:-1}},rad:{top:[120,240,280,360,420],front:[120,240,280,360,420],rear:[120]},topz:598.6,frontx:270.6,cage:63,psu:{forms:["atx"],pos:[-268.4,-25,20],rot:[0,0,0],max:180},gpu_max:512,cooler_max:215,drives:[{type:"ssd25",pos:[135.28,109.6,468],rot:[90,-90,0]},{type:"ssd25",pos:[135.28,109.6,350],rot:[90,-90,0]},{type:"hdd35",pos:[139,33,10.4],rot:[0,0,180]},{type:"hdd35",pos:[139,33,52.4],rot:[0,0,180]}],shroud:112.8,cab:{p24:[32.57,112.4,428],eps:[-216.29,112.4,546.25],gpu:[16.4,-97,112.8],fp:[[-236.29,81.4,112.8],[-188.29,81.4,112.8],[-54.29,81.4,112.8]],hide:[0,0,72.8],sata:[32.57,112.4,258]}},case_pano:{kind:"pano",L:446,W:304,H:468,xr:-211.4,forms:["itx","matx","atx"],slots:7,BX:-209.29,tray:48,BY:41.5,BZ:404,fans:{front:{n:{},c:[0,0,0],ax:"z",rot:[0,90,0],dir:1},top:{n:{"120":3,"140":2},c:[-7,-50,444.1],ax:"x",rot:[180,0,0],dir:-1},bottom:{n:{"120":3,"140":2},c:[-7,-50,26.8],ax:"x",rot:[180,0,0],dir:1},side:{n:{"120":3,"140":0},c:[140.28,42,249],ax:"z",rot:[-90,0,0],dir:1},rear:{n:{"120":1},c:[-198.4,-68.07,320],ax:"z",rot:[0,90,0],dir:-1}},rad:{top:[120,240,280,360],side:[120,240,360],rear:[120]},topz:457.4,frontx:213.6,psu:{forms:["atx"],pos:[-211.4,142,98],rot:"pano",max:200},gpu_max:416,cooler_max:174,shroud:41,drives:[{type:"ssd25",pos:[0,52,238],rot:[-90,-90,0]},{type:"ssd25",pos:[0,52,344],rot:[-90,-90,0]},{type:"hdd35",pos:[-122,52,236],rot:[-90,0,0]},{type:"hdd35",pos:[-122,52,342],rot:[-90,0,0]}],cab:{p24:[51.55,48,294],eps:[-159.29,48,413],gpu:[51.55,48,128],gpu_wall:1,fp:[[-179.29,40,41],[-131.29,40,41],[2.71,40,41]],hide:null,sata:[51.55,48,134]}}},names:{forms:{itx:"Mini-ITX",matx:"Micro-ATX",atx:"ATX",eatx:"E-ATX"},cases:{sff:"Compact ITX",mini:"Micro-ATX mini tower",mid:"ATX mid tower",full:"ATX full tower",eatx:"E-ATX full tower",pano:"Panoramic dual chamber"}}};var te=pa.parts,Fe=1.57,Vu=7.6,v_=163.83;var ps={case:pa.names.cases,form:pa.names.forms,tier:{low:"Essential",mid:"Mainstream",high:"Enthusiast"},socket:{am5:"AMD AM5",lga1700:"Intel LGA1700"},cooler:{stock_amd:"AMD-style stock cooler",stock_intel:"Intel-style stock cooler",low:"Low-profile cooler",tower_s:"Single tower",tower_d1:"Dual tower, one fan",tower_d2:"Dual tower, two fans",aio120:"Liquid cooler 120 mm",aio240:"Liquid cooler 240 mm",aio280:"Liquid cooler 280 mm",aio360:"Liquid cooler 360 mm",aio420:"Liquid cooler 420 mm"},gpu:{none:"Integrated graphics",lp:"Low-profile, one fan",single:"Compact, one fan",dualc:"Compact, two fans",dual:"Standard, two fans",triple:"Large, three fans",over:"Oversized, three fans",blower:"Blower",liquid:"Liquid-cooled"},ramKind:{std:"Standard heat spreader",lp:"Low-profile",tall:"Tall heat spreader",lit:"Lit, restrained",ws:"Workstation"},psu:{atx:"ATX",sfx:"SFX",sfxl:"SFX-L"},psuMod:{non:"Fixed cables",semi:"Semi-modular",full:"Fully modular"},part:{case:"Case",board:"Motherboard",cpu:"Processor",cooler:"CPU cooler",ram:"Memory",gpu:"Graphics card",ssd:"Storage",psu:"Power supply",fans:"Case fans"},side:{front:"front",top:"top",rear:"rear",bottom:"bottom",side:"side"}},ga={case:"mid",form:"atx",tier:"high",socket:"am5",cooler:"tower_s",ramGen:"ddr5",ramKind:"tall",ramCount:2,gpu:"triple",psu:"atx",psuMod:"full",m2:1,m2hs:!1,ssd25:0,hdd35:0,front:"3x120",top:"0",rear:"1",bottom:"0",side:"0",topDir:-1,fanStyle:"airflow",fanLit:!0,speed:60};var y_=["lp","single","dualc","dual","triple","over"],ie=i=>te["case_"+i.case],Zn=i=>te[`board_${i.form}_${i.tier}`],Gu=i=>i.gpu==="none"?null:te["gpu_"+i.gpu],Hu=i=>i.cooler.startsWith("aio")?"aio":i.cooler,zu=i=>i.cooler.startsWith("aio")?+i.cooler.slice(3):0,sr=i=>(i/10).toFixed(i%10?1:0)+" cm",sc=i=>{if(!i||i==="0")return[0,0];let[t,e]=i.split("x").map(Number);return e?[t,e]:[t,120]};function Wu(i,t){let e=ie(i).fans[t];if(!e)return[];let n=["0"];for(let s of[120,140,92])for(let r=1;r<=(e.n[s]||0);r++)n.push(`${r}x${s}`);return n}function fs(i){let t=ie(i),e=[],n={},s=[];zu(i)&&s.push(["cooler",zu(i)]),i.gpu==="liquid"&&s.push(["gpu",0]);for(let[r,o]of s){let a=(h,p)=>!n[h]&&(t.rad[h]||[]).includes(p)&&!(r==="gpu"&&h==="rear"&&p!==120),l=r==="gpu"?["front","side","top","rear"]:["top","front","side","rear"],c=null;if(!(r==="gpu"&&i.case==="sff"))for(let h of o?[o]:[240,120]){for(let p of l)if(a(p,h)){c=[p,h];break}if(c)break}c&&(n[c[0]]=1),e.push({who:r,side:c&&c[0],size:c?c[1]:o})}return e}var M_=i=>2.5+te[`ram_${i.ramGen}_${i.ramKind}`].height;function _a(i){let t=Zn(i).dimm_x.length,e=i.ramCount;return t===2?e===1?[1]:[0,1]:e===1?[1]:e===2?[1,3]:[0,1,2,3]}function ma(i){let t=ie(i),e=fs(i).some(n=>n.side==="front");return t.gpu_max-(e?28:0)}function Xu(i){if(i.cooler!=="tower_d2"&&i.cooler!=="tower_s")return 0;let t=Zn(i),e=te["cooler_"+i.cooler],n=t.cpu[0]+e.box[1];return _a(i).some(s=>t.dimm_x[s]-5<n)?Math.max(0,Math.ceil(M_(i)+1.5-(Vu+e.under[0]))):0}function rr(i,t=""){let e={...ga,...i},n=[],s=(x,u)=>n.push({part:x,text:u}),r=ps,o=(x,u)=>{e.case=x,s("case",`${u} Case changed to ${r.case[x]}.`)};if(!ie(e).forms.includes(e.form))if(t==="case"){let x=ie(e).forms[ie(e).forms.length-1];s("board",`${r.case[e.case]} takes boards up to ${r.form[x]}. Motherboard changed to ${r.form[x]}.`),e.form=x}else o(["mid","mini","full","eatx"].find(x=>te["case_"+x].forms.includes(e.form)),`${r.form[e.form]} does not fit ${r.case[e.case]}.`);e.ramGen==="ddr4"&&e.socket==="am5"&&(t==="ramGen"?(e.socket="lga1700",s("cpu","AM5 boards only take DDR5. Socket changed to LGA1700, which also exists with DDR4 boards.")):(e.ramGen="ddr5",s("ram","AM5 boards only take DDR5. Memory changed to DDR5."))),e.cooler==="stock_amd"&&e.socket!=="am5"&&(t==="cooler"?(e.socket="am5",s("cpu","This stock cooler only mounts on AM5. Socket changed to AM5."),e.ramGen==="ddr4"&&(e.ramGen="ddr5",s("ram","AM5 boards only take DDR5. Memory changed to DDR5."))):(e.cooler="stock_intel",s("cooler","The AMD-style stock cooler does not mount on LGA1700. Changed to the Intel-style one."))),e.cooler==="stock_intel"&&e.socket!=="lga1700"&&(t==="cooler"?(e.socket="lga1700",s("cpu","This stock cooler uses push pins for LGA1700. Socket changed to LGA1700.")):(e.cooler="stock_amd",s("cooler","The Intel-style stock cooler does not mount on AM5. Changed to the AMD-style one.")));let a=Zn(e).dimm_x.length;if(e.ramCount>a&&(e.ramCount=a,s("ram",`This board has ${a} memory slots. Using ${a} modules.`)),!ie(e).psu.forms.includes(e.psu))if(t==="psu")e.psu==="atx"?o(e.form==="itx"||e.form==="matx"?"mini":"mid","The compact case only takes SFX power supplies."):(e.psu="atx",s("psu",`${r.case[e.case]} mounts a full-size ATX power supply. Kept ATX.`));else{let x=ie(e).psu.forms[0];s("psu",`${r.case[e.case]} needs ${x==="atx"?"an ATX":"an SFX"} power supply. Changed to ${r.psu[x]}.`),e.psu=x}for(let x=0;x<3;x++){let u=fs(e).find(S=>!S.side);if(!u)break;if(u.who==="gpu"){e.gpu="dual",s("gpu",e.case==="sff"?"The compact case has no clear path for a liquid-cooled card. Changed to a two-fan card.":"No free radiator mount is left for a liquid-cooled card. Changed to a two-fan card.");continue}let m=[e.case,"mini","mid","pano","full","eatx"].find(S=>te["case_"+S].forms.includes(e.form)&&["top","front"].some(v=>(te["case_"+S].rad[v]||[]).includes(u.size)));if(t==="cooler"&&m)o(m,`A ${u.size} mm radiator does not fit ${r.case[e.case]}.`);else{let S=[420,360,280,240,120].find(v=>v<u.size&&Object.values(ie(e).rad).some(y=>y.includes(v)));e.cooler="aio"+S,s("cooler",`${r.case[e.case]} has no ${u.size} mm radiator mount. Changed to ${S} mm.`)}}ie(e).psu.forms.includes(e.psu)||(e.psu=ie(e).psu.forms[0]);let l=te["cooler_"+Hu(e)].height;l>ie(e).cooler_max&&(s("cooler",`This cooler is ${sr(l)} tall and the case allows ${sr(ie(e).cooler_max)}. Changed to a low-profile cooler.`),e.cooler="low");let c=Xu(e);c&&(te["cooler_"+e.cooler].height+c<=ie(e).cooler_max?s("cooler",`The front cooler fan sits ${c} mm higher to clear this memory.`):t==="ramKind"?(e.cooler=e.cooler==="tower_s"?"low":"tower_d1",s("cooler",`Tall memory blocks the front cooler fan in this case. Changed to: ${r.cooler[e.cooler]}.`)):(e.ramKind="lp",s("ram","The front cooler fan needs low memory in this case. Changed to low-profile memory.")));let h=Gu(e);if(h){let x=h.L+(e.gpu==="liquid"?34:0),u=ma(e),m=Math.ceil(h.slots)>ie(e).slots;if(x>u||m){let S=["mid","full","eatx"].find(v=>te["case_"+v].forms.includes(e.form)&&ma({...e,case:v})>=x);if(t==="gpu"&&S)o(S,`This card needs ${sr(x)} and ${r.case[e.case]} has ${sr(u)}.`),ie(e).psu.forms.includes(e.psu)||(e.psu="atx",s("psu","Power supply changed to ATX to match the case."));else{let v=[...y_].reverse().find(y=>te["gpu_"+y].L<=u&&Math.ceil(te["gpu_"+y].slots)<=ie(e).slots);s("gpu",`There is ${sr(u)} for a graphics card here. Changed to: ${r.gpu[v]}.`),e.gpu=v}}}let p=ie(e).drives.reduce((x,u)=>(x[u.type]++,x),{ssd25:0,hdd35:0});for(let x of["ssd25","hdd35"])e[x]>p[x]&&(s("ssd",p[x]?`This case holds ${p[x]} ${x==="ssd25"?"2.5":"3.5"}-inch drive${p[x]>1?"s":""}.`:`This case has no ${x==="ssd25"?"2.5":"3.5"}-inch drive mount.`),e[x]=p[x]);let d=Zn(e).m2.length;e.m2>d?(e.m2=d,s("ssd",`This board has ${d} M.2 slot${d>1?"s":""}.`)):t==="m2"&&e.m2&&[...Zn(e).m2].sort((x,u)=>(x[2]===1)-(u[2]===1)).slice(0,e.m2).some(x=>x[2])&&s("ssd","One drive sits under the board's own M.2 cover. Open the exploded view to see it.");for(let x of["front","top","rear","bottom","side"]){let u=ie(e).fans[x],[m,S]=sc(e[x]);if(!m)continue;if(!u||!Object.values(u.n).some(T=>T)){e[x]="0";continue}let v=u.n[S]?S:+Object.keys(u.n).find(T=>u.n[T]),y=Math.min(m,u.n[v]);e[x]=`${y}x${v}`}if(!Object.values(ie(e).fans.front.n).some(x=>x)&&e.bottom==="0"&&e.side==="0"&&t==="case"){let x=ie(e).fans.bottom;x&&(e.bottom=`${x.n[120]}x120`,s("fans","This case takes air in from the bottom. Bottom fans added."))}let f=fs(e),g=f.find(x=>x.side==="top");if(g&&sc(e.front)[1]===140&&te["rad_"+g.size].L>ie(e).L-70&&ie(e).H<540&&(e.front="3x120",s("fans","Front fans changed to 120 mm so they clear the top radiator.")),e.rear!=="0"&&e.cooler.startsWith("tower_d")){let x=ie(e);x.BX+Zn(e).cpu[0]+te.cooler_tower_d1.box[0]<x.xr+27&&(e.rear="0",s("fans","The dual tower fills the space at the rear, so the rear fan is left out."))}return e.case==="sff"&&e.bottom!=="0"&&h&&e.gpu==="over"&&(e.bottom="0",s("fans","The oversized card leaves no room for bottom fans.")),{build:e,notes:n}}var ku={sff:[[0,0,-1],[0,-1,0],[-1,0,0]],pano:[[1,0,0],[0,0,1],[0,-1,0]],side:[[0,0,-1],[-1,0,0],[0,1,0]]};function xa(i){let t=ie(i),e=Zn(i),{BX:n,BY:s,BZ:r,xr:o}=t,a=[],l=(E,D,U,B,O=[0,0,0],z=[0,0,0],V={})=>a.push({id:E,part:D,group:U,pos:B,rot:O,ex:z,...V}),c=n+e.cpu[0],h=r-e.cpu[1],p=[90,0,0],d=t.W,f=d/2+60,g=fs(i),x={board:[0,-f-30,10],cpu:[0,-f-120,10],ssd:[-20,-f-120,-30],ram:[20,-f-175,60],cooler:[0,-f-230,40],gpu:[-10,-f-340,24]};l("case","case_"+i.case,"case",[0,0,0]),l("board",`board_${i.form}_${i.tier}`,"board",[n,s,r],p,x.board),l("socket","socket_"+i.socket,"board",[c,s-Fe,h],p,x.board),l("cpu","cpu_"+i.socket,"cpu",[c,s-Fe,h],p,x.cpu);let u=Hu(i),m=te["cooler_"+u],S=[c,s-Fe-Vu,h],v=x.cooler,y=Xu(i);l("cooler","cooler_"+u,"cooler",S,void 0,v,{socket:i.socket}),m.fans.forEach((E,D)=>l("cfan"+D,E.depth===15?"fan_92_slim":`fan_${E.size}_${E.style}`,"cooler",[S[0]+E.pos[0],S[1]+E.pos[1]-(E.lift?y:0),S[2]+E.pos[2]],E.rot,[v[0]+(E.pos[0]>0?34:0),v[1]-(E.pos[0]===0?70:0),v[2]+(E.pos[0]===0?40:0)])),_a(i).forEach((E,D)=>l("ram"+D,`ram_${i.ramGen}_${i.ramKind}`,"ram",[n+e.dimm_x[E],s-Fe-2.5,r-e.dimm_cy],void 0,[x.ram[0]+D*12,x.ram[1],x.ram[2]]));let T=Gu(i),b=[o+1,s-Fe-3.3,r-v_];T&&l("gpu","gpu_"+i.gpu,"gpu",b,void 0,x.gpu);let _=e.m2.filter(E=>E[2]!==1).concat(e.m2.filter(E=>E[2]===1));for(let E=0;E<Math.min(i.m2,_.length);E++){let D=_[E];D[2]?l("m2"+E,"ssd_m2","ssd",[n+D[0],s-Fe-(D[2]===2?14:.2),r-D[1]],p,x.ssd,{buried:1}):l("m2"+E,i.m2hs?"ssd_m2hs":"ssd_m2","ssd",[n+D[0],s-Fe,r-D[1]],p,x.ssd)}for(let E of["ssd25","hdd35"])t.drives.filter(D=>D.type===E).slice(0,i[E]).forEach((D,U)=>l(E+U,"drive_"+E,"ssd",D.pos,D.rot,E==="ssd25"?[90,-f-60-U*30,0]:[160,-f,-10],{port:te["drive_"+E].port}));let C=i.psu==="atx"?Math.min(160,t.psu.max):i.psu==="sfx"?100:130,P=i.psu==="atx"?[180,160,140].find(E=>E<=C):C;l("psu",`psu_${i.psu}_${i.psu==="atx"?140:P}_${i.psuMod}`,"psu",t.psu.pos,typeof t.psu.rot=="string"?ku[t.psu.rot]:t.psu.rot,t.kind==="pano"?[-430,90,0]:t.kind==="sff"?[70,-f-90,0]:[-20,-f-170,0]);let R=[],M={front:[105,0,0],top:[0,0,90],rear:[-100,0,0],bottom:[0,0,-95],side:[40,-f-40,0]};for(let E of["front","top","rear","bottom","side"]){let D=t.fans[E];if(!D)continue;let U=g.find(J=>J.side===E),[B,O]=sc(i[E]),z=[...D.c];E==="top"&&(z[1]=Math.min(z[1],s-Fe-41-O/2));let V=D.ax==="x"?0:2,q=E==="top"?i.topDir:D.dir;if(U){let J=te["rad_"+U.size];B=J.count,O=J.fan,E==="top"&&(q=-1,z[1]=Math.min(D.c[1],s-Fe-41-O/2));let it=E==="top"&&U.who==="gpu",wt={top:it?[0,0,180]:[0,0,0],front:[0,90,0],rear:[0,-90,0],bottom:[180,0,0],side:ku.side}[E],Y=[...z],ot={top:-1,bottom:1}[E],_t=J.L/2;if(E==="top"){let rt=it?-J.centre:J.centre;Y[0]=Math.max(o+2+_t,Math.min(z[0]-rt,t.frontx-3-_t)),z[0]=Y[0]+rt,Y[2]=t.topz-.5-J.T/2,z[2]=Y[2]-J.T/2-12.6}E==="front"&&(Y[0]=z[0]-12.6-J.T/2,z[2]=Math.max(9+_t-J.centre,z[2]-14),Y[2]=z[2]+J.centre),E==="rear"&&(Y[0]=z[0]+12.6+J.T/2,Y[2]=z[2]-J.centre),E==="side"&&(Y[1]=z[1]+12.6+J.T/2,Y[2]=z[2]+J.centre);let At=M[E].map(rt=>rt*1.35);l("rad_"+U.who,"rad_"+U.size,U.who,Y,wt,At,{side:E});for(let rt=0;rt<B;rt++){let Rt=[...z];Rt[V]+=(rt-(B-1)/2)*O,l(`rfan_${U.who}${rt}`,`fan_${O}_pressure`,U.who,Rt,D.rot,M[E],{lit:i.fanLit,flip:q!==D.dir}),R.push({side:E,pos:Rt,size:O,dir:q,axis:E,rad:1,style:"pressure"})}continue}for(let J=0;J<B;J++){let it=[...z];it[V]+=(J-(B-1)/2)*O,l(`fan_${E}${J}`,`fan_${O}_${i.fanStyle}`,"fans",it,D.rot,M[E],{lit:i.fanLit,flip:q!==D.dir}),R.push({side:E,pos:it,size:O,dir:q,axis:E,rad:0,style:i.fanStyle})}}let L=T?Math.ceil(T.slots):0;return{items:a,flows:R,rads:g,covers:Array.from({length:t.slots},(E,D)=>D>=L),anchors:{cpu:[c,s-Fe,h],gpu:b,cooler:S},gpu:T,board:e,cas:t}}var Jn=(i,t,e=1)=>[i[0]+t[0]*e,i[1]+t[1]*e,i[2]+t[2]*e],rc=Math.PI/180;function ar(i){let t=new Ht;if(Array.isArray(i.rot[0])){let[e,n,s]=i.rot;t.makeBasis(new G(...e),new G(...n),new G(...s))}else t.makeRotationFromEuler(new je(i.rot[0]*rc,i.rot[1]*rc,i.rot[2]*rc,"ZYX"));return i.flip&&t.multiply(new Ht().makeRotationX(Math.PI)),t.setPosition(...i.pos)}var di=(i,t)=>{let e=new G(...t).applyMatrix4(ar(i));return[e.x,e.y,e.z]},oc=(i,t)=>{let e=new G(...t).transformDirection(ar(i));return[e.x,e.y,e.z]},qu=(i,t,e,n,s)=>Array.from({length:s+1},(r,o)=>{let a=o/s,l=1-a,c=[l*l*l,3*l*l*a,3*l*a*a,a*a*a];return[0,1,2].map(h=>i[h]*c[0]+t[h]*c[1]+e[h]*c[2]+n[h]*c[3])});function or(i,t,e,n="black"){i.mat=On[n];let s=[0,1,2].map(o=>Math.min(t[o],e[o])),r=[0,1,2].map(o=>Math.max(t[o],e[o]));for(let o=0;o<3;o++){let a=(o+1)%3,l=(o+2)%3;for(let c=0;c<2;c++){let h=i.p.length/3;for(let p=0;p<4;p++){let d=[0,0,0],f=[0,0,0];d[o]=c?r[o]:s[o],d[a]=p&1?r[a]:s[a],d[l]=p&2?r[l]:s[l],f[o]=c?1:-1,i.v(...d,...f)}c?i.q(h,h+1,h+3,h+2):i.q(h,h+2,h+3,h+1)}}}function Yu(i,t,e){let n=new wn,s={},r=t.board,o=t.cas,a=(P,R,M)=>[o.BX+P,o.BY-M,o.BZ-R],l=[],c=[],h=(P,R,M,L,E,D,U,B,O=!0)=>{ic(n,e,{pts:P,cols:R,rows:M,side:L,r:E,pitch:D,rowp:U,R:B,mat:On.sleeve,alt:O?On.sleeve_ti:void 0}),c.push({pts:ds(P,B,4),r:Math.hypot(R*D,M*U)/2})},p=o.BY-Fe,d=o.cab,[f,g]=r.atx24,x=a(f,g,Fe),u=d.p24[2],m=Math.max(u-11,Math.min(u+11,x[2])),S=Math.max(d.p24[0],x[0]+14);or(n,[x[0]-5.2,p-8,x[2]-26.2],[x[0]+5.2,p-27,x[2]+26.2]);let v=i.form==="itx"?35:44;h([[x[0],p-26,x[2]],[x[0],p-v,x[2]],[d.p24[0],p-v,m],[d.p24[0],o.tray+7,m]],12,2,[0,0,1],1.62,4.25,4,i.form==="itx"?6:d.p24[0]-x[0]>30?13:9),r.eps.forEach(([P,R])=>{let M=a(P,R,Fe);or(n,[M[0]-9.5,p-8,M[2]-5.4],[M[0]+9.5,p-27,M[2]+5.4]);let L=d.eps[2];h([[M[0],p-26,M[2]],[M[0],p-37,M[2]],[M[0],p-37,L],[M[0],o.tray+7,L]],4,2,[1,0,0],1.62,4.25,3.6,6)});let y=t.gpu,T=t.items.find(P=>P.id==="gpu"),b=t.items.find(P=>P.id==="psu");if(y&&y.power){let[P,R,M]=di(T,y.power);or(n,[P-9.6,R+1,M-4.6],[P+9.6,R-16,M+4.6]);let L=R-34,E=-o.W/2+14,D=Math.max(L,E);if(o.kind==="tower"){let[U,B,O]=d.gpu,z=Math.max(O+14,M-64-Math.abs(P-U)*.75),V=Math.max(-o.W/2+16,Math.min(R-44,B));h([...qu([P,R-15,M],[P,V-8,M],[U,B,M-(M-z)*.35],[U,B,z],16),[U,B,O-40]],6,2,[1,0,0],1.42,3.1,3.3,0)}else if(o.kind==="pano"){let[U,B,O]=d.gpu;h([[P,R-15,M],[P,D,M],[P,D,M-62],[Math.max(U,P+1),D+18,M-80],[U,B-24,Math.min(O+8,M-80)],[U,B+7,Math.min(O,M-84)]],6,2,[1,0,0],1.42,3.1,3.3,14)}else{let U=te[b.part].sockets[4]||[100,0,30],B=b&&te[b.part].mod!=="non"?di(b,U.slice(0,3)):di(b,te[b.part].bundle);h([[P,R-15,M],[P,D,M],[P,D,B[2]-14],[B[0],B[1],B[2]-14],[B[0],B[1],B[2]+1]],6,2,[1,0,0],1.42,3.1,3.3,9)}}o.kind!=="sff"&&r.hdr.filter(P=>["F_PANEL","USB2_A","AUDIO"].includes(P[4])).forEach(([P,R,M])=>{let L=a(P,R,Fe),E=L[2];or(n,[L[0]-M*1.27,p-7,E-2.7],[L[0]+M*1.27,p-20,E+2.7]);let D=o.tray-31+(o.kind==="pano"?23:0);h([[L[0],p-19,E],[L[0],Math.min(p-25,D),E],[L[0],Math.min(p-25,D),o.kind==="pano"?o.shroud-.8:o.shroud-24]],M,2,[1,0,0],.8,1.9,1.7,4.5,!1)});let _=Math.min(r.sata.length*2,i.ssd25+i.hdd35);if(t.items.filter(P=>P.port).forEach((P,R)=>{let M=r.sata[Math.min(r.sata.length-1,R>>1)];if(M[2]==="h"&&R<_){let B=a(M[0],M[1],Fe+3.6+(R&1)*6);or(n,[B[0]-1,B[1]-2.4,B[2]-6],[B[0]+12,B[1]+2.4,B[2]+6]);let O=d.sata;h([[B[0]+11,B[1],B[2]],[O[0],B[1]-4,B[2]],[O[0]+.5,o.tray+7,O[2]+(R&1)*9-4]],4,1,[0,0,1],.9,1.8,1,7,!1)}let L=di(P,P.port),E=oc(P,[-1,0,0]),D=Jn(L,E,16),U=o.kind==="pano"?o.tray+30:o.tray+7;P.part==="drive_ssd25"&&o.kind!=="pano"&&h([Jn(L,E,.5),D,[D[0],U,D[2]]],5,1,oc(P,[0,1,0]),1,2.1,1,6,!1)}),i.rear!=="0"&&o.kind!=="sff"){let P=t.items.find(R=>R.id==="fan_rear0"||R.id==="rfan_cooler0");P&&P.id==="fan_rear0"&&(n.mat=On.sleeve,ui(n,ds([[P.pos[0]+11,P.pos[1]+52,P.pos[2]+54],[P.pos[0]+18,P.pos[1]+64,P.pos[2]+62],[o.BX+28,o.tray-14,d.eps[2]-2],[o.BX+30,o.tray+4,d.eps[2]]],10,6),1.2,e?7:4))}if(o.kind==="tower"&&b){let P=te[b.part];if(P.mod==="non"){let[R,M,L]=di(b,P.bundle);for(let E=0;E<9;E++){n.mat=On[E%4?"sleeve":"sleeve_ti"];let D=(E%3-1)*11,U=(Math.floor(E/3)-1)*8;ui(n,ds([[R,M+D,L+U],[R+20,M+D,L+U],[R+32,M+D+22,L+U-10],[R+36,M+74,L+U-16]],16,6),3.2,e?9:5)}}else P.sockets.filter((R,M)=>M!==2&&M!==5).forEach(R=>{let[M,L,E]=di(b,R.slice(0,3)),D=Math.min(38,(o.cage||999)-M-9)/38;h([[M-5,L,E],[M+15*D,L,E],[M+27*D,L+30,E-6],[M+38*D,L+60,E-10]],Math.min(8,R[3]),2,[0,1,0],1.5,3.4,3.6,12*D)})}for(let P of t.rads){let R=t.items.find(q=>q.id==="rad_"+P.who),M=P.who==="cooler"?t.items.find(q=>q.id==="cooler"):T;if(!R||!M)continue;let L=te[M.part],E=te[R.part],D=P.who==="cooler"?[0,0,1]:[1,0,0],U=oc(R,[0,0,-1]),B=L.ports.map(q=>di(M,q)),O=E.ports.map(q=>di(R,q)),z=P.side==="top"||P.side==="side"&&!1?0:1,V=(q,J)=>Math.hypot(q[0]-J[0],q[1]-J[1],q[2]-J[2]);V(B[0],O[0])+V(B[1],O[1])>V(B[0],O[1])+V(B[1],O[0])&&O.reverse(),B.forEach((q,J)=>{let it=O[J],wt=V(q,it),Y=wt>170,ot=P.side==="top",_t=ot?30:Y?Math.min(52,wt*.3):34,At=ot?34:Y?42:34,rt=P.side==="top"?-10:-26,Rt=ot?16:P.side==="side"?18:2,he=Jn(it,U,Rt),Et=Jn(Jn(q,D,_t),[0,rt,0]),Zt=Jn(Jn(he,U,At),[0,rt*.6,ot||!Y?0:-66]),ee=[...qu(Jn(q,D,-4),Et,Zt,he,e?34:18),Jn(it,U,-4)],Gt=L.tube||6,ve=s[P.who]||(s[P.who]=new wn);ve.mat=On.coolant,ui(ve,ee,Gt,e?16:9),l.push({pts:ee,r:Gt,who:P.who,side:P.side})})}return{buf:n,loops:s,tubes:l,paths:c}}var S_={front:[-1,0,0],top:[0,0,1],rear:[1,0,0],bottom:[0,0,1],side:[0,-1,0]},b_={airflow:1,standard:.9,pressure:.92},Zu=i=>(i.side==="top"?[0,0,-i.dir]:S_[i.side].map(e=>e*i.dir)).map(e=>e+0);function ac(i,t){let e=0,n=0,s=i.speed/100,r=p=>(p.size/120)**3*b_[p.style]*s*(p.rad?.72:1),o=0,a=0;for(let p of t.flows)p.dir>0?(e+=r(p)*.92,o++):(n+=r(p),a++);t.gpu&&t.gpu.exhaust==="rear"&&(n+=.22*s);let l=e+n;if(!t.flows.length||l<.01)return{state:"none",intake:0,exhaust:0,ratio:0,ni:o,ne:a,label:"Not enough data",text:"Add at least one case fan to estimate pressure."};let c=(e-n)/Math.max(e,n),h=Math.abs(c)<=.1?"balanced":c>0?"positive":"negative";return{state:h,intake:e,exhaust:n,ratio:c,ni:o,ne:a,label:{balanced:"Roughly balanced",positive:"Positive pressure",negative:"Negative pressure"}[h],text:{balanced:"Fans push in about as much air as they pull out.",positive:"More air goes in than out, so it leaves through the vents and less dust is drawn in.",negative:"More air is pulled out than pushed in, so extra air enters through gaps and vents."}[h]}}var xe=(i,t,e=1)=>[i[0]+t[0]*e,i[1]+t[1]*e,i[2]+t[2]*e],ms=(i,t)=>[i[0]-t[0],i[1]-t[1],i[2]-t[2]],$u=(i,t)=>i[0]*t[0]+i[1]*t[1]+i[2]*t[2],Ii=i=>Math.hypot(...i);function w_(i,t,e){let n=t.cas,s=n.W,r=[n.xr+4,-s/2+9,(n.shroud||5)+4],o=[n.frontx-2,n.tray-6,n.topz-3],a=t.flows.map(v=>({c:v.pos,d:Zu(v),R:v.size/2,q:(v.size/120)**2*(v.rad?.8:1),in:v.dir>0,f:v})),l=a.filter(v=>v.in),c=a.filter(v=>!v.in),h=[],p=[];if(t.gpu){let v=t.anchors.gpu,y=t.gpu;h.push([[v[0],v[1]-y.H,v[2]-y.D],[v[0]+y.L,v[1]+4,v[2]+7]]),p.push([[v[0]-10,v[1]-y.H-25,v[2]-y.D-34],[v[0]+y.L*.8,v[1],v[2]+34],1])}let d=te["cooler_"+(i.cooler.startsWith("aio")?"aio":i.cooler)],f=t.anchors.cooler,g=[];i.cooler.startsWith("aio")||(p.push([[f[0]+d.box[0]-6,f[1]-d.height-6,f[2]-d.box[2]-4],[f[0]+d.box[1]+4,f[1],f[2]+d.box[2]+4],1.2]),i.cooler.startsWith("tower")&&g.push({c:[f[0]+d.box[1],f[1]-94,f[2]],d:[-1,0,0],R:58,q:.9}));for(let v of c)v.f.rad&&p.push([xe(v.c,[-v.R-4,-v.R-4,-v.R-4]),xe(v.c,[v.R+4,v.R+4,v.R+4]),1.4]);for(let v of l)v.f.rad&&(v.hot=.55);let x=v=>{let y=[0,0,.06];for(let T of[...l,...g]){let b=ms(v,T.c),_=$u(b,T.d);if(_<-40)continue;let C=Ii(xe(b,T.d,-_)),P=T.R*(1+Math.max(0,_)*.0024),R=Math.exp(-((C/P)**2)*1.2)*T.q/(1+Math.max(0,_)/260);y=xe(y,T.d,R*1.5)}for(let T of c){let b=ms(T.c,v),_=Ii(b),C=T.q*1.15/(1+(_/170)**2);y=xe(y,b,C/(_+1)),_<T.R*1.2&&(y=xe(y,T.d,.9*T.q))}return c.length||(y=xe(y,[-.35,0,.12])),y},u=[],m=e?7:4,S=[];for(let v of l){let y=Math.abs(v.d[2])>.5?[1,0,0]:[0,0,1],T=[v.d[1]*y[2]-v.d[2]*y[1],v.d[2]*y[0]-v.d[0]*y[2],v.d[0]*y[1]-v.d[1]*y[0]];for(let b=0;b<m;b++){let _=b*2.4+v.c[2]*.01,C=v.R*Math.sqrt((b+.6)/m)*.86,P=xe(xe([0,0,0],y,C*Math.cos(_)),T,C*Math.sin(_));S.push({p:xe(v.c,P),d:v.d,f:v,o:P})}}if(!l.length&&c.length)for(let v=0;v<(e?12:7);v++){let y=(v+.5)/(e?12:7);S.push({p:[o[0]-4,Math.sin(v*2.1)*s*.26,r[2]+20+y*(o[2]-r[2]-40)],d:[-1,0,0],weak:1,o:[0,0,0]})}for(let v of S){let y=[],T=[],b=[...v.p],_=v.f&&v.f.hot||0;for(let R=6;R>0;R--)y.push(xe(xe(b,v.d,-R*15-12),v.o,R*.035)),T.push(0);y.push(b),T.push(0);let C=0,P=v.d;b=xe(b,v.d,15);for(let R=0;R<150&&!C;R++){let M=x(b);R<3&&(M=xe(M,v.d,1));let L=Ii(M)||1;M=M.map(U=>U/L),M=xe(P.map(U=>U*.55),M,.45);for(let[U,B]of h)if([0,1,2].every(V=>b[V]>U[V]-9&&b[V]<B[V]+9)){let V=1e9,q=0,J=1;for(let it of[0,1,2])for(let wt of[-1,1]){let Y=wt<0?b[it]-U[it]+9:B[it]+9-b[it];Y<V&&(V=Y,q=it,J=wt)}b[q]+=J*V*.6,M[q]*J<0&&(M[q]=0)}let E=null;for(let U of c){let B=ms(b,U.c),O=$u(B,U.d);Math.abs(O)<16&&Ii(xe(B,U.d,-O))<U.R*.98&&(E=U)}if(E){y.push([...b]),T.push(_);let U=ms(b,E.c);for(let B=1;B<9;B++)y.push(xe(xe(b,E.d,B*16),U,B*.03)),T.push(_);C=1;break}for(let U of[0,1,2])b[U]<r[U]+8&&M[U]<0&&(M[U]*=.1),b[U]>o[U]-8&&M[U]>0&&(M[U]*=.1);let D=Ii(M)||1;M=M.map(U=>U/D),P=M,b=xe(b,M,9);for(let U of[0,1,2])b[U]=Math.min(o[U],Math.max(r[U],b[U]));for(let[U,B,O]of p)[0,1,2].every(z=>b[z]>U[z]&&b[z]<B[z])&&(_=Math.min(1,_+.05*O));if(y.push([...b]),T.push(_),y.length>30&&Ii(ms(b,y[y.length-12]))<26)break}y.length>9&&u.push({P:y,K:T,done:C})}return u}function Ju(i,t,e,n){let s=new Ke,r=w_(i,t,e),o=[],a=[],l=[],c=e?1.7:2.1,h=e?6:4;r.forEach((g,x)=>{let u=new wn;u.mat=0;let m=[];for(let T=0;T<g.P.length;T++){let b=[0,0,0],_=0;for(let C=-3;C<=3;C++){let P=g.P[T+C];if(!P)continue;let R=4-Math.abs(C);b[0]+=P[0]*R,b[1]+=P[1]*R,b[2]+=P[2]*R,_+=R}m.push(b.map(C=>C/_))}ui(u,m,c,h,!1);let S=o.length/3;for(let T of u.p)o.push(T);let v=0,y=m.length;for(let T=0;T<y;T++){T&&(v+=Ii(ms(m[T],m[T-1])));let b=Math.min(1,T/5)*(g.done?Math.min(1,(y-1-T)/6):Math.min(1,(y-1-T)/14));for(let _=0;_<h;_++)a.push(v+x*37.7,g.K[T],b,0)}for(let T of u.i)l.push(S+T)});let p=(g,x,u,m)=>{let S=new Ge;return S.setAttribute("position",new pe(new Float32Array(g),3)),S.setAttribute("aL",new pe(new Float32Array(x),4)),S.setIndex(u),new ge(S,new _e({transparent:!0,depthWrite:!1,defines:m,uniforms:n,vertexShader:"attribute vec4 aL; varying vec4 vL; void main(){ vL=aL; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:`varying vec4 vL; uniform float uT; uniform vec3 uCo,uHo; void main(){ vec3 c=mix(uCo,uHo,smoothstep(.12,.8,vL.y));
#ifdef ARROW
 gl_FragColor=vec4(c,.92);
#else
 float f=fract(vL.x/92.-uT*.9); float s=smoothstep(0.,.55,f)*(1.-smoothstep(.93,1.,f)); gl_FragColor=vec4(c,vL.z*(.16+.78*s));
#endif
}`}))};if(o.length){let g=p(o,a,l,{});g.renderOrder=2,s.add(g)}let d=new wn;d.mat=0;let f=[];for(let g of t.flows){let x=Zu(g),u=x.findIndex(T=>Math.abs(T)>.5),m=x[u],S=g.dir>0?xe(g.pos,x,-96):xe(g.pos,x,34),v=d.p.length/3;ua(d,u,S,[[0,0,0,-m],[2.6,0,1,0],[2.6,m*36,1,0],[9,m*36,0,-m],[0,m*58,.8,m*.5]],14);for(let T=v;T<d.p.length/3;T++)f.push(0,g.dir>0?0:1,1,0)}if(d.p.length){let g=p(d.p,f,d.i,{ARROW:1});g.renderOrder=2,g.material.side=2,s.add(g)}return s}var Ku=()=>({uT:{value:0},uCo:{value:new Ft("#58C9C2")},uHo:{value:new Ft("#D08A3E")}});var Li=["case","board","cpu","cooler","ram","gpu","ssd","psu","fans"],nn=(i,t,e)=>Math.min(e,Math.max(t,i)),A_=i=>i<.5?4*i*i*i:1-(-2*i+2)**3/2,T_=i=>1-(1-i)**3,qe=Math.PI/180,ju={gpu:{none:"none",small:"dualc",medium:"dual",large:"triple"},cooler:{boxed:"stock",tower:"tower_s",240:"aio240",360:"aio360"},case:{matx:"mini",atx:"mid"}},va={hero:[52,10.5],side:[90,2],front:[0,3],rear:[180,6],back:[270,4],top:[70,82],board:[96,8],card:[62,-24],exploded:[40,15]},E_=`:host{display:block;position:relative}.s{position:absolute;inset:0;overflow:hidden;touch-action:pan-y;cursor:grab;outline:0;-webkit-tap-highlight-color:transparent;user-select:none;-webkit-user-select:none}.s:active{cursor:grabbing}.s:focus-visible{box-shadow:inset 0 0 0 2px var(--bk-focus,#489F9D);border-radius:6px}canvas,img{position:absolute;inset:0;width:100%;height:100%;display:block}img{object-fit:contain;transition:opacity .45s}canvas{opacity:0;transition:opacity .45s}.on canvas{opacity:1}.on img{opacity:0;pointer-events:none}.l{position:absolute;inset:0;pointer-events:none;overflow:hidden}
button{font:500 13px/1 var(--bk-font,inherit);letter-spacing:.005em}.t{position:absolute;left:0;top:0;min-height:44px;min-width:44px;padding:0;border:0;background:none;color:var(--bk-ink,#101719);pointer-events:auto;cursor:pointer;will-change:transform;display:flex;align-items:center}.t span{display:block;padding:7px 10px;border-radius:3px;background:var(--bk-chip,#ffffffe8);box-shadow:0 0 0 1px var(--bk-line,#10171922);white-space:nowrap}.t[aria-pressed=true] span{background:var(--bk-accent,#155E63);color:var(--bk-on,#fff);box-shadow:none}.t:focus-visible{outline:0}.t:focus-visible span{outline:2px solid var(--bk-focus,#489F9D);outline-offset:2px}.t[hidden]{display:none}svg{position:absolute;inset:0;width:100%;height:100%}line{stroke:var(--bk-lead,#10171966);stroke-width:1}circle{fill:var(--bk-accent,#155E63)}
.v{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}.b{position:absolute;left:50%;bottom:16px;transform:translateX(-50%);min-height:44px;padding:0 18px;border:0;border-radius:4px;background:var(--bk-accent,#155E63);color:var(--bk-on,#fff);cursor:pointer}.b:focus-visible{outline:2px solid var(--bk-focus,#489F9D);outline-offset:3px}`,ya=class{constructor(t,e={}){this.el=t,this.o={base:"",labels:!0,zoom:!0,home:"hero",returnHome:!1,settle:!0,...e},this.theme=e.theme||"light",this.build=rr({...ga,...e.build||{}}).build,this.mode={open:!1,xray:!1,explode:0,airflow:!1,inspect:null,spin:!!e.spin,cables:!0},this.hidden=new Set,this.inst=new Map,this.json=new Map,this.geo=new Map,this.sel=null,this.need=!1,this.alive=!0,this.ex=0,this.cur={az:0,el:0,k:1,t:new G(0,.24,0),d:1.5},this.goal={az:0,el:0,k:1,t:new G(0,.24,0),d:1.5},this.vel=0;let n=r=>typeof matchMedia<"u"&&matchMedia(r).matches;this.calm=n("(prefers-reduced-motion: reduce)"),this.phone=e.quality?e.quality==="phone":n("(pointer: coarse)")&&Math.min(screen.width,screen.height)<820,this.dom(),this.ready=new Promise(r=>this.ok=r);let s=this.stillOnly();s?(this.still=s,this.offer(s)):this.waitVisible()}dom(){let t=this.root=this.el.shadowRoot||this.el.attachShadow({mode:"open"}),e=(s,r,o)=>{let a=document.createElement(s);return r&&(a.className=r),o&&o.append(a),a};t.replaceChildren(),e("style","",t).textContent=E_;let n=this.stage=e("div","s",t);n.tabIndex=0,n.setAttribute("role","group"),n.setAttribute("aria-label",this.o.label||"Interactive 3D computer. Arrow keys turn it, plus and minus zoom, Tab moves through the parts, Enter selects one."),n.setAttribute("aria-describedby","d"),this.img=e("img","",n),this.img.alt="",this.img.decoding="async",this.setPoster(),this.cv=e("canvas","",n),this.cv.setAttribute("aria-hidden","true"),this.lay=e("div","l",n),this.svg=document.createElementNS("http://www.w3.org/2000/svg","svg"),this.svg.setAttribute("aria-hidden","true"),this.lay.append(this.svg),this.desc=e("p","v",n),this.desc.id="d",this.live=e("p","v",n),this.live.setAttribute("aria-live","polite"),this.tags={};for(let s of Li){let r=e("button","t",this.lay);r.type="button",e("span","",r).textContent=ps.part[s],r.setAttribute("aria-pressed","false"),r.hidden=!0,r.onclick=o=>{o.stopPropagation(),this.select(this.sel===s?null:s)},r.onpointerdown=o=>o.stopPropagation(),this.tags[s]=r}this.describe()}setPoster(){let t=this.o.poster,e=typeof t=="string"?t:t&&(t[this.theme]||t.light);e?(this.img.src=e,this.img.hidden=!1):this.img.hidden=!0}stillOnly(){if(this.o.force)return"";let t=navigator.connection;if(this.calm)return"motion";if(t&&t.saveData)return"data";if(navigator.deviceMemory&&navigator.deviceMemory<=2)return"memory";let e=document.createElement("canvas"),n=null;try{n=e.getContext("webgl2")}catch{}if(!n)return"webgl";let s=n.getExtension("WEBGL_lose_context");return s&&s.loseContext(),""}offer(t){if(this.status(t==="webgl"?"This browser cannot show the 3D view, so a picture is shown instead.":"A picture is shown instead of the 3D view."),t==="webgl"){this.ok(!1);return}let e=document.createElement("button");e.className="b",e.type="button",e.textContent="Open the 3D view",e.onclick=()=>{e.remove(),this.still="",this.start()},this.stage.append(e),this.offerB=e,this.ok(!1)}waitVisible(){let t=()=>{this.io=new IntersectionObserver(e=>{this.vis=e[e.length-1].isIntersecting,this.vis&&(this.started||this.start(),this.kick())},{rootMargin:"80px"}),this.io.observe(this.el)};document.readyState==="complete"||this.o.now?t():addEventListener("load",t,{once:!0})}async start(){if(!this.started){this.started=!0,this.vis=!0;try{this.S=new ha(this.cv,{theme:this.theme,phone:this.phone}),this.G=bu(),this.fU=Ku(),this.root3=new Ke,this.root3.rotation.x=-Math.PI/2,this.root3.scale.setScalar(.001),this.root3.position.y=.0134,this.S.scene.add(this.root3),this.sets={};for(let n of[...Li,"cables"])this.sets[n]=wu(this.G);this.glU={uSheen:{value:.3},uTint:{value:new Ft},uTA:{value:.1}},this.glM=Au(this.glU),this.ghU={uC:{value:new Ft("#8FB9BA")},uK:{value:1}},this.ghM=Tu(this.ghU),this.look(),this.cv.addEventListener("webglcontextlost",n=>{n.preventDefault(),this.fail()}),this.events(),this.ro=new ResizeObserver(()=>this.resize()),this.ro.observe(this.el),this.onv=()=>{document.hidden||this.kick()},document.addEventListener("visibilitychange",this.onv);let[t,e]=va[this.o.home]||va.hero;if(this.homeA=[t*qe,e*qe],Object.assign(this.goal,{az:t*qe,el:e*qe}),Object.assign(this.cur,{az:t*qe+(this.o.settle&&!this.calm?.3:0),el:e*qe+(this.o.settle&&!this.calm?.05:0)}),this.o.core!==!1&&await this.core(),this.q=0,await this.apply(!0),!this.alive)return;this.resize(!0),this.stage.classList.add("on"),this.need=!0,this.kick(),this.ok(!0),this.phone||setTimeout(()=>this.refine(),60)}catch(t){console.warn("BuildKit3D:",t),this.fail()}}}fail(){this.failed||(this.failed=!0,this.stage&&this.stage.classList.remove("on"),this.lay.hidden=!0,cancelAnimationFrame(this.raf),this.raf=0,this.status("The 3D view could not start, so a picture is shown instead."),this.ok(!1))}status(t){this.live.textContent=t}look(){let t=this.S.L;this.ghU.uC.value.set(this.theme==="dark"?"#8FB9BA":"#5E8488"),this.ghU.uK.value=this.theme==="dark"?1.1:1,this.glU.uSheen.value=t.sheen,this.glU.uTint.value.set(t.tint),this.glU.uTA.value=t.ta,this.G.uBarW.value=t.bar,this.G.uEnvK.value=1}async core(){if(this.o.pack){for(let n in this.o.pack)this.json.set(n,Promise.resolve(this.o.pack[n]));return}let t=await fetch(this.o.base+"core.json");if(!t.ok)throw new Error("core "+t.status);let e=await t.json();for(let n in e)this.json.set(n,Promise.resolve(e[n]))}part(t){if(!this.json.has(t)){let e=fetch(`${this.o.base}parts/${t}.json`).then(n=>{if(!n.ok)throw new Error(t+" "+n.status);return n.json()});e.catch(()=>this.json.delete(t)),this.json.set(t,e)}return this.json.get(t)}async nodes(t,e,n){let s=`${t}|${e?1:0}|${n}`,r=this.geo.get(s);if(r)return r.t=performance.now(),r;let o=await this.part(t);t.startsWith("board_")&&n&&!o.done&&(o.n[0][5].push(...Ou(o)),o.done=1);let a=t.startsWith("fan_")||t.startsWith("cooler_stock")?{ringlit:e?"led_teal":"frame"}:null;if(r={key:s,n:Du(o,n,a),t:performance.now(),use:0,d:o},t.startsWith("board_")){let l=this.phone?5:n?9:5;r.tex=Bu(o,l,this.phone?4:8)}return this.geo.set(s,r),r}trim(){let t=[...this.geo.values()].filter(e=>!e.use).sort((e,n)=>e.t-n.t);for(;this.geo.size>(this.phone?34:64)&&t.length;){let e=t.shift();this.geo.delete(e.key),e.tex&&e.tex.dispose();for(let n of e.n)if(n)for(let s in n.geo)n.geo[s].dispose()}}make(t,e){let n=new Ke,s=this.sets[t.group],r=[];return n.matrixAutoUpdate=!1,n.userData=t,e.n.forEach((o,a)=>{if(!o)return;let l=new Ke;l.matrixAutoUpdate=!1,l.userData={base:o.matrix,flags:o.flags,name:o.name,off:new G,a:0},l.matrix.copy(o.matrix),(o.parent<0?n:r[o.parent]).add(l),r[a]=l,o.flags.socket&&o.flags.socket!==t.socket&&(l.visible=!1);for(let c in o.geo){let h=new ge(o.geo[c],c==="glass"?this.glM:s[c]);h.matrixAutoUpdate=!1,h.userData={k:c,group:t.group,solid:h.material},h.castShadow=c==="op"||c==="pcb",h.receiveShadow=c!=="glass",c==="perf"&&(h.renderOrder=1),c==="glass"&&(h.renderOrder=5,h.receiveShadow=!1),l.add(h)}}),e.tex&&(s.pcbU.uPcb.value=e.tex,s.pcbU.uPS.value=new Bt(e.d.W,e.d.H)),{it:t,g:n,nodes:r,e,m:ar(t),slide:0}}async apply(t){let e=this.tk=(this.tk||0)+1,n=xa(this.build),s=this.q;if(await Promise.all(n.items.map(p=>this.part(p.part))),e!==this.tk||!this.alive)return;let r=[],o=performance.now();for(let p of n.items)if(r.push(await this.nodes(p.part,p.lit,s)),performance.now()-o>24&&(await new Promise(d=>setTimeout(d)),o=performance.now(),e!==this.tk||!this.alive))return;let a=new Set,l=!t&&!this.calm;n.items.forEach((p,d)=>{if(!r[d])return;a.add(p.id);let f=this.inst.get(p.id);if(f&&f.e===r[d]&&f.it.socket===p.socket){let u=ar(p);u.equals(f.m)||(f.from=f.m,f.mv=l?1:0,f.m=u),f.it=p,f.g.userData=p;return}let g=this.make(p,r[d]);r[d].use++,f&&this.drop(p.id,!1);let x=!f||f.it.part!==p.part;g.slide=l&&x&&p.id!=="case"?1:0,this.inst.set(p.id,g),this.root3.add(g.g)});for(let p of[...this.inst.keys()])a.has(p)||this.drop(p,!1);this.pl=n;let c=n.cas;this.G.uLo.value.set(c.xr,-c.W/2+5,4),this.G.uHi.value.set(c.frontx,c.tray+1,c.topz+1),this.G.uBar.value.set(c.xr+36,-c.W/2+14,c.topz-3,c.frontx-34);let h=this.S.floor.material.uniforms.uB.value;h[0]=0,h[1]=0,h[2]=c.L/2e3,h[3]=c.W/2e3,this.covers(),this.wires(),this.flow(),this.state(),this.fit(t),this.describe(),this.trim(),this.dirty(!0),!t&&s===0&&!this.phone&&this.refine()}drop(t){let e=this.inst.get(t);e&&(e.e.use--,this.root3.remove(e.g),this.inst.delete(t))}covers(){let t=this.inst.get("case");if(t)for(let e of t.nodes)e&&e.userData.flags.slot!==void 0&&(e.visible=!!this.pl.covers[e.userData.flags.slot]||this.hidden.has("gpu"))}wires(){this.wire&&(this.root3.remove(this.wire),this.wire.geometry.dispose(),this.wire=null);for(let n of this.loops||[])this.root3.remove(n),n.geometry.dispose();this.loops=[];let t=Yu(this.build,this.pl,this.q);for(let n in t.loops){let s=new ge(da(t.loops[n]),this.sets[n].op);s.matrixAutoUpdate=!1,s.castShadow=s.receiveShadow=!0,s.userData={k:"op",group:n,solid:s.material},this.root3.add(s),this.loops.push(s)}if(!t.buf.p.length)return;let e=this.wire=new ge(da(t.buf),this.sets.cables.op);e.matrixAutoUpdate=!1,e.castShadow=e.receiveShadow=!0,e.userData={k:"op",group:null,solid:e.material},this.root3.add(e)}flow(){this.fl&&(this.root3.remove(this.fl),this.fl.traverse(t=>{t.geometry&&t.geometry.dispose(),t.material&&t.material.dispose()}),this.fl=null),this.air=ac(this.build,this.pl),this.mode.airflow&&(this.fl=Ju(this.build,this.pl,!this.phone,this.fU),this.root3.add(this.fl))}async refine(){if(this.q===1||!this.alive)return;this.q=1;let t=this.tk;for(let[e,n]of[...this.inst]){if(t!==this.tk||!this.alive){this.alive&&(this.q=1,this.apply(!0));return}let s=await this.nodes(n.it.part,n.it.lit,1);if(await new Promise(o=>(window.requestIdleCallback||setTimeout)(o)),this.inst.get(e)!==n)continue;let r=this.make(n.it,s);s.use++,this.drop(e),this.inst.set(e,r),this.root3.add(r.g)}this.covers(),this.wires(),this.state(),this.dirty(!0),this.refined=!0,this.trim()}state(){let t=this.mode,e=t.xray||t.airflow,n=t.inspect;for(let s of this.inst.values()){let r=s.it.group;s.g.visible=(n?r===n:!this.hidden.has(r))&&(!s.it.buried||n==="ssd"||t.explode>0);for(let o of s.nodes){if(!o)continue;let a=o.userData.flags;if(r==="case"){let l=a.panel||a.part==="shell",c=e&&(a.panel||a.part==="shell"||a.part==="shroud"||a.part==="chassis"||a.part==="cage");n&&(c=!1);for(let h of o.children)h.isMesh&&(h.material=c?this.ghM:h.userData.solid,h.castShadow=!c&&(h.userData.k==="op"||h.userData.k==="pcb"),h.renderOrder=c?6:h.userData.k==="glass"?5:h.userData.k==="perf"?1:0,h.userData.k==="glass"&&(h.visible=!e));l&&a.panel==="glass"&&(o.userData.want=t.open&&!n?1:0)}}}this.wire&&(this.wire.visible=t.cables&&!n);for(let s of this.loops||[])s.visible=n?s.userData.group===n:!this.hidden.has(s.userData.group);this.fl&&(this.fl.visible=!n),this.S.floor.visible=!n;for(let s of Li)this.sets[s].own.uSel.value=this.sel===s&&!n?1:0;this.kick()}describe(){let t=this.build,e=ps;this.desc.textContent=`${e.case[t.case]} with a ${e.form[t.form]} motherboard, ${e.socket[t.socket]} processor, ${e.cooler[t.cooler].toLowerCase()}, ${t.ramCount} memory module${t.ramCount>1?"s":""}, ${t.gpu==="none"?"integrated graphics":"graphics card: "+e.gpu[t.gpu].toLowerCase()}, and ${e.psu[t.psu]} power supply. Representative visualization.`}bounds(t){let e=new Qe,n=new Qe,s=new Ht,r=this.mode;this.root3.updateMatrix();let o=t?r.explode:this.ex;for(let a of this.inst.values()){if(!a.g.visible&&!(t&&!r.inspect&&!this.hidden.has(a.it.group))||r.inspect&&a.it.group!==r.inspect)continue;let l=r.inspect?0:o;for(let c of a.nodes){if(!c)continue;let h=c.userData.flags,p=a.it.id==="case"?this.panelOff(h,l,r.open&&!r.inspect?1:0):[0,0,0];if(s.makeTranslation(a.it.ex[0]*l+p[0],a.it.ex[1]*l+p[1],a.it.ex[2]*l+p[2]).multiply(a.m).multiply(this.world(c)),!(h.panel==="glass"&&(r.open||r.xray||r.airflow)&&!l))for(let d of c.children)d.isMesh&&d.geometry.boundingBox&&(n.copy(d.geometry.boundingBox).applyMatrix4(s),e.union(n))}}return e.isEmpty()?new Qe(new G(-215,-115,0),new G(215,115,500)):e}world(t){let e=new Ht().copy(t.userData.base),n=t.parent;for(;n&&n.userData.base;)e.premultiply(n.userData.base),n=n.parent;return e}panelOff(t,e,n){let s=this.pl.cas.W,r=t.panel;if(!r)return t.part==="light"||t.slot!==void 0?[0,0,0]:[0,0,0];let o={glass:[-this.pl.cas.L-30,-30,0],front:[190,0,0],top:[0,0,150],right:[0,120,0],right2:[190,0,0]}[r]||[0,0,0],a=r==="glass"?n:0;return[o[0]*e,o[1]*e-a*150*(1-e),o[2]*e]}fit(t){if(!this.S||!this.pl)return;let e=this.bounds(!0),n=e.getCenter(new G),s=this.goal;s.t.set(n.x/1e3,n.z/1e3+.0134,-n.y/1e3);let r=this.mode.explode,o=this.mode.inspect,a=r>.5&&this.o.labels&&this.w>640?1.22:1,l=o?(o==="psu"?60:o==="board"||o==="cpu"?78:60)*qe:r>.5?40*qe:this.homeA[0],c=o==="gpu"?-24*qe:o?16*qe:r>.5?15*qe:this.homeA[1],h=[],p=this.S.cam,d=Math.tan(p.fov*qe/2),f=this.w&&this.h?this.w/this.h:1.5,g=o?1.12:this.o.margin||1,x=0;for(let m of[e.min.x,e.max.x])for(let S of[e.min.y,e.max.y])for(let v of[e.min.z,e.max.z])h.push(new G((m-n.x)/1e3,(v-n.z)/1e3,-(S-n.y)/1e3));for(let m of[0,.16,-.16]){let S=l+m,v=new G(Math.cos(S)*Math.cos(c),Math.sin(c),Math.sin(S)*Math.cos(c)),y=new G().crossVectors(new G(0,1,0),v).normalize(),T=new G().crossVectors(v,y);for(let b of h)x=Math.max(x,b.dot(v)+Math.max(Math.abs(b.dot(y))*a/(d*f),Math.abs(b.dot(T))/d)*g)}s.d=x,t&&(this.cur.d=x,this.cur.t.copy(s.t));let u=e.getSize(new G).length()/1e3;this.S.setShadowBox(Math.max(.2,u*.55),s.t.clone()),this.dirty(!0)}view(t){let e=va[t];if(!e||!this.S)return;let n=this.goal,s=e[0]*qe;for(;s-n.az>Math.PI;)s-=2*Math.PI;for(;s-n.az<-Math.PI;)s+=2*Math.PI;n.az=s,n.el=e[1]*qe,n.k=1,this.vel=0,this.kick()}low(){return this.mode.inspect?-1.45:-.2}zoom(t){this.S&&(this.goal.k=nn(this.goal.k*t,.28,1.7),this.kick())}turn(t,e){this.S&&(this.goal.az+=t,this.goal.el=nn(this.goal.el+e,this.low(),1.5),this.kick())}resize(t){let e=this.el.clientWidth,n=this.el.clientHeight;!e||!n||!this.S||!t&&e===this.w&&n===this.h||(this.w=e,this.h=n,this.pr=Math.min(devicePixelRatio||1,this.phone?1.5:2)*(this.scale||1),this.S.size(e,n,this.pr),this.fit(),this.need=!0,this.kick())}dirty(t){this.need=!0,t&&(this.sh=!0),this.S&&(this.S.n=0),this.kick()}events(){let t=this.stage,e=new Map,n=0,s=0,r=0,o=a=>{e.has(a.pointerId)&&(e.delete(a.pointerId),e.size<2&&(s=0),a.type==="pointerup"&&n<7&&!e.size&&this.pick(a.clientX,a.clientY,!0),e.size||(this.drag=!1),this.kick())};t.addEventListener("pointerdown",a=>{a.button||(e.set(a.pointerId,[a.clientX,a.clientY]),n=0,this.drag=!0,this.vel=0,a.pointerType==="mouse"&&t.setPointerCapture(a.pointerId))}),t.addEventListener("pointermove",a=>{let l=e.get(a.pointerId);if(!l){a.pointerType==="mouse"&&performance.now()-r>90&&!this.moving&&(r=performance.now(),this.hov(a.clientX,a.clientY));return}let c=a.clientX-l[0],h=a.clientY-l[1];n+=Math.abs(c)+Math.abs(h),l[0]=a.clientX,l[1]=a.clientY;let p=this.goal,d=5.2/Math.max(420,this.w);if(e.size===1)p.az+=c*d,(a.pointerType==="mouse"||a.pointerType==="pen")&&(p.el=nn(p.el+h*d*.8,this.low(),1.5)),this.vel=c*d,this.tv=performance.now();else if(e.size===2&&this.o.zoom){let[f,g]=[...e.values()],x=Math.hypot(f[0]-g[0],f[1]-g[1]);s&&(p.k=nn(p.k*s/x,.28,1.7)),s=x,p.el=nn(p.el+h*d*.5,this.low(),1.5)}this.kick()}),t.addEventListener("pointerup",o),t.addEventListener("pointercancel",o),this.o.zoom&&t.addEventListener("wheel",a=>{this.o.zoom==="ctrl"&&!a.ctrlKey&&!a.metaKey||(a.preventDefault(),this.goal.k=nn(this.goal.k*Math.exp(nn(a.deltaY,-120,120)*.0016),.28,1.7),this.kick())},{passive:!1}),t.addEventListener("dblclick",a=>{let l=this.hit(a.clientX,a.clientY);l&&this.o.onOpen&&this.o.onOpen(l)}),t.addEventListener("keydown",a=>{if(a.target!==t&&a.key!=="Escape")return;let l={ArrowLeft:()=>this.turn(-.2,0),ArrowRight:()=>this.turn(.2,0),ArrowUp:()=>this.turn(0,.12),ArrowDown:()=>this.turn(0,-.12),"+":()=>this.zoom(.85),"=":()=>this.zoom(.85),"-":()=>this.zoom(1.18),Home:()=>this.view(this.o.home),Escape:()=>this.mode.inspect?this.inspect(null):this.select(null)}[a.key];l&&(a.preventDefault(),l())})}hit(t,e){if(!this.pl)return null;let n=this.cv.getBoundingClientRect(),s=new Bt((t-n.left)/n.width*2-1,1-(e-n.top)/n.height*2),r=this.rc||(this.rc=new Hs);r.setFromCamera(s,this.S.cam);let o=[];for(let c of this.inst.values())c.g.visible&&c.g.traverseVisible(h=>{h.isMesh&&h.userData.k!=="glass"&&h.material!==this.ghM&&o.push(h)});for(let c of this.loops||[])c.visible&&o.push(c);let a=r.intersectObjects(o,!1),l=null;for(let c of a){let h=c.object.userData.group;if(c.object.userData.k==="perf"){l=l||h;continue}return h==="case"&&l&&l!=="case"?l:h}return l}hov(t,e){let n=this.hit(t,e);n!==this.hv&&(this.hv=n,this.stage.style.cursor=n?"pointer":"",this.o.onHover&&this.o.onHover(n))}pick(t,e){let n=this.hit(t,e);this.select(n===this.sel?null:n)}select(t,e){t=t&&Li.includes(t)?t:null,this.sel=t,this.S&&this.pl&&(this.state(),this.dirty());for(let n of Li)this.tags[n].setAttribute("aria-pressed",String(n===t));this.status(t?`${ps.part[t]} selected.`:"Nothing selected."),!e&&this.o.onSelect&&this.o.onSelect(t)}kick(){this.raf||!this.S||!this.alive||this.paused||this.failed||this.vis===!1||document.hidden||(this.lt=performance.now(),this.raf=requestAnimationFrame(t=>this.tick(t)))}tick(t){if(this.raf=0,!this.alive||this.paused||this.failed||!this.pl||!this.w||this.vis===!1||document.hidden)return;let e=Math.min(.05,Math.max(.001,(t-this.lt)/1e3)),n=t-this.lt;this.lt=t;let s=this.cur,r=this.goal,o=this.need;if(this.need=!1,!this.drag&&Math.abs(this.vel)>1e-4&&!this.calm?(performance.now()-this.tv>60&&!this.fly&&(this.vel=0),this.fly=!0,r.az+=this.vel,this.vel*=Math.exp(-e*4.2)):this.fly=!1,this.o.returnHome&&!this.drag&&!this.sel&&!this.mode.explode&&Math.abs(this.vel)<.001){let u=this.homeA[0]-r.az;u-=Math.round(u/(2*Math.PI))*2*Math.PI;let m=this.homeA[1]-r.el;if(Math.abs(u)+Math.abs(m)>.002){let S=nn(u,-.35,.35)*e*1.1;r.az+=S,r.el+=m*e*.9,o=!0}}let a=this.calm?1:1-Math.exp(-e*(this.drag?22:6.5)),l=(u,m,S)=>Math.abs(m-u)<S?m:(o=!0,u+(m-u)*a);s.az=l(s.az,r.az,2e-4),s.el=l(s.el,r.el,2e-4),s.k=l(s.k,r.k,4e-4),s.d=l(s.d,r.d,4e-4),s.t.set(l(s.t.x,r.t.x,2e-4),l(s.t.y,r.t.y,2e-4),l(s.t.z,r.t.z,2e-4));let c=!!this.sh;this.sh=!1;let h=this.mode.explode;this.ex!==h&&(this.ex=this.calm||Math.abs(h-this.ex)<.002?h:this.ex+(h-this.ex)*(1-Math.exp(-e*4.4)),o=c=!0);let p=this.tm||(this.tm=new Ht),d=(this.mode.spin||this.mode.airflow)&&!this.calm;d&&(this.ang=(this.ang||0)+e*(2.2+this.build.speed*.09));for(let u of this.inst.values()){let m=u.it;u.slide>0&&(u.slide=Math.max(0,u.slide-e*2.1),o=c=!0),u.mv>0&&(u.mv=Math.max(0,u.mv-e*2.4),o=c=!0);let S=this.mode.inspect?0:this.ex,v=u.slide?(1-T_(1-u.slide))*.55:0,y=S+v*(1-S);if(p.makeTranslation(m.ex[0]*y,m.ex[1]*y,m.ex[2]*y),u.mv>0&&u.from){let T=u.from.elements,b=u.m.elements,_=A_(u.mv),C=u.g.matrix.elements,P=p.elements;for(let R=0;R<16;R++)C[R]=b[R];C[12]=b[12]+(T[12]-b[12])*_+P[12],C[13]=b[13]+(T[13]-b[13])*_+P[13],C[14]=b[14]+(T[14]-b[14])*_+P[14]}else u.g.matrix.multiplyMatrices(p,u.m);for(let T of u.nodes){if(!T)continue;let b=T.userData.flags;if(b.spin&&d&&(T.matrix.copy(T.userData.base).multiply(p.makeRotationZ(-b.spin*(this.ang+m.pos[2]))),o=!0),b.panel){let _=T.userData.want||0;T.userData.a!==_&&(T.userData.a=this.calm||Math.abs(_-T.userData.a)<.004?_:T.userData.a+(_-T.userData.a)*(1-Math.exp(-e*5)),o=c=!0);let C=this.panelOff(b,S,T.userData.a);T.matrix.copy(T.userData.base),T.matrix.elements[12]+=C[0],T.matrix.elements[13]+=C[1],T.matrix.elements[14]+=C[2],b.panel==="glass"&&(T.visible=!(T.userData.a>.97&&!S)&&!(this.mode.xray||this.mode.airflow)||S>.02)}}u.g.matrixWorldNeedsUpdate=!0}this.wire&&(this.wire.visible=this.mode.cables&&!this.mode.inspect&&this.ex<.03);for(let u of this.loops||[])u.visible=this.ex<.03&&(this.mode.inspect?u.userData.group===this.mode.inspect:!this.hidden.has(u.userData.group));this.fl&&(this.fU.uT.value+=this.calm?0:e*(.35+this.build.speed*.011),this.fl.visible=!this.mode.inspect&&this.ex<.05,this.calm||(o=!0)),this.G.uIn.value=this.mode.inspect?0:1-nn(this.ex*3,0,1),this.S.floor.material.uniforms.uH.value=1-this.ex*.35,(this.mode.xray||this.mode.airflow)&&(this.G.uIn.value*=.35);let f=this.S.cam,g=s.d*s.k;f.position.set(s.t.x+Math.cos(s.az)*Math.cos(s.el)*g,this.mode.inspect?s.t.y+Math.sin(s.el)*g:Math.max(.012,s.t.y+Math.sin(s.el)*g),s.t.z+Math.sin(s.az)*Math.cos(s.el)*g),f.up.set(0,1,0),f.lookAt(s.t),f.near=Math.max(.01,g*.08),f.far=g+3,o&&f.clearViewOffset(),f.updateProjectionMatrix(),f.updateMatrixWorld(),this.moving=o,o?(this.S.n=0,this.S.draw(!1,c),this.S.n=0,this.adapt(n)):this.S.draw(!0,!1),(o||this.S.n<3)&&this.place();let x=this.phone?14:32;this.shown||(this.shown=!0,this.o.onReady&&this.o.onReady()),o||this.S.n<x?this.raf=requestAnimationFrame(u=>this.tick(u)):this.o.onIdle&&this.o.onIdle()}adapt(t){if(!(t>200||this.o.fixed)){if(this.fr=this.fr||[],this.fr.push(t),this.ema=(this.ema||16)*.92+t*.08,this.cnt=(this.cnt||0)+1,this.cnt>40){let e=this.scale||1;this.ema>(this.phone?27:20.5)&&e>.55?(this.scale=Math.max(.5,e*.82),this.cnt=0,this.resize(!0)):this.ema>24&&this.phone&&(this.S.noAO=this.scale<.6)}this.fr.length>600&&this.fr.shift()}}place(){let t=this.lay,e=this.o.labels&&this.shown!==!1,n=this.mode.explode>.4&&!this.mode.inspect&&this.w>640,s=this.w,r=this.h,o=this.pv||(this.pv=new G),a=this.pb||(this.pb=new Qe),l=[];for(let f of Li){let g=this.tags[f],x=e&&(n||this.sel===f)&&!this.mode.inspect&&!this.hidden.has(f),u=null;if(x){for(let v of this.inst.values())if(v.it.group===f&&v.g.visible){if(f==="case"&&n){x=!1;break}u=u||v}}if(!x||!u){g.hidden||(g.hidden=!0);continue}a.makeEmpty();for(let v of f==="fans"?[u]:this.inst.values())if(v.it.group===f&&!(v.it.id.startsWith("rad")||v.it.id.startsWith("rfan"))){for(let y of v.nodes)if(y)for(let T of y.children)T.isMesh&&T.geometry.boundingBox&&(o.copy(T.geometry.boundingBox.min).add(T.geometry.boundingBox.max).multiplyScalar(.5).applyMatrix4(T.matrixWorld),a.expandByPoint(o))}if(a.getCenter(o),o.project(this.S.cam),o.z>1){g.hidden=!0;continue}g.hidden=!1;let m=(o.x*.5+.5)*s,S=(.5-o.y*.5)*r;l.push({b:g,g:f,x:m,y:S,w:g.offsetWidth,s:m<s/2?-1:1})}let c=this.svg,h=0,p=1e9,d=-1e9;if(n){let f={cooler:1,ram:1,ssd:1,gpu:1,psu:1},g=this.edge();p=g[0],d=g[1];for(let x of l)x.s=f[x.g]?-1:1}for(let f of[-1,1]){let g=l.filter(m=>m.s===f).sort((m,S)=>m.y-S.y),x=4,u=g.map(m=>{let S=nn(m.y-22-(n?0:30),x,r-48);return x=S+40,S});for(let m=g.length-1,S=r-46;m>=0;m--)u[m]=Math.min(u[m],S),S=u[m]-40;g.forEach((m,S)=>{let v=nn(s*.05,18,60),y=n?f<0?p-v-m.w:d+v:f<0?m.x-v-m.w:m.x+v;y=nn(y,4,s-m.w-4);let T=u[S];m.b.style.transform=`translate(${y.toFixed(1)}px,${T.toFixed(1)}px)`;let b=f<0?y+m.w:y,_=c.children[h];_||(_=document.createElementNS(c.namespaceURI,"g"),_.append(document.createElementNS(c.namespaceURI,"line"),document.createElementNS(c.namespaceURI,"circle")),c.append(_));let[C,P]=_.children;C.setAttribute("x1",b),C.setAttribute("y1",T+22),C.setAttribute("x2",m.x),C.setAttribute("y2",m.y),P.setAttribute("cx",m.x),P.setAttribute("cy",m.y),P.setAttribute("r",3),_.style.display="",h++})}for(;h<c.children.length;h++)c.children[h].style.display="none"}edge(){let t=this.pv,e=this.bounds(!1),n=1e9,s=-1e9;for(let r of[e.min.x,e.max.x])for(let o of[e.min.y,e.max.y])for(let a of[e.min.z,e.max.z]){t.set(r/1e3,a/1e3+.0134,-o/1e3).project(this.S.cam);let l=(t.x*.5+.5)*this.w;n=Math.min(n,l),s=Math.max(s,l)}return[n+(s-n)*.06,s-(s-n)*.06]}setTheme(t){this.theme=t,this.setPoster(),this.S&&(this.S.setTheme(t),this.look(),this.dirty())}setBuild(t={},e){let n={...t};for(let a of["gpu","cooler","case"])n[a]!==void 0&&ju[a][n[a]]&&(n[a]=ju[a][n[a]]);n.cooler==="stock"&&(n.cooler=(n.socket||this.build.socket)==="am5"?"stock_amd":"stock_intel"),n.ram!==void 0&&(n.ramCount=+n.ram,delete n.ram),n.case==="mini"&&t.case==="matx"&&!n.form&&(n.form="matx"),t.case==="atx"&&!n.form&&(n.form="atx");let s=Object.keys(n),r=rr({...this.build,...n},e||(s.length===1?s[0]:""));this.build=r.build,this.describe(),r.notes.length&&this.status(r.notes.map(a=>a.text).join(" "));let o=this.S&&this.pl?this.apply(!1).then(()=>r):Promise.resolve(r);return o.catch(()=>this.status("A part could not be loaded. Check the connection and try again.")),r.done=o,this.o.onChange&&this.o.onChange(r),r}getBuild(){return{...this.build}}check(t,e){return rr({...this.build,...t},e||Object.keys(t)[0])}setExploded(t){this.mode.explode=t===!0?1:t?nn(+t,0,1):0,t&&(this.mode.inspect=null),this.S&&this.pl&&(this.view(this.mode.explode?"exploded":this.o.home),this.state(),this.fit(),this.kick())}setMode(t){let e=this.mode,n=e.explode;Object.assign(e,{open:t==="open",xray:t==="xray",airflow:t==="airflow",explode:t==="exploded"?1:0,inspect:null}),this.S&&this.pl&&(n!==e.explode&&this.view(e.explode?"exploded":this.o.home),this.flow(),this.state(),this.fit(),this.dirty(!0))}inspect(t){this.mode.inspect=t&&Li.includes(t)?t:null,t?(this.mode.explode=0,this.goal.k=1,this.view(t==="board"||t==="cpu"?"board":t==="gpu"?"card":"hero")):this.view(this.o.home),this.S&&this.pl&&(this.state(),this.fit(),this.dirty(!0)),this.o.onInspect&&this.o.onInspect(this.mode.inspect)}hide(t,e=!0){e?this.hidden.add(t):this.hidden.delete(t),this.S&&this.pl&&(this.covers(),this.state(),this.dirty(!0))}setCables(t){this.mode.cables=!!t,this.state(),this.dirty(!0)}setSpin(t){this.mode.spin=!!t,this.kick()}getAirflow(){return ac(this.build,xa(this.build))}pause(){this.paused=!0,cancelAnimationFrame(this.raf),this.raf=0}resume(){this.paused=!1,this.kick()}frames(){let t=(this.fr||[]).slice(5).sort((e,n)=>e-n);return t.length?{n:t.length,median:1e3/t[t.length>>1],low:1e3/t[Math.floor(t.length*.95)],scale:this.scale||1,...this.S.stats}:null}destroy(){this.alive=!1,this.pause(),this.io&&this.io.disconnect(),this.ro&&this.ro.disconnect(),this.onv&&document.removeEventListener("visibilitychange",this.onv);for(let t of this.geo.values()){t.tex&&t.tex.dispose();for(let e of t.n)if(e)for(let n in e.geo)e.geo[n].dispose()}this.geo.clear(),this.json.clear(),this.wire&&this.wire.geometry.dispose();for(let t of this.loops||[])t.geometry.dispose();if(this.fl&&this.fl.traverse(t=>t.geometry&&t.geometry.dispose()),this.S){for(let t in this.sets)for(let e of["op","perf","pcb"])this.sets[t][e].dispose();this.glM.dispose(),this.ghM.dispose(),this.S.destroy()}this.root&&this.root.replaceChildren(),this.inst.clear(),this.S=null}};function C_(i,t){return new ya(typeof i=="string"?document.querySelector(i):i,t)}return cd(R_);})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
