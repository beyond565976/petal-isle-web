(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function t(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(s){if(s.ep)return;s.ep=!0;const r=t(s);fetch(s.href,r)}})();const hl="187",kh=0,Xl=1,Vh=2,$s=1,Wh=2,Zs=3,qi=0,rn=1,Nt=2,Wi=0,Qs=1,co=2,ql=3,Yl=4,Xh=5,xs=100,qh=101,Yh=102,Zh=103,Kh=104,Jh=200,$h=201,Qh=202,jh=203,cu=204,uu=205,ef=206,tf=207,nf=208,sf=209,rf=210,af=211,of=212,lf=213,cf=214,uo=0,ho=1,fo=2,ir=3,po=4,mo=5,go=6,vo=7,hu=0,uf=1,hf=2,Qn=0,fu=1,du=2,pu=3,mu=4,gu=5,vu=6,xu=7,_u=300,bs=301,sr=302,Pa=303,La=304,ua=1e3,ui=1001,xo=1002,$t=1003,ff=1004,Tr=1005,nn=1006,Da=1007,bi=1008,wn=1009,Mu=1010,Su=1011,rr=1012,fl=1013,ei=1014,Wn=1015,Wt=1016,dl=1017,pl=1018,Es=1020,yu=35902,bu=35899,Eu=1021,wu=1022,An=1023,wi=1026,Ei=1027,ml=1028,gl=1029,Yi=1030,vl=1031,xl=1033,ta=33776,na=33777,ia=33778,sa=33779,_o=35840,Mo=35841,So=35842,yo=35843,bo=36196,Eo=37492,wo=37496,To=37488,Ao=37489,ha=37490,Ro=37491,Co=37808,Po=37809,Lo=37810,Do=37811,No=37812,Io=37813,Uo=37814,Fo=37815,Oo=37816,zo=37817,Bo=37818,Ho=37819,Go=37820,ko=37821,Vo=36492,Wo=36494,Xo=36495,qo=36283,Yo=36284,fa=36285,Zo=36286,df=3200,Ko=0,pf=1,yi="",bn="srgb",da="srgb-linear",pa="linear",xt="srgb",Na=7680,mf=519,gf=512,vf=513,xf=514,Tu=515,_f=516,Mf=517,Au=518,Ru=519,Sf=35044,Zl=35048,Kl="300 es",Xn=2e3,ar=2001;function yf(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function ma(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function bf(){const i=ma("canvas");return i.style.display="block",i}const Jl={};function $l(...i){const e="THREE."+i.shift();console.log(e,...i)}function Cu(i){const e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Ye(...i){i=Cu(i);const e="THREE."+i.shift();{const t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function pt(...i){i=Cu(i);const e="THREE."+i.shift();{const t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Ss(...i){const e=i.join(" ");e in Jl||(Jl[e]=!0,Ye(...i))}function Ef(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}const wf={[uo]:uo,[fo]:go,[po]:po,[ir]:mo,[ho]:ho,[go]:fo,[vo]:vo,[mo]:ir};class Ki{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){const n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){const n=this._listeners;if(n===void 0)return;const s=n[e];if(s!==void 0){const r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const n=t[e.type];if(n!==void 0){e.target=this;const s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}}const en=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Ql=1234567;const js=Math.PI/180,or=180/Math.PI;function Ji(){const i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(en[i&255]+en[i>>8&255]+en[i>>16&255]+en[i>>24&255]+"-"+en[e&255]+en[e>>8&255]+"-"+en[e>>16&15|64]+en[e>>24&255]+"-"+en[t&63|128]+en[t>>8&255]+"-"+en[t>>16&255]+en[t>>24&255]+en[n&255]+en[n>>8&255]+en[n>>16&255]+en[n>>24&255]).toLowerCase()}function at(i,e,t){return Math.max(e,Math.min(t,i))}function _l(i,e){return(i%e+e)%e}function Tf(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function Af(i,e,t){return i!==e?(t-i)/(e-i):0}function er(i,e,t){return(1-t)*i+t*e}function Rf(i,e,t,n){return er(i,e,1-Math.exp(-t*n))}function Cf(i,e=1){return e-Math.abs(_l(i,e*2)-e)}function Pf(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Lf(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Df(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Nf(i,e){return i+Math.random()*(e-i)}function If(i){return i*(.5-Math.random())}function Uf(i){i!==void 0&&(Ql=i);let e=Ql+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Ff(i){return i*js}function Of(i){return i*or}function zf(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function Bf(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Pu(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Hf(i,e,t,n,s){const r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+n)/2),u=a((e+n)/2),h=r((e-n)/2),f=a((e-n)/2),g=r((n-e)/2),p=a((n-e)/2);switch(s){case"XYX":i.set(o*u,l*h,l*f,o*c);break;case"YZY":i.set(l*f,o*u,l*h,o*c);break;case"ZXZ":i.set(l*h,l*f,o*u,o*c);break;case"XZX":i.set(o*u,l*p,l*g,o*c);break;case"YXY":i.set(l*g,o*u,l*p,o*c);break;case"ZYZ":i.set(l*p,l*g,o*u,o*c);break;default:Ye("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Ml(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Lu(i,e){if(e.constructor===Float32Array)return i;const t=Ml(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function Du(i,e){if(e.constructor===Float32Array)return i;const t=Ml(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}const zs={DEG2RAD:js,RAD2DEG:or,generateUUID:Ji,clamp:at,euclideanModulo:_l,mapLinear:Tf,inverseLerp:Af,lerp:er,damp:Rf,pingpong:Cf,smoothstep:Pf,smootherstep:Lf,randInt:Df,randFloat:Nf,randFloatSpread:If,seededRandom:Uf,degToRad:Ff,radToDeg:Of,isPowerOfTwo:zf,ceilPowerOfTwo:Bf,floorPowerOfTwo:Pu,setQuaternionFromProperEuler:Hf,normalize:Du,denormalize:Lu},Ol=class Ol{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=at(this.x,e.x,t.x),this.y=at(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=at(this.x,e,t),this.y=at(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(at(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(at(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Ol.prototype.isVector2=!0;let he=Ol;class Ti{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],c=n[s+1],u=n[s+2],h=n[s+3],f=r[a+0],g=r[a+1],p=r[a+2],_=r[a+3];if(h!==_||l!==f||c!==g||u!==p){let d=l*f+c*g+u*p+h*_;d<0&&(f=-f,g=-g,p=-p,_=-_,d=-d);let m=1-o;if(d<.9995){const x=Math.acos(d),S=Math.sin(x);m=Math.sin(m*x)/S,o=Math.sin(o*x)/S,l=l*m+f*o,c=c*m+g*o,u=u*m+p*o,h=h*m+_*o}else{l=l*m+f*o,c=c*m+g*o,u=u*m+p*o,h=h*m+_*o;const x=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=x,c*=x,u*=x,h*=x}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,s,r,a){const o=n[s],l=n[s+1],c=n[s+2],u=n[s+3],h=r[a],f=r[a+1],g=r[a+2],p=r[a+3];return e[t]=o*p+u*h+l*g-c*f,e[t+1]=l*p+u*f+c*h-o*g,e[t+2]=c*p+u*g+o*f-l*h,e[t+3]=u*p-o*h-l*f-c*g,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),u=o(s/2),h=o(r/2),f=l(n/2),g=l(s/2),p=l(r/2);switch(a){case"XYZ":this._x=f*u*h+c*g*p,this._y=c*g*h-f*u*p,this._z=c*u*p+f*g*h,this._w=c*u*h-f*g*p;break;case"YXZ":this._x=f*u*h+c*g*p,this._y=c*g*h-f*u*p,this._z=c*u*p-f*g*h,this._w=c*u*h+f*g*p;break;case"ZXY":this._x=f*u*h-c*g*p,this._y=c*g*h+f*u*p,this._z=c*u*p+f*g*h,this._w=c*u*h-f*g*p;break;case"ZYX":this._x=f*u*h-c*g*p,this._y=c*g*h+f*u*p,this._z=c*u*p-f*g*h,this._w=c*u*h+f*g*p;break;case"YZX":this._x=f*u*h+c*g*p,this._y=c*g*h+f*u*p,this._z=c*u*p-f*g*h,this._w=c*u*h-f*g*p;break;case"XZY":this._x=f*u*h-c*g*p,this._y=c*g*h-f*u*p,this._z=c*u*p+f*g*h,this._w=c*u*h+f*g*p;break;default:Ye("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],u=t[6],h=t[10],f=n+o+h;if(f>0){const g=.5/Math.sqrt(f+1);this._w=.25/g,this._x=(u-l)*g,this._y=(r-c)*g,this._z=(a-s)*g}else if(n>o&&n>h){const g=2*Math.sqrt(1+n-o-h);this._w=(u-l)/g,this._x=.25*g,this._y=(s+a)/g,this._z=(r+c)/g}else if(o>h){const g=2*Math.sqrt(1+o-n-h);this._w=(r-c)/g,this._x=(s+a)/g,this._y=.25*g,this._z=(l+u)/g}else{const g=2*Math.sqrt(1+h-n-o);this._w=(a-s)/g,this._x=(r+c)/g,this._y=(l+u)/g,this._z=.25*g}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(at(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+a*o+s*c-r*l,this._y=s*u+a*l+r*o-n*c,this._z=r*u+a*c+n*l-s*o,this._w=a*u-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){const c=Math.acos(o),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const zl=class zl{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(jl.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(jl.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){const t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*n),u=2*(o*t-r*s),h=2*(r*n-a*t);return this.x=t+l*c+a*h-o*u,this.y=n+l*u+o*c-r*h,this.z=s+l*h+r*u-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=at(this.x,e.x,t.x),this.y=at(this.y,e.y,t.y),this.z=at(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=at(this.x,e,t),this.y=at(this.y,e,t),this.z=at(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(at(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Ia.copy(this).projectOnVector(e),this.sub(Ia)}reflect(e){return this.sub(Ia.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(at(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};zl.prototype.isVector3=!0;let k=zl;const Ia=new k,jl=new Ti,Bl=class Bl{constructor(e,t,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c)}set(e,t,n,s,r,a,o,l,c){const u=this.elements;return u[0]=e,u[1]=s,u[2]=o,u[3]=t,u[4]=r,u[5]=l,u[6]=n,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],u=n[4],h=n[7],f=n[2],g=n[5],p=n[8],_=s[0],d=s[3],m=s[6],x=s[1],S=s[4],M=s[7],b=s[2],y=s[5],v=s[8];return r[0]=a*_+o*x+l*b,r[3]=a*d+o*S+l*y,r[6]=a*m+o*M+l*v,r[1]=c*_+u*x+h*b,r[4]=c*d+u*S+h*y,r[7]=c*m+u*M+h*v,r[2]=f*_+g*x+p*b,r[5]=f*d+g*S+p*y,r[8]=f*m+g*M+p*v,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8];return t*a*u-t*o*c-n*r*u+n*o*l+s*r*c-s*a*l}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],h=u*a-o*c,f=o*l-u*r,g=c*r-a*l,p=t*h+n*f+s*g;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/p;return e[0]=h*_,e[1]=(s*c-u*n)*_,e[2]=(o*n-s*a)*_,e[3]=f*_,e[4]=(u*t-s*l)*_,e[5]=(s*r-o*t)*_,e[6]=g*_,e[7]=(n*l-c*t)*_,e[8]=(a*t-n*r)*_,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){const l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return Ss("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Ua.makeScale(e,t)),this}rotate(e){return Ss("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Ua.makeRotation(-e)),this}translate(e,t){return Ss("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Ua.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Bl.prototype.isMatrix3=!0;let Qe=Bl;const Ua=new Qe,ec=new Qe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),tc=new Qe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Gf(){const i={enabled:!0,workingColorSpace:da,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===xt&&(s.r=fi(s.r),s.g=fi(s.g),s.b=fi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===xt&&(s.r=ys(s.r),s.g=ys(s.g),s.b=ys(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===yi?pa:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[da]:{primaries:e,whitePoint:n,transfer:pa,toXYZ:ec,fromXYZ:tc,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:bn},outputColorSpaceConfig:{drawingBufferColorSpace:bn}},[bn]:{primaries:e,whitePoint:n,transfer:xt,toXYZ:ec,fromXYZ:tc,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:bn}}}),i}const ht=Gf();function fi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ys(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let ts;class kf{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{ts===void 0&&(ts=ma("canvas")),ts.width=e.width,ts.height=e.height;const s=ts.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=ts}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=ma("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=fi(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(fi(t[n]/255)*255):t[n]=fi(t[n]);return{data:t,width:e.width,height:e.height}}else return Ye("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Vf=0;class Sl{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Vf++}),this.uuid=Ji(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Fa(s[a].image)):r.push(Fa(s[a]))}else r=Fa(s);n.url=r}return t||(e.images[this.uuid]=n),n}}function Fa(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?kf.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Ye("Texture: Unable to serialize Texture."),{})}let Wf=0;const Oa=new k;class an extends Ki{constructor(e=an.DEFAULT_IMAGE,t=an.DEFAULT_MAPPING,n=ui,s=ui,r=nn,a=bi,o=An,l=wn,c=an.DEFAULT_ANISOTROPY,u=yi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Wf++}),this.uuid=Ji(),this.name="",this.source=new Sl(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new he(0,0),this.repeat=new he(1,1),this.center=new he(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Qe,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Oa).x}get height(){return this.source.getSize(Oa).y}get depth(){return this.source.getSize(Oa).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const n=e[t];if(n===void 0){Ye(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){Ye(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==_u)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ua:e.x=e.x-Math.floor(e.x);break;case ui:e.x=e.x<0?0:1;break;case xo:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ua:e.y=e.y-Math.floor(e.y);break;case ui:e.y=e.y<0?0:1;break;case xo:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}an.DEFAULT_IMAGE=null;an.DEFAULT_MAPPING=_u;an.DEFAULT_ANISOTROPY=1;const Hl=class Hl{constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r;const l=e.elements,c=l[0],u=l[4],h=l[8],f=l[1],g=l[5],p=l[9],_=l[2],d=l[6],m=l[10];if(Math.abs(u-f)<.01&&Math.abs(h-_)<.01&&Math.abs(p-d)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+_)<.1&&Math.abs(p+d)<.1&&Math.abs(c+g+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const S=(c+1)/2,M=(g+1)/2,b=(m+1)/2,y=(u+f)/4,v=(h+_)/4,E=(p+d)/4;return S>M&&S>b?S<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(S),s=y/n,r=v/n):M>b?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=y/s,r=E/s):b<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(b),n=v/r,s=E/r),this.set(n,s,r,t),this}let x=Math.sqrt((d-p)*(d-p)+(h-_)*(h-_)+(f-u)*(f-u));return Math.abs(x)<.001&&(x=1),this.x=(d-p)/x,this.y=(h-_)/x,this.z=(f-u)/x,this.w=Math.acos((c+g+m-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=at(this.x,e.x,t.x),this.y=at(this.y,e.y,t.y),this.z=at(this.z,e.z,t.z),this.w=at(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=at(this.x,e,t),this.y=at(this.y,e,t),this.z=at(this.z,e,t),this.w=at(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(at(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Hl.prototype.isVector4=!0;let Rt=Hl;class Xf extends Ki{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:nn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Rt(0,0,e,t),this.scissorTest=!1,this.viewport=new Rt(0,0,e,t),this.textures=[];const s=n.count;for(let r=0;r<s;r++)this.textures[r]=new an({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){const t={minFilter:nn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const s=Object.assign({},e.textures[t].image);this.textures[t].source=new Sl(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class on extends Xf{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class Nu extends an{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=$t,this.minFilter=$t,this.wrapR=ui,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class qf extends an{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=$t,this.minFilter=$t,this.wrapR=ui,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}const ba=class ba{constructor(e,t,n,s,r,a,o,l,c,u,h,f,g,p,_,d){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c,u,h,f,g,p,_,d)}set(e,t,n,s,r,a,o,l,c,u,h,f,g,p,_,d){const m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=u,m[10]=h,m[14]=f,m[3]=g,m[7]=p,m[11]=_,m[15]=d,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ba().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const t=this.elements,n=e.elements,s=1/ns.setFromMatrixColumn(e,0).length(),r=1/ns.setFromMatrixColumn(e,1).length(),a=1/ns.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){const f=a*u,g=a*h,p=o*u,_=o*h;t[0]=l*u,t[4]=-l*h,t[8]=c,t[1]=g+p*c,t[5]=f-_*c,t[9]=-o*l,t[2]=_-f*c,t[6]=p+g*c,t[10]=a*l}else if(e.order==="YXZ"){const f=l*u,g=l*h,p=c*u,_=c*h;t[0]=f+_*o,t[4]=p*o-g,t[8]=a*c,t[1]=a*h,t[5]=a*u,t[9]=-o,t[2]=g*o-p,t[6]=_+f*o,t[10]=a*l}else if(e.order==="ZXY"){const f=l*u,g=l*h,p=c*u,_=c*h;t[0]=f-_*o,t[4]=-a*h,t[8]=p+g*o,t[1]=g+p*o,t[5]=a*u,t[9]=_-f*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){const f=a*u,g=a*h,p=o*u,_=o*h;t[0]=l*u,t[4]=p*c-g,t[8]=f*c+_,t[1]=l*h,t[5]=_*c+f,t[9]=g*c-p,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){const f=a*l,g=a*c,p=o*l,_=o*c;t[0]=l*u,t[4]=_-f*h,t[8]=p*h+g,t[1]=h,t[5]=a*u,t[9]=-o*u,t[2]=-c*u,t[6]=g*h+p,t[10]=f-_*h}else if(e.order==="XZY"){const f=a*l,g=a*c,p=o*l,_=o*c;t[0]=l*u,t[4]=-h,t[8]=c*u,t[1]=f*h+_,t[5]=a*u,t[9]=g*h-p,t[2]=p*h-g,t[6]=o*u,t[10]=_*h+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Yf,e,Zf)}lookAt(e,t,n){const s=this.elements;return Sn.subVectors(e,t),Sn.lengthSq()===0&&(Sn.z=1),Sn.normalize(),mi.crossVectors(n,Sn),mi.lengthSq()===0&&(Math.abs(n.z)===1?Sn.x+=1e-4:Sn.z+=1e-4,Sn.normalize(),mi.crossVectors(n,Sn)),mi.normalize(),Ar.crossVectors(Sn,mi),s[0]=mi.x,s[4]=Ar.x,s[8]=Sn.x,s[1]=mi.y,s[5]=Ar.y,s[9]=Sn.y,s[2]=mi.z,s[6]=Ar.z,s[10]=Sn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],u=n[1],h=n[5],f=n[9],g=n[13],p=n[2],_=n[6],d=n[10],m=n[14],x=n[3],S=n[7],M=n[11],b=n[15],y=s[0],v=s[4],E=s[8],L=s[12],R=s[1],N=s[5],O=s[9],W=s[13],D=s[2],I=s[6],z=s[10],w=s[14],$=s[3],X=s[7],ee=s[11],V=s[15];return r[0]=a*y+o*R+l*D+c*$,r[4]=a*v+o*N+l*I+c*X,r[8]=a*E+o*O+l*z+c*ee,r[12]=a*L+o*W+l*w+c*V,r[1]=u*y+h*R+f*D+g*$,r[5]=u*v+h*N+f*I+g*X,r[9]=u*E+h*O+f*z+g*ee,r[13]=u*L+h*W+f*w+g*V,r[2]=p*y+_*R+d*D+m*$,r[6]=p*v+_*N+d*I+m*X,r[10]=p*E+_*O+d*z+m*ee,r[14]=p*L+_*W+d*w+m*V,r[3]=x*y+S*R+M*D+b*$,r[7]=x*v+S*N+M*I+b*X,r[11]=x*E+S*O+M*z+b*ee,r[15]=x*L+S*W+M*w+b*V,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],u=e[2],h=e[6],f=e[10],g=e[14],p=e[3],_=e[7],d=e[11],m=e[15],x=l*g-c*f,S=o*g-c*h,M=o*f-l*h,b=a*g-c*u,y=a*f-l*u,v=a*h-o*u;return t*(_*x-d*S+m*M)-n*(p*x-d*b+m*y)+s*(p*S-_*b+m*v)-r*(p*M-_*y+d*v)}determinantAffine(){const e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],u=e[10];return t*(a*u-o*c)-n*(r*u-o*l)+s*(r*c-a*l)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],h=e[9],f=e[10],g=e[11],p=e[12],_=e[13],d=e[14],m=e[15],x=t*o-n*a,S=t*l-s*a,M=t*c-r*a,b=n*l-s*o,y=n*c-r*o,v=s*c-r*l,E=u*_-h*p,L=u*d-f*p,R=u*m-g*p,N=h*d-f*_,O=h*m-g*_,W=f*m-g*d,D=x*W-S*O+M*N+b*R-y*L+v*E;if(D===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const I=1/D;return e[0]=(o*W-l*O+c*N)*I,e[1]=(s*O-n*W-r*N)*I,e[2]=(_*v-d*y+m*b)*I,e[3]=(f*y-h*v-g*b)*I,e[4]=(l*R-a*W-c*L)*I,e[5]=(t*W-s*R+r*L)*I,e[6]=(d*M-p*v-m*S)*I,e[7]=(u*v-f*M+g*S)*I,e[8]=(a*O-o*R+c*E)*I,e[9]=(n*R-t*O-r*E)*I,e[10]=(p*y-_*M+m*x)*I,e[11]=(h*M-u*y-g*x)*I,e[12]=(o*L-a*N-l*E)*I,e[13]=(t*N-n*L+s*E)*I,e[14]=(_*S-p*b-d*x)*I,e[15]=(u*b-h*S+f*x)*I,this}scale(e){const t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,u=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,u*o+n,u*l-s*a,0,c*l-s*o,u*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){const s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,u=a+a,h=o+o,f=r*c,g=r*u,p=r*h,_=a*u,d=a*h,m=o*h,x=l*c,S=l*u,M=l*h,b=n.x,y=n.y,v=n.z;return s[0]=(1-(_+m))*b,s[1]=(g+M)*b,s[2]=(p-S)*b,s[3]=0,s[4]=(g-M)*y,s[5]=(1-(f+m))*y,s[6]=(d+x)*y,s[7]=0,s[8]=(p+S)*v,s[9]=(d-x)*v,s[10]=(1-(f+_))*v,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){const s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];const r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=ns.set(s[0],s[1],s[2]).length();const o=ns.set(s[4],s[5],s[6]).length(),l=ns.set(s[8],s[9],s[10]).length();r<0&&(a=-a),zn.copy(this);const c=1/a,u=1/o,h=1/l;return zn.elements[0]*=c,zn.elements[1]*=c,zn.elements[2]*=c,zn.elements[4]*=u,zn.elements[5]*=u,zn.elements[6]*=u,zn.elements[8]*=h,zn.elements[9]*=h,zn.elements[10]*=h,t.setFromRotationMatrix(zn),n.x=a,n.y=o,n.z=l,this}makePerspective(e,t,n,s,r,a,o=Xn,l=!1){const c=this.elements,u=2*r/(t-e),h=2*r/(n-s),f=(t+e)/(t-e),g=(n+s)/(n-s);let p,_;if(l)p=r/(a-r),_=a*r/(a-r);else if(o===Xn)p=-(a+r)/(a-r),_=-2*a*r/(a-r);else if(o===ar)p=-a/(a-r),_=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=h,c[9]=g,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=Xn,l=!1){const c=this.elements,u=2/(t-e),h=2/(n-s),f=-(t+e)/(t-e),g=-(n+s)/(n-s);let p,_;if(l)p=1/(a-r),_=a/(a-r);else if(o===Xn)p=-2/(a-r),_=-(a+r)/(a-r);else if(o===ar)p=-1/(a-r),_=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=h,c[9]=0,c[13]=g,c[2]=0,c[6]=0,c[10]=p,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};ba.prototype.isMatrix4=!0;let mt=ba;const ns=new k,zn=new mt,Yf=new k(0,0,0),Zf=new k(1,1,1),mi=new k,Ar=new k,Sn=new k,nc=new mt,ic=new Ti;class di{constructor(e=0,t=0,n=0,s=di.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],u=s[9],h=s[2],f=s[6],g=s[10];switch(t){case"XYZ":this._y=Math.asin(at(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,g),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-at(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,g),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(at(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,g),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-at(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,g),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(at(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(o,g));break;case"XZY":this._z=Math.asin(-at(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,g),this._y=0);break;default:Ye("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return nc.makeRotationFromQuaternion(e),this.setFromRotationMatrix(nc,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return ic.setFromEuler(this),this.setFromQuaternion(ic,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}di.DEFAULT_ORDER="XYZ";class yl{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Kf=0;const sc=new k,is=new Ti,ii=new mt,Rr=new k,Bs=new k,Jf=new k,$f=new Ti,rc=new k(1,0,0),ac=new k(0,1,0),oc=new k(0,0,1),lc={type:"added"},Qf={type:"removed"},ss={type:"childadded",child:null},za={type:"childremoved",child:null};class Ot extends Ki{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Kf++}),this.uuid=Ji(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Ot.DEFAULT_UP.clone();const e=new k,t=new di,n=new Ti,s=new k(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new mt},normalMatrix:{value:new Qe}}),this.matrix=new mt,this.matrixWorld=new mt,this.matrixAutoUpdate=Ot.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Ot.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new yl,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return is.setFromAxisAngle(e,t),this.quaternion.multiply(is),this}rotateOnWorldAxis(e,t){return is.setFromAxisAngle(e,t),this.quaternion.premultiply(is),this}rotateX(e){return this.rotateOnAxis(rc,e)}rotateY(e){return this.rotateOnAxis(ac,e)}rotateZ(e){return this.rotateOnAxis(oc,e)}translateOnAxis(e,t){return sc.copy(e).applyQuaternion(this.quaternion),this.position.add(sc.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(rc,e)}translateY(e){return this.translateOnAxis(ac,e)}translateZ(e){return this.translateOnAxis(oc,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ii.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Rr.copy(e):Rr.set(e,t,n);const s=this.parent;this.updateWorldMatrix(!0,!1),Bs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ii.lookAt(Bs,Rr,this.up):ii.lookAt(Rr,Bs,this.up),this.quaternion.setFromRotationMatrix(ii),s&&(ii.extractRotation(s.matrixWorld),is.setFromRotationMatrix(ii),this.quaternion.premultiply(is.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(pt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(lc),ss.child=e,this.dispatchEvent(ss),ss.child=null):pt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Qf),za.child=e,this.dispatchEvent(za),za.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ii.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ii.multiply(e.parent.matrixWorld)),e.applyMatrix4(ii),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(lc),ss.child=e,this.dispatchEvent(ss),ss.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){const a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Bs,e,Jf),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Bs,$f,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){const s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){const r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){const h=l[c];r(e.shapes,h)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){const o=a(e.geometries),l=a(e.materials),c=a(e.textures),u=a(e.images),h=a(e.shapes),f=a(e.skeletons),g=a(e.animations),p=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),f.length>0&&(n.skeletons=f),g.length>0&&(n.animations=g),p.length>0&&(n.nodes=p)}return n.object=s,n;function a(o){const l=[];for(const c in o){const u=o[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}Ot.DEFAULT_UP=new k(0,1,0);Ot.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ot.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class vn extends Ot{constructor(){super(),this.isGroup=!0,this.type="Group"}}const jf={type:"move"};class Ba{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new vn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new vn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new k,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new k),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new vn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new k,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new k,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(const _ of e.hand.values()){const d=t.getJointPose(_,n),m=this._getHandJoint(c,_);d!==null&&(m.matrix.fromArray(d.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=d.radius),m.visible=d!==null}const u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],f=u.position.distanceTo(h.position),g=.02,p=.005;c.inputState.pinching&&f>g+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=g-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(jf)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new vn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}const Iu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},gi={h:0,s:0,l:0},Cr={h:0,s:0,l:0};function Ha(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}class je{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=bn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ht.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=ht.workingColorSpace){return this.r=e,this.g=t,this.b=n,ht.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=ht.workingColorSpace){if(e=_l(e,1),t=at(t,0,1),n=at(n,0,1),t===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=Ha(a,r,e+1/3),this.g=Ha(a,r,e),this.b=Ha(a,r,e-1/3)}return ht.colorSpaceToWorking(this,s),this}setStyle(e,t=bn){function n(r){r!==void 0&&parseFloat(r)<1&&Ye("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Ye("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Ye("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=bn){const n=Iu[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Ye("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=fi(e.r),this.g=fi(e.g),this.b=fi(e.b),this}copyLinearToSRGB(e){return this.r=ys(e.r),this.g=ys(e.g),this.b=ys(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=bn){return ht.workingToColorSpace(tn.copy(this),e),Math.round(at(tn.r*255,0,255))*65536+Math.round(at(tn.g*255,0,255))*256+Math.round(at(tn.b*255,0,255))}getHexString(e=bn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ht.workingColorSpace){ht.workingToColorSpace(tn.copy(this),t);const n=tn.r,s=tn.g,r=tn.b,a=Math.max(n,s,r),o=Math.min(n,s,r);let l,c;const u=(o+a)/2;if(o===a)l=0,c=0;else{const h=a-o;switch(c=u<=.5?h/(a+o):h/(2-a-o),a){case n:l=(s-r)/h+(s<r?6:0);break;case s:l=(r-n)/h+2;break;case r:l=(n-s)/h+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=ht.workingColorSpace){return ht.workingToColorSpace(tn.copy(this),t),e.r=tn.r,e.g=tn.g,e.b=tn.b,e}getStyle(e=bn){ht.workingToColorSpace(tn.copy(this),e);const t=tn.r,n=tn.g,s=tn.b;return e!==bn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(gi),this.setHSL(gi.h+e,gi.s+t,gi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(gi),e.getHSL(Cr);const n=er(gi.h,Cr.h,t),s=er(gi.s,Cr.s,t),r=er(gi.l,Cr.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const tn=new je;je.NAMES=Iu;class Uu extends Ot{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new di,this.environmentIntensity=1,this.environmentRotation=new di,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}const Bn=new k,si=new k,Ga=new k,ri=new k,rs=new k,as=new k,cc=new k,ka=new k,Va=new k,Wa=new k,Xa=new Rt,qa=new Rt,Ya=new Rt;class kn{constructor(e=new k,t=new k,n=new k){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Bn.subVectors(e,t),s.cross(Bn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Bn.subVectors(s,t),si.subVectors(n,t),Ga.subVectors(e,t);const a=Bn.dot(Bn),o=Bn.dot(si),l=Bn.dot(Ga),c=si.dot(si),u=si.dot(Ga),h=a*c-o*o;if(h===0)return r.set(0,0,0),null;const f=1/h,g=(c*l-o*u)*f,p=(a*u-o*l)*f;return r.set(1-g-p,p,g)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,ri)===null?!1:ri.x>=0&&ri.y>=0&&ri.x+ri.y<=1}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,ri)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ri.x),l.addScaledVector(a,ri.y),l.addScaledVector(o,ri.z),l)}static getInterpolatedAttribute(e,t,n,s,r,a){return Xa.setScalar(0),qa.setScalar(0),Ya.setScalar(0),Xa.fromBufferAttribute(e,t),qa.fromBufferAttribute(e,n),Ya.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Xa,r.x),a.addScaledVector(qa,r.y),a.addScaledVector(Ya,r.z),a}static isFrontFacing(e,t,n,s){return Bn.subVectors(n,t),si.subVectors(e,t),Bn.cross(si).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Bn.subVectors(this.c,this.b),si.subVectors(this.a,this.b),Bn.cross(si).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return kn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return kn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return kn.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return kn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return kn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,s=this.b,r=this.c;let a,o;rs.subVectors(s,n),as.subVectors(r,n),ka.subVectors(e,n);const l=rs.dot(ka),c=as.dot(ka);if(l<=0&&c<=0)return t.copy(n);Va.subVectors(e,s);const u=rs.dot(Va),h=as.dot(Va);if(u>=0&&h<=u)return t.copy(s);const f=l*h-u*c;if(f<=0&&l>=0&&u<=0&&l-u>0)return a=l/(l-u),t.copy(n).addScaledVector(rs,a);Wa.subVectors(e,r);const g=rs.dot(Wa),p=as.dot(Wa);if(p>=0&&g<=p)return t.copy(r);const _=g*c-l*p;if(_<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(as,o);const d=u*p-g*h;if(d<=0&&h-u>=0&&g-p>=0)return cc.subVectors(r,s),o=(h-u)/(h-u+(g-p)),t.copy(s).addScaledVector(cc,o);const m=1/(d+_+f);return a=_*m,o=f*m,t.copy(n).addScaledVector(rs,a).addScaledVector(as,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class $i{constructor(e=new k(1/0,1/0,1/0),t=new k(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Hn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Hn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=Hn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Hn):Hn.fromBufferAttribute(r,a),Hn.applyMatrix4(e.matrixWorld),this.expandByPoint(Hn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Pr.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Pr.copy(n.boundingBox)),Pr.applyMatrix4(e.matrixWorld),this.union(Pr)}const s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Hn),Hn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Hs),Lr.subVectors(this.max,Hs),os.subVectors(e.a,Hs),ls.subVectors(e.b,Hs),cs.subVectors(e.c,Hs),vi.subVectors(ls,os),xi.subVectors(cs,ls),Fi.subVectors(os,cs);let t=[0,-vi.z,vi.y,0,-xi.z,xi.y,0,-Fi.z,Fi.y,vi.z,0,-vi.x,xi.z,0,-xi.x,Fi.z,0,-Fi.x,-vi.y,vi.x,0,-xi.y,xi.x,0,-Fi.y,Fi.x,0];return!Za(t,os,ls,cs,Lr)||(t=[1,0,0,0,1,0,0,0,1],!Za(t,os,ls,cs,Lr))?!1:(Dr.crossVectors(vi,xi),t=[Dr.x,Dr.y,Dr.z],Za(t,os,ls,cs,Lr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Hn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Hn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ai[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ai[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ai[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ai[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ai[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ai[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ai[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ai[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ai),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const ai=[new k,new k,new k,new k,new k,new k,new k,new k],Hn=new k,Pr=new $i,os=new k,ls=new k,cs=new k,vi=new k,xi=new k,Fi=new k,Hs=new k,Lr=new k,Dr=new k,Oi=new k;function Za(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Oi.fromArray(i,r);const o=s.x*Math.abs(Oi.x)+s.y*Math.abs(Oi.y)+s.z*Math.abs(Oi.z),l=e.dot(Oi),c=t.dot(Oi),u=n.dot(Oi);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}const ci=ed();function ed(){const i=new ArrayBuffer(4),e=new Float32Array(i),t=new Uint32Array(i),n=new Uint32Array(512),s=new Uint32Array(512);for(let l=0;l<256;++l){const c=l-127;c<-27?(n[l]=0,n[l|256]=32768,s[l]=24,s[l|256]=24):c<-14?(n[l]=1024>>-c-14,n[l|256]=1024>>-c-14|32768,s[l]=-c-1,s[l|256]=-c-1):c<=15?(n[l]=c+15<<10,n[l|256]=c+15<<10|32768,s[l]=13,s[l|256]=13):c<128?(n[l]=31744,n[l|256]=64512,s[l]=24,s[l|256]=24):(n[l]=31744,n[l|256]=64512,s[l]=13,s[l|256]=13)}const r=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,u=0;for(;(c&8388608)===0;)c<<=1,u-=8388608;c&=-8388609,u+=947912704,r[l]=c|u}for(let l=1024;l<2048;++l)r[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)a[l]=l<<23;a[31]=1199570944,a[32]=2147483648;for(let l=33;l<63;++l)a[l]=2147483648+(l-32<<23);a[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(o[l]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:s,mantissaTable:r,exponentTable:a,offsetTable:o}}function td(i){Math.abs(i)>65504&&Ye("DataUtils.toHalfFloat(): Value out of range."),i=at(i,-65504,65504),ci.floatView[0]=i;const e=ci.uint32View[0],t=e>>23&511;return ci.baseTable[t]+((e&8388607)>>ci.shiftTable[t])}function nd(i){const e=i>>10;return ci.uint32View[0]=ci.mantissaTable[ci.offsetTable[e]+(i&1023)]+ci.exponentTable[e],ci.floatView[0]}class Jo{static toHalfFloat(e){return td(e)}static fromHalfFloat(e){return nd(e)}}const Ht=new k,Nr=new he;let id=0;class pn extends Ki{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:id++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Sf,this.updateRanges=[],this.gpuType=Wn,this.version=0,this._normalizationScale=e!==void 0?Ml(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Nr.fromBufferAttribute(this,t),Nr.applyMatrix3(e),this.setXY(t,Nr.x,Nr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Ht.fromBufferAttribute(this,t),Ht.applyMatrix3(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Ht.fromBufferAttribute(this,t),Ht.applyMatrix4(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Ht.fromBufferAttribute(this,t),Ht.applyNormalMatrix(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Ht.fromBufferAttribute(this,t),Ht.transformDirection(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Lu(e,this.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):Du(e,this.array)}}class Fu extends pn{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class Ou extends pn{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class We extends pn{constructor(e,t,n){super(new Float32Array(e),t,n)}}const sd=new $i,Gs=new k,Ka=new k;class vr{constructor(e=new k,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):sd.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Gs.subVectors(e,this.center);const t=Gs.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Gs,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ka.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Gs.copy(e.center).add(Ka)),this.expandByPoint(Gs.copy(e.center).sub(Ka))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let rd=0;const Cn=new mt,Ja=new Ot,us=new k,yn=new $i,ks=new $i,Zt=new k;class Tt extends Ki{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:rd++}),this.uuid=Ji(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(yf(e)?Ou:Fu)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new Qe().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Cn.makeRotationFromQuaternion(e),this.applyMatrix4(Cn),this}rotateX(e){return Cn.makeRotationX(e),this.applyMatrix4(Cn),this}rotateY(e){return Cn.makeRotationY(e),this.applyMatrix4(Cn),this}rotateZ(e){return Cn.makeRotationZ(e),this.applyMatrix4(Cn),this}translate(e,t,n){return Cn.makeTranslation(e,t,n),this.applyMatrix4(Cn),this}scale(e,t,n){return Cn.makeScale(e,t,n),this.applyMatrix4(Cn),this}lookAt(e){return Ja.lookAt(e),Ja.updateMatrix(),this.applyMatrix4(Ja.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(us).negate(),this.translate(us.x,us.y,us.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let s=0,r=e.length;s<r;s++){const a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new We(n,3))}else{const n=Math.min(e.length,t.count);for(let s=0;s<n;s++){const r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Ye("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new $i);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){pt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new k(-1/0,-1/0,-1/0),new k(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){const r=t[n];yn.setFromBufferAttribute(r),this.morphTargetsRelative?(Zt.addVectors(this.boundingBox.min,yn.min),this.boundingBox.expandByPoint(Zt),Zt.addVectors(this.boundingBox.max,yn.max),this.boundingBox.expandByPoint(Zt)):(this.boundingBox.expandByPoint(yn.min),this.boundingBox.expandByPoint(yn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&pt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new vr);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){pt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new k,1/0);return}if(e){const n=this.boundingSphere.center;if(yn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){const o=t[r];ks.setFromBufferAttribute(o),this.morphTargetsRelative?(Zt.addVectors(yn.min,ks.min),yn.expandByPoint(Zt),Zt.addVectors(yn.max,ks.max),yn.expandByPoint(Zt)):(yn.expandByPoint(ks.min),yn.expandByPoint(ks.max))}yn.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)Zt.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Zt));if(t)for(let r=0,a=t.length;r<a;r++){const o=t[r],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)Zt.fromBufferAttribute(o,c),l&&(us.fromBufferAttribute(e,c),Zt.add(us)),s=Math.max(s,n.distanceToSquared(Zt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&pt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){pt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,s=t.normal,r=t.uv;let a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new pn(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));const o=[],l=[],c=new Uint8Array(n.count);for(let L=0;L<n.count;L++)o[L]=new k,l[L]=new k;const u=new k,h=new k,f=new k,g=new he,p=new he,_=new he,d=new k,m=new k;function x(L,R,N){c[L]=c[R]=c[N]=1,u.fromBufferAttribute(n,L),h.fromBufferAttribute(n,R),f.fromBufferAttribute(n,N),g.fromBufferAttribute(r,L),p.fromBufferAttribute(r,R),_.fromBufferAttribute(r,N),h.sub(u),f.sub(u),p.sub(g),_.sub(g);const O=1/(p.x*_.y-_.x*p.y);isFinite(O)&&(d.copy(h).multiplyScalar(_.y).addScaledVector(f,-p.y).multiplyScalar(O),m.copy(f).multiplyScalar(p.x).addScaledVector(h,-_.x).multiplyScalar(O),o[L].add(d),o[R].add(d),o[N].add(d),l[L].add(m),l[R].add(m),l[N].add(m))}let S=this.groups;S.length===0&&(S=[{start:0,count:e.count}]);for(let L=0,R=S.length;L<R;++L){const N=S[L],O=N.start,W=N.count;for(let D=O,I=O+W;D<I;D+=3)x(e.getX(D+0),e.getX(D+1),e.getX(D+2))}const M=new k,b=new k,y=new k,v=new k;function E(L){y.fromBufferAttribute(s,L),v.copy(y);const R=o[L];M.copy(R),M.sub(y.multiplyScalar(y.dot(R))).normalize(),b.crossVectors(v,R);const O=b.dot(l[L])<0?-1:1;a.setXYZW(L,M.x,M.y,M.z,O)}for(let L=0,R=n.count;L<R;++L)c[L]&&E(L);this._transformed=!0}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new pn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,g=n.count;f<g;f++)n.setXYZ(f,0,0,0);const s=new k,r=new k,a=new k,o=new k,l=new k,c=new k,u=new k,h=new k;if(e)for(let f=0,g=e.count;f<g;f+=3){const p=e.getX(f+0),_=e.getX(f+1),d=e.getX(f+2);s.fromBufferAttribute(t,p),r.fromBufferAttribute(t,_),a.fromBufferAttribute(t,d),u.subVectors(a,r),h.subVectors(s,r),u.cross(h),o.fromBufferAttribute(n,p),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,d),o.add(u),l.add(u),c.add(u),n.setXYZ(p,o.x,o.y,o.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(d,c.x,c.y,c.z)}else for(let f=0,g=t.count;f<g;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),a.fromBufferAttribute(t,f+2),u.subVectors(a,r),h.subVectors(s,r),u.cross(h),n.setXYZ(f+0,u.x,u.y,u.z),n.setXYZ(f+1,u.x,u.y,u.z),n.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Zt.fromBufferAttribute(e,t),Zt.normalize(),e.setXYZ(t,Zt.x,Zt.y,Zt.z)}toNonIndexed(){function e(o,l){const c=o.array,u=o.itemSize,h=o.normalized,f=new c.constructor(l.length*u);let g=0,p=0;for(let _=0,d=l.length;_<d;_++){o.isInterleavedBufferAttribute?g=l[_]*o.data.stride+o.offset:g=l[_]*u;for(let m=0;m<u;m++)f[p++]=c[g++]}return new pn(f,u,h)}if(this.index===null)return Ye("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Tt,n=this.index.array,s=this.attributes;for(const o in s){const l=s[o],c=e(l,n);t.setAttribute(o,c)}const r=this.morphAttributes;for(const o in r){const l=[],c=r[o];for(let u=0,h=c.length;u<h;u++){const f=c[u],g=e(f,n);l.push(g)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const l in n){const c=n[l];e.data.attributes[l]=c.toJSON(e.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],u=[];for(let h=0,f=c.length;h<f;h++){const g=c[h];u.push(g.toJSON(e.data))}u.length>0&&(s[l]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone());const s=e.attributes;for(const c in s){const u=s[c];this.setAttribute(c,u.clone(t))}const r=e.morphAttributes;for(const c in r){const u=[],h=r[c];for(let f=0,g=h.length;f<g;f++)u.push(h[f].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let c=0,u=a.length;c<u;c++){const h=a[c];this.addGroup(h.start,h.count,h.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}const $a=new k,ad=new k,od=new Qe;class Gn{constructor(e=new k(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const s=$a.subVectors(n,t).cross(ad.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){const s=e.delta($a),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||od.getNormalMatrix(e),s=this.coplanarPoint($a).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let ld=0;class xr extends Ki{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ld++}),this.uuid=Ji(),this.name="",this.type="Material",this.blending=Qs,this.side=qi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=cu,this.blendDst=uu,this.blendEquation=xs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new je(0,0,0),this.blendAlpha=0,this.depthFunc=ir,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=mf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Na,this.stencilZFail=Na,this.stencilZPass=Na,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){Ye(`Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){Ye(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const a=[];for(const o in r){const l=r[o];delete l.metadata,a.push(l)}return a}if(t){const r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new je().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Gn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new he().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new he().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}const oi=new k,Qa=new k,Ir=new k,Ur=new k;class zu{constructor(e=new k,t=new k(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,oi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=oi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(oi.copy(this.origin).addScaledVector(this.direction,t),oi.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Qa.copy(e).add(t).multiplyScalar(.5),Ir.copy(t).sub(e).normalize(),Ur.copy(this.origin).sub(Qa);const r=e.distanceTo(t)*.5,a=-this.direction.dot(Ir),o=Ur.dot(this.direction),l=-Ur.dot(Ir),c=Ur.lengthSq(),u=Math.abs(1-a*a);let h,f,g,p;if(u>0)if(h=a*l-o,f=a*o-l,p=r*u,h>=0)if(f>=-p)if(f<=p){const _=1/u;h*=_,f*=_,g=h*(h+a*f+2*o)+f*(a*h+f+2*l)+c}else f=r,h=Math.max(0,-(a*f+o)),g=-h*h+f*(f+2*l)+c;else f=-r,h=Math.max(0,-(a*f+o)),g=-h*h+f*(f+2*l)+c;else f<=-p?(h=Math.max(0,-(-a*r+o)),f=h>0?-r:Math.min(Math.max(-r,-l),r),g=-h*h+f*(f+2*l)+c):f<=p?(h=0,f=Math.min(Math.max(-r,-l),r),g=f*(f+2*l)+c):(h=Math.max(0,-(a*r+o)),f=h>0?r:Math.min(Math.max(-r,-l),r),g=-h*h+f*(f+2*l)+c);else f=a>0?-r:r,h=Math.max(0,-(a*f+o)),g=-h*h+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(Qa).addScaledVector(Ir,f),g}intersectSphere(e,t){if(e.radius<0)return null;oi.subVectors(e.center,this.origin);const n=oi.dot(this.direction),s=oi.dot(oi)-n*n,r=e.radius*e.radius;if(s>r)return null;const a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l;const c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return c>=0?(n=(e.min.x-f.x)*c,s=(e.max.x-f.x)*c):(n=(e.max.x-f.x)*c,s=(e.min.x-f.x)*c),u>=0?(r=(e.min.y-f.y)*u,a=(e.max.y-f.y)*u):(r=(e.max.y-f.y)*u,a=(e.min.y-f.y)*u),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),h>=0?(o=(e.min.z-f.z)*h,l=(e.max.z-f.z)*h):(o=(e.max.z-f.z)*h,l=(e.min.z-f.z)*h),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,oi)!==null}intersectTriangle(e,t,n,s,r){const a=this.origin,o=this.direction,l=o.x,c=o.y,u=o.z,h=e.x-a.x,f=e.y-a.y,g=e.z-a.z,p=t.x-a.x,_=t.y-a.y,d=t.z-a.z,m=n.x-a.x,x=n.y-a.y,S=n.z-a.z,M=Math.abs(l),b=Math.abs(c),y=Math.abs(u);let v,E,L,R,N,O,W,D,I,z,w,$;if(M>=b&&M>=y?(L=l,O=h,I=p,$=m,l>=0?(v=c,E=u,R=f,N=g,W=_,D=d,z=x,w=S):(v=u,E=c,R=g,N=f,W=d,D=_,z=S,w=x)):b>=y?(L=c,O=f,I=_,$=x,c>=0?(v=u,E=l,R=g,N=h,W=d,D=p,z=S,w=m):(v=l,E=u,R=h,N=g,W=p,D=d,z=m,w=S)):(L=u,O=g,I=d,$=S,u>=0?(v=l,E=c,R=h,N=f,W=p,D=_,z=m,w=x):(v=c,E=l,R=f,N=h,W=_,D=p,z=x,w=m)),L===0)return null;const X=v/L,ee=E/L,V=1/L,le=R-X*O,ve=N-ee*O,Y=W-X*I,q=D-ee*I,ie=z-X*$,fe=w-ee*$,ce=ie*q-fe*Y,be=le*fe-ve*ie,Re=Y*ve-q*le;if(s){if(ce<0||be<0||Re<0)return null}else if((ce<0||be<0||Re<0)&&(ce>0||be>0||Re>0))return null;const ue=ce+be+Re;if(ue===0)return null;const De=V*(ce*O+be*I+Re*$);return(ue>0?De<0:De>0)?null:this.at(De/ue,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Xi extends xr{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new je(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new di,this.combine=hu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const uc=new mt,zi=new zu,Fr=new vr,hc=new k,Or=new k,zr=new k,Br=new k,ja=new k,Hr=new k,fc=new k,Gr=new k;class ft extends Ot{constructor(e=new Tt,t=new Xi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);const o=this.morphTargetInfluences;if(r&&o){Hr.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const u=o[l],h=r[l];u!==0&&(ja.fromBufferAttribute(h,e),a?Hr.addScaledVector(ja,u):Hr.addScaledVector(ja.sub(t),u))}t.add(Hr)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Fr.copy(n.boundingSphere),Fr.applyMatrix4(r),zi.copy(e.ray).recast(e.near),!(Fr.containsPoint(zi.origin)===!1&&(zi.intersectSphere(Fr,hc)===null||zi.origin.distanceToSquared(hc)>(e.far-e.near)**2))&&(uc.copy(r).invert(),zi.copy(e.ray).applyMatrix4(uc),!(n.boundingBox!==null&&zi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,zi)))}_computeIntersections(e,t,n){let s;const r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,f=r.groups,g=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,_=f.length;p<_;p++){const d=f[p],m=a[d.materialIndex],x=Math.max(d.start,g.start),S=Math.min(o.count,Math.min(d.start+d.count,g.start+g.count));for(let M=x,b=S;M<b;M+=3){const y=o.getX(M),v=o.getX(M+1),E=o.getX(M+2);s=kr(this,m,e,n,c,u,h,y,v,E),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=d.materialIndex,t.push(s))}}else{const p=Math.max(0,g.start),_=Math.min(o.count,g.start+g.count);for(let d=p,m=_;d<m;d+=3){const x=o.getX(d),S=o.getX(d+1),M=o.getX(d+2);s=kr(this,a,e,n,c,u,h,x,S,M),s&&(s.faceIndex=Math.floor(d/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,_=f.length;p<_;p++){const d=f[p],m=a[d.materialIndex],x=Math.max(d.start,g.start),S=Math.min(l.count,Math.min(d.start+d.count,g.start+g.count));for(let M=x,b=S;M<b;M+=3){const y=M,v=M+1,E=M+2;s=kr(this,m,e,n,c,u,h,y,v,E),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=d.materialIndex,t.push(s))}}else{const p=Math.max(0,g.start),_=Math.min(l.count,g.start+g.count);for(let d=p,m=_;d<m;d+=3){const x=d,S=d+1,M=d+2;s=kr(this,a,e,n,c,u,h,x,S,M),s&&(s.faceIndex=Math.floor(d/3),t.push(s))}}}}function cd(i,e,t,n,s,r,a,o){let l;if(e.side===rn?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===qi,o),l===null)return null;Gr.copy(o),Gr.applyMatrix4(i.matrixWorld);const c=t.ray.origin.distanceTo(Gr);return c<t.near||c>t.far?null:{distance:c,point:Gr.clone(),object:i}}function kr(i,e,t,n,s,r,a,o,l,c){i.getVertexPosition(o,Or),i.getVertexPosition(l,zr),i.getVertexPosition(c,Br);const u=cd(i,e,t,n,Or,zr,Br,fc);if(u){const h=new k;kn.getBarycoord(fc,Or,zr,Br,h),s&&(u.uv=kn.getInterpolatedAttribute(s,o,l,c,h,new he)),r&&(u.uv1=kn.getInterpolatedAttribute(r,o,l,c,h,new he)),a&&(u.normal=kn.getInterpolatedAttribute(a,o,l,c,h,new k),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));const f={a:o,b:l,c,normal:new k,materialIndex:0};kn.getNormal(Or,zr,Br,f.normal),u.face=f,u.barycoord=h}return u}class lr extends an{constructor(e=null,t=1,n=1,s,r,a,o,l,c=$t,u=$t,h,f){super(null,a,o,l,c,u,s,r,h,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Nn extends pn{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const hs=new mt,dc=new mt,Vr=[],pc=new $i,ud=new mt,Vs=new ft,Ws=new vr;class Ea extends ft{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Nn(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,ud)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new $i),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,hs),pc.copy(e.boundingBox).applyMatrix4(hs),this.boundingBox.union(pc)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new vr),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,hs),Ws.copy(e.boundingSphere).applyMatrix4(hs),this.boundingSphere.union(Ws)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){const n=this.matrixWorld,s=this.count;if(Vs.geometry=this.geometry,Vs.material=this.material,Vs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ws.copy(this.boundingSphere),Ws.applyMatrix4(n),e.ray.intersectsSphere(Ws)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,hs),dc.multiplyMatrices(n,hs),Vs.matrixWorld=dc,Vs.raycast(e,Vr);for(let a=0,o=Vr.length;a<o;a++){const l=Vr[a];l.instanceId=r,l.object=this,t.push(l)}Vr.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Nn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){const n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new lr(new Float32Array(s*this.count),s,this.count,ml,Wn));const r=this.morphTexture.source.data.data;let a=0;for(let c=0;c<n.length;c++)a+=n[c];const o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Bi=new vr,hd=new he(.5,.5),Wr=new k;class cr{constructor(e=new Gn,t=new Gn,n=new Gn,s=new Gn,r=new Gn,a=new Gn){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Xn,n=!1){const s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],u=r[4],h=r[5],f=r[6],g=r[7],p=r[8],_=r[9],d=r[10],m=r[11],x=r[12],S=r[13],M=r[14],b=r[15];if(s[0].setComponents(c-a,g-u,m-p,b-x).normalize(),s[1].setComponents(c+a,g+u,m+p,b+x).normalize(),s[2].setComponents(c+o,g+h,m+_,b+S).normalize(),s[3].setComponents(c-o,g-h,m-_,b-S).normalize(),n)s[4].setComponents(l,f,d,M).normalize(),s[5].setComponents(c-l,g-f,m-d,b-M).normalize();else if(s[4].setComponents(c-l,g-f,m-d,b-M).normalize(),t===Xn)s[5].setComponents(c+l,g+f,m+d,b+M).normalize();else if(t===ar)s[5].setComponents(l,f,d,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Bi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Bi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Bi)}intersectsSprite(e){Bi.center.set(0,0,0);const t=hd.distanceTo(e.center);return Bi.radius=.7071067811865476+t,Bi.applyMatrix4(e.matrixWorld),this.intersectsSphere(Bi)}intersectsSphere(e){const t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const s=t[n];if(Wr.x=s.normal.x>0?e.max.x:e.min.x,Wr.y=s.normal.y>0?e.max.y:e.min.y,Wr.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Wr)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const mc=new mt;class bl{constructor(){this.coordinateSystem=Xn,this._frustums=[],this._count=0}setFromArrayCamera(e){const t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){const r=t[s];mc.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new cr),n[s].setFromProjectionMatrix(mc,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new cr),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new bl().copy(this)}}class Bu extends an{constructor(e=[],t=bs,n,s,r,a,o,l,c,u){super(e,t,n,s,r,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class fd extends an{constructor(e,t,n,s,r,a,o,l,c){super(e,t,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class ws extends an{constructor(e,t,n=ei,s,r,a,o=$t,l=$t,c,u=wi,h=1){if(u!==wi&&u!==Ei)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const f={width:e,height:t,depth:h};super(f,s,r,a,o,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Sl(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class Hu extends ws{constructor(e,t=ei,n=bs,s,r,a=$t,o=$t,l,c=wi){const u={width:e,height:e,depth:1},h=[u,u,u,u,u,u];super(e,e,t,n,s,r,a,o,l,c),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class Gu extends an{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class Ps extends Tt{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};const o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);const l=[],c=[],u=[],h=[];let f=0,g=0;p("z","y","x",-1,-1,n,t,e,a,r,0),p("z","y","x",1,-1,n,t,-e,a,r,1),p("x","z","y",1,1,e,n,t,s,a,2),p("x","z","y",1,-1,e,n,-t,s,a,3),p("x","y","z",1,-1,e,t,n,s,r,4),p("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new We(c,3)),this.setAttribute("normal",new We(u,3)),this.setAttribute("uv",new We(h,2));function p(_,d,m,x,S,M,b,y,v,E,L){const R=M/v,N=b/E,O=M/2,W=b/2,D=y/2,I=v+1,z=E+1;let w=0,$=0;const X=new k;for(let ee=0;ee<z;ee++){const V=ee*N-W;for(let le=0;le<I;le++){const ve=le*R-O;X[_]=ve*x,X[d]=V*S,X[m]=D,c.push(X.x,X.y,X.z),X[_]=0,X[d]=0,X[m]=y>0?1:-1,u.push(X.x,X.y,X.z),h.push(le/v),h.push(1-ee/E),w+=1}}for(let ee=0;ee<E;ee++)for(let V=0;V<v;V++){const le=f+V+I*ee,ve=f+V+I*(ee+1),Y=f+(V+1)+I*(ee+1),q=f+(V+1)+I*ee;l.push(le,ve,q),l.push(ve,Y,q),$+=6}o.addGroup(g,$,L),g+=$,f+=w}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ps(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class wa extends Tt{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);const r=[],a=[],o=[],l=[],c=new k,u=new he;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let h=0,f=3;h<=t;h++,f+=3){const g=n+h/t*s;c.x=e*Math.cos(g),c.y=e*Math.sin(g),a.push(c.x,c.y,c.z),o.push(0,0,1),u.x=(a[f]/e+1)/2,u.y=(a[f+1]/e+1)/2,l.push(u.x,u.y)}for(let h=1;h<=t;h++)r.push(h,h+1,0);this.setIndex(r),this.setAttribute("position",new We(a,3)),this.setAttribute("normal",new We(o,3)),this.setAttribute("uv",new We(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new wa(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class mn extends Tt{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};const c=this;s=Math.floor(s),r=Math.floor(r);const u=[],h=[],f=[],g=[];let p=0;const _=[],d=n/2;let m=0;x(),a===!1&&(e>0&&S(!0),t>0&&S(!1)),this.setIndex(u),this.setAttribute("position",new We(h,3)),this.setAttribute("normal",new We(f,3)),this.setAttribute("uv",new We(g,2));function x(){const M=new k,b=new k;let y=0;const v=(t-e)/n;for(let E=0;E<=r;E++){const L=[],R=E/r,N=R*(t-e)+e;for(let O=0;O<=s;O++){const W=O/s,D=W*l+o,I=Math.sin(D),z=Math.cos(D);b.x=N*I,b.y=-R*n+d,b.z=N*z,h.push(b.x,b.y,b.z),M.set(I,v,z).normalize(),f.push(M.x,M.y,M.z),g.push(W,1-R),L.push(p++)}_.push(L)}for(let E=0;E<s;E++)for(let L=0;L<r;L++){const R=_[L][E],N=_[L+1][E],O=_[L+1][E+1],W=_[L][E+1];(e>0||L!==0)&&(u.push(R,N,W),y+=3),(t>0||L!==r-1)&&(u.push(N,O,W),y+=3)}c.addGroup(m,y,0),m+=y}function S(M){const b=p,y=new he,v=new k;let E=0;const L=M===!0?e:t,R=M===!0?1:-1;for(let O=1;O<=s;O++)h.push(0,d*R,0),f.push(0,R,0),g.push(.5,.5),p++;const N=p;for(let O=0;O<=s;O++){const D=O/s*l+o,I=Math.cos(D),z=Math.sin(D);v.x=L*z,v.y=d*R,v.z=L*I,h.push(v.x,v.y,v.z),f.push(0,R,0),y.x=I*.5+.5,y.y=z*.5*R+.5,g.push(y.x,y.y),p++}for(let O=0;O<s;O++){const W=b+O,D=N+O;M===!0?u.push(D,D+1,W):u.push(D+1,D,W),E+=3}c.addGroup(m,E,M===!0?1:2),m+=E}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new mn(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class _r extends mn{constructor(e=1,t=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new _r(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Ta extends Tt{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};const r=[],a=[];o(s),c(n),u(),this.setAttribute("position",new We(r,3)),this.setAttribute("normal",new We(r.slice(),3)),this.setAttribute("uv",new We(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(x){const S=new k,M=new k,b=new k;for(let y=0;y<t.length;y+=3)g(t[y+0],S),g(t[y+1],M),g(t[y+2],b),l(S,M,b,x)}function l(x,S,M,b){const y=b+1,v=[];for(let E=0;E<=y;E++){v[E]=[];const L=x.clone().lerp(M,E/y),R=S.clone().lerp(M,E/y),N=y-E;for(let O=0;O<=N;O++)O===0&&E===y?v[E][O]=L:v[E][O]=L.clone().lerp(R,O/N)}for(let E=0;E<y;E++)for(let L=0;L<2*(y-E)-1;L++){const R=Math.floor(L/2);L%2===0?(f(v[E][R+1]),f(v[E+1][R]),f(v[E][R])):(f(v[E][R+1]),f(v[E+1][R+1]),f(v[E+1][R]))}}function c(x){const S=new k;for(let M=0;M<r.length;M+=3)S.x=r[M+0],S.y=r[M+1],S.z=r[M+2],S.normalize().multiplyScalar(x),r[M+0]=S.x,r[M+1]=S.y,r[M+2]=S.z}function u(){const x=new k;for(let S=0;S<r.length;S+=3){x.x=r[S+0],x.y=r[S+1],x.z=r[S+2];const M=d(x)/2/Math.PI+.5,b=m(x)/Math.PI+.5;a.push(M,1-b)}p(),h()}function h(){for(let x=0;x<a.length;x+=6){const S=a[x+0],M=a[x+2],b=a[x+4],y=Math.max(S,M,b),v=Math.min(S,M,b);y>.9&&v<.1&&(S<.2&&(a[x+0]+=1),M<.2&&(a[x+2]+=1),b<.2&&(a[x+4]+=1))}}function f(x){r.push(x.x,x.y,x.z)}function g(x,S){const M=x*3;S.x=e[M+0],S.y=e[M+1],S.z=e[M+2]}function p(){const x=new k,S=new k,M=new k,b=new k,y=new he,v=new he,E=new he;for(let L=0,R=0;L<r.length;L+=9,R+=6){x.set(r[L+0],r[L+1],r[L+2]),S.set(r[L+3],r[L+4],r[L+5]),M.set(r[L+6],r[L+7],r[L+8]),y.set(a[R+0],a[R+1]),v.set(a[R+2],a[R+3]),E.set(a[R+4],a[R+5]),b.copy(x).add(S).add(M).divideScalar(3);const N=d(b);_(y,R+0,x,N),_(v,R+2,S,N),_(E,R+4,M,N)}}function _(x,S,M,b){b<0&&x.x===1&&(a[S]=x.x-1),M.x===0&&M.z===0&&(a[S]=b/2/Math.PI+.5)}function d(x){return Math.atan2(x.z,-x.x)}function m(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ta(e.vertices,e.indices,e.radius,e.detail)}}class ti{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Ye("Curve: .getPoint() not implemented.")}getPointAt(e,t){const n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){const n=this.getLengths();let s=0;const r=n.length;let a;t?a=t:a=e*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);const u=n[s],f=n[s+1]-u,g=(a-u)/f;return(s+g)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);const a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new he:new k);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){const n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){const n=new k,s=[],r=[],a=[],o=new k,l=new mt;for(let g=0;g<=e;g++){const p=g/e;s[g]=this.getTangentAt(p,new k)}r[0]=new k,a[0]=new k;let c=Number.MAX_VALUE;const u=Math.abs(s[0].x),h=Math.abs(s[0].y),f=Math.abs(s[0].z);u<=c&&(c=u,n.set(1,0,0)),h<=c&&(c=h,n.set(0,1,0)),f<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let g=1;g<=e;g++){if(r[g]=r[g-1].clone(),a[g]=a[g-1].clone(),o.crossVectors(s[g-1],s[g]),o.length()>Number.EPSILON){o.normalize();const p=Math.acos(at(s[g-1].dot(s[g]),-1,1));r[g].applyMatrix4(l.makeRotationAxis(o,p))}a[g].crossVectors(s[g],r[g])}if(t===!0){let g=Math.acos(at(r[0].dot(r[e]),-1,1));g/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(g=-g);for(let p=1;p<=e;p++)r[p].applyMatrix4(l.makeRotationAxis(s[p],g*p)),a[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){const e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}}class El extends ti{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new he){const n=t,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);const o=this.aStartAngle+e*r;let l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),f=l-this.aX,g=c-this.aY;l=f*u-g*h+this.aX,c=f*h+g*u+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class dd extends El{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}}function wl(){let i=0,e=0,t=0,n=0;function s(r,a,o,l){i=r,e=o,t=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,u,h){let f=(a-r)/c-(o-r)/(c+u)+(o-a)/u,g=(o-a)/u-(l-a)/(u+h)+(l-o)/h;f*=u,g*=u,s(a,o,f,g)},calc:function(r){const a=r*r,o=a*r;return i+e*r+t*a+n*o}}}const gc=new k,vc=new k,eo=new wl,to=new wl,no=new wl;class Mr extends ti{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new k){const n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e;let o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,u;this.closed||o>0?c=s[(o-1)%r]:(vc.subVectors(s[0],s[1]).add(s[0]),c=vc);const h=s[o%r],f=s[(o+1)%r];if(this.closed||o+2<r?u=s[(o+2)%r]:(gc.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=gc),this.curveType==="centripetal"||this.curveType==="chordal"){const g=this.curveType==="chordal"?.5:.25;let p=Math.pow(c.distanceToSquared(h),g),_=Math.pow(h.distanceToSquared(f),g),d=Math.pow(f.distanceToSquared(u),g);_<1e-4&&(_=1),p<1e-4&&(p=_),d<1e-4&&(d=_),eo.initNonuniformCatmullRom(c.x,h.x,f.x,u.x,p,_,d),to.initNonuniformCatmullRom(c.y,h.y,f.y,u.y,p,_,d),no.initNonuniformCatmullRom(c.z,h.z,f.z,u.z,p,_,d)}else this.curveType==="catmullrom"&&(eo.initCatmullRom(c.x,h.x,f.x,u.x,this.tension),to.initCatmullRom(c.y,h.y,f.y,u.y,this.tension),no.initCatmullRom(c.z,h.z,f.z,u.z,this.tension));return n.set(eo.calc(l),to.calc(l),no.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(new k().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function xc(i,e,t,n,s){const r=(n-e)*.5,a=(s-t)*.5,o=i*i,l=i*o;return(2*t-2*n+r+a)*l+(-3*t+3*n-2*r-a)*o+r*i+t}function pd(i,e){const t=1-i;return t*t*e}function md(i,e){return 2*(1-i)*i*e}function gd(i,e){return i*i*e}function tr(i,e,t,n){return pd(i,e)+md(i,t)+gd(i,n)}function vd(i,e){const t=1-i;return t*t*t*e}function xd(i,e){const t=1-i;return 3*t*t*i*e}function _d(i,e){return 3*(1-i)*i*i*e}function Md(i,e){return i*i*i*e}function nr(i,e,t,n,s){return vd(i,e)+xd(i,t)+_d(i,n)+Md(i,s)}class ku extends ti{constructor(e=new he,t=new he,n=new he,s=new he){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new he){const n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(nr(e,s.x,r.x,a.x,o.x),nr(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Sd extends ti{constructor(e=new k,t=new k,n=new k,s=new k){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new k){const n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(nr(e,s.x,r.x,a.x,o.x),nr(e,s.y,r.y,a.y,o.y),nr(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Vu extends ti{constructor(e=new he,t=new he){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new he){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new he){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class yd extends ti{constructor(e=new k,t=new k){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new k){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new k){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Wu extends ti{constructor(e=new he,t=new he,n=new he){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new he){const n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(tr(e,s.x,r.x,a.x),tr(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Xu extends ti{constructor(e=new k,t=new k,n=new k){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new k){const n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(tr(e,s.x,r.x,a.x),tr(e,s.y,r.y,a.y),tr(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class qu extends ti{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new he){const n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],u=s[a>s.length-2?s.length-1:a+1],h=s[a>s.length-3?s.length-1:a+2];return n.set(xc(o,l.x,c.x,u.x,h.x),xc(o,l.y,c.y,u.y,h.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(s.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(new he().fromArray(s))}return this}}var ga=Object.freeze({__proto__:null,ArcCurve:dd,CatmullRomCurve3:Mr,CubicBezierCurve:ku,CubicBezierCurve3:Sd,EllipseCurve:El,LineCurve:Vu,LineCurve3:yd,QuadraticBezierCurve:Wu,QuadraticBezierCurve3:Xu,SplineCurve:qu});class bd extends ti{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ga[n](t,e))}return this}getPoint(e,t){const n=e*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=n){const a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}r++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let n;for(let s=0,r=this.curves;s<r.length;s++){const a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){const u=l[c];n&&n.equals(u)||(t.push(u),n=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){const s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const s=e.curves[t];this.curves.push(new ga[s.type]().fromJSON(s))}return this.cacheLengths=null,this}}class _c extends bd{constructor(e){super(),this.type="Path",this.currentPoint=new he,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const n=new Vu(this.currentPoint.clone(),new he(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){const r=new Wu(this.currentPoint.clone(),new he(e,t),new he(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,a){const o=new ku(this.currentPoint.clone(),new he(e,t),new he(n,s),new he(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),n=new qu(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,a){const o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,s,r,a),this}absarc(e,t,n,s,r,a){return this.absellipse(e,t,n,n,s,r,a),this}ellipse(e,t,n,s,r,a,o,l){const c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+c,t+u,n,s,r,a,o,l),this}absellipse(e,t,n,s,r,a,o,l){const c=new El(e,t,n,s,r,a,o,l);if(this.curves.length>0){const h=c.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(c);const u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class Yu extends _c{constructor(e){super(e),this.uuid=Ji(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){const s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const s=e.holes[t];this.holes.push(new _c().fromJSON(s))}return this}}function Ed(i,e,t=2){const n=e&&e.length,s=n?e[0]*t:i.length;let r=Zu(i,0,s,t,!0);const a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=Cd(i,e,r,t)),i.length>80*t){o=i[0],l=i[1];let u=o,h=l;for(let f=t;f<s;f+=t){const g=i[f],p=i[f+1];g<o&&(o=g),p<l&&(l=p),g>u&&(u=g),p>h&&(h=p)}c=Math.max(u-o,h-l),c=c!==0?32767/c:0}return ur(r,a,t,o,l,c,0),a}function Zu(i,e,t,n,s){let r;if(s===Hd(i,e,t,n)>0)for(let a=e;a<t;a+=n)r=Mc(a/n|0,i[a],i[a+1],r);else for(let a=t-n;a>=e;a-=n)r=Mc(a/n|0,i[a],i[a+1],r);return r&&Ts(r,r.next)&&(fr(r),r=r.next),r}function Zi(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Ts(t,t.next)||It(t.prev,t,t.next)===0)){if(fr(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function ur(i,e,t,n,s,r,a){if(!i)return;!a&&r&&Id(i,n,s,r);let o=i;for(;i.prev!==i.next;){const l=i.prev,c=i.next;if(r?Td(i,n,s,r):wd(i)){e.push(l.i,i.i,c.i),fr(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=Ad(Zi(i),e),ur(i,e,t,n,s,r,2)):a===2&&Rd(i,e,t,n,s,r):ur(Zi(i),e,t,n,s,r,1);break}}}function wd(i){const e=i.prev,t=i,n=i.next;if(It(e,t,n)>=0)return!1;const s=e.x,r=t.x,a=n.x,o=e.y,l=t.y,c=n.y,u=Math.min(s,r,a),h=Math.min(o,l,c),f=Math.max(s,r,a),g=Math.max(o,l,c);let p=n.next;for(;p!==e;){if(p.x>=u&&p.x<=f&&p.y>=h&&p.y<=g&&Ks(s,o,r,l,a,c,p.x,p.y)&&It(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function Td(i,e,t,n){const s=i.prev,r=i,a=i.next;if(It(s,r,a)>=0)return!1;const o=s.x,l=r.x,c=a.x,u=s.y,h=r.y,f=a.y,g=Math.min(o,l,c),p=Math.min(u,h,f),_=Math.max(o,l,c),d=Math.max(u,h,f),m=$o(g,p,e,t,n),x=$o(_,d,e,t,n);let S=i.prevZ,M=i.nextZ;for(;S&&S.z>=m&&M&&M.z<=x;){if(S.x>=g&&S.x<=_&&S.y>=p&&S.y<=d&&S!==s&&S!==a&&Ks(o,u,l,h,c,f,S.x,S.y)&&It(S.prev,S,S.next)>=0||(S=S.prevZ,M.x>=g&&M.x<=_&&M.y>=p&&M.y<=d&&M!==s&&M!==a&&Ks(o,u,l,h,c,f,M.x,M.y)&&It(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;S&&S.z>=m;){if(S.x>=g&&S.x<=_&&S.y>=p&&S.y<=d&&S!==s&&S!==a&&Ks(o,u,l,h,c,f,S.x,S.y)&&It(S.prev,S,S.next)>=0)return!1;S=S.prevZ}for(;M&&M.z<=x;){if(M.x>=g&&M.x<=_&&M.y>=p&&M.y<=d&&M!==s&&M!==a&&Ks(o,u,l,h,c,f,M.x,M.y)&&It(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function Ad(i,e){let t=i;do{const n=t.prev,s=t.next.next;!Ts(n,s)&&Ju(n,t,t.next,s)&&hr(n,s)&&hr(s,n)&&(e.push(n.i,t.i,s.i),fr(t),fr(t.next),t=i=s),t=t.next}while(t!==i);return Zi(t)}function Rd(i,e,t,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Od(a,o)){let l=$u(a,o);a=Zi(a,a.next),l=Zi(l,l.next),ur(a,e,t,n,s,r,0),ur(l,e,t,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function Cd(i,e,t,n){const s=[];for(let r=0,a=e.length;r<a;r++){const o=e[r]*n,l=r<a-1?e[r+1]*n:i.length,c=Zu(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(Fd(c))}s.sort(Pd);for(let r=0;r<s.length;r++)t=Ld(s[r],t);return t}function Pd(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){const n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function Ld(i,e){const t=Dd(i,e);if(!t)return e;const n=$u(t,i);return Zi(n,n.next),Zi(t,t.next)}function Dd(i,e){let t=e;const n=i.x,s=i.y;let r=-1/0,a;if(Ts(i,t))return t;do{if(Ts(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){const h=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(h<=n&&h>r&&(r=h,a=t.x<t.next.x?t:t.next,h===n))return a}t=t.next}while(t!==e);if(!a)return null;const o=a,l=a.x,c=a.y;let u=1/0;t=a;do{if(n>=t.x&&t.x>=l&&n!==t.x&&Ku(s<c?n:r,s,l,c,s<c?r:n,s,t.x,t.y)){const h=Math.abs(s-t.y)/(n-t.x);hr(t,i)&&(h<u||h===u&&(t.x>a.x||t.x===a.x&&Nd(a,t)))&&(a=t,u=h)}t=t.next}while(t!==o);return a}function Nd(i,e){return It(i.prev,i,e.prev)<0&&It(e.next,i,i.next)<0}function Id(i,e,t,n){let s=i;do s.z===0&&(s.z=$o(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Ud(s)}function Ud(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let a=n,o=0;for(let c=0;c<t&&(o++,a=a.nextZ,!!a);c++);let l=t;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,t*=2}while(e>1);return i}function $o(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function Fd(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Ku(i,e,t,n,s,r,a,o){return(s-a)*(e-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(n-o)}function Ks(i,e,t,n,s,r,a,o){return!(i===a&&e===o)&&Ku(i,e,t,n,s,r,a,o)}function Od(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!zd(i,e)&&(hr(i,e)&&hr(e,i)&&Bd(i,e)&&(It(i.prev,i,e.prev)||It(i,e.prev,e))||Ts(i,e)&&It(i.prev,i,i.next)>0&&It(e.prev,e,e.next)>0)}function It(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Ts(i,e){return i.x===e.x&&i.y===e.y}function Ju(i,e,t,n){const s=qr(It(i,e,t)),r=qr(It(i,e,n)),a=qr(It(t,n,i)),o=qr(It(t,n,e));return!!(s!==r&&a!==o||s===0&&Xr(i,t,e)||r===0&&Xr(i,n,e)||a===0&&Xr(t,i,n)||o===0&&Xr(t,e,n))}function Xr(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function qr(i){return i>0?1:i<0?-1:0}function zd(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Ju(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function hr(i,e){return It(i.prev,i,i.next)<0?It(i,e,i.next)>=0&&It(i,i.prev,e)>=0:It(i,e,i.prev)<0||It(i,i.next,e)<0}function Bd(i,e){let t=i,n=!1;const s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function $u(i,e){const t=Qo(i.i,i.x,i.y),n=Qo(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Mc(i,e,t,n){const s=Qo(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function fr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Qo(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Hd(i,e,t,n){let s=0;for(let r=e,a=t-n;r<t;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}class Gd{static triangulate(e,t,n=2){return Ed(e,t,n)}}class Ms{static area(e){const t=e.length;let n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return Ms.area(e)<0}static triangulateShape(e,t){const n=[],s=[],r=[];Sc(e),yc(n,e);let a=e.length;t.forEach(Sc);for(let l=0;l<t.length;l++)s.push(a),a+=t[l].length,yc(n,t[l]);const o=Gd.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}}function Sc(i){const e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function yc(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}class Tl extends Tt{constructor(e=new Yu([new he(.5,.5),new he(-.5,.5),new he(-.5,-.5),new he(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];const n=this,s=[],r=[];for(let o=0,l=e.length;o<l;o++){const c=e[o];a(c)}this.setAttribute("position",new We(s,3)),this.setAttribute("uv",new We(r,2)),this.computeVertexNormals();function a(o){const l=[],c=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,h=t.depth!==void 0?t.depth:1;let f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,g=t.bevelThickness!==void 0?t.bevelThickness:.2,p=t.bevelSize!==void 0?t.bevelSize:g-.1,_=t.bevelOffset!==void 0?t.bevelOffset:0,d=t.bevelSegments!==void 0?t.bevelSegments:3;const m=t.extrudePath,x=t.UVGenerator!==void 0?t.UVGenerator:kd;let S,M=!1,b,y,v,E;if(m){S=m.getSpacedPoints(u),M=!0,f=!1;const ae=m.isCatmullRomCurve3?m.closed:!1;b=m.computeFrenetFrames(u,ae),y=new k,v=new k,E=new k}f||(d=0,g=0,p=0,_=0);const L=o.extractPoints(c);let R=L.shape;const N=L.holes;if(!Ms.isClockWise(R)){R=R.reverse();for(let ae=0,me=N.length;ae<me;ae++){const _e=N[ae];Ms.isClockWise(_e)&&(N[ae]=_e.reverse())}}function W(ae){const _e=10000000000000001e-36;let Ce=ae[0];for(let Ee=1;Ee<=ae.length;Ee++){const Ke=Ee%ae.length,Oe=ae[Ke],et=Oe.x-Ce.x,rt=Oe.y-Ce.y,lt=et*et+rt*rt,B=Math.max(Math.abs(Oe.x),Math.abs(Oe.y),Math.abs(Ce.x),Math.abs(Ce.y)),yt=_e*B*B;if(lt<=yt){ae.splice(Ke,1),Ee--;continue}Ce=Oe}}W(R),N.forEach(W);const D=N.length,I=R;for(let ae=0;ae<D;ae++){const me=N[ae];R=R.concat(me)}function z(ae,me,_e){return me||pt("ExtrudeGeometry: vec does not exist"),ae.clone().addScaledVector(me,_e)}const w=R.length;function $(ae,me,_e){let Ce,Ee,Ke;const Oe=ae.x-me.x,et=ae.y-me.y,rt=_e.x-ae.x,lt=_e.y-ae.y,B=Oe*Oe+et*et,yt=Oe*lt-et*rt;if(Math.abs(yt)>Number.EPSILON){const Je=Math.sqrt(B),gt=Math.sqrt(rt*rt+lt*lt),ye=me.x-et/Je,At=me.y+Oe/Je,Ge=_e.x-lt/gt,Xe=_e.y+rt/gt,C=((Ge-ye)*lt-(Xe-At)*rt)/(Oe*lt-et*rt);Ce=ye+Oe*C-ae.x,Ee=At+et*C-ae.y;const T=Ce*Ce+Ee*Ee;if(T<=2)return new he(Ce,Ee);Ke=Math.sqrt(T/2)}else{let Je=!1;Oe>Number.EPSILON?rt>Number.EPSILON&&(Je=!0):Oe<-Number.EPSILON?rt<-Number.EPSILON&&(Je=!0):Math.sign(et)===Math.sign(lt)&&(Je=!0),Je?(Ce=-et,Ee=Oe,Ke=Math.sqrt(B)):(Ce=Oe,Ee=et,Ke=Math.sqrt(B/2))}return new he(Ce/Ke,Ee/Ke)}const X=[];for(let ae=0,me=I.length,_e=me-1,Ce=ae+1;ae<me;ae++,_e++,Ce++)_e===me&&(_e=0),Ce===me&&(Ce=0),X[ae]=$(I[ae],I[_e],I[Ce]);const ee=[];let V,le=X.concat();for(let ae=0,me=D;ae<me;ae++){const _e=N[ae];V=[];for(let Ce=0,Ee=_e.length,Ke=Ee-1,Oe=Ce+1;Ce<Ee;Ce++,Ke++,Oe++)Ke===Ee&&(Ke=0),Oe===Ee&&(Oe=0),V[Ce]=$(_e[Ce],_e[Ke],_e[Oe]);ee.push(V),le=le.concat(V)}let ve;if(d===0)ve=Ms.triangulateShape(I,N);else{const ae=[],me=[];for(let _e=0;_e<d;_e++){const Ce=_e/d,Ee=g*Math.cos(Ce*Math.PI/2),Ke=p*Math.sin(Ce*Math.PI/2)+_;for(let Oe=0,et=I.length;Oe<et;Oe++){const rt=z(I[Oe],X[Oe],Ke);be(rt.x,rt.y,-Ee),Ce===0&&ae.push(rt)}for(let Oe=0,et=D;Oe<et;Oe++){const rt=N[Oe];V=ee[Oe];const lt=[];for(let B=0,yt=rt.length;B<yt;B++){const Je=z(rt[B],V[B],Ke);be(Je.x,Je.y,-Ee),Ce===0&&lt.push(Je)}Ce===0&&me.push(lt)}}ve=Ms.triangulateShape(ae,me)}const Y=ve.length,q=p+_;for(let ae=0;ae<w;ae++){const me=f?z(R[ae],le[ae],q):R[ae];M?(v.copy(b.normals[0]).multiplyScalar(me.x),y.copy(b.binormals[0]).multiplyScalar(me.y),E.copy(S[0]).add(v).add(y),be(E.x,E.y,E.z)):be(me.x,me.y,0)}for(let ae=1;ae<=u;ae++)for(let me=0;me<w;me++){const _e=f?z(R[me],le[me],q):R[me];M?(v.copy(b.normals[ae]).multiplyScalar(_e.x),y.copy(b.binormals[ae]).multiplyScalar(_e.y),E.copy(S[ae]).add(v).add(y),be(E.x,E.y,E.z)):be(_e.x,_e.y,h/u*ae)}for(let ae=d-1;ae>=0;ae--){const me=ae/d,_e=g*Math.cos(me*Math.PI/2),Ce=p*Math.sin(me*Math.PI/2)+_;for(let Ee=0,Ke=I.length;Ee<Ke;Ee++){const Oe=z(I[Ee],X[Ee],Ce);be(Oe.x,Oe.y,h+_e)}for(let Ee=0,Ke=N.length;Ee<Ke;Ee++){const Oe=N[Ee];V=ee[Ee];for(let et=0,rt=Oe.length;et<rt;et++){const lt=z(Oe[et],V[et],Ce);M?be(lt.x,lt.y+S[u-1].y,S[u-1].x+_e):be(lt.x,lt.y,h+_e)}}}ie(),fe();function ie(){const ae=s.length/3;if(f){let me=0,_e=w*me;for(let Ce=0;Ce<Y;Ce++){const Ee=ve[Ce];Re(Ee[2]+_e,Ee[1]+_e,Ee[0]+_e)}me=u+d*2,_e=w*me;for(let Ce=0;Ce<Y;Ce++){const Ee=ve[Ce];Re(Ee[0]+_e,Ee[1]+_e,Ee[2]+_e)}}else{for(let me=0;me<Y;me++){const _e=ve[me];Re(_e[2],_e[1],_e[0])}for(let me=0;me<Y;me++){const _e=ve[me];Re(_e[0]+w*u,_e[1]+w*u,_e[2]+w*u)}}n.addGroup(ae,s.length/3-ae,0)}function fe(){const ae=s.length/3;let me=0;ce(I,me),me+=I.length;for(let _e=0,Ce=N.length;_e<Ce;_e++){const Ee=N[_e];ce(Ee,me),me+=Ee.length}n.addGroup(ae,s.length/3-ae,1)}function ce(ae,me){let _e=ae.length;for(;--_e>=0;){const Ce=_e;let Ee=_e-1;Ee<0&&(Ee=ae.length-1);for(let Ke=0,Oe=u+d*2;Ke<Oe;Ke++){const et=w*Ke,rt=w*(Ke+1),lt=me+Ce+et,B=me+Ee+et,yt=me+Ee+rt,Je=me+Ce+rt;ue(lt,B,yt,Je)}}}function be(ae,me,_e){l.push(ae),l.push(me),l.push(_e)}function Re(ae,me,_e){De(ae),De(me),De(_e);const Ce=s.length/3,Ee=x.generateTopUV(n,s,Ce-3,Ce-2,Ce-1);qe(Ee[0]),qe(Ee[1]),qe(Ee[2])}function ue(ae,me,_e,Ce){De(ae),De(me),De(Ce),De(me),De(_e),De(Ce);const Ee=s.length/3,Ke=x.generateSideWallUV(n,s,Ee-6,Ee-3,Ee-2,Ee-1);qe(Ke[0]),qe(Ke[1]),qe(Ke[3]),qe(Ke[1]),qe(Ke[2]),qe(Ke[3])}function De(ae){s.push(l[ae*3+0]),s.push(l[ae*3+1]),s.push(l[ae*3+2])}function qe(ae){r.push(ae.x),r.push(ae.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return Vd(t,n,e)}static fromJSON(e,t){const n=[];for(let r=0,a=e.shapes.length;r<a;r++){const o=t[e.shapes[r]];n.push(o)}const s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new ga[s.type]().fromJSON(s)),new Tl(n,e.options)}}const kd={generateTopUV:function(i,e,t,n,s){const r=e[t*3],a=e[t*3+1],o=e[n*3],l=e[n*3+1],c=e[s*3],u=e[s*3+1];return[new he(r,a),new he(o,l),new he(c,u)]},generateSideWallUV:function(i,e,t,n,s,r){const a=e[t*3],o=e[t*3+1],l=e[t*3+2],c=e[n*3],u=e[n*3+1],h=e[n*3+2],f=e[s*3],g=e[s*3+1],p=e[s*3+2],_=e[r*3],d=e[r*3+1],m=e[r*3+2];return Math.abs(o-u)<Math.abs(a-c)?[new he(a,1-l),new he(c,1-h),new he(f,1-p),new he(_,1-m)]:[new he(o,1-l),new he(u,1-h),new he(g,1-p),new he(d,1-m)]}};function Vd(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){const r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}class Al extends Ta{constructor(e=1,t=0){const n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Al(e.radius,e.detail)}}class Sr extends Tt{constructor(e=[new he(0,-.5),new he(.5,0),new he(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=at(s,0,Math.PI*2);const r=[],a=[],o=[],l=[],c=[],u=1/t,h=new k,f=new he,g=new k,p=new k,_=new k;let d=0,m=0;for(let x=0;x<=e.length-1;x++)switch(x){case 0:d=e[x+1].x-e[x].x,m=e[x+1].y-e[x].y,g.x=m*1,g.y=-d,g.z=m*0,_.copy(g),g.normalize(),l.push(g.x,g.y,g.z);break;case e.length-1:_.normalize(),l.push(_.x,_.y,_.z);break;default:d=e[x+1].x-e[x].x,m=e[x+1].y-e[x].y,g.x=m*1,g.y=-d,g.z=m*0,p.copy(g),g.x+=_.x,g.y+=_.y,g.z+=_.z,g.normalize(),l.push(g.x,g.y,g.z),_.copy(p)}for(let x=0;x<=t;x++){const S=n+x*u*s,M=Math.sin(S),b=Math.cos(S);for(let y=0;y<=e.length-1;y++){h.x=e[y].x*M,h.y=e[y].y,h.z=e[y].x*b,a.push(h.x,h.y,h.z),f.x=x/t,f.y=y/(e.length-1),o.push(f.x,f.y);const v=l[3*y+0]*M,E=l[3*y+1],L=l[3*y+0]*b;c.push(v,E,L)}}for(let x=0;x<t;x++)for(let S=0;S<e.length-1;S++){const M=S+x*e.length,b=M,y=M+e.length,v=M+e.length+1,E=M+1;r.push(b,y,E),r.push(v,E,y)}this.setIndex(r),this.setAttribute("position",new We(a,3)),this.setAttribute("uv",new We(o,2)),this.setAttribute("normal",new We(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Sr(e.points,e.segments,e.phiStart,e.phiLength)}}class Rl extends Ta{constructor(e=1,t=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Rl(e.radius,e.detail)}}class qn extends Tt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};const r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,u=l+1,h=e/o,f=t/l,g=[],p=[],_=[],d=[];for(let m=0;m<u;m++){const x=m*f-a;for(let S=0;S<c;S++){const M=S*h-r;p.push(M,-x,0),_.push(0,0,1),d.push(S/o),d.push(1-m/l)}}for(let m=0;m<l;m++)for(let x=0;x<o;x++){const S=x+c*m,M=x+c*(m+1),b=x+1+c*(m+1),y=x+1+c*m;g.push(S,M,y),g.push(M,b,y)}this.setIndex(g),this.setAttribute("position",new We(p,3)),this.setAttribute("normal",new We(_,3)),this.setAttribute("uv",new We(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new qn(e.width,e.height,e.widthSegments,e.heightSegments)}}class Mn extends Tt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const l=Math.min(a+o,Math.PI);let c=0;const u=[],h=new k,f=new k,g=[],p=[],_=[],d=[];for(let m=0;m<=n;m++){const x=[],S=m/n,M=a+S*o,b=e*Math.cos(M),y=Math.sqrt(e*e-b*b);let v=0;m===0&&a===0?v=.5/t:m===n&&l===Math.PI&&(v=-.5/t);for(let E=0;E<=t;E++){const L=E/t,R=s+L*r;h.x=-y*Math.cos(R),h.y=b,h.z=y*Math.sin(R),p.push(h.x,h.y,h.z),f.copy(h).normalize(),_.push(f.x,f.y,f.z),d.push(L+v,1-S),x.push(c++)}u.push(x)}for(let m=0;m<n;m++)for(let x=0;x<t;x++){const S=u[m][x+1],M=u[m][x],b=u[m+1][x],y=u[m+1][x+1];(m!==0||a>0)&&g.push(S,M,y),(m!==n-1||l<Math.PI)&&g.push(M,b,y)}this.setIndex(g),this.setAttribute("position",new We(p,3)),this.setAttribute("normal",new We(_,3)),this.setAttribute("uv",new We(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Mn(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Ai extends Tt{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);const l=[],c=[],u=[],h=[],f=new k,g=new k,p=new k;for(let _=0;_<=n;_++){const d=a+_/n*o;for(let m=0;m<=s;m++){const x=m/s*r;g.x=(e+t*Math.cos(d))*Math.cos(x),g.y=(e+t*Math.cos(d))*Math.sin(x),g.z=t*Math.sin(d),c.push(g.x,g.y,g.z),f.x=e*Math.cos(x),f.y=e*Math.sin(x),p.subVectors(g,f).normalize(),u.push(p.x,p.y,p.z),h.push(m/s),h.push(_/n)}}for(let _=1;_<=n;_++)for(let d=1;d<=s;d++){const m=(s+1)*_+d-1,x=(s+1)*(_-1)+d-1,S=(s+1)*(_-1)+d,M=(s+1)*_+d;l.push(m,x,M),l.push(x,S,M)}this.setIndex(l),this.setAttribute("position",new We(c,3)),this.setAttribute("normal",new We(u,3)),this.setAttribute("uv",new We(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ai(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}}class Cl extends Tt{constructor(e=new Xu(new k(-1,-1,0),new k(-1,1,0),new k(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};const a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;const o=new k,l=new k,c=new he;let u=new k;const h=[],f=[],g=[],p=[];_(),this.setIndex(p),this.setAttribute("position",new We(h,3)),this.setAttribute("normal",new We(f,3)),this.setAttribute("uv",new We(g,2));function _(){for(let S=0;S<t;S++)d(S);d(r===!1?t:0),x(),m()}function d(S){u=e.getPointAt(S/t,u);const M=a.normals[S],b=a.binormals[S];for(let y=0;y<=s;y++){const v=y/s*Math.PI*2,E=Math.sin(v),L=-Math.cos(v);l.x=L*M.x+E*b.x,l.y=L*M.y+E*b.y,l.z=L*M.z+E*b.z,l.normalize(),f.push(l.x,l.y,l.z),o.x=u.x+n*l.x,o.y=u.y+n*l.y,o.z=u.z+n*l.z,h.push(o.x,o.y,o.z)}}function m(){for(let S=1;S<=t;S++)for(let M=1;M<=s;M++){const b=(s+1)*(S-1)+(M-1),y=(s+1)*S+(M-1),v=(s+1)*S+M,E=(s+1)*(S-1)+M;p.push(b,y,E),p.push(y,v,E)}}function x(){for(let S=0;S<=t;S++)for(let M=0;M<=s;M++)c.x=S/t,c.y=M/s,g.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new Cl(new ga[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}}function As(i){const e={};for(const t in i){e[t]={};for(const n in i[t]){const s=i[t][n];if(bc(s))s.isRenderTargetTexture?(Ye("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(bc(s[0])){const r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function un(i){const e={};for(let t=0;t<i.length;t++){const n=As(i[t]);for(const s in n)e[s]=n[s]}return e}function bc(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Wd(i){const e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Qu(i){const e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ht.workingColorSpace}const va={clone:As,merge:un};var Xd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,qd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Vt extends xr{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Xd,this.fragmentShader=qd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=As(e.uniforms),this.uniformsGroups=Wd(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(const n in e.uniforms){const s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new je().setHex(s.value);break;case"v2":this.uniforms[n].value=new he().fromArray(s.value);break;case"v3":this.uniforms[n].value=new k().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Rt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Qe().fromArray(s.value);break;case"m4":this.uniforms[n].value=new mt().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class Yd extends Vt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class zt extends xr{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new je(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new je(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ko,this.normalScale=new he(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new di,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Zd extends zt{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new he(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return at(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new je(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new je(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new je(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return Ss('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){Ss('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class Kd extends xr{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=df,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Jd extends xr{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class ju extends Ot{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new je(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}class $d extends ju{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ot.DEFAULT_UP),this.updateMatrix(),this.groundColor=new je(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){const t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}}const io=new mt,Ec=new k,wc=new k;class Qd{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new he(512,512),this.mapType=wn,this.map=null,this.mapPass=null,this.matrix=new mt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new cr,this._frameExtents=new he(1,1),this._viewportCount=1,this._viewports=[new Rt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera;Ec.setFromMatrixPosition(e.matrixWorld),t.position.copy(Ec),wc.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(wc),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){io.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(io,e.coordinateSystem,e.reversedDepth);const r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===ar||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(io)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const Yr=new k,Zr=new Ti,Zn=new k;class eh extends Ot{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new mt,this.projectionMatrix=new mt,this.projectionMatrixInverse=new mt,this.coordinateSystem=Xn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Yr,Zr,Zn),Zn.x===1&&Zn.y===1&&Zn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Yr,Zr,Zn.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(Yr,Zr,Zn),Zn.x===1&&Zn.y===1&&Zn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Yr,Zr,Zn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const _i=new k,Tc=new he,Ac=new he;class Dn extends eh{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=or*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(js*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return or*2*Math.atan(Math.tan(js*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){_i.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(_i.x,_i.y).multiplyScalar(-e/_i.z),_i.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(_i.x,_i.y).multiplyScalar(-e/_i.z)}getViewSize(e,t){return this.getViewBounds(e,Tc,Ac),t.subVectors(Ac,Tc)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(js*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}const o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class Pl extends eh{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class jd extends Qd{constructor(){super(new Pl(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class th extends ju{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ot.DEFAULT_UP),this.updateMatrix(),this.target=new Ot,this.shadow=new jd}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}class xa extends Tt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){const e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}}const fs=-90,ds=1;class jo extends Ot{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new Dn(fs,ds,e,t);s.layers=this.layers,this.add(s);const r=new Dn(fs,ds,e,t);r.layers=this.layers,this.add(r);const a=new Dn(fs,ds,e,t);a.layers=this.layers,this.add(a);const o=new Dn(fs,ds,e,t);o.layers=this.layers,this.add(o);const l=new Dn(fs,ds,e,t);l.layers=this.layers,this.add(l);const c=new Dn(fs,ds,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(const c of t)this.remove(c);if(e===Xn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===ar)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,l,c,u]=this.children,h=e.getRenderTarget(),f=e.getActiveCubeFace(),g=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;const _=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let d=!1;e.isWebGLRenderer===!0?d=e.state.buffers.depth.getReversed():d=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),d&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),d&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),d&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),d&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),d&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=_,e.setRenderTarget(n,5,s),d&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(h,f,g),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}}class ep extends Dn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}class tp{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=np.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}}function np(){this._document.hidden===!1&&this.reset()}const Rc=new mt;class ip{constructor(e,t,n=0,s=1/0){this.ray=new zu(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new yl,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):pt("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Rc.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Rc),this}intersectObject(e,t=!0,n=[]){return el(e,this,n,t),n.sort(Cc),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)el(e[s],this,n,t);return n.sort(Cc),n}}function Cc(i,e){return i.distance-e.distance}function el(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){const r=i.children;for(let a=0,o=r.length;a<o;a++)el(r[a],e,t,!0)}}function Pc(i,e,t,n){const s=sp(n);switch(t){case Eu:return i*e;case ml:return i*e/s.components*s.byteLength;case gl:return i*e/s.components*s.byteLength;case Yi:return i*e*2/s.components*s.byteLength;case vl:return i*e*2/s.components*s.byteLength;case wu:return i*e*3/s.components*s.byteLength;case An:return i*e*4/s.components*s.byteLength;case xl:return i*e*4/s.components*s.byteLength;case ta:case na:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case ia:case sa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Mo:case yo:return Math.max(i,16)*Math.max(e,8)/4;case _o:case So:return Math.max(i,8)*Math.max(e,8)/2;case bo:case Eo:case To:case Ao:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case wo:case ha:case Ro:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Co:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Po:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Lo:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Do:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case No:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Io:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Uo:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Fo:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Oo:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case zo:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Bo:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Ho:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Go:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case ko:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Vo:case Wo:case Xo:return Math.ceil(i/4)*Math.ceil(e/4)*16;case qo:case Yo:return Math.ceil(i/4)*Math.ceil(e/4)*8;case fa:case Zo:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function sp(i){switch(i){case wn:case Mu:return{byteLength:1,components:1};case rr:case Su:case Wt:return{byteLength:2,components:1};case dl:case pl:return{byteLength:2,components:4};case ei:case fl:case Wn:return{byteLength:4,components:1};case yu:case bu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:hl}}));typeof window<"u"&&(window.__THREE__?Ye("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=hl);function nh(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function rp(i){const e=new WeakMap;function t(o,l){const c=o.array,u=o.usage,h=c.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,c,u),o.onUploadCallback();let g;if(c instanceof Float32Array)g=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)g=i.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?g=i.HALF_FLOAT:g=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)g=i.SHORT;else if(c instanceof Uint32Array)g=i.UNSIGNED_INT;else if(c instanceof Int32Array)g=i.INT;else if(c instanceof Int8Array)g=i.BYTE;else if(c instanceof Uint8Array)g=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)g=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:g,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:h}}function n(o,l,c){const u=l.array,h=l.updateRanges;if(i.bindBuffer(c,o),h.length===0)i.bufferSubData(c,0,u);else{h.sort((g,p)=>g.start-p.start);let f=0;for(let g=1;g<h.length;g++){const p=h[f],_=h[g];_.start<=p.start+p.count+1?p.count=Math.max(p.count,_.start+_.count-p.start):(++f,h[f]=_)}h.length=f+1;for(let g=0,p=h.length;g<p;g++){const _=h[g];i.bufferSubData(c,_.start*u.BYTES_PER_ELEMENT,u,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=e.get(o);l&&(i.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const u=e.get(o);(!u||u.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var ap=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,op=`#ifdef USE_ALPHAHASH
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
#endif`,lp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,cp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,up=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,hp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,fp=`#ifdef USE_AOMAP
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
#endif`,dp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,pp=`#ifdef USE_BATCHING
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
#endif`,mp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,gp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,vp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,xp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,_p=`#ifdef USE_IRIDESCENCE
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
#endif`,Mp=`#ifdef USE_BUMPMAP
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
#endif`,Sp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,yp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,bp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Ep=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,wp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Tp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Ap=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Rp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Cp=`#define PI 3.141592653589793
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
} // validated`,Pp=`vec3 transformedNormal = objectNormal;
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
#endif`,Lp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Dp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Np=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Ip=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Up="gl_FragColor = linearToOutputTexel( gl_FragColor );",Fp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Op=`#ifdef USE_ENVMAP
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
#endif`,zp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Bp=`#ifdef USE_ENVMAP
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
#endif`,Hp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Gp=`#ifdef USE_ENVMAP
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
#endif`,kp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Vp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Wp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Xp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,qp=`#ifdef USE_GRADIENTMAP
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
}`,Yp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Zp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Kp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Jp=`uniform bool receiveShadow;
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
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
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
#endif
#include <lightprobes_pars_fragment>`,$p=`#ifdef USE_ENVMAP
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
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,Qp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,jp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,e0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,t0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,n0=`PhysicalMaterial material;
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
#endif`,i0=`uniform sampler2D dfgLUT;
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
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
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
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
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
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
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
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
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
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,s0=`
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
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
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
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,r0=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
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
#endif`,a0=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,o0=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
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
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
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
#endif`,l0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,c0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,u0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,h0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,f0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,d0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,p0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,m0=`#if defined( USE_POINTS_UV )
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
#endif`,g0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,v0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,x0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,_0=`#if defined( USE_MORPHCOLORS )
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
#endif`,M0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,S0=`#ifdef USE_MORPHTARGETS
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
#endif`,y0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,b0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,E0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,w0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,T0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,A0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,R0=`#ifdef USE_NORMALMAP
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
#endif`,C0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,P0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,L0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,D0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,N0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,I0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,U0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,F0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,O0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,z0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,B0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,H0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,G0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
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
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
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
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,k0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,V0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,W0=`float getShadowMask() {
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
}`,X0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,q0=`#ifdef USE_SKINNING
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
#endif`,Y0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Z0=`#ifdef USE_SKINNING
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
#endif`,K0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,J0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,$0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Q0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,j0=`#ifdef USE_TRANSMISSION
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
#endif`,em=`#ifdef USE_TRANSMISSION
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
#endif`,tm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,nm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,im=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,sm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const rm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,am=`uniform sampler2D t2D;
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
}`,om=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,lm=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,um=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,hm=`#include <common>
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
}`,fm=`#if DEPTH_PACKING == 3200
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
}`,dm=`#define DISTANCE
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
}`,pm=`#define DISTANCE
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
}`,mm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,gm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,vm=`uniform float scale;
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
}`,xm=`uniform vec3 diffuse;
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
}`,_m=`#include <common>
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
}`,Mm=`uniform vec3 diffuse;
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
}`,Sm=`#define LAMBERT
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
}`,ym=`#define LAMBERT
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
}`,bm=`#define MATCAP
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
}`,Em=`#define MATCAP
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
}`,wm=`#define NORMAL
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
}`,Tm=`#define NORMAL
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
}`,Am=`#define PHONG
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
}`,Rm=`#define PHONG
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
}`,Cm=`#define STANDARD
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
}`,Pm=`#define STANDARD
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
}`,Lm=`#define TOON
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
}`,Dm=`#define TOON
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
}`,Nm=`uniform float size;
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
}`,Im=`uniform vec3 diffuse;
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
}`,Um=`#include <common>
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
}`,Fm=`uniform vec3 color;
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
}`,Om=`uniform float rotation;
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
}`,zm=`uniform vec3 diffuse;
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
}`,ot={alphahash_fragment:ap,alphahash_pars_fragment:op,alphamap_fragment:lp,alphamap_pars_fragment:cp,alphatest_fragment:up,alphatest_pars_fragment:hp,aomap_fragment:fp,aomap_pars_fragment:dp,batching_pars_vertex:pp,batching_vertex:mp,begin_vertex:gp,beginnormal_vertex:vp,bsdfs:xp,iridescence_fragment:_p,bumpmap_pars_fragment:Mp,clipping_planes_fragment:Sp,clipping_planes_pars_fragment:yp,clipping_planes_pars_vertex:bp,clipping_planes_vertex:Ep,color_fragment:wp,color_pars_fragment:Tp,color_pars_vertex:Ap,color_vertex:Rp,common:Cp,defaultnormal_vertex:Pp,displacementmap_pars_vertex:Lp,displacementmap_vertex:Dp,emissivemap_fragment:Np,emissivemap_pars_fragment:Ip,colorspace_fragment:Up,colorspace_pars_fragment:Fp,envmap_fragment:Op,envmap_common_pars_fragment:zp,envmap_pars_fragment:Bp,envmap_pars_vertex:Hp,envmap_physical_pars_fragment:$p,envmap_vertex:Gp,fog_vertex:kp,fog_pars_vertex:Vp,fog_fragment:Wp,fog_pars_fragment:Xp,gradientmap_pars_fragment:qp,lightmap_pars_fragment:Yp,lights_lambert_fragment:Zp,lights_lambert_pars_fragment:Kp,lights_pars_begin:Jp,lights_toon_fragment:Qp,lights_toon_pars_fragment:jp,lights_phong_fragment:e0,lights_phong_pars_fragment:t0,lights_physical_fragment:n0,lights_physical_pars_fragment:i0,lights_fragment_begin:s0,lights_fragment_maps:r0,lights_fragment_end:a0,lightprobes_pars_fragment:o0,logdepthbuf_fragment:l0,logdepthbuf_pars_fragment:c0,logdepthbuf_pars_vertex:u0,logdepthbuf_vertex:h0,map_fragment:f0,map_pars_fragment:d0,map_particle_fragment:p0,map_particle_pars_fragment:m0,metalnessmap_fragment:g0,metalnessmap_pars_fragment:v0,morphinstance_vertex:x0,morphcolor_vertex:_0,morphnormal_vertex:M0,morphtarget_pars_vertex:S0,morphtarget_vertex:y0,normal_fragment_begin:b0,normal_fragment_maps:E0,normal_pars_fragment:w0,normal_pars_vertex:T0,normal_vertex:A0,normalmap_pars_fragment:R0,clearcoat_normal_fragment_begin:C0,clearcoat_normal_fragment_maps:P0,clearcoat_pars_fragment:L0,iridescence_pars_fragment:D0,opaque_fragment:N0,packing:I0,premultiplied_alpha_fragment:U0,project_vertex:F0,dithering_fragment:O0,dithering_pars_fragment:z0,roughnessmap_fragment:B0,roughnessmap_pars_fragment:H0,shadowmap_pars_fragment:G0,shadowmap_pars_vertex:k0,shadowmap_vertex:V0,shadowmask_pars_fragment:W0,skinbase_vertex:X0,skinning_pars_vertex:q0,skinning_vertex:Y0,skinnormal_vertex:Z0,specularmap_fragment:K0,specularmap_pars_fragment:J0,tonemapping_fragment:$0,tonemapping_pars_fragment:Q0,transmission_fragment:j0,transmission_pars_fragment:em,uv_pars_fragment:tm,uv_pars_vertex:nm,uv_vertex:im,worldpos_vertex:sm,background_vert:rm,background_frag:am,backgroundCube_vert:om,backgroundCube_frag:lm,cube_vert:cm,cube_frag:um,depth_vert:hm,depth_frag:fm,distance_vert:dm,distance_frag:pm,equirect_vert:mm,equirect_frag:gm,linedashed_vert:vm,linedashed_frag:xm,meshbasic_vert:_m,meshbasic_frag:Mm,meshlambert_vert:Sm,meshlambert_frag:ym,meshmatcap_vert:bm,meshmatcap_frag:Em,meshnormal_vert:wm,meshnormal_frag:Tm,meshphong_vert:Am,meshphong_frag:Rm,meshphysical_vert:Cm,meshphysical_frag:Pm,meshtoon_vert:Lm,meshtoon_frag:Dm,points_vert:Nm,points_frag:Im,shadow_vert:Um,shadow_frag:Fm,sprite_vert:Om,sprite_frag:zm},Le={common:{diffuse:{value:new je(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Qe},alphaMap:{value:null},alphaMapTransform:{value:new Qe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Qe}},envmap:{envMap:{value:null},envMapRotation:{value:new Qe},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Qe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Qe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Qe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Qe},normalScale:{value:new he(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Qe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Qe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Qe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Qe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new je(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new je(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Qe},alphaTest:{value:0},uvTransform:{value:new Qe}},sprite:{diffuse:{value:new je(16777215)},opacity:{value:1},center:{value:new he(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Qe},alphaMap:{value:null},alphaMapTransform:{value:new Qe},alphaTest:{value:0}}},Jn={basic:{uniforms:un([Le.common,Le.specularmap,Le.envmap,Le.aomap,Le.lightmap,Le.fog]),vertexShader:ot.meshbasic_vert,fragmentShader:ot.meshbasic_frag},lambert:{uniforms:un([Le.common,Le.specularmap,Le.envmap,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.fog,Le.lights,{emissive:{value:new je(0)},envMapIntensity:{value:1}}]),vertexShader:ot.meshlambert_vert,fragmentShader:ot.meshlambert_frag},phong:{uniforms:un([Le.common,Le.specularmap,Le.envmap,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.fog,Le.lights,{emissive:{value:new je(0)},specular:{value:new je(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ot.meshphong_vert,fragmentShader:ot.meshphong_frag},standard:{uniforms:un([Le.common,Le.envmap,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.roughnessmap,Le.metalnessmap,Le.fog,Le.lights,{emissive:{value:new je(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ot.meshphysical_vert,fragmentShader:ot.meshphysical_frag},toon:{uniforms:un([Le.common,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.gradientmap,Le.fog,Le.lights,{emissive:{value:new je(0)}}]),vertexShader:ot.meshtoon_vert,fragmentShader:ot.meshtoon_frag},matcap:{uniforms:un([Le.common,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.fog,{matcap:{value:null}}]),vertexShader:ot.meshmatcap_vert,fragmentShader:ot.meshmatcap_frag},points:{uniforms:un([Le.points,Le.fog]),vertexShader:ot.points_vert,fragmentShader:ot.points_frag},dashed:{uniforms:un([Le.common,Le.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ot.linedashed_vert,fragmentShader:ot.linedashed_frag},depth:{uniforms:un([Le.common,Le.displacementmap]),vertexShader:ot.depth_vert,fragmentShader:ot.depth_frag},normal:{uniforms:un([Le.common,Le.bumpmap,Le.normalmap,Le.displacementmap,{opacity:{value:1}}]),vertexShader:ot.meshnormal_vert,fragmentShader:ot.meshnormal_frag},sprite:{uniforms:un([Le.sprite,Le.fog]),vertexShader:ot.sprite_vert,fragmentShader:ot.sprite_frag},background:{uniforms:{uvTransform:{value:new Qe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ot.background_vert,fragmentShader:ot.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Qe}},vertexShader:ot.backgroundCube_vert,fragmentShader:ot.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ot.cube_vert,fragmentShader:ot.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ot.equirect_vert,fragmentShader:ot.equirect_frag},distance:{uniforms:un([Le.common,Le.displacementmap,{referencePosition:{value:new k},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ot.distance_vert,fragmentShader:ot.distance_frag},shadow:{uniforms:un([Le.lights,Le.fog,{color:{value:new je(0)},opacity:{value:1}}]),vertexShader:ot.shadow_vert,fragmentShader:ot.shadow_frag}};Jn.physical={uniforms:un([Jn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Qe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Qe},clearcoatNormalScale:{value:new he(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Qe},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Qe},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Qe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Qe},sheen:{value:0},sheenColor:{value:new je(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Qe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Qe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Qe},transmissionSamplerSize:{value:new he},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Qe},attenuationDistance:{value:0},attenuationColor:{value:new je(0)},specularColor:{value:new je(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Qe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Qe},anisotropyVector:{value:new he},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Qe}}]),vertexShader:ot.meshphysical_vert,fragmentShader:ot.meshphysical_frag};const Kr={r:0,b:0,g:0},Bm=new mt,ih=new Qe;ih.set(-1,0,0,0,1,0,0,0,1);function Hm(i,e,t,n,s,r){const a=new je(0);let o=s===!0?0:1,l,c,u=null,h=0,f=null;function g(x){let S=x.isScene===!0?x.background:null;if(S&&S.isTexture){const M=x.backgroundBlurriness>0;S=e.get(S,M)}return S}function p(x){let S=!1;const M=g(x);M===null?d(a,o):M&&M.isColor&&(d(M,1),S=!0);const b=i.xr.getEnvironmentBlendMode();b==="additive"?t.buffers.color.setClear(0,0,0,1,r):b==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||S)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function _(x,S){const M=g(S);M&&M.isCubeTexture?(c===void 0&&(c=new ft(new Ps(1,1,1),new Vt({name:"BackgroundCubeMaterial",uniforms:As(Jn.backgroundCube.uniforms),vertexShader:Jn.backgroundCube.vertexShader,fragmentShader:Jn.backgroundCube.fragmentShader,side:rn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(b,y,v){this.matrixWorld.copyPosition(v.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=M,c.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Bm.makeRotationFromEuler(S.backgroundRotation)).transpose(),M.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(ih),c.material.toneMapped=ht.getTransfer(M.colorSpace)!==xt,(u!==M||h!==M.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,u=M,h=M.version,f=i.toneMapping),c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null)):M&&M.isTexture&&(l===void 0&&(l=new ft(new qn(2,2),new Vt({name:"BackgroundMaterial",uniforms:As(Jn.background.uniforms),vertexShader:Jn.background.vertexShader,fragmentShader:Jn.background.fragmentShader,side:qi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=M,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=ht.getTransfer(M.colorSpace)!==xt,M.matrixAutoUpdate===!0&&M.updateMatrix(),l.material.uniforms.uvTransform.value.copy(M.matrix),(u!==M||h!==M.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,u=M,h=M.version,f=i.toneMapping),l.layers.enableAll(),x.unshift(l,l.geometry,l.material,0,0,null))}function d(x,S){x.getRGB(Kr,Qu(i)),t.buffers.color.setClear(Kr.r,Kr.g,Kr.b,S,r)}function m(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(x,S=1){a.set(x),o=S,d(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(x){o=x,d(a,o)},render:p,addToRenderList:_,dispose:m}}function Gm(i,e){const t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null);let r=s,a=!1;function o(N,O,W,D,I){let z=!1;const w=h(N,D,W,O);r!==w&&(r=w,c(r.object)),z=g(N,D,W,I),z&&p(N,D,W,I),I!==null&&e.update(I,i.ELEMENT_ARRAY_BUFFER),(z||a)&&(a=!1,M(N,O,W,D),I!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(I).buffer))}function l(){return i.createVertexArray()}function c(N){return i.bindVertexArray(N)}function u(N){return i.deleteVertexArray(N)}function h(N,O,W,D){const I=D.wireframe===!0;let z=n[O.id];z===void 0&&(z={},n[O.id]=z);const w=N.isInstancedMesh===!0?N.id:0;let $=z[w];$===void 0&&($={},z[w]=$);let X=$[W.id];X===void 0&&(X={},$[W.id]=X);let ee=X[I];return ee===void 0&&(ee=f(l()),X[I]=ee),ee}function f(N){const O=[],W=[],D=[];for(let I=0;I<t;I++)O[I]=0,W[I]=0,D[I]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:O,enabledAttributes:W,attributeDivisors:D,object:N,attributes:{},index:null}}function g(N,O,W,D){const I=r.attributes,z=O.attributes;let w=0;const $=W.getAttributes();for(const X in $)if($[X].location>=0){const V=I[X];let le=z[X];if(le===void 0&&(X==="instanceMatrix"&&N.instanceMatrix&&(le=N.instanceMatrix),X==="instanceColor"&&N.instanceColor&&(le=N.instanceColor)),V===void 0||V.attribute!==le||le&&V.data!==le.data)return!0;w++}return r.attributesNum!==w||r.index!==D}function p(N,O,W,D){const I={},z=O.attributes;let w=0;const $=W.getAttributes();for(const X in $)if($[X].location>=0){let V=z[X];V===void 0&&(X==="instanceMatrix"&&N.instanceMatrix&&(V=N.instanceMatrix),X==="instanceColor"&&N.instanceColor&&(V=N.instanceColor));const le={};le.attribute=V,V&&V.data&&(le.data=V.data),I[X]=le,w++}r.attributes=I,r.attributesNum=w,r.index=D}function _(){const N=r.newAttributes;for(let O=0,W=N.length;O<W;O++)N[O]=0}function d(N){m(N,0)}function m(N,O){const W=r.newAttributes,D=r.enabledAttributes,I=r.attributeDivisors;W[N]=1,D[N]===0&&(i.enableVertexAttribArray(N),D[N]=1),I[N]!==O&&(i.vertexAttribDivisor(N,O),I[N]=O)}function x(){const N=r.newAttributes,O=r.enabledAttributes;for(let W=0,D=O.length;W<D;W++)O[W]!==N[W]&&(i.disableVertexAttribArray(W),O[W]=0)}function S(N,O,W,D,I,z,w){w===!0?i.vertexAttribIPointer(N,O,W,I,z):i.vertexAttribPointer(N,O,W,D,I,z)}function M(N,O,W,D){_();const I=D.attributes,z=W.getAttributes(),w=O.defaultAttributeValues;for(const $ in z){const X=z[$];if(X.location>=0){let ee=I[$];if(ee===void 0&&($==="instanceMatrix"&&N.instanceMatrix&&(ee=N.instanceMatrix),$==="instanceColor"&&N.instanceColor&&(ee=N.instanceColor)),ee!==void 0){const V=ee.normalized,le=ee.itemSize,ve=e.get(ee);if(ve===void 0)continue;const Y=ve.buffer,q=ve.type,ie=ve.bytesPerElement,fe=q===i.INT||q===i.UNSIGNED_INT||ee.gpuType===fl;if(ee.isInterleavedBufferAttribute){const ce=ee.data,be=ce.isInterleavedBuffer===!0?ce.stride:ce.itemSize,Re=ee.offset;if(ce.isInstancedInterleavedBuffer||ce.isInstancedBufferAttribute){for(let ue=0;ue<X.locationSize;ue++)m(X.location+ue,ce.meshPerAttribute);N.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=ce.meshPerAttribute*ce.count)}else for(let ue=0;ue<X.locationSize;ue++)d(X.location+ue);i.bindBuffer(i.ARRAY_BUFFER,Y);for(let ue=0;ue<X.locationSize;ue++)S(X.location+ue,le/X.locationSize,q,V,be*ie,(Re+le/X.locationSize*ue)*ie,fe)}else{if(ee.isInstancedBufferAttribute){for(let ce=0;ce<X.locationSize;ce++)m(X.location+ce,ee.meshPerAttribute);N.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=ee.meshPerAttribute*ee.count)}else for(let ce=0;ce<X.locationSize;ce++)d(X.location+ce);i.bindBuffer(i.ARRAY_BUFFER,Y);for(let ce=0;ce<X.locationSize;ce++)S(X.location+ce,le/X.locationSize,q,V,le*ie,le/X.locationSize*ce*ie,fe)}}else if(w!==void 0){const V=w[$];if(V!==void 0)switch(V.length){case 2:i.vertexAttrib2fv(X.location,V);break;case 3:i.vertexAttrib3fv(X.location,V);break;case 4:i.vertexAttrib4fv(X.location,V);break;default:i.vertexAttrib1fv(X.location,V)}}}}x()}function b(){L();for(const N in n){const O=n[N];for(const W in O){const D=O[W];for(const I in D){const z=D[I];for(const w in z)u(z[w].object),delete z[w];delete D[I]}}delete n[N]}}function y(N){if(n[N.id]===void 0)return;const O=n[N.id];for(const W in O){const D=O[W];for(const I in D){const z=D[I];for(const w in z)u(z[w].object),delete z[w];delete D[I]}}delete n[N.id]}function v(N){for(const O in n){const W=n[O];for(const D in W){const I=W[D];if(I[N.id]===void 0)continue;const z=I[N.id];for(const w in z)u(z[w].object),delete z[w];delete I[N.id]}}}function E(N){for(const O in n){const W=n[O],D=N.isInstancedMesh===!0?N.id:0,I=W[D];if(I!==void 0){for(const z in I){const w=I[z];for(const $ in w)u(w[$].object),delete w[$];delete I[z]}delete W[D],Object.keys(W).length===0&&delete n[O]}}}function L(){R(),a=!0,r!==s&&(r=s,c(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:L,resetDefaultState:R,dispose:b,releaseStatesOfGeometry:y,releaseStatesOfObject:E,releaseStatesOfProgram:v,initAttributes:_,enableAttribute:d,disableUnusedAttributes:x}}function km(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function a(l,c,u){u!==0&&(i.drawArraysInstanced(n,l,c,u),t.update(c,n,u))}function o(l,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,u);let f=0;for(let g=0;g<u;g++)f+=c[g];t.update(f,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Vm(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const v=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(v){return!(v!==An&&n.convert(v)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(v){const E=v===Wt&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(v!==wn&&v!==Wn&&!E&&n.convert(v)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(v){if(v==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const u=l(c);u!==c&&(Ye("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);const h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=t.logarithmicDepthBuffer===!0&&h===!1;t.reversedDepthBuffer===!0&&h===!1&&Ye("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&h===!0&&Ye("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const g=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),d=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),x=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),S=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),b=i.getParameter(i.MAX_SAMPLES),y=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:h,maxTextures:g,maxVertexTextures:p,maxTextureSize:_,maxCubemapSize:d,maxAttributes:m,maxVertexUniforms:x,maxVaryings:S,maxFragmentUniforms:M,maxSamples:b,samples:y}}function Wm(i){const e=this;let t=null,n=0,s=!1,r=!1;const a=new Gn,o=new Qe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){const g=h.length!==0||f||n!==0||s;return s=f,n=h.length,g},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,f){t=u(h,f,0)},this.setState=function(h,f,g){const p=h.clippingPlanes,_=h.clipIntersection,d=h.clipShadows,m=i.get(h);if(!s||p===null||p.length===0||r&&!d)r?u(null):c();else{const x=r?0:n,S=x*4;let M=m.clippingState||null;l.value=M,M=u(p,f,S,g);for(let b=0;b!==S;++b)M[b]=t[b];m.clippingState=M,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=x}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(h,f,g,p){const _=h!==null?h.length:0;let d=null;if(_!==0){if(d=l.value,p!==!0||d===null){const m=g+_*4,x=f.matrixWorldInverse;o.getNormalMatrix(x),(d===null||d.length<m)&&(d=new Float32Array(m));for(let S=0,M=g;S!==_;++S,M+=4)a.copy(h[S]).applyMatrix4(x,o),a.normal.toArray(d,M),d[M+3]=a.constant}l.value=d,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,d}}class Ll extends on{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Bu(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ps(5,5,5),r=new Vt({name:"CubemapFromEquirect",uniforms:As(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:rn,blending:Wi});r.uniforms.tEquirect.value=t;const a=new ft(s,r),o=t.minFilter;return t.minFilter===bi&&(t.minFilter=nn),new jo(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){const r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}}const Lc=256,Xm=3,qm=20,sh=256,rh=16,Ym=3,Zm=new k,Km=new je;class dr{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new jo(1,10,null),this._boxMesh=new ft(new Ps(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){const{size:a=256,position:o=Zm}=r,l=this._renderer;this._setSize(a);const c=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);const h=l.autoClear,f=l.autoClearColor,g=l.autoClearDepth,p=l.autoClearStencil,_=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,_===null&&(e.background=l.getClearColor(Km));const d=new jo(n,s,u);return d.position.copy(o),d.update(l,e),l.autoClear=h,l.autoClearColor=f,l.autoClearDepth=g,l.autoClearStencil=p,e.background=_,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ic(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Nc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Lc,Pu(e))}_fromTexture(e,t){e.mapping===bs||e.mapping===sr?this._setSize(e.image.length===0?Lc:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){const e=this._cubeSize,t=Dc(e,!1,!1),n=Math.log2(e)-Xm;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){const t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Dc(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){const s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;const a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===bs||e.mapping===sr?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ic()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Nc()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Jm(),this._integrationMaterial=$m());const t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;const r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/rh);for(let a=0;a<=n;a++){const o=dr.lodToRoughness(a,n);if(a>n-Ym)r.roughness.value=o,this._renderCube(e,a,this._integrationMaterial);else{const l=o>0?Math.log2(t)+.5*Math.log2(6/(sh*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._renderCube(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Qm());const n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,n),s.envMap.value=e.texture,this._renderCube(r,0,n)}}function Dc(i,e,t){return new Ll(i,{minFilter:bi,generateMipmaps:e,type:Wt,colorSpace:da,depthBuffer:t})}function yr(i,e,t){return new Vt({name:i,uniforms:e,vertexShader:ot.cube_vert,fragmentShader:t,side:rn,blending:Wi,depthTest:!1,depthWrite:!1})}function Jm(){return yr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${sh}u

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
	`)}function $m(){return yr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:rh}},`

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
	`)}function Qm(){return yr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${qm}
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
	`)}function Nc(){return yr("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Ic(){return yr("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function jm(i){let e=new WeakMap,t=new WeakMap,n=null;function s(f,g=!1){return f==null?null:g?a(f):r(f)}function r(f){if(f&&f.isTexture){const g=f.mapping;if(g===Pa||g===La)if(e.has(f)){const p=e.get(f).texture;return o(p,f.mapping)}else{const p=f.image;if(p&&p.height>0){const _=new Ll(p.height);return _.fromEquirectangularTexture(i,f),e.set(f,_),f.addEventListener("dispose",c),o(_.texture,f.mapping)}else return null}}return f}function a(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){const g=f.mapping,p=g===Pa||g===La,_=g===bs||g===sr;if(p||_){let d=t.get(f);const m=d!==void 0?d.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==m)return n===null&&(n=new dr(i)),d=p?n.fromEquirectangular(f,d):n.fromCubemap(f,d),d.texture.pmremVersion=f.pmremVersion,t.set(f,d),d.texture;if(d!==void 0)return d.texture;{const x=f.image;return p&&x&&x.height>0||_&&x&&l(x)?(n===null&&(n=new dr(i)),d=p?n.fromEquirectangular(f):n.fromCubemap(f),d.texture.pmremVersion=f.pmremVersion,t.set(f,d),f.addEventListener("dispose",u),d.texture):null}}}return f}function o(f,g){return g===Pa?f.mapping=bs:g===La&&(f.mapping=sr),f}function l(f){let g=0;const p=6;for(let _=0;_<p;_++)f[_]!==void 0&&g++;return g===p}function c(f){const g=f.target;g.removeEventListener("dispose",c);const p=e.get(g);p!==void 0&&(e.delete(g),p.dispose())}function u(f){const g=f.target;g.removeEventListener("dispose",u);const p=t.get(g);p!==void 0&&(t.delete(g),p.dispose())}function h(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:h}}function eg(i){const e={};function t(n){if(e[n]!==void 0)return e[n];const s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const s=t(n);return s===null&&Ss("WebGLRenderer: "+n+" extension not supported."),s}}}function tg(i,e,t,n){const s={},r=new WeakMap,a=new FinalizationRegistry(p=>delete s[p]);function o(p){l(p.target)}function l(p){p.index!==null&&e.remove(p.index);for(const d in p.attributes)e.remove(p.attributes[d]);p.removeEventListener("dispose",o),delete s[p.id],a.unregister(p);const _=r.get(p);_&&(e.remove(_),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function c(p,_){return s[_.id]!==void 0||(_.addEventListener("dispose",o),s[_.id]=new WeakRef(_),a.register(_,_.id,_),t.memory.geometries++),_}function u(p){const _=p.attributes;for(const d in _)e.update(_[d],i.ARRAY_BUFFER)}function h(p){const _=p.index,d=p.attributes.position;let m=0;if(d===void 0)return;const x=_!==null?_.array.length:d.array.length/3-1,S=d.count>=65535?Ou:Fu,M=new S(Math.ceil(x/3)*6,1),b=M.array;if(_!==null){const v=_.array;m=_.version;for(let E=0,L=0;E<x;E+=3){const R=v[E+0],N=v[E+1],O=v[E+2];b[L++]=R,b[L++]=N,b[L++]=N,b[L++]=O,b[L++]=O,b[L++]=R}}else{m=d.version;for(let v=0,E=0;v<x;v+=3){const L=v+0,R=v+1,N=v+2;b[E++]=L,b[E++]=R,b[E++]=R,b[E++]=N,b[E++]=N,b[E++]=L}}M.version=m;const y=r.get(p);y&&e.remove(y),r.set(p,M)}function f(p){const _=r.get(p);if(_){const d=p.index;d!==null&&_.version<d.version&&h(p)}else h(p);return r.get(p)}function g(){for(const p in s){const _=s[p].deref();_!==void 0&&l(_)}}return{get:c,update:u,getWireframeAttribute:f,dispose:g}}function ng(i,e,t){let n;function s(h){n=h}let r,a;function o(h){r=h.type,a=h.bytesPerElement}function l(h,f){i.drawElements(n,f,r,h*a),t.update(f,n,1)}function c(h,f,g){g!==0&&(i.drawElementsInstanced(n,f,r,h*a,g),t.update(f,n,g))}function u(h,f,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,h,0,g);let _=0;for(let d=0;d<g;d++)_+=f[d];t.update(_,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function ig(i){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:pt("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function sg(i,e,t){const n=new WeakMap,s=new Rt;function r(a,o,l){const c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=u!==void 0?u.length:0;let f=n.get(o);if(f===void 0||f.count!==h){let L=function(){v.dispose(),n.delete(o),o.removeEventListener("dispose",L)};f!==void 0&&f.texture.dispose();const g=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,d=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],x=o.morphAttributes.color||[];let S=0;g===!0&&(S=1),p===!0&&(S=2),_===!0&&(S=3);let M=o.attributes.position.count*S,b=1;M>e.maxTextureSize&&(b=Math.ceil(M/e.maxTextureSize),M=e.maxTextureSize);const y=new Float32Array(M*b*4*h),v=new Nu(y,M,b,h);v.type=Wn,v.needsUpdate=!0;const E=S*4;for(let R=0;R<h;R++){const N=d[R],O=m[R],W=x[R],D=M*b*4*R;for(let I=0;I<N.count;I++){const z=I*E;g===!0&&(s.fromBufferAttribute(N,I),y[D+z+0]=s.x,y[D+z+1]=s.y,y[D+z+2]=s.z,y[D+z+3]=0),p===!0&&(s.fromBufferAttribute(O,I),y[D+z+4]=s.x,y[D+z+5]=s.y,y[D+z+6]=s.z,y[D+z+7]=0),_===!0&&(s.fromBufferAttribute(W,I),y[D+z+8]=s.x,y[D+z+9]=s.y,y[D+z+10]=s.z,y[D+z+11]=W.itemSize===4?s.w:1)}}f={count:h,texture:v,size:new he(M,b)},n.set(o,f),o.addEventListener("dispose",L)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let g=0;for(let _=0;_<c.length;_++)g+=c[_];const p=o.morphTargetsRelative?1:1-g;l.getUniforms().setValue(i,"morphTargetBaseInfluence",p),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function rg(i,e,t,n,s){let r=new WeakMap;function a(c){const u=s.render.frame,h=c.geometry,f=e.get(c,h);if(r.get(f)!==u&&(e.update(f),r.set(f,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){const g=c.skeleton;r.get(g)!==u&&(g.update(),r.set(g,u))}return f}function o(){r=new WeakMap}function l(c){const u=c.target;u.removeEventListener("dispose",l),n.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:a,dispose:o}}const ag={[fu]:"LINEAR_TONE_MAPPING",[du]:"REINHARD_TONE_MAPPING",[pu]:"CINEON_TONE_MAPPING",[mu]:"ACES_FILMIC_TONE_MAPPING",[vu]:"AGX_TONE_MAPPING",[xu]:"NEUTRAL_TONE_MAPPING",[gu]:"CUSTOM_TONE_MAPPING"};function og(i,e,t,n,s,r){const a=new on(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let o=null,l=null,c=null;const u=new Tt;u.setAttribute("position",new We([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new We([0,2,0,0,2,0],2));const h=new Yd({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new ft(u,h),g=new Pl(-1,1,1,-1,0,1);let p=null,_=null,d=!1,m,x=null,S=[],M=!1;this.setSize=function(b,y){a.setSize(b,y),o!==null&&o.setSize(b,y),l!==null&&l.setSize(b,y);for(let v=0;v<S.length;v++){const E=S[v];E.setSize&&E.setSize(b,y)}},this.setEffects=function(b){S=b,M=S.length>0&&S[0].isRenderPass===!0;const y=a.width,v=a.height;S.length>0&&o===null&&(o=new on(y,v,{type:Wt,depthBuffer:!1,stencilBuffer:!1}),l=new on(y,v,{type:Wt,depthBuffer:!1,stencilBuffer:!1}));const E=s===!0&&S.some(L=>L.needsDepthTexture===!0);E!==(a.depthTexture!==null)&&(E===!0&&c===null&&(c=new ws(y,v),r===!0&&(c.format=Ei,c.type=Es)),a.dispose(),a.depthTexture=E?c:null,a.resolveDepthBuffer=E,a.storeMultisampledDepthBuffer=E);for(let L=0;L<S.length;L++){const R=S[L];R.setSize&&R.setSize(y,v),E&&R.needsDepthTexture===!0&&R.setDepthTexture&&R.setDepthTexture(c)}},this.begin=function(b,y){if(d||b.toneMapping===Qn&&S.length===0)return!1;if(x=y,y!==null){const v=y.width,E=y.height;(a.width!==v||a.height!==E)&&this.setSize(v,E)}return M===!1&&b.setRenderTarget(a),m=b.toneMapping,b.toneMapping=Qn,!0},this.hasRenderPass=function(){return M},this.end=function(b,y){b.toneMapping=m,d=!0;let v=a,E=o;for(let L=0;L<S.length;L++){const R=S[L];R.enabled!==!1&&(R.render(b,E,v,y),R.needsSwap!==!1&&(v=E,E=E===o?l:o))}if(p!==b.outputColorSpace||_!==b.toneMapping){p=b.outputColorSpace,_=b.toneMapping,h.defines={},ht.getTransfer(p)===xt&&(h.defines.SRGB_TRANSFER="");const L=ag[_];L&&(h.defines[L]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=v.texture,b.setRenderTarget(x),b.render(f,g),x=null,d=!1},this.isCompositing=function(){return d},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),u.dispose(),h.dispose()}}const ah=new an,oh=new ws(1,1),lh=new Hu(1),ch=new Nu,uh=new qf,hh=new Bu,Uc=[],Fc=[],Oc=new Float32Array(16),zc=new Float32Array(9),Bc=new Float32Array(4);function Ls(i,e,t){const n=i[0];if(n<=0||n>0)return i;const s=e*t;let r=Uc[s];if(r===void 0&&(r=new Float32Array(s),Uc[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function Xt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function qt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Aa(i,e){let t=Fc[e];t===void 0&&(t=new Int32Array(e),Fc[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function lg(i,e){const t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function cg(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Xt(t,e))return;i.uniform2fv(this.addr,e),qt(t,e)}}function ug(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Xt(t,e))return;i.uniform3fv(this.addr,e),qt(t,e)}}function hg(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Xt(t,e))return;i.uniform4fv(this.addr,e),qt(t,e)}}function fg(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Xt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),qt(t,e)}else{if(Xt(t,n))return;Bc.set(n),i.uniformMatrix2fv(this.addr,!1,Bc),qt(t,n)}}function dg(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Xt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),qt(t,e)}else{if(Xt(t,n))return;zc.set(n),i.uniformMatrix3fv(this.addr,!1,zc),qt(t,n)}}function pg(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Xt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),qt(t,e)}else{if(Xt(t,n))return;Oc.set(n),i.uniformMatrix4fv(this.addr,!1,Oc),qt(t,n)}}function mg(i,e){const t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function gg(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Xt(t,e))return;i.uniform2iv(this.addr,e),qt(t,e)}}function vg(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Xt(t,e))return;i.uniform3iv(this.addr,e),qt(t,e)}}function xg(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Xt(t,e))return;i.uniform4iv(this.addr,e),qt(t,e)}}function _g(i,e){const t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Mg(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Xt(t,e))return;i.uniform2uiv(this.addr,e),qt(t,e)}}function Sg(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Xt(t,e))return;i.uniform3uiv(this.addr,e),qt(t,e)}}function yg(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Xt(t,e))return;i.uniform4uiv(this.addr,e),qt(t,e)}}function Ra(i){return i.version===0&&(i.compareFunction=Ru,i.needsUpdate=!0),i}function bg(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Ra(oh):r=ah,t.setTexture2D(e||r,s)}function Eg(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||uh,s)}function wg(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Ra(lh):r=hh,t.setTextureCube(e||r,s)}function Tg(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||ch,s)}function Ag(i){switch(i){case 5126:return lg;case 35664:return cg;case 35665:return ug;case 35666:return hg;case 35674:return fg;case 35675:return dg;case 35676:return pg;case 5124:case 35670:return mg;case 35667:case 35671:return gg;case 35668:case 35672:return vg;case 35669:case 35673:return xg;case 5125:return _g;case 36294:return Mg;case 36295:return Sg;case 36296:return yg;case 35678:case 36198:case 36298:case 36306:case 35682:return bg;case 35679:case 36299:case 36307:return Eg;case 35680:case 36300:case 36308:case 36293:return wg;case 36289:case 36303:case 36311:case 36292:return Tg}}function Rg(i,e){i.uniform1fv(this.addr,e)}function Cg(i,e){const t=Ls(e,this.size,2);i.uniform2fv(this.addr,t)}function Pg(i,e){const t=Ls(e,this.size,3);i.uniform3fv(this.addr,t)}function Lg(i,e){const t=Ls(e,this.size,4);i.uniform4fv(this.addr,t)}function Dg(i,e){const t=Ls(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Ng(i,e){const t=Ls(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Ig(i,e){const t=Ls(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Ug(i,e){i.uniform1iv(this.addr,e)}function Fg(i,e){i.uniform2iv(this.addr,e)}function Og(i,e){i.uniform3iv(this.addr,e)}function zg(i,e){i.uniform4iv(this.addr,e)}function Bg(i,e){i.uniform1uiv(this.addr,e)}function Hg(i,e){i.uniform2uiv(this.addr,e)}function Gg(i,e){i.uniform3uiv(this.addr,e)}function kg(i,e){i.uniform4uiv(this.addr,e)}function Vg(i,e,t){const n=this.cache,s=e.length,r=Aa(t,s);Xt(n,r)||(i.uniform1iv(this.addr,r),qt(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Ra(oh):a=ah;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function Wg(i,e,t){const n=this.cache,s=e.length,r=Aa(t,s);Xt(n,r)||(i.uniform1iv(this.addr,r),qt(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||uh,r[a])}function Xg(i,e,t){const n=this.cache,s=e.length,r=Aa(t,s);Xt(n,r)||(i.uniform1iv(this.addr,r),qt(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Ra(lh):a=hh;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function qg(i,e,t){const n=this.cache,s=e.length,r=Aa(t,s);Xt(n,r)||(i.uniform1iv(this.addr,r),qt(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||ch,r[a])}function Yg(i){switch(i){case 5126:return Rg;case 35664:return Cg;case 35665:return Pg;case 35666:return Lg;case 35674:return Dg;case 35675:return Ng;case 35676:return Ig;case 5124:case 35670:return Ug;case 35667:case 35671:return Fg;case 35668:case 35672:return Og;case 35669:case 35673:return zg;case 5125:return Bg;case 36294:return Hg;case 36295:return Gg;case 36296:return kg;case 35678:case 36198:case 36298:case 36306:case 35682:return Vg;case 35679:case 36299:case 36307:return Wg;case 35680:case 36300:case 36308:case 36293:return Xg;case 36289:case 36303:case 36311:case 36292:return qg}}class Zg{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Ag(t.type)}}class Kg{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Yg(t.type)}}class Jg{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const s=this.seq;for(let r=0,a=s.length;r!==a;++r){const o=s[r];o.setValue(e,t[o.id],n)}}}const so=/(\w+)(\])?(\[|\.)?/g;function Hc(i,e){i.seq.push(e),i.map[e.id]=e}function $g(i,e,t){const n=i.name,s=n.length;for(so.lastIndex=0;;){const r=so.exec(n),a=so.lastIndex;let o=r[1];const l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Hc(t,c===void 0?new Zg(o,i,e):new Kg(o,i,e));break}else{let h=t.map[o];h===void 0&&(h=new Jg(o),Hc(t,h)),t=h}}}class ra{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){const o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);$g(o,l,this)}const s=[],r=[];for(const a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){const r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){const s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){const o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){const n=[];for(let s=0,r=e.length;s!==r;++s){const a=e[s];a.id in t&&n.push(a)}return n}}function Gc(i,e,t){const n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}const Qg=37297;let jg=0;function ev(i,e){const t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){const o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}const kc=new Qe;function tv(i){ht._getMatrix(kc,ht.workingColorSpace,i);const e=`mat3( ${kc.elements.map(t=>t.toFixed(4))} )`;switch(ht.getTransfer(i)){case pa:return[e,"LinearTransferOETF"];case xt:return[e,"sRGBTransferOETF"];default:return Ye("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Vc(i,e,t){const n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";const a=/ERROR: 0:(\d+)/.exec(r);if(a){const o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+ev(i.getShaderSource(e),o)}else return r}function nv(i,e){const t=tv(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const iv={[fu]:"Linear",[du]:"Reinhard",[pu]:"Cineon",[mu]:"ACESFilmic",[vu]:"AgX",[xu]:"Neutral",[gu]:"Custom"};function sv(i,e){const t=iv[e];return t===void 0?(Ye("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Jr=new k;function rv(){ht.getLuminanceCoefficients(Jr);const i=Jr.x.toFixed(4),e=Jr.y.toFixed(4),t=Jr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function av(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Js).join(`
`)}function ov(i){const e=[];for(const t in i){const n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function lv(i,e){const t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(e,s),a=r.name;let o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function Js(i){return i!==""}function Wc(i,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Xc(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const cv=/^[ \t]*#include +<([\w\d./]+)>/gm;function tl(i){return i.replace(cv,uv)}function uv(i,e){const t=ot[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return tl(t)}const hv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function qc(i){return i.replace(hv,fv)}function fv(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Yc(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}const dv={[$s]:"SHADOWMAP_TYPE_PCF",[Zs]:"SHADOWMAP_TYPE_VSM"};function pv(i){return dv[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const mv={[sr]:"ENVMAP_MODE_REFRACTION"};function gv(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":mv[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}const vv={[hu]:"ENVMAP_BLENDING_MULTIPLY",[uf]:"ENVMAP_BLENDING_MIX",[hf]:"ENVMAP_BLENDING_ADD"};function xv(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":vv[i.combine]||"ENVMAP_BLENDING_NONE"}function _v(i,e,t,n){const s=i.getContext(),r=t.defines;let a=t.vertexShader,o=t.fragmentShader;const l=pv(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=gv(t),h=xv(t),f=av(t),g=ov(r),p=s.createProgram();let _,d,m=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(_=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Js).join(`
`),_.length>0&&(_+=`
`),d=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Js).join(`
`),d.length>0&&(d+=`
`)):(_=[Yc(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Js).join(`
`),d=[Yc(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Qn?"#define TONE_MAPPING":"",t.toneMapping!==Qn?ot.tonemapping_pars_fragment:"",t.toneMapping!==Qn?sv("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ot.colorspace_pars_fragment,nv("linearToOutputTexel",t.outputColorSpace),rv(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Js).join(`
`)),a=tl(a),a=Wc(a,t),a=Xc(a,t),o=tl(o),o=Wc(o,t),o=Xc(o,t),a=qc(a),o=qc(o),t.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,_=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,d=["#define varying in",t.glslVersion===Kl?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Kl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);const x=m+_+a,S=m+d+o,M=Gc(s,s.VERTEX_SHADER,x),b=Gc(s,s.FRAGMENT_SHADER,S);s.attachShader(p,M),s.attachShader(p,b),t.index0AttributeName!==void 0?s.bindAttribLocation(p,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function y(R){if(i.debug.checkShaderErrors){const N=s.getProgramInfoLog(p)||"",O=s.getShaderInfoLog(M)||"",W=s.getShaderInfoLog(b)||"",D=N.trim(),I=O.trim(),z=W.trim();let w=!0,$=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(w=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,M,b);else{const X=Vc(s,M,"vertex"),ee=Vc(s,b,"fragment");pt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+D+`
`+X+`
`+ee)}else D!==""?Ye("WebGLProgram: Program Info Log:",D):(I===""||z==="")&&($=!1);$&&(R.diagnostics={runnable:w,programLog:D,vertexShader:{log:I,prefix:_},fragmentShader:{log:z,prefix:d}})}s.deleteShader(M),s.deleteShader(b),v=new ra(s,p),E=lv(s,p)}let v;this.getUniforms=function(){return v===void 0&&y(this),v};let E;this.getAttributes=function(){return E===void 0&&y(this),E};let L=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return L===!1&&(L=s.getProgramParameter(p,Qg)),L},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=jg++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=M,this.fragmentShader=b,this}let Mv=0;class Sv{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){const s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new yv(e),t.set(e,n)),n}}class yv{constructor(e){this.id=Mv++,this.code=e,this.usedTimes=0}}function bv(i){return i===Yi||i===ha||i===fa}function Ev(i,e,t,n,s,r){const a=new yl,o=new Sv,l=new Set,c=[],u=new Map,h=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(v){return l.add(v),v===0?"uv":`uv${v}`}function p(v,E,L,R,N,O){const W=R.fog,D=N.geometry,I=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?R.environment:null,z=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,w=e.get(v.envMap||I,z),$=f[v.type];let X=n.precision;v.precision!==null&&(X=n.getMaxPrecision(v.precision),X!==v.precision&&Ye("WebGLProgram.getParameters:",v.precision,"not supported, using",X,"instead."));const ee=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,V=ee!==void 0?ee.length:0;let le=0;D.morphAttributes.position!==void 0&&(le=1),D.morphAttributes.normal!==void 0&&(le=2),D.morphAttributes.color!==void 0&&(le=3);let ve,Y,q,ie;if($){const Me=Jn[$];ve=Me.vertexShader,Y=Me.fragmentShader}else{ve=v.vertexShader,Y=v.fragmentShader;const Me=o.getVertexShaderStage(v),it=o.getFragmentShaderStage(v);o.update(v,Me,it),q=Me.id,ie=it.id}const fe=i.getRenderTarget(),ce=i.state.buffers.depth.getReversed(),be=N.isInstancedMesh===!0,Re=N.isBatchedMesh===!0,ue=!!v.map,De=!!v.matcap,qe=!!w,ae=qe&&w.isPMREMTexture===!0,me=!!v.aoMap,_e=!!v.lightMap,Ce=!!v.bumpMap&&v.wireframe===!1,Ee=!!v.normalMap,Ke=!!v.displacementMap,Oe=!!v.emissiveMap,et=!!v.metalnessMap,rt=!!v.roughnessMap,lt=v.anisotropy>0,B=v.clearcoat>0,yt=v.diffuseRoughness>0,Je=v.dispersion>0,gt=v.retroreflectivity>0,ye=v.iridescence>0,At=v.sheen>0,Ge=v.transmission>0,Xe=lt&&!!v.anisotropyMap,C=B&&!!v.clearcoatMap,T=B&&!!v.clearcoatNormalMap,Z=B&&!!v.clearcoatRoughnessMap,pe=yt&&!!v.diffuseRoughnessMap,oe=ye&&!!v.iridescenceMap,ge=ye&&!!v.iridescenceThicknessMap,xe=At&&!!v.sheenColorMap,se=At&&!!v.sheenRoughnessMap,re=!!v.specularMap,Se=!!v.specularColorMap,F=!!v.specularIntensityMap,P=Ge&&!!v.transmissionMap,G=Ge&&!!v.thicknessMap,U=!!v.gradientMap,J=!!v.alphaMap,j=v.alphaTest>0,de=!!v.alphaHash,Pe=!!v.extensions;let ne=Qn;v.toneMapped&&(fe===null||fe.isXRRenderTarget===!0)&&(ne=i.toneMapping);const we=ae?w.isCompressedCubeTexture?w.image[0].mipmaps:w.mipmaps:null,ke={shaderID:$,shaderType:v.type,shaderName:v.name,vertexShader:ve,fragmentShader:Y,defines:v.defines,customVertexShaderID:q,customFragmentShaderID:ie,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:X,batching:Re,batchingColor:Re&&N._colorsTexture!==null,instancing:be,instancingColor:be&&N.instanceColor!==null,instancingMorph:be&&N.morphTexture!==null,outputColorSpace:fe===null?i.outputColorSpace:fe.isXRRenderTarget===!0?fe.texture.colorSpace:ht.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:ue,matcap:De,envMap:qe,envMapMode:qe&&w.mapping,envMapPMREM:ae,envMapMaxLod:ae?we.length-1:null,envMapSize:ae?we[0].width:null,aoMap:me,lightMap:_e,bumpMap:Ce,normalMap:Ee,displacementMap:Ke,emissiveMap:Oe,normalMapObjectSpace:Ee&&v.normalMapType===pf,normalMapTangentSpace:Ee&&v.normalMapType===Ko,packedNormalMap:Ee&&v.normalMapType===Ko&&bv(v.normalMap.format),metalnessMap:et,roughnessMap:rt,anisotropy:lt,anisotropyMap:Xe,clearcoat:B,clearcoatMap:C,clearcoatNormalMap:T,clearcoatRoughnessMap:Z,diffuseRoughness:yt,diffuseRoughnessMap:pe,dispersion:Je,retroreflection:gt,iridescence:ye,iridescenceMap:oe,iridescenceThicknessMap:ge,sheen:At,sheenColorMap:xe,sheenRoughnessMap:se,specularMap:re,specularColorMap:Se,specularIntensityMap:F,transmission:Ge,transmissionMap:P,thicknessMap:G,gradientMap:U,opaque:v.transparent===!1&&v.blending===Qs&&v.alphaToCoverage===!1,alphaMap:J,alphaTest:j,alphaHash:de,combine:v.combine,mapUv:ue&&g(v.map.channel),aoMapUv:me&&g(v.aoMap.channel),lightMapUv:_e&&g(v.lightMap.channel),bumpMapUv:Ce&&g(v.bumpMap.channel),normalMapUv:Ee&&g(v.normalMap.channel),displacementMapUv:Ke&&g(v.displacementMap.channel),emissiveMapUv:Oe&&g(v.emissiveMap.channel),metalnessMapUv:et&&g(v.metalnessMap.channel),roughnessMapUv:rt&&g(v.roughnessMap.channel),anisotropyMapUv:Xe&&g(v.anisotropyMap.channel),clearcoatMapUv:C&&g(v.clearcoatMap.channel),clearcoatNormalMapUv:T&&g(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Z&&g(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:pe&&g(v.diffuseRoughnessMap.channel),iridescenceMapUv:oe&&g(v.iridescenceMap.channel),iridescenceThicknessMapUv:ge&&g(v.iridescenceThicknessMap.channel),sheenColorMapUv:xe&&g(v.sheenColorMap.channel),sheenRoughnessMapUv:se&&g(v.sheenRoughnessMap.channel),specularMapUv:re&&g(v.specularMap.channel),specularColorMapUv:Se&&g(v.specularColorMap.channel),specularIntensityMapUv:F&&g(v.specularIntensityMap.channel),transmissionMapUv:P&&g(v.transmissionMap.channel),thicknessMapUv:G&&g(v.thicknessMap.channel),alphaMapUv:J&&g(v.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&(Ee||lt),vertexNormals:!!D.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!D.attributes.uv&&(ue||J),fog:!!W,useFog:v.fog===!0,fogExp2:!!W&&W.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||D.attributes.normal===void 0&&Ee===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:ce,skinning:N.isSkinnedMesh===!0,hasPositionAttribute:D.attributes.position!==void 0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:V,morphTextureStride:le,numSunLights:E.sun.length,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numSunLightShadows:E.sunShadowMap.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numLightProbeGrids:O.filter(Me=>Me.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:v.dithering,shadowMapEnabled:i.shadowMap.enabled&&L.length>0,shadowMapType:i.shadowMap.type,toneMapping:ne,decodeVideoTexture:ue&&v.map.isVideoTexture===!0&&ht.getTransfer(v.map.colorSpace)===xt,decodeVideoTextureEmissive:Oe&&v.emissiveMap.isVideoTexture===!0&&ht.getTransfer(v.emissiveMap.colorSpace)===xt,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===Nt,flipSided:v.side===rn,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:Pe&&v.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Pe&&v.extensions.multiDraw===!0||Re)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return ke.vertexUv1s=l.has(1),ke.vertexUv2s=l.has(2),ke.vertexUv3s=l.has(3),l.clear(),ke}function _(v){const E=[];if(v.shaderID?E.push(v.shaderID):(E.push(v.customVertexShaderID),E.push(v.customFragmentShaderID)),v.defines!==void 0)for(const L in v.defines)E.push(L),E.push(v.defines[L]);return v.isRawShaderMaterial===!1&&(d(E,v),m(E,v),E.push(i.outputColorSpace)),E.push(v.customProgramCacheKey),E.join()}function d(v,E){v.push(E.precision),v.push(E.outputColorSpace),v.push(E.envMapMode),v.push(E.envMapPMREM),v.push(E.envMapMaxLod),v.push(E.envMapSize),v.push(E.mapUv),v.push(E.alphaMapUv),v.push(E.lightMapUv),v.push(E.aoMapUv),v.push(E.bumpMapUv),v.push(E.normalMapUv),v.push(E.displacementMapUv),v.push(E.emissiveMapUv),v.push(E.metalnessMapUv),v.push(E.roughnessMapUv),v.push(E.anisotropyMapUv),v.push(E.clearcoatMapUv),v.push(E.clearcoatNormalMapUv),v.push(E.clearcoatRoughnessMapUv),v.push(E.diffuseRoughnessMapUv),v.push(E.iridescenceMapUv),v.push(E.iridescenceThicknessMapUv),v.push(E.sheenColorMapUv),v.push(E.sheenRoughnessMapUv),v.push(E.specularMapUv),v.push(E.specularColorMapUv),v.push(E.specularIntensityMapUv),v.push(E.transmissionMapUv),v.push(E.thicknessMapUv),v.push(E.combine),v.push(E.fogExp2),v.push(E.sizeAttenuation),v.push(E.morphTargetsCount),v.push(E.numSunLights),v.push(E.numDirLights),v.push(E.numPointLights),v.push(E.numSpotLights),v.push(E.numSpotLightMaps),v.push(E.numHemiLights),v.push(E.numRectAreaLights),v.push(E.numSunLightShadows),v.push(E.numDirLightShadows),v.push(E.numPointLightShadows),v.push(E.numSpotLightShadows),v.push(E.numSpotLightShadowsWithMaps),v.push(E.numLightProbes),v.push(E.numLightProbeGrids),v.push(E.shadowMapType),v.push(E.toneMapping),v.push(E.numClippingPlanes),v.push(E.numClipIntersection),v.push(E.depthPacking)}function m(v,E){a.disableAll(),E.instancing&&a.enable(0),E.instancingColor&&a.enable(1),E.instancingMorph&&a.enable(2),E.matcap&&a.enable(3),E.envMap&&a.enable(4),E.normalMapObjectSpace&&a.enable(5),E.normalMapTangentSpace&&a.enable(6),E.clearcoat&&a.enable(7),E.iridescence&&a.enable(8),E.alphaTest&&a.enable(9),E.vertexColors&&a.enable(10),E.vertexAlphas&&a.enable(11),E.vertexUv1s&&a.enable(12),E.vertexUv2s&&a.enable(13),E.vertexUv3s&&a.enable(14),E.vertexTangents&&a.enable(15),E.anisotropy&&a.enable(16),E.alphaHash&&a.enable(17),E.batching&&a.enable(18),E.dispersion&&a.enable(19),E.retroreflection&&a.enable(24),E.diffuseRoughness&&a.enable(25),E.batchingColor&&a.enable(20),E.gradientMap&&a.enable(21),E.packedNormalMap&&a.enable(22),E.vertexNormals&&a.enable(23),v.push(a.mask),a.disableAll(),E.fog&&a.enable(0),E.useFog&&a.enable(1),E.flatShading&&a.enable(2),E.logarithmicDepthBuffer&&a.enable(3),E.reversedDepthBuffer&&a.enable(4),E.skinning&&a.enable(5),E.morphTargets&&a.enable(6),E.morphNormals&&a.enable(7),E.morphColors&&a.enable(8),E.premultipliedAlpha&&a.enable(9),E.shadowMapEnabled&&a.enable(10),E.doubleSided&&a.enable(11),E.flipSided&&a.enable(12),E.useDepthPacking&&a.enable(13),E.dithering&&a.enable(14),E.transmission&&a.enable(15),E.sheen&&a.enable(16),E.opaque&&a.enable(17),E.pointsUvs&&a.enable(18),E.decodeVideoTexture&&a.enable(19),E.decodeVideoTextureEmissive&&a.enable(20),E.alphaToCoverage&&a.enable(21),E.numLightProbeGrids>0&&a.enable(22),E.hasPositionAttribute&&a.enable(23),v.push(a.mask)}function x(v){const E=f[v.type];let L;if(E){const R=Jn[E];L=va.clone(R.uniforms)}else L=v.uniforms;return L}function S(v,E){let L=u.get(E);return L!==void 0?++L.usedTimes:(L=new _v(i,E,v,s),c.push(L),u.set(E,L)),L}function M(v){if(--v.usedTimes===0){const E=c.indexOf(v);c[E]=c[c.length-1],c.pop(),u.delete(v.cacheKey),v.destroy()}}function b(v){o.remove(v)}function y(){o.dispose()}return{getParameters:p,getProgramCacheKey:_,getUniforms:x,acquireProgram:S,releaseProgram:M,releaseShaderCache:b,programs:c,dispose:y}}function wv(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function Tv(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function Zc(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Kc(){const i=[];let e=0;const t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(f){let g=0;return f.isInstancedMesh&&(g+=2),f.isSkinnedMesh&&(g+=1),g}function o(f,g,p,_,d,m){let x=i[e];return x===void 0?(x={id:f.id,object:f,geometry:g,material:p,materialVariant:a(f),groupOrder:_,renderOrder:f.renderOrder,z:d,group:m},i[e]=x):(x.id=f.id,x.object=f,x.geometry=g,x.material=p,x.materialVariant=a(f),x.groupOrder=_,x.renderOrder=f.renderOrder,x.z=d,x.group=m),e++,x}function l(f,g,p,_,d,m,x){x.reversedDepth===!0&&(d=-d);const S=o(f,g,p,_,d,m);p.transmission>0?n.push(S):p.transparent===!0?s.push(S):t.push(S)}function c(f,g,p,_,d,m){const x=o(f,g,p,_,d,m);p.transmission>0?n.unshift(x):p.transparent===!0?s.unshift(x):t.unshift(x)}function u(f,g){t.length>1&&t.sort(f||Tv),n.length>1&&n.sort(g||Zc),s.length>1&&s.sort(g||Zc)}function h(){for(let f=e,g=i.length;f<g;f++){const p=i[f];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:h,sort:u}}function Av(){let i=new WeakMap;function e(n,s){const r=i.get(n);let a;return r===void 0?(a=new Kc,i.set(n,[a])):s>=r.length?(a=new Kc,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function Rv(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new k,color:new je};break;case"SpotLight":t={position:new k,direction:new k,color:new je,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new k,color:new je,distance:0,decay:0};break;case"HemisphereLight":t={direction:new k,skyColor:new je,groundColor:new je};break;case"RectAreaLight":t={color:new je,position:new k,halfWidth:new k,halfHeight:new k};break}return i[e.id]=t,t}}}function Cv(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new he};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new he};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new he,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}let Pv=0;function Lv(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Dv(i){const e=new Rv,t=Cv(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new k);const s=new k,r=new mt,a=new mt;function o(c){let u=0,h=0,f=0;for(let O=0;O<9;O++)n.probe[O].set(0,0,0);let g=0,p=0,_=0,d=0,m=0,x=0,S=0,M=0,b=0,y=0,v=0,E=0,L=0,R=0;c.sort(Lv);for(let O=0,W=c.length;O<W;O++){const D=c[O],I=D.color,z=D.intensity,w=D.distance;let $=null;if(D.shadow&&D.shadow.map&&(D.shadow.map.texture.format===Yi?$=D.shadow.map.texture:$=D.shadow.map.depthTexture||D.shadow.map.texture),D.isAmbientLight)u+=I.r*z,h+=I.g*z,f+=I.b*z;else if(D.isLightProbe){for(let X=0;X<9;X++)n.probe[X].addScaledVector(D.sh.coefficients[X],z);R++}else if(D.isSunLight){const X=e.get(D);if(X.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){const ee=D.shadow,V=t.get(D);V.shadowIntensity=ee.intensity,V.shadowBias=ee.bias,V.shadowNormalBias=ee.normalBias,V.shadowRadius=ee.radius,V.shadowMapSize.copy(ee.mapSize).multiply(ee.getFrameExtents()),n.sunShadow[p]=V,n.sunShadowMap[p]=$;const le=ee.getViewportCount();for(let ve=0;ve<le;ve++)n.sunShadowMatrix[_+ve]=ee.getMatrix(ve),n.sunShadowCascade[_+ve]=ee._cascadeData[ve];_+=le,p++}n.sun[g]=X,g++}else if(D.isDirectionalLight){const X=e.get(D);if(X.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){const ee=D.shadow,V=t.get(D);V.shadowIntensity=ee.intensity,V.shadowBias=ee.bias,V.shadowNormalBias=ee.normalBias,V.shadowRadius=ee.radius,V.shadowMapSize=ee.mapSize,n.directionalShadow[d]=V,n.directionalShadowMap[d]=$,n.directionalShadowMatrix[d]=D.shadow.matrix,b++}n.directional[d]=X,d++}else if(D.isSpotLight){const X=e.get(D);X.position.setFromMatrixPosition(D.matrixWorld),X.color.copy(I).multiplyScalar(z),X.distance=w,X.coneCos=Math.cos(D.angle),X.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),X.decay=D.decay,n.spot[x]=X;const ee=D.shadow;if(D.map&&(n.spotLightMap[E]=D.map,E++,ee.updateMatrices(D),D.castShadow&&L++),n.spotLightMatrix[x]=ee.matrix,D.castShadow){const V=t.get(D);V.shadowIntensity=ee.intensity,V.shadowBias=ee.bias,V.shadowNormalBias=ee.normalBias,V.shadowRadius=ee.radius,V.shadowMapSize=ee.mapSize,n.spotShadow[x]=V,n.spotShadowMap[x]=$,v++}x++}else if(D.isRectAreaLight){const X=e.get(D);X.color.copy(I).multiplyScalar(z),X.halfWidth.set(D.width*.5,0,0),X.halfHeight.set(0,D.height*.5,0),n.rectArea[S]=X,S++}else if(D.isPointLight){const X=e.get(D);if(X.color.copy(D.color).multiplyScalar(D.intensity),X.distance=D.distance,X.decay=D.decay,D.castShadow){const ee=D.shadow,V=t.get(D);V.shadowIntensity=ee.intensity,V.shadowBias=ee.bias,V.shadowNormalBias=ee.normalBias,V.shadowRadius=ee.radius,V.shadowMapSize=ee.mapSize,V.shadowCameraNear=ee.camera.near,V.shadowCameraFar=ee.camera.far,n.pointShadow[m]=V,n.pointShadowMap[m]=$,n.pointShadowMatrix[m]=D.shadow.matrix,y++}n.point[m]=X,m++}else if(D.isHemisphereLight){const X=e.get(D);X.skyColor.copy(D.color).multiplyScalar(z),X.groundColor.copy(D.groundColor).multiplyScalar(z),n.hemi[M]=X,M++}}S>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Le.LTC_FLOAT_1,n.rectAreaLTC2=Le.LTC_FLOAT_2):(n.rectAreaLTC1=Le.LTC_HALF_1,n.rectAreaLTC2=Le.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=f;const N=n.hash;(N.sunLength!==g||N.directionalLength!==d||N.pointLength!==m||N.spotLength!==x||N.rectAreaLength!==S||N.hemiLength!==M||N.numSunShadows!==p||N.numDirectionalShadows!==b||N.numPointShadows!==y||N.numSpotShadows!==v||N.numSpotMaps!==E||N.numLightProbes!==R)&&(n.sun.length=g,n.directional.length=d,n.spot.length=x,n.rectArea.length=S,n.point.length=m,n.hemi.length=M,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=_,n.sunShadowCascade.length=_,n.directionalShadow.length=b,n.directionalShadowMap.length=b,n.directionalShadowMatrix.length=b,n.pointShadow.length=y,n.pointShadowMap.length=y,n.pointShadowMatrix.length=y,n.spotShadow.length=v,n.spotShadowMap.length=v,n.spotLightMatrix.length=v+E-L,n.spotLightMap.length=E,n.numSpotLightShadowsWithMaps=L,n.numLightProbes=R,N.sunLength=g,N.directionalLength=d,N.pointLength=m,N.spotLength=x,N.rectAreaLength=S,N.hemiLength=M,N.numSunShadows=p,N.numDirectionalShadows=b,N.numPointShadows=y,N.numSpotShadows=v,N.numSpotMaps=E,N.numLightProbes=R,n.version=Pv++)}function l(c,u){let h=0,f=0,g=0,p=0,_=0,d=0;const m=u.matrixWorldInverse;for(let x=0,S=c.length;x<S;x++){const M=c[x];if(M.isSunLight){const b=n.sun[h];b.direction.setFromMatrixPosition(M.matrixWorld),b.direction.transformDirection(m),h++}else if(M.isDirectionalLight){const b=n.directional[f];b.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(m),f++}else if(M.isSpotLight){const b=n.spot[p];b.position.setFromMatrixPosition(M.matrixWorld),b.position.applyMatrix4(m),b.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(m),p++}else if(M.isRectAreaLight){const b=n.rectArea[_];b.position.setFromMatrixPosition(M.matrixWorld),b.position.applyMatrix4(m),a.identity(),r.copy(M.matrixWorld),r.premultiply(m),a.extractRotation(r),b.halfWidth.set(M.width*.5,0,0),b.halfHeight.set(0,M.height*.5,0),b.halfWidth.applyMatrix4(a),b.halfHeight.applyMatrix4(a),_++}else if(M.isPointLight){const b=n.point[g];b.position.setFromMatrixPosition(M.matrixWorld),b.position.applyMatrix4(m),g++}else if(M.isHemisphereLight){const b=n.hemi[d];b.direction.setFromMatrixPosition(M.matrixWorld),b.direction.transformDirection(m),d++}}}return{setup:o,setupView:l,state:n}}function Jc(i){const e=new Dv(i),t=[],n=[],s=[];function r(h){u.camera=h,t.length=0,n.length=0,s.length=0}function a(h){h.isLightProbeGrid?s.push(h):t.push(h)}function o(h){n.push(h)}function l(){e.setup(t),s.sort((h,f)=>h.priority-f.priority||h.id-f.id)}function c(h){e.setupView(t,h)}const u={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function Nv(i){let e=new WeakMap;function t(s,r=0){const a=e.get(s);let o;return a===void 0?(o=new Jc(i),e.set(s,[o])):r>=a.length?(o=new Jc(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}const Iv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Uv=`uniform sampler2D shadow_pass;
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
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,Fv=[new k(1,0,0),new k(-1,0,0),new k(0,1,0),new k(0,-1,0),new k(0,0,1),new k(0,0,-1)],Ov=[new k(0,-1,0),new k(0,-1,0),new k(0,0,1),new k(0,0,-1),new k(0,-1,0),new k(0,-1,0)],$c=new mt,Xs=new k,ro=new k;function zv(i,e,t){let n=new cr;const s=new he,r=new he,a=new Rt,o=new Kd,l=new Jd,c={},u=t.maxTextureSize,h={[qi]:rn,[rn]:qi,[Nt]:Nt},f=new Vt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new he},radius:{value:4}},vertexShader:Iv,fragmentShader:Uv}),g=f.clone();g.defines.HORIZONTAL_PASS=1;const p=new Tt;p.setAttribute("position",new pn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new ft(p,f),d=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=$s;let m=this.type;this.render=function(y,v,E){if(d.enabled===!1||d.autoUpdate===!1&&d.needsUpdate===!1||y.length===0)return;this.type===Wh&&(Ye("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=$s);const L=i.getRenderTarget(),R=i.getActiveCubeFace(),N=i.getActiveMipmapLevel(),O=i.state;O.setBlending(Wi),O.buffers.depth.getReversed()===!0?O.buffers.color.setClear(0,0,0,0):O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);const W=m!==this.type;W&&v.traverse(function(D){D.material&&(Array.isArray(D.material)?D.material.forEach(I=>I.needsUpdate=!0):D.material.needsUpdate=!0)});for(let D=0,I=y.length;D<I;D++){const z=y[D],w=z.shadow;if(w===void 0){Ye("WebGLShadowMap:",z,"has no shadow.");continue}if(w.autoUpdate===!1&&w.needsUpdate===!1)continue;s.copy(w.mapSize);const $=w.getFrameExtents();s.multiply($),r.copy(w.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/$.x),s.x=r.x*$.x,w.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/$.y),s.y=r.y*$.y,w.mapSize.y=r.y));const X=i.state.buffers.depth.getReversed();if(w.camera._reversedDepth=X,w.map===null||W===!0){if(w.map!==null&&(w.map.depthTexture!==null&&(w.map.depthTexture.dispose(),w.map.depthTexture=null),w.map.dispose()),this.type===Zs){if(z.isPointLight){Ye("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}w.map=new on(s.x,s.y,{format:Yi,type:Wt,minFilter:nn,magFilter:nn,generateMipmaps:!1}),w.map.texture.name=z.name+".shadowMap",w.map.depthTexture=new ws(s.x,s.y,Wn),w.map.depthTexture.name=z.name+".shadowMapDepth",w.map.depthTexture.format=wi,w.map.depthTexture.compareFunction=null,w.map.depthTexture.minFilter=$t,w.map.depthTexture.magFilter=$t}else z.isPointLight?(w.map=new Ll(s.x),w.map.depthTexture=new Hu(s.x,ei)):(w.map=new on(s.x,s.y),w.map.depthTexture=new ws(s.x,s.y,ei)),w.map.depthTexture.name=z.name+".shadowMap",w.map.depthTexture.format=wi,this.type===$s?(w.map.depthTexture.compareFunction=X?Au:Tu,w.map.depthTexture.minFilter=nn,w.map.depthTexture.magFilter=nn):(w.map.depthTexture.compareFunction=null,w.map.depthTexture.minFilter=$t,w.map.depthTexture.magFilter=$t);w.camera.updateProjectionMatrix()}w.map.isWebGLCubeRenderTarget!==!0&&(w.map.width!==s.x||w.map.height!==s.y)&&w.map.setSize(s.x,s.y);const ee=w.map.isWebGLCubeRenderTarget?6:w.getViewportCount();z.isPointLight!==!0&&w.updateMatrices(z,E);const V=(w.camera.layers.mask&4294967294)!==0?w.camera.layers:E.layers;for(let le=0;le<ee;le++){const ve=w.getCamera(le);if(z.isPointLight){const Y=w.camera,q=w.matrix,ie=z.distance||Y.far;ie!==Y.far&&(Y.far=ie,Y.updateProjectionMatrix()),Xs.setFromMatrixPosition(z.matrixWorld),Y.position.copy(Xs),ro.copy(Y.position),ro.add(Fv[le]),Y.up.copy(Ov[le]),Y.lookAt(ro),Y.updateMatrixWorld(),q.makeTranslation(-Xs.x,-Xs.y,-Xs.z),$c.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),w._frustum.setFromProjectionMatrix($c,Y.coordinateSystem,Y.reversedDepth)}if(w.map.isWebGLCubeRenderTarget)i.setRenderTarget(w.map,le),i.clear();else{le===0&&(i.setRenderTarget(w.map),i.clear());const Y=w.getViewport(le);a.set(r.x*Y.x,r.y*Y.y,r.x*Y.z,r.y*Y.w),O.viewport(a)}n=w.getFrustum(le),M(v,E,ve,z,V,this.type)}w.isPointLightShadow!==!0&&this.type===Zs&&x(w,E),w.needsUpdate=!1}m=this.type,d.needsUpdate=!1,i.setRenderTarget(L,R,N)};function x(y,v){const E=e.update(_);f.defines.VSM_SAMPLES!==y.blurSamples&&(f.defines.VSM_SAMPLES=y.blurSamples,g.defines.VSM_SAMPLES=y.blurSamples,f.needsUpdate=!0,g.needsUpdate=!0),y.mapPass===null?y.mapPass=new on(s.x,s.y,{format:Yi,type:Wt}):(y.mapPass.width!==y.map.width||y.mapPass.height!==y.map.height)&&y.mapPass.setSize(y.map.width,y.map.height),f.uniforms.shadow_pass.value=y.map.depthTexture,f.uniforms.resolution.value.set(y.map.width,y.map.height),f.uniforms.radius.value=y.radius,i.setRenderTarget(y.mapPass),i.clear(),i.renderBufferDirect(v,null,E,f,_,null),g.uniforms.shadow_pass.value=y.mapPass.texture,g.uniforms.resolution.value.set(y.map.width,y.map.height),g.uniforms.radius.value=y.radius,i.setRenderTarget(y.map),i.clear(),i.renderBufferDirect(v,null,E,g,_,null)}function S(y,v,E,L){let R=null;const N=E.isPointLight===!0?y.customDistanceMaterial:y.customDepthMaterial;if(N!==void 0)R=N;else if(R=E.isPointLight===!0?l:o,i.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){const O=R.uuid,W=v.uuid;let D=c[O];D===void 0&&(D={},c[O]=D);let I=D[W];I===void 0&&(I=R.clone(),D[W]=I,v.addEventListener("dispose",b)),R=I}if(R.visible=v.visible,R.wireframe=v.wireframe,L===Zs?R.side=v.shadowSide!==null?v.shadowSide:v.side:R.side=v.shadowSide!==null?v.shadowSide:h[v.side],R.alphaMap=v.alphaMap,R.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,R.map=v.map,R.clipShadows=v.clipShadows,R.clippingPlanes=v.clippingPlanes,R.clipIntersection=v.clipIntersection,R.displacementMap=v.displacementMap,R.displacementScale=v.displacementScale,R.displacementBias=v.displacementBias,R.wireframeLinewidth=v.wireframeLinewidth,R.linewidth=v.linewidth,E.isPointLight===!0&&R.isMeshDistanceMaterial===!0){const O=i.properties.get(R);O.light=E}return R}function M(y,v,E,L,R,N){if(y.visible===!1)return;if(y.layers.test(R)&&(y.isMesh||y.isLine||y.isPoints)&&(y.castShadow||y.receiveShadow&&N===Zs)&&(!y.frustumCulled||y.intersectsFrustum(n))){y.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,y.matrixWorld);const D=e.update(y),I=y.material;if(Array.isArray(I)){const z=D.groups;for(let w=0,$=z.length;w<$;w++){const X=z[w],ee=I[X.materialIndex];if(ee&&ee.visible){const V=S(y,ee,L,N);y.onBeforeShadow(i,y,v,E,D,V,X),i.renderBufferDirect(E,null,D,V,y,X),y.onAfterShadow(i,y,v,E,D,V,X)}}}else if(I.visible){const z=S(y,I,L,N);y.onBeforeShadow(i,y,v,E,D,z,null),i.renderBufferDirect(E,null,D,z,y,null),y.onAfterShadow(i,y,v,E,D,z,null)}}const W=y.children;for(let D=0,I=W.length;D<I;D++)M(W[D],v,E,L,R,N)}function b(y){y.target.removeEventListener("dispose",b);for(const E in c){const L=c[E],R=y.target.uuid;R in L&&(L[R].dispose(),delete L[R])}}}function Bv(i,e){function t(){let F=!1;const P=new Rt;let G=null;const U=new Rt(0,0,0,0);return{setMask:function(J){G!==J&&!F&&(i.colorMask(J,J,J,J),G=J)},setLocked:function(J){F=J},setClear:function(J,j,de,Pe,ne){ne===!0&&(J*=Pe,j*=Pe,de*=Pe),P.set(J,j,de,Pe),U.equals(P)===!1&&(i.clearColor(J,j,de,Pe),U.copy(P))},reset:function(){F=!1,G=null,U.set(-1,0,0,0)}}}function n(){let F=!1,P=!1,G=null,U=null,J=null;return{setReversed:function(j){if(P!==j){const de=e.get("EXT_clip_control");j?de.clipControlEXT(de.LOWER_LEFT_EXT,de.ZERO_TO_ONE_EXT):de.clipControlEXT(de.LOWER_LEFT_EXT,de.NEGATIVE_ONE_TO_ONE_EXT),P=j;const Pe=J;J=null,this.setClear(Pe)}},getReversed:function(){return P},setTest:function(j){j?ce(i.DEPTH_TEST):be(i.DEPTH_TEST)},setMask:function(j){G!==j&&!F&&(i.depthMask(j),G=j)},setFunc:function(j){if(P&&(j=wf[j]),U!==j){switch(j){case uo:i.depthFunc(i.NEVER);break;case ho:i.depthFunc(i.ALWAYS);break;case fo:i.depthFunc(i.LESS);break;case ir:i.depthFunc(i.LEQUAL);break;case po:i.depthFunc(i.EQUAL);break;case mo:i.depthFunc(i.GEQUAL);break;case go:i.depthFunc(i.GREATER);break;case vo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}U=j}},setLocked:function(j){F=j},setClear:function(j){J!==j&&(J=j,P&&(j=1-j),i.clearDepth(j))},reset:function(){F=!1,G=null,U=null,J=null,P=!1}}}function s(){let F=!1,P=null,G=null,U=null,J=null,j=null,de=null,Pe=null,ne=null;return{setTest:function(we){F||(we?ce(i.STENCIL_TEST):be(i.STENCIL_TEST))},setMask:function(we){P!==we&&!F&&(i.stencilMask(we),P=we)},setFunc:function(we,ke,Me){(G!==we||U!==ke||J!==Me)&&(i.stencilFunc(we,ke,Me),G=we,U=ke,J=Me)},setOp:function(we,ke,Me){(j!==we||de!==ke||Pe!==Me)&&(i.stencilOp(we,ke,Me),j=we,de=ke,Pe=Me)},setLocked:function(we){F=we},setClear:function(we){ne!==we&&(i.clearStencil(we),ne=we)},reset:function(){F=!1,P=null,G=null,U=null,J=null,j=null,de=null,Pe=null,ne=null}}}const r=new t,a=new n,o=new s;let l={};const c=new WeakMap;let u={},h={},f={},g=new WeakMap,p=[],_=null,d=!1,m=null,x=null,S=null,M=null,b=null,y=null,v=null,E=new je(0,0,0),L=0,R=!1,N=null,O=null,W=null,D=null,I=null;const z=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let w=!1,$=0;const X=i.getParameter(i.VERSION);X.indexOf("WebGL")!==-1?($=parseFloat(/^WebGL (\d)/.exec(X)[1]),w=$>=1):X.indexOf("OpenGL ES")!==-1&&($=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),w=$>=2);let ee=null,V={};const le=i.getParameter(i.SCISSOR_BOX),ve=i.getParameter(i.VIEWPORT),Y=new Rt().fromArray(le),q=new Rt().fromArray(ve);function ie(F,P,G,U){const J=new Uint8Array(4),j=i.createTexture();i.bindTexture(F,j),i.texParameteri(F,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(F,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let de=0;de<G;de++)F===i.TEXTURE_3D||F===i.TEXTURE_2D_ARRAY?i.texImage3D(P,0,i.RGBA,1,1,U,0,i.RGBA,i.UNSIGNED_BYTE,J):i.texImage2D(P+de,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,J);return j}const fe={};fe[i.TEXTURE_2D]=ie(i.TEXTURE_2D,i.TEXTURE_2D,1),fe[i.TEXTURE_CUBE_MAP]=ie(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),fe[i.TEXTURE_2D_ARRAY]=ie(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),fe[i.TEXTURE_3D]=ie(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ce(i.DEPTH_TEST),a.setFunc(ir),Ce(!1),Ee(Xl),ce(i.CULL_FACE),me(Wi);function ce(F){u[F]!==!0&&(i.enable(F),u[F]=!0)}function be(F){u[F]!==!1&&(i.disable(F),u[F]=!1)}function Re(F,P){return f[F]!==P?(i.bindFramebuffer(F,P),f[F]=P,F===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=P),F===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=P),!0):!1}function ue(F,P){let G=p,U=!1;if(F){G=g.get(P),G===void 0&&(G=[],g.set(P,G));const J=F.textures;if(G.length!==J.length||G[0]!==i.COLOR_ATTACHMENT0){for(let j=0,de=J.length;j<de;j++)G[j]=i.COLOR_ATTACHMENT0+j;G.length=J.length,U=!0}}else G[0]!==i.BACK&&(G[0]=i.BACK,U=!0);U&&i.drawBuffers(G)}function De(F){return _!==F?(i.useProgram(F),_=F,!0):!1}const qe={[xs]:i.FUNC_ADD,[qh]:i.FUNC_SUBTRACT,[Yh]:i.FUNC_REVERSE_SUBTRACT};qe[Zh]=i.MIN,qe[Kh]=i.MAX;const ae={[Jh]:i.ZERO,[$h]:i.ONE,[Qh]:i.SRC_COLOR,[cu]:i.SRC_ALPHA,[rf]:i.SRC_ALPHA_SATURATE,[nf]:i.DST_COLOR,[ef]:i.DST_ALPHA,[jh]:i.ONE_MINUS_SRC_COLOR,[uu]:i.ONE_MINUS_SRC_ALPHA,[sf]:i.ONE_MINUS_DST_COLOR,[tf]:i.ONE_MINUS_DST_ALPHA,[af]:i.CONSTANT_COLOR,[of]:i.ONE_MINUS_CONSTANT_COLOR,[lf]:i.CONSTANT_ALPHA,[cf]:i.ONE_MINUS_CONSTANT_ALPHA};function me(F,P,G,U,J,j,de,Pe,ne,we){if(F===Wi){d===!0&&(be(i.BLEND),d=!1);return}if(d===!1&&(ce(i.BLEND),d=!0),F!==Xh){if(F!==m||we!==R){if((x!==xs||b!==xs)&&(i.blendEquation(i.FUNC_ADD),x=xs,b=xs),we)switch(F){case Qs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case co:i.blendFunc(i.ONE,i.ONE);break;case ql:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Yl:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:pt("WebGLState: Invalid blending: ",F);break}else switch(F){case Qs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case co:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case ql:pt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Yl:pt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:pt("WebGLState: Invalid blending: ",F);break}S=null,M=null,y=null,v=null,E.set(0,0,0),L=0,m=F,R=we}return}J=J||P,j=j||G,de=de||U,(P!==x||J!==b)&&(i.blendEquationSeparate(qe[P],qe[J]),x=P,b=J),(G!==S||U!==M||j!==y||de!==v)&&(i.blendFuncSeparate(ae[G],ae[U],ae[j],ae[de]),S=G,M=U,y=j,v=de),(Pe.equals(E)===!1||ne!==L)&&(i.blendColor(Pe.r,Pe.g,Pe.b,ne),E.copy(Pe),L=ne),m=F,R=!1}function _e(F,P){F.side===Nt?be(i.CULL_FACE):ce(i.CULL_FACE);let G=F.side===rn;P&&(G=!G),Ce(G),F.blending===Qs&&F.transparent===!1?me(Wi):me(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),a.setFunc(F.depthFunc),a.setTest(F.depthTest),a.setMask(F.depthWrite),r.setMask(F.colorWrite);const U=F.stencilWrite;o.setTest(U),U&&(o.setMask(F.stencilWriteMask),o.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),o.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),Oe(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?ce(i.SAMPLE_ALPHA_TO_COVERAGE):be(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ce(F){N!==F&&(F?i.frontFace(i.CW):i.frontFace(i.CCW),N=F)}function Ee(F){F!==kh?(ce(i.CULL_FACE),F!==O&&(F===Xl?i.cullFace(i.BACK):F===Vh?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):be(i.CULL_FACE),O=F}function Ke(F){F!==W&&(w&&i.lineWidth(F),W=F)}function Oe(F,P,G){F?(ce(i.POLYGON_OFFSET_FILL),(D!==P||I!==G)&&(D=P,I=G,a.getReversed()&&(P=-P,G=-G),i.polygonOffset(P,G))):be(i.POLYGON_OFFSET_FILL)}function et(F){F?ce(i.SCISSOR_TEST):be(i.SCISSOR_TEST)}function rt(F){F===void 0&&(F=i.TEXTURE0+z-1),ee!==F&&(i.activeTexture(F),ee=F)}function lt(F,P,G){G===void 0&&(ee===null?G=i.TEXTURE0+z-1:G=ee);let U=V[G];U===void 0&&(U={type:void 0,texture:void 0},V[G]=U),(U.type!==F||U.texture!==P)&&(ee!==G&&(i.activeTexture(G),ee=G),i.bindTexture(F,P||fe[F]),U.type=F,U.texture=P)}function B(){const F=V[ee];F!==void 0&&F.type!==void 0&&(i.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function yt(){try{i.compressedTexImage2D(...arguments)}catch(F){pt("WebGLState:",F)}}function Je(){try{i.compressedTexImage3D(...arguments)}catch(F){pt("WebGLState:",F)}}function gt(){try{i.texSubImage2D(...arguments)}catch(F){pt("WebGLState:",F)}}function ye(){try{i.texSubImage3D(...arguments)}catch(F){pt("WebGLState:",F)}}function At(){try{i.compressedTexSubImage2D(...arguments)}catch(F){pt("WebGLState:",F)}}function Ge(){try{i.compressedTexSubImage3D(...arguments)}catch(F){pt("WebGLState:",F)}}function Xe(){try{i.texStorage2D(...arguments)}catch(F){pt("WebGLState:",F)}}function C(){try{i.texStorage3D(...arguments)}catch(F){pt("WebGLState:",F)}}function T(){try{i.texImage2D(...arguments)}catch(F){pt("WebGLState:",F)}}function Z(){try{i.texImage3D(...arguments)}catch(F){pt("WebGLState:",F)}}function pe(F){return h[F]!==void 0?h[F]:i.getParameter(F)}function oe(F,P){h[F]!==P&&(i.pixelStorei(F,P),h[F]=P)}function ge(F){Y.equals(F)===!1&&(i.scissor(F.x,F.y,F.z,F.w),Y.copy(F))}function xe(F){q.equals(F)===!1&&(i.viewport(F.x,F.y,F.z,F.w),q.copy(F))}function se(F,P){let G=c.get(P);G===void 0&&(G=new WeakMap,c.set(P,G));let U=G.get(F);U===void 0&&(U=i.getUniformBlockIndex(P,F.name),i.uniformBlockBinding(P,U,U),G.set(F,U))}function re(F,P,G){const J=c.get(P).get(F);l[J]!==G&&(i.bindBufferBase(i.UNIFORM_BUFFER,J,G),l[J]=G)}function Se(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},h={},ee=null,V={},f={},l={},g=new WeakMap,p=[],_=null,d=!1,m=null,x=null,S=null,M=null,b=null,y=null,v=null,E=new je(0,0,0),L=0,R=!1,N=null,O=null,W=null,D=null,I=null,Y.set(0,0,i.canvas.width,i.canvas.height),q.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ce,disable:be,bindFramebuffer:Re,drawBuffers:ue,useProgram:De,setBlending:me,setMaterial:_e,setFlipSided:Ce,setCullFace:Ee,setLineWidth:Ke,setPolygonOffset:Oe,setScissorTest:et,activeTexture:rt,bindTexture:lt,unbindTexture:B,compressedTexImage2D:yt,compressedTexImage3D:Je,texImage2D:T,texImage3D:Z,pixelStorei:oe,getParameter:pe,updateUBOMapping:se,uniformBlockBinding:re,texStorage2D:Xe,texStorage3D:C,texSubImage2D:gt,texSubImage3D:ye,compressedTexSubImage2D:At,compressedTexSubImage3D:Ge,scissor:ge,viewport:xe,reset:Se}}function Hv(i,e,t,n,s,r,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new he,u=new WeakMap,h=new Set;let f;const g=new WeakMap,p=new Set,_=new FinalizationRegistry(C=>p.delete(C));let d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(C,T){return d?new OffscreenCanvas(C,T):ma("canvas")}function x(C,T,Z){let pe=1;const oe=Xe(C);if((oe.width>Z||oe.height>Z)&&(pe=Z/Math.max(oe.width,oe.height)),pe<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){const ge=Math.floor(pe*oe.width),xe=Math.floor(pe*oe.height);f===void 0&&(f=m(ge,xe));const se=T?m(ge,xe):f;return se.width=ge,se.height=xe,se.getContext("2d").drawImage(C,0,0,ge,xe),Ye("WebGLRenderer: Texture has been resized from ("+oe.width+"x"+oe.height+") to ("+ge+"x"+xe+")."),se}else return"data"in C&&Ye("WebGLRenderer: Image in DataTexture is too big ("+oe.width+"x"+oe.height+")."),C;return C}function S(C){return C.generateMipmaps}function M(C){i.generateMipmap(C)}function b(C){return C.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?i.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function y(C,T,Z,pe,oe,ge=!1){if(C!==null){if(i[C]!==void 0)return i[C];Ye("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let xe;pe&&(xe=e.get("EXT_texture_norm16"),xe||Ye("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let se=T;if(T===i.RED&&(Z===i.FLOAT&&(se=i.R32F),Z===i.HALF_FLOAT&&(se=i.R16F),Z===i.UNSIGNED_BYTE&&(se=i.R8),Z===i.UNSIGNED_SHORT&&xe&&(se=xe.R16_EXT),Z===i.SHORT&&xe&&(se=xe.R16_SNORM_EXT)),T===i.RED_INTEGER&&(Z===i.UNSIGNED_BYTE&&(se=i.R8UI),Z===i.UNSIGNED_SHORT&&(se=i.R16UI),Z===i.UNSIGNED_INT&&(se=i.R32UI),Z===i.BYTE&&(se=i.R8I),Z===i.SHORT&&(se=i.R16I),Z===i.INT&&(se=i.R32I)),T===i.RG&&(Z===i.FLOAT&&(se=i.RG32F),Z===i.HALF_FLOAT&&(se=i.RG16F),Z===i.UNSIGNED_BYTE&&(se=i.RG8),Z===i.UNSIGNED_SHORT&&xe&&(se=xe.RG16_EXT),Z===i.SHORT&&xe&&(se=xe.RG16_SNORM_EXT)),T===i.RG_INTEGER&&(Z===i.UNSIGNED_BYTE&&(se=i.RG8UI),Z===i.UNSIGNED_SHORT&&(se=i.RG16UI),Z===i.UNSIGNED_INT&&(se=i.RG32UI),Z===i.BYTE&&(se=i.RG8I),Z===i.SHORT&&(se=i.RG16I),Z===i.INT&&(se=i.RG32I)),T===i.RGB_INTEGER&&(Z===i.UNSIGNED_BYTE&&(se=i.RGB8UI),Z===i.UNSIGNED_SHORT&&(se=i.RGB16UI),Z===i.UNSIGNED_INT&&(se=i.RGB32UI),Z===i.BYTE&&(se=i.RGB8I),Z===i.SHORT&&(se=i.RGB16I),Z===i.INT&&(se=i.RGB32I)),T===i.RGBA_INTEGER&&(Z===i.UNSIGNED_BYTE&&(se=i.RGBA8UI),Z===i.UNSIGNED_SHORT&&(se=i.RGBA16UI),Z===i.UNSIGNED_INT&&(se=i.RGBA32UI),Z===i.BYTE&&(se=i.RGBA8I),Z===i.SHORT&&(se=i.RGBA16I),Z===i.INT&&(se=i.RGBA32I)),T===i.RGB&&(Z===i.UNSIGNED_SHORT&&xe&&(se=xe.RGB16_EXT),Z===i.SHORT&&xe&&(se=xe.RGB16_SNORM_EXT),Z===i.UNSIGNED_INT_5_9_9_9_REV&&(se=i.RGB9_E5),Z===i.UNSIGNED_INT_10F_11F_11F_REV&&(se=i.R11F_G11F_B10F)),T===i.RGBA){const re=ge?pa:ht.getTransfer(oe);Z===i.FLOAT&&(se=i.RGBA32F),Z===i.HALF_FLOAT&&(se=i.RGBA16F),Z===i.UNSIGNED_BYTE&&(se=re===xt?i.SRGB8_ALPHA8:i.RGBA8),Z===i.UNSIGNED_SHORT&&xe&&(se=xe.RGBA16_EXT),Z===i.SHORT&&xe&&(se=xe.RGBA16_SNORM_EXT),Z===i.UNSIGNED_SHORT_4_4_4_4&&(se=i.RGBA4),Z===i.UNSIGNED_SHORT_5_5_5_1&&(se=i.RGB5_A1)}return(se===i.R16F||se===i.R32F||se===i.RG16F||se===i.RG32F||se===i.RGBA16F||se===i.RGBA32F)&&e.get("EXT_color_buffer_float"),se}function v(C,T){let Z;return C?T===null||T===ei||T===Es?Z=i.DEPTH24_STENCIL8:T===Wn?Z=i.DEPTH32F_STENCIL8:T===rr&&(Z=i.DEPTH24_STENCIL8,Ye("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===ei||T===Es?Z=i.DEPTH_COMPONENT24:T===Wn?Z=i.DEPTH_COMPONENT32F:T===rr&&(Z=i.DEPTH_COMPONENT16),Z}function E(C,T){return S(C)===!0||C.isFramebufferTexture&&C.minFilter!==$t&&C.minFilter!==nn?Math.log2(Math.max(T.width,T.height))+1:C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?T.mipmaps.length:1}function L(C){const T=new WeakRef(C);n.get(C).__ref=T,p.add(T),_.register(C,T,T)}function R(C){const T=n.get(C).__ref;T!==void 0&&(p.delete(T),_.unregister(T))}function N(C){W(C.target)}function O(C){D(C.target)}function W(C){C.removeEventListener("dispose",N),R(C),z(C),C.isVideoTexture&&u.delete(C),C.isHTMLTexture&&h.delete(C)}function D(C){C.removeEventListener("dispose",O),R(C),$(C)}function I(){for(const C of p){const T=C.deref();T!==void 0&&(T.isRenderTarget===!0?D(T):W(T))}p.clear(),h.clear()}function z(C){const T=n.get(C);if(T.__webglInit===void 0)return;const Z=C.source,pe=g.get(Z);if(pe){const oe=pe[T.__cacheKey];oe.usedTimes--,oe.usedTimes===0&&w(C),Object.keys(pe).length===0&&g.delete(Z)}n.remove(C)}function w(C){const T=n.get(C);i.deleteTexture(T.__webglTexture);const Z=C.source,pe=g.get(Z);delete pe[T.__cacheKey],a.memory.textures--}function $(C){const T=n.get(C);T.__depthDisposeCallback&&T.__depthDisposeCallback();const Z=C.depthTexture;if(Z&&Z.renderTarget===C&&W(Z),C.isWebGLCubeRenderTarget)for(let oe=0;oe<6;oe++){if(Array.isArray(T.__webglFramebuffer[oe]))for(let ge=0;ge<T.__webglFramebuffer[oe].length;ge++)i.deleteFramebuffer(T.__webglFramebuffer[oe][ge]);else i.deleteFramebuffer(T.__webglFramebuffer[oe]);T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer[oe])}else{if(Array.isArray(T.__webglFramebuffer))for(let oe=0;oe<T.__webglFramebuffer.length;oe++)i.deleteFramebuffer(T.__webglFramebuffer[oe]);else i.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&i.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let oe=0;oe<T.__webglColorRenderbuffer.length;oe++)T.__webglColorRenderbuffer[oe]&&i.deleteRenderbuffer(T.__webglColorRenderbuffer[oe]);T.__webglDepthRenderbuffer&&i.deleteRenderbuffer(T.__webglDepthRenderbuffer)}const pe=C.textures;for(let oe=0,ge=pe.length;oe<ge;oe++){const xe=n.get(pe[oe]);xe.__webglTexture&&(i.deleteTexture(xe.__webglTexture),a.memory.textures--),n.remove(pe[oe])}n.remove(C)}let X=0;function ee(){X=0}function V(){return X}function le(C){X=C}function ve(){const C=X;return C>=s.maxTextures&&Ye("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+s.maxTextures),X+=1,C}function Y(C){const T=[];return T.push(C.wrapS),T.push(C.wrapT),T.push(C.wrapR||0),T.push(C.magFilter),T.push(C.minFilter),T.push(C.anisotropy),T.push(C.internalFormat),T.push(C.format),T.push(C.type),T.push(C.generateMipmaps),T.push(C.mipmapsAutoUpdate),T.push(C.premultiplyAlpha),T.push(C.flipY),T.push(C.unpackAlignment),T.push(C.colorSpace),T.join()}function q(C,T){const Z=n.get(C);if(C.isVideoTexture&&At(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&Z.__version!==C.version){const pe=C.image;if(pe===null)Ye("WebGLRenderer: Texture marked for update but no image data found.");else if(pe.complete===!1)Ye("WebGLRenderer: Texture marked for update but image is incomplete");else{_e(Z,C,T);return}}else C.isExternalTexture&&(Z.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,Z.__webglTexture,i.TEXTURE0+T)}function ie(C,T){const Z=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&Z.__version!==C.version){_e(Z,C,T);return}else C.isExternalTexture&&(Z.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,Z.__webglTexture,i.TEXTURE0+T)}function fe(C,T){const Z=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&Z.__version!==C.version){_e(Z,C,T);return}t.bindTexture(i.TEXTURE_3D,Z.__webglTexture,i.TEXTURE0+T)}function ce(C,T){const Z=n.get(C);if(C.version>0&&Z.__version!==C.version){Ce(Z,C,T);return}t.bindTexture(i.TEXTURE_CUBE_MAP,Z.__webglTexture,i.TEXTURE0+T)}const be={[ua]:i.REPEAT,[ui]:i.CLAMP_TO_EDGE,[xo]:i.MIRRORED_REPEAT},Re={[$t]:i.NEAREST,[ff]:i.NEAREST_MIPMAP_NEAREST,[Tr]:i.NEAREST_MIPMAP_LINEAR,[nn]:i.LINEAR,[Da]:i.LINEAR_MIPMAP_NEAREST,[bi]:i.LINEAR_MIPMAP_LINEAR},ue={[gf]:i.NEVER,[Ru]:i.ALWAYS,[vf]:i.LESS,[Tu]:i.LEQUAL,[xf]:i.EQUAL,[Au]:i.GEQUAL,[_f]:i.GREATER,[Mf]:i.NOTEQUAL};function De(C,T){if(T.type===Wn&&e.has("OES_texture_float_linear")===!1&&(T.magFilter===nn||T.magFilter===Da||T.magFilter===Tr||T.magFilter===bi||T.minFilter===nn||T.minFilter===Da||T.minFilter===Tr||T.minFilter===bi)&&Ye("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(C,i.TEXTURE_WRAP_S,be[T.wrapS]),i.texParameteri(C,i.TEXTURE_WRAP_T,be[T.wrapT]),(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)&&i.texParameteri(C,i.TEXTURE_WRAP_R,be[T.wrapR]),i.texParameteri(C,i.TEXTURE_MAG_FILTER,Re[T.magFilter]),i.texParameteri(C,i.TEXTURE_MIN_FILTER,Re[T.minFilter]),T.compareFunction&&(i.texParameteri(C,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(C,i.TEXTURE_COMPARE_FUNC,ue[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===$t||T.minFilter!==Tr&&T.minFilter!==bi||T.type===Wn&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){const Z=e.get("EXT_texture_filter_anisotropic");i.texParameterf(C,Z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function qe(C,T){let Z=!1;C.__webglInit===void 0&&(C.__webglInit=!0,T.addEventListener("dispose",N),L(T));const pe=T.source;let oe=g.get(pe);oe===void 0&&(oe={},g.set(pe,oe));const ge=Y(T);if(ge!==C.__cacheKey){oe[ge]===void 0&&(oe[ge]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,Z=!0),oe[ge].usedTimes++;const xe=oe[C.__cacheKey];xe!==void 0&&(oe[C.__cacheKey].usedTimes--,xe.usedTimes===0&&w(T)),C.__cacheKey=ge,C.__webglTexture=oe[ge].texture}return Z}function ae(C,T,Z){return Math.floor(Math.floor(C/Z)/T)}function me(C,T,Z,pe){const ge=C.updateRanges;if(ge.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,T.width,T.height,Z,pe,T.data);else{ge.sort((F,P)=>F.start-P.start);let xe=0;for(let F=1;F<ge.length;F++){const P=ge[xe],G=ge[F],U=P.start+P.count,J=ae(G.start,T.width,4),j=ae(P.start,T.width,4);G.start<=U+1&&J===j&&ae(G.start+G.count-1,T.width,4)===J?P.count=Math.max(P.count,G.start+G.count-P.start):(++xe,ge[xe]=G)}ge.length=xe+1;const se=t.getParameter(i.UNPACK_ROW_LENGTH),re=t.getParameter(i.UNPACK_SKIP_PIXELS),Se=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,T.width);for(let F=0,P=ge.length;F<P;F++){const G=ge[F],U=Math.floor(G.start/4),J=Math.ceil(G.count/4),j=U%T.width,de=Math.floor(U/T.width),Pe=J,ne=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,j),t.pixelStorei(i.UNPACK_SKIP_ROWS,de),t.texSubImage2D(i.TEXTURE_2D,0,j,de,Pe,ne,Z,pe,T.data)}C.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,se),t.pixelStorei(i.UNPACK_SKIP_PIXELS,re),t.pixelStorei(i.UNPACK_SKIP_ROWS,Se)}}function _e(C,T,Z){let pe=i.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(pe=i.TEXTURE_2D_ARRAY),T.isData3DTexture&&(pe=i.TEXTURE_3D);const oe=qe(C,T),ge=T.source;t.bindTexture(pe,C.__webglTexture,i.TEXTURE0+Z);const xe=n.get(ge);if(ge.version!==xe.__version||oe===!0){if(t.activeTexture(i.TEXTURE0+Z),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){const ne=ht.getPrimaries(ht.workingColorSpace),we=T.colorSpace===yi?null:ht.getPrimaries(T.colorSpace),ke=T.colorSpace===yi||ne===we?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ke)}t.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment);let re=x(T.image,!1,s.maxTextureSize);re=Ge(T,re);const Se=r.convert(T.format,T.colorSpace),F=r.convert(T.type);let P=y(T.internalFormat,Se,F,T.normalized,T.colorSpace,T.isVideoTexture);De(pe,T);let G;const U=T.mipmaps,J=T.isVideoTexture!==!0,j=xe.__version===void 0||oe===!0,de=ge.dataReady,Pe=E(T,re);if(T.isDepthTexture)P=v(T.format===Ei,T.type),j&&(J?t.texStorage2D(i.TEXTURE_2D,1,P,re.width,re.height):t.texImage2D(i.TEXTURE_2D,0,P,re.width,re.height,0,Se,F,null));else if(T.isDataTexture)if(U.length>0){J&&j&&t.texStorage2D(i.TEXTURE_2D,Pe,P,U[0].width,U[0].height);for(let ne=0,we=U.length;ne<we;ne++)G=U[ne],J?de&&t.texSubImage2D(i.TEXTURE_2D,ne,0,0,G.width,G.height,Se,F,G.data):t.texImage2D(i.TEXTURE_2D,ne,P,G.width,G.height,0,Se,F,G.data);T.generateMipmaps=!1}else J?(j&&t.texStorage2D(i.TEXTURE_2D,Pe,P,re.width,re.height),de&&me(T,re,Se,F)):t.texImage2D(i.TEXTURE_2D,0,P,re.width,re.height,0,Se,F,re.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){J&&j&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Pe,P,U[0].width,U[0].height,re.depth);for(let ne=0,we=U.length;ne<we;ne++)if(G=U[ne],T.format!==An)if(Se!==null)if(J){if(de)if(T.layerUpdates.size>0){const ke=Pc(G.width,G.height,T.format,T.type);for(const Me of T.layerUpdates){const it=G.data.subarray(Me*ke/G.data.BYTES_PER_ELEMENT,(Me+1)*ke/G.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ne,0,0,Me,G.width,G.height,1,Se,it)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ne,0,0,0,G.width,G.height,re.depth,Se,G.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ne,P,G.width,G.height,re.depth,0,G.data,0,0);else Ye("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else J?de&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ne,0,0,0,G.width,G.height,re.depth,Se,F,G.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ne,P,G.width,G.height,re.depth,0,Se,F,G.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{J&&j&&t.texStorage2D(i.TEXTURE_2D,Pe,P,U[0].width,U[0].height);for(let ne=0,we=U.length;ne<we;ne++)G=U[ne],T.format!==An?Se!==null?J?de&&t.compressedTexSubImage2D(i.TEXTURE_2D,ne,0,0,G.width,G.height,Se,G.data):t.compressedTexImage2D(i.TEXTURE_2D,ne,P,G.width,G.height,0,G.data):Ye("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):J?de&&t.texSubImage2D(i.TEXTURE_2D,ne,0,0,G.width,G.height,Se,F,G.data):t.texImage2D(i.TEXTURE_2D,ne,P,G.width,G.height,0,Se,F,G.data)}else if(T.isDataArrayTexture)if(J){if(j&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Pe,P,re.width,re.height,re.depth),de)if(T.layerUpdates.size>0){const ne=Pc(re.width,re.height,T.format,T.type);for(const we of T.layerUpdates){const ke=re.data.subarray(we*ne/re.data.BYTES_PER_ELEMENT,(we+1)*ne/re.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,we,re.width,re.height,1,Se,F,ke)}T.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,re.width,re.height,re.depth,Se,F,re.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,P,re.width,re.height,re.depth,0,Se,F,re.data);else if(T.isData3DTexture)J?(j&&t.texStorage3D(i.TEXTURE_3D,Pe,P,re.width,re.height,re.depth),de&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,re.width,re.height,re.depth,Se,F,re.data)):t.texImage3D(i.TEXTURE_3D,0,P,re.width,re.height,re.depth,0,Se,F,re.data);else if(T.isFramebufferTexture){if(j)if(J)t.texStorage2D(i.TEXTURE_2D,Pe,P,re.width,re.height);else{let ne=re.width,we=re.height;for(let ke=0;ke<Pe;ke++)t.texImage2D(i.TEXTURE_2D,ke,P,ne,we,0,Se,F,null),ne>>=1,we>>=1}}else if(T.isHTMLTexture){if("texElementImage2D"in i){const ne=i.canvas;if(ne.hasAttribute("layoutsubtree")||ne.setAttribute("layoutsubtree","true"),re.parentNode!==ne){ne.appendChild(re),h.add(T),ne.onpaint=we=>{const ke=we.changedElements;for(const Me of h)ke.includes(Me.image)&&(Me.needsUpdate=!0)},ne.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,re);else{const ke=i.RGBA,Me=i.RGBA,it=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,ke,Me,it,re)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(U.length>0){if(J&&j){const ne=Xe(U[0]);t.texStorage2D(i.TEXTURE_2D,Pe,P,ne.width,ne.height)}for(let ne=0,we=U.length;ne<we;ne++)G=U[ne],J?de&&t.texSubImage2D(i.TEXTURE_2D,ne,0,0,Se,F,G):t.texImage2D(i.TEXTURE_2D,ne,P,Se,F,G);T.generateMipmaps=!1}else if(J){if(j){const ne=Xe(re);t.texStorage2D(i.TEXTURE_2D,Pe,P,ne.width,ne.height)}de&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Se,F,re)}else t.texImage2D(i.TEXTURE_2D,0,P,Se,F,re);S(T)&&T.mipmapsAutoUpdate===!0&&M(pe),xe.__version=ge.version,T.onUpdate&&T.onUpdate(T)}C.__version=T.version}function Ce(C,T,Z){if(T.image.length!==6)return;const pe=qe(C,T),oe=T.source;t.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture,i.TEXTURE0+Z);const ge=n.get(oe);if(oe.version!==ge.__version||pe===!0){t.activeTexture(i.TEXTURE0+Z);const xe=ht.getPrimaries(ht.workingColorSpace),se=T.colorSpace===yi?null:ht.getPrimaries(T.colorSpace),re=T.colorSpace===yi||xe===se?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,re);const Se=T.isCompressedTexture||T.image[0].isCompressedTexture,F=T.image[0]&&T.image[0].isDataTexture,P=[];for(let Me=0;Me<6;Me++)!Se&&!F?P[Me]=x(T.image[Me],!0,s.maxCubemapSize):P[Me]=F?T.image[Me].image:T.image[Me],P[Me]=Ge(T,P[Me]);const G=P[0],U=r.convert(T.format,T.colorSpace),J=r.convert(T.type);let j=y(T.internalFormat,U,J,T.normalized,T.colorSpace);const de=T.isVideoTexture!==!0,Pe=ge.__version===void 0||pe===!0,ne=oe.dataReady;let we=E(T,G);De(i.TEXTURE_CUBE_MAP,T);let ke;if(T.isDepthTexture){if(j=v(T.format===Ei,T.type),Pe)if(de)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,j,G.width,G.height);else for(let Me=0;Me<6;Me++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,j,G.width,G.height,0,U,J,null)}else if(Se){de&&Pe&&t.texStorage2D(i.TEXTURE_CUBE_MAP,we,j,G.width,G.height);for(let Me=0;Me<6;Me++){ke=P[Me].mipmaps;for(let it=0;it<ke.length;it++){const Ct=ke[it];T.format!==An?U!==null?de?ne&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Me,it,0,0,Ct.width,Ct.height,U,Ct.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Me,it,j,Ct.width,Ct.height,0,Ct.data):Ye("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):de?ne&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Me,it,0,0,Ct.width,Ct.height,U,J,Ct.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Me,it,j,Ct.width,Ct.height,0,U,J,Ct.data)}}}else{if(ke=T.mipmaps,de&&Pe){ke.length>0&&we++;const Me=Xe(P[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,we,j,Me.width,Me.height)}for(let Me=0;Me<6;Me++)if(F){de?ne&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,0,0,P[Me].width,P[Me].height,U,J,P[Me].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,j,P[Me].width,P[Me].height,0,U,J,P[Me].data);for(let it=0;it<ke.length;it++){const ln=ke[it].image[Me].image;de?ne&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Me,it+1,0,0,ln.width,ln.height,U,J,ln.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Me,it+1,j,ln.width,ln.height,0,U,J,ln.data)}}else{de?ne&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,0,0,U,J,P[Me]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,j,U,J,P[Me]);for(let it=0;it<ke.length;it++){const Ct=ke[it];de?ne&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Me,it+1,0,0,U,J,Ct.image[Me]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Me,it+1,j,U,J,Ct.image[Me])}}}S(T)&&T.mipmapsAutoUpdate===!0&&M(i.TEXTURE_CUBE_MAP),ge.__version=oe.version,T.onUpdate&&T.onUpdate(T)}C.__version=T.version}function Ee(C,T,Z,pe,oe,ge){const xe=r.convert(Z.format,Z.colorSpace),se=r.convert(Z.type),re=y(Z.internalFormat,xe,se,Z.normalized,Z.colorSpace),Se=n.get(T),F=n.get(Z);if(F.__renderTarget=T,!Se.__hasExternalTextures){const P=Math.max(1,T.width>>ge),G=Math.max(1,T.height>>ge);oe===i.TEXTURE_3D||oe===i.TEXTURE_2D_ARRAY?t.texImage3D(oe,ge,re,P,G,T.depth,0,xe,se,null):t.texImage2D(oe,ge,re,P,G,0,xe,se,null)}t.bindFramebuffer(i.FRAMEBUFFER,C),ye(T)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,pe,oe,F.__webglTexture,0,gt(T)):(oe===i.TEXTURE_2D||oe>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&oe<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,pe,oe,F.__webglTexture,ge),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ke(C,T,Z){if(i.bindRenderbuffer(i.RENDERBUFFER,C),T.depthBuffer){const pe=T.depthTexture,oe=pe&&pe.isDepthTexture?pe.type:null,ge=v(T.stencilBuffer,oe),xe=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;ye(T)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,gt(T),ge,T.width,T.height):Z?i.renderbufferStorageMultisample(i.RENDERBUFFER,gt(T),ge,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,ge,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,xe,i.RENDERBUFFER,C)}else{const pe=T.textures;for(let oe=0;oe<pe.length;oe++){const ge=pe[oe],xe=r.convert(ge.format,ge.colorSpace),se=r.convert(ge.type),re=y(ge.internalFormat,xe,se,ge.normalized,ge.colorSpace);ye(T)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,gt(T),re,T.width,T.height):Z?i.renderbufferStorageMultisample(i.RENDERBUFFER,gt(T),re,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,re,T.width,T.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Oe(C,T,Z){const pe=T.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,C),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const oe=n.get(T.depthTexture);oe.__renderTarget=T;const ge=pe?T.depthTexture.image[0]:T.depthTexture.image;(!oe.__webglTexture||ge.width!==T.width||ge.height!==T.height)&&(ge.width=T.width,ge.height=T.height,T.depthTexture.needsUpdate=!0),pe?ce(T.depthTexture,0):q(T.depthTexture,0);const xe=oe.__webglTexture,se=gt(T),re=pe?i.TEXTURE_CUBE_MAP_POSITIVE_X+Z:i.TEXTURE_2D,Se=T.depthTexture.format===Ei?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(T.depthTexture.format===wi)ye(T)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Se,re,xe,0,se):i.framebufferTexture2D(i.FRAMEBUFFER,Se,re,xe,0);else if(T.depthTexture.format===Ei)ye(T)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Se,re,xe,0,se):i.framebufferTexture2D(i.FRAMEBUFFER,Se,re,xe,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function et(C){const T=n.get(C),Z=C.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==C.depthTexture){const pe=C.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),pe){const oe=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,pe.removeEventListener("dispose",oe)};pe.addEventListener("dispose",oe),T.__depthDisposeCallback=oe}T.__boundDepthTexture=pe}if(C.depthTexture&&!T.__autoAllocateDepthBuffer)if(Z)for(let pe=0;pe<6;pe++)Oe(T.__webglFramebuffer[pe],C,pe);else C.texture.mipmaps.length>0?Oe(T.__webglFramebuffer[0],C,0):Oe(T.__webglFramebuffer,C,0);else if(Z){T.__webglDepthbuffer=[];for(let pe=0;pe<6;pe++)if(t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[pe]),T.__webglDepthbuffer[pe]===void 0)T.__webglDepthbuffer[pe]=i.createRenderbuffer(),Ke(T.__webglDepthbuffer[pe],C,!1);else{const oe=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ge=T.__webglDepthbuffer[pe];i.bindRenderbuffer(i.RENDERBUFFER,ge),i.framebufferRenderbuffer(i.FRAMEBUFFER,oe,i.RENDERBUFFER,ge)}}else if(C.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=i.createRenderbuffer(),Ke(T.__webglDepthbuffer,C,!1);else{const oe=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ge=T.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ge),i.framebufferRenderbuffer(i.FRAMEBUFFER,oe,i.RENDERBUFFER,ge)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function rt(C,T,Z){const pe=n.get(C);T!==void 0&&Ee(pe.__webglFramebuffer,C,C.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),Z!==void 0&&et(C)}function lt(C){const T=C.texture,Z=n.get(C),pe=n.get(T);C.addEventListener("dispose",O),L(C);const oe=C.textures,ge=C.isWebGLCubeRenderTarget===!0,xe=oe.length>1;if(xe||(pe.__webglTexture===void 0&&(pe.__webglTexture=i.createTexture()),pe.__version=T.version,a.memory.textures++),ge){Z.__webglFramebuffer=[];for(let se=0;se<6;se++)if(T.mipmaps.length>0){Z.__webglFramebuffer[se]=[];for(let re=0;re<T.mipmaps.length;re++)Z.__webglFramebuffer[se][re]=i.createFramebuffer()}else Z.__webglFramebuffer[se]=i.createFramebuffer()}else{if(T.mipmaps.length>0){Z.__webglFramebuffer=[];for(let se=0;se<T.mipmaps.length;se++)Z.__webglFramebuffer[se]=i.createFramebuffer()}else Z.__webglFramebuffer=i.createFramebuffer();if(xe)for(let se=0,re=oe.length;se<re;se++){const Se=n.get(oe[se]);Se.__webglTexture===void 0&&(Se.__webglTexture=i.createTexture(),a.memory.textures++)}if(C.samples>0&&ye(C)===!1){Z.__webglMultisampledFramebuffer=i.createFramebuffer(),Z.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,Z.__webglMultisampledFramebuffer);for(let se=0;se<oe.length;se++){const re=oe[se];Z.__webglColorRenderbuffer[se]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,Z.__webglColorRenderbuffer[se]);const Se=r.convert(re.format,re.colorSpace),F=r.convert(re.type),P=y(re.internalFormat,Se,F,re.normalized,re.colorSpace,C.isXRRenderTarget===!0),G=gt(C);i.renderbufferStorageMultisample(i.RENDERBUFFER,G,P,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+se,i.RENDERBUFFER,Z.__webglColorRenderbuffer[se])}i.bindRenderbuffer(i.RENDERBUFFER,null),C.depthBuffer&&(Z.__webglDepthRenderbuffer=i.createRenderbuffer(),Ke(Z.__webglDepthRenderbuffer,C,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ge){t.bindTexture(i.TEXTURE_CUBE_MAP,pe.__webglTexture),De(i.TEXTURE_CUBE_MAP,T);for(let se=0;se<6;se++)if(T.mipmaps.length>0)for(let re=0;re<T.mipmaps.length;re++)Ee(Z.__webglFramebuffer[se][re],C,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+se,re);else Ee(Z.__webglFramebuffer[se],C,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+se,0);S(T)?M(i.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),t.unbindTexture()}else if(xe){for(let se=0,re=oe.length;se<re;se++){const Se=oe[se],F=n.get(Se);let P=i.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(P=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(P,F.__webglTexture),De(P,Se),Ee(Z.__webglFramebuffer,C,Se,i.COLOR_ATTACHMENT0+se,P,0),S(Se)&&M(P)}t.unbindTexture()}else{let se=i.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(se=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(se,pe.__webglTexture),De(se,T),T.mipmaps.length>0)for(let re=0;re<T.mipmaps.length;re++)Ee(Z.__webglFramebuffer[re],C,T,i.COLOR_ATTACHMENT0,se,re);else Ee(Z.__webglFramebuffer,C,T,i.COLOR_ATTACHMENT0,se,0);S(T)?M(se):T.mipmaps.length>0&&i.texParameteri(se,i.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),t.unbindTexture()}C.depthBuffer&&et(C)}function B(C){const T=C.textures;for(let Z=0,pe=T.length;Z<pe;Z++){const oe=T[Z];if(S(oe)&&oe.mipmapsAutoUpdate===!0){const ge=b(C),xe=n.get(oe).__webglTexture;t.bindTexture(ge,xe),M(ge),t.unbindTexture()}}}const yt=[];function Je(C){if(C.samples>0){if(ye(C)===!1){const T=C.textures,Z=C.width,pe=C.height;let oe=i.COLOR_BUFFER_BIT;const ge=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,xe=n.get(C),se=T.length>1;if(se)for(let Se=0;Se<T.length;Se++)t.bindFramebuffer(i.FRAMEBUFFER,xe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Se,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,xe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Se,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,xe.__webglMultisampledFramebuffer),C.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,xe.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,xe.__webglFramebuffer);for(let Se=0;Se<T.length;Se++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(oe|=i.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(oe|=i.STENCIL_BUFFER_BIT)),se){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,xe.__webglColorRenderbuffer[Se]);const F=n.get(T[Se]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,F,0)}i.blitFramebuffer(0,0,Z,pe,0,0,Z,pe,oe,i.NEAREST),l===!0&&(yt.length=0,yt.push(i.COLOR_ATTACHMENT0+Se),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&yt.push(ge),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,yt))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),se)for(let Se=0;Se<T.length;Se++){t.bindFramebuffer(i.FRAMEBUFFER,xe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Se,i.RENDERBUFFER,xe.__webglColorRenderbuffer[Se]);const F=n.get(T[Se]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,xe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Se,i.TEXTURE_2D,F,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,xe.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&l){const T=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[T])}}}function gt(C){return Math.min(s.maxSamples,C.samples)}function ye(C){const T=n.get(C);return C.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function At(C){const T=a.render.frame;u.get(C)!==T&&(u.set(C,T),C.update())}function Ge(C,T){const Z=C.colorSpace,pe=C.format,oe=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||Z!==da&&Z!==yi&&(ht.getTransfer(Z)===xt?(pe!==An||oe!==wn)&&Ye("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):pt("WebGLTextures: Unsupported texture color space:",Z)),T}function Xe(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=ve,this.resetTextureUnits=ee,this.getTextureUnits=V,this.setTextureUnits=le,this.setTexture2D=q,this.setTexture2DArray=ie,this.setTexture3D=fe,this.setTextureCube=ce,this.rebindTextures=rt,this.setupRenderTarget=lt,this.updateRenderTargetMipmap=B,this.updateMultisampleRenderTarget=Je,this.setupDepthRenderbuffer=et,this.setupFrameBufferTexture=Ee,this.useMultisampledRTT=ye,this.dispose=I}function Gv(i,e){function t(n,s=yi){let r;const a=ht.getTransfer(s);if(n===wn)return i.UNSIGNED_BYTE;if(n===dl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===pl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===yu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===bu)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Mu)return i.BYTE;if(n===Su)return i.SHORT;if(n===rr)return i.UNSIGNED_SHORT;if(n===fl)return i.INT;if(n===ei)return i.UNSIGNED_INT;if(n===Wn)return i.FLOAT;if(n===Wt)return i.HALF_FLOAT;if(n===Eu)return i.ALPHA;if(n===wu)return i.RGB;if(n===An)return i.RGBA;if(n===wi)return i.DEPTH_COMPONENT;if(n===Ei)return i.DEPTH_STENCIL;if(n===ml)return i.RED;if(n===gl)return i.RED_INTEGER;if(n===Yi)return i.RG;if(n===vl)return i.RG_INTEGER;if(n===xl)return i.RGBA_INTEGER;if(n===ta||n===na||n===ia||n===sa)if(a===xt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ta)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===na)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ia)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===sa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ta)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===na)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ia)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===sa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===_o||n===Mo||n===So||n===yo)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===_o)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Mo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===So)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===yo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===bo||n===Eo||n===wo||n===To||n===Ao||n===ha||n===Ro)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===bo||n===Eo)return a===xt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===wo)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===To)return r.COMPRESSED_R11_EAC;if(n===Ao)return r.COMPRESSED_SIGNED_R11_EAC;if(n===ha)return r.COMPRESSED_RG11_EAC;if(n===Ro)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Co||n===Po||n===Lo||n===Do||n===No||n===Io||n===Uo||n===Fo||n===Oo||n===zo||n===Bo||n===Ho||n===Go||n===ko)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Co)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Po)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Lo)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Do)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===No)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Io)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Uo)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Fo)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Oo)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===zo)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Bo)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ho)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Go)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===ko)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Vo||n===Wo||n===Xo)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Vo)return a===xt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Wo)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Xo)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===qo||n===Yo||n===fa||n===Zo)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===qo)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Yo)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===fa)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Zo)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Es?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}const kv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Vv=`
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

}`;class Wv{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const n=new Gu(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new Vt({vertexShader:kv,fragmentShader:Vv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ft(new qn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Xv extends Ki{constructor(e,t){super();const n=this;let s=null,r=1,a=null,o="local-floor",l=1,c=null,u=null,h=null,f=null,g=null,p=null;const _=typeof XRWebGLBinding<"u",d=new Wv,m={},x=t.getContextAttributes();let S=null,M=null;const b=[],y=[],v=new he;let E=null,L=null;const R=new Dn;R.viewport=new Rt;const N=new Dn;N.viewport=new Rt;const O=[R,N],W=new ep;let D=null,I=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let q=b[Y];return q===void 0&&(q=new Ba,b[Y]=q),q.getTargetRaySpace()},this.getControllerGrip=function(Y){let q=b[Y];return q===void 0&&(q=new Ba,b[Y]=q),q.getGripSpace()},this.getHand=function(Y){let q=b[Y];return q===void 0&&(q=new Ba,b[Y]=q),q.getHandSpace()};function z(Y){const q=y.indexOf(Y.inputSource);if(q===-1)return;const ie=b[q];ie!==void 0&&(ie.update(Y.inputSource,Y.frame,c||a),ie.dispatchEvent({type:Y.type,data:Y.inputSource}))}function w(){s.removeEventListener("select",z),s.removeEventListener("selectstart",z),s.removeEventListener("selectend",z),s.removeEventListener("squeeze",z),s.removeEventListener("squeezestart",z),s.removeEventListener("squeezeend",z),s.removeEventListener("end",w),s.removeEventListener("inputsourceschange",$);for(let Y=0;Y<b.length;Y++){const q=y[Y];q!==null&&(y[Y]=null,b[Y].disconnect(q))}D=null,I=null,d.reset();for(const Y in m)delete m[Y];if(e.setRenderTarget(S),g=null,f=null,h=null,s=null,M=null,ve.stop(),n.isPresenting=!1,e.setPixelRatio(E),e.setSize(v.width,v.height,!1),L!==null){const Y=L.camera;Y.fov=L.fov,Y.zoom=L.zoom,Y.updateProjectionMatrix(),L=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){r=Y,n.isPresenting===!0&&Ye("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){o=Y,n.isPresenting===!0&&Ye("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Y){c=Y},this.getBaseLayer=function(){return f!==null?f:g},this.getBinding=function(){return h===null&&_&&(h=new XRWebGLBinding(s,t)),h},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(Y){if(s=Y,s!==null){if(S=e.getRenderTarget(),s.addEventListener("select",z),s.addEventListener("selectstart",z),s.addEventListener("selectend",z),s.addEventListener("squeeze",z),s.addEventListener("squeezestart",z),s.addEventListener("squeezeend",z),s.addEventListener("end",w),s.addEventListener("inputsourceschange",$),x.xrCompatible!==!0&&await t.makeXRCompatible(),E=e.getPixelRatio(),e.getSize(v),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let ie=null,fe=null,ce=null;x.depth&&(ce=x.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ie=x.stencil?Ei:wi,fe=x.stencil?Es:ei);const be={colorFormat:t.RGBA8,depthFormat:ce,scaleFactor:r};h=this.getBinding(),f=h.createProjectionLayer(be),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),M=new on(f.textureWidth,f.textureHeight,{format:An,type:wn,depthTexture:new ws(f.textureWidth,f.textureHeight,fe,void 0,void 0,void 0,void 0,void 0,void 0,ie),stencilBuffer:x.stencil,colorSpace:e.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{const ie={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};g=new XRWebGLLayer(s,t,ie),s.updateRenderState({baseLayer:g}),e.setPixelRatio(1),e.setSize(g.framebufferWidth,g.framebufferHeight,!1),M=new on(g.framebufferWidth,g.framebufferHeight,{format:An,type:wn,colorSpace:e.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:g.ignoreDepthValues===!1,resolveStencilBuffer:g.ignoreDepthValues===!1,storeMultisampledDepthBuffer:g.ignoreDepthValues===!1,storeMultisampledStencilBuffer:g.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),ve.setContext(s),ve.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return d.getDepthTexture()};function $(Y){for(let q=0;q<Y.removed.length;q++){const ie=Y.removed[q],fe=y.indexOf(ie);fe>=0&&(y[fe]=null,b[fe].disconnect(ie))}for(let q=0;q<Y.added.length;q++){const ie=Y.added[q];let fe=y.indexOf(ie);if(fe===-1){for(let be=0;be<b.length;be++)if(be>=y.length){y.push(ie),fe=be;break}else if(y[be]===null){y[be]=ie,fe=be;break}if(fe===-1)break}const ce=b[fe];ce&&ce.connect(ie)}}function X(Y,q){q===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(q.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(s===null)return;let q=Y.near,ie=Y.far;d.texture!==null&&(d.depthNear>0&&(q=d.depthNear),d.depthFar>0&&(ie=d.depthFar)),W.near=N.near=R.near=q,W.far=N.far=R.far=ie,(D!==W.near||I!==W.far)&&(s.updateRenderState({depthNear:W.near,depthFar:W.far}),D=W.near,I=W.far),W.layers.mask=Y.layers.mask|6,R.layers.mask=W.layers.mask&-5,N.layers.mask=W.layers.mask&-3;const fe=Y.parent,ce=W.cameras;X(W,fe);for(let be=0;be<ce.length;be++)X(ce[be],fe);W.projectionMatrix.copy(R.projectionMatrix),W.projectionMatrixInverse.copy(R.projectionMatrixInverse),L===null&&Y.isPerspectiveCamera&&(L={camera:Y,fov:Y.fov,zoom:Y.zoom}),ee(Y,W,fe)};function ee(Y,q,ie){ie===null?Y.matrix.copy(q.matrixWorld):(Y.matrix.copy(ie.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(q.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(q.projectionMatrix),Y.projectionMatrixInverse.copy(q.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=or*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return W},this.getFoveation=function(){if(!(f===null&&g===null))return l},this.setFoveation=function(Y){l=Y,f!==null&&(f.fixedFoveation=Y),g!==null&&g.fixedFoveation!==void 0&&(g.fixedFoveation=Y)},this.hasDepthSensing=function(){return d.texture!==null},this.getDepthSensingMesh=function(){return d.getMesh(W)},this.getCameraTexture=function(Y){return m[Y]};let V=null;function le(Y,q){if(u=q.getViewerPose(c||a),p=q,u!==null){const ie=u.views;g!==null&&(e.setRenderTargetFramebuffer(M,g.framebuffer),e.setRenderTarget(M));let fe=!1;ie.length!==W.cameras.length&&(W.cameras.length=0,fe=!0);for(let ue=0;ue<ie.length;ue++){const De=ie[ue];let qe=null;if(g!==null)qe=g.getViewport(De);else{const me=h.getViewSubImage(f,De);qe=me.viewport,ue===0&&(e.setRenderTargetTextures(M,me.colorTexture,me.depthStencilTexture),e.setRenderTarget(M))}let ae=O[ue];ae===void 0&&(ae=new Dn,ae.layers.enable(ue),ae.viewport=new Rt,O[ue]=ae),ae.matrix.fromArray(De.transform.matrix),ae.matrix.decompose(ae.position,ae.quaternion,ae.scale),ae.projectionMatrix.fromArray(De.projectionMatrix),ae.projectionMatrixInverse.copy(ae.projectionMatrix).invert(),ae.viewport.set(qe.x,qe.y,qe.width,qe.height),ue===0&&(W.matrix.copy(ae.matrix),W.matrix.decompose(W.position,W.quaternion,W.scale)),fe===!0&&W.cameras.push(ae)}const ce=s.enabledFeatures;if(ce&&ce.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){h=n.getBinding();const ue=h.getDepthInformation(ie[0]);ue&&ue.isValid&&ue.texture&&d.init(ue,s.renderState)}if(ce&&ce.includes("camera-access")&&_){e.state.unbindTexture(),h=n.getBinding();for(let ue=0;ue<ie.length;ue++){const De=ie[ue].camera;if(De){let qe=m[De];qe||(qe=new Gu,m[De]=qe);const ae=h.getCameraImage(De);qe.sourceTexture=ae}}}}for(let ie=0;ie<b.length;ie++){const fe=y[ie],ce=b[ie];fe!==null&&ce!==void 0&&ce.update(fe,q,c||a)}V&&V(Y,q),q.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:q}),p=null}const ve=new nh;ve.setAnimationLoop(le),this.setAnimationLoop=function(Y){V=Y},this.dispose=function(){}}}const qv=new mt,fh=new Qe;fh.set(-1,0,0,0,1,0,0,0,1);function Yv(i,e){function t(d,m){d.matrixAutoUpdate===!0&&d.updateMatrix(),m.value.copy(d.matrix)}function n(d,m){m.color.getRGB(d.fogColor.value,Qu(i)),m.isFog?(d.fogNear.value=m.near,d.fogFar.value=m.far):m.isFogExp2&&(d.fogDensity.value=m.density)}function s(d,m,x,S,M){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(d,m):m.isMeshLambertMaterial?(r(d,m),m.envMap&&(d.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(d,m),h(d,m)):m.isMeshPhongMaterial?(r(d,m),u(d,m),m.envMap&&(d.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(d,m),f(d,m),m.isMeshPhysicalMaterial&&g(d,m,M)):m.isMeshMatcapMaterial?(r(d,m),p(d,m)):m.isMeshDepthMaterial?r(d,m):m.isMeshDistanceMaterial?(r(d,m),_(d,m)):m.isMeshNormalMaterial?r(d,m):m.isLineBasicMaterial?(a(d,m),m.isLineDashedMaterial&&o(d,m)):m.isPointsMaterial?l(d,m,x,S):m.isSpriteMaterial?c(d,m):m.isShadowMaterial?(d.color.value.copy(m.color),d.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(d,m){d.opacity.value=m.opacity,m.color&&d.diffuse.value.copy(m.color),m.emissive&&d.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(d.map.value=m.map,t(m.map,d.mapTransform)),m.alphaMap&&(d.alphaMap.value=m.alphaMap,t(m.alphaMap,d.alphaMapTransform)),m.bumpMap&&(d.bumpMap.value=m.bumpMap,t(m.bumpMap,d.bumpMapTransform),d.bumpScale.value=m.bumpScale,m.side===rn&&(d.bumpScale.value*=-1)),m.normalMap&&(d.normalMap.value=m.normalMap,t(m.normalMap,d.normalMapTransform),d.normalScale.value.copy(m.normalScale),m.side===rn&&d.normalScale.value.negate()),m.displacementMap&&(d.displacementMap.value=m.displacementMap,t(m.displacementMap,d.displacementMapTransform),d.displacementScale.value=m.displacementScale,d.displacementBias.value=m.displacementBias),m.emissiveMap&&(d.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,d.emissiveMapTransform)),m.specularMap&&(d.specularMap.value=m.specularMap,t(m.specularMap,d.specularMapTransform)),m.alphaTest>0&&(d.alphaTest.value=m.alphaTest);const x=e.get(m),S=x.envMap,M=x.envMapRotation;S&&(d.envMap.value=S,d.envMapRotation.value.setFromMatrix4(qv.makeRotationFromEuler(M)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&d.envMapRotation.value.premultiply(fh),d.reflectivity.value=m.reflectivity,d.ior.value=m.ior,d.refractionRatio.value=m.refractionRatio),m.lightMap&&(d.lightMap.value=m.lightMap,d.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,d.lightMapTransform)),m.aoMap&&(d.aoMap.value=m.aoMap,d.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,d.aoMapTransform))}function a(d,m){d.diffuse.value.copy(m.color),d.opacity.value=m.opacity,m.map&&(d.map.value=m.map,t(m.map,d.mapTransform))}function o(d,m){d.dashSize.value=m.dashSize,d.totalSize.value=m.dashSize+m.gapSize,d.scale.value=m.scale}function l(d,m,x,S){d.diffuse.value.copy(m.color),d.opacity.value=m.opacity,d.size.value=m.size*x,d.scale.value=S*.5,m.map&&(d.map.value=m.map,t(m.map,d.uvTransform)),m.alphaMap&&(d.alphaMap.value=m.alphaMap,t(m.alphaMap,d.alphaMapTransform)),m.alphaTest>0&&(d.alphaTest.value=m.alphaTest)}function c(d,m){d.diffuse.value.copy(m.color),d.opacity.value=m.opacity,d.rotation.value=m.rotation,m.map&&(d.map.value=m.map,t(m.map,d.mapTransform)),m.alphaMap&&(d.alphaMap.value=m.alphaMap,t(m.alphaMap,d.alphaMapTransform)),m.alphaTest>0&&(d.alphaTest.value=m.alphaTest)}function u(d,m){d.specular.value.copy(m.specular),d.shininess.value=Math.max(m.shininess,1e-4)}function h(d,m){m.gradientMap&&(d.gradientMap.value=m.gradientMap)}function f(d,m){d.metalness.value=m.metalness,m.metalnessMap&&(d.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,d.metalnessMapTransform)),d.roughness.value=m.roughness,m.roughnessMap&&(d.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,d.roughnessMapTransform)),m.envMap&&(d.envMapIntensity.value=m.envMapIntensity)}function g(d,m,x){d.ior.value=m.ior,m.diffuseRoughness>0&&(d.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(d.diffuseRoughnessMap.value=m.diffuseRoughnessMap,t(m.diffuseRoughnessMap,d.diffuseRoughnessMapTransform))),m.sheen>0&&(d.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),d.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(d.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,d.sheenColorMapTransform)),m.sheenRoughnessMap&&(d.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,d.sheenRoughnessMapTransform))),m.clearcoat>0&&(d.clearcoat.value=m.clearcoat,d.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(d.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,d.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(d.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,d.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(d.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,d.clearcoatNormalMapTransform),d.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===rn&&d.clearcoatNormalScale.value.negate())),m.dispersion>0&&(d.dispersion.value=m.dispersion),m.retroreflectivity>0&&(d.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(d.iridescence.value=m.iridescence,d.iridescenceIOR.value=m.iridescenceIOR,d.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,d.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(d.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,d.iridescenceMapTransform)),m.iridescenceThicknessMap&&(d.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,d.iridescenceThicknessMapTransform))),m.transmission>0&&(d.transmission.value=m.transmission,d.transmissionSamplerMap.value=x.texture,d.transmissionSamplerSize.value.set(x.width,x.height),m.transmissionMap&&(d.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,d.transmissionMapTransform)),d.thickness.value=m.thickness,m.thicknessMap&&(d.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,d.thicknessMapTransform)),d.attenuationDistance.value=m.attenuationDistance,d.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(d.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(d.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,d.anisotropyMapTransform))),d.specularIntensity.value=m.specularIntensity,d.specularColor.value.copy(m.specularColor),m.specularColorMap&&(d.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,d.specularColorMapTransform)),m.specularIntensityMap&&(d.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,d.specularIntensityMapTransform))}function p(d,m){m.matcap&&(d.matcap.value=m.matcap)}function _(d,m){const x=e.get(m).light;d.referencePosition.value.setFromMatrixPosition(x.matrixWorld),d.nearDistance.value=x.shadow.camera.near,d.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Zv(i,e,t,n){let s={},r={};function a(x,S){const M=S.program;n.uniformBlockBinding(x,M,s[x.id])}function o(x,S){let M=s[x.id];M===void 0&&(p(x),M=l(x),s[x.id]=M,x.addEventListener("dispose",d));const b=S.program;n.updateUBOMapping(x,b);const y=e.render.frame;r[x.id]!==y&&(c(x),r[x.id]=y)}function l(x){const S=i.createBuffer(),M=x.__size,b=x.usage;return i.bindBuffer(i.UNIFORM_BUFFER,S),i.bufferData(i.UNIFORM_BUFFER,M,b),i.bindBuffer(i.UNIFORM_BUFFER,null),S}function c(x){const S=s[x.id],M=x.uniforms,b=x.__cache;i.bindBuffer(i.UNIFORM_BUFFER,S);for(let y=0,v=M.length;y<v;y++){const E=M[y];if(Array.isArray(E))for(let L=0,R=E.length;L<R;L++)u(E[L],y,L,b);else u(E,y,0,b)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(x,S,M,b){if(f(x,S,M,b)===!0){const y=x.__offset,v=x.value;if(Array.isArray(v)){let E=0;for(let L=0;L<v.length;L++){const R=v[L],N=_(R,!0);h(R,x.__data,E),E+=N.storage/Float32Array.BYTES_PER_ELEMENT}}else h(v,x.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,y,x.__data)}}function h(x,S,M){typeof x=="number"||typeof x=="boolean"?S[M]=x:x.isMatrix3?(S[M]=x.elements[0],S[M+1]=x.elements[1],S[M+2]=x.elements[2],S[M+3]=0,S[M+4]=x.elements[3],S[M+5]=x.elements[4],S[M+6]=x.elements[5],S[M+7]=0,S[M+8]=x.elements[6],S[M+9]=x.elements[7],S[M+10]=x.elements[8],S[M+11]=0):ArrayBuffer.isView(x)?S.set(x.subarray(0,S.length-M),M):x.toArray(S,M)}function f(x,S,M,b){const y=x.value,v=S+"_"+M;if(Array.isArray(y)){b[v]===void 0&&(b[v]=[]);const E=b[v];let L=!1;for(let R=0;R<y.length;R++)g(y[R],E,R)===!0&&(L=!0);return L}return g(y,b,v)}function g(x,S,M){if(S[M]===void 0)return typeof x=="number"||typeof x=="boolean"?S[M]=x:ArrayBuffer.isView(x)?S[M]=x.slice():S[M]=x.clone(),!0;{const b=S[M];if(typeof x=="number"||typeof x=="boolean"){if(b!==x)return S[M]=x,!0}else{if(ArrayBuffer.isView(x))return!0;if(b.equals(x)===!1)return b.copy(x),!0}}return!1}function p(x){const S=x.uniforms;let M=0;const b=16;for(let v=0,E=S.length;v<E;v++){const L=Array.isArray(S[v])?S[v]:[S[v]];for(let R=0,N=L.length;R<N;R++){const O=L[R],W=Array.isArray(O.value)?O.value:[O.value],D=Array.isArray(S[v])||Array.isArray(O.value);let I=M;for(let w=0,$=W.length;w<$;w++){const X=W[w],ee=_(X,D),V=M%b,le=V%ee.boundary,ve=V+le;M+=le,ve!==0&&b-ve<ee.storage&&(M+=b-ve),w===0&&(I=M),M+=ee.storage}const z=O.type==="int"?Int32Array:O.type==="uint"?Uint32Array:Float32Array;O.__data=new z((M-I)/Float32Array.BYTES_PER_ELEMENT),O.__offset=I}}const y=M%b;return y>0&&(M+=b-y),x.__size=M,x.__cache={},this}function _(x,S){const M={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(M.boundary=4,M.storage=4):x.isVector2?(M.boundary=8,M.storage=8):x.isVector3||x.isColor?(M.boundary=16,M.storage=12):x.isVector4?(M.boundary=16,M.storage=16):x.isMatrix3?(M.boundary=16,M.storage=48):x.isMatrix4?(M.boundary=16,M.storage=64):x.isTexture?Ye("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(x)?(M.boundary=16,M.storage=x.byteLength):Ye("WebGLRenderer: Unsupported uniform value type.",x),S===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function d(x){const S=x.target;S.removeEventListener("dispose",d),i.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function m(){for(const x in s)i.deleteBuffer(s[x]);s={},r={}}return{bind:a,update:o,dispose:m}}const Kv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Kn=null;function Jv(){return Kn===null&&(Kn=new lr(Kv,16,16,Yi,Wt),Kn.name="DFG_LUT",Kn.minFilter=nn,Kn.magFilter=nn,Kn.wrapS=ui,Kn.wrapT=ui,Kn.generateMipmaps=!1,Kn.needsUpdate=!0),Kn}class $v{constructor(e={}){const{canvas:t=bf(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:f=!1,outputBufferType:g=wn}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;const _=g,d=new Set([xl,vl,gl]),m=new Set([wn,ei,rr,Es,dl,pl]),x=new Uint32Array(4),S=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[]};let b=null,y=null;const v=[],E=[];let L=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Qn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const R=this;let N=!1,O=null,W=null,D=null,I=null;this._outputColorSpace=bn;let z=0,w=0,$=null,X=-1,ee=null;const V=new Rt,le=new Rt;let ve=null;const Y=new je(0);let q=0,ie=t.width,fe=t.height,ce=1,be=null,Re=null;const ue=new Rt(0,0,ie,fe),De=new Rt(0,0,ie,fe);let qe=!1;const ae=new cr,me=new bl;let _e=!1,Ce=!1;const Ee=new mt,Ke=new k,Oe=new Rt,et={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let rt=!1;function lt(){return $===null?ce:1}let B=n;function yt(A,H){return t.getContext(A,H)}let Je,gt,ye,At,Ge,Xe,C,T,Z,pe,oe,ge,xe,se,re,Se,F,P,G,U,J,j,de;try{const A={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${hl}`),t.addEventListener("webglcontextlost",we,!1),t.addEventListener("webglcontextrestored",ke,!1),t.addEventListener("webglcontextcreationerror",Me,!1),B===null){const H="webgl2";if(B=yt(H,A),B===null)throw yt(H)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Pe()}catch(A){throw t.removeEventListener("webglcontextlost",we,!1),t.removeEventListener("webglcontextrestored",ke,!1),t.removeEventListener("webglcontextcreationerror",Me,!1),pt("WebGLRenderer: "+A.message),A}function Pe(){Je=new eg(B),Je.init(),J=new Gv(B,Je),gt=new Vm(B,Je,e,J),ye=new Bv(B,Je),gt.reversedDepthBuffer&&f&&ye.buffers.depth.setReversed(!0),W=B.createFramebuffer(),D=B.createFramebuffer(),I=B.createFramebuffer(),At=new ig(B),Ge=new wv,Xe=new Hv(B,Je,ye,Ge,gt,J,At),C=new jm(R),T=new rp(B),j=new Gm(B,T),Z=new tg(B,T,At,j),pe=new rg(B,Z,T,j,At),P=new sg(B,gt,Xe),re=new Wm(Ge),oe=new Ev(R,C,Je,gt,j,re),ge=new Yv(R,Ge),xe=new Av,se=new Nv(Je),F=new Hm(R,C,ye,pe,p,l),Se=new zv(R,pe,gt),de=new Zv(B,At,gt,ye),G=new km(B,Je,At),U=new ng(B,Je,At),At.programs=oe.programs,R.capabilities=gt,R.extensions=Je,R.properties=Ge,R.renderLists=xe,R.shadowMap=Se,R.state=ye,R.info=At}_!==wn&&(L=new og(_,t.width,t.height,o,s,r));const ne=new Xv(R,B);this.xr=ne,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){const A=Je.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){const A=Je.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return ce},this.setPixelRatio=function(A){A!==void 0&&(ce=A,this.setSize(ie,fe,!1))},this.getSize=function(A){return A.set(ie,fe)},this.setSize=function(A,H,te=!0){if(ne.isPresenting){Ye("WebGLRenderer: Can't change size while VR device is presenting.");return}ie=A,fe=H,t.width=Math.floor(A*ce),t.height=Math.floor(H*ce),te===!0&&(t.style.width=A+"px",t.style.height=H+"px"),L!==null&&L.setSize(t.width,t.height),this.setViewport(0,0,A,H)},this.getDrawingBufferSize=function(A){return A.set(ie*ce,fe*ce).floor()},this.setDrawingBufferSize=function(A,H,te){ie=A,fe=H,ce=te,t.width=Math.floor(A*te),t.height=Math.floor(H*te),this.setViewport(0,0,A,H)},this.setEffects=function(A){if(_===wn){pt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let H=0;H<A.length;H++)if(A[H].isOutputPass===!0){Ye("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}L.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(V)},this.getViewport=function(A){return A.copy(ue)},this.setViewport=function(A,H,te,K){A.isVector4?ue.set(A.x,A.y,A.z,A.w):ue.set(A,H,te,K),ye.viewport(V.copy(ue).multiplyScalar(lt()).round())},this.getScissor=function(A){return A.copy(De)},this.setScissor=function(A,H,te,K){A.isVector4?De.set(A.x,A.y,A.z,A.w):De.set(A,H,te,K),ye.scissor(le.copy(De).multiplyScalar(lt()).round())},this.getScissorTest=function(){return qe},this.setScissorTest=function(A){ye.setScissorTest(qe=A)},this.setOpaqueSort=function(A){be=A},this.setTransparentSort=function(A){Re=A},this.getClearColor=function(A){return A.copy(F.getClearColor())},this.setClearColor=function(){F.setClearColor(...arguments)},this.getClearAlpha=function(){return F.getClearAlpha()},this.setClearAlpha=function(){F.setClearAlpha(...arguments)},this.clear=function(A=!0,H=!0,te=!0){let K=0;if(A){let Q=!1;if($!==null){const Ae=$.texture.format;Q=d.has(Ae)}if(Q){const Ae=$.texture.type,Fe=m.has(Ae),Te=F.getClearColor(),Ne=F.getClearAlpha(),He=Te.r,tt=Te.g,ct=Te.b;Fe?(x[0]=He,x[1]=tt,x[2]=ct,x[3]=Ne,B.clearBufferuiv(B.COLOR,0,x)):(S[0]=He,S[1]=tt,S[2]=ct,S[3]=Ne,B.clearBufferiv(B.COLOR,0,S))}else K|=B.COLOR_BUFFER_BIT}H&&(K|=B.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),te&&(K|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),K!==0&&B.clear(K)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),O=A},this.dispose=function(){t.removeEventListener("webglcontextlost",we,!1),t.removeEventListener("webglcontextrestored",ke,!1),t.removeEventListener("webglcontextcreationerror",Me,!1),F.dispose(),xe.dispose(),se.dispose(),Xe.dispose(),Ge.dispose(),C.dispose(),pe.dispose(),Z.dispose(),j.dispose(),de.dispose(),oe.dispose(),ne.dispose(),ne.removeEventListener("sessionstart",Di),ne.removeEventListener("sessionend",es),bt.stop()};function we(A){A.preventDefault(),$l("WebGLRenderer: Context Lost."),N=!0}function ke(){$l("WebGLRenderer: Context Restored."),N=!1;const A=At.autoReset,H=Se.enabled,te=Se.autoUpdate,K=Se.needsUpdate,Q=Se.type;Pe(),At.autoReset=A,Se.enabled=H,Se.autoUpdate=te,Se.needsUpdate=K,Se.type=Q}function Me(A){pt("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function it(A){const H=A.target;H.removeEventListener("dispose",it),Ct(H)}function Ct(A){ln(A),Ge.remove(A)}function ln(A){const H=Ge.get(A).programs;H!==void 0&&(H.forEach(function(te){oe.releaseProgram(te)}),A.isShaderMaterial&&oe.releaseShaderCache(A))}this.renderBufferDirect=function(A,H,te,K,Q,Ae){H===null&&(H=et);const Fe=Q.isMesh&&Q.matrixWorld.determinantAffine()<0,Te=Bh(A,H,te,K,Q);ye.setMaterial(K,Fe);let Ne=te.index,He=1;if(K.wireframe===!0){if(Ne=Z.getWireframeAttribute(te),Ne===void 0)return;He=2}const tt=te.drawRange,ct=te.attributes.position;let ze=tt.start*He,ut=(tt.start+tt.count)*He;Ae!==null&&(ze=Math.max(ze,Ae.start*He),ut=Math.min(ut,(Ae.start+Ae.count)*He)),Ne!==null?(ze=Math.max(ze,0),ut=Math.min(ut,Ne.count)):ct!=null&&(ze=Math.max(ze,0),ut=Math.min(ut,ct.count));const Bt=ut-ze;if(Bt<0||Bt===1/0)return;j.setup(Q,K,Te,te,Ne);let wt,Et=G;if(Ne!==null&&(wt=T.get(Ne),Et=U,Et.setIndex(wt)),Q.isMesh)K.wireframe===!0?(ye.setLineWidth(K.wireframeLinewidth*lt()),Et.setMode(B.LINES)):Et.setMode(B.TRIANGLES);else if(Q.isLine){let Qt=K.linewidth;Qt===void 0&&(Qt=1),ye.setLineWidth(Qt*lt()),Q.isLineSegments?Et.setMode(B.LINES):Q.isLineLoop?Et.setMode(B.LINE_LOOP):Et.setMode(B.LINE_STRIP)}else Q.isPoints?Et.setMode(B.POINTS):Q.isSprite&&Et.setMode(B.TRIANGLES);if(Q.isBatchedMesh)if(Je.get("WEBGL_multi_draw"))Et.renderMultiDraw(Q._multiDrawStarts,Q._multiDrawCounts,Q._multiDrawCount);else{const Qt=Q._multiDrawStarts,Be=Q._multiDrawCounts,cn=Q._multiDrawCount,vt=Ne?T.get(Ne).bytesPerElement:1,Ii=Ge.get(K).currentProgram.getUniforms();for(let jt=0;jt<cn;jt++)Ii.setValue(B,"_gl_DrawID",jt),Et.render(Qt[jt]/vt,Be[jt])}else if(Q.isInstancedMesh)Et.renderInstances(ze,Bt,Q.count);else if(te.isInstancedBufferGeometry){const Qt=te._maxInstanceCount!==void 0?te._maxInstanceCount:1/0,Be=Math.min(te.instanceCount,Qt);Et.renderInstances(ze,Bt,Be)}else Et.render(ze,Bt)};function Ns(A,H,te,K){O!==null&&A.isNodeMaterial&&O.setObject(K,A),_e===!0&&re.setState(A,te,!1),A.transparent===!0&&A.side===Nt&&A.forceSinglePass===!1?(A.side=rn,A.needsUpdate=!0,Os(A,H,K),A.side=qi,A.needsUpdate=!0,Os(A,H,K),A.side=Nt):Os(A,H,K)}this.compile=function(A,H,te=null){te===null&&(te=A),O!==null&&O.renderStart(A,H,te),y=se.get(te),y.init(H),E.push(y),te.traverseVisible(function(Q){Q.isLight&&Q.layers.test(H.layers)&&(y.pushLight(Q),Q.castShadow&&y.pushShadow(Q))}),A!==te&&A.traverseVisible(function(Q){Q.isLight&&Q.layers.test(H.layers)&&(y.pushLight(Q),Q.castShadow&&y.pushShadow(Q))}),y.setupLights(),O!==null&&O.updateLights(y.state.lightsArray),Ce=this.localClippingEnabled,_e=re.init(this.clippingPlanes,Ce),_e===!0&&re.setGlobalState(this.clippingPlanes,H),O!==null&&Se.render(y.state.shadowsArray,te,H);const K=new Set;return A.traverse(function(Q){if(!(Q.isMesh||Q.isPoints||Q.isLine||Q.isSprite))return;const Ae=Q.material;if(Ae)if(Array.isArray(Ae))for(let Fe=0;Fe<Ae.length;Fe++){const Te=Ae[Fe];Ns(Te,te,H,Q),K.add(Te)}else Ns(Ae,te,H,Q),K.add(Ae)}),y=E.pop(),O!==null&&O.renderEnd(),K},this.compileAsync=function(A,H,te=null){const K=this.compile(A,H,te);return new Promise(Q=>{function Ae(){if(K.forEach(function(Fe){const Ne=Ge.get(Fe).currentProgram;(Ne===void 0||Ne.isReady())&&K.delete(Fe)}),K.size===0){Q(A);return}setTimeout(Ae,10)}Je.get("KHR_parallel_shader_compile")!==null?Ae():setTimeout(Ae,10)})};let Qi=null;function ji(A){Qi&&Qi(A)}function Di(){bt.stop()}function es(){bt.start()}const bt=new nh;bt.setAnimationLoop(ji),typeof self<"u"&&bt.setContext(self),this.setAnimationLoop=function(A){Qi=A,ne.setAnimationLoop(A),A===null?bt.stop():bt.start()},ne.addEventListener("sessionstart",Di),ne.addEventListener("sessionend",es),this.render=function(A,H){if(H!==void 0&&H.isCamera!==!0){pt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(N===!0)return;O!==null&&O.renderStart(A,H);const te=ne.enabled===!0&&ne.isPresenting===!0,K=L!==null&&($===null||te)&&L.begin(R,$);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),H.parent===null&&H.matrixWorldAutoUpdate===!0&&H.updateMatrixWorld(),ne.enabled===!0&&ne.isPresenting===!0&&(L===null||L.isCompositing()===!1)&&(ne.cameraAutoUpdate===!0&&ne.updateCamera(H),H=ne.getCamera()),A.isScene===!0&&A.onBeforeRender(R,A,H,$),y=se.get(A,E.length),y.init(H),y.state.textureUnits=Xe.getTextureUnits(),E.push(y),Ee.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),H.isArrayCamera?me.setFromArrayCamera(H):ae.setFromProjectionMatrix(Ee,Xn,H.reversedDepth),Ce=this.localClippingEnabled,_e=re.init(this.clippingPlanes,Ce),b=xe.get(A,v.length),b.init(),v.push(b),this.info.render.frame++,ne.enabled===!0&&ne.isPresenting===!0){const Fe=R.xr.getDepthSensingMesh();Fe!==null&&Kt(Fe,H,-1/0,R.sortObjects)}Kt(A,H,0,R.sortObjects),b.finish(),O!==null&&O.updateLights(y.state.lightsArray),R.sortObjects===!0&&b.sort(be,Re),rt=ne.enabled===!1||ne.isPresenting===!1||ne.hasDepthSensing()===!1,rt&&F.addToRenderList(b,A),this.info.autoReset===!0&&this.info.reset(),_e===!0&&re.beginShadows();const Q=y.state.shadowsArray;if(Se.render(Q,A,H),_e===!0&&re.endShadows(),(K&&L.hasRenderPass())===!1){const Fe=b.opaque,Te=b.transmissive;if(y.setupLights(),H.isArrayCamera){const Ne=H.cameras;if(Te.length>0)for(let He=0,tt=Ne.length;He<tt;He++){const ct=Ne[He];Is(Fe,Te,A,ct)}rt&&F.render(A);for(let He=0,tt=Ne.length;He<tt;He++){const ct=Ne[He];Yn(b,A,ct,ct.viewport)}}else Te.length>0&&Is(Fe,Te,A,H),rt&&F.render(A),Yn(b,A,H)}$!==null&&w===0&&(Xe.updateMultisampleRenderTarget($),Xe.updateRenderTargetMipmap($)),K&&L.end(R),A.isScene===!0&&A.onAfterRender(R,A,H),j.resetDefaultState(),X=-1,ee=null,E.pop(),E.length>0?(y=E[E.length-1],Xe.setTextureUnits(y.state.textureUnits),_e===!0&&re.setGlobalState(R.clippingPlanes,y.state.camera)):y=null,v.pop(),v.length>0?b=v[v.length-1]:b=null,O!==null&&O.renderEnd()};function Kt(A,H,te,K){if(A.visible===!1)return;if(A.layers.test(H.layers)){if(A.isGroup)te=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(H);else if(A.isLight)y.pushLight(A),A.castShadow&&y.pushShadow(A);else if(A.isSprite){const Fe=H.isArrayCamera?me:ae;if(!A.frustumCulled||A.intersectsFrustum(Fe)){K&&Oe.setFromMatrixPosition(A.matrixWorld).applyMatrix4(Ee);const Te=pe.update(A),Ne=A.material;Ne.visible&&b.push(A,Te,Ne,te,Oe.z,null,H)}}else if(A.isMesh||A.isLine||A.isPoints){const Fe=H.isArrayCamera?me:ae;if(!A.frustumCulled||A.intersectsFrustum(Fe)){const Te=pe.update(A),Ne=A.material;if(K&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),Oe.copy(A.boundingSphere.center)):(Te.boundingSphere===null&&Te.computeBoundingSphere(),Oe.copy(Te.boundingSphere.center)),Oe.applyMatrix4(A.matrixWorld).applyMatrix4(Ee)),Array.isArray(Ne)){const He=Te.groups;for(let tt=0,ct=He.length;tt<ct;tt++){const ze=He[tt],ut=Ne[ze.materialIndex];ut&&ut.visible&&b.push(A,Te,ut,te,Oe.z,ze,H)}}else Ne.visible&&b.push(A,Te,Ne,te,Oe.z,null,H)}}}const Ae=A.children;for(let Fe=0,Te=Ae.length;Fe<Te;Fe++)Kt(Ae[Fe],H,te,K)}function Yn(A,H,te,K){const{opaque:Q,transmissive:Ae,transparent:Fe}=A;y.setupLightsView(te),_e===!0&&re.setGlobalState(R.clippingPlanes,te),K&&ye.viewport(V.copy(K)),Q.length>0&&Ni(Q,H,te),Ae.length>0&&Ni(Ae,H,te),Fe.length>0&&Ni(Fe,H,te),ye.buffers.depth.setTest(!0),ye.buffers.depth.setMask(!0),ye.buffers.color.setMask(!0),ye.setPolygonOffset(!1)}function Is(A,H,te,K){if((te.isScene===!0?te.overrideMaterial:null)!==null)return;if(y.state.transmissionRenderTarget[K.id]===void 0){const ze=Je.has("EXT_color_buffer_half_float")||Je.has("EXT_color_buffer_float");y.state.transmissionRenderTarget[K.id]=new on(1,1,{generateMipmaps:!0,type:ze?Wt:wn,minFilter:bi,samples:Math.max(4,gt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ht.workingColorSpace})}const Ae=y.state.transmissionRenderTarget[K.id],Fe=K.viewport||V;Ae.setSize(Fe.z*R.transmissionResolutionScale,Fe.w*R.transmissionResolutionScale);const Te=R.getRenderTarget(),Ne=R.getActiveCubeFace(),He=R.getActiveMipmapLevel();R.setRenderTarget(Ae),R.getClearColor(Y),q=R.getClearAlpha(),q<1&&R.setClearColor(16777215,.5),R.clear(),rt&&F.render(te);const tt=R.toneMapping;R.toneMapping=Qn;const ct=K.viewport;if(K.viewport!==void 0&&(K.viewport=void 0),y.setupLightsView(K),_e===!0&&re.setGlobalState(R.clippingPlanes,K),Ni(A,te,K),Xe.updateMultisampleRenderTarget(Ae),Xe.updateRenderTargetMipmap(Ae),Je.has("WEBGL_multisampled_render_to_texture")===!1){let ze=!1;for(let ut=0,Bt=H.length;ut<Bt;ut++){const wt=H[ut],{object:Et,geometry:Qt,material:Be,group:cn}=wt;if(Be.side===Nt&&Et.layers.test(K.layers)){const vt=Be.side;Be.side=rn,Be.needsUpdate=!0,Us(Et,te,K,Qt,Be,cn),Be.side=vt,Be.needsUpdate=!0,ze=!0}}ze===!0&&(Xe.updateMultisampleRenderTarget(Ae),Xe.updateRenderTargetMipmap(Ae))}R.setRenderTarget(Te,Ne,He),R.setClearColor(Y,q),ct!==void 0&&(K.viewport=ct),R.toneMapping=tt}function Ni(A,H,te){const K=H.isScene===!0?H.overrideMaterial:null;for(let Q=0,Ae=A.length;Q<Ae;Q++){const Fe=A[Q],{object:Te,geometry:Ne,group:He}=Fe;let tt=Fe.material;tt.allowOverride===!0&&K!==null&&(tt=K),Te.layers.test(te.layers)&&Us(Te,H,te,Ne,tt,He)}}function Us(A,H,te,K,Q,Ae){O!==null&&Q.isNodeMaterial&&O.setObject(A,Q),A.onBeforeRender(R,H,te,K,Q,Ae),A.modelViewMatrix.multiplyMatrices(te.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),Q.onBeforeRender(R,H,te,K,A,Ae),Q.transparent===!0&&Q.side===Nt&&Q.forceSinglePass===!1?(Q.side=rn,Q.needsUpdate=!0,R.renderBufferDirect(te,H,K,Q,A,Ae),Q.side=qi,Q.needsUpdate=!0,R.renderBufferDirect(te,H,K,Q,A,Ae),Q.side=Nt):R.renderBufferDirect(te,H,K,Q,A,Ae),A.onAfterRender(R,H,te,K,Q,Ae)}function Fs(A){let H=0;for(const te of A)te.texture!==null&&H++;return H}function Os(A,H,te){H.isScene!==!0&&(H=et);const K=Ge.get(A),Q=y.state.lights,Ae=y.state.shadowsArray,Fe=Q.state.version,Te=oe.getParameters(A,Q.state,Ae,H,te,y.state.lightProbeGridArray),Ne=oe.getProgramCacheKey(Te);let He=K.programs;K.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?H.environment:null,K.fog=H.fog;const tt=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;K.envMap=C.get(A.envMap||K.environment,tt),K.envMapRotation=K.environment!==null&&A.envMap===null?H.environmentRotation:A.envMapRotation,He===void 0&&(A.addEventListener("dispose",it),He=new Map,K.programs=He,K.programVariants=new Map);let ct=He.get(Ne);if(ct!==void 0){if(K.currentProgram===ct&&K.lightsStateVersion===Fe)return kl(A,Te),ct}else Te.uniforms=oe.getUniforms(A),O!==null&&A.isNodeMaterial&&O.build(A,te,Te),A.onBeforeCompile(Te,R),ct=oe.acquireProgram(Te,Ne),He.set(Ne,ct),K.uniforms=Te.uniforms;const ze=K.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(ze.clippingPlanes=re.uniform),kl(A,Te),K.needsLights=Gh(A),K.lightsStateVersion=Fe,K.needsLights&&(ze.ambientLightColor.value=Q.state.ambient,ze.lightProbe.value=Q.state.probe,ze.sunLights.value=Q.state.sun,ze.sunLightShadows.value=Q.state.sunShadow,ze.directionalLights.value=Q.state.directional,ze.directionalLightShadows.value=Q.state.directionalShadow,ze.spotLights.value=Q.state.spot,ze.spotLightShadows.value=Q.state.spotShadow,ze.rectAreaLights.value=Q.state.rectArea,ze.ltc_1.value=Q.state.rectAreaLTC1,ze.ltc_2.value=Q.state.rectAreaLTC2,ze.pointLights.value=Q.state.point,ze.pointLightShadows.value=Q.state.pointShadow,ze.hemisphereLights.value=Q.state.hemi,ze.sunShadowMatrix.value=Q.state.sunShadowMatrix,ze.sunShadowCascade.value=Q.state.sunShadowCascade,ze.directionalShadowMatrix.value=Q.state.directionalShadowMatrix,ze.spotLightMatrix.value=Q.state.spotLightMatrix,ze.spotLightMap.value=Q.state.spotLightMap,ze.pointShadowMatrix.value=Q.state.pointShadowMatrix),K.numLightProbeGrids=Fs(y.state.lightProbeGridArray),K.currentProgram=ct,K.uniformsList=null,ct}function zh(A,H,te,K,Q){const Ae=Ge.get(A),Fe=Ae.currentProgram.id+","+K+","+Q;let Te=Ae.programVariants.get(Fe);return Te===void 0?(Te=Os(A,H,te),Ae.programVariants.set(Fe,Te)):(Ae.currentProgram=Te,Ae.uniformsList=null,Ae.outputColorSpace=K,Ae.toneMapping=Q),Te}function Gl(A){if(A.uniformsList===null){const H=A.currentProgram.getUniforms();A.uniformsList=ra.seqWithValue(H.seq,A.uniforms)}return A.uniformsList}function kl(A,H){const te=Ge.get(A);te.outputColorSpace=H.outputColorSpace,te.batching=H.batching,te.batchingColor=H.batchingColor,te.instancing=H.instancing,te.instancingColor=H.instancingColor,te.instancingMorph=H.instancingMorph,te.skinning=H.skinning,te.morphTargets=H.morphTargets,te.morphNormals=H.morphNormals,te.morphColors=H.morphColors,te.morphTargetsCount=H.morphTargetsCount,te.numClippingPlanes=H.numClippingPlanes,te.numIntersection=H.numClipIntersection,te.vertexAlphas=H.vertexAlphas,te.vertexTangents=H.vertexTangents,te.toneMapping=H.toneMapping}function Bh(A,H,te,K,Q){H.isScene!==!0&&(H=et),Xe.resetTextureUnits();const Ae=H.fog,Fe=K.isMeshStandardMaterial||K.isMeshLambertMaterial||K.isMeshPhongMaterial?H.environment:null,Te=$===null?R.outputColorSpace:$.isXRRenderTarget===!0?$.texture.colorSpace:ht.workingColorSpace,Ne=K.isMeshStandardMaterial||K.isMeshLambertMaterial&&!K.envMap||K.isMeshPhongMaterial&&!K.envMap,He=C.get(K.envMap||Fe,Ne),tt=K.vertexColors===!0&&!!te.attributes.color&&te.attributes.color.itemSize===4,ct=!!te.attributes.tangent&&(!!K.normalMap||K.anisotropy>0),ze=!!te.morphAttributes.position,ut=!!te.morphAttributes.normal,Bt=!!te.morphAttributes.color;let wt=Qn;K.toneMapped&&($===null||$.isXRRenderTarget===!0)&&(wt=R.toneMapping);const Et=te.morphAttributes.position||te.morphAttributes.normal||te.morphAttributes.color,Qt=Et!==void 0?Et.length:0,Be=Ge.get(K),cn=y.state.lights;if(_e===!0&&(Ce===!0||A!==ee)){const Pt=A===ee&&K.id===X;re.setState(K,A,Pt)}let vt=!1,Ii=!1;K.version===Be.__version?Be.needsLights&&Be.lightsStateVersion!==cn.state.version||Q.isBatchedMesh&&Be.batching===!1||!Q.isBatchedMesh&&Be.batching===!0||Q.isBatchedMesh&&Be.batchingColor===!0&&Q._colorsTexture===null||Q.isBatchedMesh&&Be.batchingColor===!1&&Q._colorsTexture!==null||Q.isInstancedMesh&&Be.instancing===!1||!Q.isInstancedMesh&&Be.instancing===!0||Q.isSkinnedMesh&&Be.skinning===!1||!Q.isSkinnedMesh&&Be.skinning===!0||Q.isInstancedMesh&&Be.instancingColor===!0&&Q.instanceColor===null||Q.isInstancedMesh&&Be.instancingColor===!1&&Q.instanceColor!==null||Q.isInstancedMesh&&Be.instancingMorph===!0&&Q.morphTexture===null||Q.isInstancedMesh&&Be.instancingMorph===!1&&Q.morphTexture!==null||Be.envMap!==He||K.fog===!0&&Be.fog!==Ae||Be.numClippingPlanes!==void 0&&(Be.numClippingPlanes!==re.numPlanes||Be.numIntersection!==re.numIntersection)||Be.vertexAlphas!==tt||Be.vertexTangents!==ct||Be.morphTargets!==ze||Be.morphNormals!==ut||Be.morphColors!==Bt||Be.morphTargetsCount!==Qt||Be.numLightProbeGrids!==Fs(y.state.lightProbeGridArray)?vt=!0:(Be.outputColorSpace!==Te||Be.toneMapping!==wt)&&(Ii=!0):(vt=!0,Be.__version=K.version);let jt=Be.currentProgram;(vt===!0||Ii===!0)&&(jt=Ii===!0?zh(K,H,Q,Te,wt):Os(K,H,Q),O&&K.isNodeMaterial&&O.onUpdateProgram(K,jt,Be));let wr=!1,pi=!1,Ui=!1;const dt=jt.getUniforms(),Jt=Be.uniforms;if(ye.useProgram(jt.program)&&(wr=!0,pi=!0,Ui=!0),K.id!==X&&(X=K.id,pi=!0),wr||ee!==A){ye.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),dt.setValue(B,"projectionMatrix",A.projectionMatrix),dt.setValue(B,"viewMatrix",A.matrixWorldInverse);const Yt=dt.map.cameraPosition;Yt!==void 0&&Yt.setValue(B,Ke.setFromMatrixPosition(A.matrixWorld)),gt.logarithmicDepthBuffer&&dt.setValue(B,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(K.isMeshPhongMaterial||K.isMeshToonMaterial||K.isMeshLambertMaterial||K.isMeshBasicMaterial||K.isMeshStandardMaterial||K.isShaderMaterial)&&dt.setValue(B,"isOrthographic",A.isOrthographicCamera===!0),ee!==A&&(ee=A,pi=!0,Ui=!0)}if(Be.needsLights&&(cn.state.sunShadowMap.length>0&&dt.setValue(B,"sunShadowMap",cn.state.sunShadowMap,Xe),cn.state.directionalShadowMap.length>0&&dt.setValue(B,"directionalShadowMap",cn.state.directionalShadowMap,Xe),cn.state.spotShadowMap.length>0&&dt.setValue(B,"spotShadowMap",cn.state.spotShadowMap,Xe),cn.state.pointShadowMap.length>0&&dt.setValue(B,"pointShadowMap",cn.state.pointShadowMap,Xe)),Q.isSkinnedMesh){dt.setOptional(B,Q,"bindMatrix"),dt.setOptional(B,Q,"bindMatrixInverse");const Pt=Q.skeleton;Pt&&(Pt.boneTexture===null&&Pt.computeBoneTexture(),dt.setValue(B,"boneTexture",Pt.boneTexture,Xe))}Q.isBatchedMesh&&(dt.setOptional(B,Q,"batchingTexture"),dt.setValue(B,"batchingTexture",Q._matricesTexture,Xe),dt.setOptional(B,Q,"batchingIdTexture"),dt.setValue(B,"batchingIdTexture",Q._indirectTexture,Xe),dt.setOptional(B,Q,"batchingColorTexture"),Q._colorsTexture!==null&&dt.setValue(B,"batchingColorTexture",Q._colorsTexture,Xe));const On=te.morphAttributes;if((On.position!==void 0||On.normal!==void 0||On.color!==void 0)&&P.update(Q,te,jt),(pi||Be.receiveShadow!==Q.receiveShadow)&&(Be.receiveShadow=Q.receiveShadow,dt.setValue(B,"receiveShadow",Q.receiveShadow)),(K.isMeshStandardMaterial||K.isMeshLambertMaterial||K.isMeshPhongMaterial)&&K.envMap===null&&H.environment!==null&&(Jt.envMapIntensity.value=H.environmentIntensity),Jt.dfgLUT!==void 0&&(Jt.dfgLUT.value=Jv()),pi){if(dt.setValue(B,"toneMappingExposure",R.toneMappingExposure),Be.needsLights&&Hh(Jt,Ui),Ae&&K.fog===!0&&ge.refreshFogUniforms(Jt,Ae),ge.refreshMaterialUniforms(Jt,K,ce,fe,y.state.transmissionRenderTarget[A.id]),Be.needsLights&&Be.numLightProbeGrids>0){const Pt=M;let Yt=0;for(const ni of y.state.lightProbeGridArray)ni.texture!==null&&(Pt.textures[Yt]=ni.texture,Pt.min[Yt]=ni.boundingBox.min,Pt.max[Yt]=ni.boundingBox.max,Pt.resolution[Yt]=ni.resolution,Yt++);for(const ni in Pt)Pt[ni].length=Yt;Jt.probesSH.value=Pt.textures,Jt.probesMin.value=Pt.min,Jt.probesMax.value=Pt.max,Jt.probesResolution.value=Pt.resolution}ra.upload(B,Gl(Be),Jt,Xe)}if(K.isShaderMaterial&&K.uniformsNeedUpdate===!0&&(ra.upload(B,Gl(Be),Jt,Xe),K.uniformsNeedUpdate=!1),K.isSpriteMaterial&&dt.setValue(B,"center",Q.center),dt.setValue(B,"modelViewMatrix",Q.modelViewMatrix),dt.setValue(B,"normalMatrix",Q.normalMatrix),dt.setValue(B,"modelMatrix",Q.matrixWorld),K.uniformsGroups!==void 0){const Pt=K.uniformsGroups;for(let Yt=0,ni=Pt.length;Yt<ni;Yt++){const Wl=Pt[Yt];de.update(Wl,jt),de.bind(Wl,jt)}}return jt}function Hh(A,H){A.ambientLightColor.needsUpdate=H,A.lightProbe.needsUpdate=H,A.sunLights.needsUpdate=H,A.sunLightShadows.needsUpdate=H,A.directionalLights.needsUpdate=H,A.directionalLightShadows.needsUpdate=H,A.pointLights.needsUpdate=H,A.pointLightShadows.needsUpdate=H,A.spotLights.needsUpdate=H,A.spotLightShadows.needsUpdate=H,A.rectAreaLights.needsUpdate=H,A.hemisphereLights.needsUpdate=H}function Gh(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return z},this.getActiveMipmapLevel=function(){return w},this.getRenderTarget=function(){return $},this.setRenderTargetTextures=function(A,H,te){const K=Ge.get(A);K.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,K.__autoAllocateDepthBuffer===!1&&(K.__useRenderToTexture=!1),Ge.get(A.texture).__webglTexture=H,Ge.get(A.depthTexture).__webglTexture=K.__autoAllocateDepthBuffer?void 0:te,K.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,H){const te=Ge.get(A);te.__webglFramebuffer=H,te.__useDefaultFramebuffer=H===void 0},this.setRenderTarget=function(A,H=0,te=0){$=A,z=H,w=te;let K=null,Q=!1,Ae=!1;if(A){const Te=Ge.get(A);if(Te.__useDefaultFramebuffer!==void 0){ye.bindFramebuffer(B.FRAMEBUFFER,Te.__webglFramebuffer),V.copy(A.viewport),le.copy(A.scissor),ve=A.scissorTest,ye.viewport(V),ye.scissor(le),ye.setScissorTest(ve),X=-1;return}else if(Te.__webglFramebuffer===void 0)Xe.setupRenderTarget(A);else if(Te.__hasExternalTextures)Xe.rebindTextures(A,Ge.get(A.texture).__webglTexture,Ge.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){const tt=A.depthTexture;if(Te.__boundDepthTexture!==tt){if(tt!==null&&Ge.has(tt)&&(A.width!==tt.image.width||A.height!==tt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Xe.setupDepthRenderbuffer(A)}}const Ne=A.texture;(Ne.isData3DTexture||Ne.isDataArrayTexture||Ne.isCompressedArrayTexture)&&(Ae=!0);const He=Ge.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(He[H])?K=He[H][te]:K=He[H],Q=!0):A.samples>0&&Xe.useMultisampledRTT(A)===!1?K=Ge.get(A).__webglMultisampledFramebuffer:Array.isArray(He)?K=He[te]:K=He,V.copy(A.viewport),le.copy(A.scissor),ve=A.scissorTest}else V.copy(ue).multiplyScalar(ce).floor(),le.copy(De).multiplyScalar(ce).floor(),ve=qe;if(te!==0&&(K=W),ye.bindFramebuffer(B.FRAMEBUFFER,K)&&ye.drawBuffers(A,K),ye.viewport(V),ye.scissor(le),ye.setScissorTest(ve),Q){const Te=Ge.get(A.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+H,Te.__webglTexture,te)}else if(Ae){const Te=H;for(let Ne=0;Ne<A.textures.length;Ne++){const He=Ge.get(A.textures[Ne]);B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0+Ne,He.__webglTexture,te,Te)}}else if(A!==null&&te!==0){const Te=Ge.get(A.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Te.__webglTexture,te)}X=-1};function Vl(A){const H=Ge.get(A);return(H.__readFormat!==A.format||H.__readType!==A.type)&&(H.__readFormat=A.format,H.__readType=A.type,H.__formatReadable=gt.textureFormatReadable(A.format),H.__typeReadable=gt.textureTypeReadable(A.type)),H}this.readRenderTargetPixels=function(A,H,te,K,Q,Ae,Fe,Te=0){if(!(A&&A.isWebGLRenderTarget)){pt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ne=Ge.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Fe!==void 0&&(Ne=Ne[Fe],Array.isArray(Ne)&&(Ne=Ne[0])),Ne){ye.bindFramebuffer(B.FRAMEBUFFER,Ne);try{const He=A.textures[Te],tt=He.format,ct=He.type;A.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+Te);const ze=Vl(He);if(ze.__formatReadable===!1){pt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ze.__typeReadable===!1){pt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}H>=0&&H<=A.width-K&&te>=0&&te<=A.height-Q&&B.readPixels(H,te,K,Q,J.convert(tt),J.convert(ct),Ae)}finally{const He=$!==null?Ge.get($).__webglFramebuffer:null;ye.bindFramebuffer(B.FRAMEBUFFER,He)}}},this.readRenderTargetPixelsAsync=async function(A,H,te,K,Q,Ae,Fe,Te=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ne=Ge.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Fe!==void 0&&(Ne=Ne[Fe],Array.isArray(Ne)&&(Ne=Ne[0])),Ne)if(H>=0&&H<=A.width-K&&te>=0&&te<=A.height-Q){ye.bindFramebuffer(B.FRAMEBUFFER,Ne);const He=A.textures[Te],tt=He.format,ct=He.type;A.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+Te);const ze=Vl(He);if(ze.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ze.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const ut=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,ut),B.bufferData(B.PIXEL_PACK_BUFFER,Ae.byteLength,B.STREAM_READ),B.readPixels(H,te,K,Q,J.convert(tt),J.convert(ct),0),B.bindBuffer(B.PIXEL_PACK_BUFFER,null);const Bt=$!==null?Ge.get($).__webglFramebuffer:null;ye.bindFramebuffer(B.FRAMEBUFFER,Bt);const wt=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await Ef(B,wt,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,ut),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,Ae),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),B.deleteBuffer(ut),B.deleteSync(wt),Ae}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,H=null,te=0){const K=Math.pow(2,-te),Q=Math.floor(A.image.width*K),Ae=Math.floor(A.image.height*K),Fe=H!==null?H.x:0,Te=H!==null?H.y:0;Xe.setTexture2D(A,0),B.copyTexSubImage2D(B.TEXTURE_2D,te,0,0,Fe,Te,Q,Ae),ye.unbindTexture()},this.copyTextureToTexture=function(A,H,te=null,K=null,Q=0,Ae=0){let Fe,Te,Ne,He,tt,ct,ze,ut,Bt;const wt=A.isCompressedTexture?A.mipmaps[Ae]:A.image;if(te!==null)Fe=te.max.x-te.min.x,Te=te.max.y-te.min.y,Ne=te.isBox3?te.max.z-te.min.z:1,He=te.min.x,tt=te.min.y,ct=te.isBox3?te.min.z:0;else{const dt=Math.pow(2,-Q);Fe=Math.floor(wt.width*dt),Te=Math.floor(wt.height*dt),A.isDataArrayTexture?Ne=wt.depth:A.isData3DTexture?Ne=Math.floor(wt.depth*dt):Ne=1,He=0,tt=0,ct=0}K!==null?(ze=K.x,ut=K.y,Bt=K.z):(ze=0,ut=0,Bt=0);const Et=J.convert(H.format),Qt=J.convert(H.type);let Be;H.isData3DTexture?(Xe.setTexture3D(H,0),Be=B.TEXTURE_3D):H.isDataArrayTexture||H.isCompressedArrayTexture?(Xe.setTexture2DArray(H,0),Be=B.TEXTURE_2D_ARRAY):(Xe.setTexture2D(H,0),Be=B.TEXTURE_2D),ye.activeTexture(B.TEXTURE0),ye.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,H.flipY),ye.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),ye.pixelStorei(B.UNPACK_ALIGNMENT,H.unpackAlignment);const cn=ye.getParameter(B.UNPACK_ROW_LENGTH),vt=ye.getParameter(B.UNPACK_IMAGE_HEIGHT),Ii=ye.getParameter(B.UNPACK_SKIP_PIXELS),jt=ye.getParameter(B.UNPACK_SKIP_ROWS),wr=ye.getParameter(B.UNPACK_SKIP_IMAGES);ye.pixelStorei(B.UNPACK_ROW_LENGTH,wt.width),ye.pixelStorei(B.UNPACK_IMAGE_HEIGHT,wt.height),ye.pixelStorei(B.UNPACK_SKIP_PIXELS,He),ye.pixelStorei(B.UNPACK_SKIP_ROWS,tt),ye.pixelStorei(B.UNPACK_SKIP_IMAGES,ct);const pi=A.isDataArrayTexture||A.isData3DTexture,Ui=H.isDataArrayTexture||H.isData3DTexture;if(A.isDepthTexture){const dt=Ge.get(A),Jt=Ge.get(H),On=Ge.get(dt.__renderTarget),Pt=Ge.get(Jt.__renderTarget);ye.bindFramebuffer(B.READ_FRAMEBUFFER,On.__webglFramebuffer),ye.bindFramebuffer(B.DRAW_FRAMEBUFFER,Pt.__webglFramebuffer);for(let Yt=0;Yt<Ne;Yt++)pi&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Ge.get(A).__webglTexture,Q,ct+Yt),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Ge.get(H).__webglTexture,Ae,Bt+Yt)),B.blitFramebuffer(He,tt,He+Fe,tt+Te,ze,ut,ze+Fe,ut+Te,B.DEPTH_BUFFER_BIT,B.NEAREST);ye.bindFramebuffer(B.READ_FRAMEBUFFER,null),ye.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(Q!==0||A.isRenderTargetTexture||Ge.has(A)){const dt=Ge.get(A),Jt=Ge.get(H);ye.bindFramebuffer(B.READ_FRAMEBUFFER,D),ye.bindFramebuffer(B.DRAW_FRAMEBUFFER,I);for(let On=0;On<Ne;On++)pi?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,dt.__webglTexture,Q,ct+On):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,dt.__webglTexture,Q),Ui?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Jt.__webglTexture,Ae,Bt+On):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Jt.__webglTexture,Ae),Q!==0?B.blitFramebuffer(He,tt,He+Fe,tt+Te,ze,ut,ze+Fe,ut+Te,B.COLOR_BUFFER_BIT,B.NEAREST):Ui?B.copyTexSubImage3D(Be,Ae,ze,ut,Bt+On,He,tt,Fe,Te):B.copyTexSubImage2D(Be,Ae,ze,ut,He,tt,Fe,Te);ye.bindFramebuffer(B.READ_FRAMEBUFFER,null),ye.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else Ui?A.isDataTexture||A.isData3DTexture?B.texSubImage3D(Be,Ae,ze,ut,Bt,Fe,Te,Ne,Et,Qt,wt.data):H.isCompressedArrayTexture?B.compressedTexSubImage3D(Be,Ae,ze,ut,Bt,Fe,Te,Ne,Et,wt.data):B.texSubImage3D(Be,Ae,ze,ut,Bt,Fe,Te,Ne,Et,Qt,wt):A.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,Ae,ze,ut,Fe,Te,Et,Qt,wt.data):A.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,Ae,ze,ut,wt.width,wt.height,Et,wt.data):B.texSubImage2D(B.TEXTURE_2D,Ae,ze,ut,Fe,Te,Et,Qt,wt);ye.pixelStorei(B.UNPACK_ROW_LENGTH,cn),ye.pixelStorei(B.UNPACK_IMAGE_HEIGHT,vt),ye.pixelStorei(B.UNPACK_SKIP_PIXELS,Ii),ye.pixelStorei(B.UNPACK_SKIP_ROWS,jt),ye.pixelStorei(B.UNPACK_SKIP_IMAGES,wr),Ae===0&&H.generateMipmaps===!0&&H.mipmapsAutoUpdate===!0&&B.generateMipmap(Be),ye.unbindTexture()},this.initRenderTarget=function(A){Ge.get(A).__webglFramebuffer===void 0&&Xe.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?Xe.setTextureCube(A,0):A.isData3DTexture?Xe.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?Xe.setTexture2DArray(A,0):Xe.setTexture2D(A,0),ye.unbindTexture()},this.resetState=function(){z=0,w=0,$=null,ye.reset(),j.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Xn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=ht._getDrawingBufferColorSpace(e),t.unpackColorSpace=ht._getUnpackColorSpace()}}function dh(i,e=!1){const t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,l=new Tt;l.morphTargetsRelative=o;let c=0;for(let u=0;u<i.length;++u){const h=i[u];let f=0,g=0;if(t!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const p in h.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(h.attributes[p]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(o!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const p in h.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;if(h.morphAttributes[p].length!==i[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;a[p]===void 0&&(a[p]=[]),a[p].push(h.morphAttributes[p]),g++}if(g!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of morph attributes."),null;if(e){let p;if(t)p=h.index.count;else if(h.attributes.position!==void 0)p=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,u),c+=p}}if(t){let u=0;const h=[];for(let f=0;f<i.length;++f){const g=i[f].index;for(let p=0;p<g.count;++p)h.push(g.getX(p)+u);u+=i[f].attributes.position.count}l.setIndex(h)}for(const u in r){const h=Qc(r[u]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;l.setAttribute(u,h)}for(const u in a){const h=a[u][0].length;if(h!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[u]=[];for(let f=0;f<h;++f){const g=[];for(let _=0;_<a[u].length;++_)g.push(a[u][_][f]);const p=Qc(g);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;l.morphAttributes[u].push(p)}}}return l}function Qc(i){let e,t,n,s=-1,r=0;for(let c=0;c<i.length;++c){const u=i[c];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=u.gpuType),s!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*t}const a=new e(r),o=new pn(a,t,n);let l=0;for(let c=0;c<i.length;++c){const u=i[c];if(u.isInterleavedBufferAttribute){const h=l/t;for(let f=0,g=u.count;f<g;f++)for(let p=0;p<t;p++){const _=u.getComponent(f,p);o.setComponent(f+h,p,_)}}else a.set(u.array,l);l+=u.count*t}return s!==void 0&&(o.gpuType=s),o}function Qv(i,e=1e-4){e=Math.max(e,Number.EPSILON);const t={},n=i.getIndex(),s=i.getAttribute("position"),r=n?n.count:s.count;let a=0;const o=Object.keys(i.attributes),l=[],c=new Map,u=[],h=["getX","getY","getZ","getW"],f=e*.5,g=Math.log10(1/e),p=Math.pow(10,g),_=f*p;for(let m=0;m<r;m++){const x=n?n.getX(m):m;let S="";for(let M=0,b=o.length;M<b;M++){const y=o[M],v=i.getAttribute(y),E=v.itemSize;for(let L=0;L<E;L++)S+=`${Math.trunc(v[h[L]](x)*p+_)},`}S in t?u.push(t[S]):(l.push(x),t[S]=a,u.push(a),a++)}const d=i.clone();for(const m in i.attributes)d.setAttribute(m,jc(i.attributes[m],l,c));for(const m in i.morphAttributes)d.morphAttributes[m]=i.morphAttributes[m].map(x=>jc(x,l,c));return d.setIndex(u),d}function jc(i,e,t=new Map){const n=i.isInterleavedBufferAttribute,s=n?i.data:i,r=n?s.stride:i.itemSize;let a=n?t.get(s):void 0;if(a===void 0){const l=new s.array.constructor(e.length*r);for(let c=0;c<e.length;c++)for(let u=0;u<r;u++)l[c*r+u]=s.array[e[c]*r+u];a=n?new s.constructor(l,r,s.meshPerAttribute):new i.constructor(l,i.itemSize,i.normalized,i.meshPerAttribute),a.setUsage(s.usage),n&&t.set(s,a)}const o=n?new i.constructor(a,i.itemSize,i.offset,i.normalized):a;return o.name=i.name,n||(o.gpuType=i.gpuType),o}const qs={a:6.3,b:4.75,n:2.6},xn=(i,e=0,t=1)=>Math.min(t,Math.max(e,i)),st=(i,e,t)=>i+(e-i)*t,nt=(i,e,t)=>{const n=xn((t-i)/(e-i));return n*n*(3-2*n)};function nl(i){let e=i;return()=>{e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}const $r=(i,e)=>{let t=Math.imul(i,374761393)+Math.imul(e,668265263);return t=Math.imul(t^t>>>13,1274126177),((t^t>>>16)>>>0)/4294967296};function Vn(i,e){const t=Math.floor(i),n=Math.floor(e),s=i-t,r=e-n,a=s*s*(3-2*s),o=r*r*(3-2*r);return st(st($r(t,n),$r(t+1,n),a),st($r(t,n+1),$r(t+1,n+1),a),o)*2-1}const Dl=(i,e,t=4)=>{let n=0,s=.5;for(let r=0;r<t;r++)n+=s*Vn(i,e),i=i*2.03+17.1,e=e*2.03+9.7,s*=.5;return n};function ph(i,e){const t=[];for(let s=0;s<i.length-1;s++){const r=[i[Math.max(0,s-1)],i[s],i[s+1],i[Math.min(i.length-1,s+2)]];for(let a=0;a<e;a++){const o=a/e;t.push([0,1,2].map(l=>.5*(2*r[1][l]+(r[2][l]-r[0][l])*o+(2*r[0][l]-5*r[1][l]+4*r[2][l]-r[3][l])*o*o+(3*r[1][l]-r[0][l]-3*r[2][l]+r[3][l])*o*o*o)))}}t.push(i.at(-1).slice());let n=0;return t.forEach((s,r)=>{r&&(n+=Math.hypot(s[0]-t[r-1][0],s[1]-t[r-1][1])),s[3]=n}),t}const $n=ph([[-4.75,-2.55,.5],[-4.65,-1.2,.6],[-3.95,.55,.86],[-2.35,1.72,1.08],[-.55,1.5,.92],[.75,.52,.74],[1.55,-.28,.6],[2.45,-.98,.68],[3.7,-.98,.72],[4.5,.05,.72],[4.62,1.5,.74],[4.2,3,.66],[4,4.9,.6]],12),pr=ph([[-1.15,1.2,.5],[-1.05,.2,.47],[-.85,-1,.44],[-.1,-2.05,.46],[1.2,-2.45,.5],[2.4,-2.05,.46],[3.2,-1.25,.46]],12),En={x:2.75,z:2.4,r:.98},fn={x:1.55,z:-.28,flow:[.752,-.659],half:.4},ao=new Map;function jv(i){const e=new Float64Array((i.length-1)*9);let t=0;for(let n=0;n<i.length-1;n++){const s=i[n],r=i[n+1],a=r[0]-s[0],o=r[1]-s[1];e.set([s[0],s[1],a,o,1/(a*a+o*o),s[2],r[2]-s[2],s[3],r[3]-s[3]],n*9),t=Math.max(t,s[2],r[2])}return{out:e,wide:t}}function il(i,e,t){ao.has(i)||ao.set(i,jv(i));const{out:n,wide:s}=ao.get(i);let r=1e9,a=0;for(let o=0;o<n.length;o+=9){const l=e-n[o],c=t-n[o+1];let u=(l*n[o+2]+c*n[o+3])*n[o+4];u=u<0?0:u>1?1:u;const h=l-n[o+2]*u,f=c-n[o+3]*u,g=h*h+f*f,p=r+s;if(g>p*p)continue;const _=Math.sqrt(g)-n[o+5]-n[o+6]*u;_<r&&(r=_,a=n[o+7]+n[o+8]*u)}return[r,a]}const eu=(i,e,t)=>{const n=xn(.5+.5*(e-i)/t);return st(e,i,n)-t*n*(1-n)},mh=$n.at(-1)[3],ex=pr.at(-1)[3],gh=(i,e)=>il($n,i,e)[1]/mh,tu=gh(fn.x,fn.z);function mr(i){const e=Math.abs(Math.cos(i))/qs.a,t=Math.abs(Math.sin(i))/qs.b;return Math.pow(e**qs.n+t**qs.n,-1/qs.n)}const jn=(i,e)=>mr(Math.atan2(e,i))-Math.sqrt(i*i+e*e);function Rn(i,e){const t=.05*Vn(i*2.1,e*2.1)+.025*Vn(i*5.3+9,e*5.3),[n,s]=il($n,i,e),[r,a]=il(pr,i,e),o=Math.hypot((i-En.x)*.92,e-En.z)-En.r,l=eu(n,o,.3)+t,c=r+t,u=s/mh,h=a/ex,f=1-nt(tu-.022,tu+.022,u),g=1-nt(.35,.97,h),p=nt(-.25,.25,n-r);return{sd:eu(l,c,.16),main:l,branch:c,bay:o,u,v:h,head:st(f,g,p)}}const ps=(i,e,t,n,s,r)=>r*Math.exp(-((i-t)**2+(e-n)**2)/(s*s)),hi={x:.62,z:-3.42};function Gt(i,e,t=Rn(i,e)){let n=.2+.05*Dl(i*.9,e*.9)+ps(i,e,-4.6,-3.3,1.35,1.05)+ps(i,e,-2.5,-1.15,1.15,.3)+ps(i,e,5,-2.75,1.3,.42)+ps(i,e,-4.7,2.7,1.2,.18)+ps(i,e,.75,3.3,1.1,.12)+ps(i,e,-2.1,-3.6,1.5,.35);const s=nt(1.5,.8,Math.max(Math.abs(i-hi.x),Math.abs(e-hi.z)*1.3));n=st(n,.26,s),n=st(.16,n,nt(0,.55,jn(i,e)));const r=.5*nt(.02,-.5,t.main),a=.035*Vn(i*7,e*7)+.03*Vn(i*3,e*3),o=nt(0,.12,t.v)*nt(1,.86,t.v),l=st(-.3,st(-.09,.056,t.head)+a,o)*nt(.02,-.18,t.branch),c=t.main<0?Math.min(-r,l):l;return st(n,c-.02,nt(.2,-.04,t.sd))}const Ve=k,_t=Math.PI,St=Math.PI*2,Ze=nl(348),Ue=(i,e)=>i+Ze()*(e-i),sn=i=>i[Math.floor(Ze()*i.length)],Mt=i=>new je(i);function Un(i,e,t){const n=document.createElement("canvas");return n.width=i,n.height=e,t(n.getContext("2d"),i,e),n}function Fn(i,{srgb:e=!0,repeat:t=!1,aniso:n=8}={}){const s=new fd(i);return e&&(s.colorSpace=bn),t&&(s.wrapS=s.wrapT=ua),s.anisotropy=n,s}const Rs=`
float h31(vec3 p){p=fract(p*.1031);p+=dot(p,p.zyx+31.32);return fract((p.x+p.y)*p.z);}
float n3(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
 return mix(mix(mix(h31(i),h31(i+vec3(1,0,0)),f.x),mix(h31(i+vec3(0,1,0)),h31(i+vec3(1,1,0)),f.x),f.y),
            mix(mix(h31(i+vec3(0,0,1)),h31(i+vec3(1,0,1)),f.x),mix(h31(i+vec3(0,1,1)),h31(i+vec3(1,1,1)),f.x),f.y),f.z);}
float f3(vec3 p){return n3(p)*.5+n3(p*2.03+7.1)*.27+n3(p*4.1+3.7)*.15+n3(p*8.3+1.9)*.08;}`,Ci={value:0};function Ds({stretch:i=[1,1,1],scale:e=9,bump:t=.012,vary:n=.35,moss:s=0,wet:r=0,...a}={}){const o=new zt({vertexColors:!0,roughness:.88,...a});return o.onBeforeCompile=l=>{l.uniforms.uStretch={value:new k(...i).multiplyScalar(e)},l.vertexShader=l.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vP;varying vec3 vN0;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vP=(modelMatrix*vec4(position,1.)).xyz;vN0=normalize(mat3(modelMatrix)*normal);`),l.fragmentShader=l.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vP;varying vec3 vN0;uniform vec3 uStretch;`+Rs).replace("#include <color_fragment>",`#include <color_fragment>
        float grain=f3(vP*uStretch);
        float fine=n3(vP*uStretch*7.);
        diffuseColor.rgb*=1.+${n.toFixed(3)}*(grain-.5)*2.+${(n*.35).toFixed(3)}*(fine-.5);
        float mossy=${s.toFixed(3)}*smoothstep(.35,.85,vN0.y+.55*(f3(vP*4.3)-.5));
        vec3 mossC=mix(vec3(.10,.19,.035),vec3(.27,.40,.075),grain*.7+fine*.5);
        diffuseColor.rgb=mix(diffuseColor.rgb,mossC,mossy);
        float damp=${r.toFixed(3)}*smoothstep(.13,.02,vP.y+.05*(grain-.5));
        diffuseColor.rgb*=1.-.55*damp;`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
roughnessFactor=mix(roughnessFactor,.28,damp);roughnessFactor=mix(roughnessFactor,1.,mossy);`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
        {float hh=(grain+.3*fine+mossy*.7*fine)*${t.toFixed(4)};
        vec3 dx=dFdx(-vViewPosition),dy=dFdy(-vViewPosition);
        vec3 r1=cross(dy,normal),r2=cross(normal,dx);
        float det=dot(dx,r1);
        vec3 g=sign(det)*(dFdx(hh)*r1+dFdy(hh)*r2);
        normal=normalize(abs(det)*normal-g);}`)},o.customProgramCacheKey=()=>JSON.stringify([t,n,s,r]),o}const sl=Ds({scale:5,bump:.02,vary:.42,moss:.95,wet:1,roughness:.85}),hn=Ds({scale:8,bump:.01,vary:.3,moss:.35,wet:.8,roughness:.82}),Ft=Ds({stretch:[1,6,6],scale:2.6,bump:.008,vary:.4,roughness:.72}),Ie=Ds({scale:14,bump:.003,vary:.12,roughness:.8});class Ri{constructor(){this.parts=new Map,this.stack=[new mt]}push(e=0,t=0,n=0,s=0,r=0,a=0,o=1){const l=new mt().compose(new Ve(e,t,n),new Ti().setFromEuler(new di(r,s,a,"YXZ")),o.isVector3?o:new Ve(o,o,o));return this.stack.push(this.stack.at(-1).clone().multiply(l)),this}pop(){return this.stack.pop(),this}add(e,t,n=16777215,s){const r=e.index?e.toNonIndexed():e.clone(),a=r.attributes.position.count;if(!r.attributes.color||s){const o=new Float32Array(a*3),l=new je(n),c=new Ve,u=new je;for(let h=0;h<a;h++)u.copy(l),s&&s(c.fromBufferAttribute(r.attributes.position,h),u,h),u.toArray(o,h*3);r.setAttribute("color",new pn(o,3))}r.attributes.uv||r.setAttribute("uv",new pn(new Float32Array(a*2),2));for(const o of Object.keys(r.attributes))["position","normal","uv","color"].includes(o)||r.deleteAttribute(o);return r.applyMatrix4(this.stack.at(-1)),this.parts.has(t)||this.parts.set(t,[]),this.parts.get(t).push(r),this}box(e,t,n,s,r,a=0,o=0,l=0,c=.02,u=0,h=0,f=0){return this.push(a,o,l,u,f,h),this.add(rl(n,s,r,Math.min(c,n*.45,s*.45,r*.45)),e,t),this.pop()}rod(e,t,n,s,r,a=r,o=10){const l=new Ve(...n),c=new Ve(...s),u=c.clone().sub(l),h=new mn(a,r,u.length(),o,1);h.applyQuaternion(new Ti().setFromUnitVectors(new Ve(0,1,0),u.normalize()));const f=l.add(c).multiplyScalar(.5);return h.translate(f.x,f.y,f.z),this.add(h,e,t)}ball(e,t,n,s,r,a,o=a,l=a,c=16){const u=new Mn(1,c,Math.ceil(c*.7));return u.scale(a,o,l),u.translate(n,s,r),this.add(u,e,t)}build(e){const t=new vn;for(const[n,s]of this.parts){const r=new ft(dh(s),n);r.castShadow=r.receiveShadow=!0,t.add(r)}return e?.add(t),t}}function rl(i,e,t,n){const s=new Ps(1,1,1,3,3,3),r=s.attributes.position,a=s.attributes.normal,o=new Ve,l=new Ve,c=[i/2,e/2,t/2];for(let u=0;u<r.count;u++){o.fromBufferAttribute(r,u);const h=o.toArray().map((g,p)=>Math.abs(g)>.4?Math.sign(g)*c[p]:Math.sign(g)*(c[p]-n));l.set(...h.map((g,p)=>Math.max(-c[p]+n,Math.min(c[p]-n,g)))),o.set(...h).sub(l);const f=o.length();f>1e-6&&(o.multiplyScalar(1/f),a.setXYZ(u,o.x,o.y,o.z),l.addScaledVector(o,n)),r.setXYZ(u,l.x,l.y,l.z)}return s}function dn(i,{seg:e=8,around:t=9,knots:n=.12,seed:s=0}={}){const r=new Mr(i.map(f=>new Ve(f[0],f[1],f[2])),!1,"centripetal"),a=(i.length-1)*e,o=[],l=[],c=[];let u=new Ve(1,0,.3).normalize();for(let f=0;f<=a;f++){const g=f/a,p=Math.min(i.length-2,Math.floor(g*(i.length-1))),_=g*(i.length-1)-p,d=r.getPoint(g),m=r.getTangent(g);u=u.clone().addScaledVector(m,-u.dot(m)).normalize();const x=new Ve().crossVectors(m,u),S=i[p][3]*(1-_)+i[p+1][3]*_;for(let M=0;M<=t;M++){const b=M/t*St,y=1+n*(Math.sin(b*3+g*7+s)*.6+Math.sin(b*2-g*17+s*2)*.4+Math.sin(g*31+b+s)*.35),v=d.clone().addScaledVector(u,Math.cos(b)*S*y).addScaledVector(x,Math.sin(b)*S*y);o.push(v.x,v.y,v.z),c.push(M/t,g)}}for(let f=0;f<a;f++)for(let g=0;g<t;g++){const p=f*(t+1)+g,_=p+t+1;l.push(p,p+1,_,_,p+1,_+1)}const h=new Tt;return h.setAttribute("position",new We(o,3)),h.setAttribute("uv",new We(c,2)),h.setIndex(l),h.computeVertexNormals(),h}const kt=.1,$e=128,Tn=98,ki=-$e*kt/2,Vi=-Tn*kt/2,Dt=6200,vh=.13,xh=.05,Hi=0,aa=1,Gi=2,_s=3,al=4,ms={AIR:aa,WATER:Gi,LAND:_s,SPILL:al},Lt=$e*Tn,nu=.95,Pn=(i,e)=>{const t=Math.floor((i-ki)/kt),n=Math.floor((e-Vi)/kt);return t<1||n<1||t>$e-2||n>Tn-2?-1:n*$e+t},ol=(i,e)=>{const t=i-fn.x,n=e-fn.z;return[t*fn.flow[0]+n*fn.flow[1],t*fn.flow[1]-n*fn.flow[0]]};function tx(i=7){let e=nl(i);const t=new Uint8Array(Lt),n=new Float32Array(Lt),s=new Float32Array(Lt),r=new Float32Array(Lt),a=new Float32Array(Lt),o=new Float32Array(Lt),l=new Float32Array(Lt),c=new Float32Array(Lt),u=new Float32Array(Lt),h=new Float32Array(Lt),f=new Float32Array(Lt),g=new Float32Array(Lt),p=new Float32Array(Lt),_=new Float32Array(Lt),d=new Float32Array(Lt),m=new Float32Array(Lt),x=new Float32Array(Lt),S=new Float32Array(Lt),M=new Float32Array(Lt),b=new Float32Array(Lt),y=[],v=[],E=new Uint8Array(Lt),L=[];for(let P=1;P<Tn-1;P++)for(let G=1;G<$e-1;G++){const U=P*$e+G,J=ki+(G+.5)*kt,j=Vi+(P+.5)*kt,de=Rn(J,j);if(n[U]=de.head,s[U]=Gt(J,j,de),de.sd>.02||jn(J,j)<-.12)continue;const[Pe,ne]=ol(J,j),we=Math.abs(Pe)<fn.half+.05&&Math.abs(ne)<1.4;if(we&&Math.abs(ne)>.56)continue;t[U]=1,y.push(U),a[U]=nt(.03,-.32,de.sd),r[U]=nt(-.02,.22,de.main)*nt(.05,.2,de.v)*nt(1,.88,de.v),l[U]=st(.35,1,nt(.05,-.4,de.main)),we&&L.push(U),o[U]=Math.max(nt(.75,.1,Math.abs(Pe+.25))*nt(1.1,.8,Math.abs(ne)),nt(1.05,.5,Math.hypot(J-En.x,j-En.z)/En.r)*.9),de.u<.035&&v.push(U),jn(J,j)<.05&&(E[U]=1);const ke=J-En.x,Me=j-En.z,it=Math.hypot(ke,Me)/(En.r*1.95);if(it<1&&de.u>.72){const Ct=1.15*(1-it*it)**1.2,ln=.42*nt(.14,.35,it)*(1-it*it);S[U]=-Me*Ct-ke*ln*1.6,M[U]=ke*Ct-Me*ln*1.6}}for(const P of y){let G=4;for(const U of[1,-1,$e,-$e])G+=t[P+U]*2;for(const U of[$e+1,$e-1,-$e+1,-$e-1])G+=t[P+U];b[P]=1/G}const R=new Float32Array(Dt),N=new Float32Array(Dt),O=new Float32Array(Dt),W=new Float32Array(Dt),D=new Float32Array(Dt),I=new Float32Array(Dt),z=new Float32Array(Dt),w=new Float32Array(Dt),$=new Float32Array(Dt),X=new Float32Array(Dt),ee=new Float32Array(Dt),V=new Uint8Array(Dt),le=new Uint8Array(Dt);let ve=0,Y=0,q=0,ie=1,fe=1,ce={mass:0,x:0,z:0,height:0},be={mass:0,x:0,z:0,height:0},Re=0,ue=0,De=null;const qe=.05,ae=Pn(-2.35,1.72),me=Pn(2.45,-.98);function _e(){for(const P of y){const G=r[P],U=st(l[P],.012+.75*q,G);c[P]=U*(1-.985*x[P])}}let Ce=null;function Ee(P){const G=et.length;if(!Ce){for(let J=0;J<y.length;J++)rt[J]=u[y[J]];Je.fill(0);for(let J=0;J<Ge.length;J++){const j=ye[J],de=At[J],Pe=c[y[j]],ne=c[y[de]],we=2*Pe*ne/(Pe+ne);Ge[J]=we,Je[j]+=we,Je[de]+=we}Ke(rt);let U=0;for(let J=0;J<G;J++){const j=et[J];lt[j]=Xe[y[j]]-yt[j],B[j]=lt[j]/Je[j],U+=lt[j]*B[j]}Ce={rz:U,n:0}}for(let U=0;U<P;U++){Ke(B);let J=0,j=0;for(let ne=0;ne<G;ne++)J+=B[et[ne]]*yt[et[ne]];const de=J>1e-14?Ce.rz/J:0;for(let ne=0;ne<G;ne++){const we=et[ne];rt[we]+=de*B[we];const ke=lt[we]-=de*yt[we];j+=ke*ke/Je[we]}const Pe=Ce.rz>1e-14?j/Ce.rz:0;for(let ne=0;ne<G;ne++){const we=et[ne];B[we]=lt[we]/Je[we]+Pe*B[we]}if(Ce.rz=j,++Ce.n>420||j<1e-6){for(let ne=0;ne<y.length;ne++)u[y[ne]]=rt[ne];return Ce=null,!0}}return!1}function Ke(P){yt.fill(0);for(let G=0;G<Ge.length;G++){const U=ye[G],J=At[G],j=Ge[G]*(P[U]-P[J]);yt[U]+=j,yt[J]-=j}}const Oe=new Int32Array(Lt).fill(-1);y.forEach((P,G)=>Oe[P]=G);const et=Int32Array.from(y.filter(P=>!E[P]&&(t[P+1]||t[P-1]||t[P+$e]||t[P-$e])),P=>Oe[P]),rt=new Float64Array(y.length),lt=new Float64Array(y.length),B=new Float64Array(y.length),yt=new Float64Array(y.length),Je=new Float64Array(y.length),gt=y.flatMap(P=>[1,$e].filter(G=>t[P+G]).map(G=>[P,P+G])),ye=Int32Array.from(gt,P=>Oe[P[0]]),At=Int32Array.from(gt,P=>Oe[P[1]]),Ge=new Float64Array(gt.length),Xe=new Float32Array(Lt);for(const P of v)Xe[P]=qe*10/v.length;function C(){for(const P of y){const G=c[P],U=Pe=>t[P+Pe]?2*G*c[P+Pe]/(G+c[P+Pe])*(u[P]-u[P+Pe]):0,J=st(1,.25+.55*q,r[P]),j=16*a[P]/J;h[P]=(U(1)-U(-1))/2*j+S[P],f[P]=(U($e)-U(-$e))/2*j+M[P];const de=Math.hypot(h[P],f[P]);de>1.5&&(h[P]*=1.5/de,f[P]*=1.5/de)}}function T(P,G){for(let U=0;U<y.length;U++){const J=y[U],j=J-$e,de=J+$e;G[J]=(P[J]*4+(P[J-1]+P[J+1]+P[j]+P[de])*2+P[j-1]+P[j+1]+P[de-1]+P[de+1])*b[J]}}function Z(){g.fill(0);for(let P=0;P<Dt;P++)if(V[P]===Gi){const G=Pn(R[P],O[P]);G>=0&&(g[G]+=le[P]?.25:X[P]>0?.45:1)}T(g,p),T(p,d),T(d,_);for(const P of y){const G=nt(3.4,5.4,p[P]);let U=o[P];for(const j of[1,-1,$e,-$e])m[P+j]*nu>U&&(U=m[P+j]*nu);m[P]=U*G;const J=nt(.25,.6,m[P]);x[P]+=(J-x[P])*.06,x[P]<1e-4&&(x[P]=0)}}function pe(){let P=0;for(const G of L){const U=J=>t[G+J]?2*c[G]*c[G+J]/(c[G]+c[G+J])*(u[G]-u[G+J]):0;P+=((U(1)-U(-1))*fn.flow[0]+(U($e)-U(-$e))*fn.flow[1])/2}return P/Math.max(1e-6,u[ae]-u[me])}function oe(){ue=0;for(let U=0;U<Dt;U++)if(!le[U]&&(V[U]===Gi||V[U]===aa)){const J=Pn(R[U],O[U]);J>=0&&t[J]&&n[J]>.5&&r[J]<.5&&x[J]<.5&&ue++}const P={mass:0,x:0,z:0,height:0},G={mass:0,x:0,z:0,height:0};for(const U of y){if(x[U]<.5)continue;const J=U%$e,j=U/$e|0,de=ki+(J+.5)*kt,Pe=Vi+(j+.5)*kt,ne=de>1.5&&Pe>1.15?G:ol(de,Pe)[0]<.7?P:null;ne&&(ne.mass+=p[U],ne.x+=de*p[U],ne.z+=Pe*p[U],ne.height=Math.max(ne.height,ge(U)))}for(const U of[P,G])U.mass&&(U.x/=U.mass,U.z/=U.mass);ce=P,be=G}const ge=P=>.3*(1-Math.exp(-Math.max(0,_[P]-1.6)/9)),xe=P=>q*vh*n[P]-q*xh*(1-n[P]);function se(P,G,U,J,j,de,Pe,ne){V[P]=aa,R[P]=G,N[P]=U,O[P]=J,W[P]=j,D[P]=de,I[P]=Pe,$[P]=0,X[P]=0,z[P]=e()*6.283,w[P]=e()*6.283,ee[P]=e(),le[P]=ne}function re(){for(let G=0;G<Dt;G++){const U=(ve+G)%Dt;if(V[U]===Hi)return ve=U+1,U}let P=-1;for(let G=0;G<Dt;G++)V[G]===_s&&(P<0||$[G]>$[P])&&(P=G);return P}function Se(P){Y+=P,Z();const G=nt(.66,.44,ie/fe);q+=xn(G-q,-.08*P,.22*P),_e(),Ee(24)&&(ie=pe()),C();for(let U=0;U<Dt;U++){const J=V[U];if(!J)continue;if($[U]+=P,X[U]>0&&(X[U]-=P),J===_s){$[U]>26&&(V[U]=Hi);const bt=Pn(R[U],O[U]);bt>=0&&t[bt]&&xe(bt)>s[bt]+.03&&(V[U]=Gi);continue}if(J===al){D[U]-=3.2*P,R[U]+=W[U]*P,N[U]+=D[U]*P,O[U]+=I[U]*P,N[U]<-2.6&&(V[U]=Hi);continue}if(J===aa){const bt=Y*2.6+z[U];W[U]+=(.16*Math.sin(bt)+.1-W[U])*1.6*P,I[U]+=(.16*Math.cos(bt*.83)+.05-I[U])*1.6*P,D[U]+=(-.95-.35*ee[U]-D[U])*2.4*P,R[U]+=W[U]*P,N[U]+=D[U]*P,O[U]+=I[U]*P,z[U]+=P*.6;const Kt=Pn(R[U],O[U]);if(Kt<0||jn(R[U],O[U])<0){N[U]<-2.6&&(V[U]=Hi);continue}const Yn=Math.max(s[Kt],t[Kt]?xe(Kt)+ge(Kt):-9);N[U]<=Yn+.01&&(V[U]=t[Kt]&&xe(Kt)>s[Kt]+.012?Gi:_s,N[U]=Yn,$[U]=0);continue}const j=Pn(R[U],O[U]);if(j<0){V[U]=Hi;continue}if(E[j]){V[U]=al,W[U]=h[j]*.3,I[U]=.55+.25*ee[U],D[U]=0;continue}if(le[U]&&$[U]>75){V[U]=Hi;continue}const de=(R[U]-ki)/kt-.5,Pe=(O[U]-Vi)/kt-.5,ne=Math.floor(Pe)*$e+Math.floor(de),we=de-Math.floor(de),ke=Pe-Math.floor(Pe);let Me=st(st(h[ne],h[ne+1],we),st(h[ne+$e],h[ne+$e+1],we),ke),it=st(st(f[ne],f[ne+1],we),st(f[ne+$e],f[ne+$e+1],we),ke);const Ct=X[U]>0;let ln=Ct?1:1-x[j];!le[U]&&!Ct&&(ln*=1-.62*o[j]*(h[j]||f[j]?1:0)*nt(.6,2.4,p[j]));const Ns=(le[U]?.05:.13)*(1-x[j]);Me=Me*ln+Ns*Math.sin(Y*1.3+z[U]*3),it=it*ln+Ns*Math.cos(Y*1.1+z[U]*5);const Qi=Math.max(0,p[j]-6.8);if(Qi>0){const bt=(t[j+1]?p[j+1]:40)-(t[j-1]?p[j-1]:40),Kt=(t[j+$e]?p[j+$e]:40)-(t[j-$e]?p[j-$e]:40),Yn=Math.min(.09,.02*Qi);Me-=xn(bt,-6,6)*Yn,it-=xn(Kt,-6,6)*Yn}if(De){const bt=R[U]-De.x,Kt=O[U]-De.z,Yn=bt*De.fx+Kt*De.fz,Is=bt*De.fz-Kt*De.fx,Ni=Math.hypot(Yn/De.long,Is/De.wide);if(Ni<1){const Us=(1-Ni)*2.6+.15,Fs=Is<0?-1:1;Me+=De.fz*Fs*Us,it-=De.fx*Fs*Us}}const ji=R[U]+Me*P,Di=O[U]+it*P,es=bt=>bt>=0&&t[bt]&&(!r[bt]||xe(bt)>s[bt]+.005||r[bt]<.4);es(Pn(ji,Di))?(R[U]=ji,O[U]=Di):es(Pn(ji,O[U]))?R[U]=ji:es(Pn(R[U],Di))&&(O[U]=Di),w[U]+=P*(Me*.8-it*.6)*(1-x[j])*(ee[U]>.5?1:-1),N[U]=xe(j)+ge(j)*(.35+.65*ee[U])+.004}Re+=P,Re>.25&&(Re=0,oe())}function F(){e=nl(i);for(const P of[u,h,f,g,p,_,m,x])P.fill(0);for(V.fill(Hi),ve=Y=q=Re=0,De=null,_e(),Ce=null;!Ee(50););C(),Z(),fe=ie=pe(),oe()}return F(),{wet:t,head:n,floor:s,side:r,vx:h,vz:f,dens:p,soft:_,jam:x,px:R,py:N,pz:O,spin:z,heading:w,age:$,lift:ee,state:V,step:Se,reset:F,cellOf:Pn,pile:ge,level:xe,get raise(){return q},get open(){return ie/fe},get isle(){return ce},get raft(){return be},get coming(){return ue},get time(){return Y},set bow(P){De=P},spawn(P,G,U,J=0,j=0,de=0,Pe=0){const ne=re();return ne<0?!1:(se(ne,P,G,U,J,j,de,Pe),!0)},scatter(P){for(let G=0;G<P;G++){const U=y[Math.floor(e()*y.length)],J=re();if(J<0)return;const j=ki+(U%$e+e())*kt,de=Vi+(Math.floor(U/$e)+e())*kt;se(J,j,0,de,0,0,0,1),V[J]=r[U]>.5?_s:Gi,N[J]=V[J]===_s?s[U]:0,$[J]=e()*20}},rake(P,G,U,J,j=.6){let de=0;for(let Pe=0;Pe<Dt;Pe++){if(V[Pe]!==Gi)continue;const ne=Math.hypot(R[Pe]-P,O[Pe]-G);if(ne>j)continue;const we=1-nt(j*.45,j,ne);X[Pe]=1.6;const ke=Pn(R[Pe]+U*we,O[Pe]+J*we);ke>=0&&t[ke]&&(R[Pe]+=U*we,O[Pe]+=J*we),de++}return de}}}const nx=190,ix=560;function _h(i,e,t){const n=[],s=[];for(let a=0;a<=i;a++)for(let o=0;o<e;o++){const l=o/e*St,c=a/i*mr(l),u=Math.cos(l)*c,h=Math.sin(l)*c;n.push(u,t(u,h),h)}for(let a=0;a<i;a++)for(let o=0;o<e;o++){const l=a*e+o,c=a*e+(o+1)%e;s.push(l,c,l+e,c,c+e,l+e)}const r=new Tt;return r.setAttribute("position",new We(n,3)),r.setIndex(s),r}const Mh=[[2.75,.95],[2.35,1.12],[1.86,1.28],[1.42,1.62],[1.2,2.06],[1.12,2.52],[.85,2.95],[.42,3.24],[.36,-1.35],[.12,-1.02]],ll=(i,e,t=.24)=>Mh.some(n=>Math.hypot(i-n[0],e-n[1])<t),Nl=(i,e,t=0)=>Math.abs(i-hi.x)<1.02+t&&e>hi.z-.72-t&&e<hi.z+.75+t,_a=(i,e,t=0)=>{const[n,s]=ol(i,e);return Math.abs(n)<.46+t&&Math.abs(s)<1.65+t};function sx(i){const e=[],t=_h(nx,ix,(_,d)=>{const m=Rn(_,d);return e.push(m),Gt(_,d,m)});t.computeVertexNormals();const n=t.attributes.position,s=new Float32Array(n.count*3),r=Mt(0),a=Mt("#4f9a35"),o=Mt("#8fc049"),l=Mt("#2f7a45"),c=Mt("#a9a58e"),u=Mt("#8b9a96"),h=Mt("#3f7d6e");for(let _=0;_<n.count;_++){const d=n.getX(_),m=n.getZ(_),x=e[_],S=Dl(d*1.1+4,m*1.1,3);r.copy(a).lerp(S>0?o:l,Math.min(1,Math.abs(S)*2.4)),r.lerp(c,nt(.17,.04,x.sd)*.75),r.lerp(u,nt(.06,-.06,x.sd)),r.lerp(h,nt(-.1,-.45,x.main)),ll(d,m,.3)&&r.lerp(c,.45),(_a(d,m,.12)||Nl(d,m,.08))&&r.multiplyScalar(.62),r.toArray(s,_*3)}t.setAttribute("color",new pn(s,3));const f=Ds({scale:6,bump:.022,vary:.42,roughness:.95}),g=f.onBeforeCompile;f.onBeforeCompile=_=>{g(_),_.uniforms.uTime=Ci,_.fragmentShader=_.fragmentShader.replace("uniform vec3 uStretch;","uniform vec3 uStretch;uniform float uTime;").replace("float damp=",`if(vP.y<.085){
          // river pebbles
          vec2 g=vP.xz*13.;vec2 id=floor(g);float best=9.;float tone=0.;
          for(int a=-1;a<2;a++)for(int b=-1;b<2;b++){vec2 o=id+vec2(float(a),float(b));
            float h=h31(vec3(o,3.)),h2=h31(vec3(o,8.));
            float d=length((g-o-vec2(h,h2)*.8)*vec2(1.,.8+h*.5));if(d<best){best=d;tone=h2;}}
          float k=smoothstep(.085,.015,vP.y);
          diffuseColor.rgb*=mix(1.,mix(.5,1.35,smoothstep(.75,.2,best))*(.7+.65*tone),k);
          grain+=k*smoothstep(.75,.1,best)*1.6;
          vec2 cp=vP.xz*2.6;
          float c1=abs(n3(vec3(cp+uTime*.23,uTime*.28))-.5),c2=abs(n3(vec3(cp*1.7-uTime*.2,uTime*.33+4.))-.5);
          diffuseColor.rgb+=vec3(.34,.46,.32)*pow(clamp(1.-(c1+c2)*2.6,0.,1.),5.)*smoothstep(.0,-.12,vP.y);
        }
        float damp=`)},f.customProgramCacheKey=()=>"terrain";const p=new ft(t,f);return p.receiveShadow=!0,i.add(p),p}function Ys(i,e,t,n,s,r,a,o,l,c=sl){const u=new Al(1,5),h=u.attributes.position,f=new Ve,g=[0,1,2,3,4].map(_=>{const d=Vn(l*3.1+_*5.7,1.3)*3.2,m=Vn(l*1.7,_*3.3)*.9;return[new Ve(Math.cos(d)*Math.cos(m),Math.sin(m)+.25,Math.sin(d)*Math.cos(m)).normalize(),.66+.2*Vn(_*9.1,l)]});for(let _=0;_<h.count;_++){f.fromBufferAttribute(h,_);const d=1+.2*Vn(f.x*1.4+l*7,f.y*1.4+f.z*1.1)+.07*Vn(f.x*4+l,f.z*4+f.y*3);f.multiplyScalar(d);for(const[m,x]of g){const S=f.dot(m)-x;S>0&&f.addScaledVector(m,-S*.82)}h.setXYZ(_,f.x,f.y,f.z)}u.deleteAttribute("normal"),u.deleteAttribute("uv");const p=Qv(u,1e-4);p.computeVertexNormals(),i.push(e,t,n,l*2.4,Ue(-.12,.12),Ue(-.12,.12),new Ve(s,r,a)),i.add(p,c,o,(_,d)=>d.multiplyScalar(.72+.3*xn(_.y+.5))),i.pop()}function rx(i){const e=new Ri,t=["#8c9a9c","#7c8b90","#9aa39d","#6e7f86","#a3a99f"];let n=1;for(const[a,o]of[[$n,2],[pr,3]])for(let l=3;l<a.length-3;l+=o)for(const c of[-1,1]){const u=a[l-1],h=a[l+1],f=Math.hypot(h[0]-u[0],h[1]-u[1]),g=a[l][2]+Ue(.02,.14),p=a[l][0]+c*-(h[1]-u[1])*g/f,_=a[l][1]+c*(h[0]-u[0])*g/f,d=Rn(p,_);if(d.sd<-.04||jn(p,_)<.12||_a(p,_,.05)||Ze()<.2||Nl(p,_,-.05))continue;const m=Ue(.1,.2)*(Ze()<.18?1.5:1);Ys(e,p,Gt(p,_,d)-.02,_,m*Ue(1,1.45),m*Ue(.65,.95),m*Ue(.9,1.3),sn(t),n++)}for(let a=0;a<13;a++){const o=.35+a/13*4.4,l=En.x+Math.cos(o)*(En.r+.13)*1.08,c=En.z+Math.sin(o)*(En.r+.13),u=Rn(l,c);if(u.sd<0||jn(l,c)<.12)continue;const h=Ue(.09,.18);Ys(e,l,Gt(l,c,u),c,h*1.3,h*.8,h,sn(t),n++)}for(const[a,o,l,c,u,h]of[[-5.15,.55,-3,.62,.78,.5],[-4.55,.62,-3.35,.6,.95,.42],[-3.95,.5,-3.1,.5,.72,.46],[-4.72,1.32,-3.42,.42,.5,.34],[-5.3,.35,-2.35,.36,.42,.42],[-3.98,.35,-2.5,.32,.36,.38],[-3.45,.4,-3.45,.4,.4,.36],[-4.75,.42,-2.92,.34,.3,.26]])Ys(e,a,o,l,c,u,h,sn(t),n++);for(const[a,o,l]of[[-.35,3.05,.3],[-.72,3.2,.18],[5.35,.35,.24],[-3.3,3.2,.24],[2.85,-3.3,.32],[3.25,-3.1,.2],[.5,1.95,.17],[-2,.25,.2]])jn(a,o)>.25&&Ys(e,a,Gt(a,o)+l*.18,o,l*1.2,l,l,sn(t),n++);const s=e.build(i),r=new Ri;for(const[a,o]of Mh){const l=Gt(a,o);Rn(a,o).sd<.08||Ys(r,a,l+.012,o,Ue(.15,.19),.05,Ue(.12,.15),"#b3b8b0",n++,hn)}return r.build(i),s}const Qr=(i,e,t,n,s=!1)=>{const r=new Ea(e,t,n.length),a=new Ot;return n.forEach((o,l)=>{a.position.set(...o.p),a.rotation.set(o.rx||0,o.ry||0,o.rz||0,"YXZ"),a.scale.set(...o.s.length?o.s:[o.s,o.s,o.s]),a.updateMatrix(),r.setMatrixAt(l,a.matrix),o.c&&r.setColorAt(l,o.c)}),r.receiveShadow=!0,r.castShadow=s,i.add(r),r};function iu(i,e){return i.onBeforeCompile=t=>{t.uniforms.uTime=Ci,t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
uniform float uTime;varying float vUp;`).replace("#include <begin_vertex>",`#include <begin_vertex>
        vUp=position.y;
        {vec3 w=instanceMatrix[3].xyz;float g=sin(uTime*1.7+w.x*1.3+w.z*.9)+.5*sin(uTime*3.9+w.x*4.);
        transformed.x+=g*${e.toFixed(3)}*position.y*position.y;}`),t.fragmentShader=t.fragmentShader.replace("#include <common>",`#include <common>
varying float vUp;`).replace("#include <color_fragment>",`#include <color_fragment>
diffuseColor.rgb*=mix(.5,1.22,smoothstep(0.,.9,vUp));`)},i.customProgramCacheKey=()=>"windy"+e,i}function ax(i){const e=[],t=[];for(let p=0;p<4;p++){const _=p/4*St+.4,d=.32+.12*p,m=Math.cos(_),x=Math.sin(_),S=e.length/3;for(const[M,b]of[[0,.085],[.5,.07],[1,0]]){const y=.1+d*M*M,v=M*(.95-.12*p);e.push(m*y-x*b,v,x*y+m*b),b&&e.push(m*y+x*b,v,x*y-m*b)}t.push(S,S+1,S+2,S+1,S+3,S+2,S+2,S+3,S+4)}const n=new Tt;n.setAttribute("position",new We(e,3)),n.setAttribute("normal",new We(e.map((p,_)=>_%3===1?1:0),3)),n.setIndex(t);const s=[],r=Mt("#4f9c2e"),a=Mt("#a3cf4e"),o=Mt("#2e7f46");for(let p=0;p<6e4&&s.length<21e3;p++){const _=Ze()*St,d=Math.sqrt(Ze())*mr(_),m=Math.cos(_)*d,x=Math.sin(_)*d;if(jn(m,x)<.09)continue;const S=Rn(m,x);if(S.sd<.055||ll(m,x,.19)||Nl(m,x,.04)||_a(m,x,.02)||m<-3.6&&x<-2.3&&Ze()<.7)continue;const M=Dl(m*1.1+4,x*1.1,3),b=.75+.5*Vn(m*2.3,x*2.3),y=Ue(.07,.125)*b*(S.sd<.3?1.35:1);s.push({p:[m,Gt(m,x,S)-.008,x],ry:Ze()*St,s:[y,y*Ue(.85,1.3),y],c:r.clone().lerp(M>0?a:o,xn(Math.abs(M)*2.4+Ue(-.1,.25))).multiplyScalar(Ue(.86,1.14))})}Qr(i,n,iu(new zt({side:Nt,roughness:.8}),.35),s);const l=new Mn(1,7,5),c=[],u=[],h=[],f=(p,_,d,m,x,S,M)=>{const b=Gt(p,_),y=Ue(-.03,.03),v=Ue(-.03,.03);h.push({p:[p,b,_],ry:Ze()*6,s:[.045,d,.045],c:Mt("#4e9440")});const E=Ze()*6;for(let L=0;L<M;L++){const R=E+L/M*St;c.push({p:[p+y+Math.cos(R)*m*.75,b+d,_+v+Math.sin(R)*m*.75],ry:-R,rz:.32,s:[m*.72,m*.16,m*.42],c:Mt(x).multiplyScalar(Ue(.9,1.1))})}u.push({p:[p+y,b+d+m*.12,_+v],s:m*.3,c:Mt(S)})};for(const[p,_,d,m,x,S,M]of[[-.2,2.75,15,"#fffdf4","#ffc93a",.042,.13],[-3.6,2.9,14,"#fff6d2","#ffb52e",.04,.13],[1.9,3.5,12,"#fffdf4","#ffc93a",.042,.13],[-1.9,-.35,12,"#ffe06a","#f19a1f",.036,.12],[5.45,1.55,12,"#ffe06a","#f19a1f",.038,.13],[.2,2.35,8,"#ffe06a","#f19a1f",.036,.11],[-1.6,3,13,"#8f86ea","#ffe06a",.05,.2],[1.55,1.15,7,"#8f86ea","#ffe06a",.048,.2],[3.7,3.35,7,"#8f86ea","#ffe06a",.05,.21],[-5.3,-.4,9,"#8f86ea","#ffe06a",.05,.22],[-3.16,-3.72,18,"#a39aff","#ffe06a",.055,.2],[2.12,-3.8,16,"#fff6d2","#ffb52e",.045,.16]])for(let b=0;b<d;b++){const y=Ze()*St,v=Math.sqrt(Ze())*.55,E=p+Math.cos(y)*v,L=_+Math.sin(y)*v*.8;jn(E,L)<.12||Rn(E,L).sd<.07||ll(E,L,.2)||_a(E,L)||f(E,L,M*Ue(.8,1.25),S*Ue(.85,1.15),m,x,5)}const g=new zt({roughness:.75});Qr(i,l,g,c),Qr(i,l,g,u),Qr(i,n,iu(new zt({side:Nt,roughness:.8}),.12),h)}function ox(i){const n=Un(4096,256,S=>{S.fillStyle="#17606e",S.fillRect(0,0,4096,256);const M=64;S.lineWidth=2.6;for(let b=0;b<5;b++)for(let y=-1;y<=4096/M;y++){const v=y*M+(b%2?M/2:0),E=256-b*21;S.fillStyle="#12505f",S.beginPath(),S.arc(v,E,M/2,_t,St),S.fill();for(let L=M/2;L>5;L-=8.5)S.strokeStyle=`rgba(122,214,208,${.8-b*.12})`,S.beginPath(),S.arc(v,E,L-1,_t,St),S.stroke()}for(let b=0;b<22;b++){const y=(b+.5)/22*4096+Ue(-30,30),v=Ue(50,105),E=Ue(11,19);S.save(),S.translate(y,v),S.rotate(Ze()*6);for(let L=0;L<5;L++)S.rotate(St/5),S.fillStyle="#ffe2a8",S.beginPath(),S.moveTo(0,0),S.bezierCurveTo(-E*.75,-E*.5,-E*.55,-E*1.15,-E*.12,-E*1.05),S.lineTo(0,-E*.9),S.lineTo(E*.12,-E*1.05),S.bezierCurveTo(E*.55,-E*1.15,E*.75,-E*.5,0,0),S.fill();S.restore()}}),s=Fn(n,{repeat:!0}),r=[[-.02,-.16,0,"#dddddd"],[0,.06,0,"#ffffff"],[.02,.15,0,"#ffffff"],[.05,.2,0,"#ffffff"],[.1,.225,0,"#ffffff"],[.16,.2,0,"#ffffff"],[.19,.16,0,"#ffffff"],[.19,.08,.02,"#ffffff"],[.17,-.08,.22,"#ffffff"],[.08,-.3,.55,"#f0f0f0"],[-.09,-.5,.86,"#d0d0d0"],[-.22,-.6,.99,"#b0b0b0"],[-.36,-.67,0,"#909090"],[-.46,-.75,0,"#808080"],[-.42,-.88,0,"#a0a0a0"],[-.4,-.95,0,"#808080"],[-.8,-.96,0,"#606060"]],a=(S,M)=>nt(.62,.36,Math.hypot(Math.cos(S)*M-4.05,Math.sin(S)*M-4.05)),o=(S,M,b)=>S>-.07?st(S,-.07-Math.max(0,.12-Math.abs(M-.1))*.1,b):S,l=480,c=[],u=[],h=[],f=[],g=Mt(0);for(let S=0;S<=l;S++){const M=S/l*St,b=Math.cos(M),y=Math.sin(M),v=mr(M),E=a(M,v);for(const[L,R,N,O]of r)c.push(b*(v+L),o(R,L,E),y*(v+L)),u.push(S/l*4,1-N),g.set(O).toArray(h,h.length)}const p=r.length;for(let S=0;S<l;S++)for(let M=0;M<p-1;M++){const b=S*p+M,y=b+p;f.push(b,b+1,y,y,b+1,y+1)}const _=new Tt;_.setAttribute("position",new We(c,3)),_.setAttribute("uv",new We(u,2)),_.setAttribute("color",new We(h,3)),_.setIndex(f),_.computeVertexNormals();const d=new Zd({vertexColors:!0,map:s,roughness:.34,clearcoat:1,clearcoatRoughness:.09,side:Nt}),m=new ft(_,d);m.castShadow=m.receiveShadow=!0,i.add(m);const x=new zt({color:"#ffd07a",metalness:.85,roughness:.3,emissive:"#7a4a12",emissiveIntensity:.35});for(const[S,M,b]of[[.105,.212,.036],[-.44,-.725,.02]]){const y=new Mr(Array.from({length:240},(E,L)=>{const R=L/240*St,N=mr(R);return new Ve(Math.cos(R)*(N+S),o(M,S,a(R,N))-(M>0?a(R,N)*.05:0),Math.sin(R)*(N+S))}),!0),v=new ft(new Cl(y,480,b,8,!0),x);v.castShadow=!0,i.add(v)}}function lx(i){const e=`
  vec3 sky(vec3 d){
    float h=d.y;
    vec3 top=vec3(.20,.50,.60),mid=vec3(.50,.75,.76),low=vec3(.79,.88,.85);
    vec3 c=mix(low,mid,smoothstep(-.02,.22,h));c=mix(c,top,smoothstep(.15,.8,h));
    float s=max(0.,dot(normalize(d),normalize(vec3(-.72,.30,-.62))));
    return c+vec3(1.,.72,.60)*(pow(s,5.)*.26+pow(s,30.)*.18);}`,t=`
      #include <tonemapping_fragment>
      #include <colorspace_fragment>`,n=new ft(new Mn(60,48,32),new Vt({side:rn,depthWrite:!1,vertexShader:"varying vec3 vD;void main(){vD=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 vD;${e}void main(){gl_FragColor=vec4(sky(normalize(vD)),1.);${t}
      }`}));n.renderOrder=-10,i.add(n);const s=new vn;[[27,8.6,0],[22,6.2,1],[17.5,3.9,2]].forEach(([a,o,l])=>{const c=new ft(new mn(a,a,o,128,1,!0).translate(0,o/2-1,0),new Vt({side:rn,transparent:!0,depthWrite:!1,uniforms:{uI:{value:l}},vertexShader:"varying vec2 vU;varying vec3 vP;void main(){vU=uv;vP=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 vU;varying vec3 vP;uniform float uI;${Rs}${e}
        void main(){
          vec2 q=normalize(vP.xz)*(2.1+uI*.7)+uI*5.3;
          float ridge=.22+.95*pow(f3(vec3(q*1.5,uI)),1.35);
          float pines=(uI*.016+.006)*n3(vec3(normalize(vP.xz)*(150.+uI*60.),2.))*smoothstep(.25,.75,n3(vec3(q*14.,3.)))+.02*(n3(vec3(q*18.,5.))-.5);
          float top=ridge+pines;
          float a=smoothstep(top+.006,top-.006,vU.y);
          vec3 ink=mix(vec3(.30,.58,.62),vec3(.10,.36,.38),uI*.5);
          vec3 mistC=sky(normalize(vec3(vP.x,.6,vP.z)));
          float rise=smoothstep(.03,top+.05,vU.y+.10*(f3(vec3(q*2.,vU.y*3.))-.5));
          float wash=.9+.2*f3(vec3(q*7.,vU.y*22.));
          float s=max(0.,dot(normalize(vP*vec3(1.,.2,1.)),normalize(vec3(-.72,.0,-.62))));
          vec3 c=mix(mistC,ink*wash,rise*(.80+.1*uI))+vec3(.9,.45,.32)*pow(s,5.)*.20;
          gl_FragColor=vec4(c,a*smoothstep(.0,.16,vU.y));${t}
        }`}));c.renderOrder=-8+l,s.add(c)}),i.add(s);const r=new ft(new wa(40,96).rotateX(-_t/2),new Vt({uniforms:{uTime:Ci,uFall:{value:new Ve(4.2,0,4.42)}},vertexShader:"varying vec3 vW;void main(){vW=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(vW,1.);}",fragmentShader:`varying vec3 vW;uniform float uTime;uniform vec3 uFall;${Rs}${e}
      void main(){
        vec3 v=normalize(vW-cameraPosition);
        float r=length(vW.xz-uFall.xz),R=length(vW.xz);
        float ring=sin(r*15.-uTime*6.)*exp(-r*1.1);
        vec3 c=mix(vec3(.13,.45,.49),vec3(.42,.70,.70),smoothstep(5.,17.,R));
        float s=max(0.,dot(normalize(vec3(vW.x,0.,vW.z)),normalize(vec3(-.72,0.,-.62))));
        c+=vec3(.75,.42,.32)*pow(s,3.)*smoothstep(6.,17.,R)*.34;
        // long calm glints
        float g=n3(vec3(vW.x*.55+uTime*.05,vW.z*3.4,uTime*.10));
        c+=vec3(.55,.75,.70)*smoothstep(.70,.98,g)*.16*smoothstep(4.,9.,R);
        vec2 q=vec2(vW.x/6.1,vW.z/4.6);float e=pow(pow(abs(q.x),2.6)+pow(abs(q.y),2.6),1./2.6);
        c=mix(c,vec3(.03,.17,.21),.75*smoothstep(1.42,.86,e));
        c+=ring*.09+vec3(.9)*smoothstep(.36,.05,r)*.4;
        c=mix(c,sky(normalize(vec3(v.x,.02,v.z))),smoothstep(13.,26.,R));
        gl_FragColor=vec4(c,1.);${t}
      }`}));return r.position.y=-.97,r.renderOrder=-9,i.add(r),{dome:n,pool:r}}function cx(i=256){const e=Array.from({length:26},()=>{const n=2+Math.floor(Ze()*13),s=Ze()*6.28;return[Math.round(Math.cos(s)*n),Math.round(Math.sin(s)*n),Ze()*6.28,1/(n+1.5)]}),t=Un(i,i,n=>{const s=n.createImageData(i,i);for(let r=0;r<i;r++)for(let a=0;a<i;a++){let o=0,l=0;for(const[u,h,f,g]of e){const p=Math.cos((u*a+h*r)/i*6.28318+f)*g*.34;o+=p*u,l+=p*h}const c=(r*i+a)*4;s.data[c]=128+o*34,s.data[c+1]=128+l*34,s.data[c+2]=255,s.data[c+3]=255}n.putImageData(s,0,0)});return Fn(t,{srgb:!1,repeat:!0})}function ux(){const t=new Uint16Array(537600);for(let s=0;s<320;s++)for(let r=0;r<420;r++){const a=ki+(r+.5)/420*$e*kt,o=Vi+(s+.5)/320*Tn*kt,l=Rn(a,o),c=(s*420+r)*4;t[c]=Jo.toHalfFloat(Gt(a,o,l)),t[c+1]=Jo.toHalfFloat(l.sd)}const n=new lr(t,420,320,An,Wt);return n.magFilter=n.minFilter=nn,n.needsUpdate=!0,n}const Ma=`
uniform sampler2D uField,uPack,uShore;
vec2 gridUv(vec2 p){return (p-vec2(${ki.toFixed(3)},${Vi.toFixed(3)}))/vec2(${($e*kt).toFixed(3)},${(Tn*kt).toFixed(3)});}`;function hx(i,e){const t=new lr(new Uint16Array($e*Tn*4),$e,Tn,An,Wt),n=new lr(new Uint16Array($e*Tn*4),$e,Tn,An,Wt);for(const M of[t,n])M.magFilter=M.minFilter=nn;const s=new on(1024,640,{type:Wt,samples:2}),r={uField:{value:t},uPack:{value:n},uShore:{value:ux()},uMirror:{value:s.texture},uMirrorM:{value:new mt},uRipple:{value:cx()},uTime:Ci},a=_h(90,300,()=>0);a.setAttribute("normal",new We(a.attributes.position.array.map((M,b)=>b%3===1?1:0),3));const o=new zt({color:16777215,roughness:.07,metalness:0,transparent:!0,depthWrite:!1,envMapIntensity:0});o.onBeforeCompile=M=>{Object.assign(M.uniforms,r),M.vertexShader=M.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vW;varying vec4 vM;uniform mat4 uMirrorM;${Ma}`).replace("#include <begin_vertex>",`vec3 transformed=position;transformed.y=texture2D(uField,gridUv(position.xz)).x;
        vW=transformed;vM=uMirrorM*vec4(transformed,1.);`),M.fragmentShader=M.fragmentShader.replace("#include <common>",`#include <common>
        varying vec3 vW;varying vec4 vM;uniform sampler2D uMirror,uRipple;uniform float uTime;${Ma}${Rs}
        vec3 waterN;float fres;float depth;`).replace("#include <color_fragment>",`vec2 uv=gridUv(vW.xz);
        vec4 fd=texture2D(uField,uv);vec4 pk=texture2D(uPack,uv);vec4 sh=texture2D(uShore,uv);
        depth=vW.y-sh.x;
        if(depth<.0||length(vW.xz)>40.)discard;
        vec2 vel=clamp(fd.zw,-1.,1.);
        // two-phase flow map, so ripples travel with the simulated current
        float ph=fract(uTime*.55),ph2=fract(uTime*.55+.5);
        vec2 q=vW.xz*.62;
        vec2 a=texture2D(uRipple,q-vel*ph*1.05).xy*2.-1.,b=texture2D(uRipple,q+.37-vel*ph2*1.05).xy*2.-1.;
        vec2 rip=mix(a,b,abs(ph-.5)*2.);
        vec2 c2=texture2D(uRipple,vW.xz*1.9+vec2(.03,-.021)*uTime).xy*2.-1.;
        float quick=clamp(length(vel)*1.35,0.,1.);
        rip=rip*(.10+.24*quick)+c2*.055;
        waterN=normalize(vec3(rip.x,1.,rip.y));
        vec3 shallow=vec3(.24,.68,.40),mid=vec3(.028,.40,.235),deep=vec3(.004,.20,.135);
        float k=clamp(depth/.5,0.,1.);
        vec3 body=mix(shallow,mid,smoothstep(.02,.45,k));body=mix(body,deep,smoothstep(.55,1.05,k));
        // broad tone patches and streaks along the current
        float broad=f3(vec3(vW.xz*.9-vel*.0,uTime*.05));
        body*=.82+.42*broad;
        body+=vec3(.09,.20,.10)*smoothstep(.12,.42,rip.x+rip.y)*(.4+quick);
        // petals overhead: rose bounce at the rim, dark core
        float under=smoothstep(.4,3.2,pk.x);
        body=mix(body,vec3(.16,.10,.16),under*.62);
        body+=vec3(.42,.13,.20)*smoothstep(.1,1.2,pk.x)*(1.-under)*.4;
        // thin foam where the bank, a pier or a quick shallow breaks the surface
        float lap=sh.y+.018*sin(uTime*1.3+vW.x*7.+vW.z*5.)+.05*(n3(vec3(vW.xz*11.-vel*uTime*0.,uTime*.4))-.5);
        float foam=smoothstep(.055,.0,depth-.012*sin(uTime*1.7+vW.x*9.))*.5+smoothstep(-.055,-.02,lap)*.28;
        body=mix(body,vec3(.86,.98,.93),clamp(foam,0.,.7));
        float al=mix(1.-exp(-depth*6.4),1.,clamp(foam,0.,1.)*.5);
        diffuseColor=vec4(body,clamp(al+.10,0.,.95)*smoothstep(0.,.02,depth));`).replace("#include <normal_fragment_maps>","normal=normalize((viewMatrix*vec4(waterN,0.)).xyz);").replace("#include <opaque_fragment>",`{vec3 vv=normalize(cameraPosition-vW);
        float nv=clamp(dot(vv,waterN),0.,1.);
        fres=.055+.82*pow(1.-nv,2.6);
        vec2 mu=vM.xy/vM.w+waterN.xz*.09;
        vec3 mir=texture2D(uMirror,clamp(mu,.002,.998)).rgb;
        // jade water keeps the shapes of what it mirrors, little of their hue (pink over green turns grey)
        mir=mix(mir,dot(mir,vec3(.3,.5,.2))*vec3(.62,1.10,.86),.72);
        outgoingLight+=diffuseColor.rgb*.30;
        outgoingLight=outgoingLight*(1.-fres)+mir*fres;
        diffuseColor.a=max(diffuseColor.a,fres);}
        #include <opaque_fragment>`)};const l=new ft(a,o);l.receiveShadow=!0,l.renderOrder=2,l.frustumCulled=!1,i.add(l);const c=new Dn,u=new Gn,h=new Rt,f=new Rt,g=new Ve,p=new Ve,_=new Ve(0,1,0),d=new mt,m=.02;function x(M,b,y){if(b.updateMatrixWorld(),p.setFromMatrixPosition(b.matrixWorld),p.y<m+.05)return;d.extractRotation(b.matrixWorld),g.set(0,0,-1).applyMatrix4(d).add(p),c.position.set(p.x,2*m-p.y,p.z),c.up.set(0,1,0).applyMatrix4(d).reflect(_),c.lookAt(g.x,2*m-g.y,g.z),c.far=b.far,c.updateMatrixWorld(),c.projectionMatrix.copy(b.projectionMatrix),r.uMirrorM.value.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1).multiply(c.projectionMatrix).multiply(c.matrixWorldInverse),u.setFromNormalAndCoplanarPoint(_,g.set(0,m,0)).applyMatrix4(c.matrixWorldInverse),h.set(u.normal.x,u.normal.y,u.normal.z,u.constant);const v=c.projectionMatrix;f.set((Math.sign(h.x)+v.elements[8])/v.elements[0],(Math.sign(h.y)+v.elements[9])/v.elements[5],-1,(1+v.elements[10])/v.elements[14]),h.multiplyScalar(2/h.dot(f)),v.elements[2]=h.x,v.elements[6]=h.y,v.elements[10]=h.z+1,v.elements[14]=h.w;const E=y.filter(R=>R.visible);E.forEach(R=>R.visible=!1),l.visible=!1;const L=M.shadowMap.autoUpdate;M.shadowMap.autoUpdate=!1,M.setRenderTarget(s),M.clear(),M.render(i,c),M.setRenderTarget(null),M.shadowMap.autoUpdate=L,l.visible=!0,E.forEach(R=>R.visible=!0)}const S=Jo.toHalfFloat;return{mesh:l,uniforms:r,mirror:x,resize(M,b){const y=Math.min(1,1100/Math.max(M,b));s.setSize(Math.round(M*y),Math.round(b*y))},update(){const M=t.image.data,b=n.image.data;for(let y=0;y<$e*Tn;y++){const v=y*4;M[v]=S(e.level(y)),M[v+1]=S(e.floor[y]),M[v+2]=S(e.vx[y]),M[v+3]=S(e.vz[y]),b[v]=S(e.soft[y]),b[v+1]=S(e.jam[y]),b[v+2]=S(e.pile(y)),b[v+3]=S(e.dens[y])}t.needsUpdate=n.needsUpdate=!0}}}function Sh(i,e,t,n={value:1}){const s=new Mr(e.map(p=>new Ve(...p))),r=40,a=10,o=[],l=[],c=[],u=new Ve(1,0,0);for(let p=0;p<=r;p++){const _=p/r,d=s.getPoint(_),m=s.getTangent(_);Math.hypot(m.x,m.z)>.2&&u.set(m.z,0,-m.x).normalize();const x=_*(t.length-1),S=Math.min(t.length-2,Math.floor(x)),M=t[S]+(t[S+1]-t[S])*(x-S);for(let b=0;b<=a;b++){const y=b/a-.5,v=(.25-y*y)*.12;o.push(d.x+u.x*y*M+m.x*v,d.y+v,d.z+u.z*y*M+m.z*v),l.push(b/a,_*s.getLength())}}for(let p=0;p<r;p++)for(let _=0;_<a;_++){const d=p*(a+1)+_;c.push(d,d+1,d+a+1,d+1,d+a+2,d+a+1)}const h=new Tt;h.setAttribute("position",new We(o,3)),h.setAttribute("uv",new We(l,2)),h.setIndex(c);const f=s.getLength(),g=new ft(h,new Vt({side:Nt,transparent:!0,depthWrite:!1,uniforms:{uTime:Ci,uLen:{value:f},uFlow:n},vertexShader:"varying vec2 vU;void main(){vU=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 vU;uniform float uTime,uLen,uFlow;${Rs}
      void main(){
        float fall=vU.y/uLen;
        float s=n3(vec3(vU.x*15.,vU.y*1.7-uTime*2.7,1.))*.6+n3(vec3(vU.x*36.,vU.y*3.-uTime*4.2,5.))*.4;
        float edge=smoothstep(0.,.16,vU.x+.1*(s-.5))*smoothstep(1.,.84,vU.x+.1*(s-.5));
        vec3 c=mix(vec3(.22,.70,.60),vec3(.95,1.,.98),smoothstep(.36,.72,s+fall*.12));
        float a=edge*(.42+.55*smoothstep(.35,.7,s))*smoothstep(0.,.06,fall)*smoothstep(1.,.86,fall)*(.35+.65*uFlow);
        gl_FragColor=vec4(c,a);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`}));return g.renderOrder=4,i.add(g),g}const fx={up:{label:"上游枝",drop:[-2.75,2.3,1.35,1,.65]},side:{label:"溪口枝",drop:[-.95,2.2,-.35,.55,.9]},down:{label:"下游枝",drop:[4.35,2.2,.2,.6,.9]}},yh=new Ve(-7.2,7.6,-4.6).normalize();function dx(){const t=(c,u,h,f,g,p,_)=>{c.save(),c.translate(u,h),c.rotate(p),c.scale(1,g),c.shadowColor="rgba(170,60,110,.5)",c.shadowBlur=f*.35,c.shadowOffsetY=f*.12;for(let d=0;d<5;d++){c.rotate(St/5);const m=c.createRadialGradient(0,0,f*.05,0,0,f),[x,S,M]=_;m.addColorStop(0,x),m.addColorStop(.34,S),m.addColorStop(1,M),c.fillStyle=m,c.beginPath(),c.moveTo(0,0),c.bezierCurveTo(-f*.72,-f*.42,-f*.6,-f*1.04,-f*.13,-f),c.lineTo(0,-f*.86),c.lineTo(f*.13,-f),c.bezierCurveTo(f*.6,-f*1.04,f*.72,-f*.42,0,0),c.fill(),c.shadowColor="transparent",c.strokeStyle="rgba(236,140,178,.34)",c.lineWidth=Math.max(1,f*.022);for(const b of[-.22,0,.22])c.beginPath(),c.moveTo(0,-f*.2),c.quadraticCurveTo(b*f*.8,-f*.55,b*f*1.2,-f*.82),c.stroke()}for(let d=0;d<11;d++){const m=d/11*St,x=f*(.24+.12*(d%3));c.strokeStyle="#d8527f",c.lineWidth=Math.max(1,f*.024),c.beginPath(),c.moveTo(0,0),c.lineTo(Math.cos(m)*x,Math.sin(m)*x),c.stroke(),c.fillStyle="#ffd36b",c.beginPath(),c.arc(Math.cos(m)*x,Math.sin(m)*x,f*.045,0,St),c.fill()}c.fillStyle="#c23a69",c.beginPath(),c.arc(0,0,f*.085,0,St),c.fill(),c.restore()},n=[["#ee7fa6","#fcd9e5","#fff7f8"],["#ec749f","#fbcbdb","#fff0f4"],["#e4709b","#f8bcd1","#fde2ea"],["#f08fb1","#fee6ed","#ffffff"]],s=Un(1024,1024,c=>{for(let u=0;u<4;u++){const h=u%2*512,f=Math.floor(u/2)*512;c.save(),c.beginPath(),c.rect(h+3,f+3,506,506),c.clip(),c.translate(h+256,f+256);const g=[22,30,19,16][u];if(u>=2)for(let p=0;p<2;p++)c.save(),c.rotate(Ue(-_t,_t)),c.fillStyle=sn(["#c08a6a","#a9ab62"]),c.beginPath(),c.ellipse(0,-158.72,17.92,51.2,0,0,St),c.fill(),c.restore();for(let p=0;p<g;p++){const _=p/g,d=p*2.39996+u,m=(1-_)*512*(u===3?.27:.335)+512*.02;t(c,Math.cos(d)*m*(u===3?.55:1),Math.sin(d)*m*(u===3?1.25:.94),512*Ue(.088,.128),Ue(.62,1),Ze()*St,_<.35?n[2]:sn(n))}c.restore()}}),r=s.getContext("2d"),a=r.getImageData(0,0,1024,1024),o=a.data;for(let c=0;c<o.length;c+=4)o[c+3]<8&&(o[c]=250,o[c+1]=196,o[c+2]=214,o[c+3]=1);r.putImageData(a,0,0);const l=Fn(s);return l.premultiplyAlpha=!1,l}function px(){const e=Un(256,256,s=>{for(let r=0;r<46;r++){const a=r*2.39996,o=Math.sqrt(1-r/46)*256*.36;s.save(),s.translate(128+Math.cos(a)*o,128+Math.sin(a)*o),s.rotate(Ue(0,6.3));const l=256*Ue(.09,.14),c=s.createLinearGradient(-l*.4,0,l*.4,0),u=165+r/46*80;c.addColorStop(0,`rgb(${u*.8},${u},${u*.8})`),c.addColorStop(.5,`rgb(${u},${u*1.06},${u*.92})`),c.addColorStop(1,`rgb(${u*.62},${u*.84},${u*.7})`),s.fillStyle=c,s.shadowColor="rgba(0,30,20,.8)",s.shadowBlur=5,s.beginPath(),s.moveTo(0,-l),s.quadraticCurveTo(l*.72,0,0,l),s.quadraticCurveTo(-l*.72,0,0,-l),s.fill(),s.restore()}}),t=e.getContext("2d"),n=t.getImageData(0,0,256,256);for(let s=0;s<n.data.length;s+=4)n.data[s+3]<8&&n.data.set([90,120,90,1],s);return t.putImageData(n,0,0),Fn(e)}const oo=new qn(1,1);function bh(i,e,t){return new Vt({side:Nt,alphaToCoverage:!0,uniforms:{uMap:{value:i},uTime:Ci,uThin:{value:0},uShake:{value:0},uSun:{value:yh},uShade:{value:Mt(t[0])},uMid:{value:Mt(t[1])},uLit:{value:Mt(t[2])},uGlow:{value:Mt(t[3])},uCells:{value:e}},vertexShader:`
    attribute vec3 aC,aN;attribute vec4 aR;attribute float aO;
    uniform float uTime,uThin,uShake,uCells;
    varying vec2 vU;varying vec3 vN,vW;varying float vO,vT;
    void main(){
      vec4 w=modelMatrix*vec4(aC,1.);
      float g=sin(uTime*1.25+w.x*1.1+w.z*.8)*.014+sin(uTime*2.9+aR.x*6.)*.007;
      g+=uShake*sin(uTime*21.+aR.x*6.28)*.03;
      w.x+=g*(1.+w.y*.3);w.y+=g*.5;
      float s=aR.y*step(uThin,aR.w);
      float a=aR.x*6.2832+g*2.;
      vec2 p=position.xy;p=vec2(cos(a)*p.x-sin(a)*p.y,sin(a)*p.x+cos(a)*p.y)*s;
      vec4 v=viewMatrix*w;v.xy+=p;
      // pull each spray toward the camera by its position on the card for a domed profile
      v.z+=(.25-dot(position.xy,position.xy))*s*.5;
      gl_Position=projectionMatrix*v;
      vec2 cell=vec2(mod(aR.z,uCells),floor(aR.z/uCells));
      vU=(uv+cell)/uCells;
      vN=normalize(mat3(modelMatrix)*aN);
      vN=normalize(vN+(inverse(mat3(viewMatrix))*vec3(p/s,0.))*.55);
      vW=w.xyz;vO=aO;vT=aR.w;
    }`,fragmentShader:`
    uniform sampler2D uMap;uniform vec3 uSun,uShade,uMid,uLit,uGlow;
    varying vec2 vU;varying vec3 vN,vW;varying float vO,vT;
    void main(){
      vec4 t=texture2D(uMap,vU);
      float a=clamp((t.a-.42)/max(fwidth(t.a),.0001)+.5,0.,1.);
      if(a<.02)discard;
      vec3 n=normalize(vN),v=normalize(cameraPosition-vW);
      float l=dot(n,uSun)*.5+.5;
      float lit=smoothstep(.22,.95,l)*mix(.25,1.,vO);
      vec3 c=mix(uShade,uMid,smoothstep(.0,.5,lit+.18*vO));c=mix(c,uLit,smoothstep(.42,.95,lit));
      c*=mix(.62,1.,vO);
      float through=pow(clamp(dot(-v,uSun)*.5+.5,0.,1.),2.2)*(1.-abs(dot(n,v))*.55)*vO;
      c+=uGlow*through*.62*smoothstep(.1,.8,l);
      c+=vec3(.10,.20,.22)*max(0.,-n.y)*.35*vO;
      c*=t.rgb*(.92+.16*vT);
      gl_FragColor=vec4(c,a);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
    }`})}function cl(i,e){const t=new xa;t.index=oo.index,t.setAttribute("position",oo.attributes.position),t.setAttribute("uv",oo.attributes.uv);const n=i.length,s=new Float32Array(n*3),r=new Float32Array(n*3),a=new Float32Array(n*4),o=new Float32Array(n);i.forEach((c,u)=>{c.c.toArray(s,u*3),c.n.toArray(r,u*3),a.set([Ze(),c.s,c.v,Ze()],u*4),o[u]=c.o}),t.setAttribute("aC",new Nn(s,3)),t.setAttribute("aN",new Nn(r,3)),t.setAttribute("aR",new Nn(a,4)),t.setAttribute("aO",new Nn(o,1));const l=new ft(t,e);return l.frustumCulled=!1,l}const mx=new Rl(1,0),ul=new Xi({colorWrite:!1,depthWrite:!1});function su(i,e){const t=new Ea(mx,ul,i.length),n=new Ot;return i.forEach((s,r)=>{n.position.copy(s),n.rotation.set(Ze()*3,Ze()*3,0),n.scale.set(e*Ue(.7,1.3),e*.4,e*Ue(.7,1.3)),n.updateMatrix(),t.setMatrixAt(r,n.matrix)}),t.castShadow=!0,t.frustumCulled=!1,t}function oa(i,e,t=.68){const n=[],s=[],r=new Ve,a=new Ve,o=new Ve;i.forEach(l=>r.add(a.set(l[0],l[1],l[2]))),r.multiplyScalar(1/i.length);for(const[l,c,u,h]of i){const f=Math.round(e*h*h);for(let g=0;g<f;g++){if(o.set(Ue(-1,1),Ue(-1,1),Ue(-1,1)),o.length()>1||o.length()<.15)continue;o.normalize();const p=.66+.4*Math.pow(Ze(),.6),_=new Ve(l+o.x*h*p,c+o.y*h*p*t,u+o.z*h*p);let d=0;for(const[S,M,b,y]of i)Math.hypot(_.x-S,(_.y-M)/t,_.z-b)/y<.62&&(d=1);if(d)continue;const m=_.clone().sub(r).normalize(),x=o.clone().multiplyScalar(.72).addScaledVector(m,.42);x.y+=.12,n.push({c:_,n:x.normalize(),s:Ue(.25,.4),v:sn([0,1,1,0,1,0,2]),o:Math.min(1,.3+.7*((p-.6)/.42)*(.66+.34*(o.y*.5+.5)))}),g%5===0&&s.push(_)}}return{list:n,shade:s}}function gx(i,e,t,n){const s=new Ve(Ue(-.16,.16),0,Ue(-.05,.2)),r=[];for(let o=0;o<=5;o++){const l=o/5;r.push([i.x+s.x*l*l*1.4,i.y-e*l,i.z+s.z*l*l*1.4,.011*(1-l*.7)])}n.push(dn(r,{seg:2,around:4,knots:0}));const a=Math.round(e*17);for(let o=0;o<a;o++){const l=Math.pow((o+Ze())/a,.9),c=Math.min(4,Math.floor(l*5)),u=l*5-c,h=new Ve(...r[c].slice(0,3)).lerp(new Ve(...r[c+1].slice(0,3)),u);h.x+=Ue(-.06,.06),h.z+=Ue(-.06,.06),t.push({c:h,n:new Ve(Ue(-.6,.6),.5-l*.3,Ue(0,.8)).normalize(),s:Ue(.13,.23)*(1.1-l*.45),v:sn([3,3,1]),o:.95})}}function vx(i){const e=dx(),t=["#cf85b2","#f9c6da","#fffafa","#ffb9c0"],n=Ds({stretch:[2.2,6.5,2.2],scale:2.6,bump:.022,vary:.34,moss:.55,roughness:.85}),s=(_,d="#6a4a4c",m="#7a5058")=>{const x=_.attributes.position,S=new Float32Array(x.count*3),M=Mt(d),b=Mt(m),y=Mt(0);for(let v=0;v<x.count;v++)y.copy(M).lerp(b,Math.min(1,Math.max(0,(x.getY(v)-.8)/2))).toArray(S,v*3);return _.setAttribute("color",new pn(S,3)),_},r=(_,d)=>{const m=new ft(dh(d.map(x=>s(x))),n);m.castShadow=m.receiveShadow=!0,_.add(m)},a=Gt(-2.45,-1.15),o=Gt(5.05,-2.65),l=(_,d,m,x)=>[.3,1.5,2.6,3.7,5].map((S,M)=>{const b=x*(2.1+.6*(M%2)),y=Math.cos(S),v=Math.sin(S);return dn([[_+y*x*.35,m+.24,d+v*x*.35,x*.42],[_+y*b*.5,Gt(_+y*b*.5,d+v*b*.5)+.035,d+v*b*.5,x*.27],[_+y*b*.8,Gt(_+y*b*.8,d+v*b*.8)+.005,d+v*b*.8,x*.16],[_+y*b*1.1,Gt(_+y*b*1.1,d+v*b*1.1)-.04,d+v*b*1.1,x*.06]],{seg:6,around:8,seed:M})});r(i,[dn([[-2.45,a-.15,-1.15,.36],[-2.55,a+.35,-1.12,.26],[-2.78,1.2,-1.02,.215],[-2.62,1.72,-1,.2],[-2.3,2.15,-1.22,.16],[-2.2,2.75,-1.6,.08]],{seg:12,around:14,seed:2}),dn([[-2.66,1.62,-1,.16],[-3.15,2.2,-1.5,.11],[-3.7,2.65,-2,.05]],{seed:5}),...l(-2.45,-1.15,a,.34),dn([[5.05,o-.15,-2.65,.3],[5.08,o+.4,-2.55,.22],[4.82,1.35,-2.3,.18],[4.86,1.85,-2.2,.15],[4.98,2.4,-2.55,.07]],{seg:12,around:14,seed:4}),dn([[4.85,1.55,-2.28,.12],[4.35,2.15,-2.7,.08],[3.75,2.45,-2.95,.04]],{seed:8}),...l(5.05,-2.65,o,.28)]);const c=bh(e,2,t),u=[oa([[-2.35,3.2,-1.7,.86],[-3.2,3,-1.95,.82],[-3.95,2.72,-2.1,.62],[-1.62,2.98,-1.75,.66],[-2.7,3.5,-2.35,.7],[-2.75,2.92,-1.05,.62],[-1.95,2.72,-2.4,.55]],430),oa([[4.95,2.72,-2.65,.74],[4.2,2.62,-3,.62],[3.58,2.42,-3.05,.46],[5.5,2.4,-2.3,.5],[4.7,3.05,-3.1,.56],[5.3,2.5,-3.15,.5]],430)];for(const _ of u)i.add(cl(_.list,c)),i.add(su(_.shade,.13));const h={up:{pivot:[-2.68,1.75,-1],limbs:[[[0,0,0,.17],[-.42,.42,.55,.13],[-.62,.66,1.25,.095],[-.42,.68,1.95,.06],[0,.6,2.45,.03]],[[-.6,.62,1.15,.07],[-1.15,.86,1.45,.05],[-1.62,.78,1.75,.025]],[[-.52,.66,1.7,.05],[.25,.92,1.75,.035],[.78,.86,1.95,.02]]],puffs:[[-.62,.92,1,.54],[-1.3,.96,1.5,.5],[-.42,.98,1.95,.52],[.36,.98,1.88,.46],[-.95,.84,2,.4],[.02,.78,2.42,.36],[-.32,1.12,1.4,.46],[.84,.88,2,.3]],drapes:[[-1.55,.72,1.8,.75],[-1.1,.64,2.25,.95],[-.62,.62,2.35,.7],[-.12,.56,2.66,.95],[.34,.62,2.3,.6],[.92,.72,2.16,.75],[-1.7,.78,1.4,.55]],bell:[-.22,.52,2.62]},side:{pivot:[-2.4,2.05,-1.12],limbs:[[[0,0,0,.13],[.55,.42,.25,.09],[1.1,.52,.5,.06],[1.62,.42,.78,.028]],[[.7,.46,.3,.05],[1,.66,-.2,.035],[1.35,.62,-.5,.02]]],puffs:[[.75,.72,.3,.5],[1.25,.68,.58,.46],[1.62,.52,.82,.34],[1.28,.78,-.32,.42],[.72,.62,.78,.36]],drapes:[[1.72,.36,.92,.7],[1.35,.4,1,.55],[1.62,.52,-.2,.55],[1.9,.42,.62,.45]],bell:[1.52,.3,.98]},down:{pivot:[4.84,1.72,-2.24],limbs:[[[0,0,0,.14],[-.12,.44,.72,.1],[-.28,.62,1.5,.07],[-.42,.56,2.3,.035]],[[-.16,.5,.85,.06],[-.72,.7,1.2,.04],[-1.18,.66,1.5,.02]],[[-.26,.6,1.4,.05],[.28,.78,1.8,.035],[.55,.72,2.15,.02]]],puffs:[[-.2,.86,1,.52],[-.34,.9,1.68,.52],[-.95,.86,1.36,.46],[.36,.88,1.92,.44],[-.46,.76,2.28,.4],[.2,.86,.42,.44],[-1.3,.72,1.62,.28]],drapes:[[-.62,.54,2.6,.9],[-.2,.52,2.55,.65],[-1.38,.6,1.78,.7],[.5,.62,2.3,.75],[-.98,.62,1.78,.5],[.72,.66,1.9,.5]],bell:[-.4,.44,2.62]}},f={},g=new zt({color:"#f0b93f",metalness:.75,roughness:.28}),p=new zt({color:"#c8242f",roughness:.7});for(const[_,d]of Object.entries(h)){const m=new vn;m.position.set(...d.pivot),i.add(m);const{list:x,shade:S}=oa(d.puffs,430),M=[];for(const[N,O,W,D]of d.drapes)gx(new Ve(N,O,W),D,x,M);r(m,[...d.limbs.map((N,O)=>dn(N,{seed:O+3})),...M]);const b=c.clone();b.uniforms={...c.uniforms,uThin:{value:0},uShake:{value:0}},m.add(cl(x,b)),m.add(su(S,.12));const y=new vn;y.position.set(...d.bell);const v=(N,O,W,D=1)=>{const I=new ft(N,O);return I.position.y=W,I.scale.setScalar(D),I.castShadow=!0,y.add(I),I};v(new mn(.011,.011,.3,6),p,-.12),v(new Mn(.068,20,14),g,-.33),v(new Ai(.069,.009,6,24).rotateX(_t/2),g,-.33);for(const N of[-1,1]){const O=v(new Ai(.036,.011,6,14),p,-.235);O.position.x=N*.036,O.scale.set(1.15,.7,1)}const E=v(new _r(.036,.17,10,1,!0),p,-.49);E.material.side=Nt,m.add(y);const L=new vn;for(const[N,O,W,D]of d.puffs){const I=new ft(new Mn(D*1.02,10,8),ul);I.position.set(N,O,W),I.scale.y=.75,L.add(I)}const R=new ft(new Mn(.24,8,6),ul);R.position.set(d.bell[0],d.bell[1]-.32,d.bell[2]),L.add(R),L.visible=!1,m.add(L),f[_]={id:_,...fx[_],group:m,bell:y,hit:L,mat:b,puffs:d.puffs.map(([N,O,W,D])=>[N+d.pivot[0],O+d.pivot[1],W+d.pivot[2],D]),tip:new Ve(d.bell[0],d.bell[1]-.33,d.bell[2]),bend:new he,speed:new he,goal:new he,energy:0,bloom:1}}return{boughs:f,still:c}}function xx(i,e){const t=bh(px(),1,["#1d5f45","#3b8f4d","#9fd068","#6fae3a"]),n=[],s=[];for(const[o,l,c,u]of e){const h=Gt(o,l)+c*u*.62,f=oa([[o,h,l,c],[o+c*.6,h-c*.12,l+c*.25,c*.66]],5200,u);for(const g of f.list)g.s=Ue(.1,.16),g.v=0;n.push(...f.list),s.push(...f.shade)}const r=new Ea(new Mn(1,14,10),new zt({color:"#174536",roughness:1}),e.length*2),a=new Ot;e.forEach(([o,l,c,u],h)=>{const f=Gt(o,l)+c*u*.62;[[o,f,l,c*.7],[o+c*.6,f-c*.12,l+c*.25,c*.44]].forEach(([g,p,_,d],m)=>{a.position.set(g,p,_),a.scale.set(d,d*u,d),a.updateMatrix(),r.setMatrixAt(h*2+m,a.matrix)})}),r.castShadow=r.receiveShadow=!0,i.add(r,cl(n,t))}function _x(){const e=(s,r,a)=>{s.beginPath(),s.moveTo(0,r),s.bezierCurveTo(-r*.95,r*.2,-r*.72,-r*.95,-r*.14,-r*.86),s.lineTo(0,-r*.66),s.lineTo(r*.14,-r*.86),s.bezierCurveTo(r*.72,-r*.95,r*.95,r*.2,0,r);const o=s.createLinearGradient(0,r,0,-r);o.addColorStop(0,a[0]),o.addColorStop(.5,a[1]),o.addColorStop(1,a[2]),s.fillStyle=o,s.fill()},t=[["#ef8fb2","#f9c3d5","#ffeef2"],["#e87ba4","#f4acc5","#fcd9e4"],["#f3a2bd","#fcd9e4","#fffafa"],["#e2719c","#ef9dbb","#f8c8d8"]],n=Un(1024,1024,s=>{s.fillStyle="#c55f8a",s.fillRect(0,0,1024,1024);for(let r=0;r<2100;r++){const a=Ze()*1024,o=Ze()*1024,l=Ue(17,25),c=Ze()*St,u=Ue(.55,1),h=r<800?t[3]:sn(t);for(const f of[0,1024,-1024])for(const g of[0,1024,-1024])a+f<-40||a+f>1064||o+g<-40||o+g>1064||(s.save(),s.translate(a+f,o+g),s.shadowColor="rgba(120,20,70,.75)",s.shadowBlur=8,s.shadowOffsetX=3,s.shadowOffsetY=5,s.rotate(c),s.scale(u,1),e(s,l,h),s.restore())}});return Fn(n,{repeat:!0})}function Mx(i,e,t){const n=[],s=[],r=[];[[0,.06],[.28,.33],[.62,.48],[.88,.36],[1,.16]].forEach(([x,S],M)=>{for(const b of[-1,0,1]){const y=M===4&&b===0?-.12:0;n.push(b*S,.34*S*Math.abs(b)+.2*(x-.45)**2,x+y-.5),r.push(x)}if(M)for(const b of[0,1]){const y=(M-1)*3+b,v=M*3+b;s.push(y,v,y+1,y+1,v,v+1)}});const o=new xa;o.setAttribute("position",new We(n,3)),o.setAttribute("aT",new We(r,1)),o.setIndex(s),o.computeVertexNormals();const l=new Nn(new Float32Array(Dt*4),4),c=new Nn(new Float32Array(Dt*4),4);l.setUsage(Zl),c.setUsage(Zl),o.setAttribute("aP",l),o.setAttribute("aQ",c);const u=new zt({side:Nt,roughness:.62});u.onBeforeCompile=x=>{x.uniforms.uTime=Ci,x.vertexShader=x.vertexShader.replace("#include <common>",`#include <common>
        attribute vec4 aP,aQ;attribute float aT;varying float vT2,vK,vAir;uniform float uTime;
        mat3 turn(vec4 q){float a=q.x,b=q.y,c=q.z;
          mat3 y=mat3(cos(a),0.,-sin(a),0.,1.,0.,sin(a),0.,cos(a));
          mat3 x=mat3(1.,0.,0.,0.,cos(b),sin(b),0.,-sin(b),cos(b));
          mat3 z=mat3(cos(c),sin(c),0.,-sin(c),cos(c),0.,0.,0.,1.);
          return y*x*z;}`).replace("#include <beginnormal_vertex>","mat3 tr=turn(aQ);vec3 objectNormal=tr*normal;").replace("#include <begin_vertex>","vec3 transformed=tr*(position*aP.w)+aP.xyz;vT2=aT;vK=fract(aQ.w);vAir=step(1.,aQ.w);"),x.fragmentShader=x.fragmentShader.replace("#include <common>",`#include <common>
varying float vT2,vK,vAir;`).replace("#include <color_fragment>",`vec3 pa=mix(vec3(.86,.25,.45),vec3(.97,.62,.74),smoothstep(0.,.4,vT2));pa=mix(pa,vec3(1.,.90,.93),smoothstep(.35,1.,vT2));
        diffuseColor.rgb=mix(pa*vec3(.96,.80,.87),pa,vK);`).replace("#include <opaque_fragment>",`outgoingLight+=diffuseColor.rgb*(.10+.22*vAir);
#include <opaque_fragment>`)};const h=new ft(o,u);h.frustumCulled=!1,h.receiveShadow=!0,h.renderOrder=3,i.add(h);{const x=new xa;for(const y of["position","normal","aT"])x.setAttribute(y,o.attributes[y]);x.setIndex(s);const S=[],M=[];for(const[y,v,E,L,R]of[[-2.6,-.7,1.9,1.7,620],[-3.4,2.6,1.7,.7,170],[4.9,-2.1,1.3,1.3,330],[.4,3.1,2.2,.7,120],[5.6,1.2,.4,1.6,80]])for(let N=0;N<R;N++){const O=Ze()*St,W=Math.sqrt(-Math.log(1-Ze()*.93))*.7,D=y+Math.cos(O)*W*E,I=v+Math.sin(O)*W*L;if(jn(D,I)<.12)continue;const z=Rn(D,I);z.sd<.06||(S.push(D,Gt(D,I,z)+Ue(.02,.075),I,Ue(.055,.085)),M.push(Ze()*St,Ue(-.5,.5),Ue(-.5,.5),Ze()*.98))}x.setAttribute("aP",new Nn(new Float32Array(S),4)),x.setAttribute("aQ",new Nn(new Float32Array(M),4));const b=new ft(x,u);b.frustumCulled=!1,b.receiveShadow=!0,i.add(b)}const f=2,g=$e*f,p=Tn*f,_=new qn($e*kt,Tn*kt,g,p).rotateX(-Math.PI/2),d=new zt({map:_x(),roughness:.8});d.onBeforeCompile=x=>{Object.assign(x.uniforms,t.uniforms);const S=`
      vec2 bend(vec2 p){return p+.075*vec2(sin(p.y*7.3+p.x*3.1)+.6*sin(p.y*15.7+1.3),sin(p.x*8.1-p.y*2.7)+.6*sin(p.x*17.3+.4));}
      float body(vec2 p){p=bend(p);vec2 u=gridUv(p);vec4 k=texture2D(uPack,u);
        float w=.55*sin(p.x*23.+sin(p.y*17.)*1.3)+.45*sin(p.y*29.-p.x*9.);
        return k.x+.55*w*smoothstep(4.5,1.5,k.x);}
      float rise(vec2 p){float b=body(p);vec4 k=texture2D(uPack,gridUv(bend(p)));
        float lump=.012*sin(p.x*9.+p.y*4.)*sin(p.y*11.-p.x*3.)+.007*sin(p.x*31.+p.y*13.)*sin(p.y*27.);
        return texture2D(uField,gridUv(p)).x+mix(-.085,k.z*1.05+.022+lump*smoothstep(3.,6.,b),smoothstep(1.35,4.4,b));}`;x.vertexShader=x.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vW,vSlope;varying float vH;${Ma}${S}`).replace("#include <beginnormal_vertex>",`vec2 pp=position.xz;float h0=rise(pp);
        vec3 objectNormal=normalize(vec3(rise(pp-vec2(.045,0.))-rise(pp+vec2(.045,0.)),.09,rise(pp-vec2(0.,.045))-rise(pp+vec2(0.,.045))));`).replace("#include <begin_vertex>","vec3 transformed=vec3(pp.x,h0,pp.y);vW=transformed;vSlope=objectNormal;vH=h0-texture2D(uField,gridUv(pp)).x;"),x.fragmentShader=x.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vW,vSlope;varying float vH;${Ma}${Rs}`).replace("#include <map_fragment>",`if(vH<-.074)discard;
        // Project across the steep wet rim as well as the top, without stretching the petals.
        vec3 w=vSlope*vSlope;w*=w;w/=max(.0001,w.x+w.y+w.z);
        vec3 uvw=vW*.62;
        vec3 lit=texture2D(map,uvw.zy+.31).rgb*w.x+texture2D(map,uvw.xz).rgb*w.y+texture2D(map,uvw.xy+.57).rgb*w.z;
        float lum=dot(lit,vec3(.3,.5,.2));
        // damp petals near the water turn deeper and glossier
        float dry=smoothstep(.0,.085,vH+.03*(n3(vec3(vW.xz*8.,5.))-.5));
        diffuseColor.rgb=mix(lit*vec3(.88,.54,.69),lit*vec3(1.02,.98,.99),dry);
        diffuseColor.rgb*=.86+.3*n3(vec3(vW.xz*3.1,9.));`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
roughnessFactor=mix(.22,.85,dry);`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
        {float hh=lum*.03;vec3 dx=dFdx(-vViewPosition),dy=dFdy(-vViewPosition);vec3 r1=cross(dy,normal),r2=cross(normal,dx);
        float det=dot(dx,r1);normal=normalize(abs(det)*normal-sign(det)*(dFdx(hh)*r1+dFdy(hh)*r2));}`).replace("#include <opaque_fragment>",`outgoingLight+=diffuseColor.rgb*.13*dry;
#include <opaque_fragment>`)};const m=new ft(_,d);return m.frustumCulled=!1,m.receiveShadow=!0,m.renderOrder=1,i.add(m),{loose:h,raft:m,update(){const{px:x,py:S,pz:M,spin:b,heading:y,lift:v,state:E,age:L,jam:R,soft:N}=e;let O=0;for(let W=0;W<Dt;W++){const D=E[W];if(!D)continue;const I=v[W],z=.066+.03*(I*7.3%1);let w=y[W],$,X,ee=1;if(D===ms.AIR||D===ms.SPILL){const Y=e.time;$=Math.sin(Y*3.1+b[W])*1.2,X=Math.cos(Y*2.6+b[W]*1.7)*1.1,w+=Y*.9,ee=Math.min(1,L[W]*5+.2)}else{const Y=e.cellOf(x[W],M[W]),q=D===ms.LAND?.5:R[Y]||0;if(q>.6&&N[Y]>6&&I<.42)continue;$=(I*13.7%1-.5)*(.24+1*q),X=(I*29.3%1-.5)*(.24+1*q),D===ms.LAND&&(ee=Math.min(1,(26-L[W])*.5))}let V=x[W],le=S[W]+.006,ve=M[W];if(D===ms.WATER){const Y=e.cellOf(V,ve);if(R[Y]>.5&&N[Y]<7){const q=V+(I*17.9%1-.5)*.42,ie=ve+(I*41.3%1-.5)*.42,fe=e.cellOf(q,ie);fe>=0&&e.wet[fe]&&(V=q,ve=ie,R[fe]<.5&&(le=e.level(fe)+.008,$*=.2,X*=.2))}}l.array.set([V,le,ve,z*Math.max(0,ee)],O*4),c.array.set([w,$,X,I*5.1%1*.98+(D===ms.AIR?1:0)],O*4),O++}o.instanceCount=O,l.clearUpdateRanges(),c.clearUpdateRanges(),l.addUpdateRange(0,O*4),c.addUpdateRange(0,O*4),l.needsUpdate=c.needsUpdate=!0}}}const jr=["#a7b0ae","#97a3a4","#b5b9b1","#8c9a9d","#a2a79f"];function Sx(){return Fn(Un(1024,512,t=>{t.fillStyle="#4d5a5c",t.fillRect(0,0,1024,512);const n=43;for(let s=0;s*n<512;s++){let r=-Ue(0,90);for(;r<1024;){const a=Ue(70,135);t.save(),t.beginPath(),t.roundRect(r+2.5,s*n+2.5,a-5,n-5,7),t.clip();const o=t.createLinearGradient(0,s*n,0,(s+1)*n),l=Ue(150,196);o.addColorStop(0,`rgb(${l+16},${l+22},${l+18})`),o.addColorStop(.2,`rgb(${l},${l+7},${l+5})`),o.addColorStop(1,`rgb(${l-30},${l-20},${l-17})`),t.fillStyle=o,t.fillRect(r,s*n,a,n);for(let c=0;c<60;c++)t.fillStyle=Ze()<.5?"rgba(40,60,62,.13)":"rgba(255,255,248,.13)",t.beginPath(),t.ellipse(r+Ze()*a,s*n+Ze()*n,Ue(1,6),Ue(1,3),Ze()*3,0,St),t.fill();t.restore(),r+=a}}for(let s=0;s<70;s++){const r=Ze()*1024,a=512-Math.pow(Ze(),2)*512*.7,o=Ue(12,46),l=t.createRadialGradient(r,a,0,r,a,o);l.addColorStop(0,"rgba(82,128,58,.5)"),l.addColorStop(1,"rgba(82,128,58,0)"),t.fillStyle=l,t.fillRect(r-o,a-o,o*2,o*2)}}),{repeat:!0})}const yx={r:.57,spring:.12},Ln=1.52,li=.37,Mi=i=>.26+.7*Math.pow(Math.max(0,Math.cos(xn(i/Ln,-1,1)*_t/2)),1.35);function bx(i){const e=new vn;e.position.set(fn.x,0,fn.z),e.rotation.y=Math.atan2(fn.flow[0],fn.flow[1]),i.add(e);const t=new Ri,{r:n,spring:s}=yx,r=new Yu;r.moveTo(-Ln,-.55),r.lineTo(-n,-.55),r.lineTo(-n,s);for(let p=1;p<=24;p++){const _=_t-p/24*_t;r.lineTo(Math.cos(_)*n,s+Math.sin(_)*n)}r.lineTo(n,-.55),r.lineTo(Ln,-.55);for(let p=0;p<=40;p++){const _=Ln-p/40*Ln*2;r.lineTo(_,Mi(_)-.05)}const a=new Tl(r,{depth:li*2,bevelEnabled:!1,curveSegments:1});a.translate(0,0,-li);const o=a.attributes.uv;for(let p=0;p<o.count;p++)o.setXY(p,o.getX(p)*.42+.5,o.getY(p)*.84);const l=new zt({map:Sx(),roughness:.86,vertexColors:!0});l.bumpMap=l.map,l.bumpScale=1.6,t.add(a,l,16777215,(p,_)=>{const d=Math.hypot(p.x,Math.max(0,p.y-s))<n+.01;_.multiplyScalar(p.y<.07?.45:d?.62:.95+.08*p.y)});const c=15;for(const p of[-1,1])for(let _=0;_<c;_++){const d=_t*((_+.5)/c),m=_===(c-1)/2,x=m?.21:.15,S=_t*(n+x/2)/c*.95;t.push(Math.cos(d)*(n+x/2-.012),s+Math.sin(d)*(n+x/2-.012),p*(li+.004),0,0,d-_t/2),t.add(rl(S,x,m?.12:.075,.014),hn,sn(jr)),t.pop()}for(const p of[-1,1])for(const _ of[-1,1])for(let d=0;d<4;d++)t.box(hn,sn(jr),.17,.125,.085,_*(n+.075),s-.07-d*.135,p*li,.014);for(const p of[-1,1]){const _=new mn(.15,.18,.62,5,1);_.scale(.9,1,1.25),t.push(p*(n+.24),-.14,-li-.02,.3*p).add(_,sl,"#8f9c9e").pop(),t.ball(sl,"#a0aaa8",p*(n+.24),.18,-li-.02,.14,.07,.18,12)}const u=26;for(let p=0;p<u;p++){const _=st(-Ln,Ln,(p+.5)/u),d=Ln*2/u;for(const[m,x]of[[-.18,.35],[.18,.35]])t.box(hn,sn(jr),d*1.04,.09,x,_,Mi(_)-.012+Ue(-.004,.004),m,.012)}for(const p of[-1,1]){const _=p*(li+.015);for(let m=0;m<16;m++){const x=st(-Ln,Ln,m/16),S=st(-Ln,Ln,(m+1)/16),M=Mi(S)-Mi(x);t.box(hn,sn(jr),Math.hypot(S-x,M)*1.01,.085,.13,(x+S)/2,(Mi(x)+Mi(S))/2+.03,_,.016,0,Math.atan2(M,S-x))}const d=[-1.36,-.92,-.46,0,.46,.92,1.36];d.forEach((m,x)=>{const S=Mi(m)+.05;t.box(hn,"#b9beb6",.075,.25,.075,m,S+.12,_,.012);const M=new Sr([[0,0],[.034,.004],[.026,.02],[.042,.04],[.038,.066],[.018,.092],[0,.104]].map(L=>new he(...L)),12);if(t.push(m,S+.245,_).add(M,hn,"#c4c8bf").pop(),x===d.length-1)return;const b=d[x+1],y=Mi(b)+.05,v=Math.atan2(y-S,b-m),E=Math.hypot(b-m,y-S)-.07;t.box(hn,"#adb5b0",E,.036,.05,(m+b)/2,(S+y)/2+.185,_,.01,0,v),t.box(hn,"#a2aba7",E,.085,.034,(m+b)/2,(S+y)/2+.055,_,.008,0,v);for(const L of[.3,.7])t.box(hn,"#b9beb6",.04,.06,.036,st(m,b,L),st(S,y,L)+.13,_,.008)})}t.build(e);const h=Un(160,512,p=>{p.fillStyle="#c9cec4",p.beginPath(),p.roundRect(4,4,152,504,16),p.fill();for(let _=0;_<500;_++)p.fillStyle=Ze()<.5?"rgba(60,80,80,.12)":"rgba(255,255,255,.2)",p.fillRect(Ze()*160,Ze()*512,Ue(1,5),Ue(1,3));p.font='700 74px "Songti SC","STSong",serif',p.textAlign="center",p.textBaseline="middle",["五","四","三","二","一"].forEach((_,d)=>{const m=58+d*99;p.fillStyle="#b3292f",p.fillText(_,104,m);for(let x=0;x<5;x++)p.fillStyle=x?"#475a5c":"#b3292f",p.fillRect(14,m-3+x*19.8,x?24:44,x?4:7)})}),f=new ft(new qn(.17,.56),new zt({map:Fn(h),roughness:.8,transparent:!0}));f.position.set(-.45,.1,li+.262),f.receiveShadow=!0;const g=new ft(rl(.2,.7,.05,.014),Ie);return g.geometry.setAttribute("color",new We(new Float32Array(g.geometry.attributes.position.count*3).fill(.42),3)),g.position.set(-.45,.07,li+.235),e.add(f,g),e}function Ex(i,e,t,n,s,r=24){const a=r*6,o=30,l=[],c=[],u=[],h=Mt("#33434e"),f=Mt("#647887"),g=Mt(0);for(let _=0;_<=o;_++)for(let d=0;d<=a;d++){const m=d/a*2-1,x=_/o,S=d/a*r%1,M=Math.pow(Math.max(0,Math.sin(S*_t)),.7),b=1-x*9%1,y=-.5*(1-Math.pow(1-x,1.55))+n*Math.pow(Math.abs(m),5)*x*x+.034*M-.013*b*(.4+M),v=1+.05*x*Math.pow(Math.abs(m),4);l.push(m*i*.5*(1+.03*x),y,s*x*e*v),g.copy(h).lerp(f,M*.8+.2*Math.sin(d*1.7+_*.9)).multiplyScalar(b<.12?.55:1),u.push(g.r,g.g,g.b)}for(let _=0;_<o;_++)for(let d=0;d<a;d++){const m=_*(a+1)+d,x=m+a+1;s>0?c.push(m,x,m+1,m+1,x,x+1):c.push(m,m+1,x,m+1,x+1,x)}const p=new Tt;return p.setAttribute("position",new We(l,3)),p.setAttribute("color",new We(u,3)),p.setIndex(c),p.computeVertexNormals(),p}const gs=new zt({vertexColors:!0,roughness:.55,side:Nt});function wx(i,e,t,n,s,r,a){i.push(0,a,0);for(const l of[-1,1]){i.add(Ex(e,t,n,s,l,r),gs);for(let u=0;u<r;u++){const h=(u+.5)/r*2-1,f=-n+s*Math.pow(Math.abs(h),5)+.012,g=l*t*(1+.05*Math.pow(Math.abs(h),4)),p=new mn(e/r/2.1,e/r/2.1,.022,12).rotateX(_t/2);i.push(h*e*.5*1.03,f,g).add(p,gs,"#7d909c").pop(),u%2===0&&i.rod(Ft,"#6b4630",[h*e*.49,f-.075,g*.95],[h*e*.49,f+.05,g*.45],.012,.012,6)}const c=Array.from({length:13},(u,h)=>{const f=h/12*2-1;return[f*e*.5*1.02,-n+s*Math.pow(Math.abs(f),5)-.032,l*t*.98,.019]});i.add(dn(c,{seg:2,around:6,knots:0}),Ie,"#70483a")}const o=Array.from({length:11},(l,c)=>{const u=c/10*2-1;return[u*e*.51,.055+.075*Math.pow(Math.abs(u),3),0,.042]});i.add(dn(o,{seg:3,around:10,knots:0}),gs,"#4d606d"),i.add(dn(o.map(l=>[l[0],l[1]-.045,l[2],.055]),{seg:3,around:10,knots:0}),gs,"#8896a0");for(const l of[-1,1]){const c=l*e*.51;i.add(dn([[c,.12,0,.045],[c+l*.055,.2,0,.038],[c+l*.045,.28,0,.018]],{seg:4,around:8,knots:0}),gs,"#5d707d");for(const u of[-1,1]){const h=Array.from({length:9},(f,g)=>{const p=g/8;return[l*e*.5*(1+.03*p),-n*(1-Math.pow(1-p,1.55))+s*p*p+.026,u*p*t*(1+.05*p),.03]});i.add(dn(h,{seg:3,around:8,knots:0}),gs,"#5a6d7a")}}i.pop()}const Eh=new Xi({color:"#ffd590"});function ru(i,e){return Fn(Un(256,256,t=>{const n=t.createRadialGradient(128,150,10,128,140,190);n.addColorStop(0,"#fff3c9"),n.addColorStop(.5,"#ffd98a"),n.addColorStop(1,"#e79a4e"),t.fillStyle=n,t.fillRect(0,0,256,256),t.fillStyle="rgba(150,72,40,.45)",t.beginPath(),t.ellipse(150,218,28,24,0,0,St),t.fill(),t.fillRect(168,196,26,7),t.strokeStyle="#4b2c22",t.lineWidth=9;for(let s=0;s<=i;s++)t.beginPath(),t.moveTo(s/i*256,0),t.lineTo(s/i*256,256),t.stroke();for(let s=0;s<=e;s++)t.beginPath(),t.moveTo(0,s/e*256),t.lineTo(256,s/e*256),t.stroke()}))}function wh(i,e,t,n,s=1,r="#ffe7b8"){i.push(e,t,n,0,0,0,s);const a=new Sr(Array.from({length:19},(o,l)=>{const c=l/18;return new he(.042+.034*Math.sin(c*_t)+.003*Math.sin(c*50),c*.15-.075)}),18);i.add(a,Eh,r);for(const o of[-1,1])i.push(0,o*.08,0).add(new mn(.044,.044,.018,14),Ie,"#36262a").pop();i.rod(Ie,"#36262a",[0,.085,0],[0,.17,0],.004),i.rod(Ie,"#c8323c",[0,-.09,0],[0,-.17,0],.01,.004),i.pop()}function Tx(i){const e=new vn,t=Gt(hi.x,hi.z);e.position.set(hi.x,t,hi.z),i.add(e);const n=new Ri,s="#6a4232",r="#4a2f2a";n.box(hn,"#9aa6a5",1.86,.16,1.02,0,.04,-.02,.03);for(let d=0;d<9;d++)n.box(Ft,d%2?"#9a6b48":"#8c5f41",1.9,.035,.078,0,.138,.44+d*.081,.008);for(const d of[-.88,-.3,.3,.88])for(const m of[.6,1.08])n.rod(Ft,r,[d,-.75,m],[d,.13,m],.034);for(const d of[.6,1.08])n.box(Ft,r,1.86,.05,.05,0,.098,d,.01);const a=1.6,o=.82,l=.72,c=.145;n.box(Ie,"#f1eee2",a-.04,l,.05,0,c+l/2,-o/2,.01);for(const d of[-1,1])n.box(Ie,"#f1eee2",.05,l,o-.04,d*a/2,c+l/2,0,.01);n.box(Ie,"#e9dcc0",a-.1,.02,o-.06,0,c+.005,0,.004);for(const d of[-a/2,-.34,.34,a/2])for(const m of[-o/2,o/2])n.box(Ft,s,.062,l+.05,.062,d,c+l/2,m,.012);for(const d of[-o/2,o/2])n.box(Ft,s,a+.06,.055,.066,0,c+l,d,.012),n.box(Ft,s,a+.04,.04,.055,0,c+.02,d,.012);for(const d of[-1,1]){n.box(Ft,s,.066,.055,o,d*a/2,c+l,0,.012),n.box(Ft,s,.056,.04,o,d*a/2,c+.3,0,.012);const m=new Tt,x=d*(a/2-.01),S=c+l;m.setAttribute("position",new We(d>0?[x,S,o/2,x,S,-o/2,x,S+.36,0]:[x,S,-o/2,x,S,o/2,x,S+.36,0],3)),m.computeVertexNormals(),n.add(m,Ie,"#efe9da"),n.box(Ft,s,.05,.34,.05,x+d*.012,S+.17,0,.01)}wx(n,2.24,.76,.5,.17,26,c+l+.42),n.push(0,0,.42),n.pop();const u=new Xi({map:ru(4,5),color:"#ffe9c8"});for(const d of[-.57,.57]){n.push(d,c+.4,o/2-.005).add(new qn(.42,.44),u).pop(),n.box(Ie,"#f1eee2",.42,.16,.04,d,c+.1,o/2-.01,.006);for(const m of[.17,.635])n.box(Ft,s,.46,.032,.05,d,c+m,o/2,.008)}const h=new Xi({color:"#b9683a"});n.push(0,c+.32,o/2-.05).add(new qn(.62,.62),h).pop();const f=new Xi({map:ru(3,3),color:"#ffe3b6"});for(const d of[-1,1])n.push(d*(a/2+.028),c+.47,0,d*_t/2).add(new wa(.15,28),f),n.add(new Ai(.155,.019,8,28),Ie,s).pop();const g=Un(384,192,d=>{d.fillStyle="#35557f",d.fillRect(0,0,384,192),d.fillStyle="rgba(255,255,255,.05)";for(let m=0;m<192;m+=3)d.fillRect(0,m,384,1);d.strokeStyle="#fff5e6",d.lineWidth=6,d.beginPath(),d.arc(192,100,66,0,St),d.stroke(),d.fillStyle="#fff5e6",d.font='700 88px "Songti SC","STSong",serif',d.textAlign="center",d.textBaseline="middle",d.fillText("茶",192,104),d.fillStyle="#24405f";for(const m of[96,192,288])d.fillRect(m-2,40,4,152)}),p=new qn(.62,.29,32,6);for(let d=0;d<p.attributes.position.count;d++){const m=p.attributes.position;m.setZ(d,Math.sin(m.getX(d)*42)*.013*(.5-m.getY(d)*2))}p.computeVertexNormals(),n.push(0,c+.535,o/2+.05).add(p,new zt({map:Fn(g),side:Nt,roughness:.9})).pop(),n.rod(Ft,r,[-.35,c+.682,o/2+.05],[.35,c+.682,o/2+.05],.012);for(const d of[-.88,.88])wh(n,d,c+.48,o/2+.2,1.15,(d<0,"#ffb0a0"));n.box(Ft,"#7a4a34",.34,.03,.2,-.38,.26,.86,.008);for(const d of[-1,1])n.box(Ft,r,.03,.09,.17,-.38+d*.13,.205,.86,.006);n.ball(Ie,"#8fc7b4",-.42,.315,.86,.042,.036,.042),n.rod(Ie,"#8fc7b4",[-.385,.315,.86],[-.35,.34,.86],.01,.006);for(const d of[-.31,-.29])n.push(d,.29,.8+(d+.31)*6).add(new mn(.018,.013,.026,12),Ie,"#f7f4e8").pop();for(const d of[-.65,-.1])n.ball(Ie,"#cf5d74",d,.172,.86,.085,.026,.085);n.build(e);const _=new Ri;return _.rod(Ft,r,[.72,-.6,1.16],[.72,.34,1.16],.035,.03),_.push(.72,.3,1.16).add(new Ai(.037,.01,6,16).rotateX(_t/2),Ie,"#d9c79a").pop(),_.build(e),e}function Ax(i){const e=new vn;i.add(e);const t=new Ri,n=1.16,s=26,r=10,a=h=>{const f=Math.abs(h*2-1);return{w:.17*Math.pow(1-Math.pow(f,3.2),.62)+.03,top:.075+.12*Math.pow(f,2.6),low:-.075+.15*Math.pow(f,3)}},o=(h,f)=>{const g=[],p=[];for(let d=0;d<=s;d++){const m=a(d/s);for(let x=0;x<=r;x++){const S=x/r*2-1,M=Math.pow(Math.abs(S),.6)*Math.sign(S),b=st(m.low+h,m.top,Math.pow(Math.abs(S),2.4));g.push(M*(m.w-h),b,(d/s-.5)*n*(1-h*1.2))}}for(let d=0;d<s;d++)for(let m=0;m<r;m++){const x=d*(r+1)+m,S=x+r+1;h?p.push(x,S,x+1,x+1,S,S+1):p.push(x,x+1,S,x+1,S+1,S)}const _=new Tt;_.setAttribute("position",new We(g,3)),_.setIndex(p),_.computeVertexNormals(),t.add(_,l,f)},l=Ft.clone();l.onBeforeCompile=Ft.onBeforeCompile,l.customProgramCacheKey=Ft.customProgramCacheKey,l.side=Nt,o(0,"#4e3a38"),o(.018,"#9a7050");for(const h of[-1,1]){const f=Array.from({length:14},(g,p)=>{const _=a(p/13);return[h*_.w,_.top+.006,(p/13-.5)*n,.0135]});t.add(dn(f,{seg:2,around:6,knots:0}),Ie,"#c28a55")}for(const h of[-.36,.36])t.box(Ft,"#a87b55",.26,.018,.19,0,.052,h,.006);for(const h of[-.47,.47])t.box(Ft,"#b98a5e",.12,.022,.12,0,.135,h,.006);const c=Fn(Un(256,256,h=>{h.fillStyle="#3b4347",h.fillRect(0,0,256,256);for(let f=0;f<16;f++)for(let g=0;g<16;g++){const _=(g+f)%2?h.createLinearGradient(g*16,0,g*16+16,0):h.createLinearGradient(0,f*16,0,f*16+16);_.addColorStop(0,"#2a3236"),_.addColorStop(.5,sn(["#6b777a","#5f6b6f","#77827f"])),_.addColorStop(1,"#2a3236"),h.fillStyle=_,h.fillRect(g*16+1,f*16+1,14,14)}}),{repeat:!0});c.repeat.set(3,2);const u=new zt({map:c,bumpMap:c,bumpScale:1.2,side:Nt,roughness:.62});for(const[h,f,g]of[[-.14,.27,.165],[.1,.28,.176]]){const p=new mn(g,g,f,28,1,!0,_t/2,_t).rotateX(_t/2);p.scale(1,1.28,1),t.push(0,.09,h,0,0,0).add(p,u).pop();for(const _ of[-1,1]){const d=new Ai(g+.002,.0085,6,26,_t);d.scale(1,1.28,1),t.push(0,.09,h+_*f/2).add(d,Ie,"#d1a566").pop()}}return wh(t,0,.24,.29,.62),t.build(e),e}function Th(i,e,t,n=1){const s=new Ri;s.push(e,Gt(e,t)-.02,t,.5,0,0,n);const r=(o,l,c,u,h=6,f="#a9b1ab")=>s.push(0,u,0).add(new mn(o,l,c,h),hn,f).pop();r(.15,.18,.07,.035),r(.055,.075,.3,.21,12),r(.15,.085,.06,.39);for(let o=0;o<6;o++){const l=o/6*St;s.rod(hn,"#a9b1ab",[Math.cos(l)*.1,.42,Math.sin(l)*.1],[Math.cos(l)*.1,.56,Math.sin(l)*.1],.016,.016,6)}s.push(0,.49,0).add(new mn(.07,.07,.13,12),Eh,"#ffe2a6").pop();const a=new Sr([[0,.17],[.03,.16],[.045,.12],[.12,.065],[.215,.022],[.22,0],[0,0]].map(o=>new he(...o)),6);return s.push(0,.56,0).add(a,hn,"#a3ada7").pop(),s.ball(hn,"#b5bbb2",0,.755,0,.034,.045,.034),s.pop(),s.build(i)}const au=k;function Rx(i,e,t,n,s,r,a,o,l){const c=new vn;i.add(c),c.position.copy(e);const u=new xa;u.setAttribute("position",new We([-1,0,0,1,0,0,-.8,.54,0,.8,.54,0,0,1,0],3)),u.setIndex([0,1,2,2,1,3,2,3,4]);const h={};for(const[M,b]of Object.entries({root:3,axis:3,grain:3,shade:3,variation:2}))h[M]=new Nn(new Float32Array(n*b),b),u.setAttribute(M,h[M]);const f=new je;for(let M=0;M<n;M++){const b=2*o()-1,y=o()*Math.PI*2,v=Math.sqrt(1-b*b);let E=new au(v*Math.cos(y),b,v*Math.sin(y)),L=E.clone().multiply(t),R=E.clone().divide(t).normalize();const N=a(E,L);N.addScaledVector(R,-N.dot(R)).normalize();const O=Math.sin(12*L.x+4*Math.sin(3*L.z)+L.y*6)+Math.sin(L.z*12-L.y*7);N.applyAxisAngle(R,.19*O+(o()-.5)*.62),f.set(r(E,L)).multiplyScalar(.76+o()*.38+O*.041),h.root.setXYZ(M,L.x,L.y,L.z),h.axis.setXYZ(M,R.x,R.y,R.z),h.grain.setXYZ(M,N.x,N.y,N.z),h.shade.setXYZ(M,f.r,f.g,f.b),h.variation.setXY(M,.62+o()*.68+.08*O,o())}const g={len:{value:s}},p=new Vt({side:Nt,uniforms:g,vertexShader:`
    attribute vec3 root,axis,grain,shade;

    attribute vec2 variation;
    uniform float len;

    varying vec3 tint;
    void main(){
      float t=position.y;
      float L=len*variation.x;
      vec3 tip=axis*L*(.94-.37*t)+L*grain*(.48+.49*t);
      vec3 vRoot=(modelViewMatrix*vec4(root-axis*.016,1.)).xyz;
      vec3 vTip=mat3(modelViewMatrix)*tip;
      vec3 side=normalize(cross(vTip,vRoot));
      vec3 pos=vRoot+vTip*t+side*position.x*(.006+len*.046)*variation.x;
      gl_Position=projectionMatrix*vec4(pos,1.);
      vec3 n=normalize(mat3(modelMatrix)*axis);
      float sun=max(0.,dot(n,normalize(vec3(-.70,.74,-.10))));
      float rim=pow(1.-abs(dot(normalize(vRoot),normalize(normalMatrix*axis))),3.);
      vec3 light=vec3(.62,.60,.62)+vec3(1.25,1.08,.92)*sun+vec3(.40,.30,.22)*max(0.,-n.z);
      tint=shade*light*(.48+.87*t)
            +vec3(1.,.78,.60)*(rim*.22)*t;
    }`,fragmentShader:`varying vec3 tint;
  void main(){
    gl_FragColor=vec4(tint,1.);
    #include <colorspace_fragment>
  }`}),_=new ft(u,p);_.frustumCulled=!1,c.add(_);const d=new Mn(1,40,28),m=d.attributes.position,x=[];for(let M=0;M<m.count;M++){const b=new au().fromBufferAttribute(m,M),y=b.clone().multiply(t);m.setXYZ(M,y.x,y.y,y.z),f.set(r(b,y)).multiplyScalar(.77),x.push(f.r,f.g,f.b)}d.setAttribute("color",new We(x,3));const S=new ft(d,new zt({vertexColors:!0}));return d.computeVertexNormals(),S.castShadow=S.receiveShadow=!0,c.add(S),c}const Cx="#2a2026",gn=(i,e=0,t=0,n=0)=>{const s=new vn;return s.position.set(e,t,n),i.add(s),s},In=(i,e)=>{const t=new Ri;return e(t),t.build(i)};function ea(i,e,t,n,s,r,a=[0,-.5,-.8]){return Rx(i,new Ve(...e),new Ve(...t),n,s,r,o=>new Ve(o.x*.3+a[0],a[1],a[2]),Ze)}function Px(i){const e=gn(i),t=gn(e),n=gn(t,0,.36,.05);e.scale.setScalar(1.12);const s="#a97b55",r="#f0dfc2",a="#4a3433",o=(h,f,g)=>Mt(h).lerp(Mt(f),xn(g));ea(t,[0,.19,0],[.155,.175,.145],5200,.034,h=>o(s,r,nt(.35,.72,h.z+.1*h.y)*nt(.95,.5,Math.abs(h.x)*1.5)),[0,-1,0]),ea(n,[0,0,0],[.165,.132,.14],6200,.028,h=>{const f=nt(.42,.24,Math.hypot((Math.abs(h.x)-.42)*.9,h.y-.05+Math.abs(h.x)*.25))*nt(.2,.5,h.z),g=nt(-.05,-.4,h.y)+nt(.75,.95,h.z)*.8,p=nt(.2,.08,Math.abs(h.y-.4+Math.abs(h.x)*.2))*nt(.3,.6,h.z);return o(o(s,r,Math.max(g,p)),a,f)},[0,.2,-1]),ea(n,[0,-.045,.125],[.062,.045,.06],900,.014,()=>Mt(r),[0,0,-1]);const l=gn(t,0,.09,-.12);ea(l,[0,.01,-.12],[.075,.072,.145],2600,.036,h=>o(s,a,nt(.2,.1,Math.abs((h.z*1.6+2)%.8-.4))+nt(-.6,-.8,h.z)),[0,0,-1]),In(n,h=>{for(const g of[-1,1])h.ball(Ie,a,g*.112,.112,-.012,.047,.052,.025),h.ball(Ie,"#e9b9a4",g*.111,.11,.008,.028,.032,.014),h.ball(Ie,"#1c1417",g*.064,.012,.134,.0185,.021,.012),h.ball(Ie,"#ffffff",g*.064+.006,.02,.1455,.006,.006,.004,8),h.ball(Ie,"#ee9a97",g*.112,-.04,.096,.024,.014,.012);h.ball(Ie,"#241a1c",0,-.024,.189,.019,.0135,.012),h.add(dn([[-.022,-.062,.178,.0035],[-.01,-.07,.184,.0035],[0,-.06,.187,.0035],[.01,-.07,.184,.0035],[.022,-.062,.178,.0035]],{seg:3,around:5,knots:0}),Ie,Cx),h.push(.01,.142,.02,.5,.1);const f=new Mn(1,14,8);f.scale(.045,.006,.075),h.add(f,Ie,"#6fae3c"),h.rod(Ie,"#4c7f2a",[0,.004,-.07],[0,.022,-.1],.004),h.pop()});const c=[],u=[];for(const h of[-1,1]){const f=gn(t,h*.13,.245,.035);In(f,p=>{p.ball(Ie,a,0,-.05,.012,.036,.07,.036),p.ball(Ie,a,0,-.106,.02,.031,.028,.032)}),c.push(f);const g=gn(t,h*.078,.06,.03);In(g,p=>{p.ball(Ie,a,0,-.02,0,.048,.055,.05),p.ball(Ie,a,0,-.045,.04,.043,.025,.06)}),u.push(g)}return{root:e,body:t,head:n,tail:l,arms:c,legs:u}}function Lx(i){const e=gn(i),t=Un(512,512,u=>{u.fillStyle="#f7f1e2",u.fillRect(0,0,512,512);for(let h=0;h<8;h++)u.fillStyle="rgba(46,128,140,.62)",u.fillRect(h*64+12,0,30,512),u.fillRect(0,h*64+12,512,30);u.fillStyle="rgba(255,255,255,.10)";for(let h=0;h<512;h+=4)u.fillRect(0,h,512,1),u.fillRect(h,0,1,512);u.strokeStyle="#2b7f8c",u.lineWidth=18,u.strokeRect(9,9,494,494)}),n=new qn(.72,.5,24,18).rotateX(-_t/2),s=n.attributes.position;for(let u=0;u<s.count;u++)s.setY(u,.012*Math.sin(s.getX(u)*11)*Math.cos(s.getZ(u)*9)+.01);n.computeVertexNormals();const r=new ft(n,new zt({map:Fn(t),roughness:.92,side:Nt}));r.receiveShadow=r.castShadow=!0,e.add(r),In(e,u=>{u.box(Ie,"#8f1f2c",.17,.05,.13,.2,.045,.06,.012,.2),u.box(Ie,"#2a1a1e",.145,.012,.105,.2,.068,.06,.004,.2);for(const[h,f,g]of[[.16,.04,0],[.205,.075,1],[.24,.04,0]]){const p=new mn(.03,.034,.03,3).rotateX(_t/2);u.push(h,.093,f,.2+g).add(p,Ie,"#fffdf5").pop(),u.box(Ie,"#26382f",.024,.02,.034,h,.082,f,.003,.2+g)}u.ball(Ie,"#7fc3ae",-.24,.065,.13,.045,.04,.045),u.rod(Ie,"#7fc3ae",[-.2,.065,.13],[-.165,.09,.13],.011,.007),u.ball(Ie,"#b23a45",-.24,.108,.13,.011),u.push(-.15,.035,.19).add(new mn(.02,.015,.03,14),Ie,"#fdf8ea").pop();for(const[h,f]of["#f59bb5","#fff6e6","#a6cf77"].entries())u.ball(Ie,f,.02+h*.038,.042,.2,.02,.02,.02,12);u.rod(Ie,"#c79a5c",[-.02,.042,.2],[.15,.042,.2],.003)});const a=gn(e,-.33,0,-.17);a.rotation.z=.16;const o=new _r(.25,.11,20,1,!0),l=Un(512,64,u=>{u.fillStyle="#dd3f4c",u.fillRect(0,0,512,64),u.fillStyle="#fff4e4",u.fillRect(0,34,512,11),u.fillStyle="rgba(90,10,30,.35)";for(let h=0;h<20;h++)u.fillRect(h*25.6,0,2.5,64)}),c=new ft(o,new zt({map:Fn(l),side:Nt,roughness:.7,emissive:"#8c1520",emissiveIntensity:.18}));return c.position.y=.56,c.castShadow=c.receiveShadow=!0,a.add(c),In(a,u=>{u.rod(Ft,"#c99e62",[0,-.03,0],[0,.63,0],.0085),u.ball(Ie,"#2a2026",0,.62,0,.014)}),e}function lo(i,e,t){const n=gn(i),s=gn(n),r=gn(s,0,.115,.115);n.scale.setScalar(t);const a=(o,l,c,u)=>{const h=new Mn(1,28,20),f=h.attributes.position,g=new Float32Array(f.count*3),p=new Ve;for(let d=0;d<f.count;d++)p.fromBufferAttribute(f,d),Mt(u(p)).toArray(g,d*3),f.setXYZ(d,p.x*l[0],p.y*l[1],p.z*l[2]);h.setAttribute("color",new pn(g,3)),h.computeVertexNormals();const _=new ft(h,Ie);_.position.set(...c),_.castShadow=!0,o.add(_)};return e?(a(s,[.088,.07,.15],[0,.035,0],o=>o.z>.62?"#5b3a86":o.z>.5?"#fff8ea":o.y<-.1?"#f3dfb4":o.y>.45?"#3d5a6a":"#c98a3f"),a(r,[.052,.052,.062],[0,.03,0],o=>o.y>.62?"#c1491f":o.y>.12&&o.z<.8?"#fff6e4":o.z>.55?"#d9702c":"#c85a26"),In(r,o=>{o.push(0,.05,-.055,0,-.5).ball(Ie,"#1f6b62",0,0,0,.026,.02,.06).pop();for(const l of[-1,1])o.push(l*.042,0,0,l*.3,.5).ball(Ie,"#e58a35",0,-.02,-.02,.014,.045,.028).pop()}),In(s,o=>{for(const l of[-1,1]){o.push(l*.055,.1,-.055,l*.25,-.35,l*-.2);const c=new Mn(1,16,12);c.scale(.011,.066,.05),o.add(c,Ie,"#f0892b"),o.pop()}})):(a(s,[.084,.066,.145],[0,.033,0],o=>o.y<-.15?"#efe7d6":Math.sin(o.z*24+o.x*9)>.5&&o.y<.5?"#cfc0a6":"#8d7f74"),a(r,[.047,.047,.057],[0,.026,0],o=>o.y<-.5?"#f3ece0":"#8b8683")),In(r,o=>{const l=e?.03:.026;for(const c of[-1,1])e||o.ball(Ie,"#fbf6ec",c*.037,l+.012,.024,.014,.017,.017),o.ball(Ie,"#17131a",c*.045,l+.012,.026,.0085,.01,.01,10),o.ball(Ie,"#ffffff",c*.0515,l+.016,.03,.003,.003,.003,6);o.ball(Ie,e?"#e2413c":"#6e6470",0,l-.01,.072,.019,.009,.026)}),In(s,o=>{o.push(0,.06,-.145,0,.5).ball(Ie,e?"#4c4a57":"#75695f",0,0,0,.034,.016,.055).pop(),o.ball(Ie,e?"#a85c2a":"#85776b",0,.075,.095,.036,.05,.04)}),{root:n,body:s,head:r}}function Dx(i){const e=gn(i);return In(e,t=>{for(let n=0;n<64;n++){const s=Ze()*St,r=Ue(.13,.19),a=Ue(0,.07),o=s+Ue(.5,1.1);t.rod(Ie,sn(["#c4a56a","#a98a52","#dcc48b","#8f7a4c"]),[Math.cos(s)*r,a,Math.sin(s)*r],[Math.cos(o)*r,a+Ue(-.015,.02),Math.sin(o)*r],.0065,.004,5)}for(const[n,s]of[[-.03,.02],[.035,.035],[.01,-.04]])t.ball(Ie,"#fbf3e0",n,.035,s,.029,.036,.029);for(let n=0;n<9;n++){const s=Ze()*St;t.push(Math.cos(s)*.16,.075,Math.sin(s)*.16,s,.3).ball(Ie,sn(["#ffd5e0","#f9b0c6"]),0,0,0,.026,.006,.018,8).pop()}}),e}function Nx(i){const e=gn(i,0,.145,-.45);In(e,n=>{n.ball(Ie,"#3f6f96",0,.075,0,.062,.08,.056),n.ball(Ie,"#fbf7ef",0,.182,.008,.058,.05,.052);for(const s of[-1,1])n.ball(Ie,"#1d171a",s*.022,.18,.057,.0065,.0085,.005,8),n.ball(Ie,"#f2a5a0",s*.036,.167,.047,.01,.006,.006,8),n.rod(Ie,"#3f6f96",[s*.05,.115,.01],[.075,.105+s*.028,.055],.018,.015);n.ball(Ie,"#ef8f95",0,.17,.061,.0065,.005,.005,8),n.push(0,.218,0,0,-.1).add(new _r(.106,.062,24),Ie,"#e3bf78"),n.add(new Ai(.103,.005,6,28).rotateX(_t/2).translate(0,-.03,0),Ie,"#b98a45").pop(),n.add(dn([[0,.03,-.05,.014],[.03,.05,-.11,.013],[.01,.12,-.135,.011]],{knots:0}),Ie,"#fbf7ef")});const t=gn(e,.078,.105,.055);return In(t,n=>n.rod(Ie,"#cda765",[0,-.42,0],[0,.34,0],.0085,.007)),{g:e,pole:t}}function Ix(i,e){const t=new Mn(1,18,12),n=t.attributes.position,s=new Float32Array(n.count);for(let l=0;l<n.count;l++){const c=n.getZ(l),u=(1-c)/2;let h=.17*Math.pow(Math.sin(Math.min(1,u*1.12+.08)*_t),.7)+.012,f=h*.95;u>.86&&(h=.018+.2*((u-.86)/.14),f=.02),n.setXYZ(l,n.getX(l)*h,n.getY(l)*f,c),s[l]=u}t.setAttribute("aT",new pn(s,1)),t.computeVertexNormals();const r=new zt({roughness:.5});r.onBeforeCompile=l=>{l.vertexShader=l.vertexShader.replace("#include <common>",`#include <common>
attribute float aT;attribute float aPhase;varying vec3 vF;varying float vS;`).replace("#include <begin_vertex>",`#include <begin_vertex>
transformed.x+=sin(aPhase-aT*4.2)*.17*aT*aT;vF=position;vS=fract(sin(float(gl_InstanceID)*12.7)*91.);`),l.fragmentShader=l.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vF;varying float vS;`).replace("#include <color_fragment>",`float sp=sin(vF.z*(5.+vS*4.)+vS*20.)+.7*sin(vF.x*22.+vS*9.+vF.z*3.);
        vec3 kc=mix(vec3(1.,.96,.90),vS>.72?vec3(.95,.62,.12):vec3(.92,.16,.06),smoothstep(.05,.3,sp));
        diffuseColor.rgb=kc*1.15;`)};const a=new Ea(t,r,e),o=new Nn(new Float32Array(e),1);return t.setAttribute("aPhase",o),a.frustumCulled=!1,i.add(a),{m:a,phase:o}}const Si=(i,e,t)=>{const n=xn(e,0,.9999)*i.at(-1)[3];let s=1;for(;s<i.length-1&&i[s][3]<n;)s++;const r=i[s-1],a=i[s],o=(n-r[3])/(a[3]-r[3]);return t.set(st(r[0],a[0],o),0,st(r[1],a[1],o))},vs=(i,e,t)=>i+Math.atan2(Math.sin(e-i),Math.cos(e-i))*t;function Ux(i,e,t,n){const s=Px(i),r=Lx(i),a=Dx(i),o=[lo(i,!0,1.45),lo(i,!1,1.4)],l=[0,1,2].map(()=>lo(i,!1,.66));l.forEach(I=>I.root.traverse(z=>{if(z.isMesh&&z.geometry.attributes.color){const w=z.geometry.attributes.color;for(let $=0;$<w.count;$++)w.getX($)>.09&&w.setXYZ($,.95,.68,.18)}}));const c=Nx(t),u=Ix(i,9),h=new Ve,f=new Ve,g=new Ot,p=new Ve(1.12,0,2.5),_={main:Array.from({length:60},(I,z)=>Si($n,st(.335,.8,z/59),new Ve)),back:[...Array.from({length:14},(I,z)=>Si($n,st(.8,gh(3.35,-1.1),z/13),new Ve)),...Array.from({length:10},(I,z)=>Si(pr,st(.93,.5,z/9),new Ve))],side:[...Array.from({length:5},(I,z)=>Si($n,st(.335,.372,z/4),new Ve)),...Array.from({length:34},(I,z)=>Si(pr,st(.1,.5,z/33),new Ve))]};for(const I in _){const z=new Mr(_[I],!1,"centripetal");z.arcLengthDivisions=300,_[I]={c:z,len:z.getLength()}}let d,m,x,S;const M=(I,z)=>{const w=e.cellOf(I,z);return w<0?0:e.level(w)},b=(I,z)=>{const w=e.cellOf(I,z);return w<0||!e.wet[w]?0:e.level(w)+e.pile(w)*1.05+.036*e.jam[w]},y=(I,z)=>{const w=e.cellOf(I,z);return w<0?0:e.jam[w]*e.pile(w)};function v(){d={route:"main",at:0,dir:1,wait:9,yaw:null,trips:0,speed:0,side:0},m={x:p.x,z:p.z,yaw:-.2,mode:"rest",hop:0,mat:0,from:null,to:null},x={mode:"swim",nest:0,chick:0,x:3.35,z:1.25,yaw:0,k:0},S=Array.from({length:9},(I,z)=>({s:.3+z*.055,off:Math.sin(z*7.3)*.32,dir:z%3?1:-1,ph:z*1.7,yaw:0,x:null,z:null,y:-.17-.035*(z%4)})),u.m.count=9,r.visible=a.visible=!1,W(0,0)}function E(I,z){const w=d,$=e.open>.62,X=e.raise>.72;w.route==="side"&&w.at>0&&$&&!X&&(w.dir=-1,w.wait=0),w.wait>0&&(w.wait-=I,w.wait<=0&&(w.at<=0?(!$&&X?w.route="side":$&&e.coming<=170?w.route="main":w.wait=.6,w.dir=1):(w.dir=-1,w.route==="main"&&!$&&(X?Object.assign(w,{route:"back",at:0,dir:1}):w.wait=.8),w.route==="side"&&!X&&!$&&(w.wait=.8))));let ee=_[w.route],V=w.wait>0?0:.34;if(V&&w.route==="main"){const Y=xn(w.at+w.dir*.75/ee.len);ee.c.getPointAt(Y,h),y(h.x,h.z)>.075&&e.open<.62?(V=0,w.held=(w.held||0)+I,w.held>1.2&&w.at<.5&&(w.dir=-1,V=.34)):w.held=0,w.dir<0&&w.at<.4&&(V=.34)}w.speed+=(V-w.speed)*Math.min(1,I*1.6),w.at=xn(w.at+w.dir*w.speed*I/ee.len),w.wait<=0&&(w.dir>0&&w.at>=1||w.dir<0&&w.at<=0)&&(w.trips++,w.wait=w.at<=0?6:w.route==="side"?16:5,w.held=0),w.route==="back"&&w.at>=1&&Object.assign(w,{route:"side",at:1,dir:-1,wait:16}),ee=_[w.route],ee.c.getPointAt(w.at,h),ee.c.getTangentAt(w.at,f);const le=Math.atan2(f.x,f.z);w.yaw=w.yaw===null?le:vs(w.yaw,le,1-Math.exp(-I*3));const ve=Math.max(M(h.x,h.z),w.route==="main"?-1:-.02);t.position.set(h.x,ve+.012+.006*Math.sin(z*1.7),h.z),t.rotation.set(.012*Math.sin(z*1.3),w.yaw,.022*Math.sin(z*1.1)),c.pole.rotation.set(.24+.3*Math.sin(z*2.2)*(w.speed/.34),0,-.28),c.g.rotation.y=w.dir<0?_t*.85:.1,e.bow=w.speed>.03?{x:h.x,z:h.z,fx:Math.sin(w.yaw),fz:Math.cos(w.yaw),long:.66,wide:.27}:{x:h.x,z:h.z,fx:Math.sin(w.yaw),fz:Math.cos(w.yaw),long:.6,wide:.2}}function L(){const{x:I,z,mass:w}=e.isle;if(w<620)return null;let $=null,X=0;for(let ee=-6;ee<=6;ee++)for(let V=-6;V<=6;V++){const le=I+ee*.13,ve=z+V*.13,Y=Math.min(y(le,ve),y(le+.24,ve),y(le-.24,ve),y(le,ve+.2),y(le,ve-.2));if(Math.hypot(le-t.position.x,ve-t.position.z)<.75)continue;const q=Y-.012*Math.hypot(ee,V)*.13;Y>.068&&q>X&&(X=q,$={x:le,z:ve})}return $}function R(I,z){const w=m;if(w.mode==="rest"){const Re=L();if(w.ready=Re?(w.ready||0)+I:0,w.ready>1.6){const ue=w.x-Re.x,De=w.z-Re.z;w.path=[{x:1.28,z:1.62},{x:Re.x+ue*.12,z:Re.z+De*.12-0}],w.spot=Re,w.mode="go",w.i=0,w.k=0,w.from={x:w.x,z:w.z}}}const $=(Re,ue)=>{const De=Math.hypot(Re.x-w.from.x,Re.z-w.from.z)||.001;return w.k=Math.min(1,w.k+I*ue/De),w.x=st(w.from.x,Re.x,w.k),w.z=st(w.from.z,Re.z,w.k),w.yaw=vs(w.yaw,Math.atan2(Re.x-w.from.x,Re.z-w.from.z),Math.min(1,I*8)),w.k>=1};let X=0;if(w.mode==="go"||w.mode==="leave"){const Re=w.path[w.i],ue=Rn((w.from.x+Re.x)/2,(w.from.z+Re.z)/2).sd<.02,De=$(Re,ue?.95:.6);X=ue?Math.sin(w.k*_t)*.3:Math.abs(Math.sin(z*9))*.03,De&&(w.i++,w.k=0,w.from={x:w.x,z:w.z},w.i>=w.path.length&&(w.mode=w.mode==="go"?"picnic":"rest"))}w.mode==="picnic"?(w.mat=Math.min(1,w.mat+I*1.1),w.yaw=vs(w.yaw,.12,Math.min(1,I*4)),(y(w.spot.x,w.spot.z)<.05||e.isle.mass<380)&&(w.mode="leave",w.path=[{x:1.28,z:1.62},{x:p.x,z:p.z}],w.i=w.k=0,w.from={x:w.x,z:w.z})):w.mode!=="go"&&(w.mat=Math.max(0,w.mat-I*2.4));const ee=Rn(w.x,w.z),V=ee.sd>.03?Gt(w.x,w.z,ee):Math.max(b(w.x,w.z),0);w.y=w.y===void 0?V:st(w.y,V,Math.min(1,I*10));const le=w.mode==="picnic"||w.mode==="rest"?1:0;w.sit=st(w.sit??le,le,Math.min(1,I*5));const{root:ve,body:Y,head:q,arms:ie,legs:fe,tail:ce}=s;ve.position.set(w.x,w.y+X+(w.mode==="picnic"?.018:0),w.z),ve.rotation.y=w.yaw,Y.position.y=-.035*w.sit,Y.scale.y=1+.014*Math.sin(z*2.2),q.rotation.set(.05*Math.sin(z*.9),.35*Math.sin(z*.43)*w.sit,.07*Math.sin(z*.7)),ce.rotation.y=.5*Math.sin(z*1.6);const be=w.mode==="picnic"?Math.max(0,Math.sin(z*.8)):0;if(ie.forEach((Re,ue)=>Re.rotation.set(-.35-.95*be*(ue?1:.25)+(1-w.sit)*.6*Math.sin(z*9+ue*_t),0,(ue?1:-1)*.22)),fe.forEach((Re,ue)=>Re.rotation.x=-.75*w.sit+(1-w.sit)*.7*Math.sin(z*9+ue*_t)),w.spot){r.visible=w.mat>.01;const Re=b(w.spot.x,w.spot.z);r.position.set(w.spot.x,st(r.visible&&r.position.y?r.position.y:Re,Re,.1),w.spot.z),r.position.y=Re+.012,r.rotation.y=.12;const ue=w.mat;r.scale.set(nt(0,.55,ue),nt(.3,1,ue)*.999+.001,nt(.2,.8,ue)+.001),w.mode==="picnic"&&(w.x=st(w.x,w.spot.x-.02,Math.min(1,I*2)),w.z=st(w.z,w.spot.z-.1,Math.min(1,I*2)))}else r.visible=!1}function N(I,z){const w=x,$=e.raft,X=$.mass>420&&$.height>.09;w.k=xn(w.k+(X?I:-I)*.5),w.mode==="swim"&&w.k>=1&&(w.mode="nest"),w.mode==="nest"&&w.k<=0&&(w.mode="swim",w.chick=0),X&&(w.hx=w.hx===void 0?$.x:st(w.hx,$.x,I*.6),w.hz=w.hz===void 0?$.z:st(w.hz,$.z,I*.6)),w.nest=xn(w.nest+(w.mode==="nest"?I*.32:-I*.8)),w.nest>=1&&(w.chick+=I);const ee=w.hx===void 0?0:b(w.hx,w.hz);a.visible=w.nest>.02,a.visible&&(a.position.set(w.hx,ee-.012,w.hz),a.scale.setScalar(Math.max(.01,1.2*nt(.15,.9,w.nest)))),o.forEach((V,le)=>{let ve,Y;const q=z*.33+le*.75;w.mode==="nest"?(ve=w.hx+(le?0:.42),Y=w.hz+(le?0:.2)):(ve=4.32+.3*Math.sin(q)-le*.16,Y=1.55+.55*Math.cos(q)+le*.28),(V.x===void 0||I===0)&&(V.x=ve,V.z=Y,V.yaw=0);const ie=ve-V.x,fe=Y-V.z,ce=Math.hypot(ie,fe),be=Math.min(ce,.36*I);ce>.012?(V.x+=ie/ce*be,V.z+=fe/ce*be,ce>.03&&(V.yaw=vs(V.yaw,Math.atan2(ie,fe),Math.min(1,I*3)))):V.yaw=vs(V.yaw,le?.35:-.75,Math.min(1,I*2));const Re=nt(.03,.09,y(V.x,V.z)),ue=w.mode==="nest"&&le&&ce<.05?.03:0,De=b(V.x,V.z)+ue*w.nest-.012+.006*Math.sin(z*2.1+le)*(1-Re);V.y=V.y===void 0||I===0?De:st(V.y,De,Math.min(1,I*7)),V.root.position.set(V.x,V.y,V.z),V.root.rotation.set(0,V.yaw,.03*Math.sin(z*1.8+le)),V.head.rotation.set(.12*Math.sin(z*.8+le*2),.4*Math.sin(z*.5+le*3),0),V.head.position.z=.115+.007*Math.sin(z*4+le)}),l.forEach((V,le)=>{const ve=nt(4+le*1.3,5+le*1.3,w.chick);if(V.root.visible=ve>0&&w.mode==="nest",!V.root.visible)return;const Y=z*.5+le*.62,q=w.hx+Math.cos(Y)*.42,ie=w.hz+Math.sin(Y)*.36;V.root.position.set(q,b(q,ie)-.008+Math.abs(Math.sin(z*7+le))*.012,ie),V.root.rotation.y=-Y,V.root.scale.setScalar(.66*ve)})}function O(I,z){const w=e.isle;S.forEach(($,X)=>{const ee=w.mass>350&&X<6;let V,le;if($.s+=I*$.dir*(.012+.003*(X%3)),($.s>.92||$.s<.2)&&($.dir*=-1),ee){const fe=z*(.34+.03*X)*(X%2?1:-1)+X*1.05,ce=.62+.09*(X%3);V=w.x-.28+Math.cos(fe)*ce*1.15,le=w.z+.12+Math.sin(fe)*ce*.8,Rn(V,le).main>-.16&&(Si($n,.42+.03*Math.sin(fe),h),V=h.x,le=h.z)}else{Si($n,$.s,h),Si($n,$.s+.01,f);const fe=Math.hypot(f.x-h.x,f.z-h.z)||1,ce=$.off+.12*Math.sin(z*.4+X);V=h.x-(f.z-h.z)/fe*ce,le=h.z+(f.x-h.x)/fe*ce}$.x===null&&($.x=V,$.z=le);const ve=V-$.x,Y=le-$.z,q=Math.hypot(ve,Y),ie=Math.min(q,.42*I);q>.002&&($.x+=ve/q*ie,$.z+=Y/q*ie,$.yaw=vs($.yaw,Math.atan2(ve,Y),Math.min(1,I*4))),$.ph+=I*(3.4+ie/Math.max(I,.001)*9),g.position.set($.x,$.y,$.z),g.rotation.set(0,$.yaw,0),g.scale.setScalar(.17+.02*(X%3)),g.updateMatrix(),u.m.setMatrixAt(X,g.matrix),u.phase.setX(X,$.ph)}),u.m.instanceMatrix.needsUpdate=u.phase.needsUpdate=!0}function W(I,z){E(I,z),R(I,z),N(I,z),O(I,z)}let D=null;return{update:W,reset(){D=null,m=d=x=null,o.forEach(I=>I.x=I.y=void 0),v()},shaken(I){D=I},get spots(){return{host:s.root.position,nest:a.position,boat:t.position}},state:()=>({boat:{route:d.route,at:d.at,x:t.position.x,z:t.position.z,trips:d.trips},tanuki:m.mode,ducks:x.mode,nest:x.nest,lastShaken:D})}}function Fx({canvas:i,camera:e,renderer:t,scene:n,boughs:s,flow:r,shake:a,reset:o,resized:l}){const c=document.querySelector("header"),u=document.querySelector("footer strong"),h=document.querySelector("#back"),f=new ip,g=new he,p=new Ve,_=new Ve,d=new Ve,m=new Ve,x=new Ve(.12,1,0),S=x.clone(),M={az:.06,el:.42,zoom:1},b={...M},y=new Map;let v=null,E=0,L=null;const R=new Gn(new Ve(0,1,0)),N=Object.values(s),O=N.map(q=>{const ie=document.createElement("button");return ie.className="tag "+q.id,ie.textContent=q.label,ie.dataset.bough=q.id,document.body.append(ie),ie});function W(q){if(v?.bough&&(v.bough.goal.set(0,0),!q&&!v.done)){const ie=v.pull;ie<.12?a(v.bough.id,.8):a(v.bough.id,.8+Math.min(1,ie)*.8,-v.dir.x*ie*1.3,-v.dir.z*ie*1.3)}v=null}function D(){W(!0);for(const q of[...y.keys()])i.hasPointerCapture(q)&&i.releasePointerCapture(q);y.clear()}function I(){D();const q=innerWidth,ie=innerHeight,fe=Math.min(devicePixelRatio,2,Math.sqrt(34e5/(q*ie)));t.setPixelRatio(fe),t.setSize(q,ie,!1),e.aspect=q/ie,e.updateProjectionMatrix(),l(q,ie,fe)}I(),addEventListener("resize",I),addEventListener("blur",D),document.addEventListener("visibilitychange",D);const z=(q,ie)=>(g.set(2*q/innerWidth-1,1-2*ie/innerHeight),f.setFromCamera(g,e),f);function w(q,ie){z(q,ie);let fe=null,ce=1/0;for(const Re of N){const ue=f.intersectObjects(Re.hit.children,!1)[0];ue&&ue.distance<ce&&(ce=ue.distance,fe=Re)}if(fe)return{bough:fe};const be=-f.ray.direction.y;if(be<=0)return null;for(let Re=vh+.36;Re>=-xh;Re-=kt*Math.max(be,.05)*.5){f.ray.at((f.ray.origin.y-Re)/be,p);const ue=r.cellOf(p.x,p.z);if(!(ue<0)&&r.jam[ue]>.3&&r.dens[ue]>2&&Re<=r.level(ue)+r.pile(ue)+.06)return R.constant=-Re,{rake:p.clone()}}return null}const $=()=>{const[q,ie]=y.values();return Math.max(1,Math.hypot(q.x-ie.x,q.y-ie.y))};function X(q,ie){z(q,ie);const fe=new Gn().setFromNormalAndCoplanarPoint(e.getWorldDirection(p),S);f.ray.intersectPlane(fe,_)&&_.clamp(new Ve(-5,0,-4),new Ve(5,2.8,3.6))}function ee(q){const ie=zs.clamp(q,.8,5);ie<=1?S.copy(x):ie<b.zoom?S.lerp(x,(b.zoom-ie)/(b.zoom-1)):S.lerp(_,1-Math.max(1,b.zoom)/ie),b.zoom=ie}function V(q,ie){if(q.button!==0||y.size>=2)return;L=null,i.setPointerCapture(q.pointerId);const fe=q.clientX,ce=q.clientY;if(y.set(q.pointerId,{x:fe,y:ce}),y.size===2){W(!0),E=$();const[be,Re]=y.values();X((be.x+Re.x)/2,(be.y+Re.y)/2);return}v={x:fe,y:ce,pull:0,dir:new Ve,...ie||w(fe,ce)}}i.onpointerdown=q=>V(q),O.forEach((q,ie)=>{q.onpointerdown=fe=>{fe.preventDefault(),V(fe,{bough:N[ie]})},q.onclick=fe=>{fe.detail===0&&a(N[ie].id,.8)}}),i.onpointermove=q=>{const ie=y.get(q.pointerId),fe=q.clientX,ce=q.clientY;if(!ie){q.pointerType==="mouse"&&(i.style.cursor=w(fe,ce)?"pointer":"grab");return}if(y.set(q.pointerId,{x:fe,y:ce}),y.size===2){const be=$();ee(b.zoom*be/E),E=be;return}if(v)if(v.bough){const be=(fe-v.x)/130,Re=(ce-v.y)/130;v.pull=Math.min(1,Math.hypot(be,Re)),d.setFromMatrixColumn(e.matrixWorld,0),m.set(-d.z,0,d.x),v.dir.copy(d).multiplyScalar(be).addScaledVector(m,Re).setY(0),v.dir.lengthSq()>1e-6&&v.dir.normalize(),v.bough.goal.set(v.dir.x*v.pull*.42,v.dir.z*v.pull*.42)}else if(v.rake){if(z(fe,ce),f.ray.intersectPlane(R,p)){const be=v.rake,Re=p.x-be.x,ue=p.z-be.z,De=Math.hypot(Re,ue),qe=Math.min(12,Math.ceil(De/.08));for(let ae=0;ae<qe;ae++)r.rake(be.x+Re*ae/qe,be.z+ue*ae/qe,Re/qe,ue/qe);be.copy(p)}}else b.az-=(fe-ie.x)*St/Math.min(innerWidth*1.15,1150),b.el=zs.clamp(b.el+(ce-ie.y)*.0048,.09,1.35)},i.onpointerup=q=>{y.has(q.pointerId)&&(y.delete(q.pointerId),W(!1))},i.onpointercancel=D,i.onlostpointercapture=q=>{y.has(q.pointerId)&&D()},i.oncontextmenu=q=>q.preventDefault(),i.addEventListener("wheel",q=>{q.preventDefault(),L=null,X(q.clientX,q.clientY),ee(b.zoom*Math.exp(-q.deltaY*.0012))},{passive:!1});function le(){D(),L=null,Object.assign(b,M),S.copy(x)}h.onclick=()=>{D();const q=Math.cos(b.az-.06)>0,ie=q?2.62:M.az,fe=ie-b.az;L={from:{...b},aim:S.clone(),to:q?new Ve(1.5,.42,-.35):x,az:Math.atan2(Math.sin(fe),Math.cos(fe)),rear:q,k:0}},document.querySelector("#reset").onclick=()=>{le(),o()};const ve=q=>{const ie=q.state();return Math.cos(b.az-.06)<-.2&&b.zoom>1.4?r.raise>.4?"水位线：桥后落下去了，水都绕去了茶屋":"水位线刻在桥背，摇枝之后再来看":ie.tanuki==="picnic"&&ie.boat.route==="side"?ie.ducks==="nest"?"两座花洲，各有各的客人":"小舟改道茶屋，拖动花洲可疏通桥洞":ie.tanuki==="picnic"?"狸猫在花洲上铺开了席子":ie.ducks==="nest"?"鸳鸯在回湾的花筏上安了家":r.raise>.15?"桥洞堵住了，水正漫进浅溪":r.isle.mass>200?"花瓣卡在桥洞前，再摇几下看看":r.raft.mass>120?"回湾把花瓣卷成了花筏":ie.lastShaken==="side"?"花瓣躺在浅溪里，摇上游枝让水涨起来":ie.lastShaken?"看花瓣顺着水流漂去哪里":"摇一摇花枝，看花瓣漂去哪里"};let Y=1;return{view:b,aim:S,home:le,update(q,ie){if(L){const ue=L;ue.k=Math.min(1,ue.k+q*.85);const De=zs.smootherstep(ue.k,0,1);b.az=ue.from.az+De*ue.az,b.el=zs.lerp(ue.from.el,ue.rear?.3:M.el,De),b.zoom=zs.lerp(ue.from.zoom,ue.rear?2.7:1,De),S.lerpVectors(ue.aim,ue.to,De),ue.k===1&&(L=null)}const fe=e.aspect<1,ce=Math.max(19.6,(fe?27.5:28.5)/e.aspect);e.zoom=b.zoom,e.updateProjectionMatrix(),e.position.set(Math.sin(b.az)*Math.cos(b.el),Math.sin(b.el),Math.cos(b.az)*Math.cos(b.el)).multiplyScalar(ce).add(S),e.lookAt(S),e.updateMatrixWorld();const be=Math.cos(b.az-.06)>0;c.classList.toggle("away",b.zoom>1.35);const Re=be?"桥背":"回前岸";if(h.textContent!==Re&&(h.textContent=Re),N.forEach((ue,De)=>{p.copy(ue.tip),p.y-=.2,ue.group.localToWorld(p),p.project(e);const qe=(p.x+1)*innerWidth/2,ae=(1-p.y)*innerHeight/2,me=b.zoom>2.2||qe<30||qe>innerWidth-30||ae<40||ae>innerHeight-50;O[De].hidden!==me&&(O[De].hidden=me),me||(O[De].style.transform=`translate(-50%,0) translate(${qe.toFixed(1)}px,${ae.toFixed(1)}px)`)}),Y+=q,Y>.3){Y=0;const ue=ve(ie);u.textContent!==ue&&(u.textContent=ue)}}}}const la={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};class br{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const Ox=new Pl(-1,1,1,-1,0,1);class zx extends Tt{constructor(){super(),this.setAttribute("position",new We([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new We([0,2,0,0,2,0],2))}}const Bx=new zx;class Ah{constructor(e){this._mesh=new ft(Bx,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,Ox)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class Rh extends br{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof Vt?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=va.clone(e.uniforms),this.material=new Vt({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new Ah(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class ou extends br{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){const s=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}}class Hx extends br{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class Gx{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){const n=e.getSize(new he);this._width=n.width,this._height=n.height,t=new on(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Wt}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Rh(la),this.copyPass.material.blending=Wi,this.timer=new tp}swapBuffers(){const e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){const t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());const t=this.renderer.getRenderTarget();let n=!1;for(let s=0,r=this.passes.length;s<r;s++){const a=this.passes[s];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),a.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),a.needsSwap){if(n){const o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}ou!==void 0&&(a instanceof ou?n=!0:a instanceof Hx&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){const t=this.renderer.getSize(new he);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;const n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class kx extends br{constructor(e,t,n=null,s=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new je}render(e,t,n){const s=e.autoClear;e.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=s}}const Vx={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new je(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};class Cs extends br{constructor(e,t=1,n,s){super(),this.strength=t,this.radius=n,this.threshold=s,this.resolution=e!==void 0?new he(e.x,e.y):new he(256,256),this.clearColor=new je(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new on(r,a,{type:Wt,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){const h=new on(r,a,{type:Wt,depthBuffer:!1});h.texture.name="UnrealBloomPass.h"+u,h.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(h);const f=new on(r,a,{type:Wt,depthBuffer:!1});f.texture.name="UnrealBloomPass.v"+u,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),r=Math.round(r/2),a=Math.round(a/2)}const o=Vx;this.highPassUniforms=va.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Vt({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];const l=[6,10,14,18,22];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new he(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;const c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new k(1,1,1),new k(1,1,1),new k(1,1,1),new k(1,1,1),new k(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=va.clone(la.uniforms),this.blendMaterial=new Vt({uniforms:this.copyUniforms,vertexShader:la.vertexShader,fragmentShader:la.fragmentShader,premultipliedAlpha:!0,blending:co,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new je,this._oldClearAlpha=1,this._basic=new Xi,this._fsQuad=new Ah(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new he(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(e,t,n,s,r){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();const a=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=Cs.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=Cs.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this._fsQuad.render(e),o=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(n),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=a}_getSeparableBlurMaterial(e){const t=[],n=e/3;for(let a=0;a<e;a++)t.push(.39894*Math.exp(-.5*a*a/(n*n))/n);const s=[],r=[];for(let a=1;a<e;a+=2){const o=t[a],l=a+1<e?t[a+1]:0,c=o+l;s.push((a*o+(a+1)*l)/c),r.push(c)}return new Vt({defines:{KERNEL_PAIRS:s.length},uniforms:{colorTexture:{value:null},invSize:{value:new he(.5,.5)},direction:{value:new he(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:s},gaussianWeights:{value:r}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				#include <common>

				varying vec2 vUv;

				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float centerWeight;
				uniform float gaussianOffsets[KERNEL_PAIRS];
				uniform float gaussianWeights[KERNEL_PAIRS];

				void main() {

					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * centerWeight;

					for ( int i = 0; i < KERNEL_PAIRS; i ++ ) {

						vec2 uvOffset = direction * invSize * gaussianOffsets[ i ];
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += ( sample1 + sample2 ) * gaussianWeights[ i ];

					}

					gl_FragColor = vec4( diffuseSum, 1.0 );

				}`})}_getCompositeMaterial(e){return new Vt({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				varying vec2 vUv;

				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor( const in float factor ) {

					float mirrorFactor = 1.2 - factor;
					return mix( factor, mirrorFactor, bloomRadius );

				}

				void main() {

					// 3.0 for backwards compatibility with previous alpha-based intensity
					vec3 bloom = 3.0 * bloomStrength * (
						lerpBloomFactor( bloomFactors[ 0 ] ) * bloomTintColors[ 0 ] * texture2D( blurTexture1, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 1 ] ) * bloomTintColors[ 1 ] * texture2D( blurTexture2, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 2 ] ) * bloomTintColors[ 2 ] * texture2D( blurTexture3, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 3 ] ) * bloomTintColors[ 3 ] * texture2D( blurTexture4, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 4 ] ) * bloomTintColors[ 4 ] * texture2D( blurTexture5, vUv ).rgb
					);

					float bloomAlpha = max( bloom.r, max( bloom.g, bloom.b ) );
					gl_FragColor = vec4( bloom, bloomAlpha );

				}`})}}Cs.BlurDirectionX=new he(1,0);Cs.BlurDirectionY=new he(0,1);function Wx(i,e,t){const n=new on(4,4,{type:Wt,samples:4}),s=new Gx(i,n);s.addPass(new kx(e,t));const r=new Cs(new he(4,4),.2,.55,.86);s.addPass(r);const a=new Rh({uniforms:{tDiffuse:{value:null}},vertexShader:"varying vec2 vU;void main(){vU=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`uniform sampler2D tDiffuse;varying vec2 vU;
    vec3 neutral(vec3 c){float st=.8-.04,d=.15;float x=min(c.r,min(c.g,c.b));float o=x<.08?x-6.25*x*x:.04;c-=o;
      float p=max(c.r,max(c.g,c.b));if(p<st)return c;float e=1.-st;float n=1.-e*e/(p+e-st);c*=n/p;float g=1.-1./(d*(p-n)+1.);return mix(c,vec3(n),g);}
    void main(){
      vec3 c=texture2D(tDiffuse,vU).rgb;
      c=neutral(c*1.02);
      float l=dot(c,vec3(.2126,.7152,.0722));
      c=mix(vec3(l),c,1.08);
      vec2 q=vU-.5;c*=1.-.34*smoothstep(.18,.85,dot(q,q)*2.);
      c=mix(c*12.92,1.055*pow(max(c,0.),vec3(1./2.4))-.055,step(.0031308,c));
      gl_FragColor=vec4(c,1.);
    }`});return s.addPass(a),{resize(o,l,c){s.setPixelRatio(c),s.setSize(o,l)},async warm(){i.setRenderTarget(n);const o=i.compileAsync(e,t);i.setRenderTarget(null),await o},render:()=>s.render()}}const Ch=document.querySelector("canvas"),Pi=new $v({canvas:Ch,antialias:!1,powerPreference:"high-performance"});Pi.shadowMap.enabled=!0;Pi.shadowMap.type=$s;Pi.toneMapping=Qn;const Ut=new Uu,Sa=new Dn(27,1,.5,120),Li=new th("#ffe6cc",4.1);Li.position.copy(yh).multiplyScalar(16);Li.castShadow=!0;Li.shadow.mapSize.set(2048,2048);Object.assign(Li.shadow.camera,{left:-8,right:8,top:7,bottom:-7,near:4,far:30});Li.shadow.bias=-6e-4;Li.shadow.normalBias=.03;Li.shadow.radius=3;const Ph=new th("#cfe9ff",.6);Ph.position.set(4,5,9);Ut.add(Li,Ph,new $d("#dff4ff","#86b08a",1.35));const _n=tx(),Lh=lx(Ut);{const i=new Uu;i.add(Lh.dome.clone());const e=new dr(Pi);Ut.environment=e.fromScene(i,.02).texture,Ut.environmentIntensity=.45,e.dispose()}ox(Ut);sx(Ut);rx(Ut);ax(Ut);xx(Ut,[[-4.75,2.35,.4,.78],[-5.45,1.2,.3,.8],[.15,3.75,.34,.74],[2,-3.55,.4,.85],[-1.55,-3.75,.42,.85],[5.4,-1.2,.3,.8],[5.5,2.35,.3,.75],[-2,-2.85,.34,.8]]);const ya=hx(Ut,_n);Sh(Ut,[[-4.72,1.62,-3.3],[-4.7,1.6,-3.05],[-4.68,1.05,-2.86],[-4.68,.78,-2.72],[-4.7,.42,-2.55],[-4.72,0,-2.42]],[.24,.32,.36,.42,.46,.5]);Sh(Ut,[[4.04,-.02,3.95],[4.08,-.045,4.12],[4.12,-.07,4.27],[4.16,-.26,4.38],[4.19,-.6,4.42],[4.2,-.99,4.43]],[1,.86,.78,.74,.74,.78]);const Dh=Mx(Ut,_n,ya),{boughs:Ca}=vx(Ut);bx(Ut);Tx(Ut);Th(Ut,.28,-.62,.95);Th(Ut,-3.55,2.72,1.05);const Xx=Ax(Ut),Er=Ux(Ut,_n,Xx),Il=Wx(Pi,Ut,Sa),Ul=[];Ut.traverse(i=>{i.isInstancedMesh&&i.count>3e3&&Ul.push(i)});Ul.push(Dh.loose,Lh.pool);let gr=0,ca=0,lu=performance.now();function qx(i,e){if(i.energy<=0)return;const t=Math.min(i.energy,420*e/1);for(i.debt=(i.debt||0)+t,i.energy-=t;i.debt>=1;){i.debt--;const n=i.drop,s=Ze()*6.283,r=Math.sqrt(Ze());_n.spawn(n[0]+Math.cos(s)*r*n[3],n[1]+Ue(-.1,.5),n[2]+Math.sin(s)*r*n[4],i.throw.x*Ue(.5,1.4),.25*Ze(),i.throw.y*Ue(.5,1.4))}}function Yx(i,e=.75,t=0,n=0){const s=Ca[i],r=640*e*s.bloom;s.energy=Math.min(1100,s.energy+r),s.bloom=Math.max(.35,s.bloom-.16*e),s.throw=new he(t,n),s.speed.x+=2.2*e+t,s.speed.y+=1.2*e+n,Er.shaken(i)}function Zx(i){for(const e of Object.values(Ca)){for(let r=0;r<3;r++){const a=i/3;e.speed.x+=((e.goal.x-e.bend.x)*130-e.speed.x*5)*a,e.speed.y+=((e.goal.y-e.bend.y)*130-e.speed.y*5)*a,e.bend.addScaledVector(e.speed,a)}const n=Math.sin(gr*.9+e.drop[0])*.008;e.group.rotation.set(e.bend.y*.55,n,-e.bend.x*.55+n),e.bell.rotation.set(e.speed.y*.12+n*6,0,-e.speed.x*.14+n*5);const s=Math.min(1,e.speed.length()*.5);e.mat.uniforms.uShake.value=s,e.bloom=Math.min(1,e.bloom+i*.012),e.mat.uniforms.uThin.value=(1-e.bloom)*.5,qx(e,i)}}const Fl=Object.values(Ca);function Nh(i){for(ca+=i*9;ca>1;){ca--;const e=Fl[Math.floor(Ze()*3)],t=e.puffs[Math.floor(Ze()*e.puffs.length)];_n.spawn(t[0]+Ue(-1,1)*t[3],t[1]-.2,t[2]+Ue(-1,1)*t[3],.1,0,.1,1)}}function Kx(i){gr+=i,Zx(i),Nh(i),_n.step(i),Er.update(i,gr)}function Jx(){_n.scatter(760);for(let i=0;i<90;i++)Nh(1/30),_n.step(1/30)}function Ih(){gr=ca=0,_n.reset();for(const i of Fl)i.bend.set(0,0),i.speed.set(0,0),i.goal.set(0,0),i.energy=i.debt=0,i.bloom=1;Jx(),Er.reset()}const Uh=Fx({canvas:Ch,camera:Sa,renderer:Pi,scene:Ut,boughs:Ca,flow:_n,shake:Yx,reset:Ih,resized:(i,e,t)=>{Il.resize(i,e,t),ya.resize(i*t,e*t)}});Ih();let Fh=0;function Oh(i){Kx(i),Ci.value=gr,Uh.update(i,Er),ya.update(),Dh.update(),Sa.updateMatrixWorld(),ya.mirror(Pi,Sa,Ul),Il.render(),Fh++}await Il.warm();Oh(0);window.__GAME_LOADING__?.ready();Pi.setAnimationLoop(i=>{const e=Math.min(.05,Math.max(0,(i-lu)/1e3));lu=i,document.hidden||Oh(e)});window.petalIsle=()=>({view:{...Uh.view},open:_n.open,rise:_n.raise,isle:{..._n.isle},raft:{..._n.raft},boughs:Object.fromEntries(Fl.map(i=>[i.id,{bloom:i.bloom,bend:i.bend.length(),energy:i.energy}])),...Er.state(),frame:Fh});
