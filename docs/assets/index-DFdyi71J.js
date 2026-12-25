(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const a of s)if(a.type==="childList")for(const o of a.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function e(s){const a={};return s.integrity&&(a.integrity=s.integrity),s.referrerPolicy&&(a.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?a.credentials="include":s.crossOrigin==="anonymous"?a.credentials="omit":a.credentials="same-origin",a}function n(s){if(s.ep)return;s.ep=!0;const a=e(s);fetch(s.href,a)}})();const Rf="modulepreload",Cf=function(i,t){return new URL(i,t).href},Tc={},nu=function(t,e,n){let s=Promise.resolve();if(e&&e.length>0){let c=function(h){return Promise.all(h.map(f=>Promise.resolve(f).then(u=>({status:"fulfilled",value:u}),u=>({status:"rejected",reason:u}))))};const o=document.getElementsByTagName("link"),r=document.querySelector("meta[property=csp-nonce]"),l=r?.nonce||r?.getAttribute("nonce");s=c(e.map(h=>{if(h=Cf(h,n),h in Tc)return;Tc[h]=!0;const f=h.endsWith(".css"),u=f?'[rel="stylesheet"]':"";if(n)for(let g=o.length-1;g>=0;g--){const v=o[g];if(v.href===h&&(!f||v.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${h}"]${u}`))return;const p=document.createElement("link");if(p.rel=f?"stylesheet":Rf,f||(p.as="script"),p.crossOrigin="",p.href=h,l&&p.setAttribute("nonce",l),document.head.appendChild(p),f)return new Promise((g,v)=>{p.addEventListener("load",g),p.addEventListener("error",()=>v(new Error(`Unable to preload CSS for ${h}`)))})}))}function a(o){const r=new Event("vite:preloadError",{cancelable:!0});if(r.payload=o,window.dispatchEvent(r),!r.defaultPrevented)throw o}return s.then(o=>{for(const r of o||[])r.status==="rejected"&&a(r.reason);return t().catch(a)})};const Bl="188",kf=0,Ec=1,Lf=2,_o=1,Pf=2,ga=3,xs=0,Di=1,ki=2,gs=0,wa=1,Ac=2,Rc=3,Cc=4,su=5,Vs=100,zf=101,Df=102,If=103,Nf=104,au=200,ou=201,Uf=202,Ff=203,Hl=204,Gl=205,Of=206,Bf=207,Hf=208,Gf=209,Vf=210,Wf=211,qf=212,Xf=213,$f=214,Gr=0,Vr=1,Wr=2,Ra=3,qr=4,Xr=5,$r=6,Kr=7,ru=0,Kf=1,Yf=2,_n=0,lu=1,cu=2,hu=3,uu=4,fu=5,du=6,pu=7,kc="attached",jf="detached",mu=300,Qn=301,vs=302,Mo=303,bo=304,Po=1e3,Nn=1001,Yr=1002,De=1003,Jo=1004,Lc=1005,Je=1006,Zf=1007,ts=1008,Wi=1009,gu=1010,xu=1011,Ca=1012,Vl=1013,rn=1014,Li=1015,qi=1016,Wl=1017,ql=1018,Ys=1020,vu=35902,_u=35899,Mu=1021,bu=1022,Hi=1023,On=1026,kn=1027,qo=1028,Xl=1029,_s=1030,$l=1031,Kl=1033,yo=33776,So=33777,wo=33778,To=33779,jr=35840,Zr=35841,Jr=35842,Qr=35843,tl=36196,el=37492,il=37496,nl=37488,sl=37489,zo=37490,al=37491,ol=37808,rl=37809,ll=37810,cl=37811,hl=37812,ul=37813,fl=37814,dl=37815,pl=37816,ml=37817,gl=37818,xl=37819,vl=37820,_l=37821,Ml=36492,bl=36494,yl=36495,Sl=36283,wl=36284,Do=36285,Tl=36286,Jf=3200,Pc=0,Qf=1,Ln="",Bi="srgb",ka="srgb-linear",Io="linear",_e="srgb",Qo=7680,td=519,ed=512,id=513,nd=514,Yl=515,sd=516,ad=517,yu=518,Su=519,od=35044,tr=35048,an="300 es",on=2e3,No=2001;function rd(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Uo(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function ld(){const i=Uo("canvas");return i.style.display="block",i}const zc={};function Dc(...i){const t="THREE."+i.shift();console.log(t,...i)}function wu(i){const t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){const e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function $t(...i){i=wu(i);const t="THREE."+i.shift();{const e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function me(...i){i=wu(i);const t="THREE."+i.shift();{const e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Un(...i){const t=i.join(" ");t in zc||(zc[t]=!0,$t(...i))}function cd(i,t,e){return new Promise(function(n,s){function a(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(a,e);break;default:n()}}setTimeout(a,e)})}const hd={[Gr]:Gr,[Wr]:$r,[qr]:qr,[Ra]:Xr,[Vr]:Vr,[$r]:Wr,[Kr]:Kr,[Xr]:Ra};class Ss{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const s=n[t];if(s!==void 0){const a=s.indexOf(e);a!==-1&&s.splice(a,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let a=0,o=s.length;a<o;a++)s[a].call(this,t);t.target=null}}}const Mi=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],er=Math.PI/180,El=180/Math.PI;function Zs(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Mi[i&255]+Mi[i>>8&255]+Mi[i>>16&255]+Mi[i>>24&255]+"-"+Mi[t&255]+Mi[t>>8&255]+"-"+Mi[t>>16&15|64]+Mi[t>>24&255]+"-"+Mi[e&63|128]+Mi[e>>8&255]+"-"+Mi[e>>16&255]+Mi[e>>24&255]+Mi[n&255]+Mi[n>>8&255]+Mi[n>>16&255]+Mi[n>>24&255]).toLowerCase()}function ae(i,t,e){return Math.max(t,Math.min(e,i))}function ud(i,t){return(i%t+t)%t}function ir(i,t,e){return(1-e)*i+e*t}function Al(i){return Math.pow(2,Math.floor(Math.log2(i)))}function jl(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function fd(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;const e=jl(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function dd(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;const e=jl(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}const hc=class hc{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ae(this.x,t.x,e.x),this.y=ae(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ae(this.x,t,e),this.y=ae(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ae(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(ae(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),a=this.x-t.x,o=this.y-t.y;return this.x=a*n-o*s+t.x,this.y=a*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};hc.prototype.isVector2=!0;let ee=hc;class Ce{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,a,o,r){let l=n[s+0],c=n[s+1],h=n[s+2],f=n[s+3],u=a[o+0],p=a[o+1],g=a[o+2],v=a[o+3];if(f!==v||l!==u||c!==p||h!==g){let m=l*u+c*p+h*g+f*v;m<0&&(u=-u,p=-p,g=-g,v=-v,m=-m);let d=1-r;if(m<.9995){const _=Math.acos(m),M=Math.sin(_);d=Math.sin(d*_)/M,r=Math.sin(r*_)/M,l=l*d+u*r,c=c*d+p*r,h=h*d+g*r,f=f*d+v*r}else{l=l*d+u*r,c=c*d+p*r,h=h*d+g*r,f=f*d+v*r;const _=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=_,c*=_,h*=_,f*=_}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,s,a,o){const r=n[s],l=n[s+1],c=n[s+2],h=n[s+3],f=a[o],u=a[o+1],p=a[o+2],g=a[o+3];return t[e]=r*g+h*f+l*p-c*u,t[e+1]=l*g+h*u+c*f-r*p,t[e+2]=c*g+h*p+r*u-l*f,t[e+3]=h*g-r*f-l*u-c*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,a=t._z,o=t._order,r=Math.cos,l=Math.sin,c=r(n/2),h=r(s/2),f=r(a/2),u=l(n/2),p=l(s/2),g=l(a/2);switch(o){case"XYZ":this._x=u*h*f+c*p*g,this._y=c*p*f-u*h*g,this._z=c*h*g+u*p*f,this._w=c*h*f-u*p*g;break;case"YXZ":this._x=u*h*f+c*p*g,this._y=c*p*f-u*h*g,this._z=c*h*g-u*p*f,this._w=c*h*f+u*p*g;break;case"ZXY":this._x=u*h*f-c*p*g,this._y=c*p*f+u*h*g,this._z=c*h*g+u*p*f,this._w=c*h*f-u*p*g;break;case"ZYX":this._x=u*h*f-c*p*g,this._y=c*p*f+u*h*g,this._z=c*h*g-u*p*f,this._w=c*h*f+u*p*g;break;case"YZX":this._x=u*h*f+c*p*g,this._y=c*p*f+u*h*g,this._z=c*h*g-u*p*f,this._w=c*h*f-u*p*g;break;case"XZY":this._x=u*h*f-c*p*g,this._y=c*p*f-u*h*g,this._z=c*h*g+u*p*f,this._w=c*h*f+u*p*g;break;default:$t("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],a=e[8],o=e[1],r=e[5],l=e[9],c=e[2],h=e[6],f=e[10],u=n+r+f;if(u>0){const p=.5/Math.sqrt(u+1);this._w=.25/p,this._x=(h-l)*p,this._y=(a-c)*p,this._z=(o-s)*p}else if(n>r&&n>f){const p=2*Math.sqrt(1+n-r-f);this._w=(h-l)/p,this._x=.25*p,this._y=(s+o)/p,this._z=(a+c)/p}else if(r>f){const p=2*Math.sqrt(1+r-n-f);this._w=(a-c)/p,this._x=(s+o)/p,this._y=.25*p,this._z=(l+h)/p}else{const p=2*Math.sqrt(1+f-n-r);this._w=(o-s)/p,this._x=(a+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ae(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,a=t._z,o=t._w,r=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*r+s*c-a*l,this._y=s*h+o*l+a*r-n*c,this._z=a*h+o*c+n*l-s*r,this._w=o*h-n*r-s*l-a*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,a=t._z,o=t._w,r=this.dot(t);r<0&&(n=-n,s=-s,a=-a,o=-o,r=-r);let l=1-e;if(r<.9995){const c=Math.acos(r),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+a*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+a*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),a=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),a*Math.sin(e),a*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const uc=class uc{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Ic.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Ic.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,a=t.elements;return this.x=a[0]*e+a[3]*n+a[6]*s,this.y=a[1]*e+a[4]*n+a[7]*s,this.z=a[2]*e+a[5]*n+a[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,a=t.elements,o=1/(a[3]*e+a[7]*n+a[11]*s+a[15]);return this.x=(a[0]*e+a[4]*n+a[8]*s+a[12])*o,this.y=(a[1]*e+a[5]*n+a[9]*s+a[13])*o,this.z=(a[2]*e+a[6]*n+a[10]*s+a[14])*o,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,a=t.x,o=t.y,r=t.z,l=t.w,c=2*(o*s-r*n),h=2*(r*e-a*s),f=2*(a*n-o*e);return this.x=e+l*c+o*f-r*h,this.y=n+l*h+r*c-a*f,this.z=s+l*f+a*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s,this.y=a[1]*e+a[5]*n+a[9]*s,this.z=a[2]*e+a[6]*n+a[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ae(this.x,t.x,e.x),this.y=ae(this.y,t.y,e.y),this.z=ae(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ae(this.x,t,e),this.y=ae(this.y,t,e),this.z=ae(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ae(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,a=t.z,o=e.x,r=e.y,l=e.z;return this.x=s*l-a*r,this.y=a*o-n*l,this.z=n*r-s*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return nr.copy(this).projectOnVector(t),this.sub(nr)}reflect(t){return this.sub(nr.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(ae(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};uc.prototype.isVector3=!0;let W=uc;const nr=new W,Ic=new Ce,fc=class fc{constructor(t,e,n,s,a,o,r,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,a,o,r,l,c)}set(t,e,n,s,a,o,r,l,c){const h=this.elements;return h[0]=t,h[1]=s,h[2]=r,h[3]=e,h[4]=a,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,a=this.elements,o=n[0],r=n[3],l=n[6],c=n[1],h=n[4],f=n[7],u=n[2],p=n[5],g=n[8],v=s[0],m=s[3],d=s[6],_=s[1],M=s[4],S=s[7],A=s[2],y=s[5],x=s[8];return a[0]=o*v+r*_+l*A,a[3]=o*m+r*M+l*y,a[6]=o*d+r*S+l*x,a[1]=c*v+h*_+f*A,a[4]=c*m+h*M+f*y,a[7]=c*d+h*S+f*x,a[2]=u*v+p*_+g*A,a[5]=u*m+p*M+g*y,a[8]=u*d+p*S+g*x,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],a=t[3],o=t[4],r=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*r*c-n*a*h+n*r*l+s*a*c-s*o*l}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],a=t[3],o=t[4],r=t[5],l=t[6],c=t[7],h=t[8],f=h*o-r*c,u=r*l-h*a,p=c*a-o*l,g=e*f+n*u+s*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/g;return t[0]=f*v,t[1]=(s*c-h*n)*v,t[2]=(r*n-s*o)*v,t[3]=u*v,t[4]=(h*e-s*l)*v,t[5]=(s*a-r*e)*v,t[6]=p*v,t[7]=(n*l-c*e)*v,t[8]=(o*e-n*a)*v,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,a,o,r){const l=Math.cos(a),c=Math.sin(a);return this.set(n*l,n*c,-n*(l*o+c*r)+o+t,-s*c,s*l,-s*(-c*o+l*r)+r+e,0,0,1),this}scale(t,e){return Un("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(sr.makeScale(t,e)),this}rotate(t){return Un("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(sr.makeRotation(-t)),this}translate(t,e){return Un("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(sr.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};fc.prototype.isMatrix3=!0;let jt=fc;const sr=new jt,Nc=new jt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Uc=new jt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function pd(){const i={enabled:!0,workingColorSpace:ka,spaces:{},convert:function(s,a,o){return this.enabled===!1||a===o||!a||!o||(this.spaces[a].transfer===_e&&(s.r=Fn(s.r),s.g=Fn(s.g),s.b=Fn(s.b)),this.spaces[a].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[a].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===_e&&(s.r=qs(s.r),s.g=qs(s.g),s.b=qs(s.b))),s},workingToColorSpace:function(s,a){return this.convert(s,this.workingColorSpace,a)},colorSpaceToWorking:function(s,a){return this.convert(s,a,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ln?Io:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,a=this.workingColorSpace){return s.fromArray(this.spaces[a].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,a,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[a].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[ka]:{primaries:t,whitePoint:n,transfer:Io,toXYZ:Nc,fromXYZ:Uc,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Bi},outputColorSpaceConfig:{drawingBufferColorSpace:Bi}},[Bi]:{primaries:t,whitePoint:n,transfer:_e,toXYZ:Nc,fromXYZ:Uc,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Bi}}}),i}const re=pd();function Fn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function qs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let Ts;class md{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Ts===void 0&&(Ts=Uo("canvas")),Ts.width=t.width,Ts.height=t.height;const s=Ts.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Ts}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Uo("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),a=s.data;for(let o=0;o<a.length;o++)a[o]=Fn(a[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Fn(e[n]/255)*255):e[n]=Fn(e[n]);return{data:e,width:t.width,height:t.height}}else return $t("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let gd=0;class Zl{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:gd++}),this.uuid=Zs(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let a;if(Array.isArray(s)){a=[];for(let o=0,r=s.length;o<r;o++)s[o].isDataTexture?a.push(ar(s[o].image)):a.push(ar(s[o]))}else a=ar(s);n.url=a}return e||(t.images[this.uuid]=n),n}}function ar(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?md.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:($t("Texture: Unable to serialize Texture."),{})}let xd=0;const or=new W;class gi extends Ss{constructor(t=gi.DEFAULT_IMAGE,e=gi.DEFAULT_MAPPING,n=Nn,s=Nn,a=Je,o=ts,r=Hi,l=Wi,c=gi.DEFAULT_ANISOTROPY,h=Ln){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:xd++}),this.uuid=Zs(),this.name="",this.source=new Zl(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=a,this.minFilter=o,this.anisotropy=c,this.format=r,this.internalFormat=null,this.type=l,this.offset=new ee(0,0),this.repeat=new ee(1,1),this.center=new ee(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new jt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(or).x}get height(){return this.source.getSize(or).y}get depth(){return this.source.getSize(or).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const n=t[e];if(n===void 0){$t(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){$t(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==mu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Po:t.x=t.x-Math.floor(t.x);break;case Nn:t.x=t.x<0?0:1;break;case Yr:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Po:t.y=t.y-Math.floor(t.y);break;case Nn:t.y=t.y<0?0:1;break;case Yr:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}gi.DEFAULT_IMAGE=null;gi.DEFAULT_MAPPING=mu;gi.DEFAULT_ANISOTROPY=1;const dc=class dc{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,a=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*a,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*a,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*a,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*a,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){const e=ae(t.w,-1,1);this.w=2*Math.acos(e);const n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,a;const l=t.elements,c=l[0],h=l[4],f=l[8],u=l[1],p=l[5],g=l[9],v=l[2],m=l[6],d=l[10];if(Math.abs(h-u)<.01&&Math.abs(f-v)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+v)<.1&&Math.abs(g+m)<.1&&Math.abs(c+p+d-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const M=(c+1)/2,S=(p+1)/2,A=(d+1)/2,y=(h+u)/4,x=(f+v)/4,b=(g+m)/4;return M>S&&M>A?M<.01?(n=0,s=.707106781,a=.707106781):(n=Math.sqrt(M),s=y/n,a=x/n):S>A?S<.01?(n=.707106781,s=0,a=.707106781):(s=Math.sqrt(S),n=y/s,a=b/s):A<.01?(n=.707106781,s=.707106781,a=0):(a=Math.sqrt(A),n=x/a,s=b/a),this.set(n,s,a,e),this}let _=Math.sqrt((m-g)*(m-g)+(f-v)*(f-v)+(u-h)*(u-h));return Math.abs(_)<.001&&(_=1),this.x=(m-g)/_,this.y=(f-v)/_,this.z=(u-h)/_,this.w=Math.acos((c+p+d-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ae(this.x,t.x,e.x),this.y=ae(this.y,t.y,e.y),this.z=ae(this.z,t.z,e.z),this.w=ae(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ae(this.x,t,e),this.y=ae(this.y,t,e),this.z=ae(this.z,t,e),this.w=ae(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ae(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};dc.prototype.isVector4=!0;let le=dc;class vd extends Ss{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Je,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new le(0,0,t,e),this.scissorTest=!1,this.viewport=new le(0,0,t,e),this.textures=[];const s=n.count;for(let a=0;a<s;a++)this.textures[a]=new gi({width:t,height:e,depth:n.depth}),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){const e={minFilter:Je,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let a=0,o=this.textures.length;a<o;a++){const r=this.textures[a],l=r.images?r.images[0]:r.image;l.width=t,l.height=e,l.depth=n,r.isData3DTexture!==!0&&(r.isArrayTexture=l.depth>1)}const s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const s=Object.assign({},t.textures[e].image);this.textures[e].source=new Zl(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){const e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class zi extends vd{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class Jl extends gi{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=De,this.minFilter=De,this.wrapR=Nn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class _d extends gi{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=De,this.minFilter=De,this.wrapR=Nn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}}const Wo=class Wo{constructor(t,e,n,s,a,o,r,l,c,h,f,u,p,g,v,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,a,o,r,l,c,h,f,u,p,g,v,m)}set(t,e,n,s,a,o,r,l,c,h,f,u,p,g,v,m){const d=this.elements;return d[0]=t,d[4]=e,d[8]=n,d[12]=s,d[1]=a,d[5]=o,d[9]=r,d[13]=l,d[2]=c,d[6]=h,d[10]=f,d[14]=u,d[3]=p,d[7]=g,d[11]=v,d[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Wo().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();const e=this.elements,n=t.elements,s=1/Es.setFromMatrixColumn(t,0).length(),a=1/Es.setFromMatrixColumn(t,1).length(),o=1/Es.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*a,e[5]=n[5]*a,e[6]=n[6]*a,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,a=t.z,o=Math.cos(n),r=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(a),f=Math.sin(a);if(t.order==="XYZ"){const u=o*h,p=o*f,g=r*h,v=r*f;e[0]=l*h,e[4]=-l*f,e[8]=c,e[1]=p+g*c,e[5]=u-v*c,e[9]=-r*l,e[2]=v-u*c,e[6]=g+p*c,e[10]=o*l}else if(t.order==="YXZ"){const u=l*h,p=l*f,g=c*h,v=c*f;e[0]=u+v*r,e[4]=g*r-p,e[8]=o*c,e[1]=o*f,e[5]=o*h,e[9]=-r,e[2]=p*r-g,e[6]=v+u*r,e[10]=o*l}else if(t.order==="ZXY"){const u=l*h,p=l*f,g=c*h,v=c*f;e[0]=u-v*r,e[4]=-o*f,e[8]=g+p*r,e[1]=p+g*r,e[5]=o*h,e[9]=v-u*r,e[2]=-o*c,e[6]=r,e[10]=o*l}else if(t.order==="ZYX"){const u=o*h,p=o*f,g=r*h,v=r*f;e[0]=l*h,e[4]=g*c-p,e[8]=u*c+v,e[1]=l*f,e[5]=v*c+u,e[9]=p*c-g,e[2]=-c,e[6]=r*l,e[10]=o*l}else if(t.order==="YZX"){const u=o*l,p=o*c,g=r*l,v=r*c;e[0]=l*h,e[4]=v-u*f,e[8]=g*f+p,e[1]=f,e[5]=o*h,e[9]=-r*h,e[2]=-c*h,e[6]=p*f+g,e[10]=u-v*f}else if(t.order==="XZY"){const u=o*l,p=o*c,g=r*l,v=r*c;e[0]=l*h,e[4]=-f,e[8]=c*h,e[1]=u*f+v,e[5]=o*h,e[9]=p*f-g,e[2]=g*f-p,e[6]=r*h,e[10]=v*f+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Md,t,bd)}lookAt(t,e,n){const s=this.elements;return Ni.subVectors(t,e),Ni.lengthSq()===0&&(Ni.z=1),Ni.normalize(),Gn.crossVectors(n,Ni),Gn.lengthSq()===0&&(Math.abs(n.z)===1?Ni.x+=1e-4:Ni.z+=1e-4,Ni.normalize(),Gn.crossVectors(n,Ni)),Gn.normalize(),Da.crossVectors(Ni,Gn),s[0]=Gn.x,s[4]=Da.x,s[8]=Ni.x,s[1]=Gn.y,s[5]=Da.y,s[9]=Ni.y,s[2]=Gn.z,s[6]=Da.z,s[10]=Ni.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,a=this.elements,o=n[0],r=n[4],l=n[8],c=n[12],h=n[1],f=n[5],u=n[9],p=n[13],g=n[2],v=n[6],m=n[10],d=n[14],_=n[3],M=n[7],S=n[11],A=n[15],y=s[0],x=s[4],b=s[8],R=s[12],L=s[1],P=s[5],I=s[9],C=s[13],k=s[2],N=s[6],X=s[10],O=s[14],$=s[3],U=s[7],Q=s[11],_t=s[15];return a[0]=o*y+r*L+l*k+c*$,a[4]=o*x+r*P+l*N+c*U,a[8]=o*b+r*I+l*X+c*Q,a[12]=o*R+r*C+l*O+c*_t,a[1]=h*y+f*L+u*k+p*$,a[5]=h*x+f*P+u*N+p*U,a[9]=h*b+f*I+u*X+p*Q,a[13]=h*R+f*C+u*O+p*_t,a[2]=g*y+v*L+m*k+d*$,a[6]=g*x+v*P+m*N+d*U,a[10]=g*b+v*I+m*X+d*Q,a[14]=g*R+v*C+m*O+d*_t,a[3]=_*y+M*L+S*k+A*$,a[7]=_*x+M*P+S*N+A*U,a[11]=_*b+M*I+S*X+A*Q,a[15]=_*R+M*C+S*O+A*_t,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],a=t[12],o=t[1],r=t[5],l=t[9],c=t[13],h=t[2],f=t[6],u=t[10],p=t[14],g=t[3],v=t[7],m=t[11],d=t[15],_=l*p-c*u,M=r*p-c*f,S=r*u-l*f,A=o*p-c*h,y=o*u-l*h,x=o*f-r*h;return e*(v*_-m*M+d*S)-n*(g*_-m*A+d*y)+s*(g*M-v*A+d*x)-a*(g*S-v*y+m*x)}determinantAffine(){const t=this.elements,e=t[0],n=t[4],s=t[8],a=t[1],o=t[5],r=t[9],l=t[2],c=t[6],h=t[10];return e*(o*h-r*c)-n*(a*h-r*l)+s*(a*c-o*l)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],a=t[3],o=t[4],r=t[5],l=t[6],c=t[7],h=t[8],f=t[9],u=t[10],p=t[11],g=t[12],v=t[13],m=t[14],d=t[15],_=e*r-n*o,M=e*l-s*o,S=e*c-a*o,A=n*l-s*r,y=n*c-a*r,x=s*c-a*l,b=h*v-f*g,R=h*m-u*g,L=h*d-p*g,P=f*m-u*v,I=f*d-p*v,C=u*d-p*m,k=_*C-M*I+S*P+A*L-y*R+x*b;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const N=1/k;return t[0]=(r*C-l*I+c*P)*N,t[1]=(s*I-n*C-a*P)*N,t[2]=(v*x-m*y+d*A)*N,t[3]=(u*y-f*x-p*A)*N,t[4]=(l*L-o*C-c*R)*N,t[5]=(e*C-s*L+a*R)*N,t[6]=(m*S-g*x-d*M)*N,t[7]=(h*x-u*S+p*M)*N,t[8]=(o*I-r*L+c*b)*N,t[9]=(n*L-e*I-a*b)*N,t[10]=(g*y-v*S+d*_)*N,t[11]=(f*S-h*y-p*_)*N,t[12]=(r*R-o*P-l*b)*N,t[13]=(e*P-n*R+s*b)*N,t[14]=(v*M-g*A-m*_)*N,t[15]=(h*A-f*M+u*_)*N,this}scale(t){const e=this.elements,n=t.x,s=t.y,a=t.z;return e[0]*=n,e[4]*=s,e[8]*=a,e[1]*=n,e[5]*=s,e[9]*=a,e[2]*=n,e[6]*=s,e[10]*=a,e[3]*=n,e[7]*=s,e[11]*=a,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),a=1-n,o=t.x,r=t.y,l=t.z,c=a*o,h=a*r;return this.set(c*o+n,c*r-s*l,c*l+s*r,0,c*r+s*l,h*r+n,h*l-s*o,0,c*l-s*r,h*l+s*o,a*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,a,o){return this.set(1,n,a,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,a=e._x,o=e._y,r=e._z,l=e._w,c=a+a,h=o+o,f=r+r,u=a*c,p=a*h,g=a*f,v=o*h,m=o*f,d=r*f,_=l*c,M=l*h,S=l*f,A=n.x,y=n.y,x=n.z;return s[0]=(1-(v+d))*A,s[1]=(p+S)*A,s[2]=(g-M)*A,s[3]=0,s[4]=(p-S)*y,s[5]=(1-(u+d))*y,s[6]=(m+_)*y,s[7]=0,s[8]=(g+M)*x,s[9]=(m-_)*x,s[10]=(1-(u+v))*x,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];const a=this.determinantAffine();if(a===0)return n.set(1,1,1),e.identity(),this;let o=Es.set(s[0],s[1],s[2]).length();const r=Es.set(s[4],s[5],s[6]).length(),l=Es.set(s[8],s[9],s[10]).length();a<0&&(o=-o),Ki.copy(this);const c=1/o,h=1/r,f=1/l;return Ki.elements[0]*=c,Ki.elements[1]*=c,Ki.elements[2]*=c,Ki.elements[4]*=h,Ki.elements[5]*=h,Ki.elements[6]*=h,Ki.elements[8]*=f,Ki.elements[9]*=f,Ki.elements[10]*=f,e.setFromRotationMatrix(Ki),n.x=o,n.y=r,n.z=l,this}makePerspective(t,e,n,s,a,o,r=on,l=!1){const c=this.elements,h=2*a/(e-t),f=2*a/(n-s),u=(e+t)/(e-t),p=(n+s)/(n-s);let g,v;if(l)g=a/(o-a),v=o*a/(o-a);else if(r===on)g=-(o+a)/(o-a),v=-2*o*a/(o-a);else if(r===No)g=-o/(o-a),v=-o*a/(o-a);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+r);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=f,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,a,o,r=on,l=!1){const c=this.elements,h=2/(e-t),f=2/(n-s),u=-(e+t)/(e-t),p=-(n+s)/(n-s);let g,v;if(l)g=1/(o-a),v=o/(o-a);else if(r===on)g=-2/(o-a),v=-(o+a)/(o-a);else if(r===No)g=-1/(o-a),v=-a/(o-a);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+r);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=f,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=g,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};Wo.prototype.isMatrix4=!0;let Kt=Wo;const Es=new W,Ki=new Kt,Md=new W(0,0,0),bd=new W(1,1,1),Gn=new W,Da=new W,Ni=new W,Fc=new Kt,Oc=new Ce;class Mn{constructor(t=0,e=0,n=0,s=Mn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,a=s[0],o=s[4],r=s[8],l=s[1],c=s[5],h=s[9],f=s[2],u=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(ae(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-o,a)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ae(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(r,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,a),this._z=0);break;case"ZXY":this._x=Math.asin(ae(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,p),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,a));break;case"ZYX":this._y=Math.asin(-ae(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,p),this._z=Math.atan2(l,a)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(ae(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,a)):(this._x=0,this._y=Math.atan2(r,p));break;case"XZY":this._z=Math.asin(-ae(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(r,a)):(this._x=Math.atan2(-h,p),this._y=0);break;default:$t("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Fc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Fc,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Oc.setFromEuler(this),this.setFromQuaternion(Oc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Mn.DEFAULT_ORDER="XYZ";class Tu{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let yd=0;const Bc=new W,As=new Ce,yn=new Kt,Ia=new W,ia=new W,Sd=new W,wd=new Ce,Hc=new W(1,0,0),Gc=new W(0,1,0),Vc=new W(0,0,1),Wc={type:"added"},Td={type:"removed"},Rs={type:"childadded",child:null},rr={type:"childremoved",child:null};let lr=!0,cr=!0;class bn extends Ss{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:yd++}),this.uuid=Zs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=bn.DEFAULT_UP.clone();const t=new W,e=new Mn,n=new Ce,s=new W(1,1,1);function a(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(a),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Kt},normalMatrix:{value:new jt}}),this.matrix=new Kt,this.matrixWorld=new Kt,this.matrixAutoUpdate=lr,this.matrixWorldAutoUpdate=cr,this.matrixWorldNeedsUpdate=!1,this.layers=new Tu,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return As.setFromAxisAngle(t,e),this.quaternion.multiply(As),this}rotateOnWorldAxis(t,e){return As.setFromAxisAngle(t,e),this.quaternion.premultiply(As),this}rotateX(t){return this.rotateOnAxis(Hc,t)}rotateY(t){return this.rotateOnAxis(Gc,t)}rotateZ(t){return this.rotateOnAxis(Vc,t)}translateOnAxis(t,e){return Bc.copy(t).applyQuaternion(this.quaternion),this.position.add(Bc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Hc,t)}translateY(t){return this.translateOnAxis(Gc,t)}translateZ(t){return this.translateOnAxis(Vc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(yn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Ia.copy(t):Ia.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),ia.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?yn.lookAt(ia,Ia,this.up):yn.lookAt(Ia,ia,this.up),this.quaternion.setFromRotationMatrix(yn),s&&(yn.extractRotation(s.matrixWorld),As.setFromRotationMatrix(yn),this.quaternion.premultiply(As.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(me("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Wc),Rs.child=t,this.dispatchEvent(Rs),Rs.child=null):me("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Td),rr.child=t,this.dispatchEvent(rr),rr.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),yn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),yn.multiply(t.parent.matrixWorld)),t.applyMatrix4(yn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Wc),Rs.child=t,this.dispatchEvent(Rs),Rs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let a=0,o=s.length;a<o;a++)s[a].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ia,t,Sd),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ia,wd,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const t=this.pivot;if(t!==null){const e=t.x,n=t.y,s=t.z,a=this.matrix.elements;a[12]+=e-a[0]*e-a[4]*n-a[8]*s,a[13]+=n-a[1]*e-a[5]*n-a[9]*s,a[14]+=s-a[2]*e-a[6]*n-a[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){const s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){const a=this.children;for(let o=0,r=a.length;o<r;o++)a[o].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(r=>({...r,boundingBox:r.boundingBox?r.boundingBox.toJSON():void 0,boundingSphere:r.boundingSphere?r.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(r=>({...r})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function a(r,l){return r[l.uuid]===void 0&&(r[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=a(t.geometries,this.geometry);const r=this.geometry.parameters;if(r!==void 0&&r.shapes!==void 0){const l=r.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const f=l[c];a(t.shapes,f)}else a(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const r=[];for(let l=0,c=this.material.length;l<c;l++)r.push(a(t.materials,this.material[l]));s.material=r}else s.material=a(t.materials,this.material);if(this.children.length>0){s.children=[];for(let r=0;r<this.children.length;r++)s.children.push(this.children[r].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let r=0;r<this.animations.length;r++){const l=this.animations[r];s.animations.push(a(t.animations,l))}}if(e){const r=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),f=o(t.shapes),u=o(t.skeletons),p=o(t.animations),g=o(t.nodes);r.length>0&&(n.geometries=r),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),u.length>0&&(n.skeletons=u),p.length>0&&(n.animations=p),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(r){const l=[];for(const c in r){const h=r[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Un('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),lr}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Un('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),lr=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Un('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),cr}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Un('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),cr=t}}bn.DEFAULT_UP=new W(0,1,0);class Ws extends bn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Ed={type:"move"};class hr{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ws,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ws,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new W,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new W),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ws,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new W,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new W,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,a=null,o=null;const r=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(const v of t.hand.values()){const m=e.getJointPose(v,n),d=this._getHandJoint(c,v);m!==null&&(d.matrix.fromArray(m.transform.matrix),d.matrix.decompose(d.position,d.quaternion,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=m.radius),d.visible=m!==null}const h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],u=h.position.distanceTo(f.position),p=.02,g=.005;c.inputState.pinching&&u>p+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=p-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(a=e.getPose(t.gripSpace,n),a!==null&&(l.matrix.fromArray(a.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,a.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(a.linearVelocity)):l.hasLinearVelocity=!1,a.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(a.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));r!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&a!==null&&(s=a),s!==null&&(r.matrix.fromArray(s.transform.matrix),r.matrix.decompose(r.position,r.quaternion,r.scale),r.matrixWorldNeedsUpdate=!0,s.linearVelocity?(r.hasLinearVelocity=!0,r.linearVelocity.copy(s.linearVelocity)):r.hasLinearVelocity=!1,s.angularVelocity?(r.hasAngularVelocity=!0,r.angularVelocity.copy(s.angularVelocity)):r.hasAngularVelocity=!1,this.dispatchEvent(Ed)))}return r!==null&&(r.visible=s!==null),l!==null&&(l.visible=a!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new Ws;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const Eu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Yi={h:0,s:0,l:0},as={h:0,s:0,l:0};function ur(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class ue{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Bi){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,re.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=re.workingColorSpace){return this.r=t,this.g=e,this.b=n,re.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=re.workingColorSpace){if(t=ud(t,1),e=ae(e,0,1),n=ae(n,0,1),e===0)this.r=this.g=this.b=n;else{const a=n<=.5?n*(1+e):n+e-n*e,o=2*n-a;this.r=ur(o,a,t+1/3),this.g=ur(o,a,t),this.b=ur(o,a,t-1/3)}return re.colorSpaceToWorking(this,s),this}setStyle(t,e=Bi){function n(a){a!==void 0&&parseFloat(a)<1&&$t("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let a;const o=s[1],r=s[2];switch(o){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(r))return n(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,e);if(a=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(r))return n(a[4]),this.setRGB(Math.min(100,parseFloat(a[1]))/100,Math.min(100,parseFloat(a[2]))/100,Math.min(100,parseFloat(a[3]))/100,e);break;case"hsl":case"hsla":if(a=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(r))return n(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,e);break;default:$t("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const a=s[1],o=a.length;if(o===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(a,16),e);$t("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Bi){const n=Eu[t.toLowerCase()];return n!==void 0?this.setHex(n,e):$t("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Fn(t.r),this.g=Fn(t.g),this.b=Fn(t.b),this}copyLinearToSRGB(t){return this.r=qs(t.r),this.g=qs(t.g),this.b=qs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Bi){return re.workingToColorSpace(bi.copy(this),t),Math.round(ae(bi.r*255,0,255))*65536+Math.round(ae(bi.g*255,0,255))*256+Math.round(ae(bi.b*255,0,255))}getHexString(t=Bi){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=re.workingColorSpace){re.workingToColorSpace(bi.copy(this),e);const n=bi.r,s=bi.g,a=bi.b,o=Math.max(n,s,a),r=Math.min(n,s,a);let l,c;const h=(r+o)/2;if(r===o)l=0,c=0;else{const f=o-r;switch(c=h<=.5?f/(o+r):f/(2-o-r),o){case n:l=(s-a)/f+(s<a?6:0);break;case s:l=(a-n)/f+2;break;case a:l=(n-s)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=re.workingColorSpace){return re.workingToColorSpace(bi.copy(this),e),t.r=bi.r,t.g=bi.g,t.b=bi.b,t}getStyle(t=Bi){re.workingToColorSpace(bi.copy(this),t);const e=bi.r,n=bi.g,s=bi.b;return t!==Bi?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Yi),this.setHSL(Yi.h+t,Yi.s+e,Yi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Yi),t.getHSL(as),Yi.s===0&&(Yi.h=as.h),as.s===0&&(as.h=Yi.h);const n=ir(Yi.h,as.h,e),s=ir(Yi.s,as.s,e),a=ir(Yi.l,as.l,e);return this.setHSL(n,s,a),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,a=t.elements;return this.r=a[0]*e+a[3]*n+a[6]*s,this.g=a[1]*e+a[4]*n+a[7]*s,this.b=a[2]*e+a[5]*n+a[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const bi=new ue;ue.NAMES=Eu;class fr extends bn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Mn,this.environmentIntensity=1,this.environmentRotation=new Mn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}}const ji=new W,Sn=new W,dr=new W,wn=new W,Cs=new W,ks=new W,qc=new W,pr=new W,mr=new W,gr=new W,xr=new le,vr=new le,_r=new le;class Yn{constructor(t=new W,e=new W,n=new W){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),ji.subVectors(t,e),s.cross(ji);const a=s.lengthSq();return a>0?s.multiplyScalar(1/Math.sqrt(a)):s.set(0,0,0)}static getBarycoord(t,e,n,s,a){ji.subVectors(s,e),Sn.subVectors(n,e),dr.subVectors(t,e);const o=ji.dot(ji),r=ji.dot(Sn),l=ji.dot(dr),c=Sn.dot(Sn),h=Sn.dot(dr),f=o*c-r*r;if(f===0)return a.set(0,0,0),null;const u=1/f,p=(c*l-r*h)*u,g=(o*h-r*l)*u;return a.set(1-p-g,g,p)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,wn)===null?!1:wn.x>=0&&wn.y>=0&&wn.x+wn.y<=1}static getInterpolation(t,e,n,s,a,o,r,l){return this.getBarycoord(t,e,n,s,wn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(a,wn.x),l.addScaledVector(o,wn.y),l.addScaledVector(r,wn.z),l)}static getInterpolatedAttribute(t,e,n,s,a,o){return xr.setScalar(0),vr.setScalar(0),_r.setScalar(0),xr.fromBufferAttribute(t,e),vr.fromBufferAttribute(t,n),_r.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(xr,a.x),o.addScaledVector(vr,a.y),o.addScaledVector(_r,a.z),o}static isFrontFacing(t,e,n,s){return ji.subVectors(n,e),Sn.subVectors(t,e),ji.cross(Sn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ji.subVectors(this.c,this.b),Sn.subVectors(this.a,this.b),ji.cross(Sn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Yn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Yn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,a){return Yn.getInterpolation(t,this.a,this.b,this.c,e,n,s,a)}containsPoint(t){return Yn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Yn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,a=this.c;let o,r;Cs.subVectors(s,n),ks.subVectors(a,n),pr.subVectors(t,n);const l=Cs.dot(pr),c=ks.dot(pr);if(l<=0&&c<=0)return e.copy(n);mr.subVectors(t,s);const h=Cs.dot(mr),f=ks.dot(mr);if(h>=0&&f<=h)return e.copy(s);const u=l*f-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),e.copy(n).addScaledVector(Cs,o);gr.subVectors(t,a);const p=Cs.dot(gr),g=ks.dot(gr);if(g>=0&&p<=g)return e.copy(a);const v=p*c-l*g;if(v<=0&&c>=0&&g<=0)return r=c/(c-g),e.copy(n).addScaledVector(ks,r);const m=h*g-p*f;if(m<=0&&f-h>=0&&p-g>=0)return qc.subVectors(a,s),r=(f-h)/(f-h+(p-g)),e.copy(s).addScaledVector(qc,r);const d=1/(m+v+u);return o=v*d,r=u*d,e.copy(n).addScaledVector(Cs,o).addScaledVector(ks,r)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}class Bn{constructor(t=new W(1/0,1/0,1/0),e=new W(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Zi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Zi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=Zi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const a=n.getAttribute("position");if(e===!0&&a!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,r=a.count;o<r;o++)t.isMesh===!0?t.getVertexPosition(o,Zi):Zi.fromBufferAttribute(a,o),Zi.applyMatrix4(t.matrixWorld),this.expandByPoint(Zi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Na.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Na.copy(n.boundingBox)),Na.applyMatrix4(t.matrixWorld),this.union(Na)}const s=t.children;for(let a=0,o=s.length;a<o;a++)this.expandByObject(s[a],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Zi),Zi.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(na),Ua.subVectors(this.max,na),Ls.subVectors(t.a,na),Ps.subVectors(t.b,na),zs.subVectors(t.c,na),!Mr(Ad,Ls,Ps,zs,Ua)))return!1;Vn.subVectors(Ps,Ls),Wn.subVectors(zs,Ps),os.subVectors(Ls,zs);let e=[0,-Vn.z,Vn.y,0,-Wn.z,Wn.y,0,-os.z,os.y,Vn.z,0,-Vn.x,Wn.z,0,-Wn.x,os.z,0,-os.x,-Vn.y,Vn.x,0,-Wn.y,Wn.x,0,-os.y,os.x,0];return Mr(e,Ls,Ps,zs,Ua)?(Fa.crossVectors(Vn,Wn),e=[Fa.x,Fa.y,Fa.z],Mr(e,Ls,Ps,zs,Ua)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Zi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Zi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Tn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Tn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Tn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Tn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Tn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Tn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Tn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Tn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Tn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const Tn=[new W,new W,new W,new W,new W,new W,new W,new W],Zi=new W,Na=new Bn,Ls=new W,Ps=new W,zs=new W,Vn=new W,Wn=new W,os=new W,na=new W,Ua=new W,Fa=new W,rs=new W,Ad=[1,0,0,0,1,0,0,0,1];function Mr(i,t,e,n,s){for(let a=0,o=i.length-3;a<=o;a+=3){rs.fromArray(i,a);const r=s.x*Math.abs(rs.x)+s.y*Math.abs(rs.y)+s.z*Math.abs(rs.z),l=t.dot(rs),c=e.dot(rs),h=n.dot(rs);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>r)return!1}return!0}const Ye=new W,Oa=new ee;let Rd=0;class Ue extends Ss{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Rd++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=od,this.updateRanges=[],this.gpuType=Li,this.version=0,this._normalizationScale=t!==void 0?jl(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,a=this.itemSize;s<a;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Oa.fromBufferAttribute(this,e),Oa.applyMatrix3(t),this.setXY(e,Oa.x,Oa.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ye.fromBufferAttribute(this,e),Ye.applyMatrix3(t),this.setXYZ(e,Ye.x,Ye.y,Ye.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ye.fromBufferAttribute(this,e),Ye.applyMatrix4(t),this.setXYZ(e,Ye.x,Ye.y,Ye.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ye.fromBufferAttribute(this,e),Ye.applyNormalMatrix(t),this.setXYZ(e,Ye.x,Ye.y,Ye.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ye.fromBufferAttribute(this,e),Ye.transformDirection(t),this.setXYZ(e,Ye.x,Ye.y,Ye.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,a){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),a=this._normalize(a)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=a,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){const e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):fd(t,this.array)}_normalize(t){const e=this._normalizationScale;return e!==void 0?Math.round(t*e):dd(t,this.array)}}class Au extends Ue{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class Ru extends Ue{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class Si extends Ue{constructor(t,e,n){super(new Float32Array(t),e,n)}}const Cd=new Bn,sa=new W,br=new W;class ws{constructor(t=new W,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):Cd.setFromPoints(t).getCenter(n);let s=0;for(let a=0,o=t.length;a<o;a++)s=Math.max(s,n.distanceToSquared(t[a]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;sa.subVectors(t,this.center);const e=sa.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(sa,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(br.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(sa.copy(t.center).add(br)),this.expandByPoint(sa.copy(t.center).sub(br))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}let kd=0;const Gi=new Kt,yr=new bn,Ds=new W,Ui=new Bn,aa=new Bn,cn=new W,Ba=new W,Ha=new W;class Ii extends Ss{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:kd++}),this.uuid=Zs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(rd(t)?Ru:Au)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const a=new jt().getNormalMatrix(t);n.applyNormalMatrix(a),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Gi.makeRotationFromQuaternion(t),this.applyMatrix4(Gi),this}rotateX(t){return Gi.makeRotationX(t),this.applyMatrix4(Gi),this}rotateY(t){return Gi.makeRotationY(t),this.applyMatrix4(Gi),this}rotateZ(t){return Gi.makeRotationZ(t),this.applyMatrix4(Gi),this}translate(t,e,n){return Gi.makeTranslation(t,e,n),this.applyMatrix4(Gi),this}scale(t,e,n){return Gi.makeScale(t,e,n),this.applyMatrix4(Gi),this}lookAt(t){return yr.lookAt(t),yr.updateMatrix(),this.applyMatrix4(yr.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ds).negate(),this.translate(Ds.x,Ds.y,Ds.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let s=0,a=t.length;s<a;s++){const o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Si(n,3))}else{const n=Math.min(t.length,e.count);for(let s=0;s<n;s++){const a=t[s];e.setXYZ(s,a.x,a.y,a.z||0)}t.length>e.count&&$t("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Bn);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){me("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new W(-1/0,-1/0,-1/0),new W(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const a=e[n];Ui.setFromBufferAttribute(a),this.morphTargetsRelative?(Ba.addVectors(this.boundingBox.min,Ui.min),Ha.addVectors(this.boundingBox.max,Ui.max),this.boundingBox.expandByPoint(Ba),this.boundingBox.expandByPoint(Ha)):(this.boundingBox.expandByPoint(Ui.min),this.boundingBox.expandByPoint(Ui.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&me('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ws);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){me("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new W,1/0);return}if(t){const n=this.boundingSphere.center;if(Ui.setFromBufferAttribute(t),e)for(let a=0,o=e.length;a<o;a++){const r=e[a];aa.setFromBufferAttribute(r),this.morphTargetsRelative?(Ba.addVectors(Ui.min,aa.min),Ha.addVectors(Ui.max,aa.max),Ui.expandByPoint(Ba),Ui.expandByPoint(Ha)):(Ui.expandByPoint(aa.min),Ui.expandByPoint(aa.max))}Ui.getCenter(n);let s=0;for(let a=0,o=t.count;a<o;a++)cn.fromBufferAttribute(t,a),s=Math.max(s,n.distanceToSquared(cn));if(e)for(let a=0,o=e.length;a<o;a++){const r=e[a],l=this.morphTargetsRelative;for(let c=0,h=r.count;c<h;c++)cn.fromBufferAttribute(r,c),l&&(Ds.fromBufferAttribute(t,c),cn.add(Ds)),s=Math.max(s,n.distanceToSquared(cn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&me('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){me("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,s=e.normal,a=e.uv;let o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new Ue(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));const r=[],l=[],c=new Uint8Array(n.count);for(let R=0;R<n.count;R++)r[R]=new W,l[R]=new W;const h=new W,f=new W,u=new W,p=new ee,g=new ee,v=new ee,m=new W,d=new W;function _(R,L,P){c[R]=c[L]=c[P]=1,h.fromBufferAttribute(n,R),f.fromBufferAttribute(n,L),u.fromBufferAttribute(n,P),p.fromBufferAttribute(a,R),g.fromBufferAttribute(a,L),v.fromBufferAttribute(a,P),f.sub(h),u.sub(h),g.sub(p),v.sub(p);const I=1/(g.x*v.y-v.x*g.y);isFinite(I)&&(m.copy(f).multiplyScalar(v.y).addScaledVector(u,-g.y).multiplyScalar(I),d.copy(u).multiplyScalar(g.x).addScaledVector(f,-v.x).multiplyScalar(I),r[R].add(m),r[L].add(m),r[P].add(m),l[R].add(d),l[L].add(d),l[P].add(d))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let R=0,L=M.length;R<L;++R){const P=M[R],I=P.start,C=P.count;for(let k=I,N=Math.min(t.count,I+C);k<N;k+=3)_(t.getX(k+0),t.getX(k+1),t.getX(k+2))}const S=new W,A=new W,y=new W,x=new W;function b(R){y.fromBufferAttribute(s,R),x.copy(y);const L=r[R];S.copy(L),S.sub(y.multiplyScalar(y.dot(L))).normalize(),S.lengthSq()===0&&(Math.abs(x.x)<.9?S.set(1,0,0):S.set(0,1,0),S.crossVectors(x,S).normalize()),A.crossVectors(x,L);const I=A.dot(l[R])<0?-1:1;o.setXYZW(R,S.x,S.y,S.z,I)}for(let R=0,L=n.count;R<L;++R)c[R]&&b(R);this._transformed=!0}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Ue(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,p=n.count;u<p;u++)n.setXYZ(u,0,0,0);const s=new W,a=new W,o=new W,r=new W,l=new W,c=new W,h=new W,f=new W;if(t)for(let u=0,p=t.count;u<p;u+=3){const g=t.getX(u+0),v=t.getX(u+1),m=t.getX(u+2);s.fromBufferAttribute(e,g),a.fromBufferAttribute(e,v),o.fromBufferAttribute(e,m),h.subVectors(o,a),f.subVectors(s,a),h.cross(f),r.fromBufferAttribute(n,g),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,m),r.add(h),l.add(h),c.add(h),n.setXYZ(g,r.x,r.y,r.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let u=0,p=e.count;u<p;u+=3)s.fromBufferAttribute(e,u+0),a.fromBufferAttribute(e,u+1),o.fromBufferAttribute(e,u+2),h.subVectors(o,a),f.subVectors(s,a),h.cross(f),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)cn.fromBufferAttribute(t,e),cn.normalize(),t.setXYZ(e,cn.x,cn.y,cn.z)}toNonIndexed(){function t(r,l){const c=r.array,h=r.itemSize,f=r.normalized,u=new c.constructor(l.length*h);let p=0,g=0;for(let v=0,m=l.length;v<m;v++){r.isInterleavedBufferAttribute?p=l[v]*r.data.stride+r.offset:p=l[v]*h;for(let d=0;d<h;d++)u[g++]=c[p++]}return new Ue(u,h,f)}if(this.index===null)return $t("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Ii,n=this.index.array,s=this.attributes;for(const r in s){const l=s[r],c=t(l,n);e.setAttribute(r,c)}const a=this.morphAttributes;for(const r in a){const l=[],c=a[r];for(let h=0,f=c.length;h<f;h++){const u=c[h],p=t(u,n);l.push(p)}e.morphAttributes[r]=l}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let r=0,l=o.length;r<l;r++){const c=o[r];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const c=n[l];t.data.attributes[l]=c.toJSON(t.data)}const s={};let a=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let f=0,u=c.length;f<u;f++){const p=c[f];h.push(p.toJSON(t.data))}h.length>0&&(s[l]=h,a=!0)}a&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const r=this.boundingSphere;return r!==null&&(t.data.boundingSphere=r.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone());const s=t.attributes;for(const c in s){const h=s[c];this.setAttribute(c,h.clone(e))}const a=t.morphAttributes;for(const c in a){const h=[],f=a[c];for(let u=0,p=f.length;u<p;u++)h.push(f[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let c=0,h=o.length;c<h;c++){const f=o[c];this.addGroup(f.start,f.count,f.materialIndex)}const r=t.boundingBox;r!==null&&(this.boundingBox=r.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Sr=new W,Ld=new W,Pd=new jt;class Kn{constructor(t=new W(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=Sr.subVectors(n,e).cross(Ld.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){const s=t.delta(Sr),a=this.normal.dot(s);if(a===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const o=-(t.start.dot(this.normal)+this.constant)/a;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||Pd.getNormalMatrix(t),s=this.coplanarPoint(Sr).applyMatrix4(t),a=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(a),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}}let zd=0;class Xo extends Ss{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:zd++}),this.uuid=Zs(),this.name="",this.type="Material",this.blending=wa,this.side=xs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Hl,this.blendDst=Gl,this.blendEquation=Vs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ue(0,0,0),this.blendAlpha=0,this.depthFunc=Ra,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=td,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Qo,this.stencilZFail=Qo,this.stencilZPass=Qo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){$t(`Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){$t(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(a=>a.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(a){const o=[];for(const r in a){const l=a[r];delete l.metadata,o.push(l)}return o}if(e){const a=s(t.textures),o=s(t.images);a.length>0&&(n.textures=a),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new ue().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Kn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new ee().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ee().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let a=0;a!==s;++a)n[a]=e[a].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}const En=new W,wr=new W,Ga=new W,Va=new W;class Cu{constructor(t=new W,e=new W(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,En)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=En.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(En.copy(this.origin).addScaledVector(this.direction,e),En.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){wr.copy(t).add(e).multiplyScalar(.5),Ga.copy(e).sub(t).normalize(),Va.copy(this.origin).sub(wr);const a=t.distanceTo(e)*.5,o=-this.direction.dot(Ga),r=Va.dot(this.direction),l=-Va.dot(Ga),c=Va.lengthSq(),h=Math.abs(1-o*o);let f,u,p,g;if(h>0)if(f=o*l-r,u=o*r-l,g=a*h,f>=0)if(u>=-g)if(u<=g){const v=1/h;f*=v,u*=v,p=f*(f+o*u+2*r)+u*(o*f+u+2*l)+c}else u=a,f=Math.max(0,-(o*u+r)),p=-f*f+u*(u+2*l)+c;else u=-a,f=Math.max(0,-(o*u+r)),p=-f*f+u*(u+2*l)+c;else u<=-g?(f=Math.max(0,-(-o*a+r)),u=f>0?-a:Math.min(Math.max(-a,-l),a),p=-f*f+u*(u+2*l)+c):u<=g?(f=0,u=Math.min(Math.max(-a,-l),a),p=u*(u+2*l)+c):(f=Math.max(0,-(o*a+r)),u=f>0?a:Math.min(Math.max(-a,-l),a),p=-f*f+u*(u+2*l)+c);else u=o>0?-a:a,f=Math.max(0,-(o*u+r)),p=-f*f+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(wr).addScaledVector(Ga,u),p}intersectSphere(t,e){if(t.radius<0)return null;En.subVectors(t.center,this.origin);const n=En.dot(this.direction),s=En.dot(En)-n*n,a=t.radius*t.radius;if(s>a)return null;const o=Math.sqrt(a-s),r=n-o,l=n+o;return l<0?null:r<0?this.at(l,e):this.at(r,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,a,o,r,l;const c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return c>=0?(n=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(n=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),h>=0?(a=(t.min.y-u.y)*h,o=(t.max.y-u.y)*h):(a=(t.max.y-u.y)*h,o=(t.min.y-u.y)*h),n>o||a>s||((a>n||isNaN(n))&&(n=a),(o<s||isNaN(s))&&(s=o),f>=0?(r=(t.min.z-u.z)*f,l=(t.max.z-u.z)*f):(r=(t.max.z-u.z)*f,l=(t.min.z-u.z)*f),n>l||r>s)||((r>n||n!==n)&&(n=r),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,En)!==null}intersectTriangle(t,e,n,s,a){const o=this.origin,r=this.direction,l=r.x,c=r.y,h=r.z,f=t.x-o.x,u=t.y-o.y,p=t.z-o.z,g=e.x-o.x,v=e.y-o.y,m=e.z-o.z,d=n.x-o.x,_=n.y-o.y,M=n.z-o.z,S=Math.abs(l),A=Math.abs(c),y=Math.abs(h);let x,b,R,L,P,I,C,k,N,X,O,$;if(S>=A&&S>=y?(R=l,I=f,N=g,$=d,l>=0?(x=c,b=h,L=u,P=p,C=v,k=m,X=_,O=M):(x=h,b=c,L=p,P=u,C=m,k=v,X=M,O=_)):A>=y?(R=c,I=u,N=v,$=_,c>=0?(x=h,b=l,L=p,P=f,C=m,k=g,X=M,O=d):(x=l,b=h,L=f,P=p,C=g,k=m,X=d,O=M)):(R=h,I=p,N=m,$=M,h>=0?(x=l,b=c,L=f,P=u,C=g,k=v,X=d,O=_):(x=c,b=l,L=u,P=f,C=v,k=g,X=_,O=d)),R===0)return null;const U=x/R,Q=b/R,_t=1/R,ot=L-U*I,at=P-Q*I,z=C-U*N,nt=k-Q*N,rt=X-U*$,Mt=O-Q*$,dt=rt*nt-Mt*z,yt=ot*Mt-at*rt,Wt=z*at-nt*ot;if(s){if(dt<0||yt<0||Wt<0)return null}else if((dt<0||yt<0||Wt<0)&&(dt>0||yt>0||Wt>0))return null;const At=dt+yt+Wt;if(At===0)return null;const Yt=_t*(dt*I+yt*N+Wt*$);return(At>0?Yt<0:Yt>0)?null:this.at(Yt/At,a)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class ku extends Xo{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ue(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Mn,this.combine=ru,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Xc=new Kt,ls=new Cu,Wa=new ws,$c=new W,qa=new W,Xa=new W,$a=new W,Kc=new W,Yc=new W,jc=new W,Ka=new ee,Ya=new ee,ja=new ee,Tr=new le,Za=new le,Zc=new W,Ja=new W;class fe extends bn{constructor(t=new Ii,e=new ku){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,o=s.length;a<o;a++){const r=s[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[r]=a}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){const s=this.geometry,a=s.attributes[t],o=s.morphAttributes[t],r=s.morphTargetsRelative;n.fromBufferAttribute(a,e);const l=this.morphTargetInfluences;if(o&&l){Za.setScalar(0);for(let c=0,h=o.length;c<h;c++){const f=l[c];f!==0&&(Tr.fromBufferAttribute(o[c],e),r?Za.addScaledVector(Tr,f):Za.addScaledVector(Tr.sub(n),f))}n.add(Za)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){const n=this.geometry,s=this.material,a=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Wa.copy(n.boundingSphere),Wa.applyMatrix4(a),ls.copy(t.ray).recast(t.near),!(Wa.containsPoint(ls.origin)===!1&&(ls.intersectSphere(Wa,$c)===null||ls.origin.distanceToSquared($c)>(t.far-t.near)**2))&&(Xc.copy(a).invert(),ls.copy(t.ray).applyMatrix4(Xc),!(n.boundingBox!==null&&ls.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ls)))}_computeIntersections(t,e,n){let s;const a=this.geometry,o=this.material,r=a.index,l=a.attributes.position,c=a.attributes.uv,h=a.attributes.uv1,f=a.attributes.normal,u=a.groups,p=a.drawRange;if(r!==null)if(Array.isArray(o))for(let g=0,v=u.length;g<v;g++){const m=u[g],d=o[m.materialIndex],_=Math.max(m.start,p.start),M=Math.min(r.count,Math.min(m.start+m.count,p.start+p.count));for(let S=_,A=M;S<A;S+=3){const y=r.getX(S),x=r.getX(S+1),b=r.getX(S+2);s=Qa(this,d,t,n,c,h,f,y,x,b),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const g=Math.max(0,p.start),v=Math.min(r.count,p.start+p.count);for(let m=g,d=v;m<d;m+=3){const _=r.getX(m),M=r.getX(m+1),S=r.getX(m+2);s=Qa(this,o,t,n,c,h,f,_,M,S),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,v=u.length;g<v;g++){const m=u[g],d=o[m.materialIndex],_=Math.max(m.start,p.start),M=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let S=_,A=M;S<A;S+=3){const y=S,x=S+1,b=S+2;s=Qa(this,d,t,n,c,h,f,y,x,b),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const g=Math.max(0,p.start),v=Math.min(l.count,p.start+p.count);for(let m=g,d=v;m<d;m+=3){const _=m,M=m+1,S=m+2;s=Qa(this,o,t,n,c,h,f,_,M,S),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}}function Dd(i,t,e,n,s,a,o,r){let l;if(t.side===Di?l=n.intersectTriangle(o,a,s,!0,r):l=n.intersectTriangle(s,a,o,t.side===xs,r),l===null)return null;Ja.copy(r),Ja.applyMatrix4(i.matrixWorld);const c=e.ray.origin.distanceTo(Ja);return c<e.near||c>e.far?null:{distance:c,point:Ja.clone(),object:i}}function Qa(i,t,e,n,s,a,o,r,l,c){i.getVertexAttribute("position",r,qa),i.getVertexAttribute("position",l,Xa),i.getVertexAttribute("position",c,$a);const h=Dd(i,t,e,n,qa,Xa,$a,Zc);if(h){const f=new W;Yn.getBarycoord(Zc,qa,Xa,$a,f),s&&(i.getVertexAttribute("uv",r,Ka),i.getVertexAttribute("uv",l,Ya),i.getVertexAttribute("uv",c,ja),h.uv=new ee().addScaledVector(Ka,f.x).addScaledVector(Ya,f.y).addScaledVector(ja,f.z)),a&&(i.getVertexAttribute("uv1",r,Ka),i.getVertexAttribute("uv1",l,Ya),i.getVertexAttribute("uv1",c,ja),h.uv1=new ee().addScaledVector(Ka,f.x).addScaledVector(Ya,f.y).addScaledVector(ja,f.z)),o&&(i.getVertexAttribute("normal",r,Kc),i.getVertexAttribute("normal",l,Yc),i.getVertexAttribute("normal",c,jc),h.normal=new W().addScaledVector(Kc,f.x).addScaledVector(Yc,f.y).addScaledVector(jc,f.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const u={a:r,b:l,c,normal:new W,materialIndex:0};Yn.getNormal(qa,Xa,$a,u.normal),h.face=u,h.barycoord=f}return h}const oa=new le,Jc=new le,Qc=new le,th=new le,ra=new le,to=new W,Er=new ws,eh=new Kt,Ar=new Cu;class Id extends fe{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=kc,this.bindMatrix=new Kt,this.bindMatrixInverse=new Kt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const t=this.geometry;this.boundingBox===null&&(this.boundingBox=new Bn),this.boundingBox.makeEmpty();const e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,to),this.boundingBox.expandByPoint(to)}computeBoundingSphere(){const t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new ws),this.boundingSphere.makeEmpty();const e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,to),this.boundingSphere.expandByPoint(to)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}raycast(t,e){const n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Er.copy(this.boundingSphere),Er.applyMatrix4(s),t.ray.intersectsSphere(Er)!==!1&&(eh.copy(s).invert(),Ar.copy(t.ray).applyMatrix4(eh),!(this.boundingBox!==null&&Ar.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,Ar)))}getVertexAttribute(t,e,n){return super.getVertexAttribute(t,e,n),t==="position"?this.applyBoneTransform(e,n):(t==="normal"||t==="tangent")&&(ra.set(n.x,n.y,n.z,0),this.applyBoneTransform(e,ra),n.x=ra.x,n.y=ra.y,n.z=ra.z),n}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const t=new le,e=this.geometry.attributes.skinWeight;for(let n=0,s=e.count;n<s;n++){t.fromBufferAttribute(e,n);const a=1/t.manhattanLength();a!==1/0?t.multiplyScalar(a):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===kc?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===jf?this.bindMatrixInverse.copy(this.bindMatrix).invert():$t("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){const n=this.skeleton,s=this.geometry;Jc.fromBufferAttribute(s.attributes.skinIndex,t),Qc.fromBufferAttribute(s.attributes.skinWeight,t),e.isVector4?(oa.copy(e),e.set(0,0,0,0)):(oa.set(e.x,e.y,e.z,1),e.set(0,0,0)),oa.applyMatrix4(this.bindMatrix);for(let a=0;a<4;a++){const o=Qc.getComponent(a);if(o!==0){const r=Jc.getComponent(a);th.copy(oa).applyMatrix4(n.boneInverses[r]).applyMatrix4(n.bones[r].matrixWorld),e.addScaledVector(th,o)}}return e.isVector4&&(e.w=oa.w),e.applyMatrix4(this.bindMatrixInverse)}}class Lu extends bn{constructor(){super(),this.isBone=!0,this.type="Bone"}}class $o extends gi{constructor(t=null,e=1,n=1,s,a,o,r,l,c=De,h=De,f,u){super(null,o,r,l,c,h,s,a,f,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const ih=new Kt,Nd=new Kt;class Ql{constructor(t=[],e=[]){this.uuid=Zs(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){const t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){$t("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new Kt)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){const n=new Kt;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){const n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){const n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){const t=this.bones,e=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let a=0,o=t.length;a<o;a++){const r=t[a]?t[a].matrixWorld:Nd;ih.multiplyMatrices(r,e[a]),ih.toArray(n,a*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new Ql(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);const e=new Float32Array(t*t*4);e.set(this.boneMatrices);const n=new $o(e,t,t,Hi,Li);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){const s=this.bones[e];if(s.name===t)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,s=t.bones.length;n<s;n++){const a=t.bones[n];let o=e[a];o===void 0&&($t("Skeleton: No bone found with UUID:",a),o=new Lu),this.bones.push(o),this.boneInverses.push(new Kt().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){const t={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;const e=this.bones,n=this.boneInverses;for(let s=0,a=e.length;s<a;s++){const o=e[s];t.bones.push(o.uuid);const r=n[s];t.boneInverses.push(r.toArray())}return t}}class Ms extends Ue{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const Is=new Kt,nh=new Kt,eo=[],sh=new Bn,Ud=new Kt,la=new fe,ca=new ws;class es extends fe{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Ms(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Ud)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Bn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Is),sh.copy(t.boundingBox).applyMatrix4(Is),this.boundingBox.union(sh)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ws),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Is),ca.copy(t.boundingSphere).applyMatrix4(Is),this.boundingSphere.union(ca)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,a=n.length+1,o=t*a+1;for(let r=0;r<n.length;r++)n[r]=s[o+r]}raycast(t,e){const n=this.matrixWorld,s=this.count;if(la.geometry=this.geometry,la.material=this.material,la.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ca.copy(this.boundingSphere),ca.applyMatrix4(n),t.ray.intersectsSphere(ca)!==!1))for(let a=0;a<s;a++){this.getMatrixAt(a,Is),nh.multiplyMatrices(n,Is),la.matrixWorld=nh,la.raycast(t,eo);for(let o=0,r=eo.length;o<r;o++){const l=eo[o];l.instanceId=a,l.object=this,e.push(l)}eo.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Ms(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){const n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new $o(new Float32Array(s*this.count),s,this.count,qo,Li));const a=this.morphTexture.source.data.data;let o=0;for(let c=0;c<n.length;c++)o+=n[c];const r=this.geometry.morphTargetsRelative?1:1-o,l=s*t;return a[l]=r,a.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}}const cs=new ws,Fd=new ee(.5,.5),io=new W;class Fo{constructor(t=new Kn,e=new Kn,n=new Kn,s=new Kn,a=new Kn,o=new Kn){this.planes=[t,e,n,s,a,o]}set(t,e,n,s,a,o){const r=this.planes;return r[0].copy(t),r[1].copy(e),r[2].copy(n),r[3].copy(s),r[4].copy(a),r[5].copy(o),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=on,n=!1){const s=this.planes,a=t.elements,o=a[0],r=a[1],l=a[2],c=a[3],h=a[4],f=a[5],u=a[6],p=a[7],g=a[8],v=a[9],m=a[10],d=a[11],_=a[12],M=a[13],S=a[14],A=a[15];if(s[0].setComponents(c-o,p-h,d-g,A-_).normalize(),s[1].setComponents(c+o,p+h,d+g,A+_).normalize(),s[2].setComponents(c+r,p+f,d+v,A+M).normalize(),s[3].setComponents(c-r,p-f,d-v,A-M).normalize(),n)s[4].setComponents(l,u,m,S).normalize(),s[5].setComponents(c-l,p-u,d-m,A-S).normalize();else if(s[4].setComponents(c-l,p-u,d-m,A-S).normalize(),e===on)s[5].setComponents(c+l,p+u,d+m,A+S).normalize();else if(e===No)s[5].setComponents(l,u,m,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),cs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),cs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(cs)}intersectsSprite(t){cs.center.set(0,0,0);const e=Fd.distanceTo(t.center);return cs.radius=.7071067811865476+e,cs.applyMatrix4(t.matrixWorld),this.intersectsSphere(cs)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let a=0;a<6;a++)if(e[a].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if(io.x=s.normal.x>0?t.max.x:t.min.x,io.y=s.normal.y>0?t.max.y:t.min.y,io.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(io)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const ah=new Kt;class tc{constructor(){this.coordinateSystem=on,this._frustums=[],this._count=0}setFromArrayCamera(t){const e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){const a=e[s];ah.multiplyMatrices(a.projectionMatrix,a.matrixWorldInverse),n[s]===void 0&&(n[s]=new Fo),n[s].setFromProjectionMatrix(ah,a.coordinateSystem,a.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;const e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Fo),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new tc().copy(this)}}class Pu extends gi{constructor(t=[],e=Qn,n,s,a,o,r,l,c,h){super(t,e,n,s,a,o,r,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Od extends gi{constructor(t,e,n,s,a,o,r,l,c){super(t,e,n,s,a,o,r,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class bs extends gi{constructor(t,e,n=rn,s,a,o,r=De,l=De,c,h=On,f=1){if(h!==On&&h!==kn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const u={width:t,height:e,depth:f};super(u,s,a,o,r,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Zl(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}}class zu extends bs{constructor(t,e=rn,n=Qn,s,a,o=De,r=De,l,c=On){const h={width:t,height:t,depth:1},f=[h,h,h,h,h,h];super(t,t,e,n,s,a,o,r,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}}class Du extends gi{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class Js extends Ii{constructor(t=1,e=1,n=1,s=1,a=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:a,depthSegments:o};const r=this;s=Math.floor(s),a=Math.floor(a),o=Math.floor(o);const l=[],c=[],h=[],f=[];let u=0,p=0;g("z","y","x",-1,-1,n,e,t,o,a,0),g("z","y","x",1,-1,n,e,-t,o,a,1),g("x","z","y",1,1,t,n,e,s,o,2),g("x","z","y",1,-1,t,n,-e,s,o,3),g("x","y","z",1,-1,t,e,n,s,a,4),g("x","y","z",-1,-1,t,e,-n,s,a,5),this.setIndex(l),this.setAttribute("position",new Si(c,3)),this.setAttribute("normal",new Si(h,3)),this.setAttribute("uv",new Si(f,2));function g(v,m,d,_,M,S,A,y,x,b,R){const L=S/x,P=A/b,I=S/2,C=A/2,k=y/2,N=x+1,X=b+1;let O=0,$=0;const U=new W;for(let Q=0;Q<X;Q++){const _t=Q*P-C;for(let ot=0;ot<N;ot++){const at=ot*L-I;U[v]=at*_,U[m]=_t*M,U[d]=k,c.push(U.x,U.y,U.z),U[v]=0,U[m]=0,U[d]=y>0?1:-1,h.push(U.x,U.y,U.z),f.push(ot/x),f.push(1-Q/b),O+=1}}for(let Q=0;Q<b;Q++)for(let _t=0;_t<x;_t++){const ot=u+_t+N*Q,at=u+_t+N*(Q+1),z=u+(_t+1)+N*(Q+1),nt=u+(_t+1)+N*Q;l.push(ot,at,nt),l.push(at,z,nt),$+=6}r.addGroup(p,$,R),p+=$,u+=O}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Js(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}class ec extends Ii{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);const a=[],o=[],r=[],l=[],c=new W,h=new ee;o.push(0,0,0),r.push(0,0,1),l.push(.5,.5);for(let f=0,u=3;f<=e;f++,u+=3){const p=n+f/e*s;c.x=t*Math.cos(p),c.y=t*Math.sin(p),o.push(c.x,c.y,c.z),r.push(0,0,1),h.x=(o[u]/t+1)/2,h.y=(o[u+1]/t+1)/2,l.push(h.x,h.y)}for(let f=1;f<=e;f++)a.push(f,f+1,0);this.setIndex(a),this.setAttribute("position",new Si(o,3)),this.setAttribute("normal",new Si(r,3)),this.setAttribute("uv",new Si(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ec(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class La extends Ii{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const a=t/2,o=e/2,r=Math.floor(n),l=Math.floor(s),c=r+1,h=l+1,f=t/r,u=e/l,p=[],g=[],v=[],m=[];for(let d=0;d<h;d++){const _=d*u-o;for(let M=0;M<c;M++){const S=M*f-a;g.push(S,-_,0),v.push(0,0,1),m.push(M/r),m.push(1-d/l)}}for(let d=0;d<l;d++)for(let _=0;_<r;_++){const M=_+c*d,S=_+c*(d+1),A=_+1+c*(d+1),y=_+1+c*d;p.push(M,S,y),p.push(S,A,y)}this.setIndex(p),this.setAttribute("position",new Si(g,3)),this.setAttribute("normal",new Si(v,3)),this.setAttribute("uv",new Si(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new La(t.width,t.height,t.widthSegments,t.heightSegments)}}function js(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const s=i[e][n];if(oh(s))s.isRenderTargetTexture?($t("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(oh(s[0])){const a=[];for(let o=0,r=s.length;o<r;o++)a[o]=s[o].clone();t[e][n]=a}else t[e][n]=s.slice();else t[e][n]=s}}return t}function Ai(i){const t={};for(let e=0;e<i.length;e++){const n=js(i[e]);for(const s in n)t[s]=n[s]}return t}function oh(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Bd(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Iu(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:re.workingColorSpace}const Hd={clone:js,merge:Ai};var Gd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Vd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class wi extends Xo{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Gd,this.fragmentShader=Vd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=js(t.uniforms),this.uniformsGroups=Bd(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(const n in t.uniforms){const s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new ue().setHex(s.value);break;case"v2":this.uniforms[n].value=new ee().fromArray(s.value);break;case"v3":this.uniforms[n].value=new W().fromArray(s.value);break;case"v4":this.uniforms[n].value=new le().fromArray(s.value);break;case"m3":this.uniforms[n].value=new jt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Kt().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(const n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}}class Wd extends wi{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class qd extends Xo{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Jf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Xd extends Xo{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const no=new W,so=new Ce,hn=new W;class Nu extends bn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Kt,this.projectionMatrix=new Kt,this.projectionMatrixInverse=new Kt,this.coordinateSystem=on,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(no,so,hn),hn.x===1&&hn.y===1&&hn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(no,so,hn.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){const s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(no,so,hn),hn.x===1&&hn.y===1&&hn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(no,so,hn.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}}const qn=new W,rh=new ee,lh=new ee;class Vi extends Nu{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=El*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(er*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return El*2*Math.atan(Math.tan(er*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){qn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(qn.x,qn.y).multiplyScalar(-t/qn.z),qn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(qn.x,qn.y).multiplyScalar(-t/qn.z)}getViewSize(t,e){return this.getViewBounds(t,rh,lh),e.subVectors(lh,rh)}setViewOffset(t,e,n,s,a,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=a,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(er*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,a=-.5*s;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;a+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}const r=this.filmOffset;r!==0&&(a+=t*r/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}class Eo extends Nu{constructor(t=-1,e=1,n=1,s=-1,a=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=a,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,a,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=a,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let a=n-t,o=n+t,r=s+e,l=s-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=c*this.view.offsetX,o=a+c*this.view.width,r-=h*this.view.offsetY,l=r-h*this.view.height}this.projectionMatrix.makeOrthographic(a,o,r,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class Rr extends Ii{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){const t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}}const Ns=-90,Us=1;class ic extends bn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new Vi(Ns,Us,t,e);s.layers=this.layers,this.add(s);const a=new Vi(Ns,Us,t,e);a.layers=this.layers,this.add(a);const o=new Vi(Ns,Us,t,e);o.layers=this.layers,this.add(o);const r=new Vi(Ns,Us,t,e);r.layers=this.layers,this.add(r);const l=new Vi(Ns,Us,t,e);l.layers=this.layers,this.add(l);const c=new Vi(Ns,Us,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,a,o,r,l]=e;for(const c of e)this.remove(c);if(t===on)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),r.up.set(0,1,0),r.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===No)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),r.up.set(0,-1,0),r.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[a,o,r,l,c,h]=this.children,f=t.getRenderTarget(),u=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const v=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=v,t.setRenderTarget(n,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(f,u,p),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class $d extends Vi{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}}function ch(i,t,e,n){const s=Kd(n);switch(e){case Mu:return i*t;case qo:return i*t/s.components*s.byteLength;case Xl:return i*t/s.components*s.byteLength;case _s:return i*t*2/s.components*s.byteLength;case $l:return i*t*2/s.components*s.byteLength;case bu:return i*t*3/s.components*s.byteLength;case Hi:return i*t*4/s.components*s.byteLength;case Kl:return i*t*4/s.components*s.byteLength;case yo:case So:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case wo:case To:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Zr:case Qr:return Math.max(i,16)*Math.max(t,8)/4;case jr:case Jr:return Math.max(i,8)*Math.max(t,8)/2;case tl:case el:case nl:case sl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case il:case zo:case al:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ol:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case rl:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case ll:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case cl:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case hl:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case ul:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case fl:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case dl:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case pl:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case ml:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case gl:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case xl:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case vl:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case _l:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Ml:case bl:case yl:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Sl:case wl:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Do:case Tl:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Kd(i){switch(i){case Wi:case gu:return{byteLength:1,components:1};case Ca:case xu:case qi:return{byteLength:2,components:1};case Wl:case ql:return{byteLength:2,components:4};case rn:case Vl:case Li:return{byteLength:4,components:1};case vu:case _u:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Bl}}));typeof window<"u"&&(window.__THREE__?$t("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Bl);function Uu(){let i=null,t=!1,e=null,n=null;function s(a,o){n=i.requestAnimationFrame(s),e(a,o)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(a){e=a},setContext:function(a){i=a}}}function Yd(i){const t=new WeakMap;function e(l,c){const h=l.array,f=l.usage,u=h.byteLength,p=i.createBuffer();i.bindBuffer(c,p),i.bufferData(c,h,f),l.onUploadCallback();let g;if(h instanceof Float32Array)g=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)g=i.HALF_FLOAT;else if(h instanceof Uint16Array)g=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)g=i.SHORT;else if(h instanceof Uint32Array)g=i.UNSIGNED_INT;else if(h instanceof Int32Array)g=i.INT;else if(h instanceof Int8Array)g=i.BYTE;else if(h instanceof Uint8Array)g=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)g=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:p,type:g,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:u}}function n(l,c,h){const f=c.array,u=c.updateRanges;if(i.bindBuffer(h,l),u.length===0)i.bufferSubData(h,0,f);else{u.sort(s);let p=0;for(let g=1;g<u.length;g++){const v=u[p],m=u[g];m.start<=v.start+v.count+1?v.count=Math.max(v.count,m.start+m.count-v.start):(++p,u[p]=m)}u.length=p+1;for(let g=0,v=u.length;g<v;g++){const m=u[g];i.bufferSubData(h,m.start*f.BYTES_PER_ELEMENT,f,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function a(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);const c=t.get(l);c&&(i.deleteBuffer(c.buffer),t.delete(l))}function r(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){const f=t.get(l);(!f||f.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}const h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:a,remove:o,update:r}}var jd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Zd=`#ifdef USE_ALPHAHASH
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
#endif`,Jd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Qd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,t0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,e0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,i0=`#ifdef USE_AOMAP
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
#endif`,n0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,s0=`#ifdef USE_BATCHING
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
#endif`,a0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,o0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,r0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,l0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,c0=`#ifdef USE_IRIDESCENCE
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
#endif`,h0=`#ifdef USE_BUMPMAP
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
#endif`,u0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,f0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,d0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,p0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,m0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,g0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,x0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,v0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,_0=`#define PI 3.141592653589793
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
} // validated`,M0=`vec3 transformedNormal = objectNormal;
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
#endif`,b0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,y0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,S0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,w0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,T0="gl_FragColor = linearToOutputTexel( gl_FragColor );",E0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,A0=`#ifdef USE_ENVMAP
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
#endif`,R0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,C0=`#ifdef USE_ENVMAP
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
#endif`,k0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,L0=`#ifdef USE_ENVMAP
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
#endif`,P0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,z0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,D0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,I0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,N0=`#ifdef USE_GRADIENTMAP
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
}`,U0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,F0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,O0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,B0=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,H0=`#ifdef USE_ANISOTROPY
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
#endif`,G0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,V0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,W0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,q0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,X0=`PhysicalMaterial material;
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
#endif`,$0=`uniform sampler2D dfgLUT;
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
}`,K0=`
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
#endif`,Y0=`#if defined( RE_IndirectDiffuse )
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
#endif`,j0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Z0=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,J0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Q0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,tp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ep=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,ip=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,np=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,sp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,ap=`#if defined( USE_POINTS_UV )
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
#endif`,op=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,rp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,lp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,cp=`#if defined( USE_MORPHCOLORS )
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
#endif`,hp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,up=`#ifdef USE_MORPHTARGETS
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
#endif`,fp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,dp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,pp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,mp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,gp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,xp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,vp=`#ifdef USE_NORMALMAP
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
#endif`,_p=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Mp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,bp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,yp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Sp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,wp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Tp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Ep=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Ap=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Rp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Cp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,kp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Lp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Pp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,zp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Dp=`float getShadowMask() {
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
}`,Ip=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Np=`#ifdef USE_SKINNING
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
#endif`,Up=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Fp=`#ifdef USE_SKINNING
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
#endif`,Op=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Bp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Hp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Gp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Vp=`#ifdef USE_TRANSMISSION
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
#endif`,Wp=`#ifdef USE_TRANSMISSION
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
#endif`,qp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Xp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,$p=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Kp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Yp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,jp=`uniform sampler2D t2D;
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
}`,Zp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Jp=`uniform float backgroundBlurriness;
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
}`,Qp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,tm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,em=`#include <common>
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
}`,im=`#if DEPTH_PACKING == 3200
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
}`,nm=`#define DISTANCE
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
}`,sm=`#define DISTANCE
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
}`,am=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,om=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,rm=`uniform float scale;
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
}`,lm=`uniform vec3 diffuse;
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
}`,cm=`#include <common>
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
}`,hm=`uniform vec3 diffuse;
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
}`,um=`#define LAMBERT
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
}`,fm=`#define LAMBERT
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
}`,dm=`#define MATCAP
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
}`,pm=`#define MATCAP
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
}`,mm=`#define NORMAL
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
}`,gm=`#define NORMAL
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
}`,xm=`#define PHONG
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
}`,vm=`#define PHONG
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
}`,_m=`#define STANDARD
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
}`,Mm=`#define STANDARD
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
}`,bm=`#define TOON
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
}`,ym=`#define TOON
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
}`,Sm=`uniform float size;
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
}`,wm=`uniform vec3 diffuse;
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
}`,Tm=`#include <common>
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
}`,Em=`uniform vec3 color;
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
}`,Am=`uniform float rotation;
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
}`,Rm=`uniform vec3 diffuse;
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
}`,te={alphahash_fragment:jd,alphahash_pars_fragment:Zd,alphamap_fragment:Jd,alphamap_pars_fragment:Qd,alphatest_fragment:t0,alphatest_pars_fragment:e0,aomap_fragment:i0,aomap_pars_fragment:n0,batching_pars_vertex:s0,batching_vertex:a0,begin_vertex:o0,beginnormal_vertex:r0,bsdfs:l0,iridescence_fragment:c0,bumpmap_pars_fragment:h0,clipping_planes_fragment:u0,clipping_planes_pars_fragment:f0,clipping_planes_pars_vertex:d0,clipping_planes_vertex:p0,color_fragment:m0,color_pars_fragment:g0,color_pars_vertex:x0,color_vertex:v0,common:_0,defaultnormal_vertex:M0,displacementmap_pars_vertex:b0,displacementmap_vertex:y0,emissivemap_fragment:S0,emissivemap_pars_fragment:w0,colorspace_fragment:T0,colorspace_pars_fragment:E0,envmap_fragment:A0,envmap_common_pars_fragment:R0,envmap_pars_fragment:C0,envmap_pars_vertex:k0,envmap_physical_pars_fragment:H0,envmap_vertex:L0,fog_vertex:P0,fog_pars_vertex:z0,fog_fragment:D0,fog_pars_fragment:I0,gradientmap_pars_fragment:N0,lightmap_pars_fragment:U0,lights_lambert_fragment:F0,lights_lambert_pars_fragment:O0,lights_pars_begin:B0,lights_toon_fragment:G0,lights_toon_pars_fragment:V0,lights_phong_fragment:W0,lights_phong_pars_fragment:q0,lights_physical_fragment:X0,lights_physical_pars_fragment:$0,lights_fragment_begin:K0,lights_fragment_maps:Y0,lights_fragment_end:j0,lightprobes_pars_fragment:Z0,logdepthbuf_fragment:J0,logdepthbuf_pars_fragment:Q0,logdepthbuf_pars_vertex:tp,logdepthbuf_vertex:ep,map_fragment:ip,map_pars_fragment:np,map_particle_fragment:sp,map_particle_pars_fragment:ap,metalnessmap_fragment:op,metalnessmap_pars_fragment:rp,morphinstance_vertex:lp,morphcolor_vertex:cp,morphnormal_vertex:hp,morphtarget_pars_vertex:up,morphtarget_vertex:fp,normal_fragment_begin:dp,normal_fragment_maps:pp,normal_pars_fragment:mp,normal_pars_vertex:gp,normal_vertex:xp,normalmap_pars_fragment:vp,clearcoat_normal_fragment_begin:_p,clearcoat_normal_fragment_maps:Mp,clearcoat_pars_fragment:bp,iridescence_pars_fragment:yp,opaque_fragment:Sp,packing:wp,premultiplied_alpha_fragment:Tp,project_vertex:Ep,dithering_fragment:Ap,dithering_pars_fragment:Rp,roughnessmap_fragment:Cp,roughnessmap_pars_fragment:kp,shadowmap_pars_fragment:Lp,shadowmap_pars_vertex:Pp,shadowmap_vertex:zp,shadowmask_pars_fragment:Dp,skinbase_vertex:Ip,skinning_pars_vertex:Np,skinning_vertex:Up,skinnormal_vertex:Fp,specularmap_fragment:Op,specularmap_pars_fragment:Bp,tonemapping_fragment:Hp,tonemapping_pars_fragment:Gp,transmission_fragment:Vp,transmission_pars_fragment:Wp,uv_pars_fragment:qp,uv_pars_vertex:Xp,uv_vertex:$p,worldpos_vertex:Kp,background_vert:Yp,background_frag:jp,backgroundCube_vert:Zp,backgroundCube_frag:Jp,cube_vert:Qp,cube_frag:tm,depth_vert:em,depth_frag:im,distance_vert:nm,distance_frag:sm,equirect_vert:am,equirect_frag:om,linedashed_vert:rm,linedashed_frag:lm,meshbasic_vert:cm,meshbasic_frag:hm,meshlambert_vert:um,meshlambert_frag:fm,meshmatcap_vert:dm,meshmatcap_frag:pm,meshnormal_vert:mm,meshnormal_frag:gm,meshphong_vert:xm,meshphong_frag:vm,meshphysical_vert:_m,meshphysical_frag:Mm,meshtoon_vert:bm,meshtoon_frag:ym,points_vert:Sm,points_frag:wm,shadow_vert:Tm,shadow_frag:Em,sprite_vert:Am,sprite_frag:Rm};class nc extends zi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Pu(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Js(5,5,5),a=new wi({name:"CubemapFromEquirect",uniforms:js(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Di,blending:gs});a.uniforms.tEquirect.value=e;const o=new fe(s,a),r=e.minFilter;return e.minFilter===ts&&(e.minFilter=Je),new ic(1,10,this).update(t,o),e.minFilter=r,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){const a=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(a)}}class Fu{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new ic(1,10,null),this._boxMesh=new fe(new Js(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===Qn||t.mapping===vs?(this._cubemapMaterial===null&&(this._cubemapMaterial=uh(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=hh(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){const s=this._boxMesh,a=this._cubeCamera;s.material=n,a.renderTarget=t,a.activeMipmapLevel=e;const o=t.width>>e;t.viewport.set(0,0,o,o),a.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=uh(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=hh(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}}function Oo(i,t,e){return new nc(i,{minFilter:ts,generateMipmaps:t,type:qi,colorSpace:ka,depthBuffer:e})}function Qs(i,t,e){return new wi({name:i,uniforms:t,vertexShader:te.cube_vert,fragmentShader:e,side:Di,blending:gs,depthTest:!1,depthWrite:!1})}function hh(i){return Qs(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function uh(i){return Qs(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}const Cm=256,fh=256,km=512;class Lm{constructor(t){this._cubeMapGenerator=new Fu(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){const s=e*9-1,a=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(Al(6/a),16),Cm),r=Math.min(2*o,fh),l=2/r,c=2/o,h=Math.max(Math.sqrt(Math.max(a*a-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=Oo(o,!1,!1),n.texture.minFilter=Je);const f=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=Pm());const u=this._blurMaterial.uniforms;return u.envMap.value=f.texture,u.falloff.value=-.5/(h*h),u.level.value=Math.log2(f.width/r),u.sourceSize.value=r,u.radius.value=o>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){const e=t.image,s=t.mapping===Qn||t.mapping===vs?e[0].width||e[0].image.width:e.width/8,a=Math.min(Math.max(Al(s),fh),km);return this._sourceTarget!==null&&this._sourceTarget.width!==a&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Oo(a,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}}function Pm(){return Qs("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}const kt={common:{diffuse:{value:new ue(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new jt},alphaMap:{value:null},alphaMapTransform:{value:new jt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new jt}},envmap:{envMap:{value:null},envMapRotation:{value:new jt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new jt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new jt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new jt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new jt},normalScale:{value:new ee(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new jt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new jt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new jt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new jt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ue(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new ue(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new jt},alphaTest:{value:0},uvTransform:{value:new jt}},sprite:{diffuse:{value:new ue(16777215)},opacity:{value:1},center:{value:new ee(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new jt},alphaMap:{value:null},alphaMapTransform:{value:new jt},alphaTest:{value:0}}},gn={basic:{uniforms:Ai([kt.common,kt.specularmap,kt.envmap,kt.aomap,kt.lightmap,kt.fog]),vertexShader:te.meshbasic_vert,fragmentShader:te.meshbasic_frag},lambert:{uniforms:Ai([kt.common,kt.specularmap,kt.envmap,kt.aomap,kt.lightmap,kt.emissivemap,kt.bumpmap,kt.normalmap,kt.displacementmap,kt.fog,kt.lights,{emissive:{value:new ue(0)},envMapIntensity:{value:1}}]),vertexShader:te.meshlambert_vert,fragmentShader:te.meshlambert_frag},phong:{uniforms:Ai([kt.common,kt.specularmap,kt.envmap,kt.aomap,kt.lightmap,kt.emissivemap,kt.bumpmap,kt.normalmap,kt.displacementmap,kt.fog,kt.lights,{emissive:{value:new ue(0)},specular:{value:new ue(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:te.meshphong_vert,fragmentShader:te.meshphong_frag},standard:{uniforms:Ai([kt.common,kt.envmap,kt.aomap,kt.lightmap,kt.emissivemap,kt.bumpmap,kt.normalmap,kt.displacementmap,kt.roughnessmap,kt.metalnessmap,kt.fog,kt.lights,{emissive:{value:new ue(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:te.meshphysical_vert,fragmentShader:te.meshphysical_frag},toon:{uniforms:Ai([kt.common,kt.aomap,kt.lightmap,kt.emissivemap,kt.bumpmap,kt.normalmap,kt.displacementmap,kt.gradientmap,kt.fog,kt.lights,{emissive:{value:new ue(0)}}]),vertexShader:te.meshtoon_vert,fragmentShader:te.meshtoon_frag},matcap:{uniforms:Ai([kt.common,kt.bumpmap,kt.normalmap,kt.displacementmap,kt.fog,{matcap:{value:null}}]),vertexShader:te.meshmatcap_vert,fragmentShader:te.meshmatcap_frag},points:{uniforms:Ai([kt.points,kt.fog]),vertexShader:te.points_vert,fragmentShader:te.points_frag},dashed:{uniforms:Ai([kt.common,kt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:te.linedashed_vert,fragmentShader:te.linedashed_frag},depth:{uniforms:Ai([kt.common,kt.displacementmap]),vertexShader:te.depth_vert,fragmentShader:te.depth_frag},normal:{uniforms:Ai([kt.common,kt.bumpmap,kt.normalmap,kt.displacementmap,{opacity:{value:1}}]),vertexShader:te.meshnormal_vert,fragmentShader:te.meshnormal_frag},sprite:{uniforms:Ai([kt.sprite,kt.fog]),vertexShader:te.sprite_vert,fragmentShader:te.sprite_frag},background:{uniforms:{uvTransform:{value:new jt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:te.background_vert,fragmentShader:te.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new jt}},vertexShader:te.backgroundCube_vert,fragmentShader:te.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:te.cube_vert,fragmentShader:te.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:te.equirect_vert,fragmentShader:te.equirect_frag},distance:{uniforms:Ai([kt.common,kt.displacementmap,{referencePosition:{value:new W},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:te.distance_vert,fragmentShader:te.distance_frag},shadow:{uniforms:Ai([kt.lights,kt.fog,{color:{value:new ue(0)},opacity:{value:1}}]),vertexShader:te.shadow_vert,fragmentShader:te.shadow_frag}};gn.physical={uniforms:Ai([gn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new jt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new jt},clearcoatNormalScale:{value:new ee(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new jt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new jt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new jt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new jt},sheen:{value:0},sheenColor:{value:new ue(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new jt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new jt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new jt},transmissionSamplerSize:{value:new ee},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new jt},attenuationDistance:{value:0},attenuationColor:{value:new ue(0)},specularColor:{value:new ue(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new jt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new jt},anisotropyVector:{value:new ee},anisotropyMap:{value:null},anisotropyMapTransform:{value:new jt}}]),vertexShader:te.meshphysical_vert,fragmentShader:te.meshphysical_frag};const ao={r:0,b:0,g:0},zm=new Kt,Ou=new jt;Ou.set(-1,0,0,0,1,0,0,0,1);function Dm(i,t,e,n,s,a){const o=new ue(0);let r=s===!0?0:1,l,c,h=null,f=0,u=null,p=new WeakMap,g=null;function v(A){let y=A.isScene===!0?A.background:null;if(y&&y.isTexture){const x=y.mapping;(x===Qn||x===vs||x===Mo||x===bo)&&A.backgroundBlurriness>0&&y.isPMREMTexture===!1?y=m(A):y=t.get(y)}return y}function m(A){const y=A.background;let x=p.get(A);x===void 0&&(x={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){x.texture.removeEventListener("dispose",x.onTextureDispose),x.texture=null,x.renderTarget.dispose(),x.renderTarget=null}},p.set(A,x));const b=A.backgroundBlurriness;if(x.texture!==y||x.version!==y.pmremVersion||x.blurriness!==b){const R=y.image;if(!(R&&(y.isCubeTexture===!0?R.length===6&&R.includes(void 0)===!1:R.height>0)))return null;g===null&&(g=new Lm(i)),x.renderTarget=g.fromTexture(y,b,x.renderTarget),x.texture!==y&&(x.texture!==null&&x.texture.removeEventListener("dispose",x.onTextureDispose),y.addEventListener("dispose",x.onTextureDispose),x.texture=y),x.version=y.pmremVersion,x.blurriness=b}return x.renderTarget.texture}function d(A){let y=!1;const x=v(A);x===null?M(o,r):x&&x.isColor&&(M(x,1),y=!0);const b=i.xr.getEnvironmentBlendMode();b==="additive"?e.buffers.color.setClear(0,0,0,1,a):b==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,a),(i.autoClear||y)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function _(A,y){const x=v(y);x&&x.isCubeTexture?(c===void 0&&(c=new fe(new Js(1,1,1),new wi({name:"BackgroundCubeMaterial",uniforms:js(gn.backgroundCube.uniforms),vertexShader:gn.backgroundCube.vertexShader,fragmentShader:gn.backgroundCube.fragmentShader,side:Di,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(b,R,L){this.matrixWorld.copyPosition(L.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=x,c.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(zm.makeRotationFromEuler(y.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Ou),c.material.toneMapped=re.getTransfer(x.colorSpace)!==_e,(h!==x||f!==x.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=x,f=x.version,u=i.toneMapping),c.layers.enableAll(),A.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new fe(new La(2,2),new wi({name:"BackgroundMaterial",uniforms:js(gn.background.uniforms),vertexShader:gn.background.vertexShader,fragmentShader:gn.background.fragmentShader,side:xs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=re.getTransfer(x.colorSpace)!==_e,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(h!==x||f!==x.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,h=x,f=x.version,u=i.toneMapping),l.layers.enableAll(),A.unshift(l,l.geometry,l.material,0,0,null))}function M(A,y){A.getRGB(ao,Iu(i)),e.buffers.color.setClear(ao.r,ao.g,ao.b,y,a)}function S(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),p=new WeakMap,g!==null&&(g.dispose(),g=null)}return{getClearColor:function(){return o},setClearColor:function(A,y=1){o.set(A),r=y,M(o,r)},getClearAlpha:function(){return r},setClearAlpha:function(A){r=A,M(o,r)},render:d,addToRenderList:_,dispose:S}}function Im(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null);let a=s,o=!1;function r(P,I,C,k,N){let X=!1;const O=f(P,k,C,I);a!==O&&(a=O,c(a.object)),X=p(P,k,C,N),X&&g(P,k,C,N),N!==null&&t.update(N,i.ELEMENT_ARRAY_BUFFER),(X||o)&&(o=!1,S(P,I,C,k),N!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(N).buffer))}function l(){return i.createVertexArray()}function c(P){return i.bindVertexArray(P)}function h(P){return i.deleteVertexArray(P)}function f(P,I,C,k){const N=k.wireframe===!0;let X=n[I.id];X===void 0&&(X={},n[I.id]=X);const O=P.isInstancedMesh===!0?P.id:0;let $=X[O];$===void 0&&($={},X[O]=$);let U=$[C.id];U===void 0&&(U={},$[C.id]=U);let Q=U[N];return Q===void 0&&(Q=u(l()),U[N]=Q),Q}function u(P){const I=[],C=[],k=[];for(let N=0;N<e;N++)I[N]=0,C[N]=0,k[N]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:C,attributeDivisors:k,object:P,attributes:{},index:null}}function p(P,I,C,k){const N=a.attributes,X=I.attributes;let O=0;const $=C.getAttributes();for(const U in $)if($[U].location>=0){const _t=N[U];let ot=X[U];if(ot===void 0&&(U==="instanceMatrix"&&P.instanceMatrix&&(ot=P.instanceMatrix),U==="instanceColor"&&P.instanceColor&&(ot=P.instanceColor)),_t===void 0||_t.attribute!==ot||ot&&_t.data!==ot.data)return!0;O++}return a.attributesNum!==O||a.index!==k}function g(P,I,C,k){const N={},X=I.attributes;let O=0;const $=C.getAttributes();for(const U in $)if($[U].location>=0){let _t=X[U];_t===void 0&&(U==="instanceMatrix"&&P.instanceMatrix&&(_t=P.instanceMatrix),U==="instanceColor"&&P.instanceColor&&(_t=P.instanceColor));const ot={};ot.attribute=_t,_t&&_t.data&&(ot.data=_t.data),N[U]=ot,O++}a.attributes=N,a.attributesNum=O,a.index=k}function v(){const P=a.newAttributes;for(let I=0,C=P.length;I<C;I++)P[I]=0}function m(P){d(P,0)}function d(P,I){const C=a.newAttributes,k=a.enabledAttributes,N=a.attributeDivisors;C[P]=1,k[P]===0&&(i.enableVertexAttribArray(P),k[P]=1),N[P]!==I&&(i.vertexAttribDivisor(P,I),N[P]=I)}function _(){const P=a.newAttributes,I=a.enabledAttributes;for(let C=0,k=I.length;C<k;C++)I[C]!==P[C]&&(i.disableVertexAttribArray(C),I[C]=0)}function M(P,I,C,k,N,X,O){O===!0?i.vertexAttribIPointer(P,I,C,N,X):i.vertexAttribPointer(P,I,C,k,N,X)}function S(P,I,C,k){v();const N=k.attributes,X=C.getAttributes(),O=I.defaultAttributeValues;for(const $ in X){const U=X[$];if(U.location>=0){let Q=N[$];if(Q===void 0&&($==="instanceMatrix"&&P.instanceMatrix&&(Q=P.instanceMatrix),$==="instanceColor"&&P.instanceColor&&(Q=P.instanceColor)),Q!==void 0){const _t=Q.normalized,ot=Q.itemSize,at=t.get(Q);if(at===void 0)continue;const z=at.buffer,nt=at.type,rt=at.bytesPerElement,Mt=nt===i.INT||nt===i.UNSIGNED_INT||Q.gpuType===Vl;if(Q.isInterleavedBufferAttribute){const dt=Q.data,yt=dt.isInterleavedBuffer===!0?dt.stride:dt.itemSize,Wt=Q.offset;if(dt.isInstancedInterleavedBuffer||dt.isInstancedBufferAttribute){for(let At=0;At<U.locationSize;At++)d(U.location+At,dt.meshPerAttribute);P.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=dt.meshPerAttribute*dt.count)}else for(let At=0;At<U.locationSize;At++)m(U.location+At);i.bindBuffer(i.ARRAY_BUFFER,z);for(let At=0;At<U.locationSize;At++)M(U.location+At,ot/U.locationSize,nt,_t,yt*rt,(Wt+ot/U.locationSize*At)*rt,Mt)}else{if(Q.isInstancedBufferAttribute){for(let dt=0;dt<U.locationSize;dt++)d(U.location+dt,Q.meshPerAttribute);P.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let dt=0;dt<U.locationSize;dt++)m(U.location+dt);i.bindBuffer(i.ARRAY_BUFFER,z);for(let dt=0;dt<U.locationSize;dt++)M(U.location+dt,ot/U.locationSize,nt,_t,ot*rt,ot/U.locationSize*dt*rt,Mt)}}else if(O!==void 0){const _t=O[$];if(_t!==void 0)switch(_t.length){case 2:i.vertexAttrib2fv(U.location,_t);break;case 3:i.vertexAttrib3fv(U.location,_t);break;case 4:i.vertexAttrib4fv(U.location,_t);break;default:i.vertexAttrib1fv(U.location,_t)}}}}_()}function A(){R();for(const P in n){const I=n[P];for(const C in I){const k=I[C];for(const N in k){const X=k[N];for(const O in X)h(X[O].object),delete X[O];delete k[N]}}delete n[P]}}function y(P){if(n[P.id]===void 0)return;const I=n[P.id];for(const C in I){const k=I[C];for(const N in k){const X=k[N];for(const O in X)h(X[O].object),delete X[O];delete k[N]}}delete n[P.id]}function x(P){for(const I in n){const C=n[I];for(const k in C){const N=C[k];if(N[P.id]===void 0)continue;const X=N[P.id];for(const O in X)h(X[O].object),delete X[O];delete N[P.id]}}}function b(P){for(const I in n){const C=n[I],k=P.isInstancedMesh===!0?P.id:0,N=C[k];if(N!==void 0){for(const X in N){const O=N[X];for(const $ in O)h(O[$].object),delete O[$];delete N[X]}delete C[k],Object.keys(C).length===0&&delete n[I]}}}function R(){L(),o=!0,a!==s&&(a=s,c(a.object))}function L(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:r,reset:R,resetDefaultState:L,dispose:A,releaseStatesOfGeometry:y,releaseStatesOfObject:b,releaseStatesOfProgram:x,initAttributes:v,enableAttribute:m,disableUnusedAttributes:_}}function Nm(i,t,e){let n;function s(l){n=l}function a(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function o(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function r(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let u=0;for(let p=0;p<h;p++)u+=c[p];e.update(u,n,1)}this.setMode=s,this.render=a,this.renderInstances=o,this.renderMultiDraw=r}function Um(i,t,e,n){let s;function a(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const x=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(x){return!(x!==Hi&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function r(x){const b=x===qi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(x!==Wi&&x!==Li&&!b&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const h=l(c);h!==c&&($t("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&f===!1;e.reversedDepthBuffer===!0&&f===!1&&$t("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&f===!0&&$t("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),d=i.getParameter(i.MAX_VERTEX_ATTRIBS),_=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),M=i.getParameter(i.MAX_VARYING_VECTORS),S=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),A=i.getParameter(i.MAX_SAMPLES),y=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:r,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:p,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:m,maxAttributes:d,maxVertexUniforms:_,maxVaryings:M,maxFragmentUniforms:S,maxSamples:A,samples:y}}function Fm(i){const t=this;let e=null,n=0,s=!1,a=!1;const o=new Kn,r=new jt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){const p=f.length!==0||u||n!==0||s;return s=u,n=f.length,p},this.beginShadows=function(){a=!0,h(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(f,u){e=h(f,u,0)},this.setState=function(f,u,p){const g=f.clippingPlanes,v=f.clipIntersection,m=f.clipShadows,d=i.get(f);if(!s||g===null||g.length===0||a&&!m)a?h(null):c();else{const _=a?0:n,M=_*4;let S=d.clippingState||null;l.value=S,S=h(g,u,M,p);for(let A=0;A!==M;++A)S[A]=e[A];d.clippingState=S,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(f,u,p,g){const v=f!==null?f.length:0;let m=null;if(v!==0){if(m=l.value,g!==!0||m===null){const d=p+v*4,_=u.matrixWorldInverse;r.getNormalMatrix(_),(m===null||m.length<d)&&(m=new Float32Array(d));for(let M=0,S=p;M!==v;++M,S+=4)o.copy(f[M]).applyMatrix4(_,r),o.normal.toArray(m,S),m[S+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,m}}const dh=256,Om=3,Bm=20,Bu=256,Hu=16,Hm=3,Gm=new W,Vm=new ue;class Bo{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Fu(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,a={}){const{size:o=256,position:r=Gm}=a,l=this._renderer;this._setSize(o);const c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);const f=l.autoClear,u=l.autoClearColor,p=l.autoClearDepth,g=l.autoClearStencil,v=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,v===null&&(t.background=l.getClearColor(Vm));const m=new ic(n,s,h);return m.position.copy(r),m.update(l,t),l.autoClear=f,l.autoClearColor=u,l.autoClearDepth=p,l.autoClearStencil=g,t.background=v,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(dh,Al(t))}_fromTexture(t,e){t.mapping===Qn||t.mapping===vs?this._setSize(t.image.length===0?dh:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);const n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){const t=this._cubeSize,e=Oo(t,!1,!1),n=Math.log2(t)-Om;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){const e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Oo(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Wm(),this._integrationMaterial=qm());const e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;const a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(e/Hu);for(let o=0;o<=n;o++){const r=Bo.lodToRoughness(o,n);if(o>n-Hm)a.roughness.value=r,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{const l=r>0?Math.log2(e)+.5*Math.log2(6/(Bu*Math.pow(r,4)))+.5:0;s.roughness.value=r,s.lodBias.value=l,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Xm());const n=this._blurMaterial,s=n.uniforms,a=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=a.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(a,0,n)}}function Wm(){return Qs("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Bu}u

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
	`)}function qm(){return Qs("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Hu}},`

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
	`)}function Xm(){return Qs("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Bm}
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
	`)}function $m(i){let t=new WeakMap,e=new WeakMap,n=null;function s(u,p=!1){return u==null?null:p?o(u):a(u)}function a(u){if(u&&u.isTexture){const p=u.mapping;if(p===Mo||p===bo)if(t.has(u)){const g=t.get(u).texture;return r(g,u.mapping)}else{const g=u.image;if(g&&g.height>0){const v=new nc(g.height);return v.fromEquirectangularTexture(i,u),t.set(u,v),u.addEventListener("dispose",c),r(v.texture,u.mapping)}else return null}}return u}function o(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){const p=u.mapping,g=p===Mo||p===bo,v=p===Qn||p===vs;if(g||v){let m=e.get(u);const d=m!==void 0?m.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==d)return n===null&&(n=new Bo(i)),m=g?n.fromEquirectangular(u,m):n.fromCubemap(u,m),m.texture.pmremVersion=u.pmremVersion,e.set(u,m),m.texture;if(m!==void 0)return m.texture;{const _=u.image;return g&&_&&_.height>0||v&&_&&l(_)?(n===null&&(n=new Bo(i)),m=g?n.fromEquirectangular(u):n.fromCubemap(u),m.texture.pmremVersion=u.pmremVersion,e.set(u,m),u.addEventListener("dispose",h),m.texture):null}}}return u}function r(u,p){return p===Mo?u.mapping=Qn:p===bo&&(u.mapping=vs),u}function l(u){let p=0;const g=6;for(let v=0;v<g;v++)u[v]!==void 0&&p++;return p===g}function c(u){const p=u.target;p.removeEventListener("dispose",c);const g=t.get(p);g!==void 0&&(t.delete(p),g.dispose())}function h(u){const p=u.target;p.removeEventListener("dispose",h);const g=e.get(p);g!==void 0&&(e.delete(p),g.dispose())}function f(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:f}}function Km(i){const t={};function e(n){if(t[n]!==void 0)return t[n];const s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const s=e(n);return s===null&&Un("WebGLRenderer: "+n+" extension not supported."),s}}}function Ym(i,t,e,n){const s={},a=new WeakMap,o=new FinalizationRegistry(g=>delete s[g]);function r(g){l(g.target)}function l(g){g.index!==null&&t.remove(g.index);for(const m in g.attributes)t.remove(g.attributes[m]);g.removeEventListener("dispose",r),delete s[g.id],o.unregister(g);const v=a.get(g);v&&(t.remove(v),a.delete(g)),n.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,e.memory.geometries--}function c(g,v){return s[v.id]!==void 0||(v.addEventListener("dispose",r),s[v.id]=new WeakRef(v),o.register(v,v.id,v),e.memory.geometries++),v}function h(g){const v=g.attributes;for(const m in v)t.update(v[m],i.ARRAY_BUFFER)}function f(g){const v=g.index,m=g.attributes.position;let d=0;if(m===void 0)return;const _=v!==null?v.count:m.count-1,M=m.count>=65535?Ru:Au,S=new M(Math.ceil(_/3)*6,1),A=S.array;if(v!==null){const x=v.array;d=v.version;for(let b=0,R=0;b<_;b+=3){const L=x[b+0],P=x[b+1],I=x[b+2];A[R++]=L,A[R++]=P,A[R++]=P,A[R++]=I,A[R++]=I,A[R++]=L}}else{d=m.version;for(let x=0,b=0;x<_;x+=3){const R=x+0,L=x+1,P=x+2;A[b++]=R,A[b++]=L,A[b++]=L,A[b++]=P,A[b++]=P,A[b++]=R}}S.version=d;const y=a.get(g);y&&t.remove(y),a.set(g,S)}function u(g){const v=a.get(g);if(v){const m=g.index;m!==null&&v.version<m.version&&f(g)}else f(g);return a.get(g)}function p(){for(const g in s){const v=s[g].deref();v!==void 0&&l(v)}}return{get:c,update:h,getWireframeAttribute:u,dispose:p}}function jm(i,t,e){let n;function s(f){n=f}let a,o;function r(f){a=f.type,o=f.bytesPerElement}function l(f,u){i.drawElements(n,u,a,f*o),e.update(u,n,1)}function c(f,u,p){p!==0&&(i.drawElementsInstanced(n,u,a,f*o,p),e.update(u,n,p))}function h(f,u,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,a,f,0,p);let v=0;for(let m=0;m<p;m++)v+=u[m];e.update(v,n,1)}this.setMode=s,this.setIndex=r,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function Zm(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(a,o,r){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=r*(a/3);break;case i.LINES:e.lines+=r*(a/2);break;case i.LINE_STRIP:e.lines+=r*(a-1);break;case i.LINE_LOOP:e.lines+=r*a;break;case i.POINTS:e.points+=r*a;break;default:me("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Jm(i,t,e){const n=new WeakMap,s=new le;function a(o,r,l){const c=o.morphTargetInfluences,h=r.morphAttributes.position||r.morphAttributes.normal||r.morphAttributes.color,f=h!==void 0?h.length:0;let u=n.get(r);if(u===void 0||u.count!==f){let R=function(){x.dispose(),n.delete(r),r.removeEventListener("dispose",R)};u!==void 0&&u.texture.dispose();const p=r.morphAttributes.position!==void 0,g=r.morphAttributes.normal!==void 0,v=r.morphAttributes.color!==void 0,m=r.morphAttributes.position||[],d=r.morphAttributes.normal||[],_=r.morphAttributes.color||[];let M=0;p===!0&&(M=1),g===!0&&(M=2),v===!0&&(M=3);let S=r.attributes.position.count*M,A=1;S>t.maxTextureSize&&(A=Math.ceil(S/t.maxTextureSize),S=t.maxTextureSize);const y=new Float32Array(S*A*4*f),x=new Jl(y,S,A,f);x.type=Li,x.needsUpdate=!0;const b=M*4;for(let L=0;L<f;L++){const P=m[L],I=d[L],C=_[L],k=S*A*4*L;for(let N=0;N<P.count;N++){const X=N*b;p===!0&&(s.fromBufferAttribute(P,N),y[k+X+0]=s.x,y[k+X+1]=s.y,y[k+X+2]=s.z,y[k+X+3]=0),g===!0&&(s.fromBufferAttribute(I,N),y[k+X+4]=s.x,y[k+X+5]=s.y,y[k+X+6]=s.z,y[k+X+7]=0),v===!0&&(s.fromBufferAttribute(C,N),y[k+X+8]=s.x,y[k+X+9]=s.y,y[k+X+10]=s.z,y[k+X+11]=C.itemSize===4?s.w:1)}}u={count:f,texture:x,size:new ee(S,A)},n.set(r,u),r.addEventListener("dispose",R)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let p=0;for(let v=0;v<c.length;v++)p+=c[v];const g=r.morphTargetsRelative?1:1-p;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:a}}function Qm(i,t,e,n,s){let a=new WeakMap;function o(c){const h=s.render.frame,f=c.geometry,u=t.get(c,f);if(a.get(u)!==h&&(t.update(u),a.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),a.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),a.set(c,h))),c.isSkinnedMesh){const p=c.skeleton;a.get(p)!==h&&(p.update(),a.set(p,h))}return u}function r(){a=new WeakMap}function l(c){const h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:o,dispose:r}}const t1={[lu]:"LINEAR_TONE_MAPPING",[cu]:"REINHARD_TONE_MAPPING",[hu]:"CINEON_TONE_MAPPING",[uu]:"ACES_FILMIC_TONE_MAPPING",[du]:"AGX_TONE_MAPPING",[pu]:"NEUTRAL_TONE_MAPPING",[fu]:"CUSTOM_TONE_MAPPING"};function e1(i,t,e,n,s,a){const o=new zi(t,e,{type:i,depthBuffer:s,stencilBuffer:a,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let r=null,l=null,c=null;const h=new Ii;h.setAttribute("position",new Si([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Si([0,2,0,0,2,0],2));const f=new Wd({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new fe(h,f),p=new Eo(-1,1,1,-1,0,1);let g=null,v=null,m=!1,d,_=null,M=[],S=!1,A=performance.now();this.setSize=function(y,x){o.setSize(y,x),r!==null&&r.setSize(y,x),l!==null&&l.setSize(y,x);for(let b=0;b<M.length;b++){const R=M[b];R.setSize&&R.setSize(y,x)}},this.setEffects=function(y){M=y,S=M.length>0&&M[0].isRenderPass===!0;const x=o.width,b=o.height;M.length>0&&r===null&&(r=new zi(x,b,{type:qi,depthBuffer:!1,stencilBuffer:!1}),l=new zi(x,b,{type:qi,depthBuffer:!1,stencilBuffer:!1}));const R=s===!0&&M.some(L=>L.needsDepthTexture===!0);R!==(o.depthTexture!==null)&&(R===!0&&c===null&&(c=new bs(x,b),a===!0&&(c.format=kn,c.type=Ys)),o.dispose(),o.depthTexture=R?c:null,o.resolveDepthBuffer=R,o.storeMultisampledDepthBuffer=R);for(let L=0;L<M.length;L++){const P=M[L];P.setSize&&P.setSize(x,b),R&&P.needsDepthTexture===!0&&P.setDepthTexture&&P.setDepthTexture(c)}},this.begin=function(y,x){if(m||y.toneMapping===_n&&M.length===0)return!1;if(_=x,x!==null){const b=x.width,R=x.height;(o.width!==b||o.height!==R)&&this.setSize(b,R)}return S===!1&&y.setRenderTarget(o),d=y.toneMapping,y.toneMapping=_n,!0},this.hasRenderPass=function(){return S},this.end=function(y){y.toneMapping=d,m=!0;const x=performance.now(),b=(x-A)/1e3;A=x;let R=o,L=r;for(let P=0;P<M.length;P++){const I=M[P];I.enabled!==!1&&(I.render(y,L,R,b),I.needsSwap!==!1&&(R=L,L=L===r?l:r))}if(g!==y.outputColorSpace||v!==y.toneMapping){g=y.outputColorSpace,v=y.toneMapping,f.defines={},re.getTransfer(g)===_e&&(f.defines.SRGB_TRANSFER="");const P=t1[v];P&&(f.defines[P]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=R.texture,y.setRenderTarget(_),y.render(u,p),_=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),r!==null&&r.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),f.dispose()}}const Gu=new gi,Vu=new bs(1,1),Wu=new zu(1),qu=new Jl,Xu=new _d,$u=new Pu,ph=[],mh=[],gh=new Float32Array(16),xh=new Float32Array(9),vh=new Float32Array(4);function ta(i,t,e){const n=i[0];if(n<=0||n>0)return i;const s=t*e;let a=ph[s];if(a===void 0&&(a=new Float32Array(s),ph[s]=a),t!==0){n.toArray(a,0);for(let o=1,r=0;o!==t;++o)r+=e,i[o].toArray(a,r)}return a}function ai(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function oi(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Ko(i,t){let e=mh[t];e===void 0&&(e=new Int32Array(t),mh[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function i1(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function n1(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ai(e,t))return;i.uniform2fv(this.addr,t),oi(e,t)}}function s1(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(ai(e,t))return;i.uniform3fv(this.addr,t),oi(e,t)}}function a1(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ai(e,t))return;i.uniform4fv(this.addr,t),oi(e,t)}}function o1(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(ai(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),oi(e,t)}else{if(ai(e,n))return;vh.set(n),i.uniformMatrix2fv(this.addr,!1,vh),oi(e,n)}}function r1(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(ai(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),oi(e,t)}else{if(ai(e,n))return;xh.set(n),i.uniformMatrix3fv(this.addr,!1,xh),oi(e,n)}}function l1(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(ai(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),oi(e,t)}else{if(ai(e,n))return;gh.set(n),i.uniformMatrix4fv(this.addr,!1,gh),oi(e,n)}}function c1(i,t){const e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function h1(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ai(e,t))return;i.uniform2iv(this.addr,t),oi(e,t)}}function u1(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ai(e,t))return;i.uniform3iv(this.addr,t),oi(e,t)}}function f1(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ai(e,t))return;i.uniform4iv(this.addr,t),oi(e,t)}}function d1(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function p1(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ai(e,t))return;i.uniform2uiv(this.addr,t),oi(e,t)}}function m1(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ai(e,t))return;i.uniform3uiv(this.addr,t),oi(e,t)}}function g1(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ai(e,t))return;i.uniform4uiv(this.addr,t),oi(e,t)}}function Yo(i){return i.version===0&&(i.compareFunction=Su,i.needsUpdate=!0),i}function x1(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let a;this.type===i.SAMPLER_2D_SHADOW?a=Yo(Vu):a=Gu,e.setTexture2D(t||a,s)}function v1(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Xu,s)}function _1(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Yo(Wu):a=$u,e.setTextureCube(t||a,s)}function M1(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||qu,s)}function b1(i){switch(i){case 5126:return i1;case 35664:return n1;case 35665:return s1;case 35666:return a1;case 35674:return o1;case 35675:return r1;case 35676:return l1;case 5124:case 35670:return c1;case 35667:case 35671:return h1;case 35668:case 35672:return u1;case 35669:case 35673:return f1;case 5125:return d1;case 36294:return p1;case 36295:return m1;case 36296:return g1;case 35678:case 36198:case 36298:case 36306:case 35682:return x1;case 35679:case 36299:case 36307:return v1;case 35680:case 36300:case 36308:case 36293:return _1;case 36289:case 36303:case 36311:case 36292:return M1}}function y1(i,t){i.uniform1fv(this.addr,t)}function S1(i,t){const e=ta(t,this.size,2);i.uniform2fv(this.addr,e)}function w1(i,t){const e=ta(t,this.size,3);i.uniform3fv(this.addr,e)}function T1(i,t){const e=ta(t,this.size,4);i.uniform4fv(this.addr,e)}function E1(i,t){const e=ta(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function A1(i,t){const e=ta(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function R1(i,t){const e=ta(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function C1(i,t){i.uniform1iv(this.addr,t)}function k1(i,t){i.uniform2iv(this.addr,t)}function L1(i,t){i.uniform3iv(this.addr,t)}function P1(i,t){i.uniform4iv(this.addr,t)}function z1(i,t){i.uniform1uiv(this.addr,t)}function D1(i,t){i.uniform2uiv(this.addr,t)}function I1(i,t){i.uniform3uiv(this.addr,t)}function N1(i,t){i.uniform4uiv(this.addr,t)}function U1(i,t,e){const n=this.cache,s=t.length,a=Ko(e,s);ai(n,a)||(i.uniform1iv(this.addr,a),oi(n,a));let o;this.type===i.SAMPLER_2D_SHADOW?o=Yo(Vu):o=Gu;for(let r=0;r!==s;++r)e.setTexture2D(t[r]||o,a[r])}function F1(i,t,e){const n=this.cache,s=t.length,a=Ko(e,s);ai(n,a)||(i.uniform1iv(this.addr,a),oi(n,a));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Xu,a[o])}function O1(i,t,e){const n=this.cache,s=t.length,a=Ko(e,s);ai(n,a)||(i.uniform1iv(this.addr,a),oi(n,a));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=Yo(Wu):o=$u;for(let r=0;r!==s;++r)e.setTextureCube(t[r]||o,a[r])}function B1(i,t,e){const n=this.cache,s=t.length,a=Ko(e,s);ai(n,a)||(i.uniform1iv(this.addr,a),oi(n,a));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||qu,a[o])}function H1(i){switch(i){case 5126:return y1;case 35664:return S1;case 35665:return w1;case 35666:return T1;case 35674:return E1;case 35675:return A1;case 35676:return R1;case 5124:case 35670:return C1;case 35667:case 35671:return k1;case 35668:case 35672:return L1;case 35669:case 35673:return P1;case 5125:return z1;case 36294:return D1;case 36295:return I1;case 36296:return N1;case 35678:case 36198:case 36298:case 36306:case 35682:return U1;case 35679:case 36299:case 36307:return F1;case 35680:case 36300:case 36308:case 36293:return O1;case 36289:case 36303:case 36311:case 36292:return B1}}class G1{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=b1(e.type)}}class V1{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=H1(e.type)}}class W1{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let a=0,o=s.length;a!==o;++a){const r=s[a];r.setValue(t,e[r.id],n)}}}const Cr=/(\w+)(\])?(\[|\.)?/g;function _h(i,t){i.seq.push(t),i.map[t.id]=t}function q1(i,t,e){const n=i.name,s=n.length;for(Cr.lastIndex=0;;){const a=Cr.exec(n),o=Cr.lastIndex;let r=a[1];const l=a[2]==="]",c=a[3];if(l&&(r=r|0),c===void 0||c==="["&&o+2===s){_h(e,c===void 0?new G1(r,i,t):new V1(r,i,t));break}else{let f=e.map[r];f===void 0&&(f=new W1(r),_h(e,f)),e=f}}}class Ao{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){const r=t.getActiveUniform(e,o),l=t.getUniformLocation(e,r.name);q1(r,l,this)}const s=[],a=[];for(const o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):a.push(o);s.length>0&&(this.seq=s.concat(a))}setValue(t,e,n,s){const a=this.map[e];a!==void 0&&a.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let a=0,o=e.length;a!==o;++a){const r=e[a],l=n[r.id];l.needsUpdate!==!1&&r.setValue(t,l.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,a=t.length;s!==a;++s){const o=t[s];o.id in e&&n.push(o)}return n}}function Mh(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const X1=37297;let $1=0;function K1(i,t){const e=i.split(`
`),n=[],s=Math.max(t-6,0),a=Math.min(t+6,e.length);for(let o=s;o<a;o++){const r=o+1;n.push(`${r===t?">":" "} ${r}: ${e[o]}`)}return n.join(`
`)}const bh=new jt;function Y1(i){re._getMatrix(bh,re.workingColorSpace,i);const t=`mat3( ${bh.elements.map(e=>e.toFixed(4))} )`;switch(re.getTransfer(i)){case Io:return[t,"LinearTransferOETF"];case _e:return[t,"sRGBTransferOETF"];default:return $t("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function yh(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),a=(i.getShaderInfoLog(t)||"").trim();if(n&&a==="")return"";const o=/ERROR: 0:(\d+)/.exec(a);if(o){const r=parseInt(o[1]);return e.toUpperCase()+`

`+a+`

`+K1(i.getShaderSource(t),r)}else return a}function j1(i,t){const e=Y1(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const Z1={[lu]:"Linear",[cu]:"Reinhard",[hu]:"Cineon",[uu]:"ACESFilmic",[du]:"AgX",[pu]:"Neutral",[fu]:"Custom"};function J1(i,t){const e=Z1[t];return e===void 0?($t("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const oo=new W;function Q1(){re.getLuminanceCoefficients(oo);const i=oo.x.toFixed(4),t=oo.y.toFixed(4),e=oo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function tg(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(xa).join(`
`)}function eg(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function ig(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const a=i.getActiveAttrib(t,s),o=a.name;let r=1;a.type===i.FLOAT_MAT2&&(r=2),a.type===i.FLOAT_MAT3&&(r=3),a.type===i.FLOAT_MAT4&&(r=4),e[o]={type:a.type,location:i.getAttribLocation(t,o),locationSize:r}}return e}function xa(i){return i!==""}function Sh(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function wh(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const ng=/^[ \t]*#include +<([\w\d./]+)>/gm;function Rl(i){return i.replace(ng,sg)}function sg(i,t){const e=te[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Rl(e)}const ag=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Th(i){return i.replace(ag,og)}function og(i,t,e,n){let s="";for(let a=parseInt(t);a<parseInt(e);a++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return s}function Eh(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}const rg={[_o]:"SHADOWMAP_TYPE_PCF",[ga]:"SHADOWMAP_TYPE_VSM"};function lg(i){return rg[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const cg={[vs]:"ENVMAP_MODE_REFRACTION"};function hg(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":cg[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}const ug={[ru]:"ENVMAP_BLENDING_MULTIPLY",[Kf]:"ENVMAP_BLENDING_MIX",[Yf]:"ENVMAP_BLENDING_ADD"};function fg(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":ug[i.combine]||"ENVMAP_BLENDING_NONE"}function dg(i,t,e,n){const s=i.getContext(),a=e.defines;let o=e.vertexShader,r=e.fragmentShader;const l=lg(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=hg(e),f=fg(e),u=tg(e),p=eg(a),g=s.createProgram();let v,m,d=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(v=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(xa).join(`
`),v.length>0&&(v+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(xa).join(`
`),m.length>0&&(m+=`
`)):(v=[Eh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(xa).join(`
`),m=[Eh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==_n?"#define TONE_MAPPING":"",e.toneMapping!==_n?te.tonemapping_pars_fragment:"",e.toneMapping!==_n?J1("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",te.colorspace_pars_fragment,j1("linearToOutputTexel",e.outputColorSpace),Q1(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(xa).join(`
`)),o=Rl(o),o=Sh(o,e),o=wh(o,e),r=Rl(r),r=Sh(r,e),r=wh(r,e),o=Th(o),r=Th(r),e.isRawShaderMaterial!==!0&&(d=`#version 300 es
`,v=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,m=["#define varying in",e.glslVersion===an?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===an?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const _=d+v+o,M=d+m+r,S=Mh(s,s.VERTEX_SHADER,_),A=Mh(s,s.FRAGMENT_SHADER,M);s.attachShader(g,S),s.attachShader(g,A),e.index0AttributeName!==void 0?s.bindAttribLocation(g,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function y(L){if(i.debug.checkShaderErrors){const P=s.getProgramInfoLog(g)||"",I=s.getShaderInfoLog(S)||"",C=s.getShaderInfoLog(A)||"",k=P.trim(),N=I.trim(),X=C.trim();let O=!0,$=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(O=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,S,A);else{const U=yh(s,S,"vertex"),Q=yh(s,A,"fragment");me("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+k+`
`+U+`
`+Q)}else k!==""?$t("WebGLProgram: Program Info Log:",k):(N===""||X==="")&&($=!1);$&&(L.diagnostics={runnable:O,programLog:k,vertexShader:{log:N,prefix:v},fragmentShader:{log:X,prefix:m}})}s.deleteShader(S),s.deleteShader(A),x=new Ao(s,g),b=ig(s,g)}let x;this.getUniforms=function(){return x===void 0&&y(this),x};let b;this.getAttributes=function(){return b===void 0&&y(this),b};let R=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=s.getProgramParameter(g,X1)),R},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=$1++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=S,this.fragmentShader=A,this}let pg=0;class mg{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){const s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new gg(t),e.set(t,n)),n}}class gg{constructor(t){this.id=pg++,this.code=t,this.usedTimes=0}}function xg(i){return i===_s||i===zo||i===Do}function vg(i,t,e,n,s,a){const o=new Tu,r=new mg,l=new Set,c=[],h=new Map,f=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(x){return l.add(x),x===0?"uv":`uv${x}`}function g(x,b,R,L,P,I){const C=L.fog,k=P.geometry,N=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?L.environment:null,X=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,O=t.get(x.envMap||N,X),$=u[x.type];let U=n.precision;x.precision!==null&&(U=n.getMaxPrecision(x.precision),U!==x.precision&&$t("WebGLProgram.getParameters:",x.precision,"not supported, using",U,"instead."));const Q=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,_t=Q!==void 0?Q.length:0;let ot=0;k.morphAttributes.position!==void 0&&(ot=1),k.morphAttributes.normal!==void 0&&(ot=2),k.morphAttributes.color!==void 0&&(ot=3);let at,z,nt,rt;if($){const Ct=gn[$];at=Ct.vertexShader,z=Ct.fragmentShader}else{at=x.vertexShader,z=x.fragmentShader;const Ct=r.getVertexShaderStage(x),Qt=r.getFragmentShaderStage(x);r.update(x,Ct,Qt),nt=Ct.id,rt=Qt.id}const Mt=i.getRenderTarget(),dt=i.state.buffers.depth.getReversed(),yt=P.isInstancedMesh===!0,Wt=P.isBatchedMesh===!0,At=!!x.map,Yt=!!x.matcap,qt=!!O,gt=qt&&O.isPMREMTexture===!0,Ee=!!x.aoMap,Gt=!!x.lightMap,Qe=!!x.bumpMap&&x.wireframe===!1,ge=!!x.normalMap,xi=!!x.displacementMap,Fe=!!x.emissiveMap,ti=!!x.metalnessMap,Ae=!!x.roughnessMap,We=x.anisotropy>0,V=x.clearcoat>0,Ie=x.diffuseRoughness>0,ke=x.dispersion>0,B=x.retroreflectivity>0,F=x.iridescence>0,lt=x.sheen>0,Z=x.transmission>0,ft=We&&!!x.anisotropyMap,E=V&&!!x.clearcoatMap,w=V&&!!x.clearcoatNormalMap,G=V&&!!x.clearcoatRoughnessMap,st=Ie&&!!x.diffuseRoughnessMap,K=F&&!!x.iridescenceMap,ct=F&&!!x.iridescenceThicknessMap,ht=lt&&!!x.sheenColorMap,tt=lt&&!!x.sheenRoughnessMap,J=!!x.specularMap,vt=!!x.specularColorMap,Et=!!x.specularIntensityMap,D=Z&&!!x.transmissionMap,et=Z&&!!x.thicknessMap,ut=!!x.gradientMap,xt=!!x.alphaMap,bt=x.alphaTest>0,Rt=!!x.alphaHash,Vt=!!x.extensions;let mt=_n;x.toneMapped&&(Mt===null||Mt.isXRRenderTarget===!0)&&(mt=i.toneMapping);const Jt=gt?O.isCompressedCubeTexture?O.image[0].mipmaps:O.mipmaps:null,Ut={shaderID:$,shaderType:x.type,shaderName:x.name,vertexShader:at,fragmentShader:z,defines:x.defines,customVertexShaderID:nt,customFragmentShaderID:rt,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:U,batching:Wt,batchingColor:Wt&&P._colorsTexture!==null,instancing:yt,instancingColor:yt&&P.instanceColor!==null,instancingMorph:yt&&P.morphTexture!==null,outputColorSpace:Mt===null?i.outputColorSpace:Mt.isXRRenderTarget===!0?Mt.texture.colorSpace:re.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:At,matcap:Yt,envMap:qt,envMapMode:qt&&O.mapping,envMapPMREM:gt,envMapMaxLod:gt?Jt.length-1:null,envMapSize:gt?Jt[0].width:null,aoMap:Ee,lightMap:Gt,bumpMap:Qe,normalMap:ge,displacementMap:xi,emissiveMap:Fe,normalMapObjectSpace:ge&&x.normalMapType===Qf,normalMapTangentSpace:ge&&x.normalMapType===Pc,packedNormalMap:ge&&x.normalMapType===Pc&&xg(x.normalMap.format),metalnessMap:ti,roughnessMap:Ae,anisotropy:We,anisotropyMap:ft,clearcoat:V,clearcoatMap:E,clearcoatNormalMap:w,clearcoatRoughnessMap:G,diffuseRoughness:Ie,diffuseRoughnessMap:st,dispersion:ke,retroreflection:B,iridescence:F,iridescenceMap:K,iridescenceThicknessMap:ct,sheen:lt,sheenColorMap:ht,sheenRoughnessMap:tt,specularMap:J,specularColorMap:vt,specularIntensityMap:Et,transmission:Z,transmissionMap:D,thicknessMap:et,gradientMap:ut,opaque:x.transparent===!1&&x.blending===wa&&x.alphaToCoverage===!1,alphaMap:xt,alphaTest:bt,alphaHash:Rt,combine:x.combine,mapUv:At&&p(x.map.channel),aoMapUv:Ee&&p(x.aoMap.channel),lightMapUv:Gt&&p(x.lightMap.channel),bumpMapUv:Qe&&p(x.bumpMap.channel),normalMapUv:ge&&p(x.normalMap.channel),displacementMapUv:xi&&p(x.displacementMap.channel),emissiveMapUv:Fe&&p(x.emissiveMap.channel),metalnessMapUv:ti&&p(x.metalnessMap.channel),roughnessMapUv:Ae&&p(x.roughnessMap.channel),anisotropyMapUv:ft&&p(x.anisotropyMap.channel),clearcoatMapUv:E&&p(x.clearcoatMap.channel),clearcoatNormalMapUv:w&&p(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:G&&p(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:st&&p(x.diffuseRoughnessMap.channel),iridescenceMapUv:K&&p(x.iridescenceMap.channel),iridescenceThicknessMapUv:ct&&p(x.iridescenceThicknessMap.channel),sheenColorMapUv:ht&&p(x.sheenColorMap.channel),sheenRoughnessMapUv:tt&&p(x.sheenRoughnessMap.channel),specularMapUv:J&&p(x.specularMap.channel),specularColorMapUv:vt&&p(x.specularColorMap.channel),specularIntensityMapUv:Et&&p(x.specularIntensityMap.channel),transmissionMapUv:D&&p(x.transmissionMap.channel),thicknessMapUv:et&&p(x.thicknessMap.channel),alphaMapUv:xt&&p(x.alphaMap.channel),vertexTangents:!!k.attributes.tangent&&(ge||We),vertexNormals:!!k.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,pointsUvs:P.isPoints===!0&&!!k.attributes.uv&&(At||xt),fog:!!C,useFog:x.fog===!0,fogExp2:!!C&&C.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||k.attributes.normal===void 0&&ge===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:dt,skinning:P.isSkinnedMesh===!0,hasPositionAttribute:k.attributes.position!==void 0,morphTargets:k.morphAttributes.position!==void 0,morphNormals:k.morphAttributes.normal!==void 0,morphColors:k.morphAttributes.color!==void 0,morphTargetsCount:_t,morphTextureStride:ot,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbeGrids:I.filter(Ct=>Ct.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&R.length>0,shadowMapType:i.shadowMap.type,toneMapping:mt,decodeVideoTexture:At&&x.map.isVideoTexture===!0&&re.getTransfer(x.map.colorSpace)===_e,decodeVideoTextureEmissive:Fe&&x.emissiveMap.isVideoTexture===!0&&re.getTransfer(x.emissiveMap.colorSpace)===_e,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===ki,flipSided:x.side===Di,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:Vt&&x.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Vt&&x.extensions.multiDraw===!0||Wt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Ut.vertexUv1s=l.has(1),Ut.vertexUv2s=l.has(2),Ut.vertexUv3s=l.has(3),l.clear(),Ut}function v(x){const b=[];if(x.shaderID?b.push(x.shaderID):(b.push(x.customVertexShaderID),b.push(x.customFragmentShaderID)),x.defines!==void 0)for(const R in x.defines)b.push(R),b.push(x.defines[R]);return x.isRawShaderMaterial===!1&&(m(b,x),d(b,x)),b.push(x.customProgramCacheKey),b.join()}function m(x,b){x.push(b.precision),x.push(b.outputColorSpace),x.push(b.envMapMode),x.push(b.envMapPMREM),x.push(b.envMapMaxLod),x.push(b.envMapSize),x.push(b.mapUv),x.push(b.alphaMapUv),x.push(b.lightMapUv),x.push(b.aoMapUv),x.push(b.bumpMapUv),x.push(b.normalMapUv),x.push(b.displacementMapUv),x.push(b.emissiveMapUv),x.push(b.metalnessMapUv),x.push(b.roughnessMapUv),x.push(b.anisotropyMapUv),x.push(b.clearcoatMapUv),x.push(b.clearcoatNormalMapUv),x.push(b.clearcoatRoughnessMapUv),x.push(b.diffuseRoughnessMapUv),x.push(b.iridescenceMapUv),x.push(b.iridescenceThicknessMapUv),x.push(b.sheenColorMapUv),x.push(b.sheenRoughnessMapUv),x.push(b.specularMapUv),x.push(b.specularColorMapUv),x.push(b.specularIntensityMapUv),x.push(b.transmissionMapUv),x.push(b.thicknessMapUv),x.push(b.combine),x.push(b.fogExp2),x.push(b.sizeAttenuation),x.push(b.morphTargetsCount),x.push(b.numSunLights),x.push(b.numDirLights),x.push(b.numPointLights),x.push(b.numSpotLights),x.push(b.numSpotLightMaps),x.push(b.numHemiLights),x.push(b.numRectAreaLights),x.push(b.numSunLightShadows),x.push(b.numDirLightShadows),x.push(b.numPointLightShadows),x.push(b.numSpotLightShadows),x.push(b.numSpotLightShadowsWithMaps),x.push(b.numLightProbeGrids),x.push(b.shadowMapType),x.push(b.toneMapping),x.push(b.numClippingPlanes),x.push(b.numClipIntersection),x.push(b.depthPacking)}function d(x,b){o.disableAll(),b.instancing&&o.enable(0),b.instancingColor&&o.enable(1),b.instancingMorph&&o.enable(2),b.matcap&&o.enable(3),b.envMap&&o.enable(4),b.normalMapObjectSpace&&o.enable(5),b.normalMapTangentSpace&&o.enable(6),b.clearcoat&&o.enable(7),b.iridescence&&o.enable(8),b.alphaTest&&o.enable(9),b.vertexColors&&o.enable(10),b.vertexAlphas&&o.enable(11),b.vertexUv1s&&o.enable(12),b.vertexUv2s&&o.enable(13),b.vertexUv3s&&o.enable(14),b.vertexTangents&&o.enable(15),b.anisotropy&&o.enable(16),b.alphaHash&&o.enable(17),b.batching&&o.enable(18),b.dispersion&&o.enable(19),b.retroreflection&&o.enable(24),b.diffuseRoughness&&o.enable(25),b.batchingColor&&o.enable(20),b.gradientMap&&o.enable(21),b.packedNormalMap&&o.enable(22),b.vertexNormals&&o.enable(23),x.push(o.mask),o.disableAll(),b.fog&&o.enable(0),b.useFog&&o.enable(1),b.flatShading&&o.enable(2),b.logarithmicDepthBuffer&&o.enable(3),b.reversedDepthBuffer&&o.enable(4),b.skinning&&o.enable(5),b.morphTargets&&o.enable(6),b.morphNormals&&o.enable(7),b.morphColors&&o.enable(8),b.premultipliedAlpha&&o.enable(9),b.shadowMapEnabled&&o.enable(10),b.doubleSided&&o.enable(11),b.flipSided&&o.enable(12),b.useDepthPacking&&o.enable(13),b.dithering&&o.enable(14),b.transmission&&o.enable(15),b.sheen&&o.enable(16),b.opaque&&o.enable(17),b.pointsUvs&&o.enable(18),b.decodeVideoTexture&&o.enable(19),b.decodeVideoTextureEmissive&&o.enable(20),b.alphaToCoverage&&o.enable(21),b.numLightProbeGrids>0&&o.enable(22),b.hasPositionAttribute&&o.enable(23),x.push(o.mask)}function _(x){const b=u[x.type];let R;if(b){const L=gn[b];R=Hd.clone(L.uniforms)}else R=x.uniforms;return R}function M(x,b){let R=h.get(b);return R!==void 0?++R.usedTimes:(R=new dg(i,b,x,s),c.push(R),h.set(b,R)),R}function S(x){if(--x.usedTimes===0){const b=c.indexOf(x);c[b]=c[c.length-1],c.pop(),h.delete(x.cacheKey),x.destroy()}}function A(x){r.remove(x)}function y(){r.dispose()}return{getParameters:g,getProgramCacheKey:v,getUniforms:_,acquireProgram:M,releaseProgram:S,releaseShaderCache:A,programs:c,dispose:y}}function _g(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let r=i.get(o);return r===void 0&&(r={},i.set(o,r)),r}function n(o){i.delete(o)}function s(o,r,l){i.get(o)[r]=l}function a(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:a}}function Mg(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Ah(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Rh(){const i=[];let t=0;const e=[],n=[],s=[];function a(){t=0,e.length=0,n.length=0,s.length=0}function o(u){let p=0;return u.isInstancedMesh&&(p+=2),u.isSkinnedMesh&&(p+=1),p}function r(u,p,g,v,m,d){let _=i[t];return _===void 0?(_={id:u.id,object:u,geometry:p,material:g,materialVariant:o(u),groupOrder:v,renderOrder:u.renderOrder,z:m,group:d},i[t]=_):(_.id=u.id,_.object=u,_.geometry=p,_.material=g,_.materialVariant=o(u),_.groupOrder=v,_.renderOrder=u.renderOrder,_.z=m,_.group=d),t++,_}function l(u,p,g,v,m,d,_){_.reversedDepth===!0&&(m=-m);const M=r(u,p,g,v,m,d);g.transmission>0?n.push(M):g.transparent===!0?s.push(M):e.push(M)}function c(u,p,g,v,m,d){const _=r(u,p,g,v,m,d);g.transmission>0?n.unshift(_):g.transparent===!0?s.unshift(_):e.unshift(_)}function h(u,p){e.length>1&&e.sort(u||Mg),n.length>1&&n.sort(p||Ah),s.length>1&&s.sort(p||Ah)}function f(){for(let u=t,p=i.length;u<p;u++){const g=i[u];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:e,transmissive:n,transparent:s,init:a,push:l,unshift:c,finish:f,sort:h}}function bg(){let i=new WeakMap;function t(n,s){const a=i.get(n);let o;return a===void 0?(o=new Rh,i.set(n,[o])):s>=a.length?(o=new Rh,a.push(o)):o=a[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function yg(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new W,color:new ue};break;case"SpotLight":e={position:new W,direction:new W,color:new ue,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new W,color:new ue,distance:0,decay:0};break;case"HemisphereLight":e={direction:new W,skyColor:new ue,groundColor:new ue};break;case"RectAreaLight":e={color:new ue,position:new W,halfWidth:new W,halfHeight:new W};break}return i[t.id]=e,e}}}function Sg(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ee};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ee};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ee,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let wg=0;function Tg(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Eg(i){const t=new yg,e=Sg(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new W,a=new Kt,o=new Kt;function r(c){let h=0,f=0,u=0,p=0,g=0,v=0,m=0,d=0,_=0,M=0,S=0,A=0,y=0,x=0,b=0,R=0;c.sort(Tg);for(let P=0,I=c.length;P<I;P++){const C=c[P],k=C.color,N=C.intensity,X=C.distance;let O=null;if(C.shadow&&C.shadow.map&&(C.shadow.map.texture.format===_s?O=C.shadow.map.texture:O=C.shadow.map.depthTexture||C.shadow.map.texture),C.isAmbientLight)h+=k.r*N,f+=k.g*N,u+=k.b*N;else if(C.isSunLight){const $=t.get(C);if($.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){const U=C.shadow,Q=e.get(C);Q.shadowIntensity=U.intensity,Q.shadowBias=U.bias,Q.shadowNormalBias=U.normalBias,Q.shadowRadius=U.radius,Q.shadowMapSize.copy(U.mapSize).multiply(U.getFrameExtents()),n.sunShadow[g]=Q,n.sunShadowMap[g]=O;const _t=U.getViewportCount();for(let ot=0;ot<_t;ot++)n.sunShadowMatrix[v+ot]=U.getMatrix(ot),n.sunShadowCascade[v+ot]=U._cascadeData[ot];v+=_t,g++}n.sun[p]=$,p++}else if(C.isDirectionalLight){const $=t.get(C);if($.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){const U=C.shadow,Q=e.get(C);Q.shadowIntensity=U.intensity,Q.shadowBias=U.bias,Q.shadowNormalBias=U.normalBias,Q.shadowRadius=U.radius,Q.shadowMapSize=U.mapSize,n.directionalShadow[m]=Q,n.directionalShadowMap[m]=O,n.directionalShadowMatrix[m]=C.shadow.matrix,A++}n.directional[m]=$,m++}else if(C.isSpotLight){const $=t.get(C);$.position.setFromMatrixPosition(C.matrixWorld),$.color.copy(k).multiplyScalar(N),$.distance=X,$.coneCos=Math.cos(C.angle),$.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),$.decay=C.decay,n.spot[_]=$;const U=C.shadow;if(C.map&&(n.spotLightMap[b]=C.map,b++,U.updateMatrices(C),C.castShadow&&R++),n.spotLightMatrix[_]=U.matrix,C.castShadow){const Q=e.get(C);Q.shadowIntensity=U.intensity,Q.shadowBias=U.bias,Q.shadowNormalBias=U.normalBias,Q.shadowRadius=U.radius,Q.shadowMapSize=U.mapSize,n.spotShadow[_]=Q,n.spotShadowMap[_]=O,x++}_++}else if(C.isRectAreaLight){const $=t.get(C);$.color.copy(k).multiplyScalar(N),$.halfWidth.set(C.width*.5,0,0),$.halfHeight.set(0,C.height*.5,0),n.rectArea[M]=$,M++}else if(C.isPointLight){const $=t.get(C);if($.color.copy(C.color).multiplyScalar(C.intensity),$.distance=C.distance,$.decay=C.decay,C.castShadow){const U=C.shadow,Q=e.get(C);Q.shadowIntensity=U.intensity,Q.shadowBias=U.bias,Q.shadowNormalBias=U.normalBias,Q.shadowRadius=U.radius,Q.shadowMapSize=U.mapSize,Q.shadowCameraNear=U.camera.near,Q.shadowCameraFar=U.camera.far,n.pointShadow[d]=Q,n.pointShadowMap[d]=O,n.pointShadowMatrix[d]=C.shadow.matrix,y++}n.point[d]=$,d++}else if(C.isHemisphereLight){const $=t.get(C);$.skyColor.copy(C.color).multiplyScalar(N),$.groundColor.copy(C.groundColor).multiplyScalar(N),n.hemi[S]=$,S++}}M>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=kt.LTC_FLOAT_1,n.rectAreaLTC2=kt.LTC_FLOAT_2):(n.rectAreaLTC1=kt.LTC_HALF_1,n.rectAreaLTC2=kt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=u;const L=n.hash;(L.sunLength!==p||L.directionalLength!==m||L.pointLength!==d||L.spotLength!==_||L.rectAreaLength!==M||L.hemiLength!==S||L.numSunShadows!==g||L.numDirectionalShadows!==A||L.numPointShadows!==y||L.numSpotShadows!==x||L.numSpotMaps!==b)&&(n.sun.length=p,n.directional.length=m,n.spot.length=_,n.rectArea.length=M,n.point.length=d,n.hemi.length=S,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=v,n.sunShadowCascade.length=v,n.directionalShadow.length=A,n.directionalShadowMap.length=A,n.directionalShadowMatrix.length=A,n.pointShadow.length=y,n.pointShadowMap.length=y,n.pointShadowMatrix.length=y,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+b-R,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=R,L.sunLength=p,L.directionalLength=m,L.pointLength=d,L.spotLength=_,L.rectAreaLength=M,L.hemiLength=S,L.numSunShadows=g,L.numDirectionalShadows=A,L.numPointShadows=y,L.numSpotShadows=x,L.numSpotMaps=b,n.version=wg++)}function l(c,h){let f=0,u=0,p=0,g=0,v=0,m=0;const d=h.matrixWorldInverse;for(let _=0,M=c.length;_<M;_++){const S=c[_];if(S.isSunLight){const A=n.sun[f];A.direction.setFromMatrixPosition(S.matrixWorld),A.direction.transformDirection(d),f++}else if(S.isDirectionalLight){const A=n.directional[u];A.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(d),u++}else if(S.isSpotLight){const A=n.spot[g];A.position.setFromMatrixPosition(S.matrixWorld),A.position.applyMatrix4(d),A.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(d),g++}else if(S.isRectAreaLight){const A=n.rectArea[v];A.position.setFromMatrixPosition(S.matrixWorld),A.position.applyMatrix4(d),o.identity(),a.copy(S.matrixWorld),a.premultiply(d),o.extractRotation(a),A.halfWidth.set(S.width*.5,0,0),A.halfHeight.set(0,S.height*.5,0),A.halfWidth.applyMatrix4(o),A.halfHeight.applyMatrix4(o),v++}else if(S.isPointLight){const A=n.point[p];A.position.setFromMatrixPosition(S.matrixWorld),A.position.applyMatrix4(d),p++}else if(S.isHemisphereLight){const A=n.hemi[m];A.direction.setFromMatrixPosition(S.matrixWorld),A.direction.transformDirection(d),m++}}}return{setup:r,setupView:l,state:n}}function Ch(i){const t=new Eg(i),e=[],n=[],s=[];function a(f){h.camera=f,e.length=0,n.length=0,s.length=0}function o(f){f.isLightProbeGrid?s.push(f):e.push(f)}function r(f){n.push(f)}function l(){t.setup(e),s.sort((f,u)=>f.priority-u.priority||f.id-u.id)}function c(f){t.setupView(e,f)}const h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:r}}function Ag(i){let t=new WeakMap;function e(s,a=0){const o=t.get(s);let r;return o===void 0?(r=new Ch(i),t.set(s,[r])):a>=o.length?(r=new Ch(i),o.push(r)):r=o[a],r}function n(){t=new WeakMap}return{get:e,dispose:n}}const Rg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Cg=`uniform sampler2D shadow_pass;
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
}`,kg=[new W(1,0,0),new W(-1,0,0),new W(0,1,0),new W(0,-1,0),new W(0,0,1),new W(0,0,-1)],Lg=[new W(0,-1,0),new W(0,-1,0),new W(0,0,1),new W(0,0,-1),new W(0,-1,0),new W(0,-1,0)],kh=new Kt,ha=new W,kr=new W;function Pg(i,t,e){let n=new Fo;const s=new ee,a=new ee,o=new le,r=new qd,l=new Xd,c={},h=e.maxTextureSize,f={[xs]:Di,[Di]:xs,[ki]:ki},u=new wi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ee},radius:{value:4}},vertexShader:Rg,fragmentShader:Cg}),p=u.clone();p.defines.HORIZONTAL_PASS=1;const g=new Ii;g.setAttribute("position",new Ue(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new fe(g,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=_o;let d=this.type;this.render=function(y,x,b){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||y.length===0)return;this.type===Pf&&($t("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=_o);const R=i.getRenderTarget(),L=i.getActiveCubeFace(),P=i.getActiveMipmapLevel(),I=i.state;I.setBlending(gs),I.buffers.depth.getReversed()===!0?I.buffers.color.setClear(0,0,0,0):I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);const C=d!==this.type;C&&x.traverse(function(k){k.material&&(Array.isArray(k.material)?k.material.forEach(N=>N.needsUpdate=!0):k.material.needsUpdate=!0)});for(let k=0,N=y.length;k<N;k++){const X=y[k],O=X.shadow;if(O===void 0){$t("WebGLShadowMap:",X,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;s.copy(O.mapSize);const $=O.getFrameExtents();s.multiply($),a.copy(O.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(a.x=Math.floor(h/$.x),s.x=a.x*$.x,O.mapSize.x=a.x),s.y>h&&(a.y=Math.floor(h/$.y),s.y=a.y*$.y,O.mapSize.y=a.y));const U=i.state.buffers.depth.getReversed();if(O.camera._reversedDepth=U,O.map===null||C===!0){if(O.map!==null&&(O.map.depthTexture!==null&&(O.map.depthTexture.dispose(),O.map.depthTexture=null),O.map.dispose()),this.type===ga){if(X.isPointLight){$t("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}O.map=new zi(s.x,s.y,{format:_s,type:qi,minFilter:Je,magFilter:Je,generateMipmaps:!1}),O.map.texture.name=X.name+".shadowMap",O.map.depthTexture=new bs(s.x,s.y,Li),O.map.depthTexture.name=X.name+".shadowMapDepth",O.map.depthTexture.format=On,O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=De,O.map.depthTexture.magFilter=De}else X.isPointLight?(O.map=new nc(s.x),O.map.depthTexture=new zu(s.x,rn)):(O.map=new zi(s.x,s.y),O.map.depthTexture=new bs(s.x,s.y,rn)),O.map.depthTexture.name=X.name+".shadowMap",O.map.depthTexture.format=On,this.type===_o?(O.map.depthTexture.compareFunction=U?yu:Yl,O.map.depthTexture.minFilter=Je,O.map.depthTexture.magFilter=Je):(O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=De,O.map.depthTexture.magFilter=De);O.camera.updateProjectionMatrix()}O.map.isWebGLCubeRenderTarget!==!0&&(O.map.width!==s.x||O.map.height!==s.y)&&O.map.setSize(s.x,s.y);const Q=O.map.isWebGLCubeRenderTarget?6:O.getViewportCount();X.isPointLight!==!0&&O.updateMatrices(X,b);const _t=(O.camera.layers.mask&4294967294)!==0?O.camera.layers:b.layers;for(let ot=0;ot<Q;ot++){const at=O.getCamera(ot);if(X.isPointLight){const z=O.camera,nt=O.matrix,rt=X.distance||z.far;rt!==z.far&&(z.far=rt,z.updateProjectionMatrix()),ha.setFromMatrixPosition(X.matrixWorld),z.position.copy(ha),kr.copy(z.position),kr.add(kg[ot]),z.up.copy(Lg[ot]),z.lookAt(kr),z.updateMatrixWorld(),nt.makeTranslation(-ha.x,-ha.y,-ha.z),kh.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),O._frustum.setFromProjectionMatrix(kh,z.coordinateSystem,z.reversedDepth)}if(O.map.isWebGLCubeRenderTarget)i.setRenderTarget(O.map,ot),i.clear();else{ot===0&&(i.setRenderTarget(O.map),i.clear());const z=O.getViewport(ot);o.set(a.x*z.x,a.y*z.y,a.x*z.z,a.y*z.w),I.viewport(o)}n=O.getFrustum(ot),S(x,b,at,X,_t,this.type)}O.isPointLightShadow!==!0&&this.type===ga&&_(O,b),O.needsUpdate=!1}d=this.type,m.needsUpdate=!1,i.setRenderTarget(R,L,P)};function _(y,x){const b=t.update(v);u.defines.VSM_SAMPLES!==y.blurSamples&&(u.defines.VSM_SAMPLES=y.blurSamples,p.defines.VSM_SAMPLES=y.blurSamples,u.needsUpdate=!0,p.needsUpdate=!0),y.mapPass===null?y.mapPass=new zi(s.x,s.y,{format:_s,type:qi}):(y.mapPass.width!==y.map.width||y.mapPass.height!==y.map.height)&&y.mapPass.setSize(y.map.width,y.map.height),u.uniforms.shadow_pass.value=y.map.depthTexture,u.uniforms.resolution.value.set(y.map.width,y.map.height),u.uniforms.radius.value=y.radius,i.setRenderTarget(y.mapPass),i.clear(),i.renderBufferDirect(x,null,b,u,v,null),p.uniforms.shadow_pass.value=y.mapPass.texture,p.uniforms.resolution.value.set(y.map.width,y.map.height),p.uniforms.radius.value=y.radius,i.setRenderTarget(y.map),i.clear(),i.renderBufferDirect(x,null,b,p,v,null)}function M(y,x,b,R){let L=null;const P=b.isPointLight===!0?y.customDistanceMaterial:y.customDepthMaterial;if(P!==void 0)L=P;else if(L=b.isPointLight===!0?l:r,i.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){const I=L.uuid,C=x.uuid;let k=c[I];k===void 0&&(k={},c[I]=k);let N=k[C];N===void 0&&(N=L.clone(),k[C]=N,x.addEventListener("dispose",A)),L=N}if(L.visible=x.visible,L.wireframe=x.wireframe,R===ga?L.side=x.shadowSide!==null?x.shadowSide:x.side:L.side=x.shadowSide!==null?x.shadowSide:f[x.side],L.alphaMap=x.alphaMap,L.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,L.map=x.map,L.clipShadows=x.clipShadows,L.clippingPlanes=x.clippingPlanes,L.clipIntersection=x.clipIntersection,L.displacementMap=x.displacementMap,L.displacementScale=x.displacementScale,L.displacementBias=x.displacementBias,L.wireframeLinewidth=x.wireframeLinewidth,L.linewidth=x.linewidth,b.isPointLight===!0&&L.isMeshDistanceMaterial===!0){const I=i.properties.get(L);I.light=b}return L}function S(y,x,b,R,L,P){if(y.visible===!1)return;if(y.layers.test(L)&&(y.isMesh||y.isLine||y.isPoints)&&(y.castShadow||y.receiveShadow&&P===ga)&&(!y.frustumCulled||y.intersectsFrustum(n))){y.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,y.matrixWorld);const k=t.update(y),N=y.material;if(Array.isArray(N)){const X=k.groups;for(let O=0,$=X.length;O<$;O++){const U=X[O],Q=N[U.materialIndex];if(Q&&Q.visible){const _t=M(y,Q,R,P);y.onBeforeShadow(i,y,x,b,k,_t,U),i.renderBufferDirect(b,null,k,_t,y,U),y.onAfterShadow(i,y,x,b,k,_t,U)}}}else if(N.visible){const X=M(y,N,R,P);y.onBeforeShadow(i,y,x,b,k,X,null),i.renderBufferDirect(b,null,k,X,y,null),y.onAfterShadow(i,y,x,b,k,X,null)}}const C=y.children;for(let k=0,N=C.length;k<N;k++)S(C[k],x,b,R,L,P)}function A(y){y.target.removeEventListener("dispose",A);for(const b in c){const R=c[b],L=y.target.uuid;L in R&&(R[L].dispose(),delete R[L])}}}function zg(i,t){function e(){let D=!1;const et=new le;let ut=null;const xt=new le(0,0,0,0);return{setMask:function(bt){ut!==bt&&!D&&(i.colorMask(bt,bt,bt,bt),ut=bt)},setLocked:function(bt){D=bt},setClear:function(bt,Rt,Vt,mt,Jt){Jt===!0&&(bt*=mt,Rt*=mt,Vt*=mt),et.set(bt,Rt,Vt,mt),xt.equals(et)===!1&&(i.clearColor(bt,Rt,Vt,mt),xt.copy(et))},reset:function(){D=!1,ut=null,xt.set(-1,0,0,0)}}}function n(){let D=!1,et=!1,ut=null,xt=null,bt=null;return{setReversed:function(Rt){if(et!==Rt){const Vt=t.get("EXT_clip_control");Rt?Vt.clipControlEXT(Vt.LOWER_LEFT_EXT,Vt.ZERO_TO_ONE_EXT):Vt.clipControlEXT(Vt.LOWER_LEFT_EXT,Vt.NEGATIVE_ONE_TO_ONE_EXT),et=Rt;const mt=bt;bt=null,this.setClear(mt)}},getReversed:function(){return et},setTest:function(Rt){Rt?dt(i.DEPTH_TEST):yt(i.DEPTH_TEST)},setMask:function(Rt){ut!==Rt&&!D&&(i.depthMask(Rt),ut=Rt)},setFunc:function(Rt){if(et&&(Rt=hd[Rt]),xt!==Rt){switch(Rt){case Gr:i.depthFunc(i.NEVER);break;case Vr:i.depthFunc(i.ALWAYS);break;case Wr:i.depthFunc(i.LESS);break;case Ra:i.depthFunc(i.LEQUAL);break;case qr:i.depthFunc(i.EQUAL);break;case Xr:i.depthFunc(i.GEQUAL);break;case $r:i.depthFunc(i.GREATER);break;case Kr:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}xt=Rt}},setLocked:function(Rt){D=Rt},setClear:function(Rt){bt!==Rt&&(bt=Rt,et&&(Rt=1-Rt),i.clearDepth(Rt))},reset:function(){D=!1,ut=null,xt=null,bt=null,et=!1}}}function s(){let D=!1,et=null,ut=null,xt=null,bt=null,Rt=null,Vt=null,mt=null,Jt=null;return{setTest:function(Ut){D||(Ut?dt(i.STENCIL_TEST):yt(i.STENCIL_TEST))},setMask:function(Ut){et!==Ut&&!D&&(i.stencilMask(Ut),et=Ut)},setFunc:function(Ut,Ct,Qt){(ut!==Ut||xt!==Ct||bt!==Qt)&&(i.stencilFunc(Ut,Ct,Qt),ut=Ut,xt=Ct,bt=Qt)},setOp:function(Ut,Ct,Qt){(Rt!==Ut||Vt!==Ct||mt!==Qt)&&(i.stencilOp(Ut,Ct,Qt),Rt=Ut,Vt=Ct,mt=Qt)},setLocked:function(Ut){D=Ut},setClear:function(Ut){Jt!==Ut&&(i.clearStencil(Ut),Jt=Ut)},reset:function(){D=!1,et=null,ut=null,xt=null,bt=null,Rt=null,Vt=null,mt=null,Jt=null}}}const a=new e,o=new n,r=new s;let l={};const c=new WeakMap;let h={},f={},u={},p=new WeakMap,g=[],v=null,m=!1,d=null,_=null,M=null,S=null,A=null,y=null,x=null,b=new ue(0,0,0),R=0,L=!1,P=null,I=null,C=null,k=null,N=null;const X=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let O=!1,$=0;const U=i.getParameter(i.VERSION);U.indexOf("WebGL")!==-1?($=parseFloat(/^WebGL (\d)/.exec(U)[1]),O=$>=1):U.indexOf("OpenGL ES")!==-1&&($=parseFloat(/^OpenGL ES (\d)/.exec(U)[1]),O=$>=2);let Q=null,_t={};const ot=i.getParameter(i.SCISSOR_BOX),at=i.getParameter(i.VIEWPORT),z=new le().fromArray(ot),nt=new le().fromArray(at);function rt(D,et,ut,xt){const bt=new Uint8Array(4),Rt=i.createTexture();i.bindTexture(D,Rt),i.texParameteri(D,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(D,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Vt=0;Vt<ut;Vt++)D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY?i.texImage3D(et,0,i.RGBA,1,1,xt,0,i.RGBA,i.UNSIGNED_BYTE,bt):i.texImage2D(et+Vt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,bt);return Rt}const Mt={};Mt[i.TEXTURE_2D]=rt(i.TEXTURE_2D,i.TEXTURE_2D,1),Mt[i.TEXTURE_CUBE_MAP]=rt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Mt[i.TEXTURE_2D_ARRAY]=rt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Mt[i.TEXTURE_3D]=rt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),a.setClear(0,0,0,1),o.setClear(1),r.setClear(0),dt(i.DEPTH_TEST),o.setFunc(Ra),ge(!1),xi(Ec),dt(i.CULL_FACE),Gt(gs);function dt(D){h[D]!==!0&&(i.enable(D),h[D]=!0)}function yt(D){h[D]!==!1&&(i.disable(D),h[D]=!1)}function Wt(D,et){return D===i.FRAMEBUFFER?u[i.DRAW_FRAMEBUFFER]===et&&u[i.READ_FRAMEBUFFER]===et?!1:(i.bindFramebuffer(i.FRAMEBUFFER,et),u[i.DRAW_FRAMEBUFFER]=et,u[i.READ_FRAMEBUFFER]=et,!0):u[D]===et?!1:(i.bindFramebuffer(D,et),u[D]=et,!0)}function At(D){return D===i.FRAMEBUFFER&&(D=i.DRAW_FRAMEBUFFER),u[D]||null}function Yt(D,et){let ut=g,xt=!1;if(D){ut=p.get(et),ut===void 0&&(ut=[],p.set(et,ut));const bt=D.textures;if(ut.length!==bt.length||ut[0]!==i.COLOR_ATTACHMENT0){for(let Rt=0,Vt=bt.length;Rt<Vt;Rt++)ut[Rt]=i.COLOR_ATTACHMENT0+Rt;ut.length=bt.length,xt=!0}}else ut[0]!==i.BACK&&(ut[0]=i.BACK,xt=!0);xt&&i.drawBuffers(ut)}function qt(D){return v!==D?(i.useProgram(D),v=D,!0):!1}const gt={[Vs]:i.FUNC_ADD,[zf]:i.FUNC_SUBTRACT,[Df]:i.FUNC_REVERSE_SUBTRACT};gt[If]=i.MIN,gt[Nf]=i.MAX;const Ee={[au]:i.ZERO,[ou]:i.ONE,[Uf]:i.SRC_COLOR,[Hl]:i.SRC_ALPHA,[Vf]:i.SRC_ALPHA_SATURATE,[Hf]:i.DST_COLOR,[Of]:i.DST_ALPHA,[Ff]:i.ONE_MINUS_SRC_COLOR,[Gl]:i.ONE_MINUS_SRC_ALPHA,[Gf]:i.ONE_MINUS_DST_COLOR,[Bf]:i.ONE_MINUS_DST_ALPHA,[Wf]:i.CONSTANT_COLOR,[qf]:i.ONE_MINUS_CONSTANT_COLOR,[Xf]:i.CONSTANT_ALPHA,[$f]:i.ONE_MINUS_CONSTANT_ALPHA};function Gt(D,et,ut,xt,bt,Rt,Vt,mt,Jt,Ut){if(D===gs){m===!0&&(yt(i.BLEND),m=!1);return}if(m===!1&&(dt(i.BLEND),m=!0),D!==su){if(D!==d||Ut!==L){if((_!==Vs||A!==Vs)&&(i.blendEquation(i.FUNC_ADD),_=Vs,A=Vs),Ut)switch(D){case wa:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ac:i.blendFunc(i.ONE,i.ONE);break;case Rc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Cc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:me("WebGLState: Invalid blending: ",D);break}else switch(D){case wa:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ac:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Rc:me("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Cc:me("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:me("WebGLState: Invalid blending: ",D);break}M=null,S=null,y=null,x=null,b.set(0,0,0),R=0,d=D,L=Ut}return}bt=bt||et,Rt=Rt||ut,Vt=Vt||xt,(et!==_||bt!==A)&&(i.blendEquationSeparate(gt[et],gt[bt]),_=et,A=bt),(ut!==M||xt!==S||Rt!==y||Vt!==x)&&(i.blendFuncSeparate(Ee[ut],Ee[xt],Ee[Rt],Ee[Vt]),M=ut,S=xt,y=Rt,x=Vt),(mt.equals(b)===!1||Jt!==R)&&(i.blendColor(mt.r,mt.g,mt.b,Jt),b.copy(mt),R=Jt),d=D,L=!1}function Qe(D,et){D.side===ki?yt(i.CULL_FACE):dt(i.CULL_FACE);let ut=D.side===Di;et&&(ut=!ut),ge(ut),D.blending===wa&&D.transparent===!1?Gt(gs):Gt(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),o.setFunc(D.depthFunc),o.setTest(D.depthTest),o.setMask(D.depthWrite),a.setMask(D.colorWrite);const xt=D.stencilWrite;r.setTest(xt),xt&&(r.setMask(D.stencilWriteMask),r.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),r.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),ti(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?dt(i.SAMPLE_ALPHA_TO_COVERAGE):yt(i.SAMPLE_ALPHA_TO_COVERAGE)}function ge(D){P!==D&&(D?i.frontFace(i.CW):i.frontFace(i.CCW),P=D)}function xi(D){D!==kf?(dt(i.CULL_FACE),D!==I&&(D===Ec?i.cullFace(i.BACK):D===Lf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):yt(i.CULL_FACE),I=D}function Fe(D){D!==C&&(O&&i.lineWidth(D),C=D)}function ti(D,et,ut){D?(dt(i.POLYGON_OFFSET_FILL),(k!==et||N!==ut)&&(k=et,N=ut,o.getReversed()&&(et=-et,ut=-ut),i.polygonOffset(et,ut))):yt(i.POLYGON_OFFSET_FILL)}function Ae(D){D?dt(i.SCISSOR_TEST):yt(i.SCISSOR_TEST)}function We(D){D===void 0&&(D=i.TEXTURE0+X-1),Q!==D&&(i.activeTexture(D),Q=D)}function V(D,et,ut){ut===void 0&&(Q===null?ut=i.TEXTURE0+X-1:ut=Q);let xt=_t[ut];xt===void 0&&(xt={type:void 0,texture:void 0},_t[ut]=xt),(xt.type!==D||xt.texture!==et)&&(Q!==ut&&(i.activeTexture(ut),Q=ut),i.bindTexture(D,et||Mt[D]),xt.type=D,xt.texture=et)}function Ie(){const D=_t[Q];D!==void 0&&D.type!==void 0&&(i.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function ke(){try{i.compressedTexImage2D(...arguments)}catch(D){me("WebGLState:",D)}}function B(){try{i.compressedTexImage3D(...arguments)}catch(D){me("WebGLState:",D)}}function F(){try{i.texSubImage2D(...arguments)}catch(D){me("WebGLState:",D)}}function lt(){try{i.texSubImage3D(...arguments)}catch(D){me("WebGLState:",D)}}function Z(){try{i.compressedTexSubImage2D(...arguments)}catch(D){me("WebGLState:",D)}}function ft(){try{i.compressedTexSubImage3D(...arguments)}catch(D){me("WebGLState:",D)}}function E(){try{i.texStorage2D(...arguments)}catch(D){me("WebGLState:",D)}}function w(){try{i.texStorage3D(...arguments)}catch(D){me("WebGLState:",D)}}function G(){try{i.texImage2D(...arguments)}catch(D){me("WebGLState:",D)}}function st(){try{i.texImage3D(...arguments)}catch(D){me("WebGLState:",D)}}function K(D){return f[D]!==void 0?f[D]:i.getParameter(D)}function ct(D,et){f[D]!==et&&(i.pixelStorei(D,et),f[D]=et)}function ht(D){z.equals(D)===!1&&(i.scissor(D.x,D.y,D.z,D.w),z.copy(D))}function tt(D){nt.equals(D)===!1&&(i.viewport(D.x,D.y,D.z,D.w),nt.copy(D))}function J(D,et){let ut=c.get(et);ut===void 0&&(ut=new WeakMap,c.set(et,ut));let xt=ut.get(D);xt===void 0&&(xt=i.getUniformBlockIndex(et,D.name),i.uniformBlockBinding(et,xt,xt),ut.set(D,xt))}function vt(D,et,ut){const bt=c.get(et).get(D);l[bt]!==ut&&(i.bindBufferBase(i.UNIFORM_BUFFER,bt,ut),l[bt]=ut)}function Et(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},f={},Q=null,_t={},u={},l={},p=new WeakMap,g=[],v=null,m=!1,d=null,_=null,M=null,S=null,A=null,y=null,x=null,b=new ue(0,0,0),R=0,L=!1,P=null,I=null,C=null,k=null,N=null,z.set(0,0,i.canvas.width,i.canvas.height),nt.set(0,0,i.canvas.width,i.canvas.height),a.reset(),o.reset(),r.reset()}return{buffers:{color:a,depth:o,stencil:r},enable:dt,disable:yt,bindFramebuffer:Wt,getBoundFramebuffer:At,drawBuffers:Yt,useProgram:qt,setBlending:Gt,setMaterial:Qe,setFlipSided:ge,setCullFace:xi,setLineWidth:Fe,setPolygonOffset:ti,setScissorTest:Ae,activeTexture:We,bindTexture:V,unbindTexture:Ie,compressedTexImage2D:ke,compressedTexImage3D:B,texImage2D:G,texImage3D:st,pixelStorei:ct,getParameter:K,updateUBOMapping:J,uniformBlockBinding:vt,texStorage2D:E,texStorage3D:w,texSubImage2D:F,texSubImage3D:lt,compressedTexSubImage2D:Z,compressedTexSubImage3D:ft,scissor:ht,viewport:tt,reset:Et}}function Dg(i,t,e,n,s,a,o){const r=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ee,h=new WeakMap,f=new Set;let u;const p=new WeakMap,g=new Set,v=new FinalizationRegistry(E=>g.delete(E));let m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function d(E,w){return m?new OffscreenCanvas(E,w):Uo("canvas")}function _(E,w,G){let st=1;const K=ft(E);if((K.width>G||K.height>G)&&(st=G/Math.max(K.width,K.height)),st<1)if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap||typeof VideoFrame<"u"&&E instanceof VideoFrame){const ct=Math.floor(st*K.width),ht=Math.floor(st*K.height);u===void 0&&(u=d(ct,ht));const tt=w?d(ct,ht):u;return tt.width=ct,tt.height=ht,tt.getContext("2d").drawImage(E,0,0,ct,ht),$t("WebGLRenderer: Texture has been resized from ("+K.width+"x"+K.height+") to ("+ct+"x"+ht+")."),tt}else return"data"in E&&$t("WebGLRenderer: Image in DataTexture is too big ("+K.width+"x"+K.height+")."),E;return E}function M(E){return E.type===Li&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:E.generateMipmaps}function S(E){i.generateMipmap(E)}function A(E){return E.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:E.isWebGL3DRenderTarget?i.TEXTURE_3D:E.isWebGLArrayRenderTarget||E.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function y(E,w,G,st,K,ct=!1){if(E!==null){if(i[E]!==void 0)return i[E];$t("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let ht;st&&(ht=t.get("EXT_texture_norm16"),ht||$t("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let tt=w;if(w===i.RED&&(G===i.FLOAT&&(tt=i.R32F),G===i.HALF_FLOAT&&(tt=i.R16F),G===i.UNSIGNED_BYTE&&(tt=i.R8),G===i.UNSIGNED_SHORT&&ht&&(tt=ht.R16_EXT),G===i.SHORT&&ht&&(tt=ht.R16_SNORM_EXT)),w===i.RED_INTEGER&&(G===i.UNSIGNED_BYTE&&(tt=i.R8UI),G===i.UNSIGNED_SHORT&&(tt=i.R16UI),G===i.UNSIGNED_INT&&(tt=i.R32UI),G===i.BYTE&&(tt=i.R8I),G===i.SHORT&&(tt=i.R16I),G===i.INT&&(tt=i.R32I)),w===i.RG&&(G===i.FLOAT&&(tt=i.RG32F),G===i.HALF_FLOAT&&(tt=i.RG16F),G===i.UNSIGNED_BYTE&&(tt=i.RG8),G===i.UNSIGNED_SHORT&&ht&&(tt=ht.RG16_EXT),G===i.SHORT&&ht&&(tt=ht.RG16_SNORM_EXT)),w===i.RG_INTEGER&&(G===i.UNSIGNED_BYTE&&(tt=i.RG8UI),G===i.UNSIGNED_SHORT&&(tt=i.RG16UI),G===i.UNSIGNED_INT&&(tt=i.RG32UI),G===i.BYTE&&(tt=i.RG8I),G===i.SHORT&&(tt=i.RG16I),G===i.INT&&(tt=i.RG32I)),w===i.RGB_INTEGER&&(G===i.UNSIGNED_BYTE&&(tt=i.RGB8UI),G===i.UNSIGNED_SHORT&&(tt=i.RGB16UI),G===i.UNSIGNED_INT&&(tt=i.RGB32UI),G===i.BYTE&&(tt=i.RGB8I),G===i.SHORT&&(tt=i.RGB16I),G===i.INT&&(tt=i.RGB32I)),w===i.RGBA_INTEGER&&(G===i.UNSIGNED_BYTE&&(tt=i.RGBA8UI),G===i.UNSIGNED_SHORT&&(tt=i.RGBA16UI),G===i.UNSIGNED_INT&&(tt=i.RGBA32UI),G===i.BYTE&&(tt=i.RGBA8I),G===i.SHORT&&(tt=i.RGBA16I),G===i.INT&&(tt=i.RGBA32I)),w===i.RGB&&(G===i.UNSIGNED_SHORT&&ht&&(tt=ht.RGB16_EXT),G===i.SHORT&&ht&&(tt=ht.RGB16_SNORM_EXT),G===i.UNSIGNED_INT_5_9_9_9_REV&&(tt=i.RGB9_E5),G===i.UNSIGNED_INT_10F_11F_11F_REV&&(tt=i.R11F_G11F_B10F)),w===i.RGBA){const J=ct?Io:re.getTransfer(K);G===i.FLOAT&&(tt=i.RGBA32F),G===i.HALF_FLOAT&&(tt=i.RGBA16F),G===i.UNSIGNED_BYTE&&(tt=J===_e?i.SRGB8_ALPHA8:i.RGBA8),G===i.UNSIGNED_SHORT&&ht&&(tt=ht.RGBA16_EXT),G===i.SHORT&&ht&&(tt=ht.RGBA16_SNORM_EXT),G===i.UNSIGNED_SHORT_4_4_4_4&&(tt=i.RGBA4),G===i.UNSIGNED_SHORT_5_5_5_1&&(tt=i.RGB5_A1)}return(tt===i.R16F||tt===i.R32F||tt===i.RG16F||tt===i.RG32F||tt===i.RGBA16F||tt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),tt}function x(E,w){let G;return E?w===null||w===rn||w===Ys?G=i.DEPTH24_STENCIL8:w===Li?G=i.DEPTH32F_STENCIL8:w===Ca&&(G=i.DEPTH24_STENCIL8,$t("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===rn||w===Ys?G=i.DEPTH_COMPONENT24:w===Li?G=i.DEPTH_COMPONENT32F:w===Ca&&(G=i.DEPTH_COMPONENT16),G}function b(E,w){return M(E)===!0||E.isFramebufferTexture&&E.minFilter!==De&&E.minFilter!==Je?Math.log2(Math.max(w.width,w.height))+1:E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?w.mipmaps.length:1}function R(E){const w=new WeakRef(E);n.get(E).__ref=w,g.add(w),v.register(E,w,w)}function L(E){const w=n.get(E).__ref;w!==void 0&&(g.delete(w),v.unregister(w))}function P(E){C(E.target)}function I(E){k(E.target)}function C(E){E.removeEventListener("dispose",P),L(E),X(E),E.isVideoTexture&&h.delete(E),E.isHTMLTexture&&f.delete(E)}function k(E){E.removeEventListener("dispose",I),L(E),$(E)}function N(){for(const E of g){const w=E.deref();w!==void 0&&(w.isRenderTarget===!0?k(w):C(w))}g.clear(),f.clear()}function X(E){const w=n.get(E);if(w.__webglInit===void 0)return;const G=E.source,st=p.get(G);if(st){const K=st[w.__cacheKey];K.usedTimes--,K.usedTimes===0&&O(E),Object.keys(st).length===0&&p.delete(G)}n.remove(E)}function O(E){const w=n.get(E);i.deleteTexture(w.__webglTexture);const G=E.source,st=p.get(G);delete st[w.__cacheKey],o.memory.textures--}function $(E){const w=n.get(E);w.__depthDisposeCallback&&w.__depthDisposeCallback();const G=E.depthTexture;if(G&&G.renderTarget===E&&C(G),E.isWebGLCubeRenderTarget)for(let K=0;K<6;K++){if(Array.isArray(w.__webglFramebuffer[K]))for(let ct=0;ct<w.__webglFramebuffer[K].length;ct++)i.deleteFramebuffer(w.__webglFramebuffer[K][ct]);else i.deleteFramebuffer(w.__webglFramebuffer[K]);w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer[K])}else{if(Array.isArray(w.__webglFramebuffer))for(let K=0;K<w.__webglFramebuffer.length;K++)i.deleteFramebuffer(w.__webglFramebuffer[K]);else i.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&i.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let K=0;K<w.__webglColorRenderbuffer.length;K++)w.__webglColorRenderbuffer[K]&&i.deleteRenderbuffer(w.__webglColorRenderbuffer[K]);w.__webglDepthRenderbuffer&&i.deleteRenderbuffer(w.__webglDepthRenderbuffer)}const st=E.textures;for(let K=0,ct=st.length;K<ct;K++){const ht=n.get(st[K]);ht.__webglTexture&&(i.deleteTexture(ht.__webglTexture),o.memory.textures--),n.remove(st[K])}n.remove(E)}let U=0;function Q(){U=0}function _t(){return U}function ot(E){U=E}function at(){const E=U;return E>=s.maxTextures&&$t("WebGLTextures: Trying to use "+(E+1)+" texture units while this GPU supports only "+s.maxTextures),U+=1,E}function z(E){const w=[];return w.push(E.wrapS),w.push(E.wrapT),w.push(E.wrapR||0),w.push(E.magFilter),w.push(E.minFilter),w.push(E.anisotropy),w.push(E.internalFormat),w.push(E.format),w.push(E.type),w.push(E.generateMipmaps),w.push(E.mipmapsAutoUpdate),w.push(E.premultiplyAlpha),w.push(E.flipY),w.push(E.unpackAlignment),w.push(E.colorSpace),w.join()}function nt(E,w){const G=n.get(E);if(E.isVideoTexture&&lt(E),E.isRenderTargetTexture===!1&&E.isExternalTexture!==!0&&E.version>0&&G.__version!==E.version){const st=E.image;if(st===null)$t("WebGLRenderer: Texture marked for update but no image data found.");else if(st.complete===!1)$t("WebGLRenderer: Texture marked for update but image is incomplete");else{Gt(G,E,w);return}}else E.isExternalTexture&&(G.__webglTexture=E.sourceTexture?E.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,G.__webglTexture,i.TEXTURE0+w)}function rt(E,w){const G=n.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&G.__version!==E.version){Gt(G,E,w);return}else E.isExternalTexture&&(G.__webglTexture=E.sourceTexture?E.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,G.__webglTexture,i.TEXTURE0+w)}function Mt(E,w){const G=n.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&G.__version!==E.version){Gt(G,E,w);return}e.bindTexture(i.TEXTURE_3D,G.__webglTexture,i.TEXTURE0+w)}function dt(E,w){const G=n.get(E);if(E.version>0&&G.__version!==E.version){Qe(G,E,w);return}e.bindTexture(i.TEXTURE_CUBE_MAP,G.__webglTexture,i.TEXTURE0+w)}const yt={[Po]:i.REPEAT,[Nn]:i.CLAMP_TO_EDGE,[Yr]:i.MIRRORED_REPEAT},Wt={[De]:i.NEAREST,[Jo]:i.NEAREST_MIPMAP_NEAREST,[Lc]:i.NEAREST_MIPMAP_LINEAR,[Je]:i.LINEAR,[Zf]:i.LINEAR_MIPMAP_NEAREST,[ts]:i.LINEAR_MIPMAP_LINEAR},At={[ed]:i.NEVER,[Su]:i.ALWAYS,[id]:i.LESS,[Yl]:i.LEQUAL,[nd]:i.EQUAL,[yu]:i.GEQUAL,[sd]:i.GREATER,[ad]:i.NOTEQUAL};function Yt(E,w){let G=w.magFilter,st=w.minFilter;if(w.type===Li&&w.format!==On&&w.format!==kn&&t.has("OES_texture_float_linear")===!1&&((G!==De||st!==De&&st!==Jo)&&Un("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),G=De,st=st!==De&&st!==Je&&w.mipmaps.length>0?Jo:De),i.texParameteri(E,i.TEXTURE_WRAP_S,yt[w.wrapS]),i.texParameteri(E,i.TEXTURE_WRAP_T,yt[w.wrapT]),(E===i.TEXTURE_3D||E===i.TEXTURE_2D_ARRAY)&&i.texParameteri(E,i.TEXTURE_WRAP_R,yt[w.wrapR]),i.texParameteri(E,i.TEXTURE_MAG_FILTER,Wt[G]),i.texParameteri(E,i.TEXTURE_MIN_FILTER,Wt[st]),w.compareFunction&&(i.texParameteri(E,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(E,i.TEXTURE_COMPARE_FUNC,At[w.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===De||w.minFilter!==Lc&&w.minFilter!==ts||w.type===Li&&t.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){const K=t.get("EXT_texture_filter_anisotropic");i.texParameterf(E,K.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function qt(E,w){let G=!1;E.__webglInit===void 0&&(E.__webglInit=!0,w.addEventListener("dispose",P),R(w));const st=w.source;let K=p.get(st);K===void 0&&(K={},p.set(st,K));const ct=z(w);if(ct!==E.__cacheKey){K[ct]===void 0&&(K[ct]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,G=!0),K[ct].usedTimes++;const ht=K[E.__cacheKey];ht!==void 0&&(K[E.__cacheKey].usedTimes--,ht.usedTimes===0&&O(w)),E.__cacheKey=ct,E.__webglTexture=K[ct].texture}return G}function gt(E,w,G){return Math.floor(Math.floor(E/G)/w)}function Ee(E,w,G,st){const ct=E.updateRanges;if(ct.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,w.width,w.height,G,st,w.data);else{ct.sort((Et,D)=>Et.start-D.start);let ht=0;for(let Et=1;Et<ct.length;Et++){const D=ct[ht],et=ct[Et],ut=D.start+D.count,xt=gt(et.start,w.width,4),bt=gt(D.start,w.width,4);et.start<=ut+1&&xt===bt&&gt(et.start+et.count-1,w.width,4)===xt?D.count=Math.max(D.count,et.start+et.count-D.start):(++ht,ct[ht]=et)}ct.length=ht+1;const tt=e.getParameter(i.UNPACK_ROW_LENGTH),J=e.getParameter(i.UNPACK_SKIP_PIXELS),vt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,w.width);for(let Et=0,D=ct.length;Et<D;Et++){const et=ct[Et],ut=Math.floor(et.start/4),xt=Math.ceil(et.count/4),bt=ut%w.width,Rt=Math.floor(ut/w.width),Vt=xt,mt=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,bt),e.pixelStorei(i.UNPACK_SKIP_ROWS,Rt),e.texSubImage2D(i.TEXTURE_2D,0,bt,Rt,Vt,mt,G,st,w.data)}E.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,tt),e.pixelStorei(i.UNPACK_SKIP_PIXELS,J),e.pixelStorei(i.UNPACK_SKIP_ROWS,vt)}}function Gt(E,w,G){let st=i.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(st=i.TEXTURE_2D_ARRAY),w.isData3DTexture&&(st=i.TEXTURE_3D);const K=qt(E,w),ct=w.source;e.bindTexture(st,E.__webglTexture,i.TEXTURE0+G);const ht=n.get(ct);if(ct.version!==ht.__version||K===!0){if(e.activeTexture(i.TEXTURE0+G),(typeof ImageBitmap<"u"&&w.image instanceof ImageBitmap)===!1){const mt=re.getPrimaries(re.workingColorSpace),Jt=w.colorSpace===Ln?null:re.getPrimaries(w.colorSpace),Ut=w.colorSpace===Ln||mt===Jt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ut)}e.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment);let J=_(w.image,!1,s.maxTextureSize);J=Z(w,J);const vt=a.convert(w.format,w.colorSpace),Et=a.convert(w.type);let D=y(w.internalFormat,vt,Et,w.normalized,w.colorSpace,w.isVideoTexture);Yt(st,w);let et;const ut=w.mipmaps,xt=w.isVideoTexture!==!0,bt=ht.__version===void 0||K===!0,Rt=ct.dataReady,Vt=b(w,J);if(w.isDepthTexture)D=x(w.format===kn,w.type),bt&&(xt?e.texStorage2D(i.TEXTURE_2D,1,D,J.width,J.height):e.texImage2D(i.TEXTURE_2D,0,D,J.width,J.height,0,vt,Et,null));else if(w.isDataTexture)if(ut.length>0){xt&&bt&&e.texStorage2D(i.TEXTURE_2D,Vt,D,ut[0].width,ut[0].height);for(let mt=0,Jt=ut.length;mt<Jt;mt++)et=ut[mt],xt?Rt&&e.texSubImage2D(i.TEXTURE_2D,mt,0,0,et.width,et.height,vt,Et,et.data):e.texImage2D(i.TEXTURE_2D,mt,D,et.width,et.height,0,vt,Et,et.data);w.generateMipmaps=!1}else xt?(bt&&e.texStorage2D(i.TEXTURE_2D,Vt,D,J.width,J.height),Rt&&Ee(w,J,vt,Et)):e.texImage2D(i.TEXTURE_2D,0,D,J.width,J.height,0,vt,Et,J.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){xt&&bt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Vt,D,ut[0].width,ut[0].height,J.depth);for(let mt=0,Jt=ut.length;mt<Jt;mt++)if(et=ut[mt],w.format!==Hi)if(vt!==null)if(xt){if(Rt)if(w.layerUpdates.size>0){const Ut=ch(et.width,et.height,w.format,w.type);for(const Ct of w.layerUpdates){const Qt=et.data.subarray(Ct*Ut/et.data.BYTES_PER_ELEMENT,(Ct+1)*Ut/et.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,mt,0,0,Ct,et.width,et.height,1,vt,Qt)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,mt,0,0,0,et.width,et.height,J.depth,vt,et.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,mt,D,et.width,et.height,J.depth,0,et.data,0,0);else $t("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else xt?Rt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,mt,0,0,0,et.width,et.height,J.depth,vt,Et,et.data):e.texImage3D(i.TEXTURE_2D_ARRAY,mt,D,et.width,et.height,J.depth,0,vt,Et,et.data);w.layerUpdates.size>0&&w.clearLayerUpdates()}else{xt&&bt&&e.texStorage2D(i.TEXTURE_2D,Vt,D,ut[0].width,ut[0].height);for(let mt=0,Jt=ut.length;mt<Jt;mt++)et=ut[mt],w.format!==Hi?vt!==null?xt?Rt&&e.compressedTexSubImage2D(i.TEXTURE_2D,mt,0,0,et.width,et.height,vt,et.data):e.compressedTexImage2D(i.TEXTURE_2D,mt,D,et.width,et.height,0,et.data):$t("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):xt?Rt&&e.texSubImage2D(i.TEXTURE_2D,mt,0,0,et.width,et.height,vt,Et,et.data):e.texImage2D(i.TEXTURE_2D,mt,D,et.width,et.height,0,vt,Et,et.data)}else if(w.isDataArrayTexture)if(xt){if(bt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Vt,D,J.width,J.height,J.depth),Rt)if(w.layerUpdates.size>0){const mt=ch(J.width,J.height,w.format,w.type);for(const Jt of w.layerUpdates){const Ut=J.data.subarray(Jt*mt/J.data.BYTES_PER_ELEMENT,(Jt+1)*mt/J.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Jt,J.width,J.height,1,vt,Et,Ut)}w.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,J.width,J.height,J.depth,vt,Et,J.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,D,J.width,J.height,J.depth,0,vt,Et,J.data);else if(w.isData3DTexture)xt?(bt&&e.texStorage3D(i.TEXTURE_3D,Vt,D,J.width,J.height,J.depth),Rt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,J.width,J.height,J.depth,vt,Et,J.data)):e.texImage3D(i.TEXTURE_3D,0,D,J.width,J.height,J.depth,0,vt,Et,J.data);else if(w.isFramebufferTexture){if(bt)if(xt)e.texStorage2D(i.TEXTURE_2D,Vt,D,J.width,J.height);else{let mt=J.width,Jt=J.height;for(let Ut=0;Ut<Vt;Ut++)e.texImage2D(i.TEXTURE_2D,Ut,D,mt,Jt,0,vt,Et,null),mt>>=1,Jt>>=1}}else if(w.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){const mt=i.canvas;if(mt.getAttribute("content")!=="drawable"&&mt.setAttribute("content","drawable"),J.hasAttribute("drawable")||J.setAttribute("drawable",""),J.parentNode!==mt){mt.appendChild(J),f.add(w),mt.onpaint=Qt=>{const Ke=Qt.changedElements;for(const Xi of f)Ke.includes(Xi.image)&&(Xi.needsUpdate=!0)},mt.requestPaint();return}let Jt;try{Jt=mt.getElementImageDefaultSize(J)}catch(Qt){if(Qt.name!=="InvalidStateError")throw Qt;mt.requestPaint();return}const Ut=Math.ceil(Jt.width),Ct=Math.ceil(Jt.height);if(Ut===0||Ct===0)return;(bt||E.__width!==Ut||E.__height!==Ct)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Ut,Ct,0,i.RGBA,i.UNSIGNED_BYTE,null),E.__width=Ut,E.__height=Ct),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,J,{width:Ut,height:Ct}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(ut.length>0){if(xt&&bt){const mt=ft(ut[0]);e.texStorage2D(i.TEXTURE_2D,Vt,D,mt.width,mt.height)}for(let mt=0,Jt=ut.length;mt<Jt;mt++)et=ut[mt],xt?Rt&&e.texSubImage2D(i.TEXTURE_2D,mt,0,0,vt,Et,et):e.texImage2D(i.TEXTURE_2D,mt,D,vt,Et,et);w.generateMipmaps=!1}else if(xt){if(bt){const mt=ft(J);e.texStorage2D(i.TEXTURE_2D,Vt,D,mt.width,mt.height)}Rt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,vt,Et,J)}else e.texImage2D(i.TEXTURE_2D,0,D,vt,Et,J);M(w)&&w.mipmapsAutoUpdate===!0&&S(st),ht.__version=ct.version,w.onUpdate&&w.onUpdate(w)}E.__version=w.version}function Qe(E,w,G){if(w.image.length!==6)return;const st=qt(E,w),K=w.source;e.bindTexture(i.TEXTURE_CUBE_MAP,E.__webglTexture,i.TEXTURE0+G);const ct=n.get(K);if(K.version!==ct.__version||st===!0){e.activeTexture(i.TEXTURE0+G);const ht=re.getPrimaries(re.workingColorSpace),tt=w.colorSpace===Ln?null:re.getPrimaries(w.colorSpace),J=w.colorSpace===Ln||ht===tt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,J);const vt=w.isCompressedTexture||w.image[0].isCompressedTexture,Et=w.image[0]&&w.image[0].isDataTexture,D=[];for(let Ct=0;Ct<6;Ct++)!vt&&!Et?D[Ct]=_(w.image[Ct],!0,s.maxCubemapSize):D[Ct]=Et?w.image[Ct].image:w.image[Ct],D[Ct]=Z(w,D[Ct]);const et=D[0],ut=a.convert(w.format,w.colorSpace),xt=a.convert(w.type);let bt=y(w.internalFormat,ut,xt,w.normalized,w.colorSpace);const Rt=w.isVideoTexture!==!0,Vt=ct.__version===void 0||st===!0,mt=K.dataReady;let Jt=b(w,et);Yt(i.TEXTURE_CUBE_MAP,w);let Ut;if(w.isDepthTexture){if(bt=x(w.format===kn,w.type),Vt)if(Rt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,bt,et.width,et.height);else for(let Ct=0;Ct<6;Ct++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,0,bt,et.width,et.height,0,ut,xt,null)}else if(vt){Rt&&Vt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Jt,bt,et.width,et.height);for(let Ct=0;Ct<6;Ct++){Ut=D[Ct].mipmaps;for(let Qt=0;Qt<Ut.length;Qt++){const Ke=Ut[Qt];w.format!==Hi?ut!==null?Rt?mt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,Qt,0,0,Ke.width,Ke.height,ut,Ke.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,Qt,bt,Ke.width,Ke.height,0,Ke.data):$t("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Rt?mt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,Qt,0,0,Ke.width,Ke.height,ut,xt,Ke.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,Qt,bt,Ke.width,Ke.height,0,ut,xt,Ke.data)}}}else{if(Ut=w.mipmaps,Rt&&Vt){Ut.length>0&&Jt++;const Ct=ft(D[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Jt,bt,Ct.width,Ct.height)}for(let Ct=0;Ct<6;Ct++)if(Et){Rt?mt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,0,0,0,D[Ct].width,D[Ct].height,ut,xt,D[Ct].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,0,bt,D[Ct].width,D[Ct].height,0,ut,xt,D[Ct].data);for(let Qt=0;Qt<Ut.length;Qt++){const Xi=Ut[Qt].image[Ct].image;Rt?mt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,Qt+1,0,0,Xi.width,Xi.height,ut,xt,Xi.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,Qt+1,bt,Xi.width,Xi.height,0,ut,xt,Xi.data)}}else{Rt?mt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,0,0,0,ut,xt,D[Ct]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,0,bt,ut,xt,D[Ct]);for(let Qt=0;Qt<Ut.length;Qt++){const Ke=Ut[Qt];Rt?mt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,Qt+1,0,0,ut,xt,Ke.image[Ct]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,Qt+1,bt,ut,xt,Ke.image[Ct])}}}M(w)&&w.mipmapsAutoUpdate===!0&&S(i.TEXTURE_CUBE_MAP),ct.__version=K.version,w.onUpdate&&w.onUpdate(w)}E.__version=w.version}function ge(E,w,G,st,K,ct){const ht=a.convert(G.format,G.colorSpace),tt=a.convert(G.type),J=y(G.internalFormat,ht,tt,G.normalized,G.colorSpace),vt=n.get(w),Et=n.get(G);if(Et.__renderTarget=w,!vt.__hasExternalTextures){const D=Math.max(1,w.width>>ct),et=Math.max(1,w.height>>ct);K===i.TEXTURE_3D||K===i.TEXTURE_2D_ARRAY?e.texImage3D(K,ct,J,D,et,w.depth,0,ht,tt,null):e.texImage2D(K,ct,J,D,et,0,ht,tt,null)}e.bindFramebuffer(i.FRAMEBUFFER,E),F(w)?r.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,st,K,Et.__webglTexture,0,B(w)):(K===i.TEXTURE_2D||K>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&K<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,st,K,Et.__webglTexture,ct),e.bindFramebuffer(i.FRAMEBUFFER,null)}function xi(E,w,G){if(i.bindRenderbuffer(i.RENDERBUFFER,E),w.depthBuffer){const st=w.depthTexture,K=st&&st.isDepthTexture?st.type:null,ct=x(w.stencilBuffer,K),ht=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;F(w)?r.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,B(w),ct,w.width,w.height):G?i.renderbufferStorageMultisample(i.RENDERBUFFER,B(w),ct,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,ct,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ht,i.RENDERBUFFER,E)}else{const st=w.textures;for(let K=0;K<st.length;K++){const ct=st[K],ht=a.convert(ct.format,ct.colorSpace),tt=a.convert(ct.type),J=y(ct.internalFormat,ht,tt,ct.normalized,ct.colorSpace);F(w)?r.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,B(w),J,w.width,w.height):G?i.renderbufferStorageMultisample(i.RENDERBUFFER,B(w),J,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,J,w.width,w.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Fe(E,w,G){const st=w.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,E),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const K=n.get(w.depthTexture);K.__renderTarget=w;const ct=st?w.depthTexture.image[0]:w.depthTexture.image;(!K.__webglTexture||ct.width!==w.width||ct.height!==w.height)&&(ct.width=w.width,ct.height=w.height,w.depthTexture.needsUpdate=!0),st?dt(w.depthTexture,0):nt(w.depthTexture,0);const ht=K.__webglTexture,tt=B(w),J=st?i.TEXTURE_CUBE_MAP_POSITIVE_X+G:i.TEXTURE_2D,vt=w.depthTexture.format===kn?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(w.depthTexture.format===On)F(w)?r.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,vt,J,ht,0,tt):i.framebufferTexture2D(i.FRAMEBUFFER,vt,J,ht,0);else if(w.depthTexture.format===kn)F(w)?r.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,vt,J,ht,0,tt):i.framebufferTexture2D(i.FRAMEBUFFER,vt,J,ht,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ti(E){const w=n.get(E),G=E.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==E.depthTexture){const st=E.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),st){const K=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,st.removeEventListener("dispose",K)};st.addEventListener("dispose",K),w.__depthDisposeCallback=K}w.__boundDepthTexture=st}if(E.depthTexture&&!w.__autoAllocateDepthBuffer)if(G)for(let st=0;st<6;st++)Fe(w.__webglFramebuffer[st],E,st);else E.texture.mipmaps.length>0?Fe(w.__webglFramebuffer[0],E,0):Fe(w.__webglFramebuffer,E,0);else if(G){w.__webglDepthbuffer=[];for(let st=0;st<6;st++)if(e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[st]),w.__webglDepthbuffer[st]===void 0)w.__webglDepthbuffer[st]=i.createRenderbuffer(),xi(w.__webglDepthbuffer[st],E,!1);else{const K=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ct=w.__webglDepthbuffer[st];i.bindRenderbuffer(i.RENDERBUFFER,ct),i.framebufferRenderbuffer(i.FRAMEBUFFER,K,i.RENDERBUFFER,ct)}}else if(E.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=i.createRenderbuffer(),xi(w.__webglDepthbuffer,E,!1);else{const K=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ct=w.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ct),i.framebufferRenderbuffer(i.FRAMEBUFFER,K,i.RENDERBUFFER,ct)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Ae(E,w,G){const st=n.get(E);w!==void 0&&ge(st.__webglFramebuffer,E,E.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),G!==void 0&&ti(E)}function We(E){const w=E.texture,G=n.get(E),st=n.get(w);E.addEventListener("dispose",I),R(E);const K=E.textures,ct=E.isWebGLCubeRenderTarget===!0,ht=K.length>1;if(ht||(st.__webglTexture===void 0&&(st.__webglTexture=i.createTexture()),st.__version=w.version,o.memory.textures++),ct){G.__webglFramebuffer=[];for(let tt=0;tt<6;tt++)if(w.mipmaps.length>0){G.__webglFramebuffer[tt]=[];for(let J=0;J<w.mipmaps.length;J++)G.__webglFramebuffer[tt][J]=i.createFramebuffer()}else G.__webglFramebuffer[tt]=i.createFramebuffer()}else{if(w.mipmaps.length>0){G.__webglFramebuffer=[];for(let tt=0;tt<w.mipmaps.length;tt++)G.__webglFramebuffer[tt]=i.createFramebuffer()}else G.__webglFramebuffer=i.createFramebuffer();if(ht)for(let tt=0,J=K.length;tt<J;tt++){const vt=n.get(K[tt]);vt.__webglTexture===void 0&&(vt.__webglTexture=i.createTexture(),o.memory.textures++)}if(E.samples>0&&F(E)===!1){G.__webglMultisampledFramebuffer=i.createFramebuffer(),G.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let tt=0;tt<K.length;tt++){const J=K[tt];G.__webglColorRenderbuffer[tt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,G.__webglColorRenderbuffer[tt]);const vt=a.convert(J.format,J.colorSpace),Et=a.convert(J.type),D=y(J.internalFormat,vt,Et,J.normalized,J.colorSpace,E.isXRRenderTarget===!0),et=B(E);i.renderbufferStorageMultisample(i.RENDERBUFFER,et,D,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+tt,i.RENDERBUFFER,G.__webglColorRenderbuffer[tt])}i.bindRenderbuffer(i.RENDERBUFFER,null),E.depthBuffer&&(G.__webglDepthRenderbuffer=i.createRenderbuffer(),xi(G.__webglDepthRenderbuffer,E,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ct){e.bindTexture(i.TEXTURE_CUBE_MAP,st.__webglTexture),Yt(i.TEXTURE_CUBE_MAP,w);for(let tt=0;tt<6;tt++)if(w.mipmaps.length>0)for(let J=0;J<w.mipmaps.length;J++)ge(G.__webglFramebuffer[tt][J],E,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,J);else ge(G.__webglFramebuffer[tt],E,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0);M(w)?S(i.TEXTURE_CUBE_MAP):w.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),e.unbindTexture()}else if(ht){for(let tt=0,J=K.length;tt<J;tt++){const vt=K[tt],Et=n.get(vt);let D=i.TEXTURE_2D;(E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(D=E.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(D,Et.__webglTexture),Yt(D,vt),ge(G.__webglFramebuffer,E,vt,i.COLOR_ATTACHMENT0+tt,D,0),M(vt)&&S(D)}e.unbindTexture()}else{let tt=i.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(tt=E.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(tt,st.__webglTexture),Yt(tt,w),w.mipmaps.length>0)for(let J=0;J<w.mipmaps.length;J++)ge(G.__webglFramebuffer[J],E,w,i.COLOR_ATTACHMENT0,tt,J);else ge(G.__webglFramebuffer,E,w,i.COLOR_ATTACHMENT0,tt,0);M(w)?S(tt):w.mipmaps.length>0&&i.texParameteri(tt,i.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),e.unbindTexture()}E.depthBuffer&&ti(E)}function V(E){const w=E.textures;for(let G=0,st=w.length;G<st;G++){const K=w[G];if(M(K)&&K.mipmapsAutoUpdate===!0){const ct=A(E),ht=n.get(K).__webglTexture;e.bindTexture(ct,ht),S(ct),e.unbindTexture()}}}const Ie=[];function ke(E){if(E.samples>0){if(F(E)===!1){const w=E.textures,G=E.width,st=E.height;let K=i.COLOR_BUFFER_BIT;const ct=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ht=n.get(E),tt=w.length>1;if(tt)for(let vt=0;vt<w.length;vt++)e.bindFramebuffer(i.FRAMEBUFFER,ht.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+vt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,ht.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+vt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,ht.__webglMultisampledFramebuffer),E.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ht.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ht.__webglFramebuffer);for(let vt=0;vt<w.length;vt++){if(E.resolveDepthBuffer&&(E.depthBuffer&&(K|=i.DEPTH_BUFFER_BIT),E.stencilBuffer&&E.resolveStencilBuffer&&(K|=i.STENCIL_BUFFER_BIT)),tt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ht.__webglColorRenderbuffer[vt]);const Et=n.get(w[vt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Et,0)}i.blitFramebuffer(0,0,G,st,0,0,G,st,K,i.NEAREST),l===!0&&(Ie.length=0,Ie.push(i.COLOR_ATTACHMENT0+vt),E.depthBuffer&&E.storeMultisampledDepthBuffer===!1&&Ie.push(ct),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Ie))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),tt)for(let vt=0;vt<w.length;vt++){e.bindFramebuffer(i.FRAMEBUFFER,ht.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+vt,i.RENDERBUFFER,ht.__webglColorRenderbuffer[vt]);const Et=n.get(w[vt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,ht.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+vt,i.TEXTURE_2D,Et,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ht.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.storeMultisampledDepthBuffer===!1&&l){const w=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[w])}}}function B(E){return Math.min(s.maxSamples,E.samples)}function F(E){const w=n.get(E);return E.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function lt(E){const w=o.render.frame;h.get(E)!==w&&(h.set(E,w),E.update())}function Z(E,w){const G=E.colorSpace,st=E.format,K=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||G!==ka&&G!==Ln&&(re.getTransfer(G)===_e?(st!==Hi||K!==Wi)&&$t("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):me("WebGLTextures: Unsupported texture color space:",G)),w}function ft(E){return typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement?(c.width=E.naturalWidth||E.width,c.height=E.naturalHeight||E.height):typeof VideoFrame<"u"&&E instanceof VideoFrame?(c.width=E.displayWidth,c.height=E.displayHeight):(c.width=E.width,c.height=E.height),c}this.allocateTextureUnit=at,this.resetTextureUnits=Q,this.getTextureUnits=_t,this.setTextureUnits=ot,this.setTexture2D=nt,this.setTexture2DArray=rt,this.setTexture3D=Mt,this.setTextureCube=dt,this.rebindTextures=Ae,this.setupRenderTarget=We,this.updateRenderTargetMipmap=V,this.updateMultisampleRenderTarget=ke,this.setupDepthRenderbuffer=ti,this.setupFrameBufferTexture=ge,this.useMultisampledRTT=F,this.dispose=N}function Ig(i,t){function e(n,s=Ln){let a;const o=re.getTransfer(s);if(n===Wi)return i.UNSIGNED_BYTE;if(n===Wl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===ql)return i.UNSIGNED_SHORT_5_5_5_1;if(n===vu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===_u)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===gu)return i.BYTE;if(n===xu)return i.SHORT;if(n===Ca)return i.UNSIGNED_SHORT;if(n===Vl)return i.INT;if(n===rn)return i.UNSIGNED_INT;if(n===Li)return i.FLOAT;if(n===qi)return i.HALF_FLOAT;if(n===Mu)return i.ALPHA;if(n===bu)return i.RGB;if(n===Hi)return i.RGBA;if(n===On)return i.DEPTH_COMPONENT;if(n===kn)return i.DEPTH_STENCIL;if(n===qo)return i.RED;if(n===Xl)return i.RED_INTEGER;if(n===_s)return i.RG;if(n===$l)return i.RG_INTEGER;if(n===Kl)return i.RGBA_INTEGER;if(n===yo||n===So||n===wo||n===To)if(o===_e)if(a=t.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(n===yo)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===So)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===wo)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===To)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=t.get("WEBGL_compressed_texture_s3tc"),a!==null){if(n===yo)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===So)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===wo)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===To)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===jr||n===Zr||n===Jr||n===Qr)if(a=t.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(n===jr)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Zr)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Jr)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Qr)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===tl||n===el||n===il||n===nl||n===sl||n===zo||n===al)if(a=t.get("WEBGL_compressed_texture_etc"),a!==null){if(n===tl||n===el)return o===_e?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(n===il)return o===_e?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC;if(n===nl)return a.COMPRESSED_R11_EAC;if(n===sl)return a.COMPRESSED_SIGNED_R11_EAC;if(n===zo)return a.COMPRESSED_RG11_EAC;if(n===al)return a.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===ol||n===rl||n===ll||n===cl||n===hl||n===ul||n===fl||n===dl||n===pl||n===ml||n===gl||n===xl||n===vl||n===_l)if(a=t.get("WEBGL_compressed_texture_astc"),a!==null){if(n===ol)return o===_e?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===rl)return o===_e?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ll)return o===_e?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===cl)return o===_e?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===hl)return o===_e?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ul)return o===_e?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===fl)return o===_e?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===dl)return o===_e?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===pl)return o===_e?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ml)return o===_e?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===gl)return o===_e?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===xl)return o===_e?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===vl)return o===_e?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===_l)return o===_e?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ml||n===bl||n===yl)if(a=t.get("EXT_texture_compression_bptc"),a!==null){if(n===Ml)return o===_e?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===bl)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===yl)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Sl||n===wl||n===Do||n===Tl)if(a=t.get("EXT_texture_compression_rgtc"),a!==null){if(n===Sl)return a.COMPRESSED_RED_RGTC1_EXT;if(n===wl)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Do)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Tl)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ys?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}const Ng=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Ug=`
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

}`;class Fg{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const n=new Du(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new wi({vertexShader:Ng,fragmentShader:Ug,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new fe(new La(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Og extends Ss{constructor(t,e){super();const n=this;let s=null,a=1,o=null,r="local-floor",l=1,c=null,h=null,f=null,u=null,p=null,g=null;const v=typeof XRWebGLBinding<"u",m=new Fg,d={},_=e.getContextAttributes();let M=null,S=null;const A=[],y=[],x=new ee;let b=null,R=null;const L=new Vi;L.viewport=new le;const P=new Vi;P.viewport=new le;const I=[L,P],C=new $d;let k=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(z){let nt=A[z];return nt===void 0&&(nt=new hr,A[z]=nt),nt.getTargetRaySpace()},this.getControllerGrip=function(z){let nt=A[z];return nt===void 0&&(nt=new hr,A[z]=nt),nt.getGripSpace()},this.getHand=function(z){let nt=A[z];return nt===void 0&&(nt=new hr,A[z]=nt),nt.getHandSpace()};function X(z){const nt=y.indexOf(z.inputSource);if(nt===-1)return;const rt=A[nt];rt!==void 0&&(rt.update(z.inputSource,z.frame,c||o),rt.dispatchEvent({type:z.type,data:z.inputSource}))}function O(){s.removeEventListener("select",X),s.removeEventListener("selectstart",X),s.removeEventListener("selectend",X),s.removeEventListener("squeeze",X),s.removeEventListener("squeezestart",X),s.removeEventListener("squeezeend",X),s.removeEventListener("end",O),s.removeEventListener("inputsourceschange",$);for(let z=0;z<A.length;z++){const nt=y[z];nt!==null&&(y[z]=null,A[z].disconnect(nt))}k=null,N=null,m.reset();for(const z in d)delete d[z];if(t.setRenderTarget(M),p=null,u=null,f=null,s=null,S=null,at.stop(),n.isPresenting=!1,t.setPixelRatio(b),t.setSize(x.width,x.height,!1),R!==null){const z=R.camera;z.fov=R.fov,z.zoom=R.zoom,z.updateProjectionMatrix(),R=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(z){a=z,n.isPresenting===!0&&$t("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(z){r=z,n.isPresenting===!0&&$t("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(z){c=z},this.getBaseLayer=function(){return u!==null?u:p},this.getBinding=function(){return f===null&&v&&(f=new XRWebGLBinding(s,e)),f},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(z){if(s=z,s!==null){if(M=t.getRenderTarget(),s.addEventListener("select",X),s.addEventListener("selectstart",X),s.addEventListener("selectend",X),s.addEventListener("squeeze",X),s.addEventListener("squeezestart",X),s.addEventListener("squeezeend",X),s.addEventListener("end",O),s.addEventListener("inputsourceschange",$),_.xrCompatible!==!0&&await e.makeXRCompatible(),b=t.getPixelRatio(),t.getSize(x),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let rt=null,Mt=null,dt=null;_.depth&&(dt=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,rt=_.stencil?kn:On,Mt=_.stencil?Ys:rn);const yt={colorFormat:e.RGBA8,depthFormat:dt,scaleFactor:a};f=this.getBinding(),u=f.createProjectionLayer(yt),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),S=new zi(u.textureWidth,u.textureHeight,{format:Hi,type:Wi,depthTexture:new bs(u.textureWidth,u.textureHeight,Mt,void 0,void 0,void 0,void 0,void 0,void 0,rt),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{const rt={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:a};p=new XRWebGLLayer(s,e,rt),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),S=new zi(p.framebufferWidth,p.framebufferHeight,{format:Hi,type:Wi,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(r),at.setContext(s),at.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function $(z){for(let nt=0;nt<z.removed.length;nt++){const rt=z.removed[nt],Mt=y.indexOf(rt);Mt>=0&&(y[Mt]=null,A[Mt].disconnect(rt))}for(let nt=0;nt<z.added.length;nt++){const rt=z.added[nt];let Mt=y.indexOf(rt);if(Mt===-1){for(let yt=0;yt<A.length;yt++)if(yt>=y.length){y.push(rt),Mt=yt;break}else if(y[yt]===null){y[yt]=rt,Mt=yt;break}if(Mt===-1)break}const dt=A[Mt];dt&&dt.connect(rt)}}function U(z,nt){nt===null?z.matrixWorld.copy(z.matrix):z.matrixWorld.multiplyMatrices(nt.matrixWorld,z.matrix),z.matrixWorldInverse.copy(z.matrixWorld).invert()}this.updateCamera=function(z){if(s===null)return;let nt=z.near,rt=z.far;m.texture!==null&&(m.depthNear>0&&(nt=m.depthNear),m.depthFar>0&&(rt=m.depthFar)),C.near=P.near=L.near=nt,C.far=P.far=L.far=rt,(k!==C.near||N!==C.far)&&(s.updateRenderState({depthNear:C.near,depthFar:C.far}),k=C.near,N=C.far),C.layers.mask=z.layers.mask|6,L.layers.mask=C.layers.mask&-5,P.layers.mask=C.layers.mask&-3;const Mt=z.parent,dt=C.cameras;U(C,Mt);for(let yt=0;yt<dt.length;yt++)U(dt[yt],Mt);C.projectionMatrix.copy(L.projectionMatrix),C.projectionMatrixInverse.copy(L.projectionMatrixInverse),R===null&&z.isPerspectiveCamera&&(R={camera:z,fov:z.fov,zoom:z.zoom}),Q(z,C,Mt)};function Q(z,nt,rt){rt===null?z.matrix.copy(nt.matrixWorld):(z.matrix.copy(rt.matrixWorld),z.matrix.invert(),z.matrix.multiply(nt.matrixWorld)),z.matrix.decompose(z.position,z.quaternion,z.scale),z.updateMatrixWorld(!0),z.projectionMatrix.copy(nt.projectionMatrix),z.projectionMatrixInverse.copy(nt.projectionMatrixInverse),z.isPerspectiveCamera&&(z.fov=El*2*Math.atan(1/z.projectionMatrix.elements[5]),z.zoom=1)}this.getCamera=function(){return C},this.getFoveation=function(){if(!(u===null&&p===null))return l},this.setFoveation=function(z){l=z,u!==null&&(u.fixedFoveation=z),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=z)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(C)},this.getCameraTexture=function(z){return d[z]};let _t=null;function ot(z,nt){if(h=nt.getViewerPose(c||o),g=nt,h!==null){const rt=h.views;p!==null&&(t.setRenderTargetFramebuffer(S,p.framebuffer),t.setRenderTarget(S));let Mt=!1;rt.length!==C.cameras.length&&(C.cameras.length=0,Mt=!0);for(let At=0;At<rt.length;At++){const Yt=rt[At];let qt=null;if(p!==null)qt=p.getViewport(Yt);else{const Ee=f.getViewSubImage(u,Yt);qt=Ee.viewport,At===0&&(t.setRenderTargetTextures(S,Ee.colorTexture,Ee.depthStencilTexture),t.setRenderTarget(S))}let gt=I[At];gt===void 0&&(gt=new Vi,gt.layers.enable(At),gt.viewport=new le,I[At]=gt),gt.matrix.fromArray(Yt.transform.matrix),gt.matrix.decompose(gt.position,gt.quaternion,gt.scale),gt.projectionMatrix.fromArray(Yt.projectionMatrix),gt.projectionMatrixInverse.copy(gt.projectionMatrix).invert(),gt.viewport.set(qt.x,qt.y,qt.width,qt.height),At===0&&(C.matrix.copy(gt.matrix),C.matrix.decompose(C.position,C.quaternion,C.scale)),Mt===!0&&C.cameras.push(gt)}const dt=s.enabledFeatures;if(dt&&dt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){f=n.getBinding();const At=f.getDepthInformation(rt[0]);At&&At.isValid&&At.texture&&m.init(At,s.renderState)}if(dt&&dt.includes("camera-access")&&v){t.state.unbindTexture(),f=n.getBinding();for(let At=0;At<rt.length;At++){const Yt=rt[At].camera;if(Yt){let qt=d[Yt];qt||(qt=new Du,d[Yt]=qt);const gt=f.getCameraImage(Yt);qt.sourceTexture=gt}}}}for(let rt=0;rt<A.length;rt++){const Mt=y[rt],dt=A[rt];Mt!==null&&dt!==void 0&&dt.update(Mt,nt,c||o)}_t&&_t(z,nt),nt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:nt}),g=null}const at=new Uu;at.setAnimationLoop(ot),this.setAnimationLoop=function(z){_t=z},this.dispose=function(){}}}const Bg=new Kt,Ku=new jt;Ku.set(-1,0,0,0,1,0,0,0,1);function Hg(i,t){function e(m,d){m.matrixAutoUpdate===!0&&m.updateMatrix(),d.value.copy(m.matrix)}function n(m,d){d.color.getRGB(m.fogColor.value,Iu(i)),d.isFog?(m.fogNear.value=d.near,m.fogFar.value=d.far):d.isFogExp2&&(m.fogDensity.value=d.density)}function s(m,d,_,M,S){d.isNodeMaterial?d.uniformsNeedUpdate=!1:d.isMeshBasicMaterial?a(m,d):d.isMeshLambertMaterial?(a(m,d),d.envMap&&(m.envMapIntensity.value=d.envMapIntensity)):d.isMeshToonMaterial?(a(m,d),f(m,d)):d.isMeshPhongMaterial?(a(m,d),h(m,d),d.envMap&&(m.envMapIntensity.value=d.envMapIntensity)):d.isMeshStandardMaterial?(a(m,d),u(m,d),d.isMeshPhysicalMaterial&&p(m,d,S)):d.isMeshMatcapMaterial?(a(m,d),g(m,d)):d.isMeshDepthMaterial?a(m,d):d.isMeshDistanceMaterial?(a(m,d),v(m,d)):d.isMeshNormalMaterial?a(m,d):d.isLineBasicMaterial?(o(m,d),d.isLineDashedMaterial&&r(m,d)):d.isPointsMaterial?l(m,d,_,M):d.isSpriteMaterial?c(m,d):d.isShadowMaterial?(m.color.value.copy(d.color),m.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function a(m,d){m.opacity.value=d.opacity,d.color&&m.diffuse.value.copy(d.color),d.emissive&&m.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(m.map.value=d.map,e(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.bumpMap&&(m.bumpMap.value=d.bumpMap,e(d.bumpMap,m.bumpMapTransform),m.bumpScale.value=d.bumpScale,d.side===Di&&(m.bumpScale.value*=-1)),d.normalMap&&(m.normalMap.value=d.normalMap,e(d.normalMap,m.normalMapTransform),m.normalScale.value.copy(d.normalScale),d.side===Di&&m.normalScale.value.negate()),d.displacementMap&&(m.displacementMap.value=d.displacementMap,e(d.displacementMap,m.displacementMapTransform),m.displacementScale.value=d.displacementScale,m.displacementBias.value=d.displacementBias),d.emissiveMap&&(m.emissiveMap.value=d.emissiveMap,e(d.emissiveMap,m.emissiveMapTransform)),d.specularMap&&(m.specularMap.value=d.specularMap,e(d.specularMap,m.specularMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest);const _=t.get(d),M=_.envMap,S=_.envMapRotation;M&&(m.envMap.value=M,m.envMapRotation.value.setFromMatrix4(Bg.makeRotationFromEuler(S)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Ku),m.reflectivity.value=d.reflectivity,m.ior.value=d.ior,m.refractionRatio.value=d.refractionRatio),d.lightMap&&(m.lightMap.value=d.lightMap,m.lightMapIntensity.value=d.lightMapIntensity,e(d.lightMap,m.lightMapTransform)),d.aoMap&&(m.aoMap.value=d.aoMap,m.aoMapIntensity.value=d.aoMapIntensity,e(d.aoMap,m.aoMapTransform))}function o(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,d.map&&(m.map.value=d.map,e(d.map,m.mapTransform))}function r(m,d){m.dashSize.value=d.dashSize,m.totalSize.value=d.dashSize+d.gapSize,m.scale.value=d.scale}function l(m,d,_,M){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.size.value=d.size*_,m.scale.value=M*.5,d.map&&(m.map.value=d.map,e(d.map,m.uvTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function c(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.rotation.value=d.rotation,d.map&&(m.map.value=d.map,e(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function h(m,d){m.specular.value.copy(d.specular),m.shininess.value=Math.max(d.shininess,1e-4)}function f(m,d){d.gradientMap&&(m.gradientMap.value=d.gradientMap)}function u(m,d){m.metalness.value=d.metalness,d.metalnessMap&&(m.metalnessMap.value=d.metalnessMap,e(d.metalnessMap,m.metalnessMapTransform)),m.roughness.value=d.roughness,d.roughnessMap&&(m.roughnessMap.value=d.roughnessMap,e(d.roughnessMap,m.roughnessMapTransform)),d.envMap&&(m.envMapIntensity.value=d.envMapIntensity)}function p(m,d,_){m.ior.value=d.ior,d.diffuseRoughness>0&&(m.diffuseRoughness.value=d.diffuseRoughness,d.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=d.diffuseRoughnessMap,e(d.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),d.sheen>0&&(m.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),m.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(m.sheenColorMap.value=d.sheenColorMap,e(d.sheenColorMap,m.sheenColorMapTransform)),d.sheenRoughnessMap&&(m.sheenRoughnessMap.value=d.sheenRoughnessMap,e(d.sheenRoughnessMap,m.sheenRoughnessMapTransform))),d.clearcoat>0&&(m.clearcoat.value=d.clearcoat,m.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(m.clearcoatMap.value=d.clearcoatMap,e(d.clearcoatMap,m.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,e(d.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(m.clearcoatNormalMap.value=d.clearcoatNormalMap,e(d.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===Di&&m.clearcoatNormalScale.value.negate())),d.dispersion>0&&(m.dispersion.value=d.dispersion),d.retroreflectivity>0&&(m.retroreflectivity.value=d.retroreflectivity),d.iridescence>0&&(m.iridescence.value=d.iridescence,m.iridescenceIOR.value=d.iridescenceIOR,m.iridescenceThicknessMinimum.value=d.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=d.iridescenceThicknessMaximum,d.iridescenceMap&&(m.iridescenceMap.value=d.iridescenceMap,e(d.iridescenceMap,m.iridescenceMapTransform)),d.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=d.iridescenceThicknessMap,e(d.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),d.transmission>0&&(m.transmission.value=d.transmission,m.transmissionSamplerMap.value=_.texture,m.transmissionSamplerSize.value.set(_.width,_.height),d.transmissionMap&&(m.transmissionMap.value=d.transmissionMap,e(d.transmissionMap,m.transmissionMapTransform)),m.thickness.value=d.thickness,d.thicknessMap&&(m.thicknessMap.value=d.thicknessMap,e(d.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=d.attenuationDistance,m.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(m.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(m.anisotropyMap.value=d.anisotropyMap,e(d.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=d.specularIntensity,m.specularColor.value.copy(d.specularColor),d.specularColorMap&&(m.specularColorMap.value=d.specularColorMap,e(d.specularColorMap,m.specularColorMapTransform)),d.specularIntensityMap&&(m.specularIntensityMap.value=d.specularIntensityMap,e(d.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,d){d.matcap&&(m.matcap.value=d.matcap)}function v(m,d){const _=t.get(d).light;m.referencePosition.value.setFromMatrixPosition(_.matrixWorld),m.nearDistance.value=_.shadow.camera.near,m.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Gg(i,t,e,n){let s={},a={};function o(_,M){const S=M.program;n.uniformBlockBinding(_,S,s[_.id])}function r(_,M){let S=s[_.id];S===void 0&&(g(_),S=l(_),s[_.id]=S,_.addEventListener("dispose",m));const A=M.program;n.updateUBOMapping(_,A);const y=t.render.frame;a[_.id]!==y&&(c(_),a[_.id]=y)}function l(_){const M=i.createBuffer(),S=_.__size,A=_.usage;return i.bindBuffer(i.UNIFORM_BUFFER,M),i.bufferData(i.UNIFORM_BUFFER,S,A),i.bindBuffer(i.UNIFORM_BUFFER,null),M}function c(_){const M=s[_.id],S=_.uniforms,A=_.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let y=0,x=S.length;y<x;y++){const b=S[y];if(Array.isArray(b))for(let R=0,L=b.length;R<L;R++)h(b[R],y,R,A);else h(b,y,0,A)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(_,M,S,A){if(u(_,M,S,A)===!0){const y=_.__offset,x=_.value;if(Array.isArray(x)){let b=0;for(let R=0;R<x.length;R++){const L=x[R],P=v(L,!0);f(L,_.__data,b),b+=P.storage/Float32Array.BYTES_PER_ELEMENT}}else f(x,_.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,y,_.__data)}}function f(_,M,S){typeof _=="number"||typeof _=="boolean"?M[S]=_:_.isMatrix3?(M[S]=_.elements[0],M[S+1]=_.elements[1],M[S+2]=_.elements[2],M[S+3]=0,M[S+4]=_.elements[3],M[S+5]=_.elements[4],M[S+6]=_.elements[5],M[S+7]=0,M[S+8]=_.elements[6],M[S+9]=_.elements[7],M[S+10]=_.elements[8],M[S+11]=0):ArrayBuffer.isView(_)?M.set(_.subarray(0,M.length-S),S):_.toArray(M,S)}function u(_,M,S,A){const y=_.value,x=M+"_"+S;if(Array.isArray(y)){A[x]===void 0&&(A[x]=[]);const b=A[x];let R=!1;for(let L=0;L<y.length;L++)p(y[L],b,L)===!0&&(R=!0);return R}return p(y,A,x)}function p(_,M,S){if(M[S]===void 0)return typeof _=="number"||typeof _=="boolean"?M[S]=_:ArrayBuffer.isView(_)?M[S]=_.slice():M[S]=_.clone(),!0;{const A=M[S];if(typeof _=="number"||typeof _=="boolean"){if(A!==_)return M[S]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(A.equals(_)===!1)return A.copy(_),!0}}return!1}function g(_){const M=_.uniforms;let S=0;const A=16;for(let x=0,b=M.length;x<b;x++){const R=Array.isArray(M[x])?M[x]:[M[x]];for(let L=0,P=R.length;L<P;L++){const I=R[L],C=Array.isArray(I.value)?I.value:[I.value],k=Array.isArray(M[x])||Array.isArray(I.value);let N=S;for(let O=0,$=C.length;O<$;O++){const U=C[O],Q=v(U,k),_t=S%A,ot=_t%Q.boundary,at=_t+ot;S+=ot,at!==0&&A-at<Q.storage&&(S+=A-at),O===0&&(N=S),S+=Q.storage}const X=I.type==="int"?Int32Array:I.type==="uint"?Uint32Array:Float32Array;I.__data=new X((S-N)/Float32Array.BYTES_PER_ELEMENT),I.__offset=N}}const y=S%A;return y>0&&(S+=A-y),_.__size=S,_.__cache={},this}function v(_,M){const S={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(S.boundary=4,S.storage=4):_.isVector2?(S.boundary=8,S.storage=8):_.isVector3||_.isColor?(S.boundary=16,S.storage=12):_.isVector4?(S.boundary=16,S.storage=16):_.isMatrix3?(S.boundary=16,S.storage=48):_.isMatrix4?(S.boundary=16,S.storage=64):_.isTexture?$t("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(S.boundary=16,S.storage=_.byteLength):$t("WebGLRenderer: Unsupported uniform value type.",_),M===!0&&(S.boundary=16,S.storage=Math.ceil(S.storage/16)*16),S}function m(_){const M=_.target;M.removeEventListener("dispose",m),i.deleteBuffer(s[M.id]),delete s[M.id],delete a[M.id]}function d(){for(const _ in s)i.deleteBuffer(s[_]);s={},a={}}return{bind:o,update:r,dispose:d}}const Vg=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let un=null;function Wg(){return un===null&&(un=new $o(Vg,16,16,_s,qi),un.name="DFG_LUT",un.minFilter=Je,un.magFilter=Je,un.wrapS=Nn,un.wrapT=Nn,un.generateMipmaps=!1,un.needsUpdate=!0),un}class qg{constructor(t={}){const{canvas:e=ld(),context:n=null,depth:s=!0,stencil:a=!1,alpha:o=!1,antialias:r=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:u=!1,outputBufferType:p=Wi}=t;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=o;const v=p,m=new Set([Kl,$l,Xl]),d=new Set([Wi,rn,Ca,Ys,Wl,ql]),_=new Uint32Array(4),M=new Int32Array(4),S={textures:[],min:[],max:[],resolution:[],intensity:[]};let A=null,y=null;const x=[],b=[];let R=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=_n,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const L=this;let P=!1,I=null,C=null,k=null,N=null;this._outputColorSpace=Bi;let X=0,O=0,$=null,U=-1,Q=null;const _t=new le,ot=new le;let at=null;const z=new ue(0);let nt=0,rt=e.width,Mt=e.height,dt=1,yt=null,Wt=null;const At=new le(0,0,rt,Mt),Yt=new le(0,0,rt,Mt);let qt=!1;const gt=new Fo,Ee=new tc;let Gt=!1,Qe=!1;const ge=new Kt,xi=new W,Fe=new le,ti={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Ae=!1;function We(){return $===null?dt:1}let V=n;function Ie(T,H){return e.getContext(T,H)}let ke,B,F,lt,Z,ft,E,w,G,st,K,ct,ht,tt,J,vt,Et,D,et,ut,xt,bt,Rt;try{const T={alpha:!0,depth:s,stencil:a,antialias:r,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Bl}`),e.addEventListener("webglcontextlost",Jt,!1),e.addEventListener("webglcontextrestored",Ut,!1),e.addEventListener("webglcontextcreationerror",Ct,!1),V===null){const H="webgl2";if(V=Ie(H,T),V===null)throw Ie(H)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Vt()}catch(T){throw e.removeEventListener("webglcontextlost",Jt,!1),e.removeEventListener("webglcontextrestored",Ut,!1),e.removeEventListener("webglcontextcreationerror",Ct,!1),me("WebGLRenderer: "+T.message),T}function Vt(){ke=new Km(V),ke.init(),xt=new Ig(V,ke),B=new Um(V,ke,t,xt),F=new zg(V,ke),B.reversedDepthBuffer&&u&&F.buffers.depth.setReversed(!0),C=V.createFramebuffer(),k=V.createFramebuffer(),N=V.createFramebuffer(),lt=new Zm(V),Z=new _g,ft=new Dg(V,ke,F,Z,B,xt,lt),E=new $m(L),w=new Yd(V),bt=new Im(V,w),G=new Ym(V,w,lt,bt),st=new Qm(V,G,w,bt,lt),D=new Jm(V,B,ft),J=new Fm(Z),K=new vg(L,E,ke,B,bt,J),ct=new Hg(L,Z),ht=new bg,tt=new Ag(ke),Et=new Dm(L,E,F,st,g,l),vt=new Pg(L,st,B),Rt=new Gg(V,lt,B,F),et=new Nm(V,ke,lt),ut=new jm(V,ke,lt),lt.programs=K.programs,L.capabilities=B,L.extensions=ke,L.properties=Z,L.renderLists=ht,L.shadowMap=vt,L.state=F,L.info=lt}v!==Wi&&(R=new e1(v,e.width,e.height,r,s,a));const mt=new Og(L,V);this.xr=mt,this.getContext=function(){return V},this.getContextAttributes=function(){return V.getContextAttributes()},this.forceContextLoss=function(){const T=ke.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){const T=ke.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return dt},this.setPixelRatio=function(T){T===void 0||T===dt||(dt=T,this.setSize(rt,Mt,!1))},this.getSize=function(T){return T.set(rt,Mt)},this.setSize=function(T,H,it=!0){if(mt.isPresenting){$t("WebGLRenderer: Can't change size while VR device is presenting.");return}rt=T,Mt=H,e.width=Math.floor(T*dt),e.height=Math.floor(H*dt),it===!0&&(e.style.width=T+"px",e.style.height=H+"px"),R!==null&&R.setSize(e.width,e.height),this.setViewport(0,0,T,H)},this.getDrawingBufferSize=function(T){return T.set(rt*dt,Mt*dt).floor()},this.setDrawingBufferSize=function(T,H,it){rt=T,Mt=H,dt=it,e.width=Math.floor(T*it),e.height=Math.floor(H*it),R!==null&&R.setSize(e.width,e.height),this.setViewport(0,0,T,H)},this.setEffects=function(T){if(v===Wi){me("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(T){for(let H=0;H<T.length;H++)if(T[H].isOutputPass===!0){$t("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}R.setEffects(T||[])},this.getCurrentViewport=function(T){return T.copy(_t)},this.getViewport=function(T){return T.copy(At)},this.setViewport=function(T,H,it,Y){T.isVector4?At.set(T.x,T.y,T.z,T.w):At.set(T,H,it,Y),F.viewport(_t.copy(At).multiplyScalar(We()).round())},this.getScissor=function(T){return T.copy(Yt)},this.setScissor=function(T,H,it,Y){T.isVector4?Yt.set(T.x,T.y,T.z,T.w):Yt.set(T,H,it,Y),F.scissor(ot.copy(Yt).multiplyScalar(We()).round())},this.getScissorTest=function(){return qt},this.setScissorTest=function(T){F.setScissorTest(qt=T)},this.setOpaqueSort=function(T){yt=T},this.setTransparentSort=function(T){Wt=T},this.getClearColor=function(T){return T.copy(Et.getClearColor())},this.setClearColor=function(){Et.setClearColor(...arguments)},this.getClearAlpha=function(){return Et.getClearAlpha()},this.setClearAlpha=function(){Et.setClearAlpha(...arguments)},this.clear=function(T=!0,H=!0,it=!0){let Y=0;if(T){let j=!1;if($!==null){const St=$.texture.format;j=m.has(St)}if(j){const St=$.texture.type,Dt=d.has(St),wt=Et.getClearColor(),Lt=Et.getClearAlpha(),Bt=wt.r,Xt=wt.g,se=wt.b;Dt?(_[0]=Bt,_[1]=Xt,_[2]=se,_[3]=Lt,V.clearBufferuiv(V.COLOR,0,_)):(M[0]=Bt,M[1]=Xt,M[2]=se,M[3]=Lt,V.clearBufferiv(V.COLOR,0,M))}else Y|=V.COLOR_BUFFER_BIT}H&&(Y|=V.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),it&&(Y|=V.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Y!==0&&V.clear(Y)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(T){T.setRenderer(this),I=T},this.dispose=function(){e.removeEventListener("webglcontextlost",Jt,!1),e.removeEventListener("webglcontextrestored",Ut,!1),e.removeEventListener("webglcontextcreationerror",Ct,!1),R!==null&&R.dispose(),Et.dispose(),ht.dispose(),tt.dispose(),ft.dispose(),Z.dispose(),E.dispose(),st.dispose(),G.dispose(),bt.dispose(),Rt.dispose(),K.dispose(),mt.dispose(),mt.removeEventListener("sessionstart",mc),mt.removeEventListener("sessionend",gc),is.stop()};function Jt(T){T.preventDefault(),Dc("WebGLRenderer: Context Lost."),P=!0}function Ut(){Dc("WebGLRenderer: Context Restored."),P=!1;const T=lt.autoReset,H=vt.enabled,it=vt.autoUpdate,Y=vt.needsUpdate,j=vt.type;Vt(),lt.autoReset=T,vt.enabled=H,vt.autoUpdate=it,vt.needsUpdate=Y,vt.type=j}function Ct(T){me("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function Qt(T){const H=T.target;H.removeEventListener("dispose",Qt),Ke(H)}function Ke(T){Xi(T),Z.remove(T)}function Xi(T){const H=Z.get(T).programs;H!==void 0&&(H.forEach(function(it){K.releaseProgram(it)}),(T.isShaderMaterial||T.isNodeMaterial)&&K.releaseShaderCache(T))}this.renderBufferDirect=function(T,H,it,Y,j,St){H===null&&(H=ti);const Dt=j.isMesh&&j.matrixWorld.determinantAffine()<0,wt=Tf(T,H,it,Y,j);F.setMaterial(Y,Dt);let Lt=it.index,Bt=1;if(Y.wireframe===!0){if(Lt=G.getWireframeAttribute(it),Lt===void 0)return;Bt=2}const Xt=it.drawRange,se=it.attributes.position;let Nt=Xt.start*Bt,ie=(Xt.start+Xt.count)*Bt;St!==null&&(Nt=Math.max(Nt,St.start*Bt),ie=Math.min(ie,(St.start+St.count)*Bt)),Lt!==null?(Nt=Math.max(Nt,0),ie=Math.min(ie,Lt.count)):se!=null&&(Nt=Math.max(Nt,0),ie=Math.min(ie,se.count));const Oe=ie-Nt;if(Oe<0||Oe===1/0)return;bt.setup(j,Y,wt,it,Lt);let Re,Se=et;if(Lt!==null&&(Re=w.get(Lt),Se=ut,Se.setIndex(Re)),j.isMesh)Y.wireframe===!0?(F.setLineWidth(Y.wireframeLinewidth*We()),Se.setMode(V.LINES)):Se.setMode(V.TRIANGLES);else if(j.isLine){let vi=Y.linewidth;vi===void 0&&(vi=1),F.setLineWidth(vi*We()),j.isLineSegments?Se.setMode(V.LINES):j.isLineLoop?Se.setMode(V.LINE_LOOP):Se.setMode(V.LINE_STRIP)}else j.isPoints?Se.setMode(V.POINTS):j.isSprite&&Se.setMode(V.TRIANGLES);if(j.isBatchedMesh)if(ke.get("WEBGL_multi_draw"))Se.renderMultiDraw(j._multiDrawStarts,j._multiDrawCounts,j._multiDrawCount);else{const vi=j._multiDrawStarts,It=j._multiDrawCounts,Ti=j._multiDrawCount,de=Lt?w.get(Lt).bytesPerElement:1,ns=Z.get(Y).currentProgram.getUniforms();for(let _i=0;_i<Ti;_i++)ns.setValue(V,"_gl_DrawID",_i),Se.render(vi[_i]/de,It[_i])}else if(j.isInstancedMesh)Se.renderInstances(Nt,Oe,j.count);else if(it.isInstancedBufferGeometry){const vi=it._maxInstanceCount!==void 0?it._maxInstanceCount:1/0,It=Math.min(it.instanceCount,vi);Se.renderInstances(Nt,Oe,It)}else Se.render(Nt,Oe)};function pc(T,H,it,Y){I!==null&&T.isNodeMaterial&&I.setObject(Y,T),Gt===!0&&J.setState(T,it,!1),T.transparent===!0&&T.side===ki&&T.forceSinglePass===!1?(T.side=Di,T.needsUpdate=!0,ea(T,H,Y),T.side=xs,T.needsUpdate=!0,ea(T,H,Y),T.side=ki):ea(T,H,Y)}this.compile=function(T,H,it=null){it===null&&(it=T),I!==null&&I.renderStart(T,H,it),y=tt.get(it),y.init(H),b.push(y),it.traverseVisible(function(j){j.isLight&&j.layers.test(H.layers)&&(y.pushLight(j),j.castShadow&&y.pushShadow(j))}),T!==it&&T.traverseVisible(function(j){j.isLight&&j.layers.test(H.layers)&&(y.pushLight(j),j.castShadow&&y.pushShadow(j))}),y.setupLights(),I!==null&&I.updateLights(y.state.lightsArray),Qe=this.localClippingEnabled,Gt=J.init(this.clippingPlanes,Qe),Gt===!0&&J.setGlobalState(this.clippingPlanes,H),I!==null&&vt.render(y.state.shadowsArray,it,H);const Y=new Set;return T.traverse(function(j){if(!(j.isMesh||j.isPoints||j.isLine||j.isSprite))return;const St=j.material;if(St)if(Array.isArray(St))for(let Dt=0;Dt<St.length;Dt++){const wt=St[Dt];pc(wt,it,H,j),Y.add(wt)}else pc(St,it,H,j),Y.add(St)}),y=b.pop(),I!==null&&I.renderEnd(),Y},this.compileAsync=function(T,H,it=null){const Y=this.compile(T,H,it);return new Promise(j=>{function St(){if(Y.forEach(function(Dt){const Lt=Z.get(Dt).currentProgram;(Lt===void 0||Lt.isReady())&&Y.delete(Dt)}),Y.size===0){j(T);return}setTimeout(St,10)}ke.get("KHR_parallel_shader_compile")!==null?St():setTimeout(St,10)})};let jo=null;function Sf(T){jo&&jo(T)}function mc(){is.stop()}function gc(){is.start()}const is=new Uu;is.setAnimationLoop(Sf),typeof self<"u"&&is.setContext(self),this.setAnimationLoop=function(T){jo=T,mt.setAnimationLoop(T),T===null?is.stop():is.start()},mt.addEventListener("sessionstart",mc),mt.addEventListener("sessionend",gc),this.render=function(T,H){if(H!==void 0&&H.isCamera!==!0){me("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;I!==null&&I.renderStart(T,H);const it=mt.enabled===!0&&mt.isPresenting===!0,Y=R!==null&&($===null||it)&&R.begin(L,$);if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),H.parent===null&&H.matrixWorldAutoUpdate===!0&&H.updateMatrixWorld(),mt.enabled===!0&&mt.isPresenting===!0&&(R===null||R.isCompositing()===!1)&&(mt.cameraAutoUpdate===!0&&mt.updateCamera(H),H=mt.getCamera()),T.isScene===!0&&T.onBeforeRender(L,T,H,$),y=tt.get(T,b.length),y.init(H),y.state.textureUnits=ft.getTextureUnits(),b.push(y),ge.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),H.isArrayCamera?Ee.setFromArrayCamera(H):gt.setFromProjectionMatrix(ge,on,H.reversedDepth),Qe=this.localClippingEnabled,Gt=J.init(this.clippingPlanes,Qe),A=ht.get(T,x.length),A.init(),x.push(A),this.info.render.frame++,mt.enabled===!0&&mt.isPresenting===!0){const Dt=L.xr.getDepthSensingMesh();Dt!==null&&Zo(Dt,H,-1/0,L.sortObjects)}Zo(T,H,0,L.sortObjects),A.finish(),I!==null&&I.updateLights(y.state.lightsArray),L.sortObjects===!0&&A.sort(yt,Wt),Ae=mt.enabled===!1||mt.isPresenting===!1||mt.hasDepthSensing()===!1,Ae&&Et.addToRenderList(A,T),this.info.autoReset===!0&&this.info.reset(),Gt===!0&&J.beginShadows();const j=y.state.shadowsArray;if(vt.render(j,T,H),Gt===!0&&J.endShadows(),(Y&&R.hasRenderPass())===!1){const Dt=A.opaque,wt=A.transmissive;if(y.setupLights(),H.isArrayCamera){const Lt=H.cameras;if(wt.length>0)for(let Bt=0,Xt=Lt.length;Bt<Xt;Bt++){const se=Lt[Bt];vc(Dt,wt,T,se)}Ae&&Et.render(T);for(let Bt=0,Xt=Lt.length;Bt<Xt;Bt++){const se=Lt[Bt];xc(A,T,se,se.viewport)}}else wt.length>0&&vc(Dt,wt,T,H),Ae&&Et.render(T),xc(A,T,H)}$!==null&&O===0&&(ft.updateMultisampleRenderTarget($),ft.updateRenderTargetMipmap($)),Y&&R.end(L),T.isScene===!0&&T.onAfterRender(L,T,H),bt.resetDefaultState(),U=-1,Q=null,b.pop(),b.length>0?(y=b[b.length-1],ft.setTextureUnits(y.state.textureUnits),Gt===!0&&J.setGlobalState(L.clippingPlanes,y.state.camera)):y=null,x.pop(),x.length>0?A=x[x.length-1]:A=null,I!==null&&I.renderEnd()};function Zo(T,H,it,Y){if(T.visible===!1)return;if(T.layers.test(H.layers)){if(T.isGroup)it=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(H);else if(T.isLight)y.pushLight(T),T.castShadow&&y.pushShadow(T);else if(T.isSprite){const Dt=H.isArrayCamera?Ee:gt;if(!T.frustumCulled||T.intersectsFrustum(Dt)){Y&&Fe.setFromMatrixPosition(T.matrixWorld).applyMatrix4(ge);const wt=st.update(T),Lt=T.material;Lt.visible&&A.push(T,wt,Lt,it,Fe.z,null,H)}}else if(T.isMesh||T.isLine||T.isPoints){const Dt=H.isArrayCamera?Ee:gt;if(!T.frustumCulled||T.intersectsFrustum(Dt)){const wt=st.update(T),Lt=T.material;if(Y&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),Fe.copy(T.boundingSphere.center)):(wt.boundingSphere===null&&wt.computeBoundingSphere(),Fe.copy(wt.boundingSphere.center)),Fe.applyMatrix4(T.matrixWorld).applyMatrix4(ge)),Array.isArray(Lt)){const Bt=wt.groups;for(let Xt=0,se=Bt.length;Xt<se;Xt++){const Nt=Bt[Xt],ie=Lt[Nt.materialIndex];ie&&ie.visible&&A.push(T,wt,ie,it,Fe.z,Nt,H)}}else Lt.visible&&A.push(T,wt,Lt,it,Fe.z,null,H)}}}const St=T.children;for(let Dt=0,wt=St.length;Dt<wt;Dt++)Zo(St[Dt],H,it,Y)}function xc(T,H,it,Y){const{opaque:j,transmissive:St,transparent:Dt}=T;y.setupLightsView(it),Gt===!0&&J.setGlobalState(L.clippingPlanes,it),Y&&F.viewport(_t.copy(Y)),j.length>0&&Pa(j,H,it),St.length>0&&Pa(St,H,it),Dt.length>0&&Pa(Dt,H,it),F.buffers.depth.setTest(!0),F.buffers.depth.setMask(!0),F.buffers.color.setMask(!0),F.setPolygonOffset(!1)}function vc(T,H,it,Y){if((it.isScene===!0?it.overrideMaterial:null)!==null)return;if(y.state.transmissionRenderTarget[Y.id]===void 0){const Nt=ke.has("EXT_color_buffer_half_float")||ke.has("EXT_color_buffer_float");y.state.transmissionRenderTarget[Y.id]=new zi(1,1,{generateMipmaps:!0,type:Nt?qi:Wi,minFilter:ts,samples:Math.max(4,B.samples),stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:re.workingColorSpace})}const St=y.state.transmissionRenderTarget[Y.id],Dt=Y.viewport||_t;St.setSize(Dt.z*L.transmissionResolutionScale,Dt.w*L.transmissionResolutionScale);const wt=L.getRenderTarget(),Lt=L.getActiveCubeFace(),Bt=L.getActiveMipmapLevel();L.setRenderTarget(St),L.getClearColor(z),nt=L.getClearAlpha(),nt<1&&L.setClearColor(16777215,.5),L.clear(),Ae&&Et.render(it);const Xt=L.toneMapping;L.toneMapping=_n;const se=Y.viewport;if(Y.viewport!==void 0&&(Y.viewport=void 0),y.setupLightsView(Y),Gt===!0&&J.setGlobalState(L.clippingPlanes,Y),Pa(T,it,Y),ft.updateMultisampleRenderTarget(St),ft.updateRenderTargetMipmap(St),ke.has("WEBGL_multisampled_render_to_texture")===!1){let Nt=!1;for(let ie=0,Oe=H.length;ie<Oe;ie++){const Re=H[ie],{object:Se,geometry:vi,material:It,group:Ti}=Re;if(It.side===ki&&Se.layers.test(Y.layers)){const de=It.side;It.side=Di,It.needsUpdate=!0,_c(Se,it,Y,vi,It,Ti),It.side=de,It.needsUpdate=!0,Nt=!0}}Nt===!0&&(ft.updateMultisampleRenderTarget(St),ft.updateRenderTargetMipmap(St))}L.setRenderTarget(wt,Lt,Bt),L.setClearColor(z,nt),se!==void 0&&(Y.viewport=se),L.toneMapping=Xt}function Pa(T,H,it){const Y=H.isScene===!0?H.overrideMaterial:null;for(let j=0,St=T.length;j<St;j++){const Dt=T[j],{object:wt,geometry:Lt,group:Bt}=Dt;let Xt=Dt.material;Xt.allowOverride===!0&&Y!==null&&(Xt=Y),wt.layers.test(it.layers)&&_c(wt,H,it,Lt,Xt,Bt)}}function _c(T,H,it,Y,j,St){I!==null&&j.isNodeMaterial&&I.setObject(T,j),T.onBeforeRender(L,H,it,Y,j,St),T.modelViewMatrix.multiplyMatrices(it.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),j.onBeforeRender(L,H,it,Y,T,St),j.transparent===!0&&j.side===ki&&j.forceSinglePass===!1?(j.side=Di,j.needsUpdate=!0,L.renderBufferDirect(it,H,Y,j,T,St),j.side=xs,j.needsUpdate=!0,L.renderBufferDirect(it,H,Y,j,T,St),j.side=ki):L.renderBufferDirect(it,H,Y,j,T,St),T.onAfterRender(L,H,it,Y,j,St)}function Mc(T){let H=0;for(const it of T)it.texture!==null&&H++;return H}function ea(T,H,it){H.isScene!==!0&&(H=ti);const Y=Z.get(T),j=y.state.lights,St=y.state.shadowsArray,Dt=j.state.version,wt=K.getParameters(T,j.state,St,H,it,y.state.lightProbeGridArray),Lt=K.getProgramCacheKey(wt);let Bt=Y.programs;Y.environment=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?H.environment:null,Y.fog=H.fog;const Xt=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap;Y.envMap=E.get(T.envMap||Y.environment,Xt),Y.envMapRotation=Y.environment!==null&&T.envMap===null?H.environmentRotation:T.envMapRotation,Bt===void 0&&(T.addEventListener("dispose",Qt),Bt=new Map,Y.programs=Bt,Y.programVariants=new Map);let se=Bt.get(Lt);if(se!==void 0){if(Y.currentProgram===se&&Y.lightsStateVersion===Dt)return yc(T,wt),se}else wt.uniforms=K.getUniforms(T),I!==null&&T.isNodeMaterial&&I.build(T,it,wt),T.onBeforeCompile(wt,L),se=K.acquireProgram(wt,Lt),Bt.set(Lt,se),Y.uniforms=wt.uniforms;const Nt=Y.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Nt.clippingPlanes=J.uniform),yc(T,wt),Y.needsLights=Af(T),Y.lightsStateVersion=Dt,Y.needsLights&&(Nt.ambientLightColor.value=j.state.ambient,Nt.sunLights.value=j.state.sun,Nt.sunLightShadows.value=j.state.sunShadow,Nt.directionalLights.value=j.state.directional,Nt.directionalLightShadows.value=j.state.directionalShadow,Nt.spotLights.value=j.state.spot,Nt.spotLightShadows.value=j.state.spotShadow,Nt.rectAreaLights.value=j.state.rectArea,Nt.ltc_1.value=j.state.rectAreaLTC1,Nt.ltc_2.value=j.state.rectAreaLTC2,Nt.pointLights.value=j.state.point,Nt.pointLightShadows.value=j.state.pointShadow,Nt.hemisphereLights.value=j.state.hemi,Nt.sunShadowMatrix.value=j.state.sunShadowMatrix,Nt.sunShadowCascade.value=j.state.sunShadowCascade,Nt.directionalShadowMatrix.value=j.state.directionalShadowMatrix,Nt.spotLightMatrix.value=j.state.spotLightMatrix,Nt.spotLightMap.value=j.state.spotLightMap,Nt.pointShadowMatrix.value=j.state.pointShadowMatrix),Y.numLightProbeGrids=Mc(y.state.lightProbeGridArray),Y.currentProgram=se,Y.uniformsList=null,se}function wf(T,H,it,Y,j){const St=Z.get(T),Dt=St.currentProgram.id+","+Y+","+j;let wt=St.programVariants.get(Dt);return wt===void 0?(wt=ea(T,H,it),St.programVariants.set(Dt,wt)):(St.currentProgram=wt,St.uniformsList=null,St.outputColorSpace=Y,St.toneMapping=j),wt}function bc(T){if(T.uniformsList===null){const H=T.currentProgram.getUniforms();T.uniformsList=Ao.seqWithValue(H.seq,T.uniforms)}return T.uniformsList}function yc(T,H){const it=Z.get(T);it.outputColorSpace=H.outputColorSpace,it.batching=H.batching,it.batchingColor=H.batchingColor,it.instancing=H.instancing,it.instancingColor=H.instancingColor,it.instancingMorph=H.instancingMorph,it.skinning=H.skinning,it.morphTargets=H.morphTargets,it.morphNormals=H.morphNormals,it.morphColors=H.morphColors,it.morphTargetsCount=H.morphTargetsCount,it.numClippingPlanes=H.numClippingPlanes,it.numIntersection=H.numClipIntersection,it.vertexAlphas=H.vertexAlphas,it.vertexTangents=H.vertexTangents,it.toneMapping=H.toneMapping}function Tf(T,H,it,Y,j){H.isScene!==!0&&(H=ti),ft.resetTextureUnits();const St=H.fog,Dt=Y.isMeshStandardMaterial||Y.isMeshLambertMaterial||Y.isMeshPhongMaterial?H.environment:null,wt=$===null?L.outputColorSpace:$.isXRRenderTarget===!0?$.texture.colorSpace:re.workingColorSpace,Lt=Y.isMeshStandardMaterial||Y.isMeshLambertMaterial&&!Y.envMap||Y.isMeshPhongMaterial&&!Y.envMap,Bt=E.get(Y.envMap||Dt,Lt),Xt=Y.vertexColors===!0&&!!it.attributes.color&&it.attributes.color.itemSize===4,se=!!it.attributes.tangent&&(!!Y.normalMap||Y.anisotropy>0),Nt=!!it.morphAttributes.position,ie=!!it.morphAttributes.normal,Oe=!!it.morphAttributes.color;let Re=_n;Y.toneMapped&&($===null||$.isXRRenderTarget===!0)&&(Re=L.toneMapping);const Se=it.morphAttributes.position||it.morphAttributes.normal||it.morphAttributes.color,vi=Se!==void 0?Se.length:0,It=Z.get(Y),Ti=y.state.lights;if(Gt===!0&&(Qe===!0||T!==Q)){const Le=T===Q&&Y.id===U;J.setState(Y,T,Le)}let de=!1,ns=!1;Y.version===It.__version?It.needsLights&&It.lightsStateVersion!==Ti.state.version||j.isBatchedMesh&&It.batching===!1||!j.isBatchedMesh&&It.batching===!0||j.isBatchedMesh&&It.batchingColor===!0&&j._colorsTexture===null||j.isBatchedMesh&&It.batchingColor===!1&&j._colorsTexture!==null||j.isInstancedMesh&&It.instancing===!1||!j.isInstancedMesh&&It.instancing===!0||j.isSkinnedMesh&&It.skinning===!1||!j.isSkinnedMesh&&It.skinning===!0||j.isInstancedMesh&&It.instancingColor===!0&&j.instanceColor===null||j.isInstancedMesh&&It.instancingColor===!1&&j.instanceColor!==null||j.isInstancedMesh&&It.instancingMorph===!0&&j.morphTexture===null||j.isInstancedMesh&&It.instancingMorph===!1&&j.morphTexture!==null||It.envMap!==Bt||Y.fog===!0&&It.fog!==St||It.numClippingPlanes!==void 0&&(It.numClippingPlanes!==J.numPlanes||It.numIntersection!==J.numIntersection)||It.vertexAlphas!==Xt||It.vertexTangents!==se||It.morphTargets!==Nt||It.morphNormals!==ie||It.morphColors!==Oe||It.morphTargetsCount!==vi||It.numLightProbeGrids!==Mc(y.state.lightProbeGridArray)?de=!0:(It.outputColorSpace!==wt||It.toneMapping!==Re)&&(ns=!0):(de=!0,It.__version=Y.version);let _i=It.currentProgram;(de===!0||ns===!0)&&(_i=ns===!0?wf(Y,H,j,wt,Re):ea(Y,H,j),I&&Y.isNodeMaterial&&I.onUpdateProgram(Y,_i,It));let za=!1,Hn=!1,ss=!1;const he=_i.getUniforms(),ri=It.uniforms;if(F.useProgram(_i.program)&&(za=!0,Hn=!0,ss=!0),Y.id!==U&&(U=Y.id,Hn=!0),za||Q!==T){F.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),he.setValue(V,"projectionMatrix",T.projectionMatrix),he.setValue(V,"viewMatrix",T.matrixWorldInverse);const ei=he.map.cameraPosition;ei!==void 0&&ei.setValue(V,xi.setFromMatrixPosition(T.matrixWorld)),B.logarithmicDepthBuffer&&he.setValue(V,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(Y.isMeshPhongMaterial||Y.isMeshToonMaterial||Y.isMeshLambertMaterial||Y.isMeshBasicMaterial||Y.isMeshStandardMaterial||Y.isShaderMaterial)&&he.setValue(V,"isOrthographic",T.isOrthographicCamera===!0),Q!==T&&(Q=T,Hn=!0,ss=!0)}if(It.needsLights&&(Ti.state.sunShadowMap.length>0&&he.setValue(V,"sunShadowMap",Ti.state.sunShadowMap,ft),Ti.state.directionalShadowMap.length>0&&he.setValue(V,"directionalShadowMap",Ti.state.directionalShadowMap,ft),Ti.state.spotShadowMap.length>0&&he.setValue(V,"spotShadowMap",Ti.state.spotShadowMap,ft),Ti.state.pointShadowMap.length>0&&he.setValue(V,"pointShadowMap",Ti.state.pointShadowMap,ft)),j.isSkinnedMesh){he.setOptional(V,j,"bindMatrix"),he.setOptional(V,j,"bindMatrixInverse");const Le=j.skeleton;Le&&(Le.boneTexture===null&&Le.computeBoneTexture(),he.setValue(V,"boneTexture",Le.boneTexture,ft))}j.isBatchedMesh&&(he.setOptional(V,j,"batchingTexture"),he.setValue(V,"batchingTexture",j._matricesTexture,ft),he.setOptional(V,j,"batchingIdTexture"),he.setValue(V,"batchingIdTexture",j._indirectTexture,ft),he.setOptional(V,j,"batchingColorTexture"),j._colorsTexture!==null&&he.setValue(V,"batchingColorTexture",j._colorsTexture,ft));const $i=it.morphAttributes;if(($i.position!==void 0||$i.normal!==void 0||$i.color!==void 0)&&D.update(j,it,_i),(Hn||It.receiveShadow!==j.receiveShadow)&&(It.receiveShadow=j.receiveShadow,he.setValue(V,"receiveShadow",j.receiveShadow)),(Y.isMeshStandardMaterial||Y.isMeshLambertMaterial||Y.isMeshPhongMaterial)&&Y.envMap===null&&H.environment!==null&&(ri.envMapIntensity.value=H.environmentIntensity),ri.dfgLUT!==void 0&&(ri.dfgLUT.value=Wg()),Hn){if(he.setValue(V,"toneMappingExposure",L.toneMappingExposure),It.needsLights&&Ef(ri,ss),St&&Y.fog===!0&&ct.refreshFogUniforms(ri,St),ct.refreshMaterialUniforms(ri,Y,dt,Mt,y.state.transmissionRenderTarget[T.id]),It.needsLights&&It.numLightProbeGrids>0){const Le=S;let ei=0;for(const ln of y.state.lightProbeGridArray)ln.texture!==null&&(Le.textures[ei]=ln.texture,Le.min[ei]=ln.boundingBox.min,Le.max[ei]=ln.boundingBox.max,Le.resolution[ei]=ln.resolution,Le.intensity[ei]=ln.intensity,ei++);for(const ln in Le)Le[ln].length=ei;ri.probesSH.value=Le.textures,ri.probesMin.value=Le.min,ri.probesMax.value=Le.max,ri.probesResolution.value=Le.resolution,ri.probesIntensity.value=Le.intensity}Ao.upload(V,bc(It),ri,ft)}if(Y.isShaderMaterial&&Y.uniformsNeedUpdate===!0&&(Ao.upload(V,bc(It),ri,ft),Y.uniformsNeedUpdate=!1),Y.isSpriteMaterial&&he.setValue(V,"center",j.center),he.setValue(V,"modelViewMatrix",j.modelViewMatrix),he.setValue(V,"normalMatrix",j.normalMatrix),he.setValue(V,"modelMatrix",j.matrixWorld),Y.uniformsGroups!==void 0){const Le=Y.uniformsGroups;for(let ei=0,ln=Le.length;ei<ln;ei++){const wc=Le[ei];Rt.update(wc,_i),Rt.bind(wc,_i)}}return _i}function Ef(T,H){T.ambientLightColor.needsUpdate=H,T.sunLights.needsUpdate=H,T.sunLightShadows.needsUpdate=H,T.directionalLights.needsUpdate=H,T.directionalLightShadows.needsUpdate=H,T.pointLights.needsUpdate=H,T.pointLightShadows.needsUpdate=H,T.spotLights.needsUpdate=H,T.spotLightShadows.needsUpdate=H,T.rectAreaLights.needsUpdate=H,T.hemisphereLights.needsUpdate=H}function Af(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return X},this.getActiveMipmapLevel=function(){return O},this.getRenderTarget=function(){return $},this.setRenderTargetTextures=function(T,H,it){const Y=Z.get(T);Y.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,Y.__autoAllocateDepthBuffer===!1&&(Y.__useRenderToTexture=!1),Z.get(T.texture).__webglTexture=H,Z.get(T.depthTexture).__webglTexture=Y.__autoAllocateDepthBuffer?void 0:it,Y.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,H){const it=Z.get(T);it.__webglFramebuffer=H,it.__useDefaultFramebuffer=H===void 0},this.setRenderTarget=function(T,H=0,it=0){$=T,X=H,O=it;let Y=null,j=!1,St=!1;if(T){const wt=Z.get(T);if(wt.__useDefaultFramebuffer!==void 0){F.bindFramebuffer(V.FRAMEBUFFER,wt.__webglFramebuffer),_t.copy(T.viewport),ot.copy(T.scissor),at=T.scissorTest,F.viewport(_t),F.scissor(ot),F.setScissorTest(at),U=-1;return}else if(wt.__webglFramebuffer===void 0)ft.setupRenderTarget(T);else if(wt.__hasExternalTextures)ft.rebindTextures(T,Z.get(T.texture).__webglTexture,Z.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){const Xt=T.depthTexture;if(wt.__boundDepthTexture!==Xt){if(Xt!==null&&Z.has(Xt)&&(T.width!==Xt.image.width||T.height!==Xt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ft.setupDepthRenderbuffer(T)}}const Lt=T.texture;(Lt.isData3DTexture||Lt.isDataArrayTexture||Lt.isCompressedArrayTexture)&&(St=!0);const Bt=Z.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Bt[H])?Y=Bt[H][it]:Y=Bt[H],j=!0):T.samples>0&&ft.useMultisampledRTT(T)===!1?Y=Z.get(T).__webglMultisampledFramebuffer:Array.isArray(Bt)?Y=Bt[it]:Y=Bt,_t.copy(T.viewport),ot.copy(T.scissor),at=T.scissorTest}else _t.copy(At).multiplyScalar(dt).round(),ot.copy(Yt).multiplyScalar(dt).round(),at=qt;if(it!==0&&(Y=C),F.bindFramebuffer(V.FRAMEBUFFER,Y)&&F.drawBuffers(T,Y),F.viewport(_t),F.scissor(ot),F.setScissorTest(at),j){const wt=Z.get(T.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_CUBE_MAP_POSITIVE_X+H,wt.__webglTexture,it)}else if(St){const wt=H;for(let Lt=0;Lt<T.textures.length;Lt++){const Bt=Z.get(T.textures[Lt]);V.framebufferTextureLayer(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0+Lt,Bt.__webglTexture,it,wt)}}else if(T!==null&&it!==0){const wt=Z.get(T.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,wt.__webglTexture,it)}U=-1};function Sc(T){const H=Z.get(T);return(H.__readFormat!==T.format||H.__readType!==T.type)&&(H.__readFormat=T.format,H.__readType=T.type,H.__formatReadable=B.textureFormatReadable(T.format),H.__typeReadable=B.textureTypeReadable(T.type)),H}this.readRenderTargetPixels=function(T,H,it,Y,j,St,Dt,wt=0){if(!(T&&T.isWebGLRenderTarget)){me("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Lt=Z.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Dt!==void 0&&(Lt=Lt[Dt]),Array.isArray(Lt)&&(Lt=Lt[0]),Lt){const Bt=F.getBoundFramebuffer(V.READ_FRAMEBUFFER);F.bindFramebuffer(V.READ_FRAMEBUFFER,Lt);try{const Xt=T.textures[wt],se=Xt.format,Nt=Xt.type;T.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+wt);const ie=Sc(Xt);if(ie.__formatReadable===!1){me("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ie.__typeReadable===!1){me("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}H>=0&&H<=T.width-Y&&it>=0&&it<=T.height-j&&V.readPixels(H,it,Y,j,xt.convert(se),xt.convert(Nt),St)}finally{F.bindFramebuffer(V.READ_FRAMEBUFFER,Bt)}}},this.readRenderTargetPixelsAsync=async function(T,H,it,Y,j,St,Dt,wt=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Lt=Z.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Dt!==void 0&&(Lt=Lt[Dt]),Array.isArray(Lt)&&(Lt=Lt[0]),Lt)if(H>=0&&H<=T.width-Y&&it>=0&&it<=T.height-j){const Bt=F.getBoundFramebuffer(V.READ_FRAMEBUFFER);F.bindFramebuffer(V.READ_FRAMEBUFFER,Lt);const Xt=T.textures[wt],se=Xt.format,Nt=Xt.type;T.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+wt);const ie=Sc(Xt);if(ie.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ie.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Oe=V.createBuffer();V.bindBuffer(V.PIXEL_PACK_BUFFER,Oe),V.bufferData(V.PIXEL_PACK_BUFFER,St.byteLength,V.STREAM_READ),V.readPixels(H,it,Y,j,xt.convert(se),xt.convert(Nt),0),V.bindBuffer(V.PIXEL_PACK_BUFFER,null),F.bindFramebuffer(V.READ_FRAMEBUFFER,Bt);const Re=V.fenceSync(V.SYNC_GPU_COMMANDS_COMPLETE,0);return V.flush(),await cd(V,Re,4),V.bindBuffer(V.PIXEL_PACK_BUFFER,Oe),V.getBufferSubData(V.PIXEL_PACK_BUFFER,0,St),V.bindBuffer(V.PIXEL_PACK_BUFFER,null),V.deleteBuffer(Oe),V.deleteSync(Re),St}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,H=null,it=0){const Y=Math.pow(2,-it),j=Math.floor(T.image.width*Y),St=Math.floor(T.image.height*Y),Dt=H!==null?H.x:0,wt=H!==null?H.y:0;ft.setTexture2D(T,0),F.activeTexture(V.TEXTURE0),V.copyTexSubImage2D(V.TEXTURE_2D,it,0,0,Dt,wt,j,St),F.unbindTexture()},this.copyTextureToTexture=function(T,H,it=null,Y=null,j=0,St=0){let Dt,wt,Lt,Bt,Xt,se,Nt,ie,Oe;const Re=T.isCompressedTexture?T.mipmaps[St]:T.image;if(it!==null)Dt=it.max.x-it.min.x,wt=it.max.y-it.min.y,Lt=it.isBox3?it.max.z-it.min.z:1,Bt=it.min.x,Xt=it.min.y,se=it.isBox3?it.min.z:0;else{const he=Math.pow(2,-j);Dt=Math.floor(T.width*he),wt=Math.floor(T.height*he),T.isDataArrayTexture?Lt=Re.depth:T.isData3DTexture?Lt=Math.floor(Re.depth*he):Lt=1,Bt=0,Xt=0,se=0}Y!==null?(Nt=Y.x,ie=Y.y,Oe=Y.z):(Nt=0,ie=0,Oe=0);const Se=xt.convert(H.format),vi=xt.convert(H.type);let It;H.isData3DTexture?(ft.setTexture3D(H,0),It=V.TEXTURE_3D):H.isDataArrayTexture||H.isCompressedArrayTexture?(ft.setTexture2DArray(H,0),It=V.TEXTURE_2D_ARRAY):(ft.setTexture2D(H,0),It=V.TEXTURE_2D),F.activeTexture(V.TEXTURE0),F.pixelStorei(V.UNPACK_FLIP_Y_WEBGL,H.flipY),F.pixelStorei(V.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),F.pixelStorei(V.UNPACK_ALIGNMENT,H.unpackAlignment);const Ti=F.getParameter(V.UNPACK_ROW_LENGTH),de=F.getParameter(V.UNPACK_IMAGE_HEIGHT),ns=F.getParameter(V.UNPACK_SKIP_PIXELS),_i=F.getParameter(V.UNPACK_SKIP_ROWS),za=F.getParameter(V.UNPACK_SKIP_IMAGES);F.pixelStorei(V.UNPACK_ROW_LENGTH,Re.width),F.pixelStorei(V.UNPACK_IMAGE_HEIGHT,Re.height),F.pixelStorei(V.UNPACK_SKIP_PIXELS,Bt),F.pixelStorei(V.UNPACK_SKIP_ROWS,Xt),F.pixelStorei(V.UNPACK_SKIP_IMAGES,se);const Hn=T.isDataArrayTexture||T.isData3DTexture,ss=H.isDataArrayTexture||H.isData3DTexture;if(T.isDepthTexture){const he=Z.get(T),ri=Z.get(H),$i=Z.get(he.__renderTarget),Le=Z.get(ri.__renderTarget);F.bindFramebuffer(V.READ_FRAMEBUFFER,$i.__webglFramebuffer),F.bindFramebuffer(V.DRAW_FRAMEBUFFER,Le.__webglFramebuffer);for(let ei=0;ei<Lt;ei++)Hn&&(V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,Z.get(T).__webglTexture,j,se+ei),V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,Z.get(H).__webglTexture,St,Oe+ei)),V.blitFramebuffer(Bt,Xt,Bt+Dt,Xt+wt,Nt,ie,Nt+Dt,ie+wt,V.DEPTH_BUFFER_BIT,V.NEAREST);F.bindFramebuffer(V.READ_FRAMEBUFFER,null),F.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else if(j!==0||T.isRenderTargetTexture||Z.has(T)){const he=Z.get(T),ri=Z.get(H);F.bindFramebuffer(V.READ_FRAMEBUFFER,k),F.bindFramebuffer(V.DRAW_FRAMEBUFFER,N);for(let $i=0;$i<Lt;$i++)Hn?V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,he.__webglTexture,j,se+$i):V.framebufferTexture2D(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,he.__webglTexture,j),ss?V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,ri.__webglTexture,St,Oe+$i):V.framebufferTexture2D(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,ri.__webglTexture,St),j!==0?V.blitFramebuffer(Bt,Xt,Bt+Dt,Xt+wt,Nt,ie,Nt+Dt,ie+wt,V.COLOR_BUFFER_BIT,V.NEAREST):ss?V.copyTexSubImage3D(It,St,Nt,ie,Oe+$i,Bt,Xt,Dt,wt):V.copyTexSubImage2D(It,St,Nt,ie,Bt,Xt,Dt,wt);F.bindFramebuffer(V.READ_FRAMEBUFFER,null),F.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else ss?T.isDataTexture||T.isData3DTexture?V.texSubImage3D(It,St,Nt,ie,Oe,Dt,wt,Lt,Se,vi,Re.data):H.isCompressedArrayTexture?V.compressedTexSubImage3D(It,St,Nt,ie,Oe,Re.width,Re.height,Lt,Se,Re.data):V.texSubImage3D(It,St,Nt,ie,Oe,Dt,wt,Lt,Se,vi,Re):T.isDataTexture?V.texSubImage2D(V.TEXTURE_2D,St,Nt,ie,Dt,wt,Se,vi,Re.data):T.isCompressedTexture?V.compressedTexSubImage2D(V.TEXTURE_2D,St,Nt,ie,Re.width,Re.height,Se,Re.data):V.texSubImage2D(V.TEXTURE_2D,St,Nt,ie,Dt,wt,Se,vi,Re);F.pixelStorei(V.UNPACK_ROW_LENGTH,Ti),F.pixelStorei(V.UNPACK_IMAGE_HEIGHT,de),F.pixelStorei(V.UNPACK_SKIP_PIXELS,ns),F.pixelStorei(V.UNPACK_SKIP_ROWS,_i),F.pixelStorei(V.UNPACK_SKIP_IMAGES,za),St===0&&H.generateMipmaps===!0&&H.mipmapsAutoUpdate===!0&&V.generateMipmap(It),F.unbindTexture()},this.initRenderTarget=function(T){Z.get(T).__webglFramebuffer===void 0&&ft.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?ft.setTextureCube(T,0):T.isData3DTexture?ft.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?ft.setTexture2DArray(T,0):ft.setTexture2D(T,0),F.unbindTexture()},this.resetState=function(){X=0,O=0,$=null,F.reset(),bt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return on}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=re._getDrawingBufferColorSpace(t),e.unpackColorSpace=re._getUnpackColorSpace()}}const fi={mobile:/iPhone|iPad|Android|Mobile/i.test(navigator.userAgent)||navigator.maxTouchPoints>1&&/Mac/.test(navigator.userAgent)},Lh=new URLSearchParams(location.search);function Xg(i){const t=Lh.get("q")?+Lh.get("q"):fi.mobile?1:2;return Object.assign(fi,[{px:6e5,grass:.35,sN:1024,sF:2048,msaa:0,lod:42,view:420},{px:105e4,grass:.62,sN:1536,sF:2048,msaa:4,lod:62,view:650},{px:22e5,grass:1,sN:2048,sF:4096,msaa:4,lod:100,view:900}][t]),fi.level=t,fi}const Fs=(i,t,e)=>new ue(i,t,e),Ot={uTime:{value:0},uSun:{value:new W(-.9,.3,.3).normalize()},uSunC:{value:Fs(3,2.2,1.3)},uSky:{value:Fs(.4,.5,.7)},uGnd:{value:Fs(.3,.25,.15)},uFogA:{value:Fs(.5,.62,.78)},uFogB:{value:Fs(1.3,.95,.6)},uFogD:{value:.0032},uFogH:{value:.5},uZen:{value:Fs(.16,.3,.6)},uShN:{value:null},uShF:{value:null},uMN:{value:new Kt},uMF:{value:new Kt},uShT:{value:new ee(1/2048,1/4096)},uCam:{value:new W},uNight:{value:0},uWind:{value:1},uLamp:{value:Array.from({length:6},()=>new le(0,-999,0,0))},uPush:{value:Array.from({length:6},()=>new le(0,-999,0,0))}},va=(i={})=>Object.assign({},Ot,i),_a=`
precision highp float; precision highp sampler2DShadow;
uniform float uTime,uFogD,uFogH,uNight; uniform vec3 uSun,uSunC,uSky,uGnd,uFogA,uFogB,uZen,uCam; uniform sampler2DShadow uShN,uShF; uniform mat4 uMN,uMF; uniform vec2 uShT; uniform vec4 uLamp[6];
float h11(float p){ p=fract(p*.1031); p*=p+33.33; p*=p+p; return fract(p); }
float h21(vec2 p){ vec3 q=fract(vec3(p.xyx)*.1031); q+=dot(q,q.yzx+33.33); return fract((q.x+q.y)*q.z); }
float h31(vec3 p){ p=fract(p*.1031); p+=dot(p,p.zyx+31.32); return fract((p.x+p.y)*p.z); }
float vn3(vec3 p){ vec3 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(mix(h31(i),h31(i+vec3(1,0,0)),f.x),mix(h31(i+vec3(0,1,0)),h31(i+vec3(1,1,0)),f.x),f.y),mix(mix(h31(i+vec3(0,0,1)),h31(i+vec3(1,0,1)),f.x),mix(h31(i+vec3(0,1,1)),h31(i+vec3(1,1,1)),f.x),f.y),f.z); }
float vn2(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y); }
float pcf(sampler2DShadow s, vec3 q, float t){ return (texture(s,q+vec3(-t,-t*.4,0.))+texture(s,q+vec3(t*.4,-t,0.))+texture(s,q+vec3(t,t*.4,0.))+texture(s,q+vec3(-t*.4,t,0.)))*.25; }
float shadowAt(vec3 w, vec3 n){ vec3 q=(uMF*vec4(w+n*.35,1.)).xyz; float f=1.; vec2 e=abs(q.xy-.5); if(max(e.x,e.y)<.498&&q.z<1.) f=pcf(uShF,q,uShT.y*1.1);
  q=(uMN*vec4(w+n*.03,1.)).xyz; e=abs(q.xy-.5); float m=max(e.x,e.y); if(m<.495){ float s=pcf(uShN,q,uShT.x*1.1); f=mix(s,f,smoothstep(.38,.49,m)); } return f; }
vec3 lampL(vec3 w, vec3 n){ vec3 c=vec3(0.); if(uNight<.01) return c; for(int i=0;i<6;i++){ vec3 d=uLamp[i].xyz-w; float r2=dot(d,d); c+=vec3(1.7,1.05,.5)*uLamp[i].w*(max(0.,dot(n,normalize(d)))*.75+.25)/(1.+r2*.16); } return c*uNight; }
vec3 light(vec3 w, vec3 n, float ao, float sh, float wrap){ float d=max(0.,(dot(n,uSun)+wrap)/(1.+wrap)); float up=n.y*.5+.5; vec3 v=normalize(uCam-w); vec3 a=mix(uGnd,uSky,smoothstep(.05,.95,up)); float rim=pow(1.-abs(dot(n,v)),3.); return uSunC*d*sh+a*ao+vec3(.34,.32,.31)*max(0.,dot(n,v))*ao*(1.-uNight*.55)+uSky*rim*.35*ao+uFogB*rim*max(0.,dot(-v,uSun))*.8*sh+lampL(w,n); }
vec3 fogC(vec3 v){ float s=max(dot(v,uSun),0.); return mix(uFogA,uFogB,pow(s,4.)*.50+pow(s,24.)*.40); }
vec4 outC(vec3 c, vec3 w){ vec3 v=w-uCam; float d=length(v); float f=1.-exp(-max(0.,d-14.)*uFogD); return vec4(mix(c,fogC(v/max(d,.001)),f*.96), 1./(1.+d*.05)); }
vec3 flatN(vec3 w){ vec3 n=normalize(cross(dFdx(w),dFdy(w))); return dot(n,uCam-w)<0.?-n:n; }
`;function ye(i={}){return new wi({glslVersion:an,side:ki,uniforms:va({uBlush:{value:0},uFlash:{value:new le(1,1,1,0)},uWet:{value:0},uFade:{value:1},uFill:{value:0},...i.uniforms||{}}),defines:i.defines||{},vertexShader:`#include <common>
#include <skinning_pars_vertex>
in vec4 aC; in vec4 aM; out vec3 vC; out vec4 vM; out vec3 vW; out vec3 vP; uniform float uTime; uniform vec3 uCam; ${i.vp||""}
void main(){ vC=aC.rgb; vM=vec4(aM.xyz,aC.a); vec3 transformed=position; vP=position; mat4 M=modelMatrix;
#ifdef USE_INSTANCING
 M=modelMatrix*instanceMatrix; vP+=instanceMatrix[3].xyz;
#endif
#ifdef USE_SKINNING
#include <skinbase_vertex>
#include <skinning_vertex>
#endif
 ${i.v||""} vec4 w=M*vec4(transformed,1.); ${i.vw||""} vW=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }`,fragmentShader:_a+`in vec3 vC; in vec4 vM; in vec3 vW; in vec3 vP; out vec4 oC; uniform float uBlush,uWet,uFade,uFill; uniform vec4 uFlash; ${i.fp||""}
void main(){ if(uFade<.99&&h21(floor(gl_FragCoord.xy))>uFade) discard; vec3 n=flatN(vW); vec3 c=vC; ${i.f||""} float g=vn3(vP*${i.ns||"26."})*.6+vn3(vP*${i.ns||"26."}*2.7)*.4; c*=.90+.20*g; c=mix(c,vec3(.62,.045,.03),vM.z*uBlush);
 float sh=shadowAt(vW,n); vec3 L=light(vW,n,vM.w,sh,${i.wrap||".12"}); vec3 r=c*L; vec3 v=normalize(uCam-vW),hv=normalize(v+uSun); r+=vM.x*(pow(max(0.,dot(n,hv)),46.)*uSunC*sh*1.2+pow(max(0.,dot(reflect(-v,n),normalize(vec3(.3,1.,.2)))),12.)*uSky*.6); r+=c*vM.y*3.2; if(uFill>0.){ float nv=max(0.,dot(n,v)); r+=uFill*(1.-uNight*.6)*(c*vec3(.42,.44,.50)*nv+vec3(.030,.036,.052)*(pow(1.-nv,2.)+.35*max(0.,n.y))); } r=mix(r,uFlash.rgb,uFlash.a); ${i.fe||""} oC=outC(r,vW); }`})}const Yu={zlata:{az:196,el:24,sun:[3.3,2.25,1.25],sky:[.4,.54,.86],gnd:[.34,.27,.16],fa:[.33,.53,.8],fb:[1.3,.86,.46],zen:[.07,.22,.6],fog:.0019,night:0,ex:.86},den:{az:205,el:47,sun:[3,2.75,2.3],sky:[.5,.66,.92],gnd:[.32,.32,.2],fa:[.56,.72,.9],fb:[.95,.95,.88],zen:[.13,.36,.78],fog:.0014,night:0,ex:.8},noc:{az:230,el:32,sun:[.3,.42,.78],sky:[.1,.15,.32],gnd:[.05,.05,.08],fa:[.07,.11,.24],fb:[.22,.26,.44],zen:[.02,.035,.1],fog:.003,night:1,ex:1.5}};class $g{constructor(t){const e=this.r=new qg({canvas:t,antialias:!1,powerPreference:"high-performance",stencil:!1,depth:!1,alpha:!0,premultipliedAlpha:!0});e.outputColorSpace=ka,e.toneMapping=_n,e.autoClear=!1,e.info.autoReset=!1,e.shadowMap.enabled=!1,this.scene=new fr,this.cam=new Vi(55,1,.1,4e3);const n=f=>{const u=new zi(f,f,{minFilter:De,magFilter:De});return u.depthTexture=new bs(f,f,rn),u.depthTexture.compareFunction=Yl,u.depthTexture.minFilter=u.depthTexture.magFilter=Je,u};this.rtN=n(fi.sN),this.rtF=n(Math.min(fi.sF,e.capabilities.maxTextureSize)),Ot.uShN.value=this.rtN.depthTexture,Ot.uShF.value=this.rtF.depthTexture,Ot.uShT.value.set(1/fi.sN,1/this.rtF.width),this.camN=new Eo(-1,1,1,-1,0,1),this.camF=new Eo(-1,1,1,-1,0,1),this.depthMat=new ku({colorWrite:!1,side:ki,polygonOffset:!0,polygonOffsetFactor:1.5,polygonOffsetUnits:3}),this.fsCam=new Eo(-1,1,1,-1,0,1),this.fsq=new fe(new Ii().setAttribute("position",new Ue(new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),3)),null),this.fsq.frustumCulled=!1,this.fss=new fr,this.fss.add(this.fsq);const s="out vec2 vUv; void main(){ vUv=position.xy*.5+.5; gl_Position=vec4(position.xy,0.,1.); }",a="precision highp float; in vec2 vUv; out vec4 o;",o=(f,u)=>new wi({glslVersion:an,vertexShader:s,fragmentShader:a+f,uniforms:u,depthTest:!1,depthWrite:!1}),r=f=>({value:f}),l=()=>r(null),c=()=>r(new ee),h="uniform vec4 dof; float coc(float a){ float d=(1./max(a,1e-4)-1.)/.05; return clamp((d-dof.x)/dof.y,0.,1.)*dof.z; }";this.dof=r(new le(26,150,.8,0)),this.mDown=o(h+"uniform sampler2D t; uniform vec2 px; void main(){ vec4 s=vec4(0.); for(int i=0;i<4;i++){ vec4 a=texture(t,vUv+px*vec2(i%2==0?-1.:1.,i<2?-1.:1.)); float w=coc(a.a)+.004; s+=vec4(min(a.rgb,vec3(9.))*w,w); } o=s*.25; }",{t:l(),px:c(),dof:this.dof}),this.mBright=o("uniform sampler2D t; uniform vec2 px; void main(){ vec4 s=vec4(0.); for(int i=0;i<4;i++) s+=texture(t,vUv+px*vec2(i%2==0?-1.:1.,i<2?-1.:1.))*.25; vec3 k=min(s.rgb,vec3(10.)); float l=max(k.r,max(k.g,k.b)); o=vec4(k*smoothstep(1.0,2.6,l),1.-smoothstep(.004,.03,s.a)); }",{t:l(),px:c()}),this.mBlur=o("uniform sampler2D t; uniform vec2 d; void main(){ vec4 c=texture(t,vUv)*.227; c+=(texture(t,vUv+d*1.385)+texture(t,vUv-d*1.385))*.316; c+=(texture(t,vUv+d*3.231)+texture(t,vUv-d*3.231))*.0703; o=c; }",{t:l(),d:c()}),this.mRays=o("uniform sampler2D t; uniform vec2 s; uniform float k; void main(){ vec2 d=(s-vUv)/14.; vec2 p=vUv+d*fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5453); float a=0.,w=1.; for(int i=0;i<13;i++){ a+=texture(t,p).a*w; w*=.93; p+=d; } vec2 q=(vUv-s)*vec2(1.6,1.); o=vec4(vec3(a/9.*k*exp(-dot(q,q)*2.4)),1.); }",{t:l(),s:c(),k:r(1)}),this.mFinal=o(h+`uniform sampler2D t,b1,b2,ry,f1,f2; uniform vec2 px,asp; uniform float tm,ex,drunk,trip,vig,fade,sat; uniform vec3 rc;
      vec3 tone(vec3 x){ x=max(vec3(0.),x); return clamp((x*(2.43*x+.05))/(x*(2.36*x+.62)+.14),0.,1.); }
      vec4 S(vec2 u){ return texture(t,u); }
      void main(){ vec2 u=vUv; float n=fract(sin(dot(gl_FragCoord.xy+tm*61.,vec2(12.9898,78.233)))*43758.5453);
        if(drunk>.01||trip>.01){ float w=drunk*.011+trip*.018; u+=vec2(sin(u.y*7.+tm*1.7),cos(u.x*6.+tm*1.3))*w; u=.5+(u-.5)*(1.-.06*trip*sin(tm*2.)-.02*drunk); }
        vec4 a=S(u); vec3 c=a.rgb; float k=coc(a.a); vec4 q1=texture(f1,u),q2=texture(f2,u); c=mix(c,q1.rgb/max(q1.a,1e-4),smoothstep(.0,.45,k)); c=mix(c,q2.rgb/max(q2.a,1e-4),smoothstep(.4,1.,k));
        if(drunk>.05){ vec2 o2=vec2(sin(tm*.9),cos(tm*.7)*.5)*.024*drunk; c=mix(c,S(u+o2).rgb,.42*min(1.,drunk*1.4)); }
        c+=texture(b1,u).rgb*.16+texture(b2,u).rgb*.24; c+=texture(ry,u).r*rc;
        if(trip>.01){ float g=tm*.8+u.x*2.5; vec3 h=.5+.5*cos(g+vec3(0.,2.1,4.2)); c=mix(c,c*(.5+h*1.2),trip*.9); }
        c=tone(c*ex); float l=dot(c,vec3(.2126,.7152,.0722)); c=mix(vec3(l),c,sat); c+=vec3(-.012,.0,.022)*(1.-l)*(1.-l); c*=vec3(1.02,1.,.97); c=pow(clamp(c,0.,1.),vec3(1./2.2)); vec2 q=(vUv-.5)*asp; c*=1.-dot(q,q)*vig; c+=(n-.5)*.014; o=vec4(c*fade,1.); }`,{t:l(),b1:l(),b2:l(),ry:l(),f1:l(),f2:l(),px:c(),tm:r(0),ex:r(1),drunk:r(0),trip:r(0),vig:r(.62),fade:r(1),sat:r(1.05),rc:r(new ue(1,.8,.5)),asp:r(new ee(1,1)),dof:this.dof}),this.sun2=new W,this.scaleK=1,this.resize()}time(t){const e=Yu[t],n=e.az*Math.PI/180,s=e.el*Math.PI/180;Ot.uSun.value.set(Math.sin(n)*Math.cos(s),Math.sin(s),-Math.cos(n)*Math.cos(s)),Ot.uSunC.value.setRGB(...e.sun),Ot.uSky.value.setRGB(...e.sky),Ot.uGnd.value.setRGB(...e.gnd),Ot.uFogA.value.setRGB(...e.fa),Ot.uFogB.value.setRGB(...e.fb),Ot.uZen.value.setRGB(...e.zen),Ot.uFogD.value=e.fog,Ot.uNight.value=e.night,this.mFinal.uniforms.ex.value=e.ex,this.tod=t}pass(t,e){this.fsq.material=t,this.r.setRenderTarget(e),this.r.render(this.fss,this.fsCam)}resize(){const t=innerWidth,e=innerHeight,n=Math.min(devicePixelRatio||1,2.5),s=Math.round(t*n),a=Math.round(e*n);this.r.setPixelRatio(1),this.r.setSize(s,a,!1);const o=Math.min(1,Math.sqrt(fi.px*this.scaleK/(s*a))),r=Math.max(320,Math.round(s*o)),l=Math.max(200,Math.round(a*o)),c={type:qi,format:Hi,minFilter:Je,magFilter:Je,depthBuffer:!1,generateMipmaps:!1};["rt","q1","q2","e1","e2","ry","f1","ft","f2","g2"].forEach(f=>this[f]&&this[f].dispose()),this.rt=new zi(r,l,{...c,depthBuffer:!0,samples:fi.msaa});const h=f=>new zi(Math.max(8,r/f|0),Math.max(8,l/f|0),c);this.q1=h(4),this.q2=h(4),this.e1=h(10),this.e2=h(10),this.ry=h(6),this.f1=h(3),this.ft=h(3),this.f2=h(7),this.g2=h(7),this.cam.aspect=t/e,this.baseFov=t>e?52:66,this.cam.fov=this.baseFov,this.cam.updateProjectionMatrix(),this.W=r,this.H=l,this.mFinal.uniforms.asp.value.set(Math.min(1,t/e)*1.1,Math.min(1,e/t)*1.1)}aim(t,e,n,s,a,o){const r=Ot.uSun.value;t.left=-n,t.right=n,t.top=s,t.bottom=-s,t.near=0,t.far=a*2,t.up.set(0,1,0),t.position.copy(e).addScaledVector(r,a),t.lookAt(e),t.updateMatrixWorld(!0);const l=2*n/o.width,c=2*s/o.width,h=new W(1,0,0).applyQuaternion(t.quaternion),f=new W(0,1,0).applyQuaternion(t.quaternion),u=new W().applyMatrix4(t.matrixWorldInverse);t.position.addScaledVector(h,(u.x%l+l)%l).addScaledVector(f,(u.y%c+c)%c),t.updateMatrixWorld(!0),t.matrixWorldInverse.copy(t.matrixWorld).invert(),t.updateProjectionMatrix()}shadow(t,e,n,s,a){const o=this.r;o.setRenderTarget(e),o.clear(!0,!0,!1),this.scene.overrideMaterial=this.depthMat,t.layers.set(s),o.render(this.scene,t),this.scene.overrideMaterial=null,t.layers.set(a),o.render(this.scene,t),n.value.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1).multiply(t.projectionMatrix).multiply(t.matrixWorldInverse)}thumb(t,e=160){const n=this.r,s=new fr,a=new Vi(26,1,.05,50),o=new Bn().setFromObject(t),r=o.getSize(new W),l=o.getCenter(new W),c=Math.max(r.x,r.y,r.z)*.5*1.25;s.add(t);const h=c/Math.sin(13*Math.PI/180)*.92;a.position.set(l.x+h*.52,l.y+h*.42,l.z+h*.76),a.lookAt(l),a.updateMatrixWorld();const f=Ot.uCam.value.clone(),u=Ot.uFogD.value,p=Ot.uSun.value.clone(),g=Ot.uNight.value,v=Ot.uSunC.value.clone(),m=Ot.uSky.value.clone();Ot.uCam.value.copy(a.position),Ot.uFogD.value=0,Ot.uNight.value=0,Ot.uSun.value.set(.55,.75,.5).normalize(),Ot.uSunC.value.setRGB(2.6,2.4,2.1),Ot.uSky.value.setRGB(.6,.66,.8);const d=Ot.uMF.value.clone(),_=Ot.uMN.value.clone();Ot.uMF.value.makeTranslation(9,9,9),Ot.uMN.value.makeTranslation(9,9,9),this.rtT||=new zi(e,e,{type:qi,samples:4}),this.mTh||=new wi({glslVersion:an,vertexShader:"out vec2 vUv; void main(){ vUv=position.xy*.5+.5; gl_Position=vec4(position.xy,0.,1.); }",fragmentShader:"precision highp float; in vec2 vUv; out vec4 o; uniform sampler2D t; void main(){ vec4 a=texture(t,vUv); float k=clamp(a.a*1.6,0.,1.); vec3 c=a.rgb/max(k,.001); c=clamp((c*(2.43*c+.05))/(c*(2.36*c+.62)+.14),0.,1.); o=vec4(pow(c,vec3(1./2.2))*k,k); }",uniforms:{t:{value:null}},depthTest:!1,depthWrite:!1,blending:gs}),t.layers.enable(0),n.setRenderTarget(this.rtT),n.setClearColor(0,0),n.clear(!0,!0,!1),n.render(s,a);const M=n.domElement.width,S=n.domElement.height;this.mTh.uniforms.t.value=this.rtT.texture,n.setRenderTarget(null),n.setViewport(0,0,e,e),this.fsq.material=this.mTh,n.render(this.fss,this.fsCam);const A=document.createElement("canvas");return A.width=A.height=e,A.getContext("2d").drawImage(n.domElement,0,S-e,e,e,0,0,e,e),n.setViewport(0,0,M,S),Ot.uCam.value.copy(f),Ot.uFogD.value=u,Ot.uSun.value.copy(p),Ot.uNight.value=g,Ot.uSunC.value.copy(v),Ot.uSky.value.copy(m),Ot.uMF.value.copy(d),Ot.uMN.value.copy(_),s.remove(t),A.toDataURL("image/png")}farShadow(t,e,n){this.aim(this.camF,t,e,n,900,this.rtF),this.shadow(this.camF,this.rtF,Ot.uMF,4,5)}frame(t,e,n){const s=this.r;s.info.reset(),Ot.uTime.value+=e,this.cam.updateMatrixWorld(),Ot.uCam.value.setFromMatrixPosition(this.cam.matrixWorld);const a=new W(0,0,-1).applyQuaternion(this.cam.quaternion);a.y=0,a.normalize();const o=n.shExt||19;this.aim(this.camN,t.clone().addScaledVector(a,o*.42),o,o,70,this.rtN),this.shadow(this.camN,this.rtN,Ot.uMN,2,3),s.setRenderTarget(this.rt),s.setClearColor(0,0),s.clear(!0,!0,!1),this.cam.layers.set(0),s.render(this.scene,this.cam);const r=(p,g,v,m)=>{this.mBlur.uniforms.t.value=p.texture,this.mBlur.uniforms.d.value.set(v/p.width,m/p.height),this.pass(this.mBlur,g)},l=this.mDown.uniforms;l.t.value=this.rt.texture,l.px.value.set(.75/this.W,.75/this.H),this.pass(this.mDown,this.f1),r(this.f1,this.ft,1,0),r(this.ft,this.f1,0,1),r(this.f1,this.f2,1.5,0),r(this.f2,this.g2,0,1),r(this.g2,this.f2,1.9,0),r(this.f2,this.g2,0,1.9);const c=this.mBright.uniforms;c.t.value=this.rt.texture,c.px.value.set(1/this.W,1/this.H),this.pass(this.mBright,this.q1),this.sun2.copy(Ot.uSun.value).multiplyScalar(1e3).add(this.cam.position).project(this.cam);const h=this.sun2.z<1&&Math.abs(this.sun2.x)<1.7&&Math.abs(this.sun2.y)<1.8&&a.dot(Ot.uSun.value)>0,f=this.mRays.uniforms;f.t.value=this.q1.texture,f.s.value.set(this.sun2.x*.5+.5,this.sun2.y*.5+.5),f.k.value=h?.8:0,this.pass(this.mRays,this.ry),r(this.q1,this.q2,1,0),r(this.q2,this.q1,0,1),r(this.q1,this.e1,1.3,0),r(this.e1,this.e2,0,1.3),r(this.e2,this.e1,2.4,0),r(this.e1,this.e2,0,2.4);const u=this.mFinal.uniforms;u.t.value=this.rt.texture,u.b1.value=this.q1.texture,u.b2.value=this.e2.texture,u.ry.value=this.ry.texture,u.f1.value=this.f1.texture,u.f2.value=this.g2.texture,u.tm.value=Ot.uTime.value%100,u.drunk.value=n.drunk||0,u.trip.value=n.trip||0,u.fade.value=n.fade??1,u.rc.value.copy(Ot.uFogB.value).multiplyScalar(.24*(1-Ot.uNight.value*.7)),n.dof&&this.dof.value.set(...n.dof,0),this.pass(this.mFinal,null)}}const xn=i=>()=>{i|=0,i=i+1831565813|0;let t=Math.imul(i^i>>>15,1|i);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296},q=i=>{const t=typeof i=="number"?[(i>>16&255)/255,(i>>8&255)/255,(i&255)/255]:i;return typeof i=="number"?t.map(e=>e<=.04045?e/12.92:((e+.055)/1.055)**2.4):t},pe=(i,t,e)=>i.map((n,s)=>n+(t[s]-n)*e),Ht=(i,t)=>i.map(e=>e*t),ju=(i,t)=>[i[0]-t[0],i[1]-t[1],i[2]-t[2]],$n=(i,t)=>[i[0]+t[0],i[1]+t[1],i[2]+t[2]],Ma=(i,t)=>[i[0]*t,i[1]*t,i[2]*t],Ro=(i,t)=>[i[1]*t[2]-i[2]*t[1],i[2]*t[0]-i[0]*t[2],i[0]*t[1]-i[1]*t[0]],vn=i=>{const t=Math.hypot(...i)||1;return[i[0]/t,i[1]/t,i[2]/t]},Co=(i,t,e)=>[i[0]+(t[0]-i[0])*e,i[1]+(t[1]-i[1])*e,i[2]+(t[2]-i[2])*e],sc={sub:ju,add:$n,sc:Ma,cr:Ro,nz:vn,lp:Co},Kg=(()=>{const i=(1+Math.sqrt(5))/2,t=[[-1,i,0],[1,i,0],[-1,-i,0],[1,-i,0],[0,-1,i],[0,1,i],[0,-1,-i],[0,1,-i],[i,0,-1],[i,0,1],[-i,0,-1],[-i,0,1]].map(vn),n=[[0,11,5],[0,5,1],[0,1,7],[0,7,10],[0,10,11],[1,5,9],[5,11,4],[11,10,2],[10,7,6],[7,1,8],[3,9,4],[3,4,2],[3,2,6],[3,6,8],[3,8,9],[4,9,5],[2,4,11],[6,2,10],[8,6,7],[9,8,1]].map(a=>a.map(o=>t[o])),s=[];for(const[a,o,r]of n){const l=vn(Co(a,o,.5)),c=vn(Co(o,r,.5)),h=vn(Co(r,a,.5));s.push([a,l,h],[l,o,c],[h,c,r],[l,c,h])}return[n,s]})();class Xs{constructor(t=1,e=.1){this.p=[],this.c=[],this.m=[],this.si=[],this.sw=[],this.r=xn(t),this.jit=e,this.ao=1}col(t,e=1){const n=(1+(this.r()-.5)*2*this.jit)*e,s=(this.r()-.5)*this.jit*.5;return[Math.max(0,t[0]*n*(1+s)),Math.max(0,t[1]*n),Math.max(0,t[2]*n*(1-s))]}tri(t,e,n,s,a=[[0,1]],o=[0,0,0],r){const l=this.col(s),c=a[0]&&Array.isArray(a[0][0])?a:[a,a,a],h=r===void 0?[this.ao,this.ao,this.ao]:Array.isArray(r)?r:[r,r,r];[t,e,n].forEach((f,u)=>{this.p.push(...f),this.c.push(l[0],l[1],l[2],h[u]),this.m.push(o[0],o[1],o[2],0);const p=c[u];for(let g=0;g<4;g++)this.si.push(p[g]?p[g][0]:0),this.sw.push(p[g]?p[g][1]:0)})}quad(t,e,n,s,a,o,r,l,c){const h=o&&o[0]&&Array.isArray(o[0][0])?o:[o||[[0,1]],o||[[0,1]],o||[[0,1]],o||[[0,1]]],f=Array.isArray(l)?l:[l,l,l,l].map(u=>u===void 0?this.ao:u);c?(this.tri(t,e,s,a,[h[0],h[1],h[3]],r,[f[0],f[1],f[3]]),this.tri(e,n,s,a,[h[1],h[2],h[3]],r,[f[1],f[2],f[3]])):(this.tri(t,e,n,a,[h[0],h[1],h[2]],r,[f[0],f[1],f[2]]),this.tri(t,n,s,a,[h[0],h[2],h[3]],r,[f[0],f[2],f[3]]))}loft(t,e={}){const n=e.n||8,s=e.ph??.5,a=t.map((c,h)=>{const f=c.x||e.x||[1,0,0],u=c.z||e.z||[0,0,1],p=2/(c.e||e.e||2.3),g=[];for(let v=0;v<n;v++){const m=(v+s)/n*Math.PI*2+(c.rot||0),d=Math.sin(m),_=Math.cos(m);let M=Math.sign(d)*Math.abs(d)**p*c.r[0],S=Math.sign(_)*Math.abs(_)**p;S*=c.f?S>0?c.f[0]:c.f[1]:c.r[1];const A=1+(this.r()-.5)*(e.wob??.06);let y=[c.p[0]+f[0]*M*A+u[0]*S*A,c.p[1]+f[1]*M*A+u[1]*S*A,c.p[2]+f[2]*M*A+u[2]*S*A];e.mod&&(y=e.mod(y,h,v,m)||y),g.push(y)}return g}),o=typeof e.col=="function"?e.col:()=>e.col,r=typeof e.m=="function"?e.m:()=>e.m;for(let c=0;c<t.length-1;c++)for(let h=0;h<n;h++){if(e.skip&&e.skip(c,h))continue;const f=(h+1)%n,u=(h+.5+s)/n*Math.PI*2,p=o(c,h,u);p&&this.quad(a[c][h],a[c][f],a[c+1][f],a[c+1][h],p,[t[c].w,t[c].w,t[c+1].w,t[c+1].w],r(c,h,u),[t[c].ao??this.ao,t[c].ao??this.ao,t[c+1].ao??this.ao,t[c+1].ao??this.ao],c+h&1)}const l=(c,h)=>{const f=t[c],u=(h<0?e.c0:e.c1)||o(Math.max(0,Math.min(t.length-2,c)),0,0),p=f.cp||a[c].reduce((g,v)=>$n(g,Ma(v,1/n)),[0,0,0]);for(let g=0;g<n;g++)this.tri(p,a[c][g],a[c][(g+1)%n],u,f.w,r(c,g,0),f.ao)};return e.cap0&&l(0,-1),e.cap1&&l(t.length-1,1),a}ico(t,e,n,s=[[0,1]],a={}){const o=Array.isArray(e)?e:[e,e,e],r=a.q,l=typeof n=="function"?n:()=>n,c=u=>{const p=1+(a.wob?(f(u)-.5)*2*a.wob:0);let g=[u[0]*o[0]*p,u[1]*o[1]*p,u[2]*o[2]*p];if(r){const v=new W(...g).applyQuaternion(r);g=[v.x,v.y,v.z]}return $n(t,g)},h=a.s||0,f=u=>{const p=Math.sin(u[0]*127.1+u[1]*311.7+u[2]*74.7+h*17.3)*43758.5453;return p-Math.floor(p)};for(const u of Kg[a.d||0]){const p=vn($n($n(u[0],u[1]),u[2]));if(a.cut&&a.cut(p))continue;const g=l(p);g&&this.tri(c(u[0]),c(u[1]),c(u[2]),g,s,a.m,a.ao?u.map(a.ao):void 0)}}box(t,e,n,s=[[0,1]],a={}){const o=a.x||[1,0,0],r=a.y||[0,1,0],l=a.z||vn(Ro(o,r)),c=a.taper||[1,1],h=(u,p,g)=>{const v=p>0?c[0]:1,m=p>0?c[1]:1;return $n(t,$n($n(Ma(o,u*e[0]/2*v),Ma(r,p*e[1]/2)),Ma(l,g*e[2]/2*m)))},f=typeof n=="function"?n:()=>n;[[[-1,-1,1],[1,-1,1],[1,1,1],[-1,1,1],0],[[1,-1,-1],[-1,-1,-1],[-1,1,-1],[1,1,-1],1],[[1,-1,1],[1,-1,-1],[1,1,-1],[1,1,1],2],[[-1,-1,-1],[-1,-1,1],[-1,1,1],[-1,1,-1],3],[[-1,1,1],[1,1,1],[1,1,-1],[-1,1,-1],4],[[-1,-1,-1],[1,-1,-1],[1,-1,1],[-1,-1,1],5]].forEach(([u,p,g,v,m])=>{const d=f(m);d&&this.quad(h(...u),h(...p),h(...g),h(...v),d,s,a.m)})}tube(t,e,n,s,a={}){const o=t.length,r=t.map((l,c)=>{const h=vn(ju(t[Math.min(c+1,o-1)],t[Math.max(c-1,0)])),f=a.ref||(Math.abs(h[1])<.9?[0,1,0]:[0,0,1]),u=vn(Ro(f,h)),p=vn(Ro(h,u)),g=Array.isArray(e)?e[c]:e;return{p:l,r:Array.isArray(g)?g:[g,g],x:u,z:p,w:Array.isArray(s[0][0])?s[c]:s,ao:a.ao?a.ao(c/(o-1)):void 0}});return this.loft(r,{n:a.n||5,col:n,cap0:a.cap0??!0,cap1:a.cap1??!0,e:2,wob:a.wob??.04,m:a.m,ph:a.ph??0})}build(t=!1){const e=new Ii;return e.setAttribute("position",new Ue(new Float32Array(this.p),3)),e.setAttribute("aC",new Ue(new Float32Array(this.c),4)),e.setAttribute("aM",new Ue(new Float32Array(this.m),4)),t&&(e.setAttribute("skinIndex",new Ue(new Uint8Array(this.si),4)),e.setAttribute("skinWeight",new Ue(new Float32Array(this.sw),4))),e.computeBoundingSphere(),e}get tris(){return this.p.length/9}}function be(i,t=1,e=.1){const n=new Xs(t,e);return i(n),n.build()}const An=-360,Ph=500,ro=-240,hs=240,Rn=861,lo=481,Ci=(i,t,e)=>Math.max(t,Math.min(e,i));async function ua(i){const t=await fetch(i);if(!t.ok)throw new Error(i);const e=await t.arrayBuffer(),n=new Uint8Array(e,0,2);return n[0]!==31||n[1]!==139?e:typeof DecompressionStream<"u"?new Response(new Blob([e]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer():(await nu(()=>import("./fflate.module-_UCOGylI.js"),[],import.meta.url)).gunzipSync(new Uint8Array(e)).buffer}async function co(i){const t=await(await fetch(i)).blob();return createImageBitmap(t,{colorSpaceConversion:"none",premultiplyAlpha:"none"}).catch(()=>createImageBitmap(t))}const ho=i=>{const t=document.createElement("canvas");t.width=i.width,t.height=i.height;const e=t.getContext("2d",{willReadFrequently:!0});return e.drawImage(i,0,0),e.getImageData(0,0,i.width,i.height).data},Lr=(i,t={})=>{const e=new gi(i);return e.flipY=!1,e.generateMipmaps=!!t.mip,e.minFilter=t.mip?ts:Je,e.magFilter=Je,e.colorSpace=Ln,e.needsUpdate=!0,e},zh=`uniform highp sampler2D uH,uHo; uniform sampler2D uCol,uMask,uPaths;
float hAt(vec2 m){ vec2 g=vec2(m.x+360.,240.-m.y); if(g.x>=0.&&g.y>=0.&&g.x<=860.&&g.y<=480.){ ivec2 i=ivec2(min(floor(g),vec2(859.,479.))); vec2 f=g-vec2(i); return mix(mix(texelFetch(uH,i,0).r,texelFetch(uH,i+ivec2(1,0),0).r,f.x),mix(texelFetch(uH,i+ivec2(0,1),0).r,texelFetch(uH,i+ivec2(1,1),0).r,f.x),f.y); }
 g=vec2(m.x+700.,600.-m.y)*.1; g=clamp(g,vec2(0.),vec2(139.999,119.999)); ivec2 i=ivec2(floor(g)); vec2 f=g-vec2(i); return mix(mix(texelFetch(uHo,i,0).r,texelFetch(uHo,i+ivec2(1,0),0).r,f.x),mix(texelFetch(uHo,i+ivec2(0,1),0).r,texelFetch(uHo,i+ivec2(1,1),0).r,f.x),f.y); }
vec2 mUV(vec2 m){ return vec2((m.x+360.)/860.,(240.-m.y)/480.); } vec3 s2l(vec3 c){ return pow(c,vec3(2.2)); }
float hq1(vec2 p){ vec3 q=fract(vec3(p.xyx)*.1031); q+=dot(q,q.yzx+33.33); return fract((q.x+q.y)*q.z); }`;class Yg{constructor(t){this.g=t,this.scene=t.scene,this.hash=new Map,this.circ=[],this.segs=[],this.t=0}async load(t=()=>{}){let e=0;const n=12,s=I=>I.then(C=>(t(++e/n),C)),a="map/",[o,r,l,c,h,f,u,p,g,v,m,d]=await Promise.all([s(ua(a+"h.gz")),s(ua(a+"ho.gz")),s(ua(a+"solid.gz")),s(ua(a+"city.gz")),s(ua(a+"props.gz")),s(fetch(a+"trees.bin").then(I=>I.arrayBuffer())),s(fetch(a+"props.json").then(I=>I.json())),s(fetch(a+"nav.json").then(I=>I.json())),s(fetch(a+"skyline.json").then(I=>I.json())),s(co(a+"col.webp")),s(co(a+"mask.webp")),s(co(a+"paths.webp"))]),_=await co("tex/pics.webp"),M=new Uint8Array(o),S=Rn*lo,A=this.hgt=new Float32Array(S);let y=0;for(let I=0;I<lo;I++){let C=0;for(let k=0;k<Rn;k++){const N=I*Rn+k,X=M[N]|M[N+S]<<8,O=X>>>1^-(X&1);k===0?(C=y+O,y=C):C+=O,A[N]=C/600}}const x=new Uint16Array(r),b=this.ho=new Float32Array(x.length);for(let I=0;I<x.length;I++)b[I]=x[I]/600;const R=(I,C,k)=>{const N=new $o(I,C,k,qo,Li);return N.minFilter=N.magFilter=De,N.needsUpdate=!0,N},L=new Int8Array(l),P=this.sol=new Float32Array(860*480);for(let I=0;I<480;I++){let C=0;for(let k=0;k<860;k++)C=C+L[I*860+k]&255,P[I*860+k]=C/16-4}this.u={uH:{value:R(A,Rn,lo)},uHo:{value:R(b,141,121)},uCol:{value:Lr(v)},uMask:{value:Lr(m)},uPaths:{value:Lr(d,{mip:!0})}},this.pMask=ho(m),this.pPath=ho(d),this.pw=d.width,this.ph=d.height,this.info=u,this.nav=p,this.buildNav(),u.circles.forEach(I=>this.addCircle(I[0],-I[1],I[2],I[3])),u.segs.forEach(I=>this.addSeg(I[0],-I[1],I[2],-I[3],I[4])),this.terrain(),this.outer(v),this.sky(g),this.trees(new Int16Array(f)),this.statics(c,h,_),this.grass(),t(1)}height(t,e){const n=t-An,s=hs+e;if(n<0||s<0||n>Rn-1.001||s>lo-1.001){const h=Ci((t+700)/10,0,139.99),f=Ci((600+e)/10,0,119.99),u=h|0,p=f|0,g=h-u,v=f-p,m=this.ho;return(m[p*141+u]*(1-g)+m[p*141+u+1]*g)*(1-v)+(m[(p+1)*141+u]*(1-g)+m[(p+1)*141+u+1]*g)*v}const a=n|0,o=s|0,r=n-a,l=s-o,c=this.hgt;return(c[o*Rn+a]*(1-r)+c[o*Rn+a+1]*r)*(1-l)+(c[(o+1)*Rn+a]*(1-r)+c[(o+1)*Rn+a+1]*r)*l}slope(t,e,n){const s=Math.sin(n),a=Math.cos(n);return this.height(t+s*.5,e+a*.5)-this.height(t-s*.5,e-a*.5)}dist(t,e){const n=Ci(t-An-.5,0,858.99),s=Ci(hs+e-.5,0,478.99),a=n|0,o=s|0,r=n-a,l=s-o,c=this.sol;return(c[o*860+a]*(1-r)+c[o*860+a+1]*r)*(1-l)+(c[(o+1)*860+a]*(1-r)+c[(o+1)*860+a+1]*r)*l}surface(t,e){const n=Ci((t-An)/860*this.pw|0,0,this.pw-1),s=Ci((hs+e)/480*this.ph|0,0,this.ph-1),a=(s*this.pw+n)*4,o=this.pPath;return o[a]>128?"asfalt":o[a+1]>110?"hlina":o[a+2]>120?"listi":"trava"}lush(t,e){const n=(Ci(hs+e|0,0,479)*860+Ci(t-An|0,0,859))*4;return this.pMask[n+1]/255}litter(t,e){const n=(Ci(hs+e|0,0,479)*860+Ci(t-An|0,0,859))*4;return this.pMask[n+2]/255}key(t,e){return(Math.floor(t/8)+500)*1e3+Math.floor(e/8)+500}addCircle(t,e,n,s=9){const a={x:t,z:e,r:n,h:s};this.circ.push(a);const o=this.key(t,e);return(this.hash.get(o)||this.hash.set(o,[]).get(o)).push(a),a}addSeg(t,e,n,s,a){const o={ax:t,az:e,bx:n,bz:s,h:a};this.segs.push(o);for(let r=Math.floor(Math.min(t,n)/8-.15);r<=Math.floor(Math.max(t,n)/8+.15);r++)for(let l=Math.floor(Math.min(e,s)/8-.15);l<=Math.floor(Math.max(e,s)/8+.15);l++){const c=(r+500)*1e3+l+500;(this.hash.get(c)||this.hash.set(c,[]).get(c)).push(o)}}near(t,e,n,s=[]){s.length=0;for(let a=Math.floor((t-n)/8);a<=Math.floor((t+n)/8);a++)for(let o=Math.floor((e-n)/8);o<=Math.floor((e+n)/8);o++){const r=this.hash.get((a+500)*1e3+o+500);if(r){for(const l of r)if(l.r!==void 0){const c=l.x-t,h=l.z-e;c*c+h*h<(n+l.r)**2&&s.push(l)}}}return s}collide(t,e,n=0){let s=0;const a=Math.floor(t.x/8),o=Math.floor(t.z/8);for(let r=a-1;r<=a+1;r++)for(let l=o-1;l<=o+1;l++){const c=this.hash.get((r+500)*1e3+l+500);if(c)for(const h of c){if(h.h<n)continue;let f,u,p;if(h.r!==void 0)f=h.x,u=h.z,p=h.r;else{const _=h.bx-h.ax,M=h.bz-h.az,S=Ci(((t.x-h.ax)*_+(t.z-h.az)*M)/(_*_+M*M+1e-6),0,1);f=h.ax+_*S,u=h.az+M*S,p=.1}const g=t.x-f,v=t.z-u,m=Math.hypot(g,v),d=p+e;m<d&&m>1e-5&&(t.x=f+g/m*d,t.z=u+v/m*d,s=Math.max(s,(d-m)/e))}}for(let r=0;r<3;r++){const l=this.dist(t.x,t.z);if(l<e){const h=this.dist(t.x+.6,t.z)-this.dist(t.x-.6,t.z),f=this.dist(t.x,t.z+.6)-this.dist(t.x,t.z-.6),u=Math.hypot(h,f)||1;t.x+=h/u*(e-l),t.z+=f/u*(e-l),s=Math.max(s,.3)}}return s}buildNav(){const t=this.nav.n.map(e=>({x:e[0],z:-e[1],e:[]}));this.nav.e.forEach(([e,n])=>{const s=Math.hypot(t[e].x-t[n].x,t[e].z-t[n].z);t[e].e.push([n,s]),t[n].e.push([e,s])}),this.nodes=t}nearest(t,e){let n=0,s=1e9;return this.nodes.forEach((a,o)=>{const r=(a.x-t)**2+(a.z-e)**2;r<s&&(s=r,n=o)}),n}route(t,e){const n=this.nodes,s=new Float32Array(n.length).fill(1e9),a=new Int32Array(n.length).fill(-1),o=new Uint8Array(n.length);s[t]=0;for(let l=0;l<n.length;l++){let c=-1,h=1e9;for(let f=0;f<n.length;f++)!o[f]&&s[f]<h&&(h=s[f],c=f);if(c<0||c===e)break;o[c]=1;for(const[f,u]of n[c].e)s[c]+u<s[f]&&(s[f]=s[c]+u,a[f]=c)}const r=[];for(let l=e;l>=0;l=a[l])r.unshift(l);return r}poi(t){const e=this.info.poi[t];return e?new W(e[0],0,-e[1]):null}terrain(){const n=[],s=[];for(let f=0;f<=16;f++)for(let u=0;u<=16;u++)n.push(u,f,0);const a=(f,u)=>u*17+f;for(let f=0;f<16;f++)for(let u=0;u<16;u++){const p=a(u,f),g=a(u+1,f),v=a(u+1,f+1),m=a(u,f+1);u+f&1?s.push(p,g,v,v,m,p):s.push(g,v,m,m,p,g)}const o=[];for(let f=0;f<16;f++)o.push([f,0]);for(let f=0;f<16;f++)o.push([16,f]);for(let f=16;f>0;f--)o.push([f,16]);for(let f=16;f>0;f--)o.push([0,f]);const r=n.length/3;o.forEach(([f,u])=>n.push(f,u,1)),o.forEach(([f,u],p)=>{const g=(p+1)%o.length,v=a(f,u),m=a(...o[g]);s.push(v,m,r+g,v,r+g,r+p)});const l=new Rr;l.setAttribute("position",new Ue(new Float32Array(n),3)),l.setIndex(s),this.tiles=new Ms(new Float32Array(600*3),3),this.tiles.setUsage(tr),l.setAttribute("iT",this.tiles),this.tg=l,l.instanceCount=0;const c=`precision highp float; in vec3 iT; ${zh} flat out vec3 vC; flat out vec3 vK; out vec3 vW;
      void main(){ float st=2.*iT.z; vec2 gi=iT.xy+position.xy*iT.z; vec2 jt=vec2(hq1(gi+3.7),hq1(gi*1.7+9.1))-.5; vec2 m=vec2(${An}.,${ro}.)+gi*2.+jt*2.*.62*step(.5,gi.x)*step(.5,gi.y); m=clamp(m,vec2(${An}.,${ro}.),vec2(${Ph}.,${hs}.)); float h=hAt(m); vec2 uv=mUV(m); vC=s2l(textureLod(uCol,uv,0.).rgb)*(.86+.28*hq1(gi+.5)); vK=textureLod(uMask,uv,0.).rgb; vW=vec3(m.x,h-position.z*(.3+st*.5),-m.y); gl_Position=projectionMatrix*viewMatrix*vec4(vW,1.); }`;this.tm=new wi({glslVersion:an,side:ki,uniforms:va(this.u),vertexShader:c,fragmentShader:_a+`uniform sampler2D uPaths; flat in vec3 vC; flat in vec3 vK; in vec3 vW; out vec4 oC;
      void main(){ vec3 n=flatN(vW); if(n.y<0.) n=-n; vec2 m=vec2(vW.x,-vW.z); vec3 pt=texture(uPaths,vec2((m.x+360.)/860.,(240.-m.y)/480.)).rgb; float fc=dot(vC,vec3(3.1,2.7,5.3)); vec3 c=vC; float g=vn2(m*3.1)*.6+vn2(m*9.7)*.4; c*=.88+.24*g;
       float dm=smoothstep(.36,.46,pt.g+(vn2(m*1.9)-.5)*.22); vec3 dc=vec3(.62,.42,.235)*(.82+.36*fract(fc*7.3))*(.88+.24*g); c=mix(c,dc,dm); c=mix(c,c*.62,smoothstep(.10,.0,abs(pt.g-.38))*.35*(1.-dm));
       float d=(pt.r-.5)*6.; float a=smoothstep(-.05,.05,d+(vn2(m*2.3)-.5)*.12); vec3 ac=vec3(.235,.225,.245)*(.86+.30*fract(fc*5.1))*(.90+.2*g); ac=mix(ac,vec3(.36,.33,.31),smoothstep(.34,.0,d)*.55); c=mix(mix(c,c*.66,smoothstep(-.42,0.,d)*.8),ac,a);
       float sh=shadowAt(vW,n); oC=outC(c*light(vW,n,1.,sh,.0),vW); }`});const h=this.tmesh=new fe(l,this.tm);h.frustumCulled=!1,this.scene.add(h)}tilesFor(t){const e=this.tiles.array;let n=0;const s=(t.x-An)/2,a=(-t.z-ro)/2,o=(r,l,c)=>{const h=16*c;if(r>=430||l>=240)return;const f=Math.max(r-s,0,s-r-h),u=Math.max(l-a,0,a-l-h),p=Math.hypot(f,u)*2;if(c>1&&p<c*30*fi.lod/60){const g=c/2;o(r,l,g),o(r+16*g,l,g),o(r,l+16*g,g),o(r+16*g,l+16*g,g)}else e[n*3]=r,e[n*3+1]=l,e[n*3+2]=c,n++};for(let r=0;r<240;r+=128)for(let l=0;l<430;l+=128)o(l,r,8);this.tg.instanceCount=n,this.tiles.needsUpdate=!0}outer(t){const e=new Xs(5,.14);ho(t);const n=(r,l)=>{const c=-700+r*20+Math.sin(r*12.9+l*78.2)*5,h=600-l*20+Math.cos(r*39+l*11)*5,f=c>An+14&&c<Ph-14&&h>ro+14&&h<hs-14;return[c,this.height(c,-h)-(f?9:.25),-h,f]},s=q(8362584),a=q(10722448);for(let r=0;r<60;r++)for(let l=0;l<70;l++){const c=n(l,r),h=n(l+1,r),f=n(l+1,r+1),u=n(l,r+1);if(c[3]&&h[3]&&f[3]&&u[3])continue;const p=Math.sin(l*.9)*Math.cos(r*.7)+Math.sin(l*.31+r*.43);e.quad(c.slice(0,3),h.slice(0,3),f.slice(0,3),u.slice(0,3),p>.35?s:a,void 0,void 0,1,l+r&1)}const o=new fe(e.build(),ye({ns:".35"}));o.frustumCulled=!1,this.scene.add(o)}sky(t){const e=this.skyM=new fe(new La(2,2),new wi({glslVersion:an,depthWrite:!1,uniforms:va({uI:{value:new Kt}}),vertexShader:"out vec3 vD; uniform mat4 uI; void main(){ vec4 p=uI*vec4(position.xy,1.,1.); vD=p.xyz/p.w; gl_Position=vec4(position.xy,.99999,1.); }",fragmentShader:_a+`in vec3 vD; out vec4 o; void main(){ vec3 v=normalize(vD-uCam); vec3 h=fogC(v); float k=clamp(v.y,0.,1.); vec3 c=mix(h,uZen,pow(k,.52)); float s=max(dot(v,uSun),0.); c+=uSunC*(smoothstep(.99935,.9997,s)*7.+pow(s,260.)*.7)*(1.-uNight*.4);
      if(uNight>.5&&v.y>.02){ vec3 q=v*90.; vec3 i=floor(q); float r=h31(i); vec3 f=fract(q)-.5; c+=vec3(.9,.95,1.)*step(.985,r)*smoothstep(.16,.0,length(f))*(.5+.5*sin(uTime*2.+r*90.)); } o=vec4(c,0.); }`}));e.frustumCulled=!1,e.renderOrder=50,this.scene.add(e);const n=new Xs(9,.03),s=xn(77);for(let p=0;p<13;p++){const g=p/13*6.283+s()*.3,v=900+s()*900,m=190+s()*260,d=34+s()*52,_=5+Math.floor(s()*4),M=-Math.sin(g),S=Math.cos(g);for(let A=0;A<_;A++){const y=(A/(_-1)-.5)*2,x=d*(1-Math.abs(y)*.55)*(.75+s()*.4);n.ico([Math.sin(g)*v+S*y*d*2.2,m+x*.22,-Math.cos(g)*v-M*-y*d*2.2],[x,x*.55,x],b=>Ht([.95,.95,.97],.8+.2*b[1]),void 0,{d:1,wob:.12,s:A+p*9})}}const a=ye({ns:".01",wrap:".7",fe:"oC=vec4(mix(r*.62+uSky*.35,fogC(normalize(vW-uCam)),.38),1./(1.+length(vW-uCam)*.05)); return;"});this.clouds=new fe(n.build(),a),this.clouds.frustumCulled=!1,this.clouds.position.y=60,this.scene.add(this.clouds);const o=new Xs(4,.1),r=[820,1300,1900,2600,3300],l=[.42,.6,.72,.82,.9],c=[q(14273456),q(13351330),q(12169896),q(14735044),q(12887948)],h=[q(11556410),q(10111540),q(7828090),q(12413512)],f=xn(5);t.forEach((p,g)=>{const m=r[g],d=p.s;d.forEach(([_,M],S)=>{let A=M/1e4;g===0&&A>.055&&(A=.012);const y=S+1<d.length?d[S+1][0]:1440,x=_/1440*6.28319,b=y/1440*6.28319+6e-4,R=95.5+A*m,L=U=>[Math.sin(U)*m,-Math.cos(U)*m],P=L(x),I=L(b),C=(g<2?.0035:.002)*m*(.6+f()),k=c[Math.floor(f()*5)],N=f()<.62?h[Math.floor(f()*4)]:k,X=[0,l[g],0];o.quad([P[0],-170,P[1]],[I[0],-170,I[1]],[I[0],R-C,I[1]],[P[0],R-C,P[1]],k,void 0,X);const O=(P[0]+I[0])/2,$=(P[1]+I[1])/2;g<3&&N!==k&&y-_<14?o.tri([P[0],R-C,P[1]],[I[0],R-C,I[1]],[O,R+C*1.2,$],N,void 0,X):o.quad([P[0],R-C,P[1]],[I[0],R-C,I[1]],[I[0],R,I[1]],[P[0],R,P[1]],N,void 0,X)})});const u=new fe(o.build(),ye({f:"",fe:"{ vec3 V=vW-uCam; float d=length(V); V/=d; vec3 b=vC*(uSunC*.42*max(0.,.55+.45*dot(-normalize(vec3(V.x,0.,V.z)),uSun))+uSky*.75); if(uNight>.5){ vec2 q=vec2(atan(vW.x,-vW.z)*900.,(vW.y)*.36); vec2 i=floor(q),f=fract(q); b+=vec3(1.6,.95,.4)*step(.80,h21(i))*step(.3,f.x)*step(f.x,.7)*step(.3,f.y)*step(f.y,.75)*.8; } vec3 F=fogC(V); oC=vec4(mix(b,F,vM.y),1./(1.+d*.05)); return; }"}));u.frustumCulled=!1,this.scene.add(u)}trees(t){const n=xn(31),s=[[6265396,10272842],[4950586,8828232],[4160830,7645264],[5673018,10139724],[8165946,12107598],[2315839,4160853],[5937726,10667346],[4883e3,8825670]].map(M=>M.map(q)),a=q(6966328),o=q(13617340),r=(M,S)=>be(A=>{const y=xn(100+M*7),x=s[M],b=(O,$)=>pe(x[0],x[1],Ci(O[1]*.42+$*.62+.1,0,1)),R=[0,0,1],L=M===6?o:a,P=(O,$,U=1)=>A.ico(O,$,Q=>b(Q,(O[1]-.3)/.7),void 0,{d:S?0:U,wob:.17,s:M*3+O[0]*9+O[1]*5,m:R,ao:Q=>Ci(.6+.3*Q[1]+(O[1]-.35)*.5,.45,1)});if(M===5){A.tube([[0,-.03,0],[0,.3,0],[0,.9,0]],[.09,.07,.02],L,[[0,1]],{n:S?3:5});const O=S?3:5;for(let $=0;$<O;$++){const U=.1+$/O*.7,Q=U+1.35/O*(.95-$*.05),_t=1-$/O*.82,ot=S?5:8,at=[];for(let z=0;z<ot;z++){const nt=(z+$%2*.5)/ot*6.283,rt=_t*(.86+y()*.28);at.push([Math.sin(nt)*rt,U+(y()-.5)*.04,Math.cos(nt)*rt])}for(let z=0;z<ot;z++)A.tri(at[z],at[(z+1)%ot],[(y()-.5)*.05,Math.min(1,Q),(y()-.5)*.05],pe(x[0],x[1],y()*.6+$/O*.4),void 0,R,[.75,.75,1]),A.tri(at[z],at[(z+1)%ot],[0,U+.05,0],Ht(x[0],.55),void 0,R,.5)}return}if(M===7){const O=S?3:6;for(let $=0;$<O;$++){const U=$*2.4,Q=$?.46:0;P([Math.sin(U)*Q,.42+($?(y()-.5)*.18:.14),Math.cos(U)*Q],[.58-($?.12:0),.44,.58-($?.12:0)])}return}const I=M===6?.34:.3,C=M===6?.055:.062,k=(y()-.5)*.16;if(A.tube([[0,-.03,0],[k*.3,I*.55,0],[k,I*1.25,k*.4],[k*.8,.62,0]],[C*1.7,C*1.1,C*.9,C*.4],L,[[0,1]],{n:S?3:6,wob:.1,cap0:!1}),!S)for(let O=0;O<3;O++){const $=O*2.1+y();A.tube([[k*.7,I*(1+O*.14),0],[Math.sin($)*.22+k,I*1.45+O*.06,Math.cos($)*.22],[Math.sin($)*.46,I*1.9+O*.07,Math.cos($)*.46]],[C*.55,C*.42,C*.2],L,[[0,1]],{n:4})}const N=[[8,.6,.4],[7,.56,.44],[8,.52,.47],[7,.62,.36],[6,.6,.38],0,[5,.56,.42]][M],X=S?4:N[0];P([k,.7,0],[N[1]*1.02,N[2]*.72,N[1]*1.02]);for(let O=0;O<X-1;O++){const $=O/(X-1),U=O*2.39996+M,Q=.5+$*.36+(y()-.5)*.05,_t=(.52-Math.abs($-.35)*.34)*(M===4?1.12:1),ot=(.46-$*.1)*(.85+y()*.3)*(S?1.18:1);P([Math.sin(U)*_t+k,Q,Math.cos(U)*_t],[ot,ot*.62*(N[2]/.42),ot])}P([k+.05,.9,.04],[.34,.13,.34])},40+M,.075),l=t.length/6,c=this.tr=[],h=new Kt,f=new Ce,u=new W(0,1,0);this.cnt=new Array(8).fill(0);const p=new ue;for(let M=0;M<l;M++){const S=t[M*6]/20,A=t[M*6+1]/20,y=t[M*6+2]/100,x=t[M*6+3]/100,b=t[M*6+4],R=t[M*6+5]/1e3,L=-A,P=this.height(S,L),I=b===7?x:Math.min(x,y*.62)*1.06;h.compose(new W(S,P,L),f.setFromAxisAngle(u,n()*6.283),new W(I,y,I));const C=n();p.setRGB(.86+C*.3+Math.max(0,R)*.1,.9+n()*.18,.8+n()*.22),c.push({x:S,z:L,y:P,h:y,r:I,k:b,m:h.toArray(),c:[p.r,p.g,p.b]}),this.cnt[b]++,this.dist(S,L)>-3&&(this.addCircle(S,L,b===7?Math.min(.5,x*.4):Ci(y*.016+.09,.14,.42),9).tree=1)}const g="in vec3 iTint; out vec3 vT; uniform float uWind;",v="vT=iTint;",m="float hh=w.y-M[3].y; float ph=M[3].x*.31+M[3].z*.17; w.xz+=vec2(sin(uTime*1.1+ph),cos(uTime*.9+ph*1.3))*hh*hh*.0011*uWind; w.xyz+=vec3(sin(uTime*2.3+w.z*1.7),cos(uTime*2.9+w.x*1.3),sin(uTime*2.1+w.y*1.9))*.035*aM.z*uWind;",d=this.treeMat=ye({ns:"1.4",vp:g,v,vw:m,wrap:".30",fp:"in vec3 vT;",f:"c*=mix(vec3(1.),vT,vM.z); { float dc=distance(vW,uCam); if(dc<3.4&&h21(gl_FragCoord.xy)>smoothstep(1.2,3.4,dc)) discard; }",fe:"r+=c*vM.z*uSunC*sh*pow(max(0.,dot(normalize(vW-uCam),uSun)),3.)*.30;"});this.TH=[],this.TL=[],this.TS=[];const _=(M,S,A,y)=>{const x=new es(M,y,Math.max(1,S));x.frustumCulled=!1,x.count=0,x.layers.set(A[0]),A.slice(1).forEach(R=>x.layers.enable(R));const b=new Ms(new Float32Array(Math.max(1,S)*3),3);return b.setUsage(tr),x.instanceMatrix.setUsage(tr),M.setAttribute("iTint",b),x.it=b,this.scene.add(x),x};for(let M=0;M<8;M++){const S=r(M,!1),A=r(M,!0);this.TH.push(_(S,this.cnt[M],[0],d)),this.TL.push(_(A,this.cnt[M],[0],d));const y=A.clone();this.TS.push(_(y,this.cnt[M],[2],d));const x=A.clone(),b=_(x,this.cnt[M],[4],d);let R=0;for(const L of c)L.k===M&&(b.instanceMatrix.array.set(L.m,R*16),R++);b.count=R,b.instanceMatrix.needsUpdate=!0}}cullTrees(t,e,n){const a=new Array(8).fill(0),o=new Array(8).fill(0),r=new Array(8).fill(0),l=Ot.uSun.value,c=fi.lod,h=fi.view*fi.view,f=l.y,u=Math.hypot(l.x,l.z)||1,p=l.x/u,g=l.z/u;for(const v of this.tr){const m=v.x-t.x,d=v.z-t.z,_=m*m+d*d,M=v.k;if(_<h&&!(_>600&&m*e.x+d*e.z<-v.r-6)){const b=_<c*c?this.TH[M]:this.TL[M],R=_<c*c?a:o;b.instanceMatrix.array.set(v.m,R[M]*16),b.it.array.set(v.c,R[M]*3),R[M]++}const S=v.x-n.x,A=v.z-n.z,y=S*p+A*g;Math.abs(-S*g+A*p)<24+v.r&&y>-26&&y<30+v.h*u/Math.max(f,.2)&&(this.TS[M].instanceMatrix.array.set(v.m,r[M]*16),r[M]++)}for(let v=0;v<8;v++)for(const[m,d]of[[this.TH[v],a[v]],[this.TL[v],o[v]],[this.TS[v],r[v]]])m.count=d,m.visible=d>0,m.instanceMatrix.clearUpdateRanges(),m.instanceMatrix.addUpdateRange(0,d*16),m.instanceMatrix.needsUpdate=!0,m.it.clearUpdateRanges(),m.it.addUpdateRange(0,d*3),m.it.needsUpdate=!0}statics(t,e,n){const s=(p,g)=>{const v=new DataView(p),m=v.getUint32(0,!0),d=[4,8,12].map(R=>v.getFloat32(R,!0)),_=v.getFloat32(16,!0);let M=20;const S=g?new Int32Array(p,M,m*3):new Int16Array(p,M,m*3);M+=m*3*(g?4:2),M%4&&(M+=4-M%4);const A=new Uint8Array(p,M,m*3);M+=m*3,M%4&&(M+=4-M%4);const y=new Int16Array(p,M,m*2);M+=m*4;const x=new Uint8Array(p,M,m),b=new Float32Array(m*3);for(let R=0;R<m*3;R++)b[R]=S[R]*_+d[R%3];return{n:m,p:b,C:A,Uv:y,L:x}},a=(p,g)=>{const v=[];for(let y=0;y<p.n;y++)g(p.L[y])&&v.push(y);const m=v.length,d=new Ii,_=new Float32Array(m*3),M=new Float32Array(m*4),S=new Float32Array(m*4),A=new Float32Array(m*3);return v.forEach((y,x)=>{for(let b=0;b<3;b++)_[x*3+b]=p.p[y*3+b],M[x*4+b]=p.C[y*3+b]/255;M[x*4+3]=1,p.L[y]===20&&(S[x*4+1]=1),A[x*3]=p.Uv[y*2]/256,A[x*3+1]=p.Uv[y*2+1]/256,A[x*3+2]=p.L[y]}),d.setAttribute("position",new Ue(_,3)),d.setAttribute("aC",new Ue(M,4)),d.setAttribute("aM",new Ue(S,4)),d.setAttribute("aU",new Ue(A,3)),d},o=(p,g,v)=>{const m=new fe(p,g);return m.frustumCulled=!1,v.forEach(d=>m.layers.enable(d)),this.scene.add(m),m},r=s(t,!1),l=s(e,!0);o(a(r,p=>p>=200),ye({ns:".6"}),[4]),o(a(r,p=>p<200),ye({ns:".5",vp:"in vec3 aU; out vec3 vU;",v:"vU=aU;",fp:"in vec3 vU;",f:"float ly=vU.z; float fh=ly<.5?3.6:ly<1.5?3.0:ly<2.5?2.8:3.4; vec2 q=vec2(vU.x,vU.y/fh); vec2 id=floor(q),f=fract(q); float rn=h21(id+floor(vP.xz*.04)); vec2 hw=ly<.5?vec2(.21,.30):ly<1.5?vec2(.30,.32):ly<2.5?vec2(.32,.27):vec2(.40,.28); vec2 e=abs(f-vec2(.5,.52)); vec2 fw=fwidth(q)*.7+.001; float on=step(.02,vU.y)*step(ly,4.5); float w=(1.-smoothstep(hw.x-fw.x,hw.x+fw.x,e.x))*(1.-smoothstep(hw.y-fw.y,hw.y+fw.y,e.y))*on; float fr=(1.-smoothstep(hw.x+.05-fw.x,hw.x+.05+fw.x,e.x))*(1.-smoothstep(hw.y+.04-fw.y,hw.y+.04+fw.y,e.y))*on-w; c=mix(c,c*1.28+.05,clamp(fr,0.,1.)*.8); vec3 gl=mix(vec3(.045,.065,.10),vec3(.13,.19,.27),step(.6,rn)+step(0.,f.y-.52-hw.y*(.2-rn))*.5); c=mix(c,gl,w); if(ly<.5) c=mix(c,c*1.25,step(.94,f.y)*on); float lit=w*step(.52,rn)*uNight;",fe:"r+=mix(vec3(2.4,1.35,.5),vec3(1.5,1.5,1.4),step(.88,rn))*lit*.8;"}),[4]),o(a(l,p=>p===0||p===20),ye({ns:"6."}),[2,4]);const c=7,h=n.width,f=ho(n),u=new Jl(new Uint8Array(f.buffer.slice(0)),h,h,c);u.format=Hi,u.wrapS=u.wrapT=Po,u.minFilter=ts,u.magFilter=Je,u.generateMipmaps=!0,u.anisotropy=4,u.needsUpdate=!0,o(a(l,p=>p>0&&p<20),ye({ns:"6.",uniforms:{uPic:{value:u}},vp:"in vec3 aU; out vec3 vU;",v:"vU=aU;",fp:"in vec3 vU; uniform mediump sampler2DArray uPic;",f:"c=pow(texture(uPic,vec3(vU.xy,floor(vU.z+.5)-1.)).rgb,vec3(2.2))*vC;"}),[2,4])}grass(){const t=fi.grass,e=Math.round(Math.sqrt(44e3*t)),n=15+13*t,s=[],a=[],o=xn(8);for(let d=0;d<6;d++){const _=o()*6.283,M=o()*.13,S=Math.sin(_)*M,A=Math.cos(_)*M,y=.02+o()*.016,x=o()*3.14,b=.55+o()*.5,R=(o()-.5)*.5,L=(o()-.5)*.5,P=Math.cos(x)*y,I=Math.sin(x)*y;s.push(S-P,0,A-I,S+P,0,A+I,S+R*b*.35,b,A+L*b*.35);const C=o();a.push(C,0,C,0,C,1)}const r=new Rr;r.setAttribute("position",new Ue(new Float32Array(s),3)),r.setAttribute("aB",new Ue(new Float32Array(a),2)),r.instanceCount=e*e;const l=this.gu={uC:{value:new ee},uR:{value:n},uG:{value:e}},c=`precision highp float; precision highp int; ${zh} uniform vec2 uC; uniform float uR,uG,uTime,uWind; uniform vec4 uPush[6]; uniform vec3 uCam; `,h="float id=float(gl_InstanceID); vec2 gc=vec2(mod(id,uG),floor(id/uG)); float r1=hq1(gc+.3),r2=hq1(gc*1.3+7.),r3=hq1(gc*2.1+17.); float D=2.*uR; vec2 bp=(gc+vec2(r1,r2))*D/uG; vec2 m=uC+mod(bp-uC+uR,D)-uR; vec2 uv=mUV(m); vec3 pt=textureLod(uPaths,uv,0.).rgb; vec3 k=textureLod(uMask,uv,0.).rgb; float dist=length(m-uC); float edge=1.-smoothstep(uR*.72,uR,dist); float free=(1.-smoothstep(.22,.40,pt.g))*(1.-smoothstep(.36,.47,pt.r)); ",f=new wi({glslVersion:an,side:ki,uniforms:va({...this.u,...l}),vertexShader:c+`in vec2 aB; out vec3 vC; out vec3 vW; out float vT; void main(){ ${h}
      float lush=smoothstep(.25,.8,k.g), lit=smoothstep(.2,.6,k.b); float dens=free*(1.-lit*.72)*(.62+.38*lush); float s=step(r3,dens)*edge; float hh=(.075+.085*r1+lush*(.10+.34*r2*r2))*s; vec3 q=position; float an=r1*6.283; q.xz=mat2(cos(an),-sin(an),sin(an),cos(an))*q.xz*(1.+lush*.6)*step(.01,s); q.y*=hh; float g=hAt(m); vec3 w=vec3(m.x+q.x,g-.01+q.y,-m.y+q.z); float t=aB.y; float wv=sin(uTime*1.7+m.x*.35+m.y*.22)*.5+sin(uTime*3.1+m.x*1.1)*.25; w.xz+=vec2(.8,.35)*wv*hh*.35*t*uWind;
      for(int i=0;i<6;i++){ vec2 d=w.xz-uPush[i].xz; float l=length(d); float f=smoothstep(uPush[i].w,uPush[i].w*.3,l)*step(abs(uPush[i].y-w.y),1.2); w.xz+=d/max(l,.05)*f*hh*.9*t; w.y-=f*q.y*.72; }
      vec3 c=s2l(textureLod(uCol,uv,0.).rgb); c*=mix(.72,1.30,t)*(.84+.32*aB.x); c=mix(c,vec3(.56,.47,.16),step(.86,aB.x)*.55); vC=c; vT=t; vW=w; gl_Position=s<.01?vec4(2.,2.,2.,1.):projectionMatrix*viewMatrix*vec4(w,1.); }`,fragmentShader:_a+"in vec3 vC; in vec3 vW; in float vT; out vec4 oC; void main(){ vec3 n=normalize(vec3(.0,1.,.0)+.18*normalize(uCam-vW)); vec3 q=(uMN*vec4(vW,1.)).xyz; vec2 e=abs(q.xy-.5); float sh; if(max(e.x,e.y)<.46) sh=texture(uShN,q); else { q=(uMF*vec4(vW+vec3(0.,.3,0.),1.)).xyz; sh=texture(uShF,q); } vec3 c=vC*light(vW,n,.72+.28*vT,sh,.25); c+=vC*uSunC*sh*pow(max(0.,dot(normalize(vW-uCam),uSun)),4.)*vT*.6; oC=outC(c,vW); }"}),u=this.gm=new fe(r,f);u.frustumCulled=!1,this.scene.add(u);const p=be(d=>{d.tri([-.006,0,0],[.006,0,0],[0,1,0],q(5212725)),d.tri([0,0,-.006],[0,0,.006],[0,1,0],q(5212725)),d.ico([0,1,0],[1,1,1],[1,1,1],void 0,{m:[0,0,1]})},2,.1),g=new Rr;g.setAttribute("position",p.attributes.position),g.setAttribute("aC",p.attributes.aC),g.setAttribute("aM",p.attributes.aM);const v=Math.round(46*Math.sqrt(t));g.instanceCount=v*v;const m=new fe(g,new wi({glslVersion:an,side:ki,uniforms:va({...this.u,uC:l.uC,uR:{value:n*.9},uG:{value:v}}),vertexShader:c+`in vec4 aC; in vec4 aM; out vec3 vC; out vec3 vW; void main(){ ${h} float clump=hq1(floor(m*.16)+3.); float s=step(r3,.75*free*(1.-smoothstep(.2,.5,k.b))*step(.42,clump))*edge; float hh=(.10+.10*r1+.16*k.g)*s; vec3 q=position; float hd=aM.z; if(hd>.5){ q.y=(q.y-1.); q*=.022+.014*r2; q.y+=hh; } else q.y*=hh; float ty=fract(clump*7.13); vec3 hc=ty<.34?vec3(1.,.66,.03):ty<.62?vec3(.95,.93,.88):ty<.82?vec3(.45,.22,.72):vec3(.86,.16,.12); vec3 w=vec3(m.x+q.x,hAt(m)+q.y,-m.y+q.z); w.xz+=vec2(.8,.35)*sin(uTime*1.7+m.x*.35+m.y*.22)*q.y*.12*uWind; vC=mix(aC.rgb,hc*aC.g,hd); vW=w; gl_Position=s<.01?vec4(2.,2.,2.,1.):projectionMatrix*viewMatrix*vec4(w,1.); }`,fragmentShader:_a+"in vec3 vC; in vec3 vW; out vec4 oC; void main(){ vec3 n=flatN(vW); vec3 q=(uMF*vec4(vW+vec3(0.,.3,0.),1.)).xyz; float sh=texture(uShF,q); oC=outC(vC*light(vW,n,1.,sh,.4),vW); }"}));m.frustumCulled=!1,this.scene.add(m),this.fm=m}shadows(){this.g.farShadow(new W(40,60,0),470,60+330*Ot.uSun.value.y+60)}update(t,e){this.t-=t;const n=this.g.cam,s=n.position,a=this.dirv||=new W;n.getWorldDirection(a);const o=Math.hypot(a.x,a.z)||1;if(this.gu.uC.value.set(s.x+a.x/o*this.gu.uR.value*.55,-(s.z+a.z/o*this.gu.uR.value*.55)),this.t<0&&(this.t=.12,this.tilesFor(s),this.cullTrees(s,new W(a.x/o,0,a.z/o),e)),n.updateMatrixWorld(),this.skyM.material.uniforms.uI.value.multiplyMatrices(n.matrixWorld,n.projectionMatrixInverse),this.clouds.rotation.y+=t*9e-4,Ot.uNight.value>.5){const r=this.info.lamps.map(l=>[l[0],l[2],-l[1],(l[0]-e.x)**2+(-l[1]-e.z)**2]).sort((l,c)=>l[3]-c[3]);for(let l=0;l<6;l++)r[l]&&Ot.uLamp.value[l].set(r[l][0],r[l][1],r[l][2],1)}}}const jg=[["Bip01",-1,[0,.89518,-0],[0,0,0,1],[0,.8952,-0],[-.5,-.5,-.5,.5]],["Spine",0,[-.00163,0,.12026],[-.5,-.5,-.499999,.500001],[-0,1.0154,-.0016],[.488748,.511004,.488749,.511004]],["Spine1",1,[.15317,-12e-5,-0],[0,0,0,1],[-0,1.1685,-.0086],[.481712,.517642,.481713,.517643]],["Spine2",2,[.15318,-12e-5,-0],[0,0,0,1],[-0,1.3212,-.0197],[.48971,.510082,.48971,.510083]],["Neck",3,[.19914,.01563,0],[0,0,0,1],[-0,1.5208,-.0122],[.568637,.420299,.568638,.4203]],["Head",4,[.06927,0,-0],[0,0,0,1],[-0,1.5871,.0081],[.536467,.460654,.536468,.460655]],["LClavicle",4,[-.06207,.00709,.07282],[0,0,0,1],[.0728,1.4594,-.0236],[-.717973,.085068,-.072636,.687024]],["LUpperArm",6,[.14108,-0,0],[0,0,0,1],[.2104,1.4281,-.0254],[-.609849,.237161,-.289402,.698631]],["LForearm",7,[.2858,-0,-0],[0,0,0,1],[.4161,1.2299,-.0192],[-.642504,.123895,-.410052,.635371]],["LHand",8,[.27092,0,0],[0,0,0,1],[.5876,1.0456,.0809],[.895309,-.41161,.183341,.002305]],["RClavicle",4,[-.06207,.00709,-.07282],[0,0,0,1],[-.0728,1.4594,-.0236],[-.072637,.687026,-.717974,.085067]],["RUpperArm",10,[.14108,-0,0],[0,0,0,1],[-.2104,1.4281,-.0254],[-.289402,.698632,-.609849,.23716]],["RForearm",11,[.2858,0,0],[0,0,0,1],[-.4161,1.2299,-.0192],[-.410052,.635371,-.642503,.123894]],["RHand",12,[.27092,0,0],[0,0,0,1],[-.5876,1.0456,.0809],[-.182906,-.00231,-.89325,.410664]],["LThigh",1,[-.12021,-.00372,.08837],[0,0,0,1],[.0884,.8952,-0],[.425348,-.425872,-.540535,.587822]],["LCalf",14,[.39904,0,-0],[0,0,0,1],[.1095,.497,.0163],[.450805,-.398826,-.575762,.553363]],["LFoot",15,[.39669,0,0],[0,0,0,1],[.117,.1016,-.0145],[.429632,-.437626,-.553662,.563345]],["RThigh",1,[-.12021,-.00372,-.08837],[0,0,0,1],[-.0884,.8952,0],[.540534,-.587821,-.425349,.425873]],["RCalf",17,[.39904,0,0],[0,0,0,1],[-.1095,.497,.0163],[.575761,-.553362,-.450806,.398827]],["RFoot",18,[.39669,0,-0],[0,0,0,1],[-.117,.1016,-.0145],[.553662,-.563344,-.429633,.437627]]];new Kt;class Zg{constructor(t){this.n=t.length,this.idx={},this.par=[],this.t=[],this.pre=[],this.r=[],this.r0=[],this.wp=[],this.wq=[],this.s=[],this.bones=[],this.inv=[],this.bp=[],this.bq=[],t.forEach((e,n)=>{this.idx[e.n]=n,this.par[n]=e.p;const s=e.p>=0?t[e.p]:null,a=s?s.bq.clone().invert():new Ce,o=e.t||(s?e.bp.clone().sub(s.bp).applyQuaternion(a):e.bp.clone()),r=e.q||a.clone().multiply(e.bq);this.t.push(o),this.pre.push(r),this.r0.push(r.clone().invert().multiply(a.clone().multiply(e.bq))),this.r.push(this.r0[n].clone()),this.wp.push(e.bp.clone()),this.wq.push(e.bq.clone()),this.s.push(new W(1,1,1));const l=new Lu;l.matrixAutoUpdate=!1,l.matrixWorldAutoUpdate=!1,this.bones.push(l),this.inv.push(new Kt().compose(e.bp,e.bq,new W(1,1,1)).invert()),this.bp.push(e.bp),this.bq.push(e.bq)}),this.skel=new Ql(this.bones,this.inv),this.off=new W}fkOne(t){const e=this.par[t];e<0||(this.wp[t].copy(this.t[t]).applyQuaternion(this.wq[e]).add(this.wp[e]),this.wq[t].copy(this.wq[e]).multiply(this.pre[t]).multiply(this.r[t]))}fk(t=0){for(let e=t;e<this.n;e++)this.fkOne(e)}write(){for(let t=0;t<this.n;t++)this.bones[t].matrixWorld.compose(this.wp[t],this.wq[t],this.s[t])}setWorldQ(t,e){const n=this.par[t];this.r[t].copy(this.wq[n]).multiply(this.pre[t]).invert().multiply(e),this.wq[t].copy(e)}}const uo=new W,fa=new W,Jg=new W,Dh=new W,ds=new Ce,Cl=new Ce;function ba(i,t,e,n,s,a,o=1){const r=i.wp[t],l=i.t[e].length(),c=i.t[n].length();uo.copy(s).sub(r);let h=uo.length();const f=(l+c)*.999;h>f&&(uo.multiplyScalar(f/h),h=f),h=Math.max(h,Math.abs(l-c)+.01);const u=uo.normalize(),p=(l*l-c*c+h*h)/(2*h),g=Math.sqrt(Math.max(0,l*l-p*p));fa.copy(a).addScaledVector(u,-a.dot(u)),fa.lengthSq()<1e-6&&fa.set(0,0,1).addScaledVector(u,-u.z),fa.normalize();const v=Jg.copy(r).addScaledVector(u,p).addScaledVector(fa,g),m=(M,S,A)=>{const y=Dh.copy(i.wp[S]).sub(i.wp[M]).normalize();ds.setFromUnitVectors(y,A),o<1&&ds.slerp(Cl.identity(),1-o),i.setWorldQ(M,ds.multiply(i.wq[M]))},d=v.clone().sub(r).normalize();m(t,e,d),i.fkOne(e);const _=Dh.copy(r).addScaledVector(u,h).sub(i.wp[e]).normalize().clone();i.fkOne(n),m(e,n,_),i.fkOne(n)}const Ih=jg.map(i=>({n:i[0],p:i[1],t:new W(...i[2]),q:new Ce(...i[3]),bp:new W(...i[4]),bq:new Ce(...i[5])}));function Qg(i={}){const t=[];return Ih.forEach((e,n)=>{const s=i[e.n]??1,a=e.p>=0?Ih[e.p]:null,o=a?e.bp.clone().sub(a.bp).multiplyScalar(s).add(t[e.p].bp):new W(0,e.bp.y*(i.leg??1)+.012,0);t.push({n:e.n,p:e.p,bp:o,bq:e.bq.clone(),t:e.t.clone().multiplyScalar(s),q:e.q.clone()})}),t}class tx{constructor(t){const e=new DataView(t),n=e.getUint32(0,!0);this.h=JSON.parse(new TextDecoder().decode(new Uint8Array(t,4,n))),this.buf=t,this.o=4+n;for(const s of Object.values(this.h.clips))s.q=new Int16Array(t,this.o+s.o,s.n*80),s.h=new Int16Array(t,this.o+s.o+s.n*160,s.n*3)}sample(t,e,n,s=1){const a=this.h.clips[t];let o=e*a.fps,r,l;a.loop?(o=(o%a.n+a.n)%a.n,r=Math.floor(o),l=(r+1)%a.n):(o=Math.max(0,Math.min(a.n-1.001,o)),r=Math.floor(o),l=Math.min(a.n-1,r+1));const c=o-r,h=a.q,f=n.w+s,u=f>0?s/f:1;for(let g=0;g<20;g++){const v=(r*20+g)*4,m=(l*20+g)*4;ds.set(h[v],h[v+1],h[v+2],h[v+3]).normalize(),Cl.set(h[m],h[m+1],h[m+2],h[m+3]).normalize(),ds.slerp(Cl,c),u>=1?n.q[g].copy(ds):n.q[g].slerp(ds,u)}const p=a.h;for(let g=0;g<3;g++){const v=(p[r*3+g]*(1-c)+p[l*3+g]*c)/8e3,m="xyz"[g];n.h[m]=u>=1?v:n.h[m]+(v-n.h[m])*u}return n.w=f,a}}const Nh=()=>({q:Array.from({length:20},()=>new Ce),h:new W,w:0}),{add:hi,sub:ex,sc:Ta,nz:kl,lp:da}=sc,ix=i=>new W(...i),nx=()=>new Ce,Zu={mops:{l:.34,h:.25,r:.118,hip:.098,hd:1.1,sn:.3,ear:"fold",tail:"curl",c:14267268,belly:15191462,mask:2761248,earc:2761248,eye:1.3,leg:.034,neck:.7,bark:1.25},jezevcik:{l:.62,h:.17,r:.088,hip:.08,hd:.92,sn:1.05,ear:"long",tail:"thin",c:5910298,belly:10115630,mask:8012578,earc:4662031,eye:1,leg:.03,neck:.9,bark:1.35},pudl:{l:.36,h:.36,r:.11,hip:.095,hd:.92,sn:.92,ear:"puff",tail:"pom",c:13201722,belly:14388565,mask:13201722,earc:11098668,eye:1,leg:.03,neck:1,puff:1,bark:1.4},husky:{l:.56,h:.5,r:.138,hip:.115,hd:1.16,sn:.85,ear:"point",tail:"bush",c:5593958,belly:15790057,mask:16053230,earc:4475477,eye:1,iris:6731752,leg:.042,neck:1,bark:.85},vlcak:{l:.62,h:.54,r:.138,hip:.11,hd:1.18,sn:1.05,ear:"point",tail:"bush",c:10119738,belly:13081186,saddle:2301982,mask:2761504,earc:3352863,eye:.92,leg:.042,neck:1.1,bark:.72},jack:{l:.36,h:.28,r:.088,hip:.076,hd:.9,sn:.8,ear:"fold",tail:"up",c:15855334,belly:16184558,mask:11561524,earc:9062946,patch:11561524,eye:1.05,leg:.027,neck:.95,bark:1.45},corgi:{l:.48,h:.24,r:.116,hip:.112,hd:1.08,sn:.82,ear:"point",tail:"stub",c:14256702,belly:16183782,mask:16183782,earc:13202988,eye:1.05,leg:.036,neck:.85,bark:1.2},cane:{l:.6,h:.52,r:.152,hip:.122,hd:1.26,sn:.7,ear:"flop",earL:.205,tail:"otter",c:3881284,belly:4670545,mask:4933717,earc:5657186,chest:15921128,eye:.95,leg:.046,neck:1,bark:.62},labrador:{l:.6,h:.5,r:.146,hip:.122,hd:1.2,sn:.92,ear:"flop",tail:"otter",c:14465144,belly:15256984,mask:14465144,earc:12753496,eye:.95,leg:.044,neck:1,bark:.8}};function Ju({g:i,B0:t,b:e,HP:n,hh:s,hs:a,W:o,ex:r,eP:l,er:c,sn:h,c:f,bl:u,mk:p,ec:g,pf:v}){const m=q(2230539),d=a,_=[1,0,0],M=[0,1,0];t.mask;const S=(y,x,b)=>{const R=Math.cos(b);return e==="husky"||e==="corgi"?R<.3||y>3?p:f:e==="jack"?Math.sin(b)*R>-.2&&y<4?p:f:y>(e==="vlcak"?3:2)&&(e==="mops"||e==="vlcak")||y>4?p:f};i.loft([[-.105,.07,.066,.03],[-.075,.118,.112,.034],[-.01,.132,.124,.034],[.045,.122,.112,.024],[.082,.08+.02*(1-h),.066+.02*(1-h),-.012],[.082+.07*h,.064,.046,-.02],[.082+.125*h,.05,.036,-.022]].map(([y,x,b,R])=>({p:s(0,R+.012,y),r:[x*d,b*d],w:o("Head")})),{n:8,x:_,z:M,cap0:!0,cap1:!0,wob:.035+v*.05,e:2.4,col:S}),i.loft([{p:s(0,-.02,.035),r:[.052*d,(.045+.055*h)*d],w:o("Head")},{p:s(0,-.05,.04),r:[.05*d,(.04+.055*h)*d],w:o("Jaw")}],{n:8,col:m,wob:0}),i.loft([[.02,.06,.02,-.052],[.075,.058,.02,-.06],[.082+.066*h,.05,.018,-.064],[.078+.112*h,.036,.014,-.062]].map(([y,x,b,R])=>({p:s(0,R,y),r:[x*d,b*d],w:o("Jaw")})),{n:6,x:_,z:M,cap0:!0,cap1:!0,wob:.03,col:(y,x,b)=>Math.cos(b)>.5?m:e==="mops"||e==="vlcak"||e==="cane"?p:u}),i.ico(s(0,.01,.092+.13*h),Ta([.028,.021,.018],d),[.012,.01,.012],o("Head"),{m:[1.6,0,0],d:0}),i.loft([[0,.026,.006,"Tongue"],[.05,.029,.006,"Tongue"],[.056,.03,.006,"Tongue2"],[.078,.031,.006,"Tongue2"],[.096,.018,.005,"Tongue2"]].map(([y,x,b,R])=>({p:s(0,-.044,.07+y*(.6+.5*h)),r:[x*d,b*d],w:o(R)})),{n:6,x:_,z:M,col:q(14377074),cap0:!0,cap1:!0,wob:.02});for(const y of[1,-1])i.tri(s(y*.03,-.03,.078+.09*h),s(y*.042,-.03,.07+.08*h),s(y*.037,-.052,.078+.086*h),[.9,.88,.8],o("Head"));const A=q(t.iris??4860950);for(const[y,x]of[[1,"L"],[-1,"R"]]){const b=hi(n,[y*r,l[1],l[2]]),R=c*(y>0?1.04:.96);i.ico(b,R,k=>Ht([.8,.81,.84],(.8+.2*k[1])*(.55+.45*Math.max(0,k[2]))),o("Eye"+x),{d:1,m:[1.2,0,0]});const L=(k,N,X,O,$)=>{for(let U=0;U<$;U++){const Q=U/$*6.2832,_t=(U+1)/$*6.2832;i.tri(hi(b,[0,0,N]),hi(b,[Math.cos(Q)*k,Math.sin(Q)*k,N-k*k/(2*R)-5e-4]),hi(b,[Math.cos(_t)*k,Math.sin(_t)*k,N-k*k/(2*R)-5e-4]),X,o("Eye"+x),O)}};L(R*.6,R*1.015,A,[1,0,0],7),L(R*.38,R*1.035,[.01,.008,.01],[1.5,0,0],6),i.quad(...[[-.05,.2],[.12,.2],[.12,.38],[-.05,.38]].map(([k,N])=>hi(b,[k*R+R*.12,N*R,R*1.045])),[1,1,1],o("Eye"+x),[0,.5,0]),i.ico(b,R*1.12,Ht(f,.85),o("Lid"+x),{d:1,cut:k=>k[1]<-.05}),i.box(hi(b,[0,c*1.1,c*.5]),[c*1.15,c*.24,c*.5],Ht(e==="husky"?q(16053230):g,.9),o("Brow"+x),{x:kl([1,-y*.18,-y*.2])});const P=s(y*.085,.11,-.015),I=o("Ear"+x),C=t.ear;if(C==="hare")i.tube([s(y*.045,.105,-.01),s(y*.06,.22,-.045),s(y*.072,.345,-.08),s(y*.07,.44,-.125)],[[.026*d,.012*d],[.04*d,.014*d],[.036*d,.012*d],[.008*d,.004*d]],(k,N)=>k===2?Ht(g,.45):N===1||N===2?pe(g,q(14256768),.5):g,I,{n:5,ref:[0,0,1]});else if(C==="point"){const k=s(y*.04,.12,0),N=s(y*.122,.092,-.01),X=s(y*.088,.092,-.055),O=s(y*.108,.245,-.012),$=s(y*.085,.112,.02);i.tri(k,$,O,pe(g,q(14256768),.45),I),i.tri($,N,O,pe(g,q(14256768),.45),I),i.tri(N,X,O,g,I),i.tri(X,k,O,g,I)}else{const k=t.earL||{fold:.085,flop:.125,long:.185,puff:.15}[C],N={fold:.04,flop:.046,long:.05,puff:.058}[C];if(C==="puff")for(let X=0;X<5;X++)i.ico(hi(P,Ta([y*(.03+X*.004),.012-X*.036,-.004+X%2*.012],d)),(.046-X*.002)*d,Ht(g,.95+.1*(X%2)),I,{wob:.22,s:X+y});else{const X=t.earL?[s(y*.058,.116,-.022),s(y*.128,.1,-.018),s(y*.16,.092-k*.5,-.006),s(y*.15,.092-k,.01)]:[s(y*.06,.122,0),s(y*.118,.112,.01),s(y*.142,.112-k*.55,.02),s(y*.134,.112-k,.028)];i.tube(X,[[N*d,.014*d],[N*1.1*d,.014*d],[N*1.05*d,.012*d],[N*.4*d,.008*d]],g,I,{n:5,ref:[0,0,1]})}}}if(v)for(let y=0;y<16;y++){const x=y*2.4,b=1-y/16*.9,R=Math.sqrt(1-b*b);i.ico(s(Math.sin(x)*R*.085,.13+b*.06,Math.cos(x)*R*.075-.035),.046*d,Ht(f,.95+.15*(y%3)/2),o("Head"),{wob:.22,s:y})}}const Uh=["FL","FR","BL","BR"];function Qu(i,t={}){const e={...Zu[i],...t},n=new Xs(t.seed||11,.09),s=[],a={},o=(at,z,nt)=>{a[at]=s.length,s.push({n:at,p:z===null?-1:a[z],bp:ix(nt),bq:nx()})},r=e.l*.92,l=e.h*.88,c=e.r*1.18,h=e.hip*1.18,f=.88*e.hd;e.leg*=1.28;const u=l+c*.35,p=r*.42,g=-r*.48,v=e.neck,m=[0,u+c*.7+.135*v*f,p+c*.72+.06*v*f],d=(at,z,nt)=>[m[0]+at*f,m[1]+z*f,m[2]+nt*f],_=e.sn,M=.054*e.eye*f,S=.058*f,A=[0,.074*f,.068*f];o("Root",null,[0,u,0]),o("Chest","Root",[0,u,p*.35]),o("Hips","Root",[0,u-.01,g*.5]),o("Neck","Chest",[0,u+c*.35,p+c*.25]),o("Head","Neck",m),o("Jaw","Head",d(0,-.03,.05)),o("Tongue","Jaw",d(0,-.044,.07)),o("Tongue2","Tongue",d(0,-.044,.07+.05*(.6+.5*_)));for(const[at,z]of[[1,"L"],[-1,"R"]])o("Eye"+z,"Head",hi(m,[at*S,A[1],A[2]])),o("Lid"+z,"Head",hi(m,[at*S,A[1],A[2]])),o("Brow"+z,"Head",hi(m,[at*S,A[1]+M*1.25,A[2]+M*.6])),o("Ear"+z,"Head",d(at*.085,.11,-.015));const y=[0,u+h*.55,g-h*.55];o("Tail","Hips",y),o("Tail2","Tail",hi(y,[0,.08*f,-.09*f])),Uh.forEach((at,z)=>{const nt=z%2?-1:1,rt=z<2,Mt=nt*(rt?c*.62:h*.66),dt=rt?u-c*.12:u-h*.1,yt=rt?p*.82:g*.86;o(at,rt?"Chest":"Hips",[Mt,dt,yt]),o(at+"2",at,[Mt,dt*.5,yt+(rt?-.018:.03)]),o(at+"3",at+"2",[Mt,.03,yt+(rt?0:-.035)])});const x=at=>[[a[at],1]],b=(at,z,nt)=>[[a[at],1-nt],[a[z],nt]],R=q(e.c),L=q(e.belly),P=e.saddle?q(e.saddle):R,I=q(e.mask),C=q(e.earc),k=e.patch?q(e.patch):null;q(2230539);const N=at=>Math.cos(at)<-.35,X=at=>Math.cos(at)>.55,O=e.puff?1:0;n.loft([[g-h*.7,.35,-.01,x("Hips")],[g-h*.3,.86,0,x("Hips")],[g*.55,1,0,x("Hips")],[0,.9,0,x("Root")],[p*.55,1.02,-.004,x("Chest")],[p+c*.25,1,0,x("Chest")],[p+c*.72,.62,.02,b("Chest","Neck",.4)]].map(([at,z,nt,rt],Mt)=>{const dt=Mt<3?h:Mt===3?(h+c)/2:c;return{p:[0,u+nt,at],r:[dt*z*(i==="corgi"?1.05:1),dt*z*1.06],w:rt}}),{n:8,ph:0,x:[1,0,0],z:[0,1,0],cap0:!0,cap1:!0,wob:.05+O*.1,col:(at,z,nt)=>e.chest&&at>4&&Math.cos(nt)<.2?q(e.chest):N(nt)?L:(X(nt)||e.saddle&&Math.cos(nt)>.1)&&at>0&&at<5?P:k&&(at*7+z*3)%11<3?k:R}),n.tube([[0,u+c*.1,p+c*.1],da([0,u+c*.2,p+c*.4],m,.5),hi(m,[0,-.02,-.02*f])],[c*.8,c*.6*(i==="mops"?1.2:1),.105*f],(at,z)=>z===0||z===5||z===1?P:R,[x("Chest"),x("Neck"),x("Head")],{n:7,wob:.05+O*.1});const $=[1,0,0],U=[0,1,0];if(Ju({g:n,B0:e,b:i,HP:m,hh:d,hs:f,W:x,ex:S,eP:A,er:M,sn:_,c:R,bl:L,mk:I,ec:C,pf:O}),O)for(let at=0;at<26;at++){const z=at*2.4,nt=p*.9-at/26*r*.62;n.ico([Math.sin(z)*c*.86,u+Math.cos(z)*c*.84,nt],c*.42,Ht(R,.92+.2*(at%3)/2),x(nt>0?"Chest":"Root"),{wob:.2,s:at})}const Q={curl:[[0,0,0],[0,.06,-.03],[.03,.085,.01],[.02,.055,.035]],thin:[[0,0,0],[0,.035,-.1],[0,.09,-.17],[0,.15,-.21]],pom:[[0,0,0],[0,.06,-.03],[0,.12,-.05]],bush:[[0,0,0],[0,.01,-.12],[0,.06,-.24],[0,.15,-.31]],up:[[0,0,0],[0,.06,-.04],[0,.13,-.05]],stub:[[0,0,0],[0,.025,-.03]],otter:[[0,0,0],[0,.025,-.13],[0,.07,-.25],[0,.12,-.33]]}[e.tail],_t={curl:[.024,.024,.02,.01],thin:[.02,.015,.01,.004],pom:[.013,.012,.012],bush:[.034,.06,.058,.01],up:[.014,.012,.006],stub:[.04,.03],otter:[.034,.03,.022,.008]}[e.tail],ot=Math.max(.75,l/.5+.25);if(n.tube(Q.map(at=>hi(y,Ta(at,ot))),_t.map(at=>at*ot),at=>e.saddle&&at<2?P:R,Q.map((at,z)=>z<2?b("Tail","Tail2",z*.6):x("Tail2")),{n:5,ref:[1,0,0],wob:.1}),e.tail==="pom")for(let at=0;at<5;at++)n.ico(hi(y,[Math.sin(at*2)*.016,.125*ot+Math.cos(at*2)*.016,-.055*ot]),.036,Ht(R,1.05),x("Tail2"),{wob:.2,s:at});if(Uh.forEach((at,z)=>{const nt=z<2,rt=s[a[at]].bp.toArray(),Mt=s[a[at+"2"]].bp.toArray(),dt=s[a[at+"3"]].bp.toArray(),yt=e.leg,Wt=z%2?-1:1,At=i==="husky"||i==="corgi"||i==="jack"||i==="vlcak"?L:R;n.tube([hi(rt,[-Wt*.012,yt*.8,0]),da(rt,Mt,.35),Mt,da(Mt,dt,.5),hi(dt,[0,-.006,0])],nt?[yt*1.7,yt*1.45,yt*1,yt*.86,yt*.9]:[yt*1.9,yt*1.95,yt*1.05,yt*.82,yt*.88],Yt=>Yt<2?R:At,[x(nt?"Chest":"Hips"),x(at),b(at,at+"2",.5),x(at+"2"),b(at+"2",at+"3",.5)],{n:6,ref:[0,0,1],wob:.04+O*.1}),n.loft([[-yt*.75,.72,.7],[yt*.3,1.12,.92],[yt*1.5,.96,.66],[yt*1.95,.5,.4]].map(([Yt,qt,gt])=>({p:[dt[0],yt*.62*gt,dt[2]+Yt],r:[yt*qt,yt*.62*gt],w:x(at+"3")})),{n:6,x:$,z:U,col:At,cap0:!0,cap1:!0,wob:.04}),O&&n.ico(da(Mt,dt,.55),yt*1.9,Ht(R,1.02),x(at+"2"),{wob:.2,s:z})}),t.collar!==null){const at=da([0,u+c*.2,p+c*.4],m,.52),z=kl(ex(m,[0,u+c*.1,p+c*.1])),nt=kl(sc.cr(z,[1,0,0])),rt=c*.66*(i==="mops"?1.15:1);n.loft([-.014,.014].map(Mt=>({p:hi(at,Ta(z,Mt)),r:[rt,rt],x:[1,0,0],z:nt,w:x("Neck")})),{n:8,col:q(t.collar??2854864),m:[.5,0,0],wob:.01}),n.ico(hi(at,Ta(nt,nt[1]>0?-rt-.014:rt+.014)),.014,q(15906588),x("Neck"),{m:[1.6,.1,0]})}return{geo:n.build(!0),defs:s,ix:a,tris:n.tris,B:e,breed:i,hs:f,h:l,by:u,l:r,r:c,zc:p,zh:g,er:M}}function sx(i){return Qu("jack",{l:.24,h:.14,r:.07,hip:.088,hd:.66,sn:.42,ear:"hare",tail:"stub",c:i?15906588:10123086,belly:15392713,mask:i?15906588:11044186,earc:i?16766042:9070658,patch:null,eye:1.35,leg:.022,neck:.5,collar:null,seed:21})}const{add:yi,sub:Fh,sc:qe,nz:Fi,cr:ax,lp:di}=sc;function ox(i){const t=i.sex==="f",e=new Xs(i.seed||7,.085),n=xn((i.seed||7)+5),s=.7*(i.leg||1),a=.86,o={leg:s,LCalf:s,RCalf:s,LFoot:s,RFoot:s,LForearm:a,RForearm:a,LHand:a,RHand:a,Head:1,LUpperArm:t?.86:1.02,RUpperArm:t?.86:1.02},r=Qg(o),l={};r.forEach((B,F)=>l[B.n]=F);const c=(t?1.52:1.54)*(i.head||1),h=r[l.Head].bp.clone().add(new W(0,-.012,.006)),f=i.fw||1,u=(B,F,lt)=>[h.x+B*c*f,h.y+F*c,h.z+lt*c],p=()=>new Ce,g=(i.eye||[.044,.041]).map(B=>B*1),v=i.ex??.0465,m=.138,d=.104,_=l.Head,M=i.animal?Zu[i.animal]:null,S=M?u(0,.085,.01):null,A=M?c*.86*M.hd:0,y=(B,F,lt)=>[S[0]+B*A,S[1]+F*A,S[2]+lt*A],x=(B,F,lt)=>{l[B]=r.length,r.push({n:B,p:F,bp:new W(...lt),bq:p()})};if(M){const B=M.sn,F=.058*A,lt=.074*A,Z=.068*A;x("Jaw",_,y(0,-.03,.05)),x("Tongue",l.Jaw,y(0,-.044,.07)),x("Tongue2",l.Tongue,y(0,-.044,.07+.05*(.6+.5*B)));for(const[ft,E]of[[1,"L"],[-1,"R"]])x("Eye"+E,_,[S[0]+ft*F,S[1]+lt,S[2]+Z]),x("Lid"+E,_,[S[0]+ft*F,S[1]+lt,S[2]+Z]),x("Brow"+E,_,[S[0]+ft*F,S[1]+lt+.065*A,S[2]+Z+.03*A]),x("Ear"+E,_,y(ft*.085,.11,-.015))}else x("Jaw",_,u(0,.045,-.035)),x("Tongue",l.Jaw,u(0,.012,.045)),x("Tongue2",l.Tongue,u(0,.012,.092)),x("EyeL",_,u(v,m,d)),x("EyeR",_,u(-v,m,d)),x("LidL",_,u(v,m,d)),x("LidR",_,u(-v,m,d)),x("BrowL",_,u(v,.188,.118)),x("BrowR",_,u(-v,.188,.118));const b=B=>[[l[B],1]],R=(B,F,lt)=>[[l[B],1-lt],[l[F],lt]],L=B=>r[l[B]].bp.toArray(),P=q(i.skin||14920582),I=q(i.hair?.c??3810326),C=q(i.hair?.c2??i.hair?.c??3810326),k=q(i.top.c),N=q(i.top.shirt??15263456),X=q(i.bot.c),O=q(i.shoes??15329250),$=q(2230539),U=b("Head"),Q=i.belly||0,_t=i.beard==="stubble"||i.beard==="scruff",ot=i.wide||1,at=r[0].bp.y,z=B=>at+B,nt=i.top.t,rt=[[-.115,.088,.078,0,b("Bip01")],[-.03,.16,.12,0,b("Bip01")],[.07,.158,.116,.4,R("Bip01","Spine",.5)],[.19,t?.128:.15,t?.096:.108,1,R("Spine","Spine1",.5)],[.33,t?.146:.168,t?.118:.116,.75,R("Spine1","Spine2",.5)],[.46,t?.16:.196,.122,.2,b("Spine2")],[.545,t?.14:.178,.092,0,b("Spine2")],[.6,.08,.07,0,R("Spine2","Neck",.4)]].map(([B,F,lt,Z,ft],E)=>({p:[0,z(B),-.012+Q*Z*.055+(E>4?-.012:0)],r:[F*ot+Q*Z*.03,lt*(ot*.5+.5)+Q*Z*.085],w:ft,ao:E<2?.7:1})),Mt=nt==="blazer"||nt==="jacket"||nt==="coat"||nt==="vest",dt=B=>Math.abs(Math.atan2(Math.sin(B),Math.cos(B)))<.3,yt={blazer:1,coat:1,hoodie:1,sweater:1,jacket:1}[nt];if(e.loft(rt,{n:8,col:(B,F,lt)=>M?dt(lt)&&B>2?q(M.chest??M.belly):B<2?Ht(k,.9):k:B<2?yt?Ht(k,.92):X:Mt&&dt(lt)&&B>=(nt==="coat"?4:3)?N:nt==="polo"&&dt(lt)&&B>=5?P:k,cap0:!0,c0:X,cap1:!0,wob:.035}),yt||nt==="dress"){const B=nt==="coat"?.4:nt==="dress"?.42:.15,F=nt==="dress"?1.35:1.1,lt=[{p:[0,z(.075),-.012+Q*.03],r:[rt[2].r[0]*1.03,rt[2].r[1]*1.04],w:rt[2].w},{p:[0,z(.075-B*.5),-.012],r:[.176*ot*(1+(F-1)*.5),.136+Q*.02],w:b("Bip01")}];B>.3?lt.push({p:[0,z(.075-B),-.012],r:[.185*ot*F,.15*F],w:b("Bip01"),ao:.8}):lt[1].p[1]=z(.075-B),e.loft(lt,{n:8,col:(Z,ft,E)=>Mt&&dt(E)&&nt==="coat"?Ht(X,.8):k,wob:.05})}else M||e.loft([{p:[0,z(.045),-.012+Q*.03],r:[rt[2].r[0]*1.03,rt[2].r[1]*1.03],w:rt[2].w},{p:[0,z(.085),-.012+Q*.03],r:[rt[2].r[0]*1.02,rt[2].r[1]*1.02],w:rt[2].w}],{n:8,col:q(i.belt??2759698)});if(Mt)for(const B of[1,-1]){const F=rt[5].r[1]-.012;e.tri([B*.012,z(.22),rt[3].r[1]+Q*.13+.004],[B*.1,z(.44),F+.012],[B*.056,z(.585),.062],Ht(k,1.35),b("Spine2")),e.tri([B*.1,z(.44),F+.012],[B*.118,z(.5),F-.01],[B*.056,z(.585),.062],Ht(k,1.2),b("Spine2"))}if(nt==="jacket"){e.box([0,z(.2),rt[3].r[1]-.006+Q*.14],[.012,.16,.012],q(12171709),b("Spine1"),{});for(const B of[1,-1])e.box([B*.062,z(.38),.108],[.06,.008,.01],q(13224397),b("Spine2"),{x:Fi([1,B*.55,0])})}if(nt==="hoodie"){e.tube([[-.095,z(.585),.02],[-.085,z(.6),-.075],[0,z(.585),-.125],[.085,z(.6),-.075],[.095,z(.585),.02]],[.022,.045,.058,.045,.022],Ht(k,.92),b("Spine2"),{n:5});for(const B of[1,-1])e.tube([[B*.035,z(.555),.085],[B*.04,z(.49),.122],[B*.036,z(.42),.122]],.006,q(15921386),b("Spine2"),{n:3});e.box([0,z(.13),rt[3].r[1]+.004+Q*.13],[.17,.09,.02],Ht(k,.86),b("Spine"))}if(i.top.print){const B=i.top.print.map(q),F=lt=>lt<.3?.112:.118;for(let lt=0;lt<15;lt++){const Z=lt%2?1:-1,ft=Z*(.02+n()*.085),E=.2+n()*.3,w=.012+n()*.022,G=.008+n()*.03,st=F(E)+.01-Math.abs(ft)*.22;e.tri([ft-w,z(E),st],[ft+w,z(E+(n()-.5)*.03),st],[ft+(n()-.5)*w*2,z(E+G),st],B[lt%B.length],b(E>.38?"Spine2":"Spine1"))}}if(nt==="polo"||nt==="shirt")for(const B of[1,-1])e.quad([0,z(.555),.078],[B*.06,z(.535),.088],[B*.078,z(.6),.03],[B*.05,z(.625),.04],Ht(k,1.25),b("Spine2"));nt==="sweater"&&e.loft([{p:[0,z(.575),-.022],r:[.092,.08],w:b("Spine2")},{p:[0,z(.625),-.018],r:[.074,.066],w:b("Neck")}],{n:8,col:Ht(k,1.12)});const Wt=t?.052:.07*(i.neck||1);if(e.loft([{p:[0,z(.575),-.014],r:[Wt*1.18,Wt*1.1],w:R("Spine2","Neck",.5)},{p:[0,z(.64),-.006],r:[Wt,Wt],w:b("Neck")},{p:[0,h.y+.035*c,.002],r:[Wt*1.02,Wt*1.05],w:b("Head"),ao:.55}],{n:7,col:Ht(P,.93)}),i.scarf){const B=q(i.scarf);e.loft([{p:[0,z(.565),-.004],r:[.108,.1],w:b("Spine2")},{p:[0,z(.6),0],r:[.118,.112],w:b("Spine2")},{p:[0,z(.645),0],r:[.096,.092],w:b("Neck")},{p:[0,z(.655),0],r:[.066,.064],w:b("Neck")}],{n:9,col:B,wob:.14}),e.box([.052,z(.47),.128],[.078,.22,.026],Ht(B,.9),b("Spine2"),{y:Fi([.12,1,.02])})}if(i.collar){const B=q(i.collar),F=z(.625);e.loft([{p:[0,F-.017,-.006],r:[Wt*1.24,Wt*1.24],w:b("Neck")},{p:[0,F+.017,-.004],r:[Wt*1.22,Wt*1.22],w:b("Neck")}],{n:9,col:B,m:[.5,0,0]}),e.ico([0,F-.036,Wt*1.28],[.017,.02,.007],q(15906588),b("Neck"),{m:[1.6,.15,0]});for(let lt=0;lt<7;lt++){const Z=(lt-3)*.62+.3;e.ico([Math.sin(Z)*Wt*1.27,F,Math.cos(Z)*Wt*1.27-.005],.008,q(14211806),b("Neck"),{m:[1.4,0,0]})}}for(const B of[1,-1]){const F=B>0?"L":"R",lt=L(F+"UpperArm"),Z=L(F+"Forearm"),ft=L(F+"Hand"),E=i.top.t==="vest"?N:k,w={tee:.42,polo:.5,dress:.3,vest:0}[nt]??1,G=t?.049:.064*(.6+.4*ot),st=t?.038:.05;Fi(Fh(Z,lt)),e.ico(yi(lt,[-B*.014,-.006,0]),[G*1.22,G*1.16,G*1.2],E,R(F+"Clavicle",F+"UpperArm",.5),{d:0,wob:.05}),e.ico(yi(lt,[-B*.07,.006,-.004]),[G*1.35,G*1.02,G*1.25],nt==="vest"?k:E,R("Spine2",F+"Clavicle",.6),{d:0,wob:.05}),e.tube([di(lt,Z,.02),di(lt,Z,.22),di(lt,Z,.5),di(lt,Z,.92),di(Z,ft,.12),di(Z,ft,.55),di(Z,ft,.97)],[G*1.02,G*1.12,G*1.04,G*.92,st*1.05,st*.98,st*.78],et=>{const ut=et/6;return w>=1?et===5&&i.top.cuff!==void 0?q(i.top.cuff):E:ut<w?E:nt==="vest"?N:P},[R(F+"Clavicle",F+"UpperArm",.8),b(F+"UpperArm"),b(F+"UpperArm"),R(F+"UpperArm",F+"Forearm",.35),R(F+"UpperArm",F+"Forearm",.75),b(F+"Forearm"),b(F+"Forearm")],{n:6,ref:[0,0,1]}),i.band&&B>0&&e.tube([di(Z,ft,.82),di(Z,ft,.93)],st*.98,q(i.band),b(F+"Forearm"),{n:6,ref:[0,0,1],m:[.8,0,0]});const K=Fi([B*.05,-.066,.052]),ct=Fi(Fh([0,.1,1],qe(K,K[2]+K[1]*.1))),ht=Fi(ax(K,ct)),tt=t?1.1:1.34,J=(et,ut,xt)=>yi(ft,yi(yi(qe(K,et*tt),qe(ct,ut*tt)),qe(ht,xt*tt*B))),vt=b(F+"Hand"),Et=i.gloves!==void 0?q(i.gloves):P,D=M?q(15328474):Et;e.loft([[-.012,.026,.021],[.03,.044,.026],[.078,.05,.026],[.1,.046,.02]].map(([et,ut,xt])=>({p:J(et,0,0),r:[ut*tt,xt*tt],x:ct,z:ht,w:vt})),{n:6,col:Et,cap0:!0,cap1:!0,wob:.03});for(let et=0;et<4;et++){const ut=(et-1.5)*-.0245,xt=[.92,1.04,1,.8][et];e.tube([J(.09,ut,.002),J(.09+.036*xt,ut*1.05,-.012),J(.086+.056*xt,ut*1.05,-.042),J(.07+.05*xt,ut,-.066)],[.0145*tt,.0142*tt,.013*tt,.01*tt].map(bt=>M?bt*1.35:bt),bt=>bt>1?D:Et,vt,{n:4,ref:ct})}e.tube([J(.018,.036,-.004),J(.046,.06,-.018),J(.08,.062,-.034)],[.017*tt,.0155*tt,.011*tt],Et,vt,{n:4,ref:ht})}i.bot.t==="shorts"||i.bot.t;for(const B of[1,-1]){const F=B>0?"L":"R",lt=L(F+"Thigh"),Z=L(F+"Calf"),ft=L(F+"Foot"),E=t?.08:.09*(.5+.5*ot),w=i.bot.flare||1,G=i.bot.t==="skirt"||nt==="dress"?0:i.bot.t==="shorts"?3:9;e.tube([yi(lt,[-B*.01,.035,-.006]),di(lt,Z,.22),di(lt,Z,.62),di(lt,Z,.97),di(Z,ft,.2),di(Z,ft,.6),di(Z,ft,.985)],[E*1.02,E*1.06,E*.86,E*.7,E*.72,E*.62*w,E*.62*w],ht=>ht<G?X:i.socks&&ht>4?q(i.socks):P,[R("Bip01",F+"Thigh",.5),b(F+"Thigh"),b(F+"Thigh"),R(F+"Thigh",F+"Calf",.4),R(F+"Thigh",F+"Calf",.85),b(F+"Calf"),b(F+"Calf")],{n:7,ref:[0,0,1],ao:ht=>.72+.28*ht}),i.bot.t==="shorts"&&e.tube([di(lt,Z,.3),di(lt,Z,.72)],[E*1.1,E*1.16],X,b(F+"Thigh"),{n:7,ref:[0,0,1],cap0:!1,cap1:!1});const st=b(F+"Foot"),K=ft[0]+B*.008,ct=0;if(e.loft([[-.075,.034,.07,.04],[-.045,.043,.095,.05],[.015,.046,.088,.046],[.085,.052,.058,.032],[.145,.048,.045,.026],[.178,.026,.036,.016]].map(([ht,tt,J,vt])=>({p:[K,ct+.012+J/2,ft[2]+ht],r:[tt,J/2],w:st})),{n:6,x:[1,0,0],z:[0,1,0],col:ht=>M&&ht>3?q(15328474):O,cap0:!0,cap1:!0,wob:.02,e:3}),e.loft([[-.08,.036],[0,.049],[.09,.055],[.15,.049],[.186,.026]].map(([ht,tt])=>({p:[K,ct+.01,ft[2]+ht],r:[tt,.013],w:st})),{n:4,ph:.5,x:[1,0,0],z:[0,1,0],col:q(i.sole??16052974),cap0:!0,cap1:!0,wob:0,e:6}),i.stripe)for(const ht of[1,-1])e.quad([K+ht*.0535,ct+.034,ft[2]-.03],[K+ht*.0575,ct+.03,ft[2]+.1],[K+ht*.05,ct+.052,ft[2]+.11],[K+ht*.049,ct+.074,ft[2]-.01],q(i.stripe),st,[.2,.12,0])}if(M){const B=lt=>lt==="Head"?U:b(lt);return Ju({g:e,B0:{...M},b:i.animal,HP:S,hh:y,hs:A,W:B,ex:.058*A,eP:[0,.074*A,.068*A],er:.054*M.eye*A,sn:M.sn,c:q(M.c),bl:q(M.belly),mk:q(M.mask),ec:q(M.earc),pf:0}),e.tube([[0,z(.02),-.115],[0,z(.04),-.22],[0,z(.13),-.33],[0,z(.26),-.36]],[.034,.03,.022,.008],k,b("Bip01"),{n:5,ref:[1,0,0]}),{geo:e.build(!0),defs:r,ix:l,leg:s,hs:A,tris:e.tris,P:i,sit:0,up:1,Bh:M}}const At=i.jaw||(t?.9:1),Yt=q(13589066),qt=i.beardc!==void 0?q(i.beardc):Ht(I,1.15),gt=B=>({p:u(0,B[0],0),r:[B[1]*c*f,0],f:[B[2]*c,B[3]*c],w:B[4]||U,ao:B[5]??1}),Ee=(B,F,lt)=>{const Z=Math.abs(Math.atan2(Math.sin(F),Math.cos(F)));let ft=P;return _t&&(lt||B===0&&Z<1.9)&&(ft=pe(P,qt,Z<1.75?.46:.2)),!lt&&B<=1&&Z>.4&&Z<1.2&&(ft=pe(ft,Yt,t?.2:.1)),ft};e.loft([gt([.03,.088,.112,.09]),gt([.078,.105*(i.cheek||1),.114,.11]),gt([.132,.109,.098,.122]),gt([.174,.111,.118,.124]),gt([.228,.105,.106,.12]),gt([.276,.082,.072,.094]),gt([.302,.04,.03,.052])],{n:10,col:(B,F,lt)=>Ee(B,lt),m:(B,F,lt)=>{const Z=Math.abs(Math.atan2(Math.sin(lt),Math.cos(lt)));return[0,0,B<=1&&Z<1.25?.75:0]},cap0:!0,c0:$,cap1:!0,e:2.5,wob:.018});const Gt=b("Jaw");e.loft([gt([.023,.087*At,.111,.062,Gt]),gt([-.014,.082*At,.112,.05,Gt]),gt([-.05,.062*At,.104+(i.chin||0),.03,Gt]),gt([-.07,.034*At,.084+(i.chin||0),0,Gt,.8])],{n:10,col:(B,F,lt)=>Ee(0,lt,!0),cap0:!0,c0:$,cap1:!0,e:2.5,wob:.018}),e.loft([{p:u(0,.032,0),r:[.08*c*f,0],f:[.1*c,.07*c],w:U},{p:u(0,.014,0),r:[.078*At*c*f,0],f:[.098*c,.05*c],w:Gt}],{n:10,col:$,wob:0,e:2.5});const Qe=q(16183264);e.box(u(0,.0235,.092),qe([.092,.013,.02],c),Qe,U,{m:[.6,0,0],taper:[1.1,1]}),i.gap&&e.box(u(.006,.022,.1035),qe([.012,.016,.004],c),$,U),e.box(u(0,.0275,.088),qe([.074,.01,.02],c),Ht(Qe,.92),Gt,{m:[.6,0,0]});const ge=t?q(i.lips??12076095):Ht(P,.74);for(const B of[1,-1])e.box(u(B*.017,.0355,.1125),qe([.036,.011,.012],c),ge,U,{x:Fi([1,B*(-.14+.46*(i.smile||0)),-B*.18])}),e.box(u(B*.017,.0165,.1115),qe([.033,.012,.012],c),ge,Gt,{x:Fi([1,B*(.1+.4*(i.smile||0)),-B*.18])}),i.smile&&e.tube([u(B*.03,.03+.006*i.smile,.111),u(B*.052,.036+.014*i.smile,.104),u(B*.064,.042+.02*i.smile,.095)],[.0045*c,.0042*c,.0015*c],Ht(ge,.82),U,{n:3});e.loft([[0,.022,.008,"Tongue"],[.047,.027,.008,"Tongue"],[.053,.028,.008,"Tongue2"],[.074,.03,.008,"Tongue2"],[.09,.017,.006,"Tongue2"]].map(([B,F,lt,Z])=>({p:u(0,.018,.04+B),r:[F*c,lt*c],w:b(Z)})),{n:6,x:[1,0,0],z:[0,1,0],col:q(13916522),cap0:!0,cap1:!0,wob:.02});const xi=i.nose||1,Fe=i.nosew||1,ti=u(0,.15,.11),Ae=u(0,.084,.116+.046*xi),We=u(0,.068,.112);for(const B of[1,-1]){const F=u(B*.027*(.7+.3*xi)*Fe,.078,.108);e.tri(ti,F,Ae,P,U,[0,0,1]),e.tri(F,We,Ae,Ht(P,.82),U,[0,0,1]),e.ico(u(B*.112,.116,-.01),qe([.016,.034,.024],c),Ht(P,.95),U,{wob:.1})}const V=q(i.iris??5996446);if([[1,"L"],[-1,"R"]].forEach(([B,F],lt)=>{const Z=g[lt]*c,ft=u(B*v,m,d),E=b("Eye"+F);e.ico(ft,Z,K=>Ht([.9,.91,.93],(.84+.16*K[1])*(.72+.28*Math.max(0,K[2]))),E,{d:1,m:[1.2,0,0]});const w=(K,ct,ht,tt,J=7)=>{const vt=yi(ft,[0,0,ct]);for(let Et=0;Et<J;Et++){const D=Et/J*6.2832,et=(Et+1)/J*6.2832;e.tri(vt,yi(ft,[Math.cos(D)*K,Math.sin(D)*K,ct-K*K/(2*Z)-5e-4]),yi(ft,[Math.cos(et)*K,Math.sin(et)*K,ct-K*K/(2*Z)-5e-4]),ht,E,tt)}};w(Z*.46,Z*1.015,V,[1,0,0]),w(Z*.27,Z*1.035,[.012,.01,.012],[1.5,0,0],6),e.quad(...[[-.05,.2],[.1,.2],[.1,.34],[-.05,.34]].map(([K,ct])=>yi(ft,[K*Z+Z*.12,ct*Z,Z*1.04])),[1,1,1],E,[0,.5,0]);const G=Ht(pe(P,t?q(i.shadow??11038812):P,.5),.8);e.ico(ft,Z*1.11,G,b("Lid"+F),{d:1,cut:K=>K[1]<-.05}),t&&e.quad(...[[-.95,.06,.55],[.95,.06,.55],[.98,-.06,1.16],[-.98,-.06,1.16]].map(([K,ct,ht])=>yi(ft,[K*Z*.98,ct*Z,ht*Z])),[.02,.015,.015],b("Lid"+F)),e.ico(yi(ft,[0,-Z*.1,-Z*.16]),Z*1.04,Ht(P,.78),U,{d:1,cut:K=>K[1]>-.8});const st=i.brow||1;e.box(u(B*v,.19,.114),qe([.05,.0125*st,.018],c),i.browc!==void 0?q(i.browc):i.hair?.t==="bald"?q(4863268):Ht(I,t?.8:.9),b("Brow"+F),{x:Fi([1,B*(i.browt??-.1),-B*.22])})}),tf[i.hair?.t||"short"]?.({g:e,h:u,hs:c,W:U,B:b,B2:R,hair:I,hair2:C,R:n,D:r,ix:l,Y:z,skin:P,FW:f}),i.age){for(const B of[1,-1])e.tube([u(B*.033,.086,.121),u(B*.058,.062,.115),u(B*.071,.03,.099)],[.003*c,.0046*c,.002*c],Ht(P,.66),U,{n:3}),e.ico(u(B*.064,.092,.094),qe([.03*f,.021,.022],c),pe(P,q(13127740),.26*i.age),U,{d:1,wob:.03}),e.tube([u(B*.024,.098,.116),u(B*.05,.094,.114),u(B*.074,.102,.102)],[.0018*c,.0034*c,.0018*c],Ht(P,.74),U,{n:3});for(const[B,F]of[[.222,.05],[.24,.04]])e.tube([u(-F,B-.004,.113),u(0,B,.1215),u(F,B-.004,.113)],[.0014*c,.0026*c,.0014*c],Ht(P,.78),U,{n:3});i.bulb&&e.ico(u(0,.083,.131+.02*(i.nose||1)),qe([.024,.019,.021],c*i.bulb),pe(P,q(13127740),.22),U,{d:1,wob:.04}),i.chin2&&e.ico(u(0,-.078,.046),qe([.07*f*i.chin2,.036*i.chin2,.056],c),Ht(P,.94),Gt,{d:1,wob:.05})}if(i.beard==="trim"){const B=q(i.beardc2??i.beardc??8947848),F=(Z,ft,E)=>pe(Z,ft,Math.max(0,Math.min(1,E+(n()-.5)*.5))),lt=Z=>Math.abs(Math.atan2(Math.sin(Z),Math.cos(Z)));e.loft([gt([.026,.0915*At,.113,.05,Gt]),gt([-.006,.0885*At,.118,.046,Gt]),gt([-.036,.076*At,.1175,.034,Gt]),gt([-.062,.056*At,.109,.01,Gt]),gt([-.086,.03*At,.093,-.02,Gt])],{n:14,col:(Z,ft,E)=>{const w=lt(E);return w>2.1?null:Z===0?w<.52?null:F(P,qt,.62):w<.75?F(qt,B,.3+Z*.28):F(qt,B,.1+Z*.2)},cap1:!0,c1:B,wob:.05});for(const Z of[1,-1])e.tube([u(Z*.1125,.118,.022),u(Z*.109,.07,.044),u(Z*.099,.026,.062)],[.008*c,.013*c,.012*c],pe(pe(P,qt,.7),B,.25),U,{n:4}),e.tube([u(Z*.002,.06,.1265),u(Z*.024,.0575,.1265),u(Z*.048,.044,.118),u(Z*.06,.02,.106)],[.0115*c,.012*c,.0095*c,.004*c],()=>F(Ht(qt,.85),B,.12),U,{n:5});for(let Z=0;Z<16;Z++){const ft=(Z/15-.5)*1.9,E=Math.sin(ft)*.06,w=.002+n()*.009;e.tri(u(E-.008,-.066,.098*Math.cos(ft)+.006),u(E+.008,-.066,.098*Math.cos(ft)+.006),u(E*.92+(n()-.5)*.01,-.082-w,.094*Math.cos(ft)+.004),F(qt,B,.85),Gt)}}if(i.beard==="full"&&e.loft([...i.beardc!==void 0?[gt([.016,.092,.116,.03,Gt]),gt([-.03,.088,.12,.02,Gt]),gt([-.074,.062,.112,0,Gt]),gt([-.096,.03,.09,-.03,Gt])]:[gt([.02,.094,.122,.02,Gt]),gt([-.03,.092,.126,.01,Gt]),gt([-.085,.064,.12,-.01,Gt]),gt([-.125,.026,.1,-.04,Gt])]],{n:10,col:qt,cap1:!0,wob:.09,skip:(B,F)=>B===0&&(F===9||F===0)&&!1}),i.beard==="full")for(const B of[1,-1])e.tube([u(B*.112,.105,.03),u(B*.108,.06,.05),u(B*.094,.022,.07)],[.012*c,.02*c,.018*c],qt,U,{n:4});if(i.beard==="full"||i.beard==="must")for(const B of[1,-1])e.tube([u(0,.056,.128),u(B*.03,.05,.126),u(B*.06,.032,.104),...i.beard==="must"?[u(B*.076,.02,.092)]:[]],i.beard==="must"?[.015*c,.016*c,.012*c,.003]:[.013*c,.013*c,.007*c],qt,U,{n:5});if(i.beard==="scruff"||i.beard==="knir"){const B=i.beard==="knir"?1.25:.8;for(const F of[1,-1])e.tube([u(0,.058,.121),u(F*.028,.054,.12),u(F*.054,.04,.106)],[.0085*B*c,.0092*B*c,.004*c],qt,U,{n:4});if(i.beard==="scruff"){e.tube([u(0,-.04,.104),u(0,-.066,.1)],[.03*c,.02*c],qt,Gt,{n:6});for(const F of[1,-1])e.tube([u(F*.09,.006,.03),u(F*.068,-.04,.066),u(F*.028,-.066,.09)],[.01*c,.014*c,.012*c],pe(P,qt,.75),Gt,{n:4})}}if(i.beard==="goat"&&e.tube([u(0,-.048,.098),u(0,-.08,.108),u(0,-.125,.098)],[.026*c,.022*c,.004],qt,Gt,{n:5}),i.glasses){const B=i.glasses,F=B==="rect",lt=q(B==="round"?2825232:F?11186357:1052692),Z=B==="oval"||F?[.018,.016,.018]:null;for(const ft of[1,-1]){const E=u(ft*v,m-.002,d+g[0]+.006),w=(B==="oval"?.05:F?.062:.048)*c,G=(B==="oval"?.032:F?.038:.046)*c,st=F?4:9,K=F?Math.PI/4:0;for(let ct=0;ct<st;ct++){const ht=K+ct/st*6.2832,tt=K+(ct+1)/st*6.2832,J=(vt,Et,D=0)=>yi(E,[Math.cos(vt)*w*Et,Math.sin(vt)*G*Et,D]);Z&&e.tri(E,J(ht,.96),J(tt,.96),Z,U,[1.6,0,0]),e.quad(J(ht,1,.004),J(tt,1,.004),J(tt,.8,.004),J(ht,.8,.004),lt,U,[.8,0,0]),e.quad(J(ht,1,.004),J(tt,1,.004),J(tt,1,-.008),J(ht,1,-.008),lt,U,[.8,0,0])}e.box(u(ft*.102,m+.006,.062),qe([.006,.008,.13],c),lt,U,{z:Fi([ft*.16,0,1]),x:Fi([1,0,-ft*.16])})}e.box(u(0,m+.006,d+g[0]+.008),qe([.018,.007,.007],c),lt,U)}if(i.earring)for(const B of[1,-1])e.ico(u(B*.118,.07,-.006),.009,q(15777856),U,{m:[1.8,.1,0]});const Ie=i.hat;if(Ie){const B=q(Ie.c),F=q(Ie.c2??Ie.c);Ie.t==="cap"?(e.loft([gt([.205,.116,.12,.13]),gt([.25,.114,.112,.126]),gt([.3,.088,.08,.098]),gt([.322,.04,.034,.046])],{n:10,col:(lt,Z)=>Z%5===4?F:B,cap1:!0,wob:.01}),e.loft([{p:u(0,.214,.1),r:[.088*c,.006],w:U},{p:u(0,.208,.165),r:[.08*c,.006],w:U},{p:u(0,.198,.205),r:[.046*c,.005],w:U}],{n:4,x:[1,0,0],z:[0,1,0],col:F,cap1:!0,wob:0,e:6})):Ie.t==="beanie"?(e.loft([gt([.185,.12,.124,.134]),gt([.215,.122,.126,.136]),gt([.217,.115,.118,.128]),gt([.275,.104,.1,.114]),gt([.325,.062,.056,.07]),gt([.342,.02,.018,.022])],{n:10,col:lt=>lt<2?F:B,cap1:!0,wob:.025}),Ie.pom&&e.ico(u(0,.362,-.01),.036*c,F,U,{d:1,wob:.2})):Ie.t==="hat"?(e.loft([gt([.205,.185,.19,.19]),gt([.214,.19,.196,.196]),gt([.222,.12,.122,.13]),gt([.224,.118,.12,.128]),gt([.246,.117,.119,.127]),gt([.315,.098,.098,.104]),gt([.322,.06,.08,.08])],{n:10,col:lt=>lt===3?F:B,cap0:!0,cap1:!0,wob:.02}),Ie.feather&&e.tri(u(.112,.235,-.02),u(.13,.345,-.09),u(.122,.25,-.06),q(10470234),U)):Ie.t==="police"?(e.loft([gt([.2,.118,.122,.13]),gt([.236,.118,.122,.13]),gt([.268,.152,.16,.15]),gt([.292,.148,.15,.146]),gt([.3,.08,.08,.08])],{n:10,col:(lt,Z)=>lt===0?F:B,cap1:!0,wob:.01}),e.box(u(0,.205,.14),qe([.15,.008,.062],c),[.01,.01,.012],U,{y:Fi([0,1,.35]),m:[1.2,0,0]}),e.ico(u(0,.252,.142),.018*c,q(15321162),U,{m:[1.6,.1,0]})):Ie.t==="hood"&&e.loft([gt([0,.128,.06,.14]),gt([.1,.134,.086,.15]),gt([.2,.134,.118,.148]),gt([.275,.108,.104,.122]),gt([.325,.05,.05,.06])],{n:10,col:B,cap1:!0,wob:.04,skip:(lt,Z)=>lt<2&&(Z===9||Z===0||Z===8)})}if(i.crown){const B=q(15775530),F=[1.8,.15,0];e.loft([gt([.232,.112,.114,.126]),gt([.262,.116,.118,.13])],{n:10,col:B,m:F,wob:0});for(let lt=0;lt<10;lt++){const Z=(lt+.5)/10*6.2832,ft=Math.sin(Z),E=Math.cos(Z),w=[Math.cos(Z),0,-Math.sin(Z)],G=u(ft*.117,.258,E*(E>0?.117:.129)-.002),st=.036*c;e.tri(yi(G,qe(w,st)),yi(G,qe(w,-st)),u(ft*.128,.345,E*.13),B,U,F),e.ico(u(ft*.129,.35,E*.131),.012*c,q(lt%2?13180986:16180912),U,{m:F}),e.ico(u(ft*.119,.247,E*(E>0?.12:.131)),.011*c,q(lt%2?2781136:13180986),U,{m:F})}}if(!M)for(const B of[1,-1])e.ico([B*.06*ot,z(-.052),-.06-Q*.01],[.088*ot,.092,.086+Q*.02],X,b("Bip01"),{d:1,wob:.03});if(i.cape)for(let B=0;B<15;B++){const F=1.35+B/14*3.58,lt=Math.sin(F),Z=Math.cos(F);e.ico([lt*.262*ot*1.04,z(-.385),.045+Z*.238],.05*(.85+n()*.35),q(15919830),b("Bip01"),{d:1,wob:.14,s:B}),B%2&&e.ico([lt*.285*ot*1.04,z(-.42),.045+Z*.262],[.013,.018,.013],q(1841172),b("Bip01"),{s:B})}if(i.cape){const B=q(i.cape),F=q(15919830),lt=q(1841172),Z=ot*1.04,ft=[[.6,.11,.105,b("Spine2")],[.5,.215,.165,b("Spine2")],[.3,.225,.185,b("Spine1")],[.06,.24,.205,b("Bip01")],[-.16,.262,.235,b("Bip01")],[-.27,.285,.262,b("Bip01")],[-.37,.272,.24,b("Bip01"),.07],[-.42,.235,.17,b("Bip01"),.2]].map(([E,w,G,st,K=0])=>({p:[0,z(E),-.03+K],r:[w*Z,0],f:[G*.55+Q*.02,G],w:st}));e.loft(ft,{n:12,col:(E,w,G)=>{const st=Math.abs(Math.atan2(Math.sin(G),Math.cos(G)));return st<.95?null:E===0||E===6||st<1.42?(E*5+w*3)%11===0?lt:F:Ht(B,.85+(w*7+E*3)%5*.07)},wob:.06});for(const[E,w,G,st,K]of[[17,.545,.205,.15,.058],[15,.6,.16,.128,.056],[12,.645,.112,.1,.044]])for(let ct=0;ct<E;ct++){const ht=(ct+(w>.58?.5:0))/E*6.2832,tt=Math.sin(ht),J=Math.cos(ht),vt=w>.62?R("Spine2","Neck",.6):b("Spine2"),Et=[tt*G*Z,z(w)+(n()-.5)*.016,J*st-.012];if(e.ico(Et,K*(.88+n()*.3),Ht(F,.92+n()*.14),vt,{d:1,wob:.13,s:ct*3+E}),(ct*2+E)%3!==1){const D=Fi([tt,.75,J]);e.ico(yi(Et,qe(D,K*.82)),[K*.24,K*.34,K*.24],lt,vt,{wob:.2,s:ct})}}for(const E of[1,-1])e.quad([E*.006,z(.585),.098],[E*.066,z(.565),.104],[E*.074,z(.64),.04],[E*.04,z(.655),.052],q(13482904),R("Spine2","Neck",.4))}if(i.medal){const B=q(14722346),F=[1.6,.1,0],lt=rt[5].r[1]+.02;for(const Z of[1,-1])e.tube([[Z*.075,z(.61),.055],[Z*.06,z(.5),lt],[Z*.018,z(.4),lt+.012+Q*.03]],.008,B,b("Spine2"),{n:4,m:F});e.box([0,z(.345),lt+.014+Q*.05],[.13,.088,.016],B,b("Spine2"),{m:F,taper:[.86,1]}),e.box([0,z(.352),lt+.024+Q*.05],[.08,.01,.004],q(4862480),b("Spine2")),e.box([0,z(.332),lt+.024+Q*.05],[.096,.012,.004],q(4862480),b("Spine2"))}if(i.bag==="fanny"&&(e.loft([{p:[0,z(.05),-.01],r:[.176*ot,.136+Q*.05],w:b("Bip01")},{p:[0,z(.075),-.01],r:[.176*ot,.138+Q*.06],w:b("Bip01")}],{n:8,col:q(i.bagc??8006608)}),e.box([.02,z(.045),.15+Q*.07],[.15,.085,.055],q(i.bagc??8006608),b("Bip01"),{taper:[.9,.7]}),e.box([.02,z(.052),.181+Q*.07],[.11,.01,.006],q(16765502),b("Bip01"))),i.bag==="back"){e.box([0,z(.36),-.185],[.25,.34,.14],q(i.bagc??4090698),b("Spine2"),{taper:[.85,.75]}),e.box([0,z(.27),-.262],[.18,.13,.04],Ht(q(i.bagc??4090698),.8),b("Spine2"));for(const B of[1,-1])e.tube([[B*.09,z(.53),-.1],[B*.095,z(.575),-.01],[B*.095,z(.47),.11],[B*.11,z(.3),.1]],.014,Ht(q(i.bagc??4090698),.7),b("Spine2"),{n:4})}if(i.headphones){const B=q(i.headphones);for(const F of[1,-1])e.ico(u(F*.124,.118,-.008),qe([.02,.04,.04],c),B,U,{d:1});e.tube([-1.35,-.8,-.27,.27,.8,1.35].map(F=>u(Math.sin(F)*.128,.15+Math.cos(F)*.178,-.008)),.011,Ht(B,.7),U,{n:4})}return{geo:e.build(!0),defs:r,ix:l,leg:s,hs:c,tris:e.tris,P:i,sit:0}}const Ji=({g:i,h:t,hs:e,W:n,hair:s,k:a=1,low:o=.06,c:r,FW:l=1})=>i.loft([[o,.112,.02,.118],[.13,.1165,.02,.132],[.186,.1185,.06,.134],[.232,.1135,.115,.13],[.284,.092,.086,.104],[.314,.046,.04,.058]].map(c=>({p:t(0,c[0],0),r:[c[1]*e*a*l,0],f:[c[2]*e*a,c[3]*e*a],w:n})),{n:10,col:r||s,cap1:!0,wob:.05,skip:(c,h)=>c<3&&(h===9||h===0||h===8||c<2&&h===1)}),Os=(i,t,e=1)=>.226+.086*e*Math.sqrt(Math.max(0,1-(i/.112)**2-((t+.008)/.122)**2)),Pr=({g:i,h:t,hs:e,W:n,FW:s=1},a,o=4,r={})=>i.loft([[.05,.113,0,.12],[.1,.1165,0,.13],[.15,.1185,0,.1345],[.2,.1175,0,.1335],[.24,.109,0,.123],[.272,.093,0,.104]].slice(0,o+1).map(l=>({p:t(0,l[0],0),r:[l[1]*e*s,0],f:[l[3]*e,l[3]*e],w:n})),{n:16,col:a,wob:.035,skip:(l,c)=>{const h=(c+1)/16*6.2832,f=Math.abs(Math.atan2(Math.sin(h),Math.cos(h)));return f<(r.f||1.12)+(l<2?.32:0)||l<1&&f<1.9}}),tf={recede(i){const{g:t,h:e,hs:n,W:s,hair:a,hair2:o,R:r}=i;Pr(i,(l,c,h)=>{const f=Math.abs(Math.atan2(Math.sin(h),Math.cos(h)));return pe(o,a,Math.min(1,Math.max(0,l*.2+(f>2?.35:0)+(r()-.5)*.35)))},5,{f:1.25});for(let l=0;l<9;l++)for(let c=0;c<11;c++){const h=(l-4)*.0215+(r()-.5)*.008,f=-.098+c*.0195+(r()-.5)*.008,u=Math.abs(h),p=u<.03?.086:u<.062?.03:.012;if(f>p||(h/.098)**2+(f/.118)**2>1)continue;const g=Os(h,f);t.ico(e(h,g+.001,f),[.0175*n,.0085*n,.0175*n],pe(a,o,u*4.5*r()),s,{wob:.35,s:l*13+c})}for(let l=0;l<5;l++){const c=(l-2)*.0125;t.tube([e(c,.3,.052),e(c*1.05,.286,.096),e(c*1.1,.262-Math.abs(l-2)*-.004,.1145)],[.012*n,.0115*n,.003*n],Ht(a,.9+r()*.3),s,{n:4})}},ring(i){const{hair:t,hair2:e,R:n}=i;Pr(i,()=>pe(t,e,n()),4,{f:1.18})},parted(i){const{g:t,h:e,hs:n,W:s,hair:a,hair2:o,R:r}=i;Pr(i,(l,c,h)=>pe(o,a,Math.min(1,l*.22+r()*.35)),5,{f:1.02});for(let l=0;l<12;l++){const c=l/11,h=.094-c*.2,f=1-Math.max(0,c-.7)*.6;t.tube([e(.056,Os(.056,h)-.004,h),e(.012,Os(.012,h,1.1)+.01*f,h+.01),e(-.044,Os(-.044,h,1.06)+.008*f,h+.012),e(-.092,Os(-.092,h)-.012,h+.006),e(-.112,.206,h)],[.01*n,.0185*n,.019*n,.016*n,.004*n],pe(a,o,r()*.8),s,{n:5})}for(let l=0;l<9;l++){const c=.076-l/8*.172;t.tube([e(.058,Os(.058,c)-.002,c),e(.092,.262,c+.004),e(.114,.206,c)],[.01*n,.0165*n,.004*n],pe(a,o,.3+r()*.7),s,{n:4})}for(let l=0;l<6;l++){const c=.046-l*.026;t.tube([e(c+.012,.3-Math.abs(c)*.25,.07),e(c,.278-Math.abs(c)*.35,.112),e(c-.026,.248-Math.abs(c)*.3,.117)],[.014*n,.0165*n,.004*n],pe(a,o,r()*.7),s,{n:4})}},bald(){},fuzz(i){const{g:t,h:e,hs:n,W:s,hair:a,skin:o}=i,r=pe(o,a,.55);t.loft([[.07,.1125,0,.12],[.13,.114,0,.127],[.19,.115,.02,.129],[.236,.1085,.05,.122]].map(l=>({p:e(0,l[0],0),r:[l[1]*n*.985,0],f:[l[2]*n,l[3]*n*.985],w:s})),{n:10,col:r,wob:.01,skip:(l,c)=>c===9||c===0||c===8||c===1})},buzz(i){Ji({...i,k:.985})},short(i){Ji(i);const{g:t,h:e,hs:n,W:s,hair:a,R:o}=i;for(let r=0;r<9;r++){const l=(r-4)*.022;t.tube([e(l,.222,.104-Math.abs(l)*.3),e(l*1.05,.262+o()*.014,.1),e(l*1.1,.3+o()*.012,.052)],[.017*n,.018*n,.008*n],Ht(a,.9+o()*.3),s,{n:4})}},swept(i){Ji(i);const{g:t,h:e,hs:n,W:s,hair:a,R:o}=i;for(let r=0;r<9;r++){const l=(r-4)*.0245+(o()-.5)*.008,c=.012+.018*o()-Math.abs(l)*.1;t.tube([e(l*.95,.222-Math.abs(l)*.16,.11-Math.abs(l)*.5),e(l*1+(o()-.5)*.012,.262+c-Math.abs(l)*.22+o()*.012,.084-Math.abs(l)*.3),e(l*1.02,.298+c-Math.abs(l)*.32+o()*.012,.02),e(l*1.02+(o()-.5)*.02,.298+c*.6-Math.abs(l)*.36,-.05),e(l*.9,.238+o()*.02,-.112-o()*.012)],[.013*n,(.026+o()*.008)*n,(.028+o()*.008)*n,.025*n,.006*n],Ht(a,.85+o()*.4),s,{n:5})}},fringe(i){Ji(i);const{g:t,h:e,hs:n,W:s,hair:a,R:o}=i;for(let r=0;r<8;r++){const l=r/7,c=.07-l*.15,h=-.12+l*.03;t.tube([e(.05-l*.02,.3,c*.6),e(-.01,.322-l*.006,c+.024),e(-.074,.286-l*.012,c+.04-l*.02),e(h,.205+l*.012+o()*.014,c+.04-l*.03)],[.016*n,.03*n,.03*n,.008*n],Ht(a,.85+o()*.4),s,{n:5})}for(let r=0;r<6;r++){const l=r/5;t.tube([e(.046,.302,.06-l*.14),e(.094,.278,.062-l*.14),e(.12,.196+o()*.02,.046-l*.13)],[.016*n,.025*n,.007*n],Ht(a,.85+o()*.4),s,{n:5})}for(const[r,l]of[[-.046,.232],[-.08,.226],[-.018,.242]])t.tube([e(r+.05,.304,.078),e(r+.018,.282,.112),e(r,l,.124)],[.02*n,.02*n,.004*n],Ht(a,.8+o()*.4),s,{n:4})},mullet(i){Ji(i),tf.short(i);const{g:t,h:e,hs:n,W:s,B2:a,hair:o,R:r}=i;for(let l=0;l<9;l++){const c=(l-4)*.026;t.tube([e(c,.15,-.12),e(c*1.15,.04,-.14),e(c*1.25,-.06,-.14-r()*.02),e(c*1.35,-.13-r()*.03,-.125)],[.022*n,.024*n,.02*n,.004],Ht(o,.85+r()*.35),s,{n:4})}},curly(i){const{g:t,h:e,hs:n,W:s,B2:a,hair:o,hair2:r,R:l}=i;Ji({...i,k:1.02});const c=(h,f,u,p,g=s)=>t.ico(e(h,f,u),[p*n*(.85+l()*.3),p*n,p*n*(.85+l()*.3)],pe(o,r,l()*.8),g,{wob:.16,s:l()*50,ao:v=>.62+.38*Math.max(0,v[1])});for(let h=0;h<34;h++){const f=h*2.39996,u=1-h/34*1.05,p=Math.sqrt(Math.max(0,1-u*u)),g=Math.sin(f)*p,v=Math.cos(f)*p;v>.35&&u<.62||c(g*.122,.165+u*.15,v*.128-.01,.03+l()*.012)}for(const h of[1,-1])for(let f=0;f<17;f++){const u=f/16;c(h*(.118+Math.sin(u*3)*.034+(l()-.5)*.036),.175-u*.37,.026-u*.01+(l()-.5)*.072,.032+l()*.014-u*.006,u>.5?a("Head","Neck",(u-.5)*1.2):s)}for(let h=0;h<30;h++){const f=(h+l()*.8)/30,u=h*2.39996;c(Math.sin(u)*.105,.165-f*.36,-.108-Math.abs(Math.cos(u))*.036-Math.sin(f*2.6)*.022,.038+l()*.014,f>.5?a("Head","Neck",f-.5):s)}},wavy(i){const{g:t,h:e,hs:n,W:s,B2:a,hair:o,hair2:r,R:l}=i;Ji({...i,k:1.03,c:pe(o,r,.35)});const c=(h,f,u,p,g,v)=>{const m=l()*6,d=7,_=[],M=[],S=[];for(let A=0;A<d;A++){const y=A/(d-1),x=Math.min(1,y*3);_.push(e(h+(u-h)*x+Math.sin(m+y*8)*.011*y,.31-y*g-(x<1,0),f+(p-f)*x+Math.cos(m+y*8)*.012*y)),M.push(y>.45?a("Head","Neck",Math.min(.8,(y-.45)*1.4)):s),S.push([v*n*(y<.15?.7:1-.75*Math.max(0,y-.72)/.28),v*.62*n*(1-.7*Math.max(0,y-.72)/.28)])}t.tube(_,S,()=>pe(o,r,l()),M,{n:5})};for(const h of[1,-1])c(h*.01,.08,h*.118,.062,.52,.026),c(h*.012,.05,h*.134,.034,.58,.03),c(h*.014,.02,h*.142,0,.62,.032),c(h*.014,-.02,h*.138,-.04,.62,.034),c(h*.012,-.05,h*.108,-.092,.62,.036),c(h*.008,-.07,h*.064,-.126,.63,.036),c(h*.004,-.08,h*.02,-.138,.62,.034)},bun(i){const{g:t,h:e,hs:n,W:s,hair:a,hair2:o,R:r}=i;Ji({...i,c:pe(a,o,.3)});for(let l=0;l<11;l++){const c=(l/10-.5)*2.9;t.tube([e(Math.sin(c)*.1,.224,Math.cos(c)*.098),e(Math.sin(c)*.088,.3,Math.cos(c)*.06-.02),e(Math.sin(c)*.026,.33,-.06)],[.014*n,.021*n,.012*n],pe(a,o,r()),s,{n:4})}for(let l=0;l<9;l++){const c=l*.7;t.ico(e(Math.cos(c)*.03,.372+Math.sin(c*1.7)*.02,-.066+Math.sin(c)*.03),.03*n,pe(a,o,r()),s,{wob:.2,s:l})}for(const l of[1,-1])t.tube([e(l*.098,.205,.07),e(l*.116,.12,.076),e(l*.112,.03,.08),e(l*.118,-.03,.072)],[.008*n,.01*n,.008*n,.002],o,s,{n:4})},pony(i){const{g:t,h:e,hs:n,W:s,B2:a,hair:o,hair2:r,R:l}=i;Ji({...i,k:1}),t.tube([e(0,.235,-.12),e(0,.24,-.185),e(0,.15,-.225),e(0,.02,-.215),e(0,-.08,-.19)],[.022*n,.04*n,.044*n,.036*n,.006],c=>pe(o,r,l()),s,{n:6}),t.ico(e(0,.236,-.135),.03*n,q(14829419),s)},perm(i){const{g:t,h:e,hs:n,W:s,hair:a,hair2:o,R:r}=i;Ji(i);for(let l=0;l<46;l++){const c=l*2.39996,h=1-l/46*1.35,f=Math.sqrt(Math.max(0,1-h*h)),u=Math.sin(c)*f,p=Math.cos(c)*f;p>.3&&h<.55||t.ico(e(u*.125,.17+h*.145,p*.13-.012),.034*n,pe(a,o,r()),s,{wob:.14,s:l})}},side(i){const{g:t,h:e,hs:n,W:s,hair:a,R:o}=i;for(const r of[1,-1])for(let l=0;l<7;l++)t.ico(e(r*.114,.09+l%3*.042,-.02-l*.014),[.018*n,.026*n,.026*n],Ht(a,.85+o()*.3),s,{wob:.15,s:l});for(let r=0;r<6;r++)t.ico(e((r-2.5)*.036,.11+r%2*.03,-.124),.026*n,a,s,{wob:.15,s:r})},dread(i){const{g:t,h:e,hs:n,W:s,B2:a,hair:o,hair2:r,R:l}=i;Ji(i);for(let c=0;c<22;c++){const h=.7+c/21*4.88,f=Math.sin(h),u=Math.cos(h);t.tube([e(f*.06,.305,u*.06-.01),e(f*.125,.22,u*.125),e(f*.14,.06,u*.14-.005),e(f*(.14+l()*.02),-.09-l()*.06,u*.15-.01)],[.012*n,.014*n,.013*n,.008*n],pe(o,r,l()),s,{n:4})}}},pt=(i=0,t=0,e=0)=>new W(i,t,e),Ho=pt(0,1,0),Oh=pt(1,0,0),ef=pt(0,0,1),rx=new Kt,Pt=(i,t=0,e=1)=>Math.max(t,Math.min(e,i)),Pi=(i,t,e)=>i+(t-i)*e,zt=(i,t,e,n)=>t+(i-t)*Math.exp(-e*n),Pn=i=>Math.atan2(Math.sin(i),Math.cos(i)),Ve=(i,t,e,n)=>i+Pn(t-i)*(1-Math.exp(-e*n)),zn=(i,t,e)=>(e=Pt((e-i)/(t-i)),e*e*(3-2*e)),Ze=new Mn,ui=new Ce,Me=new Ce,we=new Ce,$e=pt(),xe=pt(),ze=pt(),ci=pt(),Ri={clips:null,height:()=>0},zr=new Map;let Dr;const lx=()=>{Dr||=ye({});const i=Dr.clone();return i.uniforms={...Dr.uniforms,uBlush:{value:0},uFade:{value:1},uFill:{value:1},uFlash:{value:new le(1,1,1,0)}},i};function cx(i){const t=JSON.stringify(i);return zr.has(t)||zr.set(t,i.breed?i.breed==="hare"?sx(i.gold):Qu(i.breed,i.o||{}):ox(i)),zr.get(t)}class nf{constructor(t){this.def=t;const e=this.H=cx(t);this.rig=new Zg(e.defs),this.ix=e.ix,this.mesh=new Id(e.geo,lx()),this.mesh.frustumCulled=!1,this.mesh.matrixAutoUpdate=!1,this.mesh.bindMode="detached",this.mesh.bind(this.rig.skel,rx),this.mesh.layers.enable(2),this.big=1,this.pos=pt(),this.yaw=0,this.v=0,this.t=Math.random()*10,this.face={open:1,jaw:0,tongue:0,look:null,bulge:0,brow:0,browUp:0,dizzy:0,blush:0,ly:0,lp:0,bl:2,blink:0,talk:0},this.visible=!0,this.air=0,this.handF=null}doFace(t){const e=this.face,n=this.rig,s=this.ix,a=s.Head;ui.copy(n.bq[a]).invert(),this.faceQ=(this.faceQ||new Ce).copy(n.wq[a]).multiply(ui),e.bl-=t,e.bl<0&&(e.bl=1.4+Math.random()*3.6,e.blink=1),e.blink=Math.max(0,e.blink-t*7);let o=Math.sin(this.t*.7)*.12,r=0;e.look&&($e.copy(e.look).sub(n.wp[a]),Me.copy(this.faceQ).invert(),$e.applyQuaternion(Me),o=Pt(Math.atan2($e.x,Math.max(.05,$e.z)),-.62,.62),r=Pt(-Math.atan2($e.y,Math.hypot($e.x,$e.z)),-.5,.5)),e.ly=zt(e.ly,o,14,t),e.lp=zt(e.lp,r,14,t);const l=e.dizzy;[["L",1],["R",-1]].forEach(([p,g])=>{const v=this.t*(g>0?5.1:-6.3),m=e.bulge>.5?(Math.random()-.5)*.1:0;n.r[s["Eye"+p]].setFromEuler(Ze.set(e.lp*(1-l)+Math.sin(v)*.55*l+m,e.ly*(1-l)+Math.cos(v)*.55*l-g*.06+m,0));const d=1+e.bulge*.38;n.s[s["Eye"+p]].setScalar(d),n.s[s["Lid"+p]].setScalar(d);const _=Pt(Math.max(e.blink>.5?(1-e.blink)*2:e.blink*2,1-e.open-(g>0?0:.06)*(e.open<.9?1:0)));n.r[s["Lid"+p]].setFromEuler(Ze.set(Pi(-1.12,.62,_),0,0)),n.r[s["Brow"+p]].setFromEuler(Ze.set(0,0,-g*e.brow*.5)),n.off.set(0,e.browUp*.022,0),n.t[s["Brow"+p]].copy(this["bt"+p]||=n.t[s["Brow"+p]].clone()),Me.copy(n.pre[s["Brow"+p]]),n.t[s["Brow"+p]].add(n.off.applyQuaternion(Me))});const c=Pt(e.jaw+(e.talk>0?Math.abs(Math.sin(this.t*17))*.35*Math.min(1,e.talk*4):0),0,1);e.talk=Math.max(0,e.talk-t),n.r[s.Jaw].setFromEuler(Ze.set(c*.62,0,0));const h=e.tongue,f=Math.sin(this.t*13)*.12*h;n.r[s.Tongue].setFromEuler(Ze.set(-c*.3+f*.3,f*.5,0));const u=1+h*.95;n.s[s.Tongue].set(1+h*.1,1,u),this.tb2||=n.t[s.Tongue2].clone(),n.t[s.Tongue2].copy(this.tb2).multiplyScalar(u),n.s[s.Tongue2].set(1+h*.15,1+h*.4,1+h*3.6),n.r[s.Tongue2].setFromEuler(Ze.set(h*1.15+f*1.6+c*.1,f*2.2,0)),this.mesh.material.uniforms.uBlush.value=e.blush,n.fk(this.fx0)}mouth(t=ci){const e=this.ix.Head,n=this.H.hs;return t.set(0,this.H.B?-.035*n:.02*n,this.H.B?(.1+.11*this.H.B.sn)*n:.135*n).applyQuaternion(this.faceQ||ui.identity()).add(this.rig.wp[e])}headTop(t=pt()){return t.copy(this.rig.wp[this.ix.Head]).add($e.set(0,(this.H.B?.26:.42)*this.H.hs+.1,0))}neck(t=pt()){return t.copy(this.rig.wp[this.ix.Neck]).lerp(this.rig.wp[this.ix.Head],.5)}across(t,e){const n=this.ix[t],s=this.rig;if(n===void 0)return;const a=(this.axs||={})[t]||=(()=>{const o=pt(0,1,0).applyQuaternion(s.bq[n].clone().invert());this.H.B&&o.set(0,0,1);const r=[Math.abs(o.x),Math.abs(o.y),Math.abs(o.z)],l=r.indexOf(Math.max(...r));return[0,1,2].map(c=>c===l?0:1)})();s.s[n].set(1+a[0]*(e-1),1+a[1]*(e-1),1+a[2]*(e-1))}fatten(t){const e=this.fat||0;if(e<.01&&!this.wasFat)return;this.wasFat=e>.01;const n=(this.bounce||0)-(this.lb||0);this.lb=this.bounce||0,this.jv=(this.jv||0)+(-90*(this.jg||0)-7*(this.jv||0)+n/Math.max(t,.004)*9)*t,this.jg=Pt((this.jg||0)+this.jv*t,-.25,.25);const s=1+this.jg*Math.min(1,e);this.H.B?(this.across("Root",(1+e*.85)*s),this.across("Hips",(1+e*.55)*s),this.across("Chest",(1+e*.5)*s),this.across("Neck",1+e*.25),["FL","FR","BL","BR"].forEach(a=>this.across(a,1+e*.25))):(this.across("Bip01",(1+e*.5)*s),this.across("Spine",(1+e*.95)*s),this.across("Spine1",(1+e*.95)*s),this.across("Spine2",(1+e*.42)*s),this.across("Neck",1+e*.55),["LThigh","RThigh"].forEach(a=>this.across(a,1+e*.42)),["LUpperArm","RUpperArm","LCalf","RCalf"].forEach(a=>this.across(a,1+e*.26))),this.rig.s[this.ix.Jaw].set(1+e*.2,1+e*.1,1+e*.08)}commit(){if(this.big!==1||this.wasBig){const t=this.big,e=this.pos;this.mesh.matrix.set(t,0,0,e.x*(1-t),0,t,0,e.y*(1-t),0,0,t,e.z*(1-t),0,0,0,1),this.mesh.matrixWorldNeedsUpdate=!0,this.wasBig=t!==1}this.fatten(this.dtl||.016),this.rig.write(),this.rig.skel.update()}dispose(){this.mesh.removeFromParent(),this.mesh.material.dispose(),this.rig.skel.dispose()}}class ac extends nf{constructor(t){super(t),this.kind="biped",this.fx0=20,this.pose=Nh(),this.pose2=Nh(),this.ph=Math.random()*5,this.act=null,this.lean=pt(),this.leanT=pt(),this.leashT=null,this.tension=0,this.beer=!1,this.beerLv=1,this.sit=0,this.mode="stand",this.modeT=0,this.roll=0,this.drunk=0,this.f=t.sex==="f",this.dance=0,this.crouch=0,this.hold=0,this.up=pt(0,1,0)}play(t,e={}){const n=Ri.clips.h.clips[t];this.act={name:t,t:e.from||0,d:e.dur||n.dur,w:0,full:!!e.full,loop:!!e.loop,sp:e.sp||1}}setMode(t){this.mode!==t&&(this.mode=t,this.modeT=0)}update(t){this.t+=t,this.dtl=t,this.modeT+=t;const e=this.rig,n=this.ix,s=this.H,a=this.pose,o=Ri.clips,r=this.f,l=Math.abs(this.v),c=s.leg*1;a.w=0;const h=r?["idle","walk","run","sprint"]:["midle","mwalk","mrun","msprint"],f=o.h.clips[h[1]],u=o.h.clips[h[2]],p=o.h.clips[h[3]],g=f.trav*c/f.dur,v=u.trav*c/u.dur,m=p.trav*c/p.dur;let d=[0,0,0,0];l<g?(d[1]=Pt(l/g),d[0]=1-d[1]):l<v?(d[2]=(l-g)/(v-g),d[1]=1-d[2]):(d[3]=Pt((l-v)/(m-v)),d[2]=1-d[3]);const _=(d[0]+d[1])/f.dur*Pt(l/g,.55,1.2)+d[2]/u.dur+d[3]/p.dur*Pt(l/m,1,1.5);this.ph+=t*_*(this.v<0?-1:1),d[0]>0&&o.sample(this.drunk>.55?r?"idled":"midled":h[0],this.t,a,d[0]),d[1]>0&&o.sample(this.drunk>.5?r?"walkd":"mwalkd":h[1],this.ph*(this.drunk>.5?o.h.clips[r?"walkd":"mwalkd"].dur:f.dur),a,d[1]),d[2]>0&&o.sample(h[2],this.ph*u.dur,a,d[2]),d[3]>0&&o.sample(h[3],this.ph*p.dur,a,d[3]);const M=(k,N,X,O=0)=>{if(X<=0)return;const $=this.pose2;$.w=0,o.sample(k,N,$,1);for(let U=O;U<20&&!(O&&U>=14);U++)a.q[U].slerp($.q[U],X);O||a.h.lerp($.h,X)};this.sit>0&&M(r?"sit2":"sit",this.t,this.sit),this.crouch>0&&M("crouch",this.t,this.crouch),this.dance>0&&M(r?"dance":"mdance",this.t*1,this.dance);const S=this.act;if(S){S.t+=t*S.sp,S.loop&&S.t>S.d&&(S.t-=S.d);const k=zn(0,.25,S.t)*(S.loop?1:1-zn(S.d-.3,S.d,S.t));M(S.name,S.t,k,S.full&&l<.4?0:1),S.t>S.d&&!S.loop&&(this.act=null)}for(let k=0;k<20;k++)e.r[k].copy(a.q[k]);const A=this.drunk;this.lean.x=zt(this.lean.x,this.leanT.x+Math.sin(this.t*1.1)*.12*A,7,t),this.lean.z=zt(this.lean.z,this.leanT.z+Math.sin(this.t*.83+1)*.12*A,7,t);const y=this.pos.y;ui.setFromAxisAngle(Ho,this.yaw),$e.set(this.lean.z,0,-this.lean.x);const x=$e.length();Me.identity(),x>1e-4&&Me.setFromAxisAngle($e.multiplyScalar(1/x),Pt(x,0,.9));let b=a.h.y*c+.012,R=a.h.x*c,L=a.h.z*c,P=0;(this.mode==="drag"||this.mode==="fall")&&(P=this.mode==="drag"?zn(0,.28,this.modeT):zn(0,.34,this.modeT)*(1-zn(this.fallT-.7,this.fallT,this.modeT)),this.mode==="fall"&&this.modeT>this.fallT&&this.setMode("stand")),e.wq[0].copy(Me).multiply(ui),P>0&&(we.setFromAxisAngle(Oh,P*1.5*(this.fallBack&&this.mode==="fall"?-1:1)+(this.ball||0)),e.wq[0].multiply(we),we.setFromAxisAngle(ef,this.roll),e.wq[0].multiply(we)),e.wq[0].multiply(e.r[0]);const I=this.mode==="drag"?Math.abs(Math.sin(this.t*15))*.05*Pt(l/4):0;if(b=Pi(b,.15+I+(this.fat||0)*.16,P),$e.set(R*(1-P),0,L*(1-P)).applyQuaternion(ui),e.wp[0].set(this.pos.x+$e.x,y+b+this.air,this.pos.z+$e.z),e.fk(1),P>0){const k=P;for(const[N,X]of[["L",1],["R",-1]]){const O=this.mode==="drag"?Math.sin(this.t*14+X)*.1:0;xe.set(X*.13,.1+Math.max(0,O),-.72).applyQuaternion(ui).add(this.pos),xe.y=Math.max(xe.y,Ri.height(xe.x,xe.z)+.09),ze.copy(e.wp[n[N+"Foot"]]).lerp(xe,k),ba(e,n[N+"Thigh"],n[N+"Calf"],n[N+"Foot"],ze,ci.set(0,-.3,1).applyQuaternion(ui))}we.copy(ui).multiply(Me.setFromAxisAngle(Oh,-.25)).multiply(e.bq[n.Head]),e.wq[n.Head].slerp(we,k*.8),e.setWorldQ(n.Head,we.copy(e.wq[n.Head]))}if(this.face.look&&P<.5){const k=n.Head;we.copy(e.bq[k]).invert(),Me.copy(e.wq[k]).multiply(we),$e.copy(this.face.look).sub(e.wp[k]).applyQuaternion(we.copy(Me).invert());const N=Pt(Math.atan2($e.x,$e.z),-1.1,1.1)*.75,X=Pt(-Math.atan2($e.y,Math.hypot($e.x,$e.z)),-.6,.75)*.7;this.hy=zt(this.hy||0,N,6,t),this.hp=zt(this.hp||0,X,6,t),we.setFromEuler(Ze.set(this.hp,this.hy,0,"YXZ")),e.setWorldQ(k,Me.multiply(we).multiply(e.bq[k]).clone()),e.fk(n.Head+1)}const C=(k,N)=>N.copy(e.wp[n[k+"UpperArm"]]);if(this.leashT){this.hold=zt(this.hold,1,8,t),C("R",xe),ze.copy(this.leashT).sub(xe);const k=ze.length()||1;ze.multiplyScalar(1/k);const N=Pi(.3,.46,Pt(this.tension));ze.y=Pi(-.65,ze.y,Pt(this.tension*.8+.15)),ze.normalize(),xe.addScaledVector(ze,N),xe.lerp(e.wp[n.RHand],1-this.hold),ba(e,n.RUpperArm,n.RForearm,n.RHand,xe,ci.set(-.7,-.5,-.5).applyQuaternion(ui))}else this.hold=0;if(this.beer&&!(S&&["drink","cheer"].includes(S.name))){const k=this.clink||0;C("L",xe),ze.set(.05-.1*k,Pi(-.2,.16,k),.33+.06*k).applyQuaternion(P>.5?ui:Me.setFromAxisAngle(Ho,this.yaw)),xe.add(ze),P>.5&&(xe.y=Math.max(xe.y,y+.42)),ba(e,n.LUpperArm,n.LForearm,n.LHand,xe,ci.set(.8,-.6,-.3).applyQuaternion(ui))}this.wave>0&&(this.wave-=t,C("L",xe),xe.add(ze.set(.18,.34+Math.sin(this.t*12)*.08,.1).applyQuaternion(ui)),ba(e,n.LUpperArm,n.LForearm,n.LHand,xe,ci.set(.8,-.6,-.3).applyQuaternion(ui))),this.doFace(t),this.commit()}hand(t,e=pt()){const n=t==="L"?1:-1,s=this.ix[t+"Hand"];return e.set(n*.05,-.066,.052).normalize().multiplyScalar(.075).applyQuaternion(we.copy(this.rig.wq[s]).multiply(Me.copy(this.rig.bq[s]).invert())).add(this.rig.wp[s])}}const hx={walk:{o:[0,.5,.75,.25],d:.64},trot:{o:[0,.5,.5,0],d:.5},gallop:{o:[.02,.14,.55,.43],d:.34}};class oc extends nf{constructor(t){super(t),this.kind="quad",this.human=!t.breed,this.ph=Math.random(),this.bounce=0,this.flex=0,this.pitch=0,this.rollA=0,this.drift=0,this.spin=0,this.actn=null,this.actT=0,this.tired=0,this.tumble=0,this.headD=0,this.headY=0,this.wag=.4,this.sq=0,this.pull=pt(),this.lastYaw=0,this.legs=[];const e=this.ix,n=this.rig;if(this.human){this.fx0=20,this.L=[["LUpperArm","LForearm","LHand"],["RUpperArm","RForearm","RHand"],["LThigh","LCalf","LFoot"],["RThigh","RCalf","RFoot"]].map(a=>a.map(o=>e[o])),this.hs=.5,this.hh=.575,this.span=.6,this.reach=.4,this.sx=[.21,-.21,.13,-.13],this.sc=1;const s=a=>{const o=pt(a*.05,-.066,.052).normalize(),r=pt(0,.1,1);r.addScaledVector(o,-r.dot(o)).normalize();const l=pt().crossVectors(o,r).normalize().multiplyScalar(-a);return new Kt().makeBasis(o,l,pt().crossVectors(o,l))};this.handB=[1,-1].map(a=>new Ce().setFromRotationMatrix(s(a)).invert())}else{this.fx0=0,this.L=["FL","FR","BL","BR"].map(a=>[e[a],e[a+"2"],e[a+"3"]]);const s=this.H;this.by=s.by,this.span=s.l*.9,this.sx=this.L.map(a=>n.bp[a[2]].x),this.sz=this.L.map(a=>n.bp[a[2]].z),this.reach=s.h*.62,this.sc=Pt(s.h/.5,.34,1.1)}}do(t,e=1){this.actn=t,this.actT=0,this.actD=e}get size(){return this.human?1:this.sc}update(t){this.t+=t,this.dtl=t,this.actT+=t;const e=this.rig,n=this.ix,s=this.human?.92:this.sc,a=Math.abs(this.v);this.face,this.actn&&this.actT>this.actD&&(this.actn=null);const o=this.actn,r=this.actT,l=o?zn(0,.18,r)*(1-zn(this.actD-.2,this.actD,r)):0,c=a/Math.sqrt(s),h=c<1.7?"walk":c<4?"trot":"gallop",f=hx[h];this.gb=this.gb||f.o.slice();for(let ot=0;ot<4;ot++){let at=f.o[ot]-this.gb[ot];at-=Math.round(at),this.gb[ot]+=at*Math.min(1,t*7)}this.duty=zt(this.duty??.6,f.d,7,t);const u=(h==="walk"?.55+c*.2:h==="trot"?.85+c*.16:1.15+c*.14)*s,p=this.spin>0?4.6:Pt(a/u,0,5.2);this.ph+=t*p*(this.v<0?-1:1);const g=2*Math.PI,v=zt(this.gal||0,h==="gallop"?1:0,8,t);this.gal=v;const m=Pt(a/.35),d=this.spinK=zt(this.spinK||0,this.spin>0?1:0,14,t),_=Pt((c-5)/5),M=Math.cos(g*(this.ph+.1)),S=Math.sin(g*(this.ph+.1)),A=v*M*(.2+.26*_)+(o==="poop"?.52*l:0)-d*.06,y=v*S*(.1+.14*_)+(o==="beg"?1*l:0)+(o==="sit"?.62*l:0)+(o==="poop"?.3*l:0)-(o==="sniff"||o==="eat"?.17*l:0)+(o==="bark"?Math.max(0,Math.sin(r*18))*.1*l:0);this.flex=zt(this.flex,A,24,t),this.pitch=zt(this.pitch,y,22,t);const x=(h==="trot"?Math.abs(Math.sin(g*this.ph))*.035*m:h==="walk"?Math.sin(g*this.ph*2)*.01*m:Math.max(0,-S)*(.07+.13*_))*s+d*(Math.sin(this.t*40)*.012+.03)+(o==="bark"?Math.max(0,Math.sin(r*18))*.05*s:0);this.bounce=zt(this.bounce,x,30,t);const b=Pn(this.yaw-this.lastYaw)/Math.max(t,.001);this.lastYaw=this.yaw,this.turn=zt(this.turn||0,Pt(b,-6,6),10,t),this.drift=zt(this.drift,Pt(-this.turn*a*.03,-1.15,1.15),5,t),this.rollA=zt(this.rollA,Pt(this.turn*a*.012,-.35,.35)+(o==="pee"?.16*l*(this.peeS||1):0),8,t);const R=this.pos.y,L=this.tumble>0?this.tumble=Math.max(0,this.tumble-t):0,P=L>0?zn(0,.15,L)*zn(0,.12,this.tumD-L):0,I=L>0?1-L/this.tumD:0,C=I*g*(this.tumN||2),k=this.yaw+this.drift;ui.setFromAxisAngle(Ho,this.yaw);const N=$e.set(Math.sin(k),0,Math.cos(k)).clone(),X=this.slope||0,O=(o==="sniff"||o==="eat"?.1*l:0)*(this.human?1:s),$=(o==="sit"?.3:o==="beg"?.26:o==="poop"?.2:0)*l*(this.human?1:s*.8);if(this.human){const ot=this.yoga=zt(this.yoga||0,o==="yoga"?1:0,5,t),at=Math.PI/2+.13-this.pitch-X+ot*.62,z=this.bounce+ot*.07,nt=this.pos.x+Math.sin(this.yaw)*this.span*.5-N.x*this.span,rt=this.pos.z+Math.cos(this.yaw)*this.span*.5-N.z*this.span,Mt=Ri.height(nt,rt);Me.setFromEuler(Ze.set(at+this.flex*.9+C,k,0,"YXZ")),we.setFromAxisAngle(ef,0),Me.premultiply(we.setFromAxisAngle(N,this.rollA+(o==="shake"?Math.sin(r*34)*.35*l:0))),e.wq[0].copy(Me).multiply(e.bq[0]),e.wp[0].set(nt,Pi(Mt,R,.3)+this.hh+z-$+this.air+Math.max(0,this.pitch)*-.05-d*.05,rt),P>0&&(e.wp[0].y=Pi(e.wp[0].y,R+.36+Math.abs(Math.sin(C*.5))*.12+this.air,P));for(let At=1;At<20;At++)e.r[At].copy(e.r0[At]);const dt=-this.flex*.62+P*1+(o==="beg"?-.1*l:0);[1,2,3].forEach(At=>{e.fkOne(At),we.setFromAxisAngle(xe.set(1,0,0).applyQuaternion(Me),dt),e.setWorldQ(At,we.multiply(e.wq[At]).clone())}),e.fk(4);const yt=-.1+this.headD+(o==="sniff"||o==="eat"?.95*l:0)+(o==="bark"?-.38*Math.max(0,Math.sin(r*18))*l:0)+(o==="howl"?-1*l:0)+v*S*.1,Wt=this.yaw+this.headY+(o==="shake"?Math.sin(r*34+1)*.7*l:0);Me.setFromEuler(Ze.set(yt+C*(P>0?1:0)+P*.9,Wt,this.tilt||0,"YXZ")),we.copy(Me).multiply(e.bq[n.Head]),e.wq[n.Neck].slerp(we,.45),e.setWorldQ(n.Neck,e.wq[n.Neck].clone()),e.fk(5),e.setWorldQ(n.Head,we.clone()),e.fk(6)}else{const ot=this.H,at=-this.pitch-X,z=this.bounce,nt=this.pos.x-Math.sin(this.yaw)*0+(Math.sin(this.yaw)-N.x)*this.span*.45,rt=this.pos.z+(Math.cos(this.yaw)-N.z)*this.span*.45;Me.setFromEuler(Ze.set(at+C,k,0,"YXZ")),Me.premultiply(we.setFromAxisAngle(N,this.rollA+(o==="shake"?Math.sin(r*38)*.45*l:0))),e.wq[0].copy(Me),e.wp[0].set(nt,R+this.by+z-$*.55-O*.3+this.air+(o==="beg"?.1*s*l:0),rt),P>0&&(e.wp[0].y=Pi(e.wp[0].y,R+ot.r*1.25+this.air,P));for(let Yt=1;Yt<e.n;Yt++)(Yt<this.fxEnd||!this.fxEnd)&&e.r[Yt].copy(e.r0[Yt]);e.r[n.Chest].setFromEuler(Ze.set(this.flex*.75+P*.7+(o==="sniff"||o==="eat"?.3*l:0),0,0)),e.r[n.Hips].setFromEuler(Ze.set(-this.flex*.85-P*.7,0,0)),e.fk(1);const Mt=this.headD*.8+(o==="sniff"||o==="eat"?1.05*l:0)+(o==="bark"?-.4*Math.max(0,Math.sin(r*18))*l:0)+(o==="howl"?-1*l:0)+P*.9,dt=this.yaw+this.headY+(o==="shake"?Math.sin(r*38+1)*.8*l:0);we.setFromEuler(Ze.set(Mt+(P>0?C:0),dt,this.tilt||0,"YXZ")),e.wq[n.Neck].slerp(we,o==="sniff"||o==="eat"?.8:.55),e.setWorldQ(n.Neck,e.wq[n.Neck].clone()),e.fkOne(n.Head),e.setWorldQ(n.Head,we.clone());const yt=Math.sin(this.t*(8+this.wag*10))*this.wag*.7,Wt=v*.5-(this.scared||0)*1.4+(o==="poop"?.5*l:0);e.r[n.Tail].setFromEuler(Ze.set(Wt*-.6+(this.scared||0)*1.6,yt,0)),e.r[n.Tail2].setFromEuler(Ze.set(0,yt*.9,0));const At=this.bounce*5/s;e.r[n.EarL].setFromEuler(Ze.set(v*-.35+Math.sin(this.t*13)*.12*v,0,-.1+At*.8+(this.scared||0)*-.5)),e.r[n.EarR].setFromEuler(Ze.set(v*-.35+Math.cos(this.t*12)*.12*v,0,.1-At*.8+(this.scared||0)*.5)),e.fk(n.Jaw)}const U=this.duty,Q=Math.min(this.reach*(1+v*.35),a*U/Math.max(p,.01)/2)*m,_t=(this.human?.13:this.reach*.4)*(1+v*.9+_*.6);for(let ot=0;ot<4;ot++){const[at,z,nt]=this.L[ot],rt=ot<2,Mt=ot%2?-1:1;let dt=(this.ph+this.gb[ot])%1;dt<0&&(dt+=1);let yt,Wt;if(dt<U)yt=Q*(1-2*dt/U),Wt=0;else{const Ae=(dt-U)/(1-U),We=Ae*Ae*(3-2*Ae);yt=Q*(-1+2*We),Wt=_t*Math.sin(Math.PI*Ae)*m}const At=g*dt,Yt=this.human?.2:this.reach*.55;yt=Pi(yt,Math.cos(-At)*Yt,d),Wt=Pi(Wt,Math.max(0,Math.sin(At)*Yt+Yt*.55),d);const qt=rt?this.yaw:k,gt=Math.sin(qt),Ee=Math.cos(qt);let Gt,Qe;if(this.human)xe.copy(e.wp[at]),Gt=xe.x+Ee*Mt*(rt?.015:.02),Qe=xe.z-gt*Mt*(rt?.015:.02),yt+=rt?.035:-.02;else{const Ae=this.sx[ot],We=this.sz[ot];Gt=this.pos.x+(rt?0:(Math.sin(this.yaw)-N.x)*this.span*.45)+Ee*Ae+gt*We,Qe=this.pos.z+(rt?0:(Math.cos(this.yaw)-N.z)*this.span*.45)-gt*Ae+Ee*We}ze.set(Gt+gt*yt,0,Qe+Ee*yt);const ge=Ri.height(ze.x,ze.z),xi=this.human?rt?.062:.175:.03*(this.H.B.leg/.04);ze.y=Math.max(ge,R-.4)+xi+Wt+this.air*.9,o==="pee"&&!rt&&Mt===(this.peeS||1)&&ze.lerp(ci.copy(e.wp[at]).add(xe.set(Mt*.34,.1,-.12).multiplyScalar(this.human?1.15:s*.9).applyQuaternion(ui)),l),o==="beg"&&rt&&ze.lerp(ci.copy(e.wp[at]).add(xe.set(Mt*.04,-.1+Math.sin(r*9+ot)*.05,.28).multiplyScalar(this.human?1:s).applyQuaternion(ui)),l),o==="sit"&&!rt&&ze.addScaledVector(ci.set(Math.sin(this.yaw),0,Math.cos(this.yaw)),.24*l*(this.human?1:s)),o==="dig"&&rt&&(ze.y+=Math.max(0,Math.sin(r*26+ot*3))*.16*s*l,ze.addScaledVector(ci.set(Math.sin(this.yaw),0,Math.cos(this.yaw)),Math.cos(r*26+ot*3)*.13*s*l)),P>0&&(ci.copy(e.wp[at]).lerp(e.wp[0],.4),ci.y-=.02,ze.lerp(ci,P*.85)),this.air>.12&&!P&&ze.lerp(ci.copy(e.wp[at]).add(xe.set(Mt*.05,-.22*s,rt?.34*s:-.34*s).applyQuaternion(ui)),Pt((this.air-.12)*3)*.8);const Fe=this.human?rt?ci.set(Mt*.55,.1,-1):ci.set(Mt*.5,.35,1):rt?ci.set(0,0,-1):ci.set(0,0,1);Fe.applyQuaternion(Me.setFromAxisAngle(Ho,qt)),this.human&&P>0&&Fe.applyAxisAngle(xe.set(Ee,0,-gt),C),ba(e,at,z,nt,ze,Fe.clone());const ti=Wt>.01||d>.5?Pt(Wt/_t+d):0;if(this.human)if(rt){Me.setFromEuler(Ze.set(ti*.9,qt+Mt*.1,0,"YXZ")),xe.set(0,-.16,1).normalize();const Ae=ci.set(0,-1,-.16).normalize(),We=new Kt().makeBasis(xe,Ae,pt().crossVectors(xe,Ae));we.setFromRotationMatrix(We).premultiply(Me).multiply(this.handB[ot]).multiply(e.bq[nt]),e.setWorldQ(nt,we.clone())}else Me.setFromEuler(Ze.set(.62+ti*.7-(o==="sit"||o==="poop"?.45*l:0),qt+Mt*.12,0,"YXZ")),e.setWorldQ(nt,we.copy(Me).multiply(e.bq[nt]).clone());else Me.setFromEuler(Ze.set(ti*.8,qt,0,"YXZ")),e.setWorldQ(nt,Me.clone());dt<.08&&this.prevP?.[ot]>.9&&this.onStep&&a>.5&&this.onStep(ot,ze),(this.prevP||=[])[ot]=dt}this.doFace(t),this.commit()}rear(t=pt()){const e=this.human?.36:this.H.l*.62;return t.set(this.pos.x-Math.sin(this.yaw+this.drift)*e,this.pos.y+(this.human?.34:this.by*.7),this.pos.z-Math.cos(this.yaw+this.drift)*e)}}const ys={klasika:{name:"Klasika",len:4.2,el:.06,pull:1,brk:99,kg:0,price:0,c:12727339,txt:"Poctivej popruh. Táhne oba stejně."},flexi:{name:"Samonaviják",len:9.5,el:.04,pull:.75,brk:99,kg:0,price:60,c:2106412,thin:1,txt:"Devět metrů svobody a pak ruční brzda."},guma:{name:"Bungee",len:3.6,el:1,pull:1.5,brk:99,kg:0,price:90,c:15759902,c2:16769354,txt:"Natáhni, pusť, leť. Platí pro oba."},buty:{name:"Řetěz z buřtů",len:3.8,el:.1,pull:.9,brk:99,kg:.1,price:70,c:11879470,deco:"burt",txt:"Sbíhají se na něj psi. Dá se překousnout."},svetylka:{name:"Vánoční světýlka",len:4.6,el:.05,pull:.9,brk:26,kg:0,price:80,c:2054708,thin:1,deco:"zarovka",txt:"Vidí tě celej Žižkov. Prudký trhnutí je zhasne."},hadice:{name:"Pivní hadice",len:4.4,el:.12,pull:1,brk:99,kg:.1,price:110,c:15115562,fat:1,txt:"Teče oběma směry. Pes nikam nechce, zato se motá."},kotva:{name:"Lodní řetěz",len:3.2,el:0,pull:1.7,brk:99,kg:.42,price:100,c:9147032,deco:"clanek",txt:"Neutrhne se. Ty možná jo."},bluetooth:{name:"Bluetooth",len:11,el:1,pull:.55,brk:99,kg:0,price:130,c:3111904,none:1,txt:"Bez kabelu. Občas ztratí signál."},papir:{name:"Toaleťák",len:5,el:.02,pull:.25,brk:3.2,kg:0,price:20,c:16052714,ribbon:1,txt:"Praskne, když kýchneš. Body dvojnásob."}},je=15,Pe=new W,us=new W,fo=new Kt,Bs=new Ce,po=new W(0,1,0);class Bh{constructor(t,e="klasika"){this.scene=t,this.p=Array.from({length:je},()=>new W),this.o=Array.from({length:je},()=>new W),this.wraps=[],this.wind=0,this.la=null,this.on=!0,this.init=!1,this.set(e)}set(t){this.type=t,this.d=ys[t],this.L=this.d.len,this.reel=1,this.lit=1,this.clear();const e=this.d,n=this.m=ye({ns:"60.",f:e.c2?"c=mix(c,vC.zyx,0.);":""}),s=e.ribbon?2:5;this.sides=s;const a=new Ii,o=(je-1)*s*6;a.setAttribute("position",new Ue(new Float32Array(o*3),3));const r=new Float32Array(o*4),l=new Float32Array(o*4),c=q(e.c),h=e.c2?q(e.c2):null;for(let f=0;f<o;f++){const u=Math.floor(f/(s*6)),p=h&&u%2?h:c,g=e.ribbon&&u%2?.86:1;r.set([p[0]*g,p[1]*g,p[2]*g,1],f*4),l[f*4]=.3}if(a.setAttribute("aC",new Ue(r,4)),a.setAttribute("aM",new Ue(l,4)),this.mesh=new fe(a,n),this.mesh.frustumCulled=!1,this.mesh.layers.enable(2),this.scene.add(this.mesh),this.mesh.visible=!e.none&&e.deco!=="burt"&&e.deco!=="clanek",e.deco){const f=e.deco==="burt"?be(u=>{u.tube([[0,-.105,0],[0,-.075,.004],[0,0,.014],[0,.075,.004],[0,.105,0]],[.006,.027,.031,.027,.006],q(11879470),[[0,1]],{n:6,m:[.6,0,0]})},3):e.deco==="clanek"?be(u=>{const p=[];for(let g=0;g<9;g++){const v=g/8*6.283;p.push([Math.cos(v)*.036,Math.sin(v)*.066,0])}u.tube(p,.011,q(10002600),[[0,1]],{n:4,m:[1,0,0],ref:[0,0,1],cap0:!1,cap1:!1})},4):be(u=>{u.ico([0,-.03,0],[.017,.026,.017],[1,1,1],[[0,1]],{m:[.5,0,0]}),u.box([0,0,0],[.013,.02,.013],q(2054708))},5);this.dn=e.deco==="burt"?17:e.deco==="clanek"?30:15,this.dm=new es(f,e.deco==="zarovka"?ye({uniforms:{uLit:{value:1}},vp:"out float vI;",vw:"vI=float(gl_InstanceID);",fp:"in float vI; uniform float uLit;",f:"if(vM.x>.4){ float h=mod(vI,4.); c=h<1.?vec3(1.,.08,.05):h<2.?vec3(1.,.62,.05):h<3.?vec3(.10,.9,.18):vec3(.12,.35,1.); }",fe:"if(vM.x>.4) r+=c*uLit*(2.2+1.6*step(.5,fract(uTime*1.3+vI*.37)));"}):ye({ns:"60."}),this.dn),this.dm.frustumCulled=!1,this.dm.layers.enable(2),this.scene.add(this.dm)}e.none&&(this.dm=new es(be(f=>{const u=[];for(let p=0;p<=8;p++){const g=-.9+p/8*1.8;u.push([Math.sin(g)*.2,Math.cos(g)*.2-.16,0])}f.tube(u,.013,q(3902975),[[0,1]],{n:4,m:[0,1.4,0]})},6),ye({}),7),this.dm.frustumCulled=!1,this.dm.layers.enable(2),this.scene.add(this.dm))}clear(){[this.mesh,this.dm].forEach(t=>{t&&(t.removeFromParent(),t.geometry.dispose(),t.material.dispose())}),this.mesh=this.dm=null}reset(t,e){for(let n=0;n<je;n++)this.p[n].lerpVectors(t,e,n/(je-1)),this.o[n].copy(this.p[n]);this.wraps.length=0,this.wind=0,this.la=null,this.init=!0}solve(t,e,n,s){const a=this.wraps,o=d=>d<0?t:d>=a.length?e:a[d],r=(d,_,M)=>{let S=null,A=9;for(const y of n){if(M===y)continue;const x=_.x-d.x,b=_.z-d.z,R=x*x+b*b;if(R<.01)continue;const L=((y.x-d.x)*x+(y.z-d.z)*b)/R;if(L<.04||L>.96)continue;const P=d.x+x*L-y.x,I=d.z+b*L-y.z;P*P+I*I<y.r*y.r*.92&&L<A&&(S={c:y,s:Math.sign(x*(y.z-d.z)-b*(y.x-d.x))||1,dx:x,dz:b,L:Math.sqrt(R)},A=L)}return S},l=(d,_,M)=>(_.x-d.x)*(M.z-_.z)-(_.z-d.z)*(M.x-_.x);for(let d=a.length-1;d>=0;d--){const _=a[d],M=o(d-1),S=o(d+1);(l(M,_,S)*_.s<-1e-4||Math.hypot(M.x-_.x,M.z-_.z)<.05)&&a.splice(d,1)}if(a.length<7)for(let d=a.length;d>=0;d--){const _=o(d-1),M=o(d),S=r(_,M,null);if(S){const A=-S.dz/S.L*S.s,y=S.dx/S.L*S.s,x=S.c.r*1.03;a.splice(d,0,{x:S.c.x-A*x,z:S.c.z-y*x,c:S.c,s:S.s});break}}let c=0;for(let d=0;d<=a.length;d++){const _=o(d-1),M=o(d);c+=Math.hypot(M.x-_.x,M.z-_.z)}const h=o(0),f=o(a.length-1),u=Math.atan2(e.x-t.x,e.z-t.z);if(this.la!==null&&Math.hypot(e.x-t.x,e.z-t.z)<this.L*1.3){let d=u-this.la;d=Math.atan2(Math.sin(d),Math.cos(d)),this.wind+=d}this.la=u,this.wind*=1-s*.02;const p=Math.max(.7,this.L-Math.abs(this.wind)*.11);this.path=c,this.eff=p;const g=c-p,v=Math.hypot(h.x-t.x,h.z-t.z)||1,m=Math.hypot(f.x-e.x,f.z-e.z)||1;return{stretch:g,ax:(h.x-t.x)/v,az:(h.z-t.z)/v,bx:(f.x-e.x)/m,bz:(f.z-e.z)/m,wraps:a.length,P:c,eff:p}}update(t,e,n,s,a){const o=this.d,r=this.p,l=this.o;if(this.init||this.reset(e,n),this.mesh&&(this.mesh.visible=this.on&&!o.none&&o.deco!=="burt"&&o.deco!=="clanek"),this.dm&&(this.dm.visible=this.on),!this.on)return;if(o.none){const u=e.distanceTo(n),p=7;for(let g=0;g<p;g++){const v=(g/p+Ot.uTime.value*.35)%1,m=.4+v*1.2;Pe.lerpVectors(n,e,v),Pe.y+=.25*Math.sin(v*Math.PI),us.subVectors(e,n).normalize(),Bs.setFromUnitVectors(po,us);const d=u<o.len*.95||Math.random()>.5?1:0;fo.compose(Pe,Bs,new W(m,m,m).multiplyScalar(d)),this.dm.setMatrixAt(g,fo)}this.dm.instanceMatrix.needsUpdate=!0;return}const c=Math.max(this.eff??this.L,e.distanceTo(n))/(je-1)*(o.el>.5,1),h=Math.min(t,.033),f=o.kg>.3?-14:o.ribbon?-3:-9;for(let u=1;u<je-1;u++){Pe.subVectors(r[u],l[u]).multiplyScalar(.965);{const p=Pe.length();p>.3&&Pe.multiplyScalar(.3/p),Pe.y>.05&&(Pe.y=.05)}o.ribbon&&Pe.addScaledVector(us.set(Math.sin(Ot.uTime.value*3+u),0,Math.cos(Ot.uTime.value*2.3+u*.7)),h*h*5),l[u].copy(r[u]),r[u].add(Pe),r[u].y+=f*h*h}for(let u=0;u<9;u++){r[0].copy(e),r[je-1].copy(n);for(let p=0;p<je-1;p++){Pe.subVectors(r[p+1],r[p]);const g=Pe.length()||1e-4;if(g<c)continue;const v=(g-c)/g;p===0?r[1].addScaledVector(Pe,-v):p===je-2?r[p].addScaledVector(Pe,v):(r[p].addScaledVector(Pe,v*.5),r[p+1].addScaledVector(Pe,-v*.5))}if(u%3===2)for(let p=1;p<je-1;p++){const g=Ri.height(r[p].x,r[p].z)+.025;if(r[p].y<g&&(r[p].y=g,l[p].lerp(r[p],.4)),a&&p>2){const v=a.bx-a.ax,m=a.bz-a.az,d=Math.max(0,Math.min(1,((r[p].x-a.ax)*v+(r[p].z-a.az)*m)/(v*v+m*m+1e-6))),_=r[p].x-a.ax-v*d,M=r[p].z-a.az-m*d;_*_+M*M<a.r*a.r&&r[p].y<a.top&&(r[p].y+=Math.min(.12,a.top-r[p].y),l[p].y=r[p].y)}for(const v of s){const m=r[p].x-v.x,d=r[p].z-v.z,_=m*m+d*d;if(_<v.r*v.r&&_>1e-6){const M=v.r/Math.sqrt(_);r[p].x=v.x+m*M,r[p].z=v.z+d*M}}}}r[0].copy(e),r[je-1].copy(n),this.draw()}draw(){const t=this.d,e=this.p;if(this.mesh.visible){const n=this.sides,s=this.mesh.geometry.attributes.position,a=s.array;let o=0;const r=ux((this.path||0)/(this.eff||1)),l=(t.fat?.024:t.thin?.0075:.0125)*(t.el>.5?1.7/(.6+r):1),c=this.rg||=Array.from({length:je},()=>Array.from({length:6},()=>[0,0,0]));for(let h=0;h<je;h++){Pe.subVectors(e[Math.min(je-1,h+1)],e[Math.max(0,h-1)]).normalize();const f=Pe.z,u=-Pe.x,p=Math.hypot(f,u)||1,g=[f/p,0,u/p],v=[Pe.y*g[2],Pe.z*g[0]-Pe.x*g[2],-Pe.y*g[0]],m=t.fat?l*(1+.35*Math.max(0,Math.sin(h*1.1-Ot.uTime.value*9))):l;for(let d=0;d<n;d++)if(t.ribbon){const _=d?.05:-.05;c[h][d][0]=e[h].x+g[0]*_,c[h][d][1]=e[h].y+.012,c[h][d][2]=e[h].z+g[2]*_}else{const _=d/n*6.2832,M=Math.cos(_)*m,S=Math.sin(_)*m;c[h][d][0]=e[h].x+g[0]*M+v[0]*S,c[h][d][1]=e[h].y+v[1]*S,c[h][d][2]=e[h].z+g[2]*M+v[2]*S}}for(let h=0;h<je-1;h++)for(let f=0;f<n;f++){const u=(f+1)%n;for(const p of[c[h][f],c[h][u],c[h+1][u],c[h][f],c[h+1][u],c[h+1][f]])a[o++]=p[0],a[o++]=p[1],a[o++]=p[2]}s.needsUpdate=!0}if(this.dm&&!t.none){const n=this.dn;for(let s=0;s<n;s++){const a=(s+.5)/n*(je-1),o=Math.floor(a),r=a-o;Pe.lerpVectors(e[o],e[Math.min(je-1,o+1)],r),us.subVectors(e[Math.min(je-1,o+1)],e[o]);const l=us.length();us.normalize();let c=1;t.deco==="zarovka"?Bs.setFromAxisAngle(po,s*2.1):(Bs.setFromUnitVectors(po,us),c=l*(je-1)/n/(t.deco==="burt"?.205:.094),t.deco==="clanek"&&s%2&&Bs.multiply(new Ce().setFromAxisAngle(po,1.57))),fo.compose(Pe,Bs,new W(1,c,1)),this.dm.setMatrixAt(s,fo)}this.dm.instanceMatrix.needsUpdate=!0,this.dm.material.uniforms.uLit&&(this.dm.material.uniforms.uLit.value=this.lit)}}}const ux=i=>Math.max(.5,Math.min(3,i));function sf(){const i=new Ws,t=ye({ns:"40."}),e=(n,s=!0)=>{const a=new fe(n,t);return s&&a.layers.enable(2),a.frustumCulled=!1,i.add(a),a};return e(be(n=>{const s=q(14674414);n.loft([{p:[0,0,0],r:[.046,.046]},{p:[0,.018,0],r:[.045,.045]}],{n:8,col:s,cap0:!0,cap1:!0,m:[1.2,0,0],wob:0});for(let a=0;a<8;a++){const o=(a+.5)/8*6.2832;n.box([Math.sin(o)*.0455,.075,Math.cos(o)*.0455],[.007,.125,.007],s,void 0,{m:[1.4,0,0],x:[Math.cos(o),0,-Math.sin(o)]})}n.loft([{p:[0,.134,0],r:[.0485,.0485]},{p:[0,.144,0],r:[.0485,.0485]}],{n:8,col:s,m:[1.4,0,0],wob:0}),n.tube([[.044,.115,0],[.078,.112,0],[.088,.075,0],[.078,.036,0],[.044,.032,0]],.0085,s,[[0,1]],{n:5,m:[1.2,0,0],ref:[0,0,1]})},2,.05)),i.beer=e(be(n=>n.loft([{p:[0,0,0],r:[.042,.042]},{p:[0,.112,0],r:[.0435,.0435]}],{n:8,col:q(15242524),cap1:!0,m:[.8,.22,0],wob:0}),3,.08)),i.beer.position.y=.017,i.foam=e(be(n=>{for(let s=0;s<9;s++){const a=s*2.4,o=s?.024:0;n.ico([Math.cos(a)*o,.004+s%3*.004,Math.sin(a)*o],.021,q(16512742),void 0,{wob:.15,s})}},4,.04)),i.level=n=>{i.beer.scale.y=Math.max(.03,n),i.beer.visible=n>.02,i.foam.position.y=.017+.112*n,i.foam.visible=n>.03,i.foam.scale.y=.4+n*.9},i.level(1),i}const Dn=new Kt,Ll=new Ce,Pl=new W,Hh=new W,fx=new Mn,li=[[0,1]];class dx{constructor(t,e=260){this.n=e,this.a=[],this.i=0;const n=be(a=>a.ico([0,0,0],1,[1,1,1],li,{wob:.15}),3,.02),s=ye({ns:"9.",vp:"in vec4 iCol; out vec4 vI;",v:"vI=iCol;",fp:"in vec4 vI;",f:"c*=vI.rgb;",fe:"r+=vI.rgb*vI.a;"});this.m=new es(n,s,e),this.c=new Ms(new Float32Array(e*4),4),n.setAttribute("iCol",this.c),this.m.frustumCulled=!1,t.add(this.m);for(let a=0;a<e;a++)this.a.push({t:0,p:new W,v:new W})}add(t,e,n,s,a,o,r={}){const l=this.a[this.i=(this.i+1)%this.n];l.p.set(t,e,n),l.v.set(s,a,o),l.t=l.d=r.d||.8,l.s=r.s||.05,l.g=r.g??6,l.grow=r.grow||0,l.drag=r.drag||0,l.r=Math.random()*6,l.spin=r.spin??4,l.land=r.land;const c=r.c||[.8,.7,.5];return this.c.setXYZW(this.i,c[0],c[1],c[2],r.glow||0),this.c.needsUpdate=!0,l}dust(t,e,n=4,s=[.62,.52,.36],a=1){const o=Ri.height(t,e);for(let r=0;r<n;r++){const l=Math.random()*6.283,c=Math.random()*.16*a;this.add(t+Math.sin(l)*c,o+.05,e+Math.cos(l)*c,Math.sin(l)*.9*a,.5+Math.random()*1.1*a,Math.cos(l)*.9*a,{s:(.05+Math.random()*.08)*a,grow:.16*a,g:-.2,drag:2.4,d:.45+Math.random()*.5,c:s.map(h=>h*(.85+Math.random()*.3))})}}burst(t,e,n,s={}){for(let a=0;a<e;a++){const o=Math.random()*6.283,r=Math.random();this.add(t.x,t.y,t.z,Math.sin(o)*(s.v||1.6)*r,(s.up||2.4)*(.5+Math.random()*.7),Math.cos(o)*(s.v||1.6)*r,{c:n,s:(s.s||.04)*(.7+Math.random()*.7),g:s.g??7,d:(s.d||.8)*(.7+Math.random()*.6),glow:s.glow||0})}}update(t){let e=0;for(let n=0;n<this.n;n++){const s=this.a[n];if(s.t>0){s.t-=t,s.v.y-=s.g*t,s.drag&&s.v.multiplyScalar(Math.exp(-s.drag*t)),s.p.addScaledVector(s.v,t),s.r+=s.spin*t;const a=Ri.height(s.p.x,s.p.z);s.g>0&&s.p.y<a+.01&&(s.p.y=a+.01,s.v.set(0,0,0),s.land&&s.land(s),s.t>.2&&(s.t=Math.min(s.t,.35)));const o=s.t/s.d,r=(s.s+s.grow*(1-o))*Math.min(1,o*3);Dn.compose(s.p,Ll.setFromEuler(fx.set(s.r,s.r*.7,0)),Pl.setScalar(Math.max(0,r))),this.m.setMatrixAt(n,Dn),s.z=0,e++}else s.z||(s.z=1,Dn.makeScale(0,0,0),this.m.setMatrixAt(n,Dn))}this.m.visible=e>0,this.m.instanceMatrix.needsUpdate=!0}}const px={},Gh=(i,t)=>px[i]||=t(),mx={hovno:()=>be(i=>{const t=q(5913116);i.loft([{p:[0,0,0],r:[.085,.08]},{p:[0,.035,0],r:[.092,.088]},{p:[.004,.055,0],r:[.07,.066]},{p:[.004,.08,0],r:[.072,.068]},{p:[0,.098,.003],r:[.046,.044]},{p:[0,.12,.003],r:[.046,.043]},{p:[.012,.165,.005],r:[.008,.008]}],{n:8,col:t,cap1:!0,wob:.08,m:[.35,0,0]});for(const e of[1,-1])i.ico([e*.03,.066,.064],.017,[.85,.85,.85],li,{m:[1,0,0]}),i.ico([e*.03,.066,.078],.008,[.01,.01,.01],li)},9),parek:()=>be(i=>{i.tube([[-.1,.035,0],[-.075,.045,0],[0,.05,0],[.075,.045,0],[.1,.035,0]],[.014,.03,.034,.03,.014],q(14262362),li,{n:6}),i.tube([[-.115,.062,0],[-.09,.066,0],[0,.072,0],[.09,.066,0],[.115,.062,0]],[.006,.019,.021,.019,.006],q(11879470),li,{n:6,m:[.8,0,0]}),i.tube([[-.07,.092,.004],[-.035,.094,-.006],[0,.096,.006],[.035,.094,-.006],[.07,.092,.004]],.005,q(15909404),li,{n:4})},10),kost:()=>be(i=>{const t=q(15985881);i.tube([[-.07,.02,0],[.07,.02,0]],.016,t,li,{n:6});for(const e of[1,-1])for(const n of[1,-1])i.ico([e*.085,.02,n*.018],.024,t,li)},11),klacek:()=>be(i=>{i.tube([[-.24,.02,0],[-.08,.03,.02],[.09,.02,-.01],[.25,.025,.01]],[.017,.02,.018,.012],q(8016434),li,{n:5}),i.tube([[.05,.025,0],[.1,.06,.05]],[.012,.006],q(8016434),li,{n:4})},12),jehla:()=>be(i=>{i.tube([[0,0,0],[0,.1,0]],.014,q(14674672),li,{n:6,m:[1,0,0]}),i.tube([[0,.012,0],[0,.062,0]],.0155,q(8118346),li,{n:6,m:[.8,.5,0]}),i.tube([[0,.1,0],[0,.15,0]],.003,q(13225682),li,{n:4,m:[1.4,0,0]}),i.tube([[0,-.045,0],[0,0,0]],.006,q(13225682),li,{n:4}),i.ico([0,-.048,0],[.018,.005,.018],q(14674672),li)},13),pytlik:()=>be(i=>{i.ico([0,.05,0],[.055,.055,.05],q(3119690),li,{d:1,wob:.1}),i.tube([[0,.09,0],[0,.115,0],[.02,.14,0]],[.014,.01,.022],q(3119690),li,{n:5})},14),vodka:()=>be(i=>{const t=q(14083822);i.loft([{p:[0,0,0],r:[.034,.034]},{p:[0,.13,0],r:[.034,.034]},{p:[0,.16,0],r:[.014,.014]},{p:[0,.21,0],r:[.014,.014]}],{n:8,col:t,cap0:!0,cap1:!0,m:[1.3,0,0],wob:0}),i.loft([{p:[0,.035,0],r:[.0355,.0355]},{p:[0,.1,0],r:[.0355,.0355]}],{n:8,col:q(2840504),wob:0}),i.loft([{p:[0,.205,0],r:[.017,.017]},{p:[0,.235,0],r:[.017,.017]}],{n:8,col:q(13185068),cap1:!0,wob:0})},15),miska:()=>be(i=>{i.loft([{p:[0,0,0],r:[.14,.14]},{p:[0,.07,0],r:[.115,.115]},{p:[0,.07,0],r:[.1,.1]},{p:[0,.045,0],r:[.095,.095]}],{n:10,col:t=>t<2?q(13711915):q(15115562),cap1:!0,c1:q(15115562),wob:0,m:[.7,0,0]})},16),steak:()=>be(i=>{i.ico([0,.02,0],[.1,.024,.07],q(9059108),li,{wob:.14}),i.box([.02,.034,0],[.03,.02,.02],q(15985881))},17),krabicka:()=>be(i=>{i.box([0,.09,0],[.3,.18,.22],q(9067060)),i.box([0,.19,0],[.32,.03,.24],q(11039807))},18)};function jn(i,t){const e=new fe(Gh("g"+i,mx[i]),Gh("mat",()=>ye({ns:"30."})));return e.layers.enable(2),e.frustumCulled=!1,t&&t.add(e),e}class gx{constructor(t,e=90){this.n=e,this.i=0,this.a=[];const n=new ec(1,9).rotateX(-Math.PI/2);this.c=new Ms(new Float32Array(e*4),4),n.setAttribute("iCol",this.c),this.m=new es(n,new wi({glslVersion:an,transparent:!0,depthWrite:!1,blending:su,blendSrc:Hl,blendDst:Gl,blendSrcAlpha:au,blendDstAlpha:ou,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-4,vertexShader:"in vec4 iCol; out vec4 c; out vec2 u; void main(){ c=iCol; u=position.xz; gl_Position=projectionMatrix*viewMatrix*instanceMatrix*vec4(position,1.); }",fragmentShader:"precision highp float; in vec4 c; in vec2 u; out vec4 o; void main(){ float r=length(u); float a=c.a>1.?smoothstep(.80,.88,r)*(1.-smoothstep(.95,1.,r))*(c.a-1.):c.a; o=vec4(c.rgb,a); }"}),e),this.m.frustumCulled=!1,this.m.renderOrder=60,t.add(this.m);for(let s=0;s<e;s++)this.a.push({t:0}),Dn.makeScale(0,0,0),this.m.setMatrixAt(s,Dn)}add(t,e,n,s,a=.5,o=40,r={}){const l=this.i=(this.i+1)%this.n;return this.a[l]={x:t,z:e,r:n,t:o,d:o,a,grow:r.grow||0,c:s,ring:r.ring},this.a[l]}update(t){for(let e=0;e<this.n;e++){const n=this.a[e];if(n.t<=0)continue;n.t-=t,n.r+=n.grow*t;const s=Ri.height(n.x,n.z),a=.5,o=Ri.height(n.x-a,n.z)-Ri.height(n.x+a,n.z),r=Ri.height(n.x,n.z-a)-Ri.height(n.x,n.z+a);Ll.setFromUnitVectors(Hh.set(0,1,0),Pl.set(o,1,r).normalize()),Dn.compose(Hh.set(n.x,s+.02,n.z),Ll,Pl.set(n.r,1,n.r)),n.t<=0&&Dn.makeScale(0,0,0),this.m.setMatrixAt(e,Dn);const l=Math.min(1,n.t/Math.min(n.d*.4,6));this.c.setXYZW(e,n.c[0],n.c[1],n.c[2],n.ring?1+n.a*l:n.a*l),this.m.instanceMatrix.needsUpdate=!0,this.c.needsUpdate=!0}}}const Zn=[{id:"kudrnka",name:"Kudrnka",sex:"f",skin:15250834,iris:5143882,hair:{t:"curly",c:4861728,c2:8213816},looks:[{top:{t:"dress0",c:2960696},bot:{t:"pants",c:3355711},shoes:14275784},{top:{t:"tee",c:15987180},bot:{t:"pants",c:3891078},shoes:9062952},{top:{t:"hoodie",c:11112393},bot:{t:"shorts",c:1776416},shoes:15789802,socks:15789802}],line:"Kudrny, pivo a železná ruka."},{id:"blondyna",name:"Blondýna",sex:"f",skin:15646880,iris:5015224,hair:{t:"wavy",c:11108942,c2:14928016},looks:[{top:{t:"jacket",c:2829109,shirt:3947590},bot:{t:"pants",c:7172472},shoes:1710621,sole:2829102,scarf:1579036,glasses:"oval",hair:{t:"bun",c:11108942,c2:14928016},earring:1},{top:{t:"hoodie",c:10198691},bot:{t:"pants",c:5077164},shoes:16184817},{top:{t:"coat",c:1315863,shirt:4861730},bot:{t:"pants",c:2368554},shoes:1710621,glasses:"oval"}],line:"Kožená bunda, nulová tolerance."},{id:"cernej",name:"Černej",sex:"m",animal:"cane",wide:1.12,belly:.25,skin:3881284,neck:1.25,collar:1512986,looks:[{top:{t:"fur",c:3881284},bot:{t:"pants",c:3749698},shoes:15328991,sole:1578778}],line:"Pes, co si vzal člověka. Venčí ho poctivě."},{id:"standa",name:"Děda Standa",sex:"m",skin:14458748,iris:6982304,belly:1.1,nose:1.7,eye:[.044,.038],hair:{t:"side",c:13224390},beard:"must",looks:[{top:{t:"vest",c:5069370,shirt:12146239},bot:{t:"pants",c:5523770},shoes:3811868,sole:2760728,hat:{t:"hat",c:4151860,c2:8018476,feather:1}},{top:{t:"sweater",c:9059116},bot:{t:"pants",c:3948358},shoes:3811868}],line:"Na Parukářku chodí od roku 71."},{id:"jarka",name:"Babi Jarka",sex:"f",skin:15119252,iris:8022704,wide:1.25,belly:.7,nose:1.3,hair:{t:"perm",c:12035030,c2:15130354},looks:[{top:{t:"dress",c:8146846},bot:{t:"skirt",c:8146846},shoes:5913130,socks:14203034,glasses:"round"},{top:{t:"coat",c:3112308,shirt:14997954},bot:{t:"skirt",c:3816004},shoes:5913130,socks:14203034,glasses:"round"}],line:"Řízky v tašce, oči všude."},{id:"hipster",name:"Hipster Kája",sex:"m",skin:15118476,iris:5929546,wide:.82,hair:{t:"buzz",c:3809812},beard:"full",looks:[{top:{t:"shirt",c:11023404},bot:{t:"pants",c:2767184,flare:.85},shoes:11897434,hat:{t:"beanie",c:14259499,c2:12615454},bag:"fanny",bagc:2068358,glasses:"round"},{top:{t:"tee",c:15327172},bot:{t:"shorts",c:5925706},shoes:15789802,socks:15789802,hat:{t:"beanie",c:2764602,c2:1843240},bag:"fanny",bagc:14702383}],line:"Pije jenom nefiltrovaný."},{id:"milan",name:"Štamgast Milan",sex:"m",skin:14257520,iris:9071178,belly:1.5,wide:1.12,nose:1.5,gap:1,eye:[.045,.04],hair:{t:"mullet",c:6965802},beard:"stubble",looks:[{top:{t:"tee",c:15328986},bot:{t:"shorts",c:3100538},shoes:4868686,socks:16053488},{top:{t:"jacket",c:5910410,shirt:15261760},bot:{t:"pants",c:5910410},shoes:15789802}],line:"Bydlí u okýnka s pivem."}],af=[{id:"david",name:"David",sex:"m",owner:"kudrnka",skin:15118476,iris:5915184,wide:1.06,hair:{t:"fringe",c:5191718},beard:"scruff",collar:13710379,looks:[{top:{t:"hoodie",c:2895160,print:[15789802,13185068,15789802]},bot:{t:"pants",c:3428463},shoes:15329250},{top:{t:"blazer",c:2368811,shirt:15328472},bot:{t:"pants",c:2368811},shoes:1840659,sole:2761504,glasses:"oval"},{top:{t:"polo",c:7327668},bot:{t:"shorts",c:13217923},shoes:8156524},{top:{t:"sweater",c:2763308},bot:{t:"pants",c:12565943},shoes:11118498}],line:"Čistokrevný. Papíry nemá."},{id:"vousac",name:"Vousáč",sex:"m",owner:"blondyna",skin:15317146,iris:7312301,wide:1.1,cheek:1.04,nose:1.1,hair:{t:"fuzz",c:12159580},beard:"full",beardc:9855034,collar:2382008,band:1513242,looks:[{top:{t:"shirt",c:11451366},bot:{t:"pants",c:2830402},shoes:5913124,sole:2761504},{top:{t:"tee",c:3494463},bot:{t:"shorts",c:2830402},shoes:15789802},{top:{t:"hoodie",c:12742714},bot:{t:"pants",c:3817290},shoes:15789802}],line:"Ryšavej retrívr bez rodokmenu."},{id:"knir",name:"Knír",sex:"m",owner:"cernej",skin:15250840,iris:6969928,wide:1.14,neck:1.15,cheek:1.05,hair:{t:"buzz",c:4863526},beard:"knir",beardc:3811356,collar:10132898,band:2760728,looks:[{top:{t:"jacket",c:2894899,shirt:12434873},bot:{t:"pants",c:4153226},shoes:15329250,glasses:"rect"},{top:{t:"tee",c:2302758},bot:{t:"pants",c:3095112},shoes:2763310,sole:2763310}],line:"Vlastní motorku. Teď i obojek."},{id:"manazer",name:"Manažer Pavel",sex:"m",skin:15251350,iris:4868682,belly:.6,nose:1.2,hair:{t:"side",c:5916210},collar:2843337,looks:[{top:{t:"shirt",c:12374250},bot:{t:"pants",c:3817554},shoes:2103316,sole:2761504,glasses:"round"}],line:"Na home office. Oficiálně."},{id:"rasta",name:"Bohouš",sex:"m",skin:13208934,iris:5147226,wide:.85,hair:{t:"dread",c:3876376,c2:8017200},beard:"goat",collar:3582034,looks:[{top:{t:"hoodie",c:5212734},bot:{t:"shorts",c:9071170},shoes:14275784}],line:"Aportuje, když se mu chce."},{id:"cyklista",name:"Cyklista Ríša",sex:"m",skin:14721148,iris:3828378,wide:.84,nose:1.3,hair:{t:"buzz",c:2759698},collar:15778332,looks:[{top:{t:"tee",c:15782428},bot:{t:"shorts",c:1579036},shoes:14694954,hat:{t:"cap",c:14694954,c2:16053488},glasses:"oval"}],line:"Kolo mu ukradli. Teď běhá."}],zl=[{id:"mops",name:"Mops Knedlík",breed:"mops"},{id:"jezevcik",name:"Jezevčík Párek",breed:"jezevcik"},{id:"pudl",name:"Pudl Meruňka",breed:"pudl"},{id:"husky",name:"Husky Mráz",breed:"husky"},{id:"vlcak",name:"Vlčák Rex",breed:"vlcak"},{id:"jack",name:"Jack Blesk",breed:"jack"},{id:"corgi",name:"Corgi Chlebík",breed:"corgi"},{id:"labrador",name:"Labrador Žravec",breed:"labrador"}],Ir={policajt:{id:"policajt",name:"Strážník Vomáčka",sex:"m",skin:14853764,belly:.9,nose:1.3,hair:{t:"buzz",c:4864554},beard:"must",top:{t:"jacket",c:1912658,shirt:9416920},bot:{t:"pants",c:1581884},shoes:1315862,sole:1315862,hat:{t:"police",c:1912658,c2:15329764}},fet1:{id:"fet1",name:"Pepa",sex:"m",skin:12169358,iris:9083466,wide:.74,cheek:.9,jaw:.88,nose:1.35,gap:1,eye:[.05,.04],ex:.049,brow:.7,hair:{t:"mullet",c:5522734},beard:"stubble",top:{t:"hoodie",c:4869954},bot:{t:"pants",c:3816512,flare:1.15},shoes:9078136},fet2:{id:"fet2",name:"Ruda",sex:"m",skin:11905420,iris:8030874,wide:.7,cheek:.88,jaw:.86,nose:1.1,gap:1,eye:[.04,.051],ex:.049,brow:.7,hair:{t:"buzz",c:3813928},beard:"goat",top:{t:"hoodie",c:6965818},bot:{t:"pants",c:4868674},shoes:6973276,hat:{t:"hood",c:6965818}}};function Vh(i){const t=s=>s[Math.floor(i()*s.length)],e=i()<.5,n=i()<.22;return{id:"npc",name:"",sex:e?"f":"m",seed:3+Math.floor(i()*900),skin:t([15250834,14722430,15647910,13800556,10118210]),iris:t([5077926,5143882,6965802,8026754]),belly:i()<.4?i()*1.2:0,wide:.84+i()*.34,nose:.8+i()*.9,eye:[.038+i()*.009,.038+i()*.009],hair:{t:t(n?e?["perm","bun"]:["side","short"]:e?["pony","bun","curly","wavy"]:["short","swept","buzz","mullet","dread","side"]),c:n?12171701:t([2759184,5913120,9067050,12753493,8007192,1577743]),c2:n?14869214:t([7029286,10119738,14728570])},beard:e?null:t([null,null,"stubble","full","must","goat"]),top:{t:t(["tee","hoodie","polo","sweater","jacket","shirt","coat"]),c:t([12730671,3108767,14922300,4881497,15327952,3356223,14252966,8018598,4171680,9067066]),shirt:t([15263456,3816004,14267466])},bot:{t:t(e?["pants","pants","skirt","shorts"]:["pants","pants","shorts"]),c:t([3891078,2764086,7037520,9080728,12165754,1842210])},shoes:t([15789802,2763310,11879215,9067060,3829680]),glasses:i()<.25?t(["oval","round"]):null,hat:i()<.2?{t:t(["cap","beanie"]),c:t([12730671,3100538,2763310,14922300]),c2:t([15789802,1842210]),pom:1}:null,bag:i()<.22?t(["fanny","back"]):null,bagc:t([8006608,2068358,14702383,4090698])}}const of=(i,t=0)=>({...i,...i.looks?i.looks[t%i.looks.length]:{}}),xx=[{id:"gril",name:"Grilmistr",sex:"m",skin:13663328,iris:5916210,wide:1.1,belly:.35,nose:1.15,nosew:1.15,fw:1.02,jaw:1.02,age:1,eye:[.037,.036],open:.66,smile:1,grin:.2,browt:-.04,browc:8018500,brow:.8,hair:{t:"recede",c:4863271,c2:10130572},beard:"trim",beardc:7694170,beardc2:13157306,collar:15321162,plate:"GRILMISTR",glass:1,top:{t:"tee",c:8159107},bot:{t:"shorts",c:4015700},shoes:15328991,terr:"louka",at:[366,56],fight:"eat",line:"Louka je moje. I ten gril."},{id:"krepelka",name:"King Křepelka",sex:"m",skin:14455928,iris:5917242,wide:1.26,belly:2.1,fw:1.2,cheek:1.1,jaw:1.1,chin2:1.15,age:1.2,nose:1.35,nosew:1.35,bulb:1.15,neck:1.3,eye:[.036,.035],open:.66,smile:.7,browt:.06,browc:7233622,brow:1.1,hair:{t:"ring",c:11841188,c2:14736596},beard:"knir",beardc:5128760,top:{t:"sweater",c:5918018},bot:{t:"pants",c:3814188},shoes:2760728,sole:1840658,crown:1,cape:7215391,plate:"KING|KŘEPELKA",terr:"les",at:[104,38],fight:"sumo",fat:.75,line:"Klekni, poddanej. Už klečíš? Dobrý."},{id:"sef",name:"Šéf",sex:"m",skin:13273708,iris:4872810,wide:1.22,belly:1.15,fw:1.1,cheek:1.06,jaw:1.08,chin2:.9,age:1,nose:1.2,nosew:1.2,neck:1.25,eye:[.036,.037],open:.7,smile:.45,browt:-.02,browc:6971994,brow:1,hair:{t:"parted",c:8156782,c2:12170412},beard:"trim",beardc:6051407,beardc2:13618116,collar:1579036,plate:"ŠÉF",top:{t:"sweater",c:16184817},bot:{t:"pants",c:2500139},shoes:9407364,sole:11052188,stripe:16734756,terr:"hospoda",at:[-152,66],fight:"race",line:"Hospoda? Ta je v trezoru. Trezor jsem já."}],ya=1e4,ko=[["běžný","#c9c2b2"],["slušný","#7fd36b"],["vzácný","#58b7ff"],["epický","#c98bff"],["legenda","#ffc531"]],ps=[["ponozka","Ponožka (levá)",6,0,"lsvkp","sock",9413560,"Pravá je v pračce od roku 2009."],["plechovka","Zrezlá plechovka",9,0,"lsvkp","can",11035962,"Kdysi v ní bylo něco dobrýho."],["tenisak","Tenisák",14,0,"lvp","ball",13230650,"Oslintanej profesionálem."],["kost","Kost z neděle",18,0,"lsk","bone",15787724,"Ještě trochu voní po svíčkový."],["bota","Bota bez páru",22,0,"lsk","boot",5914412,"Číslo 43. Majitel skáče."],["lopatka","Lopatička",16,0,"p","spade",14828847,"Dítě plakalo dvě hodiny."],["podkova","Podkova",60,1,"ls","horseshoe",8159880,"Štěstí nosí. Kůň už ne."],["klice","Klíče od favorita",75,1,"lvp","keys",14266682,"Favorit nenalezen."],["kulich","Kulich",50,1,"lsv","hat",3832785,"Hřeje i po zimě."],["pullitr","Půllitr z roku 1987",110,1,"vk","mug",15242524,"Neumytej od revoluce."],["mobil","Nezničitelnej mobil",140,1,"lvp","phone",2834282,"Baterka pořád 63 %."],["protez","Zubní protéza",150,1,"lsk","teeth",15768212,"Děda Standa šišlá. Už víme proč."],["lanyz","Lanýž",280,2,"s","truffle",3811872,"Vypadá jak bobek. Stojí jak večeře."],["snubak","Snubák",360,2,"lv","ring",16765514,"Uvnitř rytina: Promiň, Lenko."],["prilba","Vojenská přilba",420,2,"ks","helmet",5925699,"Vešla by se do ní guláš pro šest."],["saxofon","Saxofon",480,2,"vk","sax",14723374,"Sousedi ho zakopali úmyslně."],["cihla","Cihla z Žižkova",260,2,"lk","brick",11884346,"Originál. Má i certifikát od Milana."],["mamut","Kost mamuta",950,3,"s","bigbone",15128756,"Páníček tvrdil, že je to kořen."],["zub","Zlatej zub",1100,3,"vk","tooth",16763955,"Komu chybí, ať se nehlásí."],["basa","Zakopaná basa piv",800,3,"lsv","crate",13783087,"Někdo myslel dopředu."],["satelit","Kus satelitu",1300,3,"v","sat",12568786,"Volali z Moskvy. Nezvedat."],["klika","Klika od Jantarový komnaty",3200,4,"k","handle",15901982,"Zbytek komnaty je taky někde tady."],["pohar","Pohár z ligy mistrů",2600,4,"lvs","cup",15133166,"Hledá se od devadesátýho druhýho."]],rf=[{id:"pivo",n:"Pivo",p:45,t:"Doplní půllitr. Bez něj pes nepřijde."},{id:"parek",n:"Párek v rohlíku pro psa",p:30,inv:1,t:"Ztloustne, zpomalí, ale táhne jak traktor."},{id:"rizek",n:"Řízek jak podprsenka",p:65,inv:1,t:"Dvojitá porce lásky."},{id:"psipivo",n:"Pivo do misky",p:40,inv:1,t:"Pes má dobrou náladu a horší zatáčení."},{id:"vodka",n:"Vodka",p:55,inv:1,t:"Jen pro psy s občankou. Následky nese páníček."},{id:"kafe",n:"Turek",p:25,t:"Srazí promile tobě i psovi."}],lf=[{id:"cumak",n:"Trénovanej čumák",p:[150,450,1100],t:"Ucítí nález z větší dálky."},{id:"drapy",n:"Pilník na drápy",p:[120,380,900],t:"Rychlejší kopání."},{id:"plice",n:"Permice do fitka",p:[140,420,1e3],t:"Jazyk vyplázne až později."},{id:"tuplak",n:"Tuplák",p:[200,700],t:"Víc piva v ruce, delší volání."},{id:"boty",n:"Kopačky páníčka",p:[180,600],t:"Pes tě hůř strhne na břicho."}],cf=[["mops","Mops Knedlík",60,.75],["jezevcik","Párek z Hrdlořez",120,.95],["corgi","Lord Chlebík",220,1.15],["jack","Blesk bez brzd",350,1.35],["pudl","Madam Meruňka",520,1.55],["labrador","Žravec",750,1.8],["husky","Mráz",1e3,2.05],["vlcak","Rex v důchodu",1500,2.4]],In=[{id:"krok",o:"Vezmi psa ven. Projdi po cestě přes louku.",d:"Vyveď páníčka na louku.",at:"parky2",r:60,n:60},{id:"nalez",o:"Ať pes něco vyčmuchá a vykope. Pak zatáhni.",d:"Sleduj čumák, vykopej první nález a zakousni se.",r:80,k:"nalez"},{id:"spin",o:"Nech se psem strhnout na břicho.",d:"Drž BĚŽ, protoč tlapky a strhni páníčka na břicho.",r:90,k:"drag"},{id:"pivo",o:"Dojdi do Hospody Parukářka na jedno.",d:"Doveď páníčka do Hospody Parukářka.",at:"hospoda",r:120,n:13},{id:"volnost",o:"Pusť psa z vodítka a přivolej ho cinknutím.",d:"Uteč z vodítka a nech se přivolat pivem.",r:120,k:"recall"},{id:"zajic",o:"Ať pes chytí zajíce a donese ho do hospody.",d:"Chyť zajíce a dones ho do hospody.",r:200,k:"zajic"},{id:"liga",o:"Vyhraj zápas v Psí lize u psího hřiště.",d:"Vyhraj přetahovanou v Psí lize u psího hřiště.",r:200,k:"liga"},{id:"les",o:"Posbírej v lese u boudy 3 stříkačky. Pozor na Pepu s Rudou.",d:"Vyčmuchej v lese u boudy 3 stříkačky. Pozor na Pepu s Rudou.",r:250,k:"jehla",c:3},{id:"zapad",o:"Dojdi na vrchol k dřevěné bráně a cinkni.",d:"Doveď páníčka na vrchol k dřevěné bráně.",at:"brana",r:300,n:12},{id:"hospoda",o:"Vydělej 10 000 Kč a kup hospodu.",d:"Vydělej 10 000 Kč a kup hospodu.",r:0,k:"win"}],ne={owner:["No tak, dělej.","Fuj! To neber!","Čekej!","Ke mně!","Kdo je hodnej?","My jdeme jen na jedno.","On vám nic neudělá.","To jsem v životě neviděla.","Ještě jedno a jdem."],drag:["Zastav! Zastááv!","Pivo drž! Hlavně pivo!","Tohle není procházka!","Ty jeden parchante!"],dogH:["Haf.","Haf haf.","Vrrr.","Cejtím buřta.","Nepouštěj mě. Pusť mě.","Tady to někdo označkoval.","Já jsem hodnej kluk."],walk:["Dobrej den.","Ten je krásnej. A kolik mu je?","Kousne?","My máme taky takovýho doma.","To je v pořádku, ten pán?","Hezky se drží na čtyřech.","Nemáte sáček?","Dneska je teda draho."],hit:["Jauvajs!","Co to bylo?!","Moje záda!","To si vypijete!","Volám starostu!"],fet:["Nemáš pětikilo?","Ty vole, von je to pes?","Pocem, nic to není.","Jen malej píchaneček.","Pepo, drž ho!"],fetBeer:["Pivo? Ty seš zlatej.","Dneska nepícháme, máme pivo."],fetRun:["Kouše! Von kouše!","Zdrhej, Rudo!","Já nic, já jogurt!"],cop:["Stát! Městská policie!","A sáček, ten nemáme?","To bude stovka.","Já jsem keř. Pokračujte.","Zdravím z křoví."],tour:["Is this the Prague Castle?","Wow, so authentic!","Beer tour, yes?","We follow the beer!","Is this man a dog?","Excuse me, where is Karlův most?"],statue:["Tak to snad ne!","Já to říkal, měl jsem jít na medicínu!"],work:["Hloubíš dobře, Karle.","Já to jistím odsud.","Pauza.","Kdo má páčidlo?","Dneska už to nestihnem.","Hlavně se nepřetrhnout."],run:["Čau lidi, dneska dáváme pětku!","Sledujte ten zadek!","Uáá, honí mě pes!","Dejte tomu srdíčko!"],pizza:["Nemáte Kubelíkovu?","Už má jen dvacet minut zpoždění.","Moje pizza! Stůj!"],grill:["Pojďte, je toho dost!","Můj steak! Pocem sem!","Já tě ugriluju!"],holub:["Ále, holoubci moji.","Nech je bejt, ty nevychovanče!","Tenhle se jmenuje Václav."],joga:["Nádech… výdech… haf.","Pes hlavou dolů. Dýcháme.","Cítím tvojí auru. A taky zadek."],mops:["Mops! Má mě mops!","Pusť tu nohu!","On to nemyslí zle. On to myslí vážně."],book:["Kdo dá víc? Přetahovaná o buřta!","Sázky, dámy a páni, sázky!"],trip:["Proč máš na hlavě hospodu?","Zajíci… oni to ví.","Haf. Haf? Haf!","Slyšíš barvy?","Já jsem byl celou dobu vodítko."]},vx=[{id:"zajici",n:"ZAJÍCI SE MSTÍ",d:22},{id:"zrcadlo",n:"VŠECHNO JE NAOPAK",d:18},{id:"mesic",n:"PARUKÁŘKA NA MĚSÍCI",d:20},{id:"turbo",n:"TLAPKY NEJDOU ZASTAVIT",d:14},{id:"velky",n:"TY JSI TEĎ OBR",d:20}],Ea=[{id:"burt",n:"Buřtomet",p:400,a:12,ap:40,cd:.7,sp:24,t:"Sejme člověka. Sežene všechny psy v okolí.",w:"o"},{id:"knedlik",n:"Knedlíkovej kulomet",p:900,a:60,ap:60,cd:.085,sp:27,t:"Koho trefíš, ten tloustne. Pak se kutálí.",w:"o"},{id:"hovno",n:"Hovnomet",p:650,a:3,ap:0,cd:.9,sp:20,t:"Náboje si sbíráš do sáčku. Strážník to nesnáší.",w:"o"},{id:"wapka",n:"Pivní wapka",p:550,a:100,ap:45,cd:.045,sp:15,t:"Odplaví feťáky a opije svědky.",w:"o"},{id:"raketa",n:"Raketa na psa",p:700,a:3,ap:90,cd:3,sp:0,t:"Pes letí. Páníček vlaje na vodítku.",w:"d"}],Nr={};function _x(i){if(!Nr[i]){const g=document.createElement("canvas");g.width=256,g.height=160;const v=g.getContext("2d"),m=i.split("|"),d=v.createLinearGradient(0,0,0,160);d.addColorStop(0,"#c98d4a"),d.addColorStop(1,"#8a5524"),v.fillStyle=d,v.fillRect(0,0,256,160),v.strokeStyle="#3b210c",v.lineWidth=9,v.strokeRect(11,11,234,138),v.fillStyle="#2a1607",v.textAlign="center",v.textBaseline="middle";const _=Math.min(74,330/Math.max(...m.map(S=>S.length))*1.05);v.font=`900 ${_}px Hra, Arial Black, sans-serif`,m.forEach((S,A)=>v.fillText(S,128,84+(A-(m.length-1)/2)*_*.98,218));const M=new Od(g);M.colorSpace=Bi,M.generateMipmaps=!0,M.anisotropy=4,Nr[i]=M}const t=.23,e=.145,n=.018,s=[],a=[],o=[],r=[],l=(g,v,m,d,_)=>{for(const[M,S]of[[g,0],[v,1],[m,2],[g,0],[m,2],[d,3]])s.push(...M),a.push(..._?_[S]:[.5,.04]),o.push(1,1,1,1),r.push(.35,0,1,0)},c=(g,v,m)=>[g*t/2,-e/2-.03+v*e/2,m*n/2];l(c(-1,-1,1),c(1,-1,1),c(1,1,1),c(-1,1,1),[[0,0],[1,0],[1,1],[0,1]]),l(c(1,-1,-1),c(-1,-1,-1),c(-1,1,-1),c(1,1,-1),[[0,0],[1,0],[1,1],[0,1]]),l(c(1,-1,1),c(1,-1,-1),c(1,1,-1),c(1,1,1)),l(c(-1,-1,-1),c(-1,-1,1),c(-1,1,1),c(-1,1,-1)),l(c(-1,1,1),c(1,1,1),c(1,1,-1),c(-1,1,-1)),l(c(-1,-1,-1),c(1,-1,-1),c(1,-1,1),c(-1,-1,1));const h=new Ii;h.setAttribute("position",new Si(s,3)),h.setAttribute("uv",new Si(a,2)),h.setAttribute("aC",new Si(o,4)),h.setAttribute("aM",new Si(r,4));const f=new fe(h,ye({ns:"30.",uniforms:{uTx:{value:Nr[i]},uFill:{value:1.3}},vp:"out vec2 vT;",vw:"vT=uv;",fp:"uniform sampler2D uTx; in vec2 vT;",f:"c=texture(uTx,vT).rgb;"}));f.frustumCulled=!1,f.layers.enable(2);const u=new fe(be(g=>{const v=[];for(let m=0;m<=8;m++){const d=m/8*6.283;v.push([Math.cos(d)*.022,-.016+Math.sin(d)*.022,0])}g.tube(v,.006,q(14723637),[[0,1]],{n:4,m:[1.6,.1,0],ref:[0,0,1]})},4),ye({}));u.frustumCulled=!1;const p=new Ws;return p.add(f,u),p}function Mx(){const i=new fe(be(t=>{const e=q(14674672),n=q(15785082);t.loft([[0,.04],[.006,.038],[.01,.007],[.085,.006],[.092,.012]].map(([s,a])=>({p:[0,s,0],r:[a,a]})),{n:9,col:e,cap0:!0,m:[1.5,.05,0],wob:0}),t.loft([[.092,.01],[.108,.036],[.135,.047],[.152,.049]].map(([s,a])=>({p:[0,s,0],r:[a,a]})),{n:9,col:n,cap1:!0,m:[1,.25,0],wob:0}),t.loft([[.152,.0495],[.19,.047],[.222,.038],[.222,.035],[.19,.044],[.152,.046]].map(([s,a])=>({p:[0,s,0],r:[a,a]})),{n:9,col:e,m:[1.8,.08,0],wob:0})},5,.03),ye({ns:"60."}));return i.frustumCulled=!1,i.layers.enable(2),i}const Tt={ctx:null,on:!0,buf:null,idx:null,voice:null,cool:{}},fn=(i,t)=>i+Math.random()*(t-i),ms=Tt;async function Dl(){if(Tt.ctx){Tt.ctx.resume();return}const i=window.AudioContext||window.webkitAudioContext;if(!i)return;const t=Tt.ctx=new i;try{navigator.audioSession&&(navigator.audioSession.type="playback")}catch{}Tt.comp=t.createDynamicsCompressor(),Tt.comp.threshold.value=-14,Tt.comp.ratio.value=5,Tt.comp.connect(t.destination),Tt.main=t.createGain(),Tt.main.gain.value=Tt.on?.9:0,Tt.main.connect(Tt.comp);const e=t.sampleRate*1.5,n=Tt.noise=t.createBuffer(1,e,t.sampleRate),s=n.getChannelData(0);for(let c=0;c<e;c++)s[c]=Math.random()*2-1;const a=t.createBuffer(2,t.sampleRate*.9,t.sampleRate);for(let c=0;c<2;c++){const h=a.getChannelData(c);for(let f=0;f<h.length;f++)h[f]=(Math.random()*2-1)*(1-f/h.length)**3}Tt.rev=t.createConvolver(),Tt.rev.buffer=a;const o=t.createGain();o.gain.value=.22,Tt.rev.connect(o),o.connect(Tt.main),t.resume();const[r,l]=await Promise.all([fetch("snd/s.mp3").then(c=>c.arrayBuffer()),fetch("snd/s.json").then(c=>c.json())]);Tt.idx=l,Tt.buf=await new Promise((c,h)=>{const f=t.decodeAudioData(r,c,h);f&&f.catch&&f.catch(h)}).catch(()=>null),rc(),yx()}function hf(i){Tt.on=i,Tt.main&&Tt.main.gain.setTargetAtTime(i?.9:0,Tt.ctx.currentTime,.05),!i&&window.speechSynthesis&&speechSynthesis.cancel()}function uf(i,t,e){Tt.lx=i,Tt.lz=t,Tt.lyaw=e}function ff(i,t,e){const n=Tt.ctx,s=n.createGain();let a=i;if(t!==void 0&&Tt.lx!==void 0){const o=t-Tt.lx,r=e-Tt.lz,l=Math.hypot(o,r);if(a*=1/(1+Math.max(0,l-3)*.16),l>90&&(a=0),n.createStereoPanner){const c=n.createStereoPanner(),h=Math.atan2(o,r)-Tt.lyaw;c.pan.value=Math.max(-.8,Math.min(.8,-Math.sin(h)*Math.min(1,l/6))),s.connect(c),c.connect(Tt.main)}else s.connect(Tt.main)}else s.connect(Tt.main);return s.gain.value=a,s}function Jn(i,t={}){if(!Tt.buf||!Tt.on)return null;const e=Tt.idx[i];if(!e)return null;const[n,s]=e[t.i??Math.floor(Math.random()*e.length)],a=Tt.ctx,o=a.createBufferSource();o.buffer=Tt.buf,o.playbackRate.value=t.rate||1;const r=ff(t.vol??.8,t.x,t.z);return o.connect(r),t.rev&&r.connect(Tt.rev),t.loop?(o.loop=!0,o.loopStart=n,o.loopEnd=n+s,o.start(0,n)):o.start(a.currentTime+(t.at||0),n,t.dur||s),{s:o,g:r,stop:(l=.2)=>{r.gain.setTargetAtTime(0,a.currentTime,l/3),o.stop(a.currentTime+l+.1)}}}function oe(i,t,e,n,s,a="sine",o=1,r=.004){const l=Tt.ctx,c=l.createOscillator(),h=l.createGain();return c.type=a,c.frequency.setValueAtTime(Math.max(20,t),n),e!==t&&c.frequency.exponentialRampToValueAtTime(Math.max(20,e),n+s),h.gain.setValueAtTime(0,n),h.gain.linearRampToValueAtTime(o,n+r),h.gain.exponentialRampToValueAtTime(.001,n+s),c.connect(h),h.connect(i),c.start(n),c.stop(n+s+.02),c}function Be(i,t,e,n,s,a=1,o=1,r="bandpass",l=.005){const c=Tt.ctx,h=c.createBufferSource(),f=c.createBiquadFilter(),u=c.createGain();h.buffer=Tt.noise,h.loop=!0,f.type=r,f.Q.value=a,f.frequency.setValueAtTime(n,t),f.frequency.exponentialRampToValueAtTime(Math.max(30,s),t+e),u.gain.setValueAtTime(0,t),u.gain.linearRampToValueAtTime(o,t+l),u.gain.exponentialRampToValueAtTime(.001,t+e),h.connect(f),f.connect(u),u.connect(i),h.start(t,Math.random()),h.stop(t+e+.02)}const bx={cink(i,t){for(const[e,n,s]of[[2093,.5,1.1],[3310,.42,.8],[4870,.3,.5],[6640,.18,.35],[2790,.2,.9]])oe(i,e*fn(.99,1.01),e,t,s,"sine",n*.5,.001),oe(i,e*1.013,e*1.013,t+.012,s*.8,"sine",n*.32,.001);Be(i,t,.03,6e3,4e3,.8,.35),i.connect(Tt.rev)},bongo(i,t,e=1){oe(i,330*e,190*e,t,.11,"sine",.8,.002),Be(i,t,.025,1800,900,1,.22)},boing(i,t){const e=oe(i,180,420,t,.55,"triangle",.55),n=Tt.ctx,s=n.createOscillator(),a=n.createGain();s.frequency.setValueAtTime(22,t),s.frequency.linearRampToValueAtTime(9,t+.5),a.gain.value=90,s.connect(a),a.connect(e.frequency),s.start(t),s.stop(t+.6)},start(i,t){Be(i,t,.35,500,3800,.7,.5),oe(i,300,1500,t,.28,"sawtooth",.1)},svist(i,t){Be(i,t,.22,900,2600,1.2,.35)},drzka(i,t){oe(i,150,45,t,.22,"sine",1,.002),Be(i,t,.16,700,160,.6,.8,"lowpass"),Be(i,t+.12,.5,1300,380,1.1,.32),oe(i,900,240,t+.02,.26,"triangle",.16)},bum(i,t){oe(i,120,50,t,.18,"sine",.9,.002),Be(i,t,.07,900,300,.7,.5,"lowpass")},bowling(i,t){[0,.05,.09,.16,.2].forEach((e,n)=>{oe(i,900-n*90,500,t+e,.1,"square",.1,.001),Be(i,t+e,.05,2600,1300,2,.35)}),oe(i,100,45,t,.2,"sine",.8)},prd(i,t){const e=fn(.25,.7),n=Tt.ctx,s=n.createOscillator(),a=n.createGain(),o=n.createBiquadFilter();s.type="sawtooth";const r=fn(68,105);s.frequency.setValueAtTime(r,t);for(let l=0;l<14;l++)s.frequency.linearRampToValueAtTime(r*fn(.75,1.25),t+e*l/14);o.type="lowpass",o.frequency.value=fn(420,700),o.Q.value=4,a.gain.setValueAtTime(0,t),a.gain.linearRampToValueAtTime(.7,t+.02),a.gain.setValueAtTime(.6,t+e*.7),a.gain.exponentialRampToValueAtTime(.001,t+e),s.connect(o),o.connect(a),a.connect(i),s.start(t),s.stop(t+e+.02),Be(i,t,e,260,160,2,.3)},krk(i,t){const e=Tt.ctx,n=e.createOscillator(),s=e.createGain(),a=e.createBiquadFilter(),o=fn(.55,1);n.type="sawtooth",n.frequency.setValueAtTime(95,t);for(let r=0;r<24;r++)n.frequency.linearRampToValueAtTime(80+55*Math.sin(r/24*3.1)+fn(-20,20),t+o*r/24);a.type="bandpass",a.frequency.setValueAtTime(420,t),a.frequency.linearRampToValueAtTime(880,t+o*.4),a.frequency.linearRampToValueAtTime(380,t+o),a.Q.value=2.2,s.gain.setValueAtTime(0,t),s.gain.linearRampToValueAtTime(1.1,t+.04),s.gain.setValueAtTime(.9,t+o*.7),s.gain.exponentialRampToValueAtTime(.001,t+o),n.connect(a),a.connect(s),s.connect(i),n.start(t),n.stop(t+o+.02),i.connect(Tt.rev)},skyt(i,t){oe(i,420,980,t,.09,"triangle",.5),Be(i,t+.08,.05,1500,700,2,.3)},bobek(i,t){oe(i,340,120,t,.1,"sine",.7),Be(i,t+.09,.08,500,200,1,.5,"lowpass")},hrk(i,t){Be(i,t,.16,700,1500,3,.8),oe(i,260,180,t,.15,"sawtooth",.25),Be(i,t+.14,.2,1500,500,2,.4)},napni(i,t){oe(i,240,420,t,.12,"sawtooth",.08),Be(i,t,.1,1800,2600,4,.25)},retez(i,t){for(let e=0;e<6;e++){const n=t+e*fn(.02,.05);oe(i,fn(2400,4600),2200,n,.06,"square",.05,.001),Be(i,n,.03,5200,3200,3,.25)}},prask(i,t){Be(i,t,.08,3200,700,.7,.9),oe(i,700,150,t,.1,"triangle",.4)},mince(i,t){[0,.07].forEach((e,n)=>{oe(i,n?1976:1319,n?1976:1319,t+e,n?.42:.1,"square",.11,.002),oe(i,n?3951:2637,n?3951:2637,t+e,.2,"sine",.08,.002)})},bod(i,t){[523,659,784].forEach((e,n)=>oe(i,e,e,t+n*.06,.18,"triangle",.3))},ukol(i,t){[392,523,659,784,1047].forEach((e,n)=>{oe(i,e,e,t+n*.09,.3,"triangle",.3),oe(i,e*1.5,e*1.5,t+n*.09,.2,"sine",.1)})},spatne(i,t){[330,262,196].forEach((e,n)=>oe(i,e,e*.96,t+n*.14,.22,"sawtooth",.13))},klik(i,t){oe(i,900,600,t,.05,"triangle",.3,.001)},jehla(i,t){oe(i,1800,260,t,.5,"sine",.4),oe(i,90,60,t,.7,"sawtooth",.18),Be(i,t,.6,300,5e3,1,.25),i.connect(Tt.rev)},bt(i,t){[880,1174,1568].forEach((e,n)=>oe(i,e,e,t+n*.08,.1,"sine",.3))},btx(i,t){[1174,880,587].forEach((e,n)=>oe(i,e,e,t+n*.1,.12,"sine",.3))},kousnuti(i,t){Be(i,t,.05,2600,1200,1.4,.8),Be(i,t+.07,.06,1800,800,1.2,.5)},kvik(i,t){oe(i,1500,2600,t,.09,"triangle",.3),oe(i,2300,1500,t+.09,.12,"triangle",.25)},krokT(i,t){Be(i,t,.06,fn(900,1500),500,.8,.35,"bandpass")},smyk(i,t){Be(i,t,.3,1500,700,.9,.35)},plesk(i,t){Be(i,t,.08,1200,400,.8,.6),oe(i,200,90,t,.08,"sine",.5)}};function Te(i,t={}){if(!Tt.ctx||!Tt.on||Tt.ctx.state!=="running")return;const e=bx[i];if(!e)return;const n=ff(t.vol??.7,t.x,t.z);e(n,Tt.ctx.currentTime+(t.at||0)+.003,t.p),setTimeout(()=>n.disconnect(),2600)}function si(i,t){const e=performance.now()/1e3;return(Tt.cool[i]||0)>e?!1:(Tt.cool[i]=e+t,!0)}const pa={};function $s(i,t,e={}){if(!Tt.buf)return;let n=pa[i];if(!n){if(t<.01)return;if(n=pa[i]=Jn(e.s||i,{loop:!0,vol:0,rate:e.rate||1}),!n){delete pa[i];return}}n.g.gain.setTargetAtTime(t,Tt.ctx.currentTime,.25),e.rate&&n.s.playbackRate.setTargetAtTime(e.rate,Tt.ctx.currentTime,.1),t<.005&&!n.off?n.off=setTimeout(()=>{try{n.s.stop()}catch{}pa[i]===n&&delete pa[i]},1800):t>=.005&&n.off&&(clearTimeout(n.off),n.off=0)}let Wh=!1;function rc(i=Wh){Wh=i,$s("ptaci",i?0:.55),$s("cvrcci",i?.5:0),$s("vitr",.1)}let mo=null;function Il(i){if(!(!Tt.ctx||!Tt.on)){if(!mo){if(i<=0)return;const t=Tt.ctx,e=t.createBufferSource(),n=t.createBiquadFilter(),s=t.createGain();e.buffer=Tt.noise,e.loop=!0,n.type="bandpass",n.frequency.value=2300,n.Q.value=.9,s.gain.value=0,e.connect(n),n.connect(s),s.connect(Tt.main),e.start(),mo={s:e,f:n,g:s}}mo.g.gain.setTargetAtTime(i*.22,Tt.ctx.currentTime,.06),mo.f.frequency.setTargetAtTime(1900+Math.random()*900,Tt.ctx.currentTime,.05)}}const dn=i=>440*2**((i-69)/12);let Ei=null;function df(i){if(!Tt.ctx||!Tt.buf)return;if(!Ei){if(i<.02)return;const s=Tt.ctx,a=s.createGain(),o=s.createBiquadFilter();o.type="lowpass",o.frequency.value=2400,a.gain.value=0,o.connect(a),a.connect(Tt.main),Ei={g:a,f:o,t:s.currentTime+.1,i:0}}if(Ei.g.gain.setTargetAtTime(i*.3,Tt.ctx.currentTime,.4),i<.01){Ei.t=Math.max(Ei.t,Tt.ctx.currentTime);return}const t=.23,e=[[48,64,67,72],[48,64,67,72],[43,62,65,71],[43,62,65,71],[43,62,65,71],[43,62,65,71],[48,64,67,72],[48,64,67,72],[53,65,69,72],[53,65,69,72],[48,64,67,72],[48,64,67,72],[43,62,65,71],[43,62,65,71],[48,64,67,72],[48,64,67,72]],n=[76,0,79,76,72,0,76,0,74,0,77,74,71,0,67,0,74,0,77,79,77,0,74,0,76,79,84,79,76,0,72,0,81,0,84,81,77,0,81,0,79,0,76,72,76,0,79,0,77,76,74,71,67,69,71,74,72,0,76,72,72,0,0,0];for(;Ei.t<Tt.ctx.currentTime+.5;){const s=Ei.i,a=Math.floor(s/4)%16,o=s%4,r=e[a],l=Ei.t;if(o===0&&oe(Ei.f,dn(r[0]-12),dn(r[0]-12),l,.24,"triangle",.95,.01),o===2&&oe(Ei.f,dn(r[0]-5),dn(r[0]-5),l,.22,"triangle",.8,.01),o%2===1)for(const h of r.slice(1))oe(Ei.f,dn(h-12),dn(h-12),l,.12,"sawtooth",.13,.008);const c=n[s%64];c&&(oe(Ei.f,dn(c),dn(c),l,.24,"square",.13,.012),oe(Ei.f,dn(c)*1.006,dn(c)*1.006,l,.24,"sawtooth",.1,.012)),Ei.i++,Ei.t+=t}}function yx(){if(!window.speechSynthesis)return;const i=()=>{const t=speechSynthesis.getVoices().filter(e=>/^cs/i.test(e.lang));Tt.voice=t[0]||null,Tt.voices=t};i(),speechSynthesis.onvoiceschanged=i}function Nl(i,t={}){if(!Tt.on||!window.speechSynthesis||!Tt.voice||t.vol===0||speechSynthesis.speaking&&!t.force||t.x!==void 0&&Tt.lx!==void 0&&Math.hypot(t.x-Tt.lx,t.z-Tt.lz)>16)return;const e=new SpeechSynthesisUtterance(i.replace(/[^\p{L}\p{N}\s.,!?]/gu,""));e.voice=Tt.voice,e.lang="cs-CZ",e.pitch=t.pitch??1,e.rate=t.rate??1.1,e.volume=t.vol??.9,t.force&&speechSynthesis.cancel(),speechSynthesis.speak(e)}const pf=Object.freeze(Object.defineProperty({__proto__:null,ambience:rc,audio:ms,every:si,fx:Te,initAudio:Dl,layer:$s,listener:uf,music:df,sample:Jn,say:Nl,setSound:hf,stream:Il},Symbol.toStringTag,{value:"Module"})),mn=i=>i[Math.floor(Math.random()*i.length)],mi=Math.hypot;let Sx=0;const Qi=i=>({skin:15118476,hair:{t:"buzz",c:3811868},top:{t:"tee",c:16777215},bot:{t:"pants",c:3357256},shoes:2763310,...i}),tn={vendor:Qi({sex:"m",skin:14721152,belly:1.2,nose:1.4,beard:"must",hair:{t:"side",c:4863268},top:{t:"shirt",c:16052972},bot:{t:"pants",c:3881792},hat:{t:"cap",c:13711915,c2:16052972}}),punk:Qi({sex:"f",skin:15647910,iris:5147226,hair:{t:"pony",c:3127464,c2:2068358},top:{t:"tee",c:1842210},bot:{t:"pants",c:5910394},shoes:1842210,earring:1}),bookie:Qi({sex:"m",skin:14260856,belly:.8,nose:1.6,gap:1,beard:"stubble",hair:{t:"swept",c:1577743},glasses:"oval",top:{t:"blazer",c:8006608,shirt:15909404},bot:{t:"pants",c:8006608},shoes:16052972,bag:"fanny",bagc:15906588}),joga:[14693754,3123384,8015824].map((i,t)=>Qi({sex:"f",skin:[15647910,13800556,15250834][t],iris:5143882,hair:{t:["pony","bun","pony"][t],c:[9067050,1577743,12753493][t],c2:14728570},top:{t:"tee",c:i},bot:{t:"pants",c:wx(i)},shoes:15789802})),statue:Qi({sex:"m",skin:14852636,iris:14852636,hair:{t:"swept",c:14259994},beard:"full",beardc:14259994,top:{t:"coat",c:14458142,shirt:15248940},bot:{t:"pants",c:13931802},shoes:13602840,sole:13602840,hat:{t:"hat",c:14852636,c2:13602840}}),work:[0,1,2,3,4].map(i=>Qi({sex:"m",skin:[14257520,14722430,13208934,14853764,14260856][i],belly:[1.6,.2,1.1,.6,1.9][i],wide:[1.15,.85,1.1,.95,1.25][i],nose:1.3,beard:["must","stubble","full",null,"goat"][i],hair:{t:"buzz",c:4863268},top:{t:"vest",c:15759902,shirt:4869976},bot:{t:"pants",c:3099256},shoes:6965802,hat:{t:"cap",c:i?16044572:16052972,c2:i?16044572:16052972}})),runner:Qi({sex:"m",skin:14722430,wide:.9,jaw:1.08,hair:{t:"swept",c:14267482},top:{t:"tee",c:3530912},bot:{t:"shorts",c:1579036},shoes:16726650,headphones:16053492,glasses:"oval"}),kuryr:Qi({sex:"m",skin:13800556,wide:.85,hair:{t:"short",c:1577743},beard:"goat",top:{t:"jacket",c:16734750,shirt:16052972},bot:{t:"pants",c:1842210},shoes:16052972,hat:{t:"cap",c:16734750,c2:1842210}}),grill:Qi({sex:"m",skin:14451816,belly:1.7,wide:1.2,nose:1.3,hair:{t:"side",c:9067050},beard:"full",top:{t:"tee",c:13185068},bot:{t:"shorts",c:7043658},shoes:5916210,socks:15789802}),holub:Qi({sex:"f",skin:15119252,wide:1.2,belly:.6,nose:1.6,hair:{t:"perm",c:12171701,c2:15263972},glasses:"round",top:{t:"coat",c:5925770,shirt:14272930},bot:{t:"skirt",c:3816004},socks:14203034}),tour:[0,1,2,3,4].map(i=>Qi({sex:i%2?"f":"m",skin:[15906976,15647910,15247504,10118210,15777960][i],belly:[1.3,0,.8,.2,.5][i],hair:{t:["side","bun","short","curly","short"][i],c:[14267482,12753493,9067050,1577743,12171701][i]},top:{t:["polo","tee","shirt","tee","polo"][i],c:[5944544,15917146,14702383,16052972,8374618][i]},bot:{t:"shorts",c:13350794},shoes:8018490,socks:15789802,hat:{t:["hat","cap","cap","hat","cap"][i],c:[15127458,16052972,13185068,15127458,3108767][i],c2:13185068},bag:i%2?"fanny":"back",bagc:[8006608,2068358,14702383,4090698,15906588][i]}))};function wx(i){return(i>>16&255)*.55<<16|(i>>8&255)*.55<<8|(i&255)*.55}let qh,Xh;const lc=()=>lc.m||=ye({ns:"8."}),Tx=()=>{qh||=be(t=>{for(let e=0;e<11;e++){const n=e*2.4,s=e?.3:0,a=.55+e%4*.3;t.ico([Math.sin(n)*s,a,Math.cos(n)*s],[.36,.34,.36],o=>Ht(q(5214014),.75+.4*o[1]),[[0,1]],{d:1,wob:.2,s:e})}},7);const i=new fe(qh,lc());return i.layers.enable(2),i.frustumCulled=!1,i},Ex=()=>{Xh||=be(t=>{t.box([0,.1,0],[.13,.035,.78],q(2763310)),t.tube([[0,.1,.36],[0,.55,.33],[0,1.02,.27]],.022,q(10133670),[[0,1]],{n:6}),t.tube([[-.24,1.02,.25],[.24,1.02,.25]],.018,q(2763310),[[0,1]],{n:5});for(const e of[.4,-.38])t.tube([[-.022,.09,e],[.022,.09,e]],.09,q(1579036),[[0,1]],{n:9,ref:[0,0,1]})},8);const i=new fe(Xh,lc());return i.layers.enable(2),i.frustumCulled=!1,i};class Ul{constructor(t,e,n,s,a,o={}){this.g=t,this.i=Sx++,this.type=e,this.def=n,this.quad=!!(o.quad||n.breed),this.pos=pt(s,t.W.height(s,a),a),this.home=this.pos.clone(),this.yaw=o.yaw??Math.random()*6.28,this.v=0,this.st=o.st||"idle",this.t=Math.random()*5,this.o=o,this.fat=0,this.mode="stand",this.cool=2+Math.random()*8,this.a=null,this.r=this.quad?.28:.27,this.vx=this.vz=0,this.drunk=0,this.down=0}make(){const t=this.a=this.quad?new oc(this.def):new ac(this.def);t.pos.copy(this.pos),t.yaw=t.lastYaw=this.yaw,this.g.scene.add(t.mesh),this.type==="cop"&&(this.bush=Tx(),this.g.scene.add(this.bush)),this.type==="kuryr"&&(this.sc=Ex(),this.g.scene.add(this.sc),this.box=jn("krabicka",this.g.scene)),this.o.beer&&(this.mug=sf(),this.g.scene.add(this.mug),t.beer=!0),this.def.plate&&(this.pl=_x(this.def.plate),this.g.scene.add(this.pl)),this.def.glass&&(this.gl=Mx(),this.gl.scale.setScalar(1.25),this.g.scene.add(this.gl)),this.type==="fet"&&(this.jeh=jn("jehla",this.g.scene),this.jeh.scale.setScalar(1.7))}kill(){this.a&&(this.a.dispose(),[this.bush,this.sc,this.box,this.mug,this.jeh,this.pl,this.gl].forEach(t=>t&&t.removeFromParent()),this.a=null)}say(t,e={}){const n=Array.isArray(t)?mn(t):t;this.g.bubble(this,n,{pitch:this.def.sex==="f"?1.35:.8,...e}),this.a&&(this.a.face.talk=1.2)}face(t,e,n,s=8){this.yaw=Ve(this.yaw,Math.atan2(t-this.pos.x,e-this.pos.z),s,n)}go(t,e,n,s,a=.4){const o=t-this.pos.x,r=e-this.pos.z,l=mi(o,r);return l<a?(this.v=zt(this.v,0,10,s),!0):(this.yaw=Ve(this.yaw,Math.atan2(o,r),n>4?5:7,s),this.v=zt(this.v,n*Pt(l/1.2,.35,1),5,s),!1)}walk(t,e){const n=this.g.W.nodes;if(this.pth){const a=n[this.pth[0]];this.go(a.x,a.z,t,e,1.2)&&(this.n=this.pth.shift(),this.pth.length||(this.pth=null,this.pn=-1)),this.v<t*.7&&(this.v=zt(this.v,t,4,e));return}this.n===void 0&&(this.n=this.g.W.nearest(this.pos.x,this.pos.z),this.pn=-1);const s=n[this.n];if(this.go(s.x+(this.off||=(Math.random()-.5)*1.2),s.z+this.off,t,e,1.1)){const a=s.e.filter(r=>r[0]!==this.pn),o=(a.length?mn(a):s.e[0])[0];this.pn=this.n,this.n=o}this.v<t*.7&&(this.v=zt(this.v,t,4,e))}fall(t=2.2,e=0,n=0){this.down>0||(this.down=t,this.vx=e,this.vz=n,this.a&&(this.quad?(this.a.tumD=Math.min(t,1.3),this.a.tumble=this.a.tumD):(this.a.fallT=t,this.a.fallBack=e*Math.sin(this.yaw)+n*Math.cos(this.yaw)<0,this.a.setMode("stand"),this.a.setMode("fall"))),Te("bum",{x:this.pos.x,z:this.pos.z,vol:.6}),this.quad||this.say(ne.hit),this.g.parts.dust(this.pos.x,this.pos.z,6))}feed(t){this.fat=Math.min(1.7,this.fat+t),this.fat>1.35&&!this.quad&&this.ballT===void 0&&(this.ballT=6,this.say(["Nemůžu dejchat! Valím se!","Kutálím se!"],{force:1}),Te("boing",{x:this.pos.x,z:this.pos.z}))}update(t){const e=this.g;if(this.t+=t,this.cool-=t,this.down=Math.max(0,this.down-t),this.fat=Math.max(0,this.fat-t*.018),this.ballT!==void 0){const n=e.W,s=1.2,a=n.height(this.pos.x-s,this.pos.z)-n.height(this.pos.x+s,this.pos.z),o=n.height(this.pos.x,this.pos.z-s)-n.height(this.pos.x,this.pos.z+s);this.vx+=a*9*t+Math.sin(this.yaw)*t,this.vz+=o*9*t+Math.cos(this.yaw)*t;const r=mi(this.vx,this.vz);r>9&&(this.vx*=9/r,this.vz*=9/r),this.pos.x+=this.vx*t,this.pos.z+=this.vz*t,r>.4&&(this.yaw=Math.atan2(this.vx,this.vz)),this.ball=(this.ball||0)+r*t/.45,e.bowl(this,r),this.ballT-=t,this.ballT<0&&(this.ballT=void 0,this.ball=0,this.fat=.7,this.fall(1.4))}else if(this.carried){const n=this.carried,s=n.a.mouth(pt());this.pos.set(s.x,s.y-.12,s.z),this.yaw=n.yaw+1.57,this.v=0;return}else this.down>0?(this.pos.x+=this.vx*t,this.pos.z+=this.vz*t,this.vx*=Math.exp(-3*t),this.vz*=Math.exp(-3*t),this.v=0):(Lo[this.type]?.(this,t,e),this.pos.x+=Math.sin(this.yaw)*this.v*t,this.pos.z+=Math.cos(this.yaw)*this.v*t);this.type!=="sit"&&this.type!=="vendor"&&e.W.collide(this.pos,this.r)>.4&&this.v>5.5&&this.type==="kuryr"&&(this.fall(3,0,0),e.crash(this)),this.pos.y=e.W.height(this.pos.x,this.pos.z)}render(t,e){const n=this.a,s=this.g;if(n.pos.copy(this.pos),n.yaw=this.yaw,n.v=this.v,n.fat=this.fat,this.quad||(n.ball=this.ball||0,this.ballT!==void 0&&n.mode!=="fall"?(n.fallT=99,n.setMode("fall")):this.ballT===void 0&&n.mode==="fall"&&n.fallT===99&&n.setMode("stand"),n.drunk=this.drunk,n.sit=this.type==="sit"?1:0,this.type==="sit"&&(n.pos.y-=.02)),n.face.look=e?s.lookFor(this):null,this.quad&&(n.scared=this.scared||0,n.wag=this.wag??.5,this.type!=="joga"&&(n.face.tongue=zt(n.face.tongue,Pt(this.v/6)*.8,3,t)),n.slope=s.W.slope(this.pos.x,this.pos.z,this.yaw)*.8),n.update(t),this.mug){const a=n.hand("L",pt());this.mug.position.copy(a).y-=.055,this.mug.rotation.y=this.yaw-1.2}if(this.bush){const a=this.st==="hide"?1:.55;this.bushK=zt(this.bushK??1,a,6,t),this.bush.position.set(this.pos.x,this.pos.y-(1-this.bushK)*.1+(this.st==="hide"?0:.34+Math.abs(Math.sin(this.t*9))*.04*Math.min(1,this.v)),this.pos.z),this.bush.scale.set(1,this.bushK*.92,1),this.bush.rotation.y=this.yaw}if(this.sc){const a=this.down<=0&&this.st!=="foot";a?(this.sc.position.copy(this.pos),this.sc.rotation.set(0,this.yaw,0)):this.sc.rotation.z=1.4,this.box.visible=!this.robbed,this.box.position.copy(this.pos).add(pt(0,a?1.12:.1,0)),this.box.rotation.y=this.yaw,n.pos.y+=a?.11:0}if(this.def.open&&(n.face.open=this.def.open),this.def.grin&&!(n.face.talk>0)&&!this.a.actn&&(n.face.jaw=Math.max(n.face.jaw,this.def.grin)),this.pl){const a=n.neck(pt()),o=Math.sin(this.yaw),r=Math.cos(this.yaw),l=.17+(this.def.neck||1)*.035+(this.def.chin2||0)*.05,c=Math.sin(this.t*2.3)*.1+Math.min(.5,this.v*.09)*Math.sin(this.t*11);this.pl.position.set(a.x+o*l,a.y-.135-(this.def.chin2||0)*.035,a.z+r*l),this.pl.scale.setScalar(1.22),this.pl.rotation.set(-.1+this.v*.03,this.yaw,c,"YXZ"),this.pl.visible=n.mesh.visible}if(this.gl){const a=n.rig.wp[n.ix.Spine1]||n.pos;this.gl.position.set(a.x,a.y+.145+(this.fat||0)*.05,a.z),this.gl.rotation.z=Math.sin(this.t*3.1)*.05,this.gl.visible=n.mesh.visible&&this.down<=0}if(this.jeh){const a=n.hand("R",pt());this.jeh.position.copy(a),this.jeh.rotation.set(1.3,this.yaw,0,"YXZ"),this.jeh.visible=this.st!=="beer"}}}const ii=(i,t,e,n=1,s=1)=>{let a=null,o=e;for(const r of t.ents){if(r.kind==="dog"?!n:!s)continue;const l=mi(r.pos.x-i.pos.x,r.pos.z-i.pos.z);l<o&&(o=l,a=r)}return a&&{e:a,d:o}},Lo={boss(i,t,e){e.bossStep(i,t)},walker(i,t,e){const n=ii(i,e,3.2);n&&i.cool<0&&(i.cool=16+Math.random()*14,i.say(ne.walk),i.stop=1.8),i.stop>0?(i.stop-=t,i.v=zt(i.v,0,8,t),n&&i.face(n.e.pos.x,n.e.pos.z,t)):i.walk(i.o.sp||1.15,t)},sit(i,t,e){if(i.v=0,i.yaw=i.o.yaw,i.cool<0&&i.a){i.cool=7+Math.random()*12;const n=mn(["drink","sitg","laugh"]);i.a.play(n==="laugh"?"sitg":n),n==="laugh"&&Jn(i.def.sex==="f"?"smichZ":"smichM",{x:i.pos.x,z:i.pos.z,vol:.35})}},vendor(i,t,e){i.v=0;const n=ii(i,e,7);n?i.face(n.e.pos.x,n.e.pos.z,t,4):i.yaw=Ve(i.yaw,i.o.yaw,3,t)},bookie(i,t,e){Lo.vendor(i,t,e),i.cool<0&&ii(i,e,14)&&(i.cool=14,i.say(ne.book))},dog(i,t,e){if(i.latch)return Lo.latch(i,t,e);if(i.rush){const a=i.rush;if(i.rT=(i.rT||0)+t,!a.a||i.rT>8)i.rush=null,i.rT=0;else{i.go(a.pos.x,a.pos.z,6.2,t,.8)&&(i.rush=null,i.rT=0,i.latch=a,i.lt=8+Math.random()*4,Te("kvik",{x:i.pos.x,z:i.pos.z}),e.bubble(a,mn(ne.mops)),e.note(a.team,"Mops Přísavka se chytil nohy"));return}}const n=e.foodNear(i.pos,26);if(n){i.go(n.pos.x,n.pos.z,7.5,t,.5)&&(i.eat=(i.eat||0)+t,i.a&&i.a.actn!=="eat"&&i.a.do("eat",1.2),i.eat>1.1&&(i.eat=0,e.eatFood(n,i),i.fat=Math.min(1.3,i.fat+.18)));return}if(i.call=Math.max(0,(i.call||0)-t),i.call>0&&i.ce){i.go(i.ce.pos.x,i.ce.pos.z,6.5,t,1.8);return}if(i.pack){const a=i.pack;i.packT-=t,i.packT<0&&(i.pack=null);const o=i.i*2.4;i.go(a.pos.x+Math.sin(o)*1.5,a.pos.z+Math.cos(o)*1.5,Math.max(3,Math.min(9,mi(a.pos.x-i.pos.x,a.pos.z-i.pos.z)*1.6)),t,.7)&&i.cool<0&&(i.cool=4+Math.random()*6,i.a&&i.a.do(mn(["sniff","bark","shake","sit"]),1.4),Math.random()<.4&&e.barkAt(i));return}if(i.wt===void 0||i.wt<0){i.wt=2+Math.random()*5;const a=i.o.R||16;i.tx=i.home.x+(Math.random()-.5)*a*2,i.tz=i.home.z+(Math.random()-.5)*a*2,i.ts=mn([1.2,2.4,6]),Math.random()<.35&&i.a&&(i.a.do(mn(["pee","sniff","bark","sit","dig"]),1.8),i.a.actn==="bark"&&e.barkAt(i),i.wt=2,i.ts=0)}i.wt-=t,i.ts?i.go(i.tx,i.tz,i.ts,t):i.v=zt(i.v,0,9,t);const s=ii(i,e,5,1,0);if(s&&s.d<2.2&&!i.met&&(i.met=1,i.wag=1,e.sniffed(i,s.e)),i.o.mops&&i.cool<0){const a=e.legNear(i,7);a&&(i.latch=a,i.lt=7+Math.random()*5,i.cool=14,Te("kvik",{x:i.pos.x,z:i.pos.z}),a.say?a.say(a.type==="joga"?["Nádech… mám mopse… výdech.","Přijímám toho mopse."]:ne.mops,{force:1}):e.bubble(a,mn(ne.mops)))}},latch(i,t,e){const n=i.latch;i.lt-=t;const s=Math.sin(n.yaw),a=Math.cos(n.yaw),o=n.type==="joga"?-.62:.05;i.pos.x=n.pos.x+a*.17+s*o,i.pos.z=n.pos.z-s*.17+a*o,i.yaw=n.yaw+(n.type==="joga"?0:-1.3),i.v=0,i.a&&(i.a.actn!=="beg"&&i.a.do("beg",30),i.a.face.tongue=.8,i.a.face.jaw=.5,i.a.wag=1),n.slow=.5,si("mops"+i.i,1.1)&&e.parts.add(i.pos.x,i.pos.y+.7,i.pos.z,0,.8,0,{c:[1,.15,.3],s:.05,g:-.4,d:1.1}),(i.lt<0||n.shake>3)&&(n.shake=0,n.slow=1,i.latch=null,i.a&&(i.a.actn=null),i.pos.x-=s*.8,i.pos.z-=a*.8,i.fall(1.2,-s*3,-a*3),i.cool=12)},hare(i,t,e){const n=ii(i,e,i.hunt?40:13),s=e.haresHunt;if(s&&mi(s.pos.x-i.pos.x,s.pos.z-i.pos.z)<45){i.big=1,i.go(s.pos.x,s.pos.z,6.2,t,.9)&&si("hb"+i.i,1.2)&&e.hareBite(i,s);return}if(!(n&&n.e.kind==="owner"&&n.d>7)){if(n){i.hunt=1,i.fl=1.6;const a=Math.atan2(i.pos.x-n.e.pos.x,i.pos.z-n.e.pos.z);i.zz=(i.zz||0)-t,i.zz<0&&(i.zz=.35+Math.random()*.6,i.za=(Math.random()-.5)*2.3),i.yaw=Ve(i.yaw,a+i.za*Pt(n.d/5,.35,1),9,t),i.v=zt(i.v,n.d<6?8:6.2,6,t),i.a&&(i.a.face.bulge=1),e.W.dist(i.pos.x,i.pos.z)<2.5&&(i.yaw=Ve(i.yaw,Math.atan2(i.home.x-i.pos.x,i.home.z-i.pos.z),12,t));return}}if(i.fl>0){i.fl-=t;return}i.hunt=0,i.a&&(i.a.face.bulge=0),i.wt=(i.wt||0)-t,i.wt<0&&(i.wt=1+Math.random()*3,i.ts=Math.random()<.5?1.6:0,i.ya=Math.random()*6.28,mi(i.pos.x-i.home.x,i.pos.z-i.home.z)>18&&(i.ya=Math.atan2(i.home.x-i.pos.x,i.home.z-i.pos.z))),i.yaw=Ve(i.yaw,i.ya||0,3,t),i.v=zt(i.v,i.ts||0,8,t)},joga(i,t,e){if(i.pack)return i.a&&i.a.actn==="yoga"&&(i.a.actn=null),Lo.dog(i,t,e);i.v=0,i.yaw=Ve(i.yaw,i.o.yaw,3,t),i.slow===.5?(i.v=.7,i.slow=1):mi(i.pos.x-i.home.x,i.pos.z-i.home.z)>1&&i.cool>0&&i.go(i.home.x,i.home.z,1,t),i.a&&i.a.actn!=="yoga"&&i.v<.8&&i.a.do("yoga",9999),i.cool<0&&ii(i,e,12)&&(i.cool=11+Math.random()*10,i.say(ne.joga))},statue(i,t,e){if(i.st==="run"){i.walk(5.6,t),i.rt=(i.rt||14)-t,i.rt<0&&(i.rt=14,i.st="back"),i.a&&(i.a.face.jaw=.7,i.a.face.bulge=1);return}if(i.st==="back"){i.go(i.home.x,i.home.z,1.6,t)&&(i.st="idle"),i.a&&(i.a.face.jaw=0,i.a.face.bulge=0);return}i.v=0,i.yaw=i.o.yaw,i.a&&(i.a.t=1,i.a.face.bl=9,i.a.act||i.a.play("wave",{from:1.4,loop:0,sp:0}))},work(i,t,e){i.v=0,i.face(i.o.hx,i.o.hz,t,3),i.o.k===0&&i.a&&(i.a.crouch=.55+Math.sin(i.t*1.6)*.35,si("kopa",2.2)&&ii(i,e,18)&&e.parts.dust(i.o.hx,i.o.hz,4,[.42,.28,.16])),i.cool<0&&ii(i,e,13)&&(i.cool=9+Math.random()*14,i.say(ne.work),i.a&&i.o.k&&i.a.play(mn(["laugh","drink","angry"])))},runner(i,t,e){const n=ii(i,e,9,1,0);i.walk(n?6.4:3.6,t),i.a&&(i.a.wave=1,i.a.face.jaw=n?.8:.15,i.a.face.bulge=n?1:0),i.cool<0&&ii(i,e,14)&&(i.cool=10+Math.random()*8,i.say(n?ne.run[2]:ne.run))},kuryr(i,t,e){if(i.st==="foot"){const s=i.thief;s&&i.ft>0?(i.ft-=t,i.go(s.pos.x,s.pos.z,5.2,t,1),i.cool<0&&(i.cool=4,i.say(ne.pizza[2]))):(i.st="idle",i.robbed=!1);return}i.walk(6.6,t),i.yaw+=Math.sin(i.t*1.3)*.012;const n=ii(i,e,1);n&&(e.scooterHit(i,n.e),i.fall(3,Math.sin(i.yaw)*5,Math.cos(i.yaw)*5),e.crash(i)),i.cool<0&&ii(i,e,16)&&(i.cool=12,i.say(ne.pizza.slice(0,2)))},grill(i,t,e){if(i.st==="chase"){const n=i.thief;if(i.ct-=t,!n||i.ct<0){i.st="back";return}i.go(n.pos.x,n.pos.z,5.4,t,.8),i.a&&(i.a.face.brow=1),i.cool<0&&(i.cool=3.5,i.say(ne.grill.slice(1))),mi(n.pos.x-i.pos.x,n.pos.z-i.pos.z)<1.1&&si("kleste",2.5)&&e.tongs(i,n);return}if(i.st==="back"){i.go(i.home.x,i.home.z,1.5,t)&&(i.st="idle");return}i.v=0,i.face(i.o.hx,i.o.hz,t,4),i.a&&(i.a.face.brow=0),si("kour"+i.i,.35)&&e.parts.add(i.o.hx,i.pos.y+1.05,i.o.hz,.1,.7,0,{c:[.75,.74,.72],s:.07,grow:.25,g:-.3,d:1.8}),i.cool<0&&ii(i,e,12)&&(i.cool=13,i.say(ne.grill[0]))},holub(i,t,e){i.v=0,i.yaw=Ve(i.yaw,i.o.yaw,3,t),i.cool<0&&ii(i,e,11)&&(i.cool=12,i.say(ne.holub))},tour(i,t,e){const n=i.lead;if(n){if(i.lt-=t,i.lt<0){i.lead=null;return}const s=i.o.k?e.npcs[i.o.first+i.o.k-1]:n,a=mi(s.pos.x-i.pos.x,s.pos.z-i.pos.z);a>1.15?i.go(s.pos.x,s.pos.z,Pt(a*1.5,1,5.5),t,1):i.v=zt(i.v,0,9,t),i.cool<0&&(i.cool=8+Math.random()*12,i.say(ne.tour,{lang:"en"}),i.a&&i.a.play("cheer"));return}if(mi(i.pos.x-i.home.x,i.pos.z-i.home.z)>2){i.go(i.home.x,i.home.z,1.4,t);return}i.v=zt(i.v,0,8,t),i.yaw=Ve(i.yaw,i.o.yaw+Math.sin(i.t*.3+i.o.k)*1.2,2,t),i.cool<0&&ii(i,e,14)&&(i.cool=9+Math.random()*14,i.say(ne.tour,{lang:"en"}),i.a&&i.a.play(mn(["wave","phone","clap"])))},cop(i,t,e){const n=e.wanted;if(i.st==="hide"){if(i.v=0,ii(i,e,16)&&i.cool<0&&Math.random()<t*.3&&(i.cool=18,i.say(ne.cop.slice(3))),n)i.st="chase",i.tg=n.e,i.ct=16,Te("boing",{x:i.pos.x,z:i.pos.z}),i.say(ne.cop[0],{force:1}),Jn("sirena",{x:i.pos.x,z:i.pos.z,vol:.4});else if(i.t>40&&!ii(i,e,30)){i.t=0;const a=e.hideSpot(i);a&&(i.pos.x=a.x,i.pos.z=a.z)}return}if(i.st==="chase"){i.ct-=t;const s=i.tg;if(i.ct<0||!s){i.st="walk",i.t=0,e.wanted=null;return}i.go(s.pos.x,s.pos.z,i.slow===.5?2:5,t,1.2)&&(e.fine(i,s),i.st="walk",i.t=0),i.slow=1;return}if(i.walk(1.5,t),n){i.st="hide";return}i.t>14&&!ii(i,e,9)&&(i.st="hide",i.t=0)},fet(i,t,e){let n=ii(i,e,i.st==="go"?19:11);if(!n&&i.hT>0&&i.tgt&&i.tgt.a&&(i.hT-=t,n={e:i.tgt,d:mi(i.tgt.pos.x-i.pos.x,i.tgt.pos.z-i.pos.z)},n.d>60?(i.hT=0,n=null):i.home.set(i.pos.x,0,i.pos.z)),i.drunk=.7,i.a&&(i.a.face.open=.62,i.a.face.dizzy=.18),i.st==="beer"){i.bt-=t,i.v=zt(i.v,0,8,t),i.a&&!i.a.act&&i.a.play("drink"),i.bt<0&&(i.st="idle");return}if(i.st==="flee"){i.ft-=t,i.yaw=Ve(i.yaw,Math.atan2(i.pos.x-i.fx,i.pos.z-i.fz),8,t),i.v=zt(i.v,5.2,5,t),i.ft<0&&(i.st="idle");return}if(n&&mi(i.pos.x-i.home.x,i.pos.z-i.home.z)<48&&!n.e.trip){i.st!=="go"&&(i.st="go",i.say(ne.fet),Jn("kasel",{x:i.pos.x,z:i.pos.z,vol:.4})),i.cool<0&&(i.cool=6+Math.random()*5,i.say(ne.fet));const s=Math.sin(i.t*1.7)*.8;(i.go(n.e.pos.x+s,n.e.pos.z-s,3.1+Math.sin(i.t*.9)*1.3,t,.9)||n.d<1.1)&&e.prick(i,n.e);return}i.st="idle",mi(i.pos.x-i.home.x,i.pos.z-i.home.z)>7?i.go(i.home.x,i.home.z,1.2,t):(i.v=zt(i.v,0,6,t),i.cool<0&&i.a&&(i.cool=9,i.a.play("drunkg")))}};class Ax{constructor(t,e,n,s=16){this.g=t,this.c=pt(e,0,n),this.n=s,this.b=Array.from({length:s},(r,l)=>({p:pt(e+(Math.random()-.5)*5,0,n+(Math.random()-.5)*5),y:Math.random()*6,h:0,t:Math.random()*3,i:l}));const a=be(r=>{const l=q(8226196),c=q(4937059);r.ico([0,.1,0],[.055,.055,.095],l),r.ico([0,.175,.07],[.032,.036,.034],c),r.tri([-.01,.172,.1],[.01,.172,.1],[0,.165,.13],q(14722362)),r.tri([-.035,.1,-.08],[.035,.1,-.08],[0,.085,-.18],c);for(const h of[1,-1])r.ico([h*.024,.186,.088],.012,[.95,.95,.95]),r.ico([h*.03,.186,.096],.006,[.02,.02,.02]),r.tri([h*.035,.13,.05],[h*.035,.13,-.06],[h*.22,.13,-.03],l,void 0,[0,0,1]),r.box([h*.018,.03,0],[.006,.06,.006],q(14245962))},6),o=ye({ns:"30.",vp:"in float iFly;",v:"if(aM.z>.5&&abs(position.x)>.1){ transformed.y+=sin(uTime*26.+instanceMatrix[3].x*9.)*.13*iFly; transformed.x*=mix(.32,1.,iFly); }"});this.fly=new Ms(new Float32Array(s),1),a.setAttribute("iFly",this.fly),this.m=new es(a,o,s),this.m.frustumCulled=!1,this.m.layers.enable(2),t.scene.add(this.m),this.st="peck",this.t=0}scare(t){this.st==="peck"&&(this.st="up",this.t=0,this.e=t,Jn("tlesk",{x:this.c.x,z:this.c.z,vol:.5,rate:1.7,dur:1.4}),this.g.pigeonsUp(t))}update(t){this.t+=t;const e=this.g,n=new Kt,s=new Ce,a=new Mn;if(this.st==="peck"){for(const r of e.ents)if(mi(r.pos.x-this.c.x,r.pos.z-this.c.z)<(r.kind==="dog"?5.5:2.6)&&(r.v||0)>1.2){this.scare(r);break}}this.st==="up"&&this.t>3.5&&(this.st="bomb",this.t=0,this.nb=0),this.st==="bomb"&&this.t>9&&(this.st="land",this.t=0),this.st==="land"&&this.t>5&&(this.st="peck");const o=this.e;if(this.lead||=pt(),this.st==="bomb"&&o){const r=this.t*.75,l=15*Math.cos(r*2);if(this.lead.set(o.pos.x+Math.sin(r)*l,o.pos.y+6.5,o.pos.z+Math.cos(r)*l),this.ly=Math.atan2(this.lead.x-(this.px??0),this.lead.z-(this.pz??0)),this.px=this.lead.x,this.pz=this.lead.z,Math.abs(l)<3&&si("bomba",.16)){const c=this.b[Math.floor(Math.random()*this.n)].p;e.bomb(c.x,c.y,c.z)}}this.b.forEach((r,l)=>{let c=1;if(this.st==="peck")c=0,r.t-=t,r.t<0&&(r.t=.4+Math.random()*2,r.y+=(Math.random()-.5)*2,r.w=Math.random()<.4?.5:0,mi(r.p.x-this.c.x,r.p.z-this.c.z)>4&&(r.y=Math.atan2(this.c.x-r.p.x,this.c.z-r.p.z))),r.p.x+=Math.sin(r.y)*(r.w||0)*t,r.p.z+=Math.cos(r.y)*(r.w||0)*t,r.p.y=zt(r.p.y,e.W.height(r.p.x,r.p.z),10,t);else{const f=Math.ceil(l/2),u=l%2?1:-1;if(this.st==="up")ma.set(this.c.x+Math.sin(this.t+l)*9,this.c.y+7+l%4,this.c.z+Math.cos(this.t+l)*9);else if(this.st==="bomb")ma.set(this.lead.x-Math.sin(this.ly)*f*.8+Math.cos(this.ly)*u*f*.7,this.lead.y+Math.sin(this.t*3+l)*.15,this.lead.z-Math.cos(this.ly)*f*.8-Math.sin(this.ly)*u*f*.7);else{const v=l*2.4;ma.set(this.c.x+Math.sin(v)*(1+l*.16),e.W.height(this.c.x,this.c.z),this.c.z+Math.cos(v)*(1+l*.16))}const p=r.p.x,g=r.p.z;r.p.lerp(ma,1-Math.exp(-t*2.6)),mi(r.p.x-p,r.p.z-g)>.01&&(r.y=Ve(r.y,Math.atan2(r.p.x-p,r.p.z-g),8,t))}this.fly.setX(l,c);const h=this.st==="peck"&&!r.w&&Math.sin(r.t*14)>.3?.8:0;n.compose(r.p,s.setFromEuler(a.set(h,r.y,0,"YXZ")),ma.set(1.25,1.25,1.25)),this.m.setMatrixAt(l,n)}),this.fly.needsUpdate=!0,this.m.instanceMatrix.needsUpdate=!0}}const ma=pt();function Rx(i){const t=i.W,e=_=>t.poi(_),n=t.info,s=[],a=(_,M,S,A,y)=>{const x=new Ul(i,_,M,S,A,y);return s.push(x),x},o=xn(12),r=Object.fromEntries(n.vendors.map(_=>[_[0],_]));for(const _ of["parky2","voditka","parky"]){const M=r[_];M&&(a("vendor",_==="voditka"?tn.punk:tn.vendor,M[1],-M[2],{yaw:Math.PI/2+M[3],shop:_}).r=0)}const l=t.nodes.filter(_=>t.dist(_.x,_.z)>2);for(let _=0;_<9;_++){const M=l[Math.floor(o()*l.length)],S=a("walker",Vh(o),M.x,M.z,{sp:.9+o()*.6});if(_%2){const A=["jezevcik","corgi","labrador","jack","pudl"][(_>>1)%5],y=a("dog",{breed:A},M.x+1,M.z,{R:3});y.master=S,S.pet=y}}const c=n.seats.filter(_=>mi(_[0]+178,_[1]+67)<13);for(let _=0;_<6;_++){const M=c[Math.floor((_+.5)/6*c.length)];M&&(a("sit",Vh(o),M[0],-M[1],{yaw:Math.PI/2+M[2]+Math.PI/2,beer:1}).r=0)}a("cop",Ir.policajt,392,62,{st:"hide"});const h=[[112,47],[119,60]];a("fet",Ir.fet1,h[0][0],h[0][1]),a("fet",Ir.fet2,h[1][0],h[1][1]),tn.joga.forEach((_,M)=>a("joga",_,300+M*2.6,78-M*.8,{quad:1,yaw:2.4})),a("statue",tn.statue,8.5,-10,{yaw:2.2});const f=246,u=86;tn.work.forEach((_,M)=>a("work",_,f+Math.sin(M*1.26)*(M?1.9:1.1),u+Math.cos(M*1.26)*(M?1.9:1.1),{k:M,hx:f,hz:u})),i.hole={x:f,z:u,r:.95};const p=l[Math.floor(o()*l.length)],g=t.nodes[t.nearest(60,-30)];a("runner",tn.runner,p.x,p.z),a("kuryr",tn.kuryr,g.x,g.z);const v=n.grills[0];a("grill",tn.grill,v[0]-1,-v[1]+.3,{hx:v[0],hz:-v[1]}),a("holub",tn.holub,352,74,{yaw:1});const m=e("brana"),d=s.length;return tn.tour.forEach((_,M)=>a("tour",_,m.x-5+M*1.1,m.z+4+M%2,{k:M,first:d,yaw:-2})),a("bookie",tn.bookie,398,34,{yaw:.6}),[["husky",409,40],["vlcak",412,46],["pudl",405,36],["mops",330,74],["corgi",186,-114],["jack",196,-108],["labrador",170,-100]].forEach(([_,M,S])=>a("dog",{breed:_},M,S,{R:_==="mops"?26:12,mops:_==="mops"})),[[290,60],[232,40],[120,-90],[60,-60],[-20,60],[-110,60],[250,-80],[150,20]].forEach(([_,M],S)=>a("hare",{breed:"hare",gold:S===5},_,M).gold=S===5),i.pigeons=new Ax(i,349,76),s}const ce=[[0,1]],en=[1,0,0],Cx={sock:(i,t)=>{i.tube([[0,.2,0],[0,.1,0],[.01,.04,0],[.07,.025,0],[.12,.03,0]],[.036,.036,.04,.036,.018],e=>e===0?[.8,.8,.8]:t,ce,{n:7})},can:(i,t)=>{i.loft([[0,.04],[.012,.047],[.13,.047],[.142,.04]].map(([e,n])=>({p:[0,e,0],r:[n,n]})),{n:9,col:e=>e===1?t:q(12172480),cap0:!0,cap1:!0,m:en})},ball:(i,t)=>{i.ico([0,.055,0],.055,t,ce,{d:1}),i.tube(Array.from({length:9},(e,n)=>{const s=n/8*6.283;return[Math.sin(s)*.056,.055+Math.cos(s)*.04,Math.cos(s)*.04]}),.004,[.9,.9,.9],ce,{n:3})},bone:(i,t)=>{i.tube([[-.08,.03,0],[.08,.03,0]],.018,t,ce,{n:6});for(const e of[1,-1])for(const n of[1,-1])i.ico([e*.095,.03,n*.02],.027,t,ce)},bigbone:(i,t)=>{i.tube([[-.26,.08,0],[0,.1,.02],[.26,.08,0]],[.055,.045,.055],t,ce,{n:7,wob:.1});for(const e of[1,-1])for(const n of[1,-1])i.ico([e*.3,.08,n*.055],.078,t,ce,{d:1,wob:.1})},boot:(i,t)=>{i.loft([[0,.045,.045],[.07,.042,.045],[.16,.046,.046],[.2,.048,.048]].map(([e,n,s])=>({p:[0,e+.02,0],r:[n,s]})),{n:8,col:t}),i.box([0,.045,.075],[.085,.06,.12],t,ce,{taper:[.8,.7]}),i.box([0,.008,.045],[.095,.02,.2],q(1841172))},spade:(i,t)=>{i.tube([[0,.1,0],[0,.24,0]],.012,t,ce,{n:5}),i.box([0,.055,0],[.09,.11,.014],t,ce,{taper:[1.1,1]}),i.tube([[-.04,.25,0],[.04,.25,0]],.012,t,ce,{n:5})},horseshoe:(i,t)=>{i.tube(Array.from({length:9},(e,n)=>{const s=-2.3+n/8*4.6;return[Math.sin(s)*.085,.1+Math.cos(s)*.085,0]}),[.012,.015,.017,.018,.018,.018,.017,.015,.012],t,ce,{n:4,m:en,ref:[0,0,1]})},keys:(i,t)=>{i.tube(Array.from({length:9},(e,n)=>{const s=n/8*6.283;return[Math.sin(s)*.035,.15+Math.cos(s)*.035,0]}),.006,q(13225682),ce,{n:4,m:en,ref:[0,0,1]});for(const e of[1,-1])i.box([e*.03,.07,e*.006],[.018,.1,.006],t,ce,{m:en,x:[1,-e*.25,0],y:[e*.25,1,0]});i.box([0,.06,.01],[.04,.06,.014],q(1776414))},hat:(i,t)=>{i.loft([[0,.085],[.03,.088],[.032,.08],[.09,.066],[.125,.02]].map(([e,n])=>({p:[0,e,0],r:[n,n]})),{n:9,col:e=>e<1?Ht(t,.7):t,cap1:!0,wob:.06}),i.ico([0,.145,0],.03,[.9,.9,.88],ce,{d:1,wob:.2})},mug:(i,t)=>{i.loft([[0,.05],[.13,.055]].map(([e,n])=>({p:[0,e,0],r:[n,n]})),{n:8,col:t,cap0:!0,cap1:!0,c1:q(16512742),m:en}),i.tube([[.05,.11,0],[.095,.1,0],[.095,.04,0],[.05,.03,0]],.01,q(14674414),ce,{n:5,m:en,ref:[0,0,1]})},phone:(i,t)=>{i.box([0,.08,0],[.075,.16,.03],t,ce,{m:[.5,0,0]}),i.box([0,.115,.016],[.055,.045,.004],q(10473610),ce,{m:[0,.6,0]});for(let e=0;e<9;e++)i.box([(e%3-1)*.02,.075-Math.floor(e/3)*.02,.017],[.013,.01,.006],[.8,.8,.8])},teeth:(i,t)=>{for(const e of[1,-1]){i.tube(Array.from({length:7},(n,s)=>{const a=-1.5+s*.5;return[Math.sin(a)*.06,.06+e*.022,Math.cos(a)*.05]}),.016,t,ce,{n:5,m:en});for(let n=0;n<7;n++){const s=-1.35+n*.45;i.box([Math.sin(s)*.064,.06+e*.006,Math.cos(s)*.054],[.016,.02,.01],[.92,.9,.82],ce,{m:en})}}},truffle:(i,t)=>{i.ico([0,.06,0],[.075,.06,.07],t,ce,{d:1,wob:.22})},ring:(i,t)=>{i.tube(Array.from({length:13},(e,n)=>{const s=n/12*6.283;return[Math.sin(s)*.055,.075+Math.cos(s)*.055,0]}),.009,t,ce,{n:5,m:[2,.1,0],ref:[0,0,1]}),i.ico([0,.148,0],.024,q(12577535),ce,{m:[2,.4,0]})},helmet:(i,t)=>{i.loft([[0,.15],[.02,.15],[.022,.125],[.1,.11],[.145,.06],[.155,.02]].map(([e,n])=>({p:[0,e,0],r:[n,n*1.12]})),{n:10,col:t,cap1:!0,wob:.02})},sax:(i,t)=>{i.tube([[-.03,.34,0],[.02,.36,0],[.03,.28,0],[.03,.12,0],[.05,.04,0],[.1,.03,0],[.13,.1,0],[.15,.19,0]],[.008,.01,.014,.022,.03,.034,.042,.064],t,ce,{n:7,m:[1.6,.1,0],ref:[0,0,1]})},brick:(i,t)=>{i.box([0,.045,0],[.22,.075,.11],t),i.box([0,.084,0],[.12,.008,.05],Ht(t,.6))},tooth:(i,t)=>{i.loft([[0,.012],[.05,.03],[.09,.048],[.13,.05],[.15,.036]].map(([e,n])=>({p:[0,e,0],r:[n,n]})),{n:7,col:t,cap1:!0,cap0:!0,m:[2,.15,0]})},crate:(i,t)=>{i.box([0,.1,0],[.34,.2,.24],t,ce,{m:[.4,0,0]});for(let e=0;e<12;e++){const n=(e%4-1.5)*.075,s=(Math.floor(e/4)-1)*.07;i.tube([[n,.18,s],[n,.235,s],[n,.27,s]],[.022,.02,.01],q(4006932),ce,{n:6,m:en}),i.ico([n,.275,s],.012,q(15321162),ce,{m:en})}},sat:(i,t)=>{i.box([0,.13,0],[.12,.16,.12],t,ce,{m:en});for(const e of[1,-1])i.box([e*.19,.14,0],[.24,.13,.01],q(2310266),ce,{m:[1.5,0,0],x:[1,e*.1,0]});i.tube([[0,.21,0],[.02,.3,0]],[.006,.003],t,ce,{n:4}),i.ico([.02,.31,0],.014,q(16724e3),ce,{m:[0,1.2,0]})},handle:(i,t)=>{i.box([0,.11,0],[.055,.22,.016],t,ce,{m:[1.8,.15,0]}),i.tube([[0,.15,.01],[0,.15,.055],[.05,.155,.06],[.13,.145,.055]],[.013,.013,.014,.01],t,ce,{n:6,m:[1.8,.15,0]})},cup:(i,t)=>{i.loft([[0,.06],[.02,.055],[.035,.018],[.1,.016],[.13,.055],[.2,.085],[.28,.08]].map(([e,n])=>({p:[0,e,0],r:[n,n]})),{n:10,col:t,cap0:!0,cap1:!0,m:[2,.06,0]});for(const e of[1,-1])i.tube([[e*.078,.26,0],[e*.15,.25,0],[e*.15,.18,0],[e*.07,.15,0]],.01,t,ce,{n:5,m:[2,.06,0],ref:[0,0,1]})}};let kx;const Lx={};function mf(i){const t=Lx[i[0]]||=be(n=>Cx[i[5]](n,q(i[6])),5,.07),e=new fe(t,kx||=ye({ns:"30."}));return e.layers.enable(2),e.frustumCulled=!1,e}const Zt=Math.hypot,pn=i=>i[Math.floor(Math.random()*i.length)],{fx:Ft,sample:Ne,every:ni}=pf,Oi={bubble(i,t,e={}){const n=i.pos;!i.a||Zt(n.x-this.cam.p.x,n.z-this.cam.p.z)>26||(this.ui.bubble(i,t,e),Nl(t,{x:n.x,z:n.z,pitch:e.pitch,force:e.force,vol:e.lang?0:.9}))},pop(i,t,e){Zt(t.x-this.cam.p.x,t.z-this.cam.p.z)<40&&this.ui.pop(i,t,e)},note(i,t){i===this.team0&&this.ui.toast(t)},earn(i,t,e,n){t&&(i.money=Math.max(0,i.money+t),t>0&&(i.earned+=t),i===this.team0&&(this.ui.money(i.money,t,e),(!n||t>20)&&Ft("mince",{vol:.5}),this.save()))},ev(i,t){this.send({k:"ev",...t})},prog(i,t){if(i!==this.team0)return;const e=In[i.m];e&&e.k===t&&(i.mc++,i.mc>=(e.c||1)?this.missionDone():this.ui.mission(this.mText(),i.mc/(e.c||1),i.mc+"/"+e.c))},mText(){const i=this.team0,t=In[i.m];return t?t[this.role==="dog"?"d":"o"]:""},missionDone(){const i=this.team0,t=In[i.m];t&&(i.m++,i.mc=0,this.earn(i,t.r,"Úkol splněn"),Ft("ukol"),this.ui.done(t.r),setTimeout(()=>this.ui.mission(this.mText(),0,""),2200),this.save(),this.sendTeam(i))},missions(i){if(!ni("mis",.3))return;const t=this.team0,e=In[t.m];if(e&&e.at){const n=this.W.poi(e.at);Math.min(t.owner.dist(n),t.dog.dist(n)),this.goal=n,t.owner.dist(n)<e.n&&t.dog.dist(n)<e.n+10&&this.missionDone()}else this.goal=e&&e.k==="liga"?pt(398,0,34):e&&e.k==="jehla"?pt(115,0,56):null},region(i,t){const e=this.W.poi("kryt");return Zt(i-e.x,t-e.z)<42?"k":Zt(i+130,t+8)<34||Zt(i-44,t-38)<20?"p":this.W.litter(i,t)>.38?"s":this.W.height(i,t)>91.5?"v":"l"},seed(i){const t=xn(i);this.spots=[],this.sr=t;for(let e=0;e<46;e++)this.newSpot(e<5?[395-e*13,70-e%3*9]:null)},newSpot(i){const t=this.sr;for(let e=0;e<60;e++){const n=i?i[0]+t()*6:-270+t()*710,s=i?i[1]+t()*6:-165+t()*290;if(!(this.W.dist(n,s)<1.6||this.W.surface(n,s)==="asfalt"||this.W.near(n,s,.8,[]).length)){this.spots.push({x:n,z:s,q:t(),id:Math.floor(t()*1e9)});return}}},rollFind(i,t){const e=this.region(i.x,i.z),n=(t.ups.cumak||0)*.05;let s=i.q;const a=t.m<=1?1:s>.992-n*.1?4:s>.955-n*.4?3:s>.84-n?2:s>.52-n?1:0;let o=ps.filter(r=>r[3]===a&&r[4].includes(e));return o.length||(o=ps.filter(r=>r[3]<=a&&r[4].includes(e))),o[Math.floor(i.q*997%1*o.length)]||ps[0]},nose(i){let t=null,e=15+(i.team.ups.cumak||0)*8;for(const n of this.spots){const s=Zt(n.x-i.pos.x,n.z-i.pos.z);s<e&&(e=s,t=n)}return t&&{s:t,d:e,k:1-e/(15+(i.team.ups.cumak||0)*8)}},dig(i,t){const e=this.nose(i);if(!e||e.d>1.5)return!1;const n=e.s;if(i.yaw=Ve(i.yaw,Math.atan2(n.x-i.pos.x,n.z-i.pos.z),9,t),i.a.actn!=="dig"?i.a.do("dig",.7):i.a.actT=Math.min(i.a.actT,.35),n.p=(n.p||0)+t*(.62+(i.team.ups.drapy||0)*.3),ni("dg"+i.team.id,.07)){const s=i.fwd(.6);this.parts.add(s.x,s.y+.1,s.z,-Math.sin(i.yaw)*2.6+Math.random()-.5,2.4+Math.random()*1.4,-Math.cos(i.yaw)*2.6+Math.random()-.5,{c:[.36,.24,.13],s:.05,g:9,d:.9})}return ni("dgs"+i.team.id,.2)&&Ft("krokT",{x:n.x,z:n.z,vol:.9}),n.p>=1&&(n.p=.5,this.startTug(i,{spot:n,f:this.rollFind(n,i.team)})),!0},startTug(i,t){if(this.tug)return;const e=i.team,n=ys[e.lt],s=t.f?t.f[3]:t.hard;i.v=i.vx=i.vz=0,i.run=0,i.a.spin=0,this.tug={e:i,z:.3,v:0,tg:.5,tv:0,p:.28,t:0,hard:s,w:Pt(.15+n.pull*.035+i.fat*.055+(e.owner.dist(i)<7?.02:0)-s*.013,.09,.3),...t},e===this.team0&&(this.ui.tug(this.tug),Ft("kousnuti"),this.pop("ZAKOUSNUTO!",i.a.headTop(pt()),"#ffd23e"))},tugStep(i){const t=this.tug;if(!t)return;const e=t.e,n=e.team;t.t+=i;const s=n===this.team0,a=s?this.ui.in.act||this.ui.in.run:Math.random()<.5;t.v+=(a?2.5:-2.2)*i,t.v*=Math.exp(-1.5*i),t.z+=t.v*i,t.z<0&&(t.z=0,t.v=Math.abs(t.v)*.3),t.z>1&&(t.z=1,t.v=-Math.abs(t.v)*.3),t.nt=(t.nt||0)-i,t.nt<0&&(t.nt=.7+Math.random()*(1.7-t.hard*.16),t.to=.14+Math.random()*.72),t.tg=zt(t.tg,t.to??.5,1.3+t.hard*.55,i);const o=Math.abs(t.z-t.tg)<t.w;if(t.ok=o,t.p+=i*(o?.31-t.hard*.018:t.t<1.2?0:-.13-t.hard*.012),o&&ni("tg",.16)&&Ft("bongo",{p:.8+t.p,vol:.35}),ni("tgp",.1)){const l=e.fwd(.6);this.parts.add(l.x,l.y+.08,l.z,(Math.random()-.5)*2,1.4+Math.random(),(Math.random()-.5)*2,{c:[.36,.24,.13],s:.04,d:.6})}e.a.do("eat",.5),e.a.actT=.25,e.yaw+=Math.sin(this.time*21)*.05;const r=t.foe;if(r&&r.a){r.a.do("eat",.5),r.a.actT=.25;const l=(t.p-.5)*2.2,c=this.tugC;e.pos.x=c.x-c.sx*(1.15+l*.8),e.pos.z=c.z-c.sz*(1.15+l*.8),r.pos.x=c.x+c.sx*(1.15-l*.8),r.pos.z=c.z+c.sz*(1.15-l*.8),r.yaw=Math.atan2(-c.sx,-c.sz),e.yaw=Math.atan2(c.sx,c.sz)+Math.sin(this.time*21)*.06}(t.p>=1||t.p<=0)&&(this.tug=null,s&&this.ui.tug(null),t.done?t.done(t.p>=1):t.p>=1?this.found(e,t):(this.pop("UTRHLO SE TO",e.a.headTop(pt()),"#ff6a4d"),Ft("spatne"),this.trip_(e),n.lt==="papir"&&this.setLeash(n,!1)))},found(i,t){const e=i.team,n=t.f,s=this.spots.indexOf(t.spot);s>=0&&this.spots.splice(s,1),this.send({k:"dug",id:t.spot.id}),setTimeout(()=>this.newSpot(),3e4);const a=!e.got[n[0]];e.got[n[0]]=(e.got[n[0]]||0)+1;const o=n[2]*(e.lt==="papir"?2:1);e.bag.push([n[0],o]);const r=mf(n);this.scene.add(r);const l=i.fwd(.7);this.rev=this.rev||[],this.rev.push({m:r,t:0,x:l.x,y:l.y,z:l.z}),this.parts.burst(l,16,[.36,.24,.13],{v:2.4,up:4,s:.06}),this.parts.burst(l,10,q(parseInt(ko[n[3]][1].slice(1),16)),{v:2,up:4.4,s:.04,glow:1.6,d:1.2}),Ft("bod"),n[3]>1&&(Ft("ukol",{at:.2}),Ne("tlesk",{vol:.4}),this.shake(.25,i)),e===this.team0&&this.ui.find(n,o,a,Object.keys(e.got).length),this.trip_(i),this.prog(e,"nalez"),this.save(),this.sendTeam(e)},context(i){const t=this.me,e=t.team,n=this.ui,s=this.role==="both";if(this.role!=="owner"||e.dog.ctl==="bot"||s){const o=e.dog,r=this.nose(o);if(n.nose(r&&!this.tug?{k:r.k,a:Pn(Math.atan2(r.s.x-o.pos.x,r.s.z-o.pos.z)-this.cam.yaw),near:r.d<1.5}:null),r&&r.k>.15&&ni("nos",Pi(.55,.14,r.k))&&o.a.mesh.visible){const l=o.a.mouth(pt()),c=1/Math.max(r.d,.5);this.parts.add(l.x,l.y,l.z,(r.s.x-l.x)*c*2.4,.35,(r.s.z-l.z)*c*2.4,{c:[.35,.95,.25],glow:.8,s:.026,g:0,d:.6}),r.k>.5&&Ft("krokT",{vol:.12})}}else n.nose(null);if(!this.tug&&n.in.act&&this.actK&&this.actK.hold&&this.actK.f(i),!ni("ctx",.12))return;this.actK=this.findAct(t)||(s?this.findAct(e.dog):null);const a=e.gun&&Ea.find(o=>o.id===e.gun);n.act(this.actK,{leash:e.on?"Pustit":e.owner.dist(e.dog)<3?"Připnout":null,gun:a&&(this.role!=="dog"?[a.n,e.ammo[a.id]||0]:null),rocket:e.guns.raketa&&this.role!=="owner"?e.ammo.raketa||0:null,call:e.dog.dist(e.owner)>5}),n.stats(t,e,this)},findAct(i){const t=i.team,e=this.W;if(this.duel)return this.duel.kind==="eat"?{i:"🥩",n:"ŽER!",f:()=>this.duelTap()}:null;if(this.tug)return{i:"💪",n:"TÁHNI",hold:1,f(){}};if(i.down>0)return null;const n=(p,g)=>this.npcs.find(v=>v.type===p&&v.a&&Zt(v.pos.x-i.pos.x,v.pos.z-i.pos.z)<g),s=this.npcs.find(p=>p.type==="boss"&&!p.beat&&Zt(p.pos.x-i.pos.x,p.pos.z-i.pos.z)<3.6);if(s)return{i:"👑",n:"VYZVAT",f:()=>this.challenge(s)};const a=this.shopAt(i);if(n("bookie",3.2))return{i:"🌭",n:"PSÍ LIGA",f:()=>this.ui.league(this)};if(i.kind==="owner"){const p=this.jeh.find(d=>!d.gone&&Zt(d.pos.x-i.pos.x,d.pos.z-i.pos.z)<1.3);if(p)return{i:"🧤",n:"SEBRAT",f:()=>this.syringe(p,t)};const g=this.poops.find(d=>i.dist(d)<1.5);if(g)return{i:"🛍️",n:"SEBRAT",f:()=>this.bagPoop(g,t)};if(a)return{i:"🛒",n:"KRÁM",f:()=>this.ui.shop(this,a)};const v=n("fet",3);if(v&&t.beer>.15)return{i:"🍺",n:"DÁT PIVO",f:()=>{v.st="beer",v.bt=25,t.beer=Math.max(0,t.beer-.25),v.say(ne.fetBeer,{force:1})}};if(this.latchedBy(i))return{i:"🦵",n:"SETŘÁST",f:()=>{i.shake=(i.shake||0)+1,Ft("svist")}};if(this.fount(i))return{i:"⛲",n:"NAPÍT",f:()=>this.drinkW(i)};const m=["parek","rizek","psipivo","vodka"].find(d=>t.inv[d]>0);return m&&i.dist(t.dog)<6?{i:{parek:"🌭",rizek:"🥩",psipivo:"🥣",vodka:"🍸"}[m],n:"NAKRMIT "+t.inv[m],f:()=>this.feedDog(t,m)}:{i:"🍺",n:"NAPÍT SE",f:()=>this.sip(i)}}const r=this.nose(i);if(r&&r.d<1.5)return{i:"🐾",n:"KOPAT",hold:1,f:p=>typeof p=="number"&&this.dig(i,p)};if(i.carry){const p=i.dist(e.poi("hospoda"))<13;return{i:"🐇",n:p?"PRODAT":"PUSTIT",f:()=>this.dropHare(i,p)}}const l=n("hare",2.4);if(l)return{i:"🐇",n:"SKOK!",f:()=>this.pounce(i,l)};const c=this.foods.find(p=>Zt(p.pos.x-i.pos.x,p.pos.z-i.pos.z)<1.2);if(c)return{i:"🌭",n:"SEŽRAT",f:()=>this.eatFood(c,i)};const h=n("grill",2.6);if(h&&h.st==="idle")return{i:"🥩",n:"UKRÁST",f:()=>this.steal(i,h)};const f=n("kuryr",2.2);if(f&&!f.robbed)return{i:"🍕",n:"UKRÁST",f:()=>this.steal(i,f)};if(t.on&&t.lt==="buty"){const p=t.owner;if(i.dist(p)<5)return{i:"🌭",n:"PŘEKOUSNOUT",f:()=>{Ft("kousnuti"),this.eat(i,.1),this.setLeash(t,!1),this.note(t,"Pes sežral vodítko")}}}if(a)return{i:"🥺",n:"ŽEBRAT",f:()=>this.beg(i,a)};if(this.fount(i))return{i:"⛲",n:"CHLEMTAT",f:()=>this.drinkW(i)};const u=this.npcs.find(p=>["tour","walker","holub"].includes(p.type)&&p.a&&Zt(p.pos.x-i.pos.x,p.pos.z-i.pos.z)<2.6);return u?{i:"🎩",n:"PŘEDVÉST SE",f:()=>this.trick(i,u)}:{i:"👃",n:"ČMUCHAT",f:()=>{i.a.do("sniff",1.2),Math.random()<.3&&this.bubble(i,pn(ne.dogH),{pitch:.7})}}},shopAt(i){for(const n of this.npcs)if(n.type==="vendor"&&Zt(n.pos.x-i.pos.x,n.pos.z-i.pos.z)<3.8)return n.o.shop;const t=this.W.poi("hospoda"),e=this.W.poi("stanek");return i.dist(t)<8||i.dist(e)<4?"hospoda":null},fount(i){return this.W.info.fountains.some(t=>Zt(t[0]-i.pos.x,-t[1]-i.pos.z)<1.6)},act(){const i=this.actK;i&&!i.hold&&(i.f(),this.ctxNow())},ctxNow(){ms.cool.ctx=0},sip(i){const t=i.team;if(t.beer<.06){this.note(t,"Prázdno. Hospoda volá."),Ft("spatne",{vol:.4});return}i.a.act||(i.a.play("drink",{from:1.2,dur:3.4}),t.beer=Math.max(0,t.beer-.12),i.drunk=Math.min(1,i.drunk+.06),[0,.35,.7].forEach(e=>setTimeout(()=>Ne("lok",{vol:.5,x:i.pos.x,z:i.pos.z}),700+e*1e3)),Math.random()<.45&&setTimeout(()=>{Ft("krk",{x:i.pos.x,z:i.pos.z,vol:.8}),this.pop("KRK",i.a.headTop(pt()),"#ffe08a")},2600))},cink(i){const t=i.owner;if(t.down>0||!ni("cink"+i.id,1.1))return;const e=t.a.hand("L",pt());Ft("cink",{x:e.x,z:e.z,vol:1}),this.parts.burst(e,7,[1,.82,.4],{v:1.2,up:2,s:.022,glow:1.4}),t.a.clinkT=.5;const n=45+(i.ups.tuplak||0)*14;if(this.decals.add(t.pos.x,t.pos.z,.5,[1,.78,.25],.8,1.5,{grow:24,ring:1}),this.send({k:"ev",t:"cink"}),i.beer<.05){this.note(i,"Prázdnej půllitr nikoho nezajímá");return}const s=i.dog;t.dist(s)<n&&(s.call=7,s.callT=this.time,s.ctl==="me"&&!i.on&&this.ui.toast("🍺 Slyšíš pivo"));for(const o of this.npcs){const r=Zt(o.pos.x-t.pos.x,o.pos.z-t.pos.z);o.type==="dog"&&r<n&&!o.master&&(o.call=6,o.ce=t),o.type==="tour"&&r<16&&!o.lead&&(o.lead=t,o.lt=45,o.o.k||(o.say(ne.tour[3],{force:1,lang:"en"}),this.earn(i,40,"Beer tour")))}const a=In[i.m];a&&a.id==="zapad"&&t.dist(this.W.poi("brana"))<14&&this.missionDone();for(const o of this.teams)o!==i&&o.owner.dist(t)<4&&(this.pop("NA ZDRAVÍ!",e,"#ffd23e"),this.earn(i,10))},recall(i){const t=i.owner,e=i.dog;if(i.on||!e.call||t.dist(e)>2.3)return;const n=this.time-(i.freeT||0)>6;e.call=0,this.setLeash(i,!0),this.pop("HODNEJ KLUK!",e.a.headTop(pt()),"#7fe06b"),e.a.do("beg",1.4),e.drunk=Math.min(1,e.drunk+.05),i.beer=Math.max(0,i.beer-.05),Ne("lok",{x:e.pos.x,z:e.pos.z}),n&&(this.earn(i,25,"Přivolání"),this.prog(i,"recall"))},toggle(i){const t=i.owner,e=i.dog;i.on?(this.setLeash(i,!1),this.bubble(t,pn(["Běž!","Volno!","Ale vrať se!"]),{pitch:1.2})):t.dist(e)<3?this.setLeash(i,!0):this.note(i,"Moc daleko. Cinkni pivem.")},feedDog(i,t){const e=i.owner;i.dog,i.inv[t]--,e.a.play("wave",{dur:1});const n=e.fwd(1.1);this.addFood(t==="psipivo"?"miska":t==="rizek"?"steak":t==="vodka"?"vodka":"parek",n.x,n.z,1),Ft("svist",{vol:.4}),this.save()},addFood(i,t,e,n,s){const a=jn(i,this.scene);a.position.set(t,this.W.height(t,e)+.01,e),a.rotation.y=Math.random()*6,a.scale.setScalar(i==="miska"?1.2:1.5);const o={k:i,pos:a.position,m:a,id:s||Math.random().toString(36).slice(2,8),t:this.time};return this.foods.push(o),this.foods.length>40&&this.foods.shift().m.removeFromParent(),n&&this.send({k:"food",f:i,x:t,z:e,id:o.id}),o},foodNear(i,t){let e=null,n=t;for(const s of this.foods){if(s.k==="vodka")continue;const a=Zt(s.pos.x-i.x,s.pos.z-i.z);a<n&&(n=a,e=s)}return e},eatFood(i,t,e){const n=this.foods.indexOf(i);n<0||(this.foods.splice(n,1),i.m.removeFromParent(),e||this.send({k:"gone",id:i.id}),Ne("mlask",{x:i.pos.x,z:i.pos.z}),Ne("mlask",{x:i.pos.x,z:i.pos.z,at:.3}),this.parts.burst(i.pos,5,[.7,.4,.2],{s:.025}),!(t.kind!=="dog"||!t.team)&&(t.a.do("eat",1.1),i.k==="vodka"?(t.drunk=Math.min(1,t.drunk+.42),this.bubble(t,"Cha! Ještě jednu.",{pitch:.7}),Ft("krk",{at:.8,x:t.pos.x,z:t.pos.z})):i.k==="miska"?(t.drunk=Math.min(1,t.drunk+.2),t.pee=Math.min(1,t.pee+.4),[0,.2,.4].forEach(s=>Ne("lok",{at:s,x:t.pos.x,z:t.pos.z}))):this.eat(t,i.k==="steak"?.22:.13)))},eat(i,t){const e=i.fat;i.fat=Math.min(1.7,i.fat+t),i.poo=Math.min(1,i.poo+.28),this.pop("+"+Math.round(t*60)+" kg",i.a.headTop(pt()),"#ffb0c0"),Ft("boing",{vol:.5,x:i.pos.x,z:i.pos.z}),e<.9&&i.fat>=.9&&(this.note(i.team,"Táhne jak traktor, běhá jak gauč"),Ne("chro",{x:i.pos.x,z:i.pos.z,vol:.6}))},drinkW(i){i.drunk=Math.max(0,i.drunk-.35),i.trip&&(i.trip.t=Math.min(i.trip.t,.2)),i.kind==="dog"?i.a.do("eat",1.2):i.a.play("drink",{from:1,dur:1.6}),[0,.25,.5].forEach(t=>Ne("lok",{at:t})),this.pop("VODA. FUJ.",i.a.headTop(pt()),"#8fd4ff")},bagPoop(i,t){this.poops.splice(this.poops.indexOf(i),1),i.m.removeFromParent(),this.send({k:"gone",id:i.id}),t.ammo.hovno=(t.ammo.hovno||0)+1,Ft("bobek",{vol:.6}),this.earn(t,20,"Zelená hlídka"),this.prog(t,"sacek"),this.wanted&&this.wanted.p===i&&(this.wanted=null)},syringe(i,t){i.gone=1,i.m.visible=!1,Ft("klik"),this.earn(t,50,"Čistej park"),this.prog(t,"jehla"),setTimeout(()=>{i.gone=0,i.m.visible=!0},9e4)},bark(i){if(ni("hf"+i.team.id,.28)){i.a.do("bark",.55),this.barkAt(i),this.send({k:"ev",t:"haf"}),i.a.face.talk=0;for(const t of this.npcs){const e=Zt(t.pos.x-i.pos.x,t.pos.z-i.pos.z);t.type==="fet"&&e<7&&(t.sc=(t.sc||0)+1,t.sc>=3&&(t.sc=0,t.st="flee",t.ft=7,t.fx=i.pos.x,t.fz=i.pos.z,t.say(ne.fetRun,{force:1}),this.earn(i.team,15,"Hlídač"))),t.type==="joga"&&e<13&&!t.pack&&t.down<=0&&this.npcs.some(n=>n.type==="joga"&&Zt(n.pos.x-i.pos.x,n.pos.z-i.pos.z)<6)&&setTimeout(()=>{t.fall(1.6),setTimeout(()=>{t.pack=i,t.packT=60,t.say(["Haf?","Haf haf!","Konečně jsem to pochopila. Haf."],{force:1})},2e3)},e*130),t.type==="dog"&&e<9&&!t.master&&!t.latch&&Math.random()<.4&&(t.pack=i,t.packT=35)}}},barkAt(i){const t=i.a,e=t&&!t.human,n=e?t.H.B.bark:.66;Ne(e&&n>1.15?"stek":"haf",{x:i.pos.x,z:i.pos.z,rate:(e?n:.72)*(.94+Math.random()*.12),vol:.85}),i.team&&!e&&Math.random()<.25&&Nl("Haf!",{pitch:.5,rate:1.3}),this.parts.burst(t?t.mouth(pt()):i.pos,3,[1,1,1],{v:1.4,up:.8,s:.02}),this.bubbleQ(i,pn(e?["HAF!","VRR!","HAF HAF!"]:["HAF!","HAF HAF!","VRRR!"]))},bubbleQ(i,t){i.a&&Zt(i.pos.x-this.cam.p.x,i.pos.z-this.cam.p.z)<22&&this.ui.bubble(i,t,{q:1})},peeStart(i){i.down>0||i.run||i.pee<.04||(i.peeing=1,i.a.peeS=this.peeSide(i),i.a.do("pee",9))},peeStep(i,t){if(!i.peeing)return;if(i.pee<=0||i.v>.8||i.down>0)return this.peeEnd(i);i.pee=Math.max(0,i.pee-t*.16),i.peeT=(i.peeT||0)+t;const e=i.a.peeS,n=i.a.rear(pt()),s=Math.cos(i.yaw)*e,a=-Math.sin(i.yaw)*e;if(i.a.actT>.2){Il(i.team===this.team0?.9:0);for(let o=0;o<2;o++)this.parts.add(n.x+s*.16+Math.sin(i.yaw)*.12,n.y+.02,n.z+a*.16+Math.cos(i.yaw)*.12,s*1.9+(Math.random()-.5)*.3,.9,a*1.9+(Math.random()-.5)*.3,{c:[1,.86,.18],s:.017,g:8,d:.8,glow:.3});ni("pl"+i.team.id,.35)&&this.decals.add(n.x+s*.85,n.z+a*.85,.16+Math.random()*.16,[.72,.6,.1],.42,60),this.censor(i)}i.peeT>.9&&!i.mk&&(i.mk=1,this.mark(i,n.x+s*.8,n.z+a*.8))},peeEnd(i){i.peeing&&(i.peeing=0,i.peeT=0,i.mk=0,i.a.actn=null,Il(0),this.censorOff(i))},peeSide(i){let t=Math.random()<.5?1:-1,e=2.6;const n=[...this.W.near(i.pos.x,i.pos.z,2.4,[]).filter(s=>s.h>.4),...this.npcs.filter(s=>s.a&&!s.quad&&Zt(s.pos.x-i.pos.x,s.pos.z-i.pos.z)<2.4).map(s=>s.pos)];for(const s of n){const a=s.x-i.pos.x,o=s.z-i.pos.z,r=Zt(a,o)-(s.r||.2);r<e&&(e=r,t=a*Math.cos(i.yaw)-o*Math.sin(i.yaw)>0?1:-1)}return t},censor(i){if(i.def.breed)return;i.cz||=(()=>{const l=new es(new Js(.055,.055,.02),new wi({glslVersion:an,vertexShader:"flat out float c; void main(){ c=float(gl_InstanceID); gl_Position=projectionMatrix*viewMatrix*instanceMatrix*vec4(position,1.); }",fragmentShader:"precision highp float; flat in float c; uniform float t; out vec4 o; void main(){ float r=fract(sin(c*12.9+floor(t*7.))*437.5); o=vec4(mix(vec3(.62,.42,.30),vec3(.95,.72,.55),r),.6); }",uniforms:{t:Ot.uTime}}),20);return l.frustumCulled=!1,this.scene.add(l),l})();const t=i.a.rear(pt()),e=this.gfx.cam,n=e.quaternion,s=new Kt,a=pt(1,0,0).applyQuaternion(n),o=pt(0,1,0).applyQuaternion(n),r=pt(0,0,1).applyQuaternion(n);i.cz.visible=!0,t.addScaledVector(r,.3);for(let l=0;l<20;l++)s.compose(pt().copy(t).addScaledVector(a,(l%5-2)*.056).addScaledVector(o,(Math.floor(l/5)-1.8)*.056),n,pt(1,1,1)),i.cz.setMatrixAt(l,s);i.cz.instanceMatrix.needsUpdate=!0},censorOff(i){i.cz&&(i.cz.visible=!1)},mark(i,t,e){const n=i.team,s=this.npcs.find(r=>r.type==="statue"&&Math.min(Zt(r.pos.x-t,r.pos.z-e),Zt(r.pos.x-i.pos.x,r.pos.z-i.pos.z))<1.8);if(s&&s.st==="idle"){s.st="run",s.say(ne.statue,{force:1}),this.earn(n,60,"Umělecká kritika"),Ne("smichF",{vol:.3});return}for(const r of this.npcs)if(r.a&&!r.quad&&Zt(r.pos.x-t,r.pos.z-e)<.9){r.say(["On na mě…!","Teplý. Proč je to teplý?"],{force:1}),this.earn(n,15,"Přesnej zásah");return}const a=this.W.near(t,e,1.1,[]).find(r=>r.h>.4);if(!a)return;this.marks_||=new Map;const o=a.x.toFixed(1)+","+a.z.toFixed(1);if(this.marks_.get(o)!==n.id){this.marks_.set(o,n.id),n.marks++,this.pop("MOJE!",pt(a.x,this.W.height(a.x,a.z)+1.4,a.z),"#ffe14a"),this.earn(n,5,null,1),this.prog(n,"mark"),this.send({k:"ev",t:"mark",m:o});for(const r of this.npcs)if(r.type==="boss"&&!r.beat&&Zt(r.home.x-t,r.home.z-e)<40&&!this.duel){r.mad=9,r.tg=i,r.say(["To byl můj strom!","Tady čůrám já!"],{force:1});break}}},poop(i){i.down>0||i.run||i.poo<.12||i.a.actn==="poop"||(i.a.do("poop",2.3),Ft("prd",{x:i.pos.x,z:i.pos.z,at:.4}),setTimeout(()=>{if(i.down>0)return;const t=i.a.rear(pt());this.addPoop(t.x-Math.sin(i.yaw)*.1,t.z-Math.cos(i.yaw)*.1,.8+i.fat*.7,1,i.team.id),i.poo=Math.max(0,i.poo-.6),i.fat=Math.max(0,i.fat-.1),Ft("bobek",{x:t.x,z:t.z}),this.pop(pn(["UF.","O KILO LEHČÍ","MISTROVSKÝ DÍLO"]),i.a.headTop(pt()),"#d9a06a"),this.prog(i.team,"poop")},1500),this.censor(i),setTimeout(()=>this.censorOff(i),2200))},addPoop(i,t,e,n,s,a){const o=jn("hovno",this.scene);o.position.set(i,this.W.height(i,t),t),o.scale.setScalar(e*1.25),o.rotation.y=Math.random()*6;const r={pos:o.position,m:o,id:a||Math.random().toString(36).slice(2,8),t:this.time,tid:s};this.poops.push(r),this.poops.length>24&&this.poops.shift().m.removeFromParent(),n&&this.send({k:"poop",x:i,z:t,s:e,id:r.id,tid:s})},pounce(i,t){i.vy=3.4,i.v=Math.max(i.v,6);const e=Math.atan2(t.pos.x-i.pos.x,t.pos.z-i.pos.z);i.yaw=e,i.vx=Math.sin(e)*7,i.vz=Math.cos(e)*7,Ft("svist"),setTimeout(()=>{Zt(t.pos.x-i.pos.x,t.pos.z-i.pos.z)<1.35?this.catchHare(i,t):(this.trip_(i),this.pop("VEDLE!",i.a.headTop(pt()),"#ff6a4d"))},260)},catchHare(i,t){Ft("kvik",{x:t.pos.x,z:t.pos.z}),i.carry=t,t.carried=i,this.pop("MÁM HO!",i.a.headTop(pt()),"#7fe06b"),Ft("bod"),this.parts.burst(t.pos,12,[.8,.7,.55],{s:.04}),this.note(i.team,"Zanes ho do hospody"),this.send({k:"x",t:"hare",i:t.i})},dropHare(i,t){const e=i.carry;i.carry=null,e.carried=null,t?(this.earn(i.team,e.gold?1e3:150,e.gold?"Zlatej zajíc!":"Zajíc na smetaně"),this.prog(i.team,"zajic"),e.pos.copy(e.home)):e.fl=3},haresHunt:null,hareBite(i,t){this.pop("KOUS!",t.a.headTop(pt()),"#ff6a4d"),Ft("kousnuti"),this.fall(t,.8,Math.sin(i.yaw)*4,Math.cos(i.yaw)*4)},steal(i,t){t.thief=i,t.type==="grill"?(t.st="chase",t.ct=13,t.say(ne.grill[1],{force:1}),this.eat(i,.24),Ne("mlask"),this.earn(i.team,30,"Loupež steaku")):(t.robbed=1,t.st="foot",t.ft=14,t.say(ne.pizza[2],{force:1}),this.eat(i,.3),Ne("mlask"),this.earn(i.team,45,"Pizza zdarma")),i.a.do("eat",.7)},tongs(i,t){Ft("klik"),Ft("cink",{vol:.4}),this.fall(t,1.1,Math.sin(i.yaw)*5,Math.cos(i.yaw)*5),this.pop("ŠTÍP!",t.a.headTop(pt()),"#ff6a4d"),i.st="back"},beg(i,t){if(i.a.actn==="beg")return;i.a.do("beg",1.8),this.bubble(i,pn(["Prosím smutně.","Já od rána nejed.","Haf. Párek. Haf."]),{pitch:.7});const e="zeb"+i.team.id;ni(e,20)&&setTimeout(()=>{const n=this.npcs.find(a=>a.type==="vendor"&&a.o.shop===t),s=i.fwd(1);this.addFood("parek",s.x,s.z,1),Ft("svist"),n&&n.say(["Na, ty chudáku.","Ale jen jeden.","To máš z té hubené."],{force:1})},1300)},trick(i,t){if(i.a.actn==="beg"||i.a.tumble>0)return;const e=Math.random();e<.4?i.a.do("beg",1.6):e<.7?(i.a.tumD=.9,i.a.tumble=.9,i.a.tumN=1):i.a.do("howl",1.3);const n="tr"+t.i;setTimeout(()=>{if(ni(n,25)){const s=10+Math.floor(Math.random()*25);this.earn(i.team,s,"Pouliční umění"),t.a&&t.a.play&&t.a.play("clap"),Ne("tlesk",{vol:.4,x:t.pos.x,z:t.pos.z}),t.say(t.type==="tour"?ne.tour[4]:["Jé, ten je šikovnej!","Podívej, on umí sednout!"],{force:1,lang:t.type==="tour"?"en":null})}else this.pop("UŽ TO VIDĚLI",i.a.headTop(pt()),"#c9c2b2")},1300)},sniffed(i,t){t.team===this.team0&&this.pop(pn(["ČMUCH","NOVEJ KÁMOŠ","ZNÁ TĚ"]),i.a?i.a.headTop(pt()):i.pos,"#a6e3ff")},prick(i,t){if(t.trip||!ni("pr"+i.i,6))return;const e=pn(vx);t.trip={id:e.id,t:e.d},Ft("jehla"),i.st="flee",i.ft=8,i.fx=t.pos.x,i.fz=t.pos.z,this.fall(t,1),Ne("smichF",{x:i.pos.x,z:i.pos.z,vol:.6}),e.id==="zajici"&&(this.haresHunt=t),t.team===this.team0&&this.ui.trip(e.n)},latchedBy(i){return this.npcs.find(t=>t.latch===i)},legNear(i,t){const e=this.npcs.filter(s=>s!==i&&s.a&&(s.type==="joga"?!s.pack:["walker","cop","holub","grill","tour","runner"].includes(s.type))&&s.down<=0&&Zt(s.pos.x-i.pos.x,s.pos.z-i.pos.z)<t),n=this.ents.find(s=>s.kind==="owner"&&Zt(s.pos.x-i.pos.x,s.pos.z-i.pos.z)<t*.6);return n&&Math.random()<.5?n:e.find(s=>s.type==="joga")||pn(e)||null},want(i,t,e){if(this.wanted)return;const n=this.npcs.find(s=>s.type==="cop");if(n){if(Zt(n.pos.x-i.pos.x,n.pos.z-i.pos.z)>45){const s=this.hideSpot(n,i);s&&(n.pos.x=s.x,n.pos.z=s.z,n.st="hide")}this.wanted={e:i,p:e},this.note(i.team,"Ten keř se pohnul")}},hideSpot(i,t){const e=t||this.me;for(let n=0;n<24;n++){const s=Math.random()*6.28,a=13+Math.random()*10,o=e.pos.x+Math.sin(s)*a,r=e.pos.z+Math.cos(s)*a;if(this.W.dist(o,r)>1.5&&!this.W.near(o,r,1,[]).length)return{x:o,z:r}}return null},fine(i,t){const e=t.team;if(e.money>=40){const n=Math.min(e.money,100);this.earn(e,-n,"Pokuta"),i.say(ne.cop[2],{force:1}),Ft("spatne")}else i.say(["Tak domluva. Ale přísná."],{force:1});this.wanted=null,i.a&&i.a.play("angry")},crash(i){Ft("bowling",{x:i.pos.x,z:i.pos.z}),Ne("strep",{x:i.pos.x,z:i.pos.z,vol:.4}),this.parts.burst(i.pos,14,[.9,.5,.2],{v:3,up:4,s:.06});const t=i.pos;this.addFood("steak",t.x+1,t.z+.5)},scooterHit(i,t){this.fall(t,1.5,Math.sin(i.yaw)*6,Math.cos(i.yaw)*6)},pigeonsUp(i){this.note(i.team,"Holubi si tě pamatujou");const t=this.npcs.find(e=>e.type==="holub");t&&t.say(ne.holub[1],{force:1})},bomb(i,t,e){this.parts.add(i,t,e,0,-2,0,{c:[.95,.95,.92],s:.035,g:9,d:2.2,land:n=>{if(!n.hit){n.hit=1,this.decals.add(n.p.x,n.p.z,.14,[.93,.93,.9],.85,40),Ft("plesk",{x:n.p.x,z:n.p.z,vol:.5});for(const s of this.ents)s.mine&&Zt(s.pos.x-n.p.x,s.pos.z-n.p.z)<.7&&(this.pop("PLESK",s.a.headTop(pt()),"#ffffff"),s.slow=.5,this.shake(.15,s))}}})},gunPose(i){const t=i.team,e=t.gun;i.gk!==e&&(i.gm&&i.gm.removeFromParent(),i.gk=e,i.gm=new fe(Fl(e),ye({ns:"20."})),i.gm.layers.enable(2),i.gm.frustumCulled=!1,this.scene.add(i.gm));const n=i.a,s=n.pos,a=Math.sin(i.yaw),o=Math.cos(i.yaw);i.gm.visible=n.mode==="stand",i.rc=Math.max(0,(i.rc||0)-.02),i.gm.position.set(s.x+o*.2+a*(.18-i.rc),s.y+1.02+(i.air||0),s.z-a*.2+o*(.18-i.rc)),i.gm.rotation.set(-(i.aim||0),i.yaw,0,"YXZ"),n.beer=!0,n.clink=-.1},shoot(i,t){const e=i.team,n=Ea.find(_=>_.id===e.gun);if(!n||i.down>0||i.a.mode!=="stand")return;const s=e.ammo[n.id]||0;if(s<=0){ni("emp",.7)&&(Ft("klik"),this.note(e,n.id==="hovno"?"Nejdřív musí pes":"Došla munice. Zajdi do krámu."));return}if(!ni("gun"+e.id,n.cd))return;e.ammo[n.id]=s-(n.id==="wapka"?.5:1);let a=this.cam.yaw,o=null,r=30;for(const _ of[...this.npcs,...this.ents]){if(_===i||_===e.dog||!_.a)continue;const M=_.pos.x-i.pos.x,S=_.pos.z-i.pos.z,A=Zt(M,S);if(A<1||A>(n.id==="wapka"?9:30))continue;const y=Math.abs(Pn(Math.atan2(M,S)-a));y<.38&&A+y*25<r&&(r=A+y*25,o=_)}o&&(a=Math.atan2(o.pos.x-i.pos.x,o.pos.z-i.pos.z)),i.yaw=a,i.rc=n.id==="burt"?.22:.06;const l=Math.sin(a),c=Math.cos(a),h=o?Zt(o.pos.x-i.pos.x,o.pos.z-i.pos.z):12,f=i.pos.y+1.05,u=o?o.pos.y+(o.quad||o.kind==="dog"?.4:.95):i.pos.y+1,p=h/n.sp,g=n.id==="wapka"?7:9,v=(u-f)/p+g*p/2,m=n.id==="knedlik"?.05:n.id==="wapka"?.06:.01,d={id:n.id,x:i.pos.x+c*.2+l*.8,y:f+.03,z:i.pos.z-l*.2+c*.8,vx:(l+(Math.random()-.5)*m)*n.sp,vy:v+(Math.random()-.5)*m*20,vz:(c+(Math.random()-.5)*m)*n.sp,g,by:i};this.shot(d),this.send({k:"shot",o:{...d,by:0}})},shot(i){Ft(i.id==="burt"?"prask":i.id==="knedlik"?"skyt":i.id==="hovno"?"bobek":"svist",{x:i.x,z:i.z,vol:i.id==="wapka"?.15:.6}),i.id==="burt"&&(Ft("start",{x:i.x,z:i.z,vol:.6}),this.shake(.2,i.by||null));const t=i.id==="wapka"?null:i.id==="knedlik"?new fe(Px(),ye.k||=ye({ns:"20."})):jn(i.id==="burt"?"parek":"hovno",this.scene);t&&(t.scale.setScalar(i.id==="burt"?3:1.5),t.frustumCulled=!1,i.id==="knedlik"&&this.scene.add(t)),this.shots.push({...i,m:t,t:0})},shotStep(i){for(let t=this.shots.length-1;t>=0;t--){const e=this.shots[t];e.t+=i,e.vy-=e.g*i,e.x+=e.vx*i,e.y+=e.vy*i,e.z+=e.vz*i;let n=e.t>3;const s=this.W.height(e.x,e.z);if(e.m?(e.m.position.set(e.x,e.y,e.z),e.m.rotation.set(e.t*9,Math.atan2(e.vx,e.vz)+1.57,0)):this.parts.add(e.x,e.y,e.z,e.vx*.3,e.vy*.3,e.vz*.3,{c:[.98,.78,.3],s:.035,g:6,d:.3}),e.by!==0)for(const a of[...this.npcs,...this.ents]){if(a===e.by||!a.a)continue;const o=a.quad||a.kind==="dog"?.5:.42;if(Zt(a.pos.x-e.x,a.pos.z-e.z)<o+(a.fat||0)*.2&&e.y>a.pos.y-.1&&e.y<a.pos.y+(a.quad||a.kind==="dog"?1.1:1.8)){this.hitBy(a,e),n=!0;break}}if(e.y<s&&(n=!0),n){if(e.id==="burt"){this.parts.burst(e,12,[.75,.3,.15],{v:3,up:4,s:.05}),this.addFood("parek",e.x,e.z,e.by?1:0);for(const a of this.npcs)a.type==="dog"&&!a.master&&Zt(a.pos.x-e.x,a.pos.z-e.z)<60&&(a.pack=null,a.call=0);Ft("plesk",{x:e.x,z:e.z})}e.id==="hovno"&&(this.decals.add(e.x,e.z,.45,[.22,.13,.06],.85,50),this.parts.burst(e,14,[.3,.18,.08],{v:2.6,up:3,s:.05}),Ft("plesk",{x:e.x,z:e.z})),e.m&&e.m.removeFromParent(),this.shots.splice(t,1)}}if(this.rev)for(let t=this.rev.length-1;t>=0;t--){const e=this.rev[t];e.t+=i;const n=Math.min(1,e.t*2.2);e.m.position.set(e.x,e.y+.2+1.25*(1-(1-n)**3)+Math.sin(e.t*4)*.03,e.z),e.m.rotation.y=e.t*3.4,e.m.scale.setScalar(1.7*Math.min(1,e.t*4)*Math.min(1,(2.6-e.t)*4)),e.t>2.6&&(e.m.removeFromParent(),this.rev.splice(t,1))}},hitBy(i,t){const e=t.by&&t.by.team?t.by:null,n=1/Zt(t.vx,t.vz);if(i.team){i.mine&&(t.id==="knedlik"?(i.fat=Math.min(1.7,(i.fat||0)+.07),this.pop("GLO",i.a.headTop(pt()),"#fff3d0")):t.id==="wapka"?(i.vx+=t.vx*.12,i.vz+=t.vz*.12,i.drunk=Math.min(1,i.drunk+.01)):this.fall(i,1.4,t.vx*n*6,t.vz*n*6));return}t.id==="knedlik"?(i.feed(.075),Ft("mlask"),Ne("mlask",{x:i.pos.x,z:i.pos.z,vol:.4}),this.parts.burst(t,2,[.95,.92,.82],{s:.025}),e&&ni("kn",.8)&&this.earn(e.team,5,null,1)):t.id==="wapka"?(i.vx=t.vx*.25,i.vz=t.vz*.25,i.pos.x+=t.vx*.012,i.pos.z+=t.vz*.012,i.drunk=Math.min(1,(i.drunk||0)+.03),i.type==="fet"&&(i.st="flee",i.ft=5,i.fx=i.pos.x-t.vx,i.fz=i.pos.z-t.vz,ni("wf"+i.i,3)&&i.say(ne.fetRun,{force:1}))):(i.type==="hare"?(i.fall(5),i.fl=0):this.knock(i,t.vx*n*5,t.vz*n*5,e),t.id==="hovno"&&(i.say(["To je HOVNO!","Kdo to… ono to smrdí!"],{force:1}),e&&(this.earn(e.team,35,"Přímej zásah"),this.want(e.team.owner,1)))),this.send({k:"x",t:"hit",i:i.i,w:t.id,vx:t.vx,vz:t.vz})},rocket(i){const t=i.team;if(t.guns.raketa){if(!(t.ammo.raketa>0)){this.note(t,"Raketa je prázdná");return}i.rocket>0||i.down>0||(t.ammo.raketa--,i.rocket=2.6,i.run=0,i.rk||(i.rk=new fe(Fl("raketa"),ye({ns:"20."})),i.rk.frustumCulled=!1,i.rk.layers.enable(2),this.scene.add(i.rk)),Ft("start"),Ft("jehla",{vol:.3}),this.pop("3, 2, HAF!",i.a.headTop(pt()),"#ffb347"),this.shake(.5,i))}},buy(i,t){const e=this.team0,n=e.owner,s=e.dog,a=o=>e.money<o?(this.ui.toast("Na to nemáš"),Ft("spatne",{vol:.5}),!1):(this.earn(e,-o),!0);if(i==="food"){const o=rf.find(r=>r.id===t);if(!a(o.p))return;t==="pivo"?(e.beer=1,Ne("nalit",{vol:.6}),this.prog(e,"beer")):t==="kafe"?(n.drunk=s.drunk=0,Ne("lok")):e.inv[t]=(e.inv[t]||0)+1}if(i==="leash"){const o=ys[t];if(e.own||={klasika:1},!e.own[t]){if(!a(o.price))return;e.own[t]=1}e.lt=t;const r=e.on;e.leash.set(t),e.leash.on=r,e.leash.init=!1,Ft(t==="bluetooth"?"bt":t==="kotva"?"retez":"klik")}if(i==="up"){const o=lf.find(l=>l.id===t),r=e.ups[t]||0;if(r>=o.p.length||!a(o.p[r]))return;e.ups[t]=r+1,Ft("bod")}if(i==="gun"){const o=Ea.find(r=>r.id===t);if(e.guns[t])o.ap&&a(o.ap)&&(e.ammo[t]=(e.ammo[t]||0)+o.a,Ft("klik"));else{if(!a(o.p))return;e.guns[t]=1,e.ammo[t]=(e.ammo[t]||0)+o.a,o.w==="o"&&(e.gun=t),Ft("ukol")}}if(i==="eq"&&(e.gun=e.gun===t?null:t,e.gun||(e.owner.a.clink=0),Ft("klik")),i==="sell"){const o=e.bag.reduce((r,l)=>r+l[1],0);o&&(this.earn(e,o,e.bag.length+"× nález"),e.bag=[],Ft("ukol"))}if(i==="pub"){if((e.tags||[]).length<3){this.ui.toast("Chybí známky od alfáků"),Ft("spatne");return}if(!a(ya))return;e.pub=1,this.prog(e,"win"),this.win()}this.save(),this.sendTeam(e)},win(){const i=this.team0;this.ui.win(i),Ft("ukol"),Ne("tlesk",{vol:.8}),Ne("smichM");for(let t=0;t<60;t++)setTimeout(()=>this.parts.burst(pt(i.owner.pos.x+(Math.random()-.5)*6,i.owner.pos.y+2.5,i.owner.pos.z+(Math.random()-.5)*6),5,[Math.random(),Math.random(),Math.random()],{v:2,up:3,s:.05,glow:.5,g:3,d:2}),t*70)},league(i,t){const e=this.team0,n=cf[i],s=this.npcs.find(c=>c.type==="bookie");if(this.tug||this.duel||e.money<t){this.ui.toast("Sázka nesedí");return}this.earn(e,-t);const a=e.dog,o=new Ul(this,"dog",{breed:n[0]},s.pos.x+4,s.pos.z-2,{});o.make(),this.tugC={x:s.pos.x-3,z:s.pos.z+2.5,sx:1,sz:0},e.on||this.setLeash(e,!0),this.setSpot(e,this.tugC.x-2.6,this.tugC.z),s.say(ne.book,{force:1});const r=jn("parek",this.scene);r.scale.setScalar(4.2),r.position.set(this.tugC.x,this.W.height(this.tugC.x,this.tugC.z)+.22,this.tugC.z);const l={update:()=>{this.tug&&this.tug.foe===o&&(r.position.x=(a.pos.x+o.pos.x)/2,r.position.z=(a.pos.z+o.pos.z)/2,o.pos.y=this.W.height(o.pos.x,o.pos.z),o.render(.016,!0))}};this.extra=l,this.startTug(a,{foe:o,hard:1+i*.55,done:c=>{if(r.removeFromParent(),this.extra=null,c){const h=t*2+n[2];this.earn(e,h,"Výhra v lize"),e.lg=Math.max(e.lg||0,i+1),Ft("ukol"),Ne("tlesk",{vol:.7}),this.prog(e,"liga"),this.pop("VÍTĚZ!",a.a.headTop(pt()),"#ffd23e"),o.fall(1.2,3,0)}else Ft("spatne"),this.pop("PROHRA",a.a.headTop(pt()),"#ff6a4d"),this.trip_(a);setTimeout(()=>o.kill(),1400),this.save()}})},setSpot(i,t,e){i.dog.pos.set(t,this.W.height(t,e),e),i.owner.pos.set(t-1.6,this.W.height(t-1.6,e),e+.4);for(const n of[i.dog,i.owner])n.vx=n.vz=n.v=0,n.run=0;i.leash.init=!1,i.leash.wraps.length=0},addBosses(){for(const i of xx){const t=new Ul(this,"boss",i,i.at[0],i.at[1],{quad:1,yaw:2});t.fat=i.fat||0,t.b=i,t.r=.4,this.npcs.push(t)}},bossStep(i,t){const e=i.b;if(i.fat=e.fat||i.fat,i.beat){const s=this.team0;i.pack=s.dog,i.v=zt(i.v,0,6,t),i.yaw=Ve(i.yaw,Math.atan2(this.me.pos.x-i.pos.x,this.me.pos.z-i.pos.z),2,t),i.cool<0&&Zt(this.me.pos.x-i.pos.x,this.me.pos.z-i.pos.z)<12&&(i.cool=14,i.say(["Šampión. Klobouk dolů.","Čůrej, kde chceš."]));return}if(this.duel&&this.duel.n===i)return;if(i.mad>0){i.mad-=t;const s=i.tg;i.go(s.pos.x,s.pos.z,6.4,t,.9)&&(i.mad=0,this.fall(s,1.5,Math.sin(i.yaw)*7,Math.cos(i.yaw)*7),this.pop("MŮJ REVÍR!",i.a?i.a.headTop(pt()):i.pos,"#ff6a4d"));return}if(Zt(i.pos.x-i.home.x,i.pos.z-i.home.z)>1.4){i.go(i.home.x,i.home.z,2.4,t);return}i.v=zt(i.v,0,8,t);const n=this.me;Zt(n.pos.x-i.pos.x,n.pos.z-i.pos.z)<11&&(i.yaw=Ve(i.yaw,Math.atan2(n.pos.x-i.pos.x,n.pos.z-i.pos.z),3,t),i.cool<0&&(i.cool=13,i.say(e.line))),i.a&&!i.a.actn&&Math.random()<t*.15&&i.a.do(pn(["sit","shake","howl"]),2)},challenge(i){const t=this.team0,e=i.b,n=t.dog;if(this.duel)return;!t.on&&e.fight!=="race"&&this.setLeash(t,!0,1);const s=this.duel={n:i,kind:e.fight,t:0,a:0,b:0,cd:3};if(i.mad=0,e.fight==="race"){const a=this.W.poi("start");this.setLeash(t,!1,1),this.setSpot(t,a.x-2,a.z),i.pos.set(a.x-2,0,a.z+1.7),i.yaw=n.yaw=-1.57;const o=this.W.poi("hospoda");s.path=this.W.route(this.W.nearest(a.x,a.z),this.W.nearest(o.x,o.z)),s.i=0,s.goal=o,this.snap=1,t.owner.b.skip=1}else this.setSpot(t,i.home.x+3.2,i.home.z),i.pos.set(i.home.x,0,i.home.z),s.c={x:i.home.x,z:i.home.z},e.fight==="sumo"&&(this.setLeash(t,!1,1),s.ring=this.decals.add(s.c.x,s.c.z,5.2,[1,.8,.2],.9,300,{ring:1}));this.ui.duel(s,e),Ft("ukol"),this.me===t.owner&&this.role==="owner"&&this.ui.toast("Povzbuzuj cinkáním")},duelTap(){const i=this.duel;if(!i||i.cd>0)return;const t=this.time,e=t-(i.lt||0);if(i.lt=t,e<.1)return;i.a+=.03;const n=this.team0.dog;n.a.do("eat",.4),Ne("mlask",{vol:.5,rate:.9+Math.random()*.3}),this.parts.burst(n.a.mouth(pt()),3,[.55,.2,.12],{s:.025}),n.fat=Math.min(1.6,n.fat+.012)},duelStep(i){const t=this.duel;if(!t)return;const e=this.team0,n=e.dog,s=t.n;if(t.cd>0){const o=Math.ceil(t.cd);t.cd-=i,(Math.ceil(t.cd)!==o||o===3&&!t.s)&&(t.s=1,this.ui.count(Math.ceil(t.cd)||"HAF!"),Ft("bongo",{p:t.cd>0?1:2})),n.v=n.vx=n.vz=0,n.run=0,s.v=0;return}t.t+=i;const a=o=>{this.duel=null,this.ui.duel(null),t.ring&&(t.ring.t=.01),e.owner.b.skip=0,o?(s.beat=1,e.tags=[...new Set([...e.tags||[],s.b.id])],this.earn(e,500,"Alfa poražen"),this.ui.tag(s.b,e.tags.length),Ft("ukol"),Ne("tlesk",{vol:.8}),s.say(["No dobře. Ber.","Tohle nikomu neříkej."],{force:1})):(Ft("spatne"),this.ui.toast(s.b.name+" vyhrál. Zkus to znova."),s.say(["Haha! Domů!","Trénuj, štěně."],{force:1})),t.kind==="race"&&o&&s.pos.copy(s.home),this.save(),this.sendTeam(e)};if(t.kind==="eat"&&(t.b+=i*(.128+Math.sin(t.t*1.7)*.03),!(e.dog.ctl!=="me"&&this.role==="owner")&&e.dog.ctl==="bot"&&(t.a+=i*.12),s.a&&(s.a.do("eat",.5),s.a.actT=.25),s.yaw=Math.atan2(n.pos.x-s.pos.x,n.pos.z-s.pos.z),this.ui.duelBar(t.a,t.b),ni("zr",.5)&&Ne("mlask",{x:s.pos.x,z:s.pos.z,vol:.5,rate:.7}),(t.a>=1||t.b>=1)&&a(t.a>=t.b)),t.kind==="sumo"){const o=t.c,r=5.2,l=n.pos.x-s.pos.x,c=n.pos.z-s.pos.z,h=Zt(l,c);s.chg=(s.chg??1.6)-i,s.down>0||(s.chg>0?(s.yaw=Ve(s.yaw,Math.atan2(l,c),5,i),s.v=zt(s.v,0,5,i),s.a&&(s.a.spin=s.chg<.8?1:0)):(s.a&&(s.a.spin=0),s.chg>-.9?s.v=zt(s.v,7.4,9,i):s.chg=1.3+Math.random()*.9));const f=Zt(s.pos.x-o.x,s.pos.z-o.z);if(h<.95&&ni("bum",.35)){const p=Zt(n.vx,n.vz),g=s.v,v=l/h,m=c/h;Ft("bum"),Ft("boing",{vol:.6}),this.shake(.3,n),this.parts.dust((n.pos.x+s.pos.x)/2,(n.pos.z+s.pos.z)/2,10,[.8,.75,.6],1.6);const d=Pt(g*.9/(1+n.fat*.6),1,9);n.vx=v*d,n.vz=m*d,n.v=0,n.run=0,g>4&&(n.down=.5,n.a.tumD=n.a.tumble=.5,n.a.tumN=1),t.px=-v*p*(.62+n.fat*.3),t.pz=-m*p*(.62+n.fat*.3),s.v*=.2,s.chg=Math.max(s.chg,.8)}t.px=(t.px||0)*Math.exp(-2.6*i),t.pz=(t.pz||0)*Math.exp(-2.6*i),s.pos.x+=t.px*i,s.pos.z+=t.pz*i,f>r-1.2&&s.chg<0&&(s.v*=.8);const u=Zt(n.pos.x-o.x,n.pos.z-o.z);this.ui.duelBar(Pt(f/r),Pt(u/r)),f>r?(s.fall(2,t.px,t.pz),a(!0)):(u>r+.1||t.t>75)&&(this.fall(n,1.6),a(!1))}if(t.kind==="race"){const o=this.W.nodes,r=o[t.path[Math.min(t.i,t.path.length-1)]],l=6.7+Math.sin(t.t*.6)*.8+Pt((t.lead||0)*.02,-.7,.9);s.down<=0&&(s.go(r.x+.5,r.z+.5,l,i,2.2)&&t.i++,Math.random()<i*.035&&(s.fall(1.4),this.bubbleQ(s,"Sakra!")));const c=t.goal,h=610,f=u=>Zt(u.pos.x-c.x,u.pos.z-c.z);t.lead=f(s)-f(n),this.goal=o[t.path[Math.min(this.W.nearest(n.pos.x,n.pos.z)===t.path[0]?2:this.raceNext(t,n),t.path.length-1)]],this.ui.duelBar(Pt(1-f(n)/h),Pt(1-f(s)/h)),f(n)<11?a(!0):f(s)<11&&a(!1)}s.a&&(s.pos.y=this.W.height(s.pos.x,s.pos.z))},raceNext(i,t){let e=i.k||0,n=1e9;const s=this.W.nodes;for(let a=Math.max(0,e-3);a<Math.min(i.path.length,e+14);a++){const o=s[i.path[a]],r=Zt(o.x-t.pos.x,o.z-t.pos.z);r<n&&(n=r,i.k=a)}return(i.k||0)+3},save(){this.team0&&(clearTimeout(this.sv),this.sv=setTimeout(()=>{try{this.solo_&&localStorage.setItem("navoditku1",JSON.stringify(this.soloState()))}catch{}},400))},load(){try{return JSON.parse(localStorage.getItem("navoditku1")||"null")}catch{return null}}},gf={},Px=()=>gf.kned||=be(i=>i.ico([0,0,0],[.075,.055,.055],q(16183e3),[[0,1]],{d:1,wob:.08}),3),Fl=i=>gf[i]||=be(t=>{const e=[[0,1]],n=[1,0,0],s=(o,r,l,c)=>({p:[0,0,o],r:[r,r]}),a=(o,r,l,c={})=>t.loft(o.map(([h,f])=>s(h,f)),{n:8,x:n,z:[0,1,0],col:r,m:l,cap0:!0,cap1:!0,wob:.01,...c});if(i==="burt")a([[-.35,.085],[.45,.085]],q(13185068),[.5,0,0]),a([[.44,.085],[.52,.13],[.55,.13]],q(15909404),[.6,0,0],{c1:[.02,.02,.02]}),a([[-.42,.11],[-.35,.1]],q(15909404)),t.box([0,-.13,-.05],[.045,.15,.06],q(2763310)),t.box([0,.11,.1],[.03,.05,.12],q(2763310));else if(i==="knedlik"){for(let o=0;o<6;o++){const r=o*1.047;t.tube([[Math.sin(r)*.045,Math.cos(r)*.045,.05],[Math.sin(r)*.045,Math.cos(r)*.045,.58]],.022,q(10133670),e,{n:5,m:[1.2,0,0]})}a([[-.22,.09],[.1,.1]],q(3883080),[.6,0,0]),a([[.5,.078],[.54,.078]],q(5988456),[1,0,0]),t.ico([0,.17,-.06],[.12,.11,.12],q(15327952),e,{d:1}),t.box([0,-.14,-.12],[.045,.15,.06],q(8014376))}else if(i==="hovno")a([[-.25,.1],[.3,.075]],q(8014376)),a([[.29,.075],[.4,.14],[.42,.14]],q(5911576),void 0,{c1:[.03,.02,.01]}),t.box([0,-.13,-.08],[.045,.15,.06],q(2763310)),t.box([0,.13,-.1],[.13,.1,.16],q(3119690));else if(i==="wapka")a([[-.1,.03],[.65,.018]],q(2763310),[.8,0,0]),a([[.64,.018],[.7,.034]],q(15909404)),t.box([0,-.02,-.1],[.07,.13,.2],q(15909404),e,{m:[.6,0,0]}),t.box([0,-.15,-.14],[.045,.14,.06],q(2763310));else{for(const o of[1,-1])t.loft([[-.3,.055],[.18,.06],[.34,.008]].map(([r,l])=>({p:[o*.075,0,r],r:[l,l]})),{n:7,x:n,z:[0,1,0],col:r=>q(r?13185068:16052972),cap0:!0,c0:q(2763310),m:[.6,0,0]}),t.tri([o*.12,0,-.3],[o*.22,0,-.34],[o*.13,0,-.1],q(13185068));t.box([0,-.05,0],[.2,.03,.16],q(5914412))}},11,.05),Xn=Math.hypot,Hs=i=>i[Math.floor(Math.random()*i.length)],pi=i=>Math.round(i*100)/100,Ol={steer(i,t,e,n,s,a=!1,o=.5){const r=t-i.pos.x,l=e-i.pos.z,c=Xn(r,l);if(c<o)return i.in.m=0,i.in.run=!1,!0;let h=r/c,f=l/c;const u=this.W.near(i.pos.x+h*1.1,i.pos.z+f*1.1,.55,this._st||=[]);for(const p of u){const g=p.x-i.pos.x,v=p.z-i.pos.z,m=Math.sign(h*v-f*g)||1;h+=f*m*.9,f-=h*m*.9;const d=Xn(h,f)||1;h/=d,f/=d}if(this.W.dist(i.pos.x+h*1.2,i.pos.z+f*1.2)<.5){const p=this.W.nodes[this.W.nearest(i.pos.x,i.pos.z)],g=Xn(p.x-i.pos.x,p.z-i.pos.z)||1;h=(p.x-i.pos.x)/g,f=(p.z-i.pos.z)/g}return i.in.x=h,i.in.z=f,i.in.m=n,i.in.run=a,!1},think(i,t){i.kind==="owner"?this.botOwner(i,t):this.botDog(i,t)},botOwner(i,t){const e=i.b,n=i.team,s=n.dog,a=i.dist(s);if(i.in.run=!1,i.a.mode==="drag"||i.down>0){i.in.m=0;return}if(this.tug&&this.tug.e===s){a>3.4?this.steer(i,s.pos.x,s.pos.z,.7,t):i.in.m=0,i.brace=.2,i.yaw=Ve(i.yaw,Math.atan2(s.pos.x-i.pos.x,s.pos.z-i.pos.z),6,t);return}if(this.duel){const c=this.duel.n;if(this.duel.kind==="race"){this.steer(i,s.pos.x,s.pos.z,1,t,!0,4);return}i.in.m=0,i.yaw=Ve(i.yaw,Math.atan2(c.pos.x-i.pos.x,c.pos.z-i.pos.z),5,t),si("pov",3.4)&&(this.cink(n),this.bubble(i,Hs(["Dělej! Dělej!","Za pivo!","To dáš!","Kousni ho! Ne doopravdy!"]),{pitch:i.def.sex==="f"?1.4:.9}));return}e.talk=(e.talk??6)-t,e.talk<0&&(e.talk=14+Math.random()*14,this.bubble(i,Hs(ne.owner),{pitch:i.def.sex==="f"?1.35:.85})),i.shake===void 0&&this.latchedBy(i)&&(i.shake=0),this.latchedBy(i)&&si("shk",.9)&&i.shake++;const o=this.poops.find(c=>c.tid===n.id&&i.dist(c)<14);if(o&&this.time-o.t>3){this.steer(i,o.pos.x,o.pos.z,.75,t,!1,1)&&(this.bagPoop(o,n),this.bubble(i,"Fuj. Ještě teplý.",{pitch:1.3}));return}if(In[n.m]&&In[n.m].k==="jehla"||this.jeh.some(c=>!c.gone&&i.dist(c)<2.5)){const c=this.jeh.filter(h=>!h.gone&&Math.min(i.dist(h),s.dist(h))<9).sort((h,f)=>i.dist(h)-i.dist(f))[0];if(c){this.steer(i,c.pos.x,c.pos.z,.8,t,!1,.9)&&(this.syringe(c,n),this.bubble(i,Hs(["Fuj, do sáčku s tím.","Další jehla. Krásná rodinná procházka."]),{pitch:i.def.sex==="f"?1.3:.9}));return}}if(!n.on){if(e.fr=(e.fr||0)+t,a<3&&e.fr>9&&!s.run){i.in.m=0,this.setLeash(n,!0),e.fr=0;return}e.fr>9&&si("bc"+n.id,6.5)&&(this.cink(n),this.bubble(i,Hs(["Ke mně!","Kde seš?! Mám pivo!","Ty jeden toulavej!"]),{pitch:i.def.sex==="f"?1.4:.9})),a>13?this.steer(i,s.pos.x,s.pos.z,.8,t,a>30,9):i.in.m=0,i.b.bk=0;return}if(e.fr=0,e.bk>0&&(e.bkT=(e.bkT||0)-t,e.bkT<0&&(e.bk=0),e.bk>=3)){e.bk=0,this.bubble(i,"No tak běž, ty jeden!",{force:1,pitch:i.def.sex==="f"?1.4:.9}),this.setLeash(n,!1);return}if(si("nk"+n.id,9)&&a<5){const c=["parek","rizek"].find(h=>n.inv[h]>0);if(c&&s.fat<.9)this.feedDog(n,c);else{const h=this.shopAt(i);h&&n.money>=60&&(this.earn(n,-30),n.inv.parek=(n.inv.parek||0)+1,this.bubble(i,"Jeden párek pro toho na zemi.",{pitch:1.3})),h==="hospoda"&&n.beer<.5&&(n.beer=1,Jn("nalit",{vol:.5}))}}if(si("si"+n.id,24)&&n.beer>.2&&i.v<2&&this.sip(i),n.tens>.15&&n.r){const c=n.r.ax,h=n.r.az;i.in.x=c,i.in.z=h,i.in.m=Pt(.35+n.tens*.5),e.wait=.8,s.ctl==="me"&&s.run===2&&Math.random()<t*.1&&(i.brace=.6);return}if(e.wait=(e.wait||0)-t,e.wait>0){i.in.m=0;return}if(a>3.2){this.steer(i,s.pos.x,s.pos.z,.55,t,!1,2.4);return}if(e.idle=(e.idle||0)+t,e.idle<5){i.in.m=0;return}const r=this.goal||this.W.poi("hospoda");(!e.path||e.g!==r)&&(e.g=r,e.path=this.W.route(this.W.nearest(i.pos.x,i.pos.z),this.W.nearest(r.x,r.z)),e.i=0);const l=this.W.nodes[e.path[Math.min(e.i,e.path.length-1)]];if(i.dist(r)<9){i.in.m=0;return}this.steer(i,l.x,l.z,.42,t,!1,1.6)&&e.i++,e.idle>14&&(e.idle=0)},botDog(i,t){const e=i.b,n=i.team,s=n.owner,a=i.dist(s),o=this.W;if(i.in.run=!1,i.down>0||this.tug&&this.tug.e===i){i.in.m=0;return}if(i.carry){const m=o.poi("hospoda");i.dist(m)<12&&this.dropHare(i,!0)}if(this.duel){const m=this.duel;if(m.cd>0||m.kind==="eat"){i.in.m=0,m.kind==="eat"&&(i.yaw=Ve(i.yaw,Math.atan2(m.n.pos.x-i.pos.x,m.n.pos.z-i.pos.z),6,t));return}if(m.kind==="race"){const M=o.nodes[m.path[Math.min(this.raceNext(m,i),m.path.length-1)]];this.steer(i,M.x,M.z,1,t,i.tired<.85,.2),i.run===2&&si("rt",.42)&&Math.random()<.55&&(i.combo=Math.min(4,i.combo+1));return}e.sm=(e.sm||1)-t;const d=m.n,_=m.c;d.chg<.55||e.sm>.8?this.steer(i,i.pos.x+(d.pos.z-i.pos.z),i.pos.z-(d.pos.x-i.pos.x),.8,t):this.steer(i,d.pos.x,d.pos.z,1,t,!0,.1),e.sm<0&&(e.sm=1.8),Xn(i.pos.x-_.x,i.pos.z-_.z)>3.9&&this.steer(i,_.x,_.z,1,t);return}const r=this.foodNear(i.pos,n.on?6:12);if(r&&!e.zoom){this.steer(i,r.pos.x,r.pos.z,1,t,!1,.75)&&this.eatFood(r,i);return}if(i.call>0&&!n.on){this.steer(i,s.pos.x,s.pos.z,1,t,a>7,1.7),e.free=0;return}if(e.t=(e.t??8)-t,e.dg=(e.dg??5)-t,i.peeing){i.in.m=0,i.peeT>1.7&&this.peeEnd(i);return}if(e.pt){(this.steer(i,e.pt.x,e.pt.z,.7,t,!1,e.pt.r+.62)||(e.ptT-=t)<0)&&(e.pt=null,i.pee>.15&&this.peeStart(i));return}if(i.a.actn==="poop"){i.in.m=0;return}if(e.zoom>0){e.zoom-=t;const m=e.hare&&!e.hare.carried?e.hare:null;m&&(e.za=Math.atan2(m.pos.x-i.pos.x,m.pos.z-i.pos.z),i.dist(m)<2&&!n.on&&(this.pounce(i,m),e.zoom=0)),i.in.x=Math.sin(e.za),i.in.z=Math.cos(e.za),i.in.m=1,i.in.run=!0,o.dist(i.pos.x+i.in.x*5,i.pos.z+i.in.z*5)<1&&(e.za+=t*5);return}const l=this.nose(i);if(l&&e.dg<0&&l.d<(n.on?9:14)){if(e.sp!==l.s&&(e.sp=l.s,e.dgT=0,this.bubbleQ(i,"ČMUCH!")),e.dgT+=t,e.dgT>14){e.dg=12;return}l.d<1.2?(i.in.m=0,a<8?this.dig(i,t):si("vol",1.6)&&this.bark(i)):this.steer(i,l.s.x,l.s.z,.62,t,!1,.8);return}if(e.t<0){e.t=13+Math.random()*14;const m=Math.random(),d=this.npcs.find(M=>M.type==="hare"&&!M.carried&&i.dist(M)<22),_=o.near(i.pos.x,i.pos.z,7,[]).filter(M=>M.r>.1&&M.h>.8)[0];d&&m<.6?(e.hare=d,e.zoom=3.2,this.bubbleQ(i,"ZAJÍC!"),e.t+=14):i.poo>.55&&m<.8?this.poop(i):_&&i.pee>.3?(e.pt=_,e.ptT=5):m<.5&&this.time>40?(e.hare=null,e.zoom=2.2+Math.random(),e.za=s.yaw+(Math.random()-.5)*1.6,e.t+=16):m<.75?this.bark(i):(i.a.do(Hs(["shake","sniff","sit","howl"]),1.8),i.a.human&&Math.random()<.5&&this.bubble(i,Hs(ne.dogH),{pitch:.65}))}if(!n.on){if(e.wt=(e.wt||0)-t,e.wt<0){e.wt=2.4+Math.random()*3;const m=Math.min(34,8+(this.time-(n.freeT||0))*.9);e.wx=s.pos.x+(Math.random()-.5)*2*m,e.wz=s.pos.z+(Math.random()-.5)*2*m,e.wr=Math.random()<.4}this.steer(i,e.wx,e.wz,.9,t,e.wr&&i.tired<.7,1);return}const c=Math.sin(s.yaw),h=Math.cos(s.yaw),f=Math.sin(this.time*.43+i.ph)*1.5,u=Math.min(3.2,ys[n.lt].len*.62),p=s.pos.x+c*u*.85+h*f,g=s.pos.z+h*u*.85-c*f,v=Xn(p-i.pos.x,g-i.pos.z);s.sp>.3||v>2.4?this.steer(i,p,g,Pt(.12+(s.sp||0)/3.5+(v-.6)*.3,.15,1),t,s.in.run&&v>2.5,.45):i.in.m=0},send(i){this.net&&this.net.peers.size&&this.net.send(i)},sendTeam(i){if(!this.net||i&&i!==this.team0)return;const t=this.team0;this.send({k:"t",id:t.id,d:{money:t.money,lt:t.lt,on:t.on,beer:pi(t.beer),inv:t.inv,ups:t.ups,guns:t.guns,ammo:t.ammo,gun:t.gun,bag:t.bag,m:t.m,mc:t.mc,tags:t.tags,own:t.own}})},netStep(i){const t=this.net;if(!(!t||!t.peers.size)){if(si("ns",[...t.peers.values()].every(e=>t.live(e))?.08:.15)){const e=[];for(const n of this.ents)n.mine&&e.push([n.kind==="dog"?1:0,pi(n.pos.x),pi(n.pos.z),pi(n.yaw),pi(n.v),pi(n.air),pi(n.drunk),pi(n.fat),pi(n.tired||0),n.run|0,pi(Math.max(0,n.down)),n.a.mode==="drag"?1:0,n.a.actn||"",n.trip?n.trip.id:0,n.brace>0?1:0,n.rocket>0?1:0,n.combo|0]);this.send({k:"s",id:this.team0.id,e,b:pi(this.team0.beer)})}if(t.isHost&&si("nn",.17)){const e=[],n=this.ents.filter(s=>!s.mine);if(n.length){for(const s of this.npcs)n.some(a=>a.dist(s)<78)&&e.push([s.i,pi(s.pos.x),pi(s.pos.z),pi(s.yaw),pi(s.v),pi(s.down),pi(s.fat),s.st==="idle"?0:s.st,s.ballT!==void 0?1:0,s.a&&s.a.actn||""]);for(let s=0;s<e.length;s+=16)this.send({k:"n",a:e.slice(s,s+16)})}}}},netMove(i,t){const e=i.net;if(!e)return;e.t+=t;const n=e.x+Math.sin(e.yaw)*e.v*Math.min(e.t,.25),s=e.z+Math.cos(e.yaw)*e.v*Math.min(e.t,.25),a=Xn(n-i.pos.x,s-i.pos.z),o=a>6?1:1-Math.exp(-11*t),r=i.pos.x,l=i.pos.z;i.pos.x+=(n-i.pos.x)*o,i.pos.z+=(s-i.pos.z)*o,i.vx=(i.pos.x-r)/t,i.vz=(i.pos.z-l)/t,i.yaw=Ve(i.yaw,e.yaw,13,t),i.v=zt(i.v,e.v,12,t),i.sp=Math.abs(i.v),i.air=zt(i.air,e.air,14,t),i.pos.y=this.W.height(i.pos.x,i.pos.z),i.down>0&&(i.down-=t),i.a.spin=i.run===1?1:0},npcNet(i,t){const e=i.net;if(i.t+=t,e){e.t+=t;const n=Math.min(e.t,.3),s=e.x+Math.sin(e.yaw)*e.v*n,a=e.z+Math.cos(e.yaw)*e.v*n,o=Xn(s-i.pos.x,a-i.pos.z),r=o>8?1:1-Math.exp(-7*t);i.pos.x+=(s-i.pos.x)*r,i.pos.z+=(a-i.pos.z)*r,i.yaw=Ve(i.yaw,e.yaw,9,t),i.v=zt(i.v,e.v,9,t)}if(i.down>0&&(i.down-=t),i.ballT!==void 0&&(i.ball=(i.ball||0)+i.v*t*2),i.carried){const n=i.carried.a.mouth(pt());i.pos.copy(n)}else i.pos.y=this.W.height(i.pos.x,i.pos.z);if(i.type==="cop"&&this.wanted&&Xn(i.pos.x-this.wanted.e.pos.x,i.pos.z-this.wanted.e.pos.z)<1.4&&this.fine(i,this.wanted.e),i.type==="fet")for(const n of this.ents)n.mine&&!n.trip&&n.dist(i)<1&&this.prick(i,n)},onMsg(i,t,e){const n=t.id&&this.teams.find(a=>a.id===t.id),s=this.teams.find(a=>a.id===i||a.mate===i);if(t.k==="s"){const a=n;if(!a)return;a.owner.ctl==="net"&&t.e.some(o=>!o[0])&&(a.beer=t.b);for(const o of t.e){const r=o[0]?a.dog:a.owner;r.ctl==="net"&&(r.net={x:o[1],z:o[2],yaw:o[3],v:o[4],air:o[5],t:0},r.drunk=o[6],r.fat=o[7],r.tired=o[8],r.run=o[9],r.combo=o[16],o[10]>.2&&r.down<=0&&(r.down=o[10],o[0]?(r.a.tumD=r.a.tumble=o[10],r.a.tumN=1):(r.a.fallT=o[10]+.4,r.a.setMode("stand"),r.a.setMode("fall"))),o[0]||(o[11]?r.a.setMode("drag"):r.a.mode==="drag"&&r.a.setMode("stand"),r.brace=o[14]?.3:0),o[12]!==(r.lact||"")&&(r.lact=o[12],o[12]?r.a.do(o[12],o[12]==="pee"?5:2.2):r.a.actn=null,o[12]==="pee"&&(r.pee=1)),r.trip=o[13]?{id:o[13],t:1}:null,r.rocket=o[15]?.3:0)}return}if(t.k==="t"){const a=n;if(!a)return;const o=t.d,r=o.lt!==a.lt,l=o.on!==a.on;(a===this.team0||s===a)&&(Object.assign(a,{...o,on:a.on}),r&&(a.leash.set(o.lt),a.leash.init=!1),l&&this.setLeash(a,o.on,1),a===this.team0&&(this.ui.money(a.money,0),this.lm!==a.m&&(this.lm=a.m,this.ui.mission(this.mText(),0,""))));return}if(t.k==="n"){for(const a of t.a){const o=this.npcs[a[0]];o&&(o.net={x:a[1],z:a[2],yaw:a[3],v:a[4],t:0},a[5]>.3&&o.down<=0&&o.fall(a[5],0,0),o.fat=a[6],o.st=a[7]||"idle",a[8]&&o.ballT===void 0&&(o.ballT=9),a[8]||(o.ballT=void 0,o.ball=0),o.quad&&o.a&&a[9]&&o.a.actn!==a[9]&&o.a.do(a[9],a[9]==="yoga"?99:2))}return}if(t.k==="x"){const a=this.npcs[t.i];if(!a)return;t.t==="fall"&&a.fall(2.2,t.vx,t.vz),t.t==="hit"&&this.net.isHost&&this.hitBy(a,{id:t.w,vx:t.vx,vz:t.vz,x:a.pos.x,y:a.pos.y+1,z:a.pos.z,by:null}),t.t==="hare"&&s&&(a.carried=s.dog,setTimeout(()=>{a.carried=null,a.pos.copy(a.home)},6e4));return}if(t.k==="shot"){if(this.shot({...t.o,by:0}),t.o.id!=="burt"){const a=this.shots[this.shots.length-1];a.by={rem:1}}return}if(t.k==="poop")return this.addPoop(t.x,t.z,t.s,0,t.tid,t.id);if(t.k==="food")return void this.addFood(t.f,t.x,t.z,0,t.id);if(t.k==="gone"){const a=this.foods.find(r=>r.id===t.id);a&&this.eatFood(a,{},1);const o=this.poops.find(r=>r.id===t.id);o&&(o.m.removeFromParent(),this.poops.splice(this.poops.indexOf(o),1));return}if(t.k==="dug"){const a=this.spots.findIndex(o=>o.id===t.id);a>=0&&this.spots.splice(a,1);return}if(t.k==="ev"&&s){const a=s.dog,o=s.owner;if(t.t==="haf"&&(a.a.do("bark",.55),this.barkAt(a),a.ctl==="net"&&o.ctl==="bot"&&(o.b.bk=(o.b.bk||0)+1,o.b.bkT=4)),t.t==="cink"){const r=o.a.hand("L",pt());Te("cink",{x:r.x,z:r.z}),o.a.clinkT=.5,this.decals.add(o.pos.x,o.pos.z,.5,[1,.78,.25],.8,1.5,{grow:24,ring:1}),s===this.team0&&(a.call=7,a.ctl==="me"&&!s.on&&this.ui.toast("🍺 Slyšíš pivo"))}t.t==="mark"&&(this.marks_||=new Map,this.marks_.set(t.m,s.id),s.marks++),t.t==="drag"&&this.pop("TAŽNEJ PES",o.pos,"#ffd23e"),t.t==="swap"&&s===this.team0&&this.ui.askSwap(e.me.n),t.t==="swapok"&&s===this.team0&&this.swapSeats(),t.t==="duel"&&this.ui.toast("Partner vyzval alfu")}},swapSeats(){const i=this.team0,t=this.me===i.owner?"dog":"owner";i.owner.ctl=t==="owner"?"me":"net",i.dog.ctl=t==="dog"?"me":"net",this.setRole(t),this.info.r=t,this.net.setMe(this.info),this.ui.toast("Role prohozeny")},joinRoom(i,t){this.net=i,this.info=t;const e=this.team0;e.id=i.id,this.syncAt=this.time+2.4},syncTeams(){const i=this.net;if(!i)return;const t=this.info,e=[...i.peers.values()];if(!t.mate&&!t.mt&&!t.set){const n=e.filter(s=>!s.me.mate&&(!s.me.mt||s.me.mt===i.id)&&s.t<i.t0&&s.me.set).sort((s,a)=>s.t-a.t)[0];n&&(t.mate=n.id,t.r=n.me.r==="dog"?"owner":"dog"),t.set=1,i.setMe(t)}if(t.mate){const n=i.peers.get(t.mate);if(n)n.me.mt&&n.me.mt!==i.id?(t.mate=null,i.setMe(t),this.fresh()):this.team0.id!==n.id&&this.adopt(n);else{t.mate=null,this.team0.id=i.id;for(const s of[this.team0.owner,this.team0.dog])s.ctl==="net"&&(s.ctl="bot");i.setMe(t),this.ui.toast("Partner odešel, hraje robot")}}else{const n=e.filter(a=>a.me.mate===i.id).sort((a,o)=>a.t-o.t||(a.id<o.id?-1:1)),s=t.mt&&i.peers.has(t.mt)&&i.peers.get(t.mt).me.mate===i.id?t.mt:n[0]&&n[0].id||null;if(s!==(t.mt||null)){t.mt=s,i.setMe(t);const a=this.team0;if(s){this.role==="both"&&this.setRole("owner");const o=this.me===a.owner?a.dog:a.owner;o.ctl="net",a.mate=s,t.r=this.role,i.setMe(t),this.ui.toast(i.peers.get(s).me.n+" hraje s tebou")}else{for(const o of[a.owner,a.dog])o.ctl==="net"&&(o.ctl="bot");a.mate=null,this.ui.toast("Partner odešel, hraje robot")}}}for(const n of e)if(!n.me.mate&&n.me.set&&n.id!==t.mate){let s=this.teams.find(a=>a.id===n.id);s||(s=this.addTeam({id:n.id,owner:n.me.od,dog:n.me.dd,ol:n.me.ol,dl:n.me.dl}),s.owner.ctl=s.dog.ctl="net"),s.mate=n.me.mt||null,s.name=n.me.n}for(const n of[...this.teams])n!==this.team0&&!i.peers.has(n.id)&&this.removeTeam(n);this.ui.party(this)},adopt(i){const t=this.team0;this.removeTeam(t);let e=this.teams.find(s=>s.id===i.id);e||(e=this.addTeam({id:i.id,owner:i.me.od,dog:i.me.dd,ol:i.me.ol,dl:i.me.dl})),this.team0=e;const n=this.info.r;e.owner.ctl=n==="owner"?"me":"net",e.dog.ctl=n==="dog"?"me":"net",this.setRole(n),this.snap=1,this.ui.toast("Hraješ s: "+i.me.n)},fresh(){const i=this.info,t=this.net,e=this.addTeam({id:t.id,owner:i.od,dog:i.dd,ol:i.ol,dl:i.dl});this.team0=e,this.setRole(i.r==="dog"?"dog":"owner"),this.snap=1}},Ur=3,xf="navoditkuR",vf=100,Sa=Math.max,go=i=>i==="dog"?"owner":"dog",$h=()=>({led:{},got:{},m:0,mc:0,tags:[],lg:0,pub:0}),Go=()=>{try{return JSON.parse(localStorage.getItem(xf)||"{}")||{}}catch{return{}}},zx=()=>{const i=Object.entries(Go()).sort((t,e)=>e[1].t-t[1].t)[0];return i&&Date.now()-i[1].t<90*864e5?{room:i[0],...i[1]}:null},Aa=i=>Sa(0,vf+Object.values(i.led).reduce((t,e)=>t+e[1],0)),_f=["lt","own","ups","guns","ammo","gun","inv","bag"],Fr=i=>Object.fromEntries(_f.map(t=>[t,i[t]])),Dx={crewStart(i,t){const e=Go()[i],n=this.team0;this.cr=e&&e.cr?{...$h(),...e.cr}:$h(),!e&&t&&(this.cr={led:{["s"+this.net.id]:[1,n.money-vf,n.earned||0]},got:{...n.got},m:n.m,mc:n.mc,tags:[...n.tags||[]],lg:n.lg||0,pub:n.pub?1:0}),this.crRoom=i,n.ver=0;for(const s of this.npcs)s.type==="boss"&&(s.beat=0);if(!e&&t){this.crewOut(!0),this.store();return}e&&e.gear?(this.gearSet(n,e.gear),n.ver=e.ver||1):(Object.assign(n,{lt:"klasika",own:{klasika:1},ups:{},guns:{},ammo:{},gun:null,inv:{parek:1},bag:[]}),n.leash.set("klasika")),n.mc=0,this.crewOut(!0)},gearSet(i,t){const e=t.lt&&t.lt!==i.lt;for(const n of _f)t[n]!==void 0&&(i[n]=t[n]);e&&(i.leash.set(i.lt),i.leash.init=!1)},crewOut(i){const t=this.cr,e=this.team0;e.money=Aa(t),e.earned=Object.values(t.led).reduce((n,s)=>n+s[2],0),e.got=t.got,e.m=t.m,e.mc=t.mc,e.tags=t.tags,e.lg=t.lg,e.pub=t.pub;for(const n of this.npcs)n.type==="boss"&&t.tags.includes(n.b.id)&&(n.beat=1);i&&(this.ui.money(e.money,0),this.ui.mission(this.mText(),0,""))},crewIn(){const i=this.cr,t=this.team0;for(const e in t.got)i.got[e]=Sa(i.got[e]||0,t.got[e]);(t.m>i.m||t.m===i.m&&t.mc>i.mc)&&(i.m=t.m,i.mc=t.mc),i.tags=[...new Set([...i.tags,...t.tags||[]])],i.lg=Sa(i.lg,t.lg||0),i.pub=t.pub||i.pub?1:0,t.tags=i.tags,t.got=i.got},crewMerge(i,t){const e=this.cr,n=this.team0;if(!e||!i||!i.led)return;this.crewIn();const s=Aa(e),a=e.pub,o=e.m,r=e.tags.length;for(const c in i.led){const h=i.led[c];c!==this.net.id&&Array.isArray(h)&&(!e.led[c]||e.led[c][0]<h[0])&&(e.led[c]=h)}for(const c in i.got||{})e.got[c]=Sa(e.got[c]||0,i.got[c]);(i.m>e.m||i.m===e.m&&i.mc>e.mc)&&(e.m=i.m,e.mc=i.mc),e.tags=[...new Set([...e.tags,...i.tags||[]])],e.lg=Sa(e.lg,i.lg||0),e.pub=e.pub||i.pub?1:0,this.crewOut();const l=n.money-s;l&&(this.ui.money(n.money,l,l>0&&Math.abs(l)>=10?t:null),l>=25&&Te("mince",{vol:.3})),e.m>o&&(Te("ukol",{vol:.6}),this.ui.toast("Parta splnila úkol"),this.ui.mission(this.mText(),0,"")),e.tags.length>r&&this.ui.toast(`${t} porazil alfu. Známek ${e.tags.length} ze 3`),e.pub&&!a&&this.win(),(l||e.m>o||e.tags.length>r||e.pub!==a)&&this.store()},earn(i,t,e,n){if(!this.cr)return Oi.earn.call(this,i,t,e,n);if(!t||i!==this.team0)return;this.crewIn();const s=this.cr,a=s.led[this.net.id]||=[0,0,0],o=t<0?-Math.min(-t,Aa(s)):t;a[0]++,a[1]+=o,t>0&&(a[2]+=t),this.crewOut(),this.ui.money(i.money,o,e),(!n||t>20)&&Te("mince",{vol:.5}),this.save()},prog(i,t){Oi.prog.call(this,i,t),this.cr&&i===this.team0&&In[i.m]&&(this.crewIn(),this.crDirty??=this.time+.5)},save(){if(!this.cr)return Oi.save.call(this);const i=this.team0;i.ver=(i.ver||0)+1,this.crewIn(),this.crDirty??=this.time+.35,this.store()},store(){clearTimeout(this.sr_),this.sr_=setTimeout(()=>{if(this.cr)try{const i=Go(),t=this.team0,e=this.net;i[this.crRoom]={t:Date.now(),n:e?[...e.peers.values()].map(s=>s.me.n).slice(0,5):[],cr:this.cr,ver:t.ver||0,gear:Fr(t)};const n=Object.entries(i).sort((s,a)=>a[1].t-s[1].t).slice(6);for(const[s]of n)delete i[s];localStorage.setItem(xf,JSON.stringify(i))}catch{}},500)},sendTeam(i){if(!this.net||i&&i!==this.team0)return;const t=this.team0;this.send({k:"t",id:t.id,d:{...Fr(t),on:t.on,beer:Math.round(t.beer*100)/100,ver:t.ver||0}})},setLeash(i,t,e){const n=i.on;this.leash0(i,t,1),!e&&i===this.team0&&i.on!==n&&(i.ver=(i.ver||0)+1,this.sendTeam(i))},netStep(i){Ol.netStep.call(this,i),this.crewStep()},crewStep(){!this.cr||!this.net||!this.net.peers.size||(this.crDirty!==void 0&&this.time>this.crDirty||si("crw",4))&&(this.crDirty=void 0,this.crewIn(),this.send({k:"c",c:this.cr}),this.sendTeam())},joinRoom(i,t){this.net=i,this.info=t;const e=this.team0;e.id=i.id,this.syncAt=this.time+(t.set?.2:1.2),this.seatT=this.time,this.soloOut(),this.crewStart(i.room,t.seed)},soloState(){const i=this.team0;return{money:i.money,ups:i.ups,own:i.own,lt:i.lt,bag:i.bag,got:i.got,guns:i.guns,ammo:i.ammo,m:i.m,tags:i.tags,lg:i.lg,pub:i.pub,inv:i.inv,earned:i.earned}},soloOut(){if(clearTimeout(this.sv),this.solo_)try{localStorage.setItem("navoditku1",JSON.stringify(this.soloState()))}catch{}this.solo_=0},soloIn(){const i=this.team0,t=this.load()||{};Object.assign(i,{money:t.money??100,ups:t.ups||{},own:t.own||{klasika:1},bag:t.bag||[],got:t.got||{},guns:t.guns||{},ammo:t.ammo||{},gun:null,m:Math.min(t.m||0,9),mc:0,tags:t.tags||[],lg:t.lg||0,pub:t.pub||0,inv:t.inv||{parek:1},earned:t.earned||0,lt:t.lt||"klasika"}),i.leash.set(i.lt),i.leash.init=!1;for(const e of this.npcs)e.type==="boss"&&(e.beat=i.tags.includes(e.b.id)?1:0);this.solo_=1},seats(){const i=this.net;return this.info,[...i.peers.values()].filter(t=>t.me.set&&!t.me.mate).sort((t,e)=>t.t-e.t||(t.id<e.id?-1:1)).map(t=>({p:t,id:t.id,t:t.t,free:t.me.mt&&t.me.mt!==i.id&&i.peers.has(t.me.mt)?null:go(t.me.r==="both"?"owner":t.me.r)}))},syncTeams(){const i=this.net;if(!i)return;const t=this.info,e=a=>{this.syncAt=this.time+a},n=this.seats();if(!t.set){if(!i.online&&this.time-this.seatT<12||!n.length&&this.time-this.seatT<4)return e(.4);const a=t.w||"any",o=n.length<Ur,r=c=>n.find(h=>h.free&&(!c||h.free===c));let l=null;if(a==="any"?l=r():a==="dog"?l=r("dog")||(o?null:r()):l=o?null:r("owner")||r(),l)t.mate=l.id,t.r=l.free,a!=="any"&&a!=="both"&&a!==l.free&&this.ui.toast(l.free==="dog"?"Páníčci jsou plný, jsi pes":"Volný je jen páníček");else if(o)t.mate=null,t.r=a==="any"?"owner":a,this.role!==t.r&&this.setRole(t.r);else return this.full();t.set=1,i.setMe(t),e(.6)}if(t.mate){const a=i.peers.get(t.mate);if(!a)this.takeOver();else{if(!a.me.set||a.me.mate||a.me.mt&&a.me.mt!==i.id)return t.mate=null,t.set=0,i.setMe(t),this.team0.id!==i.id&&this.fresh(),e(.3);this.team0.id!==a.id&&this.adopt(a),a.me.r!=="both"&&t.r!==go(a.me.r)&&(t.r=go(a.me.r),this.seat(t.r),i.setMe(t))}}else if(this.lost&&!t.mt&&n.some(a=>a.id===this.lost&&a.free)){const a=n.find(o=>o.id===this.lost);return this.lost=null,t.mate=a.id,t.r=a.free,i.setMe(t),e(.1)}else{const a={t:i.t0,id:i.id};if(n.filter(c=>c.t<a.t||c.t===a.t&&c.id<a.id).length>=Ur)return t.set=0,t.mt=null,i.setMe(t),e(.3);const r=[...i.peers.values()].filter(c=>c.me.mate===i.id).sort((c,h)=>c.t-h.t||(c.id<h.id?-1:1)),l=t.mt&&r.some(c=>c.id===t.mt)?t.mt:r[0]?r[0].id:null;if(l!==(t.mt||null)){t.mt=l;const c=this.team0;if(l)this.role==="both"&&this.setRole("owner"),(this.me===c.owner?c.dog:c.owner).ctl="net",t.r=this.role,this.ui.toast(i.peers.get(l).me.n+" hraje s tebou"),Te("ukol"),this.crDirty=this.time;else{for(const h of[c.owner,c.dog])h.ctl==="net"&&(h.ctl="bot");this.ui.toast("Parťák odešel, hraje robot")}i.setMe(t)}}const s=new Set;for(const a of this.seats().slice(0,Ur)){if(s.add(a.id),a.id===t.mate)continue;let o=this.teams.find(r=>r.id===a.id);o||(o=this.addTeam({id:a.id,owner:a.p.me.od,dog:a.p.me.dd,ol:a.p.me.ol,dl:a.p.me.dl}),o.owner.ctl=o.dog.ctl="net",this.sendTeam())}for(const a of[...this.teams])a!==this.team0&&!s.has(a.id)&&this.removeTeam(a);for(const a of this.teams)a.mate=a.id===i.id?t.mt:a===this.team0?null:i.peers.get(a.id)?.me.mt||null,this.cast(a);this.ui.party(this)},pair(i){const t=this.net;if(!t)return null;const e=i===this.team0,n=this.info,s=i.id===t.id?n:t.peers.get(i.id)?.me;if(!s)return null;const a=e&&n.mate?t.id:s.mt,o=a===t.id?n:a?t.peers.get(a)?.me:null,r=s.r==="dog"?"dog":"owner";return{lead:s,mate:o&&o.mate===i.id?o:null,lr:r}},cast(i){const t=this.pair(i);if(!t)return;const e=t.mate&&t.lr==="dog"?t.mate:t.lead,n=t.mate&&t.lr!=="dog"?t.mate:t.lead;(i.od!==e.od||i.ol!==e.ol||i.dd!==n.dd||i.dl!==n.dl)&&(Object.assign(i,{od:e.od,ol:e.ol,dd:n.dd,dl:n.dl}),this.recast(i))},nameOf(i){const t=this.net&&this.pair(i.team);if(!t||i===this.me)return null;const e=i.kind===t.lr?t.lead:t.mate;return e&&e!==this.info?e.n:null},seat(i){const t=this.team0;t.owner.ctl=i==="owner"?"me":"net",t.dog.ctl=i==="dog"?"me":"net",this.setRole(i)},adopt(i){const t=this.team0;this.removeTeam(t);let e=this.teams.find(n=>n.id===i.id);e||(e=this.addTeam({id:i.id,owner:i.me.od,dog:i.me.dd,ol:i.me.ol,dl:i.me.dl})),this.team0=e,e.ver=-1,this.crewOut(!0),this.seat(this.info.r),this.snap=1,this.ui.toast("Hraješ s: "+i.me.n),Te("ukol")},fresh(){const i=this.info,t=this.net,e=this.team0,n=this.addTeam({id:t.id,owner:i.od,dog:i.dd,ol:i.ol,dl:i.dl});e&&e.id!==t.id&&this.gearSet(n,Fr(e)),this.team0=n,n.ver=0,this.crewOut(!0),this.setRole(i.r==="dog"?"dog":"owner"),this.snap=1},takeOver(){const i=this.info,t=this.net,e=this.team0;this.lost=i.mate,i.mate=null,i.mt=null,i.set=1,e.id=t.id;for(const n of[e.owner,e.dog])n.ctl==="net"&&(n.ctl="bot");t.setMe(i),this.ui.toast("Parťák odešel, hraje robot")},full(){this.ui.toast("Park je plnej: 3 dvojice, 6 lidí. Hraješ sám."),this.leave()},leave(){const i=this.net;this.net=null,this.cr=null,this.info=null,i&&i.close();for(const e of[...this.teams])e!==this.team0&&this.removeTeam(e);const t=this.team0;t.id="me";for(const e of[t.owner,t.dog])e.ctl==="net"&&(e.ctl="bot");this.soloIn(),this.ui.money(t.money,0),this.setRole(this.role),this.ui.mission(this.mText(),0,""),this.onLeave&&this.onLeave()},challenge(i){if(this.net&&this.team0.dog.ctl==="net"){this.send({k:"ev",t:"duelgo",i:i.i}),this.ui.toast("Pes jde do toho. Povzbuzuj cinkáním!");return}Oi.challenge.call(this,i)},league(i,t){if(this.net&&this.team0.dog.ctl==="net"){this.send({k:"ev",t:"liga",i,bet:t}),this.ui.toast("Pes nastupuje");return}Oi.league.call(this,i,t)},setSpot(i,t,e){Oi.setSpot.call(this,i,t,e),this.net&&i===this.team0&&i.owner.ctl==="net"&&this.send({k:"ev",t:"spot",x:t,z:e})},swapSeats(i){const t=i||go(this.role);this.info.r===t&&this.role===t||(this.info.r=t,this.seat(t),this.net.setMe(this.info),this.ui.toast("Role prohozený"))},onMsg(i,t,e){const n=this.team0;if(t.k==="c")return this.crewMerge(t.c,e.me.n);if(t.k==="t"){const s=this.teams.find(o=>o.id===t.id);if(!s)return;const a=t.d;if(s===n){if((a.ver||0)<=(s.ver??-1))return;s.ver=a.ver}this.gearSet(s,a),a.on!==void 0&&a.on!==s.on&&this.leash0(s,a.on,1),s.owner.ctl==="net"&&a.beer!==void 0&&(s.beer=a.beer),s===n&&this.store();return}if(t.k==="ev"&&t.t==="swapok"){(this.info.mate||this.info.mt)===i&&this.swapSeats(t.r);return}if(t.k==="ev"&&t.t==="tug"){(this.info.mate||this.info.mt)===i&&(this.helpT=t.on?this.time+30:0,t.on&&this.ui.toast("Pes táhne! Ťukej POMOZ"));return}if(t.k==="ev"&&t.t==="pull"){const s=this.tug;s&&(this.info.mate||this.info.mt)===i&&(s.p=Math.min(1,s.p+.035),s.w=Math.min(.36,s.w+.008),Te("bongo",{p:.7+s.p,vol:.4}));return}if(t.k==="ev"&&["duelgo","liga","spot"].includes(t.t)){if((this.info.mate||this.info.mt)!==i)return;if(t.t==="duelgo"){const s=this.npcs[t.i];s&&!s.beat&&n.dog.ctl==="me"&&Oi.challenge.call(this,s)}else t.t==="liga"?n.dog.ctl==="me"&&Oi.league.call(this,t.i,t.bet):(Oi.setSpot.call(this,n,t.x,t.z),this.snap=1);return}return Ol.onMsg.call(this,i,t,e)},startTug(i,t){const e=this.tug;Oi.startTug.call(this,i,t),!e&&this.tug&&this.net&&i.team===this.team0&&i.team.owner.ctl==="net"&&this.send({k:"ev",t:"tug",on:1})},tugStep(i){const t=this.tug;Oi.tugStep.call(this,i),t&&!this.tug&&this.net&&t.e.team===this.team0&&this.send({k:"ev",t:"tug",on:0})},findAct(i){return this.net&&this.helpT>this.time&&i===this.team0.owner&&this.team0.dog.ctl==="net"?{i:"💪",n:"POMOZ",f:()=>{this.send({k:"ev",t:"pull"}),Te("bongo",{vol:.5}),i.brace=.3,this.helpT=Math.max(this.helpT,this.time+2)}}:Oi.findAct.call(this,i)}},fs=Math.hypot,Or=i=>i[Math.floor(Math.random()*i.length)],xo=new Kt,Kh=new Ce,Ix=pt(),Br=pt(),Yh=pt(0,1,0),Nx=new Ce,Gs=20,Ux={places(){if(this.pl_)return this.pl_;const i=this.W,t=S=>i.poi(S),e=S=>this.npcs.find(A=>A.type===S),n=[],s=(S,A,y,x,b,R)=>n.push({id:S,i:A,name:y,x,z:b,big:R}),a=t("hospoda");s("hospoda","🍺","Hospoda Parukářka",a.x,a.z,1);const o=t("voditka"),r=t("parky2"),l=t("parky");s("voditka","🪢","Vodítka a kanóny",o.x,o.z,1),s("parky2","🌭","Párky u louky",r.x,r.z,1),s("parky","🌭","Párky u Milana",l.x,l.z);const c=e("bookie");c&&s("liga","🏆","Psí liga",c.home.x,c.home.z,1);for(const S of this.npcs)S.type==="boss"&&s("alfa_"+S.b.id,"👑",S.b.name,S.home.x,S.home.z,1);s("bouda","💉","Bouda, feťáci",115,56,1);const h=e("joga");h&&s("joga","🧘","Jóga",h.home.x,h.home.z);const f=e("holub");f&&s("holub","🕊️","Paní s holubama",f.home.x,f.home.z);const u=e("work");u&&s("dira","🚧","Parta s dírou",u.home.x,u.home.z);const p=e("statue");p&&s("socha","🗽","Zlatá socha",p.home.x,p.home.z);const g=e("grill");g&&s("gril","🔥","Grily",g.home.x,g.home.z);const v=e("tour");v&&s("tour","🎩","Beer tour",v.home.x,v.home.z);const m=t("brana");s("brana","⛩️","Brána na kopci",m.x,m.z,1);const d=t("kryt");s("kryt","🚪","Kryt",d.x,d.z);const _=t("skluzavka");_&&s("skluz","🛝","Hřiště",_.x,_.z),i.info.fountains.forEach((S,A)=>s("font"+A,"⛲","Fontána",S[0],-S[1]));const M=t("start");return s("start","🚩","Vchod",M.x,M.z),this.pl_=n},place_(i){return this.places().find(t=>t.id===i)},setWay(i){this.wp=i?{x:i.x,z:i.z,i:i.i||"📍",name:i.name||"Značka",id:i.id}:null,this.trT=0,Te("klik"),i&&this.ui.toast("Sleduj tlapky: "+this.wp.name)},way(){if(this.duel)return null;if(this.wp)return this.wp;const i=this.goal;if(!i)return null;const t=this.gw_||={};return t.x=i.x,t.z=i.z,t.i=this.goalI||"🎯",t.name=this.goalN||"Cíl úkolu",t.goal=1,t},missions(i){if(!si("mis",.3))return;const t=this.team0,e=In[t.m],n=(s,a)=>{const o=this.place_(s);o&&(this.goal=pt(o.x,0,o.z),this.goalI=a||o.i,this.goalN=o.name)};if(this.goal=null,!!e){if(e.at){n(e.at);const s=this.W.poi(e.at);!(this.info&&this.info.mate)&&t.owner.dist(s)<e.n&&t.dog.dist(s)<e.n+10&&this.missionDone();return}if(e.k==="liga")n("liga");else if(e.k==="jehla")n("bouda","🧤");else if(e.k==="zajic")if(t.dog.carry)n("hospoda");else{let s=null,a=1e9;for(const o of this.npcs)if(o.type==="hare"&&!o.carried){const r=t.dog.dist(o);r<a&&(a=r,s=o)}s&&(this.goal=pt(s.pos.x,0,s.pos.z),this.goalI="🐇",this.goalN="Zajíc")}else if(e.k==="win"){const s=this.npcs.find(a=>a.type==="boss"&&!a.beat);n(s?"alfa_"+s.b.id:"hospoda")}}},guideStep(i){const t=this.paused?null:this.way(),e=this.me;if(!this.paw){const a=be(o=>{const r=q(16756767),l=[0,1.1,0],c=(h,f,u,p=6)=>{for(let g=0;g<p;g++){const v=g/p*6.2832,m=(g+1)/p*6.2832;o.tri([h,0,f],[h+Math.sin(v)*u,0,f+Math.cos(v)*u],[h+Math.sin(m)*u,0,f+Math.cos(m)*u],r,void 0,l)}};c(0,-.03,.115,7),c(-.115,.085,.045),c(-.042,.135,.048),c(.042,.135,.048),c(.115,.085,.045)},9);this.paw=new es(a,ye({ns:"60.",wrap:".9"}),Gs),this.paw.frustumCulled=!1,this.scene.add(this.paw),this.tr=[]}const n=t?fs(t.x-e.pos.x,t.z-e.pos.z):0;if(t&&this.wp&&n<7){this.pop("JSI TU",e.a.headTop(pt()),"#ffd23e"),Te("bod"),this.wp=null,this.paw.visible=!1;return}if(!t||n<9){this.paw.visible=!1;return}if(this.paw.visible=!0,(this.trT=(this.trT||0)-i)<0||this.trX!==t.x){this.trT=1.1,this.trX=t.x;const a=this.W,r=[...a.route(a.nearest(e.pos.x,e.pos.z),a.nearest(t.x,t.z)).map(_=>a.nodes[_]).map(_=>[_.x,_.z]),[t.x,t.z]];let l=0,c=0,h=1e9;for(let _=0;_<Math.min(6,r.length-1);_++){const[M,S]=r[_],[A,y]=r[_+1],x=(A-M)**2+(y-S)**2||1,b=Pt(((e.pos.x-M)*(A-M)+(e.pos.z-S)*(y-S))/x),R=fs(M+(A-M)*b-e.pos.x,S+(y-S)*b-e.pos.z);R<h-.01&&(h=R,l=_,c=b)}let f=0;for(let _=l;_<r.length-1;_++)f+=fs(r[_+1][0]-r[_][0],r[_+1][1]-r[_][1])*(_===l?1-c:1);this.wayLen=f+h;const u=[],p=1.45;let g=r[l][0]+(r[l+1][0]-r[l][0])*c,v=r[l][1]+(r[l+1][1]-r[l][1])*c,m=l+1,d=1.2;if(h>3.5){const _=Math.floor(h/p);for(let M=1;M<_&&u.length<Gs;M++)u.push([e.pos.x+(g-e.pos.x)*M/_,e.pos.z+(v-e.pos.z)*M/_,Math.atan2(g-e.pos.x,v-e.pos.z)])}for(;m<r.length&&u.length<Gs;){const[_,M]=r[m],S=fs(_-g,M-v);if(S<d){d-=S,g=_,v=M,m++;continue}g+=(_-g)/S*d,v+=(M-v)/S*d,d=p,u.push([g,v,Math.atan2(_-g,M-v)])}this.tr=u}const s=(a,o)=>this.W.height(a,o);for(let a=0;a<Gs;a++){const o=this.tr[a];if(!o){xo.makeScale(0,0,0),this.paw.setMatrixAt(a,xo);continue}const r=a%2?.26:-.26,l=o[0]+Math.cos(o[2])*r,c=o[1]-Math.sin(o[2])*r,h=.4;Br.set(s(l-h,c)-s(l+h,c),.8,s(l,c-h)-s(l,c+h)).normalize(),Kh.setFromUnitVectors(Yh,Br).multiply(Nx.setFromAxisAngle(Yh,o[2]));const f=.72+.55*Math.max(0,Math.sin(this.time*5-a*.75)),u=Pt((fs(l-e.pos.x,c-e.pos.z)-.9)/1.2);xo.compose(Ix.set(l,s(l,c)+.07,c),Kh,Br.setScalar(2*f*u*(a>Gs-5?(Gs-a)/5:1)+1e-4)),this.paw.setMatrixAt(a,xo)}this.paw.instanceMatrix.needsUpdate=!0},nextGun(i){const t=this.team0,e=[null,...["burt","knedlik","hovno","wapka"].filter(n=>t.guns[n])];e.length<2||this.setGun(e[(e.indexOf(t.gun)+i+e.length)%e.length])},pickGun(i){const t=this.team0,e=["burt","knedlik","hovno","wapka"].filter(n=>t.guns[n]);i<e.length&&this.setGun(t.gun===e[i]?null:e[i])},setGun(i){const t=this.team0;if(t.gun===i||this.role==="dog")return;t.gun=i,i||(t.owner.a.clink=0),Te("klik");const e=Ea.find(n=>n.id===i);this.ui.toast(e?`${e.n}, náboje ${Math.ceil(t.ammo[i]||0)}`:"Zbraň schovaná"),this.save()},director(i){if(this.paused||this.duel||this.tug||this.net&&!this.net.isHost)return;this.dT=(this.dT??30)-i;const t=this.seen_||={};if(si("dsee",1))for(const r of this.npcs)r.a&&this.ents.some(l=>l.dist(r)<15)&&(t[r.type==="dog"&&r.o.mops?"mops":r.type]=this.time);if(this.dT>0)return;this.dT=30+Math.random()*22;const e=Or(this.teams),n=e.owner;if(!n)return;const s=r=>this.ents.every(l=>l.dist(r)>48),a=r=>this.time-(t[r]??-400)+Math.random()*60,o=[["fet",a("fet")*1.35],["mops",a("mops")],["kuryr",a("kuryr")],["hare",a("hare")*.9],["smecka",a("smecka_")*.8],["runner",a("runner")*.8]].sort((r,l)=>l[1]-r[1]);for(const[r]of o)if(this.send_(r,n,s)){r==="smecka"&&(t.smecka_=this.time);return}},spotNear(i,t,e){const n=this.cam.yaw;for(let s=0;s<40;s++){const a=n+Math.PI+(Math.random()-.5)*(s<20?2.6:6.2),o=t+Math.random()*(e-t),r=i.pos.x+Math.sin(a)*o,l=i.pos.z+Math.cos(a)*o;if(this.W.dist(r,l)>1.2&&!this.W.near(r,l,.8,[]).length)return{x:r,z:l}}return null},send_(i,t,e){const n=this.npcs,s=(a,o)=>{a.pos.set(o.x,this.W.height(o.x,o.z),o.z),a.v=0,a.down=0,a.a&&a.a.pos.copy(a.pos)};if(i==="fet"){const a=n.filter(r=>r.type==="fet");if(!a.every(e)||a.some(r=>r.st==="beer"))return 0;const o=this.spotNear(t,21,27);return o?(a.forEach((r,l)=>{s(r,{x:o.x+l*1.3,z:o.z+l*.6}),r.home.set(o.x,0,o.z),r.st="idle",r.tgt=t,r.hT=34}),setTimeout(()=>{a[0].say(["Hele, čerstvý maso.","Šéfe, nemáš pětku? A žílu?","Ten pes vypadá klidně. To spravíme."],{force:1}),Jn("kasel",{x:o.x,z:o.z,vol:.8})},900),this.ui.toast("Pepa s Rudou tě zmerčili 💉"),1):0}if(i==="mops"){const a=n.find(r=>r.o.mops);if(!a||!e(a))return 0;const o=this.spotNear(t,11,15);return o?(s(a,o),a.home.set(o.x,0,o.z),a.cool=0,a.latch=null,a.rush=t,1):0}if(i==="kuryr"){const a=n.find(f=>f.type==="kuryr");if(!a||!e(a))return 0;const o=this.W,r=o.nearest(t.pos.x,t.pos.z),l=o.nodes.map((f,u)=>[u,fs(f.x-t.pos.x,f.z-t.pos.z)]).filter(f=>f[1]>34&&f[1]<50);if(!l.length)return 0;const c=Or(l)[0],h=o.route(c,r);return h.length<2?0:(s(a,o.nodes[c]),a.st="idle",a.robbed=!1,a.pth=h.slice(1),a.cool=0,1)}if(i==="runner"){const a=n.find(f=>f.type==="runner");if(!a||!e(a))return 0;const o=this.W,r=o.nearest(t.pos.x,t.pos.z),l=o.nodes.map((f,u)=>[u,fs(f.x-t.pos.x,f.z-t.pos.z)]).filter(f=>f[1]>30&&f[1]<46);if(!l.length)return 0;const c=Or(l)[0],h=o.route(c,r);return h.length<2?0:(s(a,o.nodes[c]),a.pth=h.slice(1),a.cool=2,1)}if(i==="hare"){const a=n.filter(r=>r.type==="hare"&&!r.carried).find(e);if(!a)return 0;const o=this.spotNear(t,15,21);return o?(s(a,o),a.home.set(o.x,0,o.z),a.fl=0,1):0}if(i==="smecka"){const a=n.filter(r=>r.type==="dog"&&!r.o.mops&&!r.pet&&!r.master&&e(r)).slice(0,3);if(a.length<2)return 0;const o=this.spotNear(t,22,28);return o?(a.forEach((r,l)=>{s(r,{x:o.x+l,z:o.z}),r.home.set(o.x,0,o.z),r.pack=t.team.dog,r.packT=26,this.barkAt(r)}),1):0}return 0}},Ge=Math.hypot,jh=i=>i[Math.floor(Math.random()*i.length)],{fx:Xe,sample:Hr,every:nn}=pf,Zh=(i,t)=>of(Zn.find(e=>e.id===i)||Zn[0],t),Jh=(i,t)=>{const e=af.find(s=>s.id===i);if(e)return of(e,t);const n=zl.find(s=>s.id===i)||zl[0];return{breed:n.breed,name:n.name}};class Qh{constructor(t,e,n,s){this.g=t,this.kind=e,this.def=n,this.team=s,this.pos=pt(),this.yaw=0,this.v=0,this.vx=this.vz=0,this.in={x:0,z:0,m:0,run:!1},this.drunk=0,this.fat=0,this.tired=0,this.combo=0,this.run=0,this.down=0,this.ctl="bot",this.ph=Math.random()*9,this.pee=.35,this.poo=.2,this.air=0,this.vy=0,this.trip=null,this.b={},this.a=e==="owner"?new ac(n):new oc(n),this.a.beer=e==="owner",t.scene.add(this.a.mesh),this.a.onStep=(a,o)=>t.step(this,a,o),this.sizeR=e==="owner"?.27:n.breed?.26:.34}fwd(t=1){return pt(this.pos.x+Math.sin(this.yaw)*t,this.pos.y,this.pos.z+Math.cos(this.yaw)*t)}dist(t){const e=t.pos||t;return Ge(this.pos.x-e.x,this.pos.z-e.z)}get mine(){return this.ctl!=="net"}}class cc{constructor(t,e,n){this.gfx=t,this.W=e,this.ui=n,this.scene=t.scene,this.teams=[],this.ents=[],this.npcs=[],this.time=0,this.parts=new dx(this.scene,fi.level?260:140),this.decals=new gx(this.scene),this.foods=[],this.poops=[],this.shots=[],this.jeh=[],this.cam={yaw:0,pitch:.16,d:4.4,p:pt(),t:pt(),free:0,sh:0,k:0},this.fxv={drunk:0,trip:0,fade:0,rays:1},this.obs=[],this.hits=0,this.wanted=null,this.paused=!0,this.frameN=0,this.id=1,Ri.height=(s,a)=>e.height(s,a)}get lt(){return this.me&&this.me.team}addTeam(t){const e={id:t.id,od:t.owner,dd:t.dog,ol:t.ol||0,dl:t.dl||0,lt:t.lt||"klasika",on:!0,beer:1,money:t.money??100,inv:{parek:1},ups:{},bag:[],got:{},guns:{},ammo:{},gun:null,m:0,mc:0,marks:0,L:null,tens:0,earned:0};return e.owner=new Qh(this,"owner",Zh(t.owner,e.ol),e),e.dog=new Qh(this,"dog",Jh(t.dog,e.dl),e),e.leash=new Bh(this.scene,e.lt),e.mug=sf(),this.scene.add(e.mug),this.teams.push(e),this.ents.push(e.owner,e.dog),this.place(e),e}place(t,e=this.W.poi("start"),n=this.teams.indexOf(t)){t.owner.pos.set(e.x-n*1.6,0,e.z-n%2*1.2),t.dog.pos.set(e.x-1.6-n*1.6,0,e.z-.6-n%2*1.2);for(const s of[t.owner,t.dog])s.yaw=-Math.PI/2+.1,s.pos.y=this.W.height(s.pos.x,s.pos.z),s.v=s.vx=s.vz=0,s.a.lastYaw=s.yaw;t.leash.init=!1}removeTeam(t){for(const e of[t.owner,t.dog])e.a.dispose(),this.ents.splice(this.ents.indexOf(e),1);t.leash.clear(),t.mug.removeFromParent(),this.teams.splice(this.teams.indexOf(t),1)}recast(t){for(const e of["owner","dog"]){const n=t[e];n.a.dispose(),n.def=e==="owner"?Zh(t.od,t.ol):Jh(t.dd,t.dl),n.a=e==="owner"?new ac(n.def):new oc(n.def),n.a.beer=e==="owner",this.scene.add(n.a.mesh),n.a.onStep=(s,a)=>this.step(n,s,a),n.a.pos.copy(n.pos),n.a.yaw=n.a.lastYaw=n.yaw,n.sizeR=e==="owner"?.27:n.def.breed?.26:.34}}world(){this.npcs=Rx(this),this.addBosses(),this.seed(77);const t=xn(5),e=[115,56];for(let n=0;n<7;n++){const s=jn("jehla",this.scene),a=t()*6.28,o=5+t()*14;s.position.set(e[0]+Math.sin(a)*o,0,e[1]+Math.cos(a)*o),this.W.dist(s.position.x,s.position.z)<1&&s.position.set(e[0]+6+n,0,e[1]-9),s.position.y=this.W.height(s.position.x,s.position.z)+.03,s.rotation.set(1.5,a,0),s.scale.setScalar(1.8),this.jeh.push({pos:s.position,m:s})}}setRole(t){const e=this.team0;this.role=t,e.owner.ctl!=="net"&&(e.owner.ctl=t==="dog"?"bot":"me"),e.dog.ctl!=="net"&&(e.dog.ctl=t==="owner"?"bot":"me"),this.me=t==="dog"?e.dog:e.owner;for(const n of[e.owner,e.dog])n.in.m=0,n.in.run=!1,n.run=0;this.ui.role(t),this.tug=null,this.cam.free=0,this.cam.yaw=this.me.yaw,this.sendTeam()}update(t){if(t=Math.min(t,.05),this.time+=t,this.frameN++,this.ui,!this.paused){this.input(t);for(const a of this.ents)a.ctl==="bot"?this.think(a,t):a.ctl==="net"&&this.netMove(a,t)}for(const a of this.ents)a.mine&&(a.kind==="owner"?this.moveOwner(a,t):this.moveDog(a,t)),this.needs(a,t);for(const a of this.teams)this.leashStep(a,t);this.npcStep(t),this.shotStep(t),this.tugStep(t),this.duelStep(t),this.extra&&this.extra.update(t);for(const a of this.teams)a.dog.mine&&this.peeStep(a.dog,t),a.dog.call=Math.max(0,(a.dog.call||0)-t),a.owner.mine&&this.recall(a);this.pigeons&&this.pigeons.update(t),this.paused||(this.missions(t),this.context(t)),this.director(t),this.guideStep(t),this.netStep(t);const e=this.me;for(const a of this.ents)this.pose(a,t);for(const a of this.teams)this.drawLeash(a,t);this.camera(t),this.seeThrough(t);let n=0;const s=Ot.uPush.value;for(const a of this.ents)n<6&&a.dist(e)<24&&s[n++].set(a.pos.x,a.pos.y,a.pos.z,a.kind==="dog"?.75:.45);for(;n<6;)s[n++].set(0,-999,0,0);this.parts.update(t),this.decals.update(t),this.ambient(t)}input(t){const e=this.ui.in,n=this.cam,s=Math.sin(n.yaw),a=Math.cos(n.yaw),o=(r,l,c,h)=>{const f=Math.min(1,Ge(l,c));r.in.m=f<.12?0:f;const u=s*c-a*l,p=a*c+s*l,g=Ge(u,p)||1;r.in.x=u/g,r.in.z=p/g,r.in.run=h};if(this.role==="both"){const r=this.team0;o(r.owner,e.x,e.y,!1),e.m1>.97&&(r.owner.in.run=e.edge1),o(r.dog,e.x2,e.y2,e.run)}else o(this.me,e.x,e.y,e.run);n.yaw-=e.dx*.0052,n.pitch=Pt(n.pitch+e.dy*.004,-.35,1.1),Math.abs(e.dx)+Math.abs(e.dy)>.4&&(n.free=1.6),e.dx=e.dy=0}moveOwner(t,e){const n=t.team,s=t.in,a=t.a,o=this.W;if(t.brace=Math.max(0,(t.brace||0)-e),t.down>0){t.down-=e;const l=Math.exp(-3.4*e);t.vx*=l,t.vz*=l}else if(a.mode==="drag"){const l=Ge(t.vx,t.vz);l<1||!n.on?(t.upT=(t.upT||0)+e)>.35&&(a.setMode("stand"),t.upT=0,t.down=0,Xe("svist",{x:t.pos.x,z:t.pos.z,vol:.4})):t.upT=0;const c=Math.exp(-1.5*e);t.vx*=c,t.vz*=c,l>.8&&(t.yaw=Ve(t.yaw,Math.atan2(t.vx,t.vz),9,e)),nn("dr"+n.id,.09)&&this.parts.dust(t.pos.x,t.pos.z,1,this.dirt(t.pos),1.3),nn("drs"+n.id,.5)&&Xe("smyk",{x:t.pos.x,z:t.pos.z,vol:.5})}else{let l=Math.atan2(s.x,s.z);t.drunk>.1&&(l+=Math.sin(this.time*1.1+t.ph)*.8*t.drunk),t.trip&&t.trip.id==="zrcadlo"&&(l+=Math.PI);const c=s.run&&!t.brace,h=(t.brace?.9:c?6.1:3.15)*s.m*(t.slow===.5?.45:1)*(t.trip&&t.trip.id==="turbo"?2:1)*(1-t.drunk*.15)/(1+(t.fat||0)*.3);s.m>0&&(t.yaw=Ve(t.yaw,l,c?10:14,e));const f=1-Math.exp(-(s.m>0?12:14)*e);t.vx+=(Math.sin(t.yaw)*h-t.vx)*f,t.vz+=(Math.cos(t.yaw)*h-t.vz)*f,c&&s.m>.5&&(n.beer=Math.max(0,n.beer-e*.012),nn("sp"+n.id,.5)&&n.beer>.05&&this.parts.burst(n.mug.position.clone().add(pt(0,.15,0)),2,[.95,.7,.25],{v:.8,up:1.4,s:.016}))}t.slow=1,t.pos.x+=t.vx*e,t.pos.z+=t.vz*e,this.fly(t,e),o.collide(t.pos,t.sizeR,t.air>.6?1:0),this.hole&&this.holeStep(t,e),t.pos.y=o.height(t.pos.x,t.pos.z),t.v=t.vx*Math.sin(t.yaw)+t.vz*Math.cos(t.yaw);const r=Ge(t.vx,t.vz);t.sp=r}fly(t,e){const n=t.trip&&t.trip.id==="mesic"?2.2:11;if(t.air>0||t.vy>0){if(t.vy-=n*e,t.air+=t.vy*e,t.air<=0){const s=-t.vy;t.air=0,t.vy=0,s>3.5&&(this.parts.dust(t.pos.x,t.pos.z,8,this.dirt(t.pos),1.5),Xe("bum",{x:t.pos.x,z:t.pos.z,vol:.6}),this.shake(.25,t))}}else t.trip&&t.trip.id==="mesic"&&t.in.m>.3&&!t.down&&(t.vy=3.2)}holeStep(t){const e=this.hole,n=Ge(t.pos.x-e.x,t.pos.z-e.z);if(n<e.r*.7&&t.air<.2&&!t.inH){t.inH=1,this.fall(t,1.6),Xe("boing",{x:e.x,z:e.z}),this.pop("Do díry!",t.pos,"#ffb347");const s=this.npcs.find(a=>a.type==="work"&&a.o.k===1);s&&s.say(["Karle, máme nabídku!","Obsazeno!"],{force:1}),this.earn(t.team,15,"Pojišťovna vyplatila")}else n>e.r*1.6&&(t.inH=0)}launch(t){const e=Pt(t.spT/.55);t.team,t.run=2,t.combo=0,t.lastTap=this.time;const n=(6.6+e*4.4)/(1+t.fat*.42);t.v=n,t.vx=Math.sin(t.yaw)*n,t.vz=Math.cos(t.yaw)*n,t.boost=1.1,t.a.spin=0,Xe("start",{x:t.pos.x,z:t.pos.z}),this.parts.dust(t.pos.x-Math.sin(t.yaw)*.4,t.pos.z-Math.cos(t.yaw)*.4,12,this.dirt(t.pos),1.8),this.shake(.12,t)}tap(t){if(t.run!==2||t.down>0)return;const e=((t.a.ph-.05)%1+1)%1,n=Math.min(e,1-e);this.time-t.lastTap<.16||(t.lastTap=this.time,n<.2?(t.combo=Math.min(6,t.combo+1),t.v+=1.15/(1+t.fat*.4),t.boost=.6,Xe("bongo",{p:1+t.combo*.16,vol:.8}),this.pop(["JO!","JEDEŠ!","TLAPKY!","CVAL!","ŘÍZEK!","NADZVUKOVEJ ŘÍZEK!"][t.combo-1],t.a.headTop(pt()),"#ffd23e"),t.combo===6&&this.prog(t.team,"sonic")):n>.33&&(t.v>6.6?this.trip_(t):(t.combo=0,Xe("spatne",{vol:.3}))))}trip_(t){t.combo=0,t.run=0;const e=1.15+(t.fat||0)*.5;t.down=e,t.a.tumD=e,t.a.tumble=e,t.a.tumN=Math.max(1,Math.round(t.v/3.4)),Xe("drzka",{x:t.pos.x,z:t.pos.z}),this.pop("NA DRŽKU!",t.a.headTop(pt()),"#ff6a4d"),this.shake(.35,t),this.stars(t)}moveDog(t,e){const n=t.team,s=t.in,a=t.a,o=this.W,r=t.trip&&t.trip.id;if(t.pant=Math.max(0,(t.pant||0)-e),t.down>0){t.down-=e;const c=Math.exp(-1.7*e);t.vx*=c,t.vz*=c,t.v=Ge(t.vx,t.vz),this.bowl(t,t.v)}else{let c=Math.atan2(s.x,s.z);t.drunk>.1&&(c+=Math.sin(this.time*1.3+t.ph)*.95*t.drunk),r==="zrcadlo"&&(c+=Math.PI);const h=r==="turbo"||t.rocket>0,f=s.run&&s.m>.1||h,u=this.tug&&this.tug.e===t;if(u&&(s.m=0),f&&!u&&t.pant<=0?t.run===0?(t.run=1,t.spT=0,t.sf=0,t.rocket>0&&(t.spT=.55,this.launch(t))):t.run===1&&(t.spT+=e,a.spin=1,t.sf-=e,t.sf<0&&(t.sf=.075,Xe("bongo",{p:.9+t.spT*.9,vol:.55,x:t.pos.x,z:t.pos.z}),this.parts.dust(t.pos.x-Math.sin(t.yaw)*.5,t.pos.z-Math.cos(t.yaw)*.5,3,this.dirt(t.pos),1.2)),t.spT>.62&&this.launch(t)):t.run===1?t.spT>.16&&s.m>.1?this.launch(t):(t.run=0,a.spin=0):t.run===2&&this.time-t.lastTap>.75&&!s.run&&(t.run=0),s.m>.1&&!(t.run===1&&t.spT>.3)){const d=Pi(13,3.6,Pt(t.v/11))*(t.run===1?.7:1);t.yaw+=Pt(Pn(c-t.yaw),-d*e,d*e)*(Math.abs(Pn(c-t.yaw))>.02?1:0)||0;const _=Pn(c-t.yaw);Math.abs(_)<d*e&&(t.yaw=c)}const p=1/(1+t.fat*.4);let g;if(t.run===1)g=0;else if(t.run===2){t.boost=Math.max(0,(t.boost||0)-e),g=(6.6+t.combo*.85)*p*(1-t.drunk*.12)*(t.rocket>0?2.1:1),t.boost>0&&(g=Math.max(g,t.v));const d=1+(n.ups.plice||0)*.4;t.tired=Math.min(1,t.tired+e*(.052+t.combo*.012+t.fat*.05)/d),t.fat>0&&(t.fat=Math.max(0,t.fat-e*.01)),t.tired>=1&&!h&&(t.run=0,t.pant=3.2,a.do("sit",3.2),t.combo=0,this.pop("DOŠEL DECH",a.headTop(pt()),"#ff8fa8"))}else g=s.m*3.9*p*(t.pant>0?.25:1),a.actn&&["pee","poop","dig","eat","sit","beg","bark"].includes(a.actn)&&a.actT<a.actD-.15&&(g*=a.actn==="bark"?.8:0);t.run!==2&&(t.combo=0,t.tired=Math.max(0,t.tired-e*(t.v<.6?.16:.06))),t.v=zt(t.v,g*(t.slow===.5?.5:1),g>t.v?5:t.run===2?1.6:7,e),t.slow=1;const v=1-Math.exp(-Pi(13,3.1,Pt(t.v/10))*e);t.vx+=(Math.sin(t.yaw)*t.v-t.vx)*v,t.vz+=(Math.cos(t.yaw)*t.v-t.vz)*v,Math.abs(t.vx*Math.cos(t.yaw)-t.vz*Math.sin(t.yaw))>2.2&&nn("sm"+n.id,.08)&&(this.parts.dust(t.a.rear(pt()).x,t.a.rear(pt()).z,2,this.dirt(t.pos),1.3),nn("smz"+n.id,.35)&&Xe("smyk",{x:t.pos.x,z:t.pos.z,vol:.4})),t.run===2&&this.bowl(t,t.v)}if(t.rocket>0){t.rocket-=e,t.vy=Math.max(t.vy,Math.sin(this.time*5)*2+1.2),t.air<1.6&&(t.vy+=20*e);const c=a.rear(pt());for(let h=0;h<3;h++)this.parts.add(c.x,t.pos.y+t.air+.7,c.z,(Math.random()-.5)*2-Math.sin(t.yaw)*5,-1-Math.random()*2,(Math.random()-.5)*2-Math.cos(t.yaw)*5,{c:h?[1,.45,.08]:[.8,.8,.8],glow:h?2.2:0,s:.09,grow:.25,g:0,d:.5});t.rocket<=0&&(t.run=0,this.fall(t,1.4))}t.pos.x+=t.vx*e,t.pos.z+=t.vz*e,this.fly(t,e),o.collide(t.pos,t.sizeR,t.air>.6||t.run===2?.75:0)>.32&&Ge(t.vx,t.vz)>6.2&&t.down<=0&&this.headOn(t)&&(this.trip_(t),t.vx*=-.35,t.vz*=-.35,this.prog(n,"strom")),this.hole&&this.holeStep(t,e),t.pos.y=o.height(t.pos.x,t.pos.z),t.sp=Ge(t.vx,t.vz)}headOn(t){const e=t.fwd(.45);return this.W.near(e.x,e.z,.35,[]).length>0}fall(t,e=1.4,n=0,s=0){t.down>0||(t.down=e,t.vx+=n,t.vz+=s,t.run=0,t.a.spin=0,t.kind==="owner"?(t.a.fallT=e+.4,t.a.fallBack=Math.random()<.4,t.a.setMode("stand"),t.a.setMode("fall"),t.team.beer=Math.max(0,t.team.beer-.15)):(t.a.tumD=e,t.a.tumble=e,t.a.tumN=1),Xe("drzka",{x:t.pos.x,z:t.pos.z,vol:.8}),this.shake(.25,t),this.stars(t))}stars(t){for(let e=0;e<6;e++){const n=e/6*6.28;this.parts.add(t.pos.x+Math.sin(n)*.3,t.pos.y+.9,t.pos.z+Math.cos(n)*.3,Math.sin(n+1.2)*1.1,.9,Math.cos(n+1.2)*1.1,{c:[1,.85,.2],glow:1.4,s:.045,g:.6,d:1.1})}}bowl(t,e){if(!(e<4.2)){for(const n of this.npcs){if(n===t||n.down>0||n.type==="vendor"||n.type==="hare"||n.latch||!n.a)continue;Ge(n.pos.x-t.pos.x,n.pos.z-t.pos.z)<(t.fat>.8?.95:.72)&&(this.knock(n,t.vx*.8,t.vz*.8,t.team?t:null),Xe("bowling",{x:n.pos.x,z:n.pos.z}))}if(t.team)for(const n of this.ents)n!==t&&n.team!==t.team&&n.mine&&n.down<=0&&n.dist(t)<.7&&this.fall(n,1.3,t.vx*.6,t.vz*.6)}}knock(t,e,n,s){if(!(t.down>0)&&(t.fall(2+Math.random(),e,n),this.send({k:"x",t:"fall",i:t.i,vx:e,vz:n}),t.type==="statue"&&(t.st="run"),s&&s.team===this.team0)){this.hits++,this.combo_=this.time-(this.lastHit||-9)<4?(this.combo_||1)+1:1,this.lastHit=this.time;const a=this.combo_;a>1&&this.pop("KUŽELKY ×"+a,t.pos,"#ffd23e"),this.earn(s.team,5*a,a>2?"Domino":null,1),this.prog(s.team,"hit"),this.hits%6===0&&this.want(s.team.owner,1),t.type==="cop"&&this.want(s.team.owner,1)}}leashStep(t,e){const n=t.owner,s=t.dog,a=t.leash,o=ys[t.lt];if(!t.on){t.tens=0;return}const r=this._a||=pt(),l=this._b||=pt();r.set(n.pos.x,0,n.pos.z),l.set(s.pos.x+Math.sin(s.yaw)*.25,0,s.pos.z+Math.cos(s.yaw)*.25);const c=(r.x+l.x)/2,h=(r.z+l.z)/2;this.W.near(c,h,Math.min(14,a.L*.7+1.5),this.obs),(o.none||n.a.mode==="drag"||s.rocket>0)&&(this.obs.length=0,a.wraps.length=0);const f=a.solve(r,l,this.obs,e),u=f.stretch;if(t.tens=Pt(u/.35+.001*0,0,2),t.r=f,o.none&&(u>0?(t.bt=(t.bt||0)+e,nn("btx"+t.id,1)&&Xe("btx",{vol:.4}),t.bt>2.4&&(t.bt=0,this.setLeash(t,!1),this.note(t,"Ztraceno spojení s psem"))):t.bt=0),u<=0)return;const p=n.brace>0,g=1+(t.ups.boty||0)*.4,v=n.a.mode==="drag",m=v?26:(p?190:72)*g*(1+(n.fat||0)*.4),d=(44+s.fat*46)*(1+o.kg)+(s.run===2?34+s.v*5:0)+(s.rocket>0?400:0),_=d/(m+d),M=m/(m+d),S=o.el>.5,A=(S?24:70)*o.pull,y=(b,R,L,P)=>{if(!b.mine)return;const I=b.vx*R+b.vz*L;let C=u*A*P;if(I<0&&(C+=-I*P*(S?2:13)),b.vx+=R*C*e,b.vz+=L*C*e,!S){const k=Math.min(u,.5)*P*Math.min(1,e*11);b.pos.x+=R*k,b.pos.z+=L*k}};y(n,f.ax,f.az,_),y(s,f.bx,f.bz,M),s.run!==2&&s.mine&&(s.v=Math.max(0,Math.min(s.v,Ge(s.vx,s.vz)+.3)));const x=-(s.vx*f.bx+s.vz*f.bz);if(n.mine&&!v&&n.down<=0&&x>4.4&&!p&&_>.44&&u>.12&&(n.a.setMode("drag"),n.vx=-f.bx*x*.9,n.vz=-f.bz*x*.9,this.shake(.3,n),Xe("drzka",{x:n.pos.x,z:n.pos.z}),Hr(n.def.sex==="f"?"smichZ":"smichM",{x:n.pos.x,z:n.pos.z,vol:.4,rate:1.25}),this.bubble(n,jh(ne.drag),{pitch:n.def.sex==="f"?1.5:1,force:1}),this.prog(t,"drag"),this.earn(t,20,"Tažnej pes"),this.ev(t,{t:"drag"})),p&&s.mine&&x>3.2&&nn("yank"+t.id,1.2)&&(s.run=0,s.v=0,s.vx*=.1,s.vz*=.1,s.yk=.7,Xe("hrk",{x:s.pos.x,z:s.pos.z}),this.pop("HRK!",s.a.headTop(pt()),"#ff6a4d"),this.trip_(s)),u>o.brk*.012&&o.brk<50&&(x>(t.lt==="papir"?3.4:7.5)||p)&&(t.lt==="svetylka"?a.lit&&(a.lit=0,Xe("prask",{x:s.pos.x,z:s.pos.z}),this.note(t,"Zhasly pojistky"),setTimeout(()=>a.lit=1,9e3)):(this.setLeash(t,!1),Xe("prask",{x:s.pos.x,z:s.pos.z}),this.note(t,"Toaleťák praskl"))),u>.05&&nn("nap"+t.id,.8)&&Xe(t.lt==="kotva"?"retez":t.lt==="guma"?"boing":"napni",{x:n.pos.x,z:n.pos.z,vol:.35}),Math.abs(a.wind)>8.4&&n.mine&&n.down<=0&&(a.wind=0,this.fall(n,2),this.pop("ZAMOTÁNO!",n.a.headTop(pt()),"#ffd23e"),this.prog(t,"zamotat"),this.earn(t,25,"Mumie")),n.mine&&t.on&&u>-.4&&f.P>1.6)for(const b of this.npcs){if(b.down>0||b.latch||b.quad||["vendor","sit"].includes(b.type)||!b.a)continue;const R=l.x-r.x,L=l.z-r.z,P=Pt(((b.pos.x-r.x)*R+(b.pos.z-r.z)*L)/(R*R+L*L),.12,.88);Ge(b.pos.x-r.x-R*P,b.pos.z-r.z-L*P)<.3&&(Ge(n.vx,n.vz)>1.5||Ge(s.vx,s.vz)>2||b.v>1.5)&&(this.knock(b,Math.sin(b.yaw)*b.v,Math.cos(b.yaw)*b.v,s),Xe("napni",{x:b.pos.x,z:b.pos.z}))}}setLeash(t,e,n){t.on!==e&&(t.on=e,t.leash.on=e,t.leash.init=!1,t.leash.wraps.length=0,t.leash.wind=0,Xe(e?"klik":"svist",{vol:.7}),e||(t.freeT=this.time,t.dog.ctl==="bot"&&(t.dog.b.free=1)),n||this.sendTeam(t))}drawLeash(t,e){const n=t.owner,s=t.dog;if(n.dist(this.cam.p)>90){t.leash.on=!1,t.leash.update(e,pt(),pt(),[]),t.leash.on=t.on,t.mug.visible=!1;return}const a=n.a.hand("R",this._h||=pt()),o=s.a.neck(this._n||=pt()),r=s.a.rear(this._r||=pt());t.leash.on=t.on,t.on&&this.W.near((a.x+o.x)/2,(a.z+o.z)/2,7,this.obs),t.leash.update(e,a,o,this.obs,{ax:r.x,az:r.z,bx:o.x,bz:o.z,r:.24+s.fat*.1,top:s.pos.y+s.air+(s.a.human?.7:s.a.by+s.a.H.r)+s.fat*.1});const l=t.mug;if(l.visible=!0,t.gun)n.a.headTop(l.position).y-=.06,l.rotation.set(0,this.time,Math.sin(this.time*5)*.06);else{const c=n.a.hand("L",this._m||=pt());l.position.set(c.x,c.y-.055,c.z),l.rotation.set(0,n.yaw-1.2,n.a.act&&n.a.act.name==="drink"?-.5:0)}l.scale.setScalar(n.a.big*(t.ups.tuplak?1.3+t.ups.tuplak*.15:1)),l.level(t.beer)}pose(t,e){const n=t.a,s=t.team,a=n.face;n.pos.copy(t.pos),n.yaw=t.yaw,n.air=t.air,n.v=t.kind==="dog"?t.run===1?0:t.v:n.mode==="drag"?t.sp:t.v,n.fat=t.fat||0,n.drunk=t.drunk;const o=t.trip&&t.trip.id==="velky"?2.5:1;if(n.big=zt(n.big,o,4,e),Math.abs(n.big-o)<.004&&(n.big=o),!(t!==this.me&&t.dist(this.cam.p)>70&&(this.frameN+s.id)%4)){if(a.dizzy=zt(a.dizzy,t.trip?1:Pt(t.drunk*.9),3,e),a.blush=Pt(t.drunk*1.2+(t.tired||0)*.4),a.open=zt(a.open,t.drunk>.5?.62:1,3,e),t.yk=Math.max(0,(t.yk||0)-e),t.kind==="owner"){const l=s.dog,c=s.on?Pt(s.tens,0,1.2):0;n.tension=c,n.leashT=s.on&&!ys[s.lt].none?l.a.neck(t.lt||=pt()):null,s.on&&s.r&&c>.1&&n.mode==="stand"?n.leanT.set(-s.r.ax*.26*c*(t.brace?1.7:1),0,-s.r.az*.26*c*(t.brace?1.7:1)):n.leanT.set(0,0,0),n.clinkT=Math.max(0,(n.clinkT||0)-e),n.clink=n.clinkT>0?Math.sin(n.clinkT/.5*Math.PI):0,n.beer=!s.gun,s.gun?this.gunPose(t,e):t.gm&&(t.gm.visible=!1);const h=n.mode==="drag"||t.down>0;a.jaw=zt(a.jaw,h?.9:.04,10,e),a.bulge=zt(a.bulge,h?1:0,10,e),a.browUp=zt(a.browUp,h?1:.15,8,e),a.brow=zt(a.brow,t.brace?1:0,6,e),a.look=this.lookFor(t)}else{const l=t.run===1;n.tired=t.tired,a.tongue=zt(a.tongue,Math.max(Pt(t.tired*1.15),t.pant>0?1:0,t.drunk*.5,l?.6:0,t.run===2?.35:.04),5,e),a.jaw=zt(a.jaw,Math.max(a.tongue*.75,t.yk>0?1:0,n.actn==="bark"?Math.max(0,Math.sin(n.actT*18)):0,n.actn==="eat"?.5+.5*Math.sin(this.time*22):0,t.down>0?.8:0),18,e),a.bulge=zt(a.bulge,t.yk>0||t.down>0?1:l?.8:t.run===2&&t.combo>3?.7:0,12,e),a.brow=zt(a.brow,l?.9:t.run===2?.5:0,8,e),a.look=t.run===2?null:this.lookFor(t),n.slope=zt(n.slope||0,this.W.slope(t.pos.x,t.pos.z,t.yaw)*.75,8,e),n.wag=.3+(t.run===2?.7:0)+Pt(1-t.dist(s.owner)/4)*.5,n.headD=zt(n.headD,Pt(t.sniff||0)*.55+(t.yk>0?-.5:0),6,e),n.headY=zt(n.headY,Pt(Pn(Math.atan2(t.in.x,t.in.z)-t.yaw),-.6,.6)*(t.in.m>.1?.6:0),6,e),t.rk&&(t.rk.visible=t.rocket>0,n.rear(this._r||=pt()),t.rk.position.set(t.pos.x,t.pos.y+t.air+.82,t.pos.z),t.rk.rotation.set(0,t.yaw,0))}n.update(e)}}lookFor(t){const e=t.pos;let n=null,s=9;const a=o=>{if(o===t||!o.a)return;const r=Ge(o.pos.x-e.x,o.pos.z-e.z);r<s&&r>.5&&(s=r,n=o)};if(t.team&&a(t.kind==="owner"?t.team.dog:t.team.owner),!n||s>3)for(const o of this.ents)a(o);return n?n.a.headTop(t.lk||=pt()).setY(n.a.rig.wp[n.a.ix.Head].y+.15):null}dirt(t){const e=this.W.surface(t.x,t.z);return e==="asfalt"?[.45,.44,.46]:e==="trava"?[.36,.42,.17]:e==="listi"?[.4,.28,.13]:[.62,.47,.29]}step(t,e,n){if(!(Ge(n.x-this.cam.p.x,n.z-this.cam.p.z)>24)&&t.kind==="dog"){const a=this.W.surface(t.pos.x,t.pos.z);e%2===0&&Hr(a==="asfalt"?"krokA":"krokH",{vol:.16+Pt(t.v/10)*.25,rate:1.25,x:t.pos.x,z:t.pos.z}),t.v>5&&this.parts.dust(n.x,n.z,1,this.dirt(t.pos),.9)}}shake(t,e){(!e||e.team===this.team0)&&(this.cam.sh=Math.max(this.cam.sh,t))}needs(t,e){if(t.drunk=Math.max(0,t.drunk-e*.0065),t.trip&&(t.trip.t-=e,nn("tl"+t.team.id,5)&&this.bubble(t,jh(ne.trip),{pitch:.6}),t.trip.t<=0&&(t.trip.id==="zajici"&&(this.haresHunt=null),t.trip=null,t.pant=4,this.note(t.team,"Dojezd. Fontána pomáhá."))),t.kind==="dog")t.pee=Math.min(1,t.pee+e*.01),t.poo=Math.min(1,t.poo+e*.004);else if(t.kind==="owner"&&t.v>.5&&t.mine){const n=t.a.ph*2|0;if(n!==t.lp&&t.a.mode==="stand"){t.lp=n;const s=this.W.surface(t.pos.x,t.pos.z);t.dist(this.cam.p)<20&&(s==="trava"||s==="listi"?Xe("krokT",{x:t.pos.x,z:t.pos.z,vol:.5}):Hr(s==="asfalt"?"krokA":"krokH",{vol:.28,x:t.pos.x,z:t.pos.z}))}}}camera(t){const e=this.cam,n=this.me,s=this.gfx.cam;if(!n)return;const a=this.role==="both",o=n.team,r=n.a.mode==="drag";e.free=Math.max(0,e.free-t),document.pointerLockElement&&(e.free=.3);const l=a?Ge(n.vx,n.vz):n.sp||0;if(e.free<=0&&!this.paused&&l>.7){const _=a?Math.atan2(o.owner.vx+o.dog.vx,o.owner.vz+o.dog.vz):Math.atan2(n.vx,n.vz),M=Pn(_-e.yaw);Math.abs(M)<2.5&&(e.yaw+=M*(1-Math.exp(-t*Pt(l/3,.25,1.6)*(n.kind==="dog"&&n.run===2?1.9:1.05)))),e.pitch=zt(e.pitch,.17,.5,t)}const c=n.a.big;let h=(n.kind==="dog"?n.def.breed?2.7:3.4:3.9)*Pi(1,1.55,Pt((c-1)/1.5))+(n.run===2?.9:0)+(r?.8:0),f=(n.kind==="dog"?n.def.breed?.55:.85:1.32)*c;this.ui.portrait&&(h*=1.22),h*=e.zoom||1;const u=this._t||=pt();if(u.set(n.pos.x,n.pos.y+f+n.air*.9,n.pos.z),a){const _=o.owner.dist(o.dog);u.set((o.owner.pos.x+o.dog.pos.x)/2,(o.owner.pos.y+o.dog.pos.y)/2+1,(o.owner.pos.z+o.dog.pos.z)/2),h=Pt(4.8+_*.75,4.8,15)}this.tug&&(h*=.82),e.t.lerp(u,1-Math.exp(-t*(this.snap?999:13))),e.d=zt(e.d,h,this.snap?99:4,t),this.snap=0;const p=Math.cos(e.pitch),g=this._v||=pt();let v=e.d;g.set(-Math.sin(e.yaw)*p,Math.sin(e.pitch),-Math.cos(e.yaw)*p);for(let _=1;_<=6;_++){const M=v*_/6,S=e.t.x+g.x*M,A=e.t.z+g.z*M;if(this.W.near(S,A,.18,this._cl||=[]).some(x=>x.r>.16)){v=Math.max(1.2,M-v/6*1.1);break}}e.dd=zt(e.dd||v,v,v<(e.dd||v)?18:3,t),s.position.copy(e.t).addScaledVector(g,e.dd);const m=this.W.height(s.position.x,s.position.z)+.32;if(s.position.y<m&&(s.position.y=m),e.sh=Math.max(0,e.sh-t*.8),e.sh>0){const _=e.sh*e.sh*.5;s.position.x+=Math.sin(this.time*61)*_,s.position.y+=Math.sin(this.time*53)*_,s.position.z+=Math.cos(this.time*57)*_}s.up.set(0,1,0),s.lookAt(e.t),n.drunk>.15&&s.rotateZ(Math.sin(this.time*.9)*.07*n.drunk),n.trip&&s.rotateZ(Math.sin(this.time*1.4)*.08),e.p.copy(s.position);const d=this.gfx.baseFov+Pt((n.run===2?n.v-5:0)/7)*13+(n.run===1?-5:0)+(r?6:0);this.fov=zt(this.fov||d,d,6,t),Math.abs(s.fov-this.fov)>.05&&(s.fov=this.fov,s.updateProjectionMatrix()),uf(s.position.x,s.position.z,e.yaw),this.fxv.drunk=zt(this.fxv.drunk,n.drunk>.12?Pt(n.drunk):0,2,t),this.fxv.trip=zt(this.fxv.trip,n.trip?1:0,2,t),this.fxv.dof=[22+e.dd*1.5,130,.82],this.fxv.shExt=17*(c>1.2?1.6:1),this.fxv.fade=zt(this.fxv.fade,1,3,t)}seeThrough(t){const e=this.cam,n=this.me,s=this.gfx.cam.position,a=e.t.x-s.x,o=e.t.z-s.z,r=a*a+o*o||1,l=c=>{const h=c.a;if(!h)return;let f=1;if(c!==n&&this.ui.game){const p=c.pos.x-s.x,g=c.pos.z-s.z,v=(p*a+g*o)/r,m=Ge(p-a*Pt(v),g-o*Pt(v));v>-.25&&v<.93&&(f=Pt((m-.45)/.55,.1,1)),Ge(p,g)<1.1&&(f=Math.min(f,.1))}const u=h.mesh.material.uniforms.uFade;u.value=zt(u.value,f,10,t),c.team&&c.kind==="owner"&&(c.team.mug.visible=c.team.mug.visible&&u.value>.4)};for(const c of this.ents)l(c);for(const c of this.npcs)c.a&&l(c)}ambient(t){const e=this.me;if(!nn("amb",.4))return;const n=this.W.poi("hospoda");df(Pt(1-(e.dist(n)-8)/46)),$s("dech",e.kind==="dog"?Pt(e.tired*1.1-.25)*.8:0,{rate:1.15});const s=this.poops.find(a=>e.dist(a)<5);$s("mouchy",s?.28:0)}npcStep(t){const e=this.cam.p,n=!this.net||this.net.isHost;for(const s of this.npcs){let a=Ge(s.pos.x-e.x,s.pos.z-e.z);n?(a<130||(this.frameN+s.i)%5===0)&&(s.master?this.petStep(s,t*(a<130?1:5)):s.update(t*(a<130?1:5))):this.duel&&this.duel.n===s||this.npcNet(s,t);const o=a<(s.a?88:80);if(o&&!s.a&&nn("mk",.05)?s.make():!o&&s.a&&s.kill(),s.a){const r=(s.pos.x-e.x)*Math.sin(this.cam.yaw)+(s.pos.z-e.z)*Math.cos(this.cam.yaw)<-4,l=r||a>45?4:a>22?2:1;s.a.mesh.visible=!r||a<14,s.type==="hare"&&(s.a.big=zt(s.a.big,this.haresHunt&&s.big?3.4:1,3,t)),s.acc=(s.acc||0)+t,(this.frameN+s.i)%l===0&&(s.render(Math.min(s.acc,.12),a<12),s.acc=0)}}for(const s of this.npcs)s.pet&&s.a&&s.pet.a?(s.rope||=new Bh(this.scene,"klasika"),s.a.leashT=s.pet.a.neck(s.lh||=pt()),s.a.tension=.2,Ge(s.pos.x-e.x,s.pos.z-e.z)<40&&(s.rope.on=s.down<=0,s.rope.update(t,s.a.hand("R",s.rh||=pt()),s.lh,[]))):s.rope&&!(s.a&&s.pet.a)&&(s.rope.clear(),s.rope=null)}petStep(t,e){const n=t.master,s=Math.sin(n.yaw),a=Math.cos(n.yaw),o=Math.sin(this.time*.4+t.i)*.9;if(t.t+=e,t.down>0){t.down-=e;return}const r=Ge(t.pos.x-n.pos.x,t.pos.z-n.pos.z);t.go(n.pos.x+s*1.3+a*o,n.pos.z+a*1.3-s*o,Pt(n.v+r*.9-.6,.3,5),e,.35),t.pos.x+=Math.sin(t.yaw)*t.v*e,t.pos.z+=Math.cos(t.yaw)*t.v*e,r>9&&t.pos.set(n.pos.x-s,0,n.pos.z-a),this.W.collide(t.pos,.22),t.pos.y=this.W.height(t.pos.x,t.pos.z)}}const Fx=cc.prototype.setLeash;Object.assign(cc.prototype,Oi,Ol,Dx,Ux,{leash0:Fx});const He=(i,t)=>{const e=document.createElement("template");e.innerHTML=i.trim();const n=e.content.firstChild;return t&&t.append(n),n},ve=i=>String(i).replace(/[<>&"]/g,t=>({"<":"&lt;",">":"&gt;","&":"&amp;",'"':"&quot;"})[t]),sn=(i,t=0,e=1)=>Math.max(t,Math.min(e,i)),Ks=[...af,...zl];class Ox{constructor(){this.root=document.getElementById("ui"),this.in={x:0,y:0,m1:0,edge1:!1,x2:0,y2:0,run:!1,act:!1,dx:0,dy:0},this.keys={},this.labs=[],this.v=new W,this.th={};const t=this.root;this.lab=He("<div id=lab></div>",t),this.hud=He('<div class=hide><div id=map><canvas width=184 height=184></canvas><i></i></div><div id=mon class=cut><span></span><small></small></div><div id=why></div><div id=mis class=cut></div><div id=top><button data-k=swap title="Prohodit role">🔄</button><button data-k=atlas title="Nálezy">📖</button><button data-k=menu title="Menu">☰</button></div><div id=st></div><div id=ghost class="stick on"><i></i></div><div id=ghost2 class="stick on hide"><i></i></div><div class=stick id=s1><i></i></div><div class=stick id=s2><i></i></div><div id=wp class="hide pt"><b></b><span></span><i></i></div><div id=pch></div><div id=lkh>Klikni do hry</div><div id=aim></div><div id=nose class=hide><svg viewBox="-27 -20 54 40"><path d="M0 -19 L13 9 L0 3 L-13 9Z" fill="#ffb01f" stroke="#24150d" stroke-width="3" stroke-linejoin="round"/></svg>ČUMÁK</div><div id=bts></div></div>',t);const e=n=>this.hud.querySelector(n);this.map=e("#map canvas").getContext("2d"),this.el={mon:e("#mon"),why:e("#why"),mis:e("#mis"),st:e("#st"),s1:e("#s1"),s2:e("#s2"),gh:e("#ghost"),gh2:e("#ghost2"),nose:e("#nose"),wp:e("#wp"),bts:e("#bts")},e("#top").addEventListener("click",n=>{const s=n.target.closest("button")?.dataset.k;s&&(Te("klik"),this[s+"P"]())}),this.pc=matchMedia("(hover: hover) and (pointer: fine)").matches,document.documentElement.classList.toggle("pc",this.pc),e("#pch").innerHTML="<b>WASD</b> chůze <b>Shift</b> běh <b>klik</b> akce, zbraň <b>pravej klik</b> vodítko <b>kolečko</b> výběr zbraně <b>T</b> role <b>M</b> mapa <b>Tab</b> nálezy <b>Esc</b> pauza",e("#map").addEventListener("click",()=>{Te("klik"),this.mapP()}),this.el.wp.addEventListener("click",()=>{Te("klik"),this.mapP()}),this.pointers(),this.keyboard(),this.size(),addEventListener("resize",()=>this.size()),this.bars()}size(){this.W=innerWidth,this.H=innerHeight,this.portrait=this.H>this.W,document.documentElement.classList.toggle("port",this.portrait),document.documentElement.classList.toggle("low",!this.portrait&&this.H<345),this.barCheck&&this.barCheck(),this.game&&this.role(this.game.role)}pointers(){const t=document.getElementById("c"),e=this.in,n=this.pt=new Map,s=(l,c,h)=>{const f=l.x-l.x0,u=l.y-l.y0,p=Math.hypot(f,u),g=52,v=Math.min(1,p/g);e["x"+h]=p?f/p*v:0,e["y"+h]=p?-u/p*v:0,c.querySelector("i").style.transform=`translate3d(${f*Math.min(1,g/(p||1))}px,${u*Math.min(1,g/(p||1))}px,0)`;const m=p>g*1.45;return c.classList.toggle("edge",m&&this.game?.role==="both"),m},a=(l,c)=>{l.x0=l.x,l.y0=l.y,c.style.left=l.x+"px",c.style.top=l.y+"px",c.classList.add("on"),c.querySelector("i").style.transform="none",(c===this.el.s2?this.el.gh2:this.el.gh).classList.add("hide")};t.addEventListener("pointerdown",l=>{if(!this.game||this.game.paused)return;const c=this.game.role==="both",h={x:l.clientX,y:l.clientY,id:l.pointerId};if(l.pointerType==="mouse"){if(l.preventDefault(),this.pc&&document.pointerLockElement!==t&&!this.noLock){this.lock();return}const f=l.button===2?"leash":l.button===1?"cink":this.game.lt.gun&&this.game.role!=="dog"&&!this.game.tug&&!this.game.duel?"gun":"act";h.k="look",h.mouse=1,h.act=f,this.press(f)}else l.clientX<this.W*(c?.5:.46)&&![...n.values()].some(f=>f.k==="s1")?(h.k="s1",a(h,this.el.s1)):c&&![...n.values()].some(f=>f.k==="s2")?(h.k="s2",a(h,this.el.s2)):h.k="look";n.set(l.pointerId,h);try{t.setPointerCapture(l.pointerId)}catch{}l.preventDefault()}),addEventListener("pointermove",l=>{if(document.pointerLockElement===t){e.dx+=l.movementX*.5,e.dy+=l.movementY*.5;return}const c=n.get(l.pointerId);if(!c)return;const h=c.x,f=c.y;c.x=l.clientX,c.y=l.clientY,c.k==="look"?(e.dx+=(c.x-h)*(c.mouse?.8:1.15),e.dy+=(c.y-f)*(c.mouse?.8:1)):c.k==="s1"?(e.edge1=s(c,this.el.s1,""),e.m1=Math.hypot(e.x,e.y)):e.run=s(c,this.el.s2,"2")});const o=l=>{const c=n.get(l.pointerId);c&&(n.delete(l.pointerId),c.act&&this.release(c.act),c.k==="s1"&&(e.x=e.y=e.m1=0,e.edge1=!1,this.el.s1.classList.remove("on")),c.k==="s2"&&(e.x2=e.y2=0,e.run=!1,this.el.s2.classList.remove("on")))};addEventListener("pointerup",o),addEventListener("pointercancel",o),addEventListener("contextmenu",l=>l.preventDefault());let r=0;addEventListener("wheel",l=>{const c=this.game;if(!(!c||this.pn))if(c.role!=="dog"&&Object.keys(c.lt.guns).some(h=>h!=="raketa")){if(performance.now()-r<140)return;r=performance.now(),c.nextGun(Math.sign(l.deltaY))}else c.cam.zoom=sn((c.cam.zoom||1)*(1+Math.sign(l.deltaY)*.08),.6,2.2)},{passive:!0}),document.addEventListener("pointerlockchange",()=>{const l=document.pointerLockElement===t;if(document.documentElement.classList.toggle("lk",l),l){this.wasL=1;return}for(const c of n.values())c.act&&this.release(c.act);n.clear(),this.wasL&&!this.pn&&this.game&&!this.game.paused&&!document.hidden&&this.menuP(),this.wasL=0}),document.addEventListener("pointerlockerror",()=>{this.lockN=(this.lockN||0)+1,this.lockN>4&&(this.noLock=!0)}),document.addEventListener("gesturestart",l=>l.preventDefault()),document.addEventListener("touchmove",l=>{l.target.closest(".list,.tabs,#swipe")||l.preventDefault()},{passive:!1})}lock(){const t=document.getElementById("c");if(!(!this.pc||this.noLock||!this.game||this.game.paused||this.pn||document.pointerLockElement===t||!t.requestPointerLock))try{const e=t.requestPointerLock({unadjustedMovement:!0});e&&e.catch&&e.catch(n=>{if(n.name==="NotSupportedError")try{const s=t.requestPointerLock();s&&s.catch&&s.catch(()=>{})}catch{}})}catch{}}keyboard(){const t={KeyE:"act",Enter:"act",KeyQ:"cink",KeyF:"leash",KeyR:"poop",KeyC:"pee",KeyG:"gun",KeyX:"rocket",KeyB:"bark",Space:"run",ShiftLeft:"run"},e=()=>{const n=this.keys,s=this.in,a=(n.KeyD||n.ArrowRight?1:0)-(n.KeyA||n.ArrowLeft?1:0),o=(n.KeyW||n.ArrowUp?1:0)-(n.KeyS||n.ArrowDown?1:0);this.game?.role==="both"?(s.x=(n.KeyD?1:0)-(n.KeyA?1:0),s.y=(n.KeyW?1:0)-(n.KeyS?1:0),s.x2=(n.ArrowRight?1:0)-(n.ArrowLeft?1:0),s.y2=(n.ArrowUp?1:0)-(n.ArrowDown?1:0)):(s.x=a,s.y=o),s.m1=Math.hypot(s.x,s.y)};addEventListener("keydown",n=>{if(n.target.tagName==="INPUT"||n.repeat)return;this.keys[n.code]=1,e(),n.code==="Tab"&&(n.preventDefault(),this.game&&(this.pn&&this.pn._bag?this.close(1):this.atlasP())),n.code==="KeyT"&&this.game&&!this.pn&&this.swapP(),/^Digit[1-5]$/.test(n.code)&&this.game&&!this.pn&&this.game.pickGun(+n.code[5]-1),n.code==="Escape"&&(this.pn?this.close():this.game&&!this.wasL&&this.menuP()),n.code==="KeyM"&&this.game&&this.mapP();let s=t[n.code];s==="cink"&&this.game?.role==="dog"&&(s="bark"),s&&this.game&&!this.game.paused&&(n.preventDefault(),this.press(s))}),addEventListener("keyup",n=>{delete this.keys[n.code],e();let s=t[n.code];s==="cink"&&this.game?.role==="dog"&&(s="bark"),s&&this.release(s)}),addEventListener("blur",()=>{this.keys={},e(),this.release("run"),this.release("act"),this.release("leash"),this.release("gun")})}press(t){const e=this.game;if(!e||e.paused)return;const n=e.team0,s=this.in;if(this.b?.[t]?.classList.add("dn"),navigator.vibrate)try{navigator.vibrate(8)}catch{}t==="run"&&(e.role!=="owner"&&n.dog.run===2&&e.tap(n.dog),s.run=!0),t==="act"&&(s.act=!0,e.act()),t==="cink"&&e.cink(n),t==="bark"&&e.bark(n.dog),t==="pee"&&e.peeStart(n.dog),t==="poop"&&e.poop(n.dog),t==="rocket"&&e.rocket(n.dog),t==="gun"&&(this.fire=1),t==="leash"&&(this.lt=performance.now(),this.ld=1)}release(t){const e=this.game;this.b?.[t]?.classList.remove("dn"),e&&(t==="run"&&(this.in.run=!1),t==="act"&&(this.in.act=!1),t==="pee"&&e.team0&&e.role!=="owner"&&e.peeEnd(e.team0.dog),t==="gun"&&(this.fire=0),t==="leash"&&this.ld&&(this.ld=0,performance.now()-this.lt<260&&!e.paused&&e.toggle(e.team0)))}bars(){const t=document.documentElement,e=navigator.userAgent,n=/iPhone|iPod/.test(e),s=navigator.standalone||matchMedia("(display-mode: standalone)").matches||matchMedia("(display-mode: fullscreen)").matches,a=t.requestFullscreen||t.webkitRequestFullscreen;if(s)return;if(!n){a&&(this.goFull=()=>{if(!(document.fullscreenElement||document.webkitFullscreenElement||!matchMedia("(pointer:coarse)").matches))try{const g=a.call(t,{navigationUI:"hide"});g&&g.then&&g.then(()=>{try{const v=screen.orientation&&screen.orientation.lock&&screen.orientation.lock("landscape");v&&v.catch&&v.catch(()=>{})}catch{}}).catch(()=>{})}catch{}});return}t.classList.add("scr");const o=Math.min(screen.width,screen.height),r=()=>innerHeight>innerWidth||innerHeight>=o-26,l=He('<button class=hide title="Schovat lištu">⛶</button>');this.hud.querySelector("#top").prepend(l);let c=0,h=!1,f=0;const u=()=>{this.sw&&(this.sw.remove(),this.sw=null),clearInterval(f)},p=()=>{if(this.sw||r())return;scrollTo(0,0),c=innerHeight;const g=this.sw=He("<div id=swipe><div class=sk><i>👆</i><b>Přejeď prstem nahoru</b><p>Lišta Safari zmizí a park bude přes celej displej.</p><button>Hrát s lištou</button><small>Napořád bez lišty: Sdílet, Přidat na plochu a hraj z ikony.</small></div></div>",document.body);g.querySelector("button").onclick=()=>{h=!0,u(),this.barCheck()};let v=0;f=setInterval(()=>{r()||innerHeight-c>24?(u(),this.barCheck()):scrollY>120&&++v>14&&(h=!0,u(),this.barCheck(),this.toast("Safari lištu nepustí. Sdílet, Přidat na plochu."))},90)};l.onclick=()=>p(),this.barCheck=()=>{const g=r();g&&u();{const v=!!(g||c&&innerHeight-c>24);l.classList.toggle("hide",v),t.classList.toggle("bb",!v)}!g&&!h&&!this.sw&&!(c&&innerHeight-c>24)&&(c?h=!0:p())},setTimeout(()=>this.barCheck(),60),window.visualViewport&&visualViewport.addEventListener("resize",()=>{this.size(),this.gfx&&this.gfx.resize()})}role(t){if(!this.game)return;const n=this.portrait,s=this.el.bts;s.innerHTML="",s.className=t,this.b={};const a={act:"E",run:"SHIFT",cink:"Q",bark:t==="dog"?"Q":"B",leash:"F",poop:"R",pee:"C",gun:"G",rocket:"X"},o=(l,c,h,f,u,p)=>{const g=He(`<button class="bt b_${l} ${c}" style="right:calc(${u}px + var(--sar));bottom:calc(${p}px + var(--sab))"><e>${h}</e><s>${f}</s><k>${a[l]||""}</k></button>`,s);g.addEventListener("pointerdown",m=>{m.preventDefault(),m.stopPropagation();try{g.setPointerCapture(m.pointerId)}catch{}this.press(l)});const v=()=>this.release(l);return g.addEventListener("pointerup",v),g.addEventListener("pointercancel",v),this.b[l]=g,g},r=n?34:14;if(this.el.gh2.classList.toggle("hide",t!=="both"),t==="both"){const l=this.W/2-30,c=n?176:14;o("act","mid","🍺","AKCE",l-9,c),o("cink","sm","🥂","CINK",l-80,c+6),o("leash","sm","🪢","PUSTIT",l+80,c+6),o("bark","sm","📢","HAF",l-40,c+88),o("pee","sm","💦","ČŮRAT",l+40,c+88)}else if(t==="owner")o("act","big","🍺","NAPÍT SE",18,r),o("run","mid","👟","BĚŽ",122,r-2),o("cink","mid","🥂","CINK",22,r+104),o("leash","mid","🪢","PUSTIT",110,r+86),o("gun","mid hide","🔫","PAL",194,r+62);else{const l=o("run","big","🐾","BĚŽ",18,r);He("<div id=beat></div>",l),o("act","mid","👃","ČMUCHAT",122,r-2),o("bark","mid","📢","HAF",22,r+104),o("pee","sm","💦","ČŮRAT",112,r+90),o("poop","sm","💩","KADIT",178,r+62),o("rocket","sm hide","🚀","RAKETA",104,r+158)}this.beat=document.getElementById("beat"),this.el.s2.classList.toggle("hide",t!=="both")}act(t,e){const n=this.b;if(!n||!n.act)return;this._gn!==!!e.gun&&(this._gn=!!e.gun,document.documentElement.classList.toggle("gun",this._gn));const s=(o,r,l)=>{o._e!==r&&(o.children[0].textContent=o._e=r),o._s!==l&&(o.children[1].textContent=o._s=l)};t&&s(n.act,t.i,t.n),n.act.classList.toggle("hl",!!t&&!["NAPÍT SE","ČMUCHAT"].includes(t.n)),n.leash&&(n.leash.style.opacity=e.leash?1:.4,s(n.leash,e.leash==="Pustit"?"🪢":"🔗",(e.leash||"DALEKO").toUpperCase())),n.cink&&n.cink.classList.toggle("hl",e.call);const a=(o,r)=>{let l=o.querySelector("n");l||(l=He("<n></n>",o)),r=Math.ceil(r),l._n!==r&&(l.textContent=l._n=r)};n.gun&&(n.gun.classList.toggle("hide",!e.gun),e.gun&&a(n.gun,e.gun[1])),n.rocket&&(n.rocket.classList.toggle("hide",e.rocket===null),e.rocket!==null&&a(n.rocket,e.rocket))}stats(t,e,n){const s=[],a=e.dog,o=(l,c,h,f)=>s.push(`<div class="m${f?" hot":""}">${l}<u><i style="transform:scaleX(${sn(c).toFixed(2)});background:${h}"></i></u></div>`);n.role!=="dog"&&o("🍺",e.beer,"#ffb01f",e.beer<.15),n.role!=="owner"&&(o("👅",1-a.tired,"#ff7f9a",a.tired>.75),o("💦",a.pee,"#ffe14a",a.pee>.9),o("💩",a.poo,"#b57a45",a.poo>.9)),a.fat>.04&&o("🌭",a.fat/1.6,"#ff9db0"),t.drunk>.06&&o("🥴",t.drunk,"#a6e05a");const r=s.join("");r!==this._st&&(this.el.st.innerHTML=this._st=r)}nose(t){const e=this.el.nose;e.classList.toggle("hide",!t),t&&(e.firstChild.style.transform=`rotate(${(-t.a*57.3).toFixed(0)}deg) scale(${(.7+t.k*.6).toFixed(2)})`,e.classList.toggle("near",t.near))}money(t,e,n){const s=this.el.mon;if(s.children[0].textContent=t.toLocaleString("cs-CZ")+" Kč",s.children[1].textContent=this.game?.team0?.pub?"hospoda je tvoje":`hospoda ${Math.min(100,Math.floor(t/ya*100))} %`,e&&(s.classList.remove("up"),s.offsetWidth,s.classList.add("up"),n)){const a=He(`<span>${ve(n)} <b>${e>0?"+":""}${e}</b></span>`,this.el.why);for(setTimeout(()=>a.remove(),2e3);this.el.why.children.length>3;)this.el.why.firstChild.remove()}}mission(t,e,n){const s=this.el.mis;s.className="cut",s.classList.toggle("hide",!t),s.innerHTML=ve(t)+(n?` <b>${n}</b>`:""),s.style.animation="none",s.offsetWidth,s.style.animation=""}done(t){const e=this.el.mis;e.className="cut ok",e.textContent="Hotovo!"+(t?` +${t} Kč`:""),e.style.animation="none",e.offsetWidth,e.style.animation=""}toast(t){this.to&&this.to.remove();const e=this.to=He(`<div id=toast class="cut"><div class=pp>${ve(t)}</div></div>`,this.root);clearTimeout(this.tt),this.tt=setTimeout(()=>e.remove(),2400)}bubble(t,e,n={}){const s=this.labs.find(r=>r.e===t&&r.b);if(s){if(s.pri&&!n.force)return;s.el.remove(),this.labs.splice(this.labs.indexOf(s),1)}const a=this.labs.filter(r=>r.b);if(a.length>5){const r=a[0];r.el.remove(),this.labs.splice(this.labs.indexOf(r),1)}const o=He(`<div class="bub${n.q?" q":""}"><span>${ve(e)}</span></div>`,this.lab);this.labs.push({el:o,e:t,b:1,t:n.q?.9:1.5+e.length*.055,pri:n.force,w:o.offsetWidth,h:o.offsetHeight})}pop(t,e,n="#fff"){const s=this.labs.filter(o=>!o.b);s.length>7&&(s[0].el.remove(),this.labs.splice(this.labs.indexOf(s[0]),1));const a=He(`<div class=pop style="color:${n}"><span>${ve(t)}</span></div>`,this.lab);this.labs.push({el:a,p:new W(e.x,e.y,e.z),t:1.15,w:a.offsetWidth,h:20})}labels(t,e){const n=this.v,s=this.W,a=this.H;this._hd||=new W;for(let o=this.labs.length-1;o>=0;o--){const r=this.labs[o];if(r.t-=t,r.t<=0||r.e&&!r.e.a){r.el.remove(),this.labs.splice(o,1);continue}r.e?r.e.a.headTop(n):n.copy(r.p);const c=n.distanceTo(e.position);n.project(e);const h=n.z>1||Math.abs(n.x)>1.25||Math.abs(n.y)>1.35;if(h!==r.off&&(r.off=h,r.el.style.visibility=h?"hidden":""),!h){const f=r.b?sn(7/c,.62,1):sn(8/c,.6,1.1),u=sn((n.x*.5+.5)*s,r.w*.5+4,s-r.w*.5-4),p=Math.max(r.h+8,(-n.y*.5+.5)*a);r.el.style.transform=`translate3d(${(u-r.w/2).toFixed(1)}px,${(p-r.h-6).toFixed(1)}px,0) scale(${f.toFixed(2)})`}}}err(t){if(this.er)return;const e=this.er=He(`<div id=err>${ve("CHYBA (vyfoť mi to): "+(t.message||t)+`
`+String(t.stack||"").split(`
`).slice(0,4).join(`
`).replace(/https?:\/\/[^\s)]*\//g,""))}</div>`,this.root);e.onclick=()=>e.remove()}names(t){const e=this.nms||=new Map,n=this.v,s=this.gfx.cam;for(const[a,o]of e)(!a.a||!t.net||!t.ents.includes(a))&&(o.remove(),e.delete(a));if(t.net)for(const a of t.ents){const o=t.nameOf(a);let r=e.get(a);if(!o){r&&(r.remove(),e.delete(a));continue}r||(r=He("<div class=nm></div>",this.lab),e.set(a,r)),r._t!==o&&(r.textContent=r._t=o),a.a.headTop(n),n.y+=.1;const l=n.distanceTo(s.position);n.project(s);const c=n.z>1||Math.abs(n.x)>1.1||Math.abs(n.y)>1.1||l>80;r.style.visibility=c?"hidden":"",c||(r.style.transform=`translate3d(${((n.x*.5+.5)*this.W).toFixed(1)}px,${((-n.y*.5+.5)*this.H).toFixed(1)}px,0) translate(-50%,-100%) scale(${sn(9/l,.7,1).toFixed(2)})`)}}tug(t){if(this.tg&&this.tg.remove(),this.tg=null,t){this.tg=He(`<div id=tug><p>${t.foe?"PŘETAHUJ! Drž a pouštěj":"DRŽ A POUŠTĚJ, ať je vodítko v zeleným"}</p><div class=b><div class=z></div><div class=n></div></div><div class=p><i></i></div></div>`,this.root);const e=this.tg;this.tq={z:e.querySelector(".z"),n:e.querySelector(".n"),p:e.querySelector(".p i"),w:e.querySelector(".b").clientWidth}}}trip(t){const e=He(`<div id=trip><span>${ve(t)}</span></div>`,this.root);setTimeout(()=>e.remove(),3e3)}count(t){this.cn&&this.cn.remove(),this.cn=He(`<div id=cnt><span>${t}</span></div>`,this.root);const e=this.cn;setTimeout(()=>e.remove(),820)}duel(t,e){if(this.dl&&this.dl.remove(),this.dl=null,document.documentElement.classList.toggle("duel",!!t),t){const n={eat:["Snědeno","Ťukej ŽER co nejrychlejc!"],sumo:["U kraje","Vytlač ho z kruhu. Rozjeď se a narvi to do něj!"],race:["Do hospody","Kdo je dřív v hospodě, bere ji!"]}[t.kind];this.dl=He(`<div id=duel><div>${t.kind==="sumo"?ve(e.name):"TY"}<u><i style="transform:scaleX(0)"></i></u></div><div>${t.kind==="sumo"?"TY":ve(e.name)}<u><i style="transform:scaleX(0)"></i></u></div></div>`,this.root),this.toast(n[1])}}duelBar(t,e){if(!this.dl)return;const n=this.dl.querySelectorAll("i");n[0].style.transform=`scaleX(${sn(t).toFixed(3)})`,n[1].style.transform=`scaleX(${sn(e).toFixed(3)})`}find(t,e,n,s){this.fc&&this.fc.remove();const a=this.fc=He(`<div id=find><div class="in cut"><img src="${this.thumb("f:"+t[0])}">${n?"<em>NOVÝ</em>":""}<div class=t style="background:${ko[t[3]][1]}">${ko[t[3]][0]}</div><h3>${ve(t[1])}</h3><p>${ve(t[7])}</p><b>${e} Kč</b></div></div>`,this.root);setTimeout(()=>a.remove(),3300)}tag(t,e){const n=He(`<div id=find><div class="in cut"><div style="font-size:74px;line-height:1;margin-top:-34px">🏅</div><h3>${ve(t.name)} poražen</h3><p>Zlatá známka ${e} ze 3. ${e<3?"Ještě to neber osobně, zbytek čeká.":"Teď už jen peníze a hospoda je tvoje."}</p></div></div>`,this.root);setTimeout(()=>n.remove(),4200)}win(t){this.panel("Hospoda je tvoje!",'<div style="text-align:center;padding:14px 10px"><div style="font-size:84px">🍻</div><p style="font-size:18px;line-height:1.3;margin:10px 0">Pivo máš od teď navždy zdarma.<br>Pes má vlastní barovou stoličku.<br>Lahváče u vchodu nejsou uklizený, ale to nejsou nikdy.</p></div>',["Na zdraví",()=>this.close()])}thumb(t){if(this.th[t])return this.th[t];const[e,n]=t.split(":");let s;return e==="f"?s=mf(ps.find(a=>a[0]===n)):e==="g"?s=new fe(Fl(n),ye({ns:"20."})):s=jn(n),e==="g"&&(s.rotation.y=-1.15),this.th[t]=this.gfx.thumb(s)}close(t){this.pn&&(this.pn.remove(),this.pn=null,this.pc&&this.game&&!this.game.paused&&this.lock())}panel(t,e,n,s){this.pn&&(this.pn.remove(),this.pn=null),this.wasL=0,document.pointerLockElement&&document.exitPointerLock();const a=this.game,o=this.pn=He(`<div class=pan><div class=box><header><span>${ve(t)}</span><small>${a&&a.team0?a.team0.money.toLocaleString("cs-CZ")+" Kč":""}</small><button data-x>✕</button></header>${s?"<div class=tabs></div>":""}<div class=list>${e}</div></div></div>`,this.root);if(o.addEventListener("pointerdown",r=>{r.target===o&&this.close()}),o.querySelector("[data-x]").onclick=()=>{Te("klik"),this.close()},n){const r=He(`<button class="go ok" style="justify-self:center;margin:4px 0 8px;padding:14px 34px 11px;font-size:19px">${n[0]}</button>`,o.querySelector(".list"));r.onclick=n[1]}return o}shop(t,e){const n={food:"Žrádlo",leash:"Vodítka",up:"Vylepšení",gun:"Kanóny",sell:"Prodat",pub:"Koupit hospodu"},s=e==="hospoda"?["food","sell","gun","pub"]:e==="voditka"?["leash","up","gun","sell"]:["food","sell","up"];let a=this.lastTab&&s.includes(this.lastTab)?this.lastTab:s[0];const o=this.panel({hospoda:"Hospoda Parukářka",voditka:"Vodítka a výzbroj",parky:"Párky u Milana",parky2:"Párky u louky"}[e]||"Krám","",null,1),r=o.querySelector(".tabs"),l=o.querySelector(".list"),c=t.team0,h=(m,d,_,M="")=>`<button class="go ${M}" data-b="${d}" data-i="${_}">${m}</button>`,f=(m,d,_,M)=>`<div class=it>${m}<div><h4>${ve(d)}</h4><p>${ve(_)}</p></div>${M}</div>`,u=m=>`<img src="${this.thumb(m)}" alt="">`,p=m=>`<e>${m}</e>`,g=m=>c.money<m?"no":"",v=()=>{o.querySelector("header small").textContent=c.money.toLocaleString("cs-CZ")+" Kč",r.innerHTML=s.map(d=>`<button data-t=${d} class="${d===a?"on":""}">${n[d]}${d==="sell"&&c.bag.length?" ("+c.bag.length+")":""}</button>`).join("");let m="";if(a==="food"&&(m=rf.map(d=>f(d.id==="pivo"?p("🍺"):d.id==="kafe"?p("☕"):u("i:"+({psipivo:"miska",rizek:"steak"}[d.id]||d.id)),d.n+(c.inv[d.id]?` (máš ${c.inv[d.id]})`:""),d.t,h((c.pub&&d.id==="pivo"?0:d.p)+" Kč","food",d.id,g(d.p)))).join("")),a==="leash"&&(m=Object.entries(ys).map(([d,_])=>f(p({klasika:"🦮",flexi:"🧵",guma:"🪀",buty:"🌭",svetylka:"🎄",hadice:"🍺",kotva:"⚓",bluetooth:"📶",papir:"🧻"}[d]),_.name,`${_.txt} Dosah ${String(_.len).replace(".",",")} m.`,c.lt===d?h("Mám","x",d,"ok"):(c.own||{klasika:1})[d]?h("Vzít","leash",d):h(_.price+" Kč","leash",d,g(_.price)))).join("")),a==="up"&&(m=lf.map(d=>{const _=c.ups[d.id]||0;return f(p({cumak:"👃",drapy:"🐾",plice:"🫁",tuplak:"🍻",boty:"👟"}[d.id]),d.n+(_?` ${_}/${d.p.length}`:""),d.t,_>=d.p.length?h("Max","x","","ok"):h(d.p[_]+" Kč","up",d.id,g(d.p[_])))}).join("")),a==="gun"&&(m=Ea.map(d=>{const _=c.guns[d.id],M=Math.ceil(c.ammo[d.id]||0);return f(u("g:"+d.id),d.n+(_?` (${M})`:""),d.t,_?`<div style="display:grid;gap:7px">${d.w==="o"?h(c.gun===d.id?"Schovat":"Vytáhnout","eq",d.id,c.gun===d.id?"ok":""):""}${d.ap?h(`+${d.a} za ${d.ap}`,"gun",d.id,g(d.ap)):""}</div>`:h(d.p+" Kč","gun",d.id,g(d.p)))}).join("")),a==="sell"){const d=c.bag.reduce((_,M)=>_+M[1],0);m=c.bag.length?`<div style="text-align:center">${h(`Prodat všechno za ${d} Kč`,"sell","","ok")}</div>`+c.bag.slice().reverse().map(_=>{const M=ps.find(S=>S[0]===_[0]);return f(u("f:"+_[0]),M[1],M[7],`<b>${_[1]} Kč</b>`)}).join(""):'<p style="text-align:center;padding:26px 10px;font-size:16px;line-height:1.35">Nic nemáš.<br>Pusť psa čmuchat, vykopej něco a zatáhni.</p>'}if(a==="pub"){const d=(c.tags||[]).length;m=`<div style="text-align:center;padding:8px 6px 12px"><div style="font-size:64px;line-height:1.1">🍻</div><p style="font-size:16.5px;line-height:1.32;margin:6px 0 14px">${c.pub?"Už je tvoje. Pivo za nula.":`Hospoda stojí ${ya.toLocaleString("cs-CZ")} Kč a tři zlatý známky od psích alfáků.<br>Známky ${d} ze 3, peníze ${Math.min(100,Math.floor(c.money/ya*100))} %.`}</p>${c.pub?"":h("Koupit hospodu","pub","",d<3||c.money<ya?"no":"ok")}</div>`}l.innerHTML=m};r.onclick=m=>{const d=m.target.closest("button")?.dataset.t;d&&(this.lastTab=a=d,Te("klik"),v(),l.scrollTop=0)},l.onclick=m=>{const d=m.target.closest("[data-b]");if(d&&d.dataset.b!=="x"){const _=l.scrollTop;t.buy(d.dataset.b,d.dataset.i),this.pn===o&&(v(),l.scrollTop=_)}},v()}league(t){const e=t.team0,n=e.lg||0;let s=50;const o=this.panel("Psí liga","",null).querySelector(".list"),r=()=>{o.innerHTML=`<div style="text-align:center;font-size:15px;line-height:1.3">Přetahovaná o buřta. Kdo přetáhne, bere dvojnásobek sázky a prémii.<div style="display:flex;gap:7px;justify-content:center;margin:10px 0 2px">${[20,50,100,250].map(l=>`<button class="go ${l===s?"ok":e.money<l?"no":""}" data-s=${l}>${l} Kč</button>`).join("")}</div></div>`+cf.map((l,c)=>`<div class=it style="${c>n?"opacity:.45":""}"><e>${c<n?"🏆":c===n?"🐶":"🔒"}</e><div><h4>${c+1}. ${ve(l[1])}</h4><p>Prémie ${l[2]} Kč${c>n?", nejdřív poraz předchozího":""}</p></div>${c<=n?`<button class="go ${e.money<s?"no":""}" data-l=${c}>Zápas</button>`:""}</div>`).join("")};o.onclick=l=>{const c=l.target.closest("[data-s]"),h=l.target.closest("[data-l]");if(c&&(s=+c.dataset.s,Te("klik"),r()),h){if(e.money<s)return this.toast("Na sázku nemáš");this.close(),t.league(+h.dataset.l,s)}},r()}atlasP(){const t=this.game.team0,e=Object.keys(t.got).length,n=this.panel(`Nálezy ${e} z ${ps.length}`,`<div class=grid>${ps.map(s=>`<div class="cell${t.got[s[0]]?"":" no"}" style="border-bottom:4px solid ${ko[s[3]][1]}"><img src="${this.thumb("f:"+s[0])}">${t.got[s[0]]?ve(s[1])+(t.got[s[0]]>1?" ×"+t.got[s[0]]:""):"???"}</div>`).join("")}</div>`);n._bag=1}swapP(){const t=this.game;if(!(!t||t.paused||t.duel||t.tug)){if(t.net&&t.team0.mate||t.net&&t.info.mate){t.send({k:"ev",t:"swap"}),this.toast("Ptám se partnera na výměnu");return}t.setRole({owner:"dog",dog:"both",both:"owner"}[t.role]),t.snap=0,this.toast({owner:"Teď jsi páníček, pes je robot",dog:"Teď jsi pes, páníček je robot",both:"Hraješ oba. Levej palec páníček, pravej pes"}[t.role]),t.net&&(t.info.r=t.role,t.net.setMe(t.info)),this.mission(t.mText(),0,"")}}askSwap(t){return this.panel("Výměna rolí",`<p style="text-align:center;font-size:18px;padding:12px">${ve(t)} si chce prohodit role.</p>`,["Jasně",()=>{this.close(),this.game.send({k:"ev",t:"swapok",r:this.game.role}),this.game.swapSeats()}])}menuP(){const t=this.game,e=ms.on,n=this.panel("Pauza na pivo",`<div class=it><e>${e?"🔊":"🔇"}</e><div><h4>Zvuk</h4></div><button class="go ${e?"ok":"no"}" data-a=snd>${e?"Zapnutej":"Vypnutej"}</button></div><div class=it><e>🌇</e><div><h4>Denní doba</h4></div><div style="display:flex;gap:6px">${[["zlata","🌇"],["den","☀️"],["noc","🌙"]].map(([s,a])=>`<button class="go ${this.gfx.tod===s?"ok":""}" data-d=${s} style="padding:9px 12px">${a}</button>`).join("")}</div></div><div class=it><e>👥</e><div><h4>Parta${t.net?" "+ve(t.net.room):""}</h4><p>${t.net?(t.net.peers.size?"S tebou: "+[...t.net.peers.values()].map(s=>ve(s.me.n)).join(", "):"Zatím nikdo")+". Max 6 lidí, 3 dvojice. Peníze a postup máte společný.":"Pozvi kámoše odkazem. Max 6 lidí ve 3 dvojicích, společný peníze."}</p></div><button class=go data-a=inv>Pozvat</button></div><div class=it><e>👕</e><div><h4>Převlíct</h4><p>Outfity páníčka a psa</p></div><div style="display:flex;gap:6px"><button class=go data-a=oo>🧍</button><button class=go data-a=od>🐕</button></div></div><div class=it><e>🏠</e><div><h4>Zpátky na začátek louky</h4></div><button class=go data-a=home>Šup</button></div><div class=it><e>🚪</e><div><h4>Hlavní menu</h4><p>Hra se ukládá sama</p></div><button class=go data-a=quit>Odejít</button></div><p style="font-size:12px;text-align:center;font-weight:700;margin:4px 8px 0">Výkon: ${Math.round(this.gfx.fps||0)} fps, rozlišení ${Math.round((this.gfx.scaleK||1)*100)} %, kvalita ${fi.tier??fi.t??fi.l??"?"}, verze 12-25 17:56</p><p style="font-size:11px;line-height:1.35;opacity:.7;text-align:center;font-weight:600;margin:6px 8px">Mapa © přispěvatelé OpenStreetMap (ODbL). Terén, výšky a ortofoto © ČÚZK (CC BY 4.0), upraveno. Pohyby postav Microsoft Rocketbox (MIT). Zvuky z Freesound (CC0) přes ESC-50. Písmo Grandstander (OFL). Engine three.js. Postavy, psi a příběhy jsou kreslená nadsázka.</p>`);n.querySelector(".list").onclick=s=>{const a=s.target.closest("[data-a]")?.dataset.a,o=s.target.closest("[data-d]")?.dataset.d;if(o&&(this.onTime(o),this.menuP()),a==="snd"&&(hf(!e),this.menuP()),a==="inv"&&this.invite(),a==="home"&&(this.close(),t.place(t.team0),t.snap=1),a==="quit"&&(location.href=location.pathname),a==="oo"||a==="od"){const r=t.team0,l=a==="oo"?"ol":"dl";r[l]++,t.recast(r),t.net&&(t.info[l]=r[l],t.net.setMe(t.info)),Te("svist")}}}async invite(){const t=this.onInvite();try{if(navigator.share&&matchMedia("(pointer:coarse)").matches){await navigator.share({title:"Na vodítku",text:"Pojď na Parukářku. Jeden drží vodítko, druhej je pes.",url:t});return}}catch(e){if(e.name==="AbortError")return}try{await navigator.clipboard.writeText(t),this.toast("Odkaz zkopírovanej, pošli ho kámošům")}catch{this.panel("Odkaz pro partu",`<input value="${ve(t)}" readonly style="width:100%;padding:14px;background:#fff8e6;border-radius:12px;user-select:text;-webkit-user-select:text" onclick="this.select()">`)}}party(t){const e=t.net.peers.size;this.pc!==e&&(this.pc=e,this.toast(e?`V parku je vás ${e+1}`:"Čekáš na partu"))}drawMap(t,e){const n=this.map,s=t.me,a=184,o=1.05,r=92;n.save(),n.clearRect(0,0,a,a),n.beginPath(),n.arc(r,r,r,0,7),n.clip(),n.fillStyle="#9cbb62",n.fillRect(0,0,a,a),n.translate(r,r),n.rotate(t.cam.yaw-Math.PI),n.scale(o,o),n.translate(-s.pos.x,-s.pos.z),n.drawImage(e,-360,-240,860,480);const l=(h,f,u,p,g)=>{n.beginPath(),n.arc(h,f,u,0,7),n.fillStyle=p,n.fill(),g&&(n.lineWidth=1.6,n.strokeStyle=g,n.stroke())};for(const h of t.poops)l(h.pos.x,h.pos.z,2.2,"#6b3f1a");for(const h of t.npcs)h.type==="fet"&&l(h.pos.x,h.pos.z,3.4,"#7be04a","#24150d");{const h=(f,u,p,g)=>{f-s.pos.x,u-s.pos.z,n.save(),n.translate(f,u),n.rotate(-(t.cam.yaw-Math.PI)),n.font=g+"px system-ui",n.textAlign="center",n.textBaseline="middle",n.fillText(p,0,0),n.restore()};for(const f of t.places())f.big&&Math.hypot(f.x-s.pos.x,f.z-s.pos.z)<100&&h(f.x,f.z,f.i,24)}for(const h of t.teams)for(const f of[h.owner,h.dog])l(f.pos.x,f.pos.z,f===s?5:4,h===t.team0?f.kind==="dog"?"#ff7f3a":"#fff":"#58c8ff","#24150d");const c=t.way&&t.way();if(c){let h=c.x-s.pos.x,f=c.z-s.pos.z;const u=Math.hypot(h,f),p=78/o;u>p&&(h*=p/u,f*=p/u),l(s.pos.x+h,s.pos.z+f,6.5,"#e5402c","#fff")}n.restore()}mapP(){const t=this.game;if(!t||!t.team0)return;if(this.pn&&this.pn._map)return this.close();const e=-222,n=458,s=-132,a=128,o=t.me,r=t.places(),l=M=>((M-e)/(n-e)*100).toFixed(2)+"%",c=M=>((M-s)/(a-s)*100).toFixed(2)+"%",h=t.way(),f=M=>Math.hypot(M.x-o.pos.x,M.z-o.pos.z),u=M=>M.id.startsWith("alfa_")&&t.npcs.some(S=>S.beat&&"alfa_"+S.b?.id===M.id),p=r.map((M,S)=>`<button class="pin${M.big?" big":""}${u(M)?" ok":""}" data-p=${S} style="left:${l(M.x)};top:${c(M.z)}"><i>${u(M)?"✅":M.i}</i>${M.big?`<span>${ve(M.name.replace(" Parukářka","").replace(", feťáci",""))}</span>`:""}</button>`).join(""),g=[...r].sort((M,S)=>(S.big||0)-(M.big||0)||f(M)-f(S)).filter(M=>M.id!=="start"&&!M.id.startsWith("font")).map(M=>`<button class=pl data-p=${r.indexOf(M)}><i>${M.i}</i><span>${ve(M.name)}</span><b>${Math.round(f(M)/10)*10} m</b></button>`).join(""),v=this.panel("Mapa Parukářky",`<div class=mp><div class=mw><div class=mi style="aspect-ratio:${n-e}/${a-s}"><canvas width=1360 height=520></canvas>${p}</div></div><div class=ml>${h&&h.goal?`<button class="pl goal" data-goal=1><i>${h.i}</i><span>Úkol: ${ve(h.name)}</span><b>${Math.round(Math.hypot(h.x-o.pos.x,h.z-o.pos.z)/10)*10} m</b></button>`:""}${t.wp?'<button class="pl goal" data-off=1><i>✖️</i><span>Zrušit navigaci</span></button>':""}${g}</div></div>`);v._map=1,v.classList.add("mapa");const m=v.querySelector("canvas"),d=m.getContext("2d");this.mapTick=()=>{const S=this.base;d.setTransform(1,0,0,1,0,0),d.clearRect(0,0,1360,520),d.fillStyle="#9cbb62",d.fillRect(0,0,1360,520),d.setTransform(2,0,0,2,-e*2,-s*2),S&&d.drawImage(S,-360,-240,860,480);const A=t.way();if(A){const R=t.W.route(t.W.nearest(o.pos.x,o.pos.z),t.W.nearest(A.x,A.z)).map(L=>t.W.nodes[L]);d.beginPath(),d.moveTo(o.pos.x,o.pos.z);for(const L of R)d.lineTo(L.x,L.z);d.lineTo(A.x,A.z),d.lineWidth=5,d.strokeStyle="#24150d",d.lineJoin="round",d.stroke(),d.lineWidth=2.6,d.strokeStyle="#ffb01f",d.setLineDash([7,5]),d.stroke(),d.setLineDash([])}const y=(R,L,P)=>{d.beginPath(),d.arc(R.pos.x,R.pos.z,L,0,7),d.fillStyle=P,d.fill(),d.lineWidth=1.6,d.strokeStyle="#24150d",d.stroke()};for(const R of t.npcs)R.type==="fet"&&y(R,3.6,"#7be04a");for(const R of t.teams)for(const L of[R.dog,R.owner])L!==o&&y(L,4,R===t.team0?"#ff7f3a":"#58c8ff");const x=o.yaw,b=9;d.beginPath(),d.moveTo(o.pos.x+Math.sin(x)*b,o.pos.z+Math.cos(x)*b),d.lineTo(o.pos.x+Math.sin(x+2.5)*b,o.pos.z+Math.cos(x+2.5)*b),d.lineTo(o.pos.x+Math.sin(x-2.5)*b,o.pos.z+Math.cos(x-2.5)*b),d.closePath(),d.fillStyle="#e5402c",d.fill(),d.lineWidth=2,d.strokeStyle="#fff",d.stroke()},this.mapTick(),v.addEventListener("click",M=>{const S=M.target.closest("[data-p]"),A=M.target.closest("[data-off]"),y=M.target.closest("[data-goal]");S&&(t.setWay(r[+S.dataset.p]),this.close()),(A||y)&&(t.wp=null,t.trT=0,Te("klik"),this.close())});const _=v.querySelector(".mw");_.scrollLeft=(o.pos.x-e)/(n-e)*_.scrollWidth-_.clientWidth/2}wayMark(t){const e=this.el.wp,n=!t.paused&&t.way&&t.way(),s=t.me,a=n?Math.hypot(n.x-s.pos.x,n.z-s.pos.z):0;if(!n||a<8||this.tg||this.pn){this._wh||(e.classList.add("hide"),this._wh=1);return}this._wh!==0&&(e.classList.remove("hide"),this._wh=0);const o=this.gfx.cam,r=this.v.set(n.x,t.W.height(n.x,n.z)+2.9,n.z).applyMatrix4(o.matrixWorldInverse),l=Math.tan(o.fov*Math.PI/360),c=-r.z;let h=c>.5?r.x/(c*l*o.aspect):r.x>0?9:-9,f=c>.5?-r.y/(c*l):.1;const u=1-116/this.W,p=Math.abs(h)>u;h=sn(h,-u,u);const g=(h*.5+.5)*this.W,v=this.portrait?236:112,m=p?this.H*.42:sn((f*.5+.5)*this.H,v,this.H*.6);e.style.transform=`translate3d(${g.toFixed(1)}px,${m.toFixed(1)}px,0) translate(-50%,-50%)`;const d=p?h>0?"r":"l":"d";this._wc!==d&&(this._wc=d,e.dataset.d=d);const _=Math.max(a,t.trX===n.x&&t.wayLen||0),M=(_>100?Math.round(_/10)*10:Math.round(_))+" m";this._ws!==M&&(this._ws=M,e.children[1].textContent=M),this._wi!==n.i&&(this._wi=n.i,e.children[0].textContent=n.i)}frame(t,e){if(this.labels(t,this.gfx.cam),this.names(e),this.wayMark(e),this.pn&&this.pn._map&&(this.mt_=(this.mt_||0)+t)>.25&&(this.mt_=0,this.mapTick()),this.tg&&e.tug){const n=e.tug,s=this.tq.w;this.tq.z.style.transform=`translate3d(${((n.tg-n.w)*s).toFixed(1)}px,0,0) scaleX(${(n.w*2).toFixed(3)})`,this.tq.n.style.transform=`translate3d(${(n.z*s).toFixed(1)}px,0,0)`,this.tq.p.style.transform=`scaleX(${sn(n.p).toFixed(3)})`,this.tg.classList.toggle("bad",!n.ok)}if(this.beat&&e.team0){const n=e.team0.dog;if(n.run===2&&!(n.rocket>0)){const s=((n.a.ph-.05)%1+1)%1,a=Math.min(s,1-s);this.beat.style.opacity="1",this.beat.style.transform=`scale(${(1+s*.34).toFixed(3)})`,this.beat.style.borderColor=a<.2?"#7fe06b":"#ffb01f"}else this.beat.style.opacity!=="0"&&(this.beat.style.opacity="0")}this.ld&&performance.now()-this.lt>260&&(e.team0.owner.brace=.15),this.fire&&e.team0.gun&&e.role!=="dog"&&e.shoot(e.team0.owner,1)}title(t){const e=this.sel=t.pick,n=t.room?"w":"r",s=r=>r.toLocaleString("cs-CZ")+" Kč";t.room&&(e.w=["any","owner","dog"].includes(e.w)?e.w:"any");const a=this.mn=He(`<div id=menu><div id=logo><span>NA</span> <span>VODÍTKU</span><small>${t.room?"Parta "+ve(t.room)+(t.saved!==null?", uloženo "+s(t.saved):""):"Parukářka, Žižkov. Jeden drží, druhej táhne."}</small></div><input id=nm maxlength=14 placeholder="Přezdívka" value="${ve(e.n)}" autocomplete=off><div id=pick class=pt><div class=row><div class=ch data-w=o></div><div class=ch data-w=d></div></div><div class=seg>${(t.room?[["any","VOLNÝ MÍSTO","půlka dvojice kámoše"],["owner","PÁNÍČEK","vlastní dvojice"],["dog","PES","k páníčkovi, co ho nemá"]]:[["owner","PÁNÍČEK","pes je robot"],["dog","PES","páníček je robot"],["both","OBA","dva palce, dvě postavy"]]).map(([r,l,c])=>`<button data-r=${r}>${l}<small>${c}</small></button>`).join("")}</div><div class="cta${!t.room&&t.last?" tri":""}"><button data-go=solo>${t.room?"PŘIDAT SE":t.solo?"POKRAČOVAT":"DO PARKU"}${!t.room&&t.solo?`<small>${s(t.solo)}</small>`:""}</button><button data-go=party>${t.room?"HRÁT SÁM":"S KÁMOŠEMA"}${t.room?"":"<small>nová parta</small>"}</button>${!t.room&&t.last?`<button data-go=last>PARTA<small>${ve(t.last.room)}, ${s(t.last.money)}</small></button>`:""}</div></div></div>`,this.root),o=()=>{for(const[r,l,c,h]of[["o",Zn,e.o,"ol"],["d",Ks,e.d,"dl"]]){const f=l[c],u=f.looks?f.looks.length:1;a.querySelector(`[data-w=${r}]`).innerHTML=`<button data-s=-1>◀</button><div><b>${ve(f.name)}</b><i>${ve(f.line||"Pravej pes. Mluví jen haf.")}</i><q>${u>1?f.looks.map((p,g)=>`<button data-l=${g} class="${g===e[h]%u?"on":""}"></button>`).join(""):""}</q></div><button data-s=1>▶</button>`}a.querySelectorAll("[data-r]").forEach(r=>r.classList.toggle("on",r.dataset.r===e[n]))};o(),a.addEventListener("click",r=>{const l=r.target.closest("button");if(!l)return;Te("klik");const c=l.closest("[data-w]")?.dataset.w;if(l.dataset.s){const h=c==="o"?Zn:Ks;if(e[c]=(e[c]+ +l.dataset.s+h.length)%h.length,e[c==="o"?"ol":"dl"]=0,c==="o"){const f=Ks.findIndex(u=>u.owner===Zn[e.o].id);f>=0&&(e.d=f,e.dl=0)}t.onPick(c)}if(l.dataset.l&&(e[c==="o"?"ol":"dl"]=+l.dataset.l,t.onPick(c)),l.dataset.r&&(e[n]=l.dataset.r,t.onPick("r")),l.dataset.go){e.n=a.querySelector("#nm").value.trim()||"Bezejmennej",t.onStart(l.dataset.go);return}o()})}play(t){this.mn&&this.mn.remove(),this.mn=null,this.hud.classList.remove("hide"),this.role(t.role),this.money(t.team0.money,0),this.mission(t.mText(),0,""),matchMedia("(pointer:coarse)").matches||this.el.gh.classList.add("hide")}}const Mf=new TextEncoder,bf=new TextDecoder,vo=i=>{const t=Mf.encode(i);return[t.length>>8,t.length&255,...t]},yf=i=>{const t=[];do{let e=i%128;i=i>>7,i&&(e|=128),t.push(e)}while(i);return t},tu=(i,t)=>new Uint8Array([i,...yf(t.length),...t]);class Bx{constructor(t,e,n,s){this.url=t,this.id=e,this.topic=n,this.on=s,this.ok=!1,this.dead=!1,this.open()}open(){if(this.dead)return;let t;try{t=new WebSocket(this.url,"mqtt")}catch{return}this.w=t,t.binaryType="arraybuffer",this.buf=new Uint8Array(0),t.onopen=()=>t.send(tu(16,[...vo("MQTT"),4,2,0,40,...vo(this.id+Math.random().toString(36).slice(2,6))])),t.onmessage=e=>this.data(new Uint8Array(e.data)),t.onclose=()=>{this.ok=!1,clearInterval(this.pi),this.dead||setTimeout(()=>this.open(),2500+Math.random()*2500)},t.onerror=()=>{try{t.close()}catch{}}}data(t){const e=new Uint8Array(this.buf.length+t.length);e.set(this.buf),e.set(t,this.buf.length);let n=0;for(;n<e.length;){let s=1,a=0,o=n+1,r;do{if(o>=e.length){this.buf=e.slice(n);return}r=e[o++],a+=(r&127)*s,s*=128}while(r&128);if(o+a>e.length){this.buf=e.slice(n);return}this.packet(e[n],e.subarray(o,o+a)),n=o+a}this.buf=new Uint8Array(0)}packet(t,e){const n=t>>4;if(n===2)this.w.send(tu(130,[0,1,...vo(this.topic+"/#"),0])),this.pi=setInterval(()=>{this.w.readyState===1&&this.w.send(new Uint8Array([192,0]))},25e3);else if(n===9)this.ok=!0,this.onok&&this.onok();else if(n===3){const s=e[0]<<8|e[1];this.on(bf.decode(e.subarray(2,2+s)),e.subarray(2+s))}}pub(t,e){if(this.ok&&this.w.readyState===1){const n=vo(this.topic+"/"+t),s=new Uint8Array(n.length+e.length);s.set(n),s.set(e,n.length);const a=yf(s.length),o=new Uint8Array(1+a.length+s.length);o[0]=48,o.set(a,1),o.set(s,1+a.length),this.w.send(o)}}close(){this.dead=!0,clearInterval(this.pi);try{this.w.close()}catch{}}}const Hx=["wss://broker.emqx.io:8084/mqtt","wss://broker.hivemq.com:8884/mqtt","wss://test.mosquitto.org:8081/mqtt"];class Gx{constructor(t,e,n){this.room=t,this.id=Math.random().toString(36).slice(2,8),this.me=e,this.cb=n,this.peers=new Map,this.seen=new Map,this.n=0,this.t0=Date.now();const s=new URLSearchParams(location.search).get("mq");this.m=(s?[s]:Hx).map(a=>{const o=new Bx(a,"pvk"+this.id,"parukarka-navoditku/"+t,(r,l)=>this.recv(r,l));return o.onok=()=>this.hello(),o}),this.iv=setInterval(()=>this.beat(),2e3),addEventListener("pagehide",this.bye=()=>this.send({k:"bye"},null,!0))}get online(){return this.m.some(t=>t.ok)}raw(t,e,n){this.n++;const s=Mf.encode(JSON.stringify(n?[this.id,this.n,t,n]:[this.id,this.n,t])),a=e||"a";for(const o of this.m)o.pub(a,s)}live(t){return!!(t&&t.dc&&t.dc.readyState==="open")}hello(){this.raw({k:"hi",me:this.me,t:this.t0,c:[...this.peers.values()].filter(t=>this.live(t)).map(t=>t.id)})}beat(){this.hello();const t=Date.now();for(const[e,n]of this.peers){if(t-n.last>9e3){this.drop(e);continue}this.id>e||(this.live(n)&&(n.c||[]).includes(this.id)?n.bad=0:(n.bad=(n.bad||0)+1)>4&&(n.tries=n.tries||0)<5&&(n.bad=0,n.tries++,this.rtc(n,!0)))}}drop(t){const e=this.peers.get(t);if(e){this.peers.delete(t);try{e.pc&&e.pc.close()}catch{}this.cb.leave(t,e)}}send(t,e=null,n=!1){const s=e?[e]:[...this.peers.keys()],a=[],o=JSON.stringify(t),r=t.k==="s"||t.k==="n";for(const l of s){const c=this.peers.get(l);if(c&&c.dc&&c.dc.readyState==="open"&&!n){const h=!r&&c.rc&&c.rc.readyState==="open"?c.rc:c.dc;h.bufferedAmount<(r?6e4:1e6)&&h.send(o)}else e?this.raw(t,e):a.push(l)}a.length&&this.raw(t,null,a.length===s.length?void 0:a)}recv(t,e){const n=t.slice(t.lastIndexOf("/")+1);if(n!=="a"&&n!==this.id)return;let s;try{s=JSON.parse(bf.decode(e))}catch{return}const[a,o,r,l]=s;if(a===this.id||l&&!l.includes(this.id))return;const c=this.seen.get(a)||this.seen.set(a,[]).get(a);if(c.includes(o))return;c.push(o),c.length>80&&c.splice(0,40);const h=this.peers.get(a);h&&(h.last=Date.now()),this.msg(a,r)}msg(t,e){let n=this.peers.get(t);if(e.k==="hi"){if(!n)n={id:t,me:e.me,t:e.t,c:e.c,last:Date.now(),ice:[]},this.peers.set(t,n),this.hello(),this.cb.join(t,n),this.id<t&&this.rtc(n,!0);else{const s=JSON.stringify(n.me)!==JSON.stringify(e.me);n.me=e.me,n.c=e.c,s&&this.cb.update(t,n)}return}if(n){if(e.k==="bye")return this.drop(t);if(e.k==="sdp")return this.sdp(n,e.d,e.s);if(e.k==="ice"){n.pc&&n.s===e.s&&n.pc.remoteDescription?n.pc.addIceCandidate(e.c).catch(()=>{}):n.ice.push([e.s,e.c]);return}this.cb.msg(t,e,n)}}rtc(t,e,n){if(typeof RTCPeerConnection>"u")return;if(t.pc)try{t.pc.onicecandidate=t.pc.ondatachannel=null,t.pc.close()}catch{}t.dc=t.rc=null,t.s=n=n||Math.random().toString(36).slice(2,7);const s=t.pc=new RTCPeerConnection({iceServers:[{urls:["stun:stun.l.google.com:19302","stun:stun.cloudflare.com:3478"]}]});s.onicecandidate=o=>o.candidate&&this.raw({k:"ice",c:o.candidate.toJSON(),s:n},t.id);const a=o=>{o.label==="r"?t.rc=o:t.dc=o,o.onmessage=r=>{t.last=Date.now();try{this.msg(t.id,JSON.parse(r.data))}catch{}}};e?(a(s.createDataChannel("g",{ordered:!1,maxRetransmits:1})),a(s.createDataChannel("r")),s.createOffer().then(o=>s.setLocalDescription(o)).then(()=>this.raw({k:"sdp",d:s.localDescription,s:n},t.id)).catch(()=>{})):s.ondatachannel=o=>a(o.channel)}async sdp(t,e,n){try{if(e.type==="offer"&&this.rtc(t,!1,n),!t.pc||t.s!==n)return;await t.pc.setRemoteDescription(e),t.ice.splice(0).forEach(([s,a])=>s===n&&t.pc.addIceCandidate(a).catch(()=>{})),e.type==="offer"&&(await t.pc.setLocalDescription(await t.pc.createAnswer()),this.raw({k:"sdp",d:t.pc.localDescription,s:n},t.id))}catch{}}get host(){let t=[this.t0,this.id];for(const e of this.peers.values())(e.t<t[0]||e.t===t[0]&&e.id<t[1])&&(t=[e.t,e.id]);return t[1]}get isHost(){return this.host===this.id}setMe(t){this.me=t,this.hello()}close(){this.bye(),clearInterval(this.iv),removeEventListener("pagehide",this.bye);for(const t of this.peers.values())try{t.pc&&t.pc.close()}catch{}setTimeout(()=>this.m.forEach(t=>t.close()),200)}}const eu=()=>{const i=["pivo","parek","bobek","voditko","bourak","knedlik","rizek","gulas","zizkov","kopec","pena","tlapka","cumak","ocas","obojek","haf"];return i[Math.floor(Math.random()*i.length)]+"-"+i[Math.floor(Math.random()*i.length)]+"-"+Math.floor(10+Math.random()*90)},Cn=new URLSearchParams(location.search),Vo=document.getElementById("load"),iu=Vo.querySelector("i"),Vx=i=>{console.error(i),Vo.querySelector("p").textContent="Něco se pokazilo: "+(i.message||i)+". Zkus stránku načíst znova."};(async()=>{Xg();const i=new $g(document.getElementById("c"));i.time(Cn.get("t")||"zlata");const t=new Ox,e=new Yg(i);t.gfx=i;const[n]=await Promise.all([fetch("char/anims.gz").then(C=>C.arrayBuffer()).then(async C=>new Uint8Array(C,0,2)[0]!==31?C:typeof DecompressionStream<"u"?new Response(new Blob([C]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer():(await nu(()=>import("./fflate.module-_UCOGylI.js"),[],import.meta.url)).gunzipSync(new Uint8Array(C)).buffer),e.load(C=>iu.style.transform=`scaleX(${C*.9})`),document.fonts.load("900 20px Hra").catch(()=>{})]);Ri.clips=new tx(n);const s=new cc(i,e,t);t.game=null;const a={n:"",o:0,d:0,ol:0,dl:0,r:"dog"};try{Object.assign(a,JSON.parse(localStorage.getItem("navoditkuP")||"{}"))}catch{}["owner","dog","both"].includes(a.r)||(a.r="dog"),Zn[a.o]||(a.o=0),Ks[a.d]||(a.d=0);const o=Cn.get("room"),r=()=>({id:"me",owner:Zn[a.o].id,dog:Ks[a.d].id,ol:a.ol,dl:a.dl}),l=()=>{s.team0&&s.removeTeam(s.team0),s.team0=s.addTeam(r()),s.me=s.team0.owner,s.role="owner",s.team0.owner.ctl=s.team0.dog.ctl="me",c()},c=()=>{const C=s.team0,k=e.poi("start");C.owner.pos.set(k.x-15,0,k.z-1.2),C.dog.pos.set(k.x-15.6,0,k.z-2.9),C.owner.yaw=1.15,C.dog.yaw=1.45;for(const N of[C.owner,C.dog])N.pos.y=e.height(N.pos.x,N.pos.z),N.a.lastYaw=N.yaw;C.leash.init=!1};s.world(),l(),i.farShadow&&e.shadows();let h=!0,f=0;const u=C=>{i.time(C),document.querySelector("meta[name=theme-color]").content={zlata:"#8fb2cc",den:"#8fc0ea",noc:"#141a2e"}[C]||"#8fb2cc",e.shadows(),ms.ctx&&rc(C==="noc");try{localStorage.setItem("navoditkuT",C)}catch{}};t.onTime=u;try{const C=localStorage.getItem("navoditkuT");C&&Yu[C]&&!Cn.get("t")&&u(C)}catch{}const p=o?null:zx();let g=!1;const v=s.load(),m=o&&Go()[o];t.title({pick:a,room:o,solo:v&&v.earned?v.money:0,saved:m&&m.cr?Aa(m.cr):null,last:p&&p.cr?{room:p.room,money:Aa(p.cr)}:null,onPick:C=>{if(Dl(),C!=="r"){l(),f=0;const k=C==="o"?s.team0.owner:s.team0.dog;C==="o"?k.a.play(["wave","cheer","angry"][Math.random()*3|0]):(k.a.do(["beg","bark","shake"][Math.random()*3|0],1.6),k.a.actn==="bark"&&s.barkAt(k))}},onStart:C=>{if(Dl(),C==="last"){try{localStorage.setItem("navoditkuP",JSON.stringify(a))}catch{}location.href=location.pathname+"?room="+encodeURIComponent(p.room);return}const k=o?C==="solo":C==="party";g=k,_(k)}});const d=C=>location.origin+location.pathname+"?room="+encodeURIComponent(C),_=C=>{try{localStorage.setItem("navoditkuP",JSON.stringify(a))}catch{}h=!1,t.goFull&&t.goFull();const k=s.team0;s.place(k),s.soloIn();const N=C&&o?a.w==="dog"?"dog":"owner":a.r;t.game=s,s.paused=!1,s.setRole(N),t.play(s),s.snap=1,s.cam.yaw=s.me.yaw,s.cam.pitch=.16,C&&M(o||eu()),setTimeout(()=>t.toast({owner:"Pes je robot. Drží ho jen tvoje vodítko.",dog:"Drž BĚŽ, ať se protočí tlapky",both:"Levej palec páníček, pravej palec pes"}[N]),700);const X=k.owner;setTimeout(()=>s.bubble(X,"Jdeme jen na jedno.",{force:1,pitch:X.def.sex==="f"?1.35:.85}),1900)},M=C=>{if(s.net)return;const k={seed:0,n:a.n,od:Zn[a.o].id,dd:Ks[a.d].id,ol:a.ol,dl:a.dl,r:s.role,w:o?a.w||"any":s.role,mate:null,mt:null,set:o?0:1};!o&&!g&&(k.seed=1),g=!1,s.joinRoom(new Gx(C,k,{join:(N,X)=>{Te("ukol"),s.syncAt=Math.max(s.syncAt||0,s.time+.3),s.crDirty=s.time+.5},leave:()=>{s.syncAt=s.time},update:()=>{s.syncAt=Math.max(s.syncAt||0,s.time)},msg:(N,X,O)=>{try{s.onMsg(N,X,O)}catch($){console.warn($)}}}),k),history.replaceState(null,"","?room="+encodeURIComponent(C)+(Cn.get("mq")?"&manual=1&q=0&mq="+encodeURIComponent(Cn.get("mq")):"")),o?t.toast("Připojuju partu "+C):setTimeout(()=>t.invite(),1200)};t.onInvite=()=>(s.net||M(eu()),d(s.net.room));const S=t.base=document.createElement("canvas");S.width=860,S.height=480;{const C=S.getContext("2d"),k=new Image;k.onload=()=>{C.drawImage(k,0,0,860,480);const N=new Image;N.onload=()=>{const X=document.createElement("canvas");X.width=860,X.height=480;const O=X.getContext("2d");O.drawImage(N,0,0,860,480);const $=O.getImageData(0,0,860,480);for(let U=0;U<$.data.length;U+=4){const Q=$.data[U],_t=$.data[U+1],ot=Q>118?255:_t>90?220:0;$.data[U]=Q>118?235:226,$.data[U+1]=Q>118?226:200,$.data[U+2]=Q>118?214:150,$.data[U+3]=ot}O.putImageData($,0,0),C.drawImage(X,0,0)},N.src="map/paths.webp"},k.src="map/col.webp"}let A=performance.now(),y=0,x=0,b=0,R=0;const L=i.cam,P=C=>{let k=Math.min(.1,(C-A)/1e3);if(A=C,k<=0&&(k=.001),(h||s.net||!t.pn||Cn.get("manual"))&&s.update(k),s.net&&s.syncAt!==void 0&&s.time>s.syncAt&&(s.syncAt=void 0,s.syncTeams()),h){f+=k;const N=s.team0,X=pt((N.owner.pos.x+N.dog.pos.x)/2,N.owner.pos.y+(t.portrait?.62:.72),(N.owner.pos.z+N.dog.pos.z)/2),O=1.42+Math.sin(f*.22)*.3,$=t.portrait?5:4.2;L.position.set(X.x+Math.sin(O)*$,X.y+.55,X.z+Math.cos(O)*$),L.position.y=Math.max(L.position.y,e.height(L.position.x,L.position.z)+.4),L.lookAt(X.x,X.y+(t.portrait?-.35:-.18),X.z),Math.abs(L.fov-(t.portrait?58:44))>.1&&(L.fov=t.portrait?58:44,L.updateProjectionMatrix()),s.cam.p.copy(L.position),s.cam.yaw=O+Math.PI,s.fxv.dof=[$+3,26,1];for(const U of[N.owner,N.dog])U.a.face.look=L.position}if(e.update(k,s.me.pos),i.frame(h?s.team0.dog.pos:s.me.pos,k,s.fxv),t.frame(k,s),!h&&(x++&3)===0&&t.drawMap(s,S),y+=k,k>.0215?b++:k<.0178&&R++,y>1.4){const N=b+R+1;b/N>.3&&i.scaleK>.34?(i.scaleK=Math.max(.34,i.scaleK*.82),i.resize()):b/N<.02&&i.scaleK<1&&R/N>.9&&(i.up=(i.up||0)+1,i.up>6&&(i.up=0,i.scaleK=Math.min(1,i.scaleK*1.1),i.resize())),y=b=R=0}},I=C=>{if(requestAnimationFrame(I),document.hidden){A=C;return}const k=C-(I.p||C);I.p=C,k>0&&k<1e3&&(i.fps=i.fps?i.fps*.95+1e3/k*.05:1e3/k);try{P(C)}catch(N){I.er||(I.er=1,console.error(N),t.err(N))}};addEventListener("resize",()=>i.resize()),document.addEventListener("visibilitychange",()=>{A=performance.now(),ms.ctx&&(document.hidden?ms.ctx.suspend():ms.ctx.resume())}),iu.style.transform="scaleX(1)",s.update(.016),window.__g=s,window.__ui=t,window.__gfx=i,window.__step=P,Cn.get("manual")||requestAnimationFrame(I),setTimeout(()=>{Vo.style.opacity=0,setTimeout(()=>Vo.remove(),500)},120),window.__ready=!0,Cn.get("auto")&&(a.r=Cn.get("auto"),_(!!o))})().catch(Vx);
