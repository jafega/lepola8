var Zs={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},$s={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},$m=0,Cd=1,Qm=2;var Ir=1,eg=2,Ca=3,pi=0,Tn=1,St=2,Lr=0,Pa=1,Pd=2,Id=3,Ld=4,tg=5;var Dr=100,ng=101,ig=102,sg=103,rg=104,ag=200,og=201,cg=202,lg=203,Dd=204,Nd=205,hg=206,ug=207,dg=208,fg=209,pg=210,mg=211,gg=212,bg=213,xg=214,_l=0,Ml=1,Sl=2,ha=3,wl=4,El=5,Tl=6,Al=7,nc=0,vg=1,yg=2,Ji=0,Fd=1,Ud=2,Od=3,Bd=4,kd=5,zd=6,ic=7,fd="attached",_g="detached",Gd=300,Rs=301,Qs=302,Nr=303,sc=304,ai=1e3,Vn=1001,ua=1002,Ut=1003,Ia=1004;var rc=1005;var dn=1006,Kl=1007;var Zi=1008;var ei=1009,Hd=1010,Vd=1011,La=1012,Yl=1013,Pi=1014,Kn=1015,Ii=1016,Jl=1017,Zl=1018,Fr=1020,Wd=35902,jd=35899,qd=1021,Xd=1022,mi=1023,Hi=1026,$i=1027,$l=1028,Ql=1029,er=1030,eh=1031;var th=1033,ac=33776,oc=33777,cc=33778,lc=33779,nh=35840,ih=35841,sh=35842,rh=35843,ah=36196,oh=37492,ch=37496,lh=37488,hh=37489,hc=37490,uh=37491,dh=37808,fh=37809,ph=37810,mh=37811,gh=37812,bh=37813,xh=37814,vh=37815,yh=37816,_h=37817,Mh=37818,Sh=37819,wh=37820,Eh=37821,Th=36492,Ah=36494,Rh=36495,Ch=36283,Ph=36284,uc=36285,Ih=36286;var xr=2300,vr=2301,vl=2302,pd=2303,md=2400,gd=2401,bd=2402,Mg=2500;var Kd=0,dc=1,Da=2,Sg=3200;var Na=0,wg=1,Cs="",rt="srgb",Jt="srgb-linear",Eo="linear",Rt="srgb";var yl=7680;var Eg=519,Tg=512,Ag=513,Rg=514,Yd=515,Cg=516,Pg=517,Jd=518,Zd=519,$d=35044;var Qd="300 es",li=2e3,da=2001;function lx(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}var hx={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(hx.Float16Array=Float16Array);function ux(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function fa(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Ig(){let i=fa("canvas");return i.style.display="block",i}var $p={},pa=null;function To(...i){let e="THREE."+i.shift();pa?pa("log",e,...i):console.log(e,...i)}function Lg(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Ve(...i){i=Lg(i);let e="THREE."+i.shift();if(pa)pa("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function Ke(...i){i=Lg(i);let e="THREE."+i.shift();if(pa)pa("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function hi(...i){let e=i.join(" ");e in $p||($p[e]=!0,Ve(...i))}function Dg(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Ng={[_l]:_l,[Sl]:Tl,[wl]:wl,[ha]:El,[Ml]:Ml,[Tl]:Sl,[Al]:Al,[El]:ha},Ti=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},Dn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Qp=1234567,_o=Math.PI/180,yr=180/Math.PI;function Li(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Dn[i&255]+Dn[i>>8&255]+Dn[i>>16&255]+Dn[i>>24&255]+"-"+Dn[e&255]+Dn[e>>8&255]+"-"+Dn[e>>16&15|64]+Dn[e>>24&255]+"-"+Dn[t&63|128]+Dn[t>>8&255]+"-"+Dn[t>>16&255]+Dn[t>>24&255]+Dn[n&255]+Dn[n>>8&255]+Dn[n>>16&255]+Dn[n>>24&255]).toLowerCase()}function Ze(i,e,t){return Math.max(e,Math.min(t,i))}function ef(i,e){return(i%e+e)%e}function dx(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function fx(i,e,t){return i!==e?(t-i)/(e-i):0}function Mo(i,e,t){return(1-t)*i+t*e}function px(i,e,t,n){return Mo(i,e,1-Math.exp(-t*n))}function mx(i,e=1){return e-Math.abs(ef(i,e*2)-e)}function gx(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function bx(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function xx(i,e){return i+Math.floor(Math.random()*(e-i+1))}function vx(i,e){return i+Math.random()*(e-i)}function yx(i){return i*(.5-Math.random())}function _x(i){i!==void 0&&(Qp=i);let e=Qp+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Mx(i){return i*_o}function Sx(i){return i*yr}function wx(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function Ex(i){return Math.pow(2,Math.ceil(Math.log2(i)))}function fc(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Tx(i,e,t,n,s){let r=Math.cos,a=Math.sin,o=r(t/2),c=a(t/2),l=r((e+n)/2),h=a((e+n)/2),u=r((e-n)/2),d=a((e-n)/2),f=r((n-e)/2),p=a((n-e)/2);switch(s){case"XYX":i.set(o*h,c*u,c*d,o*l);break;case"YZY":i.set(c*d,o*h,c*u,o*l);break;case"ZXZ":i.set(c*u,c*d,o*h,o*l);break;case"XZX":i.set(o*h,c*p,c*f,o*l);break;case"YXY":i.set(c*f,o*h,c*p,o*l);break;case"ZYZ":i.set(c*p,c*f,o*h,o*l);break;default:Ve("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Lh(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function tf(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=Lh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function nf(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=Lh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var zt={DEG2RAD:_o,RAD2DEG:yr,generateUUID:Li,clamp:Ze,euclideanModulo:ef,mapLinear:dx,inverseLerp:fx,lerp:Mo,damp:px,pingpong:mx,smoothstep:gx,smootherstep:bx,randInt:xx,randFloat:vx,randFloatSpread:yx,seededRandom:_x,degToRad:Mx,radToDeg:Sx,isPowerOfTwo:wx,ceilPowerOfTwo:Ex,floorPowerOfTwo:fc,setQuaternionFromProperEuler:Tx,normalize:nf,denormalize:tf},ne=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Ze(this.x,e.x,t.x),this.y=Ze(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Ze(this.x,e,t),this.y=Ze(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ze(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ze(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},kt=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let c=n[s+0],l=n[s+1],h=n[s+2],u=n[s+3],d=r[a+0],f=r[a+1],p=r[a+2],b=r[a+3];if(u!==b||c!==d||l!==f||h!==p){let m=c*d+l*f+h*p+u*b;m<0&&(d=-d,f=-f,p=-p,b=-b,m=-m);let g=1-o;if(m<.9995){let v=Math.acos(m),M=Math.sin(v);g=Math.sin(g*v)/M,o=Math.sin(o*v)/M,c=c*g+d*o,l=l*g+f*o,h=h*g+p*o,u=u*g+b*o}else{c=c*g+d*o,l=l*g+f*o,h=h*g+p*o,u=u*g+b*o;let v=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=v,l*=v,h*=v,u*=v}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],c=n[s+1],l=n[s+2],h=n[s+3],u=r[a],d=r[a+1],f=r[a+2],p=r[a+3];return e[t]=o*p+h*u+c*f-l*d,e[t+1]=c*p+h*d+l*u-o*f,e[t+2]=l*p+h*f+o*d-c*u,e[t+3]=h*p-o*u-c*d-l*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(n/2),h=o(s/2),u=o(r/2),d=c(n/2),f=c(s/2),p=c(r/2);switch(a){case"XYZ":this._x=d*h*u+l*f*p,this._y=l*f*u-d*h*p,this._z=l*h*p+d*f*u,this._w=l*h*u-d*f*p;break;case"YXZ":this._x=d*h*u+l*f*p,this._y=l*f*u-d*h*p,this._z=l*h*p-d*f*u,this._w=l*h*u+d*f*p;break;case"ZXY":this._x=d*h*u-l*f*p,this._y=l*f*u+d*h*p,this._z=l*h*p+d*f*u,this._w=l*h*u-d*f*p;break;case"ZYX":this._x=d*h*u-l*f*p,this._y=l*f*u+d*h*p,this._z=l*h*p-d*f*u,this._w=l*h*u+d*f*p;break;case"YZX":this._x=d*h*u+l*f*p,this._y=l*f*u+d*h*p,this._z=l*h*p-d*f*u,this._w=l*h*u-d*f*p;break;case"XZY":this._x=d*h*u-l*f*p,this._y=l*f*u-d*h*p,this._z=l*h*p+d*f*u,this._w=l*h*u+d*f*p;break;default:Ve("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],c=t[9],l=t[2],h=t[6],u=t[10],d=n+o+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-c)*f,this._y=(r-l)*f,this._z=(a-s)*f}else if(n>o&&n>u){let f=2*Math.sqrt(1+n-o-u);this._w=(h-c)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+l)/f}else if(o>u){let f=2*Math.sqrt(1+o-n-u);this._w=(r-l)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(c+h)/f}else{let f=2*Math.sqrt(1+u-n-o);this._w=(a-s)/f,this._x=(r+l)/f,this._y=(c+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ze(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,c=t._y,l=t._z,h=t._w;return this._x=n*h+a*o+s*l-r*c,this._y=s*h+a*c+r*o-n*l,this._z=r*h+a*l+n*c-s*o,this._w=a*h-n*o-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let c=1-t;if(o<.9995){let l=Math.acos(o),h=Math.sin(l);c=Math.sin(c*l)/h,t=Math.sin(t*l)/h,this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this._onChangeCallback()}else this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},R=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(em.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(em.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*s-o*n),h=2*(o*t-r*s),u=2*(r*n-a*t);return this.x=t+c*l+a*u-o*h,this.y=n+c*h+o*l-r*u,this.z=s+c*u+r*h-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Ze(this.x,e.x,t.x),this.y=Ze(this.y,e.y,t.y),this.z=Ze(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Ze(this.x,e,t),this.y=Ze(this.y,e,t),this.z=Ze(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ze(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,c=t.z;return this.x=s*c-r*o,this.y=r*a-n*c,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Ou.copy(this).projectOnVector(e),this.sub(Ou)}reflect(e){return this.sub(Ou.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ze(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Ou=new R,em=new kt,et=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,s,r,a,o,c,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,c,l)}set(e,t,n,s,r,a,o,c,l){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=c,h[6]=n,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],h=n[4],u=n[7],d=n[2],f=n[5],p=n[8],b=s[0],m=s[3],g=s[6],v=s[1],M=s[4],_=s[7],S=s[2],y=s[5],x=s[8];return r[0]=a*b+o*v+c*S,r[3]=a*m+o*M+c*y,r[6]=a*g+o*_+c*x,r[1]=l*b+h*v+u*S,r[4]=l*m+h*M+u*y,r[7]=l*g+h*_+u*x,r[2]=d*b+f*v+p*S,r[5]=d*m+f*M+p*y,r[8]=d*g+f*_+p*x,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8];return t*a*h-t*o*l-n*r*h+n*o*c+s*r*l-s*a*c}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],u=h*a-o*l,d=o*c-h*r,f=l*r-a*c,p=t*u+n*d+s*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let b=1/p;return e[0]=u*b,e[1]=(s*l-h*n)*b,e[2]=(o*n-s*a)*b,e[3]=d*b,e[4]=(h*t-s*c)*b,e[5]=(s*r-o*t)*b,e[6]=f*b,e[7]=(n*c-l*t)*b,e[8]=(a*t-n*r)*b,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+e,-s*l,s*c,-s*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return hi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Bu.makeScale(e,t)),this}rotate(e){return hi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Bu.makeRotation(-e)),this}translate(e,t){return hi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Bu.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Bu=new et,tm=new et().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),nm=new et().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Ax(){let i={enabled:!0,workingColorSpace:Jt,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Rt&&(s.r=ms(s.r),s.g=ms(s.g),s.b=ms(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Rt&&(s.r=la(s.r),s.g=la(s.g),s.b=la(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Cs?Eo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Jt]:{primaries:e,whitePoint:n,transfer:Eo,toXYZ:tm,fromXYZ:nm,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:rt},outputColorSpaceConfig:{drawingBufferColorSpace:rt}},[rt]:{primaries:e,whitePoint:n,transfer:Rt,toXYZ:tm,fromXYZ:nm,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:rt}}}),i}var Ye=Ax();function ms(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function la(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Xr,Rl=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Xr===void 0&&(Xr=fa("canvas")),Xr.width=e.width,Xr.height=e.height;let s=Xr.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Xr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=fa("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=ms(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(ms(t[n]/255)*255):t[n]=ms(t[n]);return{data:t,width:e.width,height:e.height}}else return Ve("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Rx=0,ma=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Rx++}),this.uuid=Li(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(ku(s[a].image)):r.push(ku(s[a]))}else r=ku(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function ku(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Rl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Ve("Texture: Unable to serialize Texture."),{})}var Cx=0,zu=new R,Zt=class i extends Ti{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Vn,s=Vn,r=dn,a=Zi,o=mi,c=ei,l=i.DEFAULT_ANISOTROPY,h=Cs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Cx++}),this.uuid=Li(),this.name="",this.source=new ma(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new ne(0,0),this.repeat=new ne(1,1),this.center=new ne(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new et,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(zu).x}get height(){return this.source.getSize(zu).y}get depth(){return this.source.getSize(zu).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Ve(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ve(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Gd)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ai:e.x=e.x-Math.floor(e.x);break;case Vn:e.x=e.x<0?0:1;break;case ua:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ai:e.y=e.y-Math.floor(e.y);break;case Vn:e.y=e.y<0?0:1;break;case ua:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Zt.DEFAULT_IMAGE=null;Zt.DEFAULT_MAPPING=Gd;Zt.DEFAULT_ANISOTROPY=1;var it=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=Ze(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,c=e.elements,l=c[0],h=c[4],u=c[8],d=c[1],f=c[5],p=c[9],b=c[2],m=c[6],g=c[10];if(Math.abs(h-d)<.01&&Math.abs(u-b)<.01&&Math.abs(p-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+b)<.1&&Math.abs(p+m)<.1&&Math.abs(l+f+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let M=(l+1)/2,_=(f+1)/2,S=(g+1)/2,y=(h+d)/4,x=(u+b)/4,w=(p+m)/4;return M>_&&M>S?M<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(M),s=y/n,r=x/n):_>S?_<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),n=y/s,r=w/s):S<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(S),n=x/r,s=w/r),this.set(n,s,r,t),this}let v=Math.sqrt((m-p)*(m-p)+(u-b)*(u-b)+(d-h)*(d-h));return Math.abs(v)<.001&&(v=1),this.x=(m-p)/v,this.y=(u-b)/v,this.z=(d-h)/v,this.w=Math.acos((l+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Ze(this.x,e.x,t.x),this.y=Ze(this.y,e.y,t.y),this.z=Ze(this.z,e.z,t.z),this.w=Ze(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Ze(this.x,e,t),this.y=Ze(this.y,e,t),this.z=Ze(this.z,e,t),this.w=Ze(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ze(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Cl=class extends Ti{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:dn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new it(0,0,e,t),this.scissorTest=!1,this.viewport=new it(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Zt({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:dn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],c=o.images?o.images[0]:o.image;c.width=e,c.height=t,c.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=c.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new ma(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Wn=class extends Cl{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Ao=class extends Zt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Ut,this.minFilter=Ut,this.wrapR=Vn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Pl=class extends Zt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Ut,this.minFilter=Ut,this.wrapR=Vn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Ie=class i{static{this.prototype.isMatrix4=!0}constructor(e,t,n,s,r,a,o,c,l,h,u,d,f,p,b,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,c,l,h,u,d,f,p,b,m)}set(e,t,n,s,r,a,o,c,l,h,u,d,f,p,b,m){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=s,g[1]=r,g[5]=a,g[9]=o,g[13]=c,g[2]=l,g[6]=h,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=b,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/Kr.setFromMatrixColumn(e,0).length(),r=1/Kr.setFromMatrixColumn(e,1).length(),a=1/Kr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let d=a*h,f=a*u,p=o*h,b=o*u;t[0]=c*h,t[4]=-c*u,t[8]=l,t[1]=f+p*l,t[5]=d-b*l,t[9]=-o*c,t[2]=b-d*l,t[6]=p+f*l,t[10]=a*c}else if(e.order==="YXZ"){let d=c*h,f=c*u,p=l*h,b=l*u;t[0]=d+b*o,t[4]=p*o-f,t[8]=a*l,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=f*o-p,t[6]=b+d*o,t[10]=a*c}else if(e.order==="ZXY"){let d=c*h,f=c*u,p=l*h,b=l*u;t[0]=d-b*o,t[4]=-a*u,t[8]=p+f*o,t[1]=f+p*o,t[5]=a*h,t[9]=b-d*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){let d=a*h,f=a*u,p=o*h,b=o*u;t[0]=c*h,t[4]=p*l-f,t[8]=d*l+b,t[1]=c*u,t[5]=b*l+d,t[9]=f*l-p,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){let d=a*c,f=a*l,p=o*c,b=o*l;t[0]=c*h,t[4]=b-d*u,t[8]=p*u+f,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-l*h,t[6]=f*u+p,t[10]=d-b*u}else if(e.order==="XZY"){let d=a*c,f=a*l,p=o*c,b=o*l;t[0]=c*h,t[4]=-u,t[8]=l*h,t[1]=d*u+b,t[5]=a*h,t[9]=f*u-p,t[2]=p*u-f,t[6]=o*h,t[10]=b*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Px,e,Ix)}lookAt(e,t,n){let s=this.elements;return si.subVectors(e,t),si.lengthSq()===0&&(si.z=1),si.normalize(),ks.crossVectors(n,si),ks.lengthSq()===0&&(Math.abs(n.z)===1?si.x+=1e-4:si.z+=1e-4,si.normalize(),ks.crossVectors(n,si)),ks.normalize(),zc.crossVectors(si,ks),s[0]=ks.x,s[4]=zc.x,s[8]=si.x,s[1]=ks.y,s[5]=zc.y,s[9]=si.y,s[2]=ks.z,s[6]=zc.z,s[10]=si.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],h=n[1],u=n[5],d=n[9],f=n[13],p=n[2],b=n[6],m=n[10],g=n[14],v=n[3],M=n[7],_=n[11],S=n[15],y=s[0],x=s[4],w=s[8],I=s[12],A=s[1],C=s[5],N=s[9],L=s[13],z=s[2],G=s[6],O=s[10],k=s[14],K=s[3],V=s[7],$=s[11],fe=s[15];return r[0]=a*y+o*A+c*z+l*K,r[4]=a*x+o*C+c*G+l*V,r[8]=a*w+o*N+c*O+l*$,r[12]=a*I+o*L+c*k+l*fe,r[1]=h*y+u*A+d*z+f*K,r[5]=h*x+u*C+d*G+f*V,r[9]=h*w+u*N+d*O+f*$,r[13]=h*I+u*L+d*k+f*fe,r[2]=p*y+b*A+m*z+g*K,r[6]=p*x+b*C+m*G+g*V,r[10]=p*w+b*N+m*O+g*$,r[14]=p*I+b*L+m*k+g*fe,r[3]=v*y+M*A+_*z+S*K,r[7]=v*x+M*C+_*G+S*V,r[11]=v*w+M*N+_*O+S*$,r[15]=v*I+M*L+_*k+S*fe,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],c=e[9],l=e[13],h=e[2],u=e[6],d=e[10],f=e[14],p=e[3],b=e[7],m=e[11],g=e[15],v=c*f-l*d,M=o*f-l*u,_=o*d-c*u,S=a*f-l*h,y=a*d-c*h,x=a*u-o*h;return t*(b*v-m*M+g*_)-n*(p*v-m*S+g*y)+s*(p*M-b*S+g*x)-r*(p*_-b*y+m*x)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],o=e[9],c=e[2],l=e[6],h=e[10];return t*(a*h-o*l)-n*(r*h-o*c)+s*(r*l-a*c)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],u=e[9],d=e[10],f=e[11],p=e[12],b=e[13],m=e[14],g=e[15],v=t*o-n*a,M=t*c-s*a,_=t*l-r*a,S=n*c-s*o,y=n*l-r*o,x=s*l-r*c,w=h*b-u*p,I=h*m-d*p,A=h*g-f*p,C=u*m-d*b,N=u*g-f*b,L=d*g-f*m,z=v*L-M*N+_*C+S*A-y*I+x*w;if(z===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let G=1/z;return e[0]=(o*L-c*N+l*C)*G,e[1]=(s*N-n*L-r*C)*G,e[2]=(b*x-m*y+g*S)*G,e[3]=(d*y-u*x-f*S)*G,e[4]=(c*A-a*L-l*I)*G,e[5]=(t*L-s*A+r*I)*G,e[6]=(m*_-p*x-g*M)*G,e[7]=(h*x-d*_+f*M)*G,e[8]=(a*N-o*A+l*w)*G,e[9]=(n*A-t*N-r*w)*G,e[10]=(p*y-b*_+g*v)*G,e[11]=(u*_-h*y-f*v)*G,e[12]=(o*I-a*C-c*w)*G,e[13]=(t*C-n*I+s*w)*G,e[14]=(b*M-p*S-m*v)*G,e[15]=(h*S-u*M+d*v)*G,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,c=e.z,l=r*a,h=r*o;return this.set(l*a+n,l*o-s*c,l*c+s*o,0,l*o+s*c,h*o+n,h*c-s*a,0,l*c-s*o,h*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,c=t._w,l=r+r,h=a+a,u=o+o,d=r*l,f=r*h,p=r*u,b=a*h,m=a*u,g=o*u,v=c*l,M=c*h,_=c*u,S=n.x,y=n.y,x=n.z;return s[0]=(1-(b+g))*S,s[1]=(f+_)*S,s[2]=(p-M)*S,s[3]=0,s[4]=(f-_)*y,s[5]=(1-(d+g))*y,s[6]=(m+v)*y,s[7]=0,s[8]=(p+M)*x,s[9]=(m-v)*x,s[10]=(1-(d+b))*x,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=Kr.set(s[0],s[1],s[2]).length(),o=Kr.set(s[4],s[5],s[6]).length(),c=Kr.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Mi.copy(this);let l=1/a,h=1/o,u=1/c;return Mi.elements[0]*=l,Mi.elements[1]*=l,Mi.elements[2]*=l,Mi.elements[4]*=h,Mi.elements[5]*=h,Mi.elements[6]*=h,Mi.elements[8]*=u,Mi.elements[9]*=u,Mi.elements[10]*=u,t.setFromRotationMatrix(Mi),n.x=a,n.y=o,n.z=c,this}makePerspective(e,t,n,s,r,a,o=li,c=!1){let l=this.elements,h=2*r/(t-e),u=2*r/(n-s),d=(t+e)/(t-e),f=(n+s)/(n-s),p,b;if(c)p=r/(a-r),b=a*r/(a-r);else if(o===li)p=-(a+r)/(a-r),b=-2*a*r/(a-r);else if(o===da)p=-a/(a-r),b=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=u,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=b,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=li,c=!1){let l=this.elements,h=2/(t-e),u=2/(n-s),d=-(t+e)/(t-e),f=-(n+s)/(n-s),p,b;if(c)p=1/(a-r),b=a/(a-r);else if(o===li)p=-2/(a-r),b=-(a+r)/(a-r);else if(o===da)p=-1/(a-r),b=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=u,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=p,l[14]=b,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Kr=new R,Mi=new Ie,Px=new R(0,0,0),Ix=new R(1,1,1),ks=new R,zc=new R,si=new R,im=new Ie,sm=new kt,fn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(Ze(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Ze(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ze(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Ze(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(Ze(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-Ze(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:Ve("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return im.makeRotationFromQuaternion(e),this.setFromRotationMatrix(im,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return sm.setFromEuler(this),this.setFromQuaternion(sm,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};fn.DEFAULT_ORDER="XYZ";var ga=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Lx=0,rm=new R,Yr=new kt,ls=new Ie,Gc=new R,lo=new R,Dx=new R,Nx=new kt,am=new R(1,0,0),om=new R(0,1,0),cm=new R(0,0,1),lm={type:"added"},Fx={type:"removed"},Jr={type:"childadded",child:null},Gu={type:"childremoved",child:null},Hu=!0,Vu=!0,Ct=class i extends Ti{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Lx++}),this.uuid=Li(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new R,t=new fn,n=new kt,s=new R(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ie},normalMatrix:{value:new et}}),this.matrix=new Ie,this.matrixWorld=new Ie,this.matrixAutoUpdate=Hu,this.matrixWorldAutoUpdate=Vu,this.matrixWorldNeedsUpdate=!1,this.layers=new ga,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Yr.setFromAxisAngle(e,t),this.quaternion.multiply(Yr),this}rotateOnWorldAxis(e,t){return Yr.setFromAxisAngle(e,t),this.quaternion.premultiply(Yr),this}rotateX(e){return this.rotateOnAxis(am,e)}rotateY(e){return this.rotateOnAxis(om,e)}rotateZ(e){return this.rotateOnAxis(cm,e)}translateOnAxis(e,t){return rm.copy(e).applyQuaternion(this.quaternion),this.position.add(rm.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(am,e)}translateY(e){return this.translateOnAxis(om,e)}translateZ(e){return this.translateOnAxis(cm,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ls.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Gc.copy(e):Gc.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),lo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ls.lookAt(lo,Gc,this.up):ls.lookAt(Gc,lo,this.up),this.quaternion.setFromRotationMatrix(ls),s&&(ls.extractRotation(s.matrixWorld),Yr.setFromRotationMatrix(ls),this.quaternion.premultiply(Yr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Ke("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(lm),Jr.child=e,this.dispatchEvent(Jr),Jr.child=null):Ke("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Fx),Gu.child=e,this.dispatchEvent(Gu),Gu.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ls.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ls.multiply(e.parent.matrixWorld)),e.applyMatrix4(ls),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(lm),Jr.child=e,this.dispatchEvent(Jr),Jr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(lo,e,Dx),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(lo,Nx,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(e.shapes,u)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(e.materials,this.material[c]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(e.animations,c))}}if(t){let o=a(e.geometries),c=a(e.materials),l=a(e.textures),h=a(e.images),u=a(e.shapes),d=a(e.skeletons),f=a(e.animations),p=a(e.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),p.length>0&&(n.nodes=p)}return n.object=s,n;function a(o){let c=[];for(let l in o){let h=o[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return hi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Hu}static set DEFAULT_MATRIX_AUTO_UPDATE(e){hi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Hu=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return hi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Vu}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){hi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Vu=e}};Ct.DEFAULT_UP=new R(0,1,0);var lt=class extends Ct{constructor(){super(),this.isGroup=!0,this.type="Group"}},Ux={type:"move"},ba=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new lt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new lt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new R,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new R),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new lt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new R,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new R,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(let b of e.hand.values()){let m=t.getJointPose(b,n),g=this._getHandJoint(l,b);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,p=.005;l.inputState.pinching&&d>f+p?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&d<=f-p&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Ux)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new lt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Fg={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Si={h:0,s:0,l:0},fr={h:0,s:0,l:0};function Wu(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Ae=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=rt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ye.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=Ye.workingColorSpace){return this.r=e,this.g=t,this.b=n,Ye.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=Ye.workingColorSpace){if(e=ef(e,1),t=Ze(t,0,1),n=Ze(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=Wu(a,r,e+1/3),this.g=Wu(a,r,e),this.b=Wu(a,r,e-1/3)}return Ye.colorSpaceToWorking(this,s),this}setStyle(e,t=rt){function n(r){r!==void 0&&parseFloat(r)<1&&Ve("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Ve("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Ve("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=rt){let n=Fg[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Ve("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ms(e.r),this.g=ms(e.g),this.b=ms(e.b),this}copyLinearToSRGB(e){return this.r=la(e.r),this.g=la(e.g),this.b=la(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=rt){return Ye.workingToColorSpace(Nn.copy(this),e),Math.round(Ze(Nn.r*255,0,255))*65536+Math.round(Ze(Nn.g*255,0,255))*256+Math.round(Ze(Nn.b*255,0,255))}getHexString(e=rt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ye.workingColorSpace){Ye.workingToColorSpace(Nn.copy(this),t);let n=Nn.r,s=Nn.g,r=Nn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),c,l,h=(o+a)/2;if(o===a)c=0,l=0;else{let u=a-o;switch(l=h<=.5?u/(a+o):u/(2-a-o),a){case n:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-n)/u+2;break;case r:c=(n-s)/u+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=Ye.workingColorSpace){return Ye.workingToColorSpace(Nn.copy(this),t),e.r=Nn.r,e.g=Nn.g,e.b=Nn.b,e}getStyle(e=rt){Ye.workingToColorSpace(Nn.copy(this),e);let t=Nn.r,n=Nn.g,s=Nn.b;return e!==rt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Si),this.setHSL(Si.h+e,Si.s+t,Si.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Si),e.getHSL(fr),Si.s===0&&(Si.h=fr.h),fr.s===0&&(fr.h=Si.h);let n=Mo(Si.h,fr.h,t),s=Mo(Si.s,fr.s,t),r=Mo(Si.l,fr.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Nn=new Ae;Ae.NAMES=Fg;var Ro=class i{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new Ae(e),this.near=t,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Ws=class extends Ct{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new fn,this.environmentIntensity=1,this.environmentRotation=new fn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},wi=new R,hs=new R,ju=new R,us=new R,Zr=new R,$r=new R,hm=new R,qu=new R,Xu=new R,Ku=new R,Yu=new it,Ju=new it,Zu=new it,Co=class i{constructor(e=new R,t=new R,n=new R){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),wi.subVectors(e,t),s.cross(wi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){wi.subVectors(s,t),hs.subVectors(n,t),ju.subVectors(e,t);let a=wi.dot(wi),o=wi.dot(hs),c=wi.dot(ju),l=hs.dot(hs),h=hs.dot(ju),u=a*l-o*o;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(l*c-o*h)*d,p=(a*h-o*c)*d;return r.set(1-f-p,p,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,us)===null?!1:us.x>=0&&us.y>=0&&us.x+us.y<=1}static getInterpolation(e,t,n,s,r,a,o,c){return this.getBarycoord(e,t,n,s,us)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,us.x),c.addScaledVector(a,us.y),c.addScaledVector(o,us.z),c)}static getInterpolatedAttribute(e,t,n,s,r,a){return Yu.setScalar(0),Ju.setScalar(0),Zu.setScalar(0),Yu.fromBufferAttribute(e,t),Ju.fromBufferAttribute(e,n),Zu.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Yu,r.x),a.addScaledVector(Ju,r.y),a.addScaledVector(Zu,r.z),a}static isFrontFacing(e,t,n,s){return wi.subVectors(n,t),hs.subVectors(e,t),wi.cross(hs).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return wi.subVectors(this.c,this.b),hs.subVectors(this.a,this.b),wi.cross(hs).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;Zr.subVectors(s,n),$r.subVectors(r,n),qu.subVectors(e,n);let c=Zr.dot(qu),l=$r.dot(qu);if(c<=0&&l<=0)return t.copy(n);Xu.subVectors(e,s);let h=Zr.dot(Xu),u=$r.dot(Xu);if(h>=0&&u<=h)return t.copy(s);let d=c*u-h*l;if(d<=0&&c>=0&&h<=0&&c-h>0)return a=c/(c-h),t.copy(n).addScaledVector(Zr,a);Ku.subVectors(e,r);let f=Zr.dot(Ku),p=$r.dot(Ku);if(p>=0&&f<=p)return t.copy(r);let b=f*l-c*p;if(b<=0&&l>=0&&p<=0)return o=l/(l-p),t.copy(n).addScaledVector($r,o);let m=h*p-f*u;if(m<=0&&u-h>=0&&f-p>=0)return hm.subVectors(r,s),o=(u-h)/(u-h+(f-p)),t.copy(s).addScaledVector(hm,o);let g=1/(m+b+d);return a=b*g,o=d*g,t.copy(n).addScaledVector(Zr,a).addScaledVector($r,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Kt=class{constructor(e=new R(1/0,1/0,1/0),t=new R(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Ei.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Ei.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Ei.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Ei):Ei.fromBufferAttribute(r,a),Ei.applyMatrix4(e.matrixWorld),this.expandByPoint(Ei);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Hc.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Hc.copy(n.boundingBox)),Hc.applyMatrix4(e.matrixWorld),this.union(Hc)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,Ei),Ei.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(ho),Vc.subVectors(this.max,ho),Qr.subVectors(e.a,ho),ea.subVectors(e.b,ho),ta.subVectors(e.c,ho),!$u(Ox,Qr,ea,ta,Vc)))return!1;zs.subVectors(ea,Qr),Gs.subVectors(ta,ea),pr.subVectors(Qr,ta);let t=[0,-zs.z,zs.y,0,-Gs.z,Gs.y,0,-pr.z,pr.y,zs.z,0,-zs.x,Gs.z,0,-Gs.x,pr.z,0,-pr.x,-zs.y,zs.x,0,-Gs.y,Gs.x,0,-pr.y,pr.x,0];return $u(t,Qr,ea,ta,Vc)?(Wc.crossVectors(zs,Gs),t=[Wc.x,Wc.y,Wc.z],$u(t,Qr,ea,ta,Vc)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ei).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ei).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ds[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ds[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ds[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ds[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ds[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ds[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ds[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ds[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ds),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ds=[new R,new R,new R,new R,new R,new R,new R,new R],Ei=new R,Hc=new Kt,Qr=new R,ea=new R,ta=new R,zs=new R,Gs=new R,pr=new R,ho=new R,Vc=new R,Wc=new R,mr=new R,Ox=[1,0,0,0,1,0,0,0,1];function $u(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){mr.fromArray(i,r);let o=s.x*Math.abs(mr.x)+s.y*Math.abs(mr.y)+s.z*Math.abs(mr.z),c=e.dot(mr),l=t.dot(mr),h=n.dot(mr);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}var sn=new R,jc=new ne,Bx=0,Nt=class extends Ti{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Bx++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=$d,this.updateRanges=[],this.gpuType=Kn,this.version=0,this._normalizationScale=e!==void 0?Lh(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)jc.fromBufferAttribute(this,t),jc.applyMatrix3(e),this.setXY(t,jc.x,jc.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)sn.fromBufferAttribute(this,t),sn.applyMatrix3(e),this.setXYZ(t,sn.x,sn.y,sn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)sn.fromBufferAttribute(this,t),sn.applyMatrix4(e),this.setXYZ(t,sn.x,sn.y,sn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)sn.fromBufferAttribute(this,t),sn.applyNormalMatrix(e),this.setXYZ(t,sn.x,sn.y,sn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)sn.fromBufferAttribute(this,t),sn.transformDirection(e),this.setXYZ(t,sn.x,sn.y,sn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):tf(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):nf(e,this.array)}};var js=class extends Nt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var xa=class extends Nt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Ue=class extends Nt{constructor(e,t,n){super(new Float32Array(e),t,n)}},kx=new Kt,uo=new R,Qu=new R,rn=class{constructor(e=new R,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):kx.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;uo.subVectors(e,this.center);let t=uo.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(uo,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Qu.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(uo.copy(e.center).add(Qu)),this.expandByPoint(uo.copy(e.center).sub(Qu))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},zx=0,ci=new Ie,ed=new Ct,na=new R,ri=new Kt,fo=new Kt,ki=new R,qc=new R,Xc=new R,pt=class i extends Ti{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:zx++}),this.uuid=Li(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(lx(e)?xa:js)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new et().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return ci.makeRotationFromQuaternion(e),this.applyMatrix4(ci),this}rotateX(e){return ci.makeRotationX(e),this.applyMatrix4(ci),this}rotateY(e){return ci.makeRotationY(e),this.applyMatrix4(ci),this}rotateZ(e){return ci.makeRotationZ(e),this.applyMatrix4(ci),this}translate(e,t,n){return ci.makeTranslation(e,t,n),this.applyMatrix4(ci),this}scale(e,t,n){return ci.makeScale(e,t,n),this.applyMatrix4(ci),this}lookAt(e){return ed.lookAt(e),ed.updateMatrix(),this.applyMatrix4(ed.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(na).negate(),this.translate(na.x,na.y,na.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Ue(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Ve("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Kt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ke("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new R(-1/0,-1/0,-1/0),new R(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];ri.setFromBufferAttribute(r),this.morphTargetsRelative?(qc.addVectors(this.boundingBox.min,ri.min),Xc.addVectors(this.boundingBox.max,ri.max),this.boundingBox.expandByPoint(qc),this.boundingBox.expandByPoint(Xc)):(this.boundingBox.expandByPoint(ri.min),this.boundingBox.expandByPoint(ri.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ke('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new rn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ke("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new R,1/0);return}if(e){let n=this.boundingSphere.center;if(ri.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];fo.setFromBufferAttribute(o),this.morphTargetsRelative?(qc.addVectors(ri.min,fo.min),Xc.addVectors(ri.max,fo.max),ri.expandByPoint(qc),ri.expandByPoint(Xc)):(ri.expandByPoint(fo.min),ri.expandByPoint(fo.max))}ri.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)ki.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(ki));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)ki.fromBufferAttribute(o,l),c&&(na.fromBufferAttribute(e,l),ki.add(na)),s=Math.max(s,n.distanceToSquared(ki))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Ke('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Ke("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Nt(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],c=[],l=new Uint8Array(n.count);for(let I=0;I<n.count;I++)o[I]=new R,c[I]=new R;let h=new R,u=new R,d=new R,f=new ne,p=new ne,b=new ne,m=new R,g=new R;function v(I,A,C){l[I]=l[A]=l[C]=1,h.fromBufferAttribute(n,I),u.fromBufferAttribute(n,A),d.fromBufferAttribute(n,C),f.fromBufferAttribute(r,I),p.fromBufferAttribute(r,A),b.fromBufferAttribute(r,C),u.sub(h),d.sub(h),p.sub(f),b.sub(f);let N=1/(p.x*b.y-b.x*p.y);isFinite(N)&&(m.copy(u).multiplyScalar(b.y).addScaledVector(d,-p.y).multiplyScalar(N),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-b.x).multiplyScalar(N),o[I].add(m),o[A].add(m),o[C].add(m),c[I].add(g),c[A].add(g),c[C].add(g))}let M=this.groups;M.length===0&&(M=[{start:0,count:e.count}]);for(let I=0,A=M.length;I<A;++I){let C=M[I],N=C.start,L=C.count;for(let z=N,G=Math.min(e.count,N+L);z<G;z+=3)v(e.getX(z+0),e.getX(z+1),e.getX(z+2))}let _=new R,S=new R,y=new R,x=new R;function w(I){y.fromBufferAttribute(s,I),x.copy(y);let A=o[I];_.copy(A),_.sub(y.multiplyScalar(y.dot(A))).normalize(),_.lengthSq()===0&&(Math.abs(x.x)<.9?_.set(1,0,0):_.set(0,1,0),_.crossVectors(x,_).normalize()),S.crossVectors(x,A);let N=S.dot(c[I])<0?-1:1;a.setXYZW(I,_.x,_.y,_.z,N)}for(let I=0,A=n.count;I<A;++I)l[I]&&w(I);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Nt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let s=new R,r=new R,a=new R,o=new R,c=new R,l=new R,h=new R,u=new R;if(e)for(let d=0,f=e.count;d<f;d+=3){let p=e.getX(d+0),b=e.getX(d+1),m=e.getX(d+2);s.fromBufferAttribute(t,p),r.fromBufferAttribute(t,b),a.fromBufferAttribute(t,m),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,p),c.fromBufferAttribute(n,b),l.fromBufferAttribute(n,m),o.add(h),c.add(h),l.add(h),n.setXYZ(p,o.x,o.y,o.z),n.setXYZ(b,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let d=0,f=t.count;d<f;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)ki.fromBufferAttribute(e,t),ki.normalize(),e.setXYZ(t,ki.x,ki.y,ki.z)}toNonIndexed(){function e(o,c){let l=o.array,h=o.itemSize,u=o.normalized,d=new l.constructor(c.length*h),f=0,p=0;for(let b=0,m=c.length;b<m;b++){o.isInterleavedBufferAttribute?f=c[b]*o.data.stride+o.offset:f=c[b]*h;for(let g=0;g<h;g++)d[p++]=l[f++]}return new Nt(d,h,u)}if(this.index===null)return Ve("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let c=s[o],l=e(c,n);t.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let h=0,u=l.length;h<u;h++){let d=l[h],f=e(d,n);c.push(f)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,d=l.length;u<d;u++){let f=l[u];h.push(f.toJSON(e.data))}h.length>0&&(s[c]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(t))}let r=e.morphAttributes;for(let l in r){let h=[],u=r[l];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let l=0,h=a.length;l<h;l++){let u=a[l];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},gs=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=$d,this.updateRanges=[],this.version=0,this.uuid=Li()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=um(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=um(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function um(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=Li()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var Hn=new R,Fn=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s,this._normalizationScale=e!==void 0?Lh(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Hn.fromBufferAttribute(this,t),Hn.applyMatrix4(e),this.setXYZ(t,Hn.x,Hn.y,Hn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Hn.fromBufferAttribute(this,t),Hn.applyNormalMatrix(e),this.setXYZ(t,Hn.x,Hn.y,Hn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Hn.fromBufferAttribute(this,t),Hn.transformDirection(e),this.setXYZ(t,Hn.x,Hn.y,Hn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){To("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Nt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){To("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):tf(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):nf(e,this.data.array)}},td=new R,Gx=new R,Hx=new et,un=class{constructor(e=new R(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=td.subVectors(n,t).cross(Gx.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(td),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Hx.getNormalMatrix(e),s=this.coplanarPoint(td).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Vx=0,pn=class extends Ti{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Vx++}),this.uuid=Li(),this.name="",this.type="Material",this.blending=Pa,this.side=pi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Dd,this.blendDst=Nd,this.blendEquation=Dr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ae(0,0,0),this.blendAlpha=0,this.depthFunc=ha,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Eg,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=yl,this.stencilZFail=yl,this.stencilZPass=yl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Ve(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ve(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ae().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new un().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new ne().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ne().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var fs=new R,nd=new R,Kc=new R,Yc=new R,Vi=class{constructor(e=new R,t=new R(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,fs)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=fs.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(fs.copy(this.origin).addScaledVector(this.direction,t),fs.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){nd.copy(e).add(t).multiplyScalar(.5),Kc.copy(t).sub(e).normalize(),Yc.copy(this.origin).sub(nd);let r=e.distanceTo(t)*.5,a=-this.direction.dot(Kc),o=Yc.dot(this.direction),c=-Yc.dot(Kc),l=Yc.lengthSq(),h=Math.abs(1-a*a),u,d,f,p;if(h>0)if(u=a*c-o,d=a*o-c,p=r*h,u>=0)if(d>=-p)if(d<=p){let b=1/h;u*=b,d*=b,f=u*(u+a*d+2*o)+d*(a*u+d+2*c)+l}else d=r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*c)+l;else d=-r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*c)+l;else d<=-p?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l):d<=p?(u=0,d=Math.min(Math.max(-r,-c),r),f=d*(d+2*c)+l):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(nd).addScaledVector(Kc,d),f}intersectSphere(e,t){if(e.radius<0)return null;fs.subVectors(e.center,this.origin);let n=fs.dot(this.direction),s=fs.dot(fs)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return l>=0?(n=(e.min.x-d.x)*l,s=(e.max.x-d.x)*l):(n=(e.max.x-d.x)*l,s=(e.min.x-d.x)*l),h>=0?(r=(e.min.y-d.y)*h,a=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,a=(e.min.y-d.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(e.min.z-d.z)*u,c=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,c=(e.min.z-d.z)*u),n>c||o>s)||((o>n||n!==n)&&(n=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,fs)!==null}intersectTriangle(e,t,n,s,r){let a=this.origin,o=this.direction,c=o.x,l=o.y,h=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,b=t.y-a.y,m=t.z-a.z,g=n.x-a.x,v=n.y-a.y,M=n.z-a.z,_=Math.abs(c),S=Math.abs(l),y=Math.abs(h),x,w,I,A,C,N,L,z,G,O,k,K;if(_>=S&&_>=y?(I=c,N=u,G=p,K=g,c>=0?(x=l,w=h,A=d,C=f,L=b,z=m,O=v,k=M):(x=h,w=l,A=f,C=d,L=m,z=b,O=M,k=v)):S>=y?(I=l,N=d,G=b,K=v,l>=0?(x=h,w=c,A=f,C=u,L=m,z=p,O=M,k=g):(x=c,w=h,A=u,C=f,L=p,z=m,O=g,k=M)):(I=h,N=f,G=m,K=M,h>=0?(x=c,w=l,A=u,C=d,L=p,z=b,O=g,k=v):(x=l,w=c,A=d,C=u,L=b,z=p,O=v,k=g)),I===0)return null;let V=x/I,$=w/I,fe=1/I,ge=A-V*N,Le=C-$*N,J=L-V*G,de=z-$*G,H=O-V*K,se=k-$*K,te=H*de-se*J,oe=ge*se-Le*H,We=J*Le-de*ge;if(s){if(te<0||oe<0||We<0)return null}else if((te<0||oe<0||We<0)&&(te>0||oe>0||We>0))return null;let ie=te+oe+We;if(ie===0)return null;let Ne=fe*(te*N+oe*G+We*K);return(ie>0?Ne<0:Ne>0)?null:this.at(Ne/ie,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ui=class extends pn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ae(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new fn,this.combine=nc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},dm=new Ie,gr=new Vi,Jc=new rn,fm=new R,Zc=new R,$c=new R,Qc=new R,pm=new R,mm=new R,gm=new R,el=new ne,tl=new ne,nl=new ne,id=new it,il=new it,bm=new R,sl=new R,ot=class extends Ct{constructor(e=new pt,t=new ui){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let s=this.geometry,r=s.attributes[e],a=s.morphAttributes[e],o=s.morphTargetsRelative;n.fromBufferAttribute(r,t);let c=this.morphTargetInfluences;if(a&&c){il.setScalar(0);for(let l=0,h=a.length;l<h;l++){let u=c[l];u!==0&&(id.fromBufferAttribute(a[l],t),o?il.addScaledVector(id,u):il.addScaledVector(id.sub(n),u))}n.add(il)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Jc.copy(n.boundingSphere),Jc.applyMatrix4(r),gr.copy(e.ray).recast(e.near),!(Jc.containsPoint(gr.origin)===!1&&(gr.intersectSphere(Jc,fm)===null||gr.origin.distanceToSquared(fm)>(e.far-e.near)**2))&&(dm.copy(r).invert(),gr.copy(e.ray).applyMatrix4(dm),!(n.boundingBox!==null&&gr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,gr)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,b=d.length;p<b;p++){let m=d[p],g=a[m.materialIndex],v=Math.max(m.start,f.start),M=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let _=v,S=M;_<S;_+=3){let y=o.getX(_),x=o.getX(_+1),w=o.getX(_+2);s=rl(this,g,e,n,l,h,u,y,x,w),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let p=Math.max(0,f.start),b=Math.min(o.count,f.start+f.count);for(let m=p,g=b;m<g;m+=3){let v=o.getX(m),M=o.getX(m+1),_=o.getX(m+2);s=rl(this,a,e,n,l,h,u,v,M,_),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let p=0,b=d.length;p<b;p++){let m=d[p],g=a[m.materialIndex],v=Math.max(m.start,f.start),M=Math.min(c.count,Math.min(m.start+m.count,f.start+f.count));for(let _=v,S=M;_<S;_+=3){let y=_,x=_+1,w=_+2;s=rl(this,g,e,n,l,h,u,y,x,w),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let p=Math.max(0,f.start),b=Math.min(c.count,f.start+f.count);for(let m=p,g=b;m<g;m+=3){let v=m,M=m+1,_=m+2;s=rl(this,a,e,n,l,h,u,v,M,_),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function Wx(i,e,t,n,s,r,a,o){let c;if(e.side===Tn?c=n.intersectTriangle(a,r,s,!0,o):c=n.intersectTriangle(s,r,a,e.side===pi,o),c===null)return null;sl.copy(o),sl.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(sl);return l<t.near||l>t.far?null:{distance:l,point:sl.clone(),object:i}}function rl(i,e,t,n,s,r,a,o,c,l){i.getVertexAttribute("position",o,Zc),i.getVertexAttribute("position",c,$c),i.getVertexAttribute("position",l,Qc);let h=Wx(i,e,t,n,Zc,$c,Qc,bm);if(h){let u=new R;Co.getBarycoord(bm,Zc,$c,Qc,u),s&&(i.getVertexAttribute("uv",o,el),i.getVertexAttribute("uv",c,tl),i.getVertexAttribute("uv",l,nl),h.uv=new ne().addScaledVector(el,u.x).addScaledVector(tl,u.y).addScaledVector(nl,u.z)),r&&(i.getVertexAttribute("uv1",o,el),i.getVertexAttribute("uv1",c,tl),i.getVertexAttribute("uv1",l,nl),h.uv1=new ne().addScaledVector(el,u.x).addScaledVector(tl,u.y).addScaledVector(nl,u.z)),a&&(i.getVertexAttribute("normal",o,pm),i.getVertexAttribute("normal",c,mm),i.getVertexAttribute("normal",l,gm),h.normal=new R().addScaledVector(pm,u.x).addScaledVector(mm,u.y).addScaledVector(gm,u.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:c,c:l,normal:new R,materialIndex:0};Co.getNormal(Zc,$c,Qc,d.normal),h.face=d,h.barycoord=u}return h}var po=new it,xm=new it,vm=new it,ym=new it,mo=new it,al=new R,sd=new rn,_m=new Ie,rd=new Vi,_r=class extends ot{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=fd,this.bindMatrix=new Ie,this.bindMatrixInverse=new Ie,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Kt),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,al),this.boundingBox.expandByPoint(al)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new rn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,al),this.boundingSphere.expandByPoint(al)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),sd.copy(this.boundingSphere),sd.applyMatrix4(s),e.ray.intersectsSphere(sd)!==!1&&(_m.copy(s).invert(),rd.copy(e.ray).applyMatrix4(_m),!(this.boundingBox!==null&&rd.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,rd)))}getVertexAttribute(e,t,n){return super.getVertexAttribute(e,t,n),e==="position"?this.applyBoneTransform(t,n):(e==="normal"||e==="tangent")&&(mo.set(n.x,n.y,n.z,0),this.applyBoneTransform(t,mo),n.x=mo.x,n.y=mo.y,n.z=mo.z),n}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new it,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===fd?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===_g?this.bindMatrixInverse.copy(this.bindMatrix).invert():Ve("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;xm.fromBufferAttribute(s.attributes.skinIndex,e),vm.fromBufferAttribute(s.attributes.skinWeight,e),t.isVector4?(po.copy(t),t.set(0,0,0,0)):(po.set(t.x,t.y,t.z,1),t.set(0,0,0)),po.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let a=vm.getComponent(r);if(a!==0){let o=xm.getComponent(r);ym.copy(po).applyMatrix4(n.boneInverses[o]).applyMatrix4(n.bones[o].matrixWorld),t.addScaledVector(ym,a)}}return t.isVector4&&(t.w=po.w),t.applyMatrix4(this.bindMatrixInverse)}},bs=class extends Ct{constructor(){super(),this.isBone=!0,this.type="Bone"}},va=class extends Zt{constructor(e=null,t=1,n=1,s,r,a,o,c,l=Ut,h=Ut,u,d){super(null,a,o,c,l,h,s,r,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Mm=new Ie,jx=new Ie,Mr=class i{constructor(e=[],t=[]){this.uuid=Li(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){Ve("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new Ie)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new Ie;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,a=e.length;r<a;r++){let o=e[r]?e[r].matrixWorld:jx;Mm.multiplyMatrices(o,t[r]),Mm.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new va(t,e,e,mi,Kn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],a=t[r];a===void 0&&(Ve("Skeleton: No bone found with UUID:",r),a=new bs),this.bones.push(a),this.boneInverses.push(new Ie().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let a=t[s];e.bones.push(a.uuid);let o=n[s];e.boneInverses.push(o.toArray())}return e}},xs=class extends Nt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},ia=new Ie,Sm=new Ie,ol=[],wm=new Kt,qx=new Ie,go=new ot,bo=new rn,Sr=class extends ot{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new xs(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,qx)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Kt),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ia),wm.copy(e.boundingBox).applyMatrix4(ia),this.boundingBox.union(wm)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new rn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ia),bo.copy(e.boundingSphere).applyMatrix4(ia),this.boundingSphere.union(bo)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(go.geometry=this.geometry,go.material=this.material,go.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),bo.copy(this.boundingSphere),bo.applyMatrix4(n),e.ray.intersectsSphere(bo)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,ia),Sm.multiplyMatrices(n,ia),go.matrixWorld=Sm,go.raycast(e,ol);for(let a=0,o=ol.length;a<o;a++){let c=ol[a];c.instanceId=r,c.object=this,t.push(c)}ol.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new xs(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new va(new Float32Array(s*this.count),s,this.count,$l,Kn));let r=this.morphTexture.source.data.data,a=0;for(let l=0;l<n.length;l++)a+=n[l];let o=this.geometry.morphTargetsRelative?1:1-a,c=s*e;return r[c]=o,r.set(n,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},br=new rn,Xx=new ne(.5,.5),cl=new R,qs=class{constructor(e=new un,t=new un,n=new un,s=new un,r=new un,a=new un){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=li,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],c=r[2],l=r[3],h=r[4],u=r[5],d=r[6],f=r[7],p=r[8],b=r[9],m=r[10],g=r[11],v=r[12],M=r[13],_=r[14],S=r[15];if(s[0].setComponents(l-a,f-h,g-p,S-v).normalize(),s[1].setComponents(l+a,f+h,g+p,S+v).normalize(),s[2].setComponents(l+o,f+u,g+b,S+M).normalize(),s[3].setComponents(l-o,f-u,g-b,S-M).normalize(),n)s[4].setComponents(c,d,m,_).normalize(),s[5].setComponents(l-c,f-d,g-m,S-_).normalize();else if(s[4].setComponents(l-c,f-d,g-m,S-_).normalize(),t===li)s[5].setComponents(l+c,f+d,g+m,S+_).normalize();else if(t===da)s[5].setComponents(c,d,m,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),br.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),br.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(br)}intersectsSprite(e){br.center.set(0,0,0);let t=Xx.distanceTo(e.center);return br.radius=.7071067811865476+t,br.applyMatrix4(e.matrixWorld),this.intersectsSphere(br)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(cl.x=s.normal.x>0?e.max.x:e.min.x,cl.y=s.normal.y>0?e.max.y:e.min.y,cl.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(cl)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Em=new Ie,Il=class i{constructor(){this.coordinateSystem=li,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];Em.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new qs),n[s].setFromProjectionMatrix(Em,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new qs),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var di=class extends pn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ae(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Ll=new R,Dl=new R,Tm=new Ie,xo=new Vi,ll=new rn,ad=new R,Am=new R,vs=class extends Ct{constructor(e=new pt,t=new di){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)Ll.fromBufferAttribute(t,s-1),Dl.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=Ll.distanceTo(Dl);e.setAttribute("lineDistance",new Ue(n,1))}else Ve("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ll.copy(n.boundingSphere),ll.applyMatrix4(s),ll.radius+=r,e.ray.intersectsSphere(ll)===!1)return;Tm.copy(s).invert(),xo.copy(e.ray).applyMatrix4(Tm);let o=r/s.getMaxScaleOnAxis(),c=o*o,l=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){let f=Math.max(0,a.start),p=Math.min(h.count,a.start+a.count);for(let b=f,m=p-1;b<m;b+=l){let g=h.getX(b),v=h.getX(b+1),M=hl(this,e,xo,c,g,v,b);M&&t.push(M)}if(this.isLineLoop){let b=h.getX(p-1),m=h.getX(f),g=hl(this,e,xo,c,b,m,p-1);g&&t.push(g)}}else{let f=Math.max(0,a.start),p=Math.min(d.count,a.start+a.count);for(let b=f,m=p-1;b<m;b+=l){let g=hl(this,e,xo,c,b,b+1,b);g&&t.push(g)}if(this.isLineLoop){let b=hl(this,e,xo,c,p-1,f,p-1);b&&t.push(b)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function hl(i,e,t,n,s,r,a){let o=i.geometry.attributes.position;if(Ll.fromBufferAttribute(o,s),Dl.fromBufferAttribute(o,r),t.distanceSqToSegment(Ll,Dl,ad,Am)>n)return;ad.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(ad);if(!(l<e.near||l>e.far))return{distance:l,point:Am.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}var Rm=new R,Cm=new R,Xs=class extends vs{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)Rm.fromBufferAttribute(t,s),Cm.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Rm.distanceTo(Cm);e.setAttribute("lineDistance",new Ue(n,1))}else Ve("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Po=class extends vs{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Ai=class extends pn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ae(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Pm=new Ie,xd=new Vi,ul=new rn,dl=new R,ys=class extends Ct{constructor(e=new pt,t=new Ai){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ul.copy(n.boundingSphere),ul.applyMatrix4(s),ul.radius+=r,e.ray.intersectsSphere(ul)===!1)return;Pm.copy(s).invert(),xd.copy(e.ray).applyMatrix4(Pm);let o=r/s.getMaxScaleOnAxis(),c=o*o,l=n.index,u=n.attributes.position;if(l!==null){let d=Math.max(0,a.start),f=Math.min(l.count,a.start+a.count);for(let p=d,b=f;p<b;p++){let m=l.getX(p);dl.fromBufferAttribute(u,m),Im(dl,m,c,s,e,t,this)}}else{let d=Math.max(0,a.start),f=Math.min(u.count,a.start+a.count);for(let p=d,b=f;p<b;p++)dl.fromBufferAttribute(u,p),Im(dl,p,c,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Im(i,e,t,n,s,r,a){let o=xd.distanceSqToPoint(i);if(o<t){let c=new R;xd.closestPointToPoint(i,c),c.applyMatrix4(n);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var Io=class extends Zt{constructor(e=[],t=Rs,n,s,r,a,o,c,l,h){super(e,t,n,s,r,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Lo=class extends Zt{constructor(e,t,n,s,r,a,o,c,l){super(e,t,n,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var _s=class extends Zt{constructor(e,t,n=Pi,s,r,a,o=Ut,c=Ut,l,h=Hi,u=1){if(h!==Hi&&h!==$i)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:u};super(d,s,r,a,o,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new ma(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Do=class extends _s{constructor(e,t=Pi,n=Rs,s,r,a=Ut,o=Ut,c,l=Hi){let h={width:e,height:e,depth:1},u=[h,h,h,h,h,h];super(e,e,t,n,s,r,a,o,c,l),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},No=class extends Zt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Yt=class i extends pt{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],h=[],u=[],d=0,f=0;p("z","y","x",-1,-1,n,t,e,a,r,0),p("z","y","x",1,-1,n,t,-e,a,r,1),p("x","z","y",1,1,e,n,t,s,a,2),p("x","z","y",1,-1,e,n,-t,s,a,3),p("x","y","z",1,-1,e,t,n,s,r,4),p("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new Ue(l,3)),this.setAttribute("normal",new Ue(h,3)),this.setAttribute("uv",new Ue(u,2));function p(b,m,g,v,M,_,S,y,x,w,I){let A=_/x,C=S/w,N=_/2,L=S/2,z=y/2,G=x+1,O=w+1,k=0,K=0,V=new R;for(let $=0;$<O;$++){let fe=$*C-L;for(let ge=0;ge<G;ge++){let Le=ge*A-N;V[b]=Le*v,V[m]=fe*M,V[g]=z,l.push(V.x,V.y,V.z),V[b]=0,V[m]=0,V[g]=y>0?1:-1,h.push(V.x,V.y,V.z),u.push(ge/x),u.push(1-$/w),k+=1}}for(let $=0;$<w;$++)for(let fe=0;fe<x;fe++){let ge=d+fe+G*$,Le=d+fe+G*($+1),J=d+(fe+1)+G*($+1),de=d+(fe+1)+G*$;c.push(ge,Le,de),c.push(Le,J,de),K+=6}o.addGroup(f,K,I),f+=K,d+=k}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Fo=class i extends pt{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],a=[],o=[],c=[],l=new R,h=new ne;a.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let u=0,d=3;u<=t;u++,d+=3){let f=n+u/t*s;l.x=e*Math.cos(f),l.y=e*Math.sin(f),a.push(l.x,l.y,l.z),o.push(0,0,1),h.x=(a[d]/e+1)/2,h.y=(a[d+1]/e+1)/2,c.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Ue(a,3)),this.setAttribute("normal",new Ue(o,3)),this.setAttribute("uv",new Ue(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Wi=class i extends pt{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],f=[],p=0,b=[],m=n/2,g=0;v(),a===!1&&(e>0&&M(!0),t>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new Ue(u,3)),this.setAttribute("normal",new Ue(d,3)),this.setAttribute("uv",new Ue(f,2));function v(){let _=new R,S=new R,y=0,x=(t-e)/n;for(let w=0;w<=r;w++){let I=[],A=w/r,C=A*(t-e)+e;for(let N=0;N<=s;N++){let L=N/s,z=L*c+o,G=Math.sin(z),O=Math.cos(z);S.x=C*G,S.y=-A*n+m,S.z=C*O,u.push(S.x,S.y,S.z),_.set(G,x,O).normalize(),d.push(_.x,_.y,_.z),f.push(L,1-A),I.push(p++)}b.push(I)}for(let w=0;w<s;w++)for(let I=0;I<r;I++){let A=b[I][w],C=b[I+1][w],N=b[I+1][w+1],L=b[I][w+1];(e>0||I!==0)&&(h.push(A,C,L),y+=3),(t>0||I!==r-1)&&(h.push(C,N,L),y+=3)}l.addGroup(g,y,0),g+=y}function M(_){let S=p,y=new ne,x=new R,w=0,I=_===!0?e:t,A=_===!0?1:-1;for(let N=1;N<=s;N++)u.push(0,m*A,0),d.push(0,A,0),f.push(.5,.5),p++;let C=p;for(let N=0;N<=s;N++){let z=N/s*c+o,G=Math.cos(z),O=Math.sin(z);x.x=I*O,x.y=m*A,x.z=I*G,u.push(x.x,x.y,x.z),d.push(0,A,0),y.x=G*.5+.5,y.y=O*.5*A+.5,f.push(y.x,y.y),p++}for(let N=0;N<s;N++){let L=S+N,z=C+N;_===!0?h.push(z,z+1,L):h.push(z+1,z,L),w+=3}l.addGroup(g,w,_===!0?1:2),g+=w}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var jn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Ve("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,c=r-1,l;for(;o<=c;)if(s=Math.floor(o+(c-o)/2),l=n[s]-a,l<0)o=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===a)return s/(r-1);let h=n[s],d=n[s+1]-h,f=(a-h)/d;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),c=t||(a.isVector2?new ne:new R);return c.copy(o).sub(a).normalize(),c}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new R,s=[],r=[],a=[],o=new R,c=new Ie;for(let f=0;f<=e;f++){let p=f/e;s[f]=this.getTangentAt(p,new R)}r[0]=new R,a[0]=new R;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),d<=l&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();let p=Math.acos(Ze(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(c.makeRotationAxis(o,p))}a[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos(Ze(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(f=-f);for(let p=1;p<=e;p++)r[p].applyMatrix4(c.makeRotationAxis(s[p],f*p)),a[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},ya=class extends jn{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(e,t=new ne){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=c-this.aX,f=l-this.aY;c=d*h-f*u+this.aX,l=d*u+f*h+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Nl=class extends ya{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function sf(){let i=0,e=0,t=0,n=0;function s(r,a,o,c){i=r,e=o,t=-3*r+3*a-2*o-c,n=2*r-2*a+o+c}return{initCatmullRom:function(r,a,o,c,l){s(a,o,l*(o-r),l*(c-a))},initNonuniformCatmullRom:function(r,a,o,c,l,h,u){let d=(a-r)/l-(o-r)/(l+h)+(o-a)/h,f=(o-a)/h-(c-a)/(h+u)+(c-o)/u;d*=h,f*=h,s(a,o,d,f)},calc:function(r){let a=r*r,o=a*r;return i+e*r+t*a+n*o}}}var Lm=new R,Dm=new R,od=new sf,cd=new sf,ld=new sf,_a=class extends jn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new R){let n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:c===0&&o===r-1&&(o=r-2,c=1);let l,h;this.closed||o>0?l=s[(o-1)%r]:(Dm.subVectors(s[0],s[1]).add(s[0]),l=Dm);let u=s[o%r],d=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(Lm.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Lm),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,p=Math.pow(l.distanceToSquared(u),f),b=Math.pow(u.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(h),f);b<1e-4&&(b=1),p<1e-4&&(p=b),m<1e-4&&(m=b),od.initNonuniformCatmullRom(l.x,u.x,d.x,h.x,p,b,m),cd.initNonuniformCatmullRom(l.y,u.y,d.y,h.y,p,b,m),ld.initNonuniformCatmullRom(l.z,u.z,d.z,h.z,p,b,m)}else this.curveType==="catmullrom"&&(od.initCatmullRom(l.x,u.x,d.x,h.x,this.tension),cd.initCatmullRom(l.y,u.y,d.y,h.y,this.tension),ld.initCatmullRom(l.z,u.z,d.z,h.z,this.tension));return n.set(od.calc(c),cd.calc(c),ld.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new R().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Nm(i,e,t,n,s){let r=(n-e)*.5,a=(s-t)*.5,o=i*i,c=i*o;return(2*t-2*n+r+a)*c+(-3*t+3*n-2*r-a)*o+r*i+t}function Kx(i,e){let t=1-i;return t*t*e}function Yx(i,e){return 2*(1-i)*i*e}function Jx(i,e){return i*i*e}function So(i,e,t,n){return Kx(i,e)+Yx(i,t)+Jx(i,n)}function Zx(i,e){let t=1-i;return t*t*t*e}function $x(i,e){let t=1-i;return 3*t*t*i*e}function Qx(i,e){return 3*(1-i)*i*i*e}function ev(i,e){return i*i*i*e}function wo(i,e,t,n,s){return Zx(i,e)+$x(i,t)+Qx(i,n)+ev(i,s)}var Uo=class extends jn{constructor(e=new ne,t=new ne,n=new ne,s=new ne){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new ne){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(wo(e,s.x,r.x,a.x,o.x),wo(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Fl=class extends jn{constructor(e=new R,t=new R,n=new R,s=new R){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new R){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(wo(e,s.x,r.x,a.x,o.x),wo(e,s.y,r.y,a.y,o.y),wo(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Oo=class extends jn{constructor(e=new ne,t=new ne){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ne){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ne){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ma=class extends jn{constructor(e=new R,t=new R){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new R){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new R){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Bo=class extends jn{constructor(e=new ne,t=new ne,n=new ne){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new ne){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(So(e,s.x,r.x,a.x),So(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ko=class extends jn{constructor(e=new R,t=new R,n=new R){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new R){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(So(e,s.x,r.x,a.x),So(e,s.y,r.y,a.y),So(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},wr=class extends jn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ne){let n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,c=s[a===0?a:a-1],l=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return n.set(Nm(o,c.x,l.x,h.x,u.x),Nm(o,c.y,l.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new ne().fromArray(s))}return this}},Ul=Object.freeze({__proto__:null,ArcCurve:Nl,CatmullRomCurve3:_a,CubicBezierCurve:Uo,CubicBezierCurve3:Fl,EllipseCurve:ya,LineCurve:Oo,LineCurve3:Ma,QuadraticBezierCurve:Bo,QuadraticBezierCurve3:ko,SplineCurve:wr}),Sa=class extends jn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ul[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],c=o.getLength(),l=c===0?0:1-a/c;return o.getPointAt(l,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,c=a.getPoints(o);for(let l=0;l<c.length;l++){let h=c[l];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new Ul[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Ms=class extends Sa{constructor(e){super(),this.type="Path",this.currentPoint=new ne,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Oo(this.currentPoint.clone(),new ne(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new Bo(this.currentPoint.clone(),new ne(e,t),new ne(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,a){let o=new Uo(this.currentPoint.clone(),new ne(e,t),new ne(n,s),new ne(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new wr(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,a){let o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+o,t+c,n,s,r,a),this}absarc(e,t,n,s,r,a){return this.absellipse(e,t,n,n,s,r,a),this}ellipse(e,t,n,s,r,a,o,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+l,t+h,n,s,r,a,o,c),this}absellipse(e,t,n,s,r,a,o,c){let l=new ya(e,t,n,s,r,a,o,c);if(this.curves.length>0){let u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},$n=class extends Ms{constructor(e){super(e),this.uuid=Li(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new Ms().fromJSON(s))}return this}};function tv(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=Ug(i,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,c,l;if(n&&(r=av(i,e,r,t)),i.length>80*t){o=i[0],c=i[1];let h=o,u=c;for(let d=t;d<s;d+=t){let f=i[d],p=i[d+1];f<o&&(o=f),p<c&&(c=p),f>h&&(h=f),p>u&&(u=p)}l=Math.max(h-o,u-c),l=l!==0?32767/l:0}return zo(r,a,t,o,c,l,0),a}function Ug(i,e,t,n,s){let r;if(s===bv(i,e,t,n)>0)for(let a=e;a<t;a+=n)r=Fm(a/n|0,i[a],i[a+1],r);else for(let a=t-n;a>=e;a-=n)r=Fm(a/n|0,i[a],i[a+1],r);return r&&wa(r,r.next)&&(Ho(r),r=r.next),r}function Er(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(wa(t,t.next)||Ht(t.prev,t,t.next)===0)){if(Ho(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function zo(i,e,t,n,s,r,a){if(!i)return;!a&&r&&uv(i,n,s,r);let o=i;for(;i.prev!==i.next;){let c=i.prev,l=i.next;if(r?iv(i,n,s,r):nv(i)){e.push(c.i,i.i,l.i),Ho(i),i=l.next,o=l.next;continue}if(i=l,i===o){a?a===1?(i=sv(Er(i),e),zo(i,e,t,n,s,r,2)):a===2&&rv(i,e,t,n,s,r):zo(Er(i),e,t,n,s,r,1);break}}}function nv(i){let e=i.prev,t=i,n=i.next;if(Ht(e,t,n)>=0)return!1;let s=e.x,r=t.x,a=n.x,o=e.y,c=t.y,l=n.y,h=Math.min(s,r,a),u=Math.min(o,c,l),d=Math.max(s,r,a),f=Math.max(o,c,l),p=n.next;for(;p!==e;){if(p.x>=h&&p.x<=d&&p.y>=u&&p.y<=f&&vo(s,o,r,c,a,l,p.x,p.y)&&Ht(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function iv(i,e,t,n){let s=i.prev,r=i,a=i.next;if(Ht(s,r,a)>=0)return!1;let o=s.x,c=r.x,l=a.x,h=s.y,u=r.y,d=a.y,f=Math.min(o,c,l),p=Math.min(h,u,d),b=Math.max(o,c,l),m=Math.max(h,u,d),g=vd(f,p,e,t,n),v=vd(b,m,e,t,n),M=i.prevZ,_=i.nextZ;for(;M&&M.z>=g&&_&&_.z<=v;){if(M.x>=f&&M.x<=b&&M.y>=p&&M.y<=m&&M!==s&&M!==a&&vo(o,h,c,u,l,d,M.x,M.y)&&Ht(M.prev,M,M.next)>=0||(M=M.prevZ,_.x>=f&&_.x<=b&&_.y>=p&&_.y<=m&&_!==s&&_!==a&&vo(o,h,c,u,l,d,_.x,_.y)&&Ht(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;M&&M.z>=g;){if(M.x>=f&&M.x<=b&&M.y>=p&&M.y<=m&&M!==s&&M!==a&&vo(o,h,c,u,l,d,M.x,M.y)&&Ht(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;_&&_.z<=v;){if(_.x>=f&&_.x<=b&&_.y>=p&&_.y<=m&&_!==s&&_!==a&&vo(o,h,c,u,l,d,_.x,_.y)&&Ht(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function sv(i,e){let t=i;do{let n=t.prev,s=t.next.next;!wa(n,s)&&Bg(n,t,t.next,s)&&Go(n,s)&&Go(s,n)&&(e.push(n.i,t.i,s.i),Ho(t),Ho(t.next),t=i=s),t=t.next}while(t!==i);return Er(t)}function rv(i,e,t,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&pv(a,o)){let c=kg(a,o);a=Er(a,a.next),c=Er(c,c.next),zo(a,e,t,n,s,r,0),zo(c,e,t,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function av(i,e,t,n){let s=[];for(let r=0,a=e.length;r<a;r++){let o=e[r]*n,c=r<a-1?e[r+1]*n:i.length,l=Ug(i,o,c,n,!1);l===l.next&&(l.steiner=!0),s.push(fv(l))}s.sort(ov);for(let r=0;r<s.length;r++)t=cv(s[r],t);return t}function ov(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function cv(i,e){let t=lv(i,e);if(!t)return e;let n=kg(t,i);return Er(n,n.next),Er(t,t.next)}function lv(i,e){let t=e,n=i.x,s=i.y,r=-1/0,a;if(wa(i,t))return t;do{if(wa(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let u=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=n&&u>r&&(r=u,a=t.x<t.next.x?t:t.next,u===n))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,c=a.x,l=a.y,h=1/0;t=a;do{if(n>=t.x&&t.x>=c&&n!==t.x&&Og(s<l?n:r,s,c,l,s<l?r:n,s,t.x,t.y)){let u=Math.abs(s-t.y)/(n-t.x);Go(t,i)&&(u<h||u===h&&(t.x>a.x||t.x===a.x&&hv(a,t)))&&(a=t,h=u)}t=t.next}while(t!==o);return a}function hv(i,e){return Ht(i.prev,i,e.prev)<0&&Ht(e.next,i,i.next)<0}function uv(i,e,t,n){let s=i;do s.z===0&&(s.z=vd(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,dv(s)}function dv(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let a=n,o=0;for(let l=0;l<t&&(o++,a=a.nextZ,!!a);l++);let c=t;for(;o>0||c>0&&a;)o!==0&&(c===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,t*=2}while(e>1);return i}function vd(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function fv(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Og(i,e,t,n,s,r,a,o){return(s-a)*(e-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(n-o)}function vo(i,e,t,n,s,r,a,o){return!(i===a&&e===o)&&Og(i,e,t,n,s,r,a,o)}function pv(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!mv(i,e)&&(Go(i,e)&&Go(e,i)&&gv(i,e)&&(Ht(i.prev,i,e.prev)||Ht(i,e.prev,e))||wa(i,e)&&Ht(i.prev,i,i.next)>0&&Ht(e.prev,e,e.next)>0)}function Ht(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function wa(i,e){return i.x===e.x&&i.y===e.y}function Bg(i,e,t,n){let s=pl(Ht(i,e,t)),r=pl(Ht(i,e,n)),a=pl(Ht(t,n,i)),o=pl(Ht(t,n,e));return!!(s!==r&&a!==o||s===0&&fl(i,t,e)||r===0&&fl(i,n,e)||a===0&&fl(t,i,n)||o===0&&fl(t,e,n))}function fl(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function pl(i){return i>0?1:i<0?-1:0}function mv(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Bg(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Go(i,e){return Ht(i.prev,i,i.next)<0?Ht(i,e,i.next)>=0&&Ht(i,i.prev,e)>=0:Ht(i,e,i.prev)<0||Ht(i,i.next,e)<0}function gv(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function kg(i,e){let t=yd(i.i,i.x,i.y),n=yd(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Fm(i,e,t,n){let s=yd(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Ho(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function yd(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function bv(i,e,t,n){let s=0;for(let r=e,a=t-n;r<t;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var _d=class{static triangulate(e,t,n=2){return tv(e,t,n)}},Zn=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];Um(e),Om(n,e);let a=e.length;t.forEach(Um);for(let c=0;c<t.length;c++)s.push(a),a+=t[c].length,Om(n,t[c]);let o=_d.triangulate(n,s);for(let c=0;c<o.length;c+=3)r.push(o.slice(c,c+3));return r}};function Um(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Om(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var Ss=class i extends pt{constructor(e=new $n([new ne(.5,.5),new ne(-.5,.5),new ne(-.5,-.5),new ne(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let o=0,c=e.length;o<c;o++){let l=e[o];a(l)}this.setAttribute("position",new Ue(s,3)),this.setAttribute("uv",new Ue(r,2)),this.computeVertexNormals();function a(o){let c=[],l=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,p=t.bevelSize!==void 0?t.bevelSize:f-.1,b=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,g=t.extrudePath,v=t.UVGenerator!==void 0?t.UVGenerator:xv,M,_=!1,S,y,x,w;if(g){M=g.getSpacedPoints(h),_=!0,d=!1;let q=g.isCatmullRomCurve3?g.closed:!1;S=g.computeFrenetFrames(h,q),y=new R,x=new R,w=new R}d||(m=0,f=0,p=0,b=0);let I=o.extractPoints(l),A=I.shape,C=I.holes;!Zn.isClockWise(A)&&(A=A.reverse());for(let q=0,ae=C.length;q<ae;q++){let ce=C[q];Zn.isClockWise(ce)&&(C[q]=ce.reverse())}function L(q){let ce=10000000000000001e-36,Ee=q[0];for(let pe=1;pe<=q.length;pe++){let je=pe%q.length,De=q[je],$e=De.x-Ee.x,st=De.y-Ee.y,bt=$e*$e+st*st,F=Math.max(Math.abs(De.x),Math.abs(De.y),Math.abs(Ee.x),Math.abs(Ee.y)),Ot=ce*F*F;if(bt<=Ot){q.splice(je,1),pe--;continue}Ee=De}}L(A),C.forEach(L);let z=C.length,G=A;for(let q=0;q<z;q++){let ae=C[q];A=A.concat(ae)}function O(q,ae,ce){return ae||Ke("ExtrudeGeometry: vec does not exist"),q.clone().addScaledVector(ae,ce)}let k=A.length;function K(q,ae,ce){let Ee,pe,je,De=q.x-ae.x,$e=q.y-ae.y,st=ce.x-q.x,bt=ce.y-q.y,F=De*De+$e*$e,Ot=De*bt-$e*st;if(Math.abs(Ot)>Number.EPSILON){let at=Math.sqrt(F),Lt=Math.sqrt(st*st+bt*bt),xe=ae.x-$e/at,jt=ae.y+De/at,Xe=ce.x-bt/Lt,nt=ce.y+st/Lt,P=((Xe-xe)*bt-(nt-jt)*st)/(De*bt-$e*st);Ee=xe+De*P-q.x,pe=jt+$e*P-q.y;let E=Ee*Ee+pe*pe;if(E<=2)return new ne(Ee,pe);je=Math.sqrt(E/2)}else{let at=!1;De>Number.EPSILON?st>Number.EPSILON&&(at=!0):De<-Number.EPSILON?st<-Number.EPSILON&&(at=!0):Math.sign($e)===Math.sign(bt)&&(at=!0),at?(Ee=-$e,pe=De,je=Math.sqrt(F)):(Ee=De,pe=$e,je=Math.sqrt(F/2))}return new ne(Ee/je,pe/je)}let V=[];for(let q=0,ae=G.length,ce=ae-1,Ee=q+1;q<ae;q++,ce++,Ee++)ce===ae&&(ce=0),Ee===ae&&(Ee=0),V[q]=K(G[q],G[ce],G[Ee]);let $=[],fe,ge=V.concat();for(let q=0,ae=z;q<ae;q++){let ce=C[q];fe=[];for(let Ee=0,pe=ce.length,je=pe-1,De=Ee+1;Ee<pe;Ee++,je++,De++)je===pe&&(je=0),De===pe&&(De=0),fe[Ee]=K(ce[Ee],ce[je],ce[De]);$.push(fe),ge=ge.concat(fe)}let Le;if(m===0)Le=Zn.triangulateShape(G,C);else{let q=[],ae=[];for(let ce=0;ce<m;ce++){let Ee=ce/m,pe=f*Math.cos(Ee*Math.PI/2),je=p*Math.sin(Ee*Math.PI/2)+b;for(let De=0,$e=G.length;De<$e;De++){let st=O(G[De],V[De],je);oe(st.x,st.y,-pe),Ee===0&&q.push(st)}for(let De=0,$e=z;De<$e;De++){let st=C[De];fe=$[De];let bt=[];for(let F=0,Ot=st.length;F<Ot;F++){let at=O(st[F],fe[F],je);oe(at.x,at.y,-pe),Ee===0&&bt.push(at)}Ee===0&&ae.push(bt)}}Le=Zn.triangulateShape(q,ae)}let J=Le.length,de=p+b;for(let q=0;q<k;q++){let ae=d?O(A[q],ge[q],de):A[q];_?(x.copy(S.normals[0]).multiplyScalar(ae.x),y.copy(S.binormals[0]).multiplyScalar(ae.y),w.copy(M[0]).add(x).add(y),oe(w.x,w.y,w.z)):oe(ae.x,ae.y,0)}for(let q=1;q<=h;q++)for(let ae=0;ae<k;ae++){let ce=d?O(A[ae],ge[ae],de):A[ae];_?(x.copy(S.normals[q]).multiplyScalar(ce.x),y.copy(S.binormals[q]).multiplyScalar(ce.y),w.copy(M[q]).add(x).add(y),oe(w.x,w.y,w.z)):oe(ce.x,ce.y,u/h*q)}for(let q=m-1;q>=0;q--){let ae=q/m,ce=f*Math.cos(ae*Math.PI/2),Ee=p*Math.sin(ae*Math.PI/2)+b;for(let pe=0,je=G.length;pe<je;pe++){let De=O(G[pe],V[pe],Ee);oe(De.x,De.y,u+ce)}for(let pe=0,je=C.length;pe<je;pe++){let De=C[pe];fe=$[pe];for(let $e=0,st=De.length;$e<st;$e++){let bt=O(De[$e],fe[$e],Ee);_?oe(bt.x,bt.y+M[h-1].y,M[h-1].x+ce):oe(bt.x,bt.y,u+ce)}}}H(),se();function H(){let q=s.length/3;if(d){let ae=0,ce=k*ae;for(let Ee=0;Ee<J;Ee++){let pe=Le[Ee];We(pe[2]+ce,pe[1]+ce,pe[0]+ce)}ae=h+m*2,ce=k*ae;for(let Ee=0;Ee<J;Ee++){let pe=Le[Ee];We(pe[0]+ce,pe[1]+ce,pe[2]+ce)}}else{for(let ae=0;ae<J;ae++){let ce=Le[ae];We(ce[2],ce[1],ce[0])}for(let ae=0;ae<J;ae++){let ce=Le[ae];We(ce[0]+k*h,ce[1]+k*h,ce[2]+k*h)}}n.addGroup(q,s.length/3-q,0)}function se(){let q=s.length/3,ae=0;te(G,ae),ae+=G.length;for(let ce=0,Ee=C.length;ce<Ee;ce++){let pe=C[ce];te(pe,ae),ae+=pe.length}n.addGroup(q,s.length/3-q,1)}function te(q,ae){let ce=q.length;for(;--ce>=0;){let Ee=ce,pe=ce-1;pe<0&&(pe=q.length-1);for(let je=0,De=h+m*2;je<De;je++){let $e=k*je,st=k*(je+1),bt=ae+Ee+$e,F=ae+pe+$e,Ot=ae+pe+st,at=ae+Ee+st;ie(bt,F,Ot,at)}}}function oe(q,ae,ce){c.push(q),c.push(ae),c.push(ce)}function We(q,ae,ce){Ne(q),Ne(ae),Ne(ce);let Ee=s.length/3,pe=v.generateTopUV(n,s,Ee-3,Ee-2,Ee-1);me(pe[0]),me(pe[1]),me(pe[2])}function ie(q,ae,ce,Ee){Ne(q),Ne(ae),Ne(Ee),Ne(ae),Ne(ce),Ne(Ee);let pe=s.length/3,je=v.generateSideWallUV(n,s,pe-6,pe-3,pe-2,pe-1);me(je[0]),me(je[1]),me(je[3]),me(je[1]),me(je[2]),me(je[3])}function Ne(q){s.push(c[q*3+0]),s.push(c[q*3+1]),s.push(c[q*3+2])}function me(q){r.push(q.x),r.push(q.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return vv(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];n.push(o)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Ul[s.type]().fromJSON(s)),new i(n,e.options)}},xv={generateTopUV:function(i,e,t,n,s){let r=e[t*3],a=e[t*3+1],o=e[n*3],c=e[n*3+1],l=e[s*3],h=e[s*3+1];return[new ne(r,a),new ne(o,c),new ne(l,h)]},generateSideWallUV:function(i,e,t,n,s,r){let a=e[t*3],o=e[t*3+1],c=e[t*3+2],l=e[n*3],h=e[n*3+1],u=e[n*3+2],d=e[s*3],f=e[s*3+1],p=e[s*3+2],b=e[r*3],m=e[r*3+1],g=e[r*3+2];return Math.abs(o-h)<Math.abs(a-l)?[new ne(a,1-c),new ne(l,1-u),new ne(d,1-p),new ne(b,1-g)]:[new ne(o,1-c),new ne(h,1-u),new ne(f,1-p),new ne(m,1-g)]}};function vv(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Vo=class i extends pt{constructor(e=[new ne(0,-.5),new ne(.5,0),new ne(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=Ze(s,0,Math.PI*2);let r=[],a=[],o=[],c=[],l=[],h=1/t,u=new R,d=new ne,f=new R,p=new R,b=new R,m=0,g=0;for(let v=0;v<=e.length-1;v++)switch(v){case 0:m=e[v+1].x-e[v].x,g=e[v+1].y-e[v].y,f.x=g*1,f.y=-m,f.z=g*0,b.copy(f),f.normalize(),c.push(f.x,f.y,f.z);break;case e.length-1:b.normalize(),c.push(b.x,b.y,b.z);break;default:m=e[v+1].x-e[v].x,g=e[v+1].y-e[v].y,f.x=g*1,f.y=-m,f.z=g*0,p.copy(f),f.x+=b.x,f.y+=b.y,f.z+=b.z,f.normalize(),c.push(f.x,f.y,f.z),b.copy(p)}for(let v=0;v<=t;v++){let M=n+v*h*s,_=Math.sin(M),S=Math.cos(M);for(let y=0;y<=e.length-1;y++){u.x=e[y].x*_,u.y=e[y].y,u.z=e[y].x*S,a.push(u.x,u.y,u.z),d.x=v/t,d.y=y/(e.length-1),o.push(d.x,d.y);let x=c[3*y+0]*_,w=c[3*y+1],I=c[3*y+0]*S;l.push(x,w,I)}}for(let v=0;v<t;v++)for(let M=0;M<e.length-1;M++){let _=M+v*e.length,S=_,y=_+e.length,x=_+e.length+1,w=_+1;r.push(S,y,w),r.push(x,w,y)}this.setIndex(r),this.setAttribute("position",new Ue(a,3)),this.setAttribute("uv",new Ue(o,2)),this.setAttribute("normal",new Ue(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}};var oi=class i extends pt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),c=Math.floor(s),l=o+1,h=c+1,u=e/o,d=t/c,f=[],p=[],b=[],m=[];for(let g=0;g<h;g++){let v=g*d-a;for(let M=0;M<l;M++){let _=M*u-r;p.push(_,-v,0),b.push(0,0,1),m.push(M/o),m.push(1-g/c)}}for(let g=0;g<c;g++)for(let v=0;v<o;v++){let M=v+l*g,_=v+l*(g+1),S=v+1+l*(g+1),y=v+1+l*g;f.push(M,_,y),f.push(_,S,y)}this.setIndex(f),this.setAttribute("position",new Ue(p,3)),this.setAttribute("normal",new Ue(b,3)),this.setAttribute("uv",new Ue(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},Wo=class i extends pt{constructor(e=.5,t=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);let o=[],c=[],l=[],h=[],u=e,d=(t-e)/s,f=new R,p=new ne;for(let b=0;b<=s;b++){for(let m=0;m<=n;m++){let g=r+m/n*a;f.x=u*Math.cos(g),f.y=u*Math.sin(g),c.push(f.x,f.y,f.z),l.push(0,0,1),p.x=(f.x/t+1)/2,p.y=(f.y/t+1)/2,h.push(p.x,p.y)}u+=d}for(let b=0;b<s;b++){let m=b*(n+1);for(let g=0;g<n;g++){let v=g+m,M=v,_=v+n+1,S=v+n+2,y=v+1;o.push(M,_,y),o.push(_,S,y)}}this.setIndex(o),this.setAttribute("position",new Ue(c,3)),this.setAttribute("normal",new Ue(l,3)),this.setAttribute("uv",new Ue(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},Tr=class i extends pt{constructor(e=new $n([new ne(0,.5),new ne(-.5,-.5),new ne(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],s=[],r=[],a=[],o=0,c=0;if(Array.isArray(e)===!1)l(e);else for(let h=0;h<e.length;h++)l(e[h]),this.addGroup(o,c,h),o+=c,c=0;this.setIndex(n),this.setAttribute("position",new Ue(s,3)),this.setAttribute("normal",new Ue(r,3)),this.setAttribute("uv",new Ue(a,2));function l(h){let u=s.length/3,d=h.extractPoints(t),f=d.shape,p=d.holes;Zn.isClockWise(f)===!1&&(f=f.reverse());for(let m=0,g=p.length;m<g;m++){let v=p[m];Zn.isClockWise(v)===!0&&(p[m]=v.reverse())}let b=Zn.triangulateShape(f,p);for(let m=0,g=p.length;m<g;m++){let v=p[m];f=f.concat(v)}for(let m=0,g=f.length;m<g;m++){let v=f[m];s.push(v.x,v.y,0),r.push(0,0,1),a.push(v.x,v.y)}for(let m=0,g=b.length;m<g;m++){let v=b[m],M=v[0]+u,_=v[1]+u,S=v[2]+u;n.push(M,_,S),c+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return yv(t,e)}static fromJSON(e,t){let n=[];for(let s=0,r=e.shapes.length;s<r;s++){let a=t[e.shapes[s]];n.push(a)}return new i(n,e.curveSegments)}};function yv(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){let s=i[t];e.shapes.push(s.uuid)}else e.shapes.push(i.uuid);return e}var ws=class i extends pt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(a+o,Math.PI),l=0,h=[],u=new R,d=new R,f=[],p=[],b=[],m=[];for(let g=0;g<=n;g++){let v=[],M=g/n,_=a+M*o,S=e*Math.cos(_),y=Math.sqrt(e*e-S*S),x=0;g===0&&a===0?x=.5/t:g===n&&c===Math.PI&&(x=-.5/t);for(let w=0;w<=t;w++){let I=w/t,A=s+I*r;u.x=-y*Math.cos(A),u.y=S,u.z=y*Math.sin(A),p.push(u.x,u.y,u.z),d.copy(u).normalize(),b.push(d.x,d.y,d.z),m.push(I+x,1-M),v.push(l++)}h.push(v)}for(let g=0;g<n;g++)for(let v=0;v<t;v++){let M=h[g][v+1],_=h[g][v],S=h[g+1][v],y=h[g+1][v+1];(g!==0||a>0)&&f.push(M,_,y),(g!==n-1||c<Math.PI)&&f.push(_,S,y)}this.setIndex(f),this.setAttribute("position",new Ue(p,3)),this.setAttribute("normal",new Ue(b,3)),this.setAttribute("uv",new Ue(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Ks=class i extends pt{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let c=[],l=[],h=[],u=[],d=new R,f=new R,p=new R;for(let b=0;b<=n;b++){let m=a+b/n*o;for(let g=0;g<=s;g++){let v=g/s*r;f.x=(e+t*Math.cos(m))*Math.cos(v),f.y=(e+t*Math.cos(m))*Math.sin(v),f.z=t*Math.sin(m),l.push(f.x,f.y,f.z),d.x=e*Math.cos(v),d.y=e*Math.sin(v),p.subVectors(f,d).normalize(),h.push(p.x,p.y,p.z),u.push(g/s),u.push(b/n)}}for(let b=1;b<=n;b++)for(let m=1;m<=s;m++){let g=(s+1)*b+m-1,v=(s+1)*(b-1)+m-1,M=(s+1)*(b-1)+m,_=(s+1)*b+m;c.push(g,v,_),c.push(v,M,_)}this.setIndex(c),this.setAttribute("position",new Ue(l,3)),this.setAttribute("normal",new Ue(h,3)),this.setAttribute("uv",new Ue(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};var jo=class i extends pt{constructor(e=new ko(new R(-1,-1,0),new R(-1,1,0),new R(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new R,c=new R,l=new ne,h=new R,u=[],d=[],f=[],p=[];b(),this.setIndex(p),this.setAttribute("position",new Ue(u,3)),this.setAttribute("normal",new Ue(d,3)),this.setAttribute("uv",new Ue(f,2));function b(){for(let M=0;M<t;M++)m(M);m(r===!1?t:0),v(),g()}function m(M){h=e.getPointAt(M/t,h);let _=a.normals[M],S=a.binormals[M];for(let y=0;y<=s;y++){let x=y/s*Math.PI*2,w=Math.sin(x),I=-Math.cos(x);c.x=I*_.x+w*S.x,c.y=I*_.y+w*S.y,c.z=I*_.z+w*S.z,c.normalize(),d.push(c.x,c.y,c.z),o.x=h.x+n*c.x,o.y=h.y+n*c.y,o.z=h.z+n*c.z,u.push(o.x,o.y,o.z)}}function g(){for(let M=1;M<=t;M++)for(let _=1;_<=s;_++){let S=(s+1)*(M-1)+(_-1),y=(s+1)*M+(_-1),x=(s+1)*M+_,w=(s+1)*(M-1)+_;p.push(S,y,w),p.push(y,x,w)}}function v(){for(let M=0;M<=t;M++)for(let _=0;_<=s;_++)l.x=M/t,l.y=_/s,f.push(l.x,l.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this.tangents=e.tangents,this.normals=e.normals,this.binormals=e.binormals,this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new Ul[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}},qo=class extends pt{constructor(e=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:e},e!==null){let t=[],n=new Set,s=new R,r=new R;if(e.index!==null){let a=e.attributes.position,o=e.index,c=e.groups;c.length===0&&(c=[{start:0,count:o.count,materialIndex:0}]);for(let l=0,h=c.length;l<h;++l){let u=c[l],d=u.start,f=u.count;for(let p=d,b=Math.min(o.count,d+f);p<b;p+=3)for(let m=0;m<3;m++){let g=o.getX(p+m),v=o.getX(p+(m+1)%3);s.fromBufferAttribute(a,g),r.fromBufferAttribute(a,v),Bm(s,r,n)===!0&&(t.push(s.x,s.y,s.z),t.push(r.x,r.y,r.z))}}}else{let a=e.attributes.position;for(let o=0,c=a.count/3;o<c;o++)for(let l=0;l<3;l++){let h=3*o+l,u=3*o+(l+1)%3;s.fromBufferAttribute(a,h),r.fromBufferAttribute(a,u),Bm(s,r,n)===!0&&(t.push(s.x,s.y,s.z),t.push(r.x,r.y,r.z))}}this.setAttribute("position",new Ue(t,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}};function Bm(i,e,t){let n=`${i.x},${i.y},${i.z}-${e.x},${e.y},${e.z}`,s=`${e.x},${e.y},${e.z}-${i.x},${i.y},${i.z}`;return t.has(n)===!0||t.has(s)===!0?!1:(t.add(n),t.add(s),!0)}function Ur(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(km(s))s.isRenderTargetTexture?(Ve("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(km(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function Un(i){let e={};for(let t=0;t<i.length;t++){let n=Ur(i[t]);for(let s in n)e[s]=n[s]}return e}function km(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function _v(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function rf(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ye.workingColorSpace}var pc={clone:Ur,merge:Un},Mv=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Sv=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,fi=class extends pn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Mv,this.fragmentShader=Sv,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ur(e.uniforms),this.uniformsGroups=_v(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new Ae().setHex(s.value);break;case"v2":this.uniforms[n].value=new ne().fromArray(s.value);break;case"v3":this.uniforms[n].value=new R().fromArray(s.value);break;case"v4":this.uniforms[n].value=new it().fromArray(s.value);break;case"m3":this.uniforms[n].value=new et().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Ie().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Ol=class extends fi{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Vt=class extends pn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ae(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ae(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Na,this.normalScale=new ne(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new fn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},En=class extends Vt{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ne(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Ae(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ae(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ae(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return Ze(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return hi('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){hi('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},ji=class extends pn{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new Ae(16777215),this.specular=new Ae(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ae(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Na,this.normalScale=new ne(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new fn,this.combine=nc,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var Ar=class extends pn{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ae(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ae(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Na,this.normalScale=new ne(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new fn,this.combine=nc,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Bl=class extends pn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Sg,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},kl=class extends pn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Vs(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function yo(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}function wv(i){function e(s,r){return i[s]-i[r]}let t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function zm(i,e,t){let n=i.length,s=new i.constructor(n);for(let r=0,a=0;a!==n;++r){let o=t[r]*e;for(let c=0;c!==e;++c)s[a++]=i[o+c]}return s}function Ev(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let a=r[n];if(a!==void 0)if(Array.isArray(a))do a=r[n],a!==void 0&&(e.push(r.time),t.push(...a)),r=i[s++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[n],a!==void 0&&(e.push(r.time),a.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do a=r[n],a!==void 0&&(e.push(r.time),t.push(a)),r=i[s++];while(r!==void 0)}var qi=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},zl=class extends qi{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:md,endingEnd:md}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case gd:r=e,o=2*t-n;break;case bd:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case gd:a=e,c=2*n-t;break;case bd:a=1,c=n+s[1]-s[0];break;default:a=e-1,c=t}let l=(n-t)*.5,h=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(s-t),b=p*p,m=b*p,g=-d*m+2*d*b-d*p,v=(1+d)*m+(-1.5-2*d)*b+(-.5+d)*p+1,M=(-1-f)*m+(1.5+f)*b+.5*p,_=f*m-f*b;for(let S=0;S!==o;++S)r[S]=g*a[h+S]+v*a[l+S]+M*a[c+S]+_*a[u+S];return r}},Gl=class extends qi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=(n-t)/(s-t),u=1-h;for(let d=0;d!==o;++d)r[d]=a[l+d]*u+a[c+d]*h;return r}},Hl=class extends qi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Vl=class extends qi{interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=this.inTangents,u=this.outTangents;if(!h||!u){let p=(n-t)/(s-t),b=1-p;for(let m=0;m!==o;++m)r[m]=a[l+m]*b+a[c+m]*p;return r}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let b=a[l+p],m=a[c+p],g=f*d+p*2,v=u[g],M=u[g+1],_=e*d+p*2,S=h[_],y=h[_+1],x=Av(n,t,v,S,s);r[p]=zg(x,b,M,y,m)}return r}};function zg(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function Tv(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function Av(i,e,t,n,s){let r=(i-e)/(s-e);for(let a=0;a<8;a++){let o=zg(r,e,t,n,s)-i;if(Math.abs(o)<1e-10)break;let c=Tv(r,e,t,n,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-o/c))}return r}var Qn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Vs(t,this.TimeBufferType),this.values=Vs(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Vs(e.times,Array),values:Vs(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),yo(e.settings)&&(n.settings={inTangents:Vs(e.settings.inTangents,Array),outTangents:Vs(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Hl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Gl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new zl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Vl(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case xr:t=this.InterpolantFactoryMethodDiscrete;break;case vr:t=this.InterpolantFactoryMethodLinear;break;case vl:t=this.InterpolantFactoryMethodSmooth;break;case pd:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Ve("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return xr;case this.InterpolantFactoryMethodLinear:return vr;case this.InterpolantFactoryMethodSmooth:return vl;case this.InterpolantFactoryMethodBezier:return pd}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;yo(this.settings)&&(Gm(this.settings.inTangents,e),Gm(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;yo(this.settings)&&(Hm(this.settings.inTangents,e),Hm(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Ke("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Ke("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){Ke("KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(a!==null&&a>c){Ke("KeyframeTrack: Out of order keys.",this,o,c,a),e=!1;break}a=c}if(s!==void 0&&ux(s))for(let o=0,c=s.length;o!==c;++o){let l=s[o];if(isNaN(l)){Ke("KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===vl,r=e.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=e[o],h=e[o+1];if(l!==h&&(o!==1||l!==e[0]))if(s)c=!0;else{let u=o*n,d=u-n,f=u+n;for(let p=0;p!==n;++p){let b=t[u+p];if(b!==t[d+p]||b!==t[f+p]){c=!0;break}}}if(c){if(o!==a){e[a]=e[o];let u=o*n,d=a*n;for(let f=0;f!==n;++f)t[d+f]=t[u+f]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,c=a*n,l=0;l!==n;++l)t[c+l]=t[o+l];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,yo(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Gm(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function Hm(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}Qn.prototype.ValueTypeName="";Qn.prototype.TimeBufferType=Float32Array;Qn.prototype.ValueBufferType=Float32Array;Qn.prototype.DefaultInterpolation=vr;var Es=class extends Qn{constructor(e,t,n){super(e,t,n)}};Es.prototype.ValueTypeName="bool";Es.prototype.ValueBufferType=Array;Es.prototype.DefaultInterpolation=xr;Es.prototype.InterpolantFactoryMethodLinear=void 0;Es.prototype.InterpolantFactoryMethodSmooth=void 0;var Xo=class extends Qn{constructor(e,t,n,s){super(e,t,n,s)}};Xo.prototype.ValueTypeName="color";var Ri=class extends Qn{constructor(e,t,n,s){super(e,t,n,s)}};Ri.prototype.ValueTypeName="number";var Wl=class extends qi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-t)/(s-t),l=e*o;for(let h=l+o;l!==h;l+=4)kt.slerpFlat(r,0,a,l-o,a,l,c);return r}},Ci=class extends Qn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Wl(this.times,this.values,this.getValueSize(),e)}};Ci.prototype.ValueTypeName="quaternion";Ci.prototype.InterpolantFactoryMethodSmooth=void 0;var Ts=class extends Qn{constructor(e,t,n){super(e,t,n)}};Ts.prototype.ValueTypeName="string";Ts.prototype.ValueBufferType=Array;Ts.prototype.DefaultInterpolation=xr;Ts.prototype.InterpolantFactoryMethodLinear=void 0;Ts.prototype.InterpolantFactoryMethodSmooth=void 0;var Xi=class extends Qn{constructor(e,t,n,s){super(e,t,n,s)}};Xi.prototype.ValueTypeName="vector";var Rr=class{constructor(e="",t=-1,n=[],s=Mg){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=Li(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,s=1/(e.fps||1);for(let a=0,o=n.length;a!==o;++a)t.push(Cv(n[a]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,a=n.length;r!==a;++r)t.push(Qn.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){let r=t.length,a=[];for(let o=0;o<r;o++){let c=[],l=[];c.push((o+r-1)%r,o,(o+1)%r),l.push(0,1,0);let h=wv(c);c=zm(c,1,h),l=zm(l,1,h),!s&&c[0]===0&&(c.push(r),l.push(l[0])),a.push(new Ri(".morphTargetInfluences["+t[o].name+"]",c,l).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let s={},r=/^([\w-]*?)([\d]+)$/;for(let o=0,c=e.length;o<c;o++){let l=e[o],h=l.name.match(r);if(h&&h.length>1){let u=h[1],d=s[u];d||(s[u]=d=[]),d.push(l)}}let a=[];for(let o in s)a.push(this.CreateFromMorphTargetSequence(o,s[o],t,n));return a}resetDuration(){let e=this.tracks,t=0;for(let n=0,s=e.length;n!==s;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function Rv(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Ri;case"vector":case"vector2":case"vector3":case"vector4":return Xi;case"color":return Xo;case"quaternion":return Ci;case"bool":case"boolean":return Es;case"string":return Ts}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function Cv(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=Rv(i.type);if(i.times===void 0){let n=[],s=[];Ev(i.keys,n,s,"value"),i.times=n,i.values=s}let t;return e.parse!==void 0?t=e.parse(i):t=new e(i.name,i.times,i.values,i.interpolation),yo(i.settings)&&(t.settings={inTangents:Vs(i.settings.inTangents,Float32Array),outTangents:Vs(i.settings.outTangents,Float32Array)}),t}var Gi={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(Vm(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!Vm(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function Vm(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var jl=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=l.length;u<d;u+=2){let f=l[u],p=l[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Gg=new jl,an=class{constructor(e){this.manager=e!==void 0?e:Gg,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};an.DEFAULT_MATERIAL_NAME="__DEFAULT";var ps={},Md=class extends Error{constructor(e,t){super(e),this.response=t}},qn=class extends an{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=Gi.get(`file:${e}`);if(r!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0);return}if(ps[e]!==void 0){ps[e].push({onLoad:t,onProgress:n,onError:s});return}ps[e]=[],ps[e].push({onLoad:t,onProgress:n,onError:s});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,c=this.responseType;fetch(a).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&Ve("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;let h=ps[e],u=l.body.getReader(),d=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),f=d?parseInt(d):0,p=f!==0,b=0,m=new ReadableStream({start(g){v();function v(){u.read().then(({done:M,value:_})=>{if(M)g.close();else{b+=_.byteLength;let S=new ProgressEvent("progress",{lengthComputable:p,loaded:b,total:f});for(let y=0,x=h.length;y<x;y++){let w=h[y];w.onProgress&&w.onProgress(S)}g.enqueue(_),v()}},M=>{g.error(M)})}}});return new Response(m)}else throw new Md(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(h=>new DOMParser().parseFromString(h,o));case"json":return l.json();default:if(o==="")return l.text();{let u=/charset="?([^;"\s]*)"?/i.exec(o),d=u&&u[1]?u[1].toLowerCase():void 0,f=new TextDecoder(d);return l.arrayBuffer().then(p=>f.decode(p))}}}).then(l=>{Gi.add(`file:${e}`,l);let h=ps[e];delete ps[e];for(let u=0,d=h.length;u<d;u++){let f=h[u];f.onLoad&&f.onLoad(l)}}).catch(l=>{let h=ps[e];if(h===void 0)throw this.manager.itemError(e),l;delete ps[e];for(let u=0,d=h.length;u<d;u++){let f=h[u];f.onError&&f.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var sa=new WeakMap,ql=class extends an{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=Gi.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let u=sa.get(a);u===void 0&&(u=[],sa.set(a,u)),u.push({onLoad:t,onError:s})}return a}let o=fa("img");function c(){h(),t&&t(this);let u=sa.get(this)||[];for(let d=0;d<u.length;d++){let f=u[d];f.onLoad&&f.onLoad(this)}sa.delete(this),r.manager.itemEnd(e)}function l(u){h(),s&&s(u),Gi.remove(`image:${e}`);let d=sa.get(this)||[];for(let f=0;f<d.length;f++){let p=d[f];p.onError&&p.onError(u)}sa.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){o.removeEventListener("load",c,!1),o.removeEventListener("error",l,!1)}return o.addEventListener("load",c,!1),o.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Gi.add(`image:${e}`,o),r.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}};var As=class extends an{constructor(e){super(e)}load(e,t,n,s){let r=new Zt,a=new ql(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},Ys=class extends Ct{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ae(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Ea=class extends Ys{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ct.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ae(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},hd=new Ie,Wm=new R,jm=new R,Ta=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ne(512,512),this.mapType=ei,this.map=null,this.mapPass=null,this.matrix=new Ie,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new qs,this._frameExtents=new ne(1,1),this._viewportCount=1,this._viewports=[new it(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Wm.setFromMatrixPosition(e.matrixWorld),t.position.copy(Wm),jm.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(jm),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){hd.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(hd,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,c=s?s.x/r.x:0,l=s?s.y/r.y:0;e.coordinateSystem===da||e.reversedDepth?t.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,.5,.5,0,0,0,1),t.multiply(hd)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},ml=new R,gl=new kt,zi=new R,Ko=class extends Ct{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ie,this.projectionMatrix=new Ie,this.projectionMatrixInverse=new Ie,this.coordinateSystem=li,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(ml,gl,zi),zi.x===1&&zi.y===1&&zi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ml,gl,zi.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let s=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(ml,gl,zi),zi.x===1&&zi.y===1&&zi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ml,gl,zi.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Hs=new R,qm=new ne,Xm=new ne,Xt=class extends Ko{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=yr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(_o*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return yr*2*Math.atan(Math.tan(_o*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Hs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Hs.x,Hs.y).multiplyScalar(-e/Hs.z),Hs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Hs.x,Hs.y).multiplyScalar(-e/Hs.z)}getViewSize(e,t){return this.getViewBounds(e,qm,Xm),t.subVectors(Xm,qm)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(_o*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,t-=a.offsetY*n/l,s*=a.width/c,n*=a.height/l}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Sd=class extends Ta{constructor(){super(new Xt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=yr*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},Cr=class extends Ys{constructor(e,t,n=0,s=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Ct.DEFAULT_UP),this.updateMatrix(),this.target=new Ct,this.distance=n,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new Sd}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},wd=class extends Ta{constructor(){super(new Xt(90,1,.5,500)),this.isPointLightShadow=!0}},Ki=class extends Ys{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new wd}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Pr=class extends Ko{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Ed=class extends Ta{constructor(){super(new Pr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Yi=class extends Ys{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ct.DEFAULT_UP),this.updateMatrix(),this.target=new Ct,this.shadow=new Ed}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},Yo=class extends Ys{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}};var Xn=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},Jo=class extends pt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}},Js=class extends gs{constructor(e,t,n=1){super(e,t),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=n}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}clone(e){let t=super.clone(e);return t.meshPerAttribute=this.meshPerAttribute,t}toJSON(e){let t=super.toJSON(e);return t.isInstancedInterleavedBuffer=!0,t.meshPerAttribute=this.meshPerAttribute,t}};var ud=new WeakMap,Zo=class extends an{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&Ve("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&Ve("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=Gi.get(`image-bitmap:${e}`);if(a!==void 0){if(r.manager.itemStart(e),a.then){a.then(l=>{ud.has(a)===!0?(s&&s(ud.get(a)),r.manager.itemError(e),r.manager.itemEnd(e)):(t&&t(l),r.manager.itemEnd(e))});return}setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);return}let o={};o.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",o.headers=this.requestHeader,o.priority=this.priority,o.cache=this.cache,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let c=fetch(e,o).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign({},r.options,{colorSpaceConversion:"none"}))}).then(function(l){return Gi.add(`image-bitmap:${e}`,l),t&&t(l),r.manager.itemEnd(e),l}).catch(function(l){s&&s(l),ud.set(c,l),Gi.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});Gi.add(`image-bitmap:${e}`,c),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var ra=-90,aa=1,Aa=class extends Ct{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Xt(ra,aa,e,t);s.layers=this.layers,this.add(s);let r=new Xt(ra,aa,e,t);r.layers=this.layers,this.add(r);let a=new Xt(ra,aa,e,t);a.layers=this.layers,this.add(a);let o=new Xt(ra,aa,e,t);o.layers=this.layers,this.add(o);let c=new Xt(ra,aa,e,t);c.layers=this.layers,this.add(c);let l=new Xt(ra,aa,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,c]=t;for(let l of t)this.remove(l);if(e===li)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===da)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let b=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(n,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),n.texture.mipmapsAutoUpdate=b,e.setRenderTarget(n,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Xl=class extends Xt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var af="\\[\\]\\.:\\/",Pv=new RegExp("["+af+"]","g"),of="[^"+af+"]",Iv="[^"+af.replace("\\.","")+"]",Lv=/((?:WC+[\/:])*)/.source.replace("WC",of),Dv=/(WCOD+)?/.source.replace("WCOD",Iv),Nv=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",of),Fv=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",of),Uv=new RegExp("^"+Lv+Dv+Nv+Fv+"$"),Ov=["material","materials","bones","map"],bl=["__proto__","constructor","prototype"],Td=class{constructor(e,t,n){let s=n||Mt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Mt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Pv,"")}static parseTrackName(e){let t=Uv.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Ov.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let c=n(o.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Ve("PropertyBinding: No target node found for track: "+this.path+".");return}if(bl.includes(n)||bl.includes(t.objectIndex)||bl.includes(s)||bl.includes(r)){Ke("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){Ke("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Ke("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Ke("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Ke("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Ke("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Ke("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){Ke("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let a=e[s];if(a===void 0){let l=t.nodeName;Ke("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Ke("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Ke("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(a[r]===void 0){Ke("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Mt.Composite=Td;Mt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Mt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Mt.prototype.GetterByBindingType=[Mt.prototype._getValue_direct,Mt.prototype._getValue_array,Mt.prototype._getValue_arrayElement,Mt.prototype._getValue_toArray];Mt.prototype.SetterByBindingTypeAndVersioning=[[Mt.prototype._setValue_direct,Mt.prototype._setValue_direct_setNeedsUpdate,Mt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Mt.prototype._setValue_array,Mt.prototype._setValue_array_setNeedsUpdate,Mt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Mt.prototype._setValue_arrayElement,Mt.prototype._setValue_arrayElement_setNeedsUpdate,Mt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Mt.prototype._setValue_fromArray,Mt.prototype._setValue_fromArray_setNeedsUpdate,Mt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var DE=new Float32Array(1);var Km=new Ie,$o=class{constructor(e,t,n=0,s=1/0){this.ray=new Vi(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new ga,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):Ke("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Km.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Km),this}intersectObject(e,t=!0,n=[]){return Ad(e,this,n,t),n.sort(Ym),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)Ad(e[s],this,n,t);return n.sort(Ym),n}};function Ym(i,e){return i.distance-e.distance}function Ad(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)Ad(r[a],e,t,!0)}}var Ra=class{constructor(e=1,t=0,n=0){this.radius=e,this.phi=t,this.theta=n}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Ze(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(Ze(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var Rd=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}},Jm=new ne,Qo=class{constructor(e=new ne(1/0,1/0),t=new ne(-1/0,-1/0)){this.isBox2=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Jm.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=1/0,this.max.x=this.max.y=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y}getCenter(e){return this.isEmpty()?e.set(0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Jm).distanceTo(e)}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},Zm=new R,xl=new R,oa=new R,ca=new R,dd=new R,Bv=new R,kv=new R,ec=class{constructor(e=new R,t=new R){this.start=e,this.end=t}set(e,t){return this.start.copy(e),this.end.copy(t),this}copy(e){return this.start.copy(e.start),this.end.copy(e.end),this}getCenter(e){return e.addVectors(this.start,this.end).multiplyScalar(.5)}delta(e){return e.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(e,t){return this.delta(t).multiplyScalar(e).add(this.start)}closestPointToPointParameter(e,t){Zm.subVectors(e,this.start),xl.subVectors(this.end,this.start);let n=xl.dot(xl);if(n===0)return 0;let r=xl.dot(Zm)/n;return t&&(r=Ze(r,0,1)),r}closestPointToPoint(e,t,n){let s=this.closestPointToPointParameter(e,t);return this.delta(n).multiplyScalar(s).add(this.start)}distanceSqToLine3(e,t=Bv,n=kv){let s=10000000000000001e-32,r,a,o=this.start,c=e.start,l=this.end,h=e.end;oa.subVectors(l,o),ca.subVectors(h,c),dd.subVectors(o,c);let u=oa.dot(oa),d=ca.dot(ca),f=ca.dot(dd);if(u<=s&&d<=s)return t.copy(o),n.copy(c),t.distanceToSquared(n);if(u<=s)r=0,a=f/d,a=Ze(a,0,1);else{let p=oa.dot(dd);if(d<=s)a=0,r=Ze(-p/u,0,1);else{let b=oa.dot(ca),m=u*d-b*b;m!==0?r=Ze((b*f-p*d)/m,0,1):r=0,a=(b*r+f)/d,a<0?(a=0,r=Ze(-p/u,0,1)):a>1&&(a=1,r=Ze((b-p)/u,0,1))}}return t.copy(o).addScaledVector(oa,r),n.copy(c).addScaledVector(ca,a),t.distanceToSquared(n)}applyMatrix4(e){return this.start.applyMatrix4(e),this.end.applyMatrix4(e),this}equals(e){return e.start.equals(this.start)&&e.end.equals(this.end)}clone(){return new this.constructor().copy(this)}};var tc=class extends Ti{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}};function cf(i,e,t,n){let s=zv(n);switch(t){case qd:return i*e;case $l:return i*e/s.components*s.byteLength;case Ql:return i*e/s.components*s.byteLength;case er:return i*e*2/s.components*s.byteLength;case eh:return i*e*2/s.components*s.byteLength;case Xd:return i*e*3/s.components*s.byteLength;case mi:return i*e*4/s.components*s.byteLength;case th:return i*e*4/s.components*s.byteLength;case ac:case oc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case cc:case lc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ih:case rh:return Math.max(i,16)*Math.max(e,8)/4;case nh:case sh:return Math.max(i,8)*Math.max(e,8)/2;case ah:case oh:case lh:case hh:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case ch:case hc:case uh:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case dh:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case fh:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case ph:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case mh:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case gh:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case bh:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case xh:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case vh:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case yh:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case _h:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Mh:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Sh:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case wh:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Eh:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Th:case Ah:case Rh:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Ch:case Ph:return Math.ceil(i/4)*Math.ceil(e/4)*8;case uc:case Ih:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function zv(i){switch(i){case ei:case Hd:return{byteLength:1,components:1};case La:case Vd:case Ii:return{byteLength:2,components:1};case Jl:case Zl:return{byteLength:2,components:4};case Pi:case Yl:case Kn:return{byteLength:4,components:1};case Wd:case jd:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Ve("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function l0(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Hv(i){let e=new WeakMap;function t(c,l){let h=c.array,u=c.usage,d=h.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,h,u),c.onUploadCallback();let p;if(h instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)p=i.HALF_FLOAT;else if(h instanceof Uint16Array)p=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)p=i.SHORT;else if(h instanceof Uint32Array)p=i.UNSIGNED_INT;else if(h instanceof Int32Array)p=i.INT;else if(h instanceof Int8Array)p=i.BYTE;else if(h instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:f,type:p,bytesPerElement:h.BYTES_PER_ELEMENT,version:c.version,size:d}}function n(c,l,h){let u=l.array,d=l.updateRanges;if(i.bindBuffer(h,c),d.length===0)i.bufferSubData(h,0,u);else{d.sort(s);let f=0;for(let p=1;p<d.length;p++){let b=d[f],m=d[p];m.start<=b.start+b.count+1?b.count=Math.max(b.count,m.start+m.count-b.start):(++f,d[f]=m)}d.length=f+1;for(let p=0,b=d.length;p<b;p++){let m=d[p];i.bufferSubData(h,m.start*u.BYTES_PER_ELEMENT,u,m.start,m.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(c,l){return c.start-l.start}function r(c){return c.isInterleavedBufferAttribute&&(c=c.data),e.get(c)}function a(c){c.isInterleavedBufferAttribute&&(c=c.data);let l=e.get(c);l&&(i.deleteBuffer(l.buffer),e.delete(c))}function o(c,l){if(c.isInterleavedBufferAttribute&&(c=c.data),c.isGLBufferAttribute){let u=e.get(c);(!u||u.version<c.version)&&e.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}let h=e.get(c);if(h===void 0)e.set(c,t(c,l));else if(h.version<c.version){if(h.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,c,l),h.version=c.version}}return{get:r,remove:a,update:o}}var Vv=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Wv=`#ifdef USE_ALPHAHASH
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
#endif`,jv=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,qv=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Xv=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Kv=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Yv=`#ifdef USE_AOMAP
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
#endif`,Jv=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Zv=`#ifdef USE_BATCHING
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
#endif`,$v=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Qv=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,ey=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,ty=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,ny=`#ifdef USE_IRIDESCENCE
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
#endif`,iy=`#ifdef USE_BUMPMAP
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
#endif`,sy=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,ry=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,ay=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,oy=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,cy=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,ly=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,hy=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,uy=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,dy=`#define PI 3.141592653589793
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
} // validated`,fy=`vec3 transformedNormal = objectNormal;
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
#endif`,py=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,my=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,gy=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,by=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,xy="gl_FragColor = linearToOutputTexel( gl_FragColor );",vy=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,yy=`#ifdef USE_ENVMAP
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
#endif`,_y=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,My=`#ifdef USE_ENVMAP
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
#endif`,Sy=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,wy=`#ifdef USE_ENVMAP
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
#endif`,Ey=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Ty=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Ay=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Ry=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Cy=`#ifdef USE_GRADIENTMAP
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
}`,Py=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Iy=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Ly=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Dy=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Ny=`#ifdef USE_ANISOTROPY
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
#endif`,Fy=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Uy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Oy=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,By=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,ky=`PhysicalMaterial material;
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
#endif`,zy=`uniform sampler2D dfgLUT;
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
}`,Gy=`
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
#endif`,Hy=`#if defined( RE_IndirectDiffuse )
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
#endif`,Vy=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Wy=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,jy=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,qy=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Xy=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ky=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Yy=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Jy=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Zy=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,$y=`#if defined( USE_POINTS_UV )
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
#endif`,Qy=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,e_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,t_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,n_=`#if defined( USE_MORPHCOLORS )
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
#endif`,i_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,s_=`#ifdef USE_MORPHTARGETS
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
#endif`,r_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,a_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,o_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,c_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,l_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,h_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,u_=`#ifdef USE_NORMALMAP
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
#endif`,d_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,f_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,p_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,m_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,g_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,b_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,x_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,v_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,y_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,__=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,M_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,S_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,w_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,E_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,T_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,A_=`float getShadowMask() {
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
}`,R_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,C_=`#ifdef USE_SKINNING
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
#endif`,P_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,I_=`#ifdef USE_SKINNING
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
#endif`,L_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,D_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,N_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,F_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,U_=`#ifdef USE_TRANSMISSION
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
#endif`,O_=`#ifdef USE_TRANSMISSION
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
#endif`,B_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,k_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,z_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,G_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,H_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,V_=`uniform sampler2D t2D;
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
}`,W_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,j_=`uniform float backgroundBlurriness;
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
}`,q_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,X_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,K_=`#include <common>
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
}`,Y_=`#if DEPTH_PACKING == 3200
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
}`,J_=`#define DISTANCE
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
}`,Z_=`#define DISTANCE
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
}`,$_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Q_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,e1=`uniform float scale;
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
}`,t1=`uniform vec3 diffuse;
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
}`,n1=`#include <common>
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
}`,i1=`uniform vec3 diffuse;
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
}`,s1=`#define LAMBERT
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
}`,r1=`#define LAMBERT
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
}`,a1=`#define MATCAP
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
}`,o1=`#define MATCAP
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
}`,c1=`#define NORMAL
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
}`,l1=`#define NORMAL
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
}`,h1=`#define PHONG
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
}`,u1=`#define PHONG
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
}`,d1=`#define STANDARD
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
}`,f1=`#define STANDARD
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
}`,p1=`#define TOON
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
}`,m1=`#define TOON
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
}`,g1=`uniform float size;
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
}`,b1=`uniform vec3 diffuse;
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
}`,x1=`#include <common>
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
}`,v1=`uniform vec3 color;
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
}`,y1=`uniform float rotation;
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
}`,_1=`uniform vec3 diffuse;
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
}`,ft={alphahash_fragment:Vv,alphahash_pars_fragment:Wv,alphamap_fragment:jv,alphamap_pars_fragment:qv,alphatest_fragment:Xv,alphatest_pars_fragment:Kv,aomap_fragment:Yv,aomap_pars_fragment:Jv,batching_pars_vertex:Zv,batching_vertex:$v,begin_vertex:Qv,beginnormal_vertex:ey,bsdfs:ty,iridescence_fragment:ny,bumpmap_pars_fragment:iy,clipping_planes_fragment:sy,clipping_planes_pars_fragment:ry,clipping_planes_pars_vertex:ay,clipping_planes_vertex:oy,color_fragment:cy,color_pars_fragment:ly,color_pars_vertex:hy,color_vertex:uy,common:dy,defaultnormal_vertex:fy,displacementmap_pars_vertex:py,displacementmap_vertex:my,emissivemap_fragment:gy,emissivemap_pars_fragment:by,colorspace_fragment:xy,colorspace_pars_fragment:vy,envmap_fragment:yy,envmap_common_pars_fragment:_y,envmap_pars_fragment:My,envmap_pars_vertex:Sy,envmap_physical_pars_fragment:Ny,envmap_vertex:wy,fog_vertex:Ey,fog_pars_vertex:Ty,fog_fragment:Ay,fog_pars_fragment:Ry,gradientmap_pars_fragment:Cy,lightmap_pars_fragment:Py,lights_lambert_fragment:Iy,lights_lambert_pars_fragment:Ly,lights_pars_begin:Dy,lights_toon_fragment:Fy,lights_toon_pars_fragment:Uy,lights_phong_fragment:Oy,lights_phong_pars_fragment:By,lights_physical_fragment:ky,lights_physical_pars_fragment:zy,lights_fragment_begin:Gy,lights_fragment_maps:Hy,lights_fragment_end:Vy,lightprobes_pars_fragment:Wy,logdepthbuf_fragment:jy,logdepthbuf_pars_fragment:qy,logdepthbuf_pars_vertex:Xy,logdepthbuf_vertex:Ky,map_fragment:Yy,map_pars_fragment:Jy,map_particle_fragment:Zy,map_particle_pars_fragment:$y,metalnessmap_fragment:Qy,metalnessmap_pars_fragment:e_,morphinstance_vertex:t_,morphcolor_vertex:n_,morphnormal_vertex:i_,morphtarget_pars_vertex:s_,morphtarget_vertex:r_,normal_fragment_begin:a_,normal_fragment_maps:o_,normal_pars_fragment:c_,normal_pars_vertex:l_,normal_vertex:h_,normalmap_pars_fragment:u_,clearcoat_normal_fragment_begin:d_,clearcoat_normal_fragment_maps:f_,clearcoat_pars_fragment:p_,iridescence_pars_fragment:m_,opaque_fragment:g_,packing:b_,premultiplied_alpha_fragment:x_,project_vertex:v_,dithering_fragment:y_,dithering_pars_fragment:__,roughnessmap_fragment:M_,roughnessmap_pars_fragment:S_,shadowmap_pars_fragment:w_,shadowmap_pars_vertex:E_,shadowmap_vertex:T_,shadowmask_pars_fragment:A_,skinbase_vertex:R_,skinning_pars_vertex:C_,skinning_vertex:P_,skinnormal_vertex:I_,specularmap_fragment:L_,specularmap_pars_fragment:D_,tonemapping_fragment:N_,tonemapping_pars_fragment:F_,transmission_fragment:U_,transmission_pars_fragment:O_,uv_pars_fragment:B_,uv_pars_vertex:k_,uv_vertex:z_,worldpos_vertex:G_,background_vert:H_,background_frag:V_,backgroundCube_vert:W_,backgroundCube_frag:j_,cube_vert:q_,cube_frag:X_,depth_vert:K_,depth_frag:Y_,distance_vert:J_,distance_frag:Z_,equirect_vert:$_,equirect_frag:Q_,linedashed_vert:e1,linedashed_frag:t1,meshbasic_vert:n1,meshbasic_frag:i1,meshlambert_vert:s1,meshlambert_frag:r1,meshmatcap_vert:a1,meshmatcap_frag:o1,meshnormal_vert:c1,meshnormal_frag:l1,meshphong_vert:h1,meshphong_frag:u1,meshphysical_vert:d1,meshphysical_frag:f1,meshtoon_vert:p1,meshtoon_frag:m1,points_vert:g1,points_frag:b1,shadow_vert:x1,shadow_frag:v1,sprite_vert:y1,sprite_frag:_1},bc=class extends Wn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Io(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Yt(5,5,5),r=new fi({name:"CubemapFromEquirect",uniforms:Ur(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Tn,blending:Lr});r.uniforms.tEquirect.value=t;let a=new ot(s,r),o=t.minFilter;return t.minFilter===Zi&&(t.minFilter=dn),new Aa(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},Fh=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Aa(1,10,null),this._boxMesh=new ot(new Yt(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===Rs||e.mapping===Qs?(this._cubemapMaterial===null&&(this._cubemapMaterial=Vg(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Hg(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Vg(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Hg(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Uh(i,e,t){return new bc(i,{minFilter:Zi,generateMipmaps:e,type:Ii,colorSpace:Jt,depthBuffer:t})}function Oa(i,e,t){return new fi({name:i,uniforms:e,vertexShader:ft.cube_vert,fragmentShader:t,side:Tn,blending:Lr,depthTest:!1,depthWrite:!1})}function Hg(i){return Oa(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Vg(i){return Oa(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var M1=256,Wg=256,S1=512,uf=class{constructor(e){this._cubeMapGenerator=new Fh(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(fc(6/r),16),M1),o=Math.min(2*a,Wg),c=2/o,l=2/a,h=Math.max(Math.sqrt(Math.max(r*r-l*l/3-c*c/6,0)),.25*l);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=Uh(a,!1,!1),n.texture.minFilter=dn);let u=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=w1());let d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(h*h),d.level.value=Math.log2(u.width/o),d.sourceSize.value=o,d.radius.value=a>16?Math.ceil(4*h/c):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===Rs||e.mapping===Qs?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(fc(s),Wg),S1);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Uh(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function w1(){return Oa("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var we={common:{diffuse:{value:new Ae(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new et},alphaMap:{value:null},alphaMapTransform:{value:new et},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new et}},envmap:{envMap:{value:null},envMapRotation:{value:new et},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new et}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new et}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new et},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new et},normalScale:{value:new ne(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new et},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new et}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new et}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new et}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ae(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Ae(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new et},alphaTest:{value:0},uvTransform:{value:new et}},sprite:{diffuse:{value:new Ae(16777215)},opacity:{value:1},center:{value:new ne(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new et},alphaMap:{value:null},alphaMapTransform:{value:new et},alphaTest:{value:0}}},Yn={basic:{uniforms:Un([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.fog]),vertexShader:ft.meshbasic_vert,fragmentShader:ft.meshbasic_frag},lambert:{uniforms:Un([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.fog,we.lights,{emissive:{value:new Ae(0)},envMapIntensity:{value:1}}]),vertexShader:ft.meshlambert_vert,fragmentShader:ft.meshlambert_frag},phong:{uniforms:Un([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.fog,we.lights,{emissive:{value:new Ae(0)},specular:{value:new Ae(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ft.meshphong_vert,fragmentShader:ft.meshphong_frag},standard:{uniforms:Un([we.common,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.roughnessmap,we.metalnessmap,we.fog,we.lights,{emissive:{value:new Ae(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ft.meshphysical_vert,fragmentShader:ft.meshphysical_frag},toon:{uniforms:Un([we.common,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.gradientmap,we.fog,we.lights,{emissive:{value:new Ae(0)}}]),vertexShader:ft.meshtoon_vert,fragmentShader:ft.meshtoon_frag},matcap:{uniforms:Un([we.common,we.bumpmap,we.normalmap,we.displacementmap,we.fog,{matcap:{value:null}}]),vertexShader:ft.meshmatcap_vert,fragmentShader:ft.meshmatcap_frag},points:{uniforms:Un([we.points,we.fog]),vertexShader:ft.points_vert,fragmentShader:ft.points_frag},dashed:{uniforms:Un([we.common,we.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ft.linedashed_vert,fragmentShader:ft.linedashed_frag},depth:{uniforms:Un([we.common,we.displacementmap]),vertexShader:ft.depth_vert,fragmentShader:ft.depth_frag},normal:{uniforms:Un([we.common,we.bumpmap,we.normalmap,we.displacementmap,{opacity:{value:1}}]),vertexShader:ft.meshnormal_vert,fragmentShader:ft.meshnormal_frag},sprite:{uniforms:Un([we.sprite,we.fog]),vertexShader:ft.sprite_vert,fragmentShader:ft.sprite_frag},background:{uniforms:{uvTransform:{value:new et},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ft.background_vert,fragmentShader:ft.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new et}},vertexShader:ft.backgroundCube_vert,fragmentShader:ft.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ft.cube_vert,fragmentShader:ft.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ft.equirect_vert,fragmentShader:ft.equirect_frag},distance:{uniforms:Un([we.common,we.displacementmap,{referencePosition:{value:new R},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ft.distance_vert,fragmentShader:ft.distance_frag},shadow:{uniforms:Un([we.lights,we.fog,{color:{value:new Ae(0)},opacity:{value:1}}]),vertexShader:ft.shadow_vert,fragmentShader:ft.shadow_frag}};Yn.physical={uniforms:Un([Yn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new et},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new et},clearcoatNormalScale:{value:new ne(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new et},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new et},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new et},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new et},sheen:{value:0},sheenColor:{value:new Ae(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new et},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new et},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new et},transmissionSamplerSize:{value:new ne},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new et},attenuationDistance:{value:0},attenuationColor:{value:new Ae(0)},specularColor:{value:new Ae(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new et},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new et},anisotropyVector:{value:new ne},anisotropyMap:{value:null},anisotropyMapTransform:{value:new et}}]),vertexShader:ft.meshphysical_vert,fragmentShader:ft.meshphysical_frag};var Dh={r:0,b:0,g:0},E1=new Ie,h0=new et;h0.set(-1,0,0,0,1,0,0,0,1);function T1(i,e,t,n,s,r){let a=new Ae(0),o=s===!0?0:1,c,l,h=null,u=0,d=null,f=new WeakMap,p=null;function b(S){let y=S.isScene===!0?S.background:null;if(y&&y.isTexture){let x=y.mapping;(x===Rs||x===Qs||x===Nr||x===sc)&&S.backgroundBlurriness>0&&y.isPMREMTexture===!1?y=m(S):y=e.get(y)}return y}function m(S){let y=S.background,x=f.get(S);x===void 0&&(x={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){x.texture.removeEventListener("dispose",x.onTextureDispose),x.texture=null,x.renderTarget.dispose(),x.renderTarget=null}},f.set(S,x));let w=S.backgroundBlurriness;if(x.texture!==y||x.version!==y.pmremVersion||x.blurriness!==w){let I=y.image;if(!(I&&(y.isCubeTexture===!0?I.length===6&&I.includes(void 0)===!1:I.height>0)))return null;p===null&&(p=new uf(i)),x.renderTarget=p.fromTexture(y,w,x.renderTarget),x.texture!==y&&(x.texture!==null&&x.texture.removeEventListener("dispose",x.onTextureDispose),y.addEventListener("dispose",x.onTextureDispose),x.texture=y),x.version=y.pmremVersion,x.blurriness=w}return x.renderTarget.texture}function g(S){let y=!1,x=b(S);x===null?M(a,o):x&&x.isColor&&(M(x,1),y=!0);let w=i.xr.getEnvironmentBlendMode();w==="additive"?t.buffers.color.setClear(0,0,0,1,r):w==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||y)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function v(S,y){let x=b(y);x&&x.isCubeTexture?(l===void 0&&(l=new ot(new Yt(1,1,1),new fi({name:"BackgroundCubeMaterial",uniforms:Ur(Yn.backgroundCube.uniforms),vertexShader:Yn.backgroundCube.vertexShader,fragmentShader:Yn.backgroundCube.fragmentShader,side:Tn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(w,I,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=x,l.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(E1.makeRotationFromEuler(y.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(h0),l.material.toneMapped=Ye.getTransfer(x.colorSpace)!==Rt,(h!==x||u!==x.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,h=x,u=x.version,d=i.toneMapping),l.layers.enableAll(),S.unshift(l,l.geometry,l.material,0,0,null)):x&&x.isTexture&&(c===void 0&&(c=new ot(new oi(2,2),new fi({name:"BackgroundMaterial",uniforms:Ur(Yn.background.uniforms),vertexShader:Yn.background.vertexShader,fragmentShader:Yn.background.fragmentShader,side:pi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=x,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.toneMapped=Ye.getTransfer(x.colorSpace)!==Rt,x.matrixAutoUpdate===!0&&x.updateMatrix(),c.material.uniforms.uvTransform.value.copy(x.matrix),(h!==x||u!==x.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,h=x,u=x.version,d=i.toneMapping),c.layers.enableAll(),S.unshift(c,c.geometry,c.material,0,0,null))}function M(S,y){S.getRGB(Dh,rf(i)),t.buffers.color.setClear(Dh.r,Dh.g,Dh.b,y,r)}function _(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),f=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return a},setClearColor:function(S,y=1){a.set(S),o=y,M(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(S){o=S,M(a,o)},render:g,addToRenderList:v,dispose:_}}function A1(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,a=!1;function o(C,N,L,z,G){let O=!1,k=u(C,z,L,N);r!==k&&(r=k,l(r.object)),O=f(C,z,L,G),O&&p(C,z,L,G),G!==null&&e.update(G,i.ELEMENT_ARRAY_BUFFER),(O||a)&&(a=!1,_(C,N,L,z),G!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(G).buffer))}function c(){return i.createVertexArray()}function l(C){return i.bindVertexArray(C)}function h(C){return i.deleteVertexArray(C)}function u(C,N,L,z){let G=z.wireframe===!0,O=n[N.id];O===void 0&&(O={},n[N.id]=O);let k=C.isInstancedMesh===!0?C.id:0,K=O[k];K===void 0&&(K={},O[k]=K);let V=K[L.id];V===void 0&&(V={},K[L.id]=V);let $=V[G];return $===void 0&&($=d(c()),V[G]=$),$}function d(C){let N=[],L=[],z=[];for(let G=0;G<t;G++)N[G]=0,L[G]=0,z[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:L,attributeDivisors:z,object:C,attributes:{},index:null}}function f(C,N,L,z){let G=r.attributes,O=N.attributes,k=0,K=L.getAttributes();for(let V in K)if(K[V].location>=0){let fe=G[V],ge=O[V];if(ge===void 0&&(V==="instanceMatrix"&&C.instanceMatrix&&(ge=C.instanceMatrix),V==="instanceColor"&&C.instanceColor&&(ge=C.instanceColor)),fe===void 0||fe.attribute!==ge||ge&&fe.data!==ge.data)return!0;k++}return r.attributesNum!==k||r.index!==z}function p(C,N,L,z){let G={},O=N.attributes,k=0,K=L.getAttributes();for(let V in K)if(K[V].location>=0){let fe=O[V];fe===void 0&&(V==="instanceMatrix"&&C.instanceMatrix&&(fe=C.instanceMatrix),V==="instanceColor"&&C.instanceColor&&(fe=C.instanceColor));let ge={};ge.attribute=fe,fe&&fe.data&&(ge.data=fe.data),G[V]=ge,k++}r.attributes=G,r.attributesNum=k,r.index=z}function b(){let C=r.newAttributes;for(let N=0,L=C.length;N<L;N++)C[N]=0}function m(C){g(C,0)}function g(C,N){let L=r.newAttributes,z=r.enabledAttributes,G=r.attributeDivisors;L[C]=1,z[C]===0&&(i.enableVertexAttribArray(C),z[C]=1),G[C]!==N&&(i.vertexAttribDivisor(C,N),G[C]=N)}function v(){let C=r.newAttributes,N=r.enabledAttributes;for(let L=0,z=N.length;L<z;L++)N[L]!==C[L]&&(i.disableVertexAttribArray(L),N[L]=0)}function M(C,N,L,z,G,O,k){k===!0?i.vertexAttribIPointer(C,N,L,G,O):i.vertexAttribPointer(C,N,L,z,G,O)}function _(C,N,L,z){b();let G=z.attributes,O=L.getAttributes(),k=N.defaultAttributeValues;for(let K in O){let V=O[K];if(V.location>=0){let $=G[K];if($===void 0&&(K==="instanceMatrix"&&C.instanceMatrix&&($=C.instanceMatrix),K==="instanceColor"&&C.instanceColor&&($=C.instanceColor)),$!==void 0){let fe=$.normalized,ge=$.itemSize,Le=e.get($);if(Le===void 0)continue;let J=Le.buffer,de=Le.type,H=Le.bytesPerElement,se=de===i.INT||de===i.UNSIGNED_INT||$.gpuType===Yl;if($.isInterleavedBufferAttribute){let te=$.data,oe=te.isInterleavedBuffer===!0?te.stride:te.itemSize,We=$.offset;if(te.isInstancedInterleavedBuffer||te.isInstancedBufferAttribute){for(let ie=0;ie<V.locationSize;ie++)g(V.location+ie,te.meshPerAttribute);C.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=te.meshPerAttribute*te.count)}else for(let ie=0;ie<V.locationSize;ie++)m(V.location+ie);i.bindBuffer(i.ARRAY_BUFFER,J);for(let ie=0;ie<V.locationSize;ie++)M(V.location+ie,ge/V.locationSize,de,fe,oe*H,(We+ge/V.locationSize*ie)*H,se)}else{if($.isInstancedBufferAttribute){for(let te=0;te<V.locationSize;te++)g(V.location+te,$.meshPerAttribute);C.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let te=0;te<V.locationSize;te++)m(V.location+te);i.bindBuffer(i.ARRAY_BUFFER,J);for(let te=0;te<V.locationSize;te++)M(V.location+te,ge/V.locationSize,de,fe,ge*H,ge/V.locationSize*te*H,se)}}else if(k!==void 0){let fe=k[K];if(fe!==void 0)switch(fe.length){case 2:i.vertexAttrib2fv(V.location,fe);break;case 3:i.vertexAttrib3fv(V.location,fe);break;case 4:i.vertexAttrib4fv(V.location,fe);break;default:i.vertexAttrib1fv(V.location,fe)}}}}v()}function S(){I();for(let C in n){let N=n[C];for(let L in N){let z=N[L];for(let G in z){let O=z[G];for(let k in O)h(O[k].object),delete O[k];delete z[G]}}delete n[C]}}function y(C){if(n[C.id]===void 0)return;let N=n[C.id];for(let L in N){let z=N[L];for(let G in z){let O=z[G];for(let k in O)h(O[k].object),delete O[k];delete z[G]}}delete n[C.id]}function x(C){for(let N in n){let L=n[N];for(let z in L){let G=L[z];if(G[C.id]===void 0)continue;let O=G[C.id];for(let k in O)h(O[k].object),delete O[k];delete G[C.id]}}}function w(C){for(let N in n){let L=n[N],z=C.isInstancedMesh===!0?C.id:0,G=L[z];if(G!==void 0){for(let O in G){let k=G[O];for(let K in k)h(k[K].object),delete k[K];delete G[O]}delete L[z],Object.keys(L).length===0&&delete n[N]}}}function I(){A(),a=!0,r!==s&&(r=s,l(r.object))}function A(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:I,resetDefaultState:A,dispose:S,releaseStatesOfGeometry:y,releaseStatesOfObject:w,releaseStatesOfProgram:x,initAttributes:b,enableAttribute:m,disableUnusedAttributes:v}}function R1(i,e,t){let n;function s(c){n=c}function r(c,l){i.drawArrays(n,c,l),t.update(l,n,1)}function a(c,l,h){h!==0&&(i.drawArraysInstanced(n,c,l,h),t.update(l,n,h))}function o(c,l,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,l,0,h);let d=0;for(let f=0;f<h;f++)d+=l[f];t.update(d,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function C1(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let x=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(x){return!(x!==mi&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(x){let w=x===Ii&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(x!==ei&&x!==Kn&&!w&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(x){if(x==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",h=c(l);h!==l&&(Ve("WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&u===!1;t.reversedDepthBuffer===!0&&u===!1&&Ve("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&u===!0&&Ve("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),b=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),M=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),S=i.getParameter(i.MAX_SAMPLES),y=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:p,maxTextureSize:b,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:v,maxVaryings:M,maxFragmentUniforms:_,maxSamples:S,samples:y}}function P1(i){let e=this,t=null,n=0,s=!1,r=!1,a=new un,o=new et,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||s;return s=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,f){let p=u.clippingPlanes,b=u.clipIntersection,m=u.clipShadows,g=i.get(u);if(!s||p===null||p.length===0||r&&!m)r?h(null):l();else{let v=r?0:n,M=v*4,_=g.clippingState||null;c.value=_,_=h(p,d,M,f);for(let S=0;S!==M;++S)_[S]=t[S];g.clippingState=_,this.numIntersection=b?this.numPlanes:0,this.numPlanes+=v}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,d,f,p){let b=u!==null?u.length:0,m=null;if(b!==0){if(m=c.value,p!==!0||m===null){let g=f+b*4,v=d.matrixWorldInverse;o.getNormalMatrix(v),(m===null||m.length<g)&&(m=new Float32Array(g));for(let M=0,_=f;M!==b;++M,_+=4)a.copy(u[M]).applyMatrix4(v,o),a.normal.toArray(m,_),m[_+3]=a.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=b,e.numIntersection=0,m}}var jg=256,I1=3,L1=20,u0=256,d0=16,D1=3,N1=new R,F1=new Ae,Ua=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Fh(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=N1}=r,c=this._renderer;this._setSize(a);let l=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let u=c.autoClear,d=c.autoClearColor,f=c.autoClearDepth,p=c.autoClearStencil,b=e.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,b===null&&(e.background=c.getClearColor(F1));let m=new Aa(n,s,h);return m.position.copy(o),m.update(c,e),c.autoClear=u,c.autoClearColor=d,c.autoClearDepth=f,c.autoClearStencil=p,e.background=b,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(l,t)),this._applyPMREM(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(jg,fc(e))}_fromTexture(e,t){e.mapping===Rs||e.mapping===Qs?this._setSize(e.image.length===0?jg:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Uh(e,!1,!1),n=Math.log2(e)-I1;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Uh(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=U1(),this._integrationMaterial=O1());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/d0);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-D1)r.roughness.value=o,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{let c=o>0?Math.log2(t)+.5*Math.log2(6/(u0*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=c,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=B1());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};function U1(){return Oa("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${u0}u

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
	`)}function O1(){return Oa("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:d0}},`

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
	`)}function B1(){return Oa("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${L1}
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
	`)}function k1(i){let e=new WeakMap,t=new WeakMap,n=null;function s(d,f=!1){return d==null?null:f?a(d):r(d)}function r(d){if(d&&d.isTexture){let f=d.mapping;if(f===Nr||f===sc)if(e.has(d)){let p=e.get(d).texture;return o(p,d.mapping)}else{let p=d.image;if(p&&p.height>0){let b=new bc(p.height);return b.fromEquirectangularTexture(i,d),e.set(d,b),d.addEventListener("dispose",l),o(b.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,p=f===Nr||f===sc,b=f===Rs||f===Qs;if(p||b){let m=t.get(d),g=m!==void 0?m.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==g)return n===null&&(n=new Ua(i)),m=p?n.fromEquirectangular(d,m):n.fromCubemap(d,m),m.texture.pmremVersion=d.pmremVersion,t.set(d,m),m.texture;if(m!==void 0)return m.texture;{let v=d.image;return p&&v&&v.height>0||b&&v&&c(v)?(n===null&&(n=new Ua(i)),m=p?n.fromEquirectangular(d):n.fromCubemap(d),m.texture.pmremVersion=d.pmremVersion,t.set(d,m),d.addEventListener("dispose",h),m.texture):null}}}return d}function o(d,f){return f===Nr?d.mapping=Rs:f===sc&&(d.mapping=Qs),d}function c(d){let f=0,p=6;for(let b=0;b<p;b++)d[b]!==void 0&&f++;return f===p}function l(d){let f=d.target;f.removeEventListener("dispose",l);let p=e.get(f);p!==void 0&&(e.delete(f),p.dispose())}function h(d){let f=d.target;f.removeEventListener("dispose",h);let p=t.get(f);p!==void 0&&(t.delete(f),p.dispose())}function u(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function z1(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&hi("WebGLRenderer: "+n+" extension not supported."),s}}}function G1(i,e,t,n){let s={},r=new WeakMap,a=new FinalizationRegistry(p=>delete s[p]);function o(p){c(p.target)}function c(p){p.index!==null&&e.remove(p.index);for(let m in p.attributes)e.remove(p.attributes[m]);p.removeEventListener("dispose",o),delete s[p.id],a.unregister(p);let b=r.get(p);b&&(e.remove(b),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function l(p,b){return s[b.id]!==void 0||(b.addEventListener("dispose",o),s[b.id]=new WeakRef(b),a.register(b,b.id,b),t.memory.geometries++),b}function h(p){let b=p.attributes;for(let m in b)e.update(b[m],i.ARRAY_BUFFER)}function u(p){let b=p.index,m=p.attributes.position,g=0;if(m===void 0)return;let v=b!==null?b.count:m.count-1,M=m.count>=65535?xa:js,_=new M(Math.ceil(v/3)*6,1),S=_.array;if(b!==null){let x=b.array;g=b.version;for(let w=0,I=0;w<v;w+=3){let A=x[w+0],C=x[w+1],N=x[w+2];S[I++]=A,S[I++]=C,S[I++]=C,S[I++]=N,S[I++]=N,S[I++]=A}}else{g=m.version;for(let x=0,w=0;x<v;x+=3){let I=x+0,A=x+1,C=x+2;S[w++]=I,S[w++]=A,S[w++]=A,S[w++]=C,S[w++]=C,S[w++]=I}}_.version=g;let y=r.get(p);y&&e.remove(y),r.set(p,_)}function d(p){let b=r.get(p);if(b){let m=p.index;m!==null&&b.version<m.version&&u(p)}else u(p);return r.get(p)}function f(){for(let p in s){let b=s[p].deref();b!==void 0&&c(b)}}return{get:l,update:h,getWireframeAttribute:d,dispose:f}}function H1(i,e,t){let n;function s(u){n=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function c(u,d){i.drawElements(n,d,r,u*a),t.update(d,n,1)}function l(u,d,f){f!==0&&(i.drawElementsInstanced(n,d,r,u*a,f),t.update(d,n,f))}function h(u,d,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,u,0,f);let b=0;for(let m=0;m<f;m++)b+=d[m];t.update(b,n,1)}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h}function V1(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:Ke("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function W1(i,e,t){let n=new WeakMap,s=new it;function r(a,o,c){let l=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(o);if(d===void 0||d.count!==u){let I=function(){x.dispose(),n.delete(o),o.removeEventListener("dispose",I)};d!==void 0&&d.texture.dispose();let f=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,b=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],v=o.morphAttributes.color||[],M=0;f===!0&&(M=1),p===!0&&(M=2),b===!0&&(M=3);let _=o.attributes.position.count*M,S=1;_>e.maxTextureSize&&(S=Math.ceil(_/e.maxTextureSize),_=e.maxTextureSize);let y=new Float32Array(_*S*4*u),x=new Ao(y,_,S,u);x.type=Kn,x.needsUpdate=!0;let w=M*4;for(let A=0;A<u;A++){let C=m[A],N=g[A],L=v[A],z=_*S*4*A;for(let G=0;G<C.count;G++){let O=G*w;f===!0&&(s.fromBufferAttribute(C,G),y[z+O+0]=s.x,y[z+O+1]=s.y,y[z+O+2]=s.z,y[z+O+3]=0),p===!0&&(s.fromBufferAttribute(N,G),y[z+O+4]=s.x,y[z+O+5]=s.y,y[z+O+6]=s.z,y[z+O+7]=0),b===!0&&(s.fromBufferAttribute(L,G),y[z+O+8]=s.x,y[z+O+9]=s.y,y[z+O+10]=s.z,y[z+O+11]=L.itemSize===4?s.w:1)}}d={count:u,texture:x,size:new ne(_,S)},n.set(o,d),o.addEventListener("dispose",I)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let f=0;for(let b=0;b<l.length;b++)f+=l[b];let p=o.morphTargetsRelative?1:1-f;c.getUniforms().setValue(i,"morphTargetBaseInfluence",p),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function j1(i,e,t,n,s){let r=new WeakMap;function a(l){let h=s.render.frame,u=l.geometry,d=e.get(l,u);if(r.get(d)!==h&&(e.update(d),r.set(d,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==h&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,h))),l.isSkinnedMesh){let f=l.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return d}function o(){r=new WeakMap}function c(l){let h=l.target;h.removeEventListener("dispose",c),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}var q1={[Fd]:"LINEAR_TONE_MAPPING",[Ud]:"REINHARD_TONE_MAPPING",[Od]:"CINEON_TONE_MAPPING",[Bd]:"ACES_FILMIC_TONE_MAPPING",[zd]:"AGX_TONE_MAPPING",[ic]:"NEUTRAL_TONE_MAPPING",[kd]:"CUSTOM_TONE_MAPPING"};function X1(i,e,t,n,s,r){let a=new Wn(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,c=null,l=null,h=new pt;h.setAttribute("position",new Ue([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Ue([0,2,0,0,2,0],2));let u=new Ol({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new ot(h,u),f=new Pr(-1,1,1,-1,0,1),p=null,b=null,m=!1,g,v=null,M=[],_=!1,S=performance.now();this.setSize=function(y,x){a.setSize(y,x),o!==null&&o.setSize(y,x),c!==null&&c.setSize(y,x);for(let w=0;w<M.length;w++){let I=M[w];I.setSize&&I.setSize(y,x)}},this.setEffects=function(y){M=y,_=M.length>0&&M[0].isRenderPass===!0;let x=a.width,w=a.height;M.length>0&&o===null&&(o=new Wn(x,w,{type:Ii,depthBuffer:!1,stencilBuffer:!1}),c=new Wn(x,w,{type:Ii,depthBuffer:!1,stencilBuffer:!1}));let I=s===!0&&M.some(A=>A.needsDepthTexture===!0);I!==(a.depthTexture!==null)&&(I===!0&&l===null&&(l=new _s(x,w),r===!0&&(l.format=$i,l.type=Fr)),a.dispose(),a.depthTexture=I?l:null,a.resolveDepthBuffer=I,a.storeMultisampledDepthBuffer=I);for(let A=0;A<M.length;A++){let C=M[A];C.setSize&&C.setSize(x,w),I&&C.needsDepthTexture===!0&&C.setDepthTexture&&C.setDepthTexture(l)}},this.begin=function(y,x){if(m||y.toneMapping===Ji&&M.length===0)return!1;if(v=x,x!==null){let w=x.width,I=x.height;(a.width!==w||a.height!==I)&&this.setSize(w,I)}return _===!1&&y.setRenderTarget(a),g=y.toneMapping,y.toneMapping=Ji,!0},this.hasRenderPass=function(){return _},this.end=function(y){y.toneMapping=g,m=!0;let x=performance.now(),w=(x-S)/1e3;S=x;let I=a,A=o;for(let C=0;C<M.length;C++){let N=M[C];N.enabled!==!1&&(N.render(y,A,I,w),N.needsSwap!==!1&&(I=A,A=A===o?c:o))}if(p!==y.outputColorSpace||b!==y.toneMapping){p=y.outputColorSpace,b=y.toneMapping,u.defines={},Ye.getTransfer(p)===Rt&&(u.defines.SRGB_TRANSFER="");let C=q1[b];C&&(u.defines[C]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=I.texture,y.setRenderTarget(v),y.render(d,f),v=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),h.dispose(),u.dispose()}}var f0=new Zt,p0=new _s(1,1),m0=new Do(1),g0=new Ao,b0=new Pl,x0=new Io,qg=[],Xg=[],Kg=new Float32Array(16),Yg=new Float32Array(9),Jg=new Float32Array(4);function Ba(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=qg[s];if(r===void 0&&(r=new Float32Array(s),qg[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function mn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function gn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Bh(i,e){let t=Xg[e];t===void 0&&(t=new Int32Array(e),Xg[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function K1(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Y1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(mn(t,e))return;i.uniform2fv(this.addr,e),gn(t,e)}}function J1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(mn(t,e))return;i.uniform3fv(this.addr,e),gn(t,e)}}function Z1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(mn(t,e))return;i.uniform4fv(this.addr,e),gn(t,e)}}function $1(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(mn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),gn(t,e)}else{if(mn(t,n))return;Jg.set(n),i.uniformMatrix2fv(this.addr,!1,Jg),gn(t,n)}}function Q1(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(mn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),gn(t,e)}else{if(mn(t,n))return;Yg.set(n),i.uniformMatrix3fv(this.addr,!1,Yg),gn(t,n)}}function eM(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(mn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),gn(t,e)}else{if(mn(t,n))return;Kg.set(n),i.uniformMatrix4fv(this.addr,!1,Kg),gn(t,n)}}function tM(i,e){let t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function nM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(mn(t,e))return;i.uniform2iv(this.addr,e),gn(t,e)}}function iM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(mn(t,e))return;i.uniform3iv(this.addr,e),gn(t,e)}}function sM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(mn(t,e))return;i.uniform4iv(this.addr,e),gn(t,e)}}function rM(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function aM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(mn(t,e))return;i.uniform2uiv(this.addr,e),gn(t,e)}}function oM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(mn(t,e))return;i.uniform3uiv(this.addr,e),gn(t,e)}}function cM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(mn(t,e))return;i.uniform4uiv(this.addr,e),gn(t,e)}}function kh(i){return i.version===0&&(i.compareFunction=Zd,i.needsUpdate=!0),i}function lM(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=kh(p0):r=f0,t.setTexture2D(e||r,s)}function hM(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||b0,s)}function uM(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=kh(m0):r=x0,t.setTextureCube(e||r,s)}function dM(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||g0,s)}function fM(i){switch(i){case 5126:return K1;case 35664:return Y1;case 35665:return J1;case 35666:return Z1;case 35674:return $1;case 35675:return Q1;case 35676:return eM;case 5124:case 35670:return tM;case 35667:case 35671:return nM;case 35668:case 35672:return iM;case 35669:case 35673:return sM;case 5125:return rM;case 36294:return aM;case 36295:return oM;case 36296:return cM;case 35678:case 36198:case 36298:case 36306:case 35682:return lM;case 35679:case 36299:case 36307:return hM;case 35680:case 36300:case 36308:case 36293:return uM;case 36289:case 36303:case 36311:case 36292:return dM}}function pM(i,e){i.uniform1fv(this.addr,e)}function mM(i,e){let t=Ba(e,this.size,2);i.uniform2fv(this.addr,t)}function gM(i,e){let t=Ba(e,this.size,3);i.uniform3fv(this.addr,t)}function bM(i,e){let t=Ba(e,this.size,4);i.uniform4fv(this.addr,t)}function xM(i,e){let t=Ba(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function vM(i,e){let t=Ba(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function yM(i,e){let t=Ba(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function _M(i,e){i.uniform1iv(this.addr,e)}function MM(i,e){i.uniform2iv(this.addr,e)}function SM(i,e){i.uniform3iv(this.addr,e)}function wM(i,e){i.uniform4iv(this.addr,e)}function EM(i,e){i.uniform1uiv(this.addr,e)}function TM(i,e){i.uniform2uiv(this.addr,e)}function AM(i,e){i.uniform3uiv(this.addr,e)}function RM(i,e){i.uniform4uiv(this.addr,e)}function CM(i,e,t){let n=this.cache,s=e.length,r=Bh(t,s);mn(n,r)||(i.uniform1iv(this.addr,r),gn(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=kh(p0):a=f0;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function PM(i,e,t){let n=this.cache,s=e.length,r=Bh(t,s);mn(n,r)||(i.uniform1iv(this.addr,r),gn(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||b0,r[a])}function IM(i,e,t){let n=this.cache,s=e.length,r=Bh(t,s);mn(n,r)||(i.uniform1iv(this.addr,r),gn(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=kh(m0):a=x0;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function LM(i,e,t){let n=this.cache,s=e.length,r=Bh(t,s);mn(n,r)||(i.uniform1iv(this.addr,r),gn(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||g0,r[a])}function DM(i){switch(i){case 5126:return pM;case 35664:return mM;case 35665:return gM;case 35666:return bM;case 35674:return xM;case 35675:return vM;case 35676:return yM;case 5124:case 35670:return _M;case 35667:case 35671:return MM;case 35668:case 35672:return SM;case 35669:case 35673:return wM;case 5125:return EM;case 36294:return TM;case 36295:return AM;case 36296:return RM;case 35678:case 36198:case 36298:case 36306:case 35682:return CM;case 35679:case 36299:case 36307:return PM;case 35680:case 36300:case 36308:case 36293:return IM;case 36289:case 36303:case 36311:case 36292:return LM}}var df=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=fM(t.type)}},ff=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=DM(t.type)}},pf=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},lf=/(\w+)(\])?(\[|\.)?/g;function Zg(i,e){i.seq.push(e),i.map[e.id]=e}function NM(i,e,t){let n=i.name,s=n.length;for(lf.lastIndex=0;;){let r=lf.exec(n),a=lf.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){Zg(t,l===void 0?new df(o,i,e):new ff(o,i,e));break}else{let u=t.map[o];u===void 0&&(u=new pf(o),Zg(t,u)),t=u}}}var Fa=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),c=e.getUniformLocation(t,o.name);NM(o,c,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function $g(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var FM=37297,UM=0;function OM(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var Qg=new et;function BM(i){Ye._getMatrix(Qg,Ye.workingColorSpace,i);let e=`mat3( ${Qg.elements.map(t=>t.toFixed(4))} )`;switch(Ye.getTransfer(i)){case Eo:return[e,"LinearTransferOETF"];case Rt:return[e,"sRGBTransferOETF"];default:return Ve("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function e0(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+OM(i.getShaderSource(e),o)}else return r}function kM(i,e){let t=BM(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var zM={[Fd]:"Linear",[Ud]:"Reinhard",[Od]:"Cineon",[Bd]:"ACESFilmic",[zd]:"AgX",[ic]:"Neutral",[kd]:"Custom"};function GM(i,e){let t=zM[e];return t===void 0?(Ve("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Nh=new R;function HM(){Ye.getLuminanceCoefficients(Nh);let i=Nh.x.toFixed(4),e=Nh.y.toFixed(4),t=Nh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function VM(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(gc).join(`
`)}function WM(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function jM(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function gc(i){return i!==""}function t0(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function n0(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var qM=/^[ \t]*#include +<([\w\d./]+)>/gm;function mf(i){return i.replace(qM,XM)}function XM(i,e){let t=ft[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return mf(t)}var KM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function i0(i){return i.replace(KM,YM)}function YM(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function s0(i){let e=`precision ${i.precision} float;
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
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var JM={[Ir]:"SHADOWMAP_TYPE_PCF",[Ca]:"SHADOWMAP_TYPE_VSM"};function ZM(i){return JM[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var $M={[Qs]:"ENVMAP_MODE_REFRACTION"};function QM(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":$M[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var eS={[nc]:"ENVMAP_BLENDING_MULTIPLY",[vg]:"ENVMAP_BLENDING_MIX",[yg]:"ENVMAP_BLENDING_ADD"};function tS(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":eS[i.combine]||"ENVMAP_BLENDING_NONE"}function nS(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,c=ZM(t),l=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=QM(t),u=tS(t),d=VM(t),f=WM(r),p=s.createProgram(),b,m,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(b=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(gc).join(`
`),b.length>0&&(b+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(gc).join(`
`),m.length>0&&(m+=`
`)):(b=[s0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(gc).join(`
`),m=[s0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ji?"#define TONE_MAPPING":"",t.toneMapping!==Ji?ft.tonemapping_pars_fragment:"",t.toneMapping!==Ji?GM("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ft.colorspace_pars_fragment,kM("linearToOutputTexel",t.outputColorSpace),HM(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(gc).join(`
`)),a=mf(a),a=t0(a,t),a=n0(a,t),o=mf(o),o=t0(o,t),o=n0(o,t),a=i0(a),o=i0(o),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,b=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+b,m=["#define varying in",t.glslVersion===Qd?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Qd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let v=g+b+a,M=g+m+o,_=$g(s,s.VERTEX_SHADER,v),S=$g(s,s.FRAGMENT_SHADER,M);s.attachShader(p,_),s.attachShader(p,S),t.index0AttributeName!==void 0?s.bindAttribLocation(p,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function y(A){if(i.debug.checkShaderErrors){let C=s.getProgramInfoLog(p)||"",N=s.getShaderInfoLog(_)||"",L=s.getShaderInfoLog(S)||"",z=C.trim(),G=N.trim(),O=L.trim(),k=!0,K=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(k=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,_,S);else{let V=e0(s,_,"vertex"),$=e0(s,S,"fragment");Ke("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+z+`
`+V+`
`+$)}else z!==""?Ve("WebGLProgram: Program Info Log:",z):(G===""||O==="")&&(K=!1);K&&(A.diagnostics={runnable:k,programLog:z,vertexShader:{log:G,prefix:b},fragmentShader:{log:O,prefix:m}})}s.deleteShader(_),s.deleteShader(S),x=new Fa(s,p),w=jM(s,p)}let x;this.getUniforms=function(){return x===void 0&&y(this),x};let w;this.getAttributes=function(){return w===void 0&&y(this),w};let I=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return I===!1&&(I=s.getProgramParameter(p,FM)),I},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=UM++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=_,this.fragmentShader=S,this}var iS=0,gf=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new bf(e),t.set(e,n)),n}},bf=class{constructor(e){this.id=iS++,this.code=e,this.usedTimes=0}};function sS(i){return i===er||i===hc||i===uc}function rS(i,e,t,n,s,r){let a=new ga,o=new gf,c=new Set,l=[],h=new Map,u=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(x){return c.add(x),x===0?"uv":`uv${x}`}function p(x,w,I,A,C,N){let L=A.fog,z=C.geometry,G=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?A.environment:null,O=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,k=e.get(x.envMap||G,O),K=d[x.type],V=n.precision;x.precision!==null&&(V=n.getMaxPrecision(x.precision),V!==x.precision&&Ve("WebGLProgram.getParameters:",x.precision,"not supported, using",V,"instead."));let $=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,fe=$!==void 0?$.length:0,ge=0;z.morphAttributes.position!==void 0&&(ge=1),z.morphAttributes.normal!==void 0&&(ge=2),z.morphAttributes.color!==void 0&&(ge=3);let Le,J,de,H;if(K){let Ce=Yn[K];Le=Ce.vertexShader,J=Ce.fragmentShader}else{Le=x.vertexShader,J=x.fragmentShader;let Ce=o.getVertexShaderStage(x),dt=o.getFragmentShaderStage(x);o.update(x,Ce,dt),de=Ce.id,H=dt.id}let se=i.getRenderTarget(),te=i.state.buffers.depth.getReversed(),oe=C.isInstancedMesh===!0,We=C.isBatchedMesh===!0,ie=!!x.map,Ne=!!x.matcap,me=!!k,q=me&&k.isPMREMTexture===!0,ae=!!x.aoMap,ce=!!x.lightMap,Ee=!!x.bumpMap&&x.wireframe===!1,pe=!!x.normalMap,je=!!x.displacementMap,De=!!x.emissiveMap,$e=!!x.metalnessMap,st=!!x.roughnessMap,bt=x.anisotropy>0,F=x.clearcoat>0,Ot=x.diffuseRoughness>0,at=x.dispersion>0,Lt=x.retroreflectivity>0,xe=x.iridescence>0,jt=x.sheen>0,Xe=x.transmission>0,nt=bt&&!!x.anisotropyMap,P=F&&!!x.clearcoatMap,E=F&&!!x.clearcoatNormalMap,W=F&&!!x.clearcoatRoughnessMap,le=Ot&&!!x.diffuseRoughnessMap,re=xe&&!!x.iridescenceMap,ve=xe&&!!x.iridescenceThicknessMap,_e=jt&&!!x.sheenColorMap,Q=jt&&!!x.sheenRoughnessMap,ee=!!x.specularMap,ye=!!x.specularColorMap,Oe=!!x.specularIntensityMap,D=Xe&&!!x.transmissionMap,Z=Xe&&!!x.thicknessMap,he=!!x.gradientMap,be=!!x.alphaMap,Te=x.alphaTest>0,Re=!!x.alphaHash,Je=!!x.extensions,ue=Ji;x.toneMapped&&(se===null||se.isXRRenderTarget===!0)&&(ue=i.toneMapping);let ut=q?k.isCompressedCubeTexture?k.image[0].mipmaps:k.mipmaps:null,Ge={shaderID:K,shaderType:x.type,shaderName:x.name,vertexShader:Le,fragmentShader:J,defines:x.defines,customVertexShaderID:de,customFragmentShaderID:H,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:V,batching:We,batchingColor:We&&C._colorsTexture!==null,instancing:oe,instancingColor:oe&&C.instanceColor!==null,instancingMorph:oe&&C.morphTexture!==null,outputColorSpace:se===null?i.outputColorSpace:se.isXRRenderTarget===!0?se.texture.colorSpace:Ye.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:ie,matcap:Ne,envMap:me,envMapMode:me&&k.mapping,envMapPMREM:q,envMapMaxLod:q?ut.length-1:null,envMapSize:q?ut[0].width:null,aoMap:ae,lightMap:ce,bumpMap:Ee,normalMap:pe,displacementMap:je,emissiveMap:De,normalMapObjectSpace:pe&&x.normalMapType===wg,normalMapTangentSpace:pe&&x.normalMapType===Na,packedNormalMap:pe&&x.normalMapType===Na&&sS(x.normalMap.format),metalnessMap:$e,roughnessMap:st,anisotropy:bt,anisotropyMap:nt,clearcoat:F,clearcoatMap:P,clearcoatNormalMap:E,clearcoatRoughnessMap:W,diffuseRoughness:Ot,diffuseRoughnessMap:le,dispersion:at,retroreflection:Lt,iridescence:xe,iridescenceMap:re,iridescenceThicknessMap:ve,sheen:jt,sheenColorMap:_e,sheenRoughnessMap:Q,specularMap:ee,specularColorMap:ye,specularIntensityMap:Oe,transmission:Xe,transmissionMap:D,thicknessMap:Z,gradientMap:he,opaque:x.transparent===!1&&x.blending===Pa&&x.alphaToCoverage===!1,alphaMap:be,alphaTest:Te,alphaHash:Re,combine:x.combine,mapUv:ie&&f(x.map.channel),aoMapUv:ae&&f(x.aoMap.channel),lightMapUv:ce&&f(x.lightMap.channel),bumpMapUv:Ee&&f(x.bumpMap.channel),normalMapUv:pe&&f(x.normalMap.channel),displacementMapUv:je&&f(x.displacementMap.channel),emissiveMapUv:De&&f(x.emissiveMap.channel),metalnessMapUv:$e&&f(x.metalnessMap.channel),roughnessMapUv:st&&f(x.roughnessMap.channel),anisotropyMapUv:nt&&f(x.anisotropyMap.channel),clearcoatMapUv:P&&f(x.clearcoatMap.channel),clearcoatNormalMapUv:E&&f(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:W&&f(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:le&&f(x.diffuseRoughnessMap.channel),iridescenceMapUv:re&&f(x.iridescenceMap.channel),iridescenceThicknessMapUv:ve&&f(x.iridescenceThicknessMap.channel),sheenColorMapUv:_e&&f(x.sheenColorMap.channel),sheenRoughnessMapUv:Q&&f(x.sheenRoughnessMap.channel),specularMapUv:ee&&f(x.specularMap.channel),specularColorMapUv:ye&&f(x.specularColorMap.channel),specularIntensityMapUv:Oe&&f(x.specularIntensityMap.channel),transmissionMapUv:D&&f(x.transmissionMap.channel),thicknessMapUv:Z&&f(x.thicknessMap.channel),alphaMapUv:be&&f(x.alphaMap.channel),vertexTangents:!!z.attributes.tangent&&(pe||bt),vertexNormals:!!z.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,pointsUvs:C.isPoints===!0&&!!z.attributes.uv&&(ie||be),fog:!!L,useFog:x.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||z.attributes.normal===void 0&&pe===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:te,skinning:C.isSkinnedMesh===!0,hasPositionAttribute:z.attributes.position!==void 0,morphTargets:z.morphAttributes.position!==void 0,morphNormals:z.morphAttributes.normal!==void 0,morphColors:z.morphAttributes.color!==void 0,morphTargetsCount:fe,morphTextureStride:ge,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbeGrids:N.filter(Ce=>Ce.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&I.length>0,shadowMapType:i.shadowMap.type,toneMapping:ue,decodeVideoTexture:ie&&x.map.isVideoTexture===!0&&Ye.getTransfer(x.map.colorSpace)===Rt,decodeVideoTextureEmissive:De&&x.emissiveMap.isVideoTexture===!0&&Ye.getTransfer(x.emissiveMap.colorSpace)===Rt,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===St,flipSided:x.side===Tn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:Je&&x.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Je&&x.extensions.multiDraw===!0||We)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Ge.vertexUv1s=c.has(1),Ge.vertexUv2s=c.has(2),Ge.vertexUv3s=c.has(3),c.clear(),Ge}function b(x){let w=[];if(x.shaderID?w.push(x.shaderID):(w.push(x.customVertexShaderID),w.push(x.customFragmentShaderID)),x.defines!==void 0)for(let I in x.defines)w.push(I),w.push(x.defines[I]);return x.isRawShaderMaterial===!1&&(m(w,x),g(w,x)),w.push(x.customProgramCacheKey),w.join()}function m(x,w){x.push(w.precision),x.push(w.outputColorSpace),x.push(w.envMapMode),x.push(w.envMapPMREM),x.push(w.envMapMaxLod),x.push(w.envMapSize),x.push(w.mapUv),x.push(w.alphaMapUv),x.push(w.lightMapUv),x.push(w.aoMapUv),x.push(w.bumpMapUv),x.push(w.normalMapUv),x.push(w.displacementMapUv),x.push(w.emissiveMapUv),x.push(w.metalnessMapUv),x.push(w.roughnessMapUv),x.push(w.anisotropyMapUv),x.push(w.clearcoatMapUv),x.push(w.clearcoatNormalMapUv),x.push(w.clearcoatRoughnessMapUv),x.push(w.diffuseRoughnessMapUv),x.push(w.iridescenceMapUv),x.push(w.iridescenceThicknessMapUv),x.push(w.sheenColorMapUv),x.push(w.sheenRoughnessMapUv),x.push(w.specularMapUv),x.push(w.specularColorMapUv),x.push(w.specularIntensityMapUv),x.push(w.transmissionMapUv),x.push(w.thicknessMapUv),x.push(w.combine),x.push(w.fogExp2),x.push(w.sizeAttenuation),x.push(w.morphTargetsCount),x.push(w.numSunLights),x.push(w.numDirLights),x.push(w.numPointLights),x.push(w.numSpotLights),x.push(w.numSpotLightMaps),x.push(w.numHemiLights),x.push(w.numRectAreaLights),x.push(w.numSunLightShadows),x.push(w.numDirLightShadows),x.push(w.numPointLightShadows),x.push(w.numSpotLightShadows),x.push(w.numSpotLightShadowsWithMaps),x.push(w.numLightProbeGrids),x.push(w.shadowMapType),x.push(w.toneMapping),x.push(w.numClippingPlanes),x.push(w.numClipIntersection),x.push(w.depthPacking)}function g(x,w){a.disableAll(),w.instancing&&a.enable(0),w.instancingColor&&a.enable(1),w.instancingMorph&&a.enable(2),w.matcap&&a.enable(3),w.envMap&&a.enable(4),w.normalMapObjectSpace&&a.enable(5),w.normalMapTangentSpace&&a.enable(6),w.clearcoat&&a.enable(7),w.iridescence&&a.enable(8),w.alphaTest&&a.enable(9),w.vertexColors&&a.enable(10),w.vertexAlphas&&a.enable(11),w.vertexUv1s&&a.enable(12),w.vertexUv2s&&a.enable(13),w.vertexUv3s&&a.enable(14),w.vertexTangents&&a.enable(15),w.anisotropy&&a.enable(16),w.alphaHash&&a.enable(17),w.batching&&a.enable(18),w.dispersion&&a.enable(19),w.retroreflection&&a.enable(24),w.diffuseRoughness&&a.enable(25),w.batchingColor&&a.enable(20),w.gradientMap&&a.enable(21),w.packedNormalMap&&a.enable(22),w.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reversedDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),w.numLightProbeGrids>0&&a.enable(22),w.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function v(x){let w=d[x.type],I;if(w){let A=Yn[w];I=pc.clone(A.uniforms)}else I=x.uniforms;return I}function M(x,w){let I=h.get(w);return I!==void 0?++I.usedTimes:(I=new nS(i,w,x,s),l.push(I),h.set(w,I)),I}function _(x){if(--x.usedTimes===0){let w=l.indexOf(x);l[w]=l[l.length-1],l.pop(),h.delete(x.cacheKey),x.destroy()}}function S(x){o.remove(x)}function y(){o.dispose()}return{getParameters:p,getProgramCacheKey:b,getUniforms:v,acquireProgram:M,releaseProgram:_,releaseShaderCache:S,programs:l,dispose:y}}function aS(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,c){i.get(a)[o]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function oS(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function r0(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function a0(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function o(d,f,p,b,m,g){let v=i[e];return v===void 0?(v={id:d.id,object:d,geometry:f,material:p,materialVariant:a(d),groupOrder:b,renderOrder:d.renderOrder,z:m,group:g},i[e]=v):(v.id=d.id,v.object=d,v.geometry=f,v.material=p,v.materialVariant=a(d),v.groupOrder=b,v.renderOrder=d.renderOrder,v.z=m,v.group=g),e++,v}function c(d,f,p,b,m,g,v){v.reversedDepth===!0&&(m=-m);let M=o(d,f,p,b,m,g);p.transmission>0?n.push(M):p.transparent===!0?s.push(M):t.push(M)}function l(d,f,p,b,m,g){let v=o(d,f,p,b,m,g);p.transmission>0?n.unshift(v):p.transparent===!0?s.unshift(v):t.unshift(v)}function h(d,f){t.length>1&&t.sort(d||oS),n.length>1&&n.sort(f||r0),s.length>1&&s.sort(f||r0)}function u(){for(let d=e,f=i.length;d<f;d++){let p=i[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:c,unshift:l,finish:u,sort:h}}function cS(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new a0,i.set(n,[a])):s>=r.length?(a=new a0,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function lS(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new R,color:new Ae};break;case"SpotLight":t={position:new R,direction:new R,color:new Ae,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new R,color:new Ae,distance:0,decay:0};break;case"HemisphereLight":t={direction:new R,skyColor:new Ae,groundColor:new Ae};break;case"RectAreaLight":t={color:new Ae,position:new R,halfWidth:new R,halfHeight:new R};break}return i[e.id]=t,t}}}function hS(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ne};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ne};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ne,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var uS=0;function dS(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function fS(i){let e=new lS,t=hS(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new R,r=new Ie,a=new Ie;function o(l){let h=0,u=0,d=0,f=0,p=0,b=0,m=0,g=0,v=0,M=0,_=0,S=0,y=0,x=0,w=0,I=0;l.sort(dS);for(let C=0,N=l.length;C<N;C++){let L=l[C],z=L.color,G=L.intensity,O=L.distance,k=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===er?k=L.shadow.map.texture:k=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)h+=z.r*G,u+=z.g*G,d+=z.b*G;else if(L.isSunLight){let K=e.get(L);if(K.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let V=L.shadow,$=t.get(L);$.shadowIntensity=V.intensity,$.shadowBias=V.bias,$.shadowNormalBias=V.normalBias,$.shadowRadius=V.radius,$.shadowMapSize.copy(V.mapSize).multiply(V.getFrameExtents()),n.sunShadow[p]=$,n.sunShadowMap[p]=k;let fe=V.getViewportCount();for(let ge=0;ge<fe;ge++)n.sunShadowMatrix[b+ge]=V.getMatrix(ge),n.sunShadowCascade[b+ge]=V._cascadeData[ge];b+=fe,p++}n.sun[f]=K,f++}else if(L.isDirectionalLight){let K=e.get(L);if(K.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let V=L.shadow,$=t.get(L);$.shadowIntensity=V.intensity,$.shadowBias=V.bias,$.shadowNormalBias=V.normalBias,$.shadowRadius=V.radius,$.shadowMapSize=V.mapSize,n.directionalShadow[m]=$,n.directionalShadowMap[m]=k,n.directionalShadowMatrix[m]=L.shadow.matrix,S++}n.directional[m]=K,m++}else if(L.isSpotLight){let K=e.get(L);K.position.setFromMatrixPosition(L.matrixWorld),K.color.copy(z).multiplyScalar(G),K.distance=O,K.coneCos=Math.cos(L.angle),K.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),K.decay=L.decay,n.spot[v]=K;let V=L.shadow;if(L.map&&(n.spotLightMap[w]=L.map,w++,V.updateMatrices(L),L.castShadow&&I++),n.spotLightMatrix[v]=V.matrix,L.castShadow){let $=t.get(L);$.shadowIntensity=V.intensity,$.shadowBias=V.bias,$.shadowNormalBias=V.normalBias,$.shadowRadius=V.radius,$.shadowMapSize=V.mapSize,n.spotShadow[v]=$,n.spotShadowMap[v]=k,x++}v++}else if(L.isRectAreaLight){let K=e.get(L);K.color.copy(z).multiplyScalar(G),K.halfWidth.set(L.width*.5,0,0),K.halfHeight.set(0,L.height*.5,0),n.rectArea[M]=K,M++}else if(L.isPointLight){let K=e.get(L);if(K.color.copy(L.color).multiplyScalar(L.intensity),K.distance=L.distance,K.decay=L.decay,L.castShadow){let V=L.shadow,$=t.get(L);$.shadowIntensity=V.intensity,$.shadowBias=V.bias,$.shadowNormalBias=V.normalBias,$.shadowRadius=V.radius,$.shadowMapSize=V.mapSize,$.shadowCameraNear=V.camera.near,$.shadowCameraFar=V.camera.far,n.pointShadow[g]=$,n.pointShadowMap[g]=k,n.pointShadowMatrix[g]=L.shadow.matrix,y++}n.point[g]=K,g++}else if(L.isHemisphereLight){let K=e.get(L);K.skyColor.copy(L.color).multiplyScalar(G),K.groundColor.copy(L.groundColor).multiplyScalar(G),n.hemi[_]=K,_++}}M>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=we.LTC_FLOAT_1,n.rectAreaLTC2=we.LTC_FLOAT_2):(n.rectAreaLTC1=we.LTC_HALF_1,n.rectAreaLTC2=we.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let A=n.hash;(A.sunLength!==f||A.directionalLength!==m||A.pointLength!==g||A.spotLength!==v||A.rectAreaLength!==M||A.hemiLength!==_||A.numSunShadows!==p||A.numDirectionalShadows!==S||A.numPointShadows!==y||A.numSpotShadows!==x||A.numSpotMaps!==w)&&(n.sun.length=f,n.directional.length=m,n.spot.length=v,n.rectArea.length=M,n.point.length=g,n.hemi.length=_,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=b,n.sunShadowCascade.length=b,n.directionalShadow.length=S,n.directionalShadowMap.length=S,n.directionalShadowMatrix.length=S,n.pointShadow.length=y,n.pointShadowMap.length=y,n.pointShadowMatrix.length=y,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+w-I,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=I,A.sunLength=f,A.directionalLength=m,A.pointLength=g,A.spotLength=v,A.rectAreaLength=M,A.hemiLength=_,A.numSunShadows=p,A.numDirectionalShadows=S,A.numPointShadows=y,A.numSpotShadows=x,A.numSpotMaps=w,n.version=uS++)}function c(l,h){let u=0,d=0,f=0,p=0,b=0,m=0,g=h.matrixWorldInverse;for(let v=0,M=l.length;v<M;v++){let _=l[v];if(_.isSunLight){let S=n.sun[u];S.direction.setFromMatrixPosition(_.matrixWorld),S.direction.transformDirection(g),u++}else if(_.isDirectionalLight){let S=n.directional[d];S.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(g),d++}else if(_.isSpotLight){let S=n.spot[p];S.position.setFromMatrixPosition(_.matrixWorld),S.position.applyMatrix4(g),S.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(g),p++}else if(_.isRectAreaLight){let S=n.rectArea[b];S.position.setFromMatrixPosition(_.matrixWorld),S.position.applyMatrix4(g),a.identity(),r.copy(_.matrixWorld),r.premultiply(g),a.extractRotation(r),S.halfWidth.set(_.width*.5,0,0),S.halfHeight.set(0,_.height*.5,0),S.halfWidth.applyMatrix4(a),S.halfHeight.applyMatrix4(a),b++}else if(_.isPointLight){let S=n.point[f];S.position.setFromMatrixPosition(_.matrixWorld),S.position.applyMatrix4(g),f++}else if(_.isHemisphereLight){let S=n.hemi[m];S.direction.setFromMatrixPosition(_.matrixWorld),S.direction.transformDirection(g),m++}}}return{setup:o,setupView:c,state:n}}function o0(i){let e=new fS(i),t=[],n=[],s=[];function r(u){h.camera=u,t.length=0,n.length=0,s.length=0}function a(u){u.isLightProbeGrid?s.push(u):t.push(u)}function o(u){n.push(u)}function c(){e.setup(t),s.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function l(u){e.setupView(t,u)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:c,setupLightsView:l,pushLight:a,pushShadow:o}}function pS(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new o0(i),e.set(s,[o])):r>=a.length?(o=new o0(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var mS=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,gS=`uniform sampler2D shadow_pass;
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
}`,bS=[new R(1,0,0),new R(-1,0,0),new R(0,1,0),new R(0,-1,0),new R(0,0,1),new R(0,0,-1)],xS=[new R(0,-1,0),new R(0,-1,0),new R(0,0,1),new R(0,0,-1),new R(0,-1,0),new R(0,-1,0)],c0=new Ie,mc=new R,hf=new R;function vS(i,e,t){let n=new qs,s=new ne,r=new ne,a=new it,o=new Bl,c=new kl,l={},h=t.maxTextureSize,u={[pi]:Tn,[Tn]:pi,[St]:St},d=new fi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ne},radius:{value:4}},vertexShader:mS,fragmentShader:gS}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let p=new pt;p.setAttribute("position",new Nt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new ot(p,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ir;let g=this.type;this.render=function(y,x,w){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||y.length===0)return;this.type===eg&&(Ve("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ir);let I=i.getRenderTarget(),A=i.getActiveCubeFace(),C=i.getActiveMipmapLevel(),N=i.state;N.setBlending(Lr),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);let L=g!==this.type;L&&x.traverse(function(z){z.material&&(Array.isArray(z.material)?z.material.forEach(G=>G.needsUpdate=!0):z.material.needsUpdate=!0)});for(let z=0,G=y.length;z<G;z++){let O=y[z],k=O.shadow;if(k===void 0){Ve("WebGLShadowMap:",O,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;s.copy(k.mapSize);let K=k.getFrameExtents();s.multiply(K),r.copy(k.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/K.x),s.x=r.x*K.x,k.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/K.y),s.y=r.y*K.y,k.mapSize.y=r.y));let V=i.state.buffers.depth.getReversed();if(k.camera._reversedDepth=V,k.map===null||L===!0){if(k.map!==null&&(k.map.depthTexture!==null&&(k.map.depthTexture.dispose(),k.map.depthTexture=null),k.map.dispose()),this.type===Ca){if(O.isPointLight){Ve("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}k.map=new Wn(s.x,s.y,{format:er,type:Ii,minFilter:dn,magFilter:dn,generateMipmaps:!1}),k.map.texture.name=O.name+".shadowMap",k.map.depthTexture=new _s(s.x,s.y,Kn),k.map.depthTexture.name=O.name+".shadowMapDepth",k.map.depthTexture.format=Hi,k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=Ut,k.map.depthTexture.magFilter=Ut}else O.isPointLight?(k.map=new bc(s.x),k.map.depthTexture=new Do(s.x,Pi)):(k.map=new Wn(s.x,s.y),k.map.depthTexture=new _s(s.x,s.y,Pi)),k.map.depthTexture.name=O.name+".shadowMap",k.map.depthTexture.format=Hi,this.type===Ir?(k.map.depthTexture.compareFunction=V?Jd:Yd,k.map.depthTexture.minFilter=dn,k.map.depthTexture.magFilter=dn):(k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=Ut,k.map.depthTexture.magFilter=Ut);k.camera.updateProjectionMatrix()}k.map.isWebGLCubeRenderTarget!==!0&&(k.map.width!==s.x||k.map.height!==s.y)&&k.map.setSize(s.x,s.y);let $=k.map.isWebGLCubeRenderTarget?6:k.getViewportCount();O.isPointLight!==!0&&k.updateMatrices(O,w);let fe=(k.camera.layers.mask&4294967294)!==0?k.camera.layers:w.layers;for(let ge=0;ge<$;ge++){let Le=k.getCamera(ge);if(O.isPointLight){let J=k.camera,de=k.matrix,H=O.distance||J.far;H!==J.far&&(J.far=H,J.updateProjectionMatrix()),mc.setFromMatrixPosition(O.matrixWorld),J.position.copy(mc),hf.copy(J.position),hf.add(bS[ge]),J.up.copy(xS[ge]),J.lookAt(hf),J.updateMatrixWorld(),de.makeTranslation(-mc.x,-mc.y,-mc.z),c0.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),k._frustum.setFromProjectionMatrix(c0,J.coordinateSystem,J.reversedDepth)}if(k.map.isWebGLCubeRenderTarget)i.setRenderTarget(k.map,ge),i.clear();else{ge===0&&(i.setRenderTarget(k.map),i.clear());let J=k.getViewport(ge);a.set(r.x*J.x,r.y*J.y,r.x*J.z,r.y*J.w),N.viewport(a)}n=k.getFrustum(ge),_(x,w,Le,O,fe,this.type)}k.isPointLightShadow!==!0&&this.type===Ca&&v(k,w),k.needsUpdate=!1}g=this.type,m.needsUpdate=!1,i.setRenderTarget(I,A,C)};function v(y,x){let w=e.update(b);d.defines.VSM_SAMPLES!==y.blurSamples&&(d.defines.VSM_SAMPLES=y.blurSamples,f.defines.VSM_SAMPLES=y.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),y.mapPass===null?y.mapPass=new Wn(s.x,s.y,{format:er,type:Ii}):(y.mapPass.width!==y.map.width||y.mapPass.height!==y.map.height)&&y.mapPass.setSize(y.map.width,y.map.height),d.uniforms.shadow_pass.value=y.map.depthTexture,d.uniforms.resolution.value.set(y.map.width,y.map.height),d.uniforms.radius.value=y.radius,i.setRenderTarget(y.mapPass),i.clear(),i.renderBufferDirect(x,null,w,d,b,null),f.uniforms.shadow_pass.value=y.mapPass.texture,f.uniforms.resolution.value.set(y.map.width,y.map.height),f.uniforms.radius.value=y.radius,i.setRenderTarget(y.map),i.clear(),i.renderBufferDirect(x,null,w,f,b,null)}function M(y,x,w,I){let A=null,C=w.isPointLight===!0?y.customDistanceMaterial:y.customDepthMaterial;if(C!==void 0)A=C;else if(A=w.isPointLight===!0?c:o,i.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let N=A.uuid,L=x.uuid,z=l[N];z===void 0&&(z={},l[N]=z);let G=z[L];G===void 0&&(G=A.clone(),z[L]=G,x.addEventListener("dispose",S)),A=G}if(A.visible=x.visible,A.wireframe=x.wireframe,I===Ca?A.side=x.shadowSide!==null?x.shadowSide:x.side:A.side=x.shadowSide!==null?x.shadowSide:u[x.side],A.alphaMap=x.alphaMap,A.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,A.map=x.map,A.clipShadows=x.clipShadows,A.clippingPlanes=x.clippingPlanes,A.clipIntersection=x.clipIntersection,A.displacementMap=x.displacementMap,A.displacementScale=x.displacementScale,A.displacementBias=x.displacementBias,A.wireframeLinewidth=x.wireframeLinewidth,A.linewidth=x.linewidth,w.isPointLight===!0&&A.isMeshDistanceMaterial===!0){let N=i.properties.get(A);N.light=w}return A}function _(y,x,w,I,A,C){if(y.visible===!1)return;if(y.layers.test(A)&&(y.isMesh||y.isLine||y.isPoints)&&(y.castShadow||y.receiveShadow&&C===Ca)&&(!y.frustumCulled||y.intersectsFrustum(n))){y.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,y.matrixWorld);let z=e.update(y),G=y.material;if(Array.isArray(G)){let O=z.groups;for(let k=0,K=O.length;k<K;k++){let V=O[k],$=G[V.materialIndex];if($&&$.visible){let fe=M(y,$,I,C);y.onBeforeShadow(i,y,x,w,z,fe,V),i.renderBufferDirect(w,null,z,fe,y,V),y.onAfterShadow(i,y,x,w,z,fe,V)}}}else if(G.visible){let O=M(y,G,I,C);y.onBeforeShadow(i,y,x,w,z,O,null),i.renderBufferDirect(w,null,z,O,y,null),y.onAfterShadow(i,y,x,w,z,O,null)}}let L=y.children;for(let z=0,G=L.length;z<G;z++)_(L[z],x,w,I,A,C)}function S(y){y.target.removeEventListener("dispose",S);for(let w in l){let I=l[w],A=y.target.uuid;A in I&&(I[A].dispose(),delete I[A])}}}function yS(i,e){function t(){let D=!1,Z=new it,he=null,be=new it(0,0,0,0);return{setMask:function(Te){he!==Te&&!D&&(i.colorMask(Te,Te,Te,Te),he=Te)},setLocked:function(Te){D=Te},setClear:function(Te,Re,Je,ue,ut){ut===!0&&(Te*=ue,Re*=ue,Je*=ue),Z.set(Te,Re,Je,ue),be.equals(Z)===!1&&(i.clearColor(Te,Re,Je,ue),be.copy(Z))},reset:function(){D=!1,he=null,be.set(-1,0,0,0)}}}function n(){let D=!1,Z=!1,he=null,be=null,Te=null;return{setReversed:function(Re){if(Z!==Re){let Je=e.get("EXT_clip_control");Re?Je.clipControlEXT(Je.LOWER_LEFT_EXT,Je.ZERO_TO_ONE_EXT):Je.clipControlEXT(Je.LOWER_LEFT_EXT,Je.NEGATIVE_ONE_TO_ONE_EXT),Z=Re;let ue=Te;Te=null,this.setClear(ue)}},getReversed:function(){return Z},setTest:function(Re){Re?te(i.DEPTH_TEST):oe(i.DEPTH_TEST)},setMask:function(Re){he!==Re&&!D&&(i.depthMask(Re),he=Re)},setFunc:function(Re){if(Z&&(Re=Ng[Re]),be!==Re){switch(Re){case _l:i.depthFunc(i.NEVER);break;case Ml:i.depthFunc(i.ALWAYS);break;case Sl:i.depthFunc(i.LESS);break;case ha:i.depthFunc(i.LEQUAL);break;case wl:i.depthFunc(i.EQUAL);break;case El:i.depthFunc(i.GEQUAL);break;case Tl:i.depthFunc(i.GREATER);break;case Al:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}be=Re}},setLocked:function(Re){D=Re},setClear:function(Re){Te!==Re&&(Te=Re,Z&&(Re=1-Re),i.clearDepth(Re))},reset:function(){D=!1,he=null,be=null,Te=null,Z=!1}}}function s(){let D=!1,Z=null,he=null,be=null,Te=null,Re=null,Je=null,ue=null,ut=null;return{setTest:function(Ge){D||(Ge?te(i.STENCIL_TEST):oe(i.STENCIL_TEST))},setMask:function(Ge){Z!==Ge&&!D&&(i.stencilMask(Ge),Z=Ge)},setFunc:function(Ge,Ce,dt){(he!==Ge||be!==Ce||Te!==dt)&&(i.stencilFunc(Ge,Ce,dt),he=Ge,be=Ce,Te=dt)},setOp:function(Ge,Ce,dt){(Re!==Ge||Je!==Ce||ue!==dt)&&(i.stencilOp(Ge,Ce,dt),Re=Ge,Je=Ce,ue=dt)},setLocked:function(Ge){D=Ge},setClear:function(Ge){ut!==Ge&&(i.clearStencil(Ge),ut=Ge)},reset:function(){D=!1,Z=null,he=null,be=null,Te=null,Re=null,Je=null,ue=null,ut=null}}}let r=new t,a=new n,o=new s,c={},l=new WeakMap,h={},u={},d={},f=new WeakMap,p=[],b=null,m=!1,g=null,v=null,M=null,_=null,S=null,y=null,x=null,w=new Ae(0,0,0),I=0,A=!1,C=null,N=null,L=null,z=null,G=null,O=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,K=0,V=i.getParameter(i.VERSION);V.indexOf("WebGL")!==-1?(K=parseFloat(/^WebGL (\d)/.exec(V)[1]),k=K>=1):V.indexOf("OpenGL ES")!==-1&&(K=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),k=K>=2);let $=null,fe={},ge=i.getParameter(i.SCISSOR_BOX),Le=i.getParameter(i.VIEWPORT),J=new it().fromArray(ge),de=new it().fromArray(Le);function H(D,Z,he,be){let Te=new Uint8Array(4),Re=i.createTexture();i.bindTexture(D,Re),i.texParameteri(D,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(D,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Je=0;Je<he;Je++)D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY?i.texImage3D(Z,0,i.RGBA,1,1,be,0,i.RGBA,i.UNSIGNED_BYTE,Te):i.texImage2D(Z+Je,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Te);return Re}let se={};se[i.TEXTURE_2D]=H(i.TEXTURE_2D,i.TEXTURE_2D,1),se[i.TEXTURE_CUBE_MAP]=H(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),se[i.TEXTURE_2D_ARRAY]=H(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),se[i.TEXTURE_3D]=H(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),te(i.DEPTH_TEST),a.setFunc(ha),pe(!1),je(Cd),te(i.CULL_FACE),ce(Lr);function te(D){h[D]!==!0&&(i.enable(D),h[D]=!0)}function oe(D){h[D]!==!1&&(i.disable(D),h[D]=!1)}function We(D,Z){return D===i.FRAMEBUFFER?d[i.DRAW_FRAMEBUFFER]===Z&&d[i.READ_FRAMEBUFFER]===Z?!1:(i.bindFramebuffer(i.FRAMEBUFFER,Z),d[i.DRAW_FRAMEBUFFER]=Z,d[i.READ_FRAMEBUFFER]=Z,!0):d[D]===Z?!1:(i.bindFramebuffer(D,Z),d[D]=Z,!0)}function ie(D){return D===i.FRAMEBUFFER&&(D=i.DRAW_FRAMEBUFFER),d[D]||null}function Ne(D,Z){let he=p,be=!1;if(D){he=f.get(Z),he===void 0&&(he=[],f.set(Z,he));let Te=D.textures;if(he.length!==Te.length||he[0]!==i.COLOR_ATTACHMENT0){for(let Re=0,Je=Te.length;Re<Je;Re++)he[Re]=i.COLOR_ATTACHMENT0+Re;he.length=Te.length,be=!0}}else he[0]!==i.BACK&&(he[0]=i.BACK,be=!0);be&&i.drawBuffers(he)}function me(D){return b!==D?(i.useProgram(D),b=D,!0):!1}let q={[Dr]:i.FUNC_ADD,[ng]:i.FUNC_SUBTRACT,[ig]:i.FUNC_REVERSE_SUBTRACT};q[sg]=i.MIN,q[rg]=i.MAX;let ae={[ag]:i.ZERO,[og]:i.ONE,[cg]:i.SRC_COLOR,[Dd]:i.SRC_ALPHA,[pg]:i.SRC_ALPHA_SATURATE,[dg]:i.DST_COLOR,[hg]:i.DST_ALPHA,[lg]:i.ONE_MINUS_SRC_COLOR,[Nd]:i.ONE_MINUS_SRC_ALPHA,[fg]:i.ONE_MINUS_DST_COLOR,[ug]:i.ONE_MINUS_DST_ALPHA,[mg]:i.CONSTANT_COLOR,[gg]:i.ONE_MINUS_CONSTANT_COLOR,[bg]:i.CONSTANT_ALPHA,[xg]:i.ONE_MINUS_CONSTANT_ALPHA};function ce(D,Z,he,be,Te,Re,Je,ue,ut,Ge){if(D===Lr){m===!0&&(oe(i.BLEND),m=!1);return}if(m===!1&&(te(i.BLEND),m=!0),D!==tg){if(D!==g||Ge!==A){if((v!==Dr||S!==Dr)&&(i.blendEquation(i.FUNC_ADD),v=Dr,S=Dr),Ge)switch(D){case Pa:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Pd:i.blendFunc(i.ONE,i.ONE);break;case Id:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Ld:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Ke("WebGLState: Invalid blending: ",D);break}else switch(D){case Pa:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Pd:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Id:Ke("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ld:Ke("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ke("WebGLState: Invalid blending: ",D);break}M=null,_=null,y=null,x=null,w.set(0,0,0),I=0,g=D,A=Ge}return}Te=Te||Z,Re=Re||he,Je=Je||be,(Z!==v||Te!==S)&&(i.blendEquationSeparate(q[Z],q[Te]),v=Z,S=Te),(he!==M||be!==_||Re!==y||Je!==x)&&(i.blendFuncSeparate(ae[he],ae[be],ae[Re],ae[Je]),M=he,_=be,y=Re,x=Je),(ue.equals(w)===!1||ut!==I)&&(i.blendColor(ue.r,ue.g,ue.b,ut),w.copy(ue),I=ut),g=D,A=!1}function Ee(D,Z){D.side===St?oe(i.CULL_FACE):te(i.CULL_FACE);let he=D.side===Tn;Z&&(he=!he),pe(he),D.blending===Pa&&D.transparent===!1?ce(Lr):ce(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),a.setFunc(D.depthFunc),a.setTest(D.depthTest),a.setMask(D.depthWrite),r.setMask(D.colorWrite);let be=D.stencilWrite;o.setTest(be),be&&(o.setMask(D.stencilWriteMask),o.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),o.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),$e(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?te(i.SAMPLE_ALPHA_TO_COVERAGE):oe(i.SAMPLE_ALPHA_TO_COVERAGE)}function pe(D){C!==D&&(D?i.frontFace(i.CW):i.frontFace(i.CCW),C=D)}function je(D){D!==$m?(te(i.CULL_FACE),D!==N&&(D===Cd?i.cullFace(i.BACK):D===Qm?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):oe(i.CULL_FACE),N=D}function De(D){D!==L&&(k&&i.lineWidth(D),L=D)}function $e(D,Z,he){D?(te(i.POLYGON_OFFSET_FILL),(z!==Z||G!==he)&&(z=Z,G=he,a.getReversed()&&(Z=-Z,he=-he),i.polygonOffset(Z,he))):oe(i.POLYGON_OFFSET_FILL)}function st(D){D?te(i.SCISSOR_TEST):oe(i.SCISSOR_TEST)}function bt(D){D===void 0&&(D=i.TEXTURE0+O-1),$!==D&&(i.activeTexture(D),$=D)}function F(D,Z,he){he===void 0&&($===null?he=i.TEXTURE0+O-1:he=$);let be=fe[he];be===void 0&&(be={type:void 0,texture:void 0},fe[he]=be),(be.type!==D||be.texture!==Z)&&($!==he&&(i.activeTexture(he),$=he),i.bindTexture(D,Z||se[D]),be.type=D,be.texture=Z)}function Ot(){let D=fe[$];D!==void 0&&D.type!==void 0&&(i.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function at(){try{i.compressedTexImage2D(...arguments)}catch(D){Ke("WebGLState:",D)}}function Lt(){try{i.compressedTexImage3D(...arguments)}catch(D){Ke("WebGLState:",D)}}function xe(){try{i.texSubImage2D(...arguments)}catch(D){Ke("WebGLState:",D)}}function jt(){try{i.texSubImage3D(...arguments)}catch(D){Ke("WebGLState:",D)}}function Xe(){try{i.compressedTexSubImage2D(...arguments)}catch(D){Ke("WebGLState:",D)}}function nt(){try{i.compressedTexSubImage3D(...arguments)}catch(D){Ke("WebGLState:",D)}}function P(){try{i.texStorage2D(...arguments)}catch(D){Ke("WebGLState:",D)}}function E(){try{i.texStorage3D(...arguments)}catch(D){Ke("WebGLState:",D)}}function W(){try{i.texImage2D(...arguments)}catch(D){Ke("WebGLState:",D)}}function le(){try{i.texImage3D(...arguments)}catch(D){Ke("WebGLState:",D)}}function re(D){return u[D]!==void 0?u[D]:i.getParameter(D)}function ve(D,Z){u[D]!==Z&&(i.pixelStorei(D,Z),u[D]=Z)}function _e(D){J.equals(D)===!1&&(i.scissor(D.x,D.y,D.z,D.w),J.copy(D))}function Q(D){de.equals(D)===!1&&(i.viewport(D.x,D.y,D.z,D.w),de.copy(D))}function ee(D,Z){let he=l.get(Z);he===void 0&&(he=new WeakMap,l.set(Z,he));let be=he.get(D);be===void 0&&(be=i.getUniformBlockIndex(Z,D.name),i.uniformBlockBinding(Z,be,be),he.set(D,be))}function ye(D,Z,he){let Te=l.get(Z).get(D);c[Te]!==he&&(i.bindBufferBase(i.UNIFORM_BUFFER,Te,he),c[Te]=he)}function Oe(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},u={},$=null,fe={},d={},c={},f=new WeakMap,p=[],b=null,m=!1,g=null,v=null,M=null,_=null,S=null,y=null,x=null,w=new Ae(0,0,0),I=0,A=!1,C=null,N=null,L=null,z=null,G=null,J.set(0,0,i.canvas.width,i.canvas.height),de.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:te,disable:oe,bindFramebuffer:We,getBoundFramebuffer:ie,drawBuffers:Ne,useProgram:me,setBlending:ce,setMaterial:Ee,setFlipSided:pe,setCullFace:je,setLineWidth:De,setPolygonOffset:$e,setScissorTest:st,activeTexture:bt,bindTexture:F,unbindTexture:Ot,compressedTexImage2D:at,compressedTexImage3D:Lt,texImage2D:W,texImage3D:le,pixelStorei:ve,getParameter:re,updateUBOMapping:ee,uniformBlockBinding:ye,texStorage2D:P,texStorage3D:E,texSubImage2D:xe,texSubImage3D:jt,compressedTexSubImage2D:Xe,compressedTexSubImage3D:nt,scissor:_e,viewport:Q,reset:Oe}}function _S(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new ne,h=new WeakMap,u=new Set,d,f=new WeakMap,p=new Set,b=new FinalizationRegistry(P=>p.delete(P)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(P,E){return m?new OffscreenCanvas(P,E):fa("canvas")}function v(P,E,W){let le=1,re=nt(P);if((re.width>W||re.height>W)&&(le=W/Math.max(re.width,re.height)),le<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let ve=Math.floor(le*re.width),_e=Math.floor(le*re.height);d===void 0&&(d=g(ve,_e));let Q=E?g(ve,_e):d;return Q.width=ve,Q.height=_e,Q.getContext("2d").drawImage(P,0,0,ve,_e),Ve("WebGLRenderer: Texture has been resized from ("+re.width+"x"+re.height+") to ("+ve+"x"+_e+")."),Q}else return"data"in P&&Ve("WebGLRenderer: Image in DataTexture is too big ("+re.width+"x"+re.height+")."),P;return P}function M(P){return P.type===Kn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:P.generateMipmaps}function _(P){i.generateMipmap(P)}function S(P){return P.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?i.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function y(P,E,W,le,re,ve=!1){if(P!==null){if(i[P]!==void 0)return i[P];Ve("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let _e;le&&(_e=e.get("EXT_texture_norm16"),_e||Ve("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Q=E;if(E===i.RED&&(W===i.FLOAT&&(Q=i.R32F),W===i.HALF_FLOAT&&(Q=i.R16F),W===i.UNSIGNED_BYTE&&(Q=i.R8),W===i.UNSIGNED_SHORT&&_e&&(Q=_e.R16_EXT),W===i.SHORT&&_e&&(Q=_e.R16_SNORM_EXT)),E===i.RED_INTEGER&&(W===i.UNSIGNED_BYTE&&(Q=i.R8UI),W===i.UNSIGNED_SHORT&&(Q=i.R16UI),W===i.UNSIGNED_INT&&(Q=i.R32UI),W===i.BYTE&&(Q=i.R8I),W===i.SHORT&&(Q=i.R16I),W===i.INT&&(Q=i.R32I)),E===i.RG&&(W===i.FLOAT&&(Q=i.RG32F),W===i.HALF_FLOAT&&(Q=i.RG16F),W===i.UNSIGNED_BYTE&&(Q=i.RG8),W===i.UNSIGNED_SHORT&&_e&&(Q=_e.RG16_EXT),W===i.SHORT&&_e&&(Q=_e.RG16_SNORM_EXT)),E===i.RG_INTEGER&&(W===i.UNSIGNED_BYTE&&(Q=i.RG8UI),W===i.UNSIGNED_SHORT&&(Q=i.RG16UI),W===i.UNSIGNED_INT&&(Q=i.RG32UI),W===i.BYTE&&(Q=i.RG8I),W===i.SHORT&&(Q=i.RG16I),W===i.INT&&(Q=i.RG32I)),E===i.RGB_INTEGER&&(W===i.UNSIGNED_BYTE&&(Q=i.RGB8UI),W===i.UNSIGNED_SHORT&&(Q=i.RGB16UI),W===i.UNSIGNED_INT&&(Q=i.RGB32UI),W===i.BYTE&&(Q=i.RGB8I),W===i.SHORT&&(Q=i.RGB16I),W===i.INT&&(Q=i.RGB32I)),E===i.RGBA_INTEGER&&(W===i.UNSIGNED_BYTE&&(Q=i.RGBA8UI),W===i.UNSIGNED_SHORT&&(Q=i.RGBA16UI),W===i.UNSIGNED_INT&&(Q=i.RGBA32UI),W===i.BYTE&&(Q=i.RGBA8I),W===i.SHORT&&(Q=i.RGBA16I),W===i.INT&&(Q=i.RGBA32I)),E===i.RGB&&(W===i.UNSIGNED_SHORT&&_e&&(Q=_e.RGB16_EXT),W===i.SHORT&&_e&&(Q=_e.RGB16_SNORM_EXT),W===i.UNSIGNED_INT_5_9_9_9_REV&&(Q=i.RGB9_E5),W===i.UNSIGNED_INT_10F_11F_11F_REV&&(Q=i.R11F_G11F_B10F)),E===i.RGBA){let ee=ve?Eo:Ye.getTransfer(re);W===i.FLOAT&&(Q=i.RGBA32F),W===i.HALF_FLOAT&&(Q=i.RGBA16F),W===i.UNSIGNED_BYTE&&(Q=ee===Rt?i.SRGB8_ALPHA8:i.RGBA8),W===i.UNSIGNED_SHORT&&_e&&(Q=_e.RGBA16_EXT),W===i.SHORT&&_e&&(Q=_e.RGBA16_SNORM_EXT),W===i.UNSIGNED_SHORT_4_4_4_4&&(Q=i.RGBA4),W===i.UNSIGNED_SHORT_5_5_5_1&&(Q=i.RGB5_A1)}return(Q===i.R16F||Q===i.R32F||Q===i.RG16F||Q===i.RG32F||Q===i.RGBA16F||Q===i.RGBA32F)&&e.get("EXT_color_buffer_float"),Q}function x(P,E){let W;return P?E===null||E===Pi||E===Fr?W=i.DEPTH24_STENCIL8:E===Kn?W=i.DEPTH32F_STENCIL8:E===La&&(W=i.DEPTH24_STENCIL8,Ve("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===Pi||E===Fr?W=i.DEPTH_COMPONENT24:E===Kn?W=i.DEPTH_COMPONENT32F:E===La&&(W=i.DEPTH_COMPONENT16),W}function w(P,E){return M(P)===!0||P.isFramebufferTexture&&P.minFilter!==Ut&&P.minFilter!==dn?Math.log2(Math.max(E.width,E.height))+1:P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?E.mipmaps.length:1}function I(P){let E=new WeakRef(P);n.get(P).__ref=E,p.add(E),b.register(P,E,E)}function A(P){let E=n.get(P).__ref;E!==void 0&&(p.delete(E),b.unregister(E))}function C(P){L(P.target)}function N(P){z(P.target)}function L(P){P.removeEventListener("dispose",C),A(P),O(P),P.isVideoTexture&&h.delete(P),P.isHTMLTexture&&u.delete(P)}function z(P){P.removeEventListener("dispose",N),A(P),K(P)}function G(){for(let P of p){let E=P.deref();E!==void 0&&(E.isRenderTarget===!0?z(E):L(E))}p.clear(),u.clear()}function O(P){let E=n.get(P);if(E.__webglInit===void 0)return;let W=P.source,le=f.get(W);if(le){let re=le[E.__cacheKey];re.usedTimes--,re.usedTimes===0&&k(P),Object.keys(le).length===0&&f.delete(W)}n.remove(P)}function k(P){let E=n.get(P);i.deleteTexture(E.__webglTexture);let W=P.source,le=f.get(W);delete le[E.__cacheKey],a.memory.textures--}function K(P){let E=n.get(P);E.__depthDisposeCallback&&E.__depthDisposeCallback();let W=P.depthTexture;if(W&&W.renderTarget===P&&L(W),P.isWebGLCubeRenderTarget)for(let re=0;re<6;re++){if(Array.isArray(E.__webglFramebuffer[re]))for(let ve=0;ve<E.__webglFramebuffer[re].length;ve++)i.deleteFramebuffer(E.__webglFramebuffer[re][ve]);else i.deleteFramebuffer(E.__webglFramebuffer[re]);E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer[re])}else{if(Array.isArray(E.__webglFramebuffer))for(let re=0;re<E.__webglFramebuffer.length;re++)i.deleteFramebuffer(E.__webglFramebuffer[re]);else i.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&i.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let re=0;re<E.__webglColorRenderbuffer.length;re++)E.__webglColorRenderbuffer[re]&&i.deleteRenderbuffer(E.__webglColorRenderbuffer[re]);E.__webglDepthRenderbuffer&&i.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let le=P.textures;for(let re=0,ve=le.length;re<ve;re++){let _e=n.get(le[re]);_e.__webglTexture&&(i.deleteTexture(_e.__webglTexture),a.memory.textures--),n.remove(le[re])}n.remove(P)}let V=0;function $(){V=0}function fe(){return V}function ge(P){V=P}function Le(){let P=V;return P>=s.maxTextures&&Ve("WebGLTextures: Trying to use "+(P+1)+" texture units while this GPU supports only "+s.maxTextures),V+=1,P}function J(P){let E=[];return E.push(P.wrapS),E.push(P.wrapT),E.push(P.wrapR||0),E.push(P.magFilter),E.push(P.minFilter),E.push(P.anisotropy),E.push(P.internalFormat),E.push(P.format),E.push(P.type),E.push(P.generateMipmaps),E.push(P.mipmapsAutoUpdate),E.push(P.premultiplyAlpha),E.push(P.flipY),E.push(P.unpackAlignment),E.push(P.colorSpace),E.join()}function de(P,E){let W=n.get(P);if(P.isVideoTexture&&jt(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&W.__version!==P.version){let le=P.image;if(le===null)Ve("WebGLRenderer: Texture marked for update but no image data found.");else if(le.complete===!1)Ve("WebGLRenderer: Texture marked for update but image is incomplete");else{ce(W,P,E);return}}else P.isExternalTexture&&(W.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,W.__webglTexture,i.TEXTURE0+E)}function H(P,E){let W=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&W.__version!==P.version){ce(W,P,E);return}else P.isExternalTexture&&(W.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,W.__webglTexture,i.TEXTURE0+E)}function se(P,E){let W=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&W.__version!==P.version){ce(W,P,E);return}t.bindTexture(i.TEXTURE_3D,W.__webglTexture,i.TEXTURE0+E)}function te(P,E){let W=n.get(P);if(P.version>0&&W.__version!==P.version){Ee(W,P,E);return}t.bindTexture(i.TEXTURE_CUBE_MAP,W.__webglTexture,i.TEXTURE0+E)}let oe={[ai]:i.REPEAT,[Vn]:i.CLAMP_TO_EDGE,[ua]:i.MIRRORED_REPEAT},We={[Ut]:i.NEAREST,[Ia]:i.NEAREST_MIPMAP_NEAREST,[rc]:i.NEAREST_MIPMAP_LINEAR,[dn]:i.LINEAR,[Kl]:i.LINEAR_MIPMAP_NEAREST,[Zi]:i.LINEAR_MIPMAP_LINEAR},ie={[Tg]:i.NEVER,[Zd]:i.ALWAYS,[Ag]:i.LESS,[Yd]:i.LEQUAL,[Rg]:i.EQUAL,[Jd]:i.GEQUAL,[Cg]:i.GREATER,[Pg]:i.NOTEQUAL};function Ne(P,E){let W=E.magFilter,le=E.minFilter;if(E.type===Kn&&E.format!==Hi&&E.format!==$i&&e.has("OES_texture_float_linear")===!1&&((W!==Ut||le!==Ut&&le!==Ia)&&hi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),W=Ut,le=le!==Ut&&le!==dn&&E.mipmaps.length>0?Ia:Ut),i.texParameteri(P,i.TEXTURE_WRAP_S,oe[E.wrapS]),i.texParameteri(P,i.TEXTURE_WRAP_T,oe[E.wrapT]),(P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY)&&i.texParameteri(P,i.TEXTURE_WRAP_R,oe[E.wrapR]),i.texParameteri(P,i.TEXTURE_MAG_FILTER,We[W]),i.texParameteri(P,i.TEXTURE_MIN_FILTER,We[le]),E.compareFunction&&(i.texParameteri(P,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(P,i.TEXTURE_COMPARE_FUNC,ie[E.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===Ut||E.minFilter!==rc&&E.minFilter!==Zi||E.type===Kn&&e.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||n.get(E).__currentAnisotropy){let re=e.get("EXT_texture_filter_anisotropic");i.texParameterf(P,re.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,s.getMaxAnisotropy())),n.get(E).__currentAnisotropy=E.anisotropy}}}function me(P,E){let W=!1;P.__webglInit===void 0&&(P.__webglInit=!0,E.addEventListener("dispose",C),I(E));let le=E.source,re=f.get(le);re===void 0&&(re={},f.set(le,re));let ve=J(E);if(ve!==P.__cacheKey){re[ve]===void 0&&(re[ve]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,W=!0),re[ve].usedTimes++;let _e=re[P.__cacheKey];_e!==void 0&&(re[P.__cacheKey].usedTimes--,_e.usedTimes===0&&k(E)),P.__cacheKey=ve,P.__webglTexture=re[ve].texture}return W}function q(P,E,W){return Math.floor(Math.floor(P/W)/E)}function ae(P,E,W,le){let ve=P.updateRanges;if(ve.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,E.width,E.height,W,le,E.data);else{ve.sort((Oe,D)=>Oe.start-D.start);let _e=0;for(let Oe=1;Oe<ve.length;Oe++){let D=ve[_e],Z=ve[Oe],he=D.start+D.count,be=q(Z.start,E.width,4),Te=q(D.start,E.width,4);Z.start<=he+1&&be===Te&&q(Z.start+Z.count-1,E.width,4)===be?D.count=Math.max(D.count,Z.start+Z.count-D.start):(++_e,ve[_e]=Z)}ve.length=_e+1;let Q=t.getParameter(i.UNPACK_ROW_LENGTH),ee=t.getParameter(i.UNPACK_SKIP_PIXELS),ye=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,E.width);for(let Oe=0,D=ve.length;Oe<D;Oe++){let Z=ve[Oe],he=Math.floor(Z.start/4),be=Math.ceil(Z.count/4),Te=he%E.width,Re=Math.floor(he/E.width),Je=be,ue=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,Te),t.pixelStorei(i.UNPACK_SKIP_ROWS,Re),t.texSubImage2D(i.TEXTURE_2D,0,Te,Re,Je,ue,W,le,E.data)}P.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,Q),t.pixelStorei(i.UNPACK_SKIP_PIXELS,ee),t.pixelStorei(i.UNPACK_SKIP_ROWS,ye)}}function ce(P,E,W){let le=i.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(le=i.TEXTURE_2D_ARRAY),E.isData3DTexture&&(le=i.TEXTURE_3D);let re=me(P,E),ve=E.source;t.bindTexture(le,P.__webglTexture,i.TEXTURE0+W);let _e=n.get(ve);if(ve.version!==_e.__version||re===!0){if(t.activeTexture(i.TEXTURE0+W),(typeof ImageBitmap<"u"&&E.image instanceof ImageBitmap)===!1){let ue=Ye.getPrimaries(Ye.workingColorSpace),ut=E.colorSpace===Cs?null:Ye.getPrimaries(E.colorSpace),Ge=E.colorSpace===Cs||ue===ut?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ge)}t.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment);let ee=v(E.image,!1,s.maxTextureSize);ee=Xe(E,ee);let ye=r.convert(E.format,E.colorSpace),Oe=r.convert(E.type),D=y(E.internalFormat,ye,Oe,E.normalized,E.colorSpace,E.isVideoTexture);Ne(le,E);let Z,he=E.mipmaps,be=E.isVideoTexture!==!0,Te=_e.__version===void 0||re===!0,Re=ve.dataReady,Je=w(E,ee);if(E.isDepthTexture)D=x(E.format===$i,E.type),Te&&(be?t.texStorage2D(i.TEXTURE_2D,1,D,ee.width,ee.height):t.texImage2D(i.TEXTURE_2D,0,D,ee.width,ee.height,0,ye,Oe,null));else if(E.isDataTexture)if(he.length>0){be&&Te&&t.texStorage2D(i.TEXTURE_2D,Je,D,he[0].width,he[0].height);for(let ue=0,ut=he.length;ue<ut;ue++)Z=he[ue],be?Re&&t.texSubImage2D(i.TEXTURE_2D,ue,0,0,Z.width,Z.height,ye,Oe,Z.data):t.texImage2D(i.TEXTURE_2D,ue,D,Z.width,Z.height,0,ye,Oe,Z.data);E.generateMipmaps=!1}else be?(Te&&t.texStorage2D(i.TEXTURE_2D,Je,D,ee.width,ee.height),Re&&ae(E,ee,ye,Oe)):t.texImage2D(i.TEXTURE_2D,0,D,ee.width,ee.height,0,ye,Oe,ee.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){be&&Te&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Je,D,he[0].width,he[0].height,ee.depth);for(let ue=0,ut=he.length;ue<ut;ue++)if(Z=he[ue],E.format!==mi)if(ye!==null)if(be){if(Re)if(E.layerUpdates.size>0){let Ge=cf(Z.width,Z.height,E.format,E.type);for(let Ce of E.layerUpdates){let dt=Z.data.subarray(Ce*Ge/Z.data.BYTES_PER_ELEMENT,(Ce+1)*Ge/Z.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ue,0,0,Ce,Z.width,Z.height,1,ye,dt)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ue,0,0,0,Z.width,Z.height,ee.depth,ye,Z.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ue,D,Z.width,Z.height,ee.depth,0,Z.data,0,0);else Ve("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else be?Re&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ue,0,0,0,Z.width,Z.height,ee.depth,ye,Oe,Z.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ue,D,Z.width,Z.height,ee.depth,0,ye,Oe,Z.data);E.layerUpdates.size>0&&E.clearLayerUpdates()}else{be&&Te&&t.texStorage2D(i.TEXTURE_2D,Je,D,he[0].width,he[0].height);for(let ue=0,ut=he.length;ue<ut;ue++)Z=he[ue],E.format!==mi?ye!==null?be?Re&&t.compressedTexSubImage2D(i.TEXTURE_2D,ue,0,0,Z.width,Z.height,ye,Z.data):t.compressedTexImage2D(i.TEXTURE_2D,ue,D,Z.width,Z.height,0,Z.data):Ve("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):be?Re&&t.texSubImage2D(i.TEXTURE_2D,ue,0,0,Z.width,Z.height,ye,Oe,Z.data):t.texImage2D(i.TEXTURE_2D,ue,D,Z.width,Z.height,0,ye,Oe,Z.data)}else if(E.isDataArrayTexture)if(be){if(Te&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Je,D,ee.width,ee.height,ee.depth),Re)if(E.layerUpdates.size>0){let ue=cf(ee.width,ee.height,E.format,E.type);for(let ut of E.layerUpdates){let Ge=ee.data.subarray(ut*ue/ee.data.BYTES_PER_ELEMENT,(ut+1)*ue/ee.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ut,ee.width,ee.height,1,ye,Oe,Ge)}E.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ee.width,ee.height,ee.depth,ye,Oe,ee.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,D,ee.width,ee.height,ee.depth,0,ye,Oe,ee.data);else if(E.isData3DTexture)be?(Te&&t.texStorage3D(i.TEXTURE_3D,Je,D,ee.width,ee.height,ee.depth),Re&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ee.width,ee.height,ee.depth,ye,Oe,ee.data)):t.texImage3D(i.TEXTURE_3D,0,D,ee.width,ee.height,ee.depth,0,ye,Oe,ee.data);else if(E.isFramebufferTexture){if(Te)if(be)t.texStorage2D(i.TEXTURE_2D,Je,D,ee.width,ee.height);else{let ue=ee.width,ut=ee.height;for(let Ge=0;Ge<Je;Ge++)t.texImage2D(i.TEXTURE_2D,Ge,D,ue,ut,0,ye,Oe,null),ue>>=1,ut>>=1}}else if(E.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let ue=i.canvas;if(ue.getAttribute("content")!=="drawable"&&ue.setAttribute("content","drawable"),ee.hasAttribute("drawable")||ee.setAttribute("drawable",""),ee.parentNode!==ue){ue.appendChild(ee),u.add(E),ue.onpaint=dt=>{let nn=dt.changedElements;for(let yi of u)nn.includes(yi.image)&&(yi.needsUpdate=!0)},ue.requestPaint();return}let ut;try{ut=ue.getElementImageDefaultSize(ee)}catch(dt){if(dt.name!=="InvalidStateError")throw dt;ue.requestPaint();return}let Ge=Math.ceil(ut.width),Ce=Math.ceil(ut.height);if(Ge===0||Ce===0)return;(Te||P.__width!==Ge||P.__height!==Ce)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Ge,Ce,0,i.RGBA,i.UNSIGNED_BYTE,null),P.__width=Ge,P.__height=Ce),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,ee,{width:Ge,height:Ce}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(he.length>0){if(be&&Te){let ue=nt(he[0]);t.texStorage2D(i.TEXTURE_2D,Je,D,ue.width,ue.height)}for(let ue=0,ut=he.length;ue<ut;ue++)Z=he[ue],be?Re&&t.texSubImage2D(i.TEXTURE_2D,ue,0,0,ye,Oe,Z):t.texImage2D(i.TEXTURE_2D,ue,D,ye,Oe,Z);E.generateMipmaps=!1}else if(be){if(Te){let ue=nt(ee);t.texStorage2D(i.TEXTURE_2D,Je,D,ue.width,ue.height)}Re&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ye,Oe,ee)}else t.texImage2D(i.TEXTURE_2D,0,D,ye,Oe,ee);M(E)&&E.mipmapsAutoUpdate===!0&&_(le),_e.__version=ve.version,E.onUpdate&&E.onUpdate(E)}P.__version=E.version}function Ee(P,E,W){if(E.image.length!==6)return;let le=me(P,E),re=E.source;t.bindTexture(i.TEXTURE_CUBE_MAP,P.__webglTexture,i.TEXTURE0+W);let ve=n.get(re);if(re.version!==ve.__version||le===!0){t.activeTexture(i.TEXTURE0+W);let _e=Ye.getPrimaries(Ye.workingColorSpace),Q=E.colorSpace===Cs?null:Ye.getPrimaries(E.colorSpace),ee=E.colorSpace===Cs||_e===Q?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ee);let ye=E.isCompressedTexture||E.image[0].isCompressedTexture,Oe=E.image[0]&&E.image[0].isDataTexture,D=[];for(let Ce=0;Ce<6;Ce++)!ye&&!Oe?D[Ce]=v(E.image[Ce],!0,s.maxCubemapSize):D[Ce]=Oe?E.image[Ce].image:E.image[Ce],D[Ce]=Xe(E,D[Ce]);let Z=D[0],he=r.convert(E.format,E.colorSpace),be=r.convert(E.type),Te=y(E.internalFormat,he,be,E.normalized,E.colorSpace),Re=E.isVideoTexture!==!0,Je=ve.__version===void 0||le===!0,ue=re.dataReady,ut=w(E,Z);Ne(i.TEXTURE_CUBE_MAP,E);let Ge;if(E.isDepthTexture){if(Te=x(E.format===$i,E.type),Je)if(Re)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,Te,Z.width,Z.height);else for(let Ce=0;Ce<6;Ce++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,0,Te,Z.width,Z.height,0,he,be,null)}else if(ye){Re&&Je&&t.texStorage2D(i.TEXTURE_CUBE_MAP,ut,Te,Z.width,Z.height);for(let Ce=0;Ce<6;Ce++){Ge=D[Ce].mipmaps;for(let dt=0;dt<Ge.length;dt++){let nn=Ge[dt];E.format!==mi?he!==null?Re?ue&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,dt,0,0,nn.width,nn.height,he,nn.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,dt,Te,nn.width,nn.height,0,nn.data):Ve("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Re?ue&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,dt,0,0,nn.width,nn.height,he,be,nn.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,dt,Te,nn.width,nn.height,0,he,be,nn.data)}}}else{if(Ge=E.mipmaps,Re&&Je){Ge.length>0&&ut++;let Ce=nt(D[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,ut,Te,Ce.width,Ce.height)}for(let Ce=0;Ce<6;Ce++)if(Oe){Re?ue&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,0,0,0,D[Ce].width,D[Ce].height,he,be,D[Ce].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,0,Te,D[Ce].width,D[Ce].height,0,he,be,D[Ce].data);for(let dt=0;dt<Ge.length;dt++){let yi=Ge[dt].image[Ce].image;Re?ue&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,dt+1,0,0,yi.width,yi.height,he,be,yi.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,dt+1,Te,yi.width,yi.height,0,he,be,yi.data)}}else{Re?ue&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,0,0,0,he,be,D[Ce]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,0,Te,he,be,D[Ce]);for(let dt=0;dt<Ge.length;dt++){let nn=Ge[dt];Re?ue&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,dt+1,0,0,he,be,nn.image[Ce]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,dt+1,Te,he,be,nn.image[Ce])}}}M(E)&&E.mipmapsAutoUpdate===!0&&_(i.TEXTURE_CUBE_MAP),ve.__version=re.version,E.onUpdate&&E.onUpdate(E)}P.__version=E.version}function pe(P,E,W,le,re,ve){let _e=r.convert(W.format,W.colorSpace),Q=r.convert(W.type),ee=y(W.internalFormat,_e,Q,W.normalized,W.colorSpace),ye=n.get(E),Oe=n.get(W);if(Oe.__renderTarget=E,!ye.__hasExternalTextures){let D=Math.max(1,E.width>>ve),Z=Math.max(1,E.height>>ve);re===i.TEXTURE_3D||re===i.TEXTURE_2D_ARRAY?t.texImage3D(re,ve,ee,D,Z,E.depth,0,_e,Q,null):t.texImage2D(re,ve,ee,D,Z,0,_e,Q,null)}t.bindFramebuffer(i.FRAMEBUFFER,P),xe(E)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,le,re,Oe.__webglTexture,0,Lt(E)):(re===i.TEXTURE_2D||re>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&re<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,le,re,Oe.__webglTexture,ve),t.bindFramebuffer(i.FRAMEBUFFER,null)}function je(P,E,W){if(i.bindRenderbuffer(i.RENDERBUFFER,P),E.depthBuffer){let le=E.depthTexture,re=le&&le.isDepthTexture?le.type:null,ve=x(E.stencilBuffer,re),_e=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;xe(E)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Lt(E),ve,E.width,E.height):W?i.renderbufferStorageMultisample(i.RENDERBUFFER,Lt(E),ve,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,ve,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,_e,i.RENDERBUFFER,P)}else{let le=E.textures;for(let re=0;re<le.length;re++){let ve=le[re],_e=r.convert(ve.format,ve.colorSpace),Q=r.convert(ve.type),ee=y(ve.internalFormat,_e,Q,ve.normalized,ve.colorSpace);xe(E)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Lt(E),ee,E.width,E.height):W?i.renderbufferStorageMultisample(i.RENDERBUFFER,Lt(E),ee,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,ee,E.width,E.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function De(P,E,W){let le=E.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,P),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let re=n.get(E.depthTexture);re.__renderTarget=E;let ve=le?E.depthTexture.image[0]:E.depthTexture.image;(!re.__webglTexture||ve.width!==E.width||ve.height!==E.height)&&(ve.width=E.width,ve.height=E.height,E.depthTexture.needsUpdate=!0),le?te(E.depthTexture,0):de(E.depthTexture,0);let _e=re.__webglTexture,Q=Lt(E),ee=le?i.TEXTURE_CUBE_MAP_POSITIVE_X+W:i.TEXTURE_2D,ye=E.depthTexture.format===$i?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(E.depthTexture.format===Hi)xe(E)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ye,ee,_e,0,Q):i.framebufferTexture2D(i.FRAMEBUFFER,ye,ee,_e,0);else if(E.depthTexture.format===$i)xe(E)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ye,ee,_e,0,Q):i.framebufferTexture2D(i.FRAMEBUFFER,ye,ee,_e,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function $e(P){let E=n.get(P),W=P.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==P.depthTexture){let le=P.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),le){let re=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,le.removeEventListener("dispose",re)};le.addEventListener("dispose",re),E.__depthDisposeCallback=re}E.__boundDepthTexture=le}if(P.depthTexture&&!E.__autoAllocateDepthBuffer)if(W)for(let le=0;le<6;le++)De(E.__webglFramebuffer[le],P,le);else P.texture.mipmaps.length>0?De(E.__webglFramebuffer[0],P,0):De(E.__webglFramebuffer,P,0);else if(W){E.__webglDepthbuffer=[];for(let le=0;le<6;le++)if(t.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[le]),E.__webglDepthbuffer[le]===void 0)E.__webglDepthbuffer[le]=i.createRenderbuffer(),je(E.__webglDepthbuffer[le],P,!1);else{let re=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ve=E.__webglDepthbuffer[le];i.bindRenderbuffer(i.RENDERBUFFER,ve),i.framebufferRenderbuffer(i.FRAMEBUFFER,re,i.RENDERBUFFER,ve)}}else if(P.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=i.createRenderbuffer(),je(E.__webglDepthbuffer,P,!1);else{let re=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ve=E.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ve),i.framebufferRenderbuffer(i.FRAMEBUFFER,re,i.RENDERBUFFER,ve)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function st(P,E,W){let le=n.get(P);E!==void 0&&pe(le.__webglFramebuffer,P,P.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),W!==void 0&&$e(P)}function bt(P){let E=P.texture,W=n.get(P),le=n.get(E);P.addEventListener("dispose",N),I(P);let re=P.textures,ve=P.isWebGLCubeRenderTarget===!0,_e=re.length>1;if(_e||(le.__webglTexture===void 0&&(le.__webglTexture=i.createTexture()),le.__version=E.version,a.memory.textures++),ve){W.__webglFramebuffer=[];for(let Q=0;Q<6;Q++)if(E.mipmaps.length>0){W.__webglFramebuffer[Q]=[];for(let ee=0;ee<E.mipmaps.length;ee++)W.__webglFramebuffer[Q][ee]=i.createFramebuffer()}else W.__webglFramebuffer[Q]=i.createFramebuffer()}else{if(E.mipmaps.length>0){W.__webglFramebuffer=[];for(let Q=0;Q<E.mipmaps.length;Q++)W.__webglFramebuffer[Q]=i.createFramebuffer()}else W.__webglFramebuffer=i.createFramebuffer();if(_e)for(let Q=0,ee=re.length;Q<ee;Q++){let ye=n.get(re[Q]);ye.__webglTexture===void 0&&(ye.__webglTexture=i.createTexture(),a.memory.textures++)}if(P.samples>0&&xe(P)===!1){W.__webglMultisampledFramebuffer=i.createFramebuffer(),W.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let Q=0;Q<re.length;Q++){let ee=re[Q];W.__webglColorRenderbuffer[Q]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,W.__webglColorRenderbuffer[Q]);let ye=r.convert(ee.format,ee.colorSpace),Oe=r.convert(ee.type),D=y(ee.internalFormat,ye,Oe,ee.normalized,ee.colorSpace,P.isXRRenderTarget===!0),Z=Lt(P);i.renderbufferStorageMultisample(i.RENDERBUFFER,Z,D,P.width,P.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Q,i.RENDERBUFFER,W.__webglColorRenderbuffer[Q])}i.bindRenderbuffer(i.RENDERBUFFER,null),P.depthBuffer&&(W.__webglDepthRenderbuffer=i.createRenderbuffer(),je(W.__webglDepthRenderbuffer,P,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ve){t.bindTexture(i.TEXTURE_CUBE_MAP,le.__webglTexture),Ne(i.TEXTURE_CUBE_MAP,E);for(let Q=0;Q<6;Q++)if(E.mipmaps.length>0)for(let ee=0;ee<E.mipmaps.length;ee++)pe(W.__webglFramebuffer[Q][ee],P,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ee);else pe(W.__webglFramebuffer[Q],P,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0);M(E)?_(i.TEXTURE_CUBE_MAP):E.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),t.unbindTexture()}else if(_e){for(let Q=0,ee=re.length;Q<ee;Q++){let ye=re[Q],Oe=n.get(ye),D=i.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(D=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(D,Oe.__webglTexture),Ne(D,ye),pe(W.__webglFramebuffer,P,ye,i.COLOR_ATTACHMENT0+Q,D,0),M(ye)&&_(D)}t.unbindTexture()}else{let Q=i.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(Q=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Q,le.__webglTexture),Ne(Q,E),E.mipmaps.length>0)for(let ee=0;ee<E.mipmaps.length;ee++)pe(W.__webglFramebuffer[ee],P,E,i.COLOR_ATTACHMENT0,Q,ee);else pe(W.__webglFramebuffer,P,E,i.COLOR_ATTACHMENT0,Q,0);M(E)?_(Q):E.mipmaps.length>0&&i.texParameteri(Q,i.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),t.unbindTexture()}P.depthBuffer&&$e(P)}function F(P){let E=P.textures;for(let W=0,le=E.length;W<le;W++){let re=E[W];if(M(re)&&re.mipmapsAutoUpdate===!0){let ve=S(P),_e=n.get(re).__webglTexture;t.bindTexture(ve,_e),_(ve),t.unbindTexture()}}}let Ot=[];function at(P){if(P.samples>0){if(xe(P)===!1){let E=P.textures,W=P.width,le=P.height,re=i.COLOR_BUFFER_BIT,ve=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,_e=n.get(P),Q=E.length>1;if(Q)for(let ye=0;ye<E.length;ye++)t.bindFramebuffer(i.FRAMEBUFFER,_e.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ye,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,_e.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ye,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,_e.__webglMultisampledFramebuffer),P.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,_e.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,_e.__webglFramebuffer);for(let ye=0;ye<E.length;ye++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(re|=i.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(re|=i.STENCIL_BUFFER_BIT)),Q){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,_e.__webglColorRenderbuffer[ye]);let Oe=n.get(E[ye]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Oe,0)}i.blitFramebuffer(0,0,W,le,0,0,W,le,re,i.NEAREST),c===!0&&(Ot.length=0,Ot.push(i.COLOR_ATTACHMENT0+ye),P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&Ot.push(ve),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Ot))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Q)for(let ye=0;ye<E.length;ye++){t.bindFramebuffer(i.FRAMEBUFFER,_e.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ye,i.RENDERBUFFER,_e.__webglColorRenderbuffer[ye]);let Oe=n.get(E[ye]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,_e.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ye,i.TEXTURE_2D,Oe,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,_e.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&c){let E=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[E])}}}function Lt(P){return Math.min(s.maxSamples,P.samples)}function xe(P){let E=n.get(P);return P.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function jt(P){let E=a.render.frame;h.get(P)!==E&&(h.set(P,E),P.update())}function Xe(P,E){let W=P.colorSpace,le=P.format,re=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||W!==Jt&&W!==Cs&&(Ye.getTransfer(W)===Rt?(le!==mi||re!==ei)&&Ve("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ke("WebGLTextures: Unsupported texture color space:",W)),E}function nt(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(l.width=P.naturalWidth||P.width,l.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(l.width=P.displayWidth,l.height=P.displayHeight):(l.width=P.width,l.height=P.height),l}this.allocateTextureUnit=Le,this.resetTextureUnits=$,this.getTextureUnits=fe,this.setTextureUnits=ge,this.setTexture2D=de,this.setTexture2DArray=H,this.setTexture3D=se,this.setTextureCube=te,this.rebindTextures=st,this.setupRenderTarget=bt,this.updateRenderTargetMipmap=F,this.updateMultisampleRenderTarget=at,this.setupDepthRenderbuffer=$e,this.setupFrameBufferTexture=pe,this.useMultisampledRTT=xe,this.dispose=G}function MS(i,e){function t(n,s=Cs){let r,a=Ye.getTransfer(s);if(n===ei)return i.UNSIGNED_BYTE;if(n===Jl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Zl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Wd)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===jd)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Hd)return i.BYTE;if(n===Vd)return i.SHORT;if(n===La)return i.UNSIGNED_SHORT;if(n===Yl)return i.INT;if(n===Pi)return i.UNSIGNED_INT;if(n===Kn)return i.FLOAT;if(n===Ii)return i.HALF_FLOAT;if(n===qd)return i.ALPHA;if(n===Xd)return i.RGB;if(n===mi)return i.RGBA;if(n===Hi)return i.DEPTH_COMPONENT;if(n===$i)return i.DEPTH_STENCIL;if(n===$l)return i.RED;if(n===Ql)return i.RED_INTEGER;if(n===er)return i.RG;if(n===eh)return i.RG_INTEGER;if(n===th)return i.RGBA_INTEGER;if(n===ac||n===oc||n===cc||n===lc)if(a===Rt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ac)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===oc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===cc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===lc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ac)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===oc)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===cc)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===lc)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===nh||n===ih||n===sh||n===rh)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===nh)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ih)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===sh)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===rh)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ah||n===oh||n===ch||n===lh||n===hh||n===hc||n===uh)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===ah||n===oh)return a===Rt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===ch)return a===Rt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===lh)return r.COMPRESSED_R11_EAC;if(n===hh)return r.COMPRESSED_SIGNED_R11_EAC;if(n===hc)return r.COMPRESSED_RG11_EAC;if(n===uh)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===dh||n===fh||n===ph||n===mh||n===gh||n===bh||n===xh||n===vh||n===yh||n===_h||n===Mh||n===Sh||n===wh||n===Eh)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===dh)return a===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===fh)return a===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ph)return a===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===mh)return a===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===gh)return a===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===bh)return a===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===xh)return a===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===vh)return a===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===yh)return a===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===_h)return a===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Mh)return a===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Sh)return a===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===wh)return a===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Eh)return a===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Th||n===Ah||n===Rh)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Th)return a===Rt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ah)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Rh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Ch||n===Ph||n===uc||n===Ih)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Ch)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Ph)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===uc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ih)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Fr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var SS=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,wS=`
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

}`,xf=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new No(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new fi({vertexShader:SS,fragmentShader:wS,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ot(new oi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},vf=class extends Ti{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",c=1,l=null,h=null,u=null,d=null,f=null,p=null,b=typeof XRWebGLBinding<"u",m=new xf,g={},v=t.getContextAttributes(),M=null,_=null,S=[],y=[],x=new ne,w=null,I=null,A=new Xt;A.viewport=new it;let C=new Xt;C.viewport=new it;let N=[A,C],L=new Xl,z=null,G=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let de=S[J];return de===void 0&&(de=new ba,S[J]=de),de.getTargetRaySpace()},this.getControllerGrip=function(J){let de=S[J];return de===void 0&&(de=new ba,S[J]=de),de.getGripSpace()},this.getHand=function(J){let de=S[J];return de===void 0&&(de=new ba,S[J]=de),de.getHandSpace()};function O(J){let de=y.indexOf(J.inputSource);if(de===-1)return;let H=S[de];H!==void 0&&(H.update(J.inputSource,J.frame,l||a),H.dispatchEvent({type:J.type,data:J.inputSource}))}function k(){s.removeEventListener("select",O),s.removeEventListener("selectstart",O),s.removeEventListener("selectend",O),s.removeEventListener("squeeze",O),s.removeEventListener("squeezestart",O),s.removeEventListener("squeezeend",O),s.removeEventListener("end",k),s.removeEventListener("inputsourceschange",K);for(let J=0;J<S.length;J++){let de=y[J];de!==null&&(y[J]=null,S[J].disconnect(de))}z=null,G=null,m.reset();for(let J in g)delete g[J];if(e.setRenderTarget(M),f=null,d=null,u=null,s=null,_=null,Le.stop(),n.isPresenting=!1,e.setPixelRatio(w),e.setSize(x.width,x.height,!1),I!==null){let J=I.camera;J.fov=I.fov,J.zoom=I.zoom,J.updateProjectionMatrix(),I=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){r=J,n.isPresenting===!0&&Ve("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){o=J,n.isPresenting===!0&&Ve("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(J){l=J},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&b&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(J){if(s=J,s!==null){if(M=e.getRenderTarget(),s.addEventListener("select",O),s.addEventListener("selectstart",O),s.addEventListener("selectend",O),s.addEventListener("squeeze",O),s.addEventListener("squeezestart",O),s.addEventListener("squeezeend",O),s.addEventListener("end",k),s.addEventListener("inputsourceschange",K),v.xrCompatible!==!0&&await t.makeXRCompatible(),w=e.getPixelRatio(),e.getSize(x),b&&"createProjectionLayer"in XRWebGLBinding.prototype){let H=null,se=null,te=null;v.depth&&(te=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,H=v.stencil?$i:Hi,se=v.stencil?Fr:Pi);let oe={colorFormat:t.RGBA8,depthFormat:te,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(oe),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),_=new Wn(d.textureWidth,d.textureHeight,{format:mi,type:ei,depthTexture:new _s(d.textureWidth,d.textureHeight,se,void 0,void 0,void 0,void 0,void 0,void 0,H),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let H={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,H),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),_=new Wn(f.framebufferWidth,f.framebufferHeight,{format:mi,type:ei,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),Le.setContext(s),Le.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function K(J){for(let de=0;de<J.removed.length;de++){let H=J.removed[de],se=y.indexOf(H);se>=0&&(y[se]=null,S[se].disconnect(H))}for(let de=0;de<J.added.length;de++){let H=J.added[de],se=y.indexOf(H);if(se===-1){for(let oe=0;oe<S.length;oe++)if(oe>=y.length){y.push(H),se=oe;break}else if(y[oe]===null){y[oe]=H,se=oe;break}if(se===-1)break}let te=S[se];te&&te.connect(H)}}function V(J,de){de===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(de.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(s===null)return;let de=J.near,H=J.far;m.texture!==null&&(m.depthNear>0&&(de=m.depthNear),m.depthFar>0&&(H=m.depthFar)),L.near=C.near=A.near=de,L.far=C.far=A.far=H,(z!==L.near||G!==L.far)&&(s.updateRenderState({depthNear:L.near,depthFar:L.far}),z=L.near,G=L.far),L.layers.mask=J.layers.mask|6,A.layers.mask=L.layers.mask&-5,C.layers.mask=L.layers.mask&-3;let se=J.parent,te=L.cameras;V(L,se);for(let oe=0;oe<te.length;oe++)V(te[oe],se);L.projectionMatrix.copy(A.projectionMatrix),L.projectionMatrixInverse.copy(A.projectionMatrixInverse),I===null&&J.isPerspectiveCamera&&(I={camera:J,fov:J.fov,zoom:J.zoom}),$(J,L,se)};function $(J,de,H){H===null?J.matrix.copy(de.matrixWorld):(J.matrix.copy(H.matrixWorld),J.matrix.invert(),J.matrix.multiply(de.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(de.projectionMatrix),J.projectionMatrixInverse.copy(de.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=yr*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(!(d===null&&f===null))return c},this.setFoveation=function(J){c=J,d!==null&&(d.fixedFoveation=J),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=J)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(L)},this.getCameraTexture=function(J){return g[J]};let fe=null;function ge(J,de){if(h=de.getViewerPose(l||a),p=de,h!==null){let H=h.views;f!==null&&(e.setRenderTargetFramebuffer(_,f.framebuffer),e.setRenderTarget(_));let se=!1;H.length!==L.cameras.length&&(L.cameras.length=0,se=!0);for(let ie=0;ie<H.length;ie++){let Ne=H[ie],me=null;if(f!==null)me=f.getViewport(Ne);else{let ae=u.getViewSubImage(d,Ne);me=ae.viewport,ie===0&&(e.setRenderTargetTextures(_,ae.colorTexture,ae.depthStencilTexture),e.setRenderTarget(_))}let q=N[ie];q===void 0&&(q=new Xt,q.layers.enable(ie),q.viewport=new it,N[ie]=q),q.matrix.fromArray(Ne.transform.matrix),q.matrix.decompose(q.position,q.quaternion,q.scale),q.projectionMatrix.fromArray(Ne.projectionMatrix),q.projectionMatrixInverse.copy(q.projectionMatrix).invert(),q.viewport.set(me.x,me.y,me.width,me.height),ie===0&&(L.matrix.copy(q.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),se===!0&&L.cameras.push(q)}let te=s.enabledFeatures;if(te&&te.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&b){u=n.getBinding();let ie=u.getDepthInformation(H[0]);ie&&ie.isValid&&ie.texture&&m.init(ie,s.renderState)}if(te&&te.includes("camera-access")&&b){e.state.unbindTexture(),u=n.getBinding();for(let ie=0;ie<H.length;ie++){let Ne=H[ie].camera;if(Ne){let me=g[Ne];me||(me=new No,g[Ne]=me);let q=u.getCameraImage(Ne);me.sourceTexture=q}}}}for(let H=0;H<S.length;H++){let se=y[H],te=S[H];se!==null&&te!==void 0&&te.update(se,de,l||a)}fe&&fe(J,de),de.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:de}),p=null}let Le=new l0;Le.setAnimationLoop(ge),this.setAnimationLoop=function(J){fe=J},this.dispose=function(){}}},ES=new Ie,v0=new et;v0.set(-1,0,0,0,1,0,0,0,1);function TS(i,e){function t(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,rf(i)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,v,M,_){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),u(m,g)):g.isMeshPhongMaterial?(r(m,g),h(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),d(m,g),g.isMeshPhysicalMaterial&&f(m,g,_)):g.isMeshMatcapMaterial?(r(m,g),p(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),b(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(a(m,g),g.isLineDashedMaterial&&o(m,g)):g.isPointsMaterial?c(m,g,v,M):g.isSpriteMaterial?l(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,t(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===Tn&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,t(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===Tn&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,t(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,t(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let v=e.get(g),M=v.envMap,_=v.envMapRotation;M&&(m.envMap.value=M,m.envMapRotation.value.setFromMatrix4(ES.makeRotationFromEuler(_)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(v0),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,m.aoMapTransform))}function a(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform))}function o(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function c(m,g,v,M){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*v,m.scale.value=M*.5,g.map&&(m.map.value=g.map,t(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function l(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function u(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function d(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function f(m,g,v){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,t(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Tn&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function b(m,g){let v=e.get(g).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function AS(i,e,t,n){let s={},r={};function a(v,M){let _=M.program;n.uniformBlockBinding(v,_,s[v.id])}function o(v,M){let _=s[v.id];_===void 0&&(p(v),_=c(v),s[v.id]=_,v.addEventListener("dispose",m));let S=M.program;n.updateUBOMapping(v,S);let y=e.render.frame;r[v.id]!==y&&(l(v),r[v.id]=y)}function c(v){let M=i.createBuffer(),_=v.__size,S=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,M),i.bufferData(i.UNIFORM_BUFFER,_,S),i.bindBuffer(i.UNIFORM_BUFFER,null),M}function l(v){let M=s[v.id],_=v.uniforms,S=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let y=0,x=_.length;y<x;y++){let w=_[y];if(Array.isArray(w))for(let I=0,A=w.length;I<A;I++)h(w[I],y,I,S);else h(w,y,0,S)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(v,M,_,S){if(d(v,M,_,S)===!0){let y=v.__offset,x=v.value;if(Array.isArray(x)){let w=0;for(let I=0;I<x.length;I++){let A=x[I],C=b(A,!0);u(A,v.__data,w),w+=C.storage/Float32Array.BYTES_PER_ELEMENT}}else u(x,v.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,y,v.__data)}}function u(v,M,_){typeof v=="number"||typeof v=="boolean"?M[_]=v:v.isMatrix3?(M[_]=v.elements[0],M[_+1]=v.elements[1],M[_+2]=v.elements[2],M[_+3]=0,M[_+4]=v.elements[3],M[_+5]=v.elements[4],M[_+6]=v.elements[5],M[_+7]=0,M[_+8]=v.elements[6],M[_+9]=v.elements[7],M[_+10]=v.elements[8],M[_+11]=0):ArrayBuffer.isView(v)?M.set(v.subarray(0,M.length-_),_):v.toArray(M,_)}function d(v,M,_,S){let y=v.value,x=M+"_"+_;if(Array.isArray(y)){S[x]===void 0&&(S[x]=[]);let w=S[x],I=!1;for(let A=0;A<y.length;A++)f(y[A],w,A)===!0&&(I=!0);return I}return f(y,S,x)}function f(v,M,_){if(M[_]===void 0)return typeof v=="number"||typeof v=="boolean"?M[_]=v:ArrayBuffer.isView(v)?M[_]=v.slice():M[_]=v.clone(),!0;{let S=M[_];if(typeof v=="number"||typeof v=="boolean"){if(S!==v)return M[_]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(S.equals(v)===!1)return S.copy(v),!0}}return!1}function p(v){let M=v.uniforms,_=0,S=16;for(let x=0,w=M.length;x<w;x++){let I=Array.isArray(M[x])?M[x]:[M[x]];for(let A=0,C=I.length;A<C;A++){let N=I[A],L=Array.isArray(N.value)?N.value:[N.value],z=Array.isArray(M[x])||Array.isArray(N.value),G=_;for(let k=0,K=L.length;k<K;k++){let V=L[k],$=b(V,z),fe=_%S,ge=fe%$.boundary,Le=fe+ge;_+=ge,Le!==0&&S-Le<$.storage&&(_+=S-Le),k===0&&(G=_),_+=$.storage}let O=N.type==="int"?Int32Array:N.type==="uint"?Uint32Array:Float32Array;N.__data=new O((_-G)/Float32Array.BYTES_PER_ELEMENT),N.__offset=G}}let y=_%S;return y>0&&(_+=S-y),v.__size=_,v.__cache={},this}function b(v,M){let _={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(_.boundary=4,_.storage=4):v.isVector2?(_.boundary=8,_.storage=8):v.isVector3||v.isColor?(_.boundary=16,_.storage=12):v.isVector4?(_.boundary=16,_.storage=16):v.isMatrix3?(_.boundary=16,_.storage=48):v.isMatrix4?(_.boundary=16,_.storage=64):v.isTexture?Ve("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(_.boundary=16,_.storage=v.byteLength):Ve("WebGLRenderer: Unsupported uniform value type.",v),M===!0&&(_.boundary=16,_.storage=Math.ceil(_.storage/16)*16),_}function m(v){let M=v.target;M.removeEventListener("dispose",m),i.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function g(){for(let v in s)i.deleteBuffer(s[v]);s={},r={}}return{bind:a,update:o,dispose:g}}var RS=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Qi=null;function CS(){return Qi===null&&(Qi=new va(RS,16,16,er,Ii),Qi.name="DFG_LUT",Qi.minFilter=dn,Qi.magFilter=dn,Qi.wrapS=Vn,Qi.wrapT=Vn,Qi.generateMipmaps=!1,Qi.needsUpdate=!0),Qi}var Oh=class{constructor(e={}){let{canvas:t=Ig(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=ei}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let b=f,m=new Set([th,eh,Ql]),g=new Set([ei,Pi,La,Fr,Jl,Zl]),v=new Uint32Array(4),M=new Int32Array(4),_={textures:[],min:[],max:[],resolution:[],intensity:[]},S=null,y=null,x=[],w=[],I=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ji,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,C=!1,N=null,L=null,z=null,G=null;this._outputColorSpace=rt;let O=0,k=0,K=null,V=-1,$=null,fe=new it,ge=new it,Le=null,J=new Ae(0),de=0,H=t.width,se=t.height,te=1,oe=null,We=null,ie=new it(0,0,H,se),Ne=new it(0,0,H,se),me=!1,q=new qs,ae=new Il,ce=!1,Ee=!1,pe=new Ie,je=new R,De=new it,$e={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},st=!1;function bt(){return K===null?te:1}let F=n;function Ot(T,B){return t.getContext(T,B)}let at,Lt,xe,jt,Xe,nt,P,E,W,le,re,ve,_e,Q,ee,ye,Oe,D,Z,he,be,Te,Re;try{let T={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",ut,!1),t.addEventListener("webglcontextrestored",Ge,!1),t.addEventListener("webglcontextcreationerror",Ce,!1),F===null){let B="webgl2";if(F=Ot(B,T),F===null)throw Ot(B)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Je()}catch(T){throw t.removeEventListener("webglcontextlost",ut,!1),t.removeEventListener("webglcontextrestored",Ge,!1),t.removeEventListener("webglcontextcreationerror",Ce,!1),Ke("WebGLRenderer: "+T.message),T}function Je(){at=new z1(F),at.init(),be=new MS(F,at),Lt=new C1(F,at,e,be),xe=new yS(F,at),Lt.reversedDepthBuffer&&d&&xe.buffers.depth.setReversed(!0),L=F.createFramebuffer(),z=F.createFramebuffer(),G=F.createFramebuffer(),jt=new V1(F),Xe=new aS,nt=new _S(F,at,xe,Xe,Lt,be,jt),P=new k1(A),E=new Hv(F),Te=new A1(F,E),W=new G1(F,E,jt,Te),le=new j1(F,W,E,Te,jt),D=new W1(F,Lt,nt),ee=new P1(Xe),re=new rS(A,P,at,Lt,Te,ee),ve=new TS(A,Xe),_e=new cS,Q=new pS(at),Oe=new T1(A,P,xe,le,p,c),ye=new vS(A,le,Lt),Re=new AS(F,jt,Lt,xe),Z=new R1(F,at,jt),he=new H1(F,at,jt),jt.programs=re.programs,A.capabilities=Lt,A.extensions=at,A.properties=Xe,A.renderLists=_e,A.shadowMap=ye,A.state=xe,A.info=jt}b!==ei&&(I=new X1(b,t.width,t.height,o,s,r));let ue=new vf(A,F);this.xr=ue,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let T=at.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=at.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return te},this.setPixelRatio=function(T){T===void 0||T===te||(te=T,this.setSize(H,se,!1))},this.getSize=function(T){return T.set(H,se)},this.setSize=function(T,B,Y=!0){if(ue.isPresenting){Ve("WebGLRenderer: Can't change size while VR device is presenting.");return}H=T,se=B,t.width=Math.floor(T*te),t.height=Math.floor(B*te),Y===!0&&(t.style.width=T+"px",t.style.height=B+"px"),I!==null&&I.setSize(t.width,t.height),this.setViewport(0,0,T,B)},this.getDrawingBufferSize=function(T){return T.set(H*te,se*te).floor()},this.setDrawingBufferSize=function(T,B,Y){H=T,se=B,te=Y,t.width=Math.floor(T*Y),t.height=Math.floor(B*Y),I!==null&&I.setSize(t.width,t.height),this.setViewport(0,0,T,B)},this.setEffects=function(T){if(b===ei){Ke("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(T){for(let B=0;B<T.length;B++)if(T[B].isOutputPass===!0){Ve("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}I.setEffects(T||[])},this.getCurrentViewport=function(T){return T.copy(fe)},this.getViewport=function(T){return T.copy(ie)},this.setViewport=function(T,B,Y,j){T.isVector4?ie.set(T.x,T.y,T.z,T.w):ie.set(T,B,Y,j),xe.viewport(fe.copy(ie).multiplyScalar(bt()).round())},this.getScissor=function(T){return T.copy(Ne)},this.setScissor=function(T,B,Y,j){T.isVector4?Ne.set(T.x,T.y,T.z,T.w):Ne.set(T,B,Y,j),xe.scissor(ge.copy(Ne).multiplyScalar(bt()).round())},this.getScissorTest=function(){return me},this.setScissorTest=function(T){xe.setScissorTest(me=T)},this.setOpaqueSort=function(T){oe=T},this.setTransparentSort=function(T){We=T},this.getClearColor=function(T){return T.copy(Oe.getClearColor())},this.setClearColor=function(){Oe.setClearColor(...arguments)},this.getClearAlpha=function(){return Oe.getClearAlpha()},this.setClearAlpha=function(){Oe.setClearAlpha(...arguments)},this.clear=function(T=!0,B=!0,Y=!0){let j=0;if(T){let X=!1;if(K!==null){let Me=K.texture.format;X=m.has(Me)}if(X){let Me=K.texture.type,Be=g.has(Me),Se=Oe.getClearColor(),Pe=Oe.getClearAlpha(),qe=Se.r,Qe=Se.g,xt=Se.b;Be?(v[0]=qe,v[1]=Qe,v[2]=xt,v[3]=Pe,F.clearBufferuiv(F.COLOR,0,v)):(M[0]=qe,M[1]=Qe,M[2]=xt,M[3]=Pe,F.clearBufferiv(F.COLOR,0,M))}else j|=F.COLOR_BUFFER_BIT}B&&(j|=F.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Y&&(j|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),j!==0&&F.clear(j)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(T){T.setRenderer(this),N=T},this.dispose=function(){t.removeEventListener("webglcontextlost",ut,!1),t.removeEventListener("webglcontextrestored",Ge,!1),t.removeEventListener("webglcontextcreationerror",Ce,!1),I!==null&&I.dispose(),Oe.dispose(),_e.dispose(),Q.dispose(),nt.dispose(),Xe.dispose(),P.dispose(),le.dispose(),W.dispose(),Te.dispose(),Re.dispose(),re.dispose(),ue.dispose(),ue.removeEventListener("sessionstart",Hp),ue.removeEventListener("sessionend",Vp),hr.stop()};function ut(T){T.preventDefault(),To("WebGLRenderer: Context Lost."),C=!0}function Ge(){To("WebGLRenderer: Context Restored."),C=!1;let T=jt.autoReset,B=ye.enabled,Y=ye.autoUpdate,j=ye.needsUpdate,X=ye.type;Je(),jt.autoReset=T,ye.enabled=B,ye.autoUpdate=Y,ye.needsUpdate=j,ye.type=X}function Ce(T){Ke("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function dt(T){let B=T.target;B.removeEventListener("dispose",dt),nn(B)}function nn(T){yi(T),Xe.remove(T)}function yi(T){let B=Xe.get(T).programs;B!==void 0&&(B.forEach(function(Y){re.releaseProgram(Y)}),(T.isShaderMaterial||T.isNodeMaterial)&&re.releaseShaderCache(T))}this.renderBufferDirect=function(T,B,Y,j,X,Me){B===null&&(B=$e);let Be=X.isMesh&&X.matrixWorld.determinantAffine()<0,Se=ax(T,B,Y,j,X);xe.setMaterial(j,Be);let Pe=Y.index,qe=1;if(j.wireframe===!0){if(Pe=W.getWireframeAttribute(Y),Pe===void 0)return;qe=2}let Qe=Y.drawRange,xt=Y.attributes.position,ze=Qe.start*qe,gt=(Qe.start+Qe.count)*qe;Me!==null&&(ze=Math.max(ze,Me.start*qe),gt=Math.min(gt,(Me.start+Me.count)*qe)),Pe!==null?(ze=Math.max(ze,0),gt=Math.min(gt,Pe.count)):xt!=null&&(ze=Math.max(ze,0),gt=Math.min(gt,xt.count));let qt=gt-ze;if(qt<0||qt===1/0)return;Te.setup(X,j,Se,Y,Pe);let Ft,Dt=Z;if(Pe!==null&&(Ft=E.get(Pe),Dt=he,Dt.setIndex(Ft)),X.isMesh)j.wireframe===!0?(xe.setLineWidth(j.wireframeLinewidth*bt()),Dt.setMode(F.LINES)):Dt.setMode(F.TRIANGLES);else if(X.isLine){let In=j.linewidth;In===void 0&&(In=1),xe.setLineWidth(In*bt()),X.isLineSegments?Dt.setMode(F.LINES):X.isLineLoop?Dt.setMode(F.LINE_LOOP):Dt.setMode(F.LINE_STRIP)}else X.isPoints?Dt.setMode(F.POINTS):X.isSprite&&Dt.setMode(F.TRIANGLES);if(X.isBatchedMesh)if(at.get("WEBGL_multi_draw"))Dt.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{let In=X._multiDrawStarts,ke=X._multiDrawCounts,Gn=X._multiDrawCount,wt=Pe?E.get(Pe).bytesPerElement:1,ur=Xe.get(j).currentProgram.getUniforms();for(let Ln=0;Ln<Gn;Ln++)ur.setValue(F,"_gl_DrawID",Ln),Dt.render(In[Ln]/wt,ke[Ln])}else if(X.isInstancedMesh)Dt.renderInstances(ze,qt,X.count);else if(Y.isInstancedBufferGeometry){let In=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,ke=Math.min(Y.instanceCount,In);Dt.renderInstances(ze,qt,ke)}else Dt.render(ze,qt)};function Gp(T,B,Y,j){N!==null&&T.isNodeMaterial&&N.setObject(j,T),ce===!0&&ee.setState(T,Y,!1),T.transparent===!0&&T.side===St&&T.forceSinglePass===!1?(T.side=Tn,T.needsUpdate=!0,co(T,B,j),T.side=pi,T.needsUpdate=!0,co(T,B,j),T.side=St):co(T,B,j)}this.compile=function(T,B,Y=null){Y===null&&(Y=T),N!==null&&N.renderStart(T,B,Y),y=Q.get(Y),y.init(B),w.push(y),Y.traverseVisible(function(X){X.isLight&&X.layers.test(B.layers)&&(y.pushLight(X),X.castShadow&&y.pushShadow(X))}),T!==Y&&T.traverseVisible(function(X){X.isLight&&X.layers.test(B.layers)&&(y.pushLight(X),X.castShadow&&y.pushShadow(X))}),y.setupLights(),N!==null&&N.updateLights(y.state.lightsArray),Ee=this.localClippingEnabled,ce=ee.init(this.clippingPlanes,Ee),ce===!0&&ee.setGlobalState(this.clippingPlanes,B),N!==null&&ye.render(y.state.shadowsArray,Y,B);let j=new Set;return T.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;let Me=X.material;if(Me)if(Array.isArray(Me))for(let Be=0;Be<Me.length;Be++){let Se=Me[Be];Gp(Se,Y,B,X),j.add(Se)}else Gp(Me,Y,B,X),j.add(Me)}),y=w.pop(),N!==null&&N.renderEnd(),j},this.compileAsync=function(T,B,Y=null){let j=this.compile(T,B,Y);return new Promise(X=>{function Me(){if(j.forEach(function(Be){let Pe=Xe.get(Be).currentProgram;(Pe===void 0||Pe.isReady())&&j.delete(Be)}),j.size===0){X(T);return}setTimeout(Me,10)}at.get("KHR_parallel_shader_compile")!==null?Me():setTimeout(Me,10)})};let Fu=null;function sx(T){Fu&&Fu(T)}function Hp(){hr.stop()}function Vp(){hr.start()}let hr=new l0;hr.setAnimationLoop(sx),typeof self<"u"&&hr.setContext(self),this.setAnimationLoop=function(T){Fu=T,ue.setAnimationLoop(T),T===null?hr.stop():hr.start()},ue.addEventListener("sessionstart",Hp),ue.addEventListener("sessionend",Vp),this.render=function(T,B){if(B!==void 0&&B.isCamera!==!0){Ke("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;N!==null&&N.renderStart(T,B);let Y=ue.enabled===!0&&ue.isPresenting===!0,j=I!==null&&(K===null||Y)&&I.begin(A,K);if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),ue.enabled===!0&&ue.isPresenting===!0&&(I===null||I.isCompositing()===!1)&&(ue.cameraAutoUpdate===!0&&ue.updateCamera(B),B=ue.getCamera()),T.isScene===!0&&T.onBeforeRender(A,T,B,K),y=Q.get(T,w.length),y.init(B),y.state.textureUnits=nt.getTextureUnits(),w.push(y),pe.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),B.isArrayCamera?ae.setFromArrayCamera(B):q.setFromProjectionMatrix(pe,li,B.reversedDepth),Ee=this.localClippingEnabled,ce=ee.init(this.clippingPlanes,Ee),S=_e.get(T,x.length),S.init(),x.push(S),this.info.render.frame++,ue.enabled===!0&&ue.isPresenting===!0){let Be=A.xr.getDepthSensingMesh();Be!==null&&Uu(Be,B,-1/0,A.sortObjects)}Uu(T,B,0,A.sortObjects),S.finish(),N!==null&&N.updateLights(y.state.lightsArray),A.sortObjects===!0&&S.sort(oe,We),st=ue.enabled===!1||ue.isPresenting===!1||ue.hasDepthSensing()===!1,st&&Oe.addToRenderList(S,T),this.info.autoReset===!0&&this.info.reset(),ce===!0&&ee.beginShadows();let X=y.state.shadowsArray;if(ye.render(X,T,B),ce===!0&&ee.endShadows(),(j&&I.hasRenderPass())===!1){let Be=S.opaque,Se=S.transmissive;if(y.setupLights(),B.isArrayCamera){let Pe=B.cameras;if(Se.length>0)for(let qe=0,Qe=Pe.length;qe<Qe;qe++){let xt=Pe[qe];jp(Be,Se,T,xt)}st&&Oe.render(T);for(let qe=0,Qe=Pe.length;qe<Qe;qe++){let xt=Pe[qe];Wp(S,T,xt,xt.viewport)}}else Se.length>0&&jp(Be,Se,T,B),st&&Oe.render(T),Wp(S,T,B)}K!==null&&k===0&&(nt.updateMultisampleRenderTarget(K),nt.updateRenderTargetMipmap(K)),j&&I.end(A),T.isScene===!0&&T.onAfterRender(A,T,B),Te.resetDefaultState(),V=-1,$=null,w.pop(),w.length>0?(y=w[w.length-1],nt.setTextureUnits(y.state.textureUnits),ce===!0&&ee.setGlobalState(A.clippingPlanes,y.state.camera)):y=null,x.pop(),x.length>0?S=x[x.length-1]:S=null,N!==null&&N.renderEnd()};function Uu(T,B,Y,j){if(T.visible===!1)return;if(T.layers.test(B.layers)){if(T.isGroup)Y=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(B);else if(T.isLight)y.pushLight(T),T.castShadow&&y.pushShadow(T);else if(T.isSprite){let Be=B.isArrayCamera?ae:q;if(!T.frustumCulled||T.intersectsFrustum(Be)){j&&De.setFromMatrixPosition(T.matrixWorld).applyMatrix4(pe);let Se=le.update(T),Pe=T.material;Pe.visible&&S.push(T,Se,Pe,Y,De.z,null,B)}}else if(T.isMesh||T.isLine||T.isPoints){let Be=B.isArrayCamera?ae:q;if(!T.frustumCulled||T.intersectsFrustum(Be)){let Se=le.update(T),Pe=T.material;if(j&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),De.copy(T.boundingSphere.center)):(Se.boundingSphere===null&&Se.computeBoundingSphere(),De.copy(Se.boundingSphere.center)),De.applyMatrix4(T.matrixWorld).applyMatrix4(pe)),Array.isArray(Pe)){let qe=Se.groups;for(let Qe=0,xt=qe.length;Qe<xt;Qe++){let ze=qe[Qe],gt=Pe[ze.materialIndex];gt&&gt.visible&&S.push(T,Se,gt,Y,De.z,ze,B)}}else Pe.visible&&S.push(T,Se,Pe,Y,De.z,null,B)}}}let Me=T.children;for(let Be=0,Se=Me.length;Be<Se;Be++)Uu(Me[Be],B,Y,j)}function Wp(T,B,Y,j){let{opaque:X,transmissive:Me,transparent:Be}=T;y.setupLightsView(Y),ce===!0&&ee.setGlobalState(A.clippingPlanes,Y),j&&xe.viewport(fe.copy(j)),X.length>0&&Bc(X,B,Y),Me.length>0&&Bc(Me,B,Y),Be.length>0&&Bc(Be,B,Y),xe.buffers.depth.setTest(!0),xe.buffers.depth.setMask(!0),xe.buffers.color.setMask(!0),xe.setPolygonOffset(!1)}function jp(T,B,Y,j){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;if(y.state.transmissionRenderTarget[j.id]===void 0){let ze=at.has("EXT_color_buffer_half_float")||at.has("EXT_color_buffer_float");y.state.transmissionRenderTarget[j.id]=new Wn(1,1,{generateMipmaps:!0,type:ze?Ii:ei,minFilter:Zi,samples:Math.max(4,Lt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Ye.workingColorSpace})}let Me=y.state.transmissionRenderTarget[j.id],Be=j.viewport||fe;Me.setSize(Be.z*A.transmissionResolutionScale,Be.w*A.transmissionResolutionScale);let Se=A.getRenderTarget(),Pe=A.getActiveCubeFace(),qe=A.getActiveMipmapLevel();A.setRenderTarget(Me),A.getClearColor(J),de=A.getClearAlpha(),de<1&&A.setClearColor(16777215,.5),A.clear(),st&&Oe.render(Y);let Qe=A.toneMapping;A.toneMapping=Ji;let xt=j.viewport;if(j.viewport!==void 0&&(j.viewport=void 0),y.setupLightsView(j),ce===!0&&ee.setGlobalState(A.clippingPlanes,j),Bc(T,Y,j),nt.updateMultisampleRenderTarget(Me),nt.updateRenderTargetMipmap(Me),at.has("WEBGL_multisampled_render_to_texture")===!1){let ze=!1;for(let gt=0,qt=B.length;gt<qt;gt++){let Ft=B[gt],{object:Dt,geometry:In,material:ke,group:Gn}=Ft;if(ke.side===St&&Dt.layers.test(j.layers)){let wt=ke.side;ke.side=Tn,ke.needsUpdate=!0,qp(Dt,Y,j,In,ke,Gn),ke.side=wt,ke.needsUpdate=!0,ze=!0}}ze===!0&&(nt.updateMultisampleRenderTarget(Me),nt.updateRenderTargetMipmap(Me))}A.setRenderTarget(Se,Pe,qe),A.setClearColor(J,de),xt!==void 0&&(j.viewport=xt),A.toneMapping=Qe}function Bc(T,B,Y){let j=B.isScene===!0?B.overrideMaterial:null;for(let X=0,Me=T.length;X<Me;X++){let Be=T[X],{object:Se,geometry:Pe,group:qe}=Be,Qe=Be.material;Qe.allowOverride===!0&&j!==null&&(Qe=j),Se.layers.test(Y.layers)&&qp(Se,B,Y,Pe,Qe,qe)}}function qp(T,B,Y,j,X,Me){N!==null&&X.isNodeMaterial&&N.setObject(T,X),T.onBeforeRender(A,B,Y,j,X,Me),T.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),X.onBeforeRender(A,B,Y,j,T,Me),X.transparent===!0&&X.side===St&&X.forceSinglePass===!1?(X.side=Tn,X.needsUpdate=!0,A.renderBufferDirect(Y,B,j,X,T,Me),X.side=pi,X.needsUpdate=!0,A.renderBufferDirect(Y,B,j,X,T,Me),X.side=St):A.renderBufferDirect(Y,B,j,X,T,Me),T.onAfterRender(A,B,Y,j,X,Me)}function Xp(T){let B=0;for(let Y of T)Y.texture!==null&&B++;return B}function co(T,B,Y){B.isScene!==!0&&(B=$e);let j=Xe.get(T),X=y.state.lights,Me=y.state.shadowsArray,Be=X.state.version,Se=re.getParameters(T,X.state,Me,B,Y,y.state.lightProbeGridArray),Pe=re.getProgramCacheKey(Se),qe=j.programs;j.environment=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?B.environment:null,j.fog=B.fog;let Qe=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap;j.envMap=P.get(T.envMap||j.environment,Qe),j.envMapRotation=j.environment!==null&&T.envMap===null?B.environmentRotation:T.envMapRotation,qe===void 0&&(T.addEventListener("dispose",dt),qe=new Map,j.programs=qe,j.programVariants=new Map);let xt=qe.get(Pe);if(xt!==void 0){if(j.currentProgram===xt&&j.lightsStateVersion===Be)return Yp(T,Se),xt}else Se.uniforms=re.getUniforms(T),N!==null&&T.isNodeMaterial&&N.build(T,Y,Se),T.onBeforeCompile(Se,A),xt=re.acquireProgram(Se,Pe),qe.set(Pe,xt),j.uniforms=Se.uniforms;let ze=j.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(ze.clippingPlanes=ee.uniform),Yp(T,Se),j.needsLights=cx(T),j.lightsStateVersion=Be,j.needsLights&&(ze.ambientLightColor.value=X.state.ambient,ze.sunLights.value=X.state.sun,ze.sunLightShadows.value=X.state.sunShadow,ze.directionalLights.value=X.state.directional,ze.directionalLightShadows.value=X.state.directionalShadow,ze.spotLights.value=X.state.spot,ze.spotLightShadows.value=X.state.spotShadow,ze.rectAreaLights.value=X.state.rectArea,ze.ltc_1.value=X.state.rectAreaLTC1,ze.ltc_2.value=X.state.rectAreaLTC2,ze.pointLights.value=X.state.point,ze.pointLightShadows.value=X.state.pointShadow,ze.hemisphereLights.value=X.state.hemi,ze.sunShadowMatrix.value=X.state.sunShadowMatrix,ze.sunShadowCascade.value=X.state.sunShadowCascade,ze.directionalShadowMatrix.value=X.state.directionalShadowMatrix,ze.spotLightMatrix.value=X.state.spotLightMatrix,ze.spotLightMap.value=X.state.spotLightMap,ze.pointShadowMatrix.value=X.state.pointShadowMatrix),j.numLightProbeGrids=Xp(y.state.lightProbeGridArray),j.currentProgram=xt,j.uniformsList=null,xt}function rx(T,B,Y,j,X){let Me=Xe.get(T),Be=Me.currentProgram.id+","+j+","+X,Se=Me.programVariants.get(Be);return Se===void 0?(Se=co(T,B,Y),Me.programVariants.set(Be,Se)):(Me.currentProgram=Se,Me.uniformsList=null,Me.outputColorSpace=j,Me.toneMapping=X),Se}function Kp(T){if(T.uniformsList===null){let B=T.currentProgram.getUniforms();T.uniformsList=Fa.seqWithValue(B.seq,T.uniforms)}return T.uniformsList}function Yp(T,B){let Y=Xe.get(T);Y.outputColorSpace=B.outputColorSpace,Y.batching=B.batching,Y.batchingColor=B.batchingColor,Y.instancing=B.instancing,Y.instancingColor=B.instancingColor,Y.instancingMorph=B.instancingMorph,Y.skinning=B.skinning,Y.morphTargets=B.morphTargets,Y.morphNormals=B.morphNormals,Y.morphColors=B.morphColors,Y.morphTargetsCount=B.morphTargetsCount,Y.numClippingPlanes=B.numClippingPlanes,Y.numIntersection=B.numClipIntersection,Y.vertexAlphas=B.vertexAlphas,Y.vertexTangents=B.vertexTangents,Y.toneMapping=B.toneMapping}function ax(T,B,Y,j,X){B.isScene!==!0&&(B=$e),nt.resetTextureUnits();let Me=B.fog,Be=j.isMeshStandardMaterial||j.isMeshLambertMaterial||j.isMeshPhongMaterial?B.environment:null,Se=K===null?A.outputColorSpace:K.isXRRenderTarget===!0?K.texture.colorSpace:Ye.workingColorSpace,Pe=j.isMeshStandardMaterial||j.isMeshLambertMaterial&&!j.envMap||j.isMeshPhongMaterial&&!j.envMap,qe=P.get(j.envMap||Be,Pe),Qe=j.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,xt=!!Y.attributes.tangent&&(!!j.normalMap||j.anisotropy>0),ze=!!Y.morphAttributes.position,gt=!!Y.morphAttributes.normal,qt=!!Y.morphAttributes.color,Ft=Ji;j.toneMapped&&(K===null||K.isXRRenderTarget===!0)&&(Ft=A.toneMapping);let Dt=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,In=Dt!==void 0?Dt.length:0,ke=Xe.get(j),Gn=y.state.lights;if(ce===!0&&(Ee===!0||T!==$)){let Bt=T===$&&j.id===V;ee.setState(j,T,Bt)}let wt=!1,ur=!1;j.version===ke.__version?ke.needsLights&&ke.lightsStateVersion!==Gn.state.version||X.isBatchedMesh&&ke.batching===!1||!X.isBatchedMesh&&ke.batching===!0||X.isBatchedMesh&&ke.batchingColor===!0&&X._colorsTexture===null||X.isBatchedMesh&&ke.batchingColor===!1&&X._colorsTexture!==null||X.isInstancedMesh&&ke.instancing===!1||!X.isInstancedMesh&&ke.instancing===!0||X.isSkinnedMesh&&ke.skinning===!1||!X.isSkinnedMesh&&ke.skinning===!0||X.isInstancedMesh&&ke.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&ke.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&ke.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&ke.instancingMorph===!1&&X.morphTexture!==null||ke.envMap!==qe||j.fog===!0&&ke.fog!==Me||ke.numClippingPlanes!==void 0&&(ke.numClippingPlanes!==ee.numPlanes||ke.numIntersection!==ee.numIntersection)||ke.vertexAlphas!==Qe||ke.vertexTangents!==xt||ke.morphTargets!==ze||ke.morphNormals!==gt||ke.morphColors!==qt||ke.morphTargetsCount!==In||ke.numLightProbeGrids!==Xp(y.state.lightProbeGridArray)?wt=!0:(ke.outputColorSpace!==Se||ke.toneMapping!==Ft)&&(ur=!0):(wt=!0,ke.__version=j.version);let Ln=ke.currentProgram;(wt===!0||ur===!0)&&(Ln=ur===!0?rx(j,B,X,Se,Ft):co(j,B,X),N&&j.isNodeMaterial&&N.onUpdateProgram(j,Ln,ke));let kc=!1,Bs=!1,dr=!1,yt=Ln.getUniforms(),Sn=ke.uniforms;if(xe.useProgram(Ln.program)&&(kc=!0,Bs=!0,dr=!0),j.id!==V&&(V=j.id,Bs=!0),kc||$!==T){xe.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),yt.setValue(F,"projectionMatrix",T.projectionMatrix),yt.setValue(F,"viewMatrix",T.matrixWorldInverse);let hn=yt.map.cameraPosition;hn!==void 0&&hn.setValue(F,je.setFromMatrixPosition(T.matrixWorld)),Lt.logarithmicDepthBuffer&&yt.setValue(F,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(j.isMeshPhongMaterial||j.isMeshToonMaterial||j.isMeshLambertMaterial||j.isMeshBasicMaterial||j.isMeshStandardMaterial||j.isShaderMaterial)&&yt.setValue(F,"isOrthographic",T.isOrthographicCamera===!0),$!==T&&($=T,Bs=!0,dr=!0)}if(ke.needsLights&&(Gn.state.sunShadowMap.length>0&&yt.setValue(F,"sunShadowMap",Gn.state.sunShadowMap,nt),Gn.state.directionalShadowMap.length>0&&yt.setValue(F,"directionalShadowMap",Gn.state.directionalShadowMap,nt),Gn.state.spotShadowMap.length>0&&yt.setValue(F,"spotShadowMap",Gn.state.spotShadowMap,nt),Gn.state.pointShadowMap.length>0&&yt.setValue(F,"pointShadowMap",Gn.state.pointShadowMap,nt)),X.isSkinnedMesh){yt.setOptional(F,X,"bindMatrix"),yt.setOptional(F,X,"bindMatrixInverse");let Bt=X.skeleton;Bt&&(Bt.boneTexture===null&&Bt.computeBoneTexture(),yt.setValue(F,"boneTexture",Bt.boneTexture,nt))}X.isBatchedMesh&&(yt.setOptional(F,X,"batchingTexture"),yt.setValue(F,"batchingTexture",X._matricesTexture,nt),yt.setOptional(F,X,"batchingIdTexture"),yt.setValue(F,"batchingIdTexture",X._indirectTexture,nt),yt.setOptional(F,X,"batchingColorTexture"),X._colorsTexture!==null&&yt.setValue(F,"batchingColorTexture",X._colorsTexture,nt));let _i=Y.morphAttributes;if((_i.position!==void 0||_i.normal!==void 0||_i.color!==void 0)&&D.update(X,Y,Ln),(Bs||ke.receiveShadow!==X.receiveShadow)&&(ke.receiveShadow=X.receiveShadow,yt.setValue(F,"receiveShadow",X.receiveShadow)),(j.isMeshStandardMaterial||j.isMeshLambertMaterial||j.isMeshPhongMaterial)&&j.envMap===null&&B.environment!==null&&(Sn.envMapIntensity.value=B.environmentIntensity),Sn.dfgLUT!==void 0&&(Sn.dfgLUT.value=CS()),Bs){if(yt.setValue(F,"toneMappingExposure",A.toneMappingExposure),ke.needsLights&&ox(Sn,dr),Me&&j.fog===!0&&ve.refreshFogUniforms(Sn,Me),ve.refreshMaterialUniforms(Sn,j,te,se,y.state.transmissionRenderTarget[T.id]),ke.needsLights&&ke.numLightProbeGrids>0){let Bt=_,hn=0;for(let Bi of y.state.lightProbeGridArray)Bi.texture!==null&&(Bt.textures[hn]=Bi.texture,Bt.min[hn]=Bi.boundingBox.min,Bt.max[hn]=Bi.boundingBox.max,Bt.resolution[hn]=Bi.resolution,Bt.intensity[hn]=Bi.intensity,hn++);for(let Bi in Bt)Bt[Bi].length=hn;Sn.probesSH.value=Bt.textures,Sn.probesMin.value=Bt.min,Sn.probesMax.value=Bt.max,Sn.probesResolution.value=Bt.resolution,Sn.probesIntensity.value=Bt.intensity}Fa.upload(F,Kp(ke),Sn,nt)}if(j.isShaderMaterial&&j.uniformsNeedUpdate===!0&&(Fa.upload(F,Kp(ke),Sn,nt),j.uniformsNeedUpdate=!1),j.isSpriteMaterial&&yt.setValue(F,"center",X.center),yt.setValue(F,"modelViewMatrix",X.modelViewMatrix),yt.setValue(F,"normalMatrix",X.normalMatrix),yt.setValue(F,"modelMatrix",X.matrixWorld),j.uniformsGroups!==void 0){let Bt=j.uniformsGroups;for(let hn=0,Bi=Bt.length;hn<Bi;hn++){let Zp=Bt[hn];Re.update(Zp,Ln),Re.bind(Zp,Ln)}}return Ln}function ox(T,B){T.ambientLightColor.needsUpdate=B,T.sunLights.needsUpdate=B,T.sunLightShadows.needsUpdate=B,T.directionalLights.needsUpdate=B,T.directionalLightShadows.needsUpdate=B,T.pointLights.needsUpdate=B,T.pointLightShadows.needsUpdate=B,T.spotLights.needsUpdate=B,T.spotLightShadows.needsUpdate=B,T.rectAreaLights.needsUpdate=B,T.hemisphereLights.needsUpdate=B}function cx(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return O},this.getActiveMipmapLevel=function(){return k},this.getRenderTarget=function(){return K},this.setRenderTargetTextures=function(T,B,Y){let j=Xe.get(T);j.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,j.__autoAllocateDepthBuffer===!1&&(j.__useRenderToTexture=!1),Xe.get(T.texture).__webglTexture=B,Xe.get(T.depthTexture).__webglTexture=j.__autoAllocateDepthBuffer?void 0:Y,j.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,B){let Y=Xe.get(T);Y.__webglFramebuffer=B,Y.__useDefaultFramebuffer=B===void 0},this.setRenderTarget=function(T,B=0,Y=0){K=T,O=B,k=Y;let j=null,X=!1,Me=!1;if(T){let Se=Xe.get(T);if(Se.__useDefaultFramebuffer!==void 0){xe.bindFramebuffer(F.FRAMEBUFFER,Se.__webglFramebuffer),fe.copy(T.viewport),ge.copy(T.scissor),Le=T.scissorTest,xe.viewport(fe),xe.scissor(ge),xe.setScissorTest(Le),V=-1;return}else if(Se.__webglFramebuffer===void 0)nt.setupRenderTarget(T);else if(Se.__hasExternalTextures)nt.rebindTextures(T,Xe.get(T.texture).__webglTexture,Xe.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let Qe=T.depthTexture;if(Se.__boundDepthTexture!==Qe){if(Qe!==null&&Xe.has(Qe)&&(T.width!==Qe.image.width||T.height!==Qe.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");nt.setupDepthRenderbuffer(T)}}let Pe=T.texture;(Pe.isData3DTexture||Pe.isDataArrayTexture||Pe.isCompressedArrayTexture)&&(Me=!0);let qe=Xe.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(qe[B])?j=qe[B][Y]:j=qe[B],X=!0):T.samples>0&&nt.useMultisampledRTT(T)===!1?j=Xe.get(T).__webglMultisampledFramebuffer:Array.isArray(qe)?j=qe[Y]:j=qe,fe.copy(T.viewport),ge.copy(T.scissor),Le=T.scissorTest}else fe.copy(ie).multiplyScalar(te).round(),ge.copy(Ne).multiplyScalar(te).round(),Le=me;if(Y!==0&&(j=L),xe.bindFramebuffer(F.FRAMEBUFFER,j)&&xe.drawBuffers(T,j),xe.viewport(fe),xe.scissor(ge),xe.setScissorTest(Le),X){let Se=Xe.get(T.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+B,Se.__webglTexture,Y)}else if(Me){let Se=B;for(let Pe=0;Pe<T.textures.length;Pe++){let qe=Xe.get(T.textures[Pe]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+Pe,qe.__webglTexture,Y,Se)}}else if(T!==null&&Y!==0){let Se=Xe.get(T.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Se.__webglTexture,Y)}V=-1};function Jp(T){let B=Xe.get(T);return(B.__readFormat!==T.format||B.__readType!==T.type)&&(B.__readFormat=T.format,B.__readType=T.type,B.__formatReadable=Lt.textureFormatReadable(T.format),B.__typeReadable=Lt.textureTypeReadable(T.type)),B}this.readRenderTargetPixels=function(T,B,Y,j,X,Me,Be,Se=0){if(!(T&&T.isWebGLRenderTarget)){Ke("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Pe=Xe.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Be!==void 0&&(Pe=Pe[Be]),Array.isArray(Pe)&&(Pe=Pe[0]),Pe){let qe=xe.getBoundFramebuffer(F.READ_FRAMEBUFFER);xe.bindFramebuffer(F.READ_FRAMEBUFFER,Pe);try{let Qe=T.textures[Se],xt=Qe.format,ze=Qe.type;T.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+Se);let gt=Jp(Qe);if(gt.__formatReadable===!1){Ke("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(gt.__typeReadable===!1){Ke("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=T.width-j&&Y>=0&&Y<=T.height-X&&F.readPixels(B,Y,j,X,be.convert(xt),be.convert(ze),Me)}finally{xe.bindFramebuffer(F.READ_FRAMEBUFFER,qe)}}},this.readRenderTargetPixelsAsync=async function(T,B,Y,j,X,Me,Be,Se=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Pe=Xe.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Be!==void 0&&(Pe=Pe[Be]),Array.isArray(Pe)&&(Pe=Pe[0]),Pe)if(B>=0&&B<=T.width-j&&Y>=0&&Y<=T.height-X){let qe=xe.getBoundFramebuffer(F.READ_FRAMEBUFFER);xe.bindFramebuffer(F.READ_FRAMEBUFFER,Pe);let Qe=T.textures[Se],xt=Qe.format,ze=Qe.type;T.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+Se);let gt=Jp(Qe);if(gt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(gt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let qt=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,qt),F.bufferData(F.PIXEL_PACK_BUFFER,Me.byteLength,F.STREAM_READ),F.readPixels(B,Y,j,X,be.convert(xt),be.convert(ze),0),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),xe.bindFramebuffer(F.READ_FRAMEBUFFER,qe);let Ft=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await Dg(F,Ft,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,qt),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,Me),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),F.deleteBuffer(qt),F.deleteSync(Ft),Me}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,B=null,Y=0){let j=Math.pow(2,-Y),X=Math.floor(T.image.width*j),Me=Math.floor(T.image.height*j),Be=B!==null?B.x:0,Se=B!==null?B.y:0;nt.setTexture2D(T,0),xe.activeTexture(F.TEXTURE0),F.copyTexSubImage2D(F.TEXTURE_2D,Y,0,0,Be,Se,X,Me),xe.unbindTexture()},this.copyTextureToTexture=function(T,B,Y=null,j=null,X=0,Me=0){let Be,Se,Pe,qe,Qe,xt,ze,gt,qt,Ft=T.isCompressedTexture?T.mipmaps[Me]:T.image;if(Y!==null)Be=Y.max.x-Y.min.x,Se=Y.max.y-Y.min.y,Pe=Y.isBox3?Y.max.z-Y.min.z:1,qe=Y.min.x,Qe=Y.min.y,xt=Y.isBox3?Y.min.z:0;else{let yt=Math.pow(2,-X);Be=Math.floor(T.width*yt),Se=Math.floor(T.height*yt),T.isDataArrayTexture?Pe=Ft.depth:T.isData3DTexture?Pe=Math.floor(Ft.depth*yt):Pe=1,qe=0,Qe=0,xt=0}j!==null?(ze=j.x,gt=j.y,qt=j.z):(ze=0,gt=0,qt=0);let Dt=be.convert(B.format),In=be.convert(B.type),ke;B.isData3DTexture?(nt.setTexture3D(B,0),ke=F.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(nt.setTexture2DArray(B,0),ke=F.TEXTURE_2D_ARRAY):(nt.setTexture2D(B,0),ke=F.TEXTURE_2D),xe.activeTexture(F.TEXTURE0),xe.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,B.flipY),xe.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),xe.pixelStorei(F.UNPACK_ALIGNMENT,B.unpackAlignment);let Gn=xe.getParameter(F.UNPACK_ROW_LENGTH),wt=xe.getParameter(F.UNPACK_IMAGE_HEIGHT),ur=xe.getParameter(F.UNPACK_SKIP_PIXELS),Ln=xe.getParameter(F.UNPACK_SKIP_ROWS),kc=xe.getParameter(F.UNPACK_SKIP_IMAGES);xe.pixelStorei(F.UNPACK_ROW_LENGTH,Ft.width),xe.pixelStorei(F.UNPACK_IMAGE_HEIGHT,Ft.height),xe.pixelStorei(F.UNPACK_SKIP_PIXELS,qe),xe.pixelStorei(F.UNPACK_SKIP_ROWS,Qe),xe.pixelStorei(F.UNPACK_SKIP_IMAGES,xt);let Bs=T.isDataArrayTexture||T.isData3DTexture,dr=B.isDataArrayTexture||B.isData3DTexture;if(T.isDepthTexture){let yt=Xe.get(T),Sn=Xe.get(B),_i=Xe.get(yt.__renderTarget),Bt=Xe.get(Sn.__renderTarget);xe.bindFramebuffer(F.READ_FRAMEBUFFER,_i.__webglFramebuffer),xe.bindFramebuffer(F.DRAW_FRAMEBUFFER,Bt.__webglFramebuffer);for(let hn=0;hn<Pe;hn++)Bs&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Xe.get(T).__webglTexture,X,xt+hn),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Xe.get(B).__webglTexture,Me,qt+hn)),F.blitFramebuffer(qe,Qe,qe+Be,Qe+Se,ze,gt,ze+Be,gt+Se,F.DEPTH_BUFFER_BIT,F.NEAREST);xe.bindFramebuffer(F.READ_FRAMEBUFFER,null),xe.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(X!==0||T.isRenderTargetTexture||Xe.has(T)){let yt=Xe.get(T),Sn=Xe.get(B);xe.bindFramebuffer(F.READ_FRAMEBUFFER,z),xe.bindFramebuffer(F.DRAW_FRAMEBUFFER,G);for(let _i=0;_i<Pe;_i++)Bs?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,yt.__webglTexture,X,xt+_i):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,yt.__webglTexture,X),dr?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Sn.__webglTexture,Me,qt+_i):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Sn.__webglTexture,Me),X!==0?F.blitFramebuffer(qe,Qe,qe+Be,Qe+Se,ze,gt,ze+Be,gt+Se,F.COLOR_BUFFER_BIT,F.NEAREST):dr?F.copyTexSubImage3D(ke,Me,ze,gt,qt+_i,qe,Qe,Be,Se):F.copyTexSubImage2D(ke,Me,ze,gt,qe,Qe,Be,Se);xe.bindFramebuffer(F.READ_FRAMEBUFFER,null),xe.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else dr?T.isDataTexture||T.isData3DTexture?F.texSubImage3D(ke,Me,ze,gt,qt,Be,Se,Pe,Dt,In,Ft.data):B.isCompressedArrayTexture?F.compressedTexSubImage3D(ke,Me,ze,gt,qt,Ft.width,Ft.height,Pe,Dt,Ft.data):F.texSubImage3D(ke,Me,ze,gt,qt,Be,Se,Pe,Dt,In,Ft):T.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,Me,ze,gt,Be,Se,Dt,In,Ft.data):T.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,Me,ze,gt,Ft.width,Ft.height,Dt,Ft.data):F.texSubImage2D(F.TEXTURE_2D,Me,ze,gt,Be,Se,Dt,In,Ft);xe.pixelStorei(F.UNPACK_ROW_LENGTH,Gn),xe.pixelStorei(F.UNPACK_IMAGE_HEIGHT,wt),xe.pixelStorei(F.UNPACK_SKIP_PIXELS,ur),xe.pixelStorei(F.UNPACK_SKIP_ROWS,Ln),xe.pixelStorei(F.UNPACK_SKIP_IMAGES,kc),Me===0&&B.generateMipmaps===!0&&B.mipmapsAutoUpdate===!0&&F.generateMipmap(ke),xe.unbindTexture()},this.initRenderTarget=function(T){Xe.get(T).__webglFramebuffer===void 0&&nt.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?nt.setTextureCube(T,0):T.isData3DTexture?nt.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?nt.setTexture2DArray(T,0):nt.setTexture2D(T,0),xe.unbindTexture()},this.resetState=function(){O=0,k=0,K=null,xe.reset(),Te.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return li}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Ye._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ye._getUnpackColorSpace()}};var y0={type:"change"},_f={type:"start"},M0={type:"end"},zh=new Vi,_0=new un,PS=Math.cos(70*zt.DEG2RAD),bn=new R,ti=2*Math.PI,Et={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},yf=1e-6,Gh=class extends tc{constructor(e,t=null){super(e,t),this.state=Et.NONE,this.target=new R,this.cursor=new R,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Zs.ROTATE,MIDDLE:Zs.DOLLY,RIGHT:Zs.PAN},this.touches={ONE:$s.ROTATE,TWO:$s.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="",this._domElementKeyEvents=null,this._lastPosition=new R,this._lastQuaternion=new kt,this._lastTargetPosition=new R,this._quat=new kt().setFromUnitVectors(e.up,new R(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Ra,this._sphericalDelta=new Ra,this._scale=1,this._panOffset=new R,this._rotateStart=new ne,this._rotateEnd=new ne,this._rotateDelta=new ne,this._panStart=new ne,this._panEnd=new ne,this._panDelta=new ne,this._dollyStart=new ne,this._dollyEnd=new ne,this._dollyDelta=new ne,this._dollyDirection=new R,this._mouse=new ne,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=LS.bind(this),this._onPointerDown=IS.bind(this),this._onPointerUp=DS.bind(this),this._onContextMenu=zS.bind(this),this._onMouseWheel=US.bind(this),this._onKeyDown=OS.bind(this),this._onTouchStart=BS.bind(this),this._onTouchMove=kS.bind(this),this._onMouseDown=NS.bind(this),this._onMouseMove=FS.bind(this),this._interceptControlDown=GS.bind(this),this._interceptControlUp=HS.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(e){this._cursorStyle=e,e==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor=""}get cursorStyle(){return this._cursorStyle}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=Et.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this._cursorStyle==="grab"&&(this.domElement.style.cursor="")}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0),this.object.updateProjectionMatrix(),this.dispatchEvent(y0),this.update(),this.state=Et.NONE}pan(e,t){this._pan(e,t),this.update()}dollyIn(e){this._dollyIn(e),this.update()}dollyOut(e){this._dollyOut(e),this.update()}rotateLeft(e){this._rotateLeft(e),this.update()}rotateUp(e){this._rotateUp(e),this.update()}update(e=null){let t=this.object.position;bn.copy(t).sub(this.target),bn.applyQuaternion(this._quat),this._spherical.setFromVector3(bn),this.autoRotate&&this.state===Et.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=ti:n>Math.PI&&(n-=ti),s<-Math.PI?s+=ti:s>Math.PI&&(s-=ti),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let a=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=a!=this._spherical.radius}if(bn.setFromSpherical(this._spherical),bn.applyQuaternion(this._quatInverse),t.copy(this.target).add(bn),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let a=null;if(this.object.isPerspectiveCamera){let o=bn.length();a=this._clampDistance(o*this._scale);let c=o-a;this.object.position.addScaledVector(this._dollyDirection,c),this.object.updateMatrixWorld(),r=!!c}else if(this.object.isOrthographicCamera){let o=new R(this._mouse.x,this._mouse.y,0);o.unproject(this.object);let c=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=c!==this.object.zoom;let l=new R(this._mouse.x,this._mouse.y,0);l.unproject(this.object),this.object.position.sub(l).add(o),this.object.updateMatrixWorld(),a=bn.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;a!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position):(zh.origin.copy(this.object.position),zh.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(zh.direction))<PS?this.object.lookAt(this.target):(_0.setFromNormalAndCoplanarPoint(this.object.up,this.target),zh.intersectPlane(_0,this.target))))}else if(this.object.isOrthographicCamera){let a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),a!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>yf||8*(1-this._lastQuaternion.dot(this.object.quaternion))>yf||this._lastTargetPosition.distanceToSquared(this.target)>yf?(this.dispatchEvent(y0),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?ti/60*this.autoRotateSpeed*e:ti/60/60*this.autoRotateSpeed}_getZoomScale(e){let t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){bn.setFromMatrixColumn(t,0),bn.multiplyScalar(-e),this._panOffset.add(bn)}_panUp(e,t){this.screenSpacePanning===!0?bn.setFromMatrixColumn(t,1):(bn.setFromMatrixColumn(t,0),bn.crossVectors(this.object.up,bn)),bn.multiplyScalar(e),this._panOffset.add(bn)}_pan(e,t){let n=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;bn.copy(s).sub(this.target);let r=bn.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*r/n.clientHeight,this.object.matrix),this._panUp(2*t*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),s=e-n.left,r=t-n.top,a=n.width,o=n.height;this._mouse.x=s/a*2-1,this._mouse.y=-(r/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientY),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(ti*this._rotateDelta.x/t.clientHeight),this._rotateUp(ti*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(ti*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-ti*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(ti*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-ti*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panStart.set(n,s)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(n*n+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let n=this._getSecondPointerPosition(e),s=.5*(e.pageX+n.x),r=.5*(e.pageY+n.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(ti*this._rotateDelta.x/t.clientHeight),this._rotateUp(ti*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let a=(e.pageX+t.x)*.5,o=(e.pageY+t.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new ne,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,n={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function IS(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function LS(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function DS(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(M0),this.state=Et.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function NS(i){let e;switch(i.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case Zs.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=Et.DOLLY;break;case Zs.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=Et.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=Et.ROTATE}break;case Zs.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=Et.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=Et.PAN}break;default:this.state=Et.NONE}this.state!==Et.NONE&&this.dispatchEvent(_f)}function FS(i){switch(this.state){case Et.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case Et.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case Et.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function US(i){this.enabled===!1||this.enableZoom===!1||this.state!==Et.NONE||(i.preventDefault(),this.dispatchEvent(_f),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(M0))}function OS(i){this.enabled!==!1&&this._handleKeyDown(i)}function BS(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case $s.ROTATE:if(this.enableRotate===!1){this.state=Et.NONE;break}this._handleTouchStartRotate(i),this.state=Et.TOUCH_ROTATE;break;case $s.PAN:if(this.enablePan===!1){this.state=Et.NONE;break}this._handleTouchStartPan(i),this.state=Et.TOUCH_PAN;break;default:this.state=Et.NONE}break;case 2:switch(this.touches.TWO){case $s.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=Et.TOUCH_DOLLY_PAN;break;case $s.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=Et.TOUCH_DOLLY_ROTATE;break;default:this.state=Et.NONE}break;default:this.state=Et.NONE}this.state!==Et.NONE&&this.dispatchEvent(_f)}function kS(i){switch(this._trackPointer(i),this.state){case Et.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case Et.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case Et.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case Et.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=Et.NONE}}function zS(i){this.enabled!==!1&&i.preventDefault()}function GS(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function HS(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var Hh=class extends Ws{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let e=new Yt;e.deleteAttribute("uv");let t=new Vt({side:Tn}),n=new Vt,s=new Ki(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new ot(e,t);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let a=new Sr(e,n,6),o=new Ct;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),a.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),a.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),a.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),a.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),a.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),a.setMatrixAt(5,o.matrix),this.add(a);let c=new ot(e,za(50));c.position.set(-16.116,14.37,8.208),c.scale.set(.1,2.428,2.739),this.add(c);let l=new ot(e,za(50));l.position.set(-16.109,18.021,-8.207),l.scale.set(.1,2.425,2.751),this.add(l);let h=new ot(e,za(17));h.position.set(14.904,12.198,-1.832),h.scale.set(.15,4.265,6.331),this.add(h);let u=new ot(e,za(43));u.position.set(-.462,8.89,14.52),u.scale.set(4.38,5.441,.088),this.add(u);let d=new ot(e,za(20));d.position.set(3.235,11.486,-12.541),d.scale.set(2.5,2,.1),this.add(d);let f=new ot(e,za(100));f.position.set(0,20,0),f.scale.set(1,.1,1),this.add(f)}dispose(){super.dispose();let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function za(i){return new Ar({color:0,emissive:16777215,emissiveIntensity:i})}var S0=new Kt,Vh=new R,Or=class extends Jo{constructor(){super(),this.isLineSegmentsGeometry=!0,this.type="LineSegmentsGeometry";let e=[-1,2,0,1,2,0,-1,1,0,1,1,0,-1,0,0,1,0,0,-1,-1,0,1,-1,0],t=[-1,2,1,2,-1,1,1,1,-1,-1,1,-1,-1,-2,1,-2],n=[0,2,1,2,3,1,2,4,3,4,5,3,4,6,5,6,7,5];this.setIndex(n),this.setAttribute("position",new Ue(e,3)),this.setAttribute("uv",new Ue(t,2))}applyMatrix4(e){let t=this.attributes.instanceStart,n=this.attributes.instanceEnd;return t!==void 0&&(t.applyMatrix4(e),n.applyMatrix4(e),t.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}setPositions(e){let t;e instanceof Float32Array?t=e:Array.isArray(e)&&(t=new Float32Array(e));let n=this.attributes.instanceStart;if(n!==void 0&&n.count===t.length/6)n.data.array=t,n.data.needsUpdate=!0;else{let s=new Js(t,6,1);this.setAttribute("instanceStart",new Fn(s,3,0)),this.setAttribute("instanceEnd",new Fn(s,3,3))}return this.instanceCount=this.attributes.instanceStart.count,this.computeBoundingBox(),this.computeBoundingSphere(),this}setColors(e){let t;e instanceof Float32Array?t=e:Array.isArray(e)&&(t=new Float32Array(e));let n=this.attributes.instanceColorStart;if(n!==void 0&&n.count===t.length/6)n.data.array=t,n.data.needsUpdate=!0;else{let s=new Js(t,6,1);this.setAttribute("instanceColorStart",new Fn(s,3,0)),this.setAttribute("instanceColorEnd",new Fn(s,3,3))}return this}fromWireframeGeometry(e){return this.setPositions(e.attributes.position.array),this}fromEdgesGeometry(e){return this.setPositions(e.attributes.position.array),this}fromMesh(e){return this.fromWireframeGeometry(new qo(e.geometry)),this}fromLineSegments(e){let t=e.geometry;return this.setPositions(t.attributes.position.array),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Kt);let e=this.attributes.instanceStart,t=this.attributes.instanceEnd;e!==void 0&&t!==void 0&&(this.boundingBox.setFromBufferAttribute(e),S0.setFromBufferAttribute(t),this.boundingBox.union(S0))}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new rn),this.boundingBox===null&&this.computeBoundingBox();let e=this.attributes.instanceStart,t=this.attributes.instanceEnd;if(e!==void 0&&t!==void 0){let n=this.boundingSphere.center;this.boundingBox.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)Vh.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Vh)),Vh.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Vh));this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error("THREE.LineSegmentsGeometry.computeBoundingSphere(): Computed radius is NaN. The instanced position data is likely to have NaN values.",this)}}toJSON(){}};we.line={worldUnits:{value:1},linewidth:{value:1},resolution:{value:new ne},dashOffset:{value:0},dashScale:{value:1},dashSize:{value:1},gapSize:{value:1}};Yn.line={uniforms:pc.merge([we.common,we.fog,we.line]),vertexShader:`
		#include <common>
		#include <color_pars_vertex>
		#include <fog_pars_vertex>
		#include <logdepthbuf_pars_vertex>
		#include <clipping_planes_pars_vertex>

		uniform float linewidth;
		uniform vec2 resolution;

		attribute vec3 instanceStart;
		attribute vec3 instanceEnd;

		attribute vec3 instanceColorStart;
		attribute vec3 instanceColorEnd;

		#ifdef WORLD_UNITS

			varying vec4 worldPos;
			varying vec3 worldStart;
			varying vec3 worldEnd;

			#ifdef USE_DASH

				varying vec2 vUv;

			#endif

		#else

			varying vec2 vUv;

		#endif

		#ifdef USE_DASH

			uniform float dashScale;
			attribute float instanceDistanceStart;
			attribute float instanceDistanceEnd;
			varying float vLineDistance;

		#endif

		float trimSegmentAlpha( const in vec4 start, const in vec4 end ) {

			// compute the interpolation factor needed to trim the segment so it terminates
			// between the camera plane and the near plane

			// conservative estimate of the near plane
			float a = projectionMatrix[ 2 ][ 2 ]; // 3nd entry in 3th column
			float b = projectionMatrix[ 3 ][ 2 ]; // 3nd entry in 4th column

			// we need different nearEstimate formula for reversed and default depth buffer
			// a is positive with a reversed depth buffer so it can be used for controlling the code flow
			float nearEstimate = ( a > 0.0 ) ? ( - b / ( a + 1.0 ) ) : ( - 0.5 * b / a );

			return ( nearEstimate - start.z ) / ( end.z - start.z );

		}

		void main() {

			#ifdef USE_COLOR

				vColor.xyz = ( position.y < 0.5 ) ? instanceColorStart : instanceColorEnd;

			#endif

			float aspect = resolution.x / resolution.y;

			// camera space
			vec4 start = modelViewMatrix * vec4( instanceStart, 1.0 );
			vec4 end = modelViewMatrix * vec4( instanceEnd, 1.0 );

			#ifdef USE_DASH

				float lineDistanceStart = dashScale * instanceDistanceStart;
				float lineDistanceEnd = dashScale * instanceDistanceEnd;

			#endif

			#ifdef WORLD_UNITS

				worldStart = start.xyz;
				worldEnd = end.xyz;

			#else

				vUv = uv;

			#endif

			// special case for perspective projection, and segments that terminate either in, or behind, the camera plane
			// clearly the gpu firmware has a way of addressing this issue when projecting into ndc space
			// but we need to perform ndc-space calculations in the shader, so we must address this issue directly
			// perhaps there is a more elegant solution -- WestLangley

			bool perspective = ( projectionMatrix[ 2 ][ 3 ] == - 1.0 ); // 4th entry in the 3rd column

			if ( perspective ) {

				if ( start.z < 0.0 && end.z >= 0.0 ) {

					float alpha = trimSegmentAlpha( start, end );
					end.xyz = mix( start.xyz, end.xyz, alpha );

					#ifdef USE_DASH

						lineDistanceEnd = mix( lineDistanceStart, lineDistanceEnd, alpha );

					#endif

				} else if ( end.z < 0.0 && start.z >= 0.0 ) {

					float alpha = trimSegmentAlpha( end, start );
					start.xyz = mix( end.xyz, start.xyz, alpha );

					#ifdef USE_DASH

						lineDistanceStart = mix( lineDistanceEnd, lineDistanceStart, alpha );

					#endif

				}

			}

			#ifdef USE_DASH

				vLineDistance = ( position.y < 0.5 ) ? lineDistanceStart : lineDistanceEnd;
				vUv = uv;

			#endif

			// clip space
			vec4 clipStart = projectionMatrix * start;
			vec4 clipEnd = projectionMatrix * end;

			// ndc space
			vec3 ndcStart = clipStart.xyz / clipStart.w;
			vec3 ndcEnd = clipEnd.xyz / clipEnd.w;

			// direction
			vec2 dir = ndcEnd.xy - ndcStart.xy;

			// account for clip-space aspect ratio
			dir.x *= aspect;
			dir = normalize( dir );

			#ifdef WORLD_UNITS

				vec3 worldDir = normalize( end.xyz - start.xyz );
				vec3 tmpFwd = perspective ? normalize( mix( start.xyz, end.xyz, 0.5 ) ) : vec3( 0.0, 0.0, - 1.0 );
				vec3 worldUp = normalize( cross( worldDir, tmpFwd ) );
				vec3 worldFwd = cross( worldDir, worldUp );
				worldPos = position.y < 0.5 ? start: end;

				// height offset
				float hw = linewidth * 0.5;
				worldPos.xyz += position.x < 0.0 ? hw * worldUp : - hw * worldUp;

				// don't extend the line if we're rendering dashes because we
				// won't be rendering the endcaps
				#ifndef USE_DASH

					// cap extension
					worldPos.xyz += position.y < 0.5 ? - hw * worldDir : hw * worldDir;

					// add width to the box
					worldPos.xyz += worldFwd * hw;

					// endcaps
					if ( position.y > 1.0 || position.y < 0.0 ) {

						worldPos.xyz -= worldFwd * 2.0 * hw;

					}

				#endif

				// project the worldpos
				vec4 clip = projectionMatrix * worldPos;

				// shift the depth of the projected points so the line
				// segments overlap neatly
				vec3 clipPose = ( position.y < 0.5 ) ? ndcStart : ndcEnd;

				// only shift the depth of vertices in front of the camera (#35137)
				if ( clip.w > 0.0 ) clip.z = clipPose.z * clip.w;

			#else

				vec2 offset = vec2( dir.y, - dir.x );
				// undo aspect ratio adjustment
				dir.x /= aspect;
				offset.x /= aspect;

				// sign flip
				if ( position.x < 0.0 ) offset *= - 1.0;

				// endcaps
				if ( position.y < 0.0 ) {

					offset += - dir;

				} else if ( position.y > 1.0 ) {

					offset += dir;

				}

				// adjust for linewidth
				offset *= linewidth;

				// adjust for clip-space to screen-space conversion // maybe resolution should be based on viewport ...
				offset /= resolution.y;

				// select end
				vec4 clip = ( position.y < 0.5 ) ? clipStart : clipEnd;

				// back to clip space
				offset *= clip.w;

				clip.xy += offset;

			#endif

			gl_Position = clip;

			vec4 mvPosition = ( position.y < 0.5 ) ? start : end; // this is an approximation

			#include <logdepthbuf_vertex>
			#include <clipping_planes_vertex>
			#include <fog_vertex>

		}
		`,fragmentShader:`
		uniform vec3 diffuse;
		uniform float opacity;
		uniform float linewidth;

		#ifdef USE_DASH

			uniform float dashOffset;
			uniform float dashSize;
			uniform float gapSize;

		#endif

		varying float vLineDistance;

		#ifdef WORLD_UNITS

			varying vec4 worldPos;
			varying vec3 worldStart;
			varying vec3 worldEnd;

			#ifdef USE_DASH

				varying vec2 vUv;

			#endif

		#else

			varying vec2 vUv;

		#endif

		#include <common>
		#include <color_pars_fragment>
		#include <fog_pars_fragment>
		#include <logdepthbuf_pars_fragment>
		#include <clipping_planes_pars_fragment>

		vec2 closestLineToLine(vec3 p1, vec3 p2, vec3 p3, vec3 p4) {

			float mua;
			float mub;

			vec3 p13 = p1 - p3;
			vec3 p43 = p4 - p3;

			vec3 p21 = p2 - p1;

			float d1343 = dot( p13, p43 );
			float d4321 = dot( p43, p21 );
			float d1321 = dot( p13, p21 );
			float d4343 = dot( p43, p43 );
			float d2121 = dot( p21, p21 );

			float denom = d2121 * d4343 - d4321 * d4321;

			float numer = d1343 * d4321 - d1321 * d4343;

			mua = numer / denom;
			mua = clamp( mua, 0.0, 1.0 );
			mub = ( d1343 + d4321 * ( mua ) ) / d4343;
			mub = clamp( mub, 0.0, 1.0 );

			return vec2( mua, mub );

		}

		void main() {

			float alpha = opacity;
			vec4 diffuseColor = vec4( diffuse, alpha );

			#include <clipping_planes_fragment>

			#ifdef USE_DASH

				if ( vUv.y < - 1.0 || vUv.y > 1.0 ) discard; // discard endcaps

				if ( mod( vLineDistance + dashOffset, dashSize + gapSize ) > dashSize ) discard; // todo - FIX

			#endif

			#ifdef WORLD_UNITS

				float len;

				if ( isOrthographic ) {

					// View rays are parallel to the z axis so the distance reduces to camera-space XY
					vec2 lineDir = worldEnd.xy - worldStart.xy;
					float t = clamp( dot( worldPos.xy - worldStart.xy, lineDir ) / dot( lineDir, lineDir ), 0.0, 1.0 );
					len = length( worldStart.xy + lineDir * t - worldPos.xy );

				} else {

					// Find the closest points on the view ray and the line segment
					vec3 rayEnd = normalize( worldPos.xyz ) * 1e5;
					vec3 lineDir = worldEnd - worldStart;
					vec2 params = closestLineToLine( worldStart, worldEnd, vec3( 0.0, 0.0, 0.0 ), rayEnd );

					vec3 p1 = worldStart + lineDir * params.x;
					vec3 p2 = rayEnd * params.y;
					vec3 delta = p1 - p2;
					len = length( delta );

				}

				float norm = len / linewidth;

				#ifndef USE_DASH

					#ifdef USE_ALPHA_TO_COVERAGE

						float dnorm = fwidth( norm );
						alpha = 1.0 - smoothstep( 0.5 - dnorm, 0.5 + dnorm, norm );

					#else

						if ( norm > 0.5 ) {

							discard;

						}

					#endif

				#endif

			#else

				#ifdef USE_ALPHA_TO_COVERAGE

					// artifacts appear on some hardware if a derivative is taken within a conditional
					float a = vUv.x;
					float b = ( vUv.y > 0.0 ) ? vUv.y - 1.0 : vUv.y + 1.0;
					float len2 = a * a + b * b;
					float dlen = fwidth( len2 );

					if ( abs( vUv.y ) > 1.0 ) {

						alpha = 1.0 - smoothstep( 1.0 - dlen, 1.0 + dlen, len2 );

					}

				#else

					if ( abs( vUv.y ) > 1.0 ) {

						float a = vUv.x;
						float b = ( vUv.y > 0.0 ) ? vUv.y - 1.0 : vUv.y + 1.0;
						float len2 = a * a + b * b;

						if ( len2 > 1.0 ) discard;

					}

				#endif

			#endif

			#include <logdepthbuf_fragment>
			#include <color_fragment>

			gl_FragColor = vec4( diffuseColor.rgb, alpha );

			#include <tonemapping_fragment>
			#include <colorspace_fragment>
			#include <fog_fragment>
			#include <premultiplied_alpha_fragment>

		}
		`};var Ga=class extends fi{constructor(e){super({type:"LineMaterial",uniforms:pc.clone(Yn.line.uniforms),vertexShader:Yn.line.vertexShader,fragmentShader:Yn.line.fragmentShader,clipping:!0}),this.isLineMaterial=!0,this.setValues(e)}get color(){return this.uniforms.diffuse.value}set color(e){this.uniforms.diffuse.value=e}get worldUnits(){return"WORLD_UNITS"in this.defines}set worldUnits(e){e===!0!==this.worldUnits&&(this.needsUpdate=!0),e===!0?this.defines.WORLD_UNITS="":delete this.defines.WORLD_UNITS}get linewidth(){return this.uniforms.linewidth.value}set linewidth(e){this.uniforms.linewidth&&(this.uniforms.linewidth.value=e)}get dashed(){return"USE_DASH"in this.defines}set dashed(e){e===!0!==this.dashed&&(this.needsUpdate=!0),e===!0?this.defines.USE_DASH="":delete this.defines.USE_DASH}get dashScale(){return this.uniforms.dashScale.value}set dashScale(e){this.uniforms.dashScale.value=e}get dashSize(){return this.uniforms.dashSize.value}set dashSize(e){this.uniforms.dashSize.value=e}get dashOffset(){return this.uniforms.dashOffset.value}set dashOffset(e){this.uniforms.dashOffset.value=e}get gapSize(){return this.uniforms.gapSize.value}set gapSize(e){this.uniforms.gapSize.value=e}get opacity(){return this.uniforms.opacity.value}set opacity(e){this.uniforms&&(this.uniforms.opacity.value=e)}get resolution(){return this.uniforms.resolution.value}set resolution(e){this.uniforms.resolution.value.copy(e)}get alphaToCoverage(){return"USE_ALPHA_TO_COVERAGE"in this.defines}set alphaToCoverage(e){this.defines&&(e===!0!==this.alphaToCoverage&&(this.needsUpdate=!0),e===!0?this.defines.USE_ALPHA_TO_COVERAGE="":delete this.defines.USE_ALPHA_TO_COVERAGE)}};var Mf=new it,w0=new R,E0=new R,An=new it,Rn=new it,es=new it,Sf=new R,wf=new Ie,Cn=new ec,T0=new R,Wh=new Kt,jh=new rn,ts=new it,ns,Br;function A0(i,e,t){return ts.set(0,0,-e,1).applyMatrix4(i.projectionMatrix),ts.multiplyScalar(1/ts.w),ts.x=Br/t.width,ts.y=Br/t.height,ts.applyMatrix4(i.projectionMatrixInverse),ts.multiplyScalar(1/ts.w),Math.abs(Math.max(ts.x,ts.y))}function VS(i,e){let t=i.matrixWorld,n=i.geometry,s=n.attributes.instanceStart,r=n.attributes.instanceEnd,a=Math.min(n.instanceCount,s.count);for(let o=0,c=a;o<c;o++){Cn.start.fromBufferAttribute(s,o),Cn.end.fromBufferAttribute(r,o),Cn.applyMatrix4(t);let l=new R,h=new R;ns.distanceSqToSegment(Cn.start,Cn.end,h,l),h.distanceTo(l)<Br*.5&&e.push({point:h,pointOnLine:l,distance:ns.origin.distanceTo(h),object:i,face:null,faceIndex:o,uv:null,uv1:null})}}function WS(i,e,t){let n=e.projectionMatrix,r=i.material.resolution,a=i.matrixWorld,o=i.geometry,c=o.attributes.instanceStart,l=o.attributes.instanceEnd,h=Math.min(o.instanceCount,c.count),u=-e.near;ns.at(1,es),es.w=1,es.applyMatrix4(e.matrixWorldInverse),es.applyMatrix4(n),es.multiplyScalar(1/es.w),es.x*=r.x/2,es.y*=r.y/2,es.z=0,Sf.copy(es),wf.multiplyMatrices(e.matrixWorldInverse,a);for(let d=0,f=h;d<f;d++){if(An.fromBufferAttribute(c,d),Rn.fromBufferAttribute(l,d),An.w=1,Rn.w=1,An.applyMatrix4(wf),Rn.applyMatrix4(wf),An.z>u&&Rn.z>u)continue;if(An.z>u){let M=An.z-Rn.z,_=(An.z-u)/M;An.lerp(Rn,_)}else if(Rn.z>u){let M=Rn.z-An.z,_=(Rn.z-u)/M;Rn.lerp(An,_)}An.applyMatrix4(n),Rn.applyMatrix4(n),An.multiplyScalar(1/An.w),Rn.multiplyScalar(1/Rn.w),An.x*=r.x/2,An.y*=r.y/2,Rn.x*=r.x/2,Rn.y*=r.y/2,Cn.start.copy(An),Cn.start.z=0,Cn.end.copy(Rn),Cn.end.z=0;let b=Cn.closestPointToPointParameter(Sf,!0);Cn.at(b,T0);let m=zt.lerp(An.z,Rn.z,b),g=m>=-1&&m<=1,v=Sf.distanceTo(T0)<Br*.5;if(g&&v){Cn.start.fromBufferAttribute(c,d),Cn.end.fromBufferAttribute(l,d),Cn.start.applyMatrix4(a),Cn.end.applyMatrix4(a);let M=new R,_=new R;ns.distanceSqToSegment(Cn.start,Cn.end,_,M),t.push({point:_,pointOnLine:M,distance:ns.origin.distanceTo(_),object:i,face:null,faceIndex:d,uv:null,uv1:null})}}}var qh=class extends ot{constructor(e=new Or,t=new Ga({color:Math.random()*16777215})){super(e,t),this.isLineSegments2=!0,this.type="LineSegments2"}computeLineDistances(){let e=this.geometry,t=e.attributes.instanceStart,n=e.attributes.instanceEnd,s=new Float32Array(2*t.count);for(let a=0,o=0,c=t.count;a<c;a++,o+=2)w0.fromBufferAttribute(t,a),E0.fromBufferAttribute(n,a),s[o]=o===0?0:s[o-1],s[o+1]=s[o]+w0.distanceTo(E0);let r=e.attributes.instanceDistanceStart;if(r!==void 0&&r.count===t.count)r.data.array=s,r.data.needsUpdate=!0;else{let a=new Js(s,2,1);e.setAttribute("instanceDistanceStart",new Fn(a,1,0)),e.setAttribute("instanceDistanceEnd",new Fn(a,1,1))}return this}raycast(e,t){let n=this.material.worldUnits,s=e.camera;if(s===null&&!n&&console.error('LineSegments2: "Raycaster.camera" needs to be set in order to raycast against LineSegments2 while worldUnits is set to false.'),n===!1&&(this.material.resolution.x===0||this.material.resolution.y===0))return;let r=e.params.Line2!==void 0&&e.params.Line2.threshold||0;ns=e.ray;let a=this.matrixWorld,o=this.geometry,c=this.material;Br=c.linewidth+r,o.boundingSphere===null&&o.computeBoundingSphere(),jh.copy(o.boundingSphere).applyMatrix4(a);let l;if(n)l=Br*.5;else{let u=Math.max(s.near,jh.distanceToPoint(ns.origin));l=A0(s,u,c.resolution)}if(jh.radius+=l,ns.intersectsSphere(jh)===!1)return;o.boundingBox===null&&o.computeBoundingBox(),Wh.copy(o.boundingBox).applyMatrix4(a);let h;if(n)h=Br*.5;else{let u=Math.max(s.near,Wh.distanceToPoint(ns.origin));h=A0(s,u,c.resolution)}Wh.expandByScalar(h),ns.intersectsBox(Wh)!==!1&&(n?VS(this,t):WS(this,s,t))}onBeforeRender(e){let t=this.material.uniforms;t&&t.resolution&&(e.getViewport(Mf),this.material.uniforms.resolution.value.set(Mf.z,Mf.w))}};var Gt={alto:{b:2.62,p:2.6},forjado:.3,rellano:.97,plantas:{b:{casco:[[-4.94,-7.741],[-4.94,-1.345],[-4.031,-1.345],[-4.031,7.647],[1.436,7.647],[1.436,-1.456],[4.953,-1.456],[4.953,-7.741]],muros:[[[1.655,-7.441],[3.284,-7.441],[3.284,-7.741],[1.655,-7.741]],[[4.653,-7.441],[4.953,-7.441],[4.953,-7.741],[4.653,-7.741]],[[1.136,-2.864],[.624,-2.864],[.624,-2.765],[1.136,-2.765],[1.136,-2.671],[1.235,-2.671],[1.235,-3.795],[-.764,-3.795],[-.764,-7.441],[-.163,-7.441],[-.163,-7.741],[-.912,-7.741],[-.912,-3.535],[-.703,-3.535],[-.703,-3.693],[1.136,-3.693]],[[-.703,-2.864],[-.703,-3.037],[-.912,-3.037],[-.912,-2.669],[-.703,-2.669],[-.703,-2.765],[-.135,-2.765],[-.135,-2.864]],[[2.833,-1.756],[2.833,-2.835],[2.236,-2.835],[2.236,-2.735],[2.735,-2.735],[2.735,-1.756],[1.235,-1.756],[1.235,-1.812],[1.136,-1.812],[1.136,-1.456],[4.953,-1.456],[4.953,-3.645],[4.653,-3.645],[4.653,-1.756]],[[-.703,-.496],[-1.303,-.496],[-1.303,-1.495],[-.703,-1.495],[-.703,-1.709],[-.912,-1.709],[-.912,-1.647],[-1.606,-1.647],[-1.606,-1.495],[-1.402,-1.495],[-1.402,-.396],[-.703,-.396]],[[-.532,7.347],[-3.731,7.347],[-3.731,.653],[-.646,.653],[-.646,.503],[-3.729,.503],[-3.729,.505],[-4.031,.505],[-4.031,7.647],[-.532,7.647]],[[-3.731,-1.495],[-2.566,-1.495],[-2.566,-1.647],[-4.64,-1.647],[-4.64,-7.741],[-4.94,-7.741],[-4.94,-1.345],[-4.073,-1.345],[-4.073,-1.347],[-3.731,-1.347]],[[1.136,.503],[1.136,1.603],[1.436,1.603],[1.436,.503]],[[1.436,3.62],[1.436,2.9],[1.136,2.9],[1.136,3.62]],[[1.436,7.647],[1.436,7.347],[1.136,7.347],[1.136,7.647]]],fachada:[{id:"fachada-b-0",a:[-4.94,-7.741],b:[-4.94,-1.345],n:[-1,0],huecos:[],y0:0},{id:"fachada-b-1",a:[-4.94,-1.345],b:[-4.031,-1.345],n:[0,1],huecos:[],y0:0},{id:"fachada-b-2",a:[-4.031,-1.345],b:[-4.031,7.647],n:[-1,0],huecos:[],y0:0},{id:"fachada-b-3",a:[-4.031,7.647],b:[1.436,7.647],n:[0,1],huecos:[[3.498,5.167,0,2.3]],y0:0},{id:"fachada-b-4",a:[1.436,7.647],b:[1.436,-1.456],n:[1,0],huecos:[[.3,4.026,0,2.3],[4.746,6.044,.9,2.3],[7.143,7.676,0,2.3],[7.676,8.636,0,2.3],[8.636,9.103,0,2.3]],y0:0},{id:"fachada-b-5",a:[1.436,-1.456],b:[4.953,-1.456],n:[0,1],huecos:[],y0:0},{id:"fachada-b-6",a:[4.953,-1.456],b:[4.953,-7.741],n:[1,0],huecos:[[2.189,5.985,0,2.3]],y0:0},{id:"fachada-b-7",a:[4.953,-7.741],b:[-4.94,-7.741],n:[0,-1],huecos:[[.3,1.668,.9,2.2],[3.297,5.116,1.05,2.2],[5.865,9.593,0,2.3]],y0:0}],huecos:[{id:"hueco-b-0",a:[-4.64,-7.741],b:[-.912,-7.441],tipo:"garaje",y0:0,y1:2.3,bisagra:0,sentido:0},{id:"hueco-b-1",a:[-.163,-7.741],b:[1.655,-7.441],tipo:"ventana",y0:1.05,y1:2.2,bisagra:0,sentido:0},{id:"hueco-b-2",a:[3.284,-7.741],b:[4.653,-7.441],tipo:"ventana",y0:.9,y1:2.2,bisagra:0,sentido:0},{id:"hueco-b-3",a:[4.653,-7.441],b:[4.953,-3.645],tipo:"ventana",y0:0,y1:2.3,bisagra:0,sentido:0},{id:"hueco-b-4",a:[-.912,-3.535],b:[-.703,-3.037],tipo:"ventana",y0:1.4,y1:2.1,bisagra:0,sentido:0},{id:"hueco-b-5",a:[-.912,-2.669],b:[-.703,-1.709],tipo:"puerta",y0:0,y1:2.1,bisagra:1,sentido:-1},{id:"hueco-b-6",a:[-.135,-2.864],b:[.624,-2.765],tipo:"puerta",y0:0,y1:2.1,bisagra:1,sentido:1},{id:"hueco-b-7",a:[1.136,-2.671],b:[1.235,-1.812],tipo:"puerta",y0:0,y1:2.1,bisagra:1,sentido:1},{id:"hueco-b-8",a:[-2.566,-1.647],b:[-1.606,-1.495],tipo:"puerta",y0:0,y1:2,bisagra:-1,sentido:1},{id:"hueco-b-9",a:[1.136,-1.456],b:[1.436,-.989],tipo:"ventana",y0:0,y1:2.3,bisagra:0,sentido:0},{id:"hueco-b-10",a:[1.136,-.989],b:[1.436,-.029],tipo:"puerta",y0:0,y1:2.3,bisagra:-1,sentido:-1},{id:"hueco-b-11",a:[1.136,-.029],b:[1.436,.503],tipo:"ventana",y0:0,y1:2.3,bisagra:0,sentido:0},{id:"hueco-b-12",a:[-.646,.503],b:[1.136,.653],tipo:"corredera",y0:0,y1:2.2,bisagra:-1,sentido:0},{id:"hueco-b-13",a:[1.136,1.603],b:[1.436,2.9],tipo:"ventana",y0:.9,y1:2.3,bisagra:0,sentido:0},{id:"hueco-b-14",a:[1.136,3.62],b:[1.436,7.347],tipo:"ventana",y0:0,y1:2.3,bisagra:0,sentido:0},{id:"hueco-b-15",a:[-.532,7.347],b:[1.136,7.647],tipo:"ventana",y0:0,y1:2.3,bisagra:0,sentido:0}]},p:{casco:[[-5.257,.723],[-4.055,.723],[-4.055,7.648],[1.437,7.648],[1.437,.733],[1.968,.733],[1.968,1.063],[2.269,1.063],[2.269,.313],[5.171,.313],[5.171,-8.112],[-5.257,-8.112]],muros:[[[-4.787,-7.632],[-4.787,-7.812],[-3.759,-7.812],[-3.759,-8.112],[-5.257,-8.112],[-5.257,-5.84],[-4.945,-5.84],[-4.945,-7.632]],[[-1.412,-5.821],[-.227,-5.821],[-.227,-5.971],[-.713,-5.971],[-.713,-7.062],[-.284,-7.062],[-.284,-7.812],[-.099,-7.812],[-.099,-8.112],[-1.987,-8.112],[-1.987,-7.812],[-.812,-7.812],[-.812,-5.92],[-1.412,-5.92]],[[-.812,-4.941],[-5.257,-4.941],[-5.257,-4.839],[-.713,-4.839],[-.713,-4.96],[-.812,-4.96]],[[-.713,-1.577],[-.713,-3.98],[-.812,-3.98],[-.812,-3.939],[-1.412,-3.939],[-1.412,-3.84],[-.812,-3.84],[-.812,-1.679],[-4.945,-1.679],[-4.945,-3.639],[-4.777,-3.639],[-4.777,-3.939],[-5.257,-3.939],[-5.257,.723],[-4.996,.723],[-4.996,-1.577]],[[1.136,1.44],[1.437,1.44],[1.437,.433],[.387,.433],[.378,-.771],[.378,-2.108],[2.07,-2.108],[2.07,-2.209],[.979,-2.209],[.979,-4.209],[1.58,-4.209],[1.58,-4.308],[1.437,-4.308],[1.437,-4.576],[1.287,-4.576],[1.287,-4.308],[.276,-4.308],[.276,-4.209],[.877,-4.209],[.877,-2.209],[.276,-2.209],[.276,1.063],[.387,1.063],[.387,.733],[1.136,.733]],[[-4.055,1.44],[-3.731,1.44],[-3.731,.423],[-4.055,.423]],[[-3.731,7.347],[-3.731,2.732],[-4.055,2.732],[-4.055,7.648],[1.437,7.648],[1.437,7.347]],[[4.681,-7.622],[5.171,-7.622],[5.171,-8.112],[4.681,-8.112]],[[.655,-5.821],[1.287,-5.821],[1.287,-5.441],[1.437,-5.441],[1.437,-7.812],[3.68,-7.812],[3.68,-8.112],[.432,-8.112],[.432,-7.812],[1.287,-7.812],[1.287,-5.971],[.655,-5.971]],[[5.171,-5.729],[4.871,-5.729],[4.871,-4.308],[2.868,-4.308],[2.868,-4.209],[4.871,-4.209],[4.871,-2.068],[5.171,-2.068]],[[3.649,.013],[2.07,.013],[2.07,-.988],[1.968,-.988],[1.968,1.063],[2.269,1.063],[2.269,.313],[3.649,.313]],[[4.652,.313],[5.171,.313],[5.171,-.177],[4.652,-.177]],[[1.136,3.674],[1.437,3.674],[1.437,2.732],[1.136,2.732]]],fachada:[{id:"fachada-p-0",a:[-5.257,.723],b:[-4.055,.723],n:[0,1],huecos:[[.26,1.201,.9,2.2]],y0:-1.01},{id:"fachada-p-1",a:[-4.055,.723],b:[-4.055,7.648],n:[-1,0],huecos:[[.717,2.009,.9,2.2]],y0:-1.01},{id:"fachada-p-2",a:[-4.055,7.648],b:[1.437,7.648],n:[0,1],huecos:[],y0:-.3},{id:"fachada-p-3",a:[1.437,7.648],b:[1.437,.733],n:[1,0],huecos:[[.301,3.974,0,2.2],[4.916,6.208,.9,2.2]],y0:-.3},{id:"fachada-p-4",a:[1.437,.733],b:[1.968,.733],n:[0,1],huecos:[[0,.531,1.3,2.2]],y0:-.3},{id:"fachada-p-5",a:[1.968,.733],b:[1.968,1.063],n:[-1,0],huecos:[],y0:-.3},{id:"fachada-p-6",a:[1.968,1.063],b:[2.269,1.063],n:[0,1],huecos:[],y0:-.3},{id:"fachada-p-7",a:[2.269,1.063],b:[2.269,.313],n:[1,0],huecos:[],y0:-.3},{id:"fachada-p-8",a:[2.269,.313],b:[5.171,.313],n:[0,1],huecos:[[1.38,2.383,.9,2.2]],y0:-.3},{id:"fachada-p-9",a:[5.171,.313],b:[5.171,-8.112],n:[1,0],huecos:[[.49,2.381,.9,2.2],[6.042,7.935,.9,2.2]],y0:-.3},{id:"fachada-p-10",a:[5.171,-8.112],b:[-5.257,-8.112],n:[0,-1],huecos:[[.49,1.491,.9,2.2],[4.739,5.27,1.3,2.2],[7.158,8.929,.9,2.2]],y0:-.3},{id:"fachada-p-11",a:[-5.257,-8.112],b:[-5.257,.723],n:[-1,0],huecos:[[2.272,3.171,.9,2.2],[3.273,4.173,.9,2.2]],y0:-.3}],huecos:[{id:"hueco-p-0",a:[-3.759,-8.112],b:[-1.987,-7.812],tipo:"ventana",y0:.9,y1:2.2,bisagra:0,sentido:0},{id:"hueco-p-1",a:[-.099,-8.112],b:[.432,-7.812],tipo:"ventana",y0:1.3,y1:2.2,bisagra:0,sentido:0},{id:"hueco-p-2",a:[3.68,-8.112],b:[4.681,-7.812],tipo:"ventana",y0:.9,y1:2.2,bisagra:0,sentido:0},{id:"hueco-p-3",a:[-5.257,-5.84],b:[-4.945,-4.941],tipo:"ventana",y0:.9,y1:2.2,bisagra:0,sentido:0},{id:"hueco-p-4",a:[-5.257,-4.839],b:[-4.945,-3.939],tipo:"ventana",y0:.9,y1:2.2,bisagra:0,sentido:0},{id:"hueco-p-5",a:[4.871,-7.622],b:[5.171,-5.729],tipo:"ventana",y0:.9,y1:2.2,bisagra:0,sentido:0},{id:"hueco-p-6",a:[4.871,-2.068],b:[5.171,-.177],tipo:"ventana",y0:.9,y1:2.2,bisagra:0,sentido:0},{id:"hueco-p-7",a:[3.649,.013],b:[4.652,.313],tipo:"ventana",y0:.9,y1:2.2,bisagra:0,sentido:0},{id:"hueco-p-8",a:[1.437,.433],b:[1.968,.733],tipo:"ventana",y0:1.3,y1:2.2,bisagra:0,sentido:0},{id:"hueco-p-9",a:[-4.996,.423],b:[-4.055,.723],tipo:"ventana",y0:.9,y1:2.2,bisagra:0,sentido:0},{id:"hueco-p-10",a:[-4.055,1.44],b:[-3.731,2.732],tipo:"ventana",y0:.9,y1:2.2,bisagra:0,sentido:0},{id:"hueco-p-11",a:[1.136,1.44],b:[1.437,2.732],tipo:"ventana",y0:.9,y1:2.2,bisagra:0,sentido:0},{id:"hueco-p-12",a:[1.136,3.674],b:[1.437,7.347],tipo:"ventana",y0:0,y1:2.2,bisagra:0,sentido:0},{id:"hueco-p-13",a:[-.812,-5.821],b:[-.713,-4.96],tipo:"puerta",y0:0,y1:2.1,bisagra:1,sentido:-1},{id:"hueco-p-14",a:[-.812,-4.839],b:[-.713,-3.98],tipo:"puerta",y0:0,y1:2.1,bisagra:-1,sentido:-1},{id:"hueco-p-15",a:[-.227,-5.971],b:[.655,-5.821],tipo:"corredera",y0:0,y1:2.1,bisagra:1,sentido:0},{id:"hueco-p-16",a:[1.287,-5.441],b:[1.437,-4.576],tipo:"corredera",y0:0,y1:2.1,bisagra:-1,sentido:0}]}},habitaciones:[{id:"garaje",nombre:"Garaje",planta:"b",contorno:[[-.912,-7.441],[-4.64,-7.441],[-4.64,-1.647],[-.912,-1.647]],area:21.6,panos:[{id:"garaje-0",a:[-.912,-7.441],b:[-4.64,-7.441],n:[0,1],huecos:[[0,3.728,0,2.3]]},{id:"garaje-1",a:[-4.64,-7.441],b:[-4.64,-1.647],n:[1,0],huecos:[]},{id:"garaje-2",a:[-4.64,-1.647],b:[-.912,-1.647],n:[0,-1],huecos:[[2.074,3.034,0,2]]},{id:"garaje-3",a:[-.912,-1.647],b:[-.912,-7.441],n:[-1,0],huecos:[[.063,1.023,0,2.1],[1.391,1.888,1.4,2.1]]}],libres:[]},{id:"cocina",nombre:"Cocina",planta:"b",contorno:[[1.235,-1.756],[2.735,-1.756],[2.735,-2.735],[2.236,-2.735],[2.236,-2.835],[2.833,-2.835],[2.833,-1.756],[4.653,-1.756],[4.653,-7.441],[-.764,-7.441],[-.764,-3.795],[1.235,-3.795]],area:26.57,panos:[{id:"cocina-0",a:[1.235,-1.756],b:[2.735,-1.756],n:[0,-1],huecos:[]},{id:"cocina-1",a:[2.735,-1.756],b:[2.735,-2.735],n:[-1,0],huecos:[]},{id:"cocina-2",a:[2.735,-2.735],b:[2.236,-2.735],n:[0,1],huecos:[]},{id:"cocina-3",a:[2.236,-2.735],b:[2.236,-2.835],n:[-1,0],huecos:[]},{id:"cocina-4",a:[2.236,-2.835],b:[2.833,-2.835],n:[0,-1],huecos:[]},{id:"cocina-5",a:[2.833,-2.835],b:[2.833,-1.756],n:[1,0],huecos:[]},{id:"cocina-6",a:[2.833,-1.756],b:[4.653,-1.756],n:[0,-1],huecos:[]},{id:"cocina-7",a:[4.653,-1.756],b:[4.653,-7.441],n:[-1,0],huecos:[[1.889,5.686,0,2.3]]},{id:"cocina-8",a:[4.653,-7.441],b:[-.764,-7.441],n:[0,1],huecos:[[0,1.369,.9,2.2],[2.998,4.816,1.05,2.2]]},{id:"cocina-9",a:[-.764,-7.441],b:[-.764,-3.795],n:[1,0],huecos:[]},{id:"cocina-10",a:[-.764,-3.795],b:[1.235,-3.795],n:[0,-1],huecos:[]},{id:"cocina-11",a:[1.235,-3.795],b:[1.235,-1.756],n:[1,0],huecos:[[1.124,1.983,0,2.1]]}],libres:[]},{id:"aseo",nombre:"Aseo",planta:"b",contorno:[[1.136,-3.693],[-.703,-3.693],[-.703,-2.864],[1.136,-2.864]],area:1.52,panos:[{id:"aseo-0",a:[1.136,-3.693],b:[-.703,-3.693],n:[0,1],huecos:[]},{id:"aseo-1",a:[-.703,-3.693],b:[-.703,-2.864],n:[1,0],huecos:[[.159,.656,1.4,2.1]]},{id:"aseo-2",a:[-.703,-2.864],b:[1.136,-2.864],n:[0,-1],huecos:[[.567,1.327,0,2.1]]},{id:"aseo-3",a:[1.136,-2.864],b:[1.136,-3.693],n:[-1,0],huecos:[]}],libres:[]},{id:"hall",nombre:"Hall",planta:"b",contorno:[[-.703,-2.765],[-.703,.503],[1.136,.503],[1.136,-2.765]],area:6.01,panos:[{id:"hall-0",a:[-.703,-2.765],b:[-.703,-1.487],n:[1,0],huecos:[[.096,1.056,0,2.1]]},{id:"hall-1",a:[-.703,-.505],b:[-.703,-.387],n:[1,0],huecos:[]},{id:"hall-2",a:[-.703,.503],b:[1.136,.503],n:[0,-1],huecos:[[.057,1.839,0,2.2]]},{id:"hall-3",a:[1.136,.503],b:[1.136,-2.765],n:[-1,0],huecos:[[0,.532,0,2.3],[.532,1.492,0,2.3],[1.492,1.959,0,2.3],[2.316,3.174,0,2.1]]},{id:"hall-4",a:[1.136,-2.765],b:[-.703,-2.765],n:[0,1],huecos:[[.512,1.271,0,2.1]]}],libres:[[[-.703,-1.487],[-.703,-.505]],[[-.703,-.387],[-.703,.503]]]},{id:"escalera-b",nombre:"Hueco de escalera",planta:"b",contorno:[[-1.402,-.396],[-1.402,-1.495],[-3.731,-1.495],[-3.731,.503],[-.702,.503],[-.702,-.396]],area:5.28,panos:[{id:"escalera-b-0",a:[-1.402,-.396],b:[-1.402,-1.495],n:[-1,0],huecos:[]},{id:"escalera-b-1",a:[-1.402,-1.495],b:[-3.731,-1.495],n:[0,1],huecos:[[.204,1.164,0,2]]},{id:"escalera-b-2",a:[-3.731,-1.495],b:[-3.731,.503],n:[1,0],huecos:[],alto:1.9},{id:"escalera-b-3",a:[-3.731,.503],b:[-.702,.503],n:[0,-1],huecos:[]},{id:"escalera-b-4",a:[-.702,-.396],b:[-1.402,-.396],n:[0,1],huecos:[]}],libres:[[[-.702,.503],[-.702,-.396]]]},{id:"salon",nombre:"Sal\xF3n",planta:"b",contorno:[[1.136,7.347],[1.136,.653],[-3.731,.653],[-3.731,7.347]],area:32.58,panos:[{id:"salon-0",a:[1.136,7.347],b:[1.136,.653],n:[-1,0],huecos:[[0,3.727,0,2.3],[4.447,5.744,.9,2.3]]},{id:"salon-1",a:[1.136,.653],b:[-3.731,.653],n:[0,1],huecos:[[0,1.782,0,2.2]]},{id:"salon-2",a:[-3.731,.653],b:[-3.731,7.347],n:[1,0],huecos:[]},{id:"salon-3",a:[-3.731,7.347],b:[1.136,7.347],n:[0,-1],huecos:[[3.199,4.867,0,2.3]]}],libres:[]},{id:"hab2",nombre:"Habitaci\xF3n 2",planta:"p",contorno:[[-4.945,-4.941],[-.812,-4.941],[-.812,-5.821],[-1.412,-5.821],[-1.412,-5.92],[-.812,-5.92],[-.812,-7.812],[-4.787,-7.812],[-4.787,-7.632],[-4.945,-7.632]],area:11.78,panos:[{id:"hab2-0",a:[-4.945,-4.941],b:[-.812,-4.941],n:[0,-1],huecos:[]},{id:"hab2-1",a:[-.812,-4.941],b:[-.812,-5.821],n:[-1,0],huecos:[[.019,.88,0,2.1]]},{id:"hab2-2",a:[-.812,-5.821],b:[-1.412,-5.821],n:[0,1],huecos:[]},{id:"hab2-3",a:[-1.412,-5.821],b:[-1.412,-5.92],n:[-1,0],huecos:[]},{id:"hab2-4",a:[-1.412,-5.92],b:[-.812,-5.92],n:[0,-1],huecos:[]},{id:"hab2-5",a:[-.812,-5.92],b:[-.812,-7.812],n:[-1,0],huecos:[]},{id:"hab2-6",a:[-.812,-7.812],b:[-4.787,-7.812],n:[0,1],huecos:[[1.175,2.947,.9,2.2]]},{id:"hab2-7",a:[-4.787,-7.812],b:[-4.787,-7.632],n:[1,0],huecos:[]},{id:"hab2-8",a:[-4.787,-7.632],b:[-4.945,-7.632],n:[0,1],huecos:[]},{id:"hab2-9",a:[-4.945,-7.632],b:[-4.945,-4.941],n:[1,0],huecos:[[1.792,2.691,.9,2.2]]}],libres:[]},{id:"hab3",nombre:"Habitaci\xF3n 3",planta:"p",contorno:[[-.812,-3.939],[-.812,-4.839],[-4.945,-4.839],[-4.945,-3.939],[-4.777,-3.939],[-4.777,-3.639],[-4.945,-3.639],[-4.945,-1.679],[-.812,-1.679],[-.812,-3.84],[-1.412,-3.84],[-1.412,-3.939]],area:12.96,panos:[{id:"hab3-0",a:[-.812,-3.939],b:[-.812,-4.839],n:[-1,0],huecos:[[.041,.9,0,2.1]]},{id:"hab3-1",a:[-.812,-4.839],b:[-4.945,-4.839],n:[0,1],huecos:[]},{id:"hab3-2",a:[-4.945,-4.839],b:[-4.945,-3.939],n:[1,0],huecos:[[0,.9,.9,2.2]]},{id:"hab3-3",a:[-4.945,-3.939],b:[-4.777,-3.939],n:[0,-1],huecos:[]},{id:"hab3-4",a:[-4.777,-3.939],b:[-4.777,-3.639],n:[1,0],huecos:[]},{id:"hab3-5",a:[-4.777,-3.639],b:[-4.945,-3.639],n:[0,1],huecos:[]},{id:"hab3-6",a:[-4.945,-3.639],b:[-4.945,-1.679],n:[1,0],huecos:[]},{id:"hab3-7",a:[-4.945,-1.679],b:[-.812,-1.679],n:[0,-1],huecos:[]},{id:"hab3-8",a:[-.812,-1.679],b:[-.812,-3.84],n:[-1,0],huecos:[]},{id:"hab3-9",a:[-.812,-3.84],b:[-1.412,-3.84],n:[0,1],huecos:[]},{id:"hab3-10",a:[-1.412,-3.84],b:[-1.412,-3.939],n:[-1,0],huecos:[]},{id:"hab3-11",a:[-1.412,-3.939],b:[-.812,-3.939],n:[0,-1],huecos:[]}],libres:[]},{id:"bano2",nombre:"Ba\xF1o 2",planta:"p",contorno:[[1.287,-5.971],[1.287,-7.812],[-.284,-7.812],[-.284,-7.062],[-.713,-7.062],[-.713,-5.971]],area:3.36,panos:[{id:"bano2-0",a:[1.287,-5.971],b:[1.287,-7.812],n:[-1,0],huecos:[]},{id:"bano2-1",a:[1.287,-7.812],b:[-.284,-7.812],n:[0,1],huecos:[[.855,1.386,1.3,2.2]]},{id:"bano2-2",a:[-.284,-7.812],b:[-.284,-7.062],n:[1,0],huecos:[]},{id:"bano2-3",a:[-.284,-7.062],b:[-.713,-7.062],n:[0,1],huecos:[]},{id:"bano2-4",a:[-.713,-7.062],b:[-.713,-5.971],n:[1,0],huecos:[]},{id:"bano2-5",a:[-.713,-5.971],b:[1.287,-5.971],n:[0,-1],huecos:[[.486,1.367,0,2.1]]}],libres:[]},{id:"hab1",nombre:"Habitaci\xF3n 1",planta:"p",contorno:[[4.681,-7.622],[4.681,-7.812],[1.437,-7.812],[1.437,-4.308],[1.58,-4.308],[1.58,-4.258],[2.868,-4.258],[2.868,-4.308],[4.871,-4.308],[4.871,-7.622]],area:12.06,panos:[{id:"hab1-0",a:[4.681,-7.622],b:[4.681,-7.812],n:[-1,0],huecos:[]},{id:"hab1-1",a:[4.681,-7.812],b:[1.437,-7.812],n:[0,1],huecos:[[0,1.001,.9,2.2]]},{id:"hab1-2",a:[1.437,-7.812],b:[1.437,-4.308],n:[1,0],huecos:[[2.371,3.236,0,2.1]]},{id:"hab1-3",a:[1.437,-4.308],b:[1.58,-4.308],n:[0,-1],huecos:[]},{id:"hab1-4",a:[1.58,-4.308],b:[1.58,-4.258],n:[1,0],huecos:[]},{id:"hab1-5",a:[2.868,-4.258],b:[2.868,-4.308],n:[-1,0],huecos:[]},{id:"hab1-6",a:[2.868,-4.308],b:[4.871,-4.308],n:[0,-1],huecos:[]},{id:"hab1-7",a:[4.871,-4.308],b:[4.871,-7.622],n:[-1,0],huecos:[[1.421,3.313,.9,2.2]]},{id:"hab1-8",a:[4.871,-7.622],b:[4.681,-7.622],n:[0,1],huecos:[]}],libres:[[[1.58,-4.258],[2.868,-4.258]]]},{id:"vestidor",nombre:"Vestidor",planta:"p",contorno:[[1.58,-4.209],[.979,-4.209],[.979,-2.209],[2.07,-2.209],[2.07,-2.108],[2.018,-2.108],[2.018,-.988],[2.07,-.988],[2.07,.013],[4.652,.013],[4.652,-.177],[4.871,-.177],[4.871,-4.209],[2.868,-4.209],[2.868,-4.26],[1.58,-4.26]],area:14.09,panos:[{id:"vestidor-0",a:[1.58,-4.209],b:[.979,-4.209],n:[0,1],huecos:[]},{id:"vestidor-1",a:[.979,-4.209],b:[.979,-2.209],n:[1,0],huecos:[]},{id:"vestidor-2",a:[.979,-2.209],b:[2.07,-2.209],n:[0,-1],huecos:[]},{id:"vestidor-3",a:[2.07,-2.209],b:[2.07,-2.108],n:[1,0],huecos:[]},{id:"vestidor-4",a:[2.07,-2.108],b:[2.018,-2.108],n:[0,1],huecos:[]},{id:"vestidor-5",a:[2.018,-.988],b:[2.07,-.988],n:[0,-1],huecos:[]},{id:"vestidor-6",a:[2.07,-.988],b:[2.07,.013],n:[1,0],huecos:[]},{id:"vestidor-7",a:[2.07,.013],b:[4.652,.013],n:[0,-1],huecos:[[1.58,2.582,.9,2.2]]},{id:"vestidor-8",a:[4.652,.013],b:[4.652,-.177],n:[-1,0],huecos:[]},{id:"vestidor-9",a:[4.652,-.177],b:[4.871,-.177],n:[0,-1],huecos:[]},{id:"vestidor-10",a:[4.871,-.177],b:[4.871,-4.209],n:[-1,0],huecos:[[0,1.891,.9,2.2]]},{id:"vestidor-11",a:[4.871,-4.209],b:[2.868,-4.209],n:[0,1],huecos:[]},{id:"vestidor-12",a:[2.868,-4.209],b:[2.868,-4.26],n:[-1,0],huecos:[]},{id:"vestidor-13",a:[1.58,-4.26],b:[1.58,-4.209],n:[1,0],huecos:[]}],libres:[[[2.018,-2.108],[2.018,-.988]],[[2.868,-4.26],[1.58,-4.26]]]},{id:"bano1",nombre:"Ba\xF1o 1",planta:"p",contorno:[[.378,-2.108],[.387,.433],[1.968,.433],[1.968,-.988],[2.02,-.988],[2.02,-2.108]],area:4.09,panos:[{id:"bano1-0",a:[.378,-2.108],b:[.387,.433],n:[1,0],huecos:[]},{id:"bano1-1",a:[.387,.433],b:[1.968,.433],n:[0,-1],huecos:[[1.05,1.581,1.3,2.2]]},{id:"bano1-2",a:[1.968,.433],b:[1.968,-.988],n:[-1,0],huecos:[]},{id:"bano1-3",a:[1.968,-.988],b:[2.02,-.988],n:[0,-1],huecos:[]},{id:"bano1-4",a:[2.02,-2.108],b:[.378,-2.108],n:[0,1],huecos:[]}],libres:[[[2.02,-.988],[2.02,-2.108]]]},{id:"escalera-p",nombre:"Escalera",planta:"p",contorno:[[-4.996,-1.577],[-4.996,.423],[-3.731,.423],[-3.731,.524],[-1.265,.524],[-1.265,-.583],[-2.748,-.583],[-2.748,-1.577]],area:6.24,panos:[{id:"escalera-p-0",a:[-4.996,-1.577],b:[-4.996,.423],n:[1,0],huecos:[],y0:-.97},{id:"escalera-p-1",a:[-4.996,.423],b:[-3.731,.423],n:[0,-1],huecos:[[0,.941,.9,2.2]],y0:-.97},{id:"escalera-p-2",a:[-3.731,.423],b:[-3.731,.524],n:[1,0],huecos:[],y0:-.97},{id:"escalera-p-3",a:[-2.748,-1.577],b:[-4.996,-1.577],n:[0,1],huecos:[],y0:-.97}],libres:[[[-3.731,.524],[-1.265,.524]],[[-1.265,.524],[-1.265,-.583]],[[-1.265,-.583],[-2.748,-.583]],[[-2.748,-.583],[-2.748,-1.577]]]},{id:"vacio",nombre:"Sal\xF3n (parte alta)",planta:"p",contorno:[[1.136,3.621],[-3.731,3.621],[-3.731,7.347],[1.136,7.347]],area:18.13,panos:[{id:"vacio-0",a:[-3.731,3.621],b:[-3.731,7.347],n:[1,0],huecos:[],y0:-.3},{id:"vacio-1",a:[-3.731,7.347],b:[1.136,7.347],n:[0,-1],huecos:[],y0:-.3},{id:"vacio-2",a:[1.136,7.347],b:[1.136,3.621],n:[-1,0],huecos:[[0,3.673,0,2.2]],y0:-.3}],libres:[[[1.136,3.621],[-3.731,3.621]]]},{id:"despacho",nombre:"Despacho",planta:"p",contorno:[[1.136,.733],[.387,.733],[.387,1.063],[.276,1.063],[.276,.523],[-3.731,.523],[-3.731,3.623],[1.136,3.623]],area:14.87,panos:[{id:"despacho-0",a:[1.136,.733],b:[.387,.733],n:[0,1],huecos:[]},{id:"despacho-1",a:[.387,.733],b:[.387,1.063],n:[1,0],huecos:[]},{id:"despacho-2",a:[.387,1.063],b:[.276,1.063],n:[0,1],huecos:[]},{id:"despacho-3",a:[.276,1.063],b:[.276,.523],n:[-1,0],huecos:[]},{id:"despacho-4",a:[-3.731,.523],b:[-3.731,3.623],n:[1,0],huecos:[[.917,2.209,.9,2.2]]},{id:"despacho-5",a:[1.136,3.623],b:[1.136,.733],n:[-1,0],huecos:[[.891,2.183,.9,2.2]]}],libres:[[[.276,.523],[-3.731,.523]],[[-3.731,3.623],[1.136,3.623]]]},{id:"distribuidor",nombre:"Distribuidor",planta:"p",contorno:[[.276,-2.209],[.877,-2.209],[.877,-4.209],[.276,-4.209],[.276,-4.308],[1.287,-4.308],[1.287,-5.821],[-.713,-5.821],[-.713,-1.577],[-2.75,-1.577],[-2.75,-.581],[-1.266,-.581],[-1.266,.524],[.276,.524]],area:11.65,panos:[{id:"distribuidor-0",a:[.276,-2.209],b:[.877,-2.209],n:[0,-1],huecos:[]},{id:"distribuidor-1",a:[.877,-2.209],b:[.877,-4.209],n:[-1,0],huecos:[]},{id:"distribuidor-2",a:[.877,-4.209],b:[.276,-4.209],n:[0,1],huecos:[]},{id:"distribuidor-3",a:[.276,-4.209],b:[.276,-4.308],n:[-1,0],huecos:[]},{id:"distribuidor-4",a:[.276,-4.308],b:[1.287,-4.308],n:[0,-1],huecos:[]},{id:"distribuidor-5",a:[1.287,-4.308],b:[1.287,-5.821],n:[-1,0],huecos:[[.268,1.133,0,2.1]]},{id:"distribuidor-6",a:[1.287,-5.821],b:[-.713,-5.821],n:[0,1],huecos:[[.633,1.514,0,2.1]]},{id:"distribuidor-7",a:[-.713,-5.821],b:[-.713,-1.577],n:[1,0],huecos:[[0,.861,0,2.1],[.982,1.841,0,2.1]]},{id:"distribuidor-8",a:[-.713,-1.577],b:[-2.75,-1.577],n:[0,1],huecos:[]},{id:"distribuidor-9",a:[.276,.524],b:[.276,-2.209],n:[-1,0],huecos:[]}],libres:[[[-2.75,-1.577],[-2.75,-.581]],[[-2.75,-.581],[-1.266,-.581]],[[-1.266,-.581],[-1.266,.524]],[[-1.266,.524],[.276,.524]]]}]};var nr={madera:{nombre:"Tarima",color:"#c9a57b",m:1.8},espiga:{nombre:"Espiga",color:"#c19a6b",m:1.2},baldosa:{nombre:"Baldosa",color:"#d9d6d0",m:1.2},hidraulico:{nombre:"Hidr\xE1ulico",color:"#9fb0b3",m:.8},liso:{nombre:"Microcemento",color:"#bdbab4",m:2},moqueta:{nombre:"Moqueta",color:"#b7b0a5",m:.6}},ir={liso:{nombre:"Liso",m:1},moqueta:{nombre:"Tejido",m:.3},rayas:{nombre:"Rayas",m:.3},madera:{nombre:"Madera",m:1.8}},sr={liso:{nombre:"Pintura",m:1},azulejo:{nombre:"Azulejo",m:.6},ladrillo:{nombre:"Ladrillo",m:.8},lamas:{nombre:"Lamas",m:.6},rayas:{nombre:"Rayas",m:.6},zocalo:{nombre:"Panel",m:.9}},ni=i=>`rgb(${i},${i},${i})`,Ha=7,tr=()=>(Ha=Ha*16807%2147483647)/2147483647,R0={madera(i,e){let n=e/10;for(let s=0;s<10;s++){let r=tr()*e;for(let[a,o]of[[r-e,e/2],[r-e/2,e/2],[r,e/2],[r+e/2,e/2]]){Ha=7+s*131+(Math.round((a-r)/(e/2))&1)*977,i.fillStyle=ni(218+tr()*36|0),i.fillRect(a,s*n,o,n);for(let c=0;c<9;c++)i.fillStyle=`rgba(90,60,30,${.03+tr()*.05})`,i.fillRect(a,s*n+tr()*n,o,1+tr()*2);i.fillStyle="rgba(40,25,10,.35)",i.fillRect(a,s*n,1.5,n)}Ha=31+s*77,i.fillStyle="rgba(40,25,10,.35)",i.fillRect(0,s*n,e,1.5)}},espiga(i,e){i.fillStyle=ni(225),i.fillRect(0,0,e,e);let t=4,n=e/t,s=e/8;for(let r=0;r<t;r++)for(let a=-2;a<10;a++){let o=r%2?1:-1,c=a*s;Ha=11+r*53+(a+8)%8*211,tr(),i.fillStyle=ni(212+tr()*42|0),i.beginPath();let l=o>0?c:c+n,h=o>0?c+n:c;i.moveTo(r*n,l),i.lineTo((r+1)*n,h),i.lineTo((r+1)*n,h+s),i.lineTo(r*n,l+s),i.closePath(),i.fill(),i.strokeStyle="rgba(40,25,10,.3)",i.lineWidth=1.5,i.stroke()}},moqueta(i,e){for(let t=0;t<e;t+=2)for(let n=0;n<e;n+=2)i.fillStyle=ni(222+tr()*33|0),i.fillRect(t,n,2,2)},lamas(i,e){let n=e/12;for(let s=0;s<12;s++){let r=i.createLinearGradient(s*n,0,(s+1)*n,0);r.addColorStop(0,ni(80)),r.addColorStop(.25,ni(110)),r.addColorStop(.3,ni(250)),r.addColorStop(.9,ni(235)),r.addColorStop(1,ni(130)),i.fillStyle=r,i.fillRect(s*n,0,n+1,e)}},rayas(i,e){i.fillStyle=ni(255),i.fillRect(0,0,e,e),i.fillStyle=ni(218);for(let t=0;t<3;t++)i.fillRect(t*e/3,0,e/6,e)},zocalo(i,e){i.fillStyle=ni(252),i.fillRect(0,0,e,e),i.lineWidth=6,i.strokeStyle=ni(205),i.strokeRect(e*.1,e*.1,e*.8,e*.8),i.lineWidth=2,i.strokeStyle=ni(165),i.strokeRect(e*.115,e*.115,e*.77,e*.77)}},Tf={recta:"Recta",trabada:"A rompejuntas",tercio:"Trabada a un tercio",espiga:"En espiga",damero:"Damero",espejo:"En espejo"},P0={baldosa:{w:60,h:60,jm:3,jc:"#b9b6b0",col:"recta"},hidraulico:{w:20,h:20,jm:1,jc:"#8f9493",col:"recta"},azulejo:{w:20,h:10,jm:3,jc:"#c9c7c2",col:"trabada"},ladrillo:{w:26,h:7,jm:10,jc:"#ddd6cb",col:"trabada"},mia:{w:20,h:20,jm:2,jc:"#b9b6b0",col:"recta"}},Af=i=>i in P0,xc=i=>({...P0[i.t],...i.p}),Kh=(i,e="#ffffff")=>typeof i=="string"?{t:"liso",c:i}:i||(typeof e=="string"?{t:"liso",c:e}:e),Is=new Map,I0=async()=>null,Ef=()=>{};function L0(i,e){I0=i,Ef=e}function qS(i){return Is.has(i)||(Is.set(i,null),I0(i).then(e=>{Is.set(i,e),Ef(i)}).catch(()=>Ef(null))),Is.get(i)}var Xh=(i,e,t)=>"#"+new Ae().setStyle(i,Jt).lerp(new Ae().setStyle(e,Jt),t).getHexString(Jt),Yh=(i,e)=>{let t=document.createElement("canvas");return t.width=i,t.height=e,t},XS=i=>{let e=Math.sin(i*127.1+311.7)*43758.5453;return e-Math.floor(e)};function KS(i,e){let n=Yh(256,256),s=n.getContext("2d");s.fillStyle=i,s.fillRect(0,0,256,256),s.fillStyle=e;for(let[r,a]of[[0,0],[256,0],[0,256],[256,256]])s.beginPath(),s.arc(r,a,256*.38,0,7),s.fill();return s.fillStyle=Xh(i,e,.5),s.beginPath(),s.moveTo(256/2,256*.2),s.lineTo(256*.8,256/2),s.lineTo(256/2,256*.8),s.lineTo(256*.2,256/2),s.fill(),n}var Va=i=>i.p?.c2||(i.t==="hidraulico"?Xh(i.c,"#000000",.34):Xh(i.c,"#000000",.55));function YS(i){let e=xc(i),t=i.t==="mia"?qS(e.img):i.t==="hidraulico"?KS(i.c,Va(i)):null;if(i.t==="mia"&&!t)return null;let n=Math.max(0,e.jm)/1e3,s=Math.max(.01,e.w/100),r=Math.max(.01,e.h/100),a=s+n,o=r+n,c=i.t==="ladrillo"?.26:t?0:.05,l=e.col;l==="espiga"&&Math.max(a,o)/Math.min(a,o)<1.6&&(l="recta");let h=Math.max(a,o),u=Math.max(2,Math.round(h/Math.min(a,o))),d=h/u,f=t?1:4,p=t?1:4;(l==="trabada"||l==="damero"||l==="espejo")&&(f=Math.max(f,l==="trabada"?1:2),p=Math.max(p,2)),l==="tercio"&&(p=t?3:6);let b=l==="espiga"?2*h:f*a,m=l==="espiga"?2*h:p*o,g=Math.min(1024/Math.max(b,m),6e3),v=Yh(Math.max(2,Math.round(b*g)),Math.max(2,Math.round(m*g))),M=v.getContext("2d");M.scale(v.width/b,v.height/m),M.imageSmoothingQuality="high",M.fillStyle=n?e.jc:t?"#fff":i.c,M.fillRect(0,0,b,m);let _=(S,y,x,w,I,A,C,N)=>{M.save(),M.translate(S+x/2,y+w/2),N&&(M.rotate(Math.PI/2),[x,w]=[w,x]),M.scale(A?-1:1,C?-1:1),t?M.drawImage(t,-x/2,-w/2,x,w):(M.fillStyle=Xh(I<0?Va(i):i.c,"#000000",XS(Math.abs(I))*c),M.fillRect(-x/2,-w/2,x,w)),t&&I<0&&(M.globalAlpha=.82,M.globalCompositeOperation="source-atop",M.fillStyle=Va(i),M.fillRect(-x/2,-w/2,x,w)),M.restore()};if(l==="espiga"){let S=n/2,y=x=>Math.round((x%b+b)%b/d*2);for(let x=-3;x<=3;x++)for(let w=-3*u;w<=5*u;w++){let I=w*d+x*h,A=w*d-x*h,C=1+y(I)*97+y(A)*13;I<b&&I+h>0&&A<m&&A+d>0&&_(I+S,A+S,h-n,d-n,C,0,0,o>a);let N=I+h,L=A-h+d;N<b&&N+d>0&&L<m&&L+h>0&&_(N+S,L+S,d-n,h-n,C+7,0,0,o<=a)}}else for(let S=0;S<p;S++){let y=l==="trabada"?S%2*a/2:l==="tercio"?S%3*a/3:0;for(let x=-1;x<f;x++){let w=(x+f)%f,I=1+w*31+S*7;_(x*a+y+n/2,S*o+n/2,s,r,l==="damero"&&(w+S)%2?-I:I,l==="espejo"&&w%2,l==="espejo"&&S%2)}}return{cv:v,mw:b,mh:m}}var Ps=new Map;function C0(i,e,t,n,s){let r=new Lo(e);if(r.wrapS=r.wrapT=ai,r.colorSpace=rt,r.anisotropy=8,r.repeat.set(1/t,1/n),r.rotation=s*Math.PI/180,Ps.set(i,r),Ps.size>40){let[a,o]=Ps.entries().next().value;o.dispose(),Ps.delete(a)}return r}function D0(i,e){if(Af(i.t)){let r=xc(i),a=i.t==="mia"&&i.c||"#ffffff",o=JSON.stringify([i.t,i.t==="mia"&&r.col!=="damero"?0:i.c,r.w,r.h,r.jm,r.jc,r.col,r.c2,r.giro,r.img]),c=Ps.get(o);if(c)return Ps.delete(o),Ps.set(o,c),{map:c,color:a};let l=YS(i);return l?{map:C0(o,l.cv,l.mw,l.mh,r.giro||0),color:a}:{map:null,color:"#dcdad6"}}if(!R0[i.t])return{map:null,color:i.c};let t=e?.[i.t]?.m||1,n=i.p?.giro||0,s=i.t+t+"/"+n;if(!Ps.has(s)){let r=Yh(512,512);Ha=7,R0[i.t](r.getContext("2d"),512),C0(s,r,t,t,n)}return{map:Ps.get(s),color:i.c}}function Ls(i,e,t,n){let{map:s,color:r}=D0(Kh(e,n),t),a=!!i.map;i.map=s,i.color.set(r),a!==!!s&&(i.needsUpdate=!0)}function vc(i){let e=i.geometry,t=e.attributes.position,n=e.attributes.normal;if(!t||!n)return i;let s=new Float32Array(t.count*2),r=i.scale;for(let a=0;a<t.count;a++){let o=t.getX(a)*r.x,c=t.getY(a)*r.y,l=t.getZ(a)*r.z,h=Math.abs(n.getX(a)),u=Math.abs(n.getY(a)),d=Math.abs(n.getZ(a)),[f,p]=u>=h&&u>=d?[o,-l]:h>d?[l,c]:[o,c];s[a*2]=f,s[a*2+1]=p}return e.setAttribute("uv",new Nt(s,2)),i}function Rf(i,e,t=96,n=72,s=1){let r=Yh(t,n),a=r.getContext("2d"),{map:o,color:c}=D0(i,e);if(a.fillStyle=c,a.fillRect(0,0,t,n),o){let l=t/s,h=a.createPattern(o.image,"repeat"),u=o.repeat;h.setTransform(new DOMMatrix().rotate(-(o.rotation*180/Math.PI)).scale(l/u.x/o.image.width,l/u.y/o.image.height)),a.globalCompositeOperation="multiply",a.fillStyle=h,a.fillRect(0,0,t,n)}return r}var Pn={b:0,p:Gt.alto.b+Gt.forjado},Wa="#f4f2ee",JS=i=>(i*.553846-430)/68.75,Cf=(i,e,t)=>[JS(i),(e*.553846-(t==="p"?26:0)-600)/68.75],wn=Object.fromEntries(Gt.habitaciones.map(i=>[i.id,i])),is=i=>wn[i.replace(/-\d+$/,"")];function Jh(i,e){let t=[],n=[],s=[],r=[];for(let o of i){let c=t.length/3,[l,h,u]=o.p.map(p=>new R(...p)),f=h.clone().sub(l).cross(u.clone().sub(l)).dot(new R(...o.n||e))<0;o.p.forEach((p,b)=>{t.push(...p),n.push(...o.n||e),s.push(...o.uv?o.uv[b]:[0,0])}),r.push(...f?[c,c+2,c+1,c,c+3,c+2]:[c,c+1,c+2,c,c+2,c+3])}let a=new pt;return a.setAttribute("position",new Ue(t,3)),a.setAttribute("normal",new Ue(n,3)),a.setAttribute("uv",new Ue(s,2)),a.setIndex(r),a}function N0(i,e,t){let n=Math.hypot(i.b[0]-i.a[0],i.b[1]-i.a[1]),s=[(i.b[0]-i.a[0])/n,(i.b[1]-i.a[1])/n],r=[],a=(c,l,h,u)=>{if(l-c<.002||u-h<.002)return;let d=(f,p)=>[i.a[0]+s[0]*f,p,i.a[1]+s[1]*f];r.push({p:[d(c,h),d(l,h),d(l,u),d(c,u)],uv:[[c,h],[l,h],[l,u],[c,u]]})},o=0;for(let[c,l,h,u]of i.huecos)a(o,c,e,t),a(c,l,e,Math.min(h,t)),a(c,l,u,t),o=l;return a(o,n,e,t),Jh(r,[i.n[0],0,i.n[1]])}function yc(i,e,t,n=[]){let s=new $n(i.map(([a,o])=>new ne(a,-o)));for(let a of n)s.holes.push(new Ms(a.map(([o,c])=>new ne(o,-c))));let r=new Tr(s);if(r.rotateX(-Math.PI/2),r.translate(0,e,0),!t){let a=r.index.array;for(let o=0;o<a.length;o+=3)[a[o],a[o+1]]=[a[o+1],a[o]];r.attributes.normal.array.forEach((o,c,l)=>{l[c]=-o})}return r}function F0(){let i=new lt,e={b:new un(new R(0,-1,0),99),p:new un(new R(0,-1,0),99)},t={},n={},s={},r={},a={},o=(H,se={})=>new Vt({color:H,roughness:.9,...se}),c={fachada:o("#efece6",{shadowSide:St}),carpinteria:o("#2f3336",{roughness:.5}),puertas:o("#f1efea",{roughness:.6}),escalera:o("#c9a57b",{roughness:.7}),corte:new ui({color:"#3a3f47",side:St}),jamba:{b:o(Wa,{side:St,clippingPlanes:[e.b]}),p:o(Wa,{side:St,clippingPlanes:[e.p]})},vidrio:new Vt({color:"#bcd6e2",transparent:!0,opacity:.22,roughness:.05,metalness:.1,depthWrite:!1}),pasamanos:o("#2f3336",{roughness:.4})},l={b:c.carpinteria,p:c.carpinteria.clone()},h={b:c.puertas,p:c.puertas.clone()},u={b:c.fachada,p:c.fachada.clone()},d={b:c.vidrio,p:c.vidrio.clone()};for(let H of"bp")for(let se of[l,h,u,d])se[H].clippingPlanes=[e[H]];let f=(H,se,te,oe={},We=!0)=>{let ie=new ot(H,se);return ie.castShadow=We,ie.receiveShadow=!0,Object.assign(ie.userData,oe),te.add(ie),ie},p=(H,se,te,oe,We,ie,Ne,me,q)=>{let ae=f(new Yt(H,se,te),Ne,me,q);return ae.position.set(oe,We,ie),vc(ae)};for(let H of"bp"){let se=a[H]={raiz:new lt,habs:{},fachada:new lt,techos:new lt,cortes:new lt,huecos:new lt};se.raiz.position.y=Pn[H],i.add(se.raiz),se.raiz.add(se.fachada,se.techos,se.cortes,se.huecos);let te=Gt.alto[H],oe=Gt.plantas[H];for(let ie of Gt.habitaciones.filter(Ne=>Ne.planta===H)){let Ne=se.habs[ie.id]=new lt;se.raiz.add(Ne);for(let me of ie.panos){let q=o(Wa,{shadowSide:St,clippingPlanes:[e[H]]});t[me.id]=f(N0(me,me.y0||0,me.alto||te),q,Ne,{pick:"pared",id:me.id,planta:H})}if(ie.id!=="vacio"&&ie.id!=="escalera-p"&&(n[ie.id]=f(yc(ie.contorno,.002,!0),o("#fff",{roughness:.75}),Ne,{pick:"suelo",id:ie.id,planta:H})),ie.id!=="escalera-b"){let me=wn.vacio.contorno.reduce((ae,ce)=>Math.min(ae,ce[1]),99),q=ie.id==="salon"?ie.contorno.map(([ae,ce])=>[ae,Math.min(ce,me)]):ie.contorno;s[ie.id]=f(yc(q,te,!1),o("#fbfaf8",{shadowSide:St}),se.techos,{pick:"techo",id:ie.id,planta:H})}if(ie.id==="vacio"||ie.id==="escalera-p")for(let[me,q]of ie.libres)f(Jh([{p:[[me[0],-Gt.forjado,me[1]],[q[0],-Gt.forjado,q[1]],[q[0],0,q[1]],[me[0],0,me[1]]]}],[Math.abs(me[1]-q[1])>.1?1:0,0,Math.abs(me[1]-q[1])>.1?0:1]),c.jamba[H],Ne)}for(let ie of oe.fachada)if(H==="b"&&ie.n[0]===-1&&Math.max(ie.a[0],ie.b[0])>-4.5){let[me,q]=[ie.a[1],ie.b[1]].sort((ce,Ee)=>ce-Ee),ae=.5;vc(f(Jh([{p:[[ie.a[0],0,me],[ie.a[0],0,q],[ie.a[0],1.9,q],[ie.a[0],1.9,me]]},{p:[[ie.a[0],1.9,ae],[ie.a[0],1.9,q],[ie.a[0],te,q],[ie.a[0],te,ae]]}],[-1,0,0]),u[H],se.fachada,{pick:"fachada",id:"fachada",planta:H}))}else f(N0(ie,ie.y0,te),u[H],se.fachada,{pick:"fachada",id:"fachada",planta:H});if(H==="p"){let ie=Ne=>wn[Ne].contorno.map(([me,q])=>[me,q]);f(yc(oe.casco,-Gt.forjado,!1,[ie("vacio"),ie("escalera-p")]),u.p,se.fachada,{pick:"fachada",id:"fachada",planta:H},!1)}let We={muros:[],huecos:[]};for(let ie of oe.muros)We.muros.push(f(yc(ie,0,!0),c.corte,se.cortes,{},!1));for(let ie of oe.huecos)We.huecos.push(f(yc([ie.a,[ie.b[0],ie.a[1]],ie.b,[ie.a[0],ie.b[1]]],0,!0),c.corte,se.cortes,{},!1));se.capas=We;for(let ie of oe.huecos)b(ie,H,se.huecos)}function b(H,se,te){let oe=new lt;te.add(oe);let We=H.b[0]-H.a[0],ie=H.b[1]-H.a[1],Ne=m(H,se),me=Ne?ie:We,q=Ne?We:ie,ae=H.y1-H.y0;oe.position.set((H.a[0]+H.b[0])/2,H.y0,(H.a[1]+H.b[1])/2),Ne&&(oe.rotation.y=-Math.PI/2),f(Jh([{p:[[-me/2,0,-q/2],[-me/2,0,q/2],[-me/2,ae,q/2],[-me/2,ae,-q/2]],n:[1,0,0]},{p:[[me/2,0,-q/2],[me/2,0,q/2],[me/2,ae,q/2],[me/2,ae,-q/2]],n:[-1,0,0]},{p:[[-me/2,ae,-q/2],[me/2,ae,-q/2],[me/2,ae,q/2],[-me/2,ae,q/2]],n:[0,-1,0]},{p:[[-me/2,.001,-q/2],[me/2,.001,-q/2],[me/2,.001,q/2],[-me/2,.001,q/2]],n:[0,1,0]}]),c.jamba[se],oe,{},!1);let ce=.055;if(H.tipo==="ventana"){let Ee={pick:"carpinteria",id:"carpinteria",planta:se},pe=Math.max(1,Math.round(me/1.25)),je=l[se],De=0;p(me-.006,ce,.07,0,ce/2+.003,De,je,oe,Ee),p(me-.006,ce,.07,0,ae-ce/2-.003,De,je,oe,Ee);for(let st=0;st<=pe;st++)p(ce,ae-2*ce,.066,-me/2+ce/2+.003+(me-ce-.006)*st/pe,ae/2,De,je,oe,Ee);let $e=f(new oi(me-ce,ae-ce),d[se],oe,{},!1);$e.position.set(0,ae/2,De),$e.material.side=St}else if(H.tipo==="garaje"){let Ee={pick:"puerta",id:"puertas",planta:se};for(let pe=0;pe<5;pe++)p(me,ae/5-.012,.05,0,ae/5*(pe+.5),-q/2+.06,h[se],oe,Ee)}else{let Ee={pick:"puerta",id:H.id,planta:se},pe=.045;for(let F of[-1,1])p(pe,ae-.006,q+.02,F*(me/2-pe/2-.003),ae/2,0,h[se],oe,Ee);p(me-.006,pe,q+.016,0,ae-pe/2-.003,0,h[se],oe,Ee);let je=new lt,De=me-2*pe-.01;oe.add(je);let $e=H.bisagra,st=p(De,ae-pe-.01,.04,0,(ae-pe)/2,0,h[se],je,Ee),bt=[-1,1].map(F=>p(.12,.02,.03,0,1,F*.045,l[se],je,Ee));r[H.id]=F=>{if(H.tipo==="corredera"){st.position.x=0,bt.forEach(at=>{at.position.x=-$e*(De/2-.1)});let Ot=F?.12:1;st.scale.x=Ot,st.position.x=$e*De/2*(1-Ot),bt.forEach(at=>{at.visible=!F})}else{je.position.set($e*(me/2-pe),0,H.sentido*(Ne?-1:1)*(q/2-.02)),st.position.x=-$e*De/2,bt.forEach(at=>{at.position.x=-$e*(De-.1)});let Ot=$e*H.sentido*(Ne?-1:1);je.rotation.y=F?Ot*1.45:0}},r[H.id](!0)}}function m(H,se){for(let te of Gt.habitaciones)if(te.planta===se)for(let oe of te.panos)for(let[We,ie]of oe.huecos){let Ne=Math.hypot(oe.b[0]-oe.a[0],oe.b[1]-oe.a[1]),me=(We+ie)/2/Ne,q=[oe.a[0]+(oe.b[0]-oe.a[0])*me,oe.a[1]+(oe.b[1]-oe.a[1])*me];if(q[0]>H.a[0]-.06&&q[0]<H.b[0]+.06&&q[1]>H.a[1]-.06&&q[1]<H.b[1]+.06)return oe.n[0]!==0}return H.b[1]-H.a[1]>H.b[0]-H.a[0]}let g=new lt;i.add(g);let v={pick:"escalera",id:"escalera",planta:"b"},M=Pn.p/17,_=H=>(H-430)/68.75,S=H=>(H-600)/68.75,y=(_(381.7)-_(155.6))/11,x=[S(572.8),S(629.1)],w=[S(497.3),S(557)],I=H=>H[1]-H[0],A=H=>(H[0]+H[1])/2;for(let H=1;H<=11;H++)p(y+.02,.2,I(x),_(381.7)-y*(H-.5),M*H-.1,A(x),c.escalera,g,v);let C=[_(87.2),_(155.6)],N=[S(491.8),S(629.1)];p(C[1]-C[0],.15,I(N),(C[0]+C[1])/2,M*12-.075,A(N),c.escalera,g,v);let L=(_(241)-_(155.6))/4;for(let H=1;H<=4;H++)p(L+.02,.2,I(w),_(155.6)+L*(H-.5),M*(12+H)-.1,A(w),c.escalera,g,v);let z=new lt;a.p.raiz.add(z);let G=(H,se,te,oe)=>{let We=Math.hypot(te-H,oe-se),ie=new lt;ie.position.set((H+te)/2,0,(se+oe)/2),ie.rotation.y=Math.atan2(se-oe,te-H),z.add(ie);let Ne=f(new oi(We,.95),c.vidrio,ie,{},!1);Ne.position.y=.5,Ne.material.side=St,p(We,.04,.05,0,1,0,c.pasamanos,ie,{pick:"carpinteria",id:"carpinteria",planta:"p"}),p(We,.05,.04,0,.025,0,c.pasamanos,ie)},O=wn["escalera-p"].contorno,k=Math.max(...O.map(H=>H[1])),K=Math.max(...O.map(H=>H[0])),V=-.583,$=Math.min(...wn.vacio.contorno.map(H=>H[0])),fe=Math.max(...wn.vacio.contorno.map(H=>H[0])),ge=wn.vacio.libres[0][0][1];G(_(155.6),V,K,V),G(K,V,K,k),G($,k,K,k),G($,ge,fe,ge);let Le=new ot(new Fo(40,64),o("#dfe4e2",{roughness:1}));Le.rotation.x=-Math.PI/2,Le.position.y=-.03,Le.receiveShadow=!0,i.add(Le);let J=p(3.5,.02,2.5,3.2,-.012,-.2,o("#c8c8c4"),i);J.castShadow=!1;let de={b:99,p:99};return{raiz:i,plantas:a,panos:t,suelos:n,techos:s,escalera:g,barandillas:z,terreno:Le,cortes:e,pintar(H){for(let[te,oe]of Object.entries(t))Ls(oe.material,H.paredes[te],sr,Wa);for(let[te,oe]of Object.entries(n))Ls(oe.material,H.suelos[te]||Pf(te),nr);for(let[te,oe]of Object.entries(s))Ls(oe.material,H.techos[te],sr,"#fbfaf8");let se=H.comunes;for(let te of"bp")Ls(u[te],se.fachada,sr,"#efece6"),l[te].color.set(se.carpinteria||"#2f3336"),Ls(h[te],se.puertas,ir,"#f1efea");c.pasamanos.color.set(se.carpinteria||"#2f3336"),Ls(c.escalera,se.escalera,nr,"#c9a57b");for(let[te,oe]of Object.entries(r))oe(!H.cerradas.includes(te))},altura(H,se){let te=Gt.alto[H],oe=se>=te;de[H]=se,e[H].constant=Pn[H]+(oe?99:se);let We=a[H];We.cortes.position.y=(oe?te:se)+.004,We.capas.huecos.forEach((ie,Ne)=>{let me=Gt.plantas[H].huecos[Ne];ie.visible=oe||se<me.y0||se>me.y1})},alturas:de,sombras(H){let se=H?St:pi;for(let te of[...Object.values(t),...Object.values(s)])te.material.shadowSide!==se&&(te.material.shadowSide=se,te.material.needsUpdate=!0);for(let te of"bp")a[te].fachada.children.forEach(oe=>{oe.castShadow=H})}}}var ZS={cocina:"baldosa",aseo:"baldosa",bano1:"baldosa",bano2:"baldosa",garaje:"liso"};function Pf(i){let e=ZS[i]||"madera";return{t:e,c:nr[e].color}}function U0(i,e){let t=i.width,n=i.height,s=Math.min(300/t,210/n),r=document.createElement("div"),a=document.createElement("canvas");a.width=Math.round(t*s*2),a.height=Math.round(n*s*2),a.style.width=t*s+"px",r.className="esquinas",r.append(a);let o=[[0,0],[1,0],[1,1],[0,1]],c=a.getContext("2d"),l=!1,h=o.map((d,f)=>{let p=document.createElement("button");p.type="button",p.setAttribute("aria-label",`Esquina ${f+1}: arr\xE1strala o usa las flechas`);let b=(m,g)=>{d[0]=Math.min(1,Math.max(0,m)),d[1]=Math.min(1,Math.max(0,g)),l=!0,u()};return p.addEventListener("pointerdown",m=>{p.setPointerCapture(m.pointerId),m.preventDefault(),p.focus()}),p.addEventListener("pointermove",m=>{if(!p.hasPointerCapture(m.pointerId))return;let g=a.getBoundingClientRect();b((m.clientX-g.left)/g.width,(m.clientY-g.top)/g.height)}),p.addEventListener("pointerup",()=>e()),p.addEventListener("keydown",m=>{let g={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[m.key];g&&(m.preventDefault(),b(d[0]+g[0]*.005,d[1]+g[1]*.005),e())}),r.append(p),p});function u(){let d=a.width,f=a.height;c.drawImage(i,0,0,d,f),c.fillStyle="rgba(27,36,48,.5)",c.beginPath(),c.rect(0,0,d,f),o.forEach(([p,b],m)=>c[m?"lineTo":"moveTo"](p*d,b*f)),c.closePath(),c.fill("evenodd"),c.strokeStyle="#fff",c.lineWidth=3,c.beginPath(),o.forEach(([p,b],m)=>c[m?"lineTo":"moveTo"](p*d,b*f)),c.closePath(),c.stroke(),h.forEach((p,b)=>{p.style.left=o[b][0]*100+"%",p.style.top=o[b][1]*100+"%"})}return u(),{el:r,saca:()=>$S(i,o.map(([d,f])=>[d*t,f*n]),l)}}function $S(i,[e,t,n,s],r=!0,a=1024){let o=(O,k)=>Math.hypot(O[0]-k[0],O[1]-k[1]),c=(o(e,t)+o(s,n))/2,l=(o(t,n)+o(e,s))/2,h=Math.min(1,a/Math.max(c,l)),u=Math.max(4,Math.round(c*h)),d=Math.max(4,Math.round(l*h)),f=document.createElement("canvas");f.width=u,f.height=d;let p=f.getContext("2d");if(p.imageSmoothingQuality="high",!r)return p.drawImage(i,0,0,u,d),f;let b=e[0]-t[0]+n[0]-s[0],m=e[1]-t[1]+n[1]-s[1],g=t[0]-n[0],v=s[0]-n[0],M=t[1]-n[1],_=s[1]-n[1],S=g*_-v*M||1e-9,y=(b*_-v*m)/S,x=(g*m-b*M)/S,w=t[0]-e[0]+y*t[0],I=s[0]-e[0]+x*s[0],A=t[1]-e[1]+y*t[1],C=s[1]-e[1]+x*s[1],N=i.getContext("2d").getImageData(0,0,i.width,i.height),L=p.createImageData(u,d),z=i.width,G=i.height;for(let O=0;O<d;O++)for(let k=0;k<u;k++){let K=(k+.5)/u,V=(O+.5)/d,$=y*K+x*V+1,fe=Math.min(z-1.001,Math.max(0,(w*K+I*V+e[0])/$-.5)),ge=Math.min(G-1.001,Math.max(0,(A*K+C*V+e[1])/$-.5)),Le=fe|0,J=ge|0,de=fe-Le,H=ge-J,se=(J*z+Le)*4,te=se+z*4,oe=(O*u+k)*4;for(let We=0;We<4;We++)L.data[oe+We]=(N.data[se+We]*(1-de)+N.data[se+4+We]*de)*(1-H)+(N.data[te+We]*(1-de)+N.data[te+4+We]*de)*H}return p.putImageData(L,0,0),f}var _c=new R;function gi(i,e,t,n,s,r){let a=2*Math.PI*s/4,o=Math.max(r-2*s,0),c=Math.PI/4;_c.copy(e),_c[n]=0,_c.normalize();let l=.5*a/(a+o),h=1-_c.angleTo(i)/c;return Math.sign(_c[t])===1?h*l:o/(a+o)+l+l*(1-h)}var kr=class i extends Yt{constructor(e=1,t=1,n=1,s=2,r=.1){let a=s*2+1;if(r=Math.min(e/2,t/2,n/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:s,radius:r},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let c=new R,l=new R,h=new R(e,t,n).divideScalar(2).subScalar(r),u=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,p=u.length/6,b=new R,m=.5/a;for(let g=0,v=0;g<u.length;g+=3,v+=2)switch(c.fromArray(u,g),l.copy(c),l.x-=Math.sign(l.x)*m,l.y-=Math.sign(l.y)*m,l.z-=Math.sign(l.z)*m,l.normalize(),u[g+0]=h.x*Math.sign(c.x)+l.x*r,u[g+1]=h.y*Math.sign(c.y)+l.y*r,u[g+2]=h.z*Math.sign(c.z)+l.z*r,d[g+0]=l.x,d[g+1]=l.y,d[g+2]=l.z,Math.floor(g/p)){case 0:b.set(1,0,0),f[v+0]=gi(b,l,"z","y",r,n),f[v+1]=1-gi(b,l,"y","z",r,t);break;case 1:b.set(-1,0,0),f[v+0]=1-gi(b,l,"z","y",r,n),f[v+1]=1-gi(b,l,"y","z",r,t);break;case 2:b.set(0,1,0),f[v+0]=1-gi(b,l,"x","z",r,e),f[v+1]=gi(b,l,"z","x",r,n);break;case 3:b.set(0,-1,0),f[v+0]=1-gi(b,l,"x","z",r,e),f[v+1]=1-gi(b,l,"z","x",r,n);break;case 4:b.set(0,0,1),f[v+0]=1-gi(b,l,"x","y",r,e),f[v+1]=1-gi(b,l,"y","x",r,t);break;case 5:b.set(0,0,-1),f[v+0]=gi(b,l,"x","y",r,e),f[v+1]=1-gi(b,l,"y","x",r,t);break}}static fromJSON(e){return new i(e.width,e.height,e.depth,e.segments,e.radius)}};var On=(i,e={})=>new Vt({color:i,roughness:.8,...e}),zr=()=>On("#b9bcc0",{metalness:.8,roughness:.3}),QS=()=>On("#cfe2ea",{transparent:!0,opacity:.25,roughness:.05,depthWrite:!1}),If=class{constructor(e){this.g=new lt,Object.assign(this,{w:e.w,d:e.d,h:e.h});let t=(n,s)=>{let r=On(s);return typeof n=="object"?r.userData.acabado=n:n&&r.color.set(n),r};this.a=t(e.c1,"#ccc"),this.b=t(e.c2,"#888")}mete(e,t,n,s,r){let a=new ot(e,t);return a.position.set(n,s,r),a.castShadow=!t.transparent,a.receiveShadow=!0,this.g.add(a),a}caja(e,t,n,s,r,a,o=this.a,c=0){let l=Math.min(c,e/2.05,t/2.05,n/2.05);return this.mete(l>.004?new kr(e,t,n,3,l):new Yt(e,t,n),o,s,r+t/2,a)}cil(e,t,n,s,r,a,o=this.a,c=32){return this.mete(new Wi(e,t,n,c),o,s,r+n/2,a)}bola(e,t,n,s,r=this.a,a=[1,1,1]){let o=this.mete(new ws(e,24,16),r,t,n,s);return o.scale.set(...a),o}patas(e,t,n,s=this.b,r=.018,a=.05){for(let o of[-1,1])for(let c of[-1,1])this.cil(r,r*.75,n,o*(e/2-a),0,c*(t/2-a),s,12)}};function Zh(i,e){let{w:t,d:n,h:s}=i,r=Math.min(.18,t*.14),a=.1,o=Math.min(.42,s*.52),c=Math.min(.24,n*.27);i.patas(t,n,a,i.b,.02,.08),i.caja(t,o-a-.12,n,0,a,0,i.a,.04),i.caja(t,s-a,c,0,a,-n/2+c/2,i.a,.07);for(let h of[-1,1])i.caja(r,Math.min(s*.74,.62)-a,n,h*(t/2-r/2),a,0,i.a,.06);let l=(t-2*r)/e;for(let h=0;h<e;h++){let u=-t/2+r+l*(h+.5);i.caja(l-.012,.17,n-c-.01,u,o-.13,c/2,i.a,.055);let d=i.caja(l-.03,s-o-.02,.17,u,o+.02,-n/2+c+.06,i.a,.07);d.rotation.x=-.14}}function Ds(i,e,t,n,s=i.a,r=!0,a=0){let{w:o,d:c}=i,l=o/e;for(let h=0;h<e;h++){let u=-o/2+l*(h+.5),d=a||1,f=(n-t)/d;for(let p=0;p<d;p++)if(i.caja(l-.008,f-.008,.02,u,t+f*p+.004,c/2-.01,s),!!r)if(a)i.caja(Math.min(.2,l*.4),.012,.02,u,t+f*(p+.5),c/2+.01,i.b);else{let b=n-t>1.2;i.caja(.012,b?.3:.14,.02,u+(h%2?-1:1)*(l/2-.05),b?.95:n-.2,c/2+.01,i.b)}}}function Mc(i,e){let{w:t,d:n,h:s}=i,r=.035;e?(i.cil(.5,.5,r,0,s-r,0,i.a,64).scale.set(t,1,n),i.cil(.035,.045,s-r,0,0,0,i.b),i.cil(.3,.32,.025,0,0,0,i.b,48).scale.set(t,1,n)):(i.caja(t,r,n,0,s-r,0,i.a,.015),i.patas(t,n,s-r,i.b,.03,.09))}function ew(i){let{w:e,d:t,h:n}=i,s=Math.min(.46,n*.55);i.patas(e,t,s-.04,i.b,.017,.045),i.caja(e*.96,.06,t*.92,0,s-.05,.01,i.a,.025);for(let r of[-1,1])i.cil(.013,.015,n-s,r*(e/2-.06),s-.04,-t/2+.05,i.b,10);i.caja(e*.92,Math.min(.3,n-s-.1),.04,0,n-Math.min(.3,n-s-.1)-.01,-t/2+.06,i.a,.018)}function O0(i){let{w:e,d:t,h:n}=i,s=On("#f5f3ef"),r=e>1.3?2:1;i.caja(e,.22,t,0,.08,0,i.b,.02),i.patas(e,t,.08,i.b,.03,.1),i.caja(e,n,.08,0,0,-t/2+.04,i.b,.03),i.caja(e-.04,.22,t-.12,0,.3,.04,s,.06),i.caja(e+.03,.09,t*.66,0,.47,t*.17,i.a,.04),i.caja(e+.02,.035,.3,0,.545,-t*.1,s,.015);for(let a=0;a<r;a++)i.caja(e/r-.12,.13,.4,r===1?0:(a-.5)*e/2,.5,-t/2+.33,s,.06)}function $h(i,e){let{w:t,d:n,h:s}=i,r=.04,a=.1;if(i.caja(t,a,n-.06,0,0,-.03,On("#33363a")),i.caja(t,s-r-a,n-.02,0,a,-.01,i.a),Ds(i,Math.max(1,Math.round(t/.6)),a,s-r,i.a,!0),e==="fregadero"){let o=Math.min(.5,t-.12),c=n*.62,l=.03,h=(t-o)/2,u=(n-c)/2;for(let d of[-1,1])i.caja(h,r,n,d*(t/2-h/2),s-r,0,i.b);i.caja(o,r,u-l,0,s-r,n/2-(u-l)/2,i.b),i.caja(o,r,u+l,0,s-r,-n/2+(u+l)/2,i.b),i.caja(o,.01,c,0,s-r-.005,l,zr()),i.cil(.014,.014,.3,0,s,-n/2+.07,zr(),12),i.caja(.022,.022,.2,0,s+.28,-n/2+.16,zr())}else if(i.caja(t,r,n,0,s-r,0,i.b),e==="placa"){i.caja(Math.min(.58,t-.02),.006,n*.84,0,s,0,On("#16181b",{roughness:.15}));for(let o of[-.14,.14])for(let c of[-.12,.12]){let l=i.mete(new Wo(.065,.07,32),On("#777"),o,s+.008,c);l.rotation.x=-Math.PI/2}}}function B0(i,e){let{w:t,d:n,h:s}=i,r=Math.max(.25,s-.5),a=On("#fbfbfa",{roughness:.2});i.caja(t,s-r-.03,n,0,r,0,i.a,.01),i.caja(t,.03,n,0,s-.03,0,i.b);for(let o=0;o<e;o++){let c=-t/2+t/e*(o+.5),l=Math.min(t/e*.38,.24),h=i.cil(l,l*.8,.11,c,s,.03,a);h.scale.z=Math.min(1,n*.38/l);let u=i.cil(l*.88,l*.88,.004,c,s+.108,.03,On("#d5dadc",{roughness:.1}));u.scale.z=h.scale.z,i.cil(.012,.012,.22,c,s,-n/2+.05,zr(),12),i.caja(.02,.018,.13,c,s+.21,-n/2+.1,zr())}}function tw(i,e){let n=Math.min(i.w,i.d)/2;for(let s=0;s<16;s++){let r=s*2.4,a=s/16,o=(i.h-e)*(.55+.45*a),c=.75-.6*a,l=new ws(1,10,8);l.scale(n*.2,o/2,.008),l.translate(0,o/2,0);let h=i.mete(l,i.a,0,e,0);h.rotation.set(c,r,0,"YXZ");let u=Math.sin(c)*o;u>n&&h.scale.setScalar(n/u)}}var tt=(i,e,t,n,s,r={})=>({nombre:i,grupo:e,m:t,c:n,f:s,...r}),Bn={sofa2:tt("Sof\xE1 2 plazas","Sal\xF3n",[1.7,.9,.82],["#8d9a94","#3b3027"],i=>Zh(i,2)),sofa3:tt("Sof\xE1 3 plazas","Sal\xF3n",[2.4,.95,.82],["#b9b2a6","#3b3027"],i=>Zh(i,3)),chaise:tt("Sof\xE1 chaise longue","Sal\xF3n",[2.8,1.6,.82],["#a7a9a6","#3b3027"],i=>{let e=i.d,t=i.w;i.d=Math.min(.95,e);let n=-(e-i.d)/2,s=i.g;i.g=new lt,Zh(i,3),i.g.position.z=n,s.add(i.g),i.g=s,i.d=e;let r=t*.33;i.caja(r,.3,e-.8,t/2-r/2,.1,e/2-(e-.8)/2,i.a,.05),i.caja(r-.02,.08,e-.8,t/2-r/2,.38,e/2-(e-.8)/2,i.a,.035)}),butaca:tt("Butaca","Sal\xF3n",[.8,.8,.8],["#5f7f8c","#6b4a2f"],i=>Zh(i,1)),puf:tt("Puf","Sal\xF3n",[.6,.6,.42],["#c98f5a","#444"],i=>i.mete(new kr(i.w,i.h,i.d,4,Math.min(i.w,i.h,i.d)*.22),i.a,0,i.h/2,0)),centro:tt("Mesa de centro redonda","Sal\xF3n",[.8,.8,.4],["#b98a5b","#2f3336"],i=>Mc(i,!0)),centroR:tt("Mesa de centro","Sal\xF3n",[1.1,.6,.4],["#b98a5b","#2f3336"],i=>Mc(i)),mueblTV:tt("Mueble de TV","Sal\xF3n",[1.8,.4,.45],["#a97c50","#2f3336"],i=>{i.patas(i.w,i.d,.12),i.caja(i.w,i.h-.12,i.d-.02,0,.12,-.01,i.a,.008),Ds(i,Math.max(2,Math.round(i.w/.6)),.14,i.h-.02)}),tele:tt("Televisor","Sal\xF3n",[1.45,.06,.83],["#101214","#222"],i=>{i.caja(i.w,i.h,i.d*.6,0,0,-i.d*.2,i.b,.008),i.caja(i.w-.02,i.h-.02,i.d*.4,0,.01,i.d*.28,i.a),i.a.roughness=.12},{pared:1,y:1}),estanteria:tt("Estanter\xEDa","Sal\xF3n",[1,.32,2],["#c49a6c","#7a5c8f"],i=>{let t=Math.max(2,Math.round(i.h/.36));for(let s of[-1,1])i.caja(.025,i.h,i.d,s*(i.w/2-.025/2),0,0);i.caja(i.w-2*.025,i.h,.01,0,0,-i.d/2+.005);let n=["#7c8f9c","#c46a4a","#e2d6bf","#3f5148","#b99a4b"].map(s=>On(s));for(let s=0;s<=t;s++){let r=(i.h-.025)*s/t;if(i.caja(i.w-2*.025,.025,i.d,0,r,0),s===t)break;let a=-i.w/2+.05,o=s*3,c=i.w*(s*37%50/100-.05);for(;a<c;){let l=.025+o*13%5*.006,h=i.h/t*(.55+o*7%4*.08);i.caja(l,h,i.d*.7,a+l/2,r+.025,.01,n[o%5]),a+=l+.002,o++}}}),chimenea:tt("Chimenea","Sal\xF3n",[1.2,.4,1.1],["#e9e6e0","#1b1c1e"],i=>{let e=Math.min(.18,i.w/4);for(let t of[-1,1])i.caja(e,i.h,i.d,t*(i.w/2-e/2),0,0);i.caja(i.w-2*e,i.h*.32,i.d,0,i.h*.68,0),i.caja(i.w-2*e,i.h*.7,.04,0,0,-i.d/2+.02,i.b),i.caja(i.w-2*e,.05,i.d,0,0,0,i.b);for(let t of[-.12,0,.12]){let n=i.cil(.035,.035,.34,t,.06,0,On("#6b4a2f"),10);n.rotation.x=1.3,n.position.y=.1}}),mesa:tt("Mesa de comedor","Comedor",[1.8,1,.75],["#b98a5b","#2f3336"],i=>Mc(i)),mesaR:tt("Mesa redonda","Comedor",[1.2,1.2,.75],["#b98a5b","#2f3336"],i=>Mc(i,!0)),silla:tt("Silla","Comedor",[.46,.5,.82],["#dcd6ca","#6b4a2f"],ew),taburete:tt("Taburete","Comedor",[.4,.4,.66],["#c49a6c","#2f3336"],i=>{i.cil(i.w/2,i.w/2,.045,0,i.h-.045,0),i.patas(i.w,i.d,i.h-.045,i.b,.014,.07);let e=i.mete(new Ks(i.w*.33,.009,8,32),i.b,0,i.h*.33,0);e.rotation.x=Math.PI/2}),aparador:tt("Aparador","Comedor",[1.6,.45,.8],["#a97c50","#2f3336"],i=>{i.patas(i.w,i.d,.15),i.caja(i.w,i.h-.15,i.d-.02,0,.15,-.01),Ds(i,4,.17,i.h-.02)}),cama:tt("Cama doble","Dormitorio",[1.8,2.05,1.05],["#9db0ad","#b59f86"],O0),cama1:tt("Cama individual","Dormitorio",[1.05,2,.95],["#c9b28d","#b59f86"],O0),mesilla:tt("Mesilla","Dormitorio",[.45,.4,.5],["#c49a6c","#2f3336"],i=>{i.patas(i.w,i.d,.1),i.caja(i.w,i.h-.1,i.d-.02,0,.1,-.01),Ds(i,1,.11,i.h-.02,i.a,!0,2)}),comoda:tt("C\xF3moda","Dormitorio",[1.2,.5,.8],["#e4dfd5","#8a6a48"],i=>{i.caja(i.w,i.h,i.d-.02,0,0,-.01),Ds(i,Math.max(1,Math.round(i.w/.65)),.06,i.h-.03,i.a,!0,3)}),armario:tt("Armario","Dormitorio",[2,.6,2.3],["#eceae5","#8a6a48"],i=>{i.caja(i.w,i.h,i.d-.02,0,0,-.01),Ds(i,Math.max(1,Math.round(i.w/.5)),.06,i.h-.02)}),escritorio:tt("Escritorio","Dormitorio",[1.4,.65,.75],["#c49a6c","#2f3336"],i=>Mc(i)),oficina:tt("Silla de oficina","Dormitorio",[.6,.6,.95],["#3d4a57","#8b8f94"],i=>{for(let e=0;e<5;e++){let t=i.caja(.04,.03,i.w*.46,0,.05,0,i.b),n=e*Math.PI*.4;t.rotation.y=n,t.position.x=Math.sin(n)*i.w*.23,t.position.z=Math.cos(n)*i.w*.23,i.bola(.028,Math.sin(n)*i.w*.45,.028,Math.cos(n)*i.w*.45,On("#222"))}i.cil(.025,.03,.34,0,.07,0,i.b),i.caja(i.w*.84,.08,i.d*.8,0,.42,.02,i.a,.035),i.caja(i.w*.78,i.h-.55,.06,0,.55,-i.d*.38,i.a,.028)}),bajo:tt("Mueble bajo","Cocina",[1.2,.6,.9],["#e8e6e1","#4a4d51"],i=>$h(i)),fregadero:tt("Bajo con fregadero","Cocina",[.8,.6,.9],["#e8e6e1","#4a4d51"],i=>$h(i,"fregadero")),placa:tt("Bajo con placa","Cocina",[.6,.6,.9],["#e8e6e1","#4a4d51"],i=>$h(i,"placa")),alto:tt("Mueble alto","Cocina",[1.2,.35,.7],["#e8e6e1","#4a4d51"],i=>{i.caja(i.w,i.h,i.d-.02,0,0,-.01),Ds(i,Math.max(1,Math.round(i.w/.6)),0,i.h,i.a,!1)},{pared:1,y:1.45}),columna:tt("Columna","Cocina",[.6,.6,2.2],["#e8e6e1","#4a4d51"],i=>{i.caja(i.w,i.h,i.d-.02,0,0,-.01),Ds(i,Math.max(1,Math.round(i.w/.6)),.1,i.h)}),horno:tt("Columna con hornos","Cocina",[.6,.6,2.2],["#e8e6e1","#17191c"],i=>{i.caja(i.w,i.h,i.d-.02,0,0,-.01),i.b.roughness=.2,i.caja(i.w-.01,i.h*.3,.02,0,.05,i.d/2-.01);for(let e of[.36,.58])i.caja(i.w-.02,i.h*.2,.02,0,i.h*e,i.d/2-.008,i.b),i.caja(i.w*.7,.015,.03,0,i.h*(e+.17),i.d/2+.015,zr());i.caja(i.w-.01,i.h*.2,.02,0,i.h*.795,i.d/2-.01)}),nevera:tt("Frigor\xEDfico","Cocina",[.9,.7,1.85],["#c9ccce","#6f7478"],i=>{i.a.metalness=.4,i.a.roughness=.4,i.caja(i.w,i.h,i.d-.03,0,0,-.015);let e=i.w>.75?2:1;Ds(i,e,.03,i.h-.01)}),isla:tt("Isla","Cocina",[2.04,.8,.92],["#5b6b62","#e6e2da"],i=>$h(i)),inodoro:tt("Inodoro","Ba\xF1o",[.37,.64,.8],["#fafaf8","#fff"],i=>{i.a.roughness=.2;let{w:e,d:t,h:n}=i;i.caja(e,n-.38,.17,0,.38,-t/2+.085,i.a,.03);let s=i.cil(e/2,e*.36,.38,0,0,.06);s.scale.z=(t-.2)/e;let r=i.cil(e/2+.005,e/2+.005,.035,0,.38,.07,i.b);r.scale.z=(t-.2)/e}),lavabo:tt("Lavabo","Ba\xF1o",[.8,.46,.85],["#c49a6c","#f4f2ee"],i=>B0(i,1)),lavabo2:tt("Lavabo doble","Ba\xF1o",[1.6,.46,.85],["#c49a6c","#f4f2ee"],i=>B0(i,2)),ducha:tt("Ducha","Ba\xF1o",[1.4,.75,2.05],["#e7e5e0","#b9bcc0"],i=>{let{w:e,d:t,h:n}=i;i.caja(e,.04,t,0,0,0),i.mete(new Yt(e,n-.04,.01),QS(),0,n/2,t/2-.01),i.b.metalness=.7,i.b.roughness=.3,i.cil(.012,.012,1.1,e/2-.06,.95,0,i.b,10),i.caja(.3,.015,.02,e/2-.2,2.03,0,i.b),i.cil(.11,.11,.015,e/2-.35,2.01,0,i.b)}),banera:tt("Ba\xF1era","Ba\xF1o",[1.7,.8,.58],["#fafaf8","#b9bcc0"],i=>{let{w:e,d:t,h:n}=i,s=new $n,r=t/2-.001,a=(u,d)=>{let f=e/2-d,p=r-d;u.moveTo(-f+p,-p),u.lineTo(f-p,-p),u.absarc(f-p,0,p,-Math.PI/2,Math.PI/2),u.lineTo(-f+p,p),u.absarc(-f+p,0,p,Math.PI/2,Math.PI*1.5)};a(s,0);let o=new Ms;a(o,.06),s.holes.push(o),i.a.roughness=.2,i.a.side=St;let c=new Ss(s,{depth:n,bevelEnabled:!1,curveSegments:24});c.rotateX(-Math.PI/2),i.mete(c,i.a,0,0,0);let l=new $n;a(l,.03);let h=new Tr(l,24);h.rotateX(-Math.PI/2),i.mete(h,i.a,0,.14,0),i.b.metalness=.7,i.b.roughness=.3,i.cil(.014,.014,.22,-e/2+.05,n,0,i.b,12),i.caja(.16,.02,.02,-e/2+.12,n+.2,0,i.b)}),alfombra:tt("Alfombra","Decoraci\xF3n",[2.4,1.7,.015],["#c7b9a3","#8f7f68"],i=>{i.caja(i.w,i.h*.8,i.d,0,0,0,i.b),i.caja(i.w-.12,i.h,i.d-.12,0,.001,0)},{alfombra:1}),alfombraR:tt("Alfombra redonda","Decoraci\xF3n",[2,2,.015],["#c7b9a3","#8f7f68"],i=>{for(let[e,t,n]of[[.5,i.b,.8],[.47,i.a,1]])i.cil(e,e,i.h*n,0,0,0,t,64).scale.set(i.w,1,i.d)},{alfombra:1}),planta:tt("Planta","Decoraci\xF3n",[.6,.6,1.3],["#4f7350","#d8d2c6"],i=>{let e=Math.min(i.w,i.d)*.27;i.a.side=St,i.cil(e,e*.75,i.h*.24,0,0,0,i.b),i.cil(e*.92,e*.92,.01,0,i.h*.235,0,On("#4a392b")),tw(i,i.h*.22)}),lampara:tt("L\xE1mpara de pie","Decoraci\xF3n",[.45,.45,1.6],["#f2e8d5","#2f3336"],i=>{i.a.emissive.set("#ffdca8"),i.a.emissiveIntensity=.35,i.a.side=St,i.cil(.14,.15,.025,0,0,0,i.b),i.cil(.012,.012,i.h-.2,0,0,0,i.b,10),i.mete(new Wi(i.w*.36,i.w/2,.3,40,1,!0),i.a,0,i.h-.15,0)}),colgante:tt("L\xE1mpara de techo","Decoraci\xF3n",[.5,.5,.9],["#d9a441","#2f3336"],i=>{i.a.side=St,i.cil(.05,.05,.02,0,i.h-.02,0,i.b),i.cil(.004,.004,i.h-.2,0,.2,0,i.b,6);let e=new ws(i.w/2,40,16,0,Math.PI*2,0,Math.PI/2);i.mete(e,i.a,0,.02,0).scale.set(1,Math.min(1,.22/(i.w/2)),i.d/i.w),i.bola(.05,0,.06,0,On("#fff6e0",{emissive:"#ffdca8",emissiveIntensity:1}))},{techo:1}),cortina:tt("Cortinas","Decoraci\xF3n",[2,.12,2.4],["#eee8dc","#2f3336"],i=>{i.a.side=St;let e=i.mete(new Wi(.012,.012,i.w,10),i.b,0,i.h-.02,0);e.rotation.z=Math.PI/2;for(let t of[-1,1]){let n=i.w*.24,s=new oi(n,i.h-.04,60,1),r=s.attributes.position;for(let a=0;a<r.count;a++)r.setZ(a,Math.sin((r.getX(a)/n+.5)*Math.PI*12)*i.d*.32);s.computeVertexNormals(),i.mete(s,i.a,t*(i.w/2-n/2),(i.h-.04)/2,0)}},{pared:1,y:.02}),espejo:tt("Espejo","Decoraci\xF3n",[.8,.04,1],["#dfe8ec","#2f3336"],i=>{i.a.metalness=.95,i.a.roughness=.06,i.caja(i.w,i.h,i.d*.7,0,0,-i.d*.15,i.b,.01),i.caja(i.w-.04,i.h-.04,i.d*.4,0,.02,i.d*.3)},{pared:1,y:1}),cuadro:tt("Cuadro","Decoraci\xF3n",[.7,.03,.9],["#d98f5c","#2f3336"],i=>{i.caja(i.w,i.h,i.d*.8,0,0,-i.d*.1,i.b),i.caja(i.w-.04,i.h-.04,i.d*.5,0,.02,i.d*.22,On("#faf8f3")),i.caja(i.w*.6,i.h*.6,.002,0,i.h*.2,i.d/2-.001)},{pared:1,y:1.2}),radiador:tt("Radiador","Decoraci\xF3n",[1,.09,.6],["#f4f4f2","#ccc"],i=>{let e=Math.round(i.w/.08);for(let t=0;t<e;t++)i.caja(i.w/e-.008,i.h,i.d,-i.w/2+i.w/e*(t+.5),0,0,i.a,.02)},{pared:1,y:.12}),caja:tt("Bloque a medida","Decoraci\xF3n",[1,.5,1],["#cfcac0","#888"],i=>i.caja(i.w,i.h,i.d,0,0,0)),coche:tt("Coche","Garaje",[1.75,3.9,1.3],["#a33b32","#1c2126"],i=>{let{w:e,d:t,h:n}=i,s=new $n;i.a.roughness=.3,i.a.metalness=.3,i.b.roughness=.15,s.moveTo(-.5,.16),s.lineTo(-.5,.5),s.quadraticCurveTo(-.49,.6,-.4,.62),s.lineTo(.2,.64),s.quadraticCurveTo(.46,.58,.5,.42),s.lineTo(.5,.16),s.closePath();let r=new Ss(s,{depth:1,bevelEnabled:!1});r.translate(0,0,-.5),r.scale(t,n,e*.96),r.rotateY(-Math.PI/2),i.mete(r,i.a,0,0,0);let a=new $n;a.moveTo(-.4,.6),a.quadraticCurveTo(-.28,.98,-.14,1),a.lineTo(0,.99),a.quadraticCurveTo(.1,.9,.2,.62),a.closePath();let o=new Ss(a,{depth:1,bevelEnabled:!1});o.translate(0,0,-.5),o.scale(t,n,e*.8),o.rotateY(-Math.PI/2),i.mete(o,i.b,0,0,0);for(let c of[-1,1])for(let l of[-.31,.31]){let h=i.cil(.31,.31,.2,c*(e/2-.1),0,l*t,On("#1a1a1a"));h.rotation.z=Math.PI/2,h.position.y=.31;let u=i.cil(.19,.19,.205,c*(e/2-.1),0,l*t,zr());u.rotation.z=Math.PI/2,u.position.y=.31}}),bici:tt("Bicicleta","Garaje",[.5,1.7,1],["#2f6fb0","#222"],i=>{let e=Math.min(.34,i.h*.35),t=i.d/2-e,n=(o,c,l=i.a)=>{let h=new R(...o),u=new R(...c),d=i.mete(new Wi(.016,.016,h.distanceTo(u),10),l,0,0,0);d.position.copy(h).add(u).multiplyScalar(.5),d.quaternion.setFromUnitVectors(new R(0,1,0),u.sub(h).normalize())};for(let o of[-1,1]){let c=i.mete(new Ks(e-.02,.02,10,48),i.b,0,e,o*t);c.rotation.y=Math.PI/2}let s=[0,e*.9,-.05],r=[0,i.h*.82,-.2],a=[0,i.h*.78,t-.17];n(s,r),n(s,a),n([0,i.h*.74,-.18],a),n(s,[0,e,-t]),n([0,i.h*.74,-.18],[0,e,-t]),n([0,i.h,t-.22],[0,e,t]),n([-i.w/2,i.h,t-.2],[i.w/2,i.h,t-.2],i.b),i.caja(.12,.05,.25,0,i.h*.83,-.22,i.b,.02)})};function Lf(i){let e=new If(i);return Bn[i.tipo].f(e),Sc(e.g)}function Sc(i){return i.traverse(e=>{let t=e.isMesh&&!Array.isArray(e.material)&&e.material.userData.acabado;t&&(e.userData.uv||(vc(e),e.userData.uv=1),Ls(e.material,t,ir))}),i}function rr(i,e,t,n,s=0,r={}){let a=Bn[i],[o,c,l]=r.m||a.m,h={id:Math.random().toString(36).slice(2,10),tipo:i,planta:e,x:t,z:n,y:a.pared?a.y:0,rot:s,w:o,d:c,h:l,c1:a.c[0],c2:a.c[1],...r};return delete h.m,h}var k0=.553846/68.75;function on(i,e,t,n,s,r,a,o,c,l={}){let[h,u]=Cf((n+r)/2,(s+a)/2,e),d=(r-n)*k0,f=(a-s)*k0,p=o%180!==0,b=+(p?f:d).toFixed(2),m=+(p?d:f).toFixed(2);i.push(rr(t,e,+h.toFixed(3),+u.toFixed(3),o,{m:[b,m,c||Bn[t].m[2]],...l}))}function z0(){let i=[],e={obra:1,fijo:1},t=(n,...s)=>on(i,n,s[0],s[1],s[2],s[3],s[4],s[5],s[6],{...e,...s[7]||{}});return t("b","bajo",682,160,868,234,0),t("b","fregadero",868,160,967,234,0),t("b","bajo",682,234,757,309,90),t("b","placa",682,309,757,383,90),t("b","bajo",682,383,757,531,90),t("b","horno",682,531,757,612,90),t("b","columna",757,531,818,612,180),t("b","nevera",818,531,929,612,180),t("b","isla",967,160,1042,413,90),t("b","armario",1130,779,1354,865,180),t("b","armario",1054,745,1116,864,270),t("b","armario",615,898,689,1021,90),t("b","inodoro",690,648,770,698,90),t("b","lavabo",861,626,917,727,270),t("p","armario",1132,521,1381,595,180),t("p","armario",1132,608,1381,682,0),t("p","armario",1307,683,1381,868,270),t("p","armario",811,608,885,856,270),t("p","armario",898,608,972,856,90),t("p","armario",601,161,675,394,270),t("p","armario",601,654,675,921,270),t("p","banera",1038,1024,1250,1122,0),t("p","lavabo2",824,869,1021,925,0),t("p","ducha",824,1061,924,1183,270,0),t("p","inodoro",948,1104,998,1183,180),t("p","ducha",742,161,936,254,0),t("p","inodoro",690,301,770,351,90),t("p","lavabo",880,266,936,389,270),i}function G0(){let i=[],e=(t,n,s,r,a="silla")=>{let[o,c]=Cf(n,s,t);i.push(rr(a,t,+o.toFixed(3),+c.toFixed(3),r))};on(i,"b","mesa",1170,280,1293,503,90),e("b",1231,272,0),e("b",1231,511,180);for(let t of[352,432])e("b",1162,t,90),e("b",1301,t,270);on(i,"b","mesa",429,1291,653,1414,0);for(let t of[500,581])e("b",t,1283,0),e("b",t,1422,180);return e("b",421,1353,90),e("b",661,1353,270),on(i,"b","sofa3",340,1536,440,1891,90),e("b",722,1575,293,"butaca"),e("b",722,1783,247,"butaca"),on(i,"b","centro",507,1647,603,1743,0,.42),on(i,"b","centro",526,1714,584,1772,0,.3,{c1:"#e6e2da"}),on(i,"b","mueblTV",487,1958,660,1995,180),on(i,"b","coche",412,225,622,698,180),on(i,"p","cama",1050,161,1273,409,0),on(i,"p","mesilla",967,161,1041,216,0),on(i,"p","mesilla",1277,161,1351,216,0),on(i,"p","comoda",1307,869,1381,1108,270),on(i,"p","cama1",183,161,431,291,90),on(i,"p","mesilla",163,297,199,347,90),on(i,"p","escritorio",290,456,475,516,180),e("p",381,445,0,"oficina"),on(i,"p","escritorio",290,531,475,591,0),e("p",381,603,180,"oficina"),on(i,"p","mesilla",163,737,199,785,90),on(i,"p","cama1",163,792,410,921,90),on(i,"p","escritorio",311,1200,384,1570,90),e("p",402,1387,270,"oficina"),on(i,"p","escritorio",825,1264,919,1570,270),e("p",806,1387,90,"oficina"),i}var ja=class extends Error{},qa=class extends Error{},wc=()=>crypto.getRandomValues(new Uint32Array(3)).reduce((i,e)=>i+e.toString(36),"").slice(0,16);function nw(){let i={};async function e(n,s={}){let r=await fetch("api/"+n,{...s,headers:{"X-Lepola":"1",...s.headers}});if(r.status===401)throw new qa("Tu sesi\xF3n ha caducado. Vuelve a entrar.");if(r.status===409)throw new ja;if(!r.ok&&r.status!==404)throw new Error((await r.json().catch(()=>({}))).error||"No se ha podido guardar.");return r}let t=(n,s)=>e(n,{method:"POST",body:JSON.stringify(s),headers:{"Content-Type":"application/json"}});return{async lee(n){let s=await e("doc/"+n);if(s.status===404)return i[n]=0,null;let r=await s.json();return i[n]=r.rev,r.datos},async relee(n){let s=await e("doc/"+n);if(s.status===404)return null;let r=await s.json();return{datos:r.datos,nuevo:r.rev!==i[n],acepta:()=>{i[n]=r.rev}}},async escribe(n,s,{forzar:r,alSalir:a}={}){let o=JSON.stringify(s),c=await e("doc/"+n,{method:"PUT",body:o,keepalive:!!a&&o.length<6e4,headers:{"Content-Type":"application/json",...r?{}:{"X-Rev":String(i[n]??0)}}});i[n]=(await c.json()).rev},async versiones(){return(await e("versiones")).json()},async version(n){return(await(await e("doc/version-"+n)).json()).datos},async guardaVersion(n){return n.id||=wc(),await this.escribe("version-"+n.id,n,{forzar:!0}),n.id},async borraVersion(n){await e("doc/version-"+n,{method:"DELETE"})},ajustes:async()=>(await e("ajustes")).json(),enlace:async n=>(await t("enlace",{url:n})).json(),traer:async n=>(await t("traer",{url:n})).blob(),pideMueble:async n=>(await(await t("muebles",n)).json()).id,async mueble(n){let s=await e("muebles/"+n);return s.status===404?{estado:"error",error:"Se ha perdido la petici\xF3n."}:s.json()},async subeArchivo(n){return(await(await e("archivos",{method:"POST",body:n,headers:{"Content-Type":"application/octet-stream"}})).json()).id},async archivo(n){let s="caches"in self?await caches.open("lepola8-archivos").catch(()=>null):null,r="api/archivos/"+n,a=await s?.match(r);if(a)return a.blob();let o=await e("archivos/"+n);if(!o.ok)throw new Error("No encuentro ese archivo.");return s?.put(r,o.clone()).catch(()=>{}),o.blob()}}}function iw(){let i=new Promise((n,s)=>{let r=indexedDB.open("lepola8",1);r.onupgradeneeded=()=>r.result.createObjectStore("k"),r.onsuccess=()=>n(r.result),r.onerror=()=>s(r.error)}),e=async(n,s)=>{let r=(await i).transaction("k",n),a=s(r.objectStore("k"));return new Promise((o,c)=>{r.oncomplete=()=>o(a.result),r.onerror=()=>c(r.error)})},t=async n=>await e("readonly",s=>s.get(n))??null;return{ajustes:async()=>({}),lee:t,relee:async()=>null,escribe:(n,s)=>e("readwrite",r=>r.put(JSON.parse(JSON.stringify(s)),n)),async versiones(){return(await e("readonly",s=>s.getAll(IDBKeyRange.bound("version-","version-\uFFFF")))).map(({id:s,nombre:r,fecha:a,mini:o})=>({id:s,nombre:r,fecha:a,mini:o})).sort((s,r)=>r.fecha-s.fecha)},version:n=>t("version-"+n),async guardaVersion(n){return n.id||=wc(),await this.escribe("version-"+n.id,n),n.id},borraVersion:n=>e("readwrite",s=>s.delete("version-"+n)),async subeArchivo(n){let s=wc();return await e("readwrite",r=>r.put(n,"archivo-"+s)),s},archivo:n=>t("archivo-"+n)}}function sw(){let i=new Map;return{soloMemoria:!0,ajustes:async()=>({}),relee:async()=>null,lee:async e=>structuredClone(i.get(e)??null),escribe:async(e,t)=>{i.set(e,structuredClone(t))},versiones:async()=>[...i].filter(([e])=>e.startsWith("version-")).map(([,e])=>e).sort((e,t)=>t.fecha-e.fecha),version:async e=>structuredClone(i.get("version-"+e)),guardaVersion:async e=>(e.id||=wc(),i.set("version-"+e.id,structuredClone(e)),e.id),borraVersion:async e=>{i.delete("version-"+e)},subeArchivo:async e=>{let t=wc();return i.set(t,e),t},archivo:async e=>i.get(e)}}async function H0(){return nw()}var rw=new Float64Array(1),C2=new Int32Array(rw.buffer);function Df(i,e){if(e===Kd)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===Da||e===dc){let t=i.getIndex();if(t===null){let r=[],a=i.getAttribute("position");if(a!==void 0){for(let o=0;o<a.count;o++)r.push(o);i.setIndex(r),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,s=[];if(e===Da)for(let r=1;r<=n;r++)s.push(t.getX(0)),s.push(t.getX(r)),s.push(t.getX(r+1));else for(let r=0;r<n;r++)r%2===0?(s.push(t.getX(r)),s.push(t.getX(r+1)),s.push(t.getX(r+2))):(s.push(t.getX(r+2)),s.push(t.getX(r+1)),s.push(t.getX(r)));return s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),i.setIndex(s),i.clearGroups(),i}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}function V0(i,e=Math.PI/3,t=1e-4){t=Math.max(t,Number.EPSILON);let n=i.index?i.toNonIndexed():i,s=n.attributes.position,r=s.count,a;if(s.isBufferAttribute===!0&&s.itemSize===3&&s.normalized===!1)a=s.array;else{a=new Float64Array(r*3);for(let S=0;S<r;S++)a[3*S+0]=s.getX(S),a[3*S+1]=s.getY(S),a[3*S+2]=s.getZ(S)}let o=Math.cos(e),c=(1+1e-10)/t,l=r/3,h=new Float64Array(l*3);for(let S=0;S<l;S++){let y=9*S,x=a[y+0],w=a[y+1],I=a[y+2],A=a[y+3],C=a[y+4],N=a[y+5],L=a[y+6],z=a[y+7],G=a[y+8],O=L-A,k=z-C,K=G-N,V=x-A,$=w-C,fe=I-N,ge=k*fe-K*$,Le=K*V-O*fe,J=O*$-k*V,de=1/(Math.sqrt(ge*ge+Le*Le+J*J)||1);h[3*S+0]=ge*de,h[3*S+1]=Le*de,h[3*S+2]=J*de}let u=new Int32Array(r),d=new Float64Array(r*3),f=1;for(;f<r*2;)f<<=1;let p=f-1,b=new Int32Array(f),m=0;for(let S=0;S<r;S++){let y=3*S,x=Math.trunc(a[y+0]*c),w=Math.trunc(a[y+1]*c),I=Math.trunc(a[y+2]*c),A=(Math.imul(x,73856093)^Math.imul(w,19349663)^Math.imul(I,83492791))&p;for(;;){let C=b[A];if(C===0){let L=3*m;d[L+0]=x,d[L+1]=w,d[L+2]=I,b[A]=m+1,u[S]=m++;break}let N=3*(C-1);if(d[N+0]===x&&d[N+1]===w&&d[N+2]===I){u[S]=C-1;break}A=A+1&p}}let g=new Int32Array(m+1);for(let S=0;S<r;S++)g[u[S]+1]++;for(let S=0;S<m;S++)g[S+1]+=g[S];let v=new Int32Array(r),M=g.slice(0,m);for(let S=0;S<l;S++){let y=3*S;v[M[u[y+0]]++]=S,v[M[u[y+1]]++]=S,v[M[u[y+2]]++]=S}let _=new Float32Array(r*3);for(let S=0;S<l;S++){let y=3*S,x=h[y+0],w=h[y+1],I=h[y+2];for(let A=0;A<3;A++){let C=y+A,N=u[C],L=0,z=0,G=0;for(let k=g[N],K=g[N+1];k<K;k++){let V=3*v[k],$=h[V+0],fe=h[V+1],ge=h[V+2];x*$+w*fe+I*ge>o&&(L+=$,z+=fe,G+=ge)}let O=1/(Math.sqrt(L*L+z*z+G*G)||1);_[3*C+0]=L*O,_[3*C+1]=z*O,_[3*C+2]=G*O}}return n.setAttribute("normal",new Nt(_,3,!1)),n}function W0(i){let e=new Map,t=new Map,n=i.clone();return j0(i,n,function(s,r){e.set(r,s),t.set(s,r)}),n.traverse(function(s){if(!s.isSkinnedMesh)return;let r=s,a=e.get(s),o=a.skeleton.bones;r.skeleton=a.skeleton.clone(),r.bindMatrix.copy(a.bindMatrix),r.skeleton.bones=o.map(function(c){return t.get(c)}),r.bind(r.skeleton,r.bindMatrix)}),n}function j0(i,e,t){t(i,e);for(let n=0;n<i.children.length;n++)j0(i.children[n],e.children[n],t)}var Qh=class extends an{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new zf(t)}),this.register(function(t){return new Gf(t)}),this.register(function(t){return new Hf(t)}),this.register(function(t){return new Zf(t)}),this.register(function(t){return new $f(t)}),this.register(function(t){return new Qf(t)}),this.register(function(t){return new Wf(t)}),this.register(function(t){return new jf(t)}),this.register(function(t){return new qf(t)}),this.register(function(t){return new Xf(t)}),this.register(function(t){return new kf(t)}),this.register(function(t){return new Kf(t)}),this.register(function(t){return new Vf(t)}),this.register(function(t){return new Jf(t)}),this.register(function(t){return new Yf(t)}),this.register(function(t){return new Of(t)}),this.register(function(t){return new eu(t,mt.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new eu(t,mt.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new ep(t)})}load(e,t,n,s){let r=this,a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){let l=Xn.extractUrlBase(e);a=Xn.resolveURL(l,this.path)}else a=Xn.extractUrlBase(e);this.manager.itemStart(e);let o=function(l){s?s(l):console.error(l),r.manager.itemError(e),r.manager.itemEnd(e)},c=new qn(this.manager);c.setPriority(this.priority),c.setCache(this.cache),c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{r.parse(l,a,function(h){t(h),r.manager.itemEnd(e)},o)}catch(h){o(h)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r,a={},o={},c=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===J0){try{a[mt.KHR_BINARY_GLTF]=new tp(e)}catch(u){s&&s(u);return}r=JSON.parse(a[mt.KHR_BINARY_GLTF].content)}else r=JSON.parse(c.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let l=new cp(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let u=this.pluginCallbacks[h](l);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[u.name]=u,a[u.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){let u=r.extensionsUsed[h],d=r.extensionsRequired||[];switch(u){case mt.KHR_MATERIALS_UNLIT:a[u]=new Bf;break;case mt.KHR_DRACO_MESH_COMPRESSION:a[u]=new np(r,this.dracoLoader);break;case mt.KHR_TEXTURE_TRANSFORM:a[u]=new ip;break;case mt.KHR_MESH_QUANTIZATION:a[u]=new sp;break;default:d.indexOf(u)>=0&&o[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}l.setExtensions(a),l.setPlugins(o),l.parse(n,s)}parseAsync(e,t){let n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}};function aw(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}function Wt(i,e,t){let n=i.json.materials[e];return n.extensions&&n.extensions[t]?n.extensions[t]:null}var mt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},Of=class{constructor(e){this.parser=e,this.name=mt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,s=t.cache.get(n);if(s)return s;let r=t.json,c=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],l,h=new Ae(16777215);c.color!==void 0&&h.setRGB(c.color[0],c.color[1],c.color[2],Jt);let u=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new Yi(h),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new Ki(h),l.distance=u;break;case"spot":l=new Cr(h),l.distance=u,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),ss(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),s=Promise.resolve(l),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],o=(r.extensions&&r.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(c){return n._getNodeRef(t.cache,o,c)})}},Bf=class{constructor(){this.name=mt.KHR_MATERIALS_UNLIT}getMaterialType(){return ui}extendParams(e,t,n){let s=[];e.color=new Ae(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let a=r.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],Jt),e.opacity=a[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,rt))}return Promise.all(s)}},kf=class{constructor(e){this.parser=e,this.name=mt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=Wt(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},zf=class{constructor(e){this.parser=e,this.name=mt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return Wt(this.parser,e,this.name)!==null?En:null}extendMaterialParams(e,t){let n=Wt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(s.push(this.parser.assignTexture(t,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let r=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new ne(r,r)}return Promise.all(s)}},Gf=class{constructor(e){this.parser=e,this.name=mt.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return Wt(this.parser,e,this.name)!==null?En:null}extendMaterialParams(e,t){let n=Wt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return t.diffuseRoughness=n.diffuseRoughnessFactor!==void 0?n.diffuseRoughnessFactor:0,n.diffuseRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"diffuseRoughnessMap",n.diffuseRoughnessTexture)),Promise.all(s)}},Hf=class{constructor(e){this.parser=e,this.name=mt.KHR_MATERIALS_DISPERSION}getMaterialType(e){return Wt(this.parser,e,this.name)!==null?En:null}extendMaterialParams(e,t){let n=Wt(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion!==void 0?n.dispersion:0),Promise.resolve()}},Vf=class{constructor(e){this.parser=e,this.name=mt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return Wt(this.parser,e,this.name)!==null?En:null}extendMaterialParams(e,t){let n=Wt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(s)}},Wf=class{constructor(e){this.parser=e,this.name=mt.KHR_MATERIALS_SHEEN}getMaterialType(e){return Wt(this.parser,e,this.name)!==null?En:null}extendMaterialParams(e,t){let n=Wt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];if(t.sheenColor=new Ae(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let r=n.sheenColorFactor;t.sheenColor.setRGB(r[0],r[1],r[2],Jt)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenColorMap",n.sheenColorTexture,rt)),n.sheenRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(s)}},jf=class{constructor(e){this.parser=e,this.name=mt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return Wt(this.parser,e,this.name)!==null?En:null}extendMaterialParams(e,t){let n=Wt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&s.push(this.parser.assignTexture(t,"transmissionMap",n.transmissionTexture)),Promise.all(s)}},qf=class{constructor(e){this.parser=e,this.name=mt.KHR_MATERIALS_VOLUME}getMaterialType(e){return Wt(this.parser,e,this.name)!==null?En:null}extendMaterialParams(e,t){let n=Wt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];t.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"thicknessMap",n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let r=n.attenuationColor||[1,1,1];return t.attenuationColor=new Ae().setRGB(r[0],r[1],r[2],Jt),Promise.all(s)}},Xf=class{constructor(e){this.parser=e,this.name=mt.KHR_MATERIALS_IOR}getMaterialType(e){return Wt(this.parser,e,this.name)!==null?En:null}extendMaterialParams(e,t){let n=Wt(this.parser,e,this.name);return n===null||(t.ior=n.ior!==void 0?n.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},Kf=class{constructor(e){this.parser=e,this.name=mt.KHR_MATERIALS_SPECULAR}getMaterialType(e){return Wt(this.parser,e,this.name)!==null?En:null}extendMaterialParams(e,t){let n=Wt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];t.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularIntensityMap",n.specularTexture));let r=n.specularColorFactor||[1,1,1];return t.specularColor=new Ae().setRGB(r[0],r[1],r[2],Jt),n.specularColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularColorMap",n.specularColorTexture,rt)),Promise.all(s)}},Yf=class{constructor(e){this.parser=e,this.name=mt.EXT_MATERIALS_BUMP}getMaterialType(e){return Wt(this.parser,e,this.name)!==null?En:null}extendMaterialParams(e,t){let n=Wt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return t.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&s.push(this.parser.assignTexture(t,"bumpMap",n.bumpTexture)),Promise.all(s)}},Jf=class{constructor(e){this.parser=e,this.name=mt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return Wt(this.parser,e,this.name)!==null?En:null}extendMaterialParams(e,t){let n=Wt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&s.push(this.parser.assignTexture(t,"anisotropyMap",n.anisotropyTexture)),Promise.all(s)}},Zf=class{constructor(e){this.parser=e,this.name=mt.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,a)}},$f=class{constructor(e){this.parser=e,this.name=mt.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=s.images[a.source],c=n.textureLoader;if(o.uri){let l=n.options.manager.getHandler(o.uri);l!==null&&(c=l)}return n.loadTextureImage(e,a.source,c)}},Qf=class{constructor(e){this.parser=e,this.name=mt.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=s.images[a.source],c=n.textureLoader;if(o.uri){let l=n.options.manager.getHandler(o.uri);l!==null&&(c=l)}return n.loadTextureImage(e,a.source,c)}},eu=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(o){let c=s.byteOffset||0,l=s.byteLength||0,h=s.count,u=s.byteStride,d=new Uint8Array(o,c,l);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(h,u,d,s.mode,s.filter).then(function(f){return f.buffer}):a.ready.then(function(){let f=new ArrayBuffer(h*u);return a.decodeGltfBuffer(new Uint8Array(f),h,u,d,s.mode,s.filter),f})})}else return null}},ep=class{constructor(e){this.name=mt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let s=t.meshes[n.mesh];for(let l of s.primitives)if(l.mode!==bi.TRIANGLES&&l.mode!==bi.TRIANGLE_STRIP&&l.mode!==bi.TRIANGLE_FAN&&l.mode!==void 0)return null;let a=n.extensions[this.name].attributes,o=[],c={};for(let l in a)o.push(this.parser.getDependency("accessor",a[l]).then(h=>(c[l]=h,c[l])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(l=>{let h=l.pop(),u=h.isGroup?h.children:[h],d=l[0].count,f=[];for(let p of u){let b=new Ie,m=new R,g=new kt,v=new R(1,1,1),M=new Sr(p.geometry,p.material,d);for(let S=0;S<d;S++)c.TRANSLATION&&m.fromBufferAttribute(c.TRANSLATION,S),c.ROTATION&&g.fromBufferAttribute(c.ROTATION,S),c.SCALE&&v.fromBufferAttribute(c.SCALE,S),M.setMatrixAt(S,b.compose(m,g,v));let _=null;for(let S in c)if(S==="_COLOR_0"){let y=c[S];M.instanceColor=new xs(y.array,y.itemSize,y.normalized)}else if(S!=="TRANSLATION"&&S!=="ROTATION"&&S!=="SCALE"){if(_===null){let x=M.geometry;_=new pt,_.name=x.name;for(let w in x.attributes)_.setAttribute(w,x.attributes[w]);for(let w in x.morphAttributes)_.morphAttributes[w]=x.morphAttributes[w];x.index!==null&&_.setIndex(x.index),_.morphTargetsRelative=x.morphTargetsRelative;for(let w of x.groups)_.addGroup(w.start,w.count,w.materialIndex);x.boundingBox!==null&&(_.boundingBox=x.boundingBox.clone()),x.boundingSphere!==null&&(_.boundingSphere=x.boundingSphere.clone()),_.drawRange.start=x.drawRange.start,_.drawRange.count=x.drawRange.count,_.userData=Object.assign({},x.userData),M.geometry=_}let y=c[S];_.setAttribute(S,new xs(y.array,y.itemSize,y.normalized))}Ct.prototype.copy.call(M,p),this.parser.assignFinalMaterial(M),f.push(M)}return h.isGroup?(h.clear(),h.add(...f),h):f[0]}))}},J0="glTF",Ec=12,q0={JSON:1313821514,BIN:5130562},tp=class{constructor(e){this.name=mt.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Ec),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==J0)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-Ec,r=new DataView(e,Ec),a=0;for(;a<s;){let o=r.getUint32(a,!0);a+=4;let c=r.getUint32(a,!0);if(a+=4,c===q0.JSON){let l=new Uint8Array(e,Ec+a,o);this.content=n.decode(l)}else if(c===q0.BIN){let l=Ec+a;this.body=e.slice(l,l+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},np=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=mt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},c={},l={};for(let h in a){let u=ap[h]||h.toLowerCase();o[u]=a[h]}for(let h in e.attributes){let u=ap[h]||h.toLowerCase();if(a[h]!==void 0){let d=n.accessors[e.attributes[h]],f=Xa[d.componentType];l[u]=f.name,c[u]=d.normalized===!0}}return t.getDependency("bufferView",r).then(function(h){return new Promise(function(u,d){s.decodeDracoFile(h,function(f){for(let p in f.attributes){let b=f.attributes[p],m=c[p];m!==void 0&&(b.normalized=m)}u(f)},o,l,Jt,d)})})}},ip=class{constructor(){this.name=mt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let n=Math.cos(e.rotation),s=Math.sin(e.rotation);e.matrix.set(e.repeat.x*n,e.repeat.y*s,e.offset.x,-e.repeat.x*s,e.repeat.y*n,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},sp=class{constructor(){this.name=mt.KHR_MESH_QUANTIZATION}},tu=class extends qi{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let a=0;a!==s;a++)t[a]=n[r+a];return t}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=o*2,l=o*3,h=s-t,u=(n-t)/h,d=u*u,f=d*u,p=e*l,b=p-l,m=-2*f+3*d,g=f-d,v=1-m,M=g-d+u;for(let _=0;_!==o;_++){let S=a[b+_+o],y=a[b+_+c]*h,x=a[p+_+o],w=a[p+_]*h;r[_]=v*S+M*y+m*x+g*w}return r}},ow=new kt,rp=class extends tu{interpolate_(e,t,n,s){let r=super.interpolate_(e,t,n,s);return ow.fromArray(r).normalize().toArray(r),r}},bi={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Xa={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},X0={9728:Ut,9729:dn,9984:Ia,9985:Kl,9986:rc,9987:Zi},K0={33071:Vn,33648:ua,10497:ai},Nf={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},ap={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},ar={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},cw={CUBICSPLINE:void 0,LINEAR:vr,STEP:xr},Ff={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function lw(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new Vt({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:pi})),i.DefaultMaterial}function Gr(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function ss(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function hw(i,e,t){let n=!1,s=!1,r=!1;for(let l=0,h=e.length;l<h;l++){let u=e[l];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(s=!0),u.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);let a=[],o=[],c=[];for(let l=0,h=e.length;l<h;l++){let u=e[l];if(n){let d=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):i.attributes.position;a.push(d)}if(s){let d=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):i.attributes.normal;o.push(d)}if(r){let d=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):i.attributes.color;c.push(d)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(c)]).then(function(l){let h=l[0],u=l[1],d=l[2];return n&&(i.morphAttributes.position=h),s&&(i.morphAttributes.normal=u),r&&(i.morphAttributes.color=d),i.morphTargetsRelative=!0,i})}function uw(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function dw(i){let e,t=i.extensions&&i.extensions[mt.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Uf(t.attributes):e=i.indices+":"+Uf(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+Uf(i.targets[n]);return e}function Uf(i){let e="",t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function op(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function fw(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var pw=new Ie,cp=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new aw,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed=new Map;let n=!1,s=-1,r=!1,a=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let o=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(o)===!0;let c=o.match(/Version\/(\d+)/);s=n&&c?parseInt(c[1],10):-1,r=o.indexOf("Firefox")>-1,a=r?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&a<98?(this.textureLoader=new As(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new Zo(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new qn(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(a){let o={scene:a[0][s.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:s.asset,parser:n,userData:{}};return Gr(r,o,s),ss(o,s),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(o)})).then(function(){for(let c of o.scenes)c.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){let a=t[s].joints;for(let o=0,c=a.length;o<c;o++)e[a[o]].isBone=!0}for(let s=0,r=e.length;s<r;s++){let a=e[s];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(n[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let s=n.clone(),r=(a,o)=>{let c=this.associations.get(a);c!=null&&this.associations.set(o,c);for(let[l,h]of a.children.entries())r(h,o.children[l])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let s=e(t[n]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let s=0;s<t.length;s++){let r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,a){return n.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[mt.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,a){n.load(Xn.resolveURL(t.uri,s.path),r,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){let t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let a=Nf[s.type],o=Xa[s.componentType],c=s.normalized===!0,l=new o(s.count*a);return Promise.resolve(new Nt(l,a,c))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(a){let o=a[0],c=Nf[s.type],l=Xa[s.componentType],h=l.BYTES_PER_ELEMENT,u=h*c,d=s.byteOffset||0,f=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,p=s.normalized===!0,b,m;if(f&&f!==u){let g=Math.floor(d/f),v="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+g+":"+s.count,M=t.cache.get(v);M||(b=new l(o,g*f,s.count*f/h),M=new gs(b,f/h),t.cache.add(v,M)),m=new Fn(M,c,d%f/h,p)}else o===null?b=new l(s.count*c):b=new l(o,d,s.count*c),m=new Nt(b,c,p);if(s.sparse!==void 0){let g=Nf.SCALAR,v=Xa[s.sparse.indices.componentType],M=s.sparse.indices.byteOffset||0,_=s.sparse.values.byteOffset||0,S=new v(a[1],M,s.sparse.count*g),y=new l(a[2],_,s.sparse.count*c);o!==null&&(m=new Nt(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let x=0,w=S.length;x<w;x++){let I=S[x];if(m.setX(I,y[x*c]),c>=2&&m.setY(I,y[x*c+1]),c>=3&&m.setZ(I,y[x*c+2]),c>=4&&m.setW(I,y[x*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=p}return m})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,a=t.images[r],o=this.textureLoader;if(a.uri){let c=n.manager.getHandler(a.uri);c!==null&&(o=c)}return this.loadTextureImage(e,r,o)}loadTextureImage(e,t,n){let s=this,r=this.json,a=r.textures[e],o=r.images[t],c=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[c])return this.textureCache[c];let l=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=a.name||o.name||"",h.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(h.name=o.uri);let d=(r.samplers||{})[a.sampler]||{};return h.magFilter=X0[d.magFilter]||dn,h.minFilter=X0[d.minFilter]||Zi,h.wrapS=K0[d.wrapS]||ai,h.wrapT=K0[d.wrapT]||ai,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==Ut&&h.minFilter!==dn,s.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){let n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(d=>d.clone());let a=s.images[e],o=self.URL||self.webkitURL,c=a.uri||"",l=!1,h;if(t.isKTX2Loader===!0&&a.bufferView!==void 0)h=n.getDependency("bufferView",a.bufferView).then(function(d){return new Promise(function(f,p){t.parse(d,f,p)})});else{if(a.bufferView!==void 0)c=n.getDependency("bufferView",a.bufferView).then(function(d){l=!0;let f=new Blob([d],{type:a.mimeType});return c=o.createObjectURL(f),c});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");h=Promise.resolve(c).then(function(d){return new Promise(function(f,p){let b=f;t.isImageBitmapLoader===!0&&(b=function(m){let g=new Zt(m);g.needsUpdate=!0,f(g)}),t.load(Xn.resolveURL(d,r.path),b,void 0,p)})})}let u=h.then(function(d){return l===!0&&o.revokeObjectURL(c),ss(d,a),d.userData.mimeType=a.mimeType||fw(a.uri),d}).catch(function(d){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),d});return this.sourceCache[e]=u,u}assignTexture(e,t,n,s){let r=this;return this.getDependency("texture",n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),r.extensions[mt.KHR_TEXTURE_TRANSFORM]){let o=n.extensions!==void 0?n.extensions[mt.KHR_TEXTURE_TRANSFORM]:void 0;if(o){let c=r.associations.get(a);a=r.extensions[mt.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),r.associations.set(a,c)}}return s!==void 0&&(a.colorSpace=s),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,n=e.material,s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let o="PointsMaterial:"+n.uuid,c=this.cache.get(o);c||(c=new Ai,pn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(o,c)),n=c}else if(e.isLine){let o="LineBasicMaterial:"+n.uuid,c=this.cache.get(o);c||(c=new di,pn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(o,c)),n=c}if(s||r||a){let o="ClonedMaterial:"+n.uuid+":";s&&(o+="derivative-tangents:"),r&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let c=this.cache.get(o);c||(c=n.clone(),r&&(c.vertexColors=!0),a&&(c.flatShading=!0),s&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(o,c),this.associations.set(c,this.associations.get(n))),n=c}e.material=n}getMaterialType(){return Vt}loadMaterial(e){let t=this,n=this.json,s=this.extensions,r=n.materials[e],a,o={},c=r.extensions||{},l=[];if(c[mt.KHR_MATERIALS_UNLIT]){let u=s[mt.KHR_MATERIALS_UNLIT];a=u.getMaterialType(),l.push(u.extendParams(o,r,t))}else{let u=r.pbrMetallicRoughness||{};if(o.color=new Ae(1,1,1),o.opacity=1,Array.isArray(u.baseColorFactor)){let d=u.baseColorFactor;o.color.setRGB(d[0],d[1],d[2],Jt),o.opacity=d[3]}u.baseColorTexture!==void 0&&l.push(t.assignTexture(o,"map",u.baseColorTexture,rt)),o.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,o.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(o,"metalnessMap",u.metallicRoughnessTexture)),l.push(t.assignTexture(o,"roughnessMap",u.metallicRoughnessTexture))),a=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(e,o)})))}r.doubleSided===!0&&(o.side=St);let h=r.alphaMode||Ff.OPAQUE;if(h===Ff.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,h===Ff.MASK&&(o.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&a!==ui&&(l.push(t.assignTexture(o,"normalMap",r.normalTexture)),o.normalScale=new ne(1,1),r.normalTexture.scale!==void 0)){let u=r.normalTexture.scale;o.normalScale.set(u,u)}if(r.occlusionTexture!==void 0&&a!==ui&&(l.push(t.assignTexture(o,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&a!==ui){let u=r.emissiveFactor;o.emissive=new Ae().setRGB(u[0],u[1],u[2],Jt)}return r.emissiveTexture!==void 0&&a!==ui&&l.push(t.assignTexture(o,"emissiveMap",r.emissiveTexture,rt)),Promise.all(l).then(function(){let u=new a(o);return r.name&&(u.name=r.name),ss(u,r),t.associations.set(u,{materials:e}),r.extensions&&Gr(s,u,r),u})}createUniqueName(e){let t=Mt.sanitizeNodeName(e||"");if(this.nodeNamesUsed.has(t)){let n=this.nodeNamesUsed.get(t)+1;return this.nodeNamesUsed.set(t,n),t+"_"+n}else return this.nodeNamesUsed.set(t,0),t}loadGeometries(e){let t=this,n=this.extensions,s=this.primitiveCache;function r(o){return n[mt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(c){return Y0(c,o,t)})}let a=[];for(let o=0,c=e.length;o<c;o++){let l=e[o],h=dw(l),u=s[h];if(u)a.push(u.promise);else{let d;l.extensions&&l.extensions[mt.KHR_DRACO_MESH_COMPRESSION]?d=r(l):d=Y0(new pt,l,t),l.mode===bi.TRIANGLE_STRIP?d=d.then(f=>Df(f,dc)):l.mode===bi.TRIANGLE_FAN&&(d=d.then(f=>Df(f,Da))),s[h]={primitive:l,promise:d},a.push(d)}}return Promise.all(a)}loadMesh(e){let t=this,n=this.json,s=this.extensions,r=n.meshes[e],a=r.primitives,o=[];for(let c=0,l=a.length;c<l;c++){let h=a[c].material===void 0?lw(this.cache):this.getDependency("material",a[c].material);o.push(h)}return o.push(t.loadGeometries(a)),Promise.all(o).then(async function(c){let l=c.slice(0,c.length-1),h=c[c.length-1],u=[];for(let f=0,p=h.length;f<p;f++){let b=h[f],m=a[f],g,v=l[f];if(m.mode===bi.TRIANGLES||m.mode===bi.TRIANGLE_STRIP||m.mode===bi.TRIANGLE_FAN||m.mode===void 0){let M=r.isSkinnedMesh===!0,_=b.hasAttribute("skinIndex")&&b.hasAttribute("skinWeight");M&&_===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),g=M&&_?new _r(b,v):new ot(b,v),g.isSkinnedMesh===!0&&g.normalizeSkinWeights()}else if(m.mode===bi.LINES)g=new Xs(b,v);else if(m.mode===bi.LINE_STRIP)g=new vs(b,v);else if(m.mode===bi.LINE_LOOP)g=new Po(b,v);else if(m.mode===bi.POINTS)g=new ys(b,v);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(g.geometry.morphAttributes).length>0&&uw(g,r),g.name=t.createUniqueName(r.name||"mesh_"+e),ss(g,r),m.extensions&&Gr(s,g,m),t.assignFinalMaterial(g),u.push(g)}for(let f=0,p=u.length;f<p;f++)t.associations.set(u[f],{meshes:e,primitives:f});if(u.length===1)return r.extensions&&Gr(s,u[0],r),u[0];let d=new lt;r.extensions&&Gr(s,d,r),t.associations.set(d,{meshes:e});for(let f=0,p=u.length;f<p;f++)d.add(u[f]);return d})}loadCamera(e){let t,n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new Xt(zt.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new Pr(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),ss(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){let r=s.pop(),a=s,o=[],c=[];for(let l=0,h=a.length;l<h;l++){let u=a[l];if(u){o.push(u);let d=new Ie;r!==null&&d.fromArray(r.array,l*16),c.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new Mr(o,c)})}loadAnimation(e){let t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,a=[],o=[],c=[],l=[],h=[];for(let u=0,d=s.channels.length;u<d;u++){let f=s.channels[u],p=s.samplers[f.sampler],b=f.target,m=b.node,g=s.parameters!==void 0?s.parameters[p.input]:p.input,v=s.parameters!==void 0?s.parameters[p.output]:p.output;b.node!==void 0&&(a.push(this.getDependency("node",m)),o.push(this.getDependency("accessor",g)),c.push(this.getDependency("accessor",v)),l.push(p),h.push(b))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(c),Promise.all(l),Promise.all(h)]).then(function(u){let d=u[0],f=u[1],p=u[2],b=u[3],m=u[4],g=[];for(let M=0,_=d.length;M<_;M++){let S=d[M],y=f[M],x=p[M],w=b[M],I=m[M];if(S===void 0)continue;S.updateMatrix&&S.updateMatrix();let A=n._createAnimationTracks(S,y,x,w,I);if(A)for(let C=0;C<A.length;C++)g.push(A[C])}let v=new Rr(r,void 0,g);return ss(v,s),v})}createNodeMesh(e){let t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){let a=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let c=0,l=s.weights.length;c<l;c++)o.morphTargetInfluences[c]=s.weights[c]}),a})}loadNode(e){let t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),a=[],o=s.children||[];for(let l=0,h=o.length;l<h;l++)a.push(n.getDependency("node",o[l]));let c=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(a),c]).then(function(l){let h=l[0],u=l[1],d=l[2];d!==null&&h.traverse(function(f){f.isSkinnedMesh&&f.bind(d,pw)});for(let f=0,p=u.length;f<p;f++)h.add(u[f]);if(h.userData.pivot!==void 0&&u.length>0){let f=h.userData.pivot,p=u[0];h.pivot=new R().fromArray(f),h.position.x-=f[0],h.position.y-=f[1],h.position.z-=f[2],p.position.set(0,0,0),delete h.userData.pivot}return h})}_loadNodeShallow(e){let t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],a=r.name?s.createUniqueName(r.name):"",o=[],c=s._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&o.push(c),r.camera!==void 0&&o.push(s.getDependency("camera",r.camera).then(function(l){return s._getNodeRef(s.cameraCache,r.camera,l)})),s._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){o.push(l)}),this.nodeCache[e]=Promise.all(o).then(function(l){let h;if(r.isBone===!0?h=new bs:l.length>1?h=new lt:l.length===1?h=l[0]:h=new Ct,h!==l[0])for(let u=0,d=l.length;u<d;u++)h.add(l[u]);if(r.name&&(h.userData.name=r.name,h.name=a),ss(h,r),r.extensions&&Gr(n,h,r),r.matrix!==void 0){let u=new Ie;u.fromArray(r.matrix),h.applyMatrix4(u)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);if(!s.associations.has(h))s.associations.set(h,{});else if(r.mesh!==void 0&&s.meshCache.refs[r.mesh]>1){let u=s.associations.get(h);s.associations.set(h,{...u})}return s.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],s=this,r=new lt;n.name&&(r.name=s.createUniqueName(n.name)),ss(r,n),n.extensions&&Gr(t,r,n);let a=n.nodes||[],o=[];for(let c=0,l=a.length;c<l;c++)o.push(s.getDependency("node",a[c]));return Promise.all(o).then(function(c){for(let h=0,u=c.length;h<u;h++){let d=c[h];d.parent!==null?r.add(W0(d)):r.add(d)}let l=h=>{let u=new Map;for(let[d,f]of s.associations)(d instanceof pn||d instanceof Zt)&&u.set(d,f);return h.traverse(d=>{let f=s.associations.get(d);f!=null&&u.set(d,f)}),u};return s.associations=l(r),r})}_createAnimationTracks(e,t,n,s,r){let a=[],o=e.name?e.name:e.uuid,c=[];function l(f){f.morphTargetInfluences&&c.push(f.name?f.name:f.uuid)}ar[r.path]===ar.weights?(l(e),e.isGroup&&e.children.forEach(l)):c.push(o);let h;switch(ar[r.path]){case ar.weights:h=Ri;break;case ar.rotation:h=Ci;break;case ar.translation:case ar.scale:h=Xi;break;default:switch(n.itemSize){case 1:h=Ri;break;case 2:case 3:default:h=Xi;break}break}let u=s.interpolation!==void 0?cw[s.interpolation]:vr,d=this._getArrayFromAccessor(n);for(let f=0,p=c.length;f<p;f++){let b=new h(c[f]+"."+ar[r.path],t.array,d,u);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(b),a.push(b)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=op(t.constructor),s=new Float32Array(t.length);for(let r=0,a=t.length;r<a;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let s=this instanceof Ci?rp:tu;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function mw(i,e,t){let n=e.attributes,s=new Kt;if(n.POSITION!==void 0){let o=t.json.accessors[n.POSITION],c=o.min,l=o.max;if(c!==void 0&&l!==void 0){if(s.set(new R(c[0],c[1],c[2]),new R(l[0],l[1],l[2])),o.normalized){let h=op(Xa[o.componentType]);s.min.multiplyScalar(h),s.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let o=new R,c=new R;for(let l=0,h=r.length;l<h;l++){let u=r[l];if(u.POSITION!==void 0){let d=t.json.accessors[u.POSITION],f=d.min,p=d.max;if(f!==void 0&&p!==void 0){if(c.setX(Math.max(Math.abs(f[0]),Math.abs(p[0]))),c.setY(Math.max(Math.abs(f[1]),Math.abs(p[1]))),c.setZ(Math.max(Math.abs(f[2]),Math.abs(p[2]))),d.normalized){let b=op(Xa[d.componentType]);c.multiplyScalar(b)}o.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(o)}i.boundingBox=s;let a=new rn;s.getCenter(a.center),a.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=a}function Y0(i,e,t){let n=e.attributes,s=[];function r(a,o){return t.getDependency("accessor",a).then(function(c){i.setAttribute(o,c)})}for(let a in n){let o=ap[a]||a.toLowerCase();o in i.attributes||s.push(r(n[a],o))}if(e.indices!==void 0&&!i.index){let a=t.getDependency("accessor",e.indices).then(function(o){i.setIndex(o)});s.push(a)}return Ye.workingColorSpace!==Jt&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${Ye.workingColorSpace}" not supported.`),ss(i,e),mw(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?hw(i,e.targets,t):i})}var lp=new WeakMap,gw=new URL("../libs/draco/draco_decoder.wasm",import.meta.url).toString(),bw=new URL("../libs/draco/draco_wasm_wrapper.js",import.meta.url).toString(),xw=new URL("../libs/draco/draco_decoder.js",import.meta.url).toString(),O2={js:new URL("../libs/draco/gltf/draco_wasm_wrapper.js",import.meta.url).toString(),wasm:new URL("../libs/draco/gltf/draco_decoder.wasm",import.meta.url).toString()},nu=class extends an{constructor(e){super(e),this.decoderPaths={js:bw,wasm:gw,dep_js:xw},this.decoderConfig={},this.decoderBinary=null,this.decoderPending=null,this.workerLimit=4,this.workerPool=[],this.workerNextTaskID=1,this.workerSourceURL="",this.defaultAttributeIDs={position:"POSITION",normal:"NORMAL",color:"COLOR",uv:"TEX_COORD"},this.defaultAttributeTypes={position:"Float32Array",normal:"Float32Array",color:"Float32Array",uv:"Float32Array"}}setDecoderPath(e){let{decoderPaths:t}=this;return typeof e=="object"?(t.js=e.js,t.wasm=e.wasm,t.dep_js=null):(t.js=Xn.resolveURL("draco_wasm_wrapper.js",e),t.wasm=Xn.resolveURL("draco_decoder.wasm",e),t.dep_js=Xn.resolveURL("draco_decoder.js",e)),this}setDecoderConfig(e){return console.warn("THREE.DRACOLoader: setDecoderConfig to has been deprecated and will be removed in r194."),this.decoderConfig=e,this}setWorkerLimit(e){return this.workerLimit=e,this}load(e,t,n,s){let r=new qn(this.manager);r.setPriority(this.priority),r.setCache(this.cache),r.setPath(this.path),r.setResponseType("arraybuffer"),r.setRequestHeader(this.requestHeader),r.setWithCredentials(this.withCredentials),r.load(e,a=>{this.parse(a,t,s)},n,s)}parse(e,t,n=()=>{}){this.decodeDracoFile(e,t,null,null,rt,n).catch(n)}decodeDracoFile(e,t,n,s,r=Jt,a=()=>{}){let o={attributeIDs:n||this.defaultAttributeIDs,attributeTypes:s||this.defaultAttributeTypes,useUniqueIDs:!!n,vertexColorSpace:r};return this.decodeGeometry(e,o).then(t).catch(a)}decodeGeometry(e,t){let n=JSON.stringify(t);if(lp.has(e)){let c=lp.get(e);if(c.key===n)return c.promise;if(e.byteLength===0)throw new Error("THREE.DRACOLoader: Unable to re-decode a buffer with different settings. Buffer has already been transferred.")}let s,r=this.workerNextTaskID++,a=e.byteLength,o=this._getWorker(r,a).then(c=>(s=c,new Promise((l,h)=>{s._callbacks[r]={resolve:l,reject:h},s.postMessage({type:"decode",id:r,taskConfig:t,buffer:e},[e])}))).then(c=>this._createGeometry(c.geometry));return o.catch(()=>!0).then(()=>{s&&r&&this._releaseTask(s,r)}),lp.set(e,{key:n,promise:o}),o}_createGeometry(e){let t=new pt;e.index&&t.setIndex(new Nt(e.index.array,1));for(let n=0;n<e.attributes.length;n++){let{name:s,array:r,itemSize:a,stride:o,vertexColorSpace:c}=e.attributes[n],l;if(a===o)l=new Nt(r,a);else{let h=new gs(r,o);l=new Fn(h,a,0)}s==="color"&&(this._assignVertexColorSpace(l,c),l.normalized=!(r instanceof Float32Array)),t.setAttribute(s,l)}return t}_assignVertexColorSpace(e,t){if(t!==rt)return;let n=new Ae;for(let s=0,r=e.count;s<r;s++)n.fromBufferAttribute(e,s),Ye.colorSpaceToWorking(n,rt),e.setXYZ(s,n.r,n.g,n.b)}_loadLibrary(e,t){let n=new qn(this.manager);return n.setPriority(this.priority),n.setCache(this.cache),n.setResponseType(t),n.setWithCredentials(this.withCredentials),new Promise((s,r)=>{n.load(e,s,void 0,r)})}preload(){return this._initDecoder(),this}_initDecoder(){if(this.decoderPending)return this.decoderPending;let e=typeof WebAssembly!="object"||this.decoderConfig.type==="js",t=[],{decoderPaths:n}=this;if(e){if(n.dep_js===null)throw new Error("THREE.DRACOLoader: WebAssembly is required when using a custom decoder paths.");t.push(this._loadLibrary(n.dep_js,"text"))}else t.push(this._loadLibrary(n.js,"text")),t.push(this._loadLibrary(n.wasm,"arraybuffer"));return this.decoderPending=Promise.all(t).then(s=>{let r=s[0];e||(this.decoderConfig.wasmBinary=s[1]);let a=vw.toString(),o=["/* draco decoder */",r,"","/* worker */",a.substring(a.indexOf("{")+1,a.lastIndexOf("}"))].join(`
`);this.workerSourceURL=URL.createObjectURL(new Blob([o]))}),this.decoderPending}_getWorker(e,t){return this._initDecoder().then(()=>{if(this.workerPool.length<this.workerLimit){let s=new Worker(this.workerSourceURL);s._callbacks={},s._taskCosts={},s._taskLoad=0,s.postMessage({type:"init",decoderConfig:this.decoderConfig}),s.onmessage=function(r){let a=r.data;switch(a.type){case"decode":s._callbacks[a.id].resolve(a);break;case"error":s._callbacks[a.id].reject(a);break;default:console.error('THREE.DRACOLoader: Unexpected message, "'+a.type+'"')}},this.workerPool.push(s)}else this.workerPool.sort(function(s,r){return s._taskLoad>r._taskLoad?-1:1});let n=this.workerPool[this.workerPool.length-1];return n._taskCosts[e]=t,n._taskLoad+=t,n})}_releaseTask(e,t){e._taskLoad-=e._taskCosts[t],delete e._callbacks[t],delete e._taskCosts[t]}debug(){console.log("Task load: ",this.workerPool.map(e=>e._taskLoad))}dispose(){for(let e=0;e<this.workerPool.length;++e)this.workerPool[e].terminate();return this.workerPool.length=0,this.workerSourceURL!==""&&URL.revokeObjectURL(this.workerSourceURL),this}};function vw(){let i,e;onmessage=function(a){let o=a.data;switch(o.type){case"init":i=o.decoderConfig,e=new Promise(function(h){i.onModuleLoaded=function(u){h({draco:u})},DracoDecoderModule(i)});break;case"decode":let c=o.buffer,l=o.taskConfig;e.then(h=>{let u=h.draco,d=new u.Decoder;try{let f=t(u,d,new Int8Array(c),l),p=f.attributes.map(b=>b.array.buffer);f.index&&p.push(f.index.array.buffer),self.postMessage({type:"decode",id:o.id,geometry:f},p)}catch(f){console.error(f),self.postMessage({type:"error",id:o.id,error:f.message})}finally{u.destroy(d)}});break}};function t(a,o,c,l){let h=l.attributeIDs,u=l.attributeTypes,d,f,p=o.GetEncodedGeometryType(c);if(p===a.TRIANGULAR_MESH)d=new a.Mesh,f=o.DecodeArrayToMesh(c,c.byteLength,d);else if(p===a.POINT_CLOUD)d=new a.PointCloud,f=o.DecodeArrayToPointCloud(c,c.byteLength,d);else throw new Error("THREE.DRACOLoader: Unexpected geometry type.");if(!f.ok()||d.ptr===0)throw new Error("THREE.DRACOLoader: Decoding failed: "+f.error_msg());let b={index:null,attributes:[]};for(let m in h){let g=self[u[m]],v,M;if(l.useUniqueIDs)M=h[m],v=o.GetAttributeByUniqueId(d,M);else{if(M=o.GetAttributeId(d,a[h[m]]),M===-1)continue;v=o.GetAttribute(d,M)}let _=s(a,o,d,m,g,v);m==="color"&&(_.vertexColorSpace=l.vertexColorSpace),b.attributes.push(_)}return p===a.TRIANGULAR_MESH&&(b.index=n(a,o,d)),a.destroy(d),b}function n(a,o,c){let h=c.num_faces()*3,u=h*4,d=a._malloc(u);o.GetTrianglesUInt32Array(c,u,d);let f=new Uint32Array(a.HEAPF32.buffer,d,h).slice();return a._free(d),{array:f,itemSize:1}}function s(a,o,c,l,h,u){let d=c.num_points(),f=u.num_components(),p=r(a,h),b=f*h.BYTES_PER_ELEMENT,m=Math.ceil(b/4)*4,g=m/h.BYTES_PER_ELEMENT,v=d*b,M=d*m,_=a._malloc(v);o.GetAttributeDataArrayForAllPoints(c,u,p,v,_);let S=new h(a.HEAPF32.buffer,_,v/h.BYTES_PER_ELEMENT),y;if(b===m)y=S.slice();else{y=new h(M/h.BYTES_PER_ELEMENT);let x=0;for(let w=0;w<d;w++){for(let I=0;I<f;I++)y[x+I]=S[w*f+I];x+=g}}return a._free(_),{name:l,count:d,itemSize:f,array:y,stride:g}}function r(a,o){switch(o){case Float32Array:return a.DT_FLOAT32;case Int8Array:return a.DT_INT8;case Int16Array:return a.DT_INT16;case Int32Array:return a.DT_INT32;case Uint8Array:return a.DT_UINT8;case Uint16Array:return a.DT_UINT16;case Uint32Array:return a.DT_UINT32}}}var Z0=(function(){var i="b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuixkbeeeddddillviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WboY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbrl79IV9Rbwq;X8:kdbk:kYi5ud9:du8Jjjjjbcjq9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaicefhxcj;abad9Uc;WFbGcjdadca0EhmaialfgPar9Rgoadfhsavaoadz:jjjjbgzceVhHcbhOdndninaeaO9nmeaPax9RaD6mdamaeaO9RaOamfgoae6EgAcsfglc9WGhCaAcethXaxaDfhiaOaeaoaeao6E9RhQalcl4cifcd4hLazcjdfaAfhKcbhYabaOad2fg8AhEaHh3incbh5dnawTmbaxaYcd4fRbbh5kcbh8Eazcjdfhqinaih8Fdndndndna5a8Ecet4ciGgoc9:fPdebdkaPa8F9RaA6mrazcjdfa8EaA2fa8FaAz:jjjjb8Aa8FaAfhixdkazcjdfa8EaA2fcbaAz:kjjjb8Aa8FhixekaPa8F9RaL6mva8FaLfhidnaCTmbaPai9RcK6mbaocdtc:q:G:cjbfcj:G:cjbawEhaczhrcbhlinargoc9Wfghaqfhrdndndndndndnaaa8Fahco4fRbbalcoG4ciGcdtfydbPDbedvivvvlvkar9cb83bwar9cb83bbxlkarcbaiRbdai8Xbb9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbaqaofgrcGfcbaicdfa8J9c8N1:NfghRbbag9cjjjjjw:dg8J9qE86bbarcVfcbaha8J9c8M1:NfghRbbag9cjjjjjl:dg8J9qE86bbarc7fcbaha8J9c8L1:NfghRbbag9cjjjjjd:dg8J9qE86bbarctfcbaha8J9c8K1:NfghRbbag9cjjjjje:dg8J9qE86bbarc91fcbaha8J9c8J1:NfghRbbag9cjjjj;ab:dg8J9qE86bbarc4fcbaha8J9cg1:NfghRbbag9cjjjja:dg8J9qE86bbarc93fcbaha8J9ch1:NfghRbbag9cjjjjz:dgg9qE86bbarc94fcbahag9ca1:NfghRbbai8Xbe9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbarc95fcbaha8J9c8N1:NfgiRbbag9cjjjjjw:dg8J9qE86bbarc96fcbaia8J9c8M1:NfgiRbbag9cjjjjjl:dg8J9qE86bbarc97fcbaia8J9c8L1:NfgiRbbag9cjjjjjd:dg8J9qE86bbarc98fcbaia8J9c8K1:NfgiRbbag9cjjjjje:dg8J9qE86bbarc99fcbaia8J9c8J1:NfgiRbbag9cjjjj;ab:dg8J9qE86bbarc9:fcbaia8J9cg1:NfgiRbbag9cjjjja:dg8J9qE86bbarcufcbaia8J9ch1:NfgiRbbag9cjjjjz:dgg9qE86bbaiag9ca1:NfhixikaraiRblaiRbbghco4g8Ka8KciSg8KE86bbaqaofgrcGfaiclfa8Kfg8KRbbahcl4ciGg8La8LciSg8LE86bbarcVfa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc7fa8Ka8Lfg8KRbbahciGghahciSghE86bbarctfa8Kahfg8KRbbaiRbeghco4g8La8LciSg8LE86bbarc91fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc4fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc93fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc94fa8Kahfg8KRbbaiRbdghco4g8La8LciSg8LE86bbarc95fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc96fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc97fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc98fa8KahfghRbbaiRbigico4g8Ka8KciSg8KE86bbarc99faha8KfghRbbaicl4ciGg8Ka8KciSg8KE86bbarc9:faha8KfghRbbaicd4ciGg8Ka8KciSg8KE86bbarcufaha8KfgrRbbaiciGgiaiciSgiE86bbaraifhixdkaraiRbwaiRbbghcl4g8Ka8KcsSg8KE86bbaqaofgrcGfaicwfa8Kfg8KRbbahcsGghahcsSghE86bbarcVfa8KahfghRbbaiRbeg8Kcl4g8La8LcsSg8LE86bbarc7faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarctfaha8KfghRbbaiRbdg8Kcl4g8La8LcsSg8LE86bbarc91faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc4faha8KfghRbbaiRbig8Kcl4g8La8LcsSg8LE86bbarc93faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc94faha8KfghRbbaiRblg8Kcl4g8La8LcsSg8LE86bbarc95faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc96faha8KfghRbbaiRbvg8Kcl4g8La8LcsSg8LE86bbarc97faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc98faha8KfghRbbaiRbog8Kcl4g8La8LcsSg8LE86bbarc99faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc9:faha8KfghRbbaiRbrgicl4g8Ka8KcsSg8KE86bbarcufaha8KfgrRbbaicsGgiaicsSgiE86bbaraifhixekarai8Pbw83bwarai8Pbb83bbaiczfhikdnaoaC9pmbalcdfhlaoczfhraPai9RcL0mekkaoaC6moaimexokaCmva8FTmvkaqaAfhqa8Ecefg8Ecl9hmbkdndndndnawTmbasaYcd4fRbbgociGPlbedrbkaATmdazaYfh8Fazcjdfhhcbh8EaEhaina8FRbbhraahocbhlinaoahalfRbbgqce4cbaqceG9R7arfgr86bbaoadfhoaAalcefgl9hmbkaacefhaa8Fcefh8FahaAfhha8Ecefg8Ecl9hmbxikkaATmeazaYfhaazcjdfhhcbhoceh8EaKh8FinaEaofhlaa8Vbbhrcbhoinala8FaofRbbcwtahaofRbbgqVc;:FiGce4cbaqceG9R7arfgr87bbaladfhlaQaocefgofmbka8FaXfh8FcdhoaacdfhaahaXfhha8EceGhlcbh8EalmbxdkkaATmbaocl4h8EazaYfRbbhqcwhoa3hlinalRbbaotaqVhqalcefhlaocwfgoca9hmbkcbhhaEh8FaKhainazcjdfahfRbbhrcwhoaahlinalRbbaotarVhralaAfhlaocwfgoca9hmbkara8E94aq7hqcbhoa8Fhlinalaqao486bbalcefhlaocwfgoca9hmbka8Fadfh8FaacefhaahcefghaA9hmbkkaEclfhEa3clfh3aYclfgYad6mbkaza8AaAcufad2fadz:jjjjb8AaAaOfhOaihxaimbkc9:hoxdkcbc99aPax9RakSEhoxekc9:hokavcjqf8Kjjjjbaok:bsesu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecjez:kjjjb8Aav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhDaicefgiarfhqdndnaeci9pmbaqhexekcmcsawceSEhkcbhxcbhmaqhecbhlcbhoindndnaiRbbgrc;Ve0mbavc;abfaoarcu7gPcl4fcsGcitfgwydlhsawydbhzdndnarcsGgwak9pmbavalaPfcsGcdtfydbaxawEhraxawTgHfhxxekdnaeaD9nmbc9:hoxokdndnawcsSmbcehHamawcetfcWfhrxekaecefhrae8SbbgwcFeGhPdndnawcu9mmbarhexekaecvfheaPcFbGhPcrhwdninar8SbbgHcFbGawtaPVhPaHcu9kmearcefhrawcrfgwc8J9hmbxdkkarcefhekcehHaPce4cbaPceG9R7amfhrkarhmkavc;abfaocitfgwarBdbawasBdlavalcdtfarBdbavc;abfaocefcsGcitfgwazBdbawarBdlaocdfhoaHalfhldnadcd9hmbabar87elabas87edabaz87ebabcofhbxdkabarBdwabasBdlabazBdbabcxfhbxekdnarcpe0mbavalaDarcsGfRbbgwcl4gP9RcsGcdtfydbaxcefgsaPEhravalaw9RcsGcdtfydbasaPTgzfgsawcsGgPEhwaPThPdndnadcd9hmbabaw87elabar87edabax87ebcohHxekabawBdwabarBdlabaxBdbcxhHkavalcdtfaxBdbavc;abfaocitfgOarBdbaOaxBdlavalcefglcsGcdtfarBdbavc;abfaocefcsGcitfgOawBdbaOarBdlavalazfglcsGcdtfawBdbavc;abfaocdfcsGcitfgraxBdbarawBdlaocifhoabaHfhbalaPfhlasaPfhxxekdnaeaD9nmbc9:hoxlkaxcbaeRbbgwEgHarc;:eSgrfhsawcsGhOdndnawcl4gAmbascefhzxekashzavalaA9RcsGcdtfydbhskdndnaOmbazcefhxxekazhxavalaw9RcsGcdtfydbhzkdndnarTmbaecefhrxekaecdfhrae8SbegPcFeGhwdnaPcu9kmbaecofhHawcFbGhwcrhedninar8SbbgPcFbGaetawVhwaPcu9kmearcefhraecrfgec8J9hmbkaHhrxekarcefhrkawce4cbawceG9R7amfgmhHkdndnaAcsSmbarhwxekarcefhwar8SbbgecFeGhPdnaecu9kmbarcvfhsaPcFbGhPcrhedninaw8SbbgrcFbGaetaPVhParcu9kmeawcefhwaecrfgec8J9hmbkashwxekawcefhwkaPce4cbaPceG9R7amfgmhskdndnaOcsSmbawhexekawcefheaw8SbbgrcFeGhPdnarcu9kmbawcvfhzaPcFbGhPcrhrdninae8SbbgwcFbGartaPVhPawcu9kmeaecefhearcrfgrc8J9hmbkazhexekaecefhekaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabaz87elabas87edabaH87ebcohrxekabazBdwabasBdlabaHBdbcxhrkavc;abfaocitfgwasBdbawaHBdlavalcdtfaHBdbavc;abfaocefcsGcitfgwazBdbawasBdlavalcefglcsGcdtfasBdbavc;abfaocdfcsGcitfgwaHBdbawazBdlavalaATaAcsSVfglcsGcdtfazBdbalaOTaOcsSVfhlaocifhoabarfhbkaocsGhoalcsGhlaicefgiaq6mbkkcbc99aeaDSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk:4ioiue99dud99dud99dnaeTmbcbhiabhlindndnal8Uebgv:YgoJ:ji:1Salcof8UebgrciVgw:Y:vgDNJbbbZJbbb:;avcu9kEMgq:lJbbb9p9DTmbaq:Ohkxekcjjjj94hkkalclf8Uebhvalcdf8UebhxalarcefciGcetfak87ebdndnax:YgqaDNJbbbZJbbb:;axcu9kEMgm:lJbbb9p9DTmbam:Ohxxekcjjjj94hxkabaiarciGgkfcd7cetfax87ebdndnav:YgmaDNJbbbZJbbb:;avcu9kEMgP:lJbbb9p9DTmbaP:Ohvxekcjjjj94hvkalarcufciGcetfav87ebdndnawaw2:ZgPaPMaoaoN:taqaqN:tamamN:tgoJbbbbaoJbbbb9GE:raDNJbbbZMgD:lJbbb9p9DTmbaD:Ohrxekcjjjj94hrkalakcetfar87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2gdTmbinababydbgecwtcw91:Yaece91cjjj98Gcjjj;8if::NUdbabclfhbadcufgdmbkkk:Tvirud99eudndnadcl9hmbaeTmeindndnabRbbgiabcefgl8Sbbgvabcdfgo8Sbbgrf9R:YJbbuJabcifgwRbbgdce4adVgDcd4aDVgDcl4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax86bbdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao86bbdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai86bbdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad86bbabclfhbaecufgembxdkkaeTmbindndnab8Vebgiabcdfgl8Uebgvabclfgo8Uebgrf9R:YJbFu9habcofgw8Vebgdce4adVgDcd4aDVgDcl4aDVgDcw4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax87ebdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao87ebdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai87ebdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad87ebabcwfhbaecufgembkkk9teiucbcbyd:K:G:cjbgeabcifc98GfgbBd:K:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkk83dbcj:Gdk8Kbbbbdbbblbbbwbbbbbbbebbbdbbblbbbwbbbbc:K:Gdkl8W:qbb",e="b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuixkbbebeeddddilve9Weeeviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WbwY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbDl79IV9Rbqq:I9Dklbzik94evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaeai86b:q:W:cjbaecitab8Piw83i:q:G:cjbaecefgecjd9hmbkk:SBlEud97dur978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaialfgxar9RhodnadTgmmbavaoad;8qbbkaicefhPcj;abad9Uc;WFbGcjdadca0EhsdndndnadTmbaoadfhzcbhHinaeaH9nmdaxaP9RaD6miabaHad2fgOavcjdfasaeaH9RaHasfae6EgAaAcsfgoc9WGgCSEhXaPaDfhQaocl4cifcd4hLavcj;cbfaCcetfhKavcj;cbfaCci2fhYavcj;cbfaCfh8AcbhEaoc;ab6h3incbh5dnawTmbaPaEcd4fRbbh5kcbh8Eavcj;cbfh8Findndndndna5a8Ecet4ciGgoc9:fPdebdkaxaQ9RaC6mwdnaCTmbavcj;cbfa8EaC2faQaC;8qbbkaQaAfhQxdkaCTmeavcj;cbfa8EaC2fcbaC;8kbxekaxaQ9RaL6moaoclVcbawEhraQaLfhocbhidna3mbaxao9Rc;Gb6mbcbhlina8FalfhidndndndndndnaQalco4fRbbgqciGarfPDbedibledibkaipxbbbbbbbbbbbbbbbbpklbxlkaiaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaiaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaiaopbbbpklbaoczfhoxekaiaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqcd4ciGarfPDbedibledibkaiczfpxbbbbbbbbbbbbbbbbpklbxlkaiczfaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaiczfaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaiczfaopbbbpklbaoczfhoxekaiczfaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqcl4ciGarfPDbedibledibkaicafpxbbbbbbbbbbbbbbbbpklbxlkaicafaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaicafaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaicafaopbbbpklbaoczfhoxekaicafaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqco4arfPDbedibledibkaic8Wfpxbbbbbbbbbbbbbbbbpklbxlkaic8Wfaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsaap5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbaiaoclffaqRb:q:W:cjbfhoxikaic8Wfaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsaap5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbaiaocwffaqRb:q:W:cjbfhoxdkaic8Wfaopbbbpklbaoczfhoxekaic8WfaopbbdaoRbbgicitpbi:q:G:cjbaiRb:q:W:cjbgipsaoRbegqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbaiaocdffaqRb:q:W:cjbfhokalc;abfhialcjefaC0meaihlaxao9Rc;Fb0mbkkdnaiaC9pmbaici4hlinaxao9RcK6mwa8FaifhqdndndndndndnaQaico4fRbbalcoG4ciGarfPDbedibledibkaqpxbbbbbbbbbbbbbbbbpkbbxlkaqaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spkbbagaoclffa8JRb:q:W:cjbfhoxikaqaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spkbbagaocwffa8JRb:q:W:cjbfhoxdkaqaopbbbpkbbaoczfhoxekaqaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpkbbagaocdffa8JRb:q:W:cjbfhokalcdfhlaiczfgiaC6mbkkaohQaoTmoka8FaCfh8Fa8Ecefg8Ecl9hmbkdndndndnawTmbazaEcd4fRbbglciGPlbedwbkaCTmdaXaEfhlavaEfpbdbh8Kcbhoinalavcj;cbfaofpblbg8La8Aaofpblbg8MpmbzeHdOiAlCvXoQrLg8NaKaofpblbgyaYaofpblbg8PpmbzeHdOiAlCvXoQrLgIpmbezHdiOAlvCXorQLgacep9Taapxeeeeeeeeeeeeeeeeghp9op9Hp9rgaa8Kp9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8NaIpmwDKYqk8AExm35Ps8E8Fgacep9Taaahp9op9Hp9rgap9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8La8MpmwKDYq8AkEx3m5P8Es8Fg8Laya8PpmwKDYq8AkEx3m5P8Es8Fg8MpmbezHdiOAlvCXorQLgacep9Taaahp9op9Hp9rgap9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8La8MpmwDKYqk8AExm35Ps8E8Fgacep9Taaahp9op9Hp9rgap9Ughp9Abbbaladfglahaaaapmlvorlvorlvorlvorp9Ughp9AbbbaladfglahaaaapmwDqkwDqkwDqkwDqkp9Ughp9AbbbaladfglahaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9AbbbaladfhlaoczfgoaC6mbxikkaCTmeaXaEfhlavaEfpbdbh8Kcbhoinalavcj;cbfaofpblbg8La8Aaofpblbg8MpmbzeHdOiAlCvXoQrLg8NaKaofpblbgyaYaofpblbg8PpmbzeHdOiAlCvXoQrLgIpmbezHdiOAlvCXorQLgacep:neaapxebebebebebebebebghp9op:bep9rgaa8Kp:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8NaIpmwDKYqk8AExm35Ps8E8Fgacep:neaaahp9op:bep9rgap:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8La8MpmwKDYq8AkEx3m5P8Es8Fg8Laya8PpmwKDYq8AkEx3m5P8Es8Fg8MpmbezHdiOAlvCXorQLgacep:neaaahp9op:bep9rgap:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8La8MpmwDKYqk8AExm35Ps8E8Fgacep:neaaahp9op:bep9rgap:oeghp9Abbbaladfglahaaaapmlvorlvorlvorlvorp:oeghp9AbbbaladfglahaaaapmwDqkwDqkwDqkwDqkp:oeghp9AbbbaladfglahaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9AbbbaladfhlaoczfgoaC6mbxdkkaCTmbaXaEfhrcbhocbalcl4gl9Rc8FGhiavaEfpbdbhhinaravcj;cbfaofpblbg8Ka8Aaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaKaofpblbg8NaYaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLgaaip:Reaaalp:Tep9qgaahp9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ma8PpmwDKYqk8AExm35Ps8E8Fgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ka8LpmwDKYqk8AExm35Ps8E8Fgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9AbbbaradfhraoczfgoaC6mbkkaEclfgEad6mbkdnaXavcjdf9hmbaAad2goTmbaOavcjdfao;8qbbkdnammbavaXaAcufad2fad;8qbbkaAaHfhHc9:hoaQhPaQmbxlkkaeTmbaDalfhrcbhocuhlinaralaD9RglfaD6mdasaeao9Raoasfae6Eaofgoae6mbkaial9RhPkcbc99axaP9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaokwbz:bjjjbkpPesu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecje;8kbav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhDaicefgiarfhqdndnaeci9pmbaqhexekcmcsawceSEhkcbhxcbhmaqhecbhlcbhoindndnaiRbbgrc;Ve0mbavc;abfaoarcu7gPcl4fcsGcitfgwydlhsawydbhzdndnarcsGgwak9pmbavalaPfcsGcdtfydbaxawEhraxawTgHfhxxekdnaeaD9nmbc9:hoxokdndnawcsSmbcehHamawcetfcWfhrxekaecefhrae8SbbgwcFeGhPdndnawcu9mmbarhexekaecvfheaPcFbGhPcrhwdninar8SbbgHcFbGawtaPVhPaHcu9kmearcefhrawcrfgwc8J9hmbxdkkarcefhekcehHaPce4cbaPceG9R7amfhrkarhmkavc;abfaocitfgwarBdbawasBdlavalcdtfarBdbavc;abfaocefcsGcitfgwazBdbawarBdlaocdfhoaHalfhldnadcd9hmbabar87elabas87edabaz87ebabcofhbxdkabarBdwabasBdlabazBdbabcxfhbxekdnarcpe0mbavalaDarcsGfRbbgwcl4gP9RcsGcdtfydbaxcefgsaPEhravalaw9RcsGcdtfydbasaPTgzfgsawcsGgPEhwaPThPdndnadcd9hmbabaw87elabar87edabax87ebcohHxekabawBdwabarBdlabaxBdbcxhHkavalcdtfaxBdbavc;abfaocitfgOarBdbaOaxBdlavalcefglcsGcdtfarBdbavc;abfaocefcsGcitfgOawBdbaOarBdlavalazfglcsGcdtfawBdbavc;abfaocdfcsGcitfgraxBdbarawBdlaocifhoabaHfhbalaPfhlasaPfhxxekdnaeaD9nmbc9:hoxlkaxcbaeRbbgwEgHarc;:eSgrfhsawcsGhOdndnawcl4gAmbascefhzxekashzavalaA9RcsGcdtfydbhskdndnaOmbazcefhxxekazhxavalaw9RcsGcdtfydbhzkdndnarTmbaecefhrxekaecdfhrae8SbegPcFeGhwdnaPcu9kmbaecofhHawcFbGhwcrhedninar8SbbgPcFbGaetawVhwaPcu9kmearcefhraecrfgec8J9hmbkaHhrxekarcefhrkawce4cbawceG9R7amfgmhHkdndnaAcsSmbarhwxekarcefhwar8SbbgecFeGhPdnaecu9kmbarcvfhsaPcFbGhPcrhedninaw8SbbgrcFbGaetaPVhParcu9kmeawcefhwaecrfgec8J9hmbkashwxekawcefhwkaPce4cbaPceG9R7amfgmhskdndnaOcsSmbawhexekawcefheaw8SbbgrcFeGhPdnarcu9kmbawcvfhzaPcFbGhPcrhrdninae8SbbgwcFbGartaPVhPawcu9kmeaecefhearcrfgrc8J9hmbkazhexekaecefhekaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabaz87elabas87edabaH87ebcohrxekabazBdwabasBdlabaHBdbcxhrkavc;abfaocitfgwasBdbawaHBdlavalcdtfaHBdbavc;abfaocefcsGcitfgwazBdbawasBdlavalcefglcsGcdtfasBdbavc;abfaocdfcsGcitfgwaHBdbawazBdlavalaATaAcsSVfglcsGcdtfazBdbalaOTaOcsSVfhlaocifhoabarfhbkaocsGhoalcsGhlaicefgiaq6mbkkcbc99aeaDSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk;Toio97eue97aec98Ghedndnadcl9hmbaeTmecbhdinababpbbbgicKp:RecKp:Sep;6eglaicwp:RecKp:Sep;6ealp;Geaiczp:RecKp:Sep;6egvp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgwp9op9rp;Keglpxbb;:9cbb;:9cbb;:9cbb;:9calalp;Meaoaop;Meavaravawp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFbbbFbbbFbbbFbbbp9oaipxbbbFbbbFbbbFbbbFp9op9qalavp;Mearp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaoavp;Mearp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgDaDpbbbgipxbbbbbbFFbbbbbbFFgwp9oabpbbbgoaipmbediwDqkzHOAKY8AEgvczp:Reczp:Sep;6eglaoaipmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eavczp:Sep;6egvp;Gealp;Gep;Kep;Legipxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgqp9op9rp;Keglpxb;:FSb;:FSb;:FSb;:FSalalp;Meaiaip;Meavaravaqp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbp9oaiavp;Mearp;Keczp:Rep9qgialavp;Mearp;KepxFFbbFFbbFFbbFFbbp9oglpmwDKYqk8AExm35Ps8E8Fp9qpkbbabaoawp9oaialpmbezHdiOAlvCXorQLp9qpkbbabcafhbadclfgdae6mbkkk;2ileue97euo97dnaec98GgiTmbcbheinabcKfpx:ji:1S:ji:1S:ji:1S:ji:1SabpbbbglabczfgvpbbbgopmlvorxmPsCXQL358E8Fgrczp:Segwpxibbbibbbibbbibbbp9qp;6egDp;NegqaDaDp;MegDaDp;KealaopmbediwDqkzHOAKY8AEgDczp:Reczp:Sep;6eglalp;MeaDczp:Sep;6egoaop;Mearczp:Reczp:Sep;6egrarp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jep;Mepxbbn0bbn0bbn0bbn0gDp;KepxFFbbFFbbFFbbFFbbgkp9oaqaop;MeaDp;Keczp:Rep9qgoaqalp;MeaDp;Keakp9oaqarp;MeaDp;Keczp:Rep9qgDpmwDKYqk8AExm35Ps8E8Fglp5eawclp:RegqpEi:T:j83ibavalp5baqpEd:T:j83ibabcwfaoaDpmbezHdiOAlvCXorQLgDp5eaqpEe:T:j83ibabaDp5baqpEb:T:j83ibabcafhbaeclfgeai6mbkkkuee97dnadcd4ae2c98GgeTmbcbhdinababpbbbgicwp:Recwp:Sep;6eaicep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepkbbabczfhbadclfgdae6mbkkk:Sodw97euaec98Ghedndnadcl9hmbaeTmecbhdinabpxbbuJbbuJbbuJbbuJabpbbbgicKp:TeglaicYp:Tep9qgvcdp:Teavp9qgvclp:Teavp9qgop;6ep;Negvaicwp:RecKp:SegraipxFbbbFbbbFbbbFbbbgwp9ogDp:Uep;6ep;Mepxbbn0bbn0bbn0bbn0gqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9oavaDarp:Xeaiczp:RecKp:Segip:Uep;6ep;Meaqp;Keawp9op9qavaDaraip:Uep:Xep;6ep;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qavaoalcep:Rep9oalpxebbbebbbebbbebbbp9op9qp;6ep;Meaqp;KecKp:Rep9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgkpxbFu9hbFu9hbFu9hbFu9habpbbbglakpbbbgrpmlvorxmPsCXQL358E8Fgvczp:TegqavcHp:Tep9qgicdp:Teaip9qgiclp:Teaip9qgicwp:Teaip9qgop;6ep;NegialarpmbediwDqkzHOAKY8AEgDpxFFbbFFbbFFbbFFbbglp9ograDczp:Segwp:Ueavczp:Reczp:SegDp:Xep;6ep;Mepxbbn0bbn0bbn0bbn0gvp;Kealp9oaiarawaDp:Uep:Xep;6ep;Meavp;Keczp:Rep9qgwaiaoaqcep:Rep9oaqpxebbbebbbebbbebbbp9op9qp;6ep;Meavp;Keczp:ReaiaDarp:Uep;6ep;Meavp;Kealp9op9qgipmwDKYqk8AExm35Ps8E8FpkbbabawaipmbezHdiOAlvCXorQLpkbbabcafhbadclfgdae6mbkkk9teiucbcbydj:G:cjbgeabcifc98GfgbBdj:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkxebcj:Gdklz:zbb",t=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),n=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var s=WebAssembly.validate(t)?o(e):o(i),r,a=WebAssembly.instantiate(s,{}).then(function(g){r=g.instance,r.exports.__wasm_call_ctors()});function o(g){for(var v=new Uint8Array(g.length),M=0;M<g.length;++M){var _=g.charCodeAt(M);v[M]=_>96?_-97:_>64?_-39:_+4}for(var S=0,M=0;M<g.length;++M)v[S++]=v[M]<60?n[v[M]]:(v[M]-60)*64+v[++M];return v.buffer.slice(0,S)}function c(g,v,M,_,S,y,x){var w=g.exports.sbrk,I=_+3&-4,A=w(I*S),C=w(y.length),N=new Uint8Array(g.exports.memory.buffer);N.set(y,C);var L=v(A,_,S,C,y.length);if(L==0&&x&&x(A,I,S),M.set(N.subarray(A,A+_*S)),w(A-w(0)),L!=0)throw new Error("Malformed buffer data: "+L)}var l={NONE:"",OCTAHEDRAL:"meshopt_decodeFilterOct",QUATERNION:"meshopt_decodeFilterQuat",EXPONENTIAL:"meshopt_decodeFilterExp",COLOR:"meshopt_decodeFilterColor"},h={ATTRIBUTES:"meshopt_decodeVertexBuffer",TRIANGLES:"meshopt_decodeIndexBuffer",INDICES:"meshopt_decodeIndexSequence"},u=[],d=0;function f(g){var v={object:new Worker(g),pending:0,requests:{}};return v.object.onmessage=function(M){var _=M.data;v.pending-=_.count,v.requests[_.id][_.action](_.value),delete v.requests[_.id]},v}function p(g){for(var v="self.ready = WebAssembly.instantiate(new Uint8Array(["+new Uint8Array(s)+"]), {}).then(function(result) { result.instance.exports.__wasm_call_ctors(); return result.instance; });self.onmessage = "+m.name+";"+c.toString()+m.toString(),M=new Blob([v],{type:"text/javascript"}),_=URL.createObjectURL(M),S=u.length;S<g;++S)u[S]=f(_);for(var S=g;S<u.length;++S)u[S].object.postMessage({});u.length=g,URL.revokeObjectURL(_)}function b(g,v,M,_,S){for(var y=u[0],x=1;x<u.length;++x)u[x].pending<y.pending&&(y=u[x]);return new Promise(function(w,I){var A=new Uint8Array(M),C=++d;y.pending+=g,y.requests[C]={resolve:w,reject:I},y.object.postMessage({id:C,count:g,size:v,source:A,mode:_,filter:S},[A.buffer])})}function m(g){var v=g.data;self.ready.then(function(M){if(!v.id)return self.close();try{var _=new Uint8Array(v.count*v.size);c(M,M.exports[v.mode],_,v.count,v.size,v.source,M.exports[v.filter]),self.postMessage({id:v.id,count:v.count,action:"resolve",value:_},[_.buffer])}catch(S){self.postMessage({id:v.id,count:v.count,action:"reject",value:S})}})}return{ready:a,supported:!0,useWorkers:function(g){p(g)},decodeVertexBuffer:function(g,v,M,_,S){c(r,r.exports.meshopt_decodeVertexBuffer,g,v,M,_,r.exports[l[S]])},decodeIndexBuffer:function(g,v,M,_){c(r,r.exports.meshopt_decodeIndexBuffer,g,v,M,_)},decodeIndexSequence:function(g,v,M,_){c(r,r.exports.meshopt_decodeIndexSequence,g,v,M,_)},decodeGltfBuffer:function(g,v,M,_,S,y){c(r,r.exports[h[S]],g,v,M,_,r.exports[l[y]])},decodeGltfBufferAsync:function(g,v,M,_,S){return u.length>0?b(g,v,M,h[_],l[S]):a.then(function(){var y=new Uint8Array(g*v);return c(r,r.exports[h[_]],y,g,v,M,r.exports[l[S]]),y})}}})();var yw=/^[og]\s*(.+)?/,_w=/^mtllib /,Mw=/^usemtl /,Sw=/^usemap /,iu=/\s+/,$0=new R,hp=new R,Q0=new R,eb=new R,xi=new R,su=new Ae;function ww(){let i={objects:[],object:{},vertices:[],normals:[],colors:[],uvs:[],materials:{},materialLibraries:[],startObject:function(e,t){if(this.object&&this.object.fromDeclaration===!1){this.object.name=e,this.object.fromDeclaration=t!==!1;return}let n=this.object&&typeof this.object.currentMaterial=="function"?this.object.currentMaterial():void 0;if(this.object&&typeof this.object._finalize=="function"&&this.object._finalize(!0),this.object={name:e||"",fromDeclaration:t!==!1,geometry:{vertices:[],normals:[],colors:[],uvs:[],hasUVIndices:!1},materials:[],smooth:!0,startMaterial:function(s,r){let a=this._finalize(!1);a&&(a.inherited||a.groupCount<=0)&&this.materials.splice(a.index,1);let o={index:this.materials.length,name:s||"",mtllib:Array.isArray(r)&&r.length>0?r[r.length-1]:"",smooth:a!==void 0?a.smooth:this.smooth,groupStart:a!==void 0?a.groupEnd:0,groupEnd:-1,groupCount:-1,inherited:!1,clone:function(c){let l={index:typeof c=="number"?c:this.index,name:this.name,mtllib:this.mtllib,smooth:this.smooth,groupStart:0,groupEnd:-1,groupCount:-1,inherited:!1};return l.clone=this.clone.bind(l),l}};return this.materials.push(o),o},currentMaterial:function(){if(this.materials.length>0)return this.materials[this.materials.length-1]},_finalize:function(s){let r=this.currentMaterial();if(r&&r.groupEnd===-1&&(r.groupEnd=this.geometry.vertices.length/3,r.groupCount=r.groupEnd-r.groupStart,r.inherited=!1),s&&this.materials.length>1)for(let a=this.materials.length-1;a>=0;a--)this.materials[a].groupCount<=0&&this.materials.splice(a,1);return s&&this.materials.length===0&&this.materials.push({name:"",smooth:this.smooth}),r}},n&&n.name&&typeof n.clone=="function"){let s=n.clone(0);s.inherited=!0,this.object.materials.push(s)}this.objects.push(this.object)},finalize:function(){this.object&&typeof this.object._finalize=="function"&&this.object._finalize(!0)},parseVertexIndex:function(e,t){let n=parseInt(e,10);return(n>=0?n-1:n+t/3)*3},parseNormalIndex:function(e,t){let n=parseInt(e,10);return(n>=0?n-1:n+t/3)*3},parseUVIndex:function(e,t){let n=parseInt(e,10);return(n>=0?n-1:n+t/2)*2},addVertex:function(e,t,n){let s=this.vertices,r=this.object.geometry.vertices;r.push(s[e+0],s[e+1],s[e+2]),r.push(s[t+0],s[t+1],s[t+2]),r.push(s[n+0],s[n+1],s[n+2])},addVertexPoint:function(e){let t=this.vertices;this.object.geometry.vertices.push(t[e+0],t[e+1],t[e+2])},addVertexLine:function(e){let t=this.vertices;this.object.geometry.vertices.push(t[e+0],t[e+1],t[e+2])},addNormal:function(e,t,n){let s=this.normals,r=this.object.geometry.normals;r.push(s[e+0],s[e+1],s[e+2]),r.push(s[t+0],s[t+1],s[t+2]),r.push(s[n+0],s[n+1],s[n+2])},addFaceNormal:function(e,t,n){let s=this.vertices,r=this.object.geometry.normals;$0.fromArray(s,e),hp.fromArray(s,t),Q0.fromArray(s,n),xi.subVectors(Q0,hp),eb.subVectors($0,hp),xi.cross(eb),xi.normalize(),r.push(xi.x,xi.y,xi.z),r.push(xi.x,xi.y,xi.z),r.push(xi.x,xi.y,xi.z)},addColor:function(e,t,n){let s=this.colors,r=this.object.geometry.colors;s[e]!==void 0&&r.push(s[e+0],s[e+1],s[e+2]),s[t]!==void 0&&r.push(s[t+0],s[t+1],s[t+2]),s[n]!==void 0&&r.push(s[n+0],s[n+1],s[n+2])},addUV:function(e,t,n){let s=this.uvs,r=this.object.geometry.uvs;r.push(s[e+0],s[e+1]),r.push(s[t+0],s[t+1]),r.push(s[n+0],s[n+1])},addDefaultUV:function(){let e=this.object.geometry.uvs;e.push(0,0),e.push(0,0),e.push(0,0)},addUVLine:function(e){let t=this.uvs;this.object.geometry.uvs.push(t[e+0],t[e+1])},addFace:function(e,t,n,s,r,a,o,c,l){let h=this.vertices.length,u=this.parseVertexIndex(e,h),d=this.parseVertexIndex(t,h),f=this.parseVertexIndex(n,h);if(this.addVertex(u,d,f),this.addColor(u,d,f),o!==void 0&&o!==""){let p=this.normals.length;u=this.parseNormalIndex(o,p),d=this.parseNormalIndex(c,p),f=this.parseNormalIndex(l,p),this.addNormal(u,d,f)}else this.addFaceNormal(u,d,f);if(s!==void 0&&s!==""){let p=this.uvs.length;u=this.parseUVIndex(s,p),d=this.parseUVIndex(r,p),f=this.parseUVIndex(a,p),this.addUV(u,d,f),this.object.geometry.hasUVIndices=!0}else this.addDefaultUV()},addPointGeometry:function(e){this.object.geometry.type="Points";let t=this.vertices.length;for(let n=0,s=e.length;n<s;n++){let r=this.parseVertexIndex(e[n],t);this.addVertexPoint(r),this.addColor(r)}},addLineGeometry:function(e,t){this.object.geometry.type="Line";let n=this.vertices.length,s=this.uvs.length;for(let r=0,a=e.length-1;r<a;r++)this.addVertexLine(this.parseVertexIndex(e[r],n)),this.addVertexLine(this.parseVertexIndex(e[r+1],n));for(let r=0,a=t.length-1;r<a;r++)this.addUVLine(this.parseUVIndex(t[r],s)),this.addUVLine(this.parseUVIndex(t[r+1],s))}};return i.startObject("",!1),i}var ru=class extends an{constructor(e){super(e),this.materials=null}load(e,t,n,s){let r=this,a=new qn(this.manager);a.setPriority(this.priority),a.setCache(this.cache),a.setPath(this.path),a.setRequestHeader(this.requestHeader),a.setWithCredentials(this.withCredentials),a.load(e,function(o){try{t(r.parse(o))}catch(c){s?s(c):console.error(c),r.manager.itemError(e)}},n,s)}setMaterials(e){return this.materials=e,this}parse(e){let t=new ww;e.indexOf(`\r
`)!==-1&&(e=e.replace(/\r\n/g,`
`)),e.indexOf(`\\
`)!==-1&&(e=e.replace(/\\\n/g,""));let n=e.split(`
`),s=[];for(let o=0,c=n.length;o<c;o++){let l=n[o].trimStart();if(l.length===0)continue;let h=l.charAt(0);if(h!=="#")if(h==="v"){let u=l.split(iu);switch(u[0]){case"v":t.vertices.push(parseFloat(u[1]),parseFloat(u[2]),parseFloat(u[3])),u.length>=7?(su.setRGB(parseFloat(u[4]),parseFloat(u[5]),parseFloat(u[6]),rt),t.colors.push(su.r,su.g,su.b)):t.colors.push(void 0,void 0,void 0);break;case"vn":t.normals.push(parseFloat(u[1]),parseFloat(u[2]),parseFloat(u[3]));break;case"vt":t.uvs.push(parseFloat(u[1]),parseFloat(u[2]));break}}else if(h==="f"){let d=l.slice(1).trim().split(iu),f=[];for(let b=0,m=d.length;b<m;b++){let g=d[b];if(g.length>0){let v=g.split("/");f.push(v)}}let p=f[0];for(let b=1,m=f.length-1;b<m;b++){let g=f[b],v=f[b+1];t.addFace(p[0],g[0],v[0],p[1],g[1],v[1],p[2],g[2],v[2])}}else if(h==="l"){let u=l.substring(1).trim().split(iu),d=[],f=[];if(l.indexOf("/")===-1)d=u;else for(let p=0,b=u.length;p<b;p++){let m=u[p].split("/");m[0]!==""&&d.push(m[0]),m[1]!==""&&f.push(m[1])}t.addLineGeometry(d,f)}else if(h==="p"){let d=l.slice(1).trim().split(iu);t.addPointGeometry(d)}else if((s=yw.exec(l))!==null){let u=(" "+s[0].slice(1).trim()).slice(1);t.startObject(u)}else if(Mw.test(l))t.object.startMaterial(l.substring(7).trim(),t.materialLibraries);else if(_w.test(l))t.materialLibraries.push(l.substring(7).trim());else if(Sw.test(l))console.warn('THREE.OBJLoader: Rendering identifier "usemap" not supported. Textures must be defined in MTL files.');else if(h==="s"){if(s=l.split(" "),s.length>1){let d=s[1].trim().toLowerCase();t.object.smooth=d!=="0"&&d!=="off"}else t.object.smooth=!0;let u=t.object.currentMaterial();u&&(u.smooth=t.object.smooth)}else{if(l==="\0")continue;console.warn('THREE.OBJLoader: Unexpected line: "'+l+'"')}}t.finalize();let r=new lt;if(r.materialLibraries=[].concat(t.materialLibraries),!(t.objects.length===1&&t.objects[0].geometry.vertices.length===0)===!0)for(let o=0,c=t.objects.length;o<c;o++){let l=t.objects[o],h=l.geometry,u=l.materials,d=h.type==="Line",f=h.type==="Points",p=!1;if(h.vertices.length===0)continue;let b=new pt;b.setAttribute("position",new Ue(h.vertices,3)),h.normals.length>0&&b.setAttribute("normal",new Ue(h.normals,3)),h.colors.length>0&&(p=!0,b.setAttribute("color",new Ue(h.colors,3))),h.hasUVIndices===!0&&b.setAttribute("uv",new Ue(h.uvs,2));let m=[];for(let v=0,M=u.length;v<M;v++){let _=u[v],S=_.name+"_"+_.smooth+"_"+p,y=t.materials[S];if(this.materials!==null){if(y=this.materials.create(_.name),d&&y&&!(y instanceof di)){let x=new di;pn.prototype.copy.call(x,y),x.color.copy(y.color),y=x}else if(f&&y&&!(y instanceof Ai)){let x=new Ai({size:10,sizeAttenuation:!1});pn.prototype.copy.call(x,y),x.color.copy(y.color),x.map=y.map,y=x}}y===void 0&&(d?y=new di:f?y=new Ai({size:1,sizeAttenuation:!1}):y=new ji,y.name=_.name,y.flatShading=!_.smooth,y.vertexColors=p,t.materials[S]=y),m.push(y)}let g;if(m.length>1){for(let v=0,M=u.length;v<M;v++){let _=u[v];b.addGroup(_.groupStart,_.groupCount,v)}d?g=new Xs(b,m):f?g=new ys(b,m):g=new ot(b,m)}else d?g=new Xs(b,m[0]):f?g=new ys(b,m[0]):g=new ot(b,m[0]);g.name=l.name,r.add(g)}else if(t.vertices.length>0){let o=new Ai({size:1,sizeAttenuation:!1}),c=new pt;c.setAttribute("position",new Ue(t.vertices,3)),t.colors.length>0&&t.colors[0]!==void 0&&(c.setAttribute("color",new Ue(t.colors,3)),o.vertexColors=!0);let l=new ys(c,o);r.add(l)}return r}};var vi=Uint8Array,Ka=Uint16Array,Ew=Int32Array,tb=new vi([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),nb=new vi([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),Tw=new vi([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),ib=function(i,e){for(var t=new Ka(31),n=0;n<31;++n)t[n]=e+=1<<i[n-1];for(var s=new Ew(t[30]),n=1;n<30;++n)for(var r=t[n];r<t[n+1];++r)s[r]=r-t[n]<<5|n;return{b:t,r:s}},sb=ib(tb,2),rb=sb.b,Aw=sb.r;rb[28]=258,Aw[258]=28;var ab=ib(nb,0),Rw=ab.b,H2=ab.r,fp=new Ka(32768);for(Tt=0;Tt<32768;++Tt)Ns=(Tt&43690)>>1|(Tt&21845)<<1,Ns=(Ns&52428)>>2|(Ns&13107)<<2,Ns=(Ns&61680)>>4|(Ns&3855)<<4,fp[Tt]=((Ns&65280)>>8|(Ns&255)<<8)>>1;var Ns,Tt,Tc=(function(i,e,t){for(var n=i.length,s=0,r=new Ka(e);s<n;++s)i[s]&&++r[i[s]-1];var a=new Ka(e);for(s=1;s<e;++s)a[s]=a[s-1]+r[s-1]<<1;var o;if(t){o=new Ka(1<<e);var c=15-e;for(s=0;s<n;++s)if(i[s])for(var l=s<<4|i[s],h=e-i[s],u=a[i[s]-1]++<<h,d=u|(1<<h)-1;u<=d;++u)o[fp[u]>>c]=l}else for(o=new Ka(n),s=0;s<n;++s)i[s]&&(o[s]=fp[a[i[s]-1]++]>>15-i[s]);return o}),Ac=new vi(288);for(Tt=0;Tt<144;++Tt)Ac[Tt]=8;var Tt;for(Tt=144;Tt<256;++Tt)Ac[Tt]=9;var Tt;for(Tt=256;Tt<280;++Tt)Ac[Tt]=7;var Tt;for(Tt=280;Tt<288;++Tt)Ac[Tt]=8;var Tt,ob=new vi(32);for(Tt=0;Tt<32;++Tt)ob[Tt]=5;var Tt;var Cw=Tc(Ac,9,1);var Pw=Tc(ob,5,1),up=function(i){for(var e=i[0],t=1;t<i.length;++t)i[t]>e&&(e=i[t]);return e},Di=function(i,e,t){var n=e/8|0;return(i[n]|i[n+1]<<8)>>(e&7)&t},dp=function(i,e){var t=e/8|0;return(i[t]|i[t+1]<<8|i[t+2]<<16)>>(e&7)},Iw=function(i){return(i+7)/8|0},Lw=function(i,e,t){return(e==null||e<0)&&(e=0),(t==null||t>i.length)&&(t=i.length),new vi(i.subarray(e,t))};var Dw=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","invalid extra field","date not in range 1980-2099","filename too long","stream finishing","invalid zip data","comment too long"],Ni=function(i,e,t){var n=new Error(e||Dw[i]);if(n.code=i,Error.captureStackTrace&&Error.captureStackTrace(n,Ni),!t)throw n;return n},Nw=function(i,e,t,n){var s=i.length,r=n?n.length:0,a=s*8,o=!t,c=e.i,l=o||c!=2,h=e.f||0,u=e.p||0,d=e.b||0,f=e.l,p=e.d,b=e.m,m=e.n;if(!s||h&&!f)return o?new vi(0):t.subarray(0,e.b||0);o&&(t=new vi(s*3));var g=function(ie){var Ne=t.length;if(ie>Ne){var me=new vi(Math.max(Ne*2,ie));me.set(t),t=me}};do{if(!f){h=Di(i,u,1);var v=Di(i,u+1,3);if(u+=3,v)if(v==1)f=Cw,p=Pw,b=9,m=5;else if(v==2){var y=Di(i,u,31)+257,x=Di(i,u+10,15)+4,w=y+Di(i,u+5,31)+1;u+=14;for(var I=new vi(w),A=new vi(19),C=0;C<x;++C)A[Tw[C]]=Di(i,u+C*3,7);u+=x*3;for(var N=up(A),L=(1<<N)-1,z=Tc(A,N,1),C=0;C<w;){var G=z[Di(i,u,L)];u+=G&15;var M=G>>4;if(M<16)I[C++]=M;else{var O=0,k=0;for(M==16?(k=3+Di(i,u,3),u+=2,O=I[C-1]):M==17?(k=3+Di(i,u,7),u+=3):M==18&&(k=11+Di(i,u,127),u+=7);k--;)I[C++]=O}}var K=I.subarray(0,y),V=I.subarray(y);b=up(K),m=up(V),f=Tc(K,b,1),p=Tc(V,m,1)}else Ni(1);else{var M=Iw(u)+4,_=i[M-4]|i[M-3]<<8,S=M+_;if(S>s){c&&Ni(0);break}l&&g(d+_),t.set(i.subarray(M,Math.min(S,M+t.length-d)),d),e.b=d+=_,e.p=u=S*8,e.f=h;continue}if(u>a){c&&Ni(0);break}}l&&g(d+131072);for(var $=(1<<b)-1,fe=(1<<m)-1,ge=u;;ge=u){var O=f[dp(i,u)&$],Le=O>>4;if(u+=O&15,u>a){c&&Ni(0);break}if(O||Ni(2),Le<256)t[d++]=Le;else if(Le==256){ge=u,f=null;break}else{var J=Le-254;if(Le>264){var C=Le-257,de=tb[C];J=Di(i,u,(1<<de)-1)+rb[C],u+=de}var H=p[dp(i,u)&fe],se=H>>4;H||Ni(3),u+=H&15;var V=Rw[se];if(se>3){var de=nb[se];V+=dp(i,u)&(1<<de)-1,u+=de}if(u>a){c&&Ni(0);break}l&&g(d+131072);var te=d+J;if(d<V){var oe=r-V,We=Math.min(V,te);for(oe+d<0&&Ni(3);d<We;++d)t[d]=n[oe+d]}for(;d<te;++d)t[d]=t[d-V]}}e.l=f,e.p=ge,e.b=d,e.f=h,f&&(h=1,e.m=b,e.d=p,e.n=m)}while(!h&&(l||d<t.length));return d!=t.length&&o?Lw(t,0,d):t.subarray(0,d)};var Fw=new vi(0);var Uw=function(i,e){return((i[0]&15)!=8||i[0]>>4>7||(i[0]<<8|i[1])%31)&&Ni(6,"invalid zlib data"),(i[1]>>5&1)==+!e&&Ni(6,"invalid zlib data: "+(i[1]&32?"need":"unexpected")+" dictionary"),(i[1]>>3&4)+2};function cb(i,e){return Nw(i.subarray(Uw(i,e&&e.dictionary),-4),{i:2},e&&e.out,e&&e.dictionary)}var Ow=typeof TextDecoder<"u"&&new TextDecoder,Bw=0;try{Ow.decode(Fw,{stream:!0}),Bw=1}catch{}function lb(i,e,t){let n=t.length-i-1;if(e>=t[n])return n-1;if(e<=t[i])return i;let s=i,r=n,a=Math.floor((s+r)/2);for(;e<t[a]||e>=t[a+1];)e<t[a]?r=a:s=a,a=Math.floor((s+r)/2);return a}function kw(i,e,t,n){let s=[],r=[],a=[];s[0]=1;for(let o=1;o<=t;++o){r[o]=e-n[i+1-o],a[o]=n[i+o]-e;let c=0;for(let l=0;l<o;++l){let h=a[l+1],u=r[o-l],d=s[l]/(h+u);s[l]=c+h*d,c=u*d}s[o]=c}return s}function hb(i,e,t,n){let s=lb(i,n,e),r=kw(s,n,i,e),a=new it(0,0,0,0);for(let o=0;o<=i;++o){let c=t[s-i+o],l=r[o],h=c.w*l;a.x+=c.x*h,a.y+=c.y*h,a.z+=c.z*h,a.w+=c.w*l}return a}function zw(i,e,t,n,s){let r=[];for(let u=0;u<=t;++u)r[u]=0;let a=[];for(let u=0;u<=n;++u)a[u]=r.slice(0);let o=[];for(let u=0;u<=t;++u)o[u]=r.slice(0);o[0][0]=1;let c=r.slice(0),l=r.slice(0);for(let u=1;u<=t;++u){c[u]=e-s[i+1-u],l[u]=s[i+u]-e;let d=0;for(let f=0;f<u;++f){let p=l[f+1],b=c[u-f];o[u][f]=p+b;let m=o[f][u-1]/o[u][f];o[f][u]=d+p*m,d=b*m}o[u][u]=d}for(let u=0;u<=t;++u)a[0][u]=o[u][t];for(let u=0;u<=t;++u){let d=0,f=1,p=[];for(let b=0;b<=t;++b)p[b]=r.slice(0);p[0][0]=1;for(let b=1;b<=n;++b){let m=0,g=u-b,v=t-b;u>=b&&(p[f][0]=p[d][0]/o[v+1][g],m=p[f][0]*o[g][v]);let M=g>=-1?1:-g,_=u-1<=v?b-1:t-u;for(let y=M;y<=_;++y)p[f][y]=(p[d][y]-p[d][y-1])/o[v+1][g+y],m+=p[f][y]*o[g+y][v];u<=v&&(p[f][b]=-p[d][b-1]/o[v+1][u],m+=p[f][b]*o[u][v]),a[b][u]=m;let S=d;d=f,f=S}}let h=t;for(let u=1;u<=n;++u){for(let d=0;d<=t;++d)a[u][d]*=h;h*=t-u}return a}function Gw(i,e,t,n,s){let r=s<i?s:i,a=[],o=lb(i,n,e),c=zw(o,n,i,r,e),l=[];for(let h=0;h<t.length;++h){let u=t[h].clone(),d=u.w;u.x*=d,u.y*=d,u.z*=d,l[h]=u}for(let h=0;h<=r;++h){let u=l[o-i].clone().multiplyScalar(c[h][0]);for(let d=1;d<=i;++d)u.add(l[o-i+d].clone().multiplyScalar(c[h][d]));a[h]=u}for(let h=r+1;h<=s;++h)a[h]=new it(0,0,0,0);return a}function Hw(i,e){let t=1;for(let s=2;s<=i;++s)t*=s;let n=1;for(let s=2;s<=e;++s)n*=s;for(let s=2;s<=i-e;++s)n*=s;return t/n}function Vw(i){let e=i.length,t=[],n=[];for(let r=0;r<e;++r){let a=i[r];t[r]=new R(a.x,a.y,a.z),n[r]=a.w}let s=[];for(let r=0;r<e;++r){let a=t[r].clone();for(let o=1;o<=r;++o)a.sub(s[r-o].clone().multiplyScalar(Hw(r,o)*n[o]));s[r]=a.divideScalar(n[0])}return s}function ub(i,e,t,n,s){let r=Gw(i,e,t,n,s);return Vw(r)}var au=class extends jn{constructor(e,t,n,s,r){super();let a=t?t.length-1:0,o=n?n.length:0;this.degree=e,this.knots=t,this.controlPoints=[],this.startKnot=s||0,this.endKnot=r||a;for(let c=0;c<o;++c){let l=n[c];this.controlPoints[c]=new it(l.x,l.y,l.z,l.w)}}getPoint(e,t=new R){let n=t,s=this.knots[this.startKnot]+e*(this.knots[this.endKnot]-this.knots[this.startKnot]),r=hb(this.degree,this.knots,this.controlPoints,s);return r.w!==1&&r.divideScalar(r.w),n.set(r.x,r.y,r.z)}getTangent(e,t=new R){let n=t,s=this.knots[0]+e*(this.knots[this.knots.length-1]-this.knots[0]),r=ub(this.degree,this.knots,this.controlPoints,s,1);return n.copy(r[1]).normalize(),n}copy(e){return super.copy(e),this.degree=e.degree,this.knots=[...e.knots],this.controlPoints=e.controlPoints.map(t=>t.clone()),this.startKnot=e.startKnot,this.endKnot=e.endKnot,this}toJSON(){let e=super.toJSON();return e.degree=this.degree,e.knots=[...this.knots],e.controlPoints=this.controlPoints.map(t=>t.toArray()),e.startKnot=this.startKnot,e.endKnot=this.endKnot,e}fromJSON(e){return super.fromJSON(e),this.degree=e.degree,this.knots=[...e.knots],this.controlPoints=e.controlPoints.map(t=>new it(t[0],t[1],t[2],t[3])),this.startKnot=e.startKnot,this.endKnot=e.endKnot,this}};var ht,$t,xn,cu=class extends an{constructor(e){super(e),this.trimAnimationClips=!1}load(e,t,n,s){let r=this,a=r.path===""?Xn.extractUrlBase(e):r.path,o=new qn(this.manager);o.setPriority(this.priority),o.setCache(this.cache),o.setPath(r.path),o.setResponseType("arraybuffer"),o.setRequestHeader(r.requestHeader),o.setWithCredentials(r.withCredentials),o.load(e,function(c){try{t(r.parse(c,a))}catch(l){s?s(l):console.error(l),r.manager.itemError(e)}},n,s)}parse(e,t){if(jw(e))ht=new _p().parse(e);else{let s=pb(e);if(!qw(s))throw new Error("THREE.FBXLoader: Unknown format.");if(db(s)<7e3)throw new Error("THREE.FBXLoader: FBX version not supported, FileVersion: "+db(s));ht=new yp().parse(s)}let n=new As(this.manager).setPath(this.resourcePath||t).setCrossOrigin(this.crossOrigin);return n.setPriority(this.priority),n.setCache(this.cache),new bp(n,this.manager,this.trimAnimationClips).parse(ht)}},bp=class{constructor(e,t,n){this.textureLoader=e,this.manager=t,this.trimAnimationClips=n}parse(){$t=this.parseConnections();let e=this.parseImages(),t=this.parseTextures(e),n=this.parseMaterials(t),s=this.parseDeformers(),r=new xp().parse(s);return this.parseScene(s,r,n),xn}parseConnections(){let e=new Map;return"Connections"in ht&&ht.Connections.connections.forEach(function(n){let s=n[0],r=n[1],a=n[2];e.has(s)||e.set(s,{parents:[],children:[]});let o={ID:r,relationship:a};e.get(s).parents.push(o),e.has(r)||e.set(r,{parents:[],children:[]});let c={ID:s,relationship:a};e.get(r).children.push(c)}),e}parseImages(){let e={},t=new Map;if("Video"in ht.Objects){let n=ht.Objects.Video;for(let s in n){let r=n[s],a=parseInt(s);if(e[a]=r.RelativeFilename||r.Filename,"Content"in r){let o=r.Content instanceof ArrayBuffer&&r.Content.byteLength>0,c=typeof r.Content=="string"&&r.Content!=="";if(o||c){let l=this.parseImage(n[s]);t.set(r.RelativeFilename||r.Filename,l)}}}}for(let n in e){let s=e[n];t.has(s)?e[n]=t.get(s):e[n]=e[n].split("\\").pop()}return e}parseImage(e){let t=e.Content,n=e.RelativeFilename||e.Filename,s=n.slice(n.lastIndexOf(".")+1).toLowerCase(),r;switch(s){case"bmp":r="image/bmp";break;case"jpg":case"jpeg":r="image/jpeg";break;case"png":r="image/png";break;case"tif":r="image/tiff";break;case"tga":this.manager.getHandler(".tga")===null&&console.warn("FBXLoader: TGA loader not found, skipping ",n),r="image/tga";break;case"webp":r="image/webp";break;default:console.warn('FBXLoader: Image type "'+s+'" is not supported.');return}if(typeof t=="string")return"data:"+r+";base64,"+t;{let a=new Uint8Array(t);return URL.createObjectURL(new Blob([a],{type:r}))}}parseTextures(e){let t=new Map;if("Texture"in ht.Objects){let n=ht.Objects.Texture;for(let s in n){let r=this.parseTexture(n[s],e);t.set(parseInt(s),r)}}return t}parseTexture(e,t){let n=this.loadTexture(e,t);n.ID=e.id,n.name=e.attrName;let s=e.WrapModeU,r=e.WrapModeV,a=s!==void 0?s.value:0,o=r!==void 0?r.value:0;if(n.wrapS=a===0?ai:Vn,n.wrapT=o===0?ai:Vn,"Scaling"in e){let c=e.Scaling.value;n.repeat.x=c[0],n.repeat.y=c[1]}if("Translation"in e){let c=e.Translation.value;n.offset.x=c[0],n.offset.y=c[1]}return n}loadTexture(e,t){let n=e.FileName.split(".").pop().toLowerCase(),s=this.manager.getHandler(`.${n}`);s===null&&(s=this.textureLoader);let r=s.path;r||s.setPath(this.textureLoader.path);let a=$t.get(e.id).children,o;if(a!==void 0&&a.length>0&&t[a[0].ID]!==void 0&&(o=t[a[0].ID],(o.indexOf("blob:")===0||o.indexOf("data:")===0)&&s.setPath(void 0)),o===void 0)return console.warn("FBXLoader: Undefined filename, creating placeholder texture."),new Zt;let c=s.load(o);return s.setPath(r),c}parseMaterials(e){let t=new Map;if("Material"in ht.Objects){let n=ht.Objects.Material;for(let s in n){let r=this.parseMaterial(n[s],e);r!==null&&t.set(parseInt(s),r)}}return t}parseMaterial(e,t){let n=e.id,s=e.attrName,r=e.ShadingModel;if(typeof r=="object"&&(r=r.value),!$t.has(n))return null;let a=this.parseParameters(e,t,n),o;switch(r.toLowerCase()){case"phong":o=new ji;break;case"lambert":o=new Ar;break;default:console.warn('THREE.FBXLoader: unknown material type "%s". Defaulting to MeshPhongMaterial.',r),o=new ji;break}return o.setValues(a),o.name=s,o}parseParameters(e,t,n){let s={};e.BumpFactor&&(s.bumpScale=e.BumpFactor.value),e.Diffuse?s.color=Ye.colorSpaceToWorking(new Ae().fromArray(e.Diffuse.value),rt):e.DiffuseColor&&(e.DiffuseColor.type==="Color"||e.DiffuseColor.type==="ColorRGB")&&(s.color=Ye.colorSpaceToWorking(new Ae().fromArray(e.DiffuseColor.value),rt)),e.DisplacementFactor&&(s.displacementScale=e.DisplacementFactor.value),e.Emissive?s.emissive=Ye.colorSpaceToWorking(new Ae().fromArray(e.Emissive.value),rt):e.EmissiveColor&&(e.EmissiveColor.type==="Color"||e.EmissiveColor.type==="ColorRGB")&&(s.emissive=Ye.colorSpaceToWorking(new Ae().fromArray(e.EmissiveColor.value),rt)),e.EmissiveFactor&&(s.emissiveIntensity=parseFloat(e.EmissiveFactor.value)),s.opacity=1-(e.TransparencyFactor?parseFloat(e.TransparencyFactor.value):0),(s.opacity===1||s.opacity===0)&&(s.opacity=e.Opacity?parseFloat(e.Opacity.value):null,s.opacity===null&&(s.opacity=1)),s.opacity<1&&(s.transparent=!0),e.ReflectionFactor&&(s.reflectivity=e.ReflectionFactor.value),e.Shininess&&(s.shininess=e.Shininess.value),e.Specular?s.specular=Ye.colorSpaceToWorking(new Ae().fromArray(e.Specular.value),rt):e.SpecularColor&&e.SpecularColor.type==="Color"&&(s.specular=Ye.colorSpaceToWorking(new Ae().fromArray(e.SpecularColor.value),rt));let r=this;return $t.get(n).children.forEach(function(a){let o=a.relationship;switch(o){case"Bump":s.bumpMap=r.getTexture(t,a.ID);break;case"Maya|TEX_ao_map":s.aoMap=r.getTexture(t,a.ID);break;case"DiffuseColor":case"Maya|TEX_color_map":s.map=r.getTexture(t,a.ID),s.map!==void 0&&(s.map.colorSpace=rt);break;case"DisplacementColor":s.displacementMap=r.getTexture(t,a.ID);break;case"EmissiveColor":s.emissiveMap=r.getTexture(t,a.ID),s.emissiveMap!==void 0&&(s.emissiveMap.colorSpace=rt);break;case"NormalMap":case"Maya|TEX_normal_map":s.normalMap=r.getTexture(t,a.ID);break;case"ReflectionColor":s.envMap=r.getTexture(t,a.ID),s.envMap!==void 0&&(s.envMap.mapping=Nr,s.envMap.colorSpace=rt);break;case"SpecularColor":s.specularMap=r.getTexture(t,a.ID),s.specularMap!==void 0&&(s.specularMap.colorSpace=rt);break;case"TransparentColor":case"TransparencyFactor":s.alphaMap=r.getTexture(t,a.ID),s.transparent=!0;break;case"AmbientColor":case"ShininessExponent":case"SpecularFactor":case"VectorDisplacementColor":default:console.warn("THREE.FBXLoader: %s map is not supported in three.js, skipping texture.",o);break}}),s}getTexture(e,t){return"LayeredTexture"in ht.Objects&&t in ht.Objects.LayeredTexture&&(console.warn("THREE.FBXLoader: layered textures are not supported in three.js. Discarding all but first layer."),t=$t.get(t).children[0].ID),e.get(t)}parseDeformers(){let e={},t={};if("Deformer"in ht.Objects){let n=ht.Objects.Deformer;for(let s in n){let r=n[s],a=$t.get(parseInt(s));if(r.attrType==="Skin"){let o=this.parseSkeleton(a,n);o.ID=s,a.parents.length>1&&console.warn("THREE.FBXLoader: skeleton attached to more than one geometry is not supported."),o.geometryID=a.parents[0].ID,e[s]=o}else if(r.attrType==="BlendShape"){let o={id:s};o.rawTargets=this.parseMorphTargets(a,n),o.id=s,a.parents.length>1&&console.warn("THREE.FBXLoader: morph target attached to more than one geometry is not supported."),t[s]=o}}}return{skeletons:e,morphTargets:t}}parseSkeleton(e,t){let n=[];return e.children.forEach(function(s){let r=t[s.ID];if(r.attrType!=="Cluster")return;let a={ID:s.ID,indices:[],weights:[],transformLink:new Ie().fromArray(r.TransformLink.a)};"Indexes"in r&&(a.indices=r.Indexes.a,a.weights=r.Weights.a),n.push(a)}),{rawBones:n,bones:[]}}parseMorphTargets(e,t){let n=[];for(let s=0;s<e.children.length;s++){let r=e.children[s],a=t[r.ID],o={name:a.attrName,initialWeight:a.DeformPercent,id:a.id,fullWeights:a.FullWeights.a};if(a.attrType!=="BlendShapeChannel")return;o.geoID=$t.get(parseInt(r.ID)).children.filter(function(c){return c.relationship===void 0})[0].ID,n.push(o)}return n}parseScene(e,t,n){xn=new lt;let s=this.parseModels(e.skeletons,t,n),r=ht.Objects.Model,a=this;s.forEach(function(u){let d=r[u.ID];a.setLookAtProperties(u,d),$t.get(u.ID).parents.forEach(function(p){let b=s.get(p.ID);b!==void 0&&b.add(u)}),u.parent===null&&xn.add(u)}),this.addGlobalSceneSettings(),xn.traverse(function(u){if(u.userData.transformData){u.parent&&(u.userData.transformData.parentMatrix=u.parent.matrix,u.userData.transformData.parentMatrixWorld=u.parent.matrixWorld);let d=fb(u.userData.transformData);u.applyMatrix4(d),u.updateWorldMatrix()}});let o=this.parsePoseNodes(),c=new Set;for(let u in e.skeletons)e.skeletons[u].rawBones.forEach(function(d,f){let p=e.skeletons[u].bones[f];p&&c.add(p.ID)});let l=new Ie;xn.traverse(function(u){if(u.isBone&&u.ID!==void 0&&!c.has(u.ID)){let d=o[u.ID];d!==void 0&&(u.parent?(l.copy(u.parent.matrixWorld).invert(),l.multiply(d)):l.copy(d),l.decompose(u.position,u.quaternion,u.scale),u.updateMatrix(),u.matrixWorld.copy(d))}}),this.bindSkeleton(e.skeletons,t,s);let h=new vp(this.trimAnimationClips).parse();xn.children.length===1&&xn.children[0].isGroup&&(xn.children[0].animations=h,Object.assign(xn.children[0].userData,xn.userData),xn=xn.children[0]),xn.animations=h,"GlobalSettings"in ht&&"UpAxis"in ht.GlobalSettings&&ht.GlobalSettings.UpAxis.value===2&&(console.warn("THREE.FBXLoader: You are loading an asset with a Z-UP coordinate system. The loader just rotates the asset to transform it into Y-UP. The vertex data are not converted."),xn.rotation.set(-Math.PI/2,0,0))}parseModels(e,t,n){let s=new Map,r=ht.Objects.Model;for(let a in r){let o=parseInt(a),c=r[a],l=$t.get(o),h=this.buildSkeleton(l,e,o,c.attrName);if(!h){switch(c.attrType){case"Camera":h=this.createCamera(l);break;case"Light":h=this.createLight(l);break;case"Mesh":h=this.createMesh(l,t,n);break;case"NurbsCurve":h=this.createCurve(l,t);break;case"LimbNode":case"Root":h=new bs;break;case"Null":default:h=new lt;break}h.name=c.attrName?Mt.sanitizeNodeName(c.attrName):"",h.userData.originalName=c.attrName,h.ID=o}this.getTransformData(h,c),s.set(o,h)}return s}buildSkeleton(e,t,n,s){let r=null;return e.parents.forEach(function(a){for(let o in t){let c=t[o];c.rawBones.forEach(function(l,h){if(l.ID===a.ID){let u=r;r=new bs,r.matrixWorld.copy(l.transformLink),r.name=s?Mt.sanitizeNodeName(s):"",r.userData.originalName=s,r.ID=n,c.bones[h]=r,u!==null&&r.add(u)}})}}),r}createCamera(e){let t,n;if(e.children.forEach(function(s){let r=ht.Objects.NodeAttribute[s.ID];r!==void 0&&(n=r)}),n===void 0)t=new Ct;else{let s=0;n.CameraProjectionType!==void 0&&n.CameraProjectionType.value===1&&(s=1);let r=1;n.NearPlane!==void 0&&(r=n.NearPlane.value/1e3);let a=1e3;n.FarPlane!==void 0&&(a=n.FarPlane.value/1e3);let o=window.innerWidth,c=window.innerHeight;n.AspectWidth!==void 0&&n.AspectHeight!==void 0&&(o=n.AspectWidth.value,c=n.AspectHeight.value);let l=o/c,h=45;n.FieldOfView!==void 0&&(h=n.FieldOfView.value);let u=n.FocalLength?n.FocalLength.value:null;switch(s){case 0:t=new Xt(h,l,r,a),u!==null&&t.setFocalLength(u);break;case 1:console.warn("THREE.FBXLoader: Orthographic cameras not supported yet."),t=new Ct;break;default:console.warn("THREE.FBXLoader: Unknown camera type "+s+"."),t=new Ct;break}}return t}createLight(e){let t,n;if(e.children.forEach(function(s){let r=ht.Objects.NodeAttribute[s.ID];r!==void 0&&(n=r)}),n===void 0)t=new Ct;else{let s;n.LightType===void 0?s=0:s=n.LightType.value;let r=16777215;n.Color!==void 0&&(r=Ye.colorSpaceToWorking(new Ae().fromArray(n.Color.value),rt));let a=n.Intensity===void 0?1:n.Intensity.value/100;n.CastLightOnObject!==void 0&&n.CastLightOnObject.value===0&&(a=0);let o=0;n.FarAttenuationEnd!==void 0&&(n.EnableFarAttenuation!==void 0&&n.EnableFarAttenuation.value===0?o=0:o=n.FarAttenuationEnd.value);let c=1;switch(s){case 0:t=new Ki(r,a,o,c);break;case 1:t=new Yi(r,a);break;case 2:let l=Math.PI/3,h=0;n.OuterAngle!==void 0?(l=zt.degToRad(n.OuterAngle.value),n.InnerAngle!==void 0&&(h=1-n.InnerAngle.value/n.OuterAngle.value,h=Math.max(0,h))):n.InnerAngle!==void 0&&(l=zt.degToRad(n.InnerAngle.value)),t=new Cr(r,a,o,l,h,c);break;default:console.warn("THREE.FBXLoader: Unknown light type "+n.LightType.value+", defaulting to a PointLight."),t=new Ki(r,a);break}n.CastShadows!==void 0&&n.CastShadows.value===1&&(t.castShadow=!0)}return t}createMesh(e,t,n){let s,r=null,a=null,o=[];if(e.children.forEach(function(c){t.has(c.ID)&&(r=t.get(c.ID)),n.has(c.ID)&&o.push(n.get(c.ID))}),o.length>1?a=o:o.length>0?a=o[0]:(a=new ji({name:an.DEFAULT_MATERIAL_NAME,color:13421772}),o.push(a)),"color"in r.attributes&&o.forEach(function(c){c.vertexColors=!0}),r.groups.length>0){let c=!1;for(let l=0,h=r.groups.length;l<h;l++){let u=r.groups[l];(u.materialIndex<0||u.materialIndex>=o.length)&&(u.materialIndex=o.length,c=!0)}if(c){let l=new ji;o.push(l)}}return r.FBX_Deformer?(s=new _r(r,a),s.normalizeSkinWeights()):s=new ot(r,a),s}createCurve(e,t){let n=e.children.reduce(function(r,a){return t.has(a.ID)&&(r=t.get(a.ID)),r},null),s=new di({name:an.DEFAULT_MATERIAL_NAME,color:3342591,linewidth:1});return new vs(n,s)}getTransformData(e,t){let n={};"InheritType"in t&&(n.inheritType=parseInt(t.InheritType.value)),"RotationOrder"in t?n.eulerOrder=Rc(t.RotationOrder.value):n.eulerOrder=Rc(0),"Lcl_Translation"in t&&(n.translation=t.Lcl_Translation.value),"PreRotation"in t&&(n.preRotation=t.PreRotation.value),"Lcl_Rotation"in t&&(n.rotation=t.Lcl_Rotation.value),"PostRotation"in t&&(n.postRotation=t.PostRotation.value),"Lcl_Scaling"in t&&(n.scale=t.Lcl_Scaling.value),"ScalingOffset"in t&&(n.scalingOffset=t.ScalingOffset.value),"ScalingPivot"in t&&(n.scalingPivot=t.ScalingPivot.value),"RotationOffset"in t&&(n.rotationOffset=t.RotationOffset.value),"RotationPivot"in t&&(n.rotationPivot=t.RotationPivot.value),e.userData.transformData=n}setLookAtProperties(e,t){"LookAtProperty"in t&&$t.get(e.ID).children.forEach(function(s){if(s.relationship==="LookAtProperty"){let r=ht.Objects.Model[s.ID];if("Lcl_Translation"in r){let a=r.Lcl_Translation.value;e.target!==void 0?(e.target.position.fromArray(a),xn.add(e.target)):e.lookAt(new R().fromArray(a))}}})}bindSkeleton(e,t,n){for(let s in e){let r=e[s],a=[];for(let c=0,l=r.bones.length;c<l;c++){let h=new Ie;r.bones[c]&&r.rawBones[c]&&h.copy(r.rawBones[c].transformLink).invert(),a.push(h)}$t.get(parseInt(r.ID)).parents.forEach(function(c){if(t.has(c.ID)){let l=c.ID;$t.get(l).parents.forEach(function(u){if(n.has(u.ID)){let d=n.get(u.ID);d.updateMatrixWorld(!0),d.bind(new Mr(r.bones,a),d.matrixWorld)}})}})}}parsePoseNodes(){let e={};if("Pose"in ht.Objects){let t=ht.Objects.Pose;for(let n in t)if(t[n].attrType==="BindPose"&&t[n].NbPoseNodes>0){let s=t[n].PoseNode;Array.isArray(s)?s.forEach(function(r){e[r.Node]=new Ie().fromArray(r.Matrix.a)}):e[s.Node]=new Ie().fromArray(s.Matrix.a)}}return e}addGlobalSceneSettings(){if("GlobalSettings"in ht){if("AmbientColor"in ht.GlobalSettings){let e=ht.GlobalSettings.AmbientColor.value,t=e[0],n=e[1],s=e[2];if(t!==0||n!==0||s!==0){let r=new Ae().setRGB(t,n,s,rt);xn.add(new Yo(r,1))}}"UnitScaleFactor"in ht.GlobalSettings&&(xn.userData.unitScaleFactor=ht.GlobalSettings.UnitScaleFactor.value)}}},xp=class{constructor(){this.negativeMaterialIndices=!1}parse(e){let t=new Map;if("Geometry"in ht.Objects){let n=ht.Objects.Geometry;for(let s in n){let r=$t.get(parseInt(s)),a=this.parseGeometry(r,n[s],e);t.set(parseInt(s),a)}}return this.negativeMaterialIndices===!0&&console.warn("THREE.FBXLoader: The FBX file contains invalid (negative) material indices. The asset might not render as expected."),t}parseGeometry(e,t,n){switch(t.attrType){case"Mesh":return this.parseMeshGeometry(e,t,n);case"NurbsCurve":return this.parseNurbsGeometry(t)}}parseMeshGeometry(e,t,n){let s=n.skeletons,r=[],a=e.parents.map(function(u){return ht.Objects.Model[u.ID]});if(a.length===0)return;let o=e.children.reduce(function(u,d){return s[d.ID]!==void 0&&(u=s[d.ID]),u},null);e.children.forEach(function(u){n.morphTargets[u.ID]!==void 0&&r.push(n.morphTargets[u.ID])});let c=a[0],l={};"RotationOrder"in c&&(l.eulerOrder=Rc(c.RotationOrder.value)),"InheritType"in c&&(l.inheritType=parseInt(c.InheritType.value)),"GeometricTranslation"in c&&(l.translation=c.GeometricTranslation.value),"GeometricRotation"in c&&(l.rotation=c.GeometricRotation.value),"GeometricScaling"in c&&(l.scale=c.GeometricScaling.value);let h=fb(l);return this.genGeometry(t,o,r,h)}genGeometry(e,t,n,s){let r=new pt;e.attrName&&(r.name=e.attrName);let a=this.parseGeoNode(e,t),o=this.genBuffers(a),c=new Ue(o.vertex,3);if(c.applyMatrix4(s),r.setAttribute("position",c),o.colors.length>0&&r.setAttribute("color",new Ue(o.colors,3)),t&&(r.setAttribute("skinIndex",new js(o.weightsIndices,4)),r.setAttribute("skinWeight",new Ue(o.vertexWeights,4)),r.FBX_Deformer=t),o.normal.length>0){let l=new et().getNormalMatrix(s),h=new Ue(o.normal,3);h.applyNormalMatrix(l),r.setAttribute("normal",h)}if(o.uvs.forEach(function(l,h){let u=h===0?"uv":`uv${h}`;r.setAttribute(u,new Ue(o.uvs[h],2))}),a.material&&a.material.mappingType!=="AllSame"){let l=o.materialIndex[0],h=0;if(o.materialIndex.forEach(function(u,d){u!==l&&(r.addGroup(h,d-h,l),l=u,h=d)}),r.groups.length>0){let u=r.groups[r.groups.length-1],d=u.start+u.count;d!==o.materialIndex.length&&r.addGroup(d,o.materialIndex.length-d,l)}r.groups.length===0&&r.addGroup(0,o.materialIndex.length,o.materialIndex[0])}return this.addMorphTargets(r,e,n,s),r}parseGeoNode(e,t){let n={};if(n.vertexPositions=e.Vertices!==void 0?e.Vertices.a:[],n.vertexIndices=e.PolygonVertexIndex!==void 0?e.PolygonVertexIndex.a:[],e.LayerElementColor&&e.LayerElementColor[0].Colors&&(n.color=this.parseVertexColors(e.LayerElementColor[0])),e.LayerElementMaterial&&(n.material=this.parseMaterialIndices(e.LayerElementMaterial[0])),e.LayerElementNormal&&(n.normal=this.parseNormals(e.LayerElementNormal[0])),e.LayerElementUV){n.uv=[];let s=0;for(;e.LayerElementUV[s];)e.LayerElementUV[s].UV&&n.uv.push(this.parseUVs(e.LayerElementUV[s])),s++}return n.weightTable={},t!==null&&(n.skeleton=t,t.rawBones.forEach(function(s,r){s.indices.forEach(function(a,o){n.weightTable[a]===void 0&&(n.weightTable[a]=[]),n.weightTable[a].push({id:r,weight:s.weights[o]})})})),n}genBuffers(e){let t={vertex:[],normal:[],colors:[],uvs:[],materialIndex:[],vertexWeights:[],weightsIndices:[]},n=0,s=0,r=!1,a=[],o=[],c=[],l=[],h=[],u=[],d=this;return e.vertexIndices.forEach(function(f,p){let b,m=!1;f<0&&(f=f^-1,m=!0);let g=[],v=[];if(a.push(f*3,f*3+1,f*3+2),e.color){let M=ou(p,n,f,e.color);c.push(M[0],M[1],M[2])}if(e.skeleton){if(e.weightTable[f]!==void 0&&e.weightTable[f].forEach(function(M){v.push(M.weight),g.push(M.id)}),v.length>4){r||(console.warn("THREE.FBXLoader: Vertex has more than 4 skinning weights assigned to vertex. Deleting additional weights."),r=!0);let M=[0,0,0,0],_=[0,0,0,0];v.forEach(function(S,y){let x=S,w=g[y];_.forEach(function(I,A,C){if(x>I){C[A]=x,x=I;let N=M[A];M[A]=w,w=N}})}),g=M,v=_}for(;v.length<4;)v.push(0),g.push(0);for(let M=0;M<4;++M)h.push(v[M]),u.push(g[M])}if(e.normal){let M=ou(p,n,f,e.normal);o.push(M[0],M[1],M[2])}e.material&&e.material.mappingType!=="AllSame"&&(b=ou(p,n,f,e.material)[0],b<0&&(d.negativeMaterialIndices=!0,b=0)),e.uv&&e.uv.forEach(function(M,_){let S=ou(p,n,f,M);l[_]===void 0&&(l[_]=[]),l[_].push(S[0]),l[_].push(S[1])}),s++,m&&(d.genFace(t,e,a,b,o,c,l,h,u,s),n++,s=0,a=[],o=[],c=[],l=[],h=[],u=[])}),t}getNormalNewell(e){let t=new R(0,0,0);for(let n=0;n<e.length;n++){let s=e[n],r=e[(n+1)%e.length];t.x+=(s.y-r.y)*(s.z+r.z),t.y+=(s.z-r.z)*(s.x+r.x),t.z+=(s.x-r.x)*(s.y+r.y)}return t.normalize(),t}getNormalTangentAndBitangent(e){let t=this.getNormalNewell(e),s=(Math.abs(t.z)>.5?new R(0,1,0):new R(0,0,1)).cross(t).normalize(),r=t.clone().cross(s).normalize();return{normal:t,tangent:s,bitangent:r}}flattenVertex(e,t,n){return new ne(e.dot(t),e.dot(n))}genFace(e,t,n,s,r,a,o,c,l,h){let u;if(h>3){let d=[],f=t.baseVertexPositions||t.vertexPositions;for(let g=0;g<n.length;g+=3)d.push(new R(f[n[g]],f[n[g+1]],f[n[g+2]]));let{tangent:p,bitangent:b}=this.getNormalTangentAndBitangent(d),m=[];for(let g of d)m.push(this.flattenVertex(g,p,b));u=Zn.triangulateShape(m,[])}else u=[[0,1,2]];for(let[d,f,p]of u)e.vertex.push(t.vertexPositions[n[d*3]]),e.vertex.push(t.vertexPositions[n[d*3+1]]),e.vertex.push(t.vertexPositions[n[d*3+2]]),e.vertex.push(t.vertexPositions[n[f*3]]),e.vertex.push(t.vertexPositions[n[f*3+1]]),e.vertex.push(t.vertexPositions[n[f*3+2]]),e.vertex.push(t.vertexPositions[n[p*3]]),e.vertex.push(t.vertexPositions[n[p*3+1]]),e.vertex.push(t.vertexPositions[n[p*3+2]]),t.skeleton&&(e.vertexWeights.push(c[d*4]),e.vertexWeights.push(c[d*4+1]),e.vertexWeights.push(c[d*4+2]),e.vertexWeights.push(c[d*4+3]),e.vertexWeights.push(c[f*4]),e.vertexWeights.push(c[f*4+1]),e.vertexWeights.push(c[f*4+2]),e.vertexWeights.push(c[f*4+3]),e.vertexWeights.push(c[p*4]),e.vertexWeights.push(c[p*4+1]),e.vertexWeights.push(c[p*4+2]),e.vertexWeights.push(c[p*4+3]),e.weightsIndices.push(l[d*4]),e.weightsIndices.push(l[d*4+1]),e.weightsIndices.push(l[d*4+2]),e.weightsIndices.push(l[d*4+3]),e.weightsIndices.push(l[f*4]),e.weightsIndices.push(l[f*4+1]),e.weightsIndices.push(l[f*4+2]),e.weightsIndices.push(l[f*4+3]),e.weightsIndices.push(l[p*4]),e.weightsIndices.push(l[p*4+1]),e.weightsIndices.push(l[p*4+2]),e.weightsIndices.push(l[p*4+3])),t.color&&(e.colors.push(a[d*3]),e.colors.push(a[d*3+1]),e.colors.push(a[d*3+2]),e.colors.push(a[f*3]),e.colors.push(a[f*3+1]),e.colors.push(a[f*3+2]),e.colors.push(a[p*3]),e.colors.push(a[p*3+1]),e.colors.push(a[p*3+2])),t.material&&t.material.mappingType!=="AllSame"&&(e.materialIndex.push(s),e.materialIndex.push(s),e.materialIndex.push(s)),t.normal&&(e.normal.push(r[d*3]),e.normal.push(r[d*3+1]),e.normal.push(r[d*3+2]),e.normal.push(r[f*3]),e.normal.push(r[f*3+1]),e.normal.push(r[f*3+2]),e.normal.push(r[p*3]),e.normal.push(r[p*3+1]),e.normal.push(r[p*3+2])),t.uv&&t.uv.forEach(function(b,m){e.uvs[m]===void 0&&(e.uvs[m]=[]),e.uvs[m].push(o[m][d*2]),e.uvs[m].push(o[m][d*2+1]),e.uvs[m].push(o[m][f*2]),e.uvs[m].push(o[m][f*2+1]),e.uvs[m].push(o[m][p*2]),e.uvs[m].push(o[m][p*2+1])})}addMorphTargets(e,t,n,s){if(n.length===0)return;e.morphTargetsRelative=!0,e.morphAttributes.position=[];let r=s.clone().setPosition(0,0,0),a=this;n.forEach(function(o){o.rawTargets.forEach(function(c){let l=ht.Objects.Geometry[c.geoID];l!==void 0&&a.genMorphGeometry(e,t,l,r,c.name)})})}genMorphGeometry(e,t,n,s,r){let a=t.Vertices!==void 0?t.Vertices.a:[],o=t.PolygonVertexIndex!==void 0?t.PolygonVertexIndex.a:[],c=n.Vertices!==void 0?n.Vertices.a:[],l=n.Indexes!==void 0?n.Indexes.a:[],h=e.attributes.position.count*3,u=new Float32Array(h);for(let b=0;b<l.length;b++){let m=l[b]*3;u[m]=c[b*3],u[m+1]=c[b*3+1],u[m+2]=c[b*3+2]}let d={vertexIndices:o,vertexPositions:u,baseVertexPositions:a},f=this.genBuffers(d),p=new Ue(f.vertex,3);p.name=r||n.attrName,p.applyMatrix4(s),e.morphAttributes.position.push(p)}parseNormals(e){let t=e.MappingInformationType,n=e.ReferenceInformationType,s=e.Normals.a,r=[];return n==="IndexToDirect"&&("NormalIndex"in e?r=e.NormalIndex.a:"NormalsIndex"in e&&(r=e.NormalsIndex.a)),{dataSize:3,buffer:s,indices:r,mappingType:t,referenceType:n}}parseUVs(e){let t=e.MappingInformationType,n=e.ReferenceInformationType,s=e.UV.a,r=[];return n==="IndexToDirect"&&(r=e.UVIndex.a),{dataSize:2,buffer:s,indices:r,mappingType:t,referenceType:n}}parseVertexColors(e){let t=e.MappingInformationType,n=e.ReferenceInformationType,s=e.Colors.a,r=[];n==="IndexToDirect"&&(r=e.ColorIndex.a);for(let a=0,o=new Ae;a<s.length;a+=4)o.fromArray(s,a),Ye.colorSpaceToWorking(o,rt),o.toArray(s,a);return{dataSize:4,buffer:s,indices:r,mappingType:t,referenceType:n}}parseMaterialIndices(e){let t=e.MappingInformationType,n=e.ReferenceInformationType;if(t==="NoMappingInformation")return{dataSize:1,buffer:[0],indices:[0],mappingType:"AllSame",referenceType:n};let s=e.Materials.a,r=[];for(let a=0;a<s.length;++a)r.push(a);return{dataSize:1,buffer:s,indices:r,mappingType:t,referenceType:n}}parseNurbsGeometry(e){let t=parseInt(e.Order);if(isNaN(t))return console.error("THREE.FBXLoader: Invalid Order %s given for geometry ID: %s",e.Order,e.id),new pt;let n=t-1,s=e.KnotVector.a,r=[],a=e.Points.a;for(let u=0,d=a.length;u<d;u+=4)r.push(new it().fromArray(a,u));let o,c;if(e.Form==="Closed")r.push(r[0]);else if(e.Form==="Periodic"){o=n,c=s.length-1-o;for(let u=0;u<n;++u)r.push(r[u])}let h=new au(n,s,r,o,c).getPoints(r.length*12);return new pt().setFromPoints(h)}},vp=class{constructor(e){this.trimAnimationClips=e}parse(){let e=[],t=this.parseClips();if(t!==void 0)for(let n in t){let s=t[n],r=this.addClip(s);e.push(r)}return e}parseClips(){if(ht.Objects.AnimationCurve===void 0)return;let e=this.parseAnimationCurveNodes();this.parseAnimationCurves(e);let t=this.parseAnimationLayers(e);return this.parseAnimStacks(t)}parseAnimationCurveNodes(){let e=ht.Objects.AnimationCurveNode,t=new Map;for(let n in e){let s=e[n];if(s.attrName.match(/S|R|T|DeformPercent/)!==null){let r={id:s.id,attr:s.attrName,curves:{}};t.set(r.id,r)}}return t}parseAnimationCurves(e){let t=ht.Objects.AnimationCurve;for(let n in t){let s={id:t[n].id,times:t[n].KeyTime.a.map(pp),values:t[n].KeyValueFloat.a},r=$t.get(s.id);if(r!==void 0){let a=r.parents[0].ID,o=r.parents[0].relationship;if(!e.has(a))continue;o.match(/X/)?e.get(a).curves.x=s:o.match(/Y/)?e.get(a).curves.y=s:o.match(/Z/)?e.get(a).curves.z=s:o.match(/DeformPercent/)&&(e.get(a).curves.morph=s)}}}parseAnimationLayers(e){let t=ht.Objects.AnimationLayer,n=new Map;for(let s in t){let r=[],a=$t.get(parseInt(s));a!==void 0&&(a.children.forEach(function(c,l){if(e.has(c.ID)){let h=e.get(c.ID);if(h.curves.x!==void 0||h.curves.y!==void 0||h.curves.z!==void 0){if(r[l]===void 0){let u=$t.get(c.ID).parents.filter(function(f){return f.relationship!==void 0});if(u.length===0)return;let d=u[0].ID;if(d!==void 0){let f=ht.Objects.Model[d.toString()];if(f===void 0){console.warn("THREE.FBXLoader: Encountered a unused curve.",c);return}let p={modelName:f.attrName?Mt.sanitizeNodeName(f.attrName):"",ID:f.id,initialPosition:[0,0,0],initialRotation:[0,0,0],initialScale:[1,1,1]};xn.traverse(function(b){b.ID===f.id&&(p.transform=b.matrix,b.userData.transformData&&(p.eulerOrder=b.userData.transformData.eulerOrder,b.userData.transformData.rotation&&(p.initialRotation=b.userData.transformData.rotation)))}),p.transform||(p.transform=new Ie),"PreRotation"in f&&(p.preRotation=f.PreRotation.value),"PostRotation"in f&&(p.postRotation=f.PostRotation.value),r[l]=p}}r[l]&&(r[l][h.attr]=h)}else if(h.curves.morph!==void 0){if(r[l]===void 0){let u=$t.get(c.ID).parents.filter(function(v){return v.relationship!==void 0});if(u.length===0)return;let d=u[0].ID,f=$t.get(d).parents[0].ID,p=$t.get(f).parents[0].ID,b=$t.get(p).parents[0].ID,m=ht.Objects.Model[b],g={modelName:m.attrName?Mt.sanitizeNodeName(m.attrName):"",morphName:ht.Objects.Deformer[d].attrName};r[l]=g}r[l][h.attr]=h}}}),n.set(parseInt(s),r))}return n}parseAnimStacks(e){let t=ht.Objects.AnimationStack,n={};for(let s in t){let r=$t.get(parseInt(s)).children;r.length>1&&console.warn("THREE.FBXLoader: Encountered an animation stack with multiple layers, this is currently not supported. Ignoring subsequent layers.");let a=e.get(r[0].ID),o=t[s];n[s]={name:o.attrName,layer:a,localStart:o.LocalStart!==void 0?pp(Number(o.LocalStart.value)):0,localStop:o.LocalStop!==void 0?pp(Number(o.LocalStop.value)):0}}return n}addClip(e){let t=[],n=this;return e.layer.forEach(function(s){t=t.concat(n.generateTracks(s))}),this.trimAnimationClips===!0&&e.localStop>e.localStart&&(t=this.trimTracks(t,e.localStart,e.localStop)),new Rr(e.name,-1,t)}trimTracks(e,t,n){let s=Math.fround(t),r=Math.fround(n),a=[];for(let o=0;o<e.length;o++){let c=e[o],l=c.getValueSize(),h=[],u=[];for(let d=0;d<c.times.length;d++){let f=c.times[d];if(!(f<s||f>r)){h.push(f-s);for(let p=0;p<l;p++)u.push(c.values[d*l+p])}}h.length!==0&&(c.times=new Float32Array(h),c.values=new Float32Array(u),a.push(c))}return a}generateTracks(e){let t=[],n=new R,s=new R;if(e.transform&&e.transform.decompose(n,new kt,s),n=n.toArray(),s=s.toArray(),e.T!==void 0&&Object.keys(e.T.curves).length>0){let r=this.generateVectorTrack(e.modelName,e.T.curves,n,"position");r!==void 0&&t.push(r)}if(e.R!==void 0&&Object.keys(e.R.curves).length>0){let r=this.generateRotationTrack(e.modelName,e.R.curves,e.preRotation,e.postRotation,e.eulerOrder,e.initialRotation);r!==void 0&&t.push(r)}if(e.S!==void 0&&Object.keys(e.S.curves).length>0){let r=this.generateVectorTrack(e.modelName,e.S.curves,s,"scale");r!==void 0&&t.push(r)}if(e.DeformPercent!==void 0){let r=this.generateMorphTrack(e);r!==void 0&&t.push(r)}return t}generateVectorTrack(e,t,n,s){let r=this.getTimesForAllAxes(t),a=this.getKeyframeTrackValues(r,t,n);return new Xi(e+"."+s,r,a)}generateRotationTrack(e,t,n,s,r,a){let o,c;if(t.x!==void 0||t.y!==void 0||t.z!==void 0){let f=this.getTimesForAllAxes(t);if(f.length>0){let p=a||[0,0,0],b=this.synchronizeCurve(t.x,f,p[0]),m=this.synchronizeCurve(t.y,f,p[1]),g=this.synchronizeCurve(t.z,f,p[2]),v=this.interpolateRotations(b,m,g,r);o=v[0],c=v[1]}}let l=Rc(0);n!==void 0&&(n=n.map(zt.degToRad),n.push(l),n=new fn().fromArray(n),n=new kt().setFromEuler(n)),s!==void 0&&(s=s.map(zt.degToRad),s.push(l),s=new fn().fromArray(s),s=new kt().setFromEuler(s).invert());let h=new kt,u=new fn,d=[];if(!(!c||!o)){for(let f=0;f<c.length;f+=3)u.set(c[f],c[f+1],c[f+2],r),h.setFromEuler(u),n!==void 0&&h.premultiply(n),s!==void 0&&h.multiply(s),f>2&&new kt().fromArray(d,(f-3)/3*4).dot(h)<0&&h.set(-h.x,-h.y,-h.z,-h.w),h.toArray(d,f/3*4);return new Ci(e+".quaternion",o,d)}}generateMorphTrack(e){let t=e.DeformPercent.curves.morph,n=t.values.map(function(r){return r/100}),s=xn.getObjectByName(e.modelName).morphTargetDictionary[e.morphName];return new Ri(e.modelName+".morphTargetInfluences["+s+"]",t.times,n)}getTimesForAllAxes(e){let t=[];if(e.x!==void 0&&(t=t.concat(e.x.times)),e.y!==void 0&&(t=t.concat(e.y.times)),e.z!==void 0&&(t=t.concat(e.z.times)),t=t.sort(function(n,s){return n-s}),t.length>1){let n=1,s=t[0];for(let r=1;r<t.length;r++){let a=t[r];a!==s&&(t[n]=a,s=a,n++)}t=t.slice(0,n)}return t}getKeyframeTrackValues(e,t,n){let s=n,r=[],a=-1,o=-1,c=-1;return e.forEach(function(l){if(t.x&&(a=t.x.times.indexOf(l)),t.y&&(o=t.y.times.indexOf(l)),t.z&&(c=t.z.times.indexOf(l)),a!==-1){let h=t.x.values[a];r.push(h),s[0]=h}else r.push(s[0]);if(o!==-1){let h=t.y.values[o];r.push(h),s[1]=h}else r.push(s[1]);if(c!==-1){let h=t.z.values[c];r.push(h),s[2]=h}else r.push(s[2])}),r}synchronizeCurve(e,t,n){if(e===void 0)return{times:t,values:t.map(()=>n)};if(e.times.length===t.length)return e;let s=[];for(let r=0;r<t.length;r++)s.push(this.sampleCurveValue(e,t[r],n));return{times:t,values:s}}sampleCurveValue(e,t,n){let s=e.times,r=e.values;if(t<=s[0])return r[0];if(t>=s[s.length-1])return r[r.length-1];for(let a=0;a<s.length-1;a++)if(t>=s[a]&&t<=s[a+1]){if(s[a]===t)return r[a];let o=(t-s[a])/(s[a+1]-s[a]);return r[a]*(1-o)+r[a+1]*o}return n}interpolateRotations(e,t,n,s){let r=[],a=[];r.push(e.times[0]),a.push(zt.degToRad(e.values[0])),a.push(zt.degToRad(t.values[0])),a.push(zt.degToRad(n.values[0]));for(let o=1;o<e.values.length;o++){let c=[e.values[o-1],t.values[o-1],n.values[o-1]];if(isNaN(c[0])||isNaN(c[1])||isNaN(c[2]))continue;let l=c.map(zt.degToRad),h=[e.values[o],t.values[o],n.values[o]];if(isNaN(h[0])||isNaN(h[1])||isNaN(h[2]))continue;let u=h.map(zt.degToRad),d=[h[0]-c[0],h[1]-c[1],h[2]-c[2]],f=[Math.abs(d[0]),Math.abs(d[1]),Math.abs(d[2])];if(f[0]>=180||f[1]>=180||f[2]>=180){let b=Math.max(...f)/180,m=new fn(...l,s),g=new fn(...u,s),v=new kt().setFromEuler(m),M=new kt().setFromEuler(g);v.dot(M)<0&&M.set(-M.x,-M.y,-M.z,-M.w);let _=e.times[o-1],S=e.times[o]-_,y=new kt,x=new fn;for(let w=0;w<1;w+=1/b)y.copy(v.clone().slerp(M.clone(),w)),r.push(_+w*S),x.setFromQuaternion(y,s),a.push(x.x),a.push(x.y),a.push(x.z)}else r.push(e.times[o]),a.push(zt.degToRad(e.values[o])),a.push(zt.degToRad(t.values[o])),a.push(zt.degToRad(n.values[o]))}return[r,a]}},yp=class{getPrevNode(){return this.nodeStack[this.currentIndent-2]}getCurrentNode(){return this.nodeStack[this.currentIndent-1]}getCurrentProp(){return this.currentProp}pushStack(e){this.nodeStack.push(e),this.currentIndent+=1}popStack(){this.nodeStack.pop(),this.currentIndent-=1}setCurrentProp(e,t){this.currentProp=e,this.currentPropName=t}parse(e){this.currentIndent=0,this.allNodes=Object.create(null),this.nodeStack=[],this.currentProp=[],this.currentPropName="";let t=this,n=e.split(/[\r\n]+/);return n.forEach(function(s,r){let a=s.match(/^[\s\t]*;/),o=s.match(/^[\s\t]*$/);if(a||o)return;let c=s.match("^\\t{"+t.currentIndent+"}(\\w+):(.*){",""),l=s.match("^\\t{"+t.currentIndent+"}(\\w+):[\\s\\t\\r\\n](.*)"),h=s.match("^\\t{"+(t.currentIndent-1)+"}}");c?t.parseNodeBegin(s,c):l?t.parseNodeProperty(s,l,n[++r]):h?t.popStack():s.match(/^[^\s\t}]/)&&t.parseNodePropertyContinued(s)}),this.allNodes}parseNodeBegin(e,t){let n=t[1].trim().replace(/^"/,"").replace(/"$/,""),s=t[2].split(",").map(function(c){return c.trim().replace(/^"/,"").replace(/"$/,"")}),r=Object.create(null);r.name=n;let a=this.parseNodeAttr(s),o=this.getCurrentNode();this.currentIndent===0?this.allNodes[n]=r:n in o?(n==="PoseNode"?o.PoseNode.push(r):o[n].id!==void 0&&(o[n]=Object.create(null),o[n][o[n].id]=o[n]),a.id!==""&&(o[n][a.id]=r)):typeof a.id=="number"?(o[n]=Object.create(null),o[n][a.id]=r):n!=="Properties70"&&(n==="PoseNode"?o[n]=[r]:o[n]=r),typeof a.id=="number"&&(r.id=a.id),a.name!==""&&(r.attrName=a.name),a.type!==""&&(r.attrType=a.type),this.pushStack(r)}parseNodeAttr(e){let t=e[0];e[0]!==""&&(t=parseInt(e[0]),isNaN(t)&&(t=e[0]));let n="",s="";return e.length>1&&(n=e[1].replace(/^(\w+)::/,""),s=e[2]),{id:t,name:n,type:s}}parseNodeProperty(e,t,n){let s=t[1].replace(/^"/,"").replace(/"$/,"").trim(),r=t[2].replace(/^"/,"").replace(/"$/,"").trim();s==="Content"&&r===","&&(r=n.replace(/"/g,"").replace(/,$/,"").trim());let a=this.getCurrentNode();if(a.name==="Properties70"){this.parseNodeSpecialProperty(e,s,r);return}if(s==="C"){let c=r.split(",").slice(1),l=parseInt(c[0]),h=parseInt(c[1]),u=r.split(",").slice(3);u=u.map(function(d){return d.trim().replace(/^"/,"")}),s="connections",r=[l,h],Kw(r,u),a[s]===void 0&&(a[s]=[])}s==="Node"&&(a.id=r),s in a&&Array.isArray(a[s])?a[s].push(r):s!=="a"?a[s]=r:a.a=r,this.setCurrentProp(a,s),s==="a"&&r.slice(-1)!==","&&(a.a=gp(r))}parseNodePropertyContinued(e){let t=this.getCurrentNode();t.a+=e,e.slice(-1)!==","&&(t.a=gp(t.a))}parseNodeSpecialProperty(e,t,n){let s=n.split('",').map(function(h){return h.trim().replace(/^\"/,"").replace(/\s/,"_")}),r=s[0],a=s[1],o=s[2],c=s[3],l=s[4];switch(a){case"int":case"enum":case"bool":case"ULongLong":case"double":case"Number":case"FieldOfView":l=parseFloat(l);break;case"Color":case"ColorRGB":case"Vector3D":case"Lcl_Translation":case"Lcl_Rotation":case"Lcl_Scaling":l=gp(l);break}this.getPrevNode()[r]={type:a,type2:o,flag:c,value:l},this.setCurrentProp(this.getPrevNode(),r)}},_p=class{parse(e){let t=new lu(e);t.skip(23);let n=t.getUint32();if(n<6400)throw new Error("THREE.FBXLoader: FBX version not supported, FileVersion: "+n);let s=Object.create(null);for(;!this.endOfContent(t);){let r=this.parseNode(t,n);r!==null&&(s[r.name]=r)}return s}endOfContent(e){return e.size()%16===0?(e.getOffset()+160+16&-16)>=e.size():e.getOffset()+160+16>=e.size()}parseNode(e,t){let n=Object.create(null),s=t>=7500?e.getUint64():e.getUint32(),r=t>=7500?e.getUint64():e.getUint32();t>=7500?e.getUint64():e.getUint32();let a=e.getUint8(),o=e.getString(a);if(s===0)return null;let c=[];for(let d=0;d<r;d++)c.push(this.parseProperty(e));let l=c.length>0?c[0]:"",h=c.length>1?c[1]:"",u=c.length>2?c[2]:"";for(n.singleProperty=r===1&&e.getOffset()===s;s>e.getOffset();){let d=this.parseNode(e,t);d!==null&&this.parseSubNode(o,n,d)}return n.propertyList=c,typeof l=="number"&&(n.id=l),h!==""&&(n.attrName=h),u!==""&&(n.attrType=u),o!==""&&(n.name=o),n}parseSubNode(e,t,n){if(n.singleProperty===!0){let s=n.propertyList[0];Array.isArray(s)?(t[n.name]=n,n.a=s):t[n.name]=s}else if(e==="Connections"&&n.name==="C"){let s=[];n.propertyList.forEach(function(r,a){a!==0&&s.push(r)}),t.connections===void 0&&(t.connections=[]),t.connections.push(s)}else if(n.name==="Properties70")Object.keys(n).forEach(function(r){t[r]=n[r]});else if(e==="Properties70"&&n.name==="P"){let s=n.propertyList[0],r=n.propertyList[1],a=n.propertyList[2],o=n.propertyList[3],c;s.indexOf("Lcl ")===0&&(s=s.replace("Lcl ","Lcl_")),r.indexOf("Lcl ")===0&&(r=r.replace("Lcl ","Lcl_")),r==="Color"||r==="ColorRGB"||r==="Vector"||r==="Vector3D"||r.indexOf("Lcl_")===0?c=[n.propertyList[4],n.propertyList[5],n.propertyList[6]]:c=n.propertyList[4],t[s]={type:r,type2:a,flag:o,value:c}}else t[n.name]===void 0?typeof n.id=="number"?(t[n.name]=Object.create(null),t[n.name][n.id]=n):t[n.name]=n:n.name==="PoseNode"?(Array.isArray(t[n.name])||(t[n.name]=[t[n.name]]),t[n.name].push(n)):t[n.name][n.id]===void 0&&(t[n.name][n.id]=n)}parseProperty(e){let t=e.getString(1),n;switch(t){case"C":return e.getBoolean();case"D":return e.getFloat64();case"F":return e.getFloat32();case"I":return e.getInt32();case"L":return e.getInt64();case"R":return n=e.getUint32(),e.getArrayBuffer(n);case"S":return n=e.getUint32(),e.getString(n);case"Y":return e.getInt16();case"b":case"c":case"d":case"f":case"i":case"l":let s=e.getUint32(),r=e.getUint32(),a=e.getUint32();if(r===0)switch(t){case"b":case"c":return e.getBooleanArray(s);case"d":return e.getFloat64Array(s);case"f":return e.getFloat32Array(s);case"i":return e.getInt32Array(s);case"l":return e.getInt64Array(s)}let o=t==="b"||t==="c"?1:t==="f"||t==="i"?4:8,c=new Uint8Array(e.getArrayBuffer(a)),l=new Uint8Array(s*o),h=cb(c,{out:l}),u=new lu(h.buffer);switch(t){case"b":case"c":return u.getBooleanArray(s);case"d":return u.getFloat64Array(s);case"f":return u.getFloat32Array(s);case"i":return u.getInt32Array(s);case"l":return u.getInt64Array(s)}break;default:throw new Error("THREE.FBXLoader: Unknown property type "+t)}}},lu=class{constructor(e,t){this.dv=new DataView(e),this.offset=0,this.littleEndian=t!==void 0?t:!0,this._textDecoder=new TextDecoder}getOffset(){return this.offset}size(){return this.dv.buffer.byteLength}skip(e){this.offset+=e}getBoolean(){return(this.getUint8()&1)===1}getBooleanArray(e){let t=[];for(let n=0;n<e;n++)t.push(this.getBoolean());return t}getUint8(){let e=this.dv.getUint8(this.offset);return this.offset+=1,e}getInt16(){let e=this.dv.getInt16(this.offset,this.littleEndian);return this.offset+=2,e}getInt32(){let e=this.dv.getInt32(this.offset,this.littleEndian);return this.offset+=4,e}getInt32Array(e){let t=[];for(let n=0;n<e;n++)t.push(this.getInt32());return t}getUint32(){let e=this.dv.getUint32(this.offset,this.littleEndian);return this.offset+=4,e}getInt64(){let e,t;return this.littleEndian?(e=this.getUint32(),t=this.getUint32()):(t=this.getUint32(),e=this.getUint32()),t&2147483648?(t=~t&4294967295,e=~e&4294967295,e===4294967295&&(t=t+1&4294967295),e=e+1&4294967295,-(t*4294967296+e)):t*4294967296+e}getInt64Array(e){let t=[];for(let n=0;n<e;n++)t.push(this.getInt64());return t}getUint64(){let e,t;return this.littleEndian?(e=this.getUint32(),t=this.getUint32()):(t=this.getUint32(),e=this.getUint32()),t*4294967296+e}getFloat32(){let e=this.dv.getFloat32(this.offset,this.littleEndian);return this.offset+=4,e}getFloat32Array(e){let t=[];for(let n=0;n<e;n++)t.push(this.getFloat32());return t}getFloat64(){let e=this.dv.getFloat64(this.offset,this.littleEndian);return this.offset+=8,e}getFloat64Array(e){let t=[];for(let n=0;n<e;n++)t.push(this.getFloat64());return t}getArrayBuffer(e){let t=this.dv.buffer.slice(this.offset,this.offset+e);return this.offset+=e,t}getString(e){let t=this.offset,n=new Uint8Array(this.dv.buffer,t,e);this.skip(e);let s=n.indexOf(0);return s>=0&&(n=new Uint8Array(this.dv.buffer,t,s)),this._textDecoder.decode(n)}};function jw(i){let e="Kaydara FBX Binary  \0";return i.byteLength>=e.length&&e===pb(i,0,e.length)}function qw(i){let e=["K","a","y","d","a","r","a","\\","F","B","X","\\","B","i","n","a","r","y","\\","\\"],t=0;function n(s){let r=i[s-1];return i=i.slice(t+s),t++,r}for(let s=0;s<e.length;++s)if(n(1)===e[s])return!1;return!0}function db(i){let e=/FBXVersion: (\d+)/,t=i.match(e);if(t)return parseInt(t[1]);throw new Error("THREE.FBXLoader: Cannot find the version number for the file given.")}function pp(i){return i/46186158e3}var Xw=[];function ou(i,e,t,n){let s;switch(n.mappingType){case"ByPolygonVertex":s=i;break;case"ByPolygon":s=e;break;case"ByVertice":s=t;break;case"AllSame":s=n.indices[0];break;default:console.warn("THREE.FBXLoader: unknown attribute mapping type "+n.mappingType)}n.referenceType==="IndexToDirect"&&(s=n.indices[s]);let r=s*n.dataSize,a=r+n.dataSize;return Yw(Xw,n.buffer,r,a)}var mp=new fn,Ya=new R;function fb(i){let e=new Ie,t=new Ie,n=new Ie,s=new Ie,r=new Ie,a=new Ie,o=new Ie,c=new Ie,l=new Ie,h=new Ie,u=new Ie,d=new Ie,f=i.inheritType?i.inheritType:0;i.translation&&e.setPosition(Ya.fromArray(i.translation));let p=Rc(0);if(i.preRotation){let C=i.preRotation.map(zt.degToRad);C.push(p),t.makeRotationFromEuler(mp.fromArray(C))}if(i.rotation){let C=i.rotation.map(zt.degToRad);C.push(i.eulerOrder||p),n.makeRotationFromEuler(mp.fromArray(C))}if(i.postRotation){let C=i.postRotation.map(zt.degToRad);C.push(p),s.makeRotationFromEuler(mp.fromArray(C)),s.invert()}i.scale&&r.scale(Ya.fromArray(i.scale)),i.scalingOffset&&o.setPosition(Ya.fromArray(i.scalingOffset)),i.scalingPivot&&a.setPosition(Ya.fromArray(i.scalingPivot)),i.rotationOffset&&c.setPosition(Ya.fromArray(i.rotationOffset)),i.rotationPivot&&l.setPosition(Ya.fromArray(i.rotationPivot)),i.parentMatrixWorld&&(u.copy(i.parentMatrix),h.copy(i.parentMatrixWorld));let b=t.clone().multiply(n).multiply(s),m=new Ie;m.extractRotation(h);let g=new Ie;g.copyPosition(h);let v=g.clone().invert().multiply(h),M=m.clone().invert().multiply(v),_=r,S=new Ie;if(f===0)S.copy(m).multiply(b).multiply(M).multiply(_);else if(f===1)S.copy(m).multiply(M).multiply(b).multiply(_);else{let N=new Ie().scale(new R().setFromMatrixScale(u)).clone().invert(),L=M.clone().multiply(N);S.copy(m).multiply(b).multiply(L).multiply(_)}let y=l.clone().invert(),x=a.clone().invert(),w=e.clone().multiply(c).multiply(l).multiply(t).multiply(n).multiply(s).multiply(y).multiply(o).multiply(a).multiply(r).multiply(x),I=new Ie().copyPosition(w),A=h.clone().multiply(I);return d.copyPosition(A),w=d.clone().multiply(S),w.premultiply(h.invert()),w}function Rc(i){i=i||0;let e=["ZYX","YZX","XZY","ZXY","YXZ","XYZ"];return i===6?(console.warn("THREE.FBXLoader: unsupported Euler Order: Spherical XYZ. Animations and rotations may be incorrect."),e[0]):e[i]}function gp(i){return i.split(",").map(function(t){return parseFloat(t)})}function pb(i,e,t){return e===void 0&&(e=0),t===void 0&&(t=i.byteLength),new TextDecoder().decode(new Uint8Array(i,e,t))}function Kw(i,e){for(let t=0,n=i.length,s=e.length;t<s;t++,n++)i[n]=e[t]}function Yw(i,e,t,n){for(let s=t,r=0;s<n;s++,r++)i[r]=e[s];return i}var hu=class extends an{constructor(e){super(e)}load(e,t,n,s){let r=this,a=new qn(this.manager);a.setPriority(this.priority),a.setCache(this.cache),a.setPath(this.path),a.setResponseType("arraybuffer"),a.setRequestHeader(this.requestHeader),a.setWithCredentials(this.withCredentials),a.load(e,function(o){try{t(r.parse(o))}catch(c){s?s(c):console.error(c),r.manager.itemError(e)}},n,s)}parse(e){function t(l){let h=new DataView(l),u=32/8*3+32/8*3*3+16/8,d=h.getUint32(80,!0);if(80+32/8+d*u===h.byteLength)return!0;let p=[115,111,108,105,100];for(let b=0;b<5;b++)if(n(p,h,b))return!1;return!0}function n(l,h,u){for(let d=0,f=l.length;d<f;d++)if(l[d]!==h.getUint8(u+d))return!1;return!0}function s(l){let h=new DataView(l),u=h.getUint32(80,!0),d,f,p,b=!1,m,g,v,M,_;for(let C=0;C<=70;C++)h.getUint32(C,!1)==1129270351&&h.getUint8(C+4)==82&&h.getUint8(C+5)==61&&(b=!0,m=new Float32Array(u*3*3),g=h.getUint8(C+6)/255,v=h.getUint8(C+7)/255,M=h.getUint8(C+8)/255,_=h.getUint8(C+9)/255);let S=84,y=50,x=new pt,w=new Float32Array(u*3*3),I=new Float32Array(u*3*3),A=new Ae;for(let C=0;C<u;C++){let N=S+C*y,L=h.getFloat32(N,!0),z=h.getFloat32(N+4,!0),G=h.getFloat32(N+8,!0);if(b){let O=h.getUint16(N+48,!0);(O&32768)===0?(d=(O&31)/31,f=(O>>5&31)/31,p=(O>>10&31)/31):(d=g,f=v,p=M)}for(let O=1;O<=3;O++){let k=N+O*12,K=C*3*3+(O-1)*3;w[K]=h.getFloat32(k,!0),w[K+1]=h.getFloat32(k+4,!0),w[K+2]=h.getFloat32(k+8,!0),I[K]=L,I[K+1]=z,I[K+2]=G,b&&(A.setRGB(d,f,p,rt),m[K]=A.r,m[K+1]=A.g,m[K+2]=A.b)}}return x.setAttribute("position",new Nt(w,3)),x.setAttribute("normal",new Nt(I,3)),b&&(x.setAttribute("color",new Nt(m,3)),x.hasColors=!0,x.alpha=_),x}function r(l){let h=new pt,u=/solid([\s\S]*?)endsolid/g,d=/facet([\s\S]*?)endfacet/g,f=/solid\s(.+)/,p=0,b=/[\s]+([+-]?(?:\d*)(?:\.\d*)?(?:[eE][+-]?\d+)?)/.source,m=new RegExp("vertex"+b+b+b,"g"),g=new RegExp("normal"+b+b+b,"g"),v=[],M=[],_=[],S=new R,y,x=0,w=0,I=0;for(;(y=u.exec(l))!==null;){w=I;let A=y[0],C=(y=f.exec(A))!==null?y[1]:"";for(_.push(C);(y=d.exec(A))!==null;){let z=0,G=0,O=y[0];for(;(y=g.exec(O))!==null;)S.x=parseFloat(y[1]),S.y=parseFloat(y[2]),S.z=parseFloat(y[3]),G++;for(;(y=m.exec(O))!==null;)v.push(parseFloat(y[1]),parseFloat(y[2]),parseFloat(y[3])),M.push(S.x,S.y,S.z),z++,I++;G!==1&&console.error("THREE.STLLoader: Something isn't right with the normal of face number "+p),z!==3&&console.error("THREE.STLLoader: Something isn't right with the vertices of face number "+p),p++}let N=w,L=I-w;h.userData.groupNames=_,h.addGroup(N,L,x),x++}return h.setAttribute("position",new Ue(v,3)),h.setAttribute("normal",new Ue(M,3)),h}function a(l){return typeof l!="string"?new TextDecoder().decode(l):l}function o(l){if(typeof l=="string"){let h=new Uint8Array(l.length);for(let u=0;u<l.length;u++)h[u]=l.charCodeAt(u)&255;return h.buffer||h}else return l}let c=o(e);return t(c)?s(c):r(a(e))}};var Jw=R,kn=(i,e,t=-12,n=12)=>(i=Number(i),Number.isFinite(i)?Math.min(n,Math.max(t,i)):e),uu=(i,e,t,n)=>[0,1,2].map(s=>kn(i?.[s],e[s],t,n)),Zw={tela:{roughness:.95},terciopelo:{roughness:.8,sheen:.6,sheenRoughness:.4},cuero:{roughness:.48},madera:{roughness:.62},metal:{roughness:.32,metalness:.85},vidrio:{roughness:.05,transparent:!0,opacity:.28,depthWrite:!1},plastico:{roughness:.42},piedra:{roughness:.35},mimbre:{roughness:.9},papel:{roughness:.95},luz:{roughness:.9,brillo:.35}};function mb(i,e){let{brillo:t,...n}=Zw[e?.tipo]||{roughness:.8},s=/^#[0-9a-f]{6}$/i.test(e?.color)?e.color:"#bbbbbb",r=new(n.sheen?En:Vt)({color:s,side:St,...n});return n.sheen&&r.sheenColor.set(s).lerp(new Ae("#fff"),.3),t&&(r.emissive.set("#ffdca8"),r.emissiveIntensity=t),r.name=i,r}function $w(i,e,t,n){let s=new Yt(2,2,2,14,6,14),r=s.attributes.position;for(let a=0;a<r.count;a++){let o=r.getX(a),c=r.getY(a),l=r.getZ(a),h=6,u=(Math.abs(o)**h+Math.abs(l)**h)**(1/h)||1,d=Math.max(Math.abs(o),Math.abs(l));o*=d/u,l*=d/u;let f=1-(1-(1-Math.min(1,Math.abs(o))**4)*(1-Math.min(1,Math.abs(l))**4))*(.25+.55*n);r.setXYZ(a,o*i/2*(1-.03*Math.abs(c)),c*e/2*f,l*t/2*(1-.03*Math.abs(c)))}return s.computeVertexNormals(),s}var Mp=(i,e)=>(Array.isArray(i)?i:[]).slice(0,100).filter(t=>Array.isArray(t)).map(t=>Array.from({length:e},(n,s)=>kn(t[s],0)));function Qw(i){let e=uu(i.t,[.1,.1,.1],.001);if(i.f==="caja"){let t=Math.min(kn(i.radio,0,0,2),...e.map(n=>n/2.02));return t>.0015?new kr(...e,t>.02?4:2,t):new Yt(...e)}if(i.f==="cojin")return $w(...e,kn(i.panza,.3,0,1));if(i.f==="cilindro")return new Wi(kn(i.r1,.02,0,6),kn(i.r2??i.r1,.02,0,6),kn(i.h,.1,.001),Math.max(kn(i.r1,0),kn(i.r2,0))>.06?48:18);if(i.f==="esfera")return new ws(.5,32,20).scale(...e);if(i.f==="aro")return new Ks(kn(i.R,.1,.002,6),kn(i.grosor,.01,.001,1),12,56,kn(i.arco,360,1,360)*Math.PI/180);if(i.f==="tubo"){let t=Mp(i.puntos,3).map(s=>new Jw(...s)).filter((s,r,a)=>!r||s.distanceTo(a[r-1])>1e-4);if(t.length<2)return null;let n;return i.curvo?n=new _a(t,!1,"centripetal"):(n=new Sa,t.slice(1).forEach((s,r)=>n.add(new Ma(t[r],s)))),new jo(n,Math.min(240,(t.length-1)*(i.curvo?10:12)),kn(i.grosor,.01,.001,1),12)}if(i.f==="torno"){let t=Mp(i.puntos,2).map(([n,s])=>new ne(Math.max(0,n),s));return t.length<2?null:(i.curvo&&t.length>2&&(t=new wr(t).getPoints(Math.min(120,t.length*8)).map(n=>(n.x=Math.max(0,n.x),n))),new Vo(t,56))}if(i.f==="perfil"){let t=Mp(i.puntos,2).map(h=>new ne(...h));if(t.length<3)return null;t[0].distanceTo(t.at(-1))<1e-5&&t.pop();let n=kn(i.fondo,.02,.001),s=new Qo().setFromPoints(t).getSize(new ne),r=Math.abs(Zn.area(t)),a=t.reduce((h,u,d)=>h+u.distanceTo(t[(d+1)%t.length]),0),o=Math.min(kn(i.radio,0,0,.3),n/2.02,r/a*.55,Math.min(s.x,s.y)/4),c=new $n;i.curvo?(c.moveTo(t[0].x,t[0].y),c.splineThru([...t.slice(1),t[0]])):c.setFromPoints(t);let l=new Ss(c,{depth:n-2*o,bevelEnabled:o>0,bevelThickness:o,bevelSize:o,bevelOffset:-o,bevelSegments:3,curveSegments:40});return l.translate(0,0,o-n/2),V0(l,.7)}return null}function gb(i){let e=new lt,t={};for(let[r,a]of Object.entries(i.materiales||{}).slice(0,20))t[r]=mb(r,a);let n=Object.values(t)[0]||mb("unico",{}),s=0;for(let r of(i.piezas||[]).slice(0,400)){let a;try{a=Qw(r||{})}catch{a=null}if(!a)continue;let o=Object.hasOwn(t,r.m)&&t[r.m]||n,c=uu(r.p,[0,0,0]),l=uu(r.r,[0,0,0],-3600,3600).map(f=>f*Math.PI/180),h=Array.isArray(r.repite)?Math.round(kn(r.repite[0],1,1,60)):1,u=uu(r.repite?.[1],[0,0,0]),d=[[1,1]];/x/.test(r.espejo)&&d.push([-1,1]),/z/.test(r.espejo)&&d.push(...d.map(([f])=>[f,-1]));for(let f=0;f<h;f++)for(let[p,b]of d){if(++s>1500)return e;let m=new ot(a,o);if(m.position.set(...c.map((g,v)=>g+u[v]*f)),m.rotation.set(...l),p*b===1&&p===1)e.add(m);else{let g=new lt;g.scale.set(p,1,b),g.add(m),e.add(g)}}}return e}var bb=["glb","gltf","obj","fbx","stl"],fu=i=>(i.split(".").pop()||"").toLowerCase(),du;async function eE(i,e){if(e==="glb"||e==="gltf")return du||=new Qh().setMeshoptDecoder(Z0),du.dracoLoader||du.setDRACOLoader(new nu().setDecoderPath("draco/")),(await du.parseAsync(await i.arrayBuffer(),"")).scene;if(e==="obj")return new ru().parse(await i.text());if(e==="fbx")return new cu().parse(await i.arrayBuffer(),"");if(e==="stl"){let t=new hu().parse(await i.arrayBuffer());t.computeVertexNormals();let n=new ot(t,new Vt({color:"#cfcac0",roughness:.8}));return n.rotation.x=-Math.PI/2,new lt().add(n)}if(e==="piezas"){let t=JSON.parse(await i.text()),n=gb(t);return n.userData.materiales=t.materiales,n}throw new Error("Formato no admitido.")}async function Cc(i,e){let t=await eE(i,e),n=[],s=t.userData.materiales;t.traverse(u=>{(u.isLight||u.isCamera)&&n.push(u),u.isMesh&&(u.castShadow=!u.material.transparent,u.receiveShadow=!0,u.frustumCulled=!u.isSkinnedMesh)}),n.forEach(u=>u.removeFromParent()),t.updateMatrixWorld(!0);let r=new Kt().setFromObject(t),a=r.getSize(new R),o=r.getCenter(new R);if(r.isEmpty()||!(a.x+a.y+a.z>0))throw new Error("El modelo est\xE1 vac\xEDo.");let c=new lt;t.position.sub(new R(o.x,r.min.y,o.z)),c.add(t);let l=Math.max(a.x,a.y,a.z),h=e==="piezas"?1:l>400?.001:l>8?.01:1;return{objeto:c,materiales:s,natural:[a.x,a.z,a.y],medidas:[a.x*h,a.z*h,a.y*h].map(u=>Math.max(.01,+u.toFixed(3)))}}var tE=new Map,nE=new Map;function xb(i,e,t){if(!i.has(e)){let n=t();i.set(e,n),n.catch(()=>i.delete(e))}return i.get(e)}var iE=(i,e)=>xb(nE,e,async()=>{let t=URL.createObjectURL(await i.archivo(e)),n=await new As().loadAsync(t);return URL.revokeObjectURL(t),n.colorSpace=rt,n.anisotropy=8,n});async function vb(i,e){return i.modo==="modelo"&&i.ext==="piezas"?(await yb(i,e)).materiales:null}var yb=(i,e)=>xb(tE,i.archivo,async()=>Cc(await e.archivo(i.archivo),i.ext));async function _b(i,e){let t=new lt,{w:n,d:s,h:r}=i;if(i.modo==="modelo"){let h=await yb(i,e),u=h.objeto.clone(!0);if(u.scale.set(n/(h.natural[0]||1),r/(h.natural[2]||1),s/(h.natural[1]||1)),i.tinte&&u.traverse(d=>{d.isMesh&&(d.material=[].concat(d.material).map(f=>{let p=f.clone();return p.color?.set(i.tinte),p})),d.isMesh&&d.material.length===1&&(d.material=d.material[0])}),i.partes){let d=new Map;u.traverse(f=>{if(!f.isMesh||Array.isArray(f.material)||!i.partes[f.material.name])return;let p=f.material;if(!d.has(p)){let b=p.clone(),m=i.partes[p.name];typeof m=="object"?b.userData.acabado=m:b.color.set(m),b.sheenColor?.set(m.c||m),d.set(p,b)}f.material=d.get(p),f.material.userData.acabado&&(f.geometry=f.geometry.clone())}),Sc(u)}return t.add(u)}let a=await iE(e,i.archivo),o=new Vt({map:a,roughness:.85,alphaTest:.4}),c=new Vt({color:i.c1||"#ccc",roughness:.85}),l;return i.modo==="alfombra"?(l=new ot(new oi(n,s),o),l.rotation.x=-Math.PI/2,l.position.y=.012):i.modo==="recorte"?(o.side=St,l=new ot(new oi(n,r),o),l.position.y=r/2):(o.alphaTest=0,l=new ot(new Yt(n,r,s),[c,c,c,c,o,c]),l.position.y=r/2),l.castShadow=l.receiveShadow=!0,t.add(l)}async function pu(i){let e=URL.createObjectURL(i),t=new Image;t.src=e;try{await t.decode()}catch{throw new Error("No puedo abrir esa imagen. Prueba con JPG, PNG o WebP.")}finally{setTimeout(()=>URL.revokeObjectURL(e),1e3)}let n=Math.min(1,1400/Math.max(t.naturalWidth,t.naturalHeight)),s=document.createElement("canvas");return s.width=Math.max(1,Math.round(t.naturalWidth*n)),s.height=Math.max(1,Math.round(t.naturalHeight*n)),s.getContext("2d",{willReadFrequently:!0}).drawImage(t,0,0,s.width,s.height),s}function Sp(i,e){let t=i.width,n=i.height,s=i.getContext("2d").getImageData(0,0,t,n),r=s.data;if(e>0){let f=new Uint8Array(t*n),p=new Int32Array(t*n),b=0,m=[];for(let S=0;S<t;S++)m.push(S,(n-1)*t+S);for(let S=0;S<n;S++)m.push(S*t,S*t+t-1);let g=[0,1,2].map(S=>m.map(y=>r[y*4+S]).sort((y,x)=>y-x)[m.length>>1]),v=(S,y,x,w)=>Math.abs(r[S*4]-y)+Math.abs(r[S*4+1]-x)+Math.abs(r[S*4+2]-w),M=e*3,_=S=>{f[S]=1,p[b++]=S};for(let S of m)!f[S]&&(r[S*4+3]<20||v(S,...g)<M*1.6)&&_(S);for(let S=0;S<b;S++){let y=p[S],x=y%t,w=r[y*4],I=r[y*4+1],A=r[y*4+2];for(let C of[x>0?y-1:-1,x<t-1?y+1:-1,y-t,y+t])C>=0&&C<t*n&&!f[C]&&(r[C*4+3]<20||v(C,...g)<M*1.6&&v(C,w,I,A)<M*.5+6)&&_(C)}for(let S=0;S<b;S++)r[p[S]*4+3]=0}let a=t,o=n,c=-1,l=-1,h=new Map;for(let f=0;f<n;f++)for(let p=0;p<t;p++){let b=(f*t+p)*4;if(r[b+3]<100||(p<a&&(a=p),p>c&&(c=p),f<o&&(o=f),f>l&&(l=f),(p+f)%3))continue;let m=r[b]>>5<<6|r[b+1]>>5<<3|r[b+2]>>5,g=h.get(m)||[0,0,0,0];g[0]++,g[1]+=r[b],g[2]+=r[b+1],g[3]+=r[b+2],h.set(m,g)}if(c<a)return null;let u=document.createElement("canvas");u.width=c-a+1,u.height=l-o+1,u.getContext("2d").putImageData(s,-a,-o);let d=[...h.values()].sort((f,p)=>p[0]-f[0])[0]||[1,200,200,200];return{canvas:u,color:"#"+[1,2,3].map(f=>Math.round(d[f]/d[0]).toString(16).padStart(2,"0")).join("")}}var Ja=(i,e="image/webp",t=.9)=>new Promise(n=>i.toBlob(n,e,t));function Za(i,e=120){let t=document.createElement("canvas"),n=e/Math.max(i.width,i.height);return t.width=Math.max(1,i.width*n),t.height=Math.max(1,i.height*n),t.getContext("2d").drawImage(i,0,0,t.width,t.height),t.toDataURL("image/webp",.8)}var Pt=i=>document.querySelector(i);function U(i,e={},...t){let n=document.createElement(i);for(let[s,r]of Object.entries(e))s.startsWith("on")?n.addEventListener(s.slice(2),r):s==="fondo"?n.style.background=r:s in n&&s!=="list"?n[s]=r:r!==!1&&n.setAttribute(s,r);return n.append(...t.flat().filter(s=>s!=null&&s!==!1)),n}var Mb,At=i=>{let e=Pt("#aviso");e.textContent=i,e.classList.add("ver"),clearTimeout(Mb),Mb=setTimeout(()=>e.classList.remove("ver"),3200)},yn=Pt("#lienzo"),Ap=matchMedia("(pointer:coarse)").matches,vn=new Oh({canvas:yn,antialias:!0,preserveDrawingBuffer:!1});vn.setPixelRatio(Math.min(devicePixelRatio,2));vn.toneMapping=ic;vn.shadowMap.enabled=!0;vn.shadowMap.type=Ir;vn.shadowMap.autoUpdate=!1;vn.localClippingEnabled=!0;var ii=new Ws;ii.background=new Ae("#e6eaee");ii.fog=new Ro("#e6eaee",28,42);var sE=new Ua(vn);ii.environment=sE.fromScene(new Hh,.04).texture;ii.environmentIntensity=.5;var Ib=new Ea("#ffffff","#e6e2dc",.62);ii.add(Ib);var Os=new Yi("#fffaf2",1.45);Os.castShadow=!0;Os.shadow.mapSize.setScalar(Ap?2048:4096);Object.assign(Os.shadow.camera,{left:-11,right:11,top:12,bottom:-12,near:1,far:40});Os.shadow.bias=-4e-4;Os.shadow.normalBias=.02;Os.shadow.radius=3;ii.add(Os);var It=new Xt(38,1,.05,120),_n=new Gh(It,yn);Object.assign(_n,{enableDamping:!0,dampingFactor:.12,maxPolarAngle:Math.PI*.49,minDistance:2,maxDistance:32,screenSpacePanning:!1,zoomToCursor:!0});var cn=F0();ii.add(cn.raiz);var Su=new lt;ii.add(Su);var Rp=!0,tn=i=>{Rp=!0,i&&(vn.shadowMap.needsUpdate=!0)};_n.addEventListener("change",()=>tn());var Wr=()=>({v:1,paredes:{},suelos:{},techos:{},comunes:{},cerradas:[],items:[]}),Lb=()=>({...Wr(),items:[...z0(),...G0()]});function Fp(i){return i={cosas:[],acabados:[],fav:[],colores:[],...i},i.cosas.forEach((e,t)=>{e.id||=e.archivo||"cosa"+t}),i}var He=Wr(),ln=Fp(null),vt,Fs={},wu=!1,ct={ver:"b",corte:2.7,nombres:!0,andando:!1},Fe=null,Us=[],jr=[],Fi="",Hr=new Map;function Mn(){let i=JSON.stringify(He);i!==Fi&&(Us.push(Fi),Us.length>80&&Us.shift(),jr.length=0,Fi=i,Eu(),ro())}function yu(i,e){i.length&&(e.push(Fi),Fi=i.pop(),He=JSON.parse(Fi),Pu()&&(Fi=JSON.stringify(He)),Fe?.que==="mueble"&&!Jn(Fe.id)&&(Fe=null),os(),Eu(),ro())}function Eu(){Pt("#deshacer").disabled=!Us.length,Pt("#rehacer").disabled=!jr.length}var Jn=i=>He.items.find(e=>e.id===i),Pc,eo=!1,wp=!1,cr=!1,to=(i,e)=>{let t=Pt("#guardado");t.textContent=i,t.className=e?"mal":""};function ro(i=700){wu&&(cr=!0,to("Guardando\u2026"),clearTimeout(Pc),Pc=setTimeout(Tu,i))}var Ic;function Fc(){wu&&(clearTimeout(Ic),Ic=setTimeout(Db,700))}function Db(i){clearTimeout(Ic),Ic=0,vt.escribe("vista",{...ct,cam:Np().p,obj:Np().o},{forzar:!0,...i}).catch(()=>{})}async function Tu(i={}){if(typeof i!="object"&&(i={}),eo){wp=!0;return}eo=!0,cr=!1;try{await vt.escribe("actual",{estado:He},i),to(vt.soloMemoria?"Sin guardar en este navegador":"Guardado",vt.soloMemoria)}catch(e){cr=!0,e instanceof ja?rE():e instanceof qa?(to("Sesi\xF3n caducada",!0),cs("Tu sesi\xF3n ha caducado","Entra otra vez para seguir. Lo que ya pon\xEDa \xABGuardado\xBB est\xE1 a salvo; el \xFAltimo cambio puede que no.",[["Entrar",()=>location.reload(),"primario"]])):(to("No se ha guardado. Reintentando\u2026",!0),clearTimeout(Pc),Pc=setTimeout(Tu,5e3))}eo=!1,wp&&(wp=!1,ro(50))}function rE(){to("Hay cambios de otro dispositivo",!0),cs("La casa ha cambiado en otro dispositivo","Alguien ha guardado cambios desde otro sitio mientras ten\xEDas esto abierto.",[["Quedarme con lo que veo aqu\xED",()=>Tu({forzar:!0})],["Cargar lo m\xE1s reciente",()=>{cr=!1,location.reload()},"primario"]])}document.addEventListener("visibilitychange",async()=>{if(wu){if(document.visibilityState==="hidden"){Ic&&Db({alSalir:!0}),cr&&(clearTimeout(Pc),Tu({alSalir:!0}));return}if(!(cr||eo||_t||en.open))try{let i=await vt.relee("actual");i?.nuevo&&!cr&&!eo&&!_t&&(i.acepta(),He={...Wr(),...i.datos.estado},Fi=JSON.stringify(He),Us.length=jr.length=0,Fe?.que==="mueble"&&!Jn(Fe.id)&&(Fe=null),os(),Eu(),At("He cargado los \xFAltimos cambios."))}catch{}}});addEventListener("beforeunload",i=>{(cr||eo)&&i.preventDefault()});function os(){cn.pintar(He),Nb(),Ui(),Qt(),tn(!0)}var aE=({id:i,x:e,y:t,z:n,rot:s,planta:r,fijo:a,obra:o,nombre:c,cosa:l,espera:h,...u})=>JSON.stringify(u);function Nb(){let i=new Set(He.items.map(e=>e.id));for(let[e,t]of Hr)i.has(e)||(t.g.removeFromParent(),Hr.delete(e));for(let e of He.items){let t=Hr.get(e.id),n=aE(e);t||(t={g:new lt},t.g.userData={pick:"mueble",id:e.id},Su.add(t.g),Hr.set(e.id,t)),t.clave!==n&&(t.clave=n,e.tipo==="propio"?(t.g.children.length||t.g.add(oE(e)),_b(e,vt).then(s=>{t.clave===n&&(t.g.clear(),t.g.add(s),Ui(),tn(!0))}).catch(()=>At(`No he podido cargar \xAB${e.nombre}\xBB.`))):(t.g.traverse(s=>s.geometry?.dispose()),t.g.clear(),t.g.add(Lf(e)))),io(e)}Au()}var oE=i=>{let e=new ot(new Yt(i.w,i.h,i.d),new Vt({color:"#c8d0dc",transparent:!0,opacity:.5}));return e.position.y=i.h/2,e};function io(i){let e=Hr.get(i.id)?.g;e&&(e.position.set(i.x,Pn[i.planta]+i.y,i.z),e.rotation.y=i.rot*Math.PI/180)}var Sb=(i,e)=>i<1.5&&e>.6;function Au(){let i=ct.andando,e=i?"todo":ct.ver,{b:t,p:n}=cn.plantas;n.raiz.visible=e!=="b",t.raiz.visible=!0;for(let[s,r]of Object.entries(t.habs))r.visible=e!=="p"||s==="salon";for(let s of t.huecos.children)s.visible=e!=="p"||Sb(s.position.x,s.position.z);t.cortes.visible=e==="b",n.cortes.visible=e!=="b"&&!i,t.fachada.visible=n.fachada.visible=e==="todo",t.techos.visible=n.techos.visible=i,ii.fog.far=i?60:48,ii.fog.near=34,i?Os.position.set(9,13,6):Os.position.set(-11,13,5),Ib.intensity=i?1.5:1.15,cn.sombras(i),cn.altura("b",i||e!=="b"?9:ct.corte),cn.altura("p",i||e!=="p"?9:ct.corte);for(let s of He.items){let r=Hr.get(s.id);r&&(r.g.visible=s.planta==="p"?e!=="b":e!=="p"||Sb(s.x,s.z))}tn(!0)}var as=new qh(new Or,new Ga({color:"#2347d9",linewidth:3,depthTest:!1,transparent:!0}));as.renderOrder=9;as.frustumCulled=!1;ii.add(as);function Ui(){let i=[],e=(t,n)=>i.push(...t,...n);if(Fe?.que==="pared"){let t=is(Fe.id).panos.find(c=>c.id===Fe.id),n=Pn[is(Fe.id).planta],s=is(Fe.id).planta,r=n+(t.y0||0)+.01,a=n+Math.min(t.alto||Gt.alto[s],cn.alturas[s])-.01,o=(c,l)=>[c[0]+t.n[0]*.01,l,c[1]+t.n[1]*.01];e(o(t.a,r),o(t.b,r)),e(o(t.b,r),o(t.b,a)),e(o(t.b,a),o(t.a,a)),e(o(t.a,a),o(t.a,r))}else if(Fe?.que==="suelo"||Fe?.que==="techo"){let t=wn[Fe.id],n=Pn[t.planta]+(Fe.que==="techo"?Gt.alto[t.planta]-.01:.02);t.contorno.forEach((s,r)=>{let a=t.contorno[(r+1)%t.contorno.length];e([s[0],n,s[1]],[a[0],n,a[1]])})}else if(Fe?.que==="mueble"){let t=Jn(Fe.id);if(t){let n=t.rot*Math.PI/180,s=t.w/2+.02,r=t.d/2+.02,a=Pn[t.planta]+t.y+.015,o=a+t.h,c=(h,u,d)=>[t.x+h*Math.cos(n)+u*Math.sin(n),d,t.z-h*Math.sin(n)+u*Math.cos(n)],l=[[-s,-r],[s,-r],[s,r],[-s,r]];l.forEach((h,u)=>{let d=l[(u+1)%4];e(c(...h,a),c(...d,a)),e(c(...h,o),c(...d,o)),e(c(...h,a),c(...h,o))})}}as.visible=i.length>0,i.length&&(as.geometry.dispose(),as.geometry=new Or().setPositions(i)),tn()}function ao(i){Fe=i;let e=i&&(i.que==="pared"?is(i.id):i.que==="suelo"?wn[i.id]:i.que==="mueble"&&Jn(i.id)?Dc(Jn(i.id).planta,Jn(i.id).x,Jn(i.id).z):null);e&&(bu=e.id==="vacio"?"salon":e.id),i&&document.body.classList.remove("catalogo"),Ui(),Qt()}var Lc=new $o,wb=new ne,cE=i=>{for(;i;i=i.parent)if(!i.visible)return!1;return!0};function Up(i,e){return wb.set(i/innerWidth*2-1,1-e/innerHeight*2),Lc.setFromCamera(wb,It),Lc}function lE(i){for(;i;i=i.parent)if(i.userData.pick)return i;return null}function Op(i,e,t){Up(i,e);for(let n of Lc.intersectObjects([cn.raiz,Su],!0)){if(!cE(n.object)||n.object.material?.transparent)continue;let s=lE(n.object);if(!s){if(n.object===cn.terreno)return null;continue}let r=s.userData.planta;if(!(s.userData.pick!=="mueble"&&s.userData.pick!=="suelo"&&r&&n.point.y>cn.cortes[r].constant)&&!(t&&!t(s.userData)))return{que:s.userData.pick,id:s.userData.id,planta:r,punto:n.point}}return null}var _t=null,Cp=new Set;yn.addEventListener("pointerdown",i=>{if(Cp.add(i.pointerId),yn.focus({preventScroll:!0}),Cp.size>1){Fb(),_t=null,_n.enabled=!ct.andando;return}if(i.button)return;let e=Op(i.clientX,i.clientY);_t={x:i.clientX,y:i.clientY,t:e,px:i.clientX,py:i.clientY};let t=e?.que==="mueble"?Jn(e.id):null;if(t&&!t.fijo&&(i.pointerType==="mouse"||Fe?.id===t.id)){let n=new un(new R(0,1,0),-e.punto.y);_t.it=t,_t.plano=n,_t.dx=t.x-e.punto.x,_t.dz=t.z-e.punto.z,_t.dy=e.punto.y-Pn[t.planta]-t.y,_n.enabled=!1}},!0);yn.addEventListener("pointermove",i=>{if(!_t){if(i.pointerType==="mouse"&&!i.buttons){let e=Op(i.clientX,i.clientY);yn.style.cursor=e?.que==="mueble"&&!Jn(e.id)?.fijo?"grab":e?"pointer":""}return}!_t.mueve&&Math.hypot(i.clientX-_t.x,i.clientY-_t.y)<6||(!_t.mueve&&_t.it&&(Fe={que:"mueble",id:_t.it.id},yn.setPointerCapture(i.pointerId),yn.style.cursor="grabbing"),_t.mueve=!0,_t.it?uE(i):ct.andando&&(zn.a+=(i.clientX-_t.px)*.0045,zn.b=Math.max(-1.3,Math.min(1.3,zn.b+(i.clientY-_t.py)*.0045)),ex()),_t.px=i.clientX,_t.py=i.clientY)});function Fb(){_t?.it&&_t.mueve&&(Mn(),Qt())}function Ub(i){if(Cp.delete(i.pointerId),!_t)return;let e=_t;e.mueve?Fb():i.type==="pointerup"&&ao(e.t?{que:e.t.que,id:e.t.id}:null),_t=null,_n.enabled=!ct.andando,yn.style.cursor=""}yn.addEventListener("pointerup",Ub);yn.addEventListener("pointercancel",Ub);var qr=i=>i.tipo==="propio"?i.modo==="cuadro":!!Bn[i.tipo].pared,Pp=i=>!!Bn[i.tipo]?.techo,hE=i=>{let e=i.rot*Math.PI/180,t=Math.abs(Math.cos(e)),n=Math.abs(Math.sin(e));return[(i.w*t+i.d*n)/2,(i.w*n+i.d*t)/2]};function uE(i){let e=_t.it;if(qr(e)){let t=Op(i.clientX,i.clientY,n=>n.pick==="pared");t&&Ob(e,t.id,t.punto,t.punto.y-Pn[is(t.id).planta]-_t.dy)}else{Up(i.clientX,i.clientY);let t=Lc.ray.intersectPlane(_t.plano,new R);if(!t)return;let n=t.x+_t.dx,s=t.z+_t.dz,r=Math.hypot(n,s);r>16&&(n*=16/r,s*=16/r),i.altKey||([n,s]=dE(e,n,s)),e.x=+n.toFixed(3),e.z=+s.toFixed(3)}io(e),Ui(),tn(!0)}function dE(i,e,t){let[n,s]=hE(i),r=.1,a=.1,o=e,c=t;for(let l of Gt.habitaciones)if(l.planta===i.planta)for(let h of l.panos){let[u,d]=[h.a[0],h.b[0]].sort((b,m)=>b-m),[f,p]=[h.a[1],h.b[1]].sort((b,m)=>b-m);if(h.n[0]&&t>f-.1&&t<p+.1){let b=h.a[0]+h.n[0]*(n+.005);Math.abs(b-e)<r&&(r=Math.abs(b-e),o=b)}if(h.n[1]&&e>u-.1&&e<d+.1){let b=h.a[1]+h.n[1]*(s+.005);Math.abs(b-t)<a&&(a=Math.abs(b-t),c=b)}}return[o,c]}function Ob(i,e,t,n){let s=is(e),r=s.panos.find(l=>l.id===e),a=Math.hypot(r.b[0]-r.a[0],r.b[1]-r.a[1]),o=[(r.b[0]-r.a[0])/a,(r.b[1]-r.a[1])/a],c=(t.x-r.a[0])*o[0]+(t.z-r.a[1])*o[1];c=a>i.w?Math.min(a-i.w/2,Math.max(i.w/2,c)):a/2,i.planta=s.planta,i.x=+(r.a[0]+o[0]*c+r.n[0]*(i.d/2+.004)).toFixed(3),i.z=+(r.a[1]+o[1]*c+r.n[1]*(i.d/2+.004)).toFixed(3),i.y=+Math.max(r.y0||0,Math.min((r.alto||Gt.alto[s.planta])-i.h,n)).toFixed(3),i.rot=Math.round(Math.atan2(r.n[0],r.n[1])*180/Math.PI+360)%360}var gu=(i,e,t)=>{let n=!1;for(let s=0,r=i.length-1;s<i.length;r=s++)i[s][1]>t!=i[r][1]>t&&e<(i[r][0]-i[s][0])*(t-i[s][1])/(i[r][1]-i[s][1])+i[s][0]&&(n=!n);return n},Dc=(i,e,t)=>Gt.habitaciones.find(n=>n.planta===i&&gu(n.contorno,e,t)),bu=null;function fE(i){if(!ct.andando&&It.position.distanceTo(_n.target)>14){let t=wn[bu&&wn[bu].planta===i?bu:i==="b"?"salon":"despacho"],n=t.contorno.map(a=>a[0]),s=t.contorno.map(a=>a[1]),r=a=>(Math.min(...a)+Math.max(...a))/2;if(Dc(i,r(n),r(s))===t)return new R(r(n),Pn[i],r(s))}Up(...Mu()?[(276+innerWidth)/2,innerHeight/2]:[innerWidth/2,innerHeight*.45]);let e=Lc.ray.intersectPlane(new un(new R(0,1,0),-Pn[i]),new R);if(ct.andando&&(!e||e.distanceTo(It.position)>3)){let t=It.getWorldDirection(new R).setY(0).normalize();return It.position.clone().addScaledVector(t,2)}return e&&Dc(i,e.x,e.z)?e:new R(...i==="b"?[-1.3,0,4.2]:[-1.3,0,2])}var pE=()=>ct.andando?zn.pl:ct.ver==="p"?"p":"b";function Ip(i){let e=pE(),t=fE(e);if(i.planta=e,i.x=+t.x.toFixed(3),i.z=+t.z.toFixed(3),qr(i)){let o=function(u){return(u.n[0]*s.x+u.n[1]*s.z<0?10:0)+r(u)-u.huecos.reduce((d,f)=>d+f[1]-f[0],0)},n=Dc(e,t.x,t.z)||wn[e==="b"?"salon":"despacho"],s=It.getWorldDirection(new R),r=u=>Math.hypot(u.b[0]-u.a[0],u.b[1]-u.a[1]),a=[...n.panos].sort((u,d)=>o(d)-o(u))[0],c=[0,0],l=0;for(let u of[...a.huecos,[r(a),r(a)]])u[0]-l>c[1]-c[0]&&(c=[l,u[0]]),l=u[1];let h=(c[0]+c[1])/2/r(a);Ob(i,a.id,{x:a.a[0]+(a.b[0]-a.a[0])*h,z:a.a[1]+(a.b[1]-a.a[1])*h},i.y||1.2)}else Pp(i)&&(i.y=+(Gt.alto[e]-i.h).toFixed(3));He.items.push(i),Fe={que:"mueble",id:i.id},document.body.classList.remove("catalogo"),os(),Mn()}var Eb=[["Blanco roto","#f4f2ee"],["Lino","#e8dfd0"],["Arena","#d8c7ab"],["Greige","#c4bbae"],["Gris perla","#d5d8da"],["Piedra","#9a9c98"],["Grafito","#4a4d51"],["Negro","#1f2123"],["Roble","#b98a5b"],["Salvia","#a9b7a0"],["Oliva","#75795a"],["Verde bosque","#34493f"],["Azul niebla","#b3c5d0"],["Petr\xF3leo","#2f5d68"],["Marino","#26364f"],["Terracota","#c06c4c"],["Rosa empolvado","#dcb8ac"],["Mostaza","#cf9f3f"]];function no(i,e){let t=U("div"),n=U("input",{type:"text",value:i,maxLength:7,"aria-label":"C\xF3digo de color"}),s=U("input",{type:"color",value:i,"aria-label":"Elegir cualquier color"}),r=U("div",{className:"colores"}),a=U("button",{type:"button",onclick:()=>{let d=s.value;Oi(f=>{f.colores=f.colores.includes(d)===c?f.colores.filter(p=>p!==d):f.colores,!c&&!f.colores.includes(d)&&f.colores.push(d)}),l()}}),o=[],c=!1,l=()=>{let d=[...Eb,...ln.colores.map(f=>["Mi color "+f,f])];o=d.map(([f,p])=>U("button",{type:"button",title:f,"aria-label":f,fondo:p,onclick:()=>u(p,!0)})),o.forEach((f,p)=>{f.dataset.c=d[p][1]}),r.replaceChildren(...o),h(s.value)},h=d=>{let f=t.closest("details")?.querySelector(":scope>summary>i");f&&(f.style.background=d),o.forEach(p=>{p.className=p.dataset.c===d?"si":""}),c=ln.colores.includes(d),a.textContent=c?"Quitar de mis colores":"Guardar color",a.hidden=!c&&Eb.some(p=>p[1]===d)},u=(d,f)=>{s.value=n.value=d,h(d),e(d),tn(),f&&Mn()};return s.addEventListener("input",()=>u(s.value)),s.addEventListener("change",()=>u(s.value,!0)),n.addEventListener("change",()=>{let d=n.value.trim().toLowerCase();d[0]!=="#"&&(d="#"+d),/^#[0-9a-f]{6}$/.test(d)?u(d,!0):n.value=s.value}),t.append(r,U("div",{className:"libre"},s,n,a)),l(),t}var Ep=new Set;function xu(i,e,...t){let n=U("details",{open:Ep.has(i)},U("summary",{},e&&U("i",{fondo:e}),i),...t);return n.addEventListener("toggle",()=>{n.open?Ep.add(i):Ep.delete(i)}),n}function $a(i,e,t,n,s={}){let r=Kh(i,e),a=U("div",{className:"editor"}),o=d=>t[d]?.color||(typeof e=="string"?e:e?.c)||"#f4f2ee",c=(d,f,p)=>{r={...r,...d},n(s.simple&&r.t==="liso"&&!r.p?r.c:structuredClone(r),d),tn(),f&&Mn(),p&&u()},l=(d,f,p)=>c({t:r.t,p:{...r.p,...d}},f,p),h=d=>c({t:"mia",c:"#ffffff",p:structuredClone(d.p)},!0,!0);function u(){let d=kb(Object.entries(t).map(([v,M])=>[v,M.nombre]),r.t,v=>c({t:v,p:void 0,...r.t==="mia"||t[v].color?{c:o(v)}:{}},!0,!0)),f=U("div",{className:"mios"},ln.acabados.map(v=>U("button",{type:"button",title:v.nombre,"aria-label":v.nombre,"aria-pressed":String(r.t==="mia"&&r.p?.img===v.p.img),onclick:()=>h(v)},U("img",{src:v.mini,alt:""})))),p=U("button",{type:"button",className:"ancho",onclick:()=>Iu("acabado",h)},"Subir patr\xF3n o baldosa"),b=[d,U("h3",{},"Mis patrones y baldosas"),f,p],m=[],g=[U("h3",{},r.t==="mia"?"Te\xF1ir (en blanco, como en la foto)":"Color"),no(r.c,v=>c({c:v}))];if(s.simple?m.push(...g,xu(s.titulo||"Material y patr\xF3n",null,...b)):t===nr?m.push(U("h3",{},"Material"),...b,...g):m.push(...g,U("h3",{},"Acabado"),...b),Af(r.t)){let v=xc(r),M=(y,x,w)=>U("label",{},y,U("input",{type:"number",min:x==="jm"?0:.5,max:w,step:"any",value:+(+v[x]).toFixed(1),onchange:I=>{let A=+I.target.value;A>=(x==="jm"?0:.5)&&A<=w?l({[x]:A},!0):I.target.value=xc(r)[x]}})),_=U("select",{"aria-label":"Colocaci\xF3n",onchange:()=>l({col:_.value},!0,!0)},Object.entries(Tf).filter(([y])=>y!=="espejo"||r.t==="mia").map(([y,x])=>U("option",{value:y,selected:y===v.col},x)));m.push(U("h3",{},"Piezas y juntas"),U("div",{className:"medidas"},M("Ancho (cm)","w",400),M("Alto (cm)","h",400),M("Junta (mm)","jm",50)),U("label",{className:"sep"},"Colocaci\xF3n",_),U("label",{className:"marca"},U("input",{type:"checkbox",checked:v.giro===45,onchange:y=>l({giro:y.target.checked?45:0},!0)}),"En diagonal"),xu("Color de las juntas",v.jc,no(v.jc,y=>l({jc:y}))),(r.t==="hidraulico"||v.col==="damero")&&xu("Segundo color",Va(r),no(Va(r),y=>l({c2:y}))));let S=r.t==="mia"&&ln.acabados.find(y=>y.p.img===r.p?.img);S&&m.push(U("div",{className:"fila aparte"},U("button",{type:"button",onclick:()=>{Oi(y=>{let x=y.acabados.find(w=>w.id===S.id);x&&(x.p=structuredClone(r.p))}),At("Guardado con estas medidas y juntas.")}},"Guardar as\xED"),mE("Quitar de la lista",()=>{Oi(y=>{y.acabados=y.acabados.filter(x=>x.id!==S.id)}),u()})))}else["madera","espiga","rayas","lamas"].includes(r.t)&&m.push(U("label",{className:"marca"},U("input",{type:"checkbox",checked:r.p?.giro===90,onchange:v=>l({giro:v.target.checked?90:0},!0)}),"Girar el dibujo 90\xB0"));a.replaceChildren(...m.filter(Boolean))}return u(),a}function mE(i,e){let t=U("button",{type:"button",className:"peligro",onclick:()=>{t.dataset.seguro?e():(t.dataset.seguro=1,t.textContent="\xBFSeguro?")}},i);return t}var Vr="esta";function Bb(i,e,t){return U("div",{className:"fila"},i.map(([n,s])=>U("button",{"aria-pressed":String(n===e),onclick:()=>t(n)},s)))}var mu=(i,e)=>{let t=i==="pared"?is(e):wn[e],n=Object.keys({pared:cn.panos,suelo:cn.suelos,techo:cn.techos}[i]);if(Vr==="esta")return[e];let s=a=>i==="pared"?is(a):wn[a];if(Vr==="casa")return n;if(Vr==="planta")return n.filter(a=>s(a).planta===t.planta);let r=t.id==="salon"||t.id==="vacio"?["salon","vacio"]:[t.id];return n.filter(a=>r.includes(s(a).id))};function Qt(){let i=Pt("#ficha"),e=i.scrollTop;if(i.replaceChildren(),i.hidden=!Fe,document.body.classList.toggle("conficha",!!Fe),!Fe)return;let t=(s,r)=>i.append(U("header",{},U("h2",{},s,r&&U("small",{},r)),U("button",{className:"icono","aria-label":"Cerrar",onclick:()=>ao(null)},"\u2715"))),n=s=>i.append(U("h3",{},s));if(Fe.que==="pared"){let s=is(Fe.id),r=s.panos.find(o=>o.id===Fe.id),a=He.paredes[Fe.id]||{t:"liso",c:Wa};t("Pared",`${s.nombre}, ${Math.hypot(r.b[0]-r.a[0],r.b[1]-r.a[1]).toFixed(2).replace(".",",")} m`),n("Aplicar a"),i.append(Tp([["esta","Esta pared"],["hab","Habitaci\xF3n"],["planta","Planta"],["casa","Casa"]])),i.append($a(He.paredes[Fe.id],a,sr,(o,c)=>{for(let l of mu("pared",Fe.id))He.paredes[l]={...a,...He.paredes[l],...structuredClone(c)};cn.pintar(He)})),He.paredes[Fe.id]&&i.append(U("div",{className:"fila aparte"},U("button",{onclick:()=>{for(let o of mu("pared",Fe.id))delete He.paredes[o];cn.pintar(He),Mn(),Qt(),tn()}},"Volver a blanco")))}else if(Fe.que==="suelo"){let s=wn[Fe.id],r=He.suelos[Fe.id]||Pf(Fe.id);t("Suelo",`${s.nombre}, ${s.area.toFixed(1).replace(".",",")} m\xB2`),n("Aplicar a"),i.append(Tp([["esta","Esta habitaci\xF3n"],["planta","Planta"],["casa","Casa"]])),i.append($a(r,r,nr,a=>{for(let o of mu("suelo",Fe.id))He.suelos[o]=structuredClone(a);cn.pintar(He)}))}else if(Fe.que==="techo")t("Techo",wn[Fe.id].nombre),n("Aplicar a"),i.append(Tp([["esta","Este techo"],["planta","Planta"],["casa","Casa"]])),i.append($a(He.techos[Fe.id],"#fbfaf8",sr,s=>{for(let r of mu("techo",Fe.id))He.techos[r]=structuredClone(s);cn.pintar(He)},{simple:1}));else if(Fe.que==="mueble")gE(i,t,n);else{let s={fachada:["Fachada","#efece6"],carpinteria:["Ventanas y barandillas","#2f3336"],escalera:["Escalera","#c9a57b"],puerta:["Puertas","#f1efea"]}[Fe.que],r=Fe.que==="puerta"?"puertas":Fe.que;if(t(...Fe.que==="puerta"?["Puerta","El color vale para todas las puertas"]:[s[0]]),Fe.que==="puerta"&&Fe.id!=="puertas"){let c=He.cerradas.includes(Fe.id);i.append(U("div",{className:"fila"},U("button",{onclick:()=>{He.cerradas=c?He.cerradas.filter(l=>l!==Fe.id):[...He.cerradas,Fe.id],cn.pintar(He),Mn(),Qt(),tn(!0)}},c?"Abrir":"Cerrar")))}let a={fachada:sr,escalera:nr,puertas:ir}[r],o=c=>{He.comunes[r]=c,cn.pintar(He)};a?i.append($a(He.comunes[r],s[1],a,o,{simple:1})):(n("Color"),i.append(no(He.comunes[r]||s[1],o)))}i.scrollTop=e}var Tp=i=>(i.some(([e])=>e===Vr)||(Vr="esta"),kb(i,Vr,e=>{Vr=e,Qt()}));function kb(i,e,t){let n=U("div");n.className="trozos";for(let s=0;s<i.length;s+=i.length===4?2:3)n.append(Bb(i.slice(s,s+(i.length===4?2:3)),e,t));return n}var zb=i=>i.nombre||Bn[i.tipo]?.nombre||"Mueble";function gE(i,e,t){let n=Jn(Fe.id);if(!n)return;let s=Bn[n.tipo];e(zb(n),Dc(n.planta,n.x,n.z)?.nombre);let r=h=>{Nb(),Ui(),h&&Mn()},a=ln.cosas.find(h=>h.id===n.cosa),o=a?"cosa:"+a.id:n.tipo!=="propio"?"tipo:"+n.tipo:null;if(/^https?:/.test(a?.url)&&i.append(U("p",{className:"tienda"},U("a",{href:a.url,target:"_blank",rel:"noopener noreferrer"},"Ver en la tienda"),a.precio&&` \xB7 ${a.precio}`)),a?.tarea?i.append(U("p",{className:"claude"},U("b",{},"Claude lo est\xE1 construyendo"),Dp[a.tarea]==="cola"?"En cola. ":"Tarda unos minutos. ","Puedes seguir con otra cosa o cerrar: aparecer\xE1 solo.")):a?.error&&i.append(U("p",{className:"claude mal"},U("b",{},"Claude no ha podido"),a.error),U("div",{className:"fila"},U("button",{onclick:()=>jb(a,a.pedido)},"Volver a intentarlo"))),i.append(U("label",{className:"marca"},U("input",{type:"checkbox",checked:!!n.fijo,onchange:h=>{n.fijo=h.target.checked?1:0,Mn(),Qt()}}),"Bloqueado (no se mueve al arrastrar)")),!qr(n)){t("Girar");let h=U("input",{type:"range",min:0,max:359,value:n.rot,"aria-label":"Giro en grados",oninput:()=>{n.rot=+h.value,io(n),Ui(),tn(!0)},onchange:()=>Mn()});i.append(U("div",{className:"fila"},[[-90,"\u21BA 90\xB0"],[-15,"\u21BA 15\xB0"],[15,"\u21BB 15\xB0"],[90,"\u21BB 90\xB0"]].map(([u,d])=>U("button",{onclick:()=>{Lp(-u),h.value=n.rot}},d))),h)}t("Medidas (cm)");let c=n.tipo==="propio"&&n.modo!=="caja",l=U("div",{className:"medidas"},[["w","Ancho"],["d","Fondo"],["h","Alto"]].filter(([h])=>!(n.tipo==="propio"&&((n.modo==="recorte"||n.modo==="cuadro")&&h==="d"||n.modo==="alfombra"&&h==="h"))).map(([h,u])=>U("label",{},u,U("input",{type:"number",min:1,max:1200,step:1,value:Math.round(n[h]*100),onchange:d=>{let f=Math.min(12,Math.max(.01,d.target.value/100));if(!Number.isFinite(f))return Qt();let p=f/n[h];if(c)for(let b of["w","d","h"])n[b]=+Math.max(.005,n[b]*p).toFixed(4);else n[h]=f;Pp(n)&&(n.y=Gt.alto[n.planta]-n.h),r(!0),Qt()}}))));if(i.append(l),n.tipo==="propio"&&i.append(U("label",{className:"marca"},U("input",{type:"checkbox",checked:c,onchange:h=>{c=h.target.checked}}),"Mantener proporciones")),!Pp(n)){let h=U("input",{type:"range",min:0,max:Math.round(Gt.alto[n.planta]*100),value:Math.round(n.y*100),"aria-label":"Altura sobre el suelo",oninput:()=>{n.y=h.value/100,io(n),Ui(),u.textContent=`Altura sobre el suelo: ${h.value} cm`,tn(!0)},onchange:()=>Mn()}),u=U("h3",{},`Altura sobre el suelo: ${h.value} cm`);i.append(u,h)}if(s)for(let[h,u]of[["c1",["cama","cama1"].includes(n.tipo)?"Ropa de cama":"Color principal"],["c2","Color secundario"]])i.append(U("h2",{className:"parte"},u),$a(n[h],s.c[h==="c1"?0:1],ir,d=>{n[h]=d,r()},{simple:1,titulo:`Material y patr\xF3n (${h==="c1"?"principal":"secundario"})`}));else if(n.ext==="piezas"&&n.modo==="modelo"){let h=U("div");if(i.append(U("h3",{},"Colores y telas"),h),vb(n,vt).then(u=>h.replaceChildren(...Object.entries(u).map(([d,f])=>{let p=n.partes?.[d]||f.color,b=String(f.nombre||d).slice(0,30);return xu(b,Kh(p).c,$a(p,f.color,ir,m=>{n.partes={...n.partes,[d]:m},r()},{simple:1,titulo:`Tela o patr\xF3n: ${b.toLowerCase()}`}))}),...n.partes?[U("div",{className:"fila aparte"},U("button",{onclick:()=>{delete n.partes,r(!0),Qt()}},"Colores originales"))]:[])).catch(()=>{}),Fs.claude&&a&&!a.tarea){let u=U("textarea",{rows:3,maxLength:1e3,placeholder:"Por ejemplo: los brazos son m\xE1s finos y las patas, negras","aria-label":"Qu\xE9 hay que cambiar"});i.append(U("h3",{},"Pedir un cambio a Claude"),u,U("div",{className:"fila"},U("button",{onclick:d=>{u.value.trim()&&(d.target.disabled=!0,wE(a,n,u.value.trim()).catch(f=>{At(f.message),d.target.disabled=!1}))}},"Pedir cambio"),a.anterior&&U("button",{onclick:()=>EE(a,n)},"Modelo anterior")))}}else n.modo==="modelo"?(t("Te\xF1ir el modelo"),i.append(no(n.tinte||"#ffffff",h=>{n.tinte=h,r()})),n.tinte&&i.append(U("div",{className:"fila"},U("button",{onclick:()=>{delete n.tinte,r(!0),Qt()}},"Colores originales")))):n.modo==="caja"&&(t("Color de los lados"),i.append(no(n.c1,h=>{n.c1=h,r()})));i.append(U("h3",{},"Planta"),Bb([["b","Planta baja"],["p","Primera"]],n.planta,h=>{n.planta=h,ct.ver!=="todo"&&Qb(h),r(!0),Qt()})),i.append(U("h3",{}," "),U("div",{className:"fila"},o&&U("button",{onclick:()=>{Wb(o),Qt()}},ln.fav.includes(o)?"\u2605 Favorito":"\u2606 Favorito"),U("button",{onclick:()=>_E(n)},"Guardar en Mis cosas")),U("div",{className:"fila"},U("button",{onclick:Gb},"Duplicar"),U("button",{className:"peligro",onclick:Hb},"Quitar")))}function Lp(i){let e=Jn(Fe?.id);!e||qr(e)||(e.rot=(Math.round(e.rot+i)%360+360)%360,io(e),Ui(),Mn(),tn(!0))}function Gb(){let i=Jn(Fe?.id);if(!i)return;let e={...structuredClone(i),id:rr("silla","b",0,0).id,fijo:0,obra:0,x:i.x+(qr(i)?0:.4),z:i.z+(qr(i)?0:.4)};He.items.push(e),Fe={que:"mueble",id:e.id},os(),Mn()}function Hb(){Jn(Fe?.id)&&(He.items=He.items.filter(i=>i.id!==Fe.id),Fe=null,os(),Mn())}var en=Pt("#dialogo");function cs(i,e,t,n){en.replaceChildren(U("div",{className:"dlg"},U("h2",{},i),e&&U("p",{},e),n,t&&U("div",{className:"pie"},t.map(([s,r,a])=>U("button",{className:a||"",onclick:()=>{en.close(),r?.()}},s))))),en.open||en.showModal()}function _u(i,e){He={...Wr(),...structuredClone(i)},Pu(),Fe=null,os(),Mn(),At(e)}Pt("#vaciar").onclick=()=>{let i=(t,n,s)=>U("button",{onclick:async()=>{en.close();try{await bE()}catch{At("No he podido guardar la copia, as\xED que no he vaciado nada.");return}s()}},U("b",{},t),U("small",{},n)),e=t=>{He.items=t?[]:He.items.filter(n=>n.obra)};cs("Vaciar la casa","Antes guardo una copia en Versiones, por si quieres volver.",[["Cancelar"]],U("div",{className:"opciones"},i("Quitar los muebles","Se quedan la cocina, los ba\xF1os, los armarios y los colores.",()=>{e(),Fe=null,os(),Mn(),At("Muebles fuera. La copia est\xE1 en Versiones.")}),i("Quitar los muebles y los colores","Paredes en blanco y suelos como al principio. Se quedan cocina, ba\xF1os y armarios.",()=>{e(),_u({...Wr(),items:He.items},"Casa vac\xEDa. La copia est\xE1 en Versiones.")}),i("Vaciarlo todo","Solo paredes, puertas, ventanas y escalera.",()=>_u(Wr(),"Casa vac\xEDa. La copia est\xE1 en Versiones."))))};async function bE(){(He.items.length||Object.keys(He.paredes).length)&&await vt.guardaVersion({nombre:"Antes de vaciar",fecha:Date.now(),mini:Vb(),estado:He})}function Vb(){let i=as.visible;as.visible=!1,vn.render(ii,It);let e=document.createElement("canvas"),t=240,n=160;e.width=t,e.height=n;let s=Math.max(t/yn.width,n/yn.height);return e.getContext("2d").drawImage(yn,(t-yn.width*s)/2,(n-yn.height*s)/2,yn.width*s,yn.height*s),as.visible=i,tn(),e.toDataURL("image/webp",.75)}var Tb=i=>new Date(i).toLocaleString("es-ES",{day:"numeric",month:"short",hour:"2-digit",minute:"2-digit"});Pt("#versiones").onclick=async()=>{let i;try{i=await vt.versiones()}catch(o){return At(o.message)}let e=U("input",{type:"text",placeholder:"Por ejemplo: sal\xF3n verde",maxLength:60,"aria-label":"Nombre de la versi\xF3n"}),t=async o=>{let c={id:o?.id,nombre:e.value.trim()||o?.nombre||"Versi\xF3n del "+Tb(Date.now()),fecha:Date.now(),mini:Vb()},l=He.version;c.id||(delete c.id,c.id=lr()+lr()),He.version=c.id;try{await vt.guardaVersion({...c,estado:He}),Fi=JSON.stringify(He),ro(),en.close(),At(o?`\xAB${c.nombre}\xBB actualizada con la casa como est\xE1 ahora.`:"Versi\xF3n guardada.")}catch(h){l?He.version=l:delete He.version,At(h.message||"No se ha podido guardar.")}},n=i.find(o=>o.id===He.version);e.addEventListener("keydown",o=>{o.key==="Enter"&&t()});let s=async o=>{try{let c=await vt.version(o.id);en.close(),_u({...c.estado,version:o.id},`Has abierto \xAB${o.nombre}\xBB.`)}catch{At("No he podido abrir esa versi\xF3n.")}},r=o=>{let c=U("button",{title:`Guardar la casa de ahora encima de \xAB${o.nombre}\xBB`,onclick:()=>{c.dataset.seguro?(c.disabled=!0,t(o).then(()=>{c.disabled=!1})):(c.dataset.seguro=1,c.textContent="\xBFReemplazar?")}},"Sobrescribir");return c},a=o=>{let c=U("button",{className:"peligro",onclick:async()=>{if(c.dataset.seguro)try{await vt.borraVersion(o.id),l.remove()}catch(h){At(h.message)}else c.dataset.seguro=1,c.textContent="\xBFSeguro?"}},"Borrar"),l=U("div",{className:"linea"},o.mini?.startsWith("data:image/")&&U("img",{src:o.mini,alt:""}),U("div",{},U("b",{},o.nombre),U("small",{},Tb(o.fecha))),U("button",{onclick:()=>s(o)},"Abrir"),r(o),c);return l};cs("Versiones","Guarda la casa como est\xE1 ahora en una versi\xF3n nueva, o encima de una que ya tengas. Al abrir una versi\xF3n sustituye a lo que ves; puedes volver con Deshacer.",[["Cerrar"]],U("div",{},U("div",{className:"junto"},e,U("button",{className:"primario",onclick:()=>t()},n?"Guardar como nueva":"Guardar versi\xF3n")),n&&U("p",{className:"claude"},U("b",{},`Est\xE1s en \xAB${n.nombre}\xBB`),U("button",{className:"ancho",onclick:()=>t({...n})},"Guardar los cambios en esta versi\xF3n")),U("div",{className:"lineas"},i.map(a),U("div",{className:"linea"},U("div",{},U("b",{},"Como en el plano"),U("small",{},"La distribuci\xF3n que dibuj\xF3 el estudio")),U("button",{onclick:()=>{en.close(),_u(Lb(),"Distribuci\xF3n del plano.")}},"Abrir")))))};var or="Sal\xF3n",xE={},vE=["Favoritos","Mis cosas",...new Set(Object.values(Bn).map(i=>i.grupo))];function oo(){Pt("#grupos").replaceChildren(...vE.map(s=>U("button",{role:"tab","aria-selected":String(s===or),onclick:()=>{or=s,oo()}},s)));let i=Pt("#lista");i.scrollTop=0;let e=(s,r,a,o,c)=>U("div",{className:"cosa"},U("button",{className:"poner",onclick:o},a&&U("img",{src:a,alt:""}),U("span",{},r),c&&U("small",{},c)),U("button",{className:"estrella","aria-pressed":String(ln.fav.includes(s)),"aria-label":`Favorito: ${r}`,onclick:()=>Wb(s)},ln.fav.includes(s)?"\u2605":"\u2606")),t=s=>e("tipo:"+s,Bn[s].nombre,yE(s),()=>Ip(rr(s,"b",0,0))),n=s=>e("cosa:"+s.id,s.nombre,s.mini,()=>Cu(s),s.tarea?"Claude est\xE1 en ello\u2026":s.error?"No ha salido":s.precio);if(or==="Favoritos"){let s=ln.fav.map(r=>{let[a,o]=[r.slice(0,4),r.slice(5)],c=a==="cosa"&&ln.cosas.find(l=>l.id===o);return a==="tipo"?Bn[o]&&t(o):c&&n(c)}).filter(Boolean);i.replaceChildren(...s.length?s:[U("p",{},"Toca la estrella de un mueble y lo tendr\xE1s aqu\xED a mano.")])}else or==="Mis cosas"?i.replaceChildren(...ln.cosas.length?ln.cosas.map(s=>{let r=n(s),a=U("button",{className:"quitar","aria-label":`Quitar ${s.nombre} de la lista`,onclick:()=>{if(!a.dataset.seguro){a.dataset.seguro=1,a.textContent="\xBFQuitar?";return}Oi(o=>{o.cosas=o.cosas.filter(c=>c.id!==s.id),o.fav=o.fav.filter(c=>c!=="cosa:"+s.id)})}},"\u2715");return r.append(a),r}):[U("p",{},"Aqu\xED se guarda lo que traigas de una tienda o subas: el sof\xE1 que has visto, una l\xE1mpara, un cuadro\u2026 Podr\xE1s ponerlo siempre que quieras.")]):i.replaceChildren(...Object.entries(Bn).filter(([,s])=>s.grupo===or).map(([s])=>t(s)))}var rs={e:new Ws,c:new Xt(28,1.3,.01,50)};rs.e.environment=ii.environment;{let i=new Yi("#fff",1.6);i.position.set(2,4,3),rs.e.add(i,new Ea("#fff","#ccc",.8))}function Uc(i,e=168,t=128,n=[.6,.45,1],s="image/webp"){rs.c.aspect=e/t,rs.c.updateProjectionMatrix();let r=new Wn(e,t,{samples:4}),a=new Kt().setFromObject(i),o=a.getBoundingSphere(new rn);rs.e.add(i),rs.c.position.copy(o.center).add(new R(...n).normalize().multiplyScalar(o.radius/Math.sin(.235))),rs.c.lookAt(o.center);let c=new Uint8Array(e*t*4),l=vn.getClearAlpha();vn.setClearAlpha(0),vn.setRenderTarget(r),vn.clear(),vn.render(rs.e,rs.c),vn.readRenderTargetPixels(r,0,0,e,t,c),vn.setRenderTarget(null),vn.setClearAlpha(l),rs.e.remove(i),r.dispose();let h=document.createElement("canvas");h.width=e,h.height=t;let u=h.getContext("2d"),d=u.createImageData(e,t);for(let f=0;f<t;f++)d.data.set(c.subarray((t-1-f)*e*4,(t-f)*e*4),f*e*4);for(let f=0;f<d.data.length;f+=4){let p=d.data[f+3]/255;for(let b=0;b<3;b++){let m=d.data[f+b]/255/(p||1);d.data[f+b]=255*(m<=.0031308?12.92*m:1.055*m**(1/2.4)-.055)}}if(s==="canvas"){let f=document.createElement("canvas");f.width=e,f.height=t;let p=f.getContext("2d");return u.putImageData(d,0,0),p.fillStyle="#fff",p.fillRect(0,0,e,t),p.drawImage(h,0,0),f}return u.putImageData(d,0,0),h.toDataURL(s,.85)}var yE=i=>xE[i]||=Uc(Lf(rr(i,"b",0,0))),Ab=Promise.resolve();function Oi(i){return i(ln),oo(),Ab=Ab.then(async()=>{for(let e=0;;e++)try{let t=Fp(await vt.lee("biblioteca"));return i(t),await vt.escribe("biblioteca",t),ln=t,!0}catch(t){if(!(t instanceof ja)||e>3)return At(t.message||"No se ha podido guardar en tu lista."),!1}})}var lr=()=>rr("silla","b",0,0).id;function Wb(i){let e=!ln.fav.includes(i);Oi(t=>{t.fav=t.fav.filter(n=>n!==i),e&&t.fav.unshift(i)})}var Ru=i=>Oi(e=>{e.cosas.some(t=>t.id===i.id)||e.cosas.unshift(structuredClone(i))});function _E(i){let e=Hr.get(i.id).g.clone(!0);e.position.set(0,0,0),e.rotation.set(0,0,0);let{w:t,d:n,h:s,tipo:r,modo:a,archivo:o,ext:c,c1:l,c2:h,partes:u,tinte:d}=i,f=ln.cosas.find(b=>b.id===i.cosa),p=structuredClone({id:lr(),nombre:zb(i),modo:r==="propio"?a:"mueble",tipo:r,archivo:o,ext:c,m:[t,n,s],c1:l,c2:h,partes:u,tinte:d,url:f?.url,precio:f?.precio,fotos:f?.fotos,mini:Uc(e)});if(f?.tarea)return At("Espera a que Claude lo termine.");Ru(p),i.cosa=p.id,Mn(),Qt(),At("Guardado en Mis cosas, con estas medidas y colores.")}function Cu(i){let[e,t,n]=i.m,s=r=>JSON.parse(JSON.stringify(r));i.modo==="mueble"?Ip(rr(i.tipo,"b",0,0,0,s({m:[e,t,n],c1:i.c1,c2:i.c2,nombre:i.nombre,cosa:i.id}))):Ip(s({id:lr(),tipo:"propio",modo:i.modo,archivo:i.archivo,ext:i.ext,nombre:i.nombre,planta:"b",x:0,y:i.modo==="cuadro"?1.2:0,z:0,rot:0,w:e,d:t,h:n,c1:i.c1,partes:i.partes,tinte:i.tinte,cosa:i.id,espera:i.tarea||i.error?"todo":void 0}))}var Dp={},Rb=0;async function jb(i,e){try{let t=await vt.pideMueble(e);return await Oi(n=>{let s=n.cosas.find(r=>r.id===i.id);s&&(s.tarea=t,s.pedido=e,delete s.error)}),Qt(),Oc(),!0}catch(t){return At(t.message||"No he podido ped\xEDrselo a Claude."),!1}}function Pu(){let i=0;for(let e of He.items){if(!e.espera)continue;let t=ln.cosas.find(n=>n.id===e.cosa);!t||t.tarea||t.error||t.modo!=="modelo"||(e.espera==="todo"&&([e.w,e.d,e.h]=t.m,e.nombre=t.nombre),e.modo="modelo",e.archivo=t.archivo,e.ext=t.ext,delete e.espera,i++)}return i}function ME(){Pu()?(Fi=JSON.stringify(He),os(),ro()):Qt()}function Oc(){clearTimeout(Rb),ln.cosas.some(i=>i.tarea)&&(Rb=setTimeout(SE,3e3))}async function SE(){try{for(let i of ln.cosas.filter(e=>e.tarea)){let e=i.tarea,t=await vt.mueble(e);if(t.estado==="cola"||t.estado==="trabajando"){Dp[e]!==t.estado&&(Dp[e]=t.estado,Jn(Fe?.id)?.cosa===i.id&&Qt());continue}let n={error:t.error||"No ha salido."};if(t.estado==="hecho")try{let s=await Cc(await vt.archivo(t.archivo),"piezas"),r=i.pedido?.medidas||[],a=t.medidas.map((o,c)=>r[c]||o);n={modo:"modelo",ext:"piezas",archivo:t.archivo,mini:Uc(s.objeto),m:i.pedido?.cambio?i.m:a,anterior:i.pedido?.cambio?i.archivo:void 0,error:void 0,...i.sinNombre&&{nombre:String(t.nombre||i.nombre).slice(0,40),sinNombre:void 0}}}catch(s){console.error(s),n={error:"El modelo ha llegado mal. Vuelve a intentarlo."}}for(;_t;)await new Promise(s=>setTimeout(s,300));await Oi(s=>{let r=s.cosas.find(a=>a.id===i.id);r&&r.tarea===e&&(Object.assign(r,n),delete r.tarea)}),ME(),At(n.error?`\xAB${i.nombre}\xBB: ${n.error}`:`Claude ha terminado \xAB${n.nombre||i.nombre}\xBB.`)}}catch(i){if(i instanceof qa)return}Oc()}var qb=async i=>{let e=Math.min(1,1100/Math.max(i.width,i.height)),t=document.createElement("canvas");t.width=Math.max(1,Math.round(i.width*e)),t.height=Math.max(1,Math.round(i.height*e));let n=t.getContext("2d");return n.fillStyle="#fff",n.fillRect(0,0,t.width,t.height),n.drawImage(i,0,0,t.width,t.height),vt.subeArchivo(await Ja(t,"image/jpeg",.88))};async function wE(i,e,t){let n=await Cc(await vt.archivo(e.archivo),"piezas"),s=await Promise.all([[.6,.4,1],[-.9,.5,-.7]].map(o=>qb(Uc(n.objeto,720,540,o,"canvas")))),r=e.archivo,a={nombre:i.nombre,medidas:[e.w,e.d,e.h],fotos:[...(i.fotos||[]).slice(0,3),...s],anterior:r,cambio:t};if(!await jb(i,a))throw new Error("No he podido ped\xEDrselo a Claude.");for(let o of He.items)o.cosa===i.id&&o.archivo===r&&(o.espera="forma");Mn(),Qt(),At("Claude est\xE1 con el cambio. Te aviso cuando acabe.")}function EE(i,e){let t=i.archivo,n=i.anterior;Oi(s=>{let r=s.cosas.find(a=>a.id===i.id);r&&r.archivo===t&&(r.archivo=n,r.anterior=t)});for(let s of He.items)s.cosa===e.cosa&&s.archivo===t&&(s.archivo=n,delete s.espera);os(),Mn()}var so=null;Pt("#subir").onclick=()=>Iu("mueble");Pt("#fichero").onchange=i=>{let e=[...i.target.files];i.target.value="",e.length&&Bp(e,so)};addEventListener("dragover",i=>i.preventDefault());addEventListener("drop",i=>{i.preventDefault();let e=[...i.dataTransfer?.files||[]];e.length&&Bp(e,en.open?so:null)});addEventListener("paste",i=>{let e=[...i.clipboardData?.files||[]];if(e.length)return i.preventDefault(),Bp(e,en.open?so:null);let t=i.clipboardData?.getData("text").trim();!en.open&&!i.target.matches?.("input,textarea")&&/^https?:\/\/\S+$/.test(t)&&Fs.enlaces&&Iu("mueble",null,t)});function Iu(i,e,t){so={que:i,alTener:e};let n=so,s=U("input",{type:"url",placeholder:"https://\u2026",value:t||"","aria-label":"Enlace del producto"}),r=U("p",{className:"fallo",role:"alert"}),a=U("button",{className:"primario",onclick:async()=>{let l=s.value.trim();if(!l)return s.focus();/^https?:/i.test(l)||(l="https://"+l),r.textContent="",a.disabled=!0,a.textContent="Leyendo la p\xE1gina\u2026";try{await RE(l,n)}catch(h){r.textContent=h.message||"No he podido leer ese enlace.",a.disabled=!1,a.textContent="Traer"}}},"Traer");s.addEventListener("keydown",l=>{l.key==="Enter"&&!a.disabled&&a.click()});let o=i==="mueble",c=Pt("#fichero");c.accept=o?"image/*,.glb,.gltf,.obj,.fbx,.stl":"image/*",c.multiple=o,cs(o?"A\xF1adir un mueble tuyo":"A\xF1adir un patr\xF3n o una baldosa",null,[["Cancelar"]],U("div",{},Fs.enlaces&&[U("label",{className:"campo"},o?"Enlace del producto en la tienda":"Enlace de la baldosa, el papel o la tela",U("div",{className:"junto"},s,a)),r,U("p",{className:"o"},"o")]||U("p",{className:"claude"},U("b",{},"Los enlaces a\xFAn no funcionan aqu\xED"),"Esta es la copia en un fichero. Para traer un producto con su enlace, o que Claude lo construya en 3D, hay que abrir la web publicada. Aqu\xED puedes subir una foto o un modelo 3D."),o&&Fs.claude&&U("button",{className:"ancho",onclick:TE},"Describirlo con palabras"),o&&Fs.claude&&U("p",{className:"o"},"o"),U("button",{className:"ancho",onclick:()=>c.click()},o?"Elegir fotos o un modelo 3D":"Elegir una foto"),U("p",{className:"sep"},o?Fs.claude?"Con un enlace, con fotos o con lo que le cuentes, Claude construye el mueble en 3D. Si tienes varias fotos (de frente, de lado), el\xEDgelas juntas. Tambi\xE9n valen modelos GLB, OBJ, FBX o STL.":"Valen fotos y modelos GLB, OBJ, FBX o STL.":"Vale la foto de una baldosa, un papel pintado, una tela o una madera, aunque est\xE9 algo torcida."))),t&&a.click()}function TE(){let i=U("textarea",{rows:5,maxLength:2e3,placeholder:"Por ejemplo: una mesa de comedor ovalada de nogal para seis, con una pata central de listones y el canto redondeado","aria-label":"C\xF3mo es el mueble"}),e=U("input",{type:"text",maxLength:40,placeholder:"Si lo dejas en blanco, se lo pone Claude"}),t=["Ancho","Fondo","Alto"].map(s=>kp(s,null)),n=U("button",{className:"primario",onclick:async()=>{let s=i.value.trim();if(!s)return i.focus();n.disabled=!0,n.textContent="Pidi\xE9ndolo\u2026";try{let r=e.value.trim(),a=t.map(([,m])=>Nc(m,null)),o=Yb.find(([m])=>m.test(s.toLowerCase()))?.[1],c=Bn[o]?.m||[1,1,1],l=a[0]||c[0],h=Math.max(.3,a[2]||c[2]),u=AE(r||s,l/h),d=await vt.subeArchivo(await Ja(u)),f={nombre:r,medidas:a,fotos:[],idea:s},p=await vt.pideMueble(f),b={id:lr(),nombre:r||(s.length>38?s.slice(0,37).trim()+"\u2026":s),sinNombre:!r||void 0,modo:"recorte",archivo:d,mini:Za(u),m:[l,.02,h].map(m=>+m.toFixed(3)),idea:s,pedido:f,tarea:p};if(!await Ru(b))throw new Error("No se ha podido guardar.");or="Mis cosas",oo(),en.close(),Cu(b),Oc(),At("Claude ya est\xE1 con \xE9l. Mientras tanto ver\xE1s un cartel en su sitio.")}catch(r){At(r.message||"No he podido ped\xEDrselo a Claude."),n.disabled=!1,n.textContent="Que lo construya Claude"}}},"Que lo construya Claude");cs("Describe el mueble","Cuenta qu\xE9 es, su forma, los materiales y los colores. Cuanto m\xE1s concreto, m\xE1s se parecer\xE1 a lo que imaginas.",null,U("div",{},U("label",{className:"campo"},"C\xF3mo es",i),U("label",{className:"campo"},"Nombre",e),U("div",{className:"medidas campo"},t.map(([s])=>s)),U("p",{className:"sep"},"En cm. Deja en blanco las que no sepas y Claude las calcular\xE1."),U("div",{className:"pie"},U("button",{onclick:()=>Iu("mueble")},"Atr\xE1s"),n))),i.focus()}function AE(i,e){e=Math.min(4,Math.max(.4,e));let t=document.createElement("canvas");t.width=Math.round(400*Math.sqrt(e)),t.height=Math.round(400/Math.sqrt(e));let n=t.getContext("2d"),s=t.width,r=t.height,a=Math.round(Math.min(s,r)/9);n.fillStyle="#e6ecfd",n.fillRect(0,0,s,r),n.strokeStyle="#2247d9",n.lineWidth=8,n.setLineDash([24,16]),n.strokeRect(10,10,s-20,r-20),n.fillStyle="#1b2430",n.textAlign="center",n.textBaseline="middle",n.font=`600 ${a}px Inter, sans-serif`;let o=[""];for(let c of i.split(/\s+/)){let l=(o.at(-1)+" "+c).trim();o.at(-1)&&n.measureText(l).width>s-60?o.push(c):o[o.length-1]=l}return o.length>4&&(o.length=4,o[3]+="\u2026"),o.forEach((c,l)=>n.fillText(c,s/2,r/2+(l-(o.length-1)/2)*a*1.25,s-50)),t}async function RE(i,e){let t=await vt.enlace(i),n=t.titulo.slice(0,40).trim()||"Mueble",s=()=>{if(!en.open||so!==e)throw new Error("Cancelado.")};if(t.modelo&&e.que==="mueble")try{let a=await vt.traer(t.modelo);return s(),await Kb(a,"glb",n,t)}catch(a){console.warn(a)}let r=(await Promise.allSettled(t.fotos.slice(0,5).map(async a=>pu(await vt.traer(a))))).filter(a=>a.status==="fulfilled").map(a=>a.value);if(s(),!r.length)throw new Error("No he podido bajar las fotos. Guarda una y s\xFAbela.");e.que==="acabado"?Zb(r,n,t,e.alTener):await Jb(r,n,t)}async function Bp(i,e){let t=i[0],n=fu(t.name),s=t.name.replace(/\.[^.]+$/,"").slice(0,40),r=i.find(a=>bb.includes(fu(a.name)));if(i.some(a=>a.size>6e7))return At("Ese archivo pesa m\xE1s de 60 MB. Prueba con uno m\xE1s ligero.");try{if(r&&e?.que!=="acabado")return await Kb(r,fu(r.name),r.name.replace(/\.[^.]+$/,"").slice(0,40));let a=await Promise.all(i.filter(o=>o.type.startsWith("image/")).slice(0,5).map(pu));if(!a.length)return At("No conozco ese formato. Valen fotos y modelos GLB, GLTF, OBJ, FBX o STL.");e?.que==="acabado"?Zb(a,s,{},e.alTener):await Jb(a,s)}catch(a){console.error(a),At(r?"No puedo abrir ese modelo. Si es un GLTF con ficheros sueltos, exp\xF3rtalo como GLB.":a.message)}}var kp=(i,e,t={})=>{let n=U("input",{type:"number",min:1,max:1200,step:"any",value:e?Math.round(e*1e3)/10:"",...t});return[U("label",{},i,n),n]},Nc=(i,e)=>{let t=i.value/100;return t>0&&t<=12?t:e};async function Xb(i,e,t){t.disabled=!0,t.textContent="Subiendo\u2026",i.id=lr();try{if(e&&(i.archivo=await vt.subeArchivo(e)),!await Ru(i))throw new Error("No se ha podido guardar.");or="Mis cosas",oo(),en.close(),Cu(i)}catch(n){Oi(s=>{s.cosas=s.cosas.filter(r=>r.id!==i.id)}),At(n.message||"No se ha podido subir."),t.disabled=!1,t.textContent="A\xF1adir a la casa"}}async function Kb(i,e,t,n={}){At("Abriendo el modelo\u2026");let s=await Cc(i,e),r=Uc(s.objeto),a=n.medidas?.[0]?n.medidas[0]/s.medidas[0]:1;Math.abs(a-1)>.03&&(s.medidas=s.medidas.map(h=>h*a));let o=U("input",{type:"text",value:t,maxLength:40}),c=[["Ancho",0],["Fondo",1],["Alto",2]].map(([h,u])=>kp(h,s.medidas[u]));c.forEach(([,h],u)=>h.addEventListener("change",()=>{let d=Nc(h,s.medidas[u])/s.medidas[u];c.forEach(([,f],p)=>{f.value=Math.max(1,Math.round(s.medidas[p]*d*100))})}));let l=U("button",{className:"primario",onclick:()=>Xb({nombre:o.value.trim()||t,modo:"modelo",ext:e,mini:r,url:n.url,precio:n.precio,m:c.map(([,h],u)=>Nc(h,s.medidas[u]))},i,l)},"A\xF1adir a la casa");cs("Nuevo modelo 3D",(n.url?"La tienda tiene el modelo 3D de este mueble. ":"")+"Comprueba las medidas: si cambias una, las dem\xE1s la siguen.",null,U("div",{},U("div",{className:"previa"},U("img",{src:r,alt:""})),U("label",{className:"campo"},"Nombre",o),U("div",{className:"medidas campo"},c.map(([h])=>h)),U("div",{className:"pie"},U("button",{onclick:()=>en.close()},"Cancelar"),l)))}var Yb=[[/chaise|rinconera|esquinero/,"chaise"],[/sof[aá].*\b(2|dos)\b/,"sofa2"],[/sof[aá]/,"sofa3"],[/butaca|sill[oó]n/,"butaca"],[/puf/,"puf"],[/taburete/,"taburete"],[/silla.*(oficina|escritorio)/,"oficina"],[/silla/,"silla"],[/mesilla|mesita de noche/,"mesilla"],[/centro.*redond|redond.*centro/,"centro"],[/(mesa|mesita).*(centro|auxiliar|caf[eé])/,"centroR"],[/mueble.*(tv|tele)/,"mueblTV"],[/mesa.*redond/,"mesaR"],[/escritorio/,"escritorio"],[/mesa/,"mesa"],[/estanter|librer/,"estanteria"],[/aparador|buffet/,"aparador"],[/c[oó]moda|cajonera/,"comoda"],[/armario/,"armario"],[/cama/,"cama"],[/alfombra/,"alfombra"],[/l[aá]mpara.*(pie|suelo)/,"lampara"],[/l[aá]mpara/,"colgante"],[/espejo/,"espejo"],[/cuadro|l[aá]mina/,"cuadro"],[/planta/,"planta"],[/cortina/,"cortina"]];async function Jb(i,e,t={}){let n=Yb.find(([O])=>O.test(e.toLowerCase()))?.[1],s=i[0],r=Fs.claude?"claude":"mueble",a=n||"sofa3",o,c=U("input",{type:"text",value:e,maxLength:40}),l=U("div",{className:"previa"}),h=U("input",{type:"range",min:0,max:60,value:14}),u=[...Fs.claude?[["claude","Modelo 3D de Claude","Lo construye mirando las fotos"]]:[],["mueble","Mueble parecido","Del cat\xE1logo, con el color de tu foto"],["recorte","Foto recortada","De pie, como una silueta"],["caja","Caja con la foto","Armarios, neveras, estanter\xEDas"],["cuadro","En la pared","Cuadros, l\xE1minas, espejos"],["alfombra","En el suelo","Alfombras"]],d=U("select",{onchange:()=>{a=d.value,N()}},Object.entries(Bn).filter(([,O])=>O.grupo!=="Garaje").map(([O,k])=>U("option",{value:O,selected:O===a},k.nombre))),f=U("input",{type:"color","aria-label":"Color del mueble"}),p=[["Ancho",2],["Fondo",.9],["Alto",.8]].map(([O,k])=>kp(O,k)),b=U("div",{className:"modos"}),m=U("textarea",{rows:2,maxLength:600,placeholder:"Opcional: es el de terciopelo verde, sin cojines sueltos\u2026"}),g=U("label",{className:"campo"},"Qu\xE9 es",d),v=U("label",{className:"campo"},"Color sacado de la foto (puedes corregirlo)",f),M=U("label",{className:"campo"},"Quitar el fondo",h),_=U("label",{className:"campo"},"Algo que Claude deba saber",m),S=U("p",{className:"sep"}),y=U("div",{className:"tira",hidden:i.length<2}),x=()=>y.replaceChildren(...i.map((O,k)=>U("button",{type:"button","aria-label":`Foto ${k+1}`,"aria-pressed":String(O===s),onclick:()=>{s=O,x(),w()}},U("img",{src:Za(O),alt:""})))),w=()=>{o=Sp(s,+h.value)||Sp(s,0),l.replaceChildren(o.canvas),f.value=o.color,C()},I=()=>o.canvas.width/o.canvas.height,A=O=>!!t.medidas?.[O];function C(){if(r==="claude")return;let O=p[0][1],k=p[2][1],K=p[1][1];r==="alfombra"?A(1)||(K.value=Math.max(1,Math.round(O.value/I()))):r!=="mueble"&&!A(2)&&(k.value=Math.max(1,Math.round(O.value/I())))}function N(){let O=r==="claude"?[]:r==="mueble"?Bn[a].m:{recorte:[2,.02,1],caja:[1,.5,1],cuadro:[.8,.03,1],alfombra:[2.4,1.7,.01]}[r];p.forEach(([,k],K)=>{let V=t.medidas?.[K]||O[K];k.value=V?Math.max(1,Math.round(V*100)):""}),C()}function L(){b.replaceChildren(...u.map(([O,k,K])=>U("button",{type:"button","aria-pressed":String(O===r),onclick:()=>{r=O,O==="cuadro"||O==="alfombra"||O==="caja"?h.value=O==="caja"?14:0:h.value==="0"&&(h.value=14),L(),w(),N()}},k,U("small",{},K)))),g.hidden=r!=="mueble",v.hidden=r!=="mueble"&&r!=="caja",_.hidden=r!=="claude",p[1][0].hidden=r==="recorte"||r==="cuadro",p[2][0].hidden=r==="alfombra",G.textContent=r==="claude"?"Que lo construya Claude":"A\xF1adir a la casa",S.textContent=t.medidas?.some(Boolean)?"Medidas sacadas de la tienda, en cm. Compru\xE9balas.":r==="claude"?"En cm. Deja en blanco las que no sepas y Claude las calcular\xE1.":"En cm."}async function z(){G.disabled=!0,G.textContent="Subiendo las fotos\u2026";let O=p.map(([,V])=>Nc(V,null)),k=c.value.trim()||e,K=lr();try{let V=[s,...i.filter(H=>H!==s)],$=await Promise.all(V.map(qb)),fe=await vt.subeArchivo(await Ja(o.canvas)),ge={nombre:k,medidas:O,fotos:$,texto:[m.value.trim()&&"Quien lo pide dice: "+m.value.trim(),t.texto].filter(Boolean).join(`
`)},Le=O[0]||(O[2]?O[2]*I():Bn[n]?.m[0]||1),J=await vt.pideMueble(ge),de={id:K,nombre:k,modo:"recorte",archivo:fe,mini:Za(o.canvas),m:[Le,.02,O[2]||Le/I()].map(H=>+Math.min(12,H).toFixed(3)),url:t.url,precio:t.precio,fotos:$,pedido:ge,tarea:J};if(!await Ru(de))throw new Error("No se ha podido guardar.");or="Mis cosas",oo(),en.close(),Cu(de),Oc(),At("Claude ya est\xE1 con \xE9l. Mientras tanto ver\xE1s la foto en su sitio.")}catch(V){At(V.message||"No he podido ped\xEDrselo a Claude."),G.disabled=!1,L()}}p[0][1].addEventListener("input",C),p[2][1].addEventListener("input",()=>{(r==="recorte"||r==="cuadro")&&(p[0][1].value=Math.max(1,Math.round(p[2][1].value*I())))}),h.addEventListener("input",w);let G=U("button",{className:"primario",onclick:async()=>{if(r==="claude")return z();let O={nombre:c.value.trim()||e,modo:r,mini:Za(o.canvas),c1:f.value,url:t.url,precio:t.precio,m:p.map(([,k],K)=>Nc(k,[1,.5,1][K]))};r==="cuadro"&&(O.m[1]=.03),r==="recorte"&&(O.m[1]=.02),r==="alfombra"&&(O.m[2]=.015),r==="mueble"&&(O.tipo=a),G.disabled=!0,Xb(O,r==="mueble"?null:await Ja(o.canvas),G)}},"A\xF1adir a la casa");L(),w(),N(),x(),cs(t.url?"De la tienda":"Nueva foto",null,null,U("div",{},l,y,M,U("label",{className:"campo"},"C\xF3mo ponerlo"),b,g,U("label",{className:"campo"},"Nombre",c),U("div",{className:"medidas campo"},p.map(([O])=>O)),S,v,_,U("div",{className:"pie"},U("button",{onclick:()=>en.close()},"Cancelar"),G)))}var CE=0;function Zb(i,e,t,n){let s,r,a=!0,o,c={t:"mia",c:"#ffffff",p:{w:t.medidas?.[0]?t.medidas[0]*100:20,h:20,jm:2,jc:"#b9b6b0",col:"recta",giro:0}},l="baldosa",h=U("div"),u=U("div"),d=U("input",{type:"text",value:e,maxLength:40}),f=U("input",{type:"color",value:c.p.jc,oninput:()=>{c.p.jc=f.value,y()}}),p=(C,N)=>{let L=U("input",{type:"number",min:0,max:400,step:"any",oninput:()=>{let z=+L.value;(z>0||C==="jm"&&L.value!=="")&&(c.p[C]=Math.min(400,z),C==="h"&&(a=!1),C==="w"&&a&&M(),y())}});return[U("label",{},N,L),L]},b=p("w","Ancho (cm)"),m=p("h","Alto (cm)"),g=p("jm","Junta (mm)"),v=U("select",{onchange:()=>{c.p.col=v.value,y()}},Object.entries(Tf).map(([C,N])=>U("option",{value:C},N))),M=()=>{c.p.h=+(c.p.w*s.height/s.width).toFixed(1),m[1].value=c.p.h},_=U("label",{className:"campo"},"Color de las juntas",f),S=U("div",{className:"modos campo"});function y(){c.p.img=r;let C=Math.max(1,Math.min(6,Math.max(c.p.w,c.p.h)/100*3.2)),N=Rf(c,null,480,360,C);N.className="tela",h.replaceChildren(N),_.hidden=!(c.p.jm>0)}function x(){s=o.saca(),Is.delete(r),r="previa:"+ ++CE,Is.set(r,s),a&&M(),y()}let w=C=>{o=U0(C,x),u.replaceChildren(o.el),x()},I=()=>S.replaceChildren(...[["baldosa","Una pieza","Una baldosa, un azulejo, una lama"],["patron","Un patr\xF3n que se repite","Papel pintado, tela, mural"]].map(([C,N,L])=>U("button",{type:"button","aria-pressed":String(C===l),onclick:()=>{l=C,c.p.jm=C==="patron"?0:2,c.p.w=C==="patron"?60:20,b[1].value=c.p.w,g[1].value=c.p.jm,a=!0,M(),I(),y()}},N,U("small",{},L)))),A=U("button",{className:"primario",onclick:async()=>{A.disabled=!0,A.textContent="Guardando\u2026";try{let C=await vt.subeArchivo(await Ja(s,"image/webp",.92));Is.set(C,s);let N={...c.p,img:C},L=Rf(c,null,96,96,Math.max(c.p.w,c.p.h)/100*2).toDataURL("image/webp",.8),z={id:lr(),nombre:d.value.trim()||e,mini:L,p:N,url:t.url};if(!await Oi(G=>{G.acabados.some(O=>O.id===z.id)||G.acabados.unshift(structuredClone(z))}))throw new Error("No se ha podido guardar.");Is.delete(r),en.close(),n?n(z):Qt(),At("Guardado en tus patrones.")}catch(C){At(C.message||"No se ha podido subir."),A.disabled=!1,A.textContent="Guardar y usar"}}},"Guardar y usar");b[1].value=c.p.w,g[1].value=c.p.jm,w(i[0]),I(),cs("Nuevo patr\xF3n o baldosa","Arrastra las esquinas hasta que encuadren una sola pieza (o el trozo que se repite).",null,U("div",{},U("div",{className:"dos"},u,h),i.length>1&&U("div",{className:"tira"},i.map((C,N)=>U("button",{type:"button","aria-label":`Foto ${N+1}`,onclick:()=>{a=!0,w(C)}},U("img",{src:Za(C),alt:""})))),S,U("div",{className:"medidas campo"},b[0],m[0],g[0]),U("label",{className:"campo"},"Colocaci\xF3n",v),_,U("label",{className:"campo"},"Nombre",d),U("div",{className:"pie"},U("button",{onclick:()=>en.close()},"Cancelar"),A)))}L0(async i=>pu(await vt.archivo(i)),i=>{if(!i)return At("No he podido cargar uno de tus patrones.");cn.pintar(He),Su.children.forEach(Sc),tn()});var zn={a:0,b:0,pl:"b"},vu=null,Np=()=>vu||{p:It.position.toArray().map(i=>+i.toFixed(3)),o:_n.target.toArray().map(i=>+i.toFixed(3))},Mu=()=>innerWidth>820;function $b(){let i=innerWidth,e=innerHeight;ct.andando?It.clearViewOffset():It.setViewOffset(i,e,Mu()?-138:0,Mu()?-10:-20,i,e)}function Lu(){let i=ct.ver==="todo",e=ct.ver==="p"?Pn.p:i?1.6:0,t=Math.tan(19*Math.PI/180)*2,n=innerWidth,s=innerHeight,r=n>s,[a,o]=i?[21,17]:[17,13.6],c=r?Math.max(a*n/(n-(Mu()?300:20))/It.aspect,o*s/(s-150))/t:Math.max(o/It.aspect,a*s/(s-190))/t;_n.target.set(r?.4:0,e,r?0:.5);let l=r?[-.5,.87,0]:[0,.9,.44];It.position.set(_n.target.x+l[0]*c,e+l[1]*c,_n.target.z+l[2]*c),_n.update(),tn()}function Qb(i){if(ct.andando){if(i==="todo")return zp(!1,i);tx(i)}else if(i!==ct.ver&&(i==="todo"||ct.ver==="todo"))ct.ver=i,Lu();else{let e=i==="p"?Pn.p:0,t=i===ct.ver?0:e-(ct.ver==="p"?Pn.p:0);_n.target.y+=t,It.position.y+=t}ct.ver=i,Du(),Au(),Fe&&Fe.que!=="mueble"?ao(null):Ui(),Fc()}function Du(){document.querySelectorAll("#plantas button").forEach(i=>{let e=i.dataset.v===(ct.andando?zn.pl:ct.ver);i.className=e?"si":"",i.setAttribute("aria-pressed",String(e))}),Pt("#pasear").setAttribute("aria-pressed",String(ct.andando)),Pt("#corte").value=ct.corte,Pt("#corte").disabled=ct.ver==="todo",Pt("#nombres").setAttribute("aria-pressed",String(ct.nombres))}document.querySelectorAll("#plantas button").forEach(i=>{i.onclick=()=>Qb(i.dataset.v)});Pt("#corte").oninput=i=>{ct.corte=+i.target.value,Au(),Ui(),Fc()};Pt("#nombres").onclick=()=>{ct.nombres=!ct.nombres,Du(),tn(),Fc()};Pt("#centrar").onclick=()=>{Lu(),Fc()};_n.addEventListener("end",()=>Fc());function ex(){It.rotation.order="YXZ",It.rotation.set(zn.b,zn.a,0),tn()}function tx(i){zn.pl=i;let[e,t,n]=i==="b"?[.3,6.6,.45]:[-.2,1.2,.1];It.position.set(e,Pn[i]+1.6,t),zn.a=n,zn.b=-.08,ex()}function zp(i,e){if(ct.andando=i,document.body.classList.toggle("andando",i),Pt("#mando").hidden=!i||!Ap,_n.enabled=!i,i)vu=Np(),It.fov=innerWidth<innerHeight?82:66,tx(ct.ver==="p"?"p":"b"),At(Ap?"Desliza para mirar y usa el mando para andar.":"Arrastra para mirar. Anda con las flechas o W A S D.");else{It.fov=38;let t=vu;vu=null,It.position.fromArray(t.p),_n.target.fromArray(t.o),_n.update(),e&&(ct.ver=e,Lu())}$b(),It.updateProjectionMatrix(),ao(null),Du(),Au()}Pt("#pasear").onclick=()=>zp(!ct.andando);function Cb(i,e,t){for(let[s,r]of[[0,0],[.18,0],[-.18,0],[0,.18],[0,-.18]]){let a=e+s,o=t+r,c=Gt.plantas[i];if(!gu(c.casco,a,o)||c.muros.some(l=>gu(l,a,o))||c.huecos.some(l=>(l.tipo==="ventana"||l.tipo==="garaje")&&a>l.a[0]&&a<l.b[0]&&o>l.a[1]&&o<l.b[1])||(i==="p"?["vacio","escalera-p"]:["escalera-b"]).some(l=>gu(wn[l].contorno,a,o)))return!1}return!0}var Nu=new Set,Qa={x:0,y:0};function PE(i){let e=-Qa.y,t=Qa.x,n=(...c)=>c.some(l=>Nu.has(l));if(n("w","arrowup")&&(e=1),n("s","arrowdown")&&(e=-1),n("a","arrowleft")&&(t=-1),n("d","arrowright")&&(t=1),!e&&!t)return;let s=2.2*i,r=(-Math.sin(zn.a)*e+Math.cos(zn.a)*t)*s,a=(-Math.cos(zn.a)*e-Math.sin(zn.a)*t)*s,o=It.position;Cb(zn.pl,o.x+r,o.z)&&(o.x+=r),Cb(zn.pl,o.x,o.z+a)&&(o.z+=a),tn()}{let i=Pt("#mando"),e=i.firstElementChild,t=s=>{let r=i.getBoundingClientRect(),a=(s.clientX-r.left)/56-1,o=(s.clientY-r.top)/56-1,c=Math.hypot(a,o);c>1&&(a/=c,o/=c),Qa.x=a,Qa.y=o,e.style.transform=`translate(${a*34}px,${o*34}px)`},n=()=>{Qa.x=Qa.y=0,e.style.transform=""};i.addEventListener("pointerdown",s=>{i.setPointerCapture(s.pointerId),t(s)}),i.addEventListener("pointermove",s=>{i.hasPointerCapture(s.pointerId)&&t(s)}),i.addEventListener("pointerup",n),i.addEventListener("pointercancel",n)}addEventListener("keydown",i=>{if(en.open||i.target.matches("input,select,textarea"))return;let e=i.key.toLowerCase();if((i.ctrlKey||i.metaKey)&&(e==="z"||e==="y")){i.preventDefault(),e==="y"||i.shiftKey?yu(jr,Us):yu(Us,jr);return}if((i.ctrlKey||i.metaKey)&&e==="d"&&Fe?.que==="mueble")return i.preventDefault(),Gb();if(i.ctrlKey||i.metaKey)return;if(ct.andando&&["w","a","s","d","arrowup","arrowdown","arrowleft","arrowright"].includes(e)){Nu.add(e),i.preventDefault();return}let t=Fe?.que==="mueble"?Jn(Fe.id):null;if(e==="escape")return Fe?ao(null):ct.andando&&zp(!1);if(t){if(e==="delete"||e==="backspace")i.preventDefault(),Hb();else if(e==="r"||e==="e")Lp(i.shiftKey?15:-90),Qt();else if(e==="q")Lp(90),Qt();else if(e.startsWith("arrow")&&!t.fijo&&!qr(t)){i.preventDefault();let n=i.shiftKey?.1:.01;t.x=+(t.x+(e==="arrowright"?n:e==="arrowleft"?-n:0)).toFixed(3),t.z=+(t.z+(e==="arrowdown"?n:e==="arrowup"?-n:0)).toFixed(3),io(t),Ui(),Mn(),tn(!0)}}});addEventListener("keyup",i=>Nu.delete(i.key.toLowerCase()));addEventListener("blur",()=>Nu.clear());Pt("#deshacer").onclick=()=>yu(Us,jr);Pt("#rehacer").onclick=()=>yu(jr,Us);Pt("#abrirCatalogo").onclick=()=>{ao(null),document.body.classList.toggle("catalogo")};yn.addEventListener("pointerdown",()=>document.body.classList.remove("catalogo"));var IE=Gt.habitaciones.filter(i=>!["escalera-b","escalera-p","vacio"].includes(i.id)).map(i=>{let e=U("div",{},i.nombre,U("small",{},i.area.toFixed(1).replace(".",",")+" m\xB2"));Pt("#rotulos").append(e);let t=0,n=0,s=0;return i.contorno.forEach(([r,a],o)=>{let[c,l]=i.contorno[(o+1)%i.contorno.length],h=r*l-c*a;t+=h,n+=(r+c)*h,s+=(a+l)*h}),{e,r:i,p:new R(n/t/3,Pn[i.planta]+.1,s/t/3)}});function LE(){let i=new R;for(let{e,r:t,p:n}of IE){let s=ct.nombres&&!ct.andando&&t.planta===ct.ver;e.hidden=!s,s&&(i.copy(n).project(It),e.style.transform=`translate(${(i.x+1)/2*innerWidth}px,${(1-i.y)/2*innerHeight}px) translate(-50%,-50%)`)}}function nx(){vn.setSize(innerWidth,innerHeight,!1),It.aspect=innerWidth/innerHeight,$b(),It.updateProjectionMatrix(),as.material.resolution.set(innerWidth,innerHeight),tn()}addEventListener("resize",nx);nx();var Pb=0;function ix(i){requestAnimationFrame(ix);let e=Math.min(.05,(i-Pb)/1e3);Pb=i,ct.andando?PE(e):_n.update(),Rp&&(Rp=!1,vn.render(ii,It),LE())}(async()=>{try{vt=await H0();let[i,e,t,n]=await Promise.all([vt.lee("actual"),vt.lee("biblioteca"),vt.lee("vista"),vt.ajustes().catch(()=>({}))]);Fs=n,ln=Fp(e),He=i?{...Wr(),...i.estado}:Lb();let s=Pu();t&&(ct={ver:t.ver,corte:t.corte,nombres:t.nombres,andando:!1}),Fi=JSON.stringify(He),os(),Du(),Eu(),oo(),t?.cam?(It.position.fromArray(t.cam),_n.target.fromArray(t.obj),_n.update()):Lu(),wu=!0,s&&ro(),Oc(),to(vt.soloMemoria?"Sin guardar en este navegador":i?"Guardado":"",vt.soloMemoria)}catch(i){console.error(i),cs("No he podido abrir la casa",i.message||"Comprueba la conexi\xF3n y vuelve a intentarlo.",[["Reintentar",()=>location.reload(),"primario"]])}requestAnimationFrame(ix)})();
