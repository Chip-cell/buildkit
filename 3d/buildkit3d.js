var BuildKit3D=(()=>{var Ta=Object.defineProperty;var ld=Object.getOwnPropertyDescriptor;var cd=Object.getOwnPropertyNames;var hd=Object.prototype.hasOwnProperty;var ud=(i,t)=>{for(var e in t)Ta(i,e,{get:t[e],enumerable:!0})},dd=(i,t,e,n)=>{if(t&&typeof t=="object"||typeof t=="function")for(let s of cd(t))!hd.call(i,s)&&s!==e&&Ta(i,s,{get:()=>t[s],enumerable:!(n=ld(t,s))||n.enumerable});return i};var fd=i=>dd(Ta({},"__esModule",{value:!0}),i);var N_={};ud(N_,{DEFAULT:()=>xa,NAMES:()=>Fi,PARTS:()=>ee,SIDES:()=>An,VIEWS:()=>Sa,Viewer:()=>ba,boardOf:()=>Jn,caseOf:()=>jt,fanOptions:()=>$u,fanWords:()=>ac,gpuRoom:()=>_a,isHigh:()=>va,mount:()=>D_,place:()=>Ma,radiators:()=>Ui,resolve:()=>ar,slotsUsed:()=>ya});var th=0,ll=1,eh=2;var Ri=1,nh=2,hs=3,Nn=0,ke=1,He=2,Pi=0,ci=1,cl=2,hl=3,ul=4,ih=5;var Ii=100,sh=101,rh=102,oh=103,ah=104,lh=200,ch=201,hh=202,uh=203,dl=204,fl=205,dh=206,fh=207,ph=208,mh=209,gh=210,_h=211,xh=212,vh=213,yh=214,Gr=0,Vr=1,Hr=2,ji=3,Wr=4,Xr=5,qr=6,Yr=7,pl=0,Mh=1,Sh=2,un=0,ml=1,gl=2,_l=3,xl=4,vl=5,yl=6,Ml=7;var Sl=300,Yn=301,hi=302,qs=303,Ys=304,$r=1e3,Rn=1001,Zr=1002,Qt=1003,yo=1004;var bl=1005;var ge=1006,bh=1007;var $n=1008;var Ne=1009,wl=1010,Al=1011,us=1012,Mo=1013,en=1014,dn=1015,We=1016,So=1017,bo=1018,Li=1020,Tl=35902,El=35899,Cl=1021,Rl=1022,Sn=1023,In=1026,Un=1027,Pl=1028,wo=1029,ui=1030,Ao=1031;var To=1033,$s=33776,Zs=33777,Js=33778,Ks=33779,Eo=35840,Co=35841,Ro=35842,Po=35843,Io=36196,Lo=37492,Do=37496,No=37488,Uo=37489,js=37490,Fo=37491,Oo=37808,Bo=37809,zo=37810,ko=37811,Go=37812,Vo=37813,Ho=37814,Wo=37815,Xo=37816,qo=37817,Yo=37818,$o=37819,Zo=37820,Jo=37821,Ko=36492,jo=36494,Qo=36495,ta=36283,ea=36284,Qs=36285,na=36286;var ws=2300,Jr=2301,zr=2302,Ka=2303,ja=2400,Qa=2401,tl=2402;var wh=3200;var ia=0,Ah=1,bn="",Je="srgb",Ai="srgb-linear",As="linear",Kt="srgb";var kr=7680;var Th=519,Eh=512,Ch=513,Rh=514,Il=515,Ph=516,Ih=517,Ll=518,Dl=519,Lh=35044;var Nl="300 es",cn=2e3,Qi=2001;function pd(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var md={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(md.Float16Array=Float16Array);function gd(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Ts(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Dh(){let i=Ts("canvas");return i.style.display="block",i}var bc={},ts=null;function Ul(...i){let t="THREE."+i.shift();ts?ts("log",t,...i):console.log(t,...i)}function Nh(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Nt(...i){i=Nh(i);let t="THREE."+i.shift();if(ts)ts("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Rt(...i){i=Nh(i);let t="THREE."+i.shift();if(ts)ts("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Pn(...i){let t=i.join(" ");t in bc||(bc[t]=!0,Nt(...i))}function Uh(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Fh={[Gr]:Gr,[Hr]:qr,[Wr]:Wr,[ji]:Xr,[Vr]:Vr,[qr]:Hr,[Yr]:Yr,[Xr]:ji},Ln=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},Le=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Ea=Math.PI/180,Kr=180/Math.PI;function tr(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Le[i&255]+Le[i>>8&255]+Le[i>>16&255]+Le[i>>24&255]+"-"+Le[t&255]+Le[t>>8&255]+"-"+Le[t>>16&15|64]+Le[t>>24&255]+"-"+Le[e&63|128]+Le[e>>8&255]+"-"+Le[e>>16&255]+Le[e>>24&255]+Le[n&255]+Le[n>>8&255]+Le[n>>16&255]+Le[n>>24&255]).toLowerCase()}function Yt(i,t,e){return Math.max(t,Math.min(e,i))}function _d(i,t){return(i%t+t)%t}function Ca(i,t,e){return(1-e)*i+e*t}function sa(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Fl(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function xd(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Fl(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function vd(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Fl(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var Gl=class Gl{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Yt(this.x,t.x,e.x),this.y=Yt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Yt(this.x,t,e),this.y=Yt(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Yt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Yt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Gl.prototype.isVector2=!0;var Bt=Gl,Dn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],g=n[s+3],d=r[o+0],m=r[o+1],_=r[o+2],x=r[o+3];if(g!==x||l!==d||c!==m||h!==_){let f=l*d+c*m+h*_+g*x;f<0&&(d=-d,m=-m,_=-_,x=-x,f=-f);let p=1-a;if(f<.9995){let y=Math.acos(f),T=Math.sin(y);p=Math.sin(p*y)/T,a=Math.sin(a*y)/T,l=l*p+d*a,c=c*p+m*a,h=h*p+_*a,g=g*p+x*a}else{l=l*p+d*a,c=c*p+m*a,h=h*p+_*a,g=g*p+x*a;let y=1/Math.sqrt(l*l+c*c+h*h+g*g);l*=y,c*=y,h*=y,g*=y}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=g}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],g=r[o],d=r[o+1],m=r[o+2],_=r[o+3];return t[e]=a*_+h*g+l*m-c*d,t[e+1]=l*_+h*d+c*g-a*m,t[e+2]=c*_+h*m+a*d-l*g,t[e+3]=h*_-a*g-l*d-c*m,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),g=a(r/2),d=l(n/2),m=l(s/2),_=l(r/2);switch(o){case"XYZ":this._x=d*h*g+c*m*_,this._y=c*m*g-d*h*_,this._z=c*h*_+d*m*g,this._w=c*h*g-d*m*_;break;case"YXZ":this._x=d*h*g+c*m*_,this._y=c*m*g-d*h*_,this._z=c*h*_-d*m*g,this._w=c*h*g+d*m*_;break;case"ZXY":this._x=d*h*g-c*m*_,this._y=c*m*g+d*h*_,this._z=c*h*_+d*m*g,this._w=c*h*g-d*m*_;break;case"ZYX":this._x=d*h*g-c*m*_,this._y=c*m*g+d*h*_,this._z=c*h*_-d*m*g,this._w=c*h*g+d*m*_;break;case"YZX":this._x=d*h*g+c*m*_,this._y=c*m*g+d*h*_,this._z=c*h*_-d*m*g,this._w=c*h*g-d*m*_;break;case"XZY":this._x=d*h*g-c*m*_,this._y=c*m*g-d*h*_,this._z=c*h*_+d*m*g,this._w=c*h*g+d*m*_;break;default:Nt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],g=e[10],d=n+a+g;if(d>0){let m=.5/Math.sqrt(d+1);this._w=.25/m,this._x=(h-l)*m,this._y=(r-c)*m,this._z=(o-s)*m}else if(n>a&&n>g){let m=2*Math.sqrt(1+n-a-g);this._w=(h-l)/m,this._x=.25*m,this._y=(s+o)/m,this._z=(r+c)/m}else if(a>g){let m=2*Math.sqrt(1+a-n-g);this._w=(r-c)/m,this._x=(s+o)/m,this._y=.25*m,this._z=(l+h)/m}else{let m=2*Math.sqrt(1+g-n-a);this._w=(o-s)/m,this._x=(r+c)/m,this._y=(l+h)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Yt(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-e;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Vl=class Vl{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(wc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(wc.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),h=2*(a*e-r*s),g=2*(r*n-o*e);return this.x=e+l*c+o*g-a*h,this.y=n+l*h+a*c-r*g,this.z=s+l*g+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Yt(this.x,t.x,e.x),this.y=Yt(this.y,t.y,e.y),this.z=Yt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Yt(this.x,t,e),this.y=Yt(this.y,t,e),this.z=Yt(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Yt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Ra.copy(this).projectOnVector(t),this.sub(Ra)}reflect(t){return this.sub(Ra.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Yt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Vl.prototype.isVector3=!0;var V=Vl,Ra=new V,wc=new Dn,Hl=class Hl{constructor(t,e,n,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],g=n[7],d=n[2],m=n[5],_=n[8],x=s[0],f=s[3],p=s[6],y=s[1],T=s[4],M=s[7],R=s[2],w=s[5],u=s[8];return r[0]=o*x+a*y+l*R,r[3]=o*f+a*T+l*w,r[6]=o*p+a*M+l*u,r[1]=c*x+h*y+g*R,r[4]=c*f+h*T+g*w,r[7]=c*p+h*M+g*u,r[2]=d*x+m*y+_*R,r[5]=d*f+m*T+_*w,r[8]=d*p+m*M+_*u,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],g=h*o-a*c,d=a*l-h*r,m=c*r-o*l,_=e*g+n*d+s*m;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/_;return t[0]=g*x,t[1]=(s*c-h*n)*x,t[2]=(a*n-s*o)*x,t[3]=d*x,t[4]=(h*e-s*l)*x,t[5]=(s*r-a*e)*x,t[6]=m*x,t[7]=(n*l-c*e)*x,t[8]=(o*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return Pn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Pa.makeScale(t,e)),this}rotate(t){return Pn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Pa.makeRotation(-t)),this}translate(t,e){return Pn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Pa.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Hl.prototype.isMatrix3=!0;var Ut=Hl,Pa=new Ut,Ac=new Ut().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Tc=new Ut().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function yd(){let i={enabled:!0,workingColorSpace:Ai,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Kt&&(s.r=Xn(s.r),s.g=Xn(s.g),s.b=Xn(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Kt&&(s.r=Ki(s.r),s.g=Ki(s.g),s.b=Ki(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===bn?As:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Ai]:{primaries:t,whitePoint:n,transfer:As,toXYZ:Ac,fromXYZ:Tc,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Je},outputColorSpaceConfig:{drawingBufferColorSpace:Je}},[Je]:{primaries:t,whitePoint:n,transfer:Kt,toXYZ:Ac,fromXYZ:Tc,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Je}}}),i}var qt=yd();function Xn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ki(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Bi,jr=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Bi===void 0&&(Bi=Ts("canvas")),Bi.width=t.width,Bi.height=t.height;let s=Bi.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Bi}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Ts("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Xn(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Xn(e[n]/255)*255):e[n]=Xn(e[n]);return{data:e,width:t.width,height:t.height}}else return Nt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Md=0,es=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Md++}),this.uuid=tr(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Ia(s[o].image)):r.push(Ia(s[o]))}else r=Ia(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Ia(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?jr.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Nt("Texture: Unable to serialize Texture."),{})}var Sd=0,La=new V,ze=class i extends Ln{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Rn,s=Rn,r=ge,o=$n,a=Sn,l=Ne,c=i.DEFAULT_ANISOTROPY,h=bn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Sd++}),this.uuid=tr(),this.name="",this.source=new es(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Bt(0,0),this.repeat=new Bt(1,1),this.center=new Bt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ut,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(La).x}get height(){return this.source.getSize(La).y}get depth(){return this.source.getSize(La).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Nt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Nt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Sl)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case $r:t.x=t.x-Math.floor(t.x);break;case Rn:t.x=t.x<0?0:1;break;case Zr:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case $r:t.y=t.y-Math.floor(t.y);break;case Rn:t.y=t.y<0?0:1;break;case Zr:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};ze.DEFAULT_IMAGE=null;ze.DEFAULT_MAPPING=Sl;ze.DEFAULT_ANISOTROPY=1;var Wl=class Wl{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=Yt(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],g=l[8],d=l[1],m=l[5],_=l[9],x=l[2],f=l[6],p=l[10];if(Math.abs(h-d)<.01&&Math.abs(g-x)<.01&&Math.abs(_-f)<.01){if(Math.abs(h+d)<.1&&Math.abs(g+x)<.1&&Math.abs(_+f)<.1&&Math.abs(c+m+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let T=(c+1)/2,M=(m+1)/2,R=(p+1)/2,w=(h+d)/4,u=(g+x)/4,S=(_+f)/4;return T>M&&T>R?T<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(T),s=w/n,r=u/n):M>R?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=w/s,r=S/s):R<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(R),n=u/r,s=S/r),this.set(n,s,r,e),this}let y=Math.sqrt((f-_)*(f-_)+(g-x)*(g-x)+(d-h)*(d-h));return Math.abs(y)<.001&&(y=1),this.x=(f-_)/y,this.y=(g-x)/y,this.z=(d-h)/y,this.w=Math.acos((c+m+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Yt(this.x,t.x,e.x),this.y=Yt(this.y,t.y,e.y),this.z=Yt(this.z,t.z,e.z),this.w=Yt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Yt(this.x,t,e),this.y=Yt(this.y,t,e),this.z=Yt(this.z,t,e),this.w=Yt(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Yt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Wl.prototype.isVector4=!0;var te=Wl,Qr=class extends Ln{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ge,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new te(0,0,t,e),this.scissorTest=!1,this.viewport=new te(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new ze({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:ge,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],l=a.images?a.images[0]:a.image;l.width=t,l.height=e,l.depth=n,a.isData3DTexture!==!0&&(a.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new es(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ee=class extends Qr{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Es=class extends ze{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Qt,this.minFilter=Qt,this.wrapR=Rn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var to=class extends ze{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Qt,this.minFilter=Qt,this.wrapR=Rn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var vo=class vo{constructor(t,e,n,s,r,o,a,l,c,h,g,d,m,_,x,f){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,h,g,d,m,_,x,f)}set(t,e,n,s,r,o,a,l,c,h,g,d,m,_,x,f){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=h,p[10]=g,p[14]=d,p[3]=m,p[7]=_,p[11]=x,p[15]=f,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new vo().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/zi.setFromMatrixColumn(t,0).length(),r=1/zi.setFromMatrixColumn(t,1).length(),o=1/zi.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),g=Math.sin(r);if(t.order==="XYZ"){let d=o*h,m=o*g,_=a*h,x=a*g;e[0]=l*h,e[4]=-l*g,e[8]=c,e[1]=m+_*c,e[5]=d-x*c,e[9]=-a*l,e[2]=x-d*c,e[6]=_+m*c,e[10]=o*l}else if(t.order==="YXZ"){let d=l*h,m=l*g,_=c*h,x=c*g;e[0]=d+x*a,e[4]=_*a-m,e[8]=o*c,e[1]=o*g,e[5]=o*h,e[9]=-a,e[2]=m*a-_,e[6]=x+d*a,e[10]=o*l}else if(t.order==="ZXY"){let d=l*h,m=l*g,_=c*h,x=c*g;e[0]=d-x*a,e[4]=-o*g,e[8]=_+m*a,e[1]=m+_*a,e[5]=o*h,e[9]=x-d*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let d=o*h,m=o*g,_=a*h,x=a*g;e[0]=l*h,e[4]=_*c-m,e[8]=d*c+x,e[1]=l*g,e[5]=x*c+d,e[9]=m*c-_,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let d=o*l,m=o*c,_=a*l,x=a*c;e[0]=l*h,e[4]=x-d*g,e[8]=_*g+m,e[1]=g,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=m*g+_,e[10]=d-x*g}else if(t.order==="XZY"){let d=o*l,m=o*c,_=a*l,x=a*c;e[0]=l*h,e[4]=-g,e[8]=c*h,e[1]=d*g+x,e[5]=o*h,e[9]=m*g-_,e[2]=_*g-m,e[6]=a*h,e[10]=x*g+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(bd,t,wd)}lookAt(t,e,n){let s=this.elements;return $e.subVectors(t,e),$e.lengthSq()===0&&($e.z=1),$e.normalize(),ti.crossVectors(n,$e),ti.lengthSq()===0&&(Math.abs(n.z)===1?$e.x+=1e-4:$e.z+=1e-4,$e.normalize(),ti.crossVectors(n,$e)),ti.normalize(),dr.crossVectors($e,ti),s[0]=ti.x,s[4]=dr.x,s[8]=$e.x,s[1]=ti.y,s[5]=dr.y,s[9]=$e.y,s[2]=ti.z,s[6]=dr.z,s[10]=$e.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],g=n[5],d=n[9],m=n[13],_=n[2],x=n[6],f=n[10],p=n[14],y=n[3],T=n[7],M=n[11],R=n[15],w=s[0],u=s[4],S=s[8],P=s[12],C=s[1],v=s[5],I=s[9],A=s[13],D=s[2],U=s[6],F=s[10],B=s[14],z=s[3],H=s[7],G=s[11],Z=s[15];return r[0]=o*w+a*C+l*D+c*z,r[4]=o*u+a*v+l*U+c*H,r[8]=o*S+a*I+l*F+c*G,r[12]=o*P+a*A+l*B+c*Z,r[1]=h*w+g*C+d*D+m*z,r[5]=h*u+g*v+d*U+m*H,r[9]=h*S+g*I+d*F+m*G,r[13]=h*P+g*A+d*B+m*Z,r[2]=_*w+x*C+f*D+p*z,r[6]=_*u+x*v+f*U+p*H,r[10]=_*S+x*I+f*F+p*G,r[14]=_*P+x*A+f*B+p*Z,r[3]=y*w+T*C+M*D+R*z,r[7]=y*u+T*v+M*U+R*H,r[11]=y*S+T*I+M*F+R*G,r[15]=y*P+T*A+M*B+R*Z,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],g=t[6],d=t[10],m=t[14],_=t[3],x=t[7],f=t[11],p=t[15],y=l*m-c*d,T=a*m-c*g,M=a*d-l*g,R=o*m-c*h,w=o*d-l*h,u=o*g-a*h;return e*(x*y-f*T+p*M)-n*(_*y-f*R+p*w)+s*(_*T-x*R+p*u)-r*(_*M-x*w+f*u)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],o=t[5],a=t[9],l=t[2],c=t[6],h=t[10];return e*(o*h-a*c)-n*(r*h-a*l)+s*(r*c-o*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],g=t[9],d=t[10],m=t[11],_=t[12],x=t[13],f=t[14],p=t[15],y=e*a-n*o,T=e*l-s*o,M=e*c-r*o,R=n*l-s*a,w=n*c-r*a,u=s*c-r*l,S=h*x-g*_,P=h*f-d*_,C=h*p-m*_,v=g*f-d*x,I=g*p-m*x,A=d*p-m*f,D=y*A-T*I+M*v+R*C-w*P+u*S;if(D===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let U=1/D;return t[0]=(a*A-l*I+c*v)*U,t[1]=(s*I-n*A-r*v)*U,t[2]=(x*u-f*w+p*R)*U,t[3]=(d*w-g*u-m*R)*U,t[4]=(l*C-o*A-c*P)*U,t[5]=(e*A-s*C+r*P)*U,t[6]=(f*M-_*u-p*T)*U,t[7]=(h*u-d*M+m*T)*U,t[8]=(o*I-a*C+c*S)*U,t[9]=(n*C-e*I-r*S)*U,t[10]=(_*w-x*M+p*y)*U,t[11]=(g*M-h*w-m*y)*U,t[12]=(a*P-o*v-l*S)*U,t[13]=(e*v-n*P+s*S)*U,t[14]=(x*T-_*R-f*y)*U,t[15]=(h*R-g*T+d*y)*U,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,g=a+a,d=r*c,m=r*h,_=r*g,x=o*h,f=o*g,p=a*g,y=l*c,T=l*h,M=l*g,R=n.x,w=n.y,u=n.z;return s[0]=(1-(x+p))*R,s[1]=(m+M)*R,s[2]=(_-T)*R,s[3]=0,s[4]=(m-M)*w,s[5]=(1-(d+p))*w,s[6]=(f+y)*w,s[7]=0,s[8]=(_+T)*u,s[9]=(f-y)*u,s[10]=(1-(d+x))*u,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let o=zi.set(s[0],s[1],s[2]).length(),a=zi.set(s[4],s[5],s[6]).length(),l=zi.set(s[8],s[9],s[10]).length();r<0&&(o=-o),gn.copy(this);let c=1/o,h=1/a,g=1/l;return gn.elements[0]*=c,gn.elements[1]*=c,gn.elements[2]*=c,gn.elements[4]*=h,gn.elements[5]*=h,gn.elements[6]*=h,gn.elements[8]*=g,gn.elements[9]*=g,gn.elements[10]*=g,e.setFromRotationMatrix(gn),n.x=o,n.y=a,n.z=l,this}makePerspective(t,e,n,s,r,o,a=cn,l=!1){let c=this.elements,h=2*r/(e-t),g=2*r/(n-s),d=(e+t)/(e-t),m=(n+s)/(n-s),_,x;if(l)_=r/(o-r),x=o*r/(o-r);else if(a===cn)_=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===Qi)_=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=g,c[9]=m,c[13]=0,c[2]=0,c[6]=0,c[10]=_,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=cn,l=!1){let c=this.elements,h=2/(e-t),g=2/(n-s),d=-(e+t)/(e-t),m=-(n+s)/(n-s),_,x;if(l)_=1/(o-r),x=o/(o-r);else if(a===cn)_=-2/(o-r),x=-(o+r)/(o-r);else if(a===Qi)_=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=g,c[9]=0,c[13]=m,c[2]=0,c[6]=0,c[10]=_,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};vo.prototype.isMatrix4=!0;var Ht=vo,zi=new V,gn=new Ht,bd=new V(0,0,0),wd=new V(1,1,1),ti=new V,dr=new V,$e=new V,Ec=new Ht,Cc=new Dn,je=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],g=s[2],d=s[6],m=s[10];switch(e){case"XYZ":this._y=Math.asin(Yt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,m),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Yt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,m),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-g,r),this._z=0);break;case"ZXY":this._x=Math.asin(Yt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-g,m),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Yt(g,-1,1)),Math.abs(g)<.9999999?(this._x=Math.atan2(d,m),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Yt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-g,r)):(this._x=0,this._y=Math.atan2(a,m));break;case"XZY":this._z=Math.asin(-Yt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,m),this._y=0);break;default:Nt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Ec.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Ec,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Cc.setFromEuler(this),this.setFromQuaternion(Cc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};je.DEFAULT_ORDER="XYZ";var ns=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Ad=0,Rc=new V,ki=new Dn,kn=new Ht,fr=new V,vs=new V,Td=new V,Ed=new Dn,Pc=new V(1,0,0),Ic=new V(0,1,0),Lc=new V(0,0,1),Dc={type:"added"},Cd={type:"removed"},Gi={type:"childadded",child:null},Da={type:"childremoved",child:null},Na=!0,Ua=!0,Ge=class i extends Ln{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ad++}),this.uuid=tr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new V,e=new je,n=new Dn,s=new V(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ht},normalMatrix:{value:new Ut}}),this.matrix=new Ht,this.matrixWorld=new Ht,this.matrixAutoUpdate=Na,this.matrixWorldAutoUpdate=Ua,this.matrixWorldNeedsUpdate=!1,this.layers=new ns,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ki.setFromAxisAngle(t,e),this.quaternion.multiply(ki),this}rotateOnWorldAxis(t,e){return ki.setFromAxisAngle(t,e),this.quaternion.premultiply(ki),this}rotateX(t){return this.rotateOnAxis(Pc,t)}rotateY(t){return this.rotateOnAxis(Ic,t)}rotateZ(t){return this.rotateOnAxis(Lc,t)}translateOnAxis(t,e){return Rc.copy(t).applyQuaternion(this.quaternion),this.position.add(Rc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Pc,t)}translateY(t){return this.translateOnAxis(Ic,t)}translateZ(t){return this.translateOnAxis(Lc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(kn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?fr.copy(t):fr.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),vs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?kn.lookAt(vs,fr,this.up):kn.lookAt(fr,vs,this.up),this.quaternion.setFromRotationMatrix(kn),s&&(kn.extractRotation(s.matrixWorld),ki.setFromRotationMatrix(kn),this.quaternion.premultiply(ki.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Rt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Dc),Gi.child=t,this.dispatchEvent(Gi),Gi.child=null):Rt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Cd),Da.child=t,this.dispatchEvent(Da),Da.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),kn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),kn.multiply(t.parent.matrixWorld)),t.applyMatrix4(kn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Dc),Gi.child=t,this.dispatchEvent(Gi),Gi.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(vs,t,Td),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(vs,Ed,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let g=l[c];r(t.shapes,g)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),g=o(t.shapes),d=o(t.skeletons),m=o(t.animations),_=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),g.length>0&&(n.shapes=g),d.length>0&&(n.skeletons=d),m.length>0&&(n.animations=m),_.length>0&&(n.nodes=_)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Pn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Na}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Pn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Na=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Pn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Ua}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Pn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Ua=t}};Ge.DEFAULT_UP=new V(0,1,0);var Ke=class extends Ge{constructor(){super(),this.isGroup=!0,this.type="Group"}},Rd={type:"move"},is=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ke,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ke,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new V,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new V),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ke,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new V,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new V,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let x of t.hand.values()){let f=e.getJointPose(x,n),p=this._getHandJoint(c,x);f!==null&&(p.matrix.fromArray(f.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=f.radius),p.visible=f!==null}let h=c.joints["index-finger-tip"],g=c.joints["thumb-tip"],d=h.position.distanceTo(g.position),m=.02,_=.005;c.inputState.pinching&&d>m+_?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=m-_&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Rd)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Ke;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Oh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},_n={h:0,s:0,l:0},yi={h:0,s:0,l:0};function Fa(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Ft=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Je){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,qt.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=qt.workingColorSpace){return this.r=t,this.g=e,this.b=n,qt.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=qt.workingColorSpace){if(t=_d(t,1),e=Yt(e,0,1),n=Yt(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Fa(o,r,t+1/3),this.g=Fa(o,r,t),this.b=Fa(o,r,t-1/3)}return qt.colorSpaceToWorking(this,s),this}setStyle(t,e=Je){function n(r){r!==void 0&&parseFloat(r)<1&&Nt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Nt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);Nt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Je){let n=Oh[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Nt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Xn(t.r),this.g=Xn(t.g),this.b=Xn(t.b),this}copyLinearToSRGB(t){return this.r=Ki(t.r),this.g=Ki(t.g),this.b=Ki(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Je){return qt.workingToColorSpace(De.copy(this),t),Math.round(Yt(De.r*255,0,255))*65536+Math.round(Yt(De.g*255,0,255))*256+Math.round(Yt(De.b*255,0,255))}getHexString(t=Je){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=qt.workingColorSpace){qt.workingToColorSpace(De.copy(this),e);let n=De.r,s=De.g,r=De.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let g=o-a;switch(c=h<=.5?g/(o+a):g/(2-o-a),o){case n:l=(s-r)/g+(s<r?6:0);break;case s:l=(r-n)/g+2;break;case r:l=(n-s)/g+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=qt.workingColorSpace){return qt.workingToColorSpace(De.copy(this),e),t.r=De.r,t.g=De.g,t.b=De.b,t}getStyle(t=Je){qt.workingToColorSpace(De.copy(this),t);let e=De.r,n=De.g,s=De.b;return t!==Je?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(_n),this.setHSL(_n.h+t,_n.s+e,_n.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(_n),t.getHSL(yi),_n.s===0&&(_n.h=yi.h),yi.s===0&&(yi.h=_n.h);let n=Ca(_n.h,yi.h,e),s=Ca(_n.s,yi.s,e),r=Ca(_n.l,yi.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},De=new Ft;Ft.NAMES=Oh;var Ti=class extends Ge{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new je,this.environmentIntensity=1,this.environmentRotation=new je,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},xn=new V,Gn=new V,Oa=new V,Vn=new V,Vi=new V,Hi=new V,Nc=new V,Ba=new V,za=new V,ka=new V,Ga=new te,Va=new te,Ha=new te,Cs=class i{constructor(t=new V,e=new V,n=new V){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),xn.subVectors(t,e),s.cross(xn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){xn.subVectors(s,e),Gn.subVectors(n,e),Oa.subVectors(t,e);let o=xn.dot(xn),a=xn.dot(Gn),l=xn.dot(Oa),c=Gn.dot(Gn),h=Gn.dot(Oa),g=o*c-a*a;if(g===0)return r.set(0,0,0),null;let d=1/g,m=(c*l-a*h)*d,_=(o*h-a*l)*d;return r.set(1-m-_,_,m)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Vn)===null?!1:Vn.x>=0&&Vn.y>=0&&Vn.x+Vn.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,Vn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Vn.x),l.addScaledVector(o,Vn.y),l.addScaledVector(a,Vn.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return Ga.setScalar(0),Va.setScalar(0),Ha.setScalar(0),Ga.fromBufferAttribute(t,e),Va.fromBufferAttribute(t,n),Ha.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Ga,r.x),o.addScaledVector(Va,r.y),o.addScaledVector(Ha,r.z),o}static isFrontFacing(t,e,n,s){return xn.subVectors(n,e),Gn.subVectors(t,e),xn.cross(Gn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return xn.subVectors(this.c,this.b),Gn.subVectors(this.a,this.b),xn.cross(Gn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;Vi.subVectors(s,n),Hi.subVectors(r,n),Ba.subVectors(t,n);let l=Vi.dot(Ba),c=Hi.dot(Ba);if(l<=0&&c<=0)return e.copy(n);za.subVectors(t,s);let h=Vi.dot(za),g=Hi.dot(za);if(h>=0&&g<=h)return e.copy(s);let d=l*g-h*c;if(d<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),e.copy(n).addScaledVector(Vi,o);ka.subVectors(t,r);let m=Vi.dot(ka),_=Hi.dot(ka);if(_>=0&&m<=_)return e.copy(r);let x=m*c-l*_;if(x<=0&&c>=0&&_<=0)return a=c/(c-_),e.copy(n).addScaledVector(Hi,a);let f=h*_-m*g;if(f<=0&&g-h>=0&&m-_>=0)return Nc.subVectors(r,s),a=(g-h)/(g-h+(m-_)),e.copy(s).addScaledVector(Nc,a);let p=1/(f+x+d);return o=x*p,a=d*p,e.copy(n).addScaledVector(Vi,o).addScaledVector(Hi,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Qe=class{constructor(t=new V(1/0,1/0,1/0),e=new V(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(vn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(vn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=vn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,vn):vn.fromBufferAttribute(r,o),vn.applyMatrix4(t.matrixWorld),this.expandByPoint(vn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),pr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),pr.copy(n.boundingBox)),pr.applyMatrix4(t.matrixWorld),this.union(pr)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,vn),vn.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(ys),mr.subVectors(this.max,ys),Wi.subVectors(t.a,ys),Xi.subVectors(t.b,ys),qi.subVectors(t.c,ys),!Wa(Pd,Wi,Xi,qi,mr)))return!1;ei.subVectors(Xi,Wi),ni.subVectors(qi,Xi),Mi.subVectors(Wi,qi);let e=[0,-ei.z,ei.y,0,-ni.z,ni.y,0,-Mi.z,Mi.y,ei.z,0,-ei.x,ni.z,0,-ni.x,Mi.z,0,-Mi.x,-ei.y,ei.x,0,-ni.y,ni.x,0,-Mi.y,Mi.x,0];return Wa(e,Wi,Xi,qi,mr)?(gr.crossVectors(ei,ni),e=[gr.x,gr.y,gr.z],Wa(e,Wi,Xi,qi,mr)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,vn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(vn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Hn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Hn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Hn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Hn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Hn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Hn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Hn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Hn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Hn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Hn=[new V,new V,new V,new V,new V,new V,new V,new V],vn=new V,pr=new Qe,Wi=new V,Xi=new V,qi=new V,ei=new V,ni=new V,Mi=new V,ys=new V,mr=new V,gr=new V,Si=new V,Pd=[1,0,0,0,1,0,0,0,1];function Wa(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Si.fromArray(i,r);let a=s.x*Math.abs(Si.x)+s.y*Math.abs(Si.y)+s.z*Math.abs(Si.z),l=t.dot(Si),c=e.dot(Si),h=n.dot(Si);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var Me=new V,_r=new Bt,Id=0,me=class extends Ln{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Id++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Lh,this.updateRanges=[],this.gpuType=dn,this.version=0,this._normalizationScale=t!==void 0?Fl(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)_r.fromBufferAttribute(this,e),_r.applyMatrix3(t),this.setXY(e,_r.x,_r.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Me.fromBufferAttribute(this,e),Me.applyMatrix3(t),this.setXYZ(e,Me.x,Me.y,Me.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Me.fromBufferAttribute(this,e),Me.applyMatrix4(t),this.setXYZ(e,Me.x,Me.y,Me.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Me.fromBufferAttribute(this,e),Me.applyNormalMatrix(t),this.setXYZ(e,Me.x,Me.y,Me.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Me.fromBufferAttribute(this,e),Me.transformDirection(t),this.setXYZ(e,Me.x,Me.y,Me.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):xd(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):vd(t,this.array)}};var Rs=class extends me{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Ps=class extends me{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var hn=class extends me{constructor(t,e,n){super(new Float32Array(t),e,n)}},Ld=new Qe,Ms=new V,Xa=new V,ss=class{constructor(t=new V,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Ld.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ms.subVectors(t,this.center);let e=Ms.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Ms,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Xa.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ms.copy(t.center).add(Xa)),this.expandByPoint(Ms.copy(t.center).sub(Xa))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Dd=0,ln=new Ht,qa=new Ge,Yi=new V,Ze=new Qe,Ss=new Qe,En=new V,xr=new V,vr=new V,Ve=class i extends Ln{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Dd++}),this.uuid=tr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(pd(t)?Ps:Rs)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Ut().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return ln.makeRotationFromQuaternion(t),this.applyMatrix4(ln),this}rotateX(t){return ln.makeRotationX(t),this.applyMatrix4(ln),this}rotateY(t){return ln.makeRotationY(t),this.applyMatrix4(ln),this}rotateZ(t){return ln.makeRotationZ(t),this.applyMatrix4(ln),this}translate(t,e,n){return ln.makeTranslation(t,e,n),this.applyMatrix4(ln),this}scale(t,e,n){return ln.makeScale(t,e,n),this.applyMatrix4(ln),this}lookAt(t){return qa.lookAt(t),qa.updateMatrix(),this.applyMatrix4(qa.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Yi).negate(),this.translate(Yi.x,Yi.y,Yi.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new hn(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Nt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Qe);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Rt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new V(-1/0,-1/0,-1/0),new V(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Ze.setFromBufferAttribute(r),this.morphTargetsRelative?(xr.addVectors(this.boundingBox.min,Ze.min),vr.addVectors(this.boundingBox.max,Ze.max),this.boundingBox.expandByPoint(xr),this.boundingBox.expandByPoint(vr)):(this.boundingBox.expandByPoint(Ze.min),this.boundingBox.expandByPoint(Ze.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Rt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ss);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Rt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new V,1/0);return}if(t){let n=this.boundingSphere.center;if(Ze.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Ss.setFromBufferAttribute(a),this.morphTargetsRelative?(xr.addVectors(Ze.min,Ss.min),vr.addVectors(Ze.max,Ss.max),Ze.expandByPoint(xr),Ze.expandByPoint(vr)):(Ze.expandByPoint(Ss.min),Ze.expandByPoint(Ss.max))}Ze.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)En.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(En));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)En.fromBufferAttribute(a,c),l&&(Yi.fromBufferAttribute(t,c),En.add(Yi)),s=Math.max(s,n.distanceToSquared(En))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Rt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Rt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new me(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let P=0;P<n.count;P++)a[P]=new V,l[P]=new V;let h=new V,g=new V,d=new V,m=new Bt,_=new Bt,x=new Bt,f=new V,p=new V;function y(P,C,v){c[P]=c[C]=c[v]=1,h.fromBufferAttribute(n,P),g.fromBufferAttribute(n,C),d.fromBufferAttribute(n,v),m.fromBufferAttribute(r,P),_.fromBufferAttribute(r,C),x.fromBufferAttribute(r,v),g.sub(h),d.sub(h),_.sub(m),x.sub(m);let I=1/(_.x*x.y-x.x*_.y);isFinite(I)&&(f.copy(g).multiplyScalar(x.y).addScaledVector(d,-_.y).multiplyScalar(I),p.copy(d).multiplyScalar(_.x).addScaledVector(g,-x.x).multiplyScalar(I),a[P].add(f),a[C].add(f),a[v].add(f),l[P].add(p),l[C].add(p),l[v].add(p))}let T=this.groups;T.length===0&&(T=[{start:0,count:t.count}]);for(let P=0,C=T.length;P<C;++P){let v=T[P],I=v.start,A=v.count;for(let D=I,U=Math.min(t.count,I+A);D<U;D+=3)y(t.getX(D+0),t.getX(D+1),t.getX(D+2))}let M=new V,R=new V,w=new V,u=new V;function S(P){w.fromBufferAttribute(s,P),u.copy(w);let C=a[P];M.copy(C),M.sub(w.multiplyScalar(w.dot(C))).normalize(),M.lengthSq()===0&&(Math.abs(u.x)<.9?M.set(1,0,0):M.set(0,1,0),M.crossVectors(u,M).normalize()),R.crossVectors(u,C);let I=R.dot(l[P])<0?-1:1;o.setXYZW(P,M.x,M.y,M.z,I)}for(let P=0,C=n.count;P<C;++P)c[P]&&S(P);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new me(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,m=n.count;d<m;d++)n.setXYZ(d,0,0,0);let s=new V,r=new V,o=new V,a=new V,l=new V,c=new V,h=new V,g=new V;if(t)for(let d=0,m=t.count;d<m;d+=3){let _=t.getX(d+0),x=t.getX(d+1),f=t.getX(d+2);s.fromBufferAttribute(e,_),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,f),h.subVectors(o,r),g.subVectors(s,r),h.cross(g),a.fromBufferAttribute(n,_),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,f),a.add(h),l.add(h),c.add(h),n.setXYZ(_,a.x,a.y,a.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(f,c.x,c.y,c.z)}else for(let d=0,m=e.count;d<m;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),h.subVectors(o,r),g.subVectors(s,r),h.cross(g),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)En.fromBufferAttribute(t,e),En.normalize(),t.setXYZ(e,En.x,En.y,En.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,g=a.normalized,d=new c.constructor(l.length*h),m=0,_=0;for(let x=0,f=l.length;x<f;x++){a.isInterleavedBufferAttribute?m=l[x]*a.data.stride+a.offset:m=l[x]*h;for(let p=0;p<h;p++)d[_++]=c[m++]}return new me(d,h,g)}if(this.index===null)return Nt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,g=c.length;h<g;h++){let d=c[h],m=t(d,n);l.push(m)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let g=0,d=c.length;g<d;g++){let m=c[g];h.push(m.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],g=r[c];for(let d=0,m=g.length;d<m;d++)h.push(g[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let g=o[c];this.addGroup(g.start,g.count,g.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Ya=new V,Nd=new V,Ud=new Ut,yn=class{constructor(t=new V(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Ya.subVectors(n,e).cross(Nd.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(Ya),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Ud.getNormalMatrix(t),s=this.coplanarPoint(Ya).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Fd=0,si=class extends Ln{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Fd++}),this.uuid=tr(),this.name="",this.type="Material",this.blending=ci,this.side=Nn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=dl,this.blendDst=fl,this.blendEquation=Ii,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ft(0,0,0),this.blendAlpha=0,this.depthFunc=ji,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Th,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=kr,this.stencilZFail=kr,this.stencilZPass=kr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Nt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Nt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Ft().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new yn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Bt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Bt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Wn=new V,$a=new V,yr=new V,Mr=new V,Is=class{constructor(t=new V,e=new V(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Wn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Wn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Wn.copy(this.origin).addScaledVector(this.direction,e),Wn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){$a.copy(t).add(e).multiplyScalar(.5),yr.copy(e).sub(t).normalize(),Mr.copy(this.origin).sub($a);let r=t.distanceTo(e)*.5,o=-this.direction.dot(yr),a=Mr.dot(this.direction),l=-Mr.dot(yr),c=Mr.lengthSq(),h=Math.abs(1-o*o),g,d,m,_;if(h>0)if(g=o*l-a,d=o*a-l,_=r*h,g>=0)if(d>=-_)if(d<=_){let x=1/h;g*=x,d*=x,m=g*(g+o*d+2*a)+d*(o*g+d+2*l)+c}else d=r,g=Math.max(0,-(o*d+a)),m=-g*g+d*(d+2*l)+c;else d=-r,g=Math.max(0,-(o*d+a)),m=-g*g+d*(d+2*l)+c;else d<=-_?(g=Math.max(0,-(-o*r+a)),d=g>0?-r:Math.min(Math.max(-r,-l),r),m=-g*g+d*(d+2*l)+c):d<=_?(g=0,d=Math.min(Math.max(-r,-l),r),m=d*(d+2*l)+c):(g=Math.max(0,-(o*r+a)),d=g>0?r:Math.min(Math.max(-r,-l),r),m=-g*g+d*(d+2*l)+c);else d=o>0?-r:r,g=Math.max(0,-(o*d+a)),m=-g*g+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,g),s&&s.copy($a).addScaledVector(yr,d),m}intersectSphere(t,e){if(t.radius<0)return null;Wn.subVectors(t.center,this.origin);let n=Wn.dot(this.direction),s=Wn.dot(Wn)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,g=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,o=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,o=(t.min.y-d.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),g>=0?(a=(t.min.z-d.z)*g,l=(t.max.z-d.z)*g):(a=(t.max.z-d.z)*g,l=(t.min.z-d.z)*g),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Wn)!==null}intersectTriangle(t,e,n,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,g=t.x-o.x,d=t.y-o.y,m=t.z-o.z,_=e.x-o.x,x=e.y-o.y,f=e.z-o.z,p=n.x-o.x,y=n.y-o.y,T=n.z-o.z,M=Math.abs(l),R=Math.abs(c),w=Math.abs(h),u,S,P,C,v,I,A,D,U,F,B,z;if(M>=R&&M>=w?(P=l,I=g,U=_,z=p,l>=0?(u=c,S=h,C=d,v=m,A=x,D=f,F=y,B=T):(u=h,S=c,C=m,v=d,A=f,D=x,F=T,B=y)):R>=w?(P=c,I=d,U=x,z=y,c>=0?(u=h,S=l,C=m,v=g,A=f,D=_,F=T,B=p):(u=l,S=h,C=g,v=m,A=_,D=f,F=p,B=T)):(P=h,I=m,U=f,z=T,h>=0?(u=l,S=c,C=g,v=d,A=_,D=x,F=p,B=y):(u=c,S=l,C=d,v=g,A=x,D=_,F=y,B=p)),P===0)return null;let H=u/P,G=S/P,Z=1/P,it=C-H*I,vt=v-G*I,q=A-H*U,st=D-G*U,ct=F-H*z,bt=B-G*z,rt=ct*st-bt*q,Et=it*bt-vt*ct,ue=q*vt-st*it;if(s){if(rt<0||Et<0||ue<0)return null}else if((rt<0||Et<0||ue<0)&&(rt>0||Et>0||ue>0))return null;let Ct=rt+Et+ue;if(Ct===0)return null;let Zt=Z*(rt*I+Et*U+ue*z);return(Ct>0?Zt<0:Zt>0)?null:this.at(Zt/Ct,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},rs=class extends si{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ft(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new je,this.combine=pl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Uc=new Ht,bi=new Is,Sr=new ss,Fc=new V,br=new V,wr=new V,Ar=new V,Oc=new V,Bc=new V,zc=new V,Tr=new Bt,Er=new Bt,Cr=new Bt,Za=new te,Rr=new te,kc=new V,Pr=new V,_e=class extends Ge{constructor(t=new Ve,e=new rs){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],o=s.morphAttributes[t],a=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(o&&l){Rr.setScalar(0);for(let c=0,h=o.length;c<h;c++){let g=l[c];g!==0&&(Za.fromBufferAttribute(o[c],e),a?Rr.addScaledVector(Za,g):Rr.addScaledVector(Za.sub(n),g))}n.add(Rr)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Sr.copy(n.boundingSphere),Sr.applyMatrix4(r),bi.copy(t.ray).recast(t.near),!(Sr.containsPoint(bi.origin)===!1&&(bi.intersectSphere(Sr,Fc)===null||bi.origin.distanceToSquared(Fc)>(t.far-t.near)**2))&&(Uc.copy(r).invert(),bi.copy(t.ray).applyMatrix4(Uc),!(n.boundingBox!==null&&bi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,bi)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,g=r.attributes.normal,d=r.groups,m=r.drawRange;if(a!==null)if(Array.isArray(o))for(let _=0,x=d.length;_<x;_++){let f=d[_],p=o[f.materialIndex],y=Math.max(f.start,m.start),T=Math.min(a.count,Math.min(f.start+f.count,m.start+m.count));for(let M=y,R=T;M<R;M+=3){let w=a.getX(M),u=a.getX(M+1),S=a.getX(M+2);s=Ir(this,p,t,n,c,h,g,w,u,S),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=f.materialIndex,e.push(s))}}else{let _=Math.max(0,m.start),x=Math.min(a.count,m.start+m.count);for(let f=_,p=x;f<p;f+=3){let y=a.getX(f),T=a.getX(f+1),M=a.getX(f+2);s=Ir(this,o,t,n,c,h,g,y,T,M),s&&(s.faceIndex=Math.floor(f/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let _=0,x=d.length;_<x;_++){let f=d[_],p=o[f.materialIndex],y=Math.max(f.start,m.start),T=Math.min(l.count,Math.min(f.start+f.count,m.start+m.count));for(let M=y,R=T;M<R;M+=3){let w=M,u=M+1,S=M+2;s=Ir(this,p,t,n,c,h,g,w,u,S),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=f.materialIndex,e.push(s))}}else{let _=Math.max(0,m.start),x=Math.min(l.count,m.start+m.count);for(let f=_,p=x;f<p;f+=3){let y=f,T=f+1,M=f+2;s=Ir(this,o,t,n,c,h,g,y,T,M),s&&(s.faceIndex=Math.floor(f/3),e.push(s))}}}};function Od(i,t,e,n,s,r,o,a){let l;if(t.side===ke?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===Nn,a),l===null)return null;Pr.copy(a),Pr.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Pr);return c<e.near||c>e.far?null:{distance:c,point:Pr.clone(),object:i}}function Ir(i,t,e,n,s,r,o,a,l,c){i.getVertexAttribute("position",a,br),i.getVertexAttribute("position",l,wr),i.getVertexAttribute("position",c,Ar);let h=Od(i,t,e,n,br,wr,Ar,kc);if(h){let g=new V;Cs.getBarycoord(kc,br,wr,Ar,g),s&&(i.getVertexAttribute("uv",a,Tr),i.getVertexAttribute("uv",l,Er),i.getVertexAttribute("uv",c,Cr),h.uv=new Bt().addScaledVector(Tr,g.x).addScaledVector(Er,g.y).addScaledVector(Cr,g.z)),r&&(i.getVertexAttribute("uv1",a,Tr),i.getVertexAttribute("uv1",l,Er),i.getVertexAttribute("uv1",c,Cr),h.uv1=new Bt().addScaledVector(Tr,g.x).addScaledVector(Er,g.y).addScaledVector(Cr,g.z)),o&&(i.getVertexAttribute("normal",a,Oc),i.getVertexAttribute("normal",l,Bc),i.getVertexAttribute("normal",c,zc),h.normal=new V().addScaledVector(Oc,g.x).addScaledVector(Bc,g.y).addScaledVector(zc,g.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new V,materialIndex:0};Cs.getNormal(br,wr,Ar,d.normal),h.face=d,h.barycoord=g}return h}var eo=class extends ze{constructor(t=null,e=1,n=1,s,r,o,a,l,c=Qt,h=Qt,g,d){super(null,o,a,l,c,h,s,r,g,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var wi=new ss,Bd=new Bt(.5,.5),Lr=new V,ri=class{constructor(t=new yn,e=new yn,n=new yn,s=new yn,r=new yn,o=new yn){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=cn,n=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],g=r[5],d=r[6],m=r[7],_=r[8],x=r[9],f=r[10],p=r[11],y=r[12],T=r[13],M=r[14],R=r[15];if(s[0].setComponents(c-o,m-h,p-_,R-y).normalize(),s[1].setComponents(c+o,m+h,p+_,R+y).normalize(),s[2].setComponents(c+a,m+g,p+x,R+T).normalize(),s[3].setComponents(c-a,m-g,p-x,R-T).normalize(),n)s[4].setComponents(l,d,f,M).normalize(),s[5].setComponents(c-l,m-d,p-f,R-M).normalize();else if(s[4].setComponents(c-l,m-d,p-f,R-M).normalize(),e===cn)s[5].setComponents(c+l,m+d,p+f,R+M).normalize();else if(e===Qi)s[5].setComponents(l,d,f,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),wi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),wi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(wi)}intersectsSprite(t){wi.center.set(0,0,0);let e=Bd.distanceTo(t.center);return wi.radius=.7071067811865476+e,wi.applyMatrix4(t.matrixWorld),this.intersectsSphere(wi)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Lr.x=s.normal.x>0?t.max.x:t.min.x,Lr.y=s.normal.y>0?t.max.y:t.min.y,Lr.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Lr)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Gc=new Ht,no=class i{constructor(){this.coordinateSystem=cn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Gc.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new ri),n[s].setFromProjectionMatrix(Gc,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new ri),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var Ls=class extends ze{constructor(t=[],e=Yn,n,s,r,o,a,l,c,h){super(t,e,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Ds=class extends ze{constructor(t,e,n,s,r,o,a,l,c){super(t,e,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Mn=class extends ze{constructor(t,e,n=en,s,r,o,a=Qt,l=Qt,c,h=In,g=1){if(h!==In&&h!==Un)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:g};super(d,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new es(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Ns=class extends Mn{constructor(t,e=en,n=Yn,s,r,o=Qt,a=Qt,l,c=In){let h={width:t,height:t,depth:1},g=[h,h,h,h,h,h];super(t,t,e,n,s,r,o,a,l,c),this.image=g,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Us=class extends ze{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},os=class i extends Ve{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],g=[],d=0,m=0;_("z","y","x",-1,-1,n,e,t,o,r,0),_("z","y","x",1,-1,n,e,-t,o,r,1),_("x","z","y",1,1,t,n,e,s,o,2),_("x","z","y",1,-1,t,n,-e,s,o,3),_("x","y","z",1,-1,t,e,n,s,r,4),_("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new hn(c,3)),this.setAttribute("normal",new hn(h,3)),this.setAttribute("uv",new hn(g,2));function _(x,f,p,y,T,M,R,w,u,S,P){let C=M/u,v=R/S,I=M/2,A=R/2,D=w/2,U=u+1,F=S+1,B=0,z=0,H=new V;for(let G=0;G<F;G++){let Z=G*v-A;for(let it=0;it<U;it++){let vt=it*C-I;H[x]=vt*y,H[f]=Z*T,H[p]=D,c.push(H.x,H.y,H.z),H[x]=0,H[f]=0,H[p]=w>0?1:-1,h.push(H.x,H.y,H.z),g.push(it/u),g.push(1-G/S),B+=1}}for(let G=0;G<S;G++)for(let Z=0;Z<u;Z++){let it=d+Z+U*G,vt=d+Z+U*(G+1),q=d+(Z+1)+U*(G+1),st=d+(Z+1)+U*G;l.push(it,vt,st),l.push(vt,q,st),z+=6}a.addGroup(m,z,P),m+=z,d+=B}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function zd(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=Bh(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=Wd(i,t,r,e)),i.length>80*e){a=i[0],l=i[1];let h=a,g=l;for(let d=e;d<s;d+=e){let m=i[d],_=i[d+1];m<a&&(a=m),_<l&&(l=_),m>h&&(h=m),_>g&&(g=_)}c=Math.max(h-a,g-l),c=c!==0?32767/c:0}return Fs(r,o,e,a,l,c,0),o}function Bh(i,t,e,n,s){let r;if(s===ef(i,t,e,n)>0)for(let o=t;o<e;o+=n)r=Vc(o/n|0,i[o],i[o+1],r);else for(let o=e-n;o>=t;o-=n)r=Vc(o/n|0,i[o],i[o+1],r);return r&&as(r,r.next)&&(Bs(r),r=r.next),r}function Ei(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(as(e,e.next)||de(e.prev,e,e.next)===0)){if(Bs(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Fs(i,t,e,n,s,r,o){if(!i)return;!o&&r&&Zd(i,n,s,r);let a=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?Gd(i,n,s,r):kd(i)){t.push(l.i,i.i,c.i),Bs(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=Vd(Ei(i),t),Fs(i,t,e,n,s,r,2)):o===2&&Hd(i,t,e,n,s,r):Fs(Ei(i),t,e,n,s,r,1);break}}}function kd(i){let t=i.prev,e=i,n=i.next;if(de(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,a=t.y,l=e.y,c=n.y,h=Math.min(s,r,o),g=Math.min(a,l,c),d=Math.max(s,r,o),m=Math.max(a,l,c),_=n.next;for(;_!==t;){if(_.x>=h&&_.x<=d&&_.y>=g&&_.y<=m&&bs(s,a,r,l,o,c,_.x,_.y)&&de(_.prev,_,_.next)>=0)return!1;_=_.next}return!0}function Gd(i,t,e,n){let s=i.prev,r=i,o=i.next;if(de(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,g=r.y,d=o.y,m=Math.min(a,l,c),_=Math.min(h,g,d),x=Math.max(a,l,c),f=Math.max(h,g,d),p=el(m,_,t,e,n),y=el(x,f,t,e,n),T=i.prevZ,M=i.nextZ;for(;T&&T.z>=p&&M&&M.z<=y;){if(T.x>=m&&T.x<=x&&T.y>=_&&T.y<=f&&T!==s&&T!==o&&bs(a,h,l,g,c,d,T.x,T.y)&&de(T.prev,T,T.next)>=0||(T=T.prevZ,M.x>=m&&M.x<=x&&M.y>=_&&M.y<=f&&M!==s&&M!==o&&bs(a,h,l,g,c,d,M.x,M.y)&&de(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;T&&T.z>=p;){if(T.x>=m&&T.x<=x&&T.y>=_&&T.y<=f&&T!==s&&T!==o&&bs(a,h,l,g,c,d,T.x,T.y)&&de(T.prev,T,T.next)>=0)return!1;T=T.prevZ}for(;M&&M.z<=y;){if(M.x>=m&&M.x<=x&&M.y>=_&&M.y<=f&&M!==s&&M!==o&&bs(a,h,l,g,c,d,M.x,M.y)&&de(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function Vd(i,t){let e=i;do{let n=e.prev,s=e.next.next;!as(n,s)&&kh(n,e,e.next,s)&&Os(n,s)&&Os(s,n)&&(t.push(n.i,e.i,s.i),Bs(e),Bs(e.next),e=i=s),e=e.next}while(e!==i);return Ei(e)}function Hd(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&jd(o,a)){let l=Gh(o,a);o=Ei(o,o.next),l=Ei(l,l.next),Fs(o,t,e,n,s,r,0),Fs(l,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function Wd(i,t,e,n){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*n,l=r<o-1?t[r+1]*n:i.length,c=Bh(i,a,l,n,!1);c===c.next&&(c.steiner=!0),s.push(Kd(c))}s.sort(Xd);for(let r=0;r<s.length;r++)e=qd(s[r],e);return e}function Xd(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function qd(i,t){let e=Yd(i,t);if(!e)return t;let n=Gh(e,i);return Ei(n,n.next),Ei(e,e.next)}function Yd(i,t){let e=t,n=i.x,s=i.y,r=-1/0,o;if(as(i,e))return e;do{if(as(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let g=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(g<=n&&g>r&&(r=g,o=e.x<e.next.x?e:e.next,g===n))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;e=o;do{if(n>=e.x&&e.x>=l&&n!==e.x&&zh(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){let g=Math.abs(s-e.y)/(n-e.x);Os(e,i)&&(g<h||g===h&&(e.x>o.x||e.x===o.x&&$d(o,e)))&&(o=e,h=g)}e=e.next}while(e!==a);return o}function $d(i,t){return de(i.prev,i,t.prev)<0&&de(t.next,i,i.next)<0}function Zd(i,t,e,n){let s=i;do s.z===0&&(s.z=el(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Jd(s)}function Jd(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let o=n,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,e*=2}while(t>1);return i}function el(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function Kd(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function zh(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function bs(i,t,e,n,s,r,o,a){return!(i===o&&t===a)&&zh(i,t,e,n,s,r,o,a)}function jd(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Qd(i,t)&&(Os(i,t)&&Os(t,i)&&tf(i,t)&&(de(i.prev,i,t.prev)||de(i,t.prev,t))||as(i,t)&&de(i.prev,i,i.next)>0&&de(t.prev,t,t.next)>0)}function de(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function as(i,t){return i.x===t.x&&i.y===t.y}function kh(i,t,e,n){let s=Nr(de(i,t,e)),r=Nr(de(i,t,n)),o=Nr(de(e,n,i)),a=Nr(de(e,n,t));return!!(s!==r&&o!==a||s===0&&Dr(i,e,t)||r===0&&Dr(i,n,t)||o===0&&Dr(e,i,n)||a===0&&Dr(e,t,n))}function Dr(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Nr(i){return i>0?1:i<0?-1:0}function Qd(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&kh(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Os(i,t){return de(i.prev,i,i.next)<0?de(i,t,i.next)>=0&&de(i,i.prev,t)>=0:de(i,t,i.prev)<0||de(i,i.next,t)<0}function tf(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Gh(i,t){let e=nl(i.i,i.x,i.y),n=nl(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Vc(i,t,e,n){let s=nl(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Bs(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function nl(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function ef(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var il=class{static triangulate(t,e,n=2){return zd(t,e,n)}},ls=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];Hc(t),Wc(n,t);let o=t.length;e.forEach(Hc);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,Wc(n,e[l]);let a=il.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function Hc(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Wc(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var qn=class i extends Ve{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,g=t/a,d=e/l,m=[],_=[],x=[],f=[];for(let p=0;p<h;p++){let y=p*d-o;for(let T=0;T<c;T++){let M=T*g-r;_.push(M,-y,0),x.push(0,0,1),f.push(T/a),f.push(1-p/l)}}for(let p=0;p<l;p++)for(let y=0;y<a;y++){let T=y+c*p,M=y+c*(p+1),R=y+1+c*(p+1),w=y+1+c*p;m.push(T,M,w),m.push(M,R,w)}this.setIndex(m),this.setAttribute("position",new hn(_,3)),this.setAttribute("normal",new hn(x,3)),this.setAttribute("uv",new hn(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};function Di(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(Xc(s))s.isRenderTargetTexture?(Nt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Xc(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function Ue(i){let t={};for(let e=0;e<i.length;e++){let n=Di(i[e]);for(let s in n)t[s]=n[s]}return t}function Xc(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function nf(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Ol(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:qt.workingColorSpace}var Vh={clone:Di,merge:Ue},sf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,rf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,xe=class extends si{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=sf,this.fragmentShader=rf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Di(t.uniforms),this.uniformsGroups=nf(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Ft().setHex(s.value);break;case"v2":this.uniforms[n].value=new Bt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new V().fromArray(s.value);break;case"v4":this.uniforms[n].value=new te().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Ut().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Ht().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},io=class extends xe{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},zs=class extends si{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ft(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ft(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ia,this.normalScale=new Bt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new je,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var so=class extends si{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=wh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},ro=class extends si{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function $i(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Ur(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var oi=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},oo=class extends oi{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ja,endingEnd:ja}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Qa:r=t,a=2*e-n;break;case tl:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Qa:o=t,l=2*n-e;break;case tl:o=1,l=n+s[1]-s[0];break;default:o=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,g=this._offsetNext,d=this._weightPrev,m=this._weightNext,_=(n-e)/(s-e),x=_*_,f=x*_,p=-d*f+2*d*x-d*_,y=(1+d)*f+(-1.5-2*d)*x+(-.5+d)*_+1,T=(-1-m)*f+(1.5+m)*x+.5*_,M=m*f-m*x;for(let R=0;R!==a;++R)r[R]=p*o[h+R]+y*o[c+R]+T*o[l+R]+M*o[g+R];return r}},ao=class extends oi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(n-e)/(s-e),g=1-h;for(let d=0;d!==a;++d)r[d]=o[c+d]*g+o[l+d]*h;return r}},lo=class extends oi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},co=class extends oi{interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this.inTangents,g=this.outTangents;if(!h||!g){let _=(n-e)/(s-e),x=1-_;for(let f=0;f!==a;++f)r[f]=o[c+f]*x+o[l+f]*_;return r}let d=a*2,m=t-1;for(let _=0;_!==a;++_){let x=o[c+_],f=o[l+_],p=m*d+_*2,y=g[p],T=g[p+1],M=t*d+_*2,R=h[M],w=h[M+1],u=af(n,e,y,R,s);r[_]=Hh(u,x,T,w,f)}return r}};function Hh(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function of(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function af(i,t,e,n,s){let r=(i-t)/(s-t);for(let o=0;o<8;o++){let a=Hh(r,t,e,n,s)-i;if(Math.abs(a)<1e-10)break;let l=of(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var tn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=$i(e,this.TimeBufferType),this.values=$i(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:$i(t.times,Array),values:$i(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),Ur(t.settings)&&(n.settings={inTangents:$i(t.settings.inTangents,Array),outTangents:$i(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new lo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new ao(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new oo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new co(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case ws:e=this.InterpolantFactoryMethodDiscrete;break;case Jr:e=this.InterpolantFactoryMethodLinear;break;case zr:e=this.InterpolantFactoryMethodSmooth;break;case Ka:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Nt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ws;case this.InterpolantFactoryMethodLinear:return Jr;case this.InterpolantFactoryMethodSmooth:return zr;case this.InterpolantFactoryMethodBezier:return Ka}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;Ur(this.settings)&&(qc(this.settings.inTangents,t),qc(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;Ur(this.settings)&&(Yc(this.settings.inTangents,t),Yc(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Rt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Rt("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){Rt("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){Rt("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&gd(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){Rt("KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===zr,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let g=a*n,d=g-n,m=g+n;for(let _=0;_!==n;++_){let x=e[g+_];if(x!==e[d+_]||x!==e[m+_]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let g=a*n,d=o*n;for(let m=0;m!==n;++m)e[d+m]=e[g+m]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,Ur(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function qc(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function Yc(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}tn.prototype.ValueTypeName="";tn.prototype.TimeBufferType=Float32Array;tn.prototype.ValueBufferType=Float32Array;tn.prototype.DefaultInterpolation=Jr;var ai=class extends tn{constructor(t,e,n){super(t,e,n)}};ai.prototype.ValueTypeName="bool";ai.prototype.ValueBufferType=Array;ai.prototype.DefaultInterpolation=ws;ai.prototype.InterpolantFactoryMethodLinear=void 0;ai.prototype.InterpolantFactoryMethodSmooth=void 0;var ho=class extends tn{constructor(t,e,n,s){super(t,e,n,s)}};ho.prototype.ValueTypeName="color";var uo=class extends tn{constructor(t,e,n,s){super(t,e,n,s)}};uo.prototype.ValueTypeName="number";var fo=class extends oi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)Dn.slerpFlat(r,0,o,c-a,o,c,l);return r}},ks=class extends tn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new fo(this.times,this.values,this.getValueSize(),t)}};ks.prototype.ValueTypeName="quaternion";ks.prototype.InterpolantFactoryMethodSmooth=void 0;var li=class extends tn{constructor(t,e,n){super(t,e,n)}};li.prototype.ValueTypeName="string";li.prototype.ValueBufferType=Array;li.prototype.DefaultInterpolation=ws;li.prototype.InterpolantFactoryMethodLinear=void 0;li.prototype.InterpolantFactoryMethodSmooth=void 0;var po=class extends tn{constructor(t,e,n,s){super(t,e,n,s)}};po.prototype.ValueTypeName="vector";var mo=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,g){return c.push(h,g),this},this.removeHandler=function(h){let g=c.indexOf(h);return g!==-1&&c.splice(g,2),this},this.getHandler=function(h){for(let g=0,d=c.length;g<d;g+=2){let m=c[g],_=c[g+1];if(m.global&&(m.lastIndex=0),m.test(h))return _}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Wh=new mo,go=class{constructor(t){this.manager=t!==void 0?t:Wh,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};go.DEFAULT_MATERIAL_NAME="__DEFAULT";var Gs=class extends Ge{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Ft(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Vs=class extends Gs{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ge.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ft(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Ja=new Ht,$c=new V,Zc=new V,_o=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Bt(512,512),this.mapType=Ne,this.map=null,this.mapPass=null,this.matrix=new Ht,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ri,this._frameExtents=new Bt(1,1),this._viewportCount=1,this._viewports=[new te(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;$c.setFromMatrixPosition(t.matrixWorld),e.position.copy($c),Zc.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Zc),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){Ja.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Ja,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===Qi||t.reversedDepth?e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),e.multiply(Ja)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Fr=new V,Or=new Dn,Cn=new V,Hs=class extends Ge{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ht,this.projectionMatrix=new Ht,this.projectionMatrixInverse=new Ht,this.coordinateSystem=cn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Fr,Or,Cn),Cn.x===1&&Cn.y===1&&Cn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Fr,Or,Cn.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(Fr,Or,Cn),Cn.x===1&&Cn.y===1&&Cn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Fr,Or,Cn.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},ii=new V,Jc=new Bt,Kc=new Bt,Be=class extends Hs{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Kr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Ea*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Kr*2*Math.atan(Math.tan(Ea*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){ii.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ii.x,ii.y).multiplyScalar(-t/ii.z),ii.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ii.x,ii.y).multiplyScalar(-t/ii.z)}getViewSize(t,e){return this.getViewBounds(t,Jc,Kc),e.subVectors(Kc,Jc)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Ea*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Ci=class extends Hs{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},sl=class extends _o{constructor(){super(new Ci(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ws=class extends Gs{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ge.DEFAULT_UP),this.updateMatrix(),this.target=new Ge,this.shadow=new sl}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Zi=-90,Ji=1,cs=class extends Ge{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Be(Zi,Ji,t,e);s.layers=this.layers,this.add(s);let r=new Be(Zi,Ji,t,e);r.layers=this.layers,this.add(r);let o=new Be(Zi,Ji,t,e);o.layers=this.layers,this.add(o);let a=new Be(Zi,Ji,t,e);a.layers=this.layers,this.add(a);let l=new Be(Zi,Ji,t,e);l.layers=this.layers,this.add(l);let c=new Be(Zi,Ji,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===cn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Qi)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,g=t.getRenderTarget(),d=t.getActiveCubeFace(),m=t.getActiveMipmapLevel(),_=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let f=!1;t.isWebGLRenderer===!0?f=t.state.buffers.depth.getReversed():f=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,s),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,3,s),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=x,t.setRenderTarget(n,5,s),f&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(g,d,m),t.xr.enabled=_,n.texture.needsPMREMUpdate=!0}},xo=class extends Be{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Bl="\\[\\]\\.:\\/",lf=new RegExp("["+Bl+"]","g"),zl="[^"+Bl+"]",cf="[^"+Bl.replace("\\.","")+"]",hf=/((?:WC+[\/:])*)/.source.replace("WC",zl),uf=/(WCOD+)?/.source.replace("WCOD",cf),df=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",zl),ff=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",zl),pf=new RegExp("^"+hf+uf+df+ff+"$"),mf=["material","materials","bones","map"],Br=["__proto__","constructor","prototype"],rl=class{constructor(t,e,n){let s=n||oe.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},oe=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(lf,"")}static parseTrackName(t){let e=pf.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);mf.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Nt("PropertyBinding: No target node found for track: "+this.path+".");return}if(Br.includes(n)||Br.includes(e.objectIndex)||Br.includes(s)||Br.includes(r)){Rt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){Rt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Rt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Rt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Rt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Rt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Rt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){Rt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;Rt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Rt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Rt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(o[r]===void 0){Rt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};oe.Composite=rl;oe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};oe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};oe.prototype.GetterByBindingType=[oe.prototype._getValue_direct,oe.prototype._getValue_array,oe.prototype._getValue_arrayElement,oe.prototype._getValue_toArray];oe.prototype.SetterByBindingTypeAndVersioning=[[oe.prototype._setValue_direct,oe.prototype._setValue_direct_setNeedsUpdate,oe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[oe.prototype._setValue_array,oe.prototype._setValue_array_setNeedsUpdate,oe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[oe.prototype._setValue_arrayElement,oe.prototype._setValue_arrayElement_setNeedsUpdate,oe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[oe.prototype._setValue_fromArray,oe.prototype._setValue_fromArray_setNeedsUpdate,oe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var F_=new Float32Array(1);var jc=new Ht,Xs=class{constructor(t,e,n=0,s=1/0){this.ray=new Is(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new ns,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):Rt("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return jc.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(jc),this}intersectObject(t,e=!0,n=[]){return ol(t,this,n,e),n.sort(Qc),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)ol(t[s],this,n,e);return n.sort(Qc),n}};function Qc(i,t){return i.distance-t.distance}function ol(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)ol(r[o],t,e,!0)}}var Xl=class Xl{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};Xl.prototype.isMatrix2=!0;var al=Xl;function kl(i,t,e,n){let s=gf(n);switch(e){case Cl:return i*t;case Pl:return i*t/s.components*s.byteLength;case wo:return i*t/s.components*s.byteLength;case ui:return i*t*2/s.components*s.byteLength;case Ao:return i*t*2/s.components*s.byteLength;case Rl:return i*t*3/s.components*s.byteLength;case Sn:return i*t*4/s.components*s.byteLength;case To:return i*t*4/s.components*s.byteLength;case $s:case Zs:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Js:case Ks:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Co:case Po:return Math.max(i,16)*Math.max(t,8)/4;case Eo:case Ro:return Math.max(i,8)*Math.max(t,8)/2;case Io:case Lo:case No:case Uo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Do:case js:case Fo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Oo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Bo:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case zo:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case ko:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Go:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Vo:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Ho:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Wo:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Xo:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case qo:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Yo:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case $o:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Zo:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Jo:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Ko:case jo:case Qo:return Math.ceil(i/4)*Math.ceil(t/4)*16;case ta:case ea:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Qs:case na:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function gf(i){switch(i){case Ne:case wl:return{byteLength:1,components:1};case us:case Al:case We:return{byteLength:2,components:1};case So:case bo:return{byteLength:2,components:4};case en:case Mo:case dn:return{byteLength:4,components:1};case Tl:case El:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&({}.r?Nt("WARNING: Multiple instances of Three.js being imported."):{}.r="188");function du(){let i=null,t=!1,e=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function xf(i){let t=new WeakMap;function e(l,c){let h=l.array,g=l.usage,d=h.byteLength,m=i.createBuffer();i.bindBuffer(c,m),i.bufferData(c,h,g),l.onUploadCallback();let _;if(h instanceof Float32Array)_=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)_=i.HALF_FLOAT;else if(h instanceof Uint16Array)_=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)_=i.SHORT;else if(h instanceof Uint32Array)_=i.UNSIGNED_INT;else if(h instanceof Int32Array)_=i.INT;else if(h instanceof Int8Array)_=i.BYTE;else if(h instanceof Uint8Array)_=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)_=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:m,type:_,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:d}}function n(l,c,h){let g=c.array,d=c.updateRanges;if(i.bindBuffer(h,l),d.length===0)i.bufferSubData(h,0,g);else{d.sort(s);let m=0;for(let _=1;_<d.length;_++){let x=d[m],f=d[_];f.start<=x.start+x.count+1?x.count=Math.max(x.count,f.start+f.count-x.start):(++m,d[m]=f)}d.length=m+1;for(let _=0,x=d.length;_<x;_++){let f=d[_];i.bufferSubData(h,f.start*g.BYTES_PER_ELEMENT,g,f.start,f.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(i.deleteBuffer(c.buffer),t.delete(l))}function a(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let g=t.get(l);(!g||g.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:o,update:a}}var vf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,yf=`#ifdef USE_ALPHAHASH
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
#endif`,Mf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Sf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,bf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,wf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Af=`#ifdef USE_AOMAP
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
#endif`,Tf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ef=`#ifdef USE_BATCHING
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
#endif`,Cf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Rf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Pf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,If=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Lf=`#ifdef USE_IRIDESCENCE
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
#endif`,Df=`#ifdef USE_BUMPMAP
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
#endif`,Nf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Uf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Ff=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Of=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Bf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,zf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,kf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Gf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Vf=`#define PI 3.141592653589793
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
} // validated`,Hf=`vec3 transformedNormal = objectNormal;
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
#endif`,Wf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Xf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,qf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Yf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,$f="gl_FragColor = linearToOutputTexel( gl_FragColor );",Zf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Jf=`#ifdef USE_ENVMAP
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
#endif`,Kf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,jf=`#ifdef USE_ENVMAP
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
#endif`,Qf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,tp=`#ifdef USE_ENVMAP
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
#endif`,ep=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,np=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,ip=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,sp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,rp=`#ifdef USE_GRADIENTMAP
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
}`,op=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,ap=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,cp=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,hp=`#ifdef USE_ANISOTROPY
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
#endif`,up=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,dp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,fp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,pp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,mp=`PhysicalMaterial material;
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
#endif`,gp=`uniform sampler2D dfgLUT;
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
}`,_p=`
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
#endif`,xp=`#if defined( RE_IndirectDiffuse )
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
#endif`,vp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,yp=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Mp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Sp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,bp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,wp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Ap=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Tp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Ep=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Cp=`#if defined( USE_POINTS_UV )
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
#endif`,Rp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Pp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Ip=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Lp=`#if defined( USE_MORPHCOLORS )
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
#endif`,Dp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Np=`#ifdef USE_MORPHTARGETS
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
#endif`,Up=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Fp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Op=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Bp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,zp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,kp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Gp=`#ifdef USE_NORMALMAP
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
#endif`,Vp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Hp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Wp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Xp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,qp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Yp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,$p=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Zp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Jp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Kp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,jp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Qp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,tm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,em=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,nm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,im=`float getShadowMask() {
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
}`,sm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,rm=`#ifdef USE_SKINNING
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
#endif`,om=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,am=`#ifdef USE_SKINNING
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
#endif`,lm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,cm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,hm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,um=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,dm=`#ifdef USE_TRANSMISSION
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
#endif`,fm=`#ifdef USE_TRANSMISSION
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
#endif`,pm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,mm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,gm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,_m=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,xm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,vm=`uniform sampler2D t2D;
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
}`,ym=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Mm=`uniform float backgroundBlurriness;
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
}`,Sm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,bm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,wm=`#include <common>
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
}`,Am=`#if DEPTH_PACKING == 3200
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
}`,Tm=`#define DISTANCE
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
}`,Em=`#define DISTANCE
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
}`,Cm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Rm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Pm=`uniform float scale;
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
}`,Im=`uniform vec3 diffuse;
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
}`,Lm=`#include <common>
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
}`,Dm=`uniform vec3 diffuse;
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
}`,Nm=`#define LAMBERT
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
}`,Um=`#define LAMBERT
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
}`,Fm=`#define MATCAP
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
}`,Om=`#define MATCAP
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
}`,Bm=`#define NORMAL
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
}`,zm=`#define NORMAL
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
}`,km=`#define PHONG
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
}`,Gm=`#define PHONG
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
}`,Vm=`#define STANDARD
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
}`,Hm=`#define STANDARD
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
}`,Wm=`#define TOON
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
}`,Xm=`#define TOON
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
}`,qm=`uniform float size;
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
}`,Ym=`uniform vec3 diffuse;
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
}`,$m=`#include <common>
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
}`,Zm=`uniform vec3 color;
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
}`,Jm=`uniform float rotation;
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
}`,Km=`uniform vec3 diffuse;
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
}`,Gt={alphahash_fragment:vf,alphahash_pars_fragment:yf,alphamap_fragment:Mf,alphamap_pars_fragment:Sf,alphatest_fragment:bf,alphatest_pars_fragment:wf,aomap_fragment:Af,aomap_pars_fragment:Tf,batching_pars_vertex:Ef,batching_vertex:Cf,begin_vertex:Rf,beginnormal_vertex:Pf,bsdfs:If,iridescence_fragment:Lf,bumpmap_pars_fragment:Df,clipping_planes_fragment:Nf,clipping_planes_pars_fragment:Uf,clipping_planes_pars_vertex:Ff,clipping_planes_vertex:Of,color_fragment:Bf,color_pars_fragment:zf,color_pars_vertex:kf,color_vertex:Gf,common:Vf,defaultnormal_vertex:Hf,displacementmap_pars_vertex:Wf,displacementmap_vertex:Xf,emissivemap_fragment:qf,emissivemap_pars_fragment:Yf,colorspace_fragment:$f,colorspace_pars_fragment:Zf,envmap_fragment:Jf,envmap_common_pars_fragment:Kf,envmap_pars_fragment:jf,envmap_pars_vertex:Qf,envmap_physical_pars_fragment:hp,envmap_vertex:tp,fog_vertex:ep,fog_pars_vertex:np,fog_fragment:ip,fog_pars_fragment:sp,gradientmap_pars_fragment:rp,lightmap_pars_fragment:op,lights_lambert_fragment:ap,lights_lambert_pars_fragment:lp,lights_pars_begin:cp,lights_toon_fragment:up,lights_toon_pars_fragment:dp,lights_phong_fragment:fp,lights_phong_pars_fragment:pp,lights_physical_fragment:mp,lights_physical_pars_fragment:gp,lights_fragment_begin:_p,lights_fragment_maps:xp,lights_fragment_end:vp,lightprobes_pars_fragment:yp,logdepthbuf_fragment:Mp,logdepthbuf_pars_fragment:Sp,logdepthbuf_pars_vertex:bp,logdepthbuf_vertex:wp,map_fragment:Ap,map_pars_fragment:Tp,map_particle_fragment:Ep,map_particle_pars_fragment:Cp,metalnessmap_fragment:Rp,metalnessmap_pars_fragment:Pp,morphinstance_vertex:Ip,morphcolor_vertex:Lp,morphnormal_vertex:Dp,morphtarget_pars_vertex:Np,morphtarget_vertex:Up,normal_fragment_begin:Fp,normal_fragment_maps:Op,normal_pars_fragment:Bp,normal_pars_vertex:zp,normal_vertex:kp,normalmap_pars_fragment:Gp,clearcoat_normal_fragment_begin:Vp,clearcoat_normal_fragment_maps:Hp,clearcoat_pars_fragment:Wp,iridescence_pars_fragment:Xp,opaque_fragment:qp,packing:Yp,premultiplied_alpha_fragment:$p,project_vertex:Zp,dithering_fragment:Jp,dithering_pars_fragment:Kp,roughnessmap_fragment:jp,roughnessmap_pars_fragment:Qp,shadowmap_pars_fragment:tm,shadowmap_pars_vertex:em,shadowmap_vertex:nm,shadowmask_pars_fragment:im,skinbase_vertex:sm,skinning_pars_vertex:rm,skinning_vertex:om,skinnormal_vertex:am,specularmap_fragment:lm,specularmap_pars_fragment:cm,tonemapping_fragment:hm,tonemapping_pars_fragment:um,transmission_fragment:dm,transmission_pars_fragment:fm,uv_pars_fragment:pm,uv_pars_vertex:mm,uv_vertex:gm,worldpos_vertex:_m,background_vert:xm,background_frag:vm,backgroundCube_vert:ym,backgroundCube_frag:Mm,cube_vert:Sm,cube_frag:bm,depth_vert:wm,depth_frag:Am,distance_vert:Tm,distance_frag:Em,equirect_vert:Cm,equirect_frag:Rm,linedashed_vert:Pm,linedashed_frag:Im,meshbasic_vert:Lm,meshbasic_frag:Dm,meshlambert_vert:Nm,meshlambert_frag:Um,meshmatcap_vert:Fm,meshmatcap_frag:Om,meshnormal_vert:Bm,meshnormal_frag:zm,meshphong_vert:km,meshphong_frag:Gm,meshphysical_vert:Vm,meshphysical_frag:Hm,meshtoon_vert:Wm,meshtoon_frag:Xm,points_vert:qm,points_frag:Ym,shadow_vert:$m,shadow_frag:Zm,sprite_vert:Jm,sprite_frag:Km},ir=class extends Ee{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Ls(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new os(5,5,5),r=new xe({name:"CubemapFromEquirect",uniforms:Di(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:ke,blending:Pi});r.uniforms.tEquirect.value=e;let o=new _e(s,r),a=e.minFilter;return e.minFilter===$n&&(e.minFilter=ge),new cs(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},aa=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new cs(1,10,null),this._boxMesh=new _e(new os(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===Yn||t.mapping===hi?(this._cubemapMaterial===null&&(this._cubemapMaterial=qh(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Xh(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=qh(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Xh(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function la(i,t,e){return new ir(i,{minFilter:$n,generateMipmaps:t,type:We,colorSpace:Ai,depthBuffer:e})}function ps(i,t,e){return new xe({name:i,uniforms:t,vertexShader:Gt.cube_vert,fragmentShader:e,side:ke,blending:Pi,depthTest:!1,depthWrite:!1})}function Xh(i){return ps(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function qh(i){return ps(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var jm=256,Yh=256,Qm=512,$l=class{constructor(t){this._cubeMapGenerator=new aa(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(sa(6/r),16),jm),a=Math.min(2*o,Yh),l=2/a,c=2/o,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=la(o,!1,!1),n.texture.minFilter=ge);let g=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=t0());let d=this._blurMaterial.uniforms;return d.envMap.value=g.texture,d.falloff.value=-.5/(h*h),d.level.value=Math.log2(g.width/a),d.sourceSize.value=a,d.radius.value=o>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===Yn||t.mapping===hi?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(sa(s),Yh),Qm);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=la(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function t0(){return ps("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var _t={common:{diffuse:{value:new Ft(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ut},alphaMap:{value:null},alphaMapTransform:{value:new Ut},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ut}},envmap:{envMap:{value:null},envMapRotation:{value:new Ut},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ut}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ut}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ut},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ut},normalScale:{value:new Bt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ut},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ut}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ut}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ut}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ft(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Ft(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ut},alphaTest:{value:0},uvTransform:{value:new Ut}},sprite:{diffuse:{value:new Ft(16777215)},opacity:{value:1},center:{value:new Bt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ut},alphaMap:{value:null},alphaMapTransform:{value:new Ut},alphaTest:{value:0}}},On={basic:{uniforms:Ue([_t.common,_t.specularmap,_t.envmap,_t.aomap,_t.lightmap,_t.fog]),vertexShader:Gt.meshbasic_vert,fragmentShader:Gt.meshbasic_frag},lambert:{uniforms:Ue([_t.common,_t.specularmap,_t.envmap,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.fog,_t.lights,{emissive:{value:new Ft(0)},envMapIntensity:{value:1}}]),vertexShader:Gt.meshlambert_vert,fragmentShader:Gt.meshlambert_frag},phong:{uniforms:Ue([_t.common,_t.specularmap,_t.envmap,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.fog,_t.lights,{emissive:{value:new Ft(0)},specular:{value:new Ft(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Gt.meshphong_vert,fragmentShader:Gt.meshphong_frag},standard:{uniforms:Ue([_t.common,_t.envmap,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.roughnessmap,_t.metalnessmap,_t.fog,_t.lights,{emissive:{value:new Ft(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Gt.meshphysical_vert,fragmentShader:Gt.meshphysical_frag},toon:{uniforms:Ue([_t.common,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.gradientmap,_t.fog,_t.lights,{emissive:{value:new Ft(0)}}]),vertexShader:Gt.meshtoon_vert,fragmentShader:Gt.meshtoon_frag},matcap:{uniforms:Ue([_t.common,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.fog,{matcap:{value:null}}]),vertexShader:Gt.meshmatcap_vert,fragmentShader:Gt.meshmatcap_frag},points:{uniforms:Ue([_t.points,_t.fog]),vertexShader:Gt.points_vert,fragmentShader:Gt.points_frag},dashed:{uniforms:Ue([_t.common,_t.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Gt.linedashed_vert,fragmentShader:Gt.linedashed_frag},depth:{uniforms:Ue([_t.common,_t.displacementmap]),vertexShader:Gt.depth_vert,fragmentShader:Gt.depth_frag},normal:{uniforms:Ue([_t.common,_t.bumpmap,_t.normalmap,_t.displacementmap,{opacity:{value:1}}]),vertexShader:Gt.meshnormal_vert,fragmentShader:Gt.meshnormal_frag},sprite:{uniforms:Ue([_t.sprite,_t.fog]),vertexShader:Gt.sprite_vert,fragmentShader:Gt.sprite_frag},background:{uniforms:{uvTransform:{value:new Ut},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Gt.background_vert,fragmentShader:Gt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ut}},vertexShader:Gt.backgroundCube_vert,fragmentShader:Gt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Gt.cube_vert,fragmentShader:Gt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Gt.equirect_vert,fragmentShader:Gt.equirect_frag},distance:{uniforms:Ue([_t.common,_t.displacementmap,{referencePosition:{value:new V},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Gt.distance_vert,fragmentShader:Gt.distance_frag},shadow:{uniforms:Ue([_t.lights,_t.fog,{color:{value:new Ft(0)},opacity:{value:1}}]),vertexShader:Gt.shadow_vert,fragmentShader:Gt.shadow_frag}};On.physical={uniforms:Ue([On.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ut},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ut},clearcoatNormalScale:{value:new Bt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ut},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ut},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ut},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ut},sheen:{value:0},sheenColor:{value:new Ft(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ut},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ut},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ut},transmissionSamplerSize:{value:new Bt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ut},attenuationDistance:{value:0},attenuationColor:{value:new Ft(0)},specularColor:{value:new Ft(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ut},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ut},anisotropyVector:{value:new Bt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ut}}]),vertexShader:Gt.meshphysical_vert,fragmentShader:Gt.meshphysical_frag};var ra={r:0,b:0,g:0},e0=new Ht,fu=new Ut;fu.set(-1,0,0,0,1,0,0,0,1);function n0(i,t,e,n,s,r){let o=new Ft(0),a=s===!0?0:1,l,c,h=null,g=0,d=null,m=new WeakMap,_=null;function x(R){let w=R.isScene===!0?R.background:null;if(w&&w.isTexture){let u=w.mapping;(u===Yn||u===hi||u===qs||u===Ys)&&R.backgroundBlurriness>0&&w.isPMREMTexture===!1?w=f(R):w=t.get(w)}return w}function f(R){let w=R.background,u=m.get(R);u===void 0&&(u={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){u.texture.removeEventListener("dispose",u.onTextureDispose),u.texture=null,u.renderTarget.dispose(),u.renderTarget=null}},m.set(R,u));let S=R.backgroundBlurriness;if(u.texture!==w||u.version!==w.pmremVersion||u.blurriness!==S){let P=w.image;if(!(P&&(w.isCubeTexture===!0?P.length===6&&P.includes(void 0)===!1:P.height>0)))return null;_===null&&(_=new $l(i)),u.renderTarget=_.fromTexture(w,S,u.renderTarget),u.texture!==w&&(u.texture!==null&&u.texture.removeEventListener("dispose",u.onTextureDispose),w.addEventListener("dispose",u.onTextureDispose),u.texture=w),u.version=w.pmremVersion,u.blurriness=S}return u.renderTarget.texture}function p(R){let w=!1,u=x(R);u===null?T(o,a):u&&u.isColor&&(T(u,1),w=!0);let S=i.xr.getEnvironmentBlendMode();S==="additive"?e.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||w)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function y(R,w){let u=x(w);u&&u.isCubeTexture?(c===void 0&&(c=new _e(new os(1,1,1),new xe({name:"BackgroundCubeMaterial",uniforms:Di(On.backgroundCube.uniforms),vertexShader:On.backgroundCube.vertexShader,fragmentShader:On.backgroundCube.fragmentShader,side:ke,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(S,P,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=u,c.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(e0.makeRotationFromEuler(w.backgroundRotation)).transpose(),u.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(fu),c.material.toneMapped=qt.getTransfer(u.colorSpace)!==Kt,(h!==u||g!==u.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,h=u,g=u.version,d=i.toneMapping),c.layers.enableAll(),R.unshift(c,c.geometry,c.material,0,0,null)):u&&u.isTexture&&(l===void 0&&(l=new _e(new qn(2,2),new xe({name:"BackgroundMaterial",uniforms:Di(On.background.uniforms),vertexShader:On.background.vertexShader,fragmentShader:On.background.fragmentShader,side:Nn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=u,l.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,l.material.toneMapped=qt.getTransfer(u.colorSpace)!==Kt,u.matrixAutoUpdate===!0&&u.updateMatrix(),l.material.uniforms.uvTransform.value.copy(u.matrix),(h!==u||g!==u.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,h=u,g=u.version,d=i.toneMapping),l.layers.enableAll(),R.unshift(l,l.geometry,l.material,0,0,null))}function T(R,w){R.getRGB(ra,Ol(i)),e.buffers.color.setClear(ra.r,ra.g,ra.b,w,r)}function M(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),m=new WeakMap,_!==null&&(_.dispose(),_=null)}return{getClearColor:function(){return o},setClearColor:function(R,w=1){o.set(R),a=w,T(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(R){a=R,T(o,a)},render:p,addToRenderList:y,dispose:M}}function i0(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,o=!1;function a(v,I,A,D,U){let F=!1,B=g(v,D,A,I);r!==B&&(r=B,c(r.object)),F=m(v,D,A,U),F&&_(v,D,A,U),U!==null&&t.update(U,i.ELEMENT_ARRAY_BUFFER),(F||o)&&(o=!1,M(v,I,A,D),U!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(U).buffer))}function l(){return i.createVertexArray()}function c(v){return i.bindVertexArray(v)}function h(v){return i.deleteVertexArray(v)}function g(v,I,A,D){let U=D.wireframe===!0,F=n[I.id];F===void 0&&(F={},n[I.id]=F);let B=v.isInstancedMesh===!0?v.id:0,z=F[B];z===void 0&&(z={},F[B]=z);let H=z[A.id];H===void 0&&(H={},z[A.id]=H);let G=H[U];return G===void 0&&(G=d(l()),H[U]=G),G}function d(v){let I=[],A=[],D=[];for(let U=0;U<e;U++)I[U]=0,A[U]=0,D[U]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:A,attributeDivisors:D,object:v,attributes:{},index:null}}function m(v,I,A,D){let U=r.attributes,F=I.attributes,B=0,z=A.getAttributes();for(let H in z)if(z[H].location>=0){let Z=U[H],it=F[H];if(it===void 0&&(H==="instanceMatrix"&&v.instanceMatrix&&(it=v.instanceMatrix),H==="instanceColor"&&v.instanceColor&&(it=v.instanceColor)),Z===void 0||Z.attribute!==it||it&&Z.data!==it.data)return!0;B++}return r.attributesNum!==B||r.index!==D}function _(v,I,A,D){let U={},F=I.attributes,B=0,z=A.getAttributes();for(let H in z)if(z[H].location>=0){let Z=F[H];Z===void 0&&(H==="instanceMatrix"&&v.instanceMatrix&&(Z=v.instanceMatrix),H==="instanceColor"&&v.instanceColor&&(Z=v.instanceColor));let it={};it.attribute=Z,Z&&Z.data&&(it.data=Z.data),U[H]=it,B++}r.attributes=U,r.attributesNum=B,r.index=D}function x(){let v=r.newAttributes;for(let I=0,A=v.length;I<A;I++)v[I]=0}function f(v){p(v,0)}function p(v,I){let A=r.newAttributes,D=r.enabledAttributes,U=r.attributeDivisors;A[v]=1,D[v]===0&&(i.enableVertexAttribArray(v),D[v]=1),U[v]!==I&&(i.vertexAttribDivisor(v,I),U[v]=I)}function y(){let v=r.newAttributes,I=r.enabledAttributes;for(let A=0,D=I.length;A<D;A++)I[A]!==v[A]&&(i.disableVertexAttribArray(A),I[A]=0)}function T(v,I,A,D,U,F,B){B===!0?i.vertexAttribIPointer(v,I,A,U,F):i.vertexAttribPointer(v,I,A,D,U,F)}function M(v,I,A,D){x();let U=D.attributes,F=A.getAttributes(),B=I.defaultAttributeValues;for(let z in F){let H=F[z];if(H.location>=0){let G=U[z];if(G===void 0&&(z==="instanceMatrix"&&v.instanceMatrix&&(G=v.instanceMatrix),z==="instanceColor"&&v.instanceColor&&(G=v.instanceColor)),G!==void 0){let Z=G.normalized,it=G.itemSize,vt=t.get(G);if(vt===void 0)continue;let q=vt.buffer,st=vt.type,ct=vt.bytesPerElement,bt=st===i.INT||st===i.UNSIGNED_INT||G.gpuType===Mo;if(G.isInterleavedBufferAttribute){let rt=G.data,Et=rt.isInterleavedBuffer===!0?rt.stride:rt.itemSize,ue=G.offset;if(rt.isInstancedInterleavedBuffer||rt.isInstancedBufferAttribute){for(let Ct=0;Ct<H.locationSize;Ct++)p(H.location+Ct,rt.meshPerAttribute);v.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=rt.meshPerAttribute*rt.count)}else for(let Ct=0;Ct<H.locationSize;Ct++)f(H.location+Ct);i.bindBuffer(i.ARRAY_BUFFER,q);for(let Ct=0;Ct<H.locationSize;Ct++)T(H.location+Ct,it/H.locationSize,st,Z,Et*ct,(ue+it/H.locationSize*Ct)*ct,bt)}else{if(G.isInstancedBufferAttribute){for(let rt=0;rt<H.locationSize;rt++)p(H.location+rt,G.meshPerAttribute);v.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=G.meshPerAttribute*G.count)}else for(let rt=0;rt<H.locationSize;rt++)f(H.location+rt);i.bindBuffer(i.ARRAY_BUFFER,q);for(let rt=0;rt<H.locationSize;rt++)T(H.location+rt,it/H.locationSize,st,Z,it*ct,it/H.locationSize*rt*ct,bt)}}else if(B!==void 0){let Z=B[z];if(Z!==void 0)switch(Z.length){case 2:i.vertexAttrib2fv(H.location,Z);break;case 3:i.vertexAttrib3fv(H.location,Z);break;case 4:i.vertexAttrib4fv(H.location,Z);break;default:i.vertexAttrib1fv(H.location,Z)}}}}y()}function R(){P();for(let v in n){let I=n[v];for(let A in I){let D=I[A];for(let U in D){let F=D[U];for(let B in F)h(F[B].object),delete F[B];delete D[U]}}delete n[v]}}function w(v){if(n[v.id]===void 0)return;let I=n[v.id];for(let A in I){let D=I[A];for(let U in D){let F=D[U];for(let B in F)h(F[B].object),delete F[B];delete D[U]}}delete n[v.id]}function u(v){for(let I in n){let A=n[I];for(let D in A){let U=A[D];if(U[v.id]===void 0)continue;let F=U[v.id];for(let B in F)h(F[B].object),delete F[B];delete U[v.id]}}}function S(v){for(let I in n){let A=n[I],D=v.isInstancedMesh===!0?v.id:0,U=A[D];if(U!==void 0){for(let F in U){let B=U[F];for(let z in B)h(B[z].object),delete B[z];delete U[F]}delete A[D],Object.keys(A).length===0&&delete n[I]}}}function P(){C(),o=!0,r!==s&&(r=s,c(r.object))}function C(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:P,resetDefaultState:C,dispose:R,releaseStatesOfGeometry:w,releaseStatesOfObject:S,releaseStatesOfProgram:u,initAttributes:x,enableAttribute:f,disableUnusedAttributes:y}}function s0(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function o(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function a(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let d=0;for(let m=0;m<h;m++)d+=c[m];e.update(d,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function r0(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let u=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(u.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(u){return!(u!==Sn&&n.convert(u)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(u){let S=u===We&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(u!==Ne&&u!==dn&&!S&&n.convert(u)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(u){if(u==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";u="mediump"}return u==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(Nt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let g=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=e.logarithmicDepthBuffer===!0&&g===!1;e.reversedDepthBuffer===!0&&g===!1&&Nt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&g===!0&&Nt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let m=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),f=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),T=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),R=i.getParameter(i.MAX_SAMPLES),w=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:g,maxTextures:m,maxVertexTextures:_,maxTextureSize:x,maxCubemapSize:f,maxAttributes:p,maxVertexUniforms:y,maxVaryings:T,maxFragmentUniforms:M,maxSamples:R,samples:w}}function o0(i){let t=this,e=null,n=0,s=!1,r=!1,o=new yn,a=new Ut,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(g,d){let m=g.length!==0||d||n!==0||s;return s=d,n=g.length,m},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(g,d){e=h(g,d,0)},this.setState=function(g,d,m){let _=g.clippingPlanes,x=g.clipIntersection,f=g.clipShadows,p=i.get(g);if(!s||_===null||_.length===0||r&&!f)r?h(null):c();else{let y=r?0:n,T=y*4,M=p.clippingState||null;l.value=M,M=h(_,d,T,m);for(let R=0;R!==T;++R)M[R]=e[R];p.clippingState=M,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(g,d,m,_){let x=g!==null?g.length:0,f=null;if(x!==0){if(f=l.value,_!==!0||f===null){let p=m+x*4,y=d.matrixWorldInverse;a.getNormalMatrix(y),(f===null||f.length<p)&&(f=new Float32Array(p));for(let T=0,M=m;T!==x;++T,M+=4)o.copy(g[T]).applyMatrix4(y,a),o.normal.toArray(f,M),f[M+3]=o.constant}l.value=f,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,f}}var $h=256,a0=3,l0=20,pu=256,mu=16,c0=3,h0=new V,u0=new Ft,fs=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new aa(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=h0}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let g=l.autoClear,d=l.autoClearColor,m=l.autoClearDepth,_=l.autoClearStencil,x=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(t.background=l.getClearColor(u0));let f=new cs(n,s,h);return f.position.copy(a),f.update(l,t),l.autoClear=g,l.autoClearColor=d,l.autoClearDepth=m,l.autoClearStencil=_,t.background=x,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max($h,sa(t))}_fromTexture(t,e){t.mapping===Yn||t.mapping===hi?this._setSize(t.image.length===0?$h:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=la(t,!1,!1),n=Math.log2(t)-a0;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=la(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=d0(),this._integrationMaterial=f0());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/mu);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-c0)r.roughness.value=a,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let l=a>0?Math.log2(e)+.5*Math.log2(6/(pu*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=p0());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function d0(){return ps("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${pu}u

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
	`)}function f0(){return ps("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:mu}},`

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
	`)}function p0(){return ps("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${l0}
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
	`)}function m0(i){let t=new WeakMap,e=new WeakMap,n=null;function s(d,m=!1){return d==null?null:m?o(d):r(d)}function r(d){if(d&&d.isTexture){let m=d.mapping;if(m===qs||m===Ys)if(t.has(d)){let _=t.get(d).texture;return a(_,d.mapping)}else{let _=d.image;if(_&&_.height>0){let x=new ir(_.height);return x.fromEquirectangularTexture(i,d),t.set(d,x),d.addEventListener("dispose",c),a(x.texture,d.mapping)}else return null}}return d}function o(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let m=d.mapping,_=m===qs||m===Ys,x=m===Yn||m===hi;if(_||x){let f=e.get(d),p=f!==void 0?f.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==p)return n===null&&(n=new fs(i)),f=_?n.fromEquirectangular(d,f):n.fromCubemap(d,f),f.texture.pmremVersion=d.pmremVersion,e.set(d,f),f.texture;if(f!==void 0)return f.texture;{let y=d.image;return _&&y&&y.height>0||x&&y&&l(y)?(n===null&&(n=new fs(i)),f=_?n.fromEquirectangular(d):n.fromCubemap(d),f.texture.pmremVersion=d.pmremVersion,e.set(d,f),d.addEventListener("dispose",h),f.texture):null}}}return d}function a(d,m){return m===qs?d.mapping=Yn:m===Ys&&(d.mapping=hi),d}function l(d){let m=0,_=6;for(let x=0;x<_;x++)d[x]!==void 0&&m++;return m===_}function c(d){let m=d.target;m.removeEventListener("dispose",c);let _=t.get(m);_!==void 0&&(t.delete(m),_.dispose())}function h(d){let m=d.target;m.removeEventListener("dispose",h);let _=e.get(m);_!==void 0&&(e.delete(m),_.dispose())}function g(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:g}}function g0(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Pn("WebGLRenderer: "+n+" extension not supported."),s}}}function _0(i,t,e,n){let s={},r=new WeakMap,o=new FinalizationRegistry(_=>delete s[_]);function a(_){l(_.target)}function l(_){_.index!==null&&t.remove(_.index);for(let f in _.attributes)t.remove(_.attributes[f]);_.removeEventListener("dispose",a),delete s[_.id],o.unregister(_);let x=r.get(_);x&&(t.remove(x),r.delete(_)),n.releaseStatesOfGeometry(_),_.isInstancedBufferGeometry===!0&&delete _._maxInstanceCount,e.memory.geometries--}function c(_,x){return s[x.id]!==void 0||(x.addEventListener("dispose",a),s[x.id]=new WeakRef(x),o.register(x,x.id,x),e.memory.geometries++),x}function h(_){let x=_.attributes;for(let f in x)t.update(x[f],i.ARRAY_BUFFER)}function g(_){let x=_.index,f=_.attributes.position,p=0;if(f===void 0)return;let y=x!==null?x.count:f.count-1,T=f.count>=65535?Ps:Rs,M=new T(Math.ceil(y/3)*6,1),R=M.array;if(x!==null){let u=x.array;p=x.version;for(let S=0,P=0;S<y;S+=3){let C=u[S+0],v=u[S+1],I=u[S+2];R[P++]=C,R[P++]=v,R[P++]=v,R[P++]=I,R[P++]=I,R[P++]=C}}else{p=f.version;for(let u=0,S=0;u<y;u+=3){let P=u+0,C=u+1,v=u+2;R[S++]=P,R[S++]=C,R[S++]=C,R[S++]=v,R[S++]=v,R[S++]=P}}M.version=p;let w=r.get(_);w&&t.remove(w),r.set(_,M)}function d(_){let x=r.get(_);if(x){let f=_.index;f!==null&&x.version<f.version&&g(_)}else g(_);return r.get(_)}function m(){for(let _ in s){let x=s[_].deref();x!==void 0&&l(x)}}return{get:c,update:h,getWireframeAttribute:d,dispose:m}}function x0(i,t,e){let n;function s(g){n=g}let r,o;function a(g){r=g.type,o=g.bytesPerElement}function l(g,d){i.drawElements(n,d,r,g*o),e.update(d,n,1)}function c(g,d,m){m!==0&&(i.drawElementsInstanced(n,d,r,g*o,m),e.update(d,n,m))}function h(g,d,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,g,0,m);let x=0;for(let f=0;f<m;f++)x+=d[f];e.update(x,n,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function v0(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:Rt("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function y0(i,t,e){let n=new WeakMap,s=new te;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,g=h!==void 0?h.length:0,d=n.get(a);if(d===void 0||d.count!==g){let P=function(){u.dispose(),n.delete(a),a.removeEventListener("dispose",P)};d!==void 0&&d.texture.dispose();let m=a.morphAttributes.position!==void 0,_=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,f=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],y=a.morphAttributes.color||[],T=0;m===!0&&(T=1),_===!0&&(T=2),x===!0&&(T=3);let M=a.attributes.position.count*T,R=1;M>t.maxTextureSize&&(R=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let w=new Float32Array(M*R*4*g),u=new Es(w,M,R,g);u.type=dn,u.needsUpdate=!0;let S=T*4;for(let C=0;C<g;C++){let v=f[C],I=p[C],A=y[C],D=M*R*4*C;for(let U=0;U<v.count;U++){let F=U*S;m===!0&&(s.fromBufferAttribute(v,U),w[D+F+0]=s.x,w[D+F+1]=s.y,w[D+F+2]=s.z,w[D+F+3]=0),_===!0&&(s.fromBufferAttribute(I,U),w[D+F+4]=s.x,w[D+F+5]=s.y,w[D+F+6]=s.z,w[D+F+7]=0),x===!0&&(s.fromBufferAttribute(A,U),w[D+F+8]=s.x,w[D+F+9]=s.y,w[D+F+10]=s.z,w[D+F+11]=A.itemSize===4?s.w:1)}}d={count:g,texture:u,size:new Bt(M,R)},n.set(a,d),a.addEventListener("dispose",P)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let m=0;for(let x=0;x<c.length;x++)m+=c[x];let _=a.morphTargetsRelative?1:1-m;l.getUniforms().setValue(i,"morphTargetBaseInfluence",_),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function M0(i,t,e,n,s){let r=new WeakMap;function o(c){let h=s.render.frame,g=c.geometry,d=t.get(c,g);if(r.get(d)!==h&&(t.update(d),r.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let m=c.skeleton;r.get(m)!==h&&(m.update(),r.set(m,h))}return d}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:o,dispose:a}}var S0={[ml]:"LINEAR_TONE_MAPPING",[gl]:"REINHARD_TONE_MAPPING",[_l]:"CINEON_TONE_MAPPING",[xl]:"ACES_FILMIC_TONE_MAPPING",[yl]:"AGX_TONE_MAPPING",[Ml]:"NEUTRAL_TONE_MAPPING",[vl]:"CUSTOM_TONE_MAPPING"};function b0(i,t,e,n,s,r){let o=new Ee(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new Ve;h.setAttribute("position",new hn([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new hn([0,2,0,0,2,0],2));let g=new io({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new _e(h,g),m=new Ci(-1,1,1,-1,0,1),_=null,x=null,f=!1,p,y=null,T=[],M=!1,R=performance.now();this.setSize=function(w,u){o.setSize(w,u),a!==null&&a.setSize(w,u),l!==null&&l.setSize(w,u);for(let S=0;S<T.length;S++){let P=T[S];P.setSize&&P.setSize(w,u)}},this.setEffects=function(w){T=w,M=T.length>0&&T[0].isRenderPass===!0;let u=o.width,S=o.height;T.length>0&&a===null&&(a=new Ee(u,S,{type:We,depthBuffer:!1,stencilBuffer:!1}),l=new Ee(u,S,{type:We,depthBuffer:!1,stencilBuffer:!1}));let P=s===!0&&T.some(C=>C.needsDepthTexture===!0);P!==(o.depthTexture!==null)&&(P===!0&&c===null&&(c=new Mn(u,S),r===!0&&(c.format=Un,c.type=Li)),o.dispose(),o.depthTexture=P?c:null,o.resolveDepthBuffer=P,o.storeMultisampledDepthBuffer=P);for(let C=0;C<T.length;C++){let v=T[C];v.setSize&&v.setSize(u,S),P&&v.needsDepthTexture===!0&&v.setDepthTexture&&v.setDepthTexture(c)}},this.begin=function(w,u){if(f||w.toneMapping===un&&T.length===0)return!1;if(y=u,u!==null){let S=u.width,P=u.height;(o.width!==S||o.height!==P)&&this.setSize(S,P)}return M===!1&&w.setRenderTarget(o),p=w.toneMapping,w.toneMapping=un,!0},this.hasRenderPass=function(){return M},this.end=function(w){w.toneMapping=p,f=!0;let u=performance.now(),S=(u-R)/1e3;R=u;let P=o,C=a;for(let v=0;v<T.length;v++){let I=T[v];I.enabled!==!1&&(I.render(w,C,P,S),I.needsSwap!==!1&&(P=C,C=C===a?l:a))}if(_!==w.outputColorSpace||x!==w.toneMapping){_=w.outputColorSpace,x=w.toneMapping,g.defines={},qt.getTransfer(_)===Kt&&(g.defines.SRGB_TRANSFER="");let v=S0[x];v&&(g.defines[v]=""),g.needsUpdate=!0}g.uniforms.tDiffuse.value=P.texture,w.setRenderTarget(y),w.render(d,m),y=null,f=!1},this.isCompositing=function(){return f},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),g.dispose()}}var gu=new ze,_u=new Mn(1,1),xu=new Ns(1),vu=new Es,yu=new to,Mu=new Ls,Zh=[],Jh=[],Kh=new Float32Array(16),jh=new Float32Array(9),Qh=new Float32Array(4);function ms(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Zh[s];if(r===void 0&&(r=new Float32Array(s),Zh[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function we(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Ae(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function ha(i,t){let e=Jh[t];e===void 0&&(e=new Int32Array(t),Jh[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function w0(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function A0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(we(e,t))return;i.uniform2fv(this.addr,t),Ae(e,t)}}function T0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(we(e,t))return;i.uniform3fv(this.addr,t),Ae(e,t)}}function E0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(we(e,t))return;i.uniform4fv(this.addr,t),Ae(e,t)}}function C0(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(we(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Ae(e,t)}else{if(we(e,n))return;Qh.set(n),i.uniformMatrix2fv(this.addr,!1,Qh),Ae(e,n)}}function R0(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(we(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Ae(e,t)}else{if(we(e,n))return;jh.set(n),i.uniformMatrix3fv(this.addr,!1,jh),Ae(e,n)}}function P0(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(we(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Ae(e,t)}else{if(we(e,n))return;Kh.set(n),i.uniformMatrix4fv(this.addr,!1,Kh),Ae(e,n)}}function I0(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function L0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(we(e,t))return;i.uniform2iv(this.addr,t),Ae(e,t)}}function D0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(we(e,t))return;i.uniform3iv(this.addr,t),Ae(e,t)}}function N0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(we(e,t))return;i.uniform4iv(this.addr,t),Ae(e,t)}}function U0(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function F0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(we(e,t))return;i.uniform2uiv(this.addr,t),Ae(e,t)}}function O0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(we(e,t))return;i.uniform3uiv(this.addr,t),Ae(e,t)}}function B0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(we(e,t))return;i.uniform4uiv(this.addr,t),Ae(e,t)}}function ua(i){return i.version===0&&(i.compareFunction=Dl,i.needsUpdate=!0),i}function z0(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=ua(_u):r=gu,e.setTexture2D(t||r,s)}function k0(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||yu,s)}function G0(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=ua(xu):r=Mu,e.setTextureCube(t||r,s)}function V0(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||vu,s)}function H0(i){switch(i){case 5126:return w0;case 35664:return A0;case 35665:return T0;case 35666:return E0;case 35674:return C0;case 35675:return R0;case 35676:return P0;case 5124:case 35670:return I0;case 35667:case 35671:return L0;case 35668:case 35672:return D0;case 35669:case 35673:return N0;case 5125:return U0;case 36294:return F0;case 36295:return O0;case 36296:return B0;case 35678:case 36198:case 36298:case 36306:case 35682:return z0;case 35679:case 36299:case 36307:return k0;case 35680:case 36300:case 36308:case 36293:return G0;case 36289:case 36303:case 36311:case 36292:return V0}}function W0(i,t){i.uniform1fv(this.addr,t)}function X0(i,t){let e=ms(t,this.size,2);i.uniform2fv(this.addr,e)}function q0(i,t){let e=ms(t,this.size,3);i.uniform3fv(this.addr,e)}function Y0(i,t){let e=ms(t,this.size,4);i.uniform4fv(this.addr,e)}function $0(i,t){let e=ms(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Z0(i,t){let e=ms(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function J0(i,t){let e=ms(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function K0(i,t){i.uniform1iv(this.addr,t)}function j0(i,t){i.uniform2iv(this.addr,t)}function Q0(i,t){i.uniform3iv(this.addr,t)}function tg(i,t){i.uniform4iv(this.addr,t)}function eg(i,t){i.uniform1uiv(this.addr,t)}function ng(i,t){i.uniform2uiv(this.addr,t)}function ig(i,t){i.uniform3uiv(this.addr,t)}function sg(i,t){i.uniform4uiv(this.addr,t)}function rg(i,t,e){let n=this.cache,s=t.length,r=ha(e,s);we(n,r)||(i.uniform1iv(this.addr,r),Ae(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=ua(_u):o=gu;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function og(i,t,e){let n=this.cache,s=t.length,r=ha(e,s);we(n,r)||(i.uniform1iv(this.addr,r),Ae(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||yu,r[o])}function ag(i,t,e){let n=this.cache,s=t.length,r=ha(e,s);we(n,r)||(i.uniform1iv(this.addr,r),Ae(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=ua(xu):o=Mu;for(let a=0;a!==s;++a)e.setTextureCube(t[a]||o,r[a])}function lg(i,t,e){let n=this.cache,s=t.length,r=ha(e,s);we(n,r)||(i.uniform1iv(this.addr,r),Ae(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||vu,r[o])}function cg(i){switch(i){case 5126:return W0;case 35664:return X0;case 35665:return q0;case 35666:return Y0;case 35674:return $0;case 35675:return Z0;case 35676:return J0;case 5124:case 35670:return K0;case 35667:case 35671:return j0;case 35668:case 35672:return Q0;case 35669:case 35673:return tg;case 5125:return eg;case 36294:return ng;case 36295:return ig;case 36296:return sg;case 35678:case 36198:case 36298:case 36306:case 35682:return rg;case 35679:case 36299:case 36307:return og;case 35680:case 36300:case 36308:case 36293:return ag;case 36289:case 36303:case 36311:case 36292:return lg}}var Zl=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=H0(e.type)}},Jl=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=cg(e.type)}},Kl=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},ql=/(\w+)(\])?(\[|\.)?/g;function tu(i,t){i.seq.push(t),i.map[t.id]=t}function hg(i,t,e){let n=i.name,s=n.length;for(ql.lastIndex=0;;){let r=ql.exec(n),o=ql.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){tu(e,c===void 0?new Zl(a,i,t):new Jl(a,i,t));break}else{let g=e.map[a];g===void 0&&(g=new Kl(a),tu(e,g)),e=g}}}var ds=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);hg(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function eu(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var ug=37297,dg=0;function fg(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var nu=new Ut;function pg(i){qt._getMatrix(nu,qt.workingColorSpace,i);let t=`mat3( ${nu.elements.map(e=>e.toFixed(4))} )`;switch(qt.getTransfer(i)){case As:return[t,"LinearTransferOETF"];case Kt:return[t,"sRGBTransferOETF"];default:return Nt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function iu(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+fg(i.getShaderSource(t),a)}else return r}function mg(i,t){let e=pg(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var gg={[ml]:"Linear",[gl]:"Reinhard",[_l]:"Cineon",[xl]:"ACESFilmic",[yl]:"AgX",[Ml]:"Neutral",[vl]:"Custom"};function _g(i,t){let e=gg[t];return e===void 0?(Nt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var oa=new V;function xg(){qt.getLuminanceCoefficients(oa);let i=oa.x.toFixed(4),t=oa.y.toFixed(4),e=oa.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function vg(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(nr).join(`
`)}function yg(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Mg(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function nr(i){return i!==""}function su(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function ru(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Sg=/^[ \t]*#include +<([\w\d./]+)>/gm;function jl(i){return i.replace(Sg,bg)}function bg(i,t){let e=Gt[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return jl(e)}var wg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ou(i){return i.replace(wg,Ag)}function Ag(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function au(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var Tg={[Ri]:"SHADOWMAP_TYPE_PCF",[hs]:"SHADOWMAP_TYPE_VSM"};function Eg(i){return Tg[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Cg={[hi]:"ENVMAP_MODE_REFRACTION"};function Rg(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Cg[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Pg={[pl]:"ENVMAP_BLENDING_MULTIPLY",[Mh]:"ENVMAP_BLENDING_MIX",[Sh]:"ENVMAP_BLENDING_ADD"};function Ig(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Pg[i.combine]||"ENVMAP_BLENDING_NONE"}function Lg(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=Eg(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Rg(e),g=Ig(e),d=vg(e),m=yg(r),_=s.createProgram(),x,f,p=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(nr).join(`
`),x.length>0&&(x+=`
`),f=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(nr).join(`
`),f.length>0&&(f+=`
`)):(x=[au(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(nr).join(`
`),f=[au(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+g:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==un?"#define TONE_MAPPING":"",e.toneMapping!==un?Gt.tonemapping_pars_fragment:"",e.toneMapping!==un?_g("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Gt.colorspace_pars_fragment,mg("linearToOutputTexel",e.outputColorSpace),xg(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(nr).join(`
`)),o=jl(o),o=su(o,e),o=ru(o,e),a=jl(a),a=su(a,e),a=ru(a,e),o=ou(o),a=ou(a),e.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,x=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,f=["#define varying in",e.glslVersion===Nl?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Nl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let y=p+x+o,T=p+f+a,M=eu(s,s.VERTEX_SHADER,y),R=eu(s,s.FRAGMENT_SHADER,T);s.attachShader(_,M),s.attachShader(_,R),e.index0AttributeName!==void 0?s.bindAttribLocation(_,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function w(C){if(i.debug.checkShaderErrors){let v=s.getProgramInfoLog(_)||"",I=s.getShaderInfoLog(M)||"",A=s.getShaderInfoLog(R)||"",D=v.trim(),U=I.trim(),F=A.trim(),B=!0,z=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(B=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,M,R);else{let H=iu(s,M,"vertex"),G=iu(s,R,"fragment");Rt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+D+`
`+H+`
`+G)}else D!==""?Nt("WebGLProgram: Program Info Log:",D):(U===""||F==="")&&(z=!1);z&&(C.diagnostics={runnable:B,programLog:D,vertexShader:{log:U,prefix:x},fragmentShader:{log:F,prefix:f}})}s.deleteShader(M),s.deleteShader(R),u=new ds(s,_),S=Mg(s,_)}let u;this.getUniforms=function(){return u===void 0&&w(this),u};let S;this.getAttributes=function(){return S===void 0&&w(this),S};let P=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=s.getProgramParameter(_,ug)),P},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=dg++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=M,this.fragmentShader=R,this}var Dg=0,Ql=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new tc(t),e.set(t,n)),n}},tc=class{constructor(t){this.id=Dg++,this.code=t,this.usedTimes=0}};function Ng(i){return i===ui||i===js||i===Qs}function Ug(i,t,e,n,s,r){let o=new ns,a=new Ql,l=new Set,c=[],h=new Map,g=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(u){return l.add(u),u===0?"uv":`uv${u}`}function _(u,S,P,C,v,I){let A=C.fog,D=v.geometry,U=u.isMeshStandardMaterial||u.isMeshLambertMaterial||u.isMeshPhongMaterial?C.environment:null,F=u.isMeshStandardMaterial||u.isMeshLambertMaterial&&!u.envMap||u.isMeshPhongMaterial&&!u.envMap,B=t.get(u.envMap||U,F),z=d[u.type],H=n.precision;u.precision!==null&&(H=n.getMaxPrecision(u.precision),H!==u.precision&&Nt("WebGLProgram.getParameters:",u.precision,"not supported, using",H,"instead."));let G=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,Z=G!==void 0?G.length:0,it=0;D.morphAttributes.position!==void 0&&(it=1),D.morphAttributes.normal!==void 0&&(it=2),D.morphAttributes.color!==void 0&&(it=3);let vt,q,st,ct;if(z){let gt=On[z];vt=gt.vertexShader,q=gt.fragmentShader}else{vt=u.vertexShader,q=u.fragmentShader;let gt=a.getVertexShaderStage(u),kt=a.getFragmentShaderStage(u);a.update(u,gt,kt),st=gt.id,ct=kt.id}let bt=i.getRenderTarget(),rt=i.state.buffers.depth.getReversed(),Et=v.isInstancedMesh===!0,ue=v.isBatchedMesh===!0,Ct=!!u.map,Zt=!!u.matcap,ne=!!B,Vt=ne&&B.isPMREMTexture===!0,ve=!!u.aoMap,fe=!!u.lightMap,sn=!!u.bumpMap&&u.wireframe===!1,ae=!!u.normalMap,fn=!!u.displacementMap,Ce=!!u.emissiveMap,Ye=!!u.metalnessMap,rn=!!u.roughnessMap,on=u.anisotropy>0,k=u.clearcoat>0,an=u.diffuseRoughness>0,le=u.dispersion>0,ce=u.retroreflectivity>0,ht=u.iridescence>0,Se=u.sheen>0,Pt=u.transmission>0,Ot=on&&!!u.anisotropyMap,L=k&&!!u.clearcoatMap,b=k&&!!u.clearcoatNormalMap,W=k&&!!u.clearcoatRoughnessMap,tt=an&&!!u.diffuseRoughnessMap,Q=ht&&!!u.iridescenceMap,at=ht&&!!u.iridescenceThicknessMap,ut=Se&&!!u.sheenColorMap,K=Se&&!!u.sheenRoughnessMap,j=!!u.specularMap,lt=!!u.specularColorMap,yt=!!u.specularIntensityMap,N=Pt&&!!u.transmissionMap,J=Pt&&!!u.thicknessMap,et=!!u.gradientMap,ot=!!u.alphaMap,pt=u.alphaTest>0,mt=!!u.alphaHash,It=!!u.extensions,nt=un;u.toneMapped&&(bt===null||bt.isXRRenderTarget===!0)&&(nt=i.toneMapping);let zt=Vt?B.isCompressedCubeTexture?B.image[0].mipmaps:B.mipmaps:null,At={shaderID:z,shaderType:u.type,shaderName:u.name,vertexShader:vt,fragmentShader:q,defines:u.defines,customVertexShaderID:st,customFragmentShaderID:ct,isRawShaderMaterial:u.isRawShaderMaterial===!0,glslVersion:u.glslVersion,precision:H,batching:ue,batchingColor:ue&&v._colorsTexture!==null,instancing:Et,instancingColor:Et&&v.instanceColor!==null,instancingMorph:Et&&v.morphTexture!==null,outputColorSpace:bt===null?i.outputColorSpace:bt.isXRRenderTarget===!0?bt.texture.colorSpace:qt.workingColorSpace,alphaToCoverage:!!u.alphaToCoverage,map:Ct,matcap:Zt,envMap:ne,envMapMode:ne&&B.mapping,envMapPMREM:Vt,envMapMaxLod:Vt?zt.length-1:null,envMapSize:Vt?zt[0].width:null,aoMap:ve,lightMap:fe,bumpMap:sn,normalMap:ae,displacementMap:fn,emissiveMap:Ce,normalMapObjectSpace:ae&&u.normalMapType===Ah,normalMapTangentSpace:ae&&u.normalMapType===ia,packedNormalMap:ae&&u.normalMapType===ia&&Ng(u.normalMap.format),metalnessMap:Ye,roughnessMap:rn,anisotropy:on,anisotropyMap:Ot,clearcoat:k,clearcoatMap:L,clearcoatNormalMap:b,clearcoatRoughnessMap:W,diffuseRoughness:an,diffuseRoughnessMap:tt,dispersion:le,retroreflection:ce,iridescence:ht,iridescenceMap:Q,iridescenceThicknessMap:at,sheen:Se,sheenColorMap:ut,sheenRoughnessMap:K,specularMap:j,specularColorMap:lt,specularIntensityMap:yt,transmission:Pt,transmissionMap:N,thicknessMap:J,gradientMap:et,opaque:u.transparent===!1&&u.blending===ci&&u.alphaToCoverage===!1,alphaMap:ot,alphaTest:pt,alphaHash:mt,combine:u.combine,mapUv:Ct&&m(u.map.channel),aoMapUv:ve&&m(u.aoMap.channel),lightMapUv:fe&&m(u.lightMap.channel),bumpMapUv:sn&&m(u.bumpMap.channel),normalMapUv:ae&&m(u.normalMap.channel),displacementMapUv:fn&&m(u.displacementMap.channel),emissiveMapUv:Ce&&m(u.emissiveMap.channel),metalnessMapUv:Ye&&m(u.metalnessMap.channel),roughnessMapUv:rn&&m(u.roughnessMap.channel),anisotropyMapUv:Ot&&m(u.anisotropyMap.channel),clearcoatMapUv:L&&m(u.clearcoatMap.channel),clearcoatNormalMapUv:b&&m(u.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:W&&m(u.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:tt&&m(u.diffuseRoughnessMap.channel),iridescenceMapUv:Q&&m(u.iridescenceMap.channel),iridescenceThicknessMapUv:at&&m(u.iridescenceThicknessMap.channel),sheenColorMapUv:ut&&m(u.sheenColorMap.channel),sheenRoughnessMapUv:K&&m(u.sheenRoughnessMap.channel),specularMapUv:j&&m(u.specularMap.channel),specularColorMapUv:lt&&m(u.specularColorMap.channel),specularIntensityMapUv:yt&&m(u.specularIntensityMap.channel),transmissionMapUv:N&&m(u.transmissionMap.channel),thicknessMapUv:J&&m(u.thicknessMap.channel),alphaMapUv:ot&&m(u.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&(ae||on),vertexNormals:!!D.attributes.normal,vertexColors:u.vertexColors,vertexAlphas:u.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,pointsUvs:v.isPoints===!0&&!!D.attributes.uv&&(Ct||ot),fog:!!A,useFog:u.fog===!0,fogExp2:!!A&&A.isFogExp2,flatShading:u.wireframe===!1&&(u.flatShading===!0||D.attributes.normal===void 0&&ae===!1&&(u.isMeshLambertMaterial||u.isMeshPhongMaterial||u.isMeshStandardMaterial||u.isMeshPhysicalMaterial)),sizeAttenuation:u.sizeAttenuation===!0,logarithmicDepthBuffer:g,reversedDepthBuffer:rt,skinning:v.isSkinnedMesh===!0,hasPositionAttribute:D.attributes.position!==void 0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:Z,morphTextureStride:it,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbeGrids:I.filter(gt=>gt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:u.dithering,shadowMapEnabled:i.shadowMap.enabled&&P.length>0,shadowMapType:i.shadowMap.type,toneMapping:nt,decodeVideoTexture:Ct&&u.map.isVideoTexture===!0&&qt.getTransfer(u.map.colorSpace)===Kt,decodeVideoTextureEmissive:Ce&&u.emissiveMap.isVideoTexture===!0&&qt.getTransfer(u.emissiveMap.colorSpace)===Kt,premultipliedAlpha:u.premultipliedAlpha,doubleSided:u.side===He,flipSided:u.side===ke,useDepthPacking:u.depthPacking>=0,depthPacking:u.depthPacking||0,index0AttributeName:u.index0AttributeName,extensionClipCullDistance:It&&u.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(It&&u.extensions.multiDraw===!0||ue)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:u.customProgramCacheKey()};return At.vertexUv1s=l.has(1),At.vertexUv2s=l.has(2),At.vertexUv3s=l.has(3),l.clear(),At}function x(u){let S=[];if(u.shaderID?S.push(u.shaderID):(S.push(u.customVertexShaderID),S.push(u.customFragmentShaderID)),u.defines!==void 0)for(let P in u.defines)S.push(P),S.push(u.defines[P]);return u.isRawShaderMaterial===!1&&(f(S,u),p(S,u)),S.push(u.customProgramCacheKey),S.join()}function f(u,S){u.push(S.precision),u.push(S.outputColorSpace),u.push(S.envMapMode),u.push(S.envMapPMREM),u.push(S.envMapMaxLod),u.push(S.envMapSize),u.push(S.mapUv),u.push(S.alphaMapUv),u.push(S.lightMapUv),u.push(S.aoMapUv),u.push(S.bumpMapUv),u.push(S.normalMapUv),u.push(S.displacementMapUv),u.push(S.emissiveMapUv),u.push(S.metalnessMapUv),u.push(S.roughnessMapUv),u.push(S.anisotropyMapUv),u.push(S.clearcoatMapUv),u.push(S.clearcoatNormalMapUv),u.push(S.clearcoatRoughnessMapUv),u.push(S.diffuseRoughnessMapUv),u.push(S.iridescenceMapUv),u.push(S.iridescenceThicknessMapUv),u.push(S.sheenColorMapUv),u.push(S.sheenRoughnessMapUv),u.push(S.specularMapUv),u.push(S.specularColorMapUv),u.push(S.specularIntensityMapUv),u.push(S.transmissionMapUv),u.push(S.thicknessMapUv),u.push(S.combine),u.push(S.fogExp2),u.push(S.sizeAttenuation),u.push(S.morphTargetsCount),u.push(S.numSunLights),u.push(S.numDirLights),u.push(S.numPointLights),u.push(S.numSpotLights),u.push(S.numSpotLightMaps),u.push(S.numHemiLights),u.push(S.numRectAreaLights),u.push(S.numSunLightShadows),u.push(S.numDirLightShadows),u.push(S.numPointLightShadows),u.push(S.numSpotLightShadows),u.push(S.numSpotLightShadowsWithMaps),u.push(S.numLightProbeGrids),u.push(S.shadowMapType),u.push(S.toneMapping),u.push(S.numClippingPlanes),u.push(S.numClipIntersection),u.push(S.depthPacking)}function p(u,S){o.disableAll(),S.instancing&&o.enable(0),S.instancingColor&&o.enable(1),S.instancingMorph&&o.enable(2),S.matcap&&o.enable(3),S.envMap&&o.enable(4),S.normalMapObjectSpace&&o.enable(5),S.normalMapTangentSpace&&o.enable(6),S.clearcoat&&o.enable(7),S.iridescence&&o.enable(8),S.alphaTest&&o.enable(9),S.vertexColors&&o.enable(10),S.vertexAlphas&&o.enable(11),S.vertexUv1s&&o.enable(12),S.vertexUv2s&&o.enable(13),S.vertexUv3s&&o.enable(14),S.vertexTangents&&o.enable(15),S.anisotropy&&o.enable(16),S.alphaHash&&o.enable(17),S.batching&&o.enable(18),S.dispersion&&o.enable(19),S.retroreflection&&o.enable(24),S.diffuseRoughness&&o.enable(25),S.batchingColor&&o.enable(20),S.gradientMap&&o.enable(21),S.packedNormalMap&&o.enable(22),S.vertexNormals&&o.enable(23),u.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.reversedDepthBuffer&&o.enable(4),S.skinning&&o.enable(5),S.morphTargets&&o.enable(6),S.morphNormals&&o.enable(7),S.morphColors&&o.enable(8),S.premultipliedAlpha&&o.enable(9),S.shadowMapEnabled&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),S.decodeVideoTextureEmissive&&o.enable(20),S.alphaToCoverage&&o.enable(21),S.numLightProbeGrids>0&&o.enable(22),S.hasPositionAttribute&&o.enable(23),u.push(o.mask)}function y(u){let S=d[u.type],P;if(S){let C=On[S];P=Vh.clone(C.uniforms)}else P=u.uniforms;return P}function T(u,S){let P=h.get(S);return P!==void 0?++P.usedTimes:(P=new Lg(i,S,u,s),c.push(P),h.set(S,P)),P}function M(u){if(--u.usedTimes===0){let S=c.indexOf(u);c[S]=c[c.length-1],c.pop(),h.delete(u.cacheKey),u.destroy()}}function R(u){a.remove(u)}function w(){a.dispose()}return{getParameters:_,getProgramCacheKey:x,getUniforms:y,acquireProgram:T,releaseProgram:M,releaseShaderCache:R,programs:c,dispose:w}}function Fg(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Og(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function lu(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function cu(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(d){let m=0;return d.isInstancedMesh&&(m+=2),d.isSkinnedMesh&&(m+=1),m}function a(d,m,_,x,f,p){let y=i[t];return y===void 0?(y={id:d.id,object:d,geometry:m,material:_,materialVariant:o(d),groupOrder:x,renderOrder:d.renderOrder,z:f,group:p},i[t]=y):(y.id=d.id,y.object=d,y.geometry=m,y.material=_,y.materialVariant=o(d),y.groupOrder=x,y.renderOrder=d.renderOrder,y.z=f,y.group=p),t++,y}function l(d,m,_,x,f,p,y){y.reversedDepth===!0&&(f=-f);let T=a(d,m,_,x,f,p);_.transmission>0?n.push(T):_.transparent===!0?s.push(T):e.push(T)}function c(d,m,_,x,f,p){let y=a(d,m,_,x,f,p);_.transmission>0?n.unshift(y):_.transparent===!0?s.unshift(y):e.unshift(y)}function h(d,m){e.length>1&&e.sort(d||Og),n.length>1&&n.sort(m||lu),s.length>1&&s.sort(m||lu)}function g(){for(let d=t,m=i.length;d<m;d++){let _=i[d];if(_.id===null)break;_.id=null,_.object=null,_.geometry=null,_.material=null,_.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:g,sort:h}}function Bg(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new cu,i.set(n,[o])):s>=r.length?(o=new cu,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function zg(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new V,color:new Ft};break;case"SpotLight":e={position:new V,direction:new V,color:new Ft,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new V,color:new Ft,distance:0,decay:0};break;case"HemisphereLight":e={direction:new V,skyColor:new Ft,groundColor:new Ft};break;case"RectAreaLight":e={color:new Ft,position:new V,halfWidth:new V,halfHeight:new V};break}return i[t.id]=e,e}}}function kg(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Bt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Bt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Bt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var Gg=0;function Vg(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Hg(i){let t=new zg,e=kg(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new V,r=new Ht,o=new Ht;function a(c){let h=0,g=0,d=0,m=0,_=0,x=0,f=0,p=0,y=0,T=0,M=0,R=0,w=0,u=0,S=0,P=0;c.sort(Vg);for(let v=0,I=c.length;v<I;v++){let A=c[v],D=A.color,U=A.intensity,F=A.distance,B=null;if(A.shadow&&A.shadow.map&&(A.shadow.map.texture.format===ui?B=A.shadow.map.texture:B=A.shadow.map.depthTexture||A.shadow.map.texture),A.isAmbientLight)h+=D.r*U,g+=D.g*U,d+=D.b*U;else if(A.isSunLight){let z=t.get(A);if(z.color.copy(A.color).multiplyScalar(A.intensity),A.castShadow){let H=A.shadow,G=e.get(A);G.shadowIntensity=H.intensity,G.shadowBias=H.bias,G.shadowNormalBias=H.normalBias,G.shadowRadius=H.radius,G.shadowMapSize.copy(H.mapSize).multiply(H.getFrameExtents()),n.sunShadow[_]=G,n.sunShadowMap[_]=B;let Z=H.getViewportCount();for(let it=0;it<Z;it++)n.sunShadowMatrix[x+it]=H.getMatrix(it),n.sunShadowCascade[x+it]=H._cascadeData[it];x+=Z,_++}n.sun[m]=z,m++}else if(A.isDirectionalLight){let z=t.get(A);if(z.color.copy(A.color).multiplyScalar(A.intensity),A.castShadow){let H=A.shadow,G=e.get(A);G.shadowIntensity=H.intensity,G.shadowBias=H.bias,G.shadowNormalBias=H.normalBias,G.shadowRadius=H.radius,G.shadowMapSize=H.mapSize,n.directionalShadow[f]=G,n.directionalShadowMap[f]=B,n.directionalShadowMatrix[f]=A.shadow.matrix,R++}n.directional[f]=z,f++}else if(A.isSpotLight){let z=t.get(A);z.position.setFromMatrixPosition(A.matrixWorld),z.color.copy(D).multiplyScalar(U),z.distance=F,z.coneCos=Math.cos(A.angle),z.penumbraCos=Math.cos(A.angle*(1-A.penumbra)),z.decay=A.decay,n.spot[y]=z;let H=A.shadow;if(A.map&&(n.spotLightMap[S]=A.map,S++,H.updateMatrices(A),A.castShadow&&P++),n.spotLightMatrix[y]=H.matrix,A.castShadow){let G=e.get(A);G.shadowIntensity=H.intensity,G.shadowBias=H.bias,G.shadowNormalBias=H.normalBias,G.shadowRadius=H.radius,G.shadowMapSize=H.mapSize,n.spotShadow[y]=G,n.spotShadowMap[y]=B,u++}y++}else if(A.isRectAreaLight){let z=t.get(A);z.color.copy(D).multiplyScalar(U),z.halfWidth.set(A.width*.5,0,0),z.halfHeight.set(0,A.height*.5,0),n.rectArea[T]=z,T++}else if(A.isPointLight){let z=t.get(A);if(z.color.copy(A.color).multiplyScalar(A.intensity),z.distance=A.distance,z.decay=A.decay,A.castShadow){let H=A.shadow,G=e.get(A);G.shadowIntensity=H.intensity,G.shadowBias=H.bias,G.shadowNormalBias=H.normalBias,G.shadowRadius=H.radius,G.shadowMapSize=H.mapSize,G.shadowCameraNear=H.camera.near,G.shadowCameraFar=H.camera.far,n.pointShadow[p]=G,n.pointShadowMap[p]=B,n.pointShadowMatrix[p]=A.shadow.matrix,w++}n.point[p]=z,p++}else if(A.isHemisphereLight){let z=t.get(A);z.skyColor.copy(A.color).multiplyScalar(U),z.groundColor.copy(A.groundColor).multiplyScalar(U),n.hemi[M]=z,M++}}T>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=_t.LTC_FLOAT_1,n.rectAreaLTC2=_t.LTC_FLOAT_2):(n.rectAreaLTC1=_t.LTC_HALF_1,n.rectAreaLTC2=_t.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=g,n.ambient[2]=d;let C=n.hash;(C.sunLength!==m||C.directionalLength!==f||C.pointLength!==p||C.spotLength!==y||C.rectAreaLength!==T||C.hemiLength!==M||C.numSunShadows!==_||C.numDirectionalShadows!==R||C.numPointShadows!==w||C.numSpotShadows!==u||C.numSpotMaps!==S)&&(n.sun.length=m,n.directional.length=f,n.spot.length=y,n.rectArea.length=T,n.point.length=p,n.hemi.length=M,n.sunShadow.length=_,n.sunShadowMap.length=_,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=R,n.directionalShadowMap.length=R,n.directionalShadowMatrix.length=R,n.pointShadow.length=w,n.pointShadowMap.length=w,n.pointShadowMatrix.length=w,n.spotShadow.length=u,n.spotShadowMap.length=u,n.spotLightMatrix.length=u+S-P,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=P,C.sunLength=m,C.directionalLength=f,C.pointLength=p,C.spotLength=y,C.rectAreaLength=T,C.hemiLength=M,C.numSunShadows=_,C.numDirectionalShadows=R,C.numPointShadows=w,C.numSpotShadows=u,C.numSpotMaps=S,n.version=Gg++)}function l(c,h){let g=0,d=0,m=0,_=0,x=0,f=0,p=h.matrixWorldInverse;for(let y=0,T=c.length;y<T;y++){let M=c[y];if(M.isSunLight){let R=n.sun[g];R.direction.setFromMatrixPosition(M.matrixWorld),R.direction.transformDirection(p),g++}else if(M.isDirectionalLight){let R=n.directional[d];R.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),R.direction.sub(s),R.direction.transformDirection(p),d++}else if(M.isSpotLight){let R=n.spot[_];R.position.setFromMatrixPosition(M.matrixWorld),R.position.applyMatrix4(p),R.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),R.direction.sub(s),R.direction.transformDirection(p),_++}else if(M.isRectAreaLight){let R=n.rectArea[x];R.position.setFromMatrixPosition(M.matrixWorld),R.position.applyMatrix4(p),o.identity(),r.copy(M.matrixWorld),r.premultiply(p),o.extractRotation(r),R.halfWidth.set(M.width*.5,0,0),R.halfHeight.set(0,M.height*.5,0),R.halfWidth.applyMatrix4(o),R.halfHeight.applyMatrix4(o),x++}else if(M.isPointLight){let R=n.point[m];R.position.setFromMatrixPosition(M.matrixWorld),R.position.applyMatrix4(p),m++}else if(M.isHemisphereLight){let R=n.hemi[f];R.direction.setFromMatrixPosition(M.matrixWorld),R.direction.transformDirection(p),f++}}}return{setup:a,setupView:l,state:n}}function hu(i){let t=new Hg(i),e=[],n=[],s=[];function r(g){h.camera=g,e.length=0,n.length=0,s.length=0}function o(g){g.isLightProbeGrid?s.push(g):e.push(g)}function a(g){n.push(g)}function l(){t.setup(e),s.sort((g,d)=>g.priority-d.priority||g.id-d.id)}function c(g){t.setupView(e,g)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function Wg(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new hu(i),t.set(s,[a])):r>=o.length?(a=new hu(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var Xg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,qg=`uniform sampler2D shadow_pass;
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
}`,Yg=[new V(1,0,0),new V(-1,0,0),new V(0,1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1)],$g=[new V(0,-1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1),new V(0,-1,0),new V(0,-1,0)],uu=new Ht,er=new V,Yl=new V;function Zg(i,t,e){let n=new ri,s=new Bt,r=new Bt,o=new te,a=new so,l=new ro,c={},h=e.maxTextureSize,g={[Nn]:ke,[ke]:Nn,[He]:He},d=new xe({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Bt},radius:{value:4}},vertexShader:Xg,fragmentShader:qg}),m=d.clone();m.defines.HORIZONTAL_PASS=1;let _=new Ve;_.setAttribute("position",new me(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new _e(_,d),f=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ri;let p=this.type;this.render=function(w,u,S){if(f.enabled===!1||f.autoUpdate===!1&&f.needsUpdate===!1||w.length===0)return;this.type===nh&&(Nt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ri);let P=i.getRenderTarget(),C=i.getActiveCubeFace(),v=i.getActiveMipmapLevel(),I=i.state;I.setBlending(Pi),I.buffers.depth.getReversed()===!0?I.buffers.color.setClear(0,0,0,0):I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);let A=p!==this.type;A&&u.traverse(function(D){D.material&&(Array.isArray(D.material)?D.material.forEach(U=>U.needsUpdate=!0):D.material.needsUpdate=!0)});for(let D=0,U=w.length;D<U;D++){let F=w[D],B=F.shadow;if(B===void 0){Nt("WebGLShadowMap:",F,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;s.copy(B.mapSize);let z=B.getFrameExtents();s.multiply(z),r.copy(B.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/z.x),s.x=r.x*z.x,B.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/z.y),s.y=r.y*z.y,B.mapSize.y=r.y));let H=i.state.buffers.depth.getReversed();if(B.camera._reversedDepth=H,B.map===null||A===!0){if(B.map!==null&&(B.map.depthTexture!==null&&(B.map.depthTexture.dispose(),B.map.depthTexture=null),B.map.dispose()),this.type===hs){if(F.isPointLight){Nt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}B.map=new Ee(s.x,s.y,{format:ui,type:We,minFilter:ge,magFilter:ge,generateMipmaps:!1}),B.map.texture.name=F.name+".shadowMap",B.map.depthTexture=new Mn(s.x,s.y,dn),B.map.depthTexture.name=F.name+".shadowMapDepth",B.map.depthTexture.format=In,B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=Qt,B.map.depthTexture.magFilter=Qt}else F.isPointLight?(B.map=new ir(s.x),B.map.depthTexture=new Ns(s.x,en)):(B.map=new Ee(s.x,s.y),B.map.depthTexture=new Mn(s.x,s.y,en)),B.map.depthTexture.name=F.name+".shadowMap",B.map.depthTexture.format=In,this.type===Ri?(B.map.depthTexture.compareFunction=H?Ll:Il,B.map.depthTexture.minFilter=ge,B.map.depthTexture.magFilter=ge):(B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=Qt,B.map.depthTexture.magFilter=Qt);B.camera.updateProjectionMatrix()}B.map.isWebGLCubeRenderTarget!==!0&&(B.map.width!==s.x||B.map.height!==s.y)&&B.map.setSize(s.x,s.y);let G=B.map.isWebGLCubeRenderTarget?6:B.getViewportCount();F.isPointLight!==!0&&B.updateMatrices(F,S);let Z=(B.camera.layers.mask&4294967294)!==0?B.camera.layers:S.layers;for(let it=0;it<G;it++){let vt=B.getCamera(it);if(F.isPointLight){let q=B.camera,st=B.matrix,ct=F.distance||q.far;ct!==q.far&&(q.far=ct,q.updateProjectionMatrix()),er.setFromMatrixPosition(F.matrixWorld),q.position.copy(er),Yl.copy(q.position),Yl.add(Yg[it]),q.up.copy($g[it]),q.lookAt(Yl),q.updateMatrixWorld(),st.makeTranslation(-er.x,-er.y,-er.z),uu.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),B._frustum.setFromProjectionMatrix(uu,q.coordinateSystem,q.reversedDepth)}if(B.map.isWebGLCubeRenderTarget)i.setRenderTarget(B.map,it),i.clear();else{it===0&&(i.setRenderTarget(B.map),i.clear());let q=B.getViewport(it);o.set(r.x*q.x,r.y*q.y,r.x*q.z,r.y*q.w),I.viewport(o)}n=B.getFrustum(it),M(u,S,vt,F,Z,this.type)}B.isPointLightShadow!==!0&&this.type===hs&&y(B,S),B.needsUpdate=!1}p=this.type,f.needsUpdate=!1,i.setRenderTarget(P,C,v)};function y(w,u){let S=t.update(x);d.defines.VSM_SAMPLES!==w.blurSamples&&(d.defines.VSM_SAMPLES=w.blurSamples,m.defines.VSM_SAMPLES=w.blurSamples,d.needsUpdate=!0,m.needsUpdate=!0),w.mapPass===null?w.mapPass=new Ee(s.x,s.y,{format:ui,type:We}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),d.uniforms.shadow_pass.value=w.map.depthTexture,d.uniforms.resolution.value.set(w.map.width,w.map.height),d.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(u,null,S,d,x,null),m.uniforms.shadow_pass.value=w.mapPass.texture,m.uniforms.resolution.value.set(w.map.width,w.map.height),m.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(u,null,S,m,x,null)}function T(w,u,S,P){let C=null,v=S.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(v!==void 0)C=v;else if(C=S.isPointLight===!0?l:a,i.localClippingEnabled&&u.clipShadows===!0&&Array.isArray(u.clippingPlanes)&&u.clippingPlanes.length!==0||u.displacementMap&&u.displacementScale!==0||u.alphaMap&&u.alphaTest>0||u.map&&u.alphaTest>0||u.alphaToCoverage===!0){let I=C.uuid,A=u.uuid,D=c[I];D===void 0&&(D={},c[I]=D);let U=D[A];U===void 0&&(U=C.clone(),D[A]=U,u.addEventListener("dispose",R)),C=U}if(C.visible=u.visible,C.wireframe=u.wireframe,P===hs?C.side=u.shadowSide!==null?u.shadowSide:u.side:C.side=u.shadowSide!==null?u.shadowSide:g[u.side],C.alphaMap=u.alphaMap,C.alphaTest=u.alphaToCoverage===!0?.5:u.alphaTest,C.map=u.map,C.clipShadows=u.clipShadows,C.clippingPlanes=u.clippingPlanes,C.clipIntersection=u.clipIntersection,C.displacementMap=u.displacementMap,C.displacementScale=u.displacementScale,C.displacementBias=u.displacementBias,C.wireframeLinewidth=u.wireframeLinewidth,C.linewidth=u.linewidth,S.isPointLight===!0&&C.isMeshDistanceMaterial===!0){let I=i.properties.get(C);I.light=S}return C}function M(w,u,S,P,C,v){if(w.visible===!1)return;if(w.layers.test(C)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&v===hs)&&(!w.frustumCulled||w.intersectsFrustum(n))){w.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,w.matrixWorld);let D=t.update(w),U=w.material;if(Array.isArray(U)){let F=D.groups;for(let B=0,z=F.length;B<z;B++){let H=F[B],G=U[H.materialIndex];if(G&&G.visible){let Z=T(w,G,P,v);w.onBeforeShadow(i,w,u,S,D,Z,H),i.renderBufferDirect(S,null,D,Z,w,H),w.onAfterShadow(i,w,u,S,D,Z,H)}}}else if(U.visible){let F=T(w,U,P,v);w.onBeforeShadow(i,w,u,S,D,F,null),i.renderBufferDirect(S,null,D,F,w,null),w.onAfterShadow(i,w,u,S,D,F,null)}}let A=w.children;for(let D=0,U=A.length;D<U;D++)M(A[D],u,S,P,C,v)}function R(w){w.target.removeEventListener("dispose",R);for(let S in c){let P=c[S],C=w.target.uuid;C in P&&(P[C].dispose(),delete P[C])}}}function Jg(i,t){function e(){let N=!1,J=new te,et=null,ot=new te(0,0,0,0);return{setMask:function(pt){et!==pt&&!N&&(i.colorMask(pt,pt,pt,pt),et=pt)},setLocked:function(pt){N=pt},setClear:function(pt,mt,It,nt,zt){zt===!0&&(pt*=nt,mt*=nt,It*=nt),J.set(pt,mt,It,nt),ot.equals(J)===!1&&(i.clearColor(pt,mt,It,nt),ot.copy(J))},reset:function(){N=!1,et=null,ot.set(-1,0,0,0)}}}function n(){let N=!1,J=!1,et=null,ot=null,pt=null;return{setReversed:function(mt){if(J!==mt){let It=t.get("EXT_clip_control");mt?It.clipControlEXT(It.LOWER_LEFT_EXT,It.ZERO_TO_ONE_EXT):It.clipControlEXT(It.LOWER_LEFT_EXT,It.NEGATIVE_ONE_TO_ONE_EXT),J=mt;let nt=pt;pt=null,this.setClear(nt)}},getReversed:function(){return J},setTest:function(mt){mt?rt(i.DEPTH_TEST):Et(i.DEPTH_TEST)},setMask:function(mt){et!==mt&&!N&&(i.depthMask(mt),et=mt)},setFunc:function(mt){if(J&&(mt=Fh[mt]),ot!==mt){switch(mt){case Gr:i.depthFunc(i.NEVER);break;case Vr:i.depthFunc(i.ALWAYS);break;case Hr:i.depthFunc(i.LESS);break;case ji:i.depthFunc(i.LEQUAL);break;case Wr:i.depthFunc(i.EQUAL);break;case Xr:i.depthFunc(i.GEQUAL);break;case qr:i.depthFunc(i.GREATER);break;case Yr:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ot=mt}},setLocked:function(mt){N=mt},setClear:function(mt){pt!==mt&&(pt=mt,J&&(mt=1-mt),i.clearDepth(mt))},reset:function(){N=!1,et=null,ot=null,pt=null,J=!1}}}function s(){let N=!1,J=null,et=null,ot=null,pt=null,mt=null,It=null,nt=null,zt=null;return{setTest:function(At){N||(At?rt(i.STENCIL_TEST):Et(i.STENCIL_TEST))},setMask:function(At){J!==At&&!N&&(i.stencilMask(At),J=At)},setFunc:function(At,gt,kt){(et!==At||ot!==gt||pt!==kt)&&(i.stencilFunc(At,gt,kt),et=At,ot=gt,pt=kt)},setOp:function(At,gt,kt){(mt!==At||It!==gt||nt!==kt)&&(i.stencilOp(At,gt,kt),mt=At,It=gt,nt=kt)},setLocked:function(At){N=At},setClear:function(At){zt!==At&&(i.clearStencil(At),zt=At)},reset:function(){N=!1,J=null,et=null,ot=null,pt=null,mt=null,It=null,nt=null,zt=null}}}let r=new e,o=new n,a=new s,l={},c=new WeakMap,h={},g={},d={},m=new WeakMap,_=[],x=null,f=!1,p=null,y=null,T=null,M=null,R=null,w=null,u=null,S=new Ft(0,0,0),P=0,C=!1,v=null,I=null,A=null,D=null,U=null,F=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),B=!1,z=0,H=i.getParameter(i.VERSION);H.indexOf("WebGL")!==-1?(z=parseFloat(/^WebGL (\d)/.exec(H)[1]),B=z>=1):H.indexOf("OpenGL ES")!==-1&&(z=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),B=z>=2);let G=null,Z={},it=i.getParameter(i.SCISSOR_BOX),vt=i.getParameter(i.VIEWPORT),q=new te().fromArray(it),st=new te().fromArray(vt);function ct(N,J,et,ot){let pt=new Uint8Array(4),mt=i.createTexture();i.bindTexture(N,mt),i.texParameteri(N,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(N,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let It=0;It<et;It++)N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY?i.texImage3D(J,0,i.RGBA,1,1,ot,0,i.RGBA,i.UNSIGNED_BYTE,pt):i.texImage2D(J+It,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,pt);return mt}let bt={};bt[i.TEXTURE_2D]=ct(i.TEXTURE_2D,i.TEXTURE_2D,1),bt[i.TEXTURE_CUBE_MAP]=ct(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),bt[i.TEXTURE_2D_ARRAY]=ct(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),bt[i.TEXTURE_3D]=ct(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),rt(i.DEPTH_TEST),o.setFunc(ji),ae(!1),fn(ll),rt(i.CULL_FACE),fe(Pi);function rt(N){h[N]!==!0&&(i.enable(N),h[N]=!0)}function Et(N){h[N]!==!1&&(i.disable(N),h[N]=!1)}function ue(N,J){return N===i.FRAMEBUFFER?d[i.DRAW_FRAMEBUFFER]===J&&d[i.READ_FRAMEBUFFER]===J?!1:(i.bindFramebuffer(i.FRAMEBUFFER,J),d[i.DRAW_FRAMEBUFFER]=J,d[i.READ_FRAMEBUFFER]=J,!0):d[N]===J?!1:(i.bindFramebuffer(N,J),d[N]=J,!0)}function Ct(N){return N===i.FRAMEBUFFER&&(N=i.DRAW_FRAMEBUFFER),d[N]||null}function Zt(N,J){let et=_,ot=!1;if(N){et=m.get(J),et===void 0&&(et=[],m.set(J,et));let pt=N.textures;if(et.length!==pt.length||et[0]!==i.COLOR_ATTACHMENT0){for(let mt=0,It=pt.length;mt<It;mt++)et[mt]=i.COLOR_ATTACHMENT0+mt;et.length=pt.length,ot=!0}}else et[0]!==i.BACK&&(et[0]=i.BACK,ot=!0);ot&&i.drawBuffers(et)}function ne(N){return x!==N?(i.useProgram(N),x=N,!0):!1}let Vt={[Ii]:i.FUNC_ADD,[sh]:i.FUNC_SUBTRACT,[rh]:i.FUNC_REVERSE_SUBTRACT};Vt[oh]=i.MIN,Vt[ah]=i.MAX;let ve={[lh]:i.ZERO,[ch]:i.ONE,[hh]:i.SRC_COLOR,[dl]:i.SRC_ALPHA,[gh]:i.SRC_ALPHA_SATURATE,[ph]:i.DST_COLOR,[dh]:i.DST_ALPHA,[uh]:i.ONE_MINUS_SRC_COLOR,[fl]:i.ONE_MINUS_SRC_ALPHA,[mh]:i.ONE_MINUS_DST_COLOR,[fh]:i.ONE_MINUS_DST_ALPHA,[_h]:i.CONSTANT_COLOR,[xh]:i.ONE_MINUS_CONSTANT_COLOR,[vh]:i.CONSTANT_ALPHA,[yh]:i.ONE_MINUS_CONSTANT_ALPHA};function fe(N,J,et,ot,pt,mt,It,nt,zt,At){if(N===Pi){f===!0&&(Et(i.BLEND),f=!1);return}if(f===!1&&(rt(i.BLEND),f=!0),N!==ih){if(N!==p||At!==C){if((y!==Ii||R!==Ii)&&(i.blendEquation(i.FUNC_ADD),y=Ii,R=Ii),At)switch(N){case ci:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case cl:i.blendFunc(i.ONE,i.ONE);break;case hl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case ul:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Rt("WebGLState: Invalid blending: ",N);break}else switch(N){case ci:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case cl:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case hl:Rt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ul:Rt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Rt("WebGLState: Invalid blending: ",N);break}T=null,M=null,w=null,u=null,S.set(0,0,0),P=0,p=N,C=At}return}pt=pt||J,mt=mt||et,It=It||ot,(J!==y||pt!==R)&&(i.blendEquationSeparate(Vt[J],Vt[pt]),y=J,R=pt),(et!==T||ot!==M||mt!==w||It!==u)&&(i.blendFuncSeparate(ve[et],ve[ot],ve[mt],ve[It]),T=et,M=ot,w=mt,u=It),(nt.equals(S)===!1||zt!==P)&&(i.blendColor(nt.r,nt.g,nt.b,zt),S.copy(nt),P=zt),p=N,C=!1}function sn(N,J){N.side===He?Et(i.CULL_FACE):rt(i.CULL_FACE);let et=N.side===ke;J&&(et=!et),ae(et),N.blending===ci&&N.transparent===!1?fe(Pi):fe(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),o.setFunc(N.depthFunc),o.setTest(N.depthTest),o.setMask(N.depthWrite),r.setMask(N.colorWrite);let ot=N.stencilWrite;a.setTest(ot),ot&&(a.setMask(N.stencilWriteMask),a.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),a.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),Ye(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?rt(i.SAMPLE_ALPHA_TO_COVERAGE):Et(i.SAMPLE_ALPHA_TO_COVERAGE)}function ae(N){v!==N&&(N?i.frontFace(i.CW):i.frontFace(i.CCW),v=N)}function fn(N){N!==th?(rt(i.CULL_FACE),N!==I&&(N===ll?i.cullFace(i.BACK):N===eh?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Et(i.CULL_FACE),I=N}function Ce(N){N!==A&&(B&&i.lineWidth(N),A=N)}function Ye(N,J,et){N?(rt(i.POLYGON_OFFSET_FILL),(D!==J||U!==et)&&(D=J,U=et,o.getReversed()&&(J=-J,et=-et),i.polygonOffset(J,et))):Et(i.POLYGON_OFFSET_FILL)}function rn(N){N?rt(i.SCISSOR_TEST):Et(i.SCISSOR_TEST)}function on(N){N===void 0&&(N=i.TEXTURE0+F-1),G!==N&&(i.activeTexture(N),G=N)}function k(N,J,et){et===void 0&&(G===null?et=i.TEXTURE0+F-1:et=G);let ot=Z[et];ot===void 0&&(ot={type:void 0,texture:void 0},Z[et]=ot),(ot.type!==N||ot.texture!==J)&&(G!==et&&(i.activeTexture(et),G=et),i.bindTexture(N,J||bt[N]),ot.type=N,ot.texture=J)}function an(){let N=Z[G];N!==void 0&&N.type!==void 0&&(i.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function le(){try{i.compressedTexImage2D(...arguments)}catch(N){Rt("WebGLState:",N)}}function ce(){try{i.compressedTexImage3D(...arguments)}catch(N){Rt("WebGLState:",N)}}function ht(){try{i.texSubImage2D(...arguments)}catch(N){Rt("WebGLState:",N)}}function Se(){try{i.texSubImage3D(...arguments)}catch(N){Rt("WebGLState:",N)}}function Pt(){try{i.compressedTexSubImage2D(...arguments)}catch(N){Rt("WebGLState:",N)}}function Ot(){try{i.compressedTexSubImage3D(...arguments)}catch(N){Rt("WebGLState:",N)}}function L(){try{i.texStorage2D(...arguments)}catch(N){Rt("WebGLState:",N)}}function b(){try{i.texStorage3D(...arguments)}catch(N){Rt("WebGLState:",N)}}function W(){try{i.texImage2D(...arguments)}catch(N){Rt("WebGLState:",N)}}function tt(){try{i.texImage3D(...arguments)}catch(N){Rt("WebGLState:",N)}}function Q(N){return g[N]!==void 0?g[N]:i.getParameter(N)}function at(N,J){g[N]!==J&&(i.pixelStorei(N,J),g[N]=J)}function ut(N){q.equals(N)===!1&&(i.scissor(N.x,N.y,N.z,N.w),q.copy(N))}function K(N){st.equals(N)===!1&&(i.viewport(N.x,N.y,N.z,N.w),st.copy(N))}function j(N,J){let et=c.get(J);et===void 0&&(et=new WeakMap,c.set(J,et));let ot=et.get(N);ot===void 0&&(ot=i.getUniformBlockIndex(J,N.name),i.uniformBlockBinding(J,ot,ot),et.set(N,ot))}function lt(N,J,et){let pt=c.get(J).get(N);l[pt]!==et&&(i.bindBufferBase(i.UNIFORM_BUFFER,pt,et),l[pt]=et)}function yt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},g={},G=null,Z={},d={},l={},m=new WeakMap,_=[],x=null,f=!1,p=null,y=null,T=null,M=null,R=null,w=null,u=null,S=new Ft(0,0,0),P=0,C=!1,v=null,I=null,A=null,D=null,U=null,q.set(0,0,i.canvas.width,i.canvas.height),st.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:rt,disable:Et,bindFramebuffer:ue,getBoundFramebuffer:Ct,drawBuffers:Zt,useProgram:ne,setBlending:fe,setMaterial:sn,setFlipSided:ae,setCullFace:fn,setLineWidth:Ce,setPolygonOffset:Ye,setScissorTest:rn,activeTexture:on,bindTexture:k,unbindTexture:an,compressedTexImage2D:le,compressedTexImage3D:ce,texImage2D:W,texImage3D:tt,pixelStorei:at,getParameter:Q,updateUBOMapping:j,uniformBlockBinding:lt,texStorage2D:L,texStorage3D:b,texSubImage2D:ht,texSubImage3D:Se,compressedTexSubImage2D:Pt,compressedTexSubImage3D:Ot,scissor:ut,viewport:K,reset:yt}}function Kg(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Bt,h=new WeakMap,g=new Set,d,m=new WeakMap,_=new Set,x=new FinalizationRegistry(L=>_.delete(L)),f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(L,b){return f?new OffscreenCanvas(L,b):Ts("canvas")}function y(L,b,W){let tt=1,Q=Ot(L);if((Q.width>W||Q.height>W)&&(tt=W/Math.max(Q.width,Q.height)),tt<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){let at=Math.floor(tt*Q.width),ut=Math.floor(tt*Q.height);d===void 0&&(d=p(at,ut));let K=b?p(at,ut):d;return K.width=at,K.height=ut,K.getContext("2d").drawImage(L,0,0,at,ut),Nt("WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+at+"x"+ut+")."),K}else return"data"in L&&Nt("WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),L;return L}function T(L){return L.type===dn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:L.generateMipmaps}function M(L){i.generateMipmap(L)}function R(L){return L.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?i.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function w(L,b,W,tt,Q,at=!1){if(L!==null){if(i[L]!==void 0)return i[L];Nt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let ut;tt&&(ut=t.get("EXT_texture_norm16"),ut||Nt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let K=b;if(b===i.RED&&(W===i.FLOAT&&(K=i.R32F),W===i.HALF_FLOAT&&(K=i.R16F),W===i.UNSIGNED_BYTE&&(K=i.R8),W===i.UNSIGNED_SHORT&&ut&&(K=ut.R16_EXT),W===i.SHORT&&ut&&(K=ut.R16_SNORM_EXT)),b===i.RED_INTEGER&&(W===i.UNSIGNED_BYTE&&(K=i.R8UI),W===i.UNSIGNED_SHORT&&(K=i.R16UI),W===i.UNSIGNED_INT&&(K=i.R32UI),W===i.BYTE&&(K=i.R8I),W===i.SHORT&&(K=i.R16I),W===i.INT&&(K=i.R32I)),b===i.RG&&(W===i.FLOAT&&(K=i.RG32F),W===i.HALF_FLOAT&&(K=i.RG16F),W===i.UNSIGNED_BYTE&&(K=i.RG8),W===i.UNSIGNED_SHORT&&ut&&(K=ut.RG16_EXT),W===i.SHORT&&ut&&(K=ut.RG16_SNORM_EXT)),b===i.RG_INTEGER&&(W===i.UNSIGNED_BYTE&&(K=i.RG8UI),W===i.UNSIGNED_SHORT&&(K=i.RG16UI),W===i.UNSIGNED_INT&&(K=i.RG32UI),W===i.BYTE&&(K=i.RG8I),W===i.SHORT&&(K=i.RG16I),W===i.INT&&(K=i.RG32I)),b===i.RGB_INTEGER&&(W===i.UNSIGNED_BYTE&&(K=i.RGB8UI),W===i.UNSIGNED_SHORT&&(K=i.RGB16UI),W===i.UNSIGNED_INT&&(K=i.RGB32UI),W===i.BYTE&&(K=i.RGB8I),W===i.SHORT&&(K=i.RGB16I),W===i.INT&&(K=i.RGB32I)),b===i.RGBA_INTEGER&&(W===i.UNSIGNED_BYTE&&(K=i.RGBA8UI),W===i.UNSIGNED_SHORT&&(K=i.RGBA16UI),W===i.UNSIGNED_INT&&(K=i.RGBA32UI),W===i.BYTE&&(K=i.RGBA8I),W===i.SHORT&&(K=i.RGBA16I),W===i.INT&&(K=i.RGBA32I)),b===i.RGB&&(W===i.UNSIGNED_SHORT&&ut&&(K=ut.RGB16_EXT),W===i.SHORT&&ut&&(K=ut.RGB16_SNORM_EXT),W===i.UNSIGNED_INT_5_9_9_9_REV&&(K=i.RGB9_E5),W===i.UNSIGNED_INT_10F_11F_11F_REV&&(K=i.R11F_G11F_B10F)),b===i.RGBA){let j=at?As:qt.getTransfer(Q);W===i.FLOAT&&(K=i.RGBA32F),W===i.HALF_FLOAT&&(K=i.RGBA16F),W===i.UNSIGNED_BYTE&&(K=j===Kt?i.SRGB8_ALPHA8:i.RGBA8),W===i.UNSIGNED_SHORT&&ut&&(K=ut.RGBA16_EXT),W===i.SHORT&&ut&&(K=ut.RGBA16_SNORM_EXT),W===i.UNSIGNED_SHORT_4_4_4_4&&(K=i.RGBA4),W===i.UNSIGNED_SHORT_5_5_5_1&&(K=i.RGB5_A1)}return(K===i.R16F||K===i.R32F||K===i.RG16F||K===i.RG32F||K===i.RGBA16F||K===i.RGBA32F)&&t.get("EXT_color_buffer_float"),K}function u(L,b){let W;return L?b===null||b===en||b===Li?W=i.DEPTH24_STENCIL8:b===dn?W=i.DEPTH32F_STENCIL8:b===us&&(W=i.DEPTH24_STENCIL8,Nt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===en||b===Li?W=i.DEPTH_COMPONENT24:b===dn?W=i.DEPTH_COMPONENT32F:b===us&&(W=i.DEPTH_COMPONENT16),W}function S(L,b){return T(L)===!0||L.isFramebufferTexture&&L.minFilter!==Qt&&L.minFilter!==ge?Math.log2(Math.max(b.width,b.height))+1:L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?b.mipmaps.length:1}function P(L){let b=new WeakRef(L);n.get(L).__ref=b,_.add(b),x.register(L,b,b)}function C(L){let b=n.get(L).__ref;b!==void 0&&(_.delete(b),x.unregister(b))}function v(L){A(L.target)}function I(L){D(L.target)}function A(L){L.removeEventListener("dispose",v),C(L),F(L),L.isVideoTexture&&h.delete(L),L.isHTMLTexture&&g.delete(L)}function D(L){L.removeEventListener("dispose",I),C(L),z(L)}function U(){for(let L of _){let b=L.deref();b!==void 0&&(b.isRenderTarget===!0?D(b):A(b))}_.clear(),g.clear()}function F(L){let b=n.get(L);if(b.__webglInit===void 0)return;let W=L.source,tt=m.get(W);if(tt){let Q=tt[b.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&B(L),Object.keys(tt).length===0&&m.delete(W)}n.remove(L)}function B(L){let b=n.get(L);i.deleteTexture(b.__webglTexture);let W=L.source,tt=m.get(W);delete tt[b.__cacheKey],o.memory.textures--}function z(L){let b=n.get(L);b.__depthDisposeCallback&&b.__depthDisposeCallback();let W=L.depthTexture;if(W&&W.renderTarget===L&&A(W),L.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(b.__webglFramebuffer[Q]))for(let at=0;at<b.__webglFramebuffer[Q].length;at++)i.deleteFramebuffer(b.__webglFramebuffer[Q][at]);else i.deleteFramebuffer(b.__webglFramebuffer[Q]);b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer[Q])}else{if(Array.isArray(b.__webglFramebuffer))for(let Q=0;Q<b.__webglFramebuffer.length;Q++)i.deleteFramebuffer(b.__webglFramebuffer[Q]);else i.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&i.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let Q=0;Q<b.__webglColorRenderbuffer.length;Q++)b.__webglColorRenderbuffer[Q]&&i.deleteRenderbuffer(b.__webglColorRenderbuffer[Q]);b.__webglDepthRenderbuffer&&i.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let tt=L.textures;for(let Q=0,at=tt.length;Q<at;Q++){let ut=n.get(tt[Q]);ut.__webglTexture&&(i.deleteTexture(ut.__webglTexture),o.memory.textures--),n.remove(tt[Q])}n.remove(L)}let H=0;function G(){H=0}function Z(){return H}function it(L){H=L}function vt(){let L=H;return L>=s.maxTextures&&Nt("WebGLTextures: Trying to use "+(L+1)+" texture units while this GPU supports only "+s.maxTextures),H+=1,L}function q(L){let b=[];return b.push(L.wrapS),b.push(L.wrapT),b.push(L.wrapR||0),b.push(L.magFilter),b.push(L.minFilter),b.push(L.anisotropy),b.push(L.internalFormat),b.push(L.format),b.push(L.type),b.push(L.generateMipmaps),b.push(L.mipmapsAutoUpdate),b.push(L.premultiplyAlpha),b.push(L.flipY),b.push(L.unpackAlignment),b.push(L.colorSpace),b.join()}function st(L,b){let W=n.get(L);if(L.isVideoTexture&&Se(L),L.isRenderTargetTexture===!1&&L.isExternalTexture!==!0&&L.version>0&&W.__version!==L.version){let tt=L.image;if(tt===null)Nt("WebGLRenderer: Texture marked for update but no image data found.");else if(tt.complete===!1)Nt("WebGLRenderer: Texture marked for update but image is incomplete");else{fe(W,L,b);return}}else L.isExternalTexture&&(W.__webglTexture=L.sourceTexture?L.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,W.__webglTexture,i.TEXTURE0+b)}function ct(L,b){let W=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&W.__version!==L.version){fe(W,L,b);return}else L.isExternalTexture&&(W.__webglTexture=L.sourceTexture?L.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,W.__webglTexture,i.TEXTURE0+b)}function bt(L,b){let W=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&W.__version!==L.version){fe(W,L,b);return}e.bindTexture(i.TEXTURE_3D,W.__webglTexture,i.TEXTURE0+b)}function rt(L,b){let W=n.get(L);if(L.version>0&&W.__version!==L.version){sn(W,L,b);return}e.bindTexture(i.TEXTURE_CUBE_MAP,W.__webglTexture,i.TEXTURE0+b)}let Et={[$r]:i.REPEAT,[Rn]:i.CLAMP_TO_EDGE,[Zr]:i.MIRRORED_REPEAT},ue={[Qt]:i.NEAREST,[yo]:i.NEAREST_MIPMAP_NEAREST,[bl]:i.NEAREST_MIPMAP_LINEAR,[ge]:i.LINEAR,[bh]:i.LINEAR_MIPMAP_NEAREST,[$n]:i.LINEAR_MIPMAP_LINEAR},Ct={[Eh]:i.NEVER,[Dl]:i.ALWAYS,[Ch]:i.LESS,[Il]:i.LEQUAL,[Rh]:i.EQUAL,[Ll]:i.GEQUAL,[Ph]:i.GREATER,[Ih]:i.NOTEQUAL};function Zt(L,b){let W=b.magFilter,tt=b.minFilter;if(b.type===dn&&b.format!==In&&b.format!==Un&&t.has("OES_texture_float_linear")===!1&&((W!==Qt||tt!==Qt&&tt!==yo)&&Pn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),W=Qt,tt=tt!==Qt&&tt!==ge&&b.mipmaps.length>0?yo:Qt),i.texParameteri(L,i.TEXTURE_WRAP_S,Et[b.wrapS]),i.texParameteri(L,i.TEXTURE_WRAP_T,Et[b.wrapT]),(L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY)&&i.texParameteri(L,i.TEXTURE_WRAP_R,Et[b.wrapR]),i.texParameteri(L,i.TEXTURE_MAG_FILTER,ue[W]),i.texParameteri(L,i.TEXTURE_MIN_FILTER,ue[tt]),b.compareFunction&&(i.texParameteri(L,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(L,i.TEXTURE_COMPARE_FUNC,Ct[b.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===Qt||b.minFilter!==bl&&b.minFilter!==$n||b.type===dn&&t.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){let Q=t.get("EXT_texture_filter_anisotropic");i.texParameterf(L,Q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function ne(L,b){let W=!1;L.__webglInit===void 0&&(L.__webglInit=!0,b.addEventListener("dispose",v),P(b));let tt=b.source,Q=m.get(tt);Q===void 0&&(Q={},m.set(tt,Q));let at=q(b);if(at!==L.__cacheKey){Q[at]===void 0&&(Q[at]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,W=!0),Q[at].usedTimes++;let ut=Q[L.__cacheKey];ut!==void 0&&(Q[L.__cacheKey].usedTimes--,ut.usedTimes===0&&B(b)),L.__cacheKey=at,L.__webglTexture=Q[at].texture}return W}function Vt(L,b,W){return Math.floor(Math.floor(L/W)/b)}function ve(L,b,W,tt){let at=L.updateRanges;if(at.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,b.width,b.height,W,tt,b.data);else{at.sort((yt,N)=>yt.start-N.start);let ut=0;for(let yt=1;yt<at.length;yt++){let N=at[ut],J=at[yt],et=N.start+N.count,ot=Vt(J.start,b.width,4),pt=Vt(N.start,b.width,4);J.start<=et+1&&ot===pt&&Vt(J.start+J.count-1,b.width,4)===ot?N.count=Math.max(N.count,J.start+J.count-N.start):(++ut,at[ut]=J)}at.length=ut+1;let K=e.getParameter(i.UNPACK_ROW_LENGTH),j=e.getParameter(i.UNPACK_SKIP_PIXELS),lt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,b.width);for(let yt=0,N=at.length;yt<N;yt++){let J=at[yt],et=Math.floor(J.start/4),ot=Math.ceil(J.count/4),pt=et%b.width,mt=Math.floor(et/b.width),It=ot,nt=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,pt),e.pixelStorei(i.UNPACK_SKIP_ROWS,mt),e.texSubImage2D(i.TEXTURE_2D,0,pt,mt,It,nt,W,tt,b.data)}L.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,K),e.pixelStorei(i.UNPACK_SKIP_PIXELS,j),e.pixelStorei(i.UNPACK_SKIP_ROWS,lt)}}function fe(L,b,W){let tt=i.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(tt=i.TEXTURE_2D_ARRAY),b.isData3DTexture&&(tt=i.TEXTURE_3D);let Q=ne(L,b),at=b.source;e.bindTexture(tt,L.__webglTexture,i.TEXTURE0+W);let ut=n.get(at);if(at.version!==ut.__version||Q===!0){if(e.activeTexture(i.TEXTURE0+W),(typeof ImageBitmap<"u"&&b.image instanceof ImageBitmap)===!1){let nt=qt.getPrimaries(qt.workingColorSpace),zt=b.colorSpace===bn?null:qt.getPrimaries(b.colorSpace),At=b.colorSpace===bn||nt===zt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,At)}e.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment);let j=y(b.image,!1,s.maxTextureSize);j=Pt(b,j);let lt=r.convert(b.format,b.colorSpace),yt=r.convert(b.type),N=w(b.internalFormat,lt,yt,b.normalized,b.colorSpace,b.isVideoTexture);Zt(tt,b);let J,et=b.mipmaps,ot=b.isVideoTexture!==!0,pt=ut.__version===void 0||Q===!0,mt=at.dataReady,It=S(b,j);if(b.isDepthTexture)N=u(b.format===Un,b.type),pt&&(ot?e.texStorage2D(i.TEXTURE_2D,1,N,j.width,j.height):e.texImage2D(i.TEXTURE_2D,0,N,j.width,j.height,0,lt,yt,null));else if(b.isDataTexture)if(et.length>0){ot&&pt&&e.texStorage2D(i.TEXTURE_2D,It,N,et[0].width,et[0].height);for(let nt=0,zt=et.length;nt<zt;nt++)J=et[nt],ot?mt&&e.texSubImage2D(i.TEXTURE_2D,nt,0,0,J.width,J.height,lt,yt,J.data):e.texImage2D(i.TEXTURE_2D,nt,N,J.width,J.height,0,lt,yt,J.data);b.generateMipmaps=!1}else ot?(pt&&e.texStorage2D(i.TEXTURE_2D,It,N,j.width,j.height),mt&&ve(b,j,lt,yt)):e.texImage2D(i.TEXTURE_2D,0,N,j.width,j.height,0,lt,yt,j.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){ot&&pt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,It,N,et[0].width,et[0].height,j.depth);for(let nt=0,zt=et.length;nt<zt;nt++)if(J=et[nt],b.format!==Sn)if(lt!==null)if(ot){if(mt)if(b.layerUpdates.size>0){let At=kl(J.width,J.height,b.format,b.type);for(let gt of b.layerUpdates){let kt=J.data.subarray(gt*At/J.data.BYTES_PER_ELEMENT,(gt+1)*At/J.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,nt,0,0,gt,J.width,J.height,1,lt,kt)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,nt,0,0,0,J.width,J.height,j.depth,lt,J.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,nt,N,J.width,J.height,j.depth,0,J.data,0,0);else Nt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ot?mt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,nt,0,0,0,J.width,J.height,j.depth,lt,yt,J.data):e.texImage3D(i.TEXTURE_2D_ARRAY,nt,N,J.width,J.height,j.depth,0,lt,yt,J.data);b.layerUpdates.size>0&&b.clearLayerUpdates()}else{ot&&pt&&e.texStorage2D(i.TEXTURE_2D,It,N,et[0].width,et[0].height);for(let nt=0,zt=et.length;nt<zt;nt++)J=et[nt],b.format!==Sn?lt!==null?ot?mt&&e.compressedTexSubImage2D(i.TEXTURE_2D,nt,0,0,J.width,J.height,lt,J.data):e.compressedTexImage2D(i.TEXTURE_2D,nt,N,J.width,J.height,0,J.data):Nt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ot?mt&&e.texSubImage2D(i.TEXTURE_2D,nt,0,0,J.width,J.height,lt,yt,J.data):e.texImage2D(i.TEXTURE_2D,nt,N,J.width,J.height,0,lt,yt,J.data)}else if(b.isDataArrayTexture)if(ot){if(pt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,It,N,j.width,j.height,j.depth),mt)if(b.layerUpdates.size>0){let nt=kl(j.width,j.height,b.format,b.type);for(let zt of b.layerUpdates){let At=j.data.subarray(zt*nt/j.data.BYTES_PER_ELEMENT,(zt+1)*nt/j.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,zt,j.width,j.height,1,lt,yt,At)}b.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,j.width,j.height,j.depth,lt,yt,j.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,N,j.width,j.height,j.depth,0,lt,yt,j.data);else if(b.isData3DTexture)ot?(pt&&e.texStorage3D(i.TEXTURE_3D,It,N,j.width,j.height,j.depth),mt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,j.width,j.height,j.depth,lt,yt,j.data)):e.texImage3D(i.TEXTURE_3D,0,N,j.width,j.height,j.depth,0,lt,yt,j.data);else if(b.isFramebufferTexture){if(pt)if(ot)e.texStorage2D(i.TEXTURE_2D,It,N,j.width,j.height);else{let nt=j.width,zt=j.height;for(let At=0;At<It;At++)e.texImage2D(i.TEXTURE_2D,At,N,nt,zt,0,lt,yt,null),nt>>=1,zt>>=1}}else if(b.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let nt=i.canvas;if(nt.getAttribute("content")!=="drawable"&&nt.setAttribute("content","drawable"),j.hasAttribute("drawable")||j.setAttribute("drawable",""),j.parentNode!==nt){nt.appendChild(j),g.add(b),nt.onpaint=kt=>{let ye=kt.changedElements;for(let pn of g)ye.includes(pn.image)&&(pn.needsUpdate=!0)},nt.requestPaint();return}let zt;try{zt=nt.getElementImageDefaultSize(j)}catch(kt){if(kt.name!=="InvalidStateError")throw kt;nt.requestPaint();return}let At=Math.ceil(zt.width),gt=Math.ceil(zt.height);if(At===0||gt===0)return;(pt||L.__width!==At||L.__height!==gt)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,At,gt,0,i.RGBA,i.UNSIGNED_BYTE,null),L.__width=At,L.__height=gt),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,j,{width:At,height:gt}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(et.length>0){if(ot&&pt){let nt=Ot(et[0]);e.texStorage2D(i.TEXTURE_2D,It,N,nt.width,nt.height)}for(let nt=0,zt=et.length;nt<zt;nt++)J=et[nt],ot?mt&&e.texSubImage2D(i.TEXTURE_2D,nt,0,0,lt,yt,J):e.texImage2D(i.TEXTURE_2D,nt,N,lt,yt,J);b.generateMipmaps=!1}else if(ot){if(pt){let nt=Ot(j);e.texStorage2D(i.TEXTURE_2D,It,N,nt.width,nt.height)}mt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,lt,yt,j)}else e.texImage2D(i.TEXTURE_2D,0,N,lt,yt,j);T(b)&&b.mipmapsAutoUpdate===!0&&M(tt),ut.__version=at.version,b.onUpdate&&b.onUpdate(b)}L.__version=b.version}function sn(L,b,W){if(b.image.length!==6)return;let tt=ne(L,b),Q=b.source;e.bindTexture(i.TEXTURE_CUBE_MAP,L.__webglTexture,i.TEXTURE0+W);let at=n.get(Q);if(Q.version!==at.__version||tt===!0){e.activeTexture(i.TEXTURE0+W);let ut=qt.getPrimaries(qt.workingColorSpace),K=b.colorSpace===bn?null:qt.getPrimaries(b.colorSpace),j=b.colorSpace===bn||ut===K?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,j);let lt=b.isCompressedTexture||b.image[0].isCompressedTexture,yt=b.image[0]&&b.image[0].isDataTexture,N=[];for(let gt=0;gt<6;gt++)!lt&&!yt?N[gt]=y(b.image[gt],!0,s.maxCubemapSize):N[gt]=yt?b.image[gt].image:b.image[gt],N[gt]=Pt(b,N[gt]);let J=N[0],et=r.convert(b.format,b.colorSpace),ot=r.convert(b.type),pt=w(b.internalFormat,et,ot,b.normalized,b.colorSpace),mt=b.isVideoTexture!==!0,It=at.__version===void 0||tt===!0,nt=Q.dataReady,zt=S(b,J);Zt(i.TEXTURE_CUBE_MAP,b);let At;if(b.isDepthTexture){if(pt=u(b.format===Un,b.type),It)if(mt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,pt,J.width,J.height);else for(let gt=0;gt<6;gt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,pt,J.width,J.height,0,et,ot,null)}else if(lt){mt&&It&&e.texStorage2D(i.TEXTURE_CUBE_MAP,zt,pt,J.width,J.height);for(let gt=0;gt<6;gt++){At=N[gt].mipmaps;for(let kt=0;kt<At.length;kt++){let ye=At[kt];b.format!==Sn?et!==null?mt?nt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,kt,0,0,ye.width,ye.height,et,ye.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,kt,pt,ye.width,ye.height,0,ye.data):Nt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):mt?nt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,kt,0,0,ye.width,ye.height,et,ot,ye.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,kt,pt,ye.width,ye.height,0,et,ot,ye.data)}}}else{if(At=b.mipmaps,mt&&It){At.length>0&&zt++;let gt=Ot(N[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,zt,pt,gt.width,gt.height)}for(let gt=0;gt<6;gt++)if(yt){mt?nt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,0,0,N[gt].width,N[gt].height,et,ot,N[gt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,pt,N[gt].width,N[gt].height,0,et,ot,N[gt].data);for(let kt=0;kt<At.length;kt++){let pn=At[kt].image[gt].image;mt?nt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,kt+1,0,0,pn.width,pn.height,et,ot,pn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,kt+1,pt,pn.width,pn.height,0,et,ot,pn.data)}}else{mt?nt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,0,0,et,ot,N[gt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,pt,et,ot,N[gt]);for(let kt=0;kt<At.length;kt++){let ye=At[kt];mt?nt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,kt+1,0,0,et,ot,ye.image[gt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,kt+1,pt,et,ot,ye.image[gt])}}}T(b)&&b.mipmapsAutoUpdate===!0&&M(i.TEXTURE_CUBE_MAP),at.__version=Q.version,b.onUpdate&&b.onUpdate(b)}L.__version=b.version}function ae(L,b,W,tt,Q,at){let ut=r.convert(W.format,W.colorSpace),K=r.convert(W.type),j=w(W.internalFormat,ut,K,W.normalized,W.colorSpace),lt=n.get(b),yt=n.get(W);if(yt.__renderTarget=b,!lt.__hasExternalTextures){let N=Math.max(1,b.width>>at),J=Math.max(1,b.height>>at);Q===i.TEXTURE_3D||Q===i.TEXTURE_2D_ARRAY?e.texImage3D(Q,at,j,N,J,b.depth,0,ut,K,null):e.texImage2D(Q,at,j,N,J,0,ut,K,null)}e.bindFramebuffer(i.FRAMEBUFFER,L),ht(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,tt,Q,yt.__webglTexture,0,ce(b)):(Q===i.TEXTURE_2D||Q>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,tt,Q,yt.__webglTexture,at),e.bindFramebuffer(i.FRAMEBUFFER,null)}function fn(L,b,W){if(i.bindRenderbuffer(i.RENDERBUFFER,L),b.depthBuffer){let tt=b.depthTexture,Q=tt&&tt.isDepthTexture?tt.type:null,at=u(b.stencilBuffer,Q),ut=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;ht(b)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ce(b),at,b.width,b.height):W?i.renderbufferStorageMultisample(i.RENDERBUFFER,ce(b),at,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,at,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ut,i.RENDERBUFFER,L)}else{let tt=b.textures;for(let Q=0;Q<tt.length;Q++){let at=tt[Q],ut=r.convert(at.format,at.colorSpace),K=r.convert(at.type),j=w(at.internalFormat,ut,K,at.normalized,at.colorSpace);ht(b)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ce(b),j,b.width,b.height):W?i.renderbufferStorageMultisample(i.RENDERBUFFER,ce(b),j,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,j,b.width,b.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ce(L,b,W){let tt=b.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,L),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let Q=n.get(b.depthTexture);Q.__renderTarget=b;let at=tt?b.depthTexture.image[0]:b.depthTexture.image;(!Q.__webglTexture||at.width!==b.width||at.height!==b.height)&&(at.width=b.width,at.height=b.height,b.depthTexture.needsUpdate=!0),tt?rt(b.depthTexture,0):st(b.depthTexture,0);let ut=Q.__webglTexture,K=ce(b),j=tt?i.TEXTURE_CUBE_MAP_POSITIVE_X+W:i.TEXTURE_2D,lt=b.depthTexture.format===Un?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(b.depthTexture.format===In)ht(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,lt,j,ut,0,K):i.framebufferTexture2D(i.FRAMEBUFFER,lt,j,ut,0);else if(b.depthTexture.format===Un)ht(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,lt,j,ut,0,K):i.framebufferTexture2D(i.FRAMEBUFFER,lt,j,ut,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Ye(L){let b=n.get(L),W=L.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==L.depthTexture){let tt=L.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),tt){let Q=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,tt.removeEventListener("dispose",Q)};tt.addEventListener("dispose",Q),b.__depthDisposeCallback=Q}b.__boundDepthTexture=tt}if(L.depthTexture&&!b.__autoAllocateDepthBuffer)if(W)for(let tt=0;tt<6;tt++)Ce(b.__webglFramebuffer[tt],L,tt);else L.texture.mipmaps.length>0?Ce(b.__webglFramebuffer[0],L,0):Ce(b.__webglFramebuffer,L,0);else if(W){b.__webglDepthbuffer=[];for(let tt=0;tt<6;tt++)if(e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[tt]),b.__webglDepthbuffer[tt]===void 0)b.__webglDepthbuffer[tt]=i.createRenderbuffer(),fn(b.__webglDepthbuffer[tt],L,!1);else{let Q=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,at=b.__webglDepthbuffer[tt];i.bindRenderbuffer(i.RENDERBUFFER,at),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,at)}}else if(L.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=i.createRenderbuffer(),fn(b.__webglDepthbuffer,L,!1);else{let Q=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,at=b.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,at),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,at)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function rn(L,b,W){let tt=n.get(L);b!==void 0&&ae(tt.__webglFramebuffer,L,L.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),W!==void 0&&Ye(L)}function on(L){let b=L.texture,W=n.get(L),tt=n.get(b);L.addEventListener("dispose",I),P(L);let Q=L.textures,at=L.isWebGLCubeRenderTarget===!0,ut=Q.length>1;if(ut||(tt.__webglTexture===void 0&&(tt.__webglTexture=i.createTexture()),tt.__version=b.version,o.memory.textures++),at){W.__webglFramebuffer=[];for(let K=0;K<6;K++)if(b.mipmaps.length>0){W.__webglFramebuffer[K]=[];for(let j=0;j<b.mipmaps.length;j++)W.__webglFramebuffer[K][j]=i.createFramebuffer()}else W.__webglFramebuffer[K]=i.createFramebuffer()}else{if(b.mipmaps.length>0){W.__webglFramebuffer=[];for(let K=0;K<b.mipmaps.length;K++)W.__webglFramebuffer[K]=i.createFramebuffer()}else W.__webglFramebuffer=i.createFramebuffer();if(ut)for(let K=0,j=Q.length;K<j;K++){let lt=n.get(Q[K]);lt.__webglTexture===void 0&&(lt.__webglTexture=i.createTexture(),o.memory.textures++)}if(L.samples>0&&ht(L)===!1){W.__webglMultisampledFramebuffer=i.createFramebuffer(),W.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let K=0;K<Q.length;K++){let j=Q[K];W.__webglColorRenderbuffer[K]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,W.__webglColorRenderbuffer[K]);let lt=r.convert(j.format,j.colorSpace),yt=r.convert(j.type),N=w(j.internalFormat,lt,yt,j.normalized,j.colorSpace,L.isXRRenderTarget===!0),J=ce(L);i.renderbufferStorageMultisample(i.RENDERBUFFER,J,N,L.width,L.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+K,i.RENDERBUFFER,W.__webglColorRenderbuffer[K])}i.bindRenderbuffer(i.RENDERBUFFER,null),L.depthBuffer&&(W.__webglDepthRenderbuffer=i.createRenderbuffer(),fn(W.__webglDepthRenderbuffer,L,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(at){e.bindTexture(i.TEXTURE_CUBE_MAP,tt.__webglTexture),Zt(i.TEXTURE_CUBE_MAP,b);for(let K=0;K<6;K++)if(b.mipmaps.length>0)for(let j=0;j<b.mipmaps.length;j++)ae(W.__webglFramebuffer[K][j],L,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+K,j);else ae(W.__webglFramebuffer[K],L,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+K,0);T(b)?M(i.TEXTURE_CUBE_MAP):b.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),e.unbindTexture()}else if(ut){for(let K=0,j=Q.length;K<j;K++){let lt=Q[K],yt=n.get(lt),N=i.TEXTURE_2D;(L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(N=L.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(N,yt.__webglTexture),Zt(N,lt),ae(W.__webglFramebuffer,L,lt,i.COLOR_ATTACHMENT0+K,N,0),T(lt)&&M(N)}e.unbindTexture()}else{let K=i.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(K=L.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(K,tt.__webglTexture),Zt(K,b),b.mipmaps.length>0)for(let j=0;j<b.mipmaps.length;j++)ae(W.__webglFramebuffer[j],L,b,i.COLOR_ATTACHMENT0,K,j);else ae(W.__webglFramebuffer,L,b,i.COLOR_ATTACHMENT0,K,0);T(b)?M(K):b.mipmaps.length>0&&i.texParameteri(K,i.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),e.unbindTexture()}L.depthBuffer&&Ye(L)}function k(L){let b=L.textures;for(let W=0,tt=b.length;W<tt;W++){let Q=b[W];if(T(Q)&&Q.mipmapsAutoUpdate===!0){let at=R(L),ut=n.get(Q).__webglTexture;e.bindTexture(at,ut),M(at),e.unbindTexture()}}}let an=[];function le(L){if(L.samples>0){if(ht(L)===!1){let b=L.textures,W=L.width,tt=L.height,Q=i.COLOR_BUFFER_BIT,at=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ut=n.get(L),K=b.length>1;if(K)for(let lt=0;lt<b.length;lt++)e.bindFramebuffer(i.FRAMEBUFFER,ut.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+lt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,ut.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+lt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,ut.__webglMultisampledFramebuffer),L.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ut.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ut.__webglFramebuffer);for(let lt=0;lt<b.length;lt++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(Q|=i.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(Q|=i.STENCIL_BUFFER_BIT)),K){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ut.__webglColorRenderbuffer[lt]);let yt=n.get(b[lt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,yt,0)}i.blitFramebuffer(0,0,W,tt,0,0,W,tt,Q,i.NEAREST),l===!0&&(an.length=0,an.push(i.COLOR_ATTACHMENT0+lt),L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&an.push(at),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,an))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),K)for(let lt=0;lt<b.length;lt++){e.bindFramebuffer(i.FRAMEBUFFER,ut.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+lt,i.RENDERBUFFER,ut.__webglColorRenderbuffer[lt]);let yt=n.get(b[lt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,ut.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+lt,i.TEXTURE_2D,yt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ut.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&l){let b=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[b])}}}function ce(L){return Math.min(s.maxSamples,L.samples)}function ht(L){let b=n.get(L);return L.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function Se(L){let b=o.render.frame;h.get(L)!==b&&(h.set(L,b),L.update())}function Pt(L,b){let W=L.colorSpace,tt=L.format,Q=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||W!==Ai&&W!==bn&&(qt.getTransfer(W)===Kt?(tt!==Sn||Q!==Ne)&&Nt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Rt("WebGLTextures: Unsupported texture color space:",W)),b}function Ot(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(c.width=L.naturalWidth||L.width,c.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(c.width=L.displayWidth,c.height=L.displayHeight):(c.width=L.width,c.height=L.height),c}this.allocateTextureUnit=vt,this.resetTextureUnits=G,this.getTextureUnits=Z,this.setTextureUnits=it,this.setTexture2D=st,this.setTexture2DArray=ct,this.setTexture3D=bt,this.setTextureCube=rt,this.rebindTextures=rn,this.setupRenderTarget=on,this.updateRenderTargetMipmap=k,this.updateMultisampleRenderTarget=le,this.setupDepthRenderbuffer=Ye,this.setupFrameBufferTexture=ae,this.useMultisampledRTT=ht,this.dispose=U}function jg(i,t){function e(n,s=bn){let r,o=qt.getTransfer(s);if(n===Ne)return i.UNSIGNED_BYTE;if(n===So)return i.UNSIGNED_SHORT_4_4_4_4;if(n===bo)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Tl)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===El)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===wl)return i.BYTE;if(n===Al)return i.SHORT;if(n===us)return i.UNSIGNED_SHORT;if(n===Mo)return i.INT;if(n===en)return i.UNSIGNED_INT;if(n===dn)return i.FLOAT;if(n===We)return i.HALF_FLOAT;if(n===Cl)return i.ALPHA;if(n===Rl)return i.RGB;if(n===Sn)return i.RGBA;if(n===In)return i.DEPTH_COMPONENT;if(n===Un)return i.DEPTH_STENCIL;if(n===Pl)return i.RED;if(n===wo)return i.RED_INTEGER;if(n===ui)return i.RG;if(n===Ao)return i.RG_INTEGER;if(n===To)return i.RGBA_INTEGER;if(n===$s||n===Zs||n===Js||n===Ks)if(o===Kt)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===$s)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Zs)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Js)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ks)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===$s)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Zs)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Js)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ks)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Eo||n===Co||n===Ro||n===Po)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Eo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Co)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ro)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Po)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Io||n===Lo||n===Do||n===No||n===Uo||n===js||n===Fo)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Io||n===Lo)return o===Kt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Do)return o===Kt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===No)return r.COMPRESSED_R11_EAC;if(n===Uo)return r.COMPRESSED_SIGNED_R11_EAC;if(n===js)return r.COMPRESSED_RG11_EAC;if(n===Fo)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Oo||n===Bo||n===zo||n===ko||n===Go||n===Vo||n===Ho||n===Wo||n===Xo||n===qo||n===Yo||n===$o||n===Zo||n===Jo)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Oo)return o===Kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Bo)return o===Kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===zo)return o===Kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ko)return o===Kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Go)return o===Kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Vo)return o===Kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ho)return o===Kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Wo)return o===Kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Xo)return o===Kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===qo)return o===Kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Yo)return o===Kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===$o)return o===Kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Zo)return o===Kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Jo)return o===Kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ko||n===jo||n===Qo)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Ko)return o===Kt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===jo)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Qo)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===ta||n===ea||n===Qs||n===na)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===ta)return r.COMPRESSED_RED_RGTC1_EXT;if(n===ea)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Qs)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===na)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Li?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Qg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,t_=`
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

}`,ec=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Us(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new xe({vertexShader:Qg,fragmentShader:t_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new _e(new qn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},nc=class extends Ln{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,g=null,d=null,m=null,_=null,x=typeof XRWebGLBinding<"u",f=new ec,p={},y=e.getContextAttributes(),T=null,M=null,R=[],w=[],u=new Bt,S=null,P=null,C=new Be;C.viewport=new te;let v=new Be;v.viewport=new te;let I=[C,v],A=new xo,D=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let st=R[q];return st===void 0&&(st=new is,R[q]=st),st.getTargetRaySpace()},this.getControllerGrip=function(q){let st=R[q];return st===void 0&&(st=new is,R[q]=st),st.getGripSpace()},this.getHand=function(q){let st=R[q];return st===void 0&&(st=new is,R[q]=st),st.getHandSpace()};function F(q){let st=w.indexOf(q.inputSource);if(st===-1)return;let ct=R[st];ct!==void 0&&(ct.update(q.inputSource,q.frame,c||o),ct.dispatchEvent({type:q.type,data:q.inputSource}))}function B(){s.removeEventListener("select",F),s.removeEventListener("selectstart",F),s.removeEventListener("selectend",F),s.removeEventListener("squeeze",F),s.removeEventListener("squeezestart",F),s.removeEventListener("squeezeend",F),s.removeEventListener("end",B),s.removeEventListener("inputsourceschange",z);for(let q=0;q<R.length;q++){let st=w[q];st!==null&&(w[q]=null,R[q].disconnect(st))}D=null,U=null,f.reset();for(let q in p)delete p[q];if(t.setRenderTarget(T),m=null,d=null,g=null,s=null,M=null,vt.stop(),n.isPresenting=!1,t.setPixelRatio(S),t.setSize(u.width,u.height,!1),P!==null){let q=P.camera;q.fov=P.fov,q.zoom=P.zoom,q.updateProjectionMatrix(),P=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){r=q,n.isPresenting===!0&&Nt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){a=q,n.isPresenting===!0&&Nt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(q){c=q},this.getBaseLayer=function(){return d!==null?d:m},this.getBinding=function(){return g===null&&x&&(g=new XRWebGLBinding(s,e)),g},this.getFrame=function(){return _},this.getSession=function(){return s},this.setSession=async function(q){if(s=q,s!==null){if(T=t.getRenderTarget(),s.addEventListener("select",F),s.addEventListener("selectstart",F),s.addEventListener("selectend",F),s.addEventListener("squeeze",F),s.addEventListener("squeezestart",F),s.addEventListener("squeezeend",F),s.addEventListener("end",B),s.addEventListener("inputsourceschange",z),y.xrCompatible!==!0&&await e.makeXRCompatible(),S=t.getPixelRatio(),t.getSize(u),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let ct=null,bt=null,rt=null;y.depth&&(rt=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ct=y.stencil?Un:In,bt=y.stencil?Li:en);let Et={colorFormat:e.RGBA8,depthFormat:rt,scaleFactor:r};g=this.getBinding(),d=g.createProjectionLayer(Et),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),M=new Ee(d.textureWidth,d.textureHeight,{format:Sn,type:Ne,depthTexture:new Mn(d.textureWidth,d.textureHeight,bt,void 0,void 0,void 0,void 0,void 0,void 0,ct),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let ct={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(s,e,ct),s.updateRenderState({baseLayer:m}),t.setPixelRatio(1),t.setSize(m.framebufferWidth,m.framebufferHeight,!1),M=new Ee(m.framebufferWidth,m.framebufferHeight,{format:Sn,type:Ne,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1,storeMultisampledDepthBuffer:m.ignoreDepthValues===!1,storeMultisampledStencilBuffer:m.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),vt.setContext(s),vt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return f.getDepthTexture()};function z(q){for(let st=0;st<q.removed.length;st++){let ct=q.removed[st],bt=w.indexOf(ct);bt>=0&&(w[bt]=null,R[bt].disconnect(ct))}for(let st=0;st<q.added.length;st++){let ct=q.added[st],bt=w.indexOf(ct);if(bt===-1){for(let Et=0;Et<R.length;Et++)if(Et>=w.length){w.push(ct),bt=Et;break}else if(w[Et]===null){w[Et]=ct,bt=Et;break}if(bt===-1)break}let rt=R[bt];rt&&rt.connect(ct)}}function H(q,st){st===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(st.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(s===null)return;let st=q.near,ct=q.far;f.texture!==null&&(f.depthNear>0&&(st=f.depthNear),f.depthFar>0&&(ct=f.depthFar)),A.near=v.near=C.near=st,A.far=v.far=C.far=ct,(D!==A.near||U!==A.far)&&(s.updateRenderState({depthNear:A.near,depthFar:A.far}),D=A.near,U=A.far),A.layers.mask=q.layers.mask|6,C.layers.mask=A.layers.mask&-5,v.layers.mask=A.layers.mask&-3;let bt=q.parent,rt=A.cameras;H(A,bt);for(let Et=0;Et<rt.length;Et++)H(rt[Et],bt);A.projectionMatrix.copy(C.projectionMatrix),A.projectionMatrixInverse.copy(C.projectionMatrixInverse),P===null&&q.isPerspectiveCamera&&(P={camera:q,fov:q.fov,zoom:q.zoom}),G(q,A,bt)};function G(q,st,ct){ct===null?q.matrix.copy(st.matrixWorld):(q.matrix.copy(ct.matrixWorld),q.matrix.invert(),q.matrix.multiply(st.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(st.projectionMatrix),q.projectionMatrixInverse.copy(st.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=Kr*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return A},this.getFoveation=function(){if(!(d===null&&m===null))return l},this.setFoveation=function(q){l=q,d!==null&&(d.fixedFoveation=q),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=q)},this.hasDepthSensing=function(){return f.texture!==null},this.getDepthSensingMesh=function(){return f.getMesh(A)},this.getCameraTexture=function(q){return p[q]};let Z=null;function it(q,st){if(h=st.getViewerPose(c||o),_=st,h!==null){let ct=h.views;m!==null&&(t.setRenderTargetFramebuffer(M,m.framebuffer),t.setRenderTarget(M));let bt=!1;ct.length!==A.cameras.length&&(A.cameras.length=0,bt=!0);for(let Ct=0;Ct<ct.length;Ct++){let Zt=ct[Ct],ne=null;if(m!==null)ne=m.getViewport(Zt);else{let ve=g.getViewSubImage(d,Zt);ne=ve.viewport,Ct===0&&(t.setRenderTargetTextures(M,ve.colorTexture,ve.depthStencilTexture),t.setRenderTarget(M))}let Vt=I[Ct];Vt===void 0&&(Vt=new Be,Vt.layers.enable(Ct),Vt.viewport=new te,I[Ct]=Vt),Vt.matrix.fromArray(Zt.transform.matrix),Vt.matrix.decompose(Vt.position,Vt.quaternion,Vt.scale),Vt.projectionMatrix.fromArray(Zt.projectionMatrix),Vt.projectionMatrixInverse.copy(Vt.projectionMatrix).invert(),Vt.viewport.set(ne.x,ne.y,ne.width,ne.height),Ct===0&&(A.matrix.copy(Vt.matrix),A.matrix.decompose(A.position,A.quaternion,A.scale)),bt===!0&&A.cameras.push(Vt)}let rt=s.enabledFeatures;if(rt&&rt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){g=n.getBinding();let Ct=g.getDepthInformation(ct[0]);Ct&&Ct.isValid&&Ct.texture&&f.init(Ct,s.renderState)}if(rt&&rt.includes("camera-access")&&x){t.state.unbindTexture(),g=n.getBinding();for(let Ct=0;Ct<ct.length;Ct++){let Zt=ct[Ct].camera;if(Zt){let ne=p[Zt];ne||(ne=new Us,p[Zt]=ne);let Vt=g.getCameraImage(Zt);ne.sourceTexture=Vt}}}}for(let ct=0;ct<R.length;ct++){let bt=w[ct],rt=R[ct];bt!==null&&rt!==void 0&&rt.update(bt,st,c||o)}Z&&Z(q,st),st.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:st}),_=null}let vt=new du;vt.setAnimationLoop(it),this.setAnimationLoop=function(q){Z=q},this.dispose=function(){}}},e_=new Ht,Su=new Ut;Su.set(-1,0,0,0,1,0,0,0,1);function n_(i,t){function e(f,p){f.matrixAutoUpdate===!0&&f.updateMatrix(),p.value.copy(f.matrix)}function n(f,p){p.color.getRGB(f.fogColor.value,Ol(i)),p.isFog?(f.fogNear.value=p.near,f.fogFar.value=p.far):p.isFogExp2&&(f.fogDensity.value=p.density)}function s(f,p,y,T,M){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(f,p):p.isMeshLambertMaterial?(r(f,p),p.envMap&&(f.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(f,p),g(f,p)):p.isMeshPhongMaterial?(r(f,p),h(f,p),p.envMap&&(f.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(f,p),d(f,p),p.isMeshPhysicalMaterial&&m(f,p,M)):p.isMeshMatcapMaterial?(r(f,p),_(f,p)):p.isMeshDepthMaterial?r(f,p):p.isMeshDistanceMaterial?(r(f,p),x(f,p)):p.isMeshNormalMaterial?r(f,p):p.isLineBasicMaterial?(o(f,p),p.isLineDashedMaterial&&a(f,p)):p.isPointsMaterial?l(f,p,y,T):p.isSpriteMaterial?c(f,p):p.isShadowMaterial?(f.color.value.copy(p.color),f.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(f,p){f.opacity.value=p.opacity,p.color&&f.diffuse.value.copy(p.color),p.emissive&&f.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(f.map.value=p.map,e(p.map,f.mapTransform)),p.alphaMap&&(f.alphaMap.value=p.alphaMap,e(p.alphaMap,f.alphaMapTransform)),p.bumpMap&&(f.bumpMap.value=p.bumpMap,e(p.bumpMap,f.bumpMapTransform),f.bumpScale.value=p.bumpScale,p.side===ke&&(f.bumpScale.value*=-1)),p.normalMap&&(f.normalMap.value=p.normalMap,e(p.normalMap,f.normalMapTransform),f.normalScale.value.copy(p.normalScale),p.side===ke&&f.normalScale.value.negate()),p.displacementMap&&(f.displacementMap.value=p.displacementMap,e(p.displacementMap,f.displacementMapTransform),f.displacementScale.value=p.displacementScale,f.displacementBias.value=p.displacementBias),p.emissiveMap&&(f.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,f.emissiveMapTransform)),p.specularMap&&(f.specularMap.value=p.specularMap,e(p.specularMap,f.specularMapTransform)),p.alphaTest>0&&(f.alphaTest.value=p.alphaTest);let y=t.get(p),T=y.envMap,M=y.envMapRotation;T&&(f.envMap.value=T,f.envMapRotation.value.setFromMatrix4(e_.makeRotationFromEuler(M)).transpose(),T.isCubeTexture&&T.isRenderTargetTexture===!1&&f.envMapRotation.value.premultiply(Su),f.reflectivity.value=p.reflectivity,f.ior.value=p.ior,f.refractionRatio.value=p.refractionRatio),p.lightMap&&(f.lightMap.value=p.lightMap,f.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,f.lightMapTransform)),p.aoMap&&(f.aoMap.value=p.aoMap,f.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,f.aoMapTransform))}function o(f,p){f.diffuse.value.copy(p.color),f.opacity.value=p.opacity,p.map&&(f.map.value=p.map,e(p.map,f.mapTransform))}function a(f,p){f.dashSize.value=p.dashSize,f.totalSize.value=p.dashSize+p.gapSize,f.scale.value=p.scale}function l(f,p,y,T){f.diffuse.value.copy(p.color),f.opacity.value=p.opacity,f.size.value=p.size*y,f.scale.value=T*.5,p.map&&(f.map.value=p.map,e(p.map,f.uvTransform)),p.alphaMap&&(f.alphaMap.value=p.alphaMap,e(p.alphaMap,f.alphaMapTransform)),p.alphaTest>0&&(f.alphaTest.value=p.alphaTest)}function c(f,p){f.diffuse.value.copy(p.color),f.opacity.value=p.opacity,f.rotation.value=p.rotation,p.map&&(f.map.value=p.map,e(p.map,f.mapTransform)),p.alphaMap&&(f.alphaMap.value=p.alphaMap,e(p.alphaMap,f.alphaMapTransform)),p.alphaTest>0&&(f.alphaTest.value=p.alphaTest)}function h(f,p){f.specular.value.copy(p.specular),f.shininess.value=Math.max(p.shininess,1e-4)}function g(f,p){p.gradientMap&&(f.gradientMap.value=p.gradientMap)}function d(f,p){f.metalness.value=p.metalness,p.metalnessMap&&(f.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,f.metalnessMapTransform)),f.roughness.value=p.roughness,p.roughnessMap&&(f.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,f.roughnessMapTransform)),p.envMap&&(f.envMapIntensity.value=p.envMapIntensity)}function m(f,p,y){f.ior.value=p.ior,p.diffuseRoughness>0&&(f.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(f.diffuseRoughnessMap.value=p.diffuseRoughnessMap,e(p.diffuseRoughnessMap,f.diffuseRoughnessMapTransform))),p.sheen>0&&(f.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),f.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(f.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,f.sheenColorMapTransform)),p.sheenRoughnessMap&&(f.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,f.sheenRoughnessMapTransform))),p.clearcoat>0&&(f.clearcoat.value=p.clearcoat,f.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(f.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,f.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(f.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,f.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(f.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,f.clearcoatNormalMapTransform),f.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===ke&&f.clearcoatNormalScale.value.negate())),p.dispersion>0&&(f.dispersion.value=p.dispersion),p.retroreflectivity>0&&(f.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(f.iridescence.value=p.iridescence,f.iridescenceIOR.value=p.iridescenceIOR,f.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,f.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(f.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,f.iridescenceMapTransform)),p.iridescenceThicknessMap&&(f.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,f.iridescenceThicknessMapTransform))),p.transmission>0&&(f.transmission.value=p.transmission,f.transmissionSamplerMap.value=y.texture,f.transmissionSamplerSize.value.set(y.width,y.height),p.transmissionMap&&(f.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,f.transmissionMapTransform)),f.thickness.value=p.thickness,p.thicknessMap&&(f.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,f.thicknessMapTransform)),f.attenuationDistance.value=p.attenuationDistance,f.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(f.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(f.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,f.anisotropyMapTransform))),f.specularIntensity.value=p.specularIntensity,f.specularColor.value.copy(p.specularColor),p.specularColorMap&&(f.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,f.specularColorMapTransform)),p.specularIntensityMap&&(f.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,f.specularIntensityMapTransform))}function _(f,p){p.matcap&&(f.matcap.value=p.matcap)}function x(f,p){let y=t.get(p).light;f.referencePosition.value.setFromMatrixPosition(y.matrixWorld),f.nearDistance.value=y.shadow.camera.near,f.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function i_(i,t,e,n){let s={},r={};function o(y,T){let M=T.program;n.uniformBlockBinding(y,M,s[y.id])}function a(y,T){let M=s[y.id];M===void 0&&(_(y),M=l(y),s[y.id]=M,y.addEventListener("dispose",f));let R=T.program;n.updateUBOMapping(y,R);let w=t.render.frame;r[y.id]!==w&&(c(y),r[y.id]=w)}function l(y){let T=i.createBuffer(),M=y.__size,R=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,T),i.bufferData(i.UNIFORM_BUFFER,M,R),i.bindBuffer(i.UNIFORM_BUFFER,null),T}function c(y){let T=s[y.id],M=y.uniforms,R=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,T);for(let w=0,u=M.length;w<u;w++){let S=M[w];if(Array.isArray(S))for(let P=0,C=S.length;P<C;P++)h(S[P],w,P,R);else h(S,w,0,R)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(y,T,M,R){if(d(y,T,M,R)===!0){let w=y.__offset,u=y.value;if(Array.isArray(u)){let S=0;for(let P=0;P<u.length;P++){let C=u[P],v=x(C,!0);g(C,y.__data,S),S+=v.storage/Float32Array.BYTES_PER_ELEMENT}}else g(u,y.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,w,y.__data)}}function g(y,T,M){typeof y=="number"||typeof y=="boolean"?T[M]=y:y.isMatrix3?(T[M]=y.elements[0],T[M+1]=y.elements[1],T[M+2]=y.elements[2],T[M+3]=0,T[M+4]=y.elements[3],T[M+5]=y.elements[4],T[M+6]=y.elements[5],T[M+7]=0,T[M+8]=y.elements[6],T[M+9]=y.elements[7],T[M+10]=y.elements[8],T[M+11]=0):ArrayBuffer.isView(y)?T.set(y.subarray(0,T.length-M),M):y.toArray(T,M)}function d(y,T,M,R){let w=y.value,u=T+"_"+M;if(Array.isArray(w)){R[u]===void 0&&(R[u]=[]);let S=R[u],P=!1;for(let C=0;C<w.length;C++)m(w[C],S,C)===!0&&(P=!0);return P}return m(w,R,u)}function m(y,T,M){if(T[M]===void 0)return typeof y=="number"||typeof y=="boolean"?T[M]=y:ArrayBuffer.isView(y)?T[M]=y.slice():T[M]=y.clone(),!0;{let R=T[M];if(typeof y=="number"||typeof y=="boolean"){if(R!==y)return T[M]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(R.equals(y)===!1)return R.copy(y),!0}}return!1}function _(y){let T=y.uniforms,M=0,R=16;for(let u=0,S=T.length;u<S;u++){let P=Array.isArray(T[u])?T[u]:[T[u]];for(let C=0,v=P.length;C<v;C++){let I=P[C],A=Array.isArray(I.value)?I.value:[I.value],D=Array.isArray(T[u])||Array.isArray(I.value),U=M;for(let B=0,z=A.length;B<z;B++){let H=A[B],G=x(H,D),Z=M%R,it=Z%G.boundary,vt=Z+it;M+=it,vt!==0&&R-vt<G.storage&&(M+=R-vt),B===0&&(U=M),M+=G.storage}let F=I.type==="int"?Int32Array:I.type==="uint"?Uint32Array:Float32Array;I.__data=new F((M-U)/Float32Array.BYTES_PER_ELEMENT),I.__offset=U}}let w=M%R;return w>0&&(M+=R-w),y.__size=M,y.__cache={},this}function x(y,T){let M={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(M.boundary=4,M.storage=4):y.isVector2?(M.boundary=8,M.storage=8):y.isVector3||y.isColor?(M.boundary=16,M.storage=12):y.isVector4?(M.boundary=16,M.storage=16):y.isMatrix3?(M.boundary=16,M.storage=48):y.isMatrix4?(M.boundary=16,M.storage=64):y.isTexture?Nt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(M.boundary=16,M.storage=y.byteLength):Nt("WebGLRenderer: Unsupported uniform value type.",y),T===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function f(y){let T=y.target;T.removeEventListener("dispose",f),i.deleteBuffer(s[T.id]),delete s[T.id],delete r[T.id]}function p(){for(let y in s)i.deleteBuffer(s[y]);s={},r={}}return{bind:o,update:a,dispose:p}}var s_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Fn=null;function r_(){return Fn===null&&(Fn=new eo(s_,16,16,ui,We),Fn.name="DFG_LUT",Fn.minFilter=ge,Fn.magFilter=ge,Fn.wrapS=Rn,Fn.wrapT=Rn,Fn.generateMipmaps=!1,Fn.needsUpdate=!0),Fn}var ca=class{constructor(t={}){let{canvas:e=Dh(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:g=!1,reversedDepthBuffer:d=!1,outputBufferType:m=Ne}=t;this.isWebGLRenderer=!0;let _;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");_=n.getContextAttributes().alpha}else _=o;let x=m,f=new Set([To,Ao,wo]),p=new Set([Ne,en,us,Li,So,bo]),y=new Uint32Array(4),T=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[],intensity:[]},R=null,w=null,u=[],S=[],P=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=un,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,v=!1,I=null,A=null,D=null,U=null;this._outputColorSpace=Je;let F=0,B=0,z=null,H=-1,G=null,Z=new te,it=new te,vt=null,q=new Ft(0),st=0,ct=e.width,bt=e.height,rt=1,Et=null,ue=null,Ct=new te(0,0,ct,bt),Zt=new te(0,0,ct,bt),ne=!1,Vt=new ri,ve=new no,fe=!1,sn=!1,ae=new Ht,fn=new V,Ce=new te,Ye={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},rn=!1;function on(){return z===null?rt:1}let k=n;function an(E,O){return e.getContext(E,O)}let le,ce,ht,Se,Pt,Ot,L,b,W,tt,Q,at,ut,K,j,lt,yt,N,J,et,ot,pt,mt;try{let E={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:g};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",zt,!1),e.addEventListener("webglcontextrestored",At,!1),e.addEventListener("webglcontextcreationerror",gt,!1),k===null){let O="webgl2";if(k=an(O,E),k===null)throw an(O)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}It()}catch(E){throw e.removeEventListener("webglcontextlost",zt,!1),e.removeEventListener("webglcontextrestored",At,!1),e.removeEventListener("webglcontextcreationerror",gt,!1),Rt("WebGLRenderer: "+E.message),E}function It(){le=new g0(k),le.init(),ot=new jg(k,le),ce=new r0(k,le,t,ot),ht=new Jg(k,le),ce.reversedDepthBuffer&&d&&ht.buffers.depth.setReversed(!0),A=k.createFramebuffer(),D=k.createFramebuffer(),U=k.createFramebuffer(),Se=new v0(k),Pt=new Fg,Ot=new Kg(k,le,ht,Pt,ce,ot,Se),L=new m0(C),b=new xf(k),pt=new i0(k,b),W=new _0(k,b,Se,pt),tt=new M0(k,W,b,pt,Se),N=new y0(k,ce,Ot),j=new o0(Pt),Q=new Ug(C,L,le,ce,pt,j),at=new n_(C,Pt),ut=new Bg,K=new Wg(le),yt=new n0(C,L,ht,tt,_,l),lt=new Zg(C,tt,ce),mt=new i_(k,Se,ce,ht),J=new s0(k,le,Se),et=new x0(k,le,Se),Se.programs=Q.programs,C.capabilities=ce,C.extensions=le,C.properties=Pt,C.renderLists=ut,C.shadowMap=lt,C.state=ht,C.info=Se}x!==Ne&&(P=new b0(x,e.width,e.height,a,s,r));let nt=new nc(C,k);this.xr=nt,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){let E=le.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=le.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return rt},this.setPixelRatio=function(E){E===void 0||E===rt||(rt=E,this.setSize(ct,bt,!1))},this.getSize=function(E){return E.set(ct,bt)},this.setSize=function(E,O,$=!0){if(nt.isPresenting){Nt("WebGLRenderer: Can't change size while VR device is presenting.");return}ct=E,bt=O,e.width=Math.floor(E*rt),e.height=Math.floor(O*rt),$===!0&&(e.style.width=E+"px",e.style.height=O+"px"),P!==null&&P.setSize(e.width,e.height),this.setViewport(0,0,E,O)},this.getDrawingBufferSize=function(E){return E.set(ct*rt,bt*rt).floor()},this.setDrawingBufferSize=function(E,O,$){ct=E,bt=O,rt=$,e.width=Math.floor(E*$),e.height=Math.floor(O*$),P!==null&&P.setSize(e.width,e.height),this.setViewport(0,0,E,O)},this.setEffects=function(E){if(x===Ne){Rt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(E){for(let O=0;O<E.length;O++)if(E[O].isOutputPass===!0){Nt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}P.setEffects(E||[])},this.getCurrentViewport=function(E){return E.copy(Z)},this.getViewport=function(E){return E.copy(Ct)},this.setViewport=function(E,O,$,X){E.isVector4?Ct.set(E.x,E.y,E.z,E.w):Ct.set(E,O,$,X),ht.viewport(Z.copy(Ct).multiplyScalar(on()).round())},this.getScissor=function(E){return E.copy(Zt)},this.setScissor=function(E,O,$,X){E.isVector4?Zt.set(E.x,E.y,E.z,E.w):Zt.set(E,O,$,X),ht.scissor(it.copy(Zt).multiplyScalar(on()).round())},this.getScissorTest=function(){return ne},this.setScissorTest=function(E){ht.setScissorTest(ne=E)},this.setOpaqueSort=function(E){Et=E},this.setTransparentSort=function(E){ue=E},this.getClearColor=function(E){return E.copy(yt.getClearColor())},this.setClearColor=function(){yt.setClearColor(...arguments)},this.getClearAlpha=function(){return yt.getClearAlpha()},this.setClearAlpha=function(){yt.setClearAlpha(...arguments)},this.clear=function(E=!0,O=!0,$=!0){let X=0;if(E){let Y=!1;if(z!==null){let dt=z.texture.format;Y=f.has(dt)}if(Y){let dt=z.texture.type,Mt=p.has(dt),ft=yt.getClearColor(),xt=yt.getClearAlpha(),Tt=ft.r,Dt=ft.g,Xt=ft.b;Mt?(y[0]=Tt,y[1]=Dt,y[2]=Xt,y[3]=xt,k.clearBufferuiv(k.COLOR,0,y)):(T[0]=Tt,T[1]=Dt,T[2]=Xt,T[3]=xt,k.clearBufferiv(k.COLOR,0,T))}else X|=k.COLOR_BUFFER_BIT}O&&(X|=k.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),$&&(X|=k.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),X!==0&&k.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(E){E.setRenderer(this),I=E},this.dispose=function(){e.removeEventListener("webglcontextlost",zt,!1),e.removeEventListener("webglcontextrestored",At,!1),e.removeEventListener("webglcontextcreationerror",gt,!1),P!==null&&P.dispose(),yt.dispose(),ut.dispose(),K.dispose(),Ot.dispose(),Pt.dispose(),L.dispose(),tt.dispose(),W.dispose(),pt.dispose(),mt.dispose(),Q.dispose(),nt.dispose(),nt.removeEventListener("sessionstart",fc),nt.removeEventListener("sessionend",pc),_i.stop()};function zt(E){E.preventDefault(),Ul("WebGLRenderer: Context Lost."),v=!0}function At(){Ul("WebGLRenderer: Context Restored."),v=!1;let E=Se.autoReset,O=lt.enabled,$=lt.autoUpdate,X=lt.needsUpdate,Y=lt.type;It(),Se.autoReset=E,lt.enabled=O,lt.autoUpdate=$,lt.needsUpdate=X,lt.type=Y}function gt(E){Rt("WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function kt(E){let O=E.target;O.removeEventListener("dispose",kt),ye(O)}function ye(E){pn(E),Pt.remove(E)}function pn(E){let O=Pt.get(E).programs;O!==void 0&&(O.forEach(function($){Q.releaseProgram($)}),(E.isShaderMaterial||E.isNodeMaterial)&&Q.releaseShaderCache(E))}this.renderBufferDirect=function(E,O,$,X,Y,dt){O===null&&(O=Ye);let Mt=Y.isMesh&&Y.matrixWorld.determinantAffine()<0,ft=rd(E,O,$,X,Y);ht.setMaterial(X,Mt);let xt=$.index,Tt=1;if(X.wireframe===!0){if(xt=W.getWireframeAttribute($),xt===void 0)return;Tt=2}let Dt=$.drawRange,Xt=$.attributes.position,wt=Dt.start*Tt,Wt=(Dt.start+Dt.count)*Tt;dt!==null&&(wt=Math.max(wt,dt.start*Tt),Wt=Math.min(Wt,(dt.start+dt.count)*Tt)),xt!==null?(wt=Math.max(wt,0),Wt=Math.min(Wt,xt.count)):Xt!=null&&(wt=Math.max(wt,0),Wt=Math.min(Wt,Xt.count));let pe=Wt-wt;if(pe<0||pe===1/0)return;pt.setup(Y,X,ft,$,xt);let se,ie=J;if(xt!==null&&(se=b.get(xt),ie=et,ie.setIndex(se)),Y.isMesh)X.wireframe===!0?(ht.setLineWidth(X.wireframeLinewidth*on()),ie.setMode(k.LINES)):ie.setMode(k.TRIANGLES);else if(Y.isLine){let Pe=X.linewidth;Pe===void 0&&(Pe=1),ht.setLineWidth(Pe*on()),Y.isLineSegments?ie.setMode(k.LINES):Y.isLineLoop?ie.setMode(k.LINE_LOOP):ie.setMode(k.LINE_STRIP)}else Y.isPoints?ie.setMode(k.POINTS):Y.isSprite&&ie.setMode(k.TRIANGLES);if(Y.isBatchedMesh)if(le.get("WEBGL_multi_draw"))ie.renderMultiDraw(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount);else{let Pe=Y._multiDrawStarts,St=Y._multiDrawCounts,Oe=Y._multiDrawCount,Jt=xt?b.get(xt).bytesPerElement:1,xi=Pt.get(X).currentProgram.getUniforms();for(let Ie=0;Ie<Oe;Ie++)xi.setValue(k,"_gl_DrawID",Ie),ie.render(Pe[Ie]/Jt,St[Ie])}else if(Y.isInstancedMesh)ie.renderInstances(wt,pe,Y.count);else if($.isInstancedBufferGeometry){let Pe=$._maxInstanceCount!==void 0?$._maxInstanceCount:1/0,St=Math.min($.instanceCount,Pe);ie.renderInstances(wt,pe,St)}else ie.render(wt,pe)};function dc(E,O,$,X){I!==null&&E.isNodeMaterial&&I.setObject(X,E),fe===!0&&j.setState(E,$,!1),E.transparent===!0&&E.side===He&&E.forceSinglePass===!1?(E.side=ke,E.needsUpdate=!0,xs(E,O,X),E.side=Nn,E.needsUpdate=!0,xs(E,O,X),E.side=He):xs(E,O,X)}this.compile=function(E,O,$=null){$===null&&($=E),I!==null&&I.renderStart(E,O,$),w=K.get($),w.init(O),S.push(w),$.traverseVisible(function(Y){Y.isLight&&Y.layers.test(O.layers)&&(w.pushLight(Y),Y.castShadow&&w.pushShadow(Y))}),E!==$&&E.traverseVisible(function(Y){Y.isLight&&Y.layers.test(O.layers)&&(w.pushLight(Y),Y.castShadow&&w.pushShadow(Y))}),w.setupLights(),I!==null&&I.updateLights(w.state.lightsArray),sn=this.localClippingEnabled,fe=j.init(this.clippingPlanes,sn),fe===!0&&j.setGlobalState(this.clippingPlanes,O),I!==null&&lt.render(w.state.shadowsArray,$,O);let X=new Set;return E.traverse(function(Y){if(!(Y.isMesh||Y.isPoints||Y.isLine||Y.isSprite))return;let dt=Y.material;if(dt)if(Array.isArray(dt))for(let Mt=0;Mt<dt.length;Mt++){let ft=dt[Mt];dc(ft,$,O,Y),X.add(ft)}else dc(dt,$,O,Y),X.add(dt)}),w=S.pop(),I!==null&&I.renderEnd(),X},this.compileAsync=function(E,O,$=null){let X=this.compile(E,O,$);return new Promise(Y=>{function dt(){if(X.forEach(function(Mt){let xt=Pt.get(Mt).currentProgram;(xt===void 0||xt.isReady())&&X.delete(Mt)}),X.size===0){Y(E);return}setTimeout(dt,10)}le.get("KHR_parallel_shader_compile")!==null?dt():setTimeout(dt,10)})};let wa=null;function id(E){wa&&wa(E)}function fc(){_i.stop()}function pc(){_i.start()}let _i=new du;_i.setAnimationLoop(id),typeof self<"u"&&_i.setContext(self),this.setAnimationLoop=function(E){wa=E,nt.setAnimationLoop(E),E===null?_i.stop():_i.start()},nt.addEventListener("sessionstart",fc),nt.addEventListener("sessionend",pc),this.render=function(E,O){if(O!==void 0&&O.isCamera!==!0){Rt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(v===!0)return;I!==null&&I.renderStart(E,O);let $=nt.enabled===!0&&nt.isPresenting===!0,X=P!==null&&(z===null||$)&&P.begin(C,z);if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),nt.enabled===!0&&nt.isPresenting===!0&&(P===null||P.isCompositing()===!1)&&(nt.cameraAutoUpdate===!0&&nt.updateCamera(O),O=nt.getCamera()),E.isScene===!0&&E.onBeforeRender(C,E,O,z),w=K.get(E,S.length),w.init(O),w.state.textureUnits=Ot.getTextureUnits(),S.push(w),ae.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),O.isArrayCamera?ve.setFromArrayCamera(O):Vt.setFromProjectionMatrix(ae,cn,O.reversedDepth),sn=this.localClippingEnabled,fe=j.init(this.clippingPlanes,sn),R=ut.get(E,u.length),R.init(),u.push(R),this.info.render.frame++,nt.enabled===!0&&nt.isPresenting===!0){let Mt=C.xr.getDepthSensingMesh();Mt!==null&&Aa(Mt,O,-1/0,C.sortObjects)}Aa(E,O,0,C.sortObjects),R.finish(),I!==null&&I.updateLights(w.state.lightsArray),C.sortObjects===!0&&R.sort(Et,ue),rn=nt.enabled===!1||nt.isPresenting===!1||nt.hasDepthSensing()===!1,rn&&yt.addToRenderList(R,E),this.info.autoReset===!0&&this.info.reset(),fe===!0&&j.beginShadows();let Y=w.state.shadowsArray;if(lt.render(Y,E,O),fe===!0&&j.endShadows(),(X&&P.hasRenderPass())===!1){let Mt=R.opaque,ft=R.transmissive;if(w.setupLights(),O.isArrayCamera){let xt=O.cameras;if(ft.length>0)for(let Tt=0,Dt=xt.length;Tt<Dt;Tt++){let Xt=xt[Tt];gc(Mt,ft,E,Xt)}rn&&yt.render(E);for(let Tt=0,Dt=xt.length;Tt<Dt;Tt++){let Xt=xt[Tt];mc(R,E,Xt,Xt.viewport)}}else ft.length>0&&gc(Mt,ft,E,O),rn&&yt.render(E),mc(R,E,O)}z!==null&&B===0&&(Ot.updateMultisampleRenderTarget(z),Ot.updateRenderTargetMipmap(z)),X&&P.end(C),E.isScene===!0&&E.onAfterRender(C,E,O),pt.resetDefaultState(),H=-1,G=null,S.pop(),S.length>0?(w=S[S.length-1],Ot.setTextureUnits(w.state.textureUnits),fe===!0&&j.setGlobalState(C.clippingPlanes,w.state.camera)):w=null,u.pop(),u.length>0?R=u[u.length-1]:R=null,I!==null&&I.renderEnd()};function Aa(E,O,$,X){if(E.visible===!1)return;if(E.layers.test(O.layers)){if(E.isGroup)$=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(O);else if(E.isLight)w.pushLight(E),E.castShadow&&w.pushShadow(E);else if(E.isSprite){let Mt=O.isArrayCamera?ve:Vt;if(!E.frustumCulled||E.intersectsFrustum(Mt)){X&&Ce.setFromMatrixPosition(E.matrixWorld).applyMatrix4(ae);let ft=tt.update(E),xt=E.material;xt.visible&&R.push(E,ft,xt,$,Ce.z,null,O)}}else if(E.isMesh||E.isLine||E.isPoints){let Mt=O.isArrayCamera?ve:Vt;if(!E.frustumCulled||E.intersectsFrustum(Mt)){let ft=tt.update(E),xt=E.material;if(X&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),Ce.copy(E.boundingSphere.center)):(ft.boundingSphere===null&&ft.computeBoundingSphere(),Ce.copy(ft.boundingSphere.center)),Ce.applyMatrix4(E.matrixWorld).applyMatrix4(ae)),Array.isArray(xt)){let Tt=ft.groups;for(let Dt=0,Xt=Tt.length;Dt<Xt;Dt++){let wt=Tt[Dt],Wt=xt[wt.materialIndex];Wt&&Wt.visible&&R.push(E,ft,Wt,$,Ce.z,wt,O)}}else xt.visible&&R.push(E,ft,xt,$,Ce.z,null,O)}}}let dt=E.children;for(let Mt=0,ft=dt.length;Mt<ft;Mt++)Aa(dt[Mt],O,$,X)}function mc(E,O,$,X){let{opaque:Y,transmissive:dt,transparent:Mt}=E;w.setupLightsView($),fe===!0&&j.setGlobalState(C.clippingPlanes,$),X&&ht.viewport(Z.copy(X)),Y.length>0&&hr(Y,O,$),dt.length>0&&hr(dt,O,$),Mt.length>0&&hr(Mt,O,$),ht.buffers.depth.setTest(!0),ht.buffers.depth.setMask(!0),ht.buffers.color.setMask(!0),ht.setPolygonOffset(!1)}function gc(E,O,$,X){if(($.isScene===!0?$.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[X.id]===void 0){let wt=le.has("EXT_color_buffer_half_float")||le.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[X.id]=new Ee(1,1,{generateMipmaps:!0,type:wt?We:Ne,minFilter:$n,samples:Math.max(4,ce.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:qt.workingColorSpace})}let dt=w.state.transmissionRenderTarget[X.id],Mt=X.viewport||Z;dt.setSize(Mt.z*C.transmissionResolutionScale,Mt.w*C.transmissionResolutionScale);let ft=C.getRenderTarget(),xt=C.getActiveCubeFace(),Tt=C.getActiveMipmapLevel();C.setRenderTarget(dt),C.getClearColor(q),st=C.getClearAlpha(),st<1&&C.setClearColor(16777215,.5),C.clear(),rn&&yt.render($);let Dt=C.toneMapping;C.toneMapping=un;let Xt=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),w.setupLightsView(X),fe===!0&&j.setGlobalState(C.clippingPlanes,X),hr(E,$,X),Ot.updateMultisampleRenderTarget(dt),Ot.updateRenderTargetMipmap(dt),le.has("WEBGL_multisampled_render_to_texture")===!1){let wt=!1;for(let Wt=0,pe=O.length;Wt<pe;Wt++){let se=O[Wt],{object:ie,geometry:Pe,material:St,group:Oe}=se;if(St.side===He&&ie.layers.test(X.layers)){let Jt=St.side;St.side=ke,St.needsUpdate=!0,_c(ie,$,X,Pe,St,Oe),St.side=Jt,St.needsUpdate=!0,wt=!0}}wt===!0&&(Ot.updateMultisampleRenderTarget(dt),Ot.updateRenderTargetMipmap(dt))}C.setRenderTarget(ft,xt,Tt),C.setClearColor(q,st),Xt!==void 0&&(X.viewport=Xt),C.toneMapping=Dt}function hr(E,O,$){let X=O.isScene===!0?O.overrideMaterial:null;for(let Y=0,dt=E.length;Y<dt;Y++){let Mt=E[Y],{object:ft,geometry:xt,group:Tt}=Mt,Dt=Mt.material;Dt.allowOverride===!0&&X!==null&&(Dt=X),ft.layers.test($.layers)&&_c(ft,O,$,xt,Dt,Tt)}}function _c(E,O,$,X,Y,dt){I!==null&&Y.isNodeMaterial&&I.setObject(E,Y),E.onBeforeRender(C,O,$,X,Y,dt),E.modelViewMatrix.multiplyMatrices($.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),Y.onBeforeRender(C,O,$,X,E,dt),Y.transparent===!0&&Y.side===He&&Y.forceSinglePass===!1?(Y.side=ke,Y.needsUpdate=!0,C.renderBufferDirect($,O,X,Y,E,dt),Y.side=Nn,Y.needsUpdate=!0,C.renderBufferDirect($,O,X,Y,E,dt),Y.side=He):C.renderBufferDirect($,O,X,Y,E,dt),E.onAfterRender(C,O,$,X,Y,dt)}function xc(E){let O=0;for(let $ of E)$.texture!==null&&O++;return O}function xs(E,O,$){O.isScene!==!0&&(O=Ye);let X=Pt.get(E),Y=w.state.lights,dt=w.state.shadowsArray,Mt=Y.state.version,ft=Q.getParameters(E,Y.state,dt,O,$,w.state.lightProbeGridArray),xt=Q.getProgramCacheKey(ft),Tt=X.programs;X.environment=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?O.environment:null,X.fog=O.fog;let Dt=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap;X.envMap=L.get(E.envMap||X.environment,Dt),X.envMapRotation=X.environment!==null&&E.envMap===null?O.environmentRotation:E.envMapRotation,Tt===void 0&&(E.addEventListener("dispose",kt),Tt=new Map,X.programs=Tt,X.programVariants=new Map);let Xt=Tt.get(xt);if(Xt!==void 0){if(X.currentProgram===Xt&&X.lightsStateVersion===Mt)return yc(E,ft),Xt}else ft.uniforms=Q.getUniforms(E),I!==null&&E.isNodeMaterial&&I.build(E,$,ft),E.onBeforeCompile(ft,C),Xt=Q.acquireProgram(ft,xt),Tt.set(xt,Xt),X.uniforms=ft.uniforms;let wt=X.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(wt.clippingPlanes=j.uniform),yc(E,ft),X.needsLights=ad(E),X.lightsStateVersion=Mt,X.needsLights&&(wt.ambientLightColor.value=Y.state.ambient,wt.sunLights.value=Y.state.sun,wt.sunLightShadows.value=Y.state.sunShadow,wt.directionalLights.value=Y.state.directional,wt.directionalLightShadows.value=Y.state.directionalShadow,wt.spotLights.value=Y.state.spot,wt.spotLightShadows.value=Y.state.spotShadow,wt.rectAreaLights.value=Y.state.rectArea,wt.ltc_1.value=Y.state.rectAreaLTC1,wt.ltc_2.value=Y.state.rectAreaLTC2,wt.pointLights.value=Y.state.point,wt.pointLightShadows.value=Y.state.pointShadow,wt.hemisphereLights.value=Y.state.hemi,wt.sunShadowMatrix.value=Y.state.sunShadowMatrix,wt.sunShadowCascade.value=Y.state.sunShadowCascade,wt.directionalShadowMatrix.value=Y.state.directionalShadowMatrix,wt.spotLightMatrix.value=Y.state.spotLightMatrix,wt.spotLightMap.value=Y.state.spotLightMap,wt.pointShadowMatrix.value=Y.state.pointShadowMatrix),X.numLightProbeGrids=xc(w.state.lightProbeGridArray),X.currentProgram=Xt,X.uniformsList=null,Xt}function sd(E,O,$,X,Y){let dt=Pt.get(E),Mt=dt.currentProgram.id+","+X+","+Y,ft=dt.programVariants.get(Mt);return ft===void 0?(ft=xs(E,O,$),dt.programVariants.set(Mt,ft)):(dt.currentProgram=ft,dt.uniformsList=null,dt.outputColorSpace=X,dt.toneMapping=Y),ft}function vc(E){if(E.uniformsList===null){let O=E.currentProgram.getUniforms();E.uniformsList=ds.seqWithValue(O.seq,E.uniforms)}return E.uniformsList}function yc(E,O){let $=Pt.get(E);$.outputColorSpace=O.outputColorSpace,$.batching=O.batching,$.batchingColor=O.batchingColor,$.instancing=O.instancing,$.instancingColor=O.instancingColor,$.instancingMorph=O.instancingMorph,$.skinning=O.skinning,$.morphTargets=O.morphTargets,$.morphNormals=O.morphNormals,$.morphColors=O.morphColors,$.morphTargetsCount=O.morphTargetsCount,$.numClippingPlanes=O.numClippingPlanes,$.numIntersection=O.numClipIntersection,$.vertexAlphas=O.vertexAlphas,$.vertexTangents=O.vertexTangents,$.toneMapping=O.toneMapping}function rd(E,O,$,X,Y){O.isScene!==!0&&(O=Ye),Ot.resetTextureUnits();let dt=O.fog,Mt=X.isMeshStandardMaterial||X.isMeshLambertMaterial||X.isMeshPhongMaterial?O.environment:null,ft=z===null?C.outputColorSpace:z.isXRRenderTarget===!0?z.texture.colorSpace:qt.workingColorSpace,xt=X.isMeshStandardMaterial||X.isMeshLambertMaterial&&!X.envMap||X.isMeshPhongMaterial&&!X.envMap,Tt=L.get(X.envMap||Mt,xt),Dt=X.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,Xt=!!$.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),wt=!!$.morphAttributes.position,Wt=!!$.morphAttributes.normal,pe=!!$.morphAttributes.color,se=un;X.toneMapped&&(z===null||z.isXRRenderTarget===!0)&&(se=C.toneMapping);let ie=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,Pe=ie!==void 0?ie.length:0,St=Pt.get(X),Oe=w.state.lights;if(fe===!0&&(sn===!0||E!==G)){let re=E===G&&X.id===H;j.setState(X,E,re)}let Jt=!1,xi=!1;X.version===St.__version?St.needsLights&&St.lightsStateVersion!==Oe.state.version||Y.isBatchedMesh&&St.batching===!1||!Y.isBatchedMesh&&St.batching===!0||Y.isBatchedMesh&&St.batchingColor===!0&&Y._colorsTexture===null||Y.isBatchedMesh&&St.batchingColor===!1&&Y._colorsTexture!==null||Y.isInstancedMesh&&St.instancing===!1||!Y.isInstancedMesh&&St.instancing===!0||Y.isSkinnedMesh&&St.skinning===!1||!Y.isSkinnedMesh&&St.skinning===!0||Y.isInstancedMesh&&St.instancingColor===!0&&Y.instanceColor===null||Y.isInstancedMesh&&St.instancingColor===!1&&Y.instanceColor!==null||Y.isInstancedMesh&&St.instancingMorph===!0&&Y.morphTexture===null||Y.isInstancedMesh&&St.instancingMorph===!1&&Y.morphTexture!==null||St.envMap!==Tt||X.fog===!0&&St.fog!==dt||St.numClippingPlanes!==void 0&&(St.numClippingPlanes!==j.numPlanes||St.numIntersection!==j.numIntersection)||St.vertexAlphas!==Dt||St.vertexTangents!==Xt||St.morphTargets!==wt||St.morphNormals!==Wt||St.morphColors!==pe||St.morphTargetsCount!==Pe||St.numLightProbeGrids!==xc(w.state.lightProbeGridArray)?Jt=!0:(St.outputColorSpace!==ft||St.toneMapping!==se)&&(xi=!0):(Jt=!0,St.__version=X.version);let Ie=St.currentProgram;(Jt===!0||xi===!0)&&(Ie=xi===!0?sd(X,O,Y,ft,se):xs(X,O,Y),I&&X.isNodeMaterial&&I.onUpdateProgram(X,Ie,St));let ur=!1,Qn=!1,vi=!1,$t=Ie.getUniforms(),Te=St.uniforms;if(ht.useProgram(Ie.program)&&(ur=!0,Qn=!0,vi=!0),X.id!==H&&(H=X.id,Qn=!0),ur||G!==E){ht.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),$t.setValue(k,"projectionMatrix",E.projectionMatrix),$t.setValue(k,"viewMatrix",E.matrixWorldInverse);let be=$t.map.cameraPosition;be!==void 0&&be.setValue(k,fn.setFromMatrixPosition(E.matrixWorld)),ce.logarithmicDepthBuffer&&$t.setValue(k,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&$t.setValue(k,"isOrthographic",E.isOrthographicCamera===!0),G!==E&&(G=E,Qn=!0,vi=!0)}if(St.needsLights&&(Oe.state.sunShadowMap.length>0&&$t.setValue(k,"sunShadowMap",Oe.state.sunShadowMap,Ot),Oe.state.directionalShadowMap.length>0&&$t.setValue(k,"directionalShadowMap",Oe.state.directionalShadowMap,Ot),Oe.state.spotShadowMap.length>0&&$t.setValue(k,"spotShadowMap",Oe.state.spotShadowMap,Ot),Oe.state.pointShadowMap.length>0&&$t.setValue(k,"pointShadowMap",Oe.state.pointShadowMap,Ot)),Y.isSkinnedMesh){$t.setOptional(k,Y,"bindMatrix"),$t.setOptional(k,Y,"bindMatrixInverse");let re=Y.skeleton;re&&(re.boneTexture===null&&re.computeBoneTexture(),$t.setValue(k,"boneTexture",re.boneTexture,Ot))}Y.isBatchedMesh&&($t.setOptional(k,Y,"batchingTexture"),$t.setValue(k,"batchingTexture",Y._matricesTexture,Ot),$t.setOptional(k,Y,"batchingIdTexture"),$t.setValue(k,"batchingIdTexture",Y._indirectTexture,Ot),$t.setOptional(k,Y,"batchingColorTexture"),Y._colorsTexture!==null&&$t.setValue(k,"batchingColorTexture",Y._colorsTexture,Ot));let mn=$.morphAttributes;if((mn.position!==void 0||mn.normal!==void 0||mn.color!==void 0)&&N.update(Y,$,Ie),(Qn||St.receiveShadow!==Y.receiveShadow)&&(St.receiveShadow=Y.receiveShadow,$t.setValue(k,"receiveShadow",Y.receiveShadow)),(X.isMeshStandardMaterial||X.isMeshLambertMaterial||X.isMeshPhongMaterial)&&X.envMap===null&&O.environment!==null&&(Te.envMapIntensity.value=O.environmentIntensity),Te.dfgLUT!==void 0&&(Te.dfgLUT.value=r_()),Qn){if($t.setValue(k,"toneMappingExposure",C.toneMappingExposure),St.needsLights&&od(Te,vi),dt&&X.fog===!0&&at.refreshFogUniforms(Te,dt),at.refreshMaterialUniforms(Te,X,rt,bt,w.state.transmissionRenderTarget[E.id]),St.needsLights&&St.numLightProbeGrids>0){let re=M,be=0;for(let Tn of w.state.lightProbeGridArray)Tn.texture!==null&&(re.textures[be]=Tn.texture,re.min[be]=Tn.boundingBox.min,re.max[be]=Tn.boundingBox.max,re.resolution[be]=Tn.resolution,re.intensity[be]=Tn.intensity,be++);for(let Tn in re)re[Tn].length=be;Te.probesSH.value=re.textures,Te.probesMin.value=re.min,Te.probesMax.value=re.max,Te.probesResolution.value=re.resolution,Te.probesIntensity.value=re.intensity}ds.upload(k,vc(St),Te,Ot)}if(X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(ds.upload(k,vc(St),Te,Ot),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&$t.setValue(k,"center",Y.center),$t.setValue(k,"modelViewMatrix",Y.modelViewMatrix),$t.setValue(k,"normalMatrix",Y.normalMatrix),$t.setValue(k,"modelMatrix",Y.matrixWorld),X.uniformsGroups!==void 0){let re=X.uniformsGroups;for(let be=0,Tn=re.length;be<Tn;be++){let Sc=re[be];mt.update(Sc,Ie),mt.bind(Sc,Ie)}}return Ie}function od(E,O){E.ambientLightColor.needsUpdate=O,E.sunLights.needsUpdate=O,E.sunLightShadows.needsUpdate=O,E.directionalLights.needsUpdate=O,E.directionalLightShadows.needsUpdate=O,E.pointLights.needsUpdate=O,E.pointLightShadows.needsUpdate=O,E.spotLights.needsUpdate=O,E.spotLightShadows.needsUpdate=O,E.rectAreaLights.needsUpdate=O,E.hemisphereLights.needsUpdate=O}function ad(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return F},this.getActiveMipmapLevel=function(){return B},this.getRenderTarget=function(){return z},this.setRenderTargetTextures=function(E,O,$){let X=Pt.get(E);X.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,X.__autoAllocateDepthBuffer===!1&&(X.__useRenderToTexture=!1),Pt.get(E.texture).__webglTexture=O,Pt.get(E.depthTexture).__webglTexture=X.__autoAllocateDepthBuffer?void 0:$,X.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,O){let $=Pt.get(E);$.__webglFramebuffer=O,$.__useDefaultFramebuffer=O===void 0},this.setRenderTarget=function(E,O=0,$=0){z=E,F=O,B=$;let X=null,Y=!1,dt=!1;if(E){let ft=Pt.get(E);if(ft.__useDefaultFramebuffer!==void 0){ht.bindFramebuffer(k.FRAMEBUFFER,ft.__webglFramebuffer),Z.copy(E.viewport),it.copy(E.scissor),vt=E.scissorTest,ht.viewport(Z),ht.scissor(it),ht.setScissorTest(vt),H=-1;return}else if(ft.__webglFramebuffer===void 0)Ot.setupRenderTarget(E);else if(ft.__hasExternalTextures)Ot.rebindTextures(E,Pt.get(E.texture).__webglTexture,Pt.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let Dt=E.depthTexture;if(ft.__boundDepthTexture!==Dt){if(Dt!==null&&Pt.has(Dt)&&(E.width!==Dt.image.width||E.height!==Dt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ot.setupDepthRenderbuffer(E)}}let xt=E.texture;(xt.isData3DTexture||xt.isDataArrayTexture||xt.isCompressedArrayTexture)&&(dt=!0);let Tt=Pt.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Tt[O])?X=Tt[O][$]:X=Tt[O],Y=!0):E.samples>0&&Ot.useMultisampledRTT(E)===!1?X=Pt.get(E).__webglMultisampledFramebuffer:Array.isArray(Tt)?X=Tt[$]:X=Tt,Z.copy(E.viewport),it.copy(E.scissor),vt=E.scissorTest}else Z.copy(Ct).multiplyScalar(rt).round(),it.copy(Zt).multiplyScalar(rt).round(),vt=ne;if($!==0&&(X=A),ht.bindFramebuffer(k.FRAMEBUFFER,X)&&ht.drawBuffers(E,X),ht.viewport(Z),ht.scissor(it),ht.setScissorTest(vt),Y){let ft=Pt.get(E.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+O,ft.__webglTexture,$)}else if(dt){let ft=O;for(let xt=0;xt<E.textures.length;xt++){let Tt=Pt.get(E.textures[xt]);k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0+xt,Tt.__webglTexture,$,ft)}}else if(E!==null&&$!==0){let ft=Pt.get(E.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,ft.__webglTexture,$)}H=-1};function Mc(E){let O=Pt.get(E);return(O.__readFormat!==E.format||O.__readType!==E.type)&&(O.__readFormat=E.format,O.__readType=E.type,O.__formatReadable=ce.textureFormatReadable(E.format),O.__typeReadable=ce.textureTypeReadable(E.type)),O}this.readRenderTargetPixels=function(E,O,$,X,Y,dt,Mt,ft=0){if(!(E&&E.isWebGLRenderTarget)){Rt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let xt=Pt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Mt!==void 0&&(xt=xt[Mt]),Array.isArray(xt)&&(xt=xt[0]),xt){let Tt=ht.getBoundFramebuffer(k.READ_FRAMEBUFFER);ht.bindFramebuffer(k.READ_FRAMEBUFFER,xt);try{let Dt=E.textures[ft],Xt=Dt.format,wt=Dt.type;E.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+ft);let Wt=Mc(Dt);if(Wt.__formatReadable===!1){Rt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Wt.__typeReadable===!1){Rt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=E.width-X&&$>=0&&$<=E.height-Y&&k.readPixels(O,$,X,Y,ot.convert(Xt),ot.convert(wt),dt)}finally{ht.bindFramebuffer(k.READ_FRAMEBUFFER,Tt)}}},this.readRenderTargetPixelsAsync=async function(E,O,$,X,Y,dt,Mt,ft=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let xt=Pt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Mt!==void 0&&(xt=xt[Mt]),Array.isArray(xt)&&(xt=xt[0]),xt)if(O>=0&&O<=E.width-X&&$>=0&&$<=E.height-Y){let Tt=ht.getBoundFramebuffer(k.READ_FRAMEBUFFER);ht.bindFramebuffer(k.READ_FRAMEBUFFER,xt);let Dt=E.textures[ft],Xt=Dt.format,wt=Dt.type;E.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+ft);let Wt=Mc(Dt);if(Wt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Wt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let pe=k.createBuffer();k.bindBuffer(k.PIXEL_PACK_BUFFER,pe),k.bufferData(k.PIXEL_PACK_BUFFER,dt.byteLength,k.STREAM_READ),k.readPixels(O,$,X,Y,ot.convert(Xt),ot.convert(wt),0),k.bindBuffer(k.PIXEL_PACK_BUFFER,null),ht.bindFramebuffer(k.READ_FRAMEBUFFER,Tt);let se=k.fenceSync(k.SYNC_GPU_COMMANDS_COMPLETE,0);return k.flush(),await Uh(k,se,4),k.bindBuffer(k.PIXEL_PACK_BUFFER,pe),k.getBufferSubData(k.PIXEL_PACK_BUFFER,0,dt),k.bindBuffer(k.PIXEL_PACK_BUFFER,null),k.deleteBuffer(pe),k.deleteSync(se),dt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,O=null,$=0){let X=Math.pow(2,-$),Y=Math.floor(E.image.width*X),dt=Math.floor(E.image.height*X),Mt=O!==null?O.x:0,ft=O!==null?O.y:0;Ot.setTexture2D(E,0),ht.activeTexture(k.TEXTURE0),k.copyTexSubImage2D(k.TEXTURE_2D,$,0,0,Mt,ft,Y,dt),ht.unbindTexture()},this.copyTextureToTexture=function(E,O,$=null,X=null,Y=0,dt=0){let Mt,ft,xt,Tt,Dt,Xt,wt,Wt,pe,se=E.isCompressedTexture?E.mipmaps[dt]:E.image;if($!==null)Mt=$.max.x-$.min.x,ft=$.max.y-$.min.y,xt=$.isBox3?$.max.z-$.min.z:1,Tt=$.min.x,Dt=$.min.y,Xt=$.isBox3?$.min.z:0;else{let $t=Math.pow(2,-Y);Mt=Math.floor(E.width*$t),ft=Math.floor(E.height*$t),E.isDataArrayTexture?xt=se.depth:E.isData3DTexture?xt=Math.floor(se.depth*$t):xt=1,Tt=0,Dt=0,Xt=0}X!==null?(wt=X.x,Wt=X.y,pe=X.z):(wt=0,Wt=0,pe=0);let ie=ot.convert(O.format),Pe=ot.convert(O.type),St;O.isData3DTexture?(Ot.setTexture3D(O,0),St=k.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(Ot.setTexture2DArray(O,0),St=k.TEXTURE_2D_ARRAY):(Ot.setTexture2D(O,0),St=k.TEXTURE_2D),ht.activeTexture(k.TEXTURE0),ht.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,O.flipY),ht.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),ht.pixelStorei(k.UNPACK_ALIGNMENT,O.unpackAlignment);let Oe=ht.getParameter(k.UNPACK_ROW_LENGTH),Jt=ht.getParameter(k.UNPACK_IMAGE_HEIGHT),xi=ht.getParameter(k.UNPACK_SKIP_PIXELS),Ie=ht.getParameter(k.UNPACK_SKIP_ROWS),ur=ht.getParameter(k.UNPACK_SKIP_IMAGES);ht.pixelStorei(k.UNPACK_ROW_LENGTH,se.width),ht.pixelStorei(k.UNPACK_IMAGE_HEIGHT,se.height),ht.pixelStorei(k.UNPACK_SKIP_PIXELS,Tt),ht.pixelStorei(k.UNPACK_SKIP_ROWS,Dt),ht.pixelStorei(k.UNPACK_SKIP_IMAGES,Xt);let Qn=E.isDataArrayTexture||E.isData3DTexture,vi=O.isDataArrayTexture||O.isData3DTexture;if(E.isDepthTexture){let $t=Pt.get(E),Te=Pt.get(O),mn=Pt.get($t.__renderTarget),re=Pt.get(Te.__renderTarget);ht.bindFramebuffer(k.READ_FRAMEBUFFER,mn.__webglFramebuffer),ht.bindFramebuffer(k.DRAW_FRAMEBUFFER,re.__webglFramebuffer);for(let be=0;be<xt;be++)Qn&&(k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Pt.get(E).__webglTexture,Y,Xt+be),k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Pt.get(O).__webglTexture,dt,pe+be)),k.blitFramebuffer(Tt,Dt,Tt+Mt,Dt+ft,wt,Wt,wt+Mt,Wt+ft,k.DEPTH_BUFFER_BIT,k.NEAREST);ht.bindFramebuffer(k.READ_FRAMEBUFFER,null),ht.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else if(Y!==0||E.isRenderTargetTexture||Pt.has(E)){let $t=Pt.get(E),Te=Pt.get(O);ht.bindFramebuffer(k.READ_FRAMEBUFFER,D),ht.bindFramebuffer(k.DRAW_FRAMEBUFFER,U);for(let mn=0;mn<xt;mn++)Qn?k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,$t.__webglTexture,Y,Xt+mn):k.framebufferTexture2D(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,$t.__webglTexture,Y),vi?k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Te.__webglTexture,dt,pe+mn):k.framebufferTexture2D(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,Te.__webglTexture,dt),Y!==0?k.blitFramebuffer(Tt,Dt,Tt+Mt,Dt+ft,wt,Wt,wt+Mt,Wt+ft,k.COLOR_BUFFER_BIT,k.NEAREST):vi?k.copyTexSubImage3D(St,dt,wt,Wt,pe+mn,Tt,Dt,Mt,ft):k.copyTexSubImage2D(St,dt,wt,Wt,Tt,Dt,Mt,ft);ht.bindFramebuffer(k.READ_FRAMEBUFFER,null),ht.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else vi?E.isDataTexture||E.isData3DTexture?k.texSubImage3D(St,dt,wt,Wt,pe,Mt,ft,xt,ie,Pe,se.data):O.isCompressedArrayTexture?k.compressedTexSubImage3D(St,dt,wt,Wt,pe,se.width,se.height,xt,ie,se.data):k.texSubImage3D(St,dt,wt,Wt,pe,Mt,ft,xt,ie,Pe,se):E.isDataTexture?k.texSubImage2D(k.TEXTURE_2D,dt,wt,Wt,Mt,ft,ie,Pe,se.data):E.isCompressedTexture?k.compressedTexSubImage2D(k.TEXTURE_2D,dt,wt,Wt,se.width,se.height,ie,se.data):k.texSubImage2D(k.TEXTURE_2D,dt,wt,Wt,Mt,ft,ie,Pe,se);ht.pixelStorei(k.UNPACK_ROW_LENGTH,Oe),ht.pixelStorei(k.UNPACK_IMAGE_HEIGHT,Jt),ht.pixelStorei(k.UNPACK_SKIP_PIXELS,xi),ht.pixelStorei(k.UNPACK_SKIP_ROWS,Ie),ht.pixelStorei(k.UNPACK_SKIP_IMAGES,ur),dt===0&&O.generateMipmaps===!0&&O.mipmapsAutoUpdate===!0&&k.generateMipmap(St),ht.unbindTexture()},this.initRenderTarget=function(E){Pt.get(E).__webglFramebuffer===void 0&&Ot.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?Ot.setTextureCube(E,0):E.isData3DTexture?Ot.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?Ot.setTexture2DArray(E,0):Ot.setTexture2D(E,0),ht.unbindTexture()},this.resetState=function(){F=0,B=0,z=null,ht.reset(),pt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return cn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=qt._getDrawingBufferColorSpace(t),e.unpackColorSpace=qt._getUnpackColorSpace()}};var bu={light:{env:1.22,key:2.6,hemi:.12,exp:1.04,bar:2.3,sheen:.34,tint:"#0c1a1e",ta:.1,shadow:.5,shadowC:"#0d1719",bounce:.85,dome:[.62,.4,.2],cards:1},dark:{env:1.28,key:2.1,hemi:.08,exp:1.06,bar:2.5,sheen:.26,tint:"#070d0f",ta:.1,shadow:.62,shadowC:"#020405",bounce:.1,dome:[.16,.09,.03],cards:1.05}};function Ni(i,t,e,n,s,r=0,o=[0,.22,0]){let l=[],c=[],h=[];for(let m=0;m<=24;m++){let _=m/24,x=0;for(let f=0;f<s.length-1;f++){let[p,y]=s[f],[T,M]=s[f+1];if(_>=p&&_<=T){let R=(_-p)/(T-p||1),w=R*R*(3-2*R);x=y+(M-y)*w}}for(let f of[-.5,.5])l.push(f*e[0],(_-.5)*e[1],0),c.push(x*n,x*n*1,x*n*1.005);if(m<24){let f=m*2;h.push(f,f+1,f+3,f,f+3,f+2)}}let g=new Ve;g.setAttribute("position",new me(new Float32Array(l),3)),g.setAttribute("color",new me(new Float32Array(c),3)),g.setIndex(h);let d=new _e(g,new rs({vertexColors:!0,side:He}));return d.position.set(...t),d.lookAt(...o),d.rotateZ(r*Math.PI/180),i.add(d),d}function o_(i){let t=new Ti,e=i.cards,n=(r,o)=>[[0,.02],[r,1],[o,1],[1,.02]],s=new _e(new qn(2,2),new xe({depthTest:!1,depthWrite:!1,uniforms:{d:{value:new V(...i.dome)},b:{value:i.bounce},i:{value:new Ht}},vertexShader:"varying vec3 r; void main(){ vec4 q=inverse(projectionMatrix)*vec4(position.xy,1.,1.); r=(inverse(viewMatrix)*vec4(q.xyz,0.)).xyz; gl_Position=vec4(position.xy,.9999,1.); }",fragmentShader:"varying vec3 r; uniform vec3 d; uniform float b; void main(){ vec3 v=normalize(r); float u=v.y; float c=u>0.?mix(d.y,d.x,smoothstep(0.,.9,u)):mix(d.y,b*.62,smoothstep(0.,.35,-u)); c=mix(c,d.z,exp(-u*u*60.)*.75); gl_FragColor=vec4(vec3(c)*vec3(.985,1.,1.005),1.); }"}));return s.frustumCulled=!1,s.renderOrder=-1,t.add(s),Ni(t,[2.6,.75,-1.5],[1.9,2.8],5.2*e,[[0,.04],[.22,.12],[.45,.7],[.62,1],[.72,.42],[.82,.1],[.92,.45],[1,.05]],12),Ni(t,[2.9,.6,1.3],[.8,2.2],4.2*e,n(.35,.7),6),Ni(t,[-.4,3.1,.5],[3.2,1.7],4.6*e,n(.3,.7),0),Ni(t,[-1.4,1.5,3],[2.2,1.5],3.4*e,n(.4,.7),-24),Ni(t,[-3,.8,-.4],[.7,2.4],4.6*e,n(.3,.7),0),Ni(t,[-1.6,1,-2.9],[1.6,2.2],3.2*e,n(.4,.75),10),Ni(t,[1.2,.35,3.1],[.35,2],2.6*e,n(.3,.7),0),t}var ic="varying vec2 vUv; void main(){ vUv=position.xy*.5+.5; gl_Position=vec4(position.xy,0.,1.); }",wu="uniform mat4 uIP; float ld(vec2 u){return texture2D(tD,u).x;} vec3 vp(vec2 u,float d){vec4 q=uIP*vec4(u*2.-1.,d*2.-1.,1.);return q.xyz/q.w;}",da=class{constructor(t,{theme:e="light",phone:n=!1}={}){this.phone=n;let s=this.r=new ca({canvas:t,antialias:!1,alpha:!0,powerPreference:"high-performance",premultipliedAlpha:!0,stencil:!1,depth:!1});s.setClearColor(0,0),s.toneMapping=un,s.outputColorSpace=Ai,s.shadowMap.enabled=!0,s.shadowMap.type=Ri,s.shadowMap.autoUpdate=!1,s.info.autoReset=!1,this.scene=new Ti,this.cam=new Be(28,1,.05,14),this.hemi=new Vs(16777215,10465460,.1),this.scene.add(this.hemi);let r=this.key=new Ws(16777215,2);r.castShadow=!0,r.shadow.mapSize.set(n?1024:2048,n?1024:2048),r.shadow.bias=-4e-4,r.shadow.normalBias=.0012,r.shadow.radius=n?2.2:2.6,this.keyPos=new V(1.25,1.75,1.75),r.position.copy(this.keyPos),this.scene.add(r,r.target),this.setShadowBox(.46,new V(0,.24,0)),this.quad=new _e(new qn(2,2)),this.quad.frustumCulled=!1,this.qs=new Ti,this.qs.add(this.quad),this.qc=new Ci(-1,1,1,-1,0,1),this.aoM=new xe({depthTest:!1,depthWrite:!1,uniforms:{tD:{value:null},uIP:{value:new Ht},uP:{value:new Bt},uPx:{value:new Bt},uF:{value:0},uR:{value:.042}},defines:{NS:n?8:14},vertexShader:ic,fragmentShader:`varying vec2 vUv; uniform sampler2D tD; uniform vec2 uP,uPx; uniform float uF,uR; ${wu}
void main(){ float d=ld(vUv); if(d>=1.){gl_FragColor=vec4(1.);return;} vec3 p=vp(vUv,d); vec2 e=uPx; float dl=ld(vUv-vec2(e.x,0.)),dr=ld(vUv+vec2(e.x,0.)),dt=ld(vUv+vec2(0.,e.y)),db=ld(vUv-vec2(0.,e.y)); vec3 dx=abs(dl-d)<abs(dr-d)?p-vp(vUv-vec2(e.x,0.),dl):vp(vUv+vec2(e.x,0.),dr)-p; vec3 dy=abs(db-d)<abs(dt-d)?p-vp(vUv-vec2(0.,e.y),db):vp(vUv+vec2(0.,e.y),dt)-p; vec3 n=normalize(cross(dx,dy));
 float ph=fract(52.9829189*fract(dot(gl_FragCoord.xy+uF*5.588238,vec2(.06711056,.00583715))))*6.2831853; vec2 rad=uP*uR/-p.z; float mx=.09; rad*=min(1.,mx/max(rad.x,rad.y)); float s=0.,wt=0.; for(int i=0;i<NS;i++){ float a=(float(i)+.5)/float(NS); float t=ph+float(i)*2.399963; vec2 u=vUv+vec2(cos(t),sin(t))*rad*a; float q=ld(u); if(q>=1.) continue; vec3 v=vp(u,q)-p; float vv=dot(v,v),vn_=dot(v,n)-.0004; float f=max(0.,1.-vv/(uR*uR)); s+=f*f*max(0.,vn_)/(sqrt(vv)+.0006); } gl_FragColor=vec4(vec3(clamp(1.-s*2.5/float(NS),0.,1.)),1.); }`}),this.cpM=new xe({depthTest:!1,depthWrite:!1,blending:0,uniforms:{tC:{value:null},tA:{value:null},tD:{value:null},tP:{value:null},uIP:{value:new Ht},uE:{value:1},uAO:{value:1},uAx:{value:new Bt},uW:{value:1},uFl:{value:0}},vertexShader:ic,fragmentShader:`varying vec2 vUv; uniform sampler2D tC,tA,tD,tP; uniform float uE,uAO,uW; uniform vec2 uAx; ${wu}
float ao(){ float d=ld(vUv); if(d>=1.) return 1.; float z=vp(vUv,d).z,s=0.,w=0.; for(int j=0;j<4;j++) for(int i=0;i<4;i++){ vec2 u=vUv+(vec2(float(i),float(j))-1.5)*uAx; float q=ld(u),k=exp(-abs(vp(u,q).z-z)*220.); s+=k*texture2D(tA,u).x; w+=k; } return w>0.?s/w:1.; }
vec3 tm(vec3 c){ c*=uE; float x=min(c.r,min(c.g,c.b)); float o=x<.08?x-6.25*x*x:.04; c-=o; float p=max(c.r,max(c.g,c.b)); const float st=.76; if(p<st) return c; float d=1.-st; float np=1.-d*d/(p+d-st); c*=np/p; float g=1.-1./(.15*(p-np)+1.); return mix(c,vec3(np),g); }
vec3 srgb(vec3 c){ return mix(1.055*pow(max(c,vec3(.0031308)),vec3(1./2.4))-.055,12.92*c,step(c,vec3(.0031308))); }
void main(){ vec4 c=texture2D(tC,vUv); vec3 k=c.a>0.?c.rgb/c.a:vec3(0.); float a=mix(1.,ao(),uAO); k*=mix(vec3(a),vec3(1.),vec3(.02,.05,.055)*(1.-a)); vec4 o=vec4(srgb(clamp(tm(k),0.,1.))*c.a,c.a); gl_FragColor=mix(texture2D(tP,vUv),o,uW); }`}),this.blM=new xe({depthTest:!1,depthWrite:!1,blending:0,uniforms:{tC:{value:null}},vertexShader:ic,fragmentShader:"varying vec2 vUv; uniform sampler2D tC; void main(){ gl_FragColor=texture2D(tC,vUv); }"}),this.floor=new _e(new qn(6,6),new xe({transparent:!0,depthWrite:!1,uniforms:{uB:{value:[0,0,.2,.1].slice()},uC:{value:new Ft},uK:{value:.5},uH:{value:1}},vertexShader:"varying vec2 p; void main(){ p=position.xy; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:`varying vec2 p; uniform float uB[4]; uniform vec3 uC; uniform float uK,uH; float bx(vec2 q,vec2 b,float r){ vec2 d=abs(q)-b+r; return length(max(d,0.))+min(max(d.x,d.y),0.)-r; }
void main(){ vec2 q=p-vec2(uB[0],-uB[1]),b=vec2(uB[2],uB[3]); float c=1.-smoothstep(-.010,.030,bx(q,b-.012,.02)); float m=1.-smoothstep(-.07,.15,bx(q-vec2(-.02,.02),b,.05)); float w=1.-smoothstep(-.16,.46,bx(q-vec2(-.08,.07),b*vec2(1.05,1.15),.12)); float a=uK*(.62*c*uH+.42*m*m+.30*w*w); a=1.-exp(-a*1.35); gl_FragColor=vec4(uC,a); }`})),this.floor.rotation.x=-Math.PI/2,this.floor.renderOrder=-5,this.scene.add(this.floor),this.n=0,this.setTheme(e)}setShadowBox(t,e){let n=this.key.shadow.camera;n.left=n.bottom=-t,n.right=n.top=t,n.near=.6,n.far=5.2,n.updateProjectionMatrix(),this.key.target.position.copy(e),this.key.position.copy(this.keyPos).add(e),this.key.target.updateMatrixWorld(),this.shadowC=e}setTheme(t){let e=this.L=bu[t]||bu.light;this.theme=t;let n=new fs(this.r),s=o_(e),r=n.fromScene(s,.012,.1,20);s.traverse(a=>{a.geometry&&a.geometry.dispose(),a.material&&a.material.dispose()}),n.dispose(),this.env&&this.env.dispose(),this.env=r,this.scene.environment=r.texture,this.scene.environmentIntensity=e.env,this.key.intensity=e.key,this.hemi.intensity=e.hemi,this.cpM.uniforms.uE.value=e.exp;let o=this.floor.material.uniforms;o.uC.value.set(e.shadowC),o.uK.value=e.shadow}size(t,e,n){let s=Math.max(2,Math.round(t*n)),r=Math.max(2,Math.round(e*n));if(this.W===s&&this.H===r)return;this.W=s,this.H=r,this.r.setPixelRatio(1),this.r.setSize(s,r,!1),this.cam.aspect=t/e,this.freeTargets();let o=new Mn(s,r,en);o.minFilter=o.magFilter=Qt,this.rt=new Ee(s,r,{type:We,samples:4,depthTexture:o,minFilter:ge,magFilter:ge,generateMipmaps:!1});let a=this.phone?.5:1;this.aw=Math.ceil(s*a),this.ah=Math.ceil(r*a),this.ao=new Ee(this.aw,this.ah,{type:Ne,depthBuffer:!1,minFilter:this.phone?ge:Qt,magFilter:this.phone?ge:Qt});let l={type:We,depthBuffer:!1,minFilter:Qt,magFilter:Qt};this.A=new Ee(s,r,l),this.B=new Ee(s,r,l),this.n=0}freeTargets(){for(let t of["rt","ao","A","B"])this[t]&&(this[t].depthTexture&&this[t].depthTexture.dispose(),this[t].dispose(),this[t]=null)}pass(t,e){this.quad.material=t,this.r.setRenderTarget(e),this.r.render(this.qs,this.qc)}draw(t,e){let{r:n,cam:s,W:r,H:o}=this,a=t?this.n:0;if(!this.rt)return 0;if(n.info.reset(),t){let g=(d,m)=>{let _=1,x=0;for(;d>0;)_/=m,x+=_*(d%m),d=d/m|0;return x};if(s.setViewOffset(r,o,g(a+1,2)-.5,g(a+1,3)-.5,r,o),!this.phone){let d=2.399963*a,m=Math.sqrt((a%32+.5)/32)*.19;this.key.position.copy(this.keyPos).add(this.shadowC),this.key.position.x+=Math.cos(d)*m,this.key.position.z+=Math.sin(d)*m*.8,this.key.position.y+=Math.sin(d*1.7)*m*.4,this.key.updateMatrixWorld(),e=!0}}else s.clearViewOffset(),this.moved&&(this.key.position.copy(this.keyPos).add(this.shadowC),e=!0);this.moved=t&&!this.phone,e&&(n.shadowMap.needsUpdate=!0),n.setRenderTarget(this.rt),n.clear(),n.render(this.scene,s);let l=this.aoM.uniforms,c=this.cpM.uniforms,h=s.projectionMatrix.elements;return l.tD.value=c.tD.value=this.rt.depthTexture,l.uIP.value.copy(s.projectionMatrixInverse),c.uIP.value.copy(s.projectionMatrixInverse),l.uP.value.set(h[0]*.5,h[5]*.5),l.uPx.value.set(1/r,1/o),l.uF.value=a%64,this.noAO||this.pass(this.aoM,this.ao),c.tC.value=this.rt.texture,c.tA.value=this.ao.texture,c.uAx.value.set(1/this.aw,1/this.ah),c.uAO.value=this.noAO?0:.92,c.uW.value=1/(a+1),c.tP.value=this.A.texture,this.pass(this.cpM,this.B),[this.A,this.B]=[this.B,this.A],this.blM.uniforms.tC.value=this.A.texture,this.pass(this.blM,null),this.n=a+1,this.stats={tris:n.info.render.triangles,calls:n.info.render.calls},this.n}destroy(){this.freeTargets(),this.env&&this.env.dispose();for(let t of[this.aoM,this.cpM,this.blM,this.floor.material])t.dispose();this.floor.geometry.dispose(),this.quad.geometry.dispose(),this.key.shadow.map&&this.key.shadow.map.dispose(),this.r.dispose(),this.r.forceContextLoss&&this.r.forceContextLoss()}};var sc={ti:["#B4BEC3",.29,1,1,1],ti_z:["#B4BEC3",.29,1,2,1],ti_edge:["#C9D1D5",.16,1,0,0],ti_mesh:["#949FA5",.36,1,0,0],ti_part:["#AEB8BD",.31,1,1,.9],ti_party:["#A8B2B7",.31,1,2,.9],gun:["#4C5B61",.38,1,1,.6],gun_dark:["#3B484E",.42,1,1,.45],teal:["#2F8C8A",.3,1,1,.5],teal_ink:["#3B9C99",.5,0,0,0],alu:["#A0AAAF",.36,1,0,0],fin:["#9BA6AB",.4,1,0,0],fin_dk:["#39454A",.5,1,0,0],finblk:["#0D1214",.8,.3,0,0],nickel:["#C9CFD2",.19,1,0,0],steel:["#929B9F",.35,1,1,.7],gold:["#D9B36A",.28,1,0,0],brass:["#B99A5B",.34,1,0,0],tin:["#C4CACD",.28,1,0,0],powder:["#1C2427",.58,0,3,1],powder_lt:["#232D31",.56,0,3,1],black:["#0E1315",.45,0,4,1],rubber:["#0B0E10",.85,0,4,1],blade:["#3A474C",.34,0,0,0],frame:["#192124",.5,0,4,1],pkg:["#14191C",.46,0,0,0],pkg2:["#0F1315",.38,0,0,0],choke:["#353B3E",.62,.3,4,1],mlcc:["#8D7A5C",.45,0,0,0],res:["#0D0F10",.38,0,0,0],void:["#050708",.95,0,0,0],jack:["#0A0D0F",.5,0,0,0],jack2:["#11181B",.4,0,0,0],sleeve:["#20282C",.8,0,6,1],sleeve_ti:["#4B585E",.76,0,6,1],label:["#C9D1D4",.55,0,0,0],label_dk:["#1C2629",.45,0,0,0],frit:["#080B0C",.2,0,0,0],glass_edge:["#5F8587",.2,.4,0,0],filter:["#0E1315",.85,0,0,0],die:["#39434A",.1,.8,0,0],led_white:["#F3F7F7",.5,0,5,2.4],led_teal:["#58C9C2",.5,0,5,.9],led_soft:["#BFE6E3",.6,0,5,.55],ringlit:["#192124",.5,0,4,1],acrylic:["#2E3A3F",.3,0,0,0],coolant:["#101719",.55,0,6,1]},gs=Object.keys(sc),Bn=Object.fromEntries(gs.map((i,t)=>[i,t]));var Tu=i=>new Ft(i),Au=()=>gs.map(()=>new te);function a_(){let i=Au(),t=Au();return gs.forEach((e,n)=>{let[s,r,o,a,l]=sc[e],c=Tu(s);i[n].set(c.r,c.g,c.b,r),t[n].set(o,a,l,0)}),{a:i,b:t}}function Eu(){let i=a_();return{uMA:{value:i.a},uMB:{value:i.b},uLo:{value:new V},uHi:{value:new V},uIn:{value:0},uBar:{value:new te(0,0,0,1)},uBarW:{value:1},uEnvK:{value:1},uSelC:{value:Tu("#58C9C2")}}}var l_=`attribute float aM; flat varying vec4 vA; flat varying vec4 vB; varying vec3 vP; varying vec3 vN0; varying vec3 vW; uniform vec4 uMA[${gs.length}]; uniform vec4 uMB[${gs.length}];
#ifdef PERF
attribute vec4 aP; varying vec4 vQ;
#endif
`,c_=`
int mi=int(aM+.5); vA=uMA[mi]; vB=uMB[mi]; vP=position; vN0=normal; vec4 wq=modelMatrix*vec4(position,1.); vW=vec3(wq.x*1000.,-wq.z*1000.,wq.y*1000.-13.4);
#ifdef PERF
vQ=aP;
#endif
`,h_=`flat varying vec4 vA; flat varying vec4 vB; varying vec3 vP; varying vec3 vN0; varying vec3 vW; uniform vec3 uLo,uHi,uSelC; uniform float uIn,uBarW,uEnvK,uSel; uniform vec4 uBar; uniform mat3 normalMatrix;
float h21(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y);}
float inside(){vec3 a=smoothstep(uLo-2.,uLo+3.,vW)*(1.-smoothstep(uHi-3.,uHi+2.,vW));return a.x*a.y*a.z*uIn;}
#ifdef PERF
varying vec4 vQ; float hx(vec2 p,float s){vec2 q=vec2(s,s*1.7320508),a=mod(p,q)-q*.5,b=mod(p-q*.5,q)-q*.5;return min(length(a),length(b));}
#endif
#ifdef PCB
uniform sampler2D uPcb; uniform vec2 uPS;
#endif
`;function u_(i,t,e){return n=>{Object.assign(n.uniforms,t,i),n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
`+l_).replace("#include <begin_vertex>",`#include <begin_vertex>
`+c_),n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
`+h_).replace("vec4 diffuseColor = vec4( diffuse, opacity );",`vec4 diffuseColor=vec4(vA.rgb,1.); float gRough=vA.w, gMet=vB.x, wall=0.; vec3 gN=vec3(0.); vec3 n0=normalize(vN0); float px=length(fwidth(vP));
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
{ float dp=clamp((vW.y-uLo.y)/max(1.,uHi.y-uLo.y),0.,1.); float hgt=clamp((vW.z-uLo.z)/max(1.,uHi.z-uLo.z),0.,1.); float fx=smoothstep(uHi.x-75.,uHi.x-8.,vW.x); float oc=mix(1.,mix(mix(.95,.62,smoothstep(.0,1.,dp))*mix(.78,1.,hgt),2.3,fx),ins); vec3 rw=(vec4(reflect(-geometryViewDir,geometryNormal),0.)*viewMatrix).xyz; float op=max(smoothstep(-.25,.75,rw.z),smoothstep(.1,.9,rw.x)*(.35+.65*fx)); float so=mix(1.,mix(.40,1.05+.75*fx,op)*mix(1.,.70,smoothstep(.35,.95,rw.y)),ins); reflectedLight.indirectDiffuse*=oc*uEnvK; reflectedLight.indirectSpecular*=so*uEnvK; reflectedLight.directDiffuse*=1.-.5*wall; }`),e&&e.fs&&(n.fragmentShader=e.fs(n.fragmentShader))}}function Cu(i){let t={uSel:{value:0}},e=(s,r,o,a={})=>{let l=new zs({color:16777215,...a});return l.defines={...l.defines,...r},l.onBeforeCompile=u_({...t,...o},i),l.customProgramCacheKey=()=>"bk-"+s,l},n={uPcb:{value:null},uPS:{value:null}};return{own:t,pcbU:n,op:e("op",{},{}),perf:e("perf",{PERF:1},{},{transparent:!0,depthWrite:!0,side:Nn}),pcb:e("pcb",{PCB:1},n)}}var Ru=i=>new xe({transparent:!0,depthWrite:!1,uniforms:i,vertexShader:"varying vec3 vV; varying vec3 vN; varying vec3 vR; varying vec3 vp; void main(){ vec4 w=modelMatrix*vec4(position,1.); vN=normalize(mat3(modelMatrix)*normal); vV=normalize(cameraPosition-w.xyz); vp=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }",fragmentShader:"varying vec3 vV; varying vec3 vN; varying vec3 vp; uniform float uSheen; uniform vec3 uTint; uniform float uTA; void main(){ vec3 V=normalize(vV),N=normalize(vN); float c=abs(dot(V,N)); vec3 R=reflect(-V,N); float fr=.045+.955*pow(1.-c,5.); float t=R.y*.82+R.x*.42*sign(N.z+.001)+R.z*.3*N.x+vp.x*.55*abs(N.z)+vp.z*.55*abs(N.x)-vp.y*.25; float s=smoothstep(.02,.05,t)*(1.-smoothstep(.17,.42,t))+.55*smoothstep(-.10,-.085,t)*(1.-smoothstep(-.055,-.04,t)); float top=smoothstep(.35,.95,R.y)*.8; vec3 col=vec3(.93,.98,1.)*(s*uSheen+top*uSheen*.6+.10); float a=clamp(fr*1.5*(.25+s*uSheen+top),0.,.85); gl_FragColor=vec4(mix(uTint,col,a/(a+uTA)),a+uTA*(1.-a)); }"}),Pu=i=>new xe({transparent:!0,depthWrite:!1,side:He,uniforms:i,vertexShader:"varying vec3 vV; varying vec3 vN; void main(){ vec4 w=modelMatrix*vec4(position,1.); vN=normalize(mat3(modelMatrix)*normal); vV=normalize(cameraPosition-w.xyz); gl_Position=projectionMatrix*viewMatrix*w; }",fragmentShader:"varying vec3 vV; varying vec3 vN; uniform vec3 uC; uniform float uK; void main(){ float f=pow(1.-abs(dot(normalize(vV),normalize(vN))),1.8); gl_FragColor=vec4(uC,(.022+.17*f)*uK*(abs(vN.y)>.9?.4:1.)); }",blending:ci});var Lt=1/50,Re=Math.PI,Zn=Math.hypot,wn=class{constructor(){this.p=[],this.n=[],this.m=[],this.i=[],this.uv=null}v(t,e,n,s,r,o){return this.p.push(t,e,n),this.n.push(s,r,o),this.m.push(this.mat),this.p.length/3-1}t(t,e,n){this.i.push(t,e,n)}q(t,e,n,s){this.i.push(t,e,n,t,n,s)}},rc=(i,t)=>t?i<1.2?8:i<4?14:i<9?22:i<24?36:i<60?64:80:i<4?8:i<9?12:i<24?20:i<60?36:44,d_=(i,t)=>t?i<1?2:i<4?4:i<10?6:9:i<1.5?1:i<5?2:i<10?3:5;function Iu(i,t,e,n,s,r){let o=[];s=Math.max(0,Math.min(s,(e-i)/2,(n-t)/2));for(let[a,l,c]of[[e-s,t+s,-.5],[e-s,n-s,0],[i+s,n-s,.5],[i+s,t+s,1]])for(let h=0;h<=r;h++){let g=Re*(c+.5*h/r);o.push([a+s*Math.cos(g),l+s*Math.sin(g)])}return o}function Lu(i,t,e){let n=i[0],s=e?-1:1;if(n==="r"){let[l,c,h,g,d]=i.slice(1).map(x=>x*Lt);if(d<.05){let x=f=>[[l+f,c+f],[h-f,c+f],[h-f,g-f],[l+f,g-f]];return{P:x(0),I:f=>x(f*s)}}let _=d_(d,t);return{P:Iu(l,c,h,g,d,_),I:x=>Iu(l+x*s,c+x*s,h-x*s,g-x*s,Math.max(d-x*s,.001),_)}}if(n==="c"){let[l,c,h]=i.slice(1).map(m=>m*Lt),g=rc(h,t),d=m=>Array.from({length:g},(_,x)=>[l+m*Math.cos(2*Re*x/g),c+m*Math.sin(2*Re*x/g)]);return{P:d(h),I:m=>d(h-m*s)}}let r=[],o=0,a=0;for(let l=1;l<i.length;l+=2)o+=i[l],a+=i[l+1],r.push([o*Lt,a*Lt]);return ls.area(r.map(([l,c])=>({x:l,y:c})))<0&&r.reverse(),{P:r,I:l=>{l*=s;let c=r.length;return r.map((h,g)=>{let d=r[(g+c-1)%c],m=r[(g+1)%c],_=h[0]-d[0],x=h[1]-d[1],f=m[0]-h[0],p=m[1]-h[1],y=Zn(_,x)||1,T=Zn(f,p)||1;_/=y,x/=y,f/=T,p/=T;let M=-x-p,R=_+f,w=Math.max(.35,1+_*f+x*p);return[h[0]+M*l/w,h[1]+R*l/w]})}}}var f_=()=>!1,Du=([i,t])=>({x:i,y:t,equals:f_}),p_=[(i,t,e)=>[i,t,e],(i,t,e)=>[e,i,t],(i,t,e)=>[i,e,t]];function m_(i){let t=i.length,e=i.map((n,s)=>{let r=i[(s+1)%t],o=r[1]-n[1],a=n[0]-r[0],l=Zn(o,a);return l<1e-5?null:[o/l,a/l]});for(let n=0;n<t;n++)if(!e[n]){let s=n;for(;!e[s=(s+t-1)%t]&&s!==n;);e[n]=e[s]||[1,0]}return i.map((n,s)=>{let r=e[(s+t-1)%t],o=e[s];if(r[0]*o[0]+r[1]*o[1]>.76){let a=r[0]+o[0],l=r[1]+o[1],c=Zn(a,l);return[[a/c,l/c],[a/c,l/c]]}return[r,o]})}function Nu(i,t,e,n,s,r,o,a,l,c){let h=p_[n],g=n===2,d=Lu(o,t,!1),m=a.map(u=>Lu(u,t,!0)),_=l?0:Math.min(e,(r-s)/2*.98),x=_>=(t?.1:.4)?_:0,f=[d,...m],p=f.map(u=>x?u.I(x):u.P),y=p[0].map(Du),T=p.slice(1).map(u=>u.map(Du)),M=ls.triangulateShape(y,T),R=p.flat();for(let[u,S]of[[r,1],[s,-1]]){let P=i.p.length/3;for(let[C,v]of R){let I=h(C,v,u),A=h(0,0,S);i.v(...I,...A),c&&i.uv.push(C,v,c[0],c[1])}for(let[C,v,I]of M)S>0!==g?i.t(P+C,P+v,P+I):i.t(P+C,P+I,P+v);f.capStart=f.capStart||[],f.capStart.push(P)}if(l)return;let w=0;f.forEach((u,S)=>{let P=u.P,C=P.length,v=m_(S?P.map(z=>z):P),I=S?-1:1,A=s+x,D=r-x,U=[],F=[],B=(z,H,G)=>{let[Z,it]=P[z],vt=v[z][H];return i.v(...h(Z,it,G),...h(vt[0]*I,vt[1]*I,0))};for(let z=0;z<C;z++){let H=v[z][0]===v[z][1]||v[z][0][0]===v[z][1][0]&&v[z][0][1]===v[z][1][1],G=B(z,0,A),Z=B(z,0,D);U.push([G,H?G:B(z,1,A)]),F.push([Z,H?Z:B(z,1,D)])}for(let z=0;z<C;z++){let H=(z+1)%C,G=U[z][1],Z=U[H][0],it=F[H][0],vt=F[z][1],q=f.capStart[0]+w,st=f.capStart[1]+w,ct=S>0!==g;Zn(P[z][0]-P[H][0],P[z][1]-P[H][1])<1e-4||(ct?i.q(G,vt,it,Z):i.q(G,Z,it,vt),x&&(ct?i.q(vt,q+z,q+H,it):i.q(vt,it,q+H,q+z),ct?i.q(st+z,G,Z,st+H):i.q(st+z,st+H,Z,G)))}w+=C})}function g_(i,t,e,n){let s=0,r=0,o=0;for(let a=0;a<n.length;a+=6){s+=n[a],r+=n[a+1],o+=n[a+2];let l=[s*Lt,r*Lt,o*Lt],c=[l[0]+n[a+3]*Lt,l[1]+n[a+4]*Lt,l[2]+n[a+5]*Lt],h=Math.min(n[a+3],n[a+4],n[a+5])*Lt,g=Math.min(e,h*.45),d=g>=(t?.1:.45)?g:0,m=i.p.length/3,_=(x,f,p)=>m+x*8+(f?4:0)+p;for(let x=0;x<3;x++){let f=(x+1)%3,p=(x+2)%3;for(let y=0;y<2;y++)for(let T=0;T<4;T++){let M=[0,0,0],R=[0,0,0];M[x]=y?c[x]:l[x],M[f]=T&1?c[f]-d:l[f]+d,M[p]=T&2?c[p]-d:l[p]+d,R[x]=y?1:-1,i.v(...M,...R)}i.q(_(x,1,0),_(x,1,1),_(x,1,3),_(x,1,2)),i.q(_(x,0,0),_(x,0,2),_(x,0,3),_(x,0,1))}if(d){for(let x=0;x<3;x++){let f=(x+1)%3;for(let p=0;p<2;p++)for(let y=0;y<2;y++){let T=_(x,p,y?1:0),M=_(x,p,y?3:2),R=_(f,y,p?2:0),w=_(f,y,p?3:1);p===y?i.q(T,R,w,M):i.q(T,M,w,R)}}for(let x=0;x<8;x++){let f=x&1,p=x>>1&1,y=x>>2&1,T=_(0,f,p|y<<1),M=_(1,p,y|f<<1),R=_(2,y,f|p<<1);f^p^y?i.t(T,M,R):i.t(T,R,M)}}}}var __=[(i,t,e)=>[e,i,t],(i,t,e)=>[t,e,i],(i,t,e)=>[i,t,e]];function fa(i,t,e,n,s){let r=__[t],o=null;for(let a of n){if(!a){o=null;continue}let[l,c,h,g]=a,d=i.p.length/3;for(let m=0;m<s;m++){let _=2*Re*m/s,x=Math.cos(_),f=Math.sin(_),p=r(l*x,l*f,c),y=r(h*x,h*f,g);i.v(e[0]+p[0],e[1]+p[1],e[2]+p[2],...y)}if(o!==null)for(let m=0;m<s;m++){let _=(m+1)%s;i.q(o+m,o+_,d+_,d+m)}o=d}}function x_(i,t,e,n,s){for(let r=0;r<s.length;r+=6){let o=s[r+4]*Lt,a=s[r+5]*Lt,l=[s[r+1]*Lt,s[r+2]*Lt,s[r+3]*Lt],c=Math.min(e,o*.4,Math.abs(a)*.45),h=c>=(t?.15:.5)?c:0,g=n&&(n<8||t)?n:rc(o,t),d=Math.min(0,a),m=Math.max(0,a);fa(i,s[r],l,[[0,d,0,-1],[o-h,d,0,-1],...h?[]:[null],[o,d+h,1,0],[o,m-h,1,0],...h?[]:[null],[o-h,m,0,1],[0,m,0,1]],g)}}function v_(i,t,e,n){let s=n[4]*Lt,r=n[5]*Lt,o=n[6]*Lt,a=Zn(o,s-r),l=o/a,c=(s-r)/a;fa(i,n[0],[n[1]*Lt,n[2]*Lt,n[3]*Lt],[[0,0,0,-1],[s,0,0,-1],null,[s,0,l,c],[r,o,l,c],null,[r,o,0,1],[0,o,0,1]],e||rc(Math.max(s,r),t))}var di=(i,t)=>[i[0]-t[0],i[1]-t[1],i[2]-t[2]],Xe=(i,t,e=1)=>[i[0]+t[0]*e,i[1]+t[1]*e,i[2]+t[2]*e],Uu=(i,t)=>i[0]*t[0]+i[1]*t[1]+i[2]*t[2],sr=(i,t)=>[i[1]*t[2]-i[2]*t[1],i[2]*t[0]-i[0]*t[2],i[0]*t[1]-i[1]*t[0]],zn=i=>{let t=Zn(...i)||1;return[i[0]/t,i[1]/t,i[2]/t]};function _s(i,t,e){let n=[i[0]];for(let s=1;s<i.length-1;s++){let r=i[s],o=di(i[s-1],r),a=di(i[s+1],r),l=Zn(...o),c=Zn(...a),h=zn(o),g=zn(a),d=Math.acos(Math.max(-1,Math.min(1,Uu(h,g))));if(d>Re-.01||!t){n.push(r);continue}let m=Math.min(t/Math.tan(d/2),l*.49,c*.49),_=m*Math.tan(d/2),x=Xe(r,zn(Xe(h,g)),_/Math.sin(d/2)),f=di(Xe(r,h,m),x),p=di(Xe(r,g,m),x),y=Re-d,T=Math.max(2,Math.round(e*y/(Re/2)));for(let M=0;M<=T;M++){let R=M/T,w=Math.sin((1-R)*y)/Math.sin(y),u=Math.sin(R*y)/Math.sin(y);n.push(Xe(x,[f[0]*w+p[0]*u,f[1]*w+p[1]*u,f[2]*w+p[2]*u]))}}return n.push(i[i.length-1]),n}function fi(i,t,e,n,s=!0){let r=null,o=null,a=t.length;for(let l=0;l<a;l++){let c=zn(di(t[Math.min(l+1,a-1)],t[Math.max(l-1,0)]));r||(r=Math.abs(c[2])<.9?zn(sr(c,[0,0,1])):zn(sr(c,[1,0,0]))),r=zn(Xe(r,c,-Uu(r,c)));let h=sr(c,r),g=i.p.length/3;if(s&&l===0){let m=i.p.length/3;for(let _=0;_<n;_++){let x=2*Re*_/n;i.v(...Xe(Xe(t[0],r,e*Math.cos(x)),h,e*Math.sin(x)),-c[0],-c[1],-c[2])}for(let _=1;_<n-1;_++)i.t(m,m+_+1,m+_)}let d=i.p.length/3;for(let m=0;m<n;m++){let _=2*Re*m/n,x=Xe([r[0]*Math.cos(_),r[1]*Math.cos(_),r[2]*Math.cos(_)],h,Math.sin(_));i.v(...Xe(t[l],x,e),...x)}if(o!==null)for(let m=0;m<n;m++){let _=(m+1)%n;i.q(o+m,o+_,d+_,d+m)}if(o=d,s&&l===a-1){let m=i.p.length/3;for(let _=0;_<n;_++){let x=2*Re*_/n;i.v(...Xe(Xe(t[l],r,e*Math.cos(x)),h,e*Math.sin(x)),...c)}for(let _=1;_<n-1;_++)i.t(m,m+_,m+_+1)}}}function oc(i,t,{pts:e,r:n,pitch:s,rowp:r,R:o,cols:a,rows:l,side:c,mat:h,alt:g}){let d=_s(e,o,t?10:5),m=zn(c),_=d.map((x,f)=>zn(di(d[Math.min(f+1,d.length-1)],d[Math.max(f-1,0)])));for(let x=0;x<l;x++)for(let f=0;f<a;f++){let p=(f-(a-1)/2)*s,y=(x-(l-1)/2)*r;i.mat=g!==void 0&&(f===0||f===a-1)?g:h,fi(i,d.map((T,M)=>Xe(Xe(T,m,p),sr(_[M],m),y)),n,t?8:5)}}function y_(i,t,e){let[n,s,r,o,a,l,c,h,g,d,m,_]=e,x=t?14:6,f=t?9:5,p=[];for(let M=0;M<f;M++)p.push([M/(f-1),1]);for(let M=f-2;M>0;M--)p.push([M/(f-1),-1]);let y=p.length,T=Re/180;for(let M=0;M<n;M++){let R=2*Re*M/n,w=[];for(let P=0;P<=x;P++){let C=P/x,v=s-.6+(r-s+.6)*C,I=o+(a-o)*Math.sin(C*Re/2),A=(l+(c-l)*C**.8)*T,D=h*T*C**1.35,U=C<.93?1:Math.sqrt(Math.max(0,1-((C-.93)/.07)**2*.12));w.push(p.map(([F,B])=>{let z=(1-Math.cos(Re*F))/2,H=5*d*(.2969*Math.sqrt(z)-.126*z-.3516*z*z+.2843*z**3-.1015*z**4)*(1-.35*C),G=g*I*4*z*(1-z)+B*(H+.12),Z=(z-.5)*I*U,it=Z*Math.cos(A)-G*Math.sin(A),vt=Z*Math.sin(A)+G*Math.cos(A),q=R+D+it/v;return[v*Math.cos(q),m*v*Math.sin(q),_+vt]}))}let u=i.p.length/3;for(let P=0;P<=x;P++)for(let C=0;C<y;C++){let v=di(w[Math.min(P+1,x)][C],w[Math.max(P-1,0)][C]),I=di(w[P][(C+1)%y],w[P][(C+y-1)%y]),A=zn(sr(I,v));i.v(...w[P][C],A[0]*m,A[1]*m,A[2]*m)}for(let P=0;P<x;P++)for(let C=0;C<y;C++){let v=(C+1)%y,I=[u+P*y+C,u+P*y+v,u+(P+1)*y+v,u+(P+1)*y+C];m>0?i.q(...I):i.q(I[3],I[2],I[1],I[0])}let S=u+x*y;for(let P=1;P<y-1;P++)m>0?i.t(S,S+P,S+P+1):i.t(S,S+P+1,S+P)}}var M_=i=>i==="pcb"?"pcb":i==="glass"?"glass":"op";function Fu(i,t,e,n){if(e[0]==="x"){let[,a,l,c,h,g]=e,d={};Fu(d,t,g,n);for(let m in d){let _=d[m],x=i[m]||(i[m]=new wn),f=_.p.length/3;_.uv&&(x.uv=x.uv||[]);for(let p=0;p<a;p++){let y=x.p.length/3;for(let T=0;T<f;T++)x.p.push(_.p[T*3]+p*l*Lt,_.p[T*3+1]+p*c*Lt,_.p[T*3+2]+p*h*Lt),x.n.push(_.n[T*3],_.n[T*3+1],_.n[T*3+2]),x.m.push(_.m[T]);if(_.uv)for(let T of _.uv)x.uv.push(T);for(let T of _.i)x.i.push(y+T)}}return}if(e[2]>t)return;let s=n&&n[e[1]]||e[1],r=e[0]==="f"?"perf":M_(s),o=i[r]||(i[r]=new wn);switch(o.mat=Bn[s]??0,e[0]){case"b":g_(o,t,e[3]*Lt,e[4]);break;case"c":x_(o,t,e[3]*Lt,e[4],e[5]);break;case"n":v_(o,t,e[3],e[4]);break;case"e":Nu(o,t,e[3]*Lt,e[4],e[5]*Lt,e[6]*Lt,e[7],e[8]);break;case"f":{o.uv=o.uv||[];let a=e[4]*Lt,l=e[5]*Lt;Nu(o,t,0,e[3],Math.min(a,l),Math.max(a,l),e[6],e[7],!0,[e[8]*Lt,e[9]*Lt]);break}case"t":{let a=[];for(let c=0;c<e[5].length;c+=3)a.push([e[5][c]*Lt,e[5][c+1]*Lt,e[5][c+2]*Lt]);let l=e[3]*Lt;fi(o,e[4]?_s(a,e[4]*Lt,t?8:4):a,l,t?l>4?18:l>1.5?12:8:l>4?12:l>1.5?8:5);break}case"k":{let a=[];for(let l=0;l<e[10].length;l+=3)a.push([e[10][l]*Lt,e[10][l+1]*Lt,e[10][l+2]*Lt]);oc(o,t,{pts:a,r:e[3]*Lt,pitch:e[4]*Lt,rowp:e[5]*Lt,R:e[6]*Lt,cols:e[7],rows:e[8],side:e[9],mat:o.mat,alt:Bn[e[11]]});break}case"l":y_(o,t,e[3]);break}}function pa(i){let t=new Ve,e=i.p.length/3,n=new Int8Array(e*4);for(let s=0;s<e;s++)for(let r=0;r<3;r++)n[s*4+r]=Math.round(i.n[s*3+r]*127);return t.setAttribute("position",new me(new Float32Array(i.p),3)),t.setAttribute("normal",new me(n,4,!0)),t.setAttribute("aM",new me(new Uint8Array(i.m),1)),i.uv&&t.setAttribute("aP",new me(new Float32Array(i.uv),4)),t.setIndex(new me(e>65535?new Uint32Array(i.i):new Uint16Array(i.i),1)),t.computeBoundingSphere(),t.computeBoundingBox(),t}function Ou(i,t,e){let n=[],s=[],r=[];return i.n.forEach(([o,a,l,c,h,g],d)=>{let m=new Ht().makeRotationFromEuler(new je(c[0]*Re/180,c[1]*Re/180,c[2]*Re/180,"ZYX")).setPosition(l[0]*Lt,l[1]*Lt,l[2]*Lt),_=a<0||Object.keys(h).length>0;_?(s[d]=d,r[d]=new Ht,n[d]={name:o,parent:a<0?-1:s[a],matrix:a<0?m:r[a].clone().multiply(m),flags:h,S:{}}):(s[d]=s[a],r[d]=r[a].clone().multiply(m));let x={};for(let f of g)Fu(_?n[d].S:x,t,f,e);if(!_){let f=new V,p=new Ut().getNormalMatrix(r[d]),y=n[s[d]].S;for(let T in x){let M=x[T],R=y[T]||(y[T]=new wn),w=R.p.length/3;M.uv&&(R.uv=R.uv||[]);for(let u=0;u<M.p.length;u+=3)f.set(M.p[u],M.p[u+1],M.p[u+2]).applyMatrix4(r[d]),R.p.push(f.x,f.y,f.z),f.set(M.n[u],M.n[u+1],M.n[u+2]).applyMatrix3(p).normalize(),R.n.push(f.x,f.y,f.z),R.m.push(M.m[u/3]);if(M.uv)for(let u of M.uv)R.uv.push(u);for(let u of M.i)R.i.push(w+u)}}}),n.map(o=>o&&{name:o.name,parent:o.parent,matrix:o.matrix,flags:o.flags,geo:Object.fromEntries(Object.entries(o.S).map(([a,l])=>[a,pa(l)]))})}var Bu=i=>()=>{i|=0,i=i+1831565813|0;let t=Math.imul(i^i>>>15,1|i);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296},zu=i=>i.form.length*31+i.tier.charCodeAt(0)*7+i.W|0,ku={x16:[28,118.4],x4:[28,67],x1:[28,53]},rr=i=>163.83+20.32*i;function ma(i,t,e,n=1.2){if(t<3+n||e<3+n||t>i.W-3-n||e>i.H-3-n)return!1;for(let s of i.occ)if(t>s[0]-n&&t<s[2]+n&&e>s[1]-n&&e<s[3]+n)return!1;for(let s of i.holes)if(Math.hypot(t-s[0],e-s[1])<6.4+n)return!1;return!0}function Gu(i){let t=Bu(zu(i)),e=[],n=[],s=[],r=1.57,o=50,a=(m,_,x,f,p)=>{let[y,T,M]=x===4?[1,.5,.5]:x===6?[1.6,.8,.75]:[2,1.25,1.1];f&&([y,T]=[T,y]),p&&(M*=.55),(p?n:e).push([m-y/2,_-T/2,r,y,T,M]);let R=x===4?.24:.34;for(let w of[-1,1])f?s.push([m-y/2-.02,_+w*(T/2-R/2)-R/2,r,y+.04,R,M+.02]):s.push([m+w*(y/2-R/2)-R/2,_-T/2-.02,r,R,T+.04,M+.02])},l=(m,_,x,f,p,y,T,M)=>{for(let R=0;R<x;R++)ma(i,m+R*f,_+R*p,.2)&&a(m+R*f,_+R*p,y,T,M)},[c,h]=i.cpu;if(l(c-34.5,h-32,30,0,2.15,6),l(c+34.6,h-32,30,0,2.15,4),l(c-30,h+43,28,2.2,0,6,1),l(c-29,h+45.6,20,3,0,4,1,1),i.dimm_x.forEach(m=>l(m+5.6,20,34,0,3.9,4)),i.pcie.forEach(([m,_])=>l(ku[_][0]+13,rr(m)-8.6,28,2.6,0,4,1)),i.chipset){let m=i.chipset;l(m[0]+2,m[1]-3,22,2.5,0,6,1),l(m[0]+2,m[3]+3.2,22,2.5,0,6,1),l(m[0]-3,m[1]+4,20,0,2.4,4,0,1),l(m[2]+3,m[1]+4,20,0,2.4,4)}let g=i.W*i.H/74e3*520;for(let m=0;m<g;m++){let _=4+t()*(i.W-8),x=4+t()*(i.H-8),f=t()<.5,p=1+(t()*4|0),y=t()<.7?4:6,T=t()<.45;for(let M=0;M<p;M++){let R=_+(f?M*1.5:0),w=x+(f?0:M*1.5);ma(i,R,w,.8)&&a(R,w,y,f,T)}}let d=m=>{let _=[],x=[0,0,0];for(let[f,p,y,T,M,R]of m){let w=[Math.round(f*o),Math.round(-(p+M)*o),Math.round(y*o)];_.push(w[0]-x[0],w[1]-x[1],w[2]-x[2],Math.round(T*o),Math.round(M*o),Math.round(R*o)),x=w}return _};return[["b","mlcc",1,0,d(e)],["b","res",1,0,d(n)],["b","tin",1,0,d(s)]]}function Vu(i,t,e){let n=document.createElement("canvas"),s=i.W,r=i.H;n.width=Math.round(s*t),n.height=Math.round(r*t);let o=n.getContext("2d"),a=Bu(zu(i)+9);o.fillStyle="#000",o.fillRect(0,0,n.width,n.height),o.scale(t,t),o.globalCompositeOperation="lighter",o.lineJoin=o.lineCap="round";let[l,c]=i.cpu,h="#b40000",g="#440000",d="#00ff00",m="#0000ff",_=v=>{o.fillStyle=g,o.beginPath(),v.forEach(([I,A],D)=>D?o.lineTo(I,A):o.moveTo(I,A)),o.closePath(),o.fill()},x=(v,I,A=h)=>{o.strokeStyle=A,o.lineWidth=I,o.beginPath(),v.forEach(([D,U],F)=>F?o.lineTo(D,U):o.moveTo(D,U)),o.stroke()},f=(v,I,A,D)=>{o.fillStyle=D,o.beginPath(),o.arc(v,I,A,0,7),o.fill()},p=(v,I,A=.3)=>{f(v,I,A,h),f(v,I,A*.5,m)},y=(v,I)=>v.map((A,D)=>{let U=v[Math.max(0,D-1)],F=v[Math.min(v.length-1,D+1)],B=(Z,it)=>{let vt=Math.hypot(it[0]-Z[0],it[1]-Z[1])||1;return[-(it[1]-Z[1])/vt,(it[0]-Z[0])/vt]};if(!D){let Z=B(A,F);return[A[0]+Z[0]*I,A[1]+Z[1]*I]}if(D===v.length-1){let Z=B(U,A);return[A[0]+Z[0]*I,A[1]+Z[1]*I]}let z=B(U,A),H=B(A,F),G=1+z[0]*H[0]+z[1]*H[1];return[A[0]+(z[0]+H[0])*I/G,A[1]+(z[1]+H[1])*I/G]}),T=(v,I,A=.6,D=.2,U=0)=>{for(let F=0;F<I;F++){let B=U?((F>>1)-(I/2-1)/2)*A*2.6+(F%2?.5:-.5)*A*.62:(F-(I-1)/2)*A,z=y(v,B);x(z,D),p(...z[0],.24),p(...z[z.length-1],.24)}};if(_([[l-60,2],[l+40,2],[l+40,c-48],[l-34,c-48],[l-40,c-38],[l-40,c+44],[l-52,c+50],[l-60,c+50]].map(([v,I])=>[Math.max(2,v),Math.max(2,I)])),_([[i.atx24[0]-22,20],[s-1.5,20],[s-1.5,142],[i.atx24[0]-12,142],[i.atx24[0]-22,128]]),i.chipset){let v=i.chipset;_([[v[0]-30,v[1]-34],[v[0]-4,v[1]-34],[v[0]-4,v[1]-4],[v[0]-20,v[1]+10],[v[0]-30,v[1]+10]]),_([[v[0]-2,v[3]+4],[s-18,v[3]+4],[s-14,v[3]+10],[s-14,r-12],[v[0]-2,r-12]])}let M=l+34,R=72;for(let v=0;v<R;v++){let I=c-58+v*1.62,A=i.dimm_x[v%i.dimm_x.length]-3,D=M+(A-M)*(.15+a()*.25),U=M+(A-M)*(.5+a()*.35),F=[[M,I],[D,I]];if(I<6||I>r-6)continue;let B=D,z=1;for(;B<U;){let H=z?I-.8:I;F.push([B,H],[B+1,H]),B+=1,z^=1}F.push([B,I],[A,I]),x(F,.18),p(M,I,.25)}i.dimm_x.forEach(v=>{for(let I=0;I<40;I++)x([[v+2.4,i.dimm_cy-64+I*3.3],[v+7.2,i.dimm_cy-63.2+I*3.3]],.18)});let w=rr(0);if(T([[l-27,c+36],[l-27,c+48],[l-41,c+62],[l-41,w-5]],16,.55,.2,1),T([[l-11,c+36],[l-11,c+52],[l-15,c+56],[l-15,w-5]],16,.55,.2,1),i.chipset){let v=i.chipset,I=(v[0]+v[2])/2;T([[l+19,c+36],[l+19,v[1]-28],[I-16,v[1]-4-(I-16-l-19>24?0:6)],[I-16,v[1]-1]],20,.6),T([[l+30,c+36],[l+30,v[1]-38],[I+2,v[1]-14],[I+2,v[1]-1]],18,.6),i.m2.forEach(A=>{let D=A[1];A[2]!==2&&T([[v[0]-1,(v[1]+v[3])/2],[v[0]-14,(v[1]+v[3])/2],[v[0]-14-6,D+6*Math.sign((v[1]+v[3])/2-D)],[A[0]+86,D]],8,.55,.2,1)}),T([[v[2]+1,v[1]+10],[s-20,v[1]+10]],14,.8,.2,1),T([[I-12,v[3]+1],[I-12,v[3]+14],[I-26,r-18],[Math.max(100,I-70),r-18],[Math.max(92,I-78),r-10]],10,.6,.2,1),T([[I+6,v[3]+1],[I+6,v[3]+16],[I+16,r-14]],12,.6),T([[v[2]-6,v[3]+1],[v[2]-6,v[3]+8],[s-14,r-20]],9,.8)}T([[30,30],[35,60],[35,150],[26,160],[26,Math.min(214,r-30)],[34,Math.min(222,r-22)]],14,.6),T([[22,152],[22,Math.min(206,r-40)],[30,Math.min(214,r-32)],[30,r-22],[38,r-14],[66,r-14]],12,.62);for(let v=0;v<12;v++)T([[i.atx24[0]-7,i.atx24[1]-23+v*4.2],[i.atx24[0]-15-v%3*2,i.atx24[1]-23+v*4.2],[i.atx24[0]-20-v%4,i.atx24[1]-18+v*4.2]],2,.7,.34);let u=s*r/74e3*900;for(let v=0;v<u;v++){let I=3+a()*(s-6),A=3+a()*(r-6);if(!ma(i,I,A,0))continue;let D=[0,90,45,135][a()*4|0]*Math.PI/180,U=1.5+a()*5.5,F=[[I,A],[I+U*Math.cos(D),A+U*Math.sin(D)]],B=D+(a()<.5?-.785:.785),z=1+a()*4;F.push([F[1][0]+z*Math.cos(B),F[1][1]+z*Math.sin(B)]),x(F,[.18,.2,.3][a()*3|0]),p(...F[0],.27),p(...F[2],.27)}for(let v=1.6;v<s;v+=3.2)p(v,1.4,.27),p(v,r-1.4,.27);for(let v=1.6;v<r;v+=3.2)p(1.4,v,.27),p(s-1.4,v,.27);for(let[v,I]of i.holes){f(v,I,4.2,m);for(let A=0;A<8;A++)p(v+5.2*Math.cos(A*.785+.39),I+5.2*Math.sin(A*.785+.39),.3);o.strokeStyle=d,o.lineWidth=.18,o.beginPath(),o.arc(v,I,6.1,0,7),o.stroke()}let S=(v,I,A,D,U=.16)=>{o.strokeStyle=d,o.lineWidth=U,o.strokeRect(v,I,A-v,D-I)},P=(v,I,A,D=1.7,U=0)=>{o.save(),o.translate(v,I),o.rotate(U*Math.PI/180),o.fillStyle=d,o.font=`600 ${D}px ui-monospace,Menlo,Consolas,monospace`,o.fillText(A,0,0),o.restore()};i.dimm_x.forEach((v,I)=>{S(v-4.2,i.dimm_cy-76.5,v+4.2,i.dimm_cy+76.5),P(v-2.6,i.dimm_cy+79.6,(i.dimm_x.length>2?["A1","A2","B1","B2"]:["A","B"])[I],1.9)}),i.pcie.forEach(([v,I],A)=>{let[D,U]=ku[I];S(D-2.6,rr(v)-5.4,U+9,rr(v)+5.4),P(U+11,rr(v)+.7,`PCIEX${I.slice(1)}_${A+1}`)}),i.m2.forEach((v,I)=>{v[2]!==2&&(S(v[0]-4,v[1]-12,v[0]+86,v[1]+12,.14),P(v[0]+88,v[1]+.6,`M.2_${I+1}`,1.8),[[42,"2242"],[60,"2260"],[80,"2280"]].forEach(([A,D])=>P(v[0]+A-1.6,v[1]+14,D,1.2)))}),i.chipset&&S(...i.chipset,.2),S(i.atx24[0]-6.4,i.atx24[1]-27.4,i.atx24[0]+6.4,i.atx24[1]+27.4),P(i.atx24[0]-7.4,i.atx24[1]+30.4,"ATX_PWR"),i.eps.forEach(([v,I])=>P(v-9,I+8,"CPU_PWR",1.6)),i.hdr.forEach(([v,I,A,D,U])=>{P(v-A*1.27,I-4.4,U,1.5),S(v-A*1.27-.6,I-D*1.27-.6,v+A*1.27+.6,I+D*1.27+.6)}),i.fans.forEach(([v,I,A])=>P(v-5.4,I+5.4,A,1.5)),i.sata.forEach(([v,I,A],D)=>A==="h"&&P(v-27,I-7.8,`SATA6G_${D*2+1}_${D*2+2}`,1.4)),i.ics.forEach(([v,I,A,D])=>f(v-.8,I-.8,.3,d));for(let v=0;v<420*s*r/74e3;v++){let I=4+a()*(s-13),A=4+a()*(r-8);ma(i,I,A,.6)&&P(I,A,"CRLUQD"[a()*6|0]+(10+a()*980|0),.95,a()<.33?90:0)}let C=new Ds(n);return C.colorSpace=bn,C.generateMipmaps=!0,C.minFilter=$n,C.magFilter=ge,C.anisotropy=e,C}var ga={parts:{fan_80_airflow:{size:80,depth:25,style:"airflow"},fan_80_pressure:{size:80,depth:25,style:"pressure"},fan_80_standard:{size:80,depth:25,style:"standard"},fan_92_airflow:{size:92,depth:25,style:"airflow"},fan_92_pressure:{size:92,depth:25,style:"pressure"},fan_92_standard:{size:92,depth:25,style:"standard"},fan_120_airflow:{size:120,depth:25,style:"airflow"},fan_120_pressure:{size:120,depth:25,style:"pressure"},fan_120_standard:{size:120,depth:25,style:"standard"},fan_140_airflow:{size:140,depth:25,style:"airflow"},fan_140_pressure:{size:140,depth:25,style:"pressure"},fan_140_standard:{size:140,depth:25,style:"standard"},fan_92_slim:{size:92,depth:15,style:"airflow"},socket_am5:{mount:[54,90]},cpu_am5:{},socket_lga1700:{mount:[78,78]},cpu_lga1700:{},cooler_tower_s:{fans:[{size:120,pos:[40.8,-94,0],rot:[0,90,0],style:"pressure",lift:!0}],box:[-28,54.6,64],height:154.8,under:[34,0]},cooler_tower_d1:{fans:[{size:120,pos:[0,-94,0],rot:[0,90,0],style:"pressure"}],box:[-62,62,68.5],height:157.8,under:[42,0]},cooler_tower_d2:{fans:[{size:120,pos:[0,-94,0],rot:[0,90,0],style:"pressure"},{size:120,pos:[75.6,-94,0],rot:[0,90,0],style:"pressure",lift:!0}],box:[-62,89,68.5],height:157.8,under:[34,0]},cooler_stock_amd:{fans:[],box:[-49.5,49.5,52],height:55,socket:"am5",mount:[54,90]},cooler_stock_intel:{fans:[],box:[-43.5,43.5,43.5],height:45,socket:"lga1700",mount:[78,78]},cooler_low:{fans:[{size:92,depth:15,pos:[0,-34.4,0],rot:[90,0,0],style:"airflow"}],box:[-47,47,50],height:42.6},cooler_aio:{fans:[],box:[-37,37,37],height:46.5,ports:[[-13,-33,49],[13,-33,49]],tube:6.2},rad_120:{size:120,L:155,W:120,T:27,count:1,fan:120,centre:4.5,ports:[[-66.5,-18,-26.5],[-66.5,18,-26.5]]},rad_240:{size:240,L:277,W:120,T:27,count:2,fan:120,centre:4.5,ports:[[-127.5,-18,-26.5],[-127.5,18,-26.5]]},rad_280:{size:280,L:315,W:140,T:27,count:2,fan:140,centre:4.5,ports:[[-146.5,-18,-26.5],[-146.5,18,-26.5]]},rad_360:{size:360,L:397,W:120,T:27,count:3,fan:120,centre:4.5,ports:[[-187.5,-18,-26.5],[-187.5,18,-26.5]]},rad_420:{size:420,L:457,W:140,T:27,count:3,fan:140,centre:4.5,ports:[[-217.5,-18,-26.5],[-217.5,18,-26.5]]},ram_ddr4_std:{height:34,gen:"ddr4",w:8},ram_ddr4_lp:{height:31.6,gen:"ddr4",w:8},ram_ddr4_tall:{height:44,gen:"ddr4",w:8},ram_ddr4_lit:{height:41,gen:"ddr4",w:8},ram_ddr4_ws:{height:31.25,gen:"ddr4",w:3.6},ram_ddr5_std:{height:34,gen:"ddr5",w:8},ram_ddr5_lp:{height:31.6,gen:"ddr5",w:8},ram_ddr5_tall:{height:44,gen:"ddr5",w:8},ram_ddr5_lit:{height:41,gen:"ddr5",w:8},ram_ddr5_ws:{height:31.25,gen:"ddr5",w:3.6},ssd_m2:{height:4.5,L:80},ssd_m2hs:{height:11.4,L:80},drive_ssd25:{L:100,W:69.85,H:7,port:[-50,-5.424999999999997,3.9]},drive_hdd35:{L:147,W:101.6,H:26.1,port:[-73.5,-14.299999999999997,3.9]},psu_atx_140_non:{form:"atx",W:150,H:86,L:140,mod:"non",sockets:[],bundle:[142,-34,43]},psu_atx_140_semi:{form:"atx",W:150,H:86,L:140,mod:"semi",sockets:[[147,6,60,5,2],[147,34,60,5,2],[147,-54,32,4,2],[147,-32,32,4,2],[147,-10,32,4,2],[147,14,32,6,2],[147,42,32,6,2]],bundle:[142,-34,60.199999999999996]},psu_atx_140_full:{form:"atx",W:150,H:86,L:140,mod:"full",sockets:[[147,-52,60,13,2],[147,6,60,5,2],[147,34,60,5,2],[147,-54,32,4,2],[147,-32,32,4,2],[147,-10,32,4,2],[147,14,32,6,2],[147,42,32,6,2]],bundle:[142,-34,60.199999999999996]},psu_atx_160_non:{form:"atx",W:150,H:86,L:160,mod:"non",sockets:[],bundle:[162,-34,43]},psu_atx_160_semi:{form:"atx",W:150,H:86,L:160,mod:"semi",sockets:[[167,6,60,5,2],[167,34,60,5,2],[167,-54,32,4,2],[167,-32,32,4,2],[167,-10,32,4,2],[167,14,32,6,2],[167,42,32,6,2]],bundle:[162,-34,60.199999999999996]},psu_atx_160_full:{form:"atx",W:150,H:86,L:160,mod:"full",sockets:[[167,-52,60,13,2],[167,6,60,5,2],[167,34,60,5,2],[167,-54,32,4,2],[167,-32,32,4,2],[167,-10,32,4,2],[167,14,32,6,2],[167,42,32,6,2]],bundle:[162,-34,60.199999999999996]},psu_atx_180_non:{form:"atx",W:150,H:86,L:180,mod:"non",sockets:[],bundle:[182,-34,43]},psu_atx_180_semi:{form:"atx",W:150,H:86,L:180,mod:"semi",sockets:[[187,6,60,5,2],[187,34,60,5,2],[187,-54,32,4,2],[187,-32,32,4,2],[187,-10,32,4,2],[187,14,32,6,2],[187,42,32,6,2]],bundle:[182,-34,60.199999999999996]},psu_atx_180_full:{form:"atx",W:150,H:86,L:180,mod:"full",sockets:[[187,-52,60,13,2],[187,6,60,5,2],[187,34,60,5,2],[187,-54,32,4,2],[187,-32,32,4,2],[187,-10,32,4,2],[187,14,32,6,2],[187,42,32,6,2]],bundle:[182,-34,60.199999999999996]},psu_sfx_100_non:{form:"sfx",W:125,H:63.5,L:100,mod:"non",sockets:[],bundle:[102,-29.087209302325583,31.75]},psu_sfx_100_semi:{form:"sfx",W:125,H:63.5,L:100,mod:"semi",sockets:[[107,14,46,5,2],[107,40,46,4,2],[107,-44,22,4,2],[107,-22,22,4,2],[107,2,22,6,2],[107,32,22,6,2]],bundle:[102,-29.087209302325583,44.449999999999996]},psu_sfx_100_full:{form:"sfx",W:125,H:63.5,L:100,mod:"full",sockets:[[107,-32,46,12,2],[107,14,46,5,2],[107,40,46,4,2],[107,-44,22,4,2],[107,-22,22,4,2],[107,2,22,6,2],[107,32,22,6,2]],bundle:[102,-29.087209302325583,44.449999999999996]},psu_sfxl_130_non:{form:"sfxl",W:125,H:63.5,L:130,mod:"non",sockets:[],bundle:[132,-29.087209302325583,31.75]},psu_sfxl_130_semi:{form:"sfxl",W:125,H:63.5,L:130,mod:"semi",sockets:[[137,14,46,5,2],[137,40,46,4,2],[137,-44,22,4,2],[137,-22,22,4,2],[137,2,22,6,2],[137,32,22,6,2]],bundle:[132,-29.087209302325583,44.449999999999996]},psu_sfxl_130_full:{form:"sfxl",W:125,H:63.5,L:130,mod:"full",sockets:[[137,-32,46,12,2],[137,14,46,5,2],[137,40,46,4,2],[137,-44,22,4,2],[137,-22,22,4,2],[137,2,22,6,2],[137,32,22,6,2]],bundle:[132,-29.087209302325583,44.449999999999996]},board_itx_low:{form:"itx",tier:"low",W:170.18,H:170.18,T:1.57,holes:[[33.02,6.35],[165.1,6.35],[10.16,163.83],[165.1,163.83]],cpu:[88,72],dimm_x:[142.5,152],dimm_cy:77,pcie:[[0,"x16"]],slots:1,m2:[[39.2,138.5,0]],atx24:[163.70000000000002,74.3],eps:[[50.5,7.9]],sata:[[135,159.20000000000002,"v"]],usb3:[164,116],usbc:null,hdr:[[151,161,4,2,"F_PANEL"]],fans:[[124,26,"CPU_FAN"],[40,119,"SYS_FAN"]],chipset:null,cmos:null,ioh:41.6},board_itx_mid:{form:"itx",tier:"mid",W:170.18,H:170.18,T:1.57,holes:[[33.02,6.35],[165.1,6.35],[10.16,163.83],[165.1,163.83]],cpu:[88,72],dimm_x:[142.5,152],dimm_cy:77,pcie:[[0,"x16"]],slots:1,m2:[[39.2,138.5,2]],atx24:[163.70000000000002,74.3],eps:[[50.5,7.9]],sata:[[135,159.20000000000002,"v"],[135,166.20000000000002,"v"]],usb3:[164,116],usbc:[163.7,144.2],hdr:[[151,161,4,2,"F_PANEL"]],fans:[[124,26,"CPU_FAN"],[128,119.5,"SYS_FAN"]],chipset:null,cmos:null,ioh:41.6},board_itx_high:{form:"itx",tier:"high",W:170.18,H:170.18,T:1.57,holes:[[33.02,6.35],[165.1,6.35],[10.16,163.83],[165.1,163.83]],cpu:[88,72],dimm_x:[142.5,152],dimm_cy:77,pcie:[[0,"x16"]],slots:1,m2:[[39.2,138.5,2]],atx24:[163.70000000000002,74.3],eps:[[50.5,7.9]],sata:[[135,159.20000000000002,"v"],[135,166.20000000000002,"v"]],usb3:[164,116],usbc:[163.7,144.2],hdr:[[151,161,4,2,"F_PANEL"]],fans:[[124,26,"CPU_FAN"],[128,119.5,"SYS_FAN"]],chipset:null,cmos:null,ioh:43.2},board_matx_low:{form:"matx",tier:"low",W:243.84,H:243.84,T:1.57,holes:[[33.02,6.35],[165.1,6.35],[237.49,6.35],[10.16,163.83],[165.1,163.83],[237.49,163.83],[10.16,209.55],[165.1,229.87],[237.49,229.87]],cpu:[115,84],dimm_x:[184.5,203.5],dimm_cy:79,pcie:[[0,"x16"],[2,"x1"],[3,"x1"]],slots:4,m2:[[42.2,185,0]],atx24:[234.94000000000003,104.3],eps:[[50.5,7.9]],sata:[[242.54,191,"h"],[242.54,207,"h"]],usb3:[236.04,146],usbc:null,hdr:[[30,237.2,5,2,"AUDIO"],[78,237.2,5,2,"USB2_A"],[100,237.2,5,2,"USB2_B"],[122,237.2,4,1,"FAN_3"],[212,237.2,5,2,"F_PANEL"]],fans:[[156,30.5,"CPU_FAN"],[176,6.5,"FAN_1"]],chipset:[168,178,200,210],cmos:[138,214],ioh:41.6},board_matx_mid:{form:"matx",tier:"mid",W:243.84,H:243.84,T:1.57,holes:[[33.02,6.35],[165.1,6.35],[237.49,6.35],[10.16,163.83],[165.1,163.83],[237.49,163.83],[10.16,209.55],[165.1,229.87],[237.49,229.87]],cpu:[115,84],dimm_x:[175,184.5,194,203.5],dimm_cy:79,pcie:[[0,"x16"],[3,"x16"]],slots:4,m2:[[42.2,146,1],[42.2,192,0]],atx24:[234.94000000000003,104.3],eps:[[50.5,7.9]],sata:[[242.54,191,"h"],[242.54,207,"h"]],usb3:[236.04,146],usbc:[235.23999999999998,180.2],hdr:[[30,237.2,5,2,"AUDIO"],[56,237.2,4,1,"ARGB"],[78,237.2,5,2,"USB2_A"],[100,237.2,5,2,"USB2_B"],[122,237.2,4,1,"FAN_3"],[190,237.2,4,1,"FAN_4"],[212,237.2,5,2,"F_PANEL"]],fans:[[156,30.5,"CPU_FAN"],[214,6.5,"FAN_1"],[216,160.5,"FAN_2"]],chipset:[160,174,208,218],cmos:[138,214],ioh:41.6},board_matx_high:{form:"matx",tier:"high",W:243.84,H:243.84,T:1.57,holes:[[33.02,6.35],[165.1,6.35],[237.49,6.35],[10.16,163.83],[165.1,163.83],[237.49,163.83],[10.16,209.55],[165.1,229.87],[237.49,229.87]],cpu:[115,84],dimm_x:[175,184.5,194,203.5],dimm_cy:79,pcie:[[0,"x16"],[3,"x16"]],slots:4,m2:[[42.2,146,1],[42.2,194,1]],atx24:[234.94000000000003,104.3],eps:[[50.5,7.9]],sata:[[242.54,191,"h"],[242.54,207,"h"]],usb3:[236.04,146],usbc:[235.23999999999998,180.2],hdr:[[30,237.2,5,2,"AUDIO"],[56,237.2,4,1,"ARGB"],[78,237.2,5,2,"USB2_A"],[100,237.2,5,2,"USB2_B"],[122,237.2,4,1,"FAN_3"],[190,237.2,4,1,"FAN_4"],[212,237.2,5,2,"F_PANEL"]],fans:[[156,30.5,"CPU_FAN"],[214,6.5,"FAN_1"],[216,160.5,"FAN_2"]],chipset:[156,172,212,222],cmos:[138,214],ioh:43.2},board_atx_low:{form:"atx",tier:"low",W:243.84,H:304.8,T:1.57,holes:[[33.02,6.35],[165.1,6.35],[237.49,6.35],[10.16,163.83],[165.1,163.83],[237.49,163.83],[10.16,288.29],[165.1,288.29],[237.49,288.29]],cpu:[115,84],dimm_x:[175,184.5,194,203.5],dimm_cy:79,pcie:[[0,"x16"],[2,"x1"],[4,"x16"],[5,"x1"]],slots:7,m2:[[42.2,184.5,0]],atx24:[234.94000000000003,110.3],eps:[[50.5,7.9]],sata:[[242.54,203,"h"],[242.54,219,"h"]],usb3:[236.04,150.4],usbc:null,hdr:[[30,297.5,5,2,"AUDIO"],[78,297.5,5,2,"USB2_A"],[100,297.5,5,2,"USB2_B"],[122,297.5,4,1,"FAN_3"],[212,297.5,5,2,"F_PANEL"]],fans:[[156,30.5,"CPU_FAN"],[176,6.5,"FAN_1"]],chipset:[166,214,200,248],cmos:[143,276],ioh:41.6},board_atx_mid:{form:"atx",tier:"mid",W:243.84,H:304.8,T:1.57,holes:[[33.02,6.35],[165.1,6.35],[237.49,6.35],[10.16,163.83],[165.1,163.83],[237.49,163.83],[10.16,288.29],[165.1,288.29],[237.49,288.29]],cpu:[115,84],dimm_x:[175,184.5,194,203.5],dimm_cy:79,pcie:[[0,"x16"],[2,"x1"],[4,"x16"],[6,"x4"]],slots:7,m2:[[42.2,146,1],[63.2,225,0]],atx24:[234.94000000000003,110.3],eps:[[50.5,7.9]],sata:[[242.54,199,"h"],[242.54,215,"h"],[242.54,231,"h"]],usb3:[236.04,150.4],usbc:[235.23999999999998,180.2],hdr:[[30,297.5,5,2,"AUDIO"],[56,297.5,4,1,"ARGB"],[78,297.5,5,2,"USB2_A"],[100,297.5,5,2,"USB2_B"],[122,297.5,4,1,"FAN_3"],[190,297.5,4,1,"FAN_4"],[212,297.5,5,2,"F_PANEL"]],fans:[[156,30.5,"CPU_FAN"],[214,6.5,"FAN_1"],[216,160.5,"FAN_2"]],chipset:[156,206,210,258],cmos:[143,276],ioh:41.6},board_atx_high:{form:"atx",tier:"high",W:243.84,H:304.8,T:1.57,holes:[[33.02,6.35],[165.1,6.35],[237.49,6.35],[10.16,163.83],[165.1,163.83],[237.49,163.83],[10.16,288.29],[165.1,288.29],[237.49,288.29]],cpu:[115,84],dimm_x:[175,184.5,194,203.5],dimm_cy:79,pcie:[[0,"x16"],[3,"x16"],[6,"x4"]],slots:7,m2:[[42.2,185,1],[42.2,255,0]],atx24:[234.94000000000003,110.3],eps:[[50.5,7.9]],sata:[[242.54,203,"h"],[242.54,219,"h"]],usb3:[236.04,150.4],usbc:[235.23999999999998,180.2],hdr:[[30,297.5,5,2,"AUDIO"],[56,297.5,4,1,"ARGB"],[78,297.5,5,2,"USB2_A"],[100,297.5,5,2,"USB2_B"],[122,297.5,4,1,"FAN_3"],[190,297.5,4,1,"FAN_4"],[212,297.5,5,2,"F_PANEL"]],fans:[[156,30.5,"CPU_FAN"],[214,6.5,"FAN_1"],[216,160.5,"FAN_2"]],chipset:[150,204,214,262],cmos:[143,276],ioh:43.2},board_eatx_low:{form:"eatx",tier:"low",W:276.86,H:304.8,T:1.57,holes:[[33.02,6.35],[165.1,6.35],[237.49,6.35],[10.16,163.83],[165.1,163.83],[237.49,163.83],[10.16,288.29],[165.1,288.29],[237.49,288.29]],cpu:[115,84],dimm_x:[175,184.5,194,203.5],dimm_cy:79,pcie:[[0,"x16"],[3,"x16"],[5,"x1"]],slots:7,m2:[[42.2,184.5,0]],atx24:[267.96000000000004,110.3],eps:[[50.5,7.9],[71.5,7.9]],sata:[[275.56,207,"h"],[275.56,223,"h"]],usb3:[269.06,150.4],usbc:null,hdr:[[30,297.5,5,2,"AUDIO"],[78,297.5,5,2,"USB2_A"],[100,297.5,5,2,"USB2_B"],[122,297.5,4,1,"FAN_3"],[245.02,297.5,5,2,"F_PANEL"]],fans:[[156,30.5,"CPU_FAN"],[176,6.5,"FAN_1"]],chipset:[176,212,214,250],cmos:[143,282],ioh:41.6},board_eatx_mid:{form:"eatx",tier:"mid",W:276.86,H:304.8,T:1.57,holes:[[33.02,6.35],[165.1,6.35],[237.49,6.35],[10.16,163.83],[165.1,163.83],[237.49,163.83],[10.16,288.29],[165.1,288.29],[237.49,288.29]],cpu:[115,84],dimm_x:[175,184.5,194,203.5],dimm_cy:79,pcie:[[0,"x16"],[3,"x16"],[6,"x4"]],slots:7,m2:[[42.2,146,1],[42.2,255,0]],atx24:[267.96000000000004,110.3],eps:[[50.5,7.9],[71.5,7.9]],sata:[[275.56,207,"h"],[275.56,223,"h"],[275.56,239,"h"]],usb3:[269.06,150.4],usbc:[268.26,180.2],hdr:[[30,297.5,5,2,"AUDIO"],[56,297.5,4,1,"ARGB"],[78,297.5,5,2,"USB2_A"],[100,297.5,5,2,"USB2_B"],[122,297.5,4,1,"FAN_3"],[223.02,297.5,4,1,"FAN_4"],[245.02,297.5,5,2,"F_PANEL"]],fans:[[156,30.5,"CPU_FAN"],[214,6.5,"FAN_1"],[225.906,160.5,"FAN_2"]],chipset:[166,204,232,262],cmos:[143,282],ioh:41.6},board_eatx_high:{form:"eatx",tier:"high",W:276.86,H:304.8,T:1.57,holes:[[33.02,6.35],[165.1,6.35],[237.49,6.35],[10.16,163.83],[165.1,163.83],[237.49,163.83],[10.16,288.29],[165.1,288.29],[237.49,288.29]],cpu:[115,84],dimm_x:[175,184.5,194,203.5],dimm_cy:79,pcie:[[0,"x16"],[2,"x16"],[5,"x16"]],slots:7,m2:[[42.2,184.5,1],[42.2,245,0]],atx24:[267.96000000000004,110.3],eps:[[50.5,7.9],[71.5,7.9]],sata:[[275.56,211,"h"],[275.56,227,"h"],[275.56,243,"h"]],usb3:[269.06,150.4],usbc:[268.26,180.2],hdr:[[30,297.5,5,2,"AUDIO"],[56,297.5,4,1,"ARGB"],[78,297.5,5,2,"USB2_A"],[100,297.5,5,2,"USB2_B"],[122,297.5,4,1,"FAN_3"],[223.02,297.5,4,1,"FAN_4"],[245.02,297.5,5,2,"F_PANEL"]],fans:[[156,30.5,"CPU_FAN"],[214,6.5,"FAN_1"],[225.906,160.5,"FAN_2"]],chipset:[156,198,240,270],cmos:[143,282],ioh:43.2},gpu_lp:{L:168,H:69,D:34,slots:2,power:null,wires:0,fans:1,exhaust:"open"},gpu_single:{L:172,H:118,D:38,slots:2,power:[142,-117.4,-3],wires:1,fans:1,exhaust:"open"},gpu_dualc:{L:202,H:120,D:38,slots:2,power:[172,-119.4,-3],wires:1,fans:2,exhaust:"open"},gpu_dual:{L:250,H:126,D:42,slots:2.5,power:[215,-122,-3],wires:1,fans:2,exhaust:"open"},gpu_triple:{L:330,H:137,D:42,slots:2.5,power:[283.8,-122,-3],wires:1,fans:3,exhaust:"open"},gpu_over:{L:352,H:150,D:64,slots:3.5,power:[302.71999999999997,-122,-3],wires:1,fans:3,exhaust:"open"},gpu_blower:{L:267,H:111,D:36,slots:2,power:[229.62,-110.4,-3],wires:1,fans:1,exhaust:"rear"},gpu_liquid:{L:242,H:124,D:36,slots:2,power:[208.12,-122,-3],wires:1,fans:0,exhaust:"open",ports:[[255,-81.75,-19],[255,-53.75,-19]],tube:5.6,rad:[120,240]},case_sff:{kind:"sff",L:372,W:202,H:338,xr:-174.4,forms:["itx"],slots:3,BX:-172.29,tray:86,BY:79.5,BZ:277,fans:{front:{n:{},c:[0,0,0],ax:"z",rot:[0,90,0],dir:1},top:{n:{"120":2,"140":0},c:[-7,0,320.1],ax:"x",rot:[180,0,0],dir:-1},bottom:{n:{"120":2},c:[-8,0,18.2],ax:"x",rot:[180,0,0],dir:1},rear:{n:{"92":1},c:[-161.4,-34,225],ax:"z",rot:[0,90,0],dir:-1}},rad:{top:[120,240]},topz:332.6,frontx:180,psu:{forms:["sfx","sfxl"],pos:[173,-8,264],rot:"sff",max:130},gpu_max:344,cooler_max:162,shroud:0,drives:[{type:"ssd25",pos:[60,86,72],rot:[90,0,0]}],cab:{p24:[14.89,86,199],eps:[-122.29,86,286],gpu:null,fp:[],hide:null,sata:[14.89,86,177]}},case_mini:{kind:"tower",L:404,W:220,H:446,xr:-190.4,forms:["itx","matx"],slots:5,BX:-188.29,tray:94.4,BY:87.9,BZ:384,fans:{front:{n:{"120":3,"140":2},c:[182.6,0,223],ax:"z",rot:[0,90,0],dir:1},top:{n:{"120":2,"140":2},c:[-13,-6,428.1],ax:"x",rot:[180,0,0],dir:-1},rear:{n:{"120":1},c:[-177.4,-22.67,300],ax:"z",rot:[0,90,0],dir:-1},shroud:{n:{"120":2},c:[2,-5.8,126],ax:"x",rot:[180,0,0],dir:1}},rad:{top:[120,240,280],front:[120,240,280,360],rear:[120]},topz:440.6,frontx:192.6,cage:-15,psu:{forms:["atx"],pos:[-190.4,-25,20],rot:[0,0,0],max:165},gpu_max:356,cooler_max:179,drives:[{type:"hdd35",pos:[61,33,10.4],rot:[0,0,180]},{type:"hdd35",pos:[61,33,52.4],rot:[0,0,180]}],bays:[[61,33,10.4],[61,33,52.4]],shroud:112.8,cab:{p24:[77.55,94.4,274],eps:[-138.29,94.4,392.25],gpu:[80,-79,112.8],fp:[[-158.29,63.4,112.8],[-110.29,63.4,112.8],[23.71,63.4,112.8]],hide:[0,0,72.8],sata:[77.55,94.4,154.8]}},case_mid:{kind:"tower",L:430,W:230,H:500,xr:-203.4,forms:["itx","matx","atx"],slots:7,BX:-201.29,tray:99.4,BY:92.9,BZ:438,fans:{front:{n:{"120":3,"140":3},c:[195.6,0,250],ax:"z",rot:[0,90,0],dir:1},top:{n:{"120":3,"140":2},c:[-13,-6,482.1],ax:"x",rot:[180,0,0],dir:-1},rear:{n:{"120":1},c:[-190.4,-17.67,354],ax:"z",rot:[0,90,0],dir:-1},shroud:{n:{"120":2},c:[15,-5.8,126],ax:"x",rot:[180,0,0],dir:1},gpufan:{n:{"120":2},c:[141.15,94.9,254.17],ax:"z",rot:[-90,0,0],dir:1}},rad:{top:[120,240,280,360],front:[120,240,280,360,420],rear:[120]},topz:494.6,frontx:205.6,cage:-2,psu:{forms:["atx"],pos:[-203.4,-25,20],rot:[0,0,0],max:180},gpu_max:382,cooler_max:189,drives:[{type:"ssd25",pos:[141.15,96.6,313.17],rot:[90,-90,0]},{type:"ssd25",pos:[141.15,96.6,195.17],rot:[90,-90,0]},{type:"hdd35",pos:[74,33,10.4],rot:[0,0,180]},{type:"hdd35",pos:[74,33,52.4],rot:[0,0,180]}],bays:[[74,33,10.4],[74,33,52.4]],shroud:112.8,cab:{p24:[64.55,99.4,328],eps:[-151.29,99.4,446.25],gpu:[81.4,-84,112.8],fp:[[-171.29,68.4,112.8],[-123.29,68.4,112.8],[10.71,68.4,112.8]],hide:[0,0,72.8],sata:[64.55,99.4,158]}},case_full:{kind:"tower",L:520,W:244,H:566,xr:-248.4,forms:["itx","matx","atx","eatx"],slots:8,BX:-246.29,tray:106.4,BY:99.9,BZ:502,fans:{front:{n:{"120":3,"140":3},c:[236,0,283],ax:"z",rot:[0,90,0],dir:1},top:{n:{"120":3,"140":3},c:[-13,-6,548.1],ax:"x",rot:[180,0,0],dir:-1},rear:{n:{"120":1},c:[-235.4,-10.67,418],ax:"z",rot:[0,90,0],dir:-1},shroud:{n:{"120":2},c:[28.6,-5.8,126],ax:"x",rot:[180,0,0],dir:1},gpufan:{n:{"120":2},c:[129.17,101.9,318.17],ax:"z",rot:[-90,0,0],dir:1}},rad:{top:[120,240,280,360,420],front:[120,240,280,360,420],rear:[120]},topz:560.6,frontx:250.6,cage:43,psu:{forms:["atx"],pos:[-248.4,-25,20],rot:[0,0,0],max:180},gpu_max:468,cooler_max:203,drives:[{type:"ssd25",pos:[129.17,103.6,377.17],rot:[90,-90,0]},{type:"ssd25",pos:[129.17,103.6,259.17],rot:[90,-90,0]},{type:"hdd35",pos:[119,33,10.4],rot:[0,0,180]},{type:"hdd35",pos:[119,33,52.4],rot:[0,0,180]}],bays:[[119,33,10.4],[119,33,52.4]],shroud:112.8,cab:{p24:[52.57,106.4,392],eps:[-196.29,106.4,510.25],gpu:[36.4,-91,112.8],fp:[[-216.29,75.4,112.8],[-168.29,75.4,112.8],[-34.29,75.4,112.8]],hide:[0,0,72.8],sata:[52.57,106.4,222]}},case_eatx:{kind:"tower",L:560,W:256,H:604,xr:-268.4,forms:["itx","matx","atx","eatx"],slots:8,BX:-266.29,tray:112.4,BY:105.9,BZ:538,fans:{front:{n:{"120":3,"140":3},c:[260.6,0,302],ax:"z",rot:[0,90,0],dir:1},top:{n:{"120":3,"140":3},c:[-13,-6,586.1],ax:"x",rot:[180,0,0],dir:-1},rear:{n:{"120":1},c:[-255.4,-8,454],ax:"z",rot:[0,90,0],dir:-1},shroud:{n:{"120":2},c:[8.6,-5.8,126],ax:"x",rot:[180,0,0],dir:1},gpufan:{n:{"120":2},c:[109.17,107.9,354.17],ax:"z",rot:[-90,0,0],dir:1}},rad:{top:[120,240,280,360,420],front:[120,240,280,360,420],rear:[120]},topz:598.6,frontx:270.6,cage:63,psu:{forms:["atx"],pos:[-268.4,-25,20],rot:[0,0,0],max:180},gpu_max:512,cooler_max:215,drives:[{type:"ssd25",pos:[109.17,109.6,413.17],rot:[90,-90,0]},{type:"ssd25",pos:[109.17,109.6,295.17],rot:[90,-90,0]},{type:"hdd35",pos:[139,33,10.4],rot:[0,0,180]},{type:"hdd35",pos:[139,33,52.4],rot:[0,0,180]}],bays:[[139,33,10.4],[139,33,52.4]],shroud:112.8,cab:{p24:[32.57,112.4,428],eps:[-216.29,112.4,546.25],gpu:[16.4,-97,112.8],fp:[[-236.29,81.4,112.8],[-188.29,81.4,112.8],[-54.29,81.4,112.8]],hide:[0,0,72.8],sata:[32.57,112.4,258]}},case_pano:{kind:"pano",L:446,W:304,H:468,xr:-211.4,forms:["itx","matx","atx"],slots:7,BX:-209.29,tray:48,BY:41.5,BZ:404,fans:{front:{n:{},c:[0,0,0],ax:"z",rot:[0,90,0],dir:1},top:{n:{"120":3,"140":2},c:[-7,-50,444.1],ax:"x",rot:[180,0,0],dir:-1},bottom:{n:{"120":3,"140":2},c:[-7,-50,26.8],ax:"x",rot:[180,0,0],dir:1},side:{n:{"120":3,"140":0},c:[140.28,42,249],ax:"z",rot:[-90,0,0],dir:1},rear:{n:{"120":1},c:[-198.4,-68.07,320],ax:"z",rot:[0,90,0],dir:-1}},rad:{top:[120,240,280,360],side:[120,240,360],rear:[120]},topz:457.4,frontx:213.6,psu:{forms:["atx"],pos:[-211.4,142,98],rot:"pano",max:200},gpu_max:416,cooler_max:174,shroud:41,drives:[{type:"ssd25",pos:[0,52,238],rot:[-90,-90,0]},{type:"ssd25",pos:[0,52,344],rot:[-90,-90,0]},{type:"hdd35",pos:[-122,52,236],rot:[-90,0,0]},{type:"hdd35",pos:[-122,52,342],rot:[-90,0,0]}],cab:{p24:[51.55,48,294],eps:[-159.29,48,413],gpu:[51.55,48,128],gpu_wall:1,fp:[[-179.29,40,41],[-131.29,40,41],[2.71,40,41]],hide:null,sata:[51.55,48,134]}}},names:{forms:{itx:"Mini-ITX",matx:"Micro-ATX",atx:"ATX",eatx:"E-ATX"},cases:{sff:"Compact ITX",mini:"Micro-ATX mini tower",mid:"ATX mid tower",full:"ATX full tower",eatx:"E-ATX full tower",pano:"Panoramic dual chamber"}}};var ee=ga.parts,Fe=1.57,Xu=7.6,b_=163.83;var Fi={case:ga.names.cases,form:ga.names.forms,tier:{low:"Essential",mid:"Mainstream",high:"Enthusiast"},socket:{am5:"AMD AM5",lga1700:"Intel LGA1700"},cooler:{stock_amd:"AMD-style stock cooler",stock_intel:"Intel-style stock cooler",low:"Low-profile cooler",tower_s:"Single tower",tower_d1:"Dual tower, one fan",tower_d2:"Dual tower, two fans",aio120:"Liquid cooler 120 mm",aio240:"Liquid cooler 240 mm",aio280:"Liquid cooler 280 mm",aio360:"Liquid cooler 360 mm",aio420:"Liquid cooler 420 mm"},gpu:{none:"Integrated graphics",lp:"Low-profile, one fan",single:"Compact, one fan",dualc:"Compact, two fans",dual:"Standard, two fans",triple:"Large, three fans",over:"Oversized, three fans",blower:"Blower",liquid:"Liquid-cooled"},ramKind:{std:"Standard heat spreader",lp:"Low-profile",tall:"Tall heat spreader",lit:"Lit, restrained",ws:"Workstation"},psu:{atx:"ATX",sfx:"SFX",sfxl:"SFX-L"},psuMod:{non:"Fixed cables",semi:"Semi-modular",full:"Fully modular"},part:{case:"Case",board:"Motherboard",cpu:"Processor",cooler:"CPU cooler",ram:"Memory",gpu:"Graphics card",ssd:"Storage",psu:"Power supply",fans:"Case fans"},side:{front:"front",top:"top",rear:"rear",bottom:"bottom",side:"side",shroud:"power supply shroud",gpufan:"graphics card side"},air:{front:"Front",top:"Top",rear:"Rear",bottom:"Bottom",side:"Side",shroud:"PSU shroud",gpufan:"Graphics card side"}},xa={case:"mid",form:"atx",tier:"high",socket:"am5",cooler:"tower_s",ramGen:"ddr5",ramKind:"tall",ramCount:2,gpu:"triple",psu:"atx",psuMod:"full",m2:1,m2hs:!1,ssd25:0,hdd35:0,front:"3x120",top:"0",rear:"1",bottom:"0",side:"0",shroud:"0",gpufan:"0",fanPlan:"auto",topDir:-1,fanStyle:"airflow",fanLit:!0,speed:60},An=["front","shroud","gpufan","side","bottom","top","rear"],w_=["lp","single","dualc","dual","triple","over"],jt=i=>ee["case_"+i.case],Jn=i=>ee[`board_${i.form}_${i.tier}`],qu=i=>i.gpu==="none"?null:ee["gpu_"+i.gpu],Yu=i=>i.cooler.startsWith("aio")?"aio":i.cooler,Hu=i=>i.cooler.startsWith("aio")?+i.cooler.slice(3):0,or=i=>(i/10).toFixed(i%10?1:0)+" cm",pi=i=>{if(!i||i==="0")return[0,0];let[t,e]=i.split("x").map(Number);return e?[t,e]:[t,120]};function $u(i,t){let e=jt(i).fans[t];if(!e)return[];let n=["0"];for(let s of[120,140,92])for(let r=1;r<=(e.n[s]||0);r++)n.push(`${r}x${s}`);return n}var va=i=>["triple","over","liquid"].includes(i.gpu);function A_(i){let t=jt(i),e=t.fans,n=va(i),s=(o,a,l)=>{let c=e[o]?Math.min(l,e[o].n[a]||0):0;return c?`${c}x${a}`:"0"},r=Object.fromEntries(An.map(o=>[o,"0"]));return r.rear=e.rear?"1x"+Object.keys(e.rear.n)[0]:"0",r.topDir=-1,t.kind==="tower"?(r.front=n?e.front.n[140]>=3&&t.H>540?"3x140":"3x120":"2x140",n&&(r.shroud=s("shroud",120,2),r.gpufan=s("gpufan",120,2),r.top=s("top",140,2),r.gpufan!=="0"&&i.ssd25+i.hdd35>t.bays.length&&(r.gpufan="0"))):(r.bottom=s("bottom",120,3),n&&(r.side=s("side",120,3),r.top=s("top",120,3))),r}function ac(i){let t=Ui(i),e=An.map(n=>{let[s]=pi(i[n]);return s&&!t.some(r=>r.side===n)?`${s} ${{front:"at the front",shroud:"on the power supply shroud",gpufan:"beside the graphics card",side:"on the side",bottom:"at the bottom",top:"on top",rear:"at the rear"}[n]}`:""}).filter(Boolean);return e.length>1?e.slice(0,-1).join(", ")+" and "+e.at(-1):e[0]||"none"}function Ui(i){let t=jt(i),e=[],n={},s=[];Hu(i)&&s.push(["cooler",Hu(i)]),i.gpu==="liquid"&&s.push(["gpu",0]);for(let[r,o]of s){let a=(h,g)=>!n[h]&&(t.rad[h]||[]).includes(g)&&!(r==="gpu"&&h==="rear"&&g!==120),l=r!=="gpu"&&i.radOrder&&i.radOrder.length?i.radOrder:r==="gpu"||i.frontRad?["front","side","top","rear"]:["top","front","side","rear"],c=null;if(!(r==="gpu"&&i.case==="sff"))for(let h of o?[o]:[240,120]){for(let g of l)if(a(g,h)){c=[g,h];break}if(c)break}c&&(n[c[0]]=1),e.push({who:r,side:c&&c[0],size:c?c[1]:o})}return e}var T_=i=>2.5+ee[`ram_${i.ramGen}_${i.ramKind}`].height;function ya(i){let t=Jn(i).dimm_x.length,e=i.ramCount;return t===2?e===1?[1]:[0,1]:e===1?[1]:e===2?[1,3]:[0,1,2,3]}function _a(i){let t=jt(i),e=Ui(i).some(n=>n.side==="front");return t.gpu_max-(e?28:0)}function Zu(i){if(i.cooler!=="tower_d2"&&i.cooler!=="tower_s")return 0;let t=Jn(i),e=ee["cooler_"+i.cooler],n=t.cpu[0]+e.box[1];return ya(i).some(s=>t.dimm_x[s]-5<n)?Math.max(0,Math.ceil(T_(i)+1.5-(Xu+e.under[0]))):0}function ar(i,t=""){let e={...xa,...i},n=[],s=(p,y)=>n.push({part:p,text:y}),r=Fi,o=(p,y)=>{e.case=p,s("case",`${y} Case changed to ${r.case[p]}.`)};if(!jt(e).forms.includes(e.form))if(t==="case"){let p=jt(e).forms[jt(e).forms.length-1];s("board",`${r.case[e.case]} takes boards up to ${r.form[p]}. Motherboard changed to ${r.form[p]}.`),e.form=p}else o(["mid","mini","full","eatx"].find(p=>ee["case_"+p].forms.includes(e.form)),`${r.form[e.form]} does not fit ${r.case[e.case]}.`);e.ramGen==="ddr4"&&e.socket==="am5"&&(t==="ramGen"?(e.socket="lga1700",s("cpu","AM5 boards only take DDR5. Socket changed to LGA1700, which also exists with DDR4 boards.")):(e.ramGen="ddr5",s("ram","AM5 boards only take DDR5. Memory changed to DDR5."))),e.cooler==="stock_amd"&&e.socket!=="am5"&&(t==="cooler"?(e.socket="am5",s("cpu","This stock cooler only mounts on AM5. Socket changed to AM5."),e.ramGen==="ddr4"&&(e.ramGen="ddr5",s("ram","AM5 boards only take DDR5. Memory changed to DDR5."))):(e.cooler="stock_intel",s("cooler","The AMD-style stock cooler does not mount on LGA1700. Changed to the Intel-style one."))),e.cooler==="stock_intel"&&e.socket!=="lga1700"&&(t==="cooler"?(e.socket="lga1700",s("cpu","This stock cooler uses push pins for LGA1700. Socket changed to LGA1700.")):(e.cooler="stock_amd",s("cooler","The Intel-style stock cooler does not mount on AM5. Changed to the AMD-style one.")));let a=Jn(e).dimm_x.length;if(e.ramCount>a&&(e.ramCount=a,s("ram",`This board has ${a} memory slots. Using ${a} modules.`)),!jt(e).psu.forms.includes(e.psu))if(t==="psu")e.psu==="atx"?o(e.form==="itx"||e.form==="matx"?"mini":"mid","The compact case only takes SFX power supplies."):(e.psu="atx",s("psu",`${r.case[e.case]} mounts a full-size ATX power supply. Kept ATX.`));else{let p=jt(e).psu.forms[0];s("psu",`${r.case[e.case]} needs ${p==="atx"?"an ATX":"an SFX"} power supply. Changed to ${r.psu[p]}.`),e.psu=p}for(let p=0;p<3;p++){let y=Ui(e).find(M=>!M.side);if(!y)break;if(y.who==="gpu"){e.gpu="dual",s("gpu",e.case==="sff"?"The compact case has no clear path for a liquid-cooled card. Changed to a two-fan card.":"No free radiator mount is left for a liquid-cooled card. Changed to a two-fan card.");continue}let T=[e.case,"mini","mid","pano","full","eatx"].find(M=>ee["case_"+M].forms.includes(e.form)&&["top","front"].some(R=>(ee["case_"+M].rad[R]||[]).includes(y.size)));if(t==="cooler"&&T)o(T,`A ${y.size} mm radiator does not fit ${r.case[e.case]}.`);else{let M=[420,360,280,240,120].find(R=>R<y.size&&Object.values(jt(e).rad).some(w=>w.includes(R)));e.cooler="aio"+M,s("cooler",`${r.case[e.case]} has no ${y.size} mm radiator mount. Changed to ${M} mm.`)}}jt(e).psu.forms.includes(e.psu)||(e.psu=jt(e).psu.forms[0]);let l=ee["cooler_"+Yu(e)].height;l>jt(e).cooler_max&&(s("cooler",`This cooler is ${or(l)} tall and the case allows ${or(jt(e).cooler_max)}. Changed to a low-profile cooler.`),e.cooler="low");let c=Zu(e);c&&(ee["cooler_"+e.cooler].height+c<=jt(e).cooler_max?s("cooler",`The front cooler fan sits ${c} mm higher to clear this memory.`):t==="ramKind"?(e.cooler=e.cooler==="tower_s"?"low":"tower_d1",s("cooler",`Tall memory blocks the front cooler fan in this case. Changed to: ${r.cooler[e.cooler]}.`)):(e.ramKind="lp",s("ram","The front cooler fan needs low memory in this case. Changed to low-profile memory.")));let h=qu(e);if(h){let p=h.L+(e.gpu==="liquid"?34:0),y=_a(e),T=Math.ceil(h.slots)>jt(e).slots;if(p>y||T){let M=["mid","full","eatx"].find(R=>ee["case_"+R].forms.includes(e.form)&&_a({...e,case:R})>=p);if(t==="gpu"&&M)o(M,`This card needs ${or(p)} and ${r.case[e.case]} has ${or(y)}.`),jt(e).psu.forms.includes(e.psu)||(e.psu="atx",s("psu","Power supply changed to ATX to match the case."));else{let R=[...w_].reverse().find(w=>ee["gpu_"+w].L<=y&&Math.ceil(ee["gpu_"+w].slots)<=jt(e).slots);s("gpu",`There is ${or(y)} for a graphics card here. Changed to: ${r.gpu[R]}.`),e.gpu=R}}}let g=jt(e).drives.reduce((p,y)=>(p[y.type]++,p),{ssd25:0,hdd35:0});for(let p of["ssd25","hdd35"])e[p]>g[p]&&(s("ssd",g[p]?`This case holds ${g[p]} ${p==="ssd25"?"2.5":"3.5"}-inch drive${g[p]>1?"s":""}.`:`This case has no ${p==="ssd25"?"2.5":"3.5"}-inch drive mount.`),e[p]=g[p]);let d=Jn(e).m2.length;e.m2>d?(e.m2=d,s("ssd",`This board has ${d} M.2 slot${d>1?"s":""}.`)):t==="m2"&&e.m2&&[...Jn(e).m2].sort((p,y)=>(p[2]===1)-(y[2]===1)).slice(0,e.m2).some(p=>p[2])&&s("ssd","One drive sits under the board's own M.2 cover. Open the exploded view to see it."),(An.includes(t)||t==="topDir")&&(e.fanPlan="custom");let m=e.fanPlan==="auto",_=An.map(p=>pi(e[p]).join("x")).join();m&&Object.assign(e,A_(e));for(let p of An){let y=jt(e).fans[p],[T,M]=pi(e[p]);if(!T)continue;if(!y||!Object.values(y.n).some(u=>u)){e[p]="0";continue}let R=y.n[M]?M:+Object.keys(y.n).find(u=>y.n[u]),w=Math.min(T,y.n[R]);e[p]=`${w}x${R}`}if(!Object.values(jt(e).fans.front.n).some(p=>p)&&e.bottom==="0"&&e.side==="0"&&t==="case"&&!m){let p=jt(e).fans.bottom;p&&(e.bottom=`${p.n[120]}x120`,s("fans","This case takes air in from the bottom. Bottom fans added."))}let x=Ui(e),f=x.find(p=>p.side==="top");if(f&&pi(e.front)[1]===140&&ee["rad_"+f.size].L>jt(e).L-70&&jt(e).H<540&&(e.front="3x120",s("fans","Front fans changed to 120 mm so they clear the top radiator.")),e.rear!=="0"&&e.cooler.startsWith("tower_d")){let p=jt(e);p.BX+Jn(e).cpu[0]+ee.cooler_tower_d1.box[0]<p.xr+27&&(e.rear="0",(!m||["cooler","case","form"].includes(t))&&s("fans","The dual tower fills the space at the rear, so the rear fan is left out."))}return e.case==="sff"&&e.bottom!=="0"&&h&&e.gpu==="over"&&(e.bottom="0",s("fans","The oversized card leaves no room for bottom fans.")),e.gpufan!=="0"&&e.ssd25+e.hdd35>jt(e).bays.length&&(e.ssd25=Math.max(0,jt(e).bays.length-e.hdd35),s("ssd","The two graphics card fans take the place of the 2.5-inch mounts, so these drives share the lower bays. The ones that do not fit are left out.")),m&&t&&t!=="reset"&&t!=="undo"&&_!==An.map(p=>pi(e[p]).join("x")).join()&&s("fans",`${va(e)?"High-end fan layout":"Standard fan layout"}: ${ac(e)}.`),{build:e,notes:n}}var Wu={sff:[[0,0,-1],[0,-1,0],[-1,0,0]],pano:[[1,0,0],[0,0,1],[0,-1,0]],side:[[0,0,-1],[-1,0,0],[0,1,0]]};function Ma(i){let t=jt(i),e=Jn(i),{BX:n,BY:s,BZ:r,xr:o}=t,a=[],l=(A,D,U,F,B=[0,0,0],z=[0,0,0],H={})=>a.push({id:A,part:D,group:U,pos:F,rot:B,ex:z,...H}),c=n+e.cpu[0],h=r-e.cpu[1],g=[90,0,0],d=t.W,m=d/2+60,_=Ui(i),x={board:[0,-m-30,10],cpu:[0,-m-120,10],ssd:[-20,-m-120,-30],ram:[20,-m-175,60],cooler:[0,-m-230,40],gpu:[-10,-m-340,24]};l("case","case_"+i.case,"case",[0,0,0]),l("board",`board_${i.form}_${i.tier}`,"board",[n,s,r],g,x.board),l("socket","socket_"+i.socket,"board",[c,s-Fe,h],g,x.board),l("cpu","cpu_"+i.socket,"cpu",[c,s-Fe,h],g,x.cpu);let f=Yu(i),p=ee["cooler_"+f],y=[c,s-Fe-Xu,h],T=x.cooler,M=Zu(i);l("cooler","cooler_"+f,"cooler",y,void 0,T,{socket:i.socket}),p.fans.forEach((A,D)=>l("cfan"+D,A.depth===15?"fan_92_slim":`fan_${A.size}_${A.style}`,"cooler",[y[0]+A.pos[0],y[1]+A.pos[1]-(A.lift?M:0),y[2]+A.pos[2]],A.rot,[T[0]+(A.pos[0]>0?34:0),T[1]-(A.pos[0]===0?70:0),T[2]+(A.pos[0]===0?40:0)])),ya(i).forEach((A,D)=>l("ram"+D,`ram_${i.ramGen}_${i.ramKind}`,"ram",[n+e.dimm_x[A],s-Fe-2.5,r-e.dimm_cy],void 0,[x.ram[0]+D*12,x.ram[1],x.ram[2]]));let R=qu(i),w=[o+1,s-Fe-3.3,r-b_];R&&l("gpu","gpu_"+i.gpu,"gpu",w,void 0,x.gpu);let u=e.m2.filter(A=>A[2]!==1).concat(e.m2.filter(A=>A[2]===1));for(let A=0;A<Math.min(i.m2,u.length);A++){let D=u[A];D[2]?l("m2"+A,"ssd_m2","ssd",[n+D[0],s-Fe-(D[2]===2?14:.2),r-D[1]],g,x.ssd,{buried:1}):l("m2"+A,i.m2hs?"ssd_m2hs":"ssd_m2","ssd",[n+D[0],s-Fe,r-D[1]],g,x.ssd)}for(let A of["ssd25","hdd35"])(A==="ssd25"&&i.gpufan!=="0"?t.bays.slice(i.hdd35).map(D=>({pos:D,rot:[0,0,180],bay:1})):t.drives.filter(D=>D.type===A)).slice(0,i[A]).forEach((D,U)=>l(A+U,"drive_"+A,"ssd",D.pos,D.rot,A==="ssd25"?[90,-m-60-U*30,0]:[160,-m,-10],{port:ee["drive_"+A].port,bay:D.bay}));let S=i.psu==="atx"?Math.min(160,t.psu.max):i.psu==="sfx"?100:130,P=i.psu==="atx"?[180,160,140].find(A=>A<=S):S;l("psu",`psu_${i.psu}_${i.psu==="atx"?140:P}_${i.psuMod}`,"psu",t.psu.pos,typeof t.psu.rot=="string"?Wu[t.psu.rot]:t.psu.rot,t.kind==="pano"?[-430,90,0]:t.kind==="sff"?[70,-m-90,0]:[-20,-m-170,0]);let C=[],v={front:[105,0,0],top:[0,0,90],rear:[-100,0,0],bottom:[0,0,-95],side:[40,-m-40,0],shroud:[70,-m-60,-24],gpufan:[96,-m-20,0]};for(let A of An){let D=t.fans[A];if(!D)continue;let U=_.find(Z=>Z.side===A),[F,B]=pi(i[A]),z=[...D.c];A==="top"&&(z[1]=Math.min(z[1],s-Fe-41-B/2));let H=D.ax==="x"?0:2,G=(A==="top"?i.topDir:D.dir)*(!U&&i.reverse&&i.reverse[A]?-1:1);if(U){let Z=ee["rad_"+U.size];F=Z.count,B=Z.fan,A==="top"&&(G=-1,z[1]=Math.min(D.c[1],s-Fe-41-B/2));let it=A==="top"&&U.who==="gpu",vt={top:it?[0,0,180]:[0,0,0],front:[0,90,0],rear:[0,-90,0],bottom:[180,0,0],side:Wu.side}[A],q=[...z],st={top:-1,bottom:1}[A],ct=Z.L/2;if(A==="top"){let rt=it?-Z.centre:Z.centre;q[0]=Math.max(o+2+ct,Math.min(z[0]-rt,t.frontx-3-ct)),z[0]=q[0]+rt,q[2]=t.topz-.5-Z.T/2,z[2]=q[2]-Z.T/2-12.6}A==="front"&&(q[0]=z[0]-12.6-Z.T/2,z[2]=Math.max(9+ct-Z.centre,z[2]-14),q[2]=z[2]+Z.centre),A==="rear"&&(q[0]=z[0]+12.6+Z.T/2,q[2]=z[2]-Z.centre),A==="side"&&(q[1]=z[1]+12.6+Z.T/2,q[2]=z[2]+Z.centre);let bt=v[A].map(rt=>rt*1.35);l("rad_"+U.who,"rad_"+U.size,U.who,q,vt,bt,{side:A});for(let rt=0;rt<F;rt++){let Et=[...z];Et[H]+=(rt-(F-1)/2)*B,l(`rfan_${U.who}${rt}`,`fan_${B}_pressure`,U.who,Et,D.rot,v[A],{lit:i.fanLit,flip:G!==D.dir}),C.push({side:A,pos:Et,size:B,dir:G,axis:A,rad:1,style:"pressure"})}continue}A==="top"&&t.kind==="tower"&&(z[0]+=D.dir*Math.max(0,(t.L-68-F*B)/2));for(let Z=0;Z<F;Z++){let it=[...z];it[H]+=(Z-(F-1)/2)*B,l(`fan_${A}${Z}`,`fan_${B}_${i.fanStyle}`,"fans",it,D.rot,v[A],{lit:i.fanLit,flip:G!==D.dir}),C.push({side:A,pos:it,size:B,dir:G,axis:A,rad:0,style:i.fanStyle})}}let I=R?Math.ceil(R.slots):0;return{items:a,flows:C,rads:_,covers:Array.from({length:t.slots},(A,D)=>D>=I),anchors:{cpu:[c,s-Fe,h],gpu:w,cooler:y},gpu:R,board:e,cas:t}}var Kn=(i,t,e=1)=>[i[0]+t[0]*e,i[1]+t[1]*e,i[2]+t[2]*e],lc=Math.PI/180;function cr(i){let t=new Ht;if(Array.isArray(i.rot[0])){let[e,n,s]=i.rot;t.makeBasis(new V(...e),new V(...n),new V(...s))}else t.makeRotationFromEuler(new je(i.rot[0]*lc,i.rot[1]*lc,i.rot[2]*lc,"ZYX"));return i.flip&&t.multiply(new Ht().makeRotationX(Math.PI)),t.setPosition(...i.pos)}var mi=(i,t)=>{let e=new V(...t).applyMatrix4(cr(i));return[e.x,e.y,e.z]},cc=(i,t)=>{let e=new V(...t).transformDirection(cr(i));return[e.x,e.y,e.z]},Ju=(i,t,e,n,s)=>Array.from({length:s+1},(r,o)=>{let a=o/s,l=1-a,c=[l*l*l,3*l*l*a,3*l*a*a,a*a*a];return[0,1,2].map(h=>i[h]*c[0]+t[h]*c[1]+e[h]*c[2]+n[h]*c[3])});function lr(i,t,e,n="black"){i.mat=Bn[n];let s=[0,1,2].map(o=>Math.min(t[o],e[o])),r=[0,1,2].map(o=>Math.max(t[o],e[o]));for(let o=0;o<3;o++){let a=(o+1)%3,l=(o+2)%3;for(let c=0;c<2;c++){let h=i.p.length/3;for(let g=0;g<4;g++){let d=[0,0,0],m=[0,0,0];d[o]=c?r[o]:s[o],d[a]=g&1?r[a]:s[a],d[l]=g&2?r[l]:s[l],m[o]=c?1:-1,i.v(...d,...m)}c?i.q(h,h+1,h+3,h+2):i.q(h,h+2,h+3,h+1)}}}function Ku(i,t,e){let n=new wn,s={},r=t.board,o=t.cas,a=(P,C,v)=>[o.BX+P,o.BY-v,o.BZ-C],l=[],c=[],h=(P,C,v,I,A,D,U,F,B=!0)=>{oc(n,e,{pts:P,cols:C,rows:v,side:I,r:A,pitch:D,rowp:U,R:F,mat:Bn.sleeve,alt:B?Bn.sleeve_ti:void 0}),c.push({pts:_s(P,F,4),r:Math.hypot(C*D,v*U)/2})},g=o.BY-Fe,d=o.cab,[m,_]=r.atx24,x=a(m,_,Fe),f=d.p24[2],p=Math.max(f-11,Math.min(f+11,x[2])),y=Math.max(d.p24[0],x[0]+14);lr(n,[x[0]-5.2,g-8,x[2]-26.2],[x[0]+5.2,g-27,x[2]+26.2]);let T=i.form==="itx"?35:44;h([[x[0],g-26,x[2]],[x[0],g-T,x[2]],[d.p24[0],g-T,p],[d.p24[0],o.tray+7,p]],12,2,[0,0,1],1.62,4.25,4,i.form==="itx"?6:d.p24[0]-x[0]>30?13:9),r.eps.forEach(([P,C])=>{let v=a(P,C,Fe);lr(n,[v[0]-9.5,g-8,v[2]-5.4],[v[0]+9.5,g-27,v[2]+5.4]);let I=d.eps[2];h([[v[0],g-26,v[2]],[v[0],g-37,v[2]],[v[0],g-37,I],[v[0],o.tray+7,I]],4,2,[1,0,0],1.62,4.25,3.6,6)});let M=t.gpu,R=t.items.find(P=>P.id==="gpu"),w=t.items.find(P=>P.id==="psu");if(M&&M.power){let[P,C,v]=mi(R,M.power);lr(n,[P-9.6,C+1,v-4.6],[P+9.6,C-16,v+4.6]);let I=C-34,A=-o.W/2+14,D=Math.max(I,A);if(o.kind==="tower"){let[U,F,B]=d.gpu,z=Math.max(B+14,v-64-Math.abs(P-U)*.75),H=Math.max(-o.W/2+16,Math.min(C-44,F));h([...Ju([P,C-15,v],[P,H-8,v],[U,F,v-(v-z)*.35],[U,F,z],16),[U,F,B-40]],6,2,[1,0,0],1.42,3.1,3.3,0)}else if(o.kind==="pano"){let[U,F,B]=d.gpu;h([[P,C-15,v],[P,D,v],[P,D,v-62],[Math.max(U,P+1),D+18,v-80],[U,F-24,Math.min(B+8,v-80)],[U,F+7,Math.min(B,v-84)]],6,2,[1,0,0],1.42,3.1,3.3,14)}else{let U=ee[w.part].sockets[4]||[100,0,30],F=w&&ee[w.part].mod!=="non"?mi(w,U.slice(0,3)):mi(w,ee[w.part].bundle);h([[P,C-15,v],[P,D,v],[P,D,F[2]-14],[F[0],F[1],F[2]-14],[F[0],F[1],F[2]+1]],6,2,[1,0,0],1.42,3.1,3.3,9)}}o.kind!=="sff"&&r.hdr.filter(P=>["F_PANEL","USB2_A","AUDIO"].includes(P[4])).forEach(([P,C,v])=>{let I=a(P,C,Fe),A=I[2];lr(n,[I[0]-v*1.27,g-7,A-2.7],[I[0]+v*1.27,g-20,A+2.7]);let D=o.tray-31+(o.kind==="pano"?23:0);h([[I[0],g-19,A],[I[0],Math.min(g-25,D),A],[I[0],Math.min(g-25,D),o.kind==="pano"?o.shroud-.8:o.shroud-24]],v,2,[1,0,0],.8,1.9,1.7,4.5,!1)});let u=Math.min(r.sata.length*2,i.ssd25+i.hdd35);if(t.items.filter(P=>P.port).forEach((P,C)=>{let v=r.sata[Math.min(r.sata.length-1,C>>1)];if(v[2]==="h"&&C<u){let F=a(v[0],v[1],Fe+3.6+(C&1)*6);lr(n,[F[0]-1,F[1]-2.4,F[2]-6],[F[0]+12,F[1]+2.4,F[2]+6]);let B=d.sata;h([[F[0]+11,F[1],F[2]],[B[0],F[1]-4,F[2]],[B[0]+.5,o.tray+7,B[2]+(C&1)*9-4]],4,1,[0,0,1],.9,1.8,1,7,!1)}let I=mi(P,P.port),A=cc(P,[-1,0,0]),D=Kn(I,A,16),U=o.kind==="pano"?o.tray+30:o.tray+7;P.part==="drive_ssd25"&&o.kind!=="pano"&&!P.bay&&h([Kn(I,A,.5),D,[D[0],U,D[2]]],5,1,cc(P,[0,1,0]),1,2.1,1,6,!1)}),i.rear!=="0"&&o.kind!=="sff"){let P=t.items.find(C=>C.id==="fan_rear0"||C.id==="rfan_cooler0");P&&P.id==="fan_rear0"&&(n.mat=Bn.sleeve,fi(n,_s([[P.pos[0]+11,P.pos[1]+52,P.pos[2]+54],[P.pos[0]+18,P.pos[1]+64,P.pos[2]+62],[o.BX+28,o.tray-14,d.eps[2]-2],[o.BX+30,o.tray+4,d.eps[2]]],10,6),1.2,e?7:4))}if(o.kind==="tower"&&w){let P=ee[w.part];if(P.mod==="non"){let[C,v,I]=mi(w,P.bundle);for(let A=0;A<9;A++){n.mat=Bn[A%4?"sleeve":"sleeve_ti"];let D=(A%3-1)*11,U=(Math.floor(A/3)-1)*8;fi(n,_s([[C,v+D,I+U],[C+20,v+D,I+U],[C+32,v+D+22,I+U-10],[C+36,v+74,I+U-16]],16,6),3.2,e?9:5)}}else P.sockets.filter((C,v)=>v!==2&&v!==5).forEach(C=>{let[v,I,A]=mi(w,C.slice(0,3)),D=Math.min(38,(o.cage||999)-v-9)/38;h([[v-5,I,A],[v+15*D,I,A],[v+27*D,I+30,A-6],[v+38*D,I+60,A-10]],Math.min(8,C[3]),2,[0,1,0],1.5,3.4,3.6,12*D)})}for(let P of t.rads){let C=t.items.find(G=>G.id==="rad_"+P.who),v=P.who==="cooler"?t.items.find(G=>G.id==="cooler"):R;if(!C||!v)continue;let I=ee[v.part],A=ee[C.part],D=P.who==="cooler"?[0,0,1]:[1,0,0],U=cc(C,[0,0,-1]),F=I.ports.map(G=>mi(v,G)),B=A.ports.map(G=>mi(C,G)),z=P.side==="top"||P.side==="side"&&!1?0:1,H=(G,Z)=>Math.hypot(G[0]-Z[0],G[1]-Z[1],G[2]-Z[2]);H(F[0],B[0])+H(F[1],B[1])>H(F[0],B[1])+H(F[1],B[0])&&B.reverse(),F.forEach((G,Z)=>{let it=B[Z],vt=H(G,it),q=vt>170,st=P.side==="top",ct=st?30:q?Math.min(52,vt*.3):34,bt=st?34:q?42:34,rt=P.side==="top"?-10:-26,Et=st?16:P.side==="side"?18:2,ue=Kn(it,U,Et),Ct=Kn(Kn(G,D,ct),[0,rt,0]),Zt=Kn(Kn(ue,U,bt),[0,rt*.6,st||!q?0:-66]),ne=[...Ju(Kn(G,D,-4),Ct,Zt,ue,e?34:18),Kn(it,U,-4)],Vt=I.tube||6,ve=s[P.who]||(s[P.who]=new wn);ve.mat=Bn.coolant,fi(ve,ne,Vt,e?16:9),l.push({pts:ne,r:Vt,who:P.who,side:P.side})})}return{buf:n,loops:s,tubes:l,paths:c}}var E_={front:[-1,0,0],top:[0,0,1],rear:[1,0,0],bottom:[0,0,1],side:[0,-1,0],shroud:[0,0,1],gpufan:[0,-1,0]},C_={airflow:1,standard:.9,pressure:.92},Qu=i=>(i.side==="top"?[0,0,-i.dir]:E_[i.side].map(e=>e*i.dir)).map(e=>e+0);function hc(i,t){let e=0,n=0,s=i.speed/100,r=g=>(g.size/120)**3*C_[g.style]*s*(g.rad?.72:1),o=0,a=0;for(let g of t.flows)g.dir>0?(e+=r(g)*.92,o++):(n+=r(g),a++);t.gpu&&t.gpu.exhaust==="rear"&&(n+=.22*s);let l=e+n;if(!t.flows.length||l<.01)return{state:"none",intake:0,exhaust:0,ratio:0,ni:o,ne:a,label:"Not enough data",text:"Add at least one case fan to estimate pressure."};let c=(e-n)/Math.max(e,n),h=Math.abs(c)<=.1?"balanced":c>0?"positive":"negative";return{state:h,intake:e,exhaust:n,ratio:c,ni:o,ne:a,label:{balanced:"Roughly balanced",positive:"Positive pressure",negative:"Negative pressure"}[h],text:{balanced:"Fans push in about as much air as they pull out.",positive:"More air goes in than out, so it leaves through the vents and less dust is drawn in.",negative:"More air is pulled out than pushed in, so extra air enters through gaps and vents."}[h]}}var he=(i,t,e=1)=>[i[0]+t[0]*e,i[1]+t[1]*e,i[2]+t[2]*e],gi=(i,t)=>[i[0]-t[0],i[1]-t[1],i[2]-t[2]],ju=(i,t)=>i[0]*t[0]+i[1]*t[1]+i[2]*t[2],jn=i=>Math.hypot(...i);function uc(i,t){let e=[];for(let a of t.flows){let l=e.find(c=>c.side===a.side);l||e.push(l={side:a.side,n:0,size:a.size,in:a.dir>0,rad:!!a.rad,pos:[0,0,0]}),l.n++;for(let c of[0,1,2])l.pos[c]+=a.pos[c]}let n=t.cas,s=i.cooler.startsWith("aio"),r=!!t.gpu,o={front:a=>a.rad?"Pulls outside air through the radiator, so it enters slightly warm.":r?`Main cool air supply. The upper fans feed the ${s?"board and memory":"processor cooler"}, the lower ones feed the graphics card.`:"Main cool air supply for the processor and the board.",shroud:()=>r?"Draws fresh air through the case floor and pushes it straight up into the graphics card.":"Draws fresh air through the case floor and pushes it up over the board.",gpufan:()=>r?"Brings outside air in through the right side panel. One fan feeds the card from below, the other cools its back.":"Brings outside air in through the right side panel.",side:a=>a.rad?"Pulls outside air through the radiator, so it enters slightly warm.":"Brings cool air in from the side, across the board and the card.",bottom:()=>r?"Brings fresh air from under the case straight to the graphics card.":"Brings fresh air in from under the case.",top:a=>a.in?"Brings cool air in from above.":a.rad?"Pushes warm air out through the radiator.":"Takes the warm air out as it rises from the card and the processor."+(n.kind==="tower"&&a.n*a.size<n.L-68-110?" The front spot stays empty, so cool air is not pulled out too early.":""),rear:a=>a.rad?"Pushes warm air out through the radiator.":"Takes out the warm air from around the processor."};for(let a of e)a.pos=a.pos.map(l=>l/a.n),a.text=o[a.side](a);return e}function R_(i,t,e){let n=t.cas,s=n.W,r=[n.xr+4,-s/2+9,(n.shroud||5)+4],o=[n.frontx-2,n.tray-6,n.topz-3],a=t.flows.map(u=>({c:u.pos,d:Qu(u),R:u.size/2,q:(u.size/120)**2*(u.rad?.8:1),in:u.dir>0,f:u})),l=a.filter(u=>u.in),c=a.filter(u=>!u.in),h=[],g=[],d=[],m=null;if(t.gpu){let u=t.anchors.gpu,S=t.gpu;if(h.push([[u[0],u[1]-S.H,u[2]-S.D],[u[0]+S.L,u[1]+4,u[2]+7]]),g.push([[u[0]-10,u[1]-S.H-25,u[2]+6],[u[0]+S.L*.8,u[1],u[2]+40],.6]),S.fans){let P=S.fans,C=Array.from({length:P},(v,I)=>[u[0]+(P===1?S.exhaust==="rear"?S.L*.8:S.L*.55:S.L*(.5+(I-(P-1)/2)*.29)),u[1]-S.H*.52,u[2]-S.D-6]);m={x0:u[0]+16,x1:u[0]+S.L-8,y0:u[1]-S.H,y1:u[1],z0:u[2]-S.D,z1:u[2]+6,D:S.D,back:S.exhaust==="rear",sink:C}}}let _=ee["cooler_"+(i.cooler.startsWith("aio")?"aio":i.cooler)],x=t.anchors.cooler,f=[];i.cooler.startsWith("aio")||(g.push([[x[0]+_.box[0]-6,x[1]-_.height-6,x[2]-_.box[2]-4],[x[0]+_.box[1]+4,x[1],x[2]+_.box[2]+4],1.2]),i.cooler.startsWith("tower")&&f.push({c:[x[0]+_.box[1],x[1]-94,x[2]],d:[-1,0,0],R:58,q:.9}));for(let u of c)u.f.rad&&g.push([he(u.c,[-u.R-4,-u.R-4,-u.R-4]),he(u.c,[u.R+4,u.R+4,u.R+4]),1.4]);for(let u of l)u.f.rad&&(u.hot=.55);let p=(u,S=0)=>m&&u[0]>m.x0-S&&u[0]<m.x1+S&&u[1]>m.y0-S&&u[1]<m.y1+S,y=(u,S,P,C)=>{let v=[0,0,.06];for(let I of[...l,...f]){let A=gi(u,I.c),D=ju(A,I.d);if(D<-40)continue;let U=jn(he(A,I.d,-D)),F=I.R*(1+Math.max(0,D)*.0024),B=Math.exp(-((U/F)**2)*1.2)*I.q/(1+Math.max(0,D)/260);v=he(v,I.d,B*1.5)}if(m&&!S&&u[2]<m.z0+4)for(let I of m.sink){let A=gi(I,u),D=jn(A),U=1.15/(1+(D/95)**2);v=he(v,A,U/(D+1)),D<75&&(v=he(v,[0,0,1],.5))}for(let I of c){let A=gi(I.c,u),D=jn(A),U=I.q*(1.15/(1+(D/170)**2))*(P>.12?1:.16)+C*.9/(1+D/120);v=he(v,A,U/(D+1)),D<I.R*1.2&&(v=he(v,I.d,.9*I.q))}if(P<.3){for(let I of f)if(u[0]>I.c[0]-4&&(!m||u[2]>m.z1)){let A=gi(I.c,u),D=jn(A);v=he(v,A,1.05/(1+(D/170)**2)/(D+1))}}return c.length||(v=he(v,[-.35,0,.12])),v},T=l.length>5,M=e?T?5:7:T?3:4,R=[];for(let u of l){let S=Math.abs(u.d[2])>.5?[1,0,0]:[0,0,1],P=[u.d[1]*S[2]-u.d[2]*S[1],u.d[2]*S[0]-u.d[0]*S[2],u.d[0]*S[1]-u.d[1]*S[0]];for(let C=0;C<M;C++){let v=C*2.4+u.c[2]*.01+u.c[0]*.013,I=u.R*Math.sqrt((C+.6)/M)*.86,A=he(he([0,0,0],S,I*Math.cos(v)),P,I*Math.sin(v));R.push({p:he(u.c,A),d:u.d,f:u,o:A})}}if(!l.length&&c.length)for(let u=0;u<(e?12:7);u++){let S=(u+.5)/(e?12:7);R.push({p:[o[0]-4,Math.sin(u*2.1)*s*.26,r[2]+20+S*(o[2]-r[2]-40)],d:[-1,0,0],weak:1,o:[0,0,0]})}let w=(u,S,P,C,v)=>{for(let I=-s/2-78;I<C;I+=13)u.push([P,I,-5]),S.push(0);for(let I=2;I<v-6;I+=13)u.push([P,C,I]),S.push(0)};for(let u of R){let S=[],P=[],C=[...u.p],v=u.f&&u.f.hot||0,I=0;if(u.d[2]>.5)w(S,P,...C);else for(let U=6;U>0;U--)S.push(he(he(C,u.d,-U*15-12),u.o,U*.035)),P.push(0);S.push(C),P.push(0);let A=0,D=u.d;C=he(C,u.d,15);for(let U=0;U<170&&!A;U++){if(m&&!I&&S.length>7&&p(C,-4)&&C[2]>m.z0-11&&C[2]<m.z0+m.D*.45){I=1;let G=m.z0+m.D*.52,Z=(st,ct)=>{S.push(st),P.push(v=Math.max(v,ct))};if(Z([C[0],C[1],m.z0+m.D*.2],.12),Z([C[0],C[1],G],.3),m.back){for(let st=C[0]-9,ct=0;st>n.xr-84;st-=9,ct++)Z([st,C[1],G],Math.min(.95,.3+ct*.05));A=1;break}let it=m.y0-15,vt=0,q=C[1];for(;q>it;q-=9,vt++)Z([C[0]-vt*1.5,q,G+Math.max(0,vt-6)*.8],Math.min(.95,.32+vt*.075));C=[C[0]-vt*1.5,it,G+8],D=[-.2,-.35,.9],v=Math.max(v,.85),S.push([...C]),P.push(v);continue}let F=y(C,I,v,Math.max(0,(U-55)/60));U<3&&(F=he(F,u.d,1));let B=jn(F)||1;F=F.map(G=>G/B),F=he(D.map(G=>G*.55),F,.45);for(let[G,Z]of h)if([0,1,2].every(q=>C[q]>G[q]-9&&C[q]<Z[q]+9)){let q=1e9,st=0,ct=1;for(let bt of[0,1,2])for(let rt of[-1,1]){let Et=rt<0?C[bt]-G[bt]+9:Z[bt]+9-C[bt];Et<q&&(q=Et,st=bt,ct=rt)}C[st]+=ct*q*.6,F[st]*ct<0&&(F[st]=0)}let z=null;for(let G of c){let Z=gi(C,G.c),it=ju(Z,G.d);Math.abs(it)<16&&jn(he(Z,G.d,-it))<G.R*.98&&(z=G)}if(z){S.push([...C]),P.push(v);let G=gi(C,z.c);for(let Z=1;Z<9;Z++)S.push(he(he(C,z.d,Z*16),G,Z*.03)),P.push(v);A=1;break}for(let G of[0,1,2])C[G]<r[G]+8&&F[G]<0&&(F[G]*=.1),C[G]>o[G]-8&&F[G]>0&&(F[G]*=.1);let H=jn(F)||1;F=F.map(G=>G/H),D=F,C=he(C,F,9);for(let G of[0,1,2])C[G]=Math.min(o[G],Math.max(r[G],C[G]));for(let[G,Z,it]of g)[0,1,2].every(vt=>C[vt]>G[vt]&&C[vt]<Z[vt])&&(v=Math.min(1,v+.05*it));if(S.push([...C]),P.push(v),S.length>30&&jn(gi(C,S[S.length-12]))<26)break}S.length>9&&d.push({P:S,K:P,done:A,fed:I,side:u.f?u.f.f.side:"leak"})}if(n.kind==="tower"&&i.psu==="atx")for(let u=0;u<(e?3:2);u++){let S=[],P=[],C=n.xr+112-u*34,v=n.psu.pos[1]+22-u*24,I=52+u*14;w(S,P,C,v,I);for(let A=C,D=0;A>n.xr-96;A-=9,D++)S.push([A,v,I]),P.push(Math.min(.6,D*.06));d.push({P:S,K:P,done:1,fed:0,side:"psu"})}return d}function td(i,t,e,n){let s=new Ke,r=R_(i,t,e),o=[],a=[],l=[],c=e?1.7:2.1,h=e?6:4;r.forEach((_,x)=>{let f=new wn;f.mat=0;let p=[];for(let R=0;R<_.P.length;R++){let w=[0,0,0],u=0;for(let S=-3;S<=3;S++){let P=_.P[R+S];if(!P)continue;let C=4-Math.abs(S);w[0]+=P[0]*C,w[1]+=P[1]*C,w[2]+=P[2]*C,u+=C}p.push(w.map(S=>S/u))}fi(f,p,c,h,!1);let y=o.length/3;for(let R of f.p)o.push(R);let T=0,M=p.length;for(let R=0;R<M;R++){R&&(T+=jn(gi(p[R],p[R-1])));let w=Math.min(1,R/5)*(_.done?Math.min(1,(M-1-R)/6):Math.min(1,(M-1-R)/14));for(let u=0;u<h;u++)a.push(T+x*37.7,_.K[R],w,0)}for(let R of f.i)l.push(y+R)});let g=(_,x,f,p)=>{let y=new Ve;return y.setAttribute("position",new me(new Float32Array(_),3)),y.setAttribute("aL",new me(new Float32Array(x),4)),y.setIndex(f),new _e(y,new xe({transparent:!0,depthWrite:!1,defines:p,uniforms:n,vertexShader:"attribute vec4 aL; varying vec4 vL; void main(){ vL=aL; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:`varying vec4 vL; uniform float uT; uniform vec3 uCo,uHo; void main(){ vec3 c=mix(uCo,uHo,smoothstep(.12,.8,vL.y));
#ifdef ARROW
 gl_FragColor=vec4(c,.92);
#else
 float f=fract(vL.x/92.-uT*.9); float s=smoothstep(0.,.55,f)*(1.-smoothstep(.93,1.,f)); gl_FragColor=vec4(c,vL.z*(.16+.78*s));
#endif
}`}))};if(o.length){let _=g(o,a,l,{});_.renderOrder=2,s.add(_)}let d=new wn;d.mat=0;let m=[];for(let _ of t.flows){let x=Qu(_),f=x.findIndex(R=>Math.abs(R)>.5),p=x[f],y=_.dir>0?he(_.pos,x,{shroud:-76,gpufan:26,bottom:26}[_.side]||-96):he(_.pos,x,34),T=d.p.length/3;fa(d,f,y,[[0,0,0,-p],[2.6,0,1,0],[2.6,p*36,1,0],[9,p*36,0,-p],[0,p*58,.8,p*.5]],14);for(let R=T;R<d.p.length/3;R++)m.push(0,_.dir>0?0:1,1,0)}if(d.p.length){let _=g(d.p,m,d.i,{ARROW:1});_.renderOrder=2,_.material.side=2,s.add(_)}return s}var ed=()=>({uT:{value:0},uCo:{value:new Ft("#58C9C2")},uHo:{value:new Ft("#D08A3E")}});var Oi=["case","board","cpu","cooler","ram","gpu","ssd","psu","fans"],nn=(i,t,e)=>Math.min(e,Math.max(t,i)),P_=i=>i<.5?4*i*i*i:1-(-2*i+2)**3/2,I_=i=>1-(1-i)**3,qe=Math.PI/180,nd={gpu:{none:"none",small:"dualc",medium:"dual",large:"triple"},cooler:{boxed:"stock",tower:"tower_s",240:"aio240",360:"aio360"},case:{matx:"mini",atx:"mid"}},Sa={hero:[52,10.5],side:[90,2],front:[0,3],rear:[180,6],back:[270,4],top:[70,82],board:[96,8],card:[62,-24],exploded:[40,15]},L_=`:host{display:block;position:relative}.s{position:absolute;inset:0;overflow:hidden;touch-action:pan-y;cursor:grab;outline:0;-webkit-tap-highlight-color:transparent;user-select:none;-webkit-user-select:none}.s:active{cursor:grabbing}.s:focus-visible{box-shadow:inset 0 0 0 2px var(--bk-focus,#489F9D);border-radius:6px}canvas,img{position:absolute;inset:0;width:100%;height:100%;display:block}img{object-fit:contain;transition:opacity .45s}canvas{opacity:0;transition:opacity .45s}.on canvas{opacity:1}.on img{opacity:0;pointer-events:none}.l{position:absolute;inset:0;pointer-events:none;overflow:hidden}
button{font:500 13px/1 var(--bk-font,inherit);letter-spacing:.005em}.t{position:absolute;left:0;top:0;min-height:44px;min-width:44px;padding:0;border:0;background:none;color:var(--bk-ink,#101719);pointer-events:auto;cursor:pointer;will-change:transform;display:flex;align-items:center}.t span{display:block;padding:7px 10px;border-radius:3px;background:var(--bk-chip,#ffffffe8);box-shadow:0 0 0 1px var(--bk-line,#10171922);white-space:nowrap}.t[aria-pressed=true] span{background:var(--bk-accent,#155E63);color:var(--bk-on,#fff);box-shadow:none}.t:focus-visible{outline:0}.t:focus-visible span{outline:2px solid var(--bk-focus,#489F9D);outline-offset:2px}.t[hidden]{display:none}.t.a{pointer-events:none;cursor:default}.t.a span{display:flex;gap:7px;align-items:center;font:500 13px/1 var(--bk-font,inherit)}.t.a i{width:8px;height:8px;border-radius:50%;background:#489f9d;flex:none}.t.a.o i{background:#c5843b}svg{position:absolute;inset:0;width:100%;height:100%}line{stroke:var(--bk-lead,#10171966);stroke-width:1}circle{fill:var(--bk-accent,#155E63)}
.v{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}.b{position:absolute;left:50%;bottom:16px;transform:translateX(-50%);min-height:44px;padding:0 18px;border:0;border-radius:4px;background:var(--bk-accent,#155E63);color:var(--bk-on,#fff);cursor:pointer}.b:focus-visible{outline:2px solid var(--bk-focus,#489F9D);outline-offset:3px}`,ba=class{constructor(t,e={}){this.el=t,this.o={base:"",labels:!0,zoom:!0,home:"hero",returnHome:!1,settle:!0,...e},this.theme=e.theme||"light",this.build=ar({...xa,...e.build||{}}).build,this.mode={open:!1,xray:!1,explode:0,airflow:!1,inspect:null,spin:!!e.spin,cables:!0},this.hidden=new Set,this.inst=new Map,this.json=new Map,this.geo=new Map,this.sel=null,this.need=!1,this.alive=!0,this.ex=0,this.cur={az:0,el:0,k:1,t:new V(0,.24,0),d:1.5},this.goal={az:0,el:0,k:1,t:new V(0,.24,0),d:1.5},this.vel=0;let n=r=>typeof matchMedia<"u"&&matchMedia(r).matches;this.calm=n("(prefers-reduced-motion: reduce)"),this.phone=e.quality?e.quality==="phone":n("(pointer: coarse)")&&Math.min(screen.width,screen.height)<820,this.dom(),this.ready=new Promise(r=>this.ok=r);let s=this.stillOnly();s?(this.still=s,this.offer(s)):this.waitVisible()}dom(){let t=this.root=this.el.shadowRoot||this.el.attachShadow({mode:"open"}),e=(s,r,o)=>{let a=document.createElement(s);return r&&(a.className=r),o&&o.append(a),a};t.replaceChildren(),e("style","",t).textContent=L_;let n=this.stage=e("div","s",t);n.tabIndex=0,n.setAttribute("role","group"),n.setAttribute("aria-label",this.o.label||"Interactive 3D computer. Arrow keys turn it, plus and minus zoom, Tab moves through the parts, Enter selects one."),n.setAttribute("aria-describedby","d"),this.img=e("img","",n),this.img.alt="",this.img.decoding="async",this.setPoster(),this.cv=e("canvas","",n),this.cv.setAttribute("aria-hidden","true"),this.lay=e("div","l",n),this.svg=document.createElementNS("http://www.w3.org/2000/svg","svg"),this.svg.setAttribute("aria-hidden","true"),this.lay.append(this.svg),this.desc=e("p","v",n),this.desc.id="d",this.live=e("p","v",n),this.live.setAttribute("aria-live","polite"),this.tags={};for(let s of Oi){let r=e("button","t",this.lay);r.type="button",e("span","",r).textContent=Fi.part[s],r.setAttribute("aria-pressed","false"),r.hidden=!0,r.onclick=o=>{o.stopPropagation(),this.select(this.sel===s?null:s)},r.onpointerdown=o=>o.stopPropagation(),this.tags[s]=r}this.atags={};for(let s of An){let r=e("div","t a",this.lay),o=e("span","",r);e("i","",o),o.append(""),r.hidden=!0,r.setAttribute("aria-hidden","true"),this.atags[s]=r}this.describe()}setPoster(){let t=this.o.poster,e=typeof t=="string"?t:t&&(t[this.theme]||t.light);e?(this.img.src=e,this.img.hidden=!1):this.img.hidden=!0}stillOnly(){if(this.o.force)return"";let t=navigator.connection;if(this.calm)return"motion";if(t&&t.saveData)return"data";if(navigator.deviceMemory&&navigator.deviceMemory<=2)return"memory";let e=document.createElement("canvas"),n=null;try{n=e.getContext("webgl2")}catch{}if(!n)return"webgl";let s=n.getExtension("WEBGL_lose_context");return s&&s.loseContext(),""}offer(t){if(this.status(t==="webgl"?"This browser cannot show the 3D view, so a picture is shown instead.":"A picture is shown instead of the 3D view."),t==="webgl"){this.ok(!1);return}let e=document.createElement("button");e.className="b",e.type="button",e.textContent="Open the 3D view",e.onclick=()=>{e.remove(),this.still="",this.start()},this.stage.append(e),this.offerB=e,this.ok(!1)}waitVisible(){let t=()=>{this.io=new IntersectionObserver(e=>{this.vis=e[e.length-1].isIntersecting,this.vis&&(this.started||this.start(),this.kick())},{rootMargin:"80px"}),this.io.observe(this.el)};document.readyState==="complete"||this.o.now?t():addEventListener("load",t,{once:!0})}async start(){if(!this.started){this.started=!0,this.vis=!0;try{this.S=new da(this.cv,{theme:this.theme,phone:this.phone}),this.G=Eu(),this.fU=ed(),this.root3=new Ke,this.root3.rotation.x=-Math.PI/2,this.root3.scale.setScalar(.001),this.root3.position.y=.0134,this.S.scene.add(this.root3),this.sets={};for(let n of[...Oi,"cables"])this.sets[n]=Cu(this.G);this.glU={uSheen:{value:.3},uTint:{value:new Ft},uTA:{value:.1}},this.glM=Ru(this.glU),this.ghU={uC:{value:new Ft("#8FB9BA")},uK:{value:1}},this.ghM=Pu(this.ghU),this.look(),this.cv.addEventListener("webglcontextlost",n=>{n.preventDefault(),this.fail()}),this.events(),this.ro=new ResizeObserver(()=>this.resize()),this.ro.observe(this.el),this.onv=()=>{document.hidden||this.kick()},document.addEventListener("visibilitychange",this.onv);let[t,e]=Sa[this.o.home]||Sa.hero;if(this.homeA=[t*qe,e*qe],Object.assign(this.goal,{az:t*qe,el:e*qe}),Object.assign(this.cur,{az:t*qe+(this.o.settle&&!this.calm?.3:0),el:e*qe+(this.o.settle&&!this.calm?.05:0)}),this.o.core!==!1&&await this.core(),this.q=0,await this.apply(!0),!this.alive)return;this.resize(!0),this.stage.classList.add("on"),this.need=!0,this.kick(),this.ok(!0),this.phone||setTimeout(()=>this.refine(),60)}catch(t){console.warn("BuildKit3D:",t),this.fail()}}}fail(){this.failed||(this.failed=!0,this.stage&&this.stage.classList.remove("on"),this.lay.hidden=!0,cancelAnimationFrame(this.raf),this.raf=0,this.status("The 3D view could not start, so a picture is shown instead."),this.ok(!1))}status(t){this.live.textContent=t}look(){let t=this.S.L;this.ghU.uC.value.set(this.theme==="dark"?"#8FB9BA":"#5E8488"),this.ghU.uK.value=this.theme==="dark"?1.1:1,this.glU.uSheen.value=t.sheen,this.glU.uTint.value.set(t.tint),this.glU.uTA.value=t.ta,this.G.uBarW.value=t.bar,this.G.uEnvK.value=1}async core(){if(this.o.pack){for(let n in this.o.pack)this.json.set(n,Promise.resolve(this.o.pack[n]));return}let t=await fetch(this.o.base+"core.json");if(!t.ok)throw new Error("core "+t.status);let e=await t.json();for(let n in e)this.json.set(n,Promise.resolve(e[n]))}part(t){if(!this.json.has(t)){let e=fetch(`${this.o.base}parts/${t}.json`).then(n=>{if(!n.ok)throw new Error(t+" "+n.status);return n.json()});e.catch(()=>this.json.delete(t)),this.json.set(t,e)}return this.json.get(t)}async nodes(t,e,n){let s=`${t}|${e?1:0}|${n}`,r=this.geo.get(s);if(r)return r.t=performance.now(),r;let o=await this.part(t);t.startsWith("board_")&&n&&!o.done&&(o.n[0][5].push(...Gu(o)),o.done=1);let a=t.startsWith("fan_")||t.startsWith("cooler_stock")?{ringlit:e?"led_teal":"frame"}:null;if(r={key:s,n:Ou(o,n,a),t:performance.now(),use:0,d:o},t.startsWith("board_")){let l=this.phone?5:n?9:5;r.tex=Vu(o,l,this.phone?4:8)}return this.geo.set(s,r),r}trim(){let t=[...this.geo.values()].filter(e=>!e.use).sort((e,n)=>e.t-n.t);for(;this.geo.size>(this.phone?34:64)&&t.length;){let e=t.shift();this.geo.delete(e.key),e.tex&&e.tex.dispose();for(let n of e.n)if(n)for(let s in n.geo)n.geo[s].dispose()}}make(t,e){let n=new Ke,s=this.sets[t.group],r=[];return n.matrixAutoUpdate=!1,n.userData=t,e.n.forEach((o,a)=>{if(!o)return;let l=new Ke;l.matrixAutoUpdate=!1,l.userData={base:o.matrix,flags:o.flags,name:o.name,off:new V,a:0},l.matrix.copy(o.matrix),(o.parent<0?n:r[o.parent]).add(l),r[a]=l,o.flags.socket&&o.flags.socket!==t.socket&&(l.visible=!1);for(let c in o.geo){let h=new _e(o.geo[c],c==="glass"?this.glM:s[c]);h.matrixAutoUpdate=!1,h.userData={k:c,group:t.group,solid:h.material},h.castShadow=c==="op"||c==="pcb",h.receiveShadow=c!=="glass",c==="perf"&&(h.renderOrder=1),c==="glass"&&(h.renderOrder=5,h.receiveShadow=!1),l.add(h)}}),e.tex&&(s.pcbU.uPcb.value=e.tex,s.pcbU.uPS.value=new Bt(e.d.W,e.d.H)),{it:t,g:n,nodes:r,e,m:cr(t),slide:0}}async apply(t){let e=this.tk=(this.tk||0)+1,n=Ma(this.build),s=this.q;if(await Promise.all(n.items.map(g=>this.part(g.part))),e!==this.tk||!this.alive)return;let r=[],o=performance.now();for(let g of n.items)if(r.push(await this.nodes(g.part,g.lit,s)),performance.now()-o>24&&(await new Promise(d=>setTimeout(d)),o=performance.now(),e!==this.tk||!this.alive))return;let a=new Set,l=!t&&!this.calm;n.items.forEach((g,d)=>{if(!r[d])return;a.add(g.id);let m=this.inst.get(g.id);if(m&&m.e===r[d]&&m.it.socket===g.socket){let f=cr(g);f.equals(m.m)||(m.from=m.m,m.mv=l?1:0,m.m=f),m.it=g,m.g.userData=g;return}let _=this.make(g,r[d]);r[d].use++,m&&this.drop(g.id,!1);let x=!m||m.it.part!==g.part;_.slide=l&&x&&g.id!=="case"?1:0,this.inst.set(g.id,_),this.root3.add(_.g)});for(let g of[...this.inst.keys()])a.has(g)||this.drop(g,!1);this.pl=n;let c=n.cas;this.G.uLo.value.set(c.xr,-c.W/2+5,4),this.G.uHi.value.set(c.frontx,c.tray+1,c.topz+1),this.G.uBar.value.set(c.xr+36,-c.W/2+14,c.topz-3,c.frontx-34);let h=this.S.floor.material.uniforms.uB.value;h[0]=0,h[1]=0,h[2]=c.L/2e3,h[3]=c.W/2e3,this.covers(),this.wires(),this.flow(),this.state(),this.fit(t),this.describe(),this.trim(),this.dirty(!0),!t&&s===0&&!this.phone&&this.refine()}drop(t){let e=this.inst.get(t);e&&(e.e.use--,this.root3.remove(e.g),this.inst.delete(t))}covers(){let t=this.inst.get("case");if(t){for(let e of t.nodes)e&&e.userData.flags.cover&&(e.visible=pi(this.build[e.userData.flags.cover])[0]===0||this.hidden.has("fans"));for(let e of t.nodes)e&&e.userData.flags.slot!==void 0&&(e.visible=!!this.pl.covers[e.userData.flags.slot]||this.hidden.has("gpu"))}}wires(){this.wire&&(this.root3.remove(this.wire),this.wire.geometry.dispose(),this.wire=null);for(let n of this.loops||[])this.root3.remove(n),n.geometry.dispose();this.loops=[];let t=Ku(this.build,this.pl,this.q);for(let n in t.loops){let s=new _e(pa(t.loops[n]),this.sets[n].op);s.matrixAutoUpdate=!1,s.castShadow=s.receiveShadow=!0,s.userData={k:"op",group:n,solid:s.material},this.root3.add(s),this.loops.push(s)}if(!t.buf.p.length)return;let e=this.wire=new _e(pa(t.buf),this.sets.cables.op);e.matrixAutoUpdate=!1,e.castShadow=e.receiveShadow=!0,e.userData={k:"op",group:null,solid:e.material},this.root3.add(e)}flow(){this.fl&&(this.root3.remove(this.fl),this.fl.traverse(t=>{t.geometry&&t.geometry.dispose(),t.material&&t.material.dispose()}),this.fl=null),this.air=hc(this.build,this.pl),this.airG=uc(this.build,this.pl);for(let t of this.airG){let e=this.atags[t.side];e.classList.toggle("o",!t.in),e.firstChild.lastChild.textContent=`${Fi.air[t.side]}, ${t.n} ${t.in?"in":"out"}`}this.mode.airflow&&(this.fl=td(this.build,this.pl,!this.phone,this.fU),this.root3.add(this.fl))}async refine(){if(this.q===1||!this.alive)return;this.q=1;let t=this.tk;for(let[e,n]of[...this.inst]){if(t!==this.tk||!this.alive){this.alive&&(this.q=1,this.apply(!0));return}let s=await this.nodes(n.it.part,n.it.lit,1);if(await new Promise(o=>(window.requestIdleCallback||setTimeout)(o)),this.inst.get(e)!==n)continue;let r=this.make(n.it,s);s.use++,this.drop(e),this.inst.set(e,r),this.root3.add(r.g)}this.covers(),this.wires(),this.state(),this.dirty(!0),this.refined=!0,this.trim()}state(){let t=this.mode,e=t.xray||t.airflow,n=t.inspect;for(let s of this.inst.values()){let r=s.it.group;s.g.visible=(n?r===n:!this.hidden.has(r))&&(!s.it.buried||n==="ssd"||t.explode>0);for(let o of s.nodes){if(!o)continue;let a=o.userData.flags;if(r==="case"){let l=a.panel||a.part==="shell",c=e&&(a.panel||a.part==="shell"||a.part==="shroud"||a.part==="chassis"||a.part==="cage");n&&(c=!1);for(let h of o.children)h.isMesh&&(h.material=c?this.ghM:h.userData.solid,h.castShadow=!c&&(h.userData.k==="op"||h.userData.k==="pcb"),h.renderOrder=c?6:h.userData.k==="glass"?5:h.userData.k==="perf"?1:0,h.userData.k==="glass"&&(h.visible=!e));l&&a.panel==="glass"&&(o.userData.want=t.open&&!n?1:0)}}}this.wire&&(this.wire.visible=t.cables&&!n);for(let s of this.loops||[])s.visible=n?s.userData.group===n:!this.hidden.has(s.userData.group);this.fl&&(this.fl.visible=!n),this.S.floor.visible=!n;for(let s of Oi)this.sets[s].own.uSel.value=this.sel===s&&!n?1:0;this.kick()}describe(){let t=this.build,e=Fi;this.desc.textContent=`${e.case[t.case]} with a ${e.form[t.form]} motherboard, ${e.socket[t.socket]} processor, ${e.cooler[t.cooler].toLowerCase()}, ${t.ramCount} memory module${t.ramCount>1?"s":""}, ${t.gpu==="none"?"integrated graphics":"graphics card: "+e.gpu[t.gpu].toLowerCase()}, and ${e.psu[t.psu]} power supply. Representative visualization.`}bounds(t){let e=new Qe,n=new Qe,s=new Ht,r=this.mode;this.root3.updateMatrix();let o=t?r.explode:this.ex;for(let a of this.inst.values()){if(!a.g.visible&&!(t&&!r.inspect&&!this.hidden.has(a.it.group))||r.inspect&&a.it.group!==r.inspect)continue;let l=r.inspect?0:o;for(let c of a.nodes){if(!c)continue;let h=c.userData.flags,g=a.it.id==="case"?this.panelOff(h,l,r.open&&!r.inspect?1:0):[0,0,0];if(s.makeTranslation(a.it.ex[0]*l+g[0],a.it.ex[1]*l+g[1],a.it.ex[2]*l+g[2]).multiply(a.m).multiply(this.world(c)),!(h.panel==="glass"&&(r.open||r.xray||r.airflow)&&!l))for(let d of c.children)d.isMesh&&d.geometry.boundingBox&&(n.copy(d.geometry.boundingBox).applyMatrix4(s),e.union(n))}}return t&&r.airflow&&!r.inspect&&!e.isEmpty()&&(e.max.z+=96),e.isEmpty()?new Qe(new V(-215,-115,0),new V(215,115,500)):e}world(t){let e=new Ht().copy(t.userData.base),n=t.parent;for(;n&&n.userData.base;)e.premultiply(n.userData.base),n=n.parent;return e}panelOff(t,e,n){let s=this.pl.cas.W,r=t.panel;if(!r)return t.part==="light"||t.slot!==void 0?[0,0,0]:[0,0,0];let o={glass:[-this.pl.cas.L-30,-30,0],front:[190,0,0],top:[0,0,150],right:[0,120,0],right2:[190,0,0]}[r]||[0,0,0],a=r==="glass"?n:0;return[o[0]*e,o[1]*e-a*150*(1-e),o[2]*e]}fit(t){if(!this.S||!this.pl)return;let e=this.bounds(!0),n=e.getCenter(new V),s=this.goal;s.t.set(n.x/1e3,n.z/1e3+.0134,-n.y/1e3);let r=this.mode.explode,o=this.mode.inspect,a=(r>.5||this.mode.airflow&&!o)&&this.o.labels&&this.w>640?1.22:1,l=o?(o==="psu"?60:o==="board"||o==="cpu"?78:60)*qe:r>.5?40*qe:this.homeA[0],c=o==="gpu"?-24*qe:o?16*qe:r>.5?15*qe:this.homeA[1],h=[],g=this.S.cam,d=Math.tan(g.fov*qe/2),m=this.w&&this.h?this.w/this.h:1.5,_=o?1.12:this.o.margin||1,x=0;for(let p of[e.min.x,e.max.x])for(let y of[e.min.y,e.max.y])for(let T of[e.min.z,e.max.z])h.push(new V((p-n.x)/1e3,(T-n.z)/1e3,-(y-n.y)/1e3));for(let p of[0,.16,-.16]){let y=l+p,T=new V(Math.cos(y)*Math.cos(c),Math.sin(c),Math.sin(y)*Math.cos(c)),M=new V().crossVectors(new V(0,1,0),T).normalize(),R=new V().crossVectors(T,M);for(let w of h)x=Math.max(x,w.dot(T)+Math.max(Math.abs(w.dot(M))*a/(d*m),Math.abs(w.dot(R))/d)*_)}s.d=x,t&&(this.cur.d=x,this.cur.t.copy(s.t));let f=e.getSize(new V).length()/1e3;this.S.setShadowBox(Math.max(.2,f*.55),s.t.clone()),this.dirty(!0)}view(t){let e=Sa[t];if(!e||!this.S)return;let n=this.goal,s=e[0]*qe;for(;s-n.az>Math.PI;)s-=2*Math.PI;for(;s-n.az<-Math.PI;)s+=2*Math.PI;n.az=s,n.el=e[1]*qe,n.k=1,this.vel=0,this.kick()}low(){return this.mode.inspect?-1.45:-.2}zoom(t){this.S&&(this.goal.k=nn(this.goal.k*t,.28,1.7),this.kick())}turn(t,e){this.S&&(this.goal.az+=t,this.goal.el=nn(this.goal.el+e,this.low(),1.5),this.kick())}resize(t){let e=this.el.clientWidth,n=this.el.clientHeight;!e||!n||!this.S||!t&&e===this.w&&n===this.h||(this.w=e,this.h=n,this.pr=Math.min(devicePixelRatio||1,this.phone?1.5:2)*(this.scale||1),this.S.size(e,n,this.pr),this.fit(),this.need=!0,this.kick())}dirty(t){this.need=!0,t&&(this.sh=!0),this.S&&(this.S.n=0),this.kick()}events(){let t=this.stage,e=new Map,n=0,s=0,r=0,o=a=>{e.has(a.pointerId)&&(e.delete(a.pointerId),e.size<2&&(s=0),a.type==="pointerup"&&n<7&&!e.size&&this.pick(a.clientX,a.clientY,!0),e.size||(this.drag=!1),this.kick())};t.addEventListener("pointerdown",a=>{a.button||(e.set(a.pointerId,[a.clientX,a.clientY]),n=0,this.drag=!0,this.vel=0,a.pointerType==="mouse"&&t.setPointerCapture(a.pointerId))}),t.addEventListener("pointermove",a=>{let l=e.get(a.pointerId);if(!l){a.pointerType==="mouse"&&performance.now()-r>90&&!this.moving&&(r=performance.now(),this.hov(a.clientX,a.clientY));return}let c=a.clientX-l[0],h=a.clientY-l[1];n+=Math.abs(c)+Math.abs(h),l[0]=a.clientX,l[1]=a.clientY;let g=this.goal,d=5.2/Math.max(420,this.w);if(e.size===1)g.az+=c*d,(a.pointerType==="mouse"||a.pointerType==="pen")&&(g.el=nn(g.el+h*d*.8,this.low(),1.5)),this.vel=c*d,this.tv=performance.now();else if(e.size===2&&this.o.zoom){let[m,_]=[...e.values()],x=Math.hypot(m[0]-_[0],m[1]-_[1]);s&&(g.k=nn(g.k*s/x,.28,1.7)),s=x,g.el=nn(g.el+h*d*.5,this.low(),1.5)}this.kick()}),t.addEventListener("pointerup",o),t.addEventListener("pointercancel",o),this.o.zoom&&t.addEventListener("wheel",a=>{this.o.zoom==="ctrl"&&!a.ctrlKey&&!a.metaKey||(a.preventDefault(),this.goal.k=nn(this.goal.k*Math.exp(nn(a.deltaY,-120,120)*.0016),.28,1.7),this.kick())},{passive:!1}),t.addEventListener("dblclick",a=>{let l=this.hit(a.clientX,a.clientY);l&&this.o.onOpen&&this.o.onOpen(l)}),t.addEventListener("keydown",a=>{if(a.target!==t&&a.key!=="Escape")return;let l={ArrowLeft:()=>this.turn(-.2,0),ArrowRight:()=>this.turn(.2,0),ArrowUp:()=>this.turn(0,.12),ArrowDown:()=>this.turn(0,-.12),"+":()=>this.zoom(.85),"=":()=>this.zoom(.85),"-":()=>this.zoom(1.18),Home:()=>this.view(this.o.home),Escape:()=>this.mode.inspect?this.inspect(null):this.select(null)}[a.key];l&&(a.preventDefault(),l())})}hit(t,e){if(!this.pl)return null;let n=this.cv.getBoundingClientRect(),s=new Bt((t-n.left)/n.width*2-1,1-(e-n.top)/n.height*2),r=this.rc||(this.rc=new Xs);r.setFromCamera(s,this.S.cam);let o=[];for(let c of this.inst.values())c.g.visible&&c.g.traverseVisible(h=>{h.isMesh&&h.userData.k!=="glass"&&h.material!==this.ghM&&o.push(h)});for(let c of this.loops||[])c.visible&&o.push(c);let a=r.intersectObjects(o,!1),l=null;for(let c of a){let h=c.object.userData.group;if(c.object.userData.k==="perf"){l=l||h;continue}return h==="case"&&l&&l!=="case"?l:h}return l}hov(t,e){let n=this.hit(t,e);n!==this.hv&&(this.hv=n,this.stage.style.cursor=n?"pointer":"",this.o.onHover&&this.o.onHover(n))}pick(t,e){let n=this.hit(t,e);this.select(n===this.sel?null:n)}select(t,e){t=t&&Oi.includes(t)?t:null,this.sel=t,this.S&&this.pl&&(this.state(),this.dirty());for(let n of Oi)this.tags[n].setAttribute("aria-pressed",String(n===t));this.status(t?`${Fi.part[t]} selected.`:"Nothing selected."),!e&&this.o.onSelect&&this.o.onSelect(t)}kick(){this.raf||!this.S||!this.alive||this.paused||this.failed||this.vis===!1||document.hidden||(this.lt=performance.now(),this.raf=requestAnimationFrame(t=>this.tick(t)))}tick(t){if(this.raf=0,!this.alive||this.paused||this.failed||!this.pl||!this.w||this.vis===!1||document.hidden)return;let e=Math.min(.05,Math.max(.001,(t-this.lt)/1e3)),n=t-this.lt;this.lt=t;let s=this.cur,r=this.goal,o=this.need;if(this.need=!1,!this.drag&&Math.abs(this.vel)>1e-4&&!this.calm?(performance.now()-this.tv>60&&!this.fly&&(this.vel=0),this.fly=!0,r.az+=this.vel,this.vel*=Math.exp(-e*4.2)):this.fly=!1,this.o.returnHome&&!this.drag&&!this.sel&&!this.mode.explode&&Math.abs(this.vel)<.001){let f=this.homeA[0]-r.az;f-=Math.round(f/(2*Math.PI))*2*Math.PI;let p=this.homeA[1]-r.el;if(Math.abs(f)+Math.abs(p)>.002){let y=nn(f,-.35,.35)*e*1.1;r.az+=y,r.el+=p*e*.9,o=!0}}let a=this.calm?1:1-Math.exp(-e*(this.drag?22:6.5)),l=(f,p,y)=>Math.abs(p-f)<y?p:(o=!0,f+(p-f)*a);s.az=l(s.az,r.az,2e-4),s.el=l(s.el,r.el,2e-4),s.k=l(s.k,r.k,4e-4),s.d=l(s.d,r.d,4e-4),s.t.set(l(s.t.x,r.t.x,2e-4),l(s.t.y,r.t.y,2e-4),l(s.t.z,r.t.z,2e-4));let c=!!this.sh;this.sh=!1;let h=this.mode.explode;this.ex!==h&&(this.ex=this.calm||Math.abs(h-this.ex)<.002?h:this.ex+(h-this.ex)*(1-Math.exp(-e*4.4)),o=c=!0);let g=this.tm||(this.tm=new Ht),d=(this.mode.spin||this.mode.airflow)&&!this.calm;d&&(this.ang=(this.ang||0)+e*(2.2+this.build.speed*.09));for(let f of this.inst.values()){let p=f.it;f.slide>0&&(f.slide=Math.max(0,f.slide-e*2.1),o=c=!0),f.mv>0&&(f.mv=Math.max(0,f.mv-e*2.4),o=c=!0);let y=this.mode.inspect?0:this.ex,T=f.slide?(1-I_(1-f.slide))*.55:0,M=y+T*(1-y);if(g.makeTranslation(p.ex[0]*M,p.ex[1]*M,p.ex[2]*M),f.mv>0&&f.from){let R=f.from.elements,w=f.m.elements,u=P_(f.mv),S=f.g.matrix.elements,P=g.elements;for(let C=0;C<16;C++)S[C]=w[C];S[12]=w[12]+(R[12]-w[12])*u+P[12],S[13]=w[13]+(R[13]-w[13])*u+P[13],S[14]=w[14]+(R[14]-w[14])*u+P[14]}else f.g.matrix.multiplyMatrices(g,f.m);for(let R of f.nodes){if(!R)continue;let w=R.userData.flags;if(w.spin&&d&&(R.matrix.copy(R.userData.base).multiply(g.makeRotationZ(-w.spin*(this.ang+p.pos[2]))),o=!0),w.panel){let u=R.userData.want||0;R.userData.a!==u&&(R.userData.a=this.calm||Math.abs(u-R.userData.a)<.004?u:R.userData.a+(u-R.userData.a)*(1-Math.exp(-e*5)),o=c=!0);let S=this.panelOff(w,y,R.userData.a);R.matrix.copy(R.userData.base),R.matrix.elements[12]+=S[0],R.matrix.elements[13]+=S[1],R.matrix.elements[14]+=S[2],w.panel==="glass"&&(R.visible=!(R.userData.a>.97&&!y)&&!(this.mode.xray||this.mode.airflow)||y>.02)}}f.g.matrixWorldNeedsUpdate=!0}this.wire&&(this.wire.visible=this.mode.cables&&!this.mode.inspect&&this.ex<.03);for(let f of this.loops||[])f.visible=this.ex<.03&&(this.mode.inspect?f.userData.group===this.mode.inspect:!this.hidden.has(f.userData.group));this.fl&&(this.fU.uT.value+=this.calm?0:e*(.35+this.build.speed*.011),this.fl.visible=!this.mode.inspect&&this.ex<.05,this.calm||(o=!0)),this.G.uIn.value=this.mode.inspect?0:1-nn(this.ex*3,0,1),this.S.floor.material.uniforms.uH.value=1-this.ex*.35,(this.mode.xray||this.mode.airflow)&&(this.G.uIn.value*=.35);let m=this.S.cam,_=s.d*s.k;m.position.set(s.t.x+Math.cos(s.az)*Math.cos(s.el)*_,this.mode.inspect?s.t.y+Math.sin(s.el)*_:Math.max(.012,s.t.y+Math.sin(s.el)*_),s.t.z+Math.sin(s.az)*Math.cos(s.el)*_),m.up.set(0,1,0),m.lookAt(s.t),m.near=Math.max(.01,_*.08),m.far=_+3,o&&m.clearViewOffset(),m.updateProjectionMatrix(),m.updateMatrixWorld(),this.moving=o,o?(this.S.n=0,this.S.draw(!1,c),this.S.n=0,this.adapt(n)):this.S.draw(!0,!1),(o||this.S.n<3)&&this.place();let x=this.phone?14:32;this.shown||(this.shown=!0,this.o.onReady&&this.o.onReady()),o||this.S.n<x?this.raf=requestAnimationFrame(f=>this.tick(f)):this.o.onIdle&&this.o.onIdle()}adapt(t){if(!(t>200||this.o.fixed)){if(this.fr=this.fr||[],this.fr.push(t),this.ema=(this.ema||16)*.92+t*.08,this.cnt=(this.cnt||0)+1,this.cnt>40){let e=this.scale||1;this.ema>(this.phone?27:20.5)&&e>.55?(this.scale=Math.max(.5,e*.82),this.cnt=0,this.resize(!0)):this.ema>24&&this.phone&&(this.S.noAO=this.scale<.6)}this.fr.length>600&&this.fr.shift()}}place(){let t=this.lay,e=this.o.labels&&this.shown!==!1,n=this.mode.explode>.4&&!this.mode.inspect&&this.w>640,s=this.w,r=this.h,o=this.pv||(this.pv=new V),a=this.pb||(this.pb=new Qe),l=[];for(let x of Oi){let f=this.tags[x],p=e&&(n||this.sel===x)&&!this.mode.inspect&&!this.hidden.has(x),y=null;if(p){for(let R of this.inst.values())if(R.it.group===x&&R.g.visible){if(x==="case"&&n){p=!1;break}y=y||R}}if(!p||!y){f.hidden||(f.hidden=!0);continue}a.makeEmpty();for(let R of x==="fans"?[y]:this.inst.values())if(R.it.group===x&&!(R.it.id.startsWith("rad")||R.it.id.startsWith("rfan"))){for(let w of R.nodes)if(w)for(let u of w.children)u.isMesh&&u.geometry.boundingBox&&(o.copy(u.geometry.boundingBox.min).add(u.geometry.boundingBox.max).multiplyScalar(.5).applyMatrix4(u.matrixWorld),a.expandByPoint(o))}if(a.getCenter(o),o.project(this.S.cam),o.z>1){f.hidden=!0;continue}f.hidden=!1;let T=(o.x*.5+.5)*s,M=(.5-o.y*.5)*r;l.push({b:f,g:x,x:T,y:M,w:f.offsetWidth,s:T<s/2?-1:1})}let c=e&&this.mode.airflow&&!this.mode.inspect&&!this.hidden.has("fans")&&this.ex<.05&&this.fl&&s>640,h=n||c;for(let x of An){let f=this.atags[x],p=c&&this.airG.find(y=>y.side===x);if(!p){f.hidden||(f.hidden=!0);continue}this.root3.updateMatrixWorld(),o.set(...p.pos).applyMatrix4(this.root3.matrixWorld).project(this.S.cam),f.hidden=!1,l.push({b:f,g:x,x:(o.x*.5+.5)*s,y:(.5-o.y*.5)*r,w:f.offsetWidth,s:1})}let g=this.svg,d=0,m=1e9,_=-1e9;if(h){let x={cooler:1,ram:1,ssd:1,gpu:1,psu:1},f=this.edge();m=f[0],_=f[1];for(let p of l)p.s=c?p.x<(m+_)/2?-1:1:x[p.g]?-1:1}for(let x of[-1,1]){let f=l.filter(T=>T.s===x).sort((T,M)=>T.y-M.y-(c?(T.x-M.x)*x*.12:0)),p=4,y=f.map(T=>{let M=nn(T.y-22-(h?0:30),p,r-48);return p=M+40,M});for(let T=f.length-1,M=r-46;T>=0;T--)y[T]=Math.min(y[T],M),M=y[T]-40;f.forEach((T,M)=>{let R=nn(s*.05,18,60),w=h?x<0?m-R-T.w:_+R:x<0?T.x-R-T.w:T.x+R;w=nn(w,4,s-T.w-4);let u=y[M];T.b.style.transform=`translate(${w.toFixed(1)}px,${u.toFixed(1)}px)`;let S=x<0?w+T.w:w,P=g.children[d];P||(P=document.createElementNS(g.namespaceURI,"g"),P.append(document.createElementNS(g.namespaceURI,"line"),document.createElementNS(g.namespaceURI,"circle")),g.append(P));let[C,v]=P.children;C.setAttribute("x1",S),C.setAttribute("y1",u+22),C.setAttribute("x2",T.x),C.setAttribute("y2",T.y),v.setAttribute("cx",T.x),v.setAttribute("cy",T.y),v.setAttribute("r",3),P.style.display="",d++})}for(;d<g.children.length;d++)g.children[d].style.display="none"}edge(){let t=this.pv,e=this.bounds(!1),n=1e9,s=-1e9;for(let r of[e.min.x,e.max.x])for(let o of[e.min.y,e.max.y])for(let a of[e.min.z,e.max.z]){t.set(r/1e3,a/1e3+.0134,-o/1e3).project(this.S.cam);let l=(t.x*.5+.5)*this.w;n=Math.min(n,l),s=Math.max(s,l)}return[n+(s-n)*.06,s-(s-n)*.06]}setTheme(t){this.theme=t,this.setPoster(),this.S&&(this.S.setTheme(t),this.look(),this.dirty())}setBuild(t={},e){let n={...t};for(let a of["gpu","cooler","case"])n[a]!==void 0&&nd[a][n[a]]&&(n[a]=nd[a][n[a]]);n.cooler==="stock"&&(n.cooler=(n.socket||this.build.socket)==="am5"?"stock_amd":"stock_intel"),n.ram!==void 0&&(n.ramCount=+n.ram,delete n.ram),n.case==="mini"&&t.case==="matx"&&!n.form&&(n.form="matx"),t.case==="atx"&&!n.form&&(n.form="atx");let s=Object.keys(n),r=ar({...this.build,...n},e||(s.length===1?s[0]:""));this.build=r.build,this.describe(),r.notes.length&&this.status(r.notes.map(a=>a.text).join(" "));let o=this.S&&this.pl?this.apply(!1).then(()=>r):Promise.resolve(r);return o.catch(()=>this.status("A part could not be loaded. Check the connection and try again.")),r.done=o,this.o.onChange&&this.o.onChange(r),r}getBuild(){return{...this.build}}check(t,e){return ar({...this.build,...t},e||Object.keys(t)[0])}setExploded(t){this.mode.explode=t===!0?1:t?nn(+t,0,1):0,t&&(this.mode.inspect=null),this.S&&this.pl&&(this.view(this.mode.explode?"exploded":this.o.home),this.state(),this.fit(),this.kick())}setMode(t){let e=this.mode,n=e.explode;Object.assign(e,{open:t==="open",xray:t==="xray",airflow:t==="airflow",explode:t==="exploded"?1:0,inspect:null}),this.S&&this.pl&&(n!==e.explode&&this.view(e.explode?"exploded":this.o.home),this.flow(),this.state(),this.fit(),this.dirty(!0))}inspect(t){this.mode.inspect=t&&Oi.includes(t)?t:null,t?(this.mode.explode=0,this.goal.k=1,this.view(t==="board"||t==="cpu"?"board":t==="gpu"?"card":"hero")):this.view(this.o.home),this.S&&this.pl&&(this.state(),this.fit(),this.dirty(!0)),this.o.onInspect&&this.o.onInspect(this.mode.inspect)}hide(t,e=!0){e?this.hidden.add(t):this.hidden.delete(t),this.S&&this.pl&&(this.covers(),this.state(),this.dirty(!0))}setCables(t){this.mode.cables=!!t,this.state(),this.dirty(!0)}setSpin(t){this.mode.spin=!!t,this.kick()}getAirflow(){let t=Ma(this.build);return{...hc(this.build,t),groups:uc(this.build,t)}}pause(){this.paused=!0,cancelAnimationFrame(this.raf),this.raf=0}resume(){this.paused=!1,this.kick()}frames(){let t=(this.fr||[]).slice(5).sort((e,n)=>e-n);return t.length?{n:t.length,median:1e3/t[t.length>>1],low:1e3/t[Math.floor(t.length*.95)],scale:this.scale||1,...this.S.stats}:null}destroy(){this.alive=!1,this.pause(),this.io&&this.io.disconnect(),this.ro&&this.ro.disconnect(),this.onv&&document.removeEventListener("visibilitychange",this.onv);for(let t of this.geo.values()){t.tex&&t.tex.dispose();for(let e of t.n)if(e)for(let n in e.geo)e.geo[n].dispose()}this.geo.clear(),this.json.clear(),this.wire&&this.wire.geometry.dispose();for(let t of this.loops||[])t.geometry.dispose();if(this.fl&&this.fl.traverse(t=>t.geometry&&t.geometry.dispose()),this.S){for(let t in this.sets)for(let e of["op","perf","pcb"])this.sets[t][e].dispose();this.glM.dispose(),this.ghM.dispose(),this.S.destroy()}this.root&&this.root.replaceChildren(),this.inst.clear(),this.S=null}};function D_(i,t){return new ba(typeof i=="string"?document.querySelector(i):i,t)}return fd(N_);})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
