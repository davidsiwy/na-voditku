(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const a of s)if(a.type==="childList")for(const o of a.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function e(s){const a={};return s.integrity&&(a.integrity=s.integrity),s.referrerPolicy&&(a.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?a.credentials="include":s.crossOrigin==="anonymous"?a.credentials="omit":a.credentials="same-origin",a}function n(s){if(s.ep)return;s.ep=!0;const a=e(s);fetch(s.href,a)}})();const xd="modulepreload",vd=function(i,t){return new URL(i,t).href},xc={},$h=function(t,e,n){let s=Promise.resolve();if(e&&e.length>0){let c=function(h){return Promise.all(h.map(u=>Promise.resolve(u).then(d=>({status:"fulfilled",value:d}),d=>({status:"rejected",reason:d}))))};const o=document.getElementsByTagName("link"),r=document.querySelector("meta[property=csp-nonce]"),l=r?.nonce||r?.getAttribute("nonce");s=c(e.map(h=>{if(h=vd(h,n),h in xc)return;xc[h]=!0;const u=h.endsWith(".css"),d=u?'[rel="stylesheet"]':"";if(n)for(let x=o.length-1;x>=0;x--){const v=o[x];if(v.href===h&&(!u||v.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${h}"]${d}`))return;const p=document.createElement("link");if(p.rel=u?"stylesheet":xd,u||(p.as="script"),p.crossOrigin="",p.href=h,l&&p.setAttribute("nonce",l),document.head.appendChild(p),u)return new Promise((x,v)=>{p.addEventListener("load",x),p.addEventListener("error",()=>v(new Error(`Unable to preload CSS for ${h}`)))})}))}function a(o){const r=new Event("vite:preloadError",{cancelable:!0});if(r.payload=o,window.dispatchEvent(r),!r.defaultPrevented)throw o}return s.then(o=>{for(const r of o||[])r.status==="rejected"&&a(r.reason);return t().catch(a)})};const Ll="188",_d=0,vc=1,Md=2,po=1,bd=2,da=3,ms=0,Di=1,Pi=2,fs=0,ba=1,_c=2,Mc=3,bc=4,Kh=5,Os=100,yd=101,Sd=102,wd=103,Td=104,Yh=200,jh=201,Ed=202,Ad=203,zl=204,Dl=205,Rd=206,Cd=207,Pd=208,kd=209,Ld=210,zd=211,Dd=212,Id=213,Nd=214,Dr=0,Ir=1,Nr=2,wa=3,Ur=4,Fr=5,Or=6,Br=7,Zh=0,Ud=1,Fd=2,xn=0,Jh=1,Qh=2,tu=3,eu=4,iu=5,nu=6,su=7,yc="attached",Od="detached",au=300,Zn=301,gs=302,mo=303,go=304,Ro=1e3,zn=1001,Hr=1002,ke=1003,Ko=1004,Sc=1005,je=1006,Bd=1007,Jn=1008,Vi=1009,ou=1010,ru=1011,Ta=1012,Il=1013,on=1014,ki=1015,qi=1016,Nl=1017,Ul=1018,Ws=1020,lu=35902,cu=35899,hu=1021,uu=1022,Ui=1023,Nn=1026,Rn=1027,Ho=1028,Fl=1029,xs=1030,Ol=1031,Bl=1033,xo=33776,vo=33777,_o=33778,Mo=33779,Gr=35840,Vr=35841,Wr=35842,qr=35843,Xr=36196,$r=37492,Kr=37496,Yr=37488,jr=37489,Co=37490,Zr=37491,Jr=37808,Qr=37809,tl=37810,el=37811,il=37812,nl=37813,sl=37814,al=37815,ol=37816,rl=37817,ll=37818,cl=37819,hl=37820,ul=37821,dl=36492,fl=36494,pl=36495,ml=36283,gl=36284,Po=36285,xl=36286,Hd=3200,wc=0,Gd=1,Cn="",Hi="srgb",Ea="srgb-linear",ko="linear",Me="srgb",Yo=7680,Vd=519,Wd=512,qd=513,Xd=514,Hl=515,$d=516,Kd=517,du=518,fu=519,Yd=35044,jo=35048,sn="300 es",an=2e3,Lo=2001;function jd(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function zo(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Zd(){const i=zo("canvas");return i.style.display="block",i}const Tc={};function Ec(...i){const t="THREE."+i.shift();console.log(t,...i)}function pu(i){const t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){const e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function $t(...i){i=pu(i);const t="THREE."+i.shift();{const e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function ge(...i){i=pu(i);const t="THREE."+i.shift();{const e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Dn(...i){const t=i.join(" ");t in Tc||(Tc[t]=!0,$t(...i))}function Jd(i,t,e){return new Promise(function(n,s){function a(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(a,e);break;default:n()}}setTimeout(a,e)})}const Qd={[Dr]:Dr,[Nr]:Or,[Ur]:Ur,[wa]:Fr,[Ir]:Ir,[Or]:Nr,[Br]:Br,[Fr]:wa};class ys{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const s=n[t];if(s!==void 0){const a=s.indexOf(e);a!==-1&&s.splice(a,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let a=0,o=s.length;a<o;a++)s[a].call(this,t);t.target=null}}}const xi=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Zo=Math.PI/180,vl=180/Math.PI;function Xs(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(xi[i&255]+xi[i>>8&255]+xi[i>>16&255]+xi[i>>24&255]+"-"+xi[t&255]+xi[t>>8&255]+"-"+xi[t>>16&15|64]+xi[t>>24&255]+"-"+xi[e&63|128]+xi[e>>8&255]+"-"+xi[e>>16&255]+xi[e>>24&255]+xi[n&255]+xi[n>>8&255]+xi[n>>16&255]+xi[n>>24&255]).toLowerCase()}function re(i,t,e){return Math.max(t,Math.min(e,i))}function tf(i,t){return(i%t+t)%t}function Jo(i,t,e){return(1-e)*i+e*t}function _l(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Gl(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function ef(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;const e=Gl(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function nf(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;const e=Gl(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}const ic=class ic{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=re(this.x,t.x,e.x),this.y=re(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=re(this.x,t,e),this.y=re(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(re(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(re(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),a=this.x-t.x,o=this.y-t.y;return this.x=a*n-o*s+t.x,this.y=a*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};ic.prototype.isVector2=!0;let ne=ic;class Ne{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,a,o,r){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],d=a[o+0],p=a[o+1],x=a[o+2],v=a[o+3];if(u!==v||l!==d||c!==p||h!==x){let m=l*d+c*p+h*x+u*v;m<0&&(d=-d,p=-p,x=-x,v=-v,m=-m);let f=1-r;if(m<.9995){const _=Math.acos(m),b=Math.sin(_);f=Math.sin(f*_)/b,r=Math.sin(r*_)/b,l=l*f+d*r,c=c*f+p*r,h=h*f+x*r,u=u*f+v*r}else{l=l*f+d*r,c=c*f+p*r,h=h*f+x*r,u=u*f+v*r;const _=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=_,c*=_,h*=_,u*=_}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,a,o){const r=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=a[o],d=a[o+1],p=a[o+2],x=a[o+3];return t[e]=r*x+h*u+l*p-c*d,t[e+1]=l*x+h*d+c*u-r*p,t[e+2]=c*x+h*p+r*d-l*u,t[e+3]=h*x-r*u-l*d-c*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,a=t._z,o=t._order,r=Math.cos,l=Math.sin,c=r(n/2),h=r(s/2),u=r(a/2),d=l(n/2),p=l(s/2),x=l(a/2);switch(o){case"XYZ":this._x=d*h*u+c*p*x,this._y=c*p*u-d*h*x,this._z=c*h*x+d*p*u,this._w=c*h*u-d*p*x;break;case"YXZ":this._x=d*h*u+c*p*x,this._y=c*p*u-d*h*x,this._z=c*h*x-d*p*u,this._w=c*h*u+d*p*x;break;case"ZXY":this._x=d*h*u-c*p*x,this._y=c*p*u+d*h*x,this._z=c*h*x+d*p*u,this._w=c*h*u-d*p*x;break;case"ZYX":this._x=d*h*u-c*p*x,this._y=c*p*u+d*h*x,this._z=c*h*x-d*p*u,this._w=c*h*u+d*p*x;break;case"YZX":this._x=d*h*u+c*p*x,this._y=c*p*u+d*h*x,this._z=c*h*x-d*p*u,this._w=c*h*u-d*p*x;break;case"XZY":this._x=d*h*u-c*p*x,this._y=c*p*u-d*h*x,this._z=c*h*x+d*p*u,this._w=c*h*u+d*p*x;break;default:$t("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],a=e[8],o=e[1],r=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=n+r+u;if(d>0){const p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(h-l)*p,this._y=(a-c)*p,this._z=(o-s)*p}else if(n>r&&n>u){const p=2*Math.sqrt(1+n-r-u);this._w=(h-l)/p,this._x=.25*p,this._y=(s+o)/p,this._z=(a+c)/p}else if(r>u){const p=2*Math.sqrt(1+r-n-u);this._w=(a-c)/p,this._x=(s+o)/p,this._y=.25*p,this._z=(l+h)/p}else{const p=2*Math.sqrt(1+u-n-r);this._w=(o-s)/p,this._x=(a+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(re(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,a=t._z,o=t._w,r=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*r+s*c-a*l,this._y=s*h+o*l+a*r-n*c,this._z=a*h+o*c+n*l-s*r,this._w=o*h-n*r-s*l-a*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,a=t._z,o=t._w,r=this.dot(t);r<0&&(n=-n,s=-s,a=-a,o=-o,r=-r);let l=1-e;if(r<.9995){const c=Math.acos(r),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+a*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+a*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),a=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),a*Math.sin(e),a*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const nc=class nc{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Ac.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Ac.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,a=t.elements;return this.x=a[0]*e+a[3]*n+a[6]*s,this.y=a[1]*e+a[4]*n+a[7]*s,this.z=a[2]*e+a[5]*n+a[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,a=t.elements,o=1/(a[3]*e+a[7]*n+a[11]*s+a[15]);return this.x=(a[0]*e+a[4]*n+a[8]*s+a[12])*o,this.y=(a[1]*e+a[5]*n+a[9]*s+a[13])*o,this.z=(a[2]*e+a[6]*n+a[10]*s+a[14])*o,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,a=t.x,o=t.y,r=t.z,l=t.w,c=2*(o*s-r*n),h=2*(r*e-a*s),u=2*(a*n-o*e);return this.x=e+l*c+o*u-r*h,this.y=n+l*h+r*c-a*u,this.z=s+l*u+a*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s,this.y=a[1]*e+a[5]*n+a[9]*s,this.z=a[2]*e+a[6]*n+a[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=re(this.x,t.x,e.x),this.y=re(this.y,t.y,e.y),this.z=re(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=re(this.x,t,e),this.y=re(this.y,t,e),this.z=re(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(re(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,a=t.z,o=e.x,r=e.y,l=e.z;return this.x=s*l-a*r,this.y=a*o-n*l,this.z=n*r-s*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Qo.copy(this).projectOnVector(t),this.sub(Qo)}reflect(t){return this.sub(Qo.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(re(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};nc.prototype.isVector3=!0;let W=nc;const Qo=new W,Ac=new Ne,sc=class sc{constructor(t,e,n,s,a,o,r,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,a,o,r,l,c)}set(t,e,n,s,a,o,r,l,c){const h=this.elements;return h[0]=t,h[1]=s,h[2]=r,h[3]=e,h[4]=a,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,a=this.elements,o=n[0],r=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],p=n[5],x=n[8],v=s[0],m=s[3],f=s[6],_=s[1],b=s[4],w=s[7],E=s[2],M=s[5],g=s[8];return a[0]=o*v+r*_+l*E,a[3]=o*m+r*b+l*M,a[6]=o*f+r*w+l*g,a[1]=c*v+h*_+u*E,a[4]=c*m+h*b+u*M,a[7]=c*f+h*w+u*g,a[2]=d*v+p*_+x*E,a[5]=d*m+p*b+x*M,a[8]=d*f+p*w+x*g,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],a=t[3],o=t[4],r=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*r*c-n*a*h+n*r*l+s*a*c-s*o*l}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],a=t[3],o=t[4],r=t[5],l=t[6],c=t[7],h=t[8],u=h*o-r*c,d=r*l-h*a,p=c*a-o*l,x=e*u+n*d+s*p;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/x;return t[0]=u*v,t[1]=(s*c-h*n)*v,t[2]=(r*n-s*o)*v,t[3]=d*v,t[4]=(h*e-s*l)*v,t[5]=(s*a-r*e)*v,t[6]=p*v,t[7]=(n*l-c*e)*v,t[8]=(o*e-n*a)*v,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,a,o,r){const l=Math.cos(a),c=Math.sin(a);return this.set(n*l,n*c,-n*(l*o+c*r)+o+t,-s*c,s*l,-s*(-c*o+l*r)+r+e,0,0,1),this}scale(t,e){return Dn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(tr.makeScale(t,e)),this}rotate(t){return Dn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(tr.makeRotation(-t)),this}translate(t,e){return Dn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(tr.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};sc.prototype.isMatrix3=!0;let Kt=sc;const tr=new Kt,Rc=new Kt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Cc=new Kt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function sf(){const i={enabled:!0,workingColorSpace:Ea,spaces:{},convert:function(s,a,o){return this.enabled===!1||a===o||!a||!o||(this.spaces[a].transfer===Me&&(s.r=In(s.r),s.g=In(s.g),s.b=In(s.b)),this.spaces[a].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[a].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Me&&(s.r=Bs(s.r),s.g=Bs(s.g),s.b=Bs(s.b))),s},workingToColorSpace:function(s,a){return this.convert(s,this.workingColorSpace,a)},colorSpaceToWorking:function(s,a){return this.convert(s,a,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Cn?ko:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,a=this.workingColorSpace){return s.fromArray(this.spaces[a].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,a,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[a].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Ea]:{primaries:t,whitePoint:n,transfer:ko,toXYZ:Rc,fromXYZ:Cc,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Hi},outputColorSpaceConfig:{drawingBufferColorSpace:Hi}},[Hi]:{primaries:t,whitePoint:n,transfer:Me,toXYZ:Rc,fromXYZ:Cc,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Hi}}}),i}const ce=sf();function In(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Bs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let ws;class af{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{ws===void 0&&(ws=zo("canvas")),ws.width=t.width,ws.height=t.height;const s=ws.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=ws}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=zo("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),a=s.data;for(let o=0;o<a.length;o++)a[o]=In(a[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(In(e[n]/255)*255):e[n]=In(e[n]);return{data:e,width:t.width,height:t.height}}else return $t("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let of=0;class Vl{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:of++}),this.uuid=Xs(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let a;if(Array.isArray(s)){a=[];for(let o=0,r=s.length;o<r;o++)s[o].isDataTexture?a.push(er(s[o].image)):a.push(er(s[o]))}else a=er(s);n.url=a}return e||(t.images[this.uuid]=n),n}}function er(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?af.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:($t("Texture: Unable to serialize Texture."),{})}let rf=0;const ir=new W;class bi extends ys{constructor(t=bi.DEFAULT_IMAGE,e=bi.DEFAULT_MAPPING,n=zn,s=zn,a=je,o=Jn,r=Ui,l=Vi,c=bi.DEFAULT_ANISOTROPY,h=Cn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:rf++}),this.uuid=Xs(),this.name="",this.source=new Vl(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=a,this.minFilter=o,this.anisotropy=c,this.format=r,this.internalFormat=null,this.type=l,this.offset=new ne(0,0),this.repeat=new ne(1,1),this.center=new ne(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Kt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(ir).x}get height(){return this.source.getSize(ir).y}get depth(){return this.source.getSize(ir).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const n=t[e];if(n===void 0){$t(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){$t(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==au)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ro:t.x=t.x-Math.floor(t.x);break;case zn:t.x=t.x<0?0:1;break;case Hr:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ro:t.y=t.y-Math.floor(t.y);break;case zn:t.y=t.y<0?0:1;break;case Hr:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}bi.DEFAULT_IMAGE=null;bi.DEFAULT_MAPPING=au;bi.DEFAULT_ANISOTROPY=1;const ac=class ac{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,a=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*a,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*a,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*a,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*a,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){const e=re(t.w,-1,1);this.w=2*Math.acos(e);const n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,a;const l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],p=l[5],x=l[9],v=l[2],m=l[6],f=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-v)<.01&&Math.abs(x-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+v)<.1&&Math.abs(x+m)<.1&&Math.abs(c+p+f-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const b=(c+1)/2,w=(p+1)/2,E=(f+1)/2,M=(h+d)/4,g=(u+v)/4,y=(x+m)/4;return b>w&&b>E?b<.01?(n=0,s=.707106781,a=.707106781):(n=Math.sqrt(b),s=M/n,a=g/n):w>E?w<.01?(n=.707106781,s=0,a=.707106781):(s=Math.sqrt(w),n=M/s,a=y/s):E<.01?(n=.707106781,s=.707106781,a=0):(a=Math.sqrt(E),n=g/a,s=y/a),this.set(n,s,a,e),this}let _=Math.sqrt((m-x)*(m-x)+(u-v)*(u-v)+(d-h)*(d-h));return Math.abs(_)<.001&&(_=1),this.x=(m-x)/_,this.y=(u-v)/_,this.z=(d-h)/_,this.w=Math.acos((c+p+f-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=re(this.x,t.x,e.x),this.y=re(this.y,t.y,e.y),this.z=re(this.z,t.z,e.z),this.w=re(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=re(this.x,t,e),this.y=re(this.y,t,e),this.z=re(this.z,t,e),this.w=re(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(re(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};ac.prototype.isVector4=!0;let he=ac;class lf extends ys{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:je,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new he(0,0,t,e),this.scissorTest=!1,this.viewport=new he(0,0,t,e),this.textures=[];const s=n.count;for(let a=0;a<s;a++)this.textures[a]=new bi({width:t,height:e,depth:n.depth}),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){const e={minFilter:je,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let a=0,o=this.textures.length;a<o;a++){const r=this.textures[a],l=r.images?r.images[0]:r.image;l.width=t,l.height=e,l.depth=n,r.isData3DTexture!==!0&&(r.isArrayTexture=l.depth>1)}const s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const s=Object.assign({},t.textures[e].image);this.textures[e].source=new Vl(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){const e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class zi extends lf{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class Wl extends bi{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=ke,this.minFilter=ke,this.wrapR=zn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class cf extends bi{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=ke,this.minFilter=ke,this.wrapR=zn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}}const Bo=class Bo{constructor(t,e,n,s,a,o,r,l,c,h,u,d,p,x,v,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,a,o,r,l,c,h,u,d,p,x,v,m)}set(t,e,n,s,a,o,r,l,c,h,u,d,p,x,v,m){const f=this.elements;return f[0]=t,f[4]=e,f[8]=n,f[12]=s,f[1]=a,f[5]=o,f[9]=r,f[13]=l,f[2]=c,f[6]=h,f[10]=u,f[14]=d,f[3]=p,f[7]=x,f[11]=v,f[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Bo().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();const e=this.elements,n=t.elements,s=1/Ts.setFromMatrixColumn(t,0).length(),a=1/Ts.setFromMatrixColumn(t,1).length(),o=1/Ts.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*a,e[5]=n[5]*a,e[6]=n[6]*a,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,a=t.z,o=Math.cos(n),r=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(a),u=Math.sin(a);if(t.order==="XYZ"){const d=o*h,p=o*u,x=r*h,v=r*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=p+x*c,e[5]=d-v*c,e[9]=-r*l,e[2]=v-d*c,e[6]=x+p*c,e[10]=o*l}else if(t.order==="YXZ"){const d=l*h,p=l*u,x=c*h,v=c*u;e[0]=d+v*r,e[4]=x*r-p,e[8]=o*c,e[1]=o*u,e[5]=o*h,e[9]=-r,e[2]=p*r-x,e[6]=v+d*r,e[10]=o*l}else if(t.order==="ZXY"){const d=l*h,p=l*u,x=c*h,v=c*u;e[0]=d-v*r,e[4]=-o*u,e[8]=x+p*r,e[1]=p+x*r,e[5]=o*h,e[9]=v-d*r,e[2]=-o*c,e[6]=r,e[10]=o*l}else if(t.order==="ZYX"){const d=o*h,p=o*u,x=r*h,v=r*u;e[0]=l*h,e[4]=x*c-p,e[8]=d*c+v,e[1]=l*u,e[5]=v*c+d,e[9]=p*c-x,e[2]=-c,e[6]=r*l,e[10]=o*l}else if(t.order==="YZX"){const d=o*l,p=o*c,x=r*l,v=r*c;e[0]=l*h,e[4]=v-d*u,e[8]=x*u+p,e[1]=u,e[5]=o*h,e[9]=-r*h,e[2]=-c*h,e[6]=p*u+x,e[10]=d-v*u}else if(t.order==="XZY"){const d=o*l,p=o*c,x=r*l,v=r*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+v,e[5]=o*h,e[9]=p*u-x,e[2]=x*u-p,e[6]=r*h,e[10]=v*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(hf,t,uf)}lookAt(t,e,n){const s=this.elements;return Ii.subVectors(t,e),Ii.lengthSq()===0&&(Ii.z=1),Ii.normalize(),On.crossVectors(n,Ii),On.lengthSq()===0&&(Math.abs(n.z)===1?Ii.x+=1e-4:Ii.z+=1e-4,Ii.normalize(),On.crossVectors(n,Ii)),On.normalize(),Pa.crossVectors(Ii,On),s[0]=On.x,s[4]=Pa.x,s[8]=Ii.x,s[1]=On.y,s[5]=Pa.y,s[9]=Ii.y,s[2]=On.z,s[6]=Pa.z,s[10]=Ii.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,a=this.elements,o=n[0],r=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],p=n[13],x=n[2],v=n[6],m=n[10],f=n[14],_=n[3],b=n[7],w=n[11],E=n[15],M=s[0],g=s[4],y=s[8],k=s[12],C=s[1],z=s[5],D=s[9],R=s[13],P=s[2],I=s[6],q=s[10],N=s[14],U=s[3],B=s[7],nt=s[11],mt=s[15];return a[0]=o*M+r*C+l*P+c*U,a[4]=o*g+r*z+l*I+c*B,a[8]=o*y+r*D+l*q+c*nt,a[12]=o*k+r*R+l*N+c*mt,a[1]=h*M+u*C+d*P+p*U,a[5]=h*g+u*z+d*I+p*B,a[9]=h*y+u*D+d*q+p*nt,a[13]=h*k+u*R+d*N+p*mt,a[2]=x*M+v*C+m*P+f*U,a[6]=x*g+v*z+m*I+f*B,a[10]=x*y+v*D+m*q+f*nt,a[14]=x*k+v*R+m*N+f*mt,a[3]=_*M+b*C+w*P+E*U,a[7]=_*g+b*z+w*I+E*B,a[11]=_*y+b*D+w*q+E*nt,a[15]=_*k+b*R+w*N+E*mt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],a=t[12],o=t[1],r=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],p=t[14],x=t[3],v=t[7],m=t[11],f=t[15],_=l*p-c*d,b=r*p-c*u,w=r*d-l*u,E=o*p-c*h,M=o*d-l*h,g=o*u-r*h;return e*(v*_-m*b+f*w)-n*(x*_-m*E+f*M)+s*(x*b-v*E+f*g)-a*(x*w-v*M+m*g)}determinantAffine(){const t=this.elements,e=t[0],n=t[4],s=t[8],a=t[1],o=t[5],r=t[9],l=t[2],c=t[6],h=t[10];return e*(o*h-r*c)-n*(a*h-r*l)+s*(a*c-o*l)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],a=t[3],o=t[4],r=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],p=t[11],x=t[12],v=t[13],m=t[14],f=t[15],_=e*r-n*o,b=e*l-s*o,w=e*c-a*o,E=n*l-s*r,M=n*c-a*r,g=s*c-a*l,y=h*v-u*x,k=h*m-d*x,C=h*f-p*x,z=u*m-d*v,D=u*f-p*v,R=d*f-p*m,P=_*R-b*D+w*z+E*C-M*k+g*y;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const I=1/P;return t[0]=(r*R-l*D+c*z)*I,t[1]=(s*D-n*R-a*z)*I,t[2]=(v*g-m*M+f*E)*I,t[3]=(d*M-u*g-p*E)*I,t[4]=(l*C-o*R-c*k)*I,t[5]=(e*R-s*C+a*k)*I,t[6]=(m*w-x*g-f*b)*I,t[7]=(h*g-d*w+p*b)*I,t[8]=(o*D-r*C+c*y)*I,t[9]=(n*C-e*D-a*y)*I,t[10]=(x*M-v*w+f*_)*I,t[11]=(u*w-h*M-p*_)*I,t[12]=(r*k-o*z-l*y)*I,t[13]=(e*z-n*k+s*y)*I,t[14]=(v*b-x*E-m*_)*I,t[15]=(h*E-u*b+d*_)*I,this}scale(t){const e=this.elements,n=t.x,s=t.y,a=t.z;return e[0]*=n,e[4]*=s,e[8]*=a,e[1]*=n,e[5]*=s,e[9]*=a,e[2]*=n,e[6]*=s,e[10]*=a,e[3]*=n,e[7]*=s,e[11]*=a,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),a=1-n,o=t.x,r=t.y,l=t.z,c=a*o,h=a*r;return this.set(c*o+n,c*r-s*l,c*l+s*r,0,c*r+s*l,h*r+n,h*l-s*o,0,c*l-s*r,h*l+s*o,a*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,a,o){return this.set(1,n,a,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,a=e._x,o=e._y,r=e._z,l=e._w,c=a+a,h=o+o,u=r+r,d=a*c,p=a*h,x=a*u,v=o*h,m=o*u,f=r*u,_=l*c,b=l*h,w=l*u,E=n.x,M=n.y,g=n.z;return s[0]=(1-(v+f))*E,s[1]=(p+w)*E,s[2]=(x-b)*E,s[3]=0,s[4]=(p-w)*M,s[5]=(1-(d+f))*M,s[6]=(m+_)*M,s[7]=0,s[8]=(x+b)*g,s[9]=(m-_)*g,s[10]=(1-(d+v))*g,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];const a=this.determinantAffine();if(a===0)return n.set(1,1,1),e.identity(),this;let o=Ts.set(s[0],s[1],s[2]).length();const r=Ts.set(s[4],s[5],s[6]).length(),l=Ts.set(s[8],s[9],s[10]).length();a<0&&(o=-o),Ki.copy(this);const c=1/o,h=1/r,u=1/l;return Ki.elements[0]*=c,Ki.elements[1]*=c,Ki.elements[2]*=c,Ki.elements[4]*=h,Ki.elements[5]*=h,Ki.elements[6]*=h,Ki.elements[8]*=u,Ki.elements[9]*=u,Ki.elements[10]*=u,e.setFromRotationMatrix(Ki),n.x=o,n.y=r,n.z=l,this}makePerspective(t,e,n,s,a,o,r=an,l=!1){const c=this.elements,h=2*a/(e-t),u=2*a/(n-s),d=(e+t)/(e-t),p=(n+s)/(n-s);let x,v;if(l)x=a/(o-a),v=o*a/(o-a);else if(r===an)x=-(o+a)/(o-a),v=-2*o*a/(o-a);else if(r===Lo)x=-o/(o-a),v=-o*a/(o-a);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+r);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=x,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,a,o,r=an,l=!1){const c=this.elements,h=2/(e-t),u=2/(n-s),d=-(e+t)/(e-t),p=-(n+s)/(n-s);let x,v;if(l)x=1/(o-a),v=o/(o-a);else if(r===an)x=-2/(o-a),v=-(o+a)/(o-a);else if(r===Lo)x=-1/(o-a),v=-a/(o-a);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+r);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=x,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};Bo.prototype.isMatrix4=!0;let Yt=Bo;const Ts=new W,Ki=new Yt,hf=new W(0,0,0),uf=new W(1,1,1),On=new W,Pa=new W,Ii=new W,Pc=new Yt,kc=new Ne;class vn{constructor(t=0,e=0,n=0,s=vn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,a=s[0],o=s[4],r=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(re(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-o,a)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-re(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(r,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,a),this._z=0);break;case"ZXY":this._x=Math.asin(re(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,a));break;case"ZYX":this._y=Math.asin(-re(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(l,a)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(re(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,a)):(this._x=0,this._y=Math.atan2(r,p));break;case"XZY":this._z=Math.asin(-re(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(r,a)):(this._x=Math.atan2(-h,p),this._y=0);break;default:$t("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Pc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Pc,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return kc.setFromEuler(this),this.setFromQuaternion(kc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}vn.DEFAULT_ORDER="XYZ";class mu{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let df=0;const Lc=new W,Es=new Ne,Mn=new Yt,ka=new W,Zs=new W,ff=new W,pf=new Ne,zc=new W(1,0,0),Dc=new W(0,1,0),Ic=new W(0,0,1),Nc={type:"added"},mf={type:"removed"},As={type:"childadded",child:null},nr={type:"childremoved",child:null};let sr=!0,ar=!0;class _n extends ys{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:df++}),this.uuid=Xs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=_n.DEFAULT_UP.clone();const t=new W,e=new vn,n=new Ne,s=new W(1,1,1);function a(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(a),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Yt},normalMatrix:{value:new Kt}}),this.matrix=new Yt,this.matrixWorld=new Yt,this.matrixAutoUpdate=sr,this.matrixWorldAutoUpdate=ar,this.matrixWorldNeedsUpdate=!1,this.layers=new mu,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Es.setFromAxisAngle(t,e),this.quaternion.multiply(Es),this}rotateOnWorldAxis(t,e){return Es.setFromAxisAngle(t,e),this.quaternion.premultiply(Es),this}rotateX(t){return this.rotateOnAxis(zc,t)}rotateY(t){return this.rotateOnAxis(Dc,t)}rotateZ(t){return this.rotateOnAxis(Ic,t)}translateOnAxis(t,e){return Lc.copy(t).applyQuaternion(this.quaternion),this.position.add(Lc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(zc,t)}translateY(t){return this.translateOnAxis(Dc,t)}translateZ(t){return this.translateOnAxis(Ic,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Mn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?ka.copy(t):ka.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),Zs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Mn.lookAt(Zs,ka,this.up):Mn.lookAt(ka,Zs,this.up),this.quaternion.setFromRotationMatrix(Mn),s&&(Mn.extractRotation(s.matrixWorld),Es.setFromRotationMatrix(Mn),this.quaternion.premultiply(Es.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(ge("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Nc),As.child=t,this.dispatchEvent(As),As.child=null):ge("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(mf),nr.child=t,this.dispatchEvent(nr),nr.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Mn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Mn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Mn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Nc),As.child=t,this.dispatchEvent(As),As.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let a=0,o=s.length;a<o;a++)s[a].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Zs,t,ff),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Zs,pf,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const t=this.pivot;if(t!==null){const e=t.x,n=t.y,s=t.z,a=this.matrix.elements;a[12]+=e-a[0]*e-a[4]*n-a[8]*s,a[13]+=n-a[1]*e-a[5]*n-a[9]*s,a[14]+=s-a[2]*e-a[6]*n-a[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){const s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){const a=this.children;for(let o=0,r=a.length;o<r;o++)a[o].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(r=>({...r,boundingBox:r.boundingBox?r.boundingBox.toJSON():void 0,boundingSphere:r.boundingSphere?r.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(r=>({...r})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function a(r,l){return r[l.uuid]===void 0&&(r[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=a(t.geometries,this.geometry);const r=this.geometry.parameters;if(r!==void 0&&r.shapes!==void 0){const l=r.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const u=l[c];a(t.shapes,u)}else a(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const r=[];for(let l=0,c=this.material.length;l<c;l++)r.push(a(t.materials,this.material[l]));s.material=r}else s.material=a(t.materials,this.material);if(this.children.length>0){s.children=[];for(let r=0;r<this.children.length;r++)s.children.push(this.children[r].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let r=0;r<this.animations.length;r++){const l=this.animations[r];s.animations.push(a(t.animations,l))}}if(e){const r=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),d=o(t.skeletons),p=o(t.animations),x=o(t.nodes);r.length>0&&(n.geometries=r),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),p.length>0&&(n.animations=p),x.length>0&&(n.nodes=x)}return n.object=s,n;function o(r){const l=[];for(const c in r){const h=r[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Dn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),sr}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Dn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),sr=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Dn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),ar}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Dn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),ar=t}}_n.DEFAULT_UP=new W(0,1,0);class fa extends _n{constructor(){super(),this.isGroup=!0,this.type="Group"}}const gf={type:"move"};class or{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new fa,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new fa,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new W,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new W),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new fa,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new W,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new W,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,a=null,o=null;const r=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(const v of t.hand.values()){const m=e.getJointPose(v,n),f=this._getHandJoint(c,v);m!==null&&(f.matrix.fromArray(m.transform.matrix),f.matrix.decompose(f.position,f.quaternion,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=m.radius),f.visible=m!==null}const h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),p=.02,x=.005;c.inputState.pinching&&d>p+x?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=p-x&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(a=e.getPose(t.gripSpace,n),a!==null&&(l.matrix.fromArray(a.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,a.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(a.linearVelocity)):l.hasLinearVelocity=!1,a.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(a.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));r!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&a!==null&&(s=a),s!==null&&(r.matrix.fromArray(s.transform.matrix),r.matrix.decompose(r.position,r.quaternion,r.scale),r.matrixWorldNeedsUpdate=!0,s.linearVelocity?(r.hasLinearVelocity=!0,r.linearVelocity.copy(s.linearVelocity)):r.hasLinearVelocity=!1,s.angularVelocity?(r.hasAngularVelocity=!0,r.angularVelocity.copy(s.angularVelocity)):r.hasAngularVelocity=!1,this.dispatchEvent(gf)))}return r!==null&&(r.visible=s!==null),l!==null&&(l.visible=a!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new fa;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const gu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Yi={h:0,s:0,l:0},is={h:0,s:0,l:0};function rr(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class fe{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Hi){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ce.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=ce.workingColorSpace){return this.r=t,this.g=e,this.b=n,ce.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=ce.workingColorSpace){if(t=tf(t,1),e=re(e,0,1),n=re(n,0,1),e===0)this.r=this.g=this.b=n;else{const a=n<=.5?n*(1+e):n+e-n*e,o=2*n-a;this.r=rr(o,a,t+1/3),this.g=rr(o,a,t),this.b=rr(o,a,t-1/3)}return ce.colorSpaceToWorking(this,s),this}setStyle(t,e=Hi){function n(a){a!==void 0&&parseFloat(a)<1&&$t("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let a;const o=s[1],r=s[2];switch(o){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(r))return n(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,e);if(a=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(r))return n(a[4]),this.setRGB(Math.min(100,parseFloat(a[1]))/100,Math.min(100,parseFloat(a[2]))/100,Math.min(100,parseFloat(a[3]))/100,e);break;case"hsl":case"hsla":if(a=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(r))return n(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,e);break;default:$t("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const a=s[1],o=a.length;if(o===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(a,16),e);$t("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Hi){const n=gu[t.toLowerCase()];return n!==void 0?this.setHex(n,e):$t("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=In(t.r),this.g=In(t.g),this.b=In(t.b),this}copyLinearToSRGB(t){return this.r=Bs(t.r),this.g=Bs(t.g),this.b=Bs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Hi){return ce.workingToColorSpace(vi.copy(this),t),Math.round(re(vi.r*255,0,255))*65536+Math.round(re(vi.g*255,0,255))*256+Math.round(re(vi.b*255,0,255))}getHexString(t=Hi){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ce.workingColorSpace){ce.workingToColorSpace(vi.copy(this),e);const n=vi.r,s=vi.g,a=vi.b,o=Math.max(n,s,a),r=Math.min(n,s,a);let l,c;const h=(r+o)/2;if(r===o)l=0,c=0;else{const u=o-r;switch(c=h<=.5?u/(o+r):u/(2-o-r),o){case n:l=(s-a)/u+(s<a?6:0);break;case s:l=(a-n)/u+2;break;case a:l=(n-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=ce.workingColorSpace){return ce.workingToColorSpace(vi.copy(this),e),t.r=vi.r,t.g=vi.g,t.b=vi.b,t}getStyle(t=Hi){ce.workingToColorSpace(vi.copy(this),t);const e=vi.r,n=vi.g,s=vi.b;return t!==Hi?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Yi),this.setHSL(Yi.h+t,Yi.s+e,Yi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Yi),t.getHSL(is),Yi.s===0&&(Yi.h=is.h),is.s===0&&(is.h=Yi.h);const n=Jo(Yi.h,is.h,e),s=Jo(Yi.s,is.s,e),a=Jo(Yi.l,is.l,e);return this.setHSL(n,s,a),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,a=t.elements;return this.r=a[0]*e+a[3]*n+a[6]*s,this.g=a[1]*e+a[4]*n+a[7]*s,this.b=a[2]*e+a[5]*n+a[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const vi=new fe;fe.NAMES=gu;class lr extends _n{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new vn,this.environmentIntensity=1,this.environmentRotation=new vn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}}const ji=new W,bn=new W,cr=new W,yn=new W,Rs=new W,Cs=new W,Uc=new W,hr=new W,ur=new W,dr=new W,fr=new he,pr=new he,mr=new he;class Kn{constructor(t=new W,e=new W,n=new W){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),ji.subVectors(t,e),s.cross(ji);const a=s.lengthSq();return a>0?s.multiplyScalar(1/Math.sqrt(a)):s.set(0,0,0)}static getBarycoord(t,e,n,s,a){ji.subVectors(s,e),bn.subVectors(n,e),cr.subVectors(t,e);const o=ji.dot(ji),r=ji.dot(bn),l=ji.dot(cr),c=bn.dot(bn),h=bn.dot(cr),u=o*c-r*r;if(u===0)return a.set(0,0,0),null;const d=1/u,p=(c*l-r*h)*d,x=(o*h-r*l)*d;return a.set(1-p-x,x,p)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,yn)===null?!1:yn.x>=0&&yn.y>=0&&yn.x+yn.y<=1}static getInterpolation(t,e,n,s,a,o,r,l){return this.getBarycoord(t,e,n,s,yn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(a,yn.x),l.addScaledVector(o,yn.y),l.addScaledVector(r,yn.z),l)}static getInterpolatedAttribute(t,e,n,s,a,o){return fr.setScalar(0),pr.setScalar(0),mr.setScalar(0),fr.fromBufferAttribute(t,e),pr.fromBufferAttribute(t,n),mr.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(fr,a.x),o.addScaledVector(pr,a.y),o.addScaledVector(mr,a.z),o}static isFrontFacing(t,e,n,s){return ji.subVectors(n,e),bn.subVectors(t,e),ji.cross(bn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ji.subVectors(this.c,this.b),bn.subVectors(this.a,this.b),ji.cross(bn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Kn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Kn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,a){return Kn.getInterpolation(t,this.a,this.b,this.c,e,n,s,a)}containsPoint(t){return Kn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Kn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,a=this.c;let o,r;Rs.subVectors(s,n),Cs.subVectors(a,n),hr.subVectors(t,n);const l=Rs.dot(hr),c=Cs.dot(hr);if(l<=0&&c<=0)return e.copy(n);ur.subVectors(t,s);const h=Rs.dot(ur),u=Cs.dot(ur);if(h>=0&&u<=h)return e.copy(s);const d=l*u-h*c;if(d<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),e.copy(n).addScaledVector(Rs,o);dr.subVectors(t,a);const p=Rs.dot(dr),x=Cs.dot(dr);if(x>=0&&p<=x)return e.copy(a);const v=p*c-l*x;if(v<=0&&c>=0&&x<=0)return r=c/(c-x),e.copy(n).addScaledVector(Cs,r);const m=h*x-p*u;if(m<=0&&u-h>=0&&p-x>=0)return Uc.subVectors(a,s),r=(u-h)/(u-h+(p-x)),e.copy(s).addScaledVector(Uc,r);const f=1/(m+v+d);return o=v*f,r=d*f,e.copy(n).addScaledVector(Rs,o).addScaledVector(Cs,r)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}class Un{constructor(t=new W(1/0,1/0,1/0),e=new W(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Zi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Zi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=Zi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const a=n.getAttribute("position");if(e===!0&&a!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,r=a.count;o<r;o++)t.isMesh===!0?t.getVertexPosition(o,Zi):Zi.fromBufferAttribute(a,o),Zi.applyMatrix4(t.matrixWorld),this.expandByPoint(Zi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),La.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),La.copy(n.boundingBox)),La.applyMatrix4(t.matrixWorld),this.union(La)}const s=t.children;for(let a=0,o=s.length;a<o;a++)this.expandByObject(s[a],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Zi),Zi.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Js),za.subVectors(this.max,Js),Ps.subVectors(t.a,Js),ks.subVectors(t.b,Js),Ls.subVectors(t.c,Js),!gr(xf,Ps,ks,Ls,za)))return!1;Bn.subVectors(ks,Ps),Hn.subVectors(Ls,ks),ns.subVectors(Ps,Ls);let e=[0,-Bn.z,Bn.y,0,-Hn.z,Hn.y,0,-ns.z,ns.y,Bn.z,0,-Bn.x,Hn.z,0,-Hn.x,ns.z,0,-ns.x,-Bn.y,Bn.x,0,-Hn.y,Hn.x,0,-ns.y,ns.x,0];return gr(e,Ps,ks,Ls,za)?(Da.crossVectors(Bn,Hn),e=[Da.x,Da.y,Da.z],gr(e,Ps,ks,Ls,za)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Zi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Zi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Sn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Sn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Sn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Sn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Sn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Sn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Sn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Sn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Sn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const Sn=[new W,new W,new W,new W,new W,new W,new W,new W],Zi=new W,La=new Un,Ps=new W,ks=new W,Ls=new W,Bn=new W,Hn=new W,ns=new W,Js=new W,za=new W,Da=new W,ss=new W,xf=[1,0,0,0,1,0,0,0,1];function gr(i,t,e,n,s){for(let a=0,o=i.length-3;a<=o;a+=3){ss.fromArray(i,a);const r=s.x*Math.abs(ss.x)+s.y*Math.abs(ss.y)+s.z*Math.abs(ss.z),l=t.dot(ss),c=e.dot(ss),h=n.dot(ss);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>r)return!1}return!0}const Xe=new W,Ia=new ne;let vf=0;class Ie extends ys{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:vf++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Yd,this.updateRanges=[],this.gpuType=ki,this.version=0,this._normalizationScale=t!==void 0?Gl(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,a=this.itemSize;s<a;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Ia.fromBufferAttribute(this,e),Ia.applyMatrix3(t),this.setXY(e,Ia.x,Ia.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Xe.fromBufferAttribute(this,e),Xe.applyMatrix3(t),this.setXYZ(e,Xe.x,Xe.y,Xe.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Xe.fromBufferAttribute(this,e),Xe.applyMatrix4(t),this.setXYZ(e,Xe.x,Xe.y,Xe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Xe.fromBufferAttribute(this,e),Xe.applyNormalMatrix(t),this.setXYZ(e,Xe.x,Xe.y,Xe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Xe.fromBufferAttribute(this,e),Xe.transformDirection(t),this.setXYZ(e,Xe.x,Xe.y,Xe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,a){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),a=this._normalize(a)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=a,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){const e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):ef(t,this.array)}_normalize(t){const e=this._normalizationScale;return e!==void 0?Math.round(t*e):nf(t,this.array)}}class xu extends Ie{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class vu extends Ie{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class Wi extends Ie{constructor(t,e,n){super(new Float32Array(t),e,n)}}const _f=new Un,Qs=new W,xr=new W;class Ss{constructor(t=new W,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):_f.setFromPoints(t).getCenter(n);let s=0;for(let a=0,o=t.length;a<o;a++)s=Math.max(s,n.distanceToSquared(t[a]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Qs.subVectors(t,this.center);const e=Qs.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Qs,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(xr.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Qs.copy(t.center).add(xr)),this.expandByPoint(Qs.copy(t.center).sub(xr))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}let Mf=0;const Oi=new Yt,vr=new _n,zs=new W,Ni=new Un,ta=new Un,ln=new W,Na=new W,Ua=new W;class Fi extends ys{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Mf++}),this.uuid=Xs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(jd(t)?vu:xu)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const a=new Kt().getNormalMatrix(t);n.applyNormalMatrix(a),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Oi.makeRotationFromQuaternion(t),this.applyMatrix4(Oi),this}rotateX(t){return Oi.makeRotationX(t),this.applyMatrix4(Oi),this}rotateY(t){return Oi.makeRotationY(t),this.applyMatrix4(Oi),this}rotateZ(t){return Oi.makeRotationZ(t),this.applyMatrix4(Oi),this}translate(t,e,n){return Oi.makeTranslation(t,e,n),this.applyMatrix4(Oi),this}scale(t,e,n){return Oi.makeScale(t,e,n),this.applyMatrix4(Oi),this}lookAt(t){return vr.lookAt(t),vr.updateMatrix(),this.applyMatrix4(vr.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(zs).negate(),this.translate(zs.x,zs.y,zs.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let s=0,a=t.length;s<a;s++){const o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Wi(n,3))}else{const n=Math.min(t.length,e.count);for(let s=0;s<n;s++){const a=t[s];e.setXYZ(s,a.x,a.y,a.z||0)}t.length>e.count&&$t("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Un);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ge("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new W(-1/0,-1/0,-1/0),new W(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const a=e[n];Ni.setFromBufferAttribute(a),this.morphTargetsRelative?(Na.addVectors(this.boundingBox.min,Ni.min),Ua.addVectors(this.boundingBox.max,Ni.max),this.boundingBox.expandByPoint(Na),this.boundingBox.expandByPoint(Ua)):(this.boundingBox.expandByPoint(Ni.min),this.boundingBox.expandByPoint(Ni.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ge('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ss);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ge("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new W,1/0);return}if(t){const n=this.boundingSphere.center;if(Ni.setFromBufferAttribute(t),e)for(let a=0,o=e.length;a<o;a++){const r=e[a];ta.setFromBufferAttribute(r),this.morphTargetsRelative?(Na.addVectors(Ni.min,ta.min),Ua.addVectors(Ni.max,ta.max),Ni.expandByPoint(Na),Ni.expandByPoint(Ua)):(Ni.expandByPoint(ta.min),Ni.expandByPoint(ta.max))}Ni.getCenter(n);let s=0;for(let a=0,o=t.count;a<o;a++)ln.fromBufferAttribute(t,a),s=Math.max(s,n.distanceToSquared(ln));if(e)for(let a=0,o=e.length;a<o;a++){const r=e[a],l=this.morphTargetsRelative;for(let c=0,h=r.count;c<h;c++)ln.fromBufferAttribute(r,c),l&&(zs.fromBufferAttribute(t,c),ln.add(zs)),s=Math.max(s,n.distanceToSquared(ln))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&ge('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){ge("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,s=e.normal,a=e.uv;let o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new Ie(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));const r=[],l=[],c=new Uint8Array(n.count);for(let k=0;k<n.count;k++)r[k]=new W,l[k]=new W;const h=new W,u=new W,d=new W,p=new ne,x=new ne,v=new ne,m=new W,f=new W;function _(k,C,z){c[k]=c[C]=c[z]=1,h.fromBufferAttribute(n,k),u.fromBufferAttribute(n,C),d.fromBufferAttribute(n,z),p.fromBufferAttribute(a,k),x.fromBufferAttribute(a,C),v.fromBufferAttribute(a,z),u.sub(h),d.sub(h),x.sub(p),v.sub(p);const D=1/(x.x*v.y-v.x*x.y);isFinite(D)&&(m.copy(u).multiplyScalar(v.y).addScaledVector(d,-x.y).multiplyScalar(D),f.copy(d).multiplyScalar(x.x).addScaledVector(u,-v.x).multiplyScalar(D),r[k].add(m),r[C].add(m),r[z].add(m),l[k].add(f),l[C].add(f),l[z].add(f))}let b=this.groups;b.length===0&&(b=[{start:0,count:t.count}]);for(let k=0,C=b.length;k<C;++k){const z=b[k],D=z.start,R=z.count;for(let P=D,I=Math.min(t.count,D+R);P<I;P+=3)_(t.getX(P+0),t.getX(P+1),t.getX(P+2))}const w=new W,E=new W,M=new W,g=new W;function y(k){M.fromBufferAttribute(s,k),g.copy(M);const C=r[k];w.copy(C),w.sub(M.multiplyScalar(M.dot(C))).normalize(),w.lengthSq()===0&&(Math.abs(g.x)<.9?w.set(1,0,0):w.set(0,1,0),w.crossVectors(g,w).normalize()),E.crossVectors(g,C);const D=E.dot(l[k])<0?-1:1;o.setXYZW(k,w.x,w.y,w.z,D)}for(let k=0,C=n.count;k<C;++k)c[k]&&y(k);this._transformed=!0}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Ie(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,p=n.count;d<p;d++)n.setXYZ(d,0,0,0);const s=new W,a=new W,o=new W,r=new W,l=new W,c=new W,h=new W,u=new W;if(t)for(let d=0,p=t.count;d<p;d+=3){const x=t.getX(d+0),v=t.getX(d+1),m=t.getX(d+2);s.fromBufferAttribute(e,x),a.fromBufferAttribute(e,v),o.fromBufferAttribute(e,m),h.subVectors(o,a),u.subVectors(s,a),h.cross(u),r.fromBufferAttribute(n,x),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,m),r.add(h),l.add(h),c.add(h),n.setXYZ(x,r.x,r.y,r.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,p=e.count;d<p;d+=3)s.fromBufferAttribute(e,d+0),a.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),h.subVectors(o,a),u.subVectors(s,a),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)ln.fromBufferAttribute(t,e),ln.normalize(),t.setXYZ(e,ln.x,ln.y,ln.z)}toNonIndexed(){function t(r,l){const c=r.array,h=r.itemSize,u=r.normalized,d=new c.constructor(l.length*h);let p=0,x=0;for(let v=0,m=l.length;v<m;v++){r.isInterleavedBufferAttribute?p=l[v]*r.data.stride+r.offset:p=l[v]*h;for(let f=0;f<h;f++)d[x++]=c[p++]}return new Ie(d,h,u)}if(this.index===null)return $t("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Fi,n=this.index.array,s=this.attributes;for(const r in s){const l=s[r],c=t(l,n);e.setAttribute(r,c)}const a=this.morphAttributes;for(const r in a){const l=[],c=a[r];for(let h=0,u=c.length;h<u;h++){const d=c[h],p=t(d,n);l.push(p)}e.morphAttributes[r]=l}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let r=0,l=o.length;r<l;r++){const c=o[r];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const c=n[l];t.data.attributes[l]=c.toJSON(t.data)}const s={};let a=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){const p=c[u];h.push(p.toJSON(t.data))}h.length>0&&(s[l]=h,a=!0)}a&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const r=this.boundingSphere;return r!==null&&(t.data.boundingSphere=r.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone());const s=t.attributes;for(const c in s){const h=s[c];this.setAttribute(c,h.clone(e))}const a=t.morphAttributes;for(const c in a){const h=[],u=a[c];for(let d=0,p=u.length;d<p;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let c=0,h=o.length;c<h;c++){const u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}const r=t.boundingBox;r!==null&&(this.boundingBox=r.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}const _r=new W,bf=new W,yf=new Kt;class $n{constructor(t=new W(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=_r.subVectors(n,e).cross(bf.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){const s=t.delta(_r),a=this.normal.dot(s);if(a===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const o=-(t.start.dot(this.normal)+this.constant)/a;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||yf.getNormalMatrix(t),s=this.coplanarPoint(_r).applyMatrix4(t),a=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(a),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}}let Sf=0;class Go extends ys{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Sf++}),this.uuid=Xs(),this.name="",this.type="Material",this.blending=ba,this.side=ms,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=zl,this.blendDst=Dl,this.blendEquation=Os,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new fe(0,0,0),this.blendAlpha=0,this.depthFunc=wa,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Vd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Yo,this.stencilZFail=Yo,this.stencilZPass=Yo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){$t(`Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){$t(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(a=>a.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(a){const o=[];for(const r in a){const l=a[r];delete l.metadata,o.push(l)}return o}if(e){const a=s(t.textures),o=s(t.images);a.length>0&&(n.textures=a),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new fe().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new $n().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new ne().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ne().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let a=0;a!==s;++a)n[a]=e[a].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}const wn=new W,Mr=new W,Fa=new W,Oa=new W;class _u{constructor(t=new W,e=new W(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,wn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=wn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(wn.copy(this.origin).addScaledVector(this.direction,e),wn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Mr.copy(t).add(e).multiplyScalar(.5),Fa.copy(e).sub(t).normalize(),Oa.copy(this.origin).sub(Mr);const a=t.distanceTo(e)*.5,o=-this.direction.dot(Fa),r=Oa.dot(this.direction),l=-Oa.dot(Fa),c=Oa.lengthSq(),h=Math.abs(1-o*o);let u,d,p,x;if(h>0)if(u=o*l-r,d=o*r-l,x=a*h,u>=0)if(d>=-x)if(d<=x){const v=1/h;u*=v,d*=v,p=u*(u+o*d+2*r)+d*(o*u+d+2*l)+c}else d=a,u=Math.max(0,-(o*d+r)),p=-u*u+d*(d+2*l)+c;else d=-a,u=Math.max(0,-(o*d+r)),p=-u*u+d*(d+2*l)+c;else d<=-x?(u=Math.max(0,-(-o*a+r)),d=u>0?-a:Math.min(Math.max(-a,-l),a),p=-u*u+d*(d+2*l)+c):d<=x?(u=0,d=Math.min(Math.max(-a,-l),a),p=d*(d+2*l)+c):(u=Math.max(0,-(o*a+r)),d=u>0?a:Math.min(Math.max(-a,-l),a),p=-u*u+d*(d+2*l)+c);else d=o>0?-a:a,u=Math.max(0,-(o*d+r)),p=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Mr).addScaledVector(Fa,d),p}intersectSphere(t,e){if(t.radius<0)return null;wn.subVectors(t.center,this.origin);const n=wn.dot(this.direction),s=wn.dot(wn)-n*n,a=t.radius*t.radius;if(s>a)return null;const o=Math.sqrt(a-s),r=n-o,l=n+o;return l<0?null:r<0?this.at(l,e):this.at(r,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,a,o,r,l;const c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),h>=0?(a=(t.min.y-d.y)*h,o=(t.max.y-d.y)*h):(a=(t.max.y-d.y)*h,o=(t.min.y-d.y)*h),n>o||a>s||((a>n||isNaN(n))&&(n=a),(o<s||isNaN(s))&&(s=o),u>=0?(r=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(r=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),n>l||r>s)||((r>n||n!==n)&&(n=r),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,wn)!==null}intersectTriangle(t,e,n,s,a){const o=this.origin,r=this.direction,l=r.x,c=r.y,h=r.z,u=t.x-o.x,d=t.y-o.y,p=t.z-o.z,x=e.x-o.x,v=e.y-o.y,m=e.z-o.z,f=n.x-o.x,_=n.y-o.y,b=n.z-o.z,w=Math.abs(l),E=Math.abs(c),M=Math.abs(h);let g,y,k,C,z,D,R,P,I,q,N,U;if(w>=E&&w>=M?(k=l,D=u,I=x,U=f,l>=0?(g=c,y=h,C=d,z=p,R=v,P=m,q=_,N=b):(g=h,y=c,C=p,z=d,R=m,P=v,q=b,N=_)):E>=M?(k=c,D=d,I=v,U=_,c>=0?(g=h,y=l,C=p,z=u,R=m,P=x,q=b,N=f):(g=l,y=h,C=u,z=p,R=x,P=m,q=f,N=b)):(k=h,D=p,I=m,U=b,h>=0?(g=l,y=c,C=u,z=d,R=x,P=v,q=f,N=_):(g=c,y=l,C=d,z=u,R=v,P=x,q=_,N=f)),k===0)return null;const B=g/k,nt=y/k,mt=1/k,rt=C-B*D,G=z-nt*D,O=R-B*I,st=P-nt*I,ct=q-B*U,Mt=N-nt*U,dt=ct*st-Mt*O,xt=rt*Mt-G*ct,Qt=O*G-st*rt;if(s){if(dt<0||xt<0||Qt<0)return null}else if((dt<0||xt<0||Qt<0)&&(dt>0||xt>0||Qt>0))return null;const Lt=dt+xt+Qt;if(Lt===0)return null;const Vt=mt*(dt*D+xt*I+Qt*U);return(Lt>0?Vt<0:Vt>0)?null:this.at(Vt/Lt,a)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Mu extends Go{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new fe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new vn,this.combine=Zh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Fc=new Yt,as=new _u,Ba=new Ss,Oc=new W,Ha=new W,Ga=new W,Va=new W,Bc=new W,Hc=new W,Gc=new W,Wa=new ne,qa=new ne,Xa=new ne,br=new he,$a=new he,Vc=new W,Ka=new W;class ye extends _n{constructor(t=new Fi,e=new Mu){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,o=s.length;a<o;a++){const r=s[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[r]=a}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){const s=this.geometry,a=s.attributes[t],o=s.morphAttributes[t],r=s.morphTargetsRelative;n.fromBufferAttribute(a,e);const l=this.morphTargetInfluences;if(o&&l){$a.setScalar(0);for(let c=0,h=o.length;c<h;c++){const u=l[c];u!==0&&(br.fromBufferAttribute(o[c],e),r?$a.addScaledVector(br,u):$a.addScaledVector(br.sub(n),u))}n.add($a)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){const n=this.geometry,s=this.material,a=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ba.copy(n.boundingSphere),Ba.applyMatrix4(a),as.copy(t.ray).recast(t.near),!(Ba.containsPoint(as.origin)===!1&&(as.intersectSphere(Ba,Oc)===null||as.origin.distanceToSquared(Oc)>(t.far-t.near)**2))&&(Fc.copy(a).invert(),as.copy(t.ray).applyMatrix4(Fc),!(n.boundingBox!==null&&as.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,as)))}_computeIntersections(t,e,n){let s;const a=this.geometry,o=this.material,r=a.index,l=a.attributes.position,c=a.attributes.uv,h=a.attributes.uv1,u=a.attributes.normal,d=a.groups,p=a.drawRange;if(r!==null)if(Array.isArray(o))for(let x=0,v=d.length;x<v;x++){const m=d[x],f=o[m.materialIndex],_=Math.max(m.start,p.start),b=Math.min(r.count,Math.min(m.start+m.count,p.start+p.count));for(let w=_,E=b;w<E;w+=3){const M=r.getX(w),g=r.getX(w+1),y=r.getX(w+2);s=Ya(this,f,t,n,c,h,u,M,g,y),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const x=Math.max(0,p.start),v=Math.min(r.count,p.start+p.count);for(let m=x,f=v;m<f;m+=3){const _=r.getX(m),b=r.getX(m+1),w=r.getX(m+2);s=Ya(this,o,t,n,c,h,u,_,b,w),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let x=0,v=d.length;x<v;x++){const m=d[x],f=o[m.materialIndex],_=Math.max(m.start,p.start),b=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let w=_,E=b;w<E;w+=3){const M=w,g=w+1,y=w+2;s=Ya(this,f,t,n,c,h,u,M,g,y),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const x=Math.max(0,p.start),v=Math.min(l.count,p.start+p.count);for(let m=x,f=v;m<f;m+=3){const _=m,b=m+1,w=m+2;s=Ya(this,o,t,n,c,h,u,_,b,w),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}}function wf(i,t,e,n,s,a,o,r){let l;if(t.side===Di?l=n.intersectTriangle(o,a,s,!0,r):l=n.intersectTriangle(s,a,o,t.side===ms,r),l===null)return null;Ka.copy(r),Ka.applyMatrix4(i.matrixWorld);const c=e.ray.origin.distanceTo(Ka);return c<e.near||c>e.far?null:{distance:c,point:Ka.clone(),object:i}}function Ya(i,t,e,n,s,a,o,r,l,c){i.getVertexAttribute("position",r,Ha),i.getVertexAttribute("position",l,Ga),i.getVertexAttribute("position",c,Va);const h=wf(i,t,e,n,Ha,Ga,Va,Vc);if(h){const u=new W;Kn.getBarycoord(Vc,Ha,Ga,Va,u),s&&(i.getVertexAttribute("uv",r,Wa),i.getVertexAttribute("uv",l,qa),i.getVertexAttribute("uv",c,Xa),h.uv=new ne().addScaledVector(Wa,u.x).addScaledVector(qa,u.y).addScaledVector(Xa,u.z)),a&&(i.getVertexAttribute("uv1",r,Wa),i.getVertexAttribute("uv1",l,qa),i.getVertexAttribute("uv1",c,Xa),h.uv1=new ne().addScaledVector(Wa,u.x).addScaledVector(qa,u.y).addScaledVector(Xa,u.z)),o&&(i.getVertexAttribute("normal",r,Bc),i.getVertexAttribute("normal",l,Hc),i.getVertexAttribute("normal",c,Gc),h.normal=new W().addScaledVector(Bc,u.x).addScaledVector(Hc,u.y).addScaledVector(Gc,u.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const d={a:r,b:l,c,normal:new W,materialIndex:0};Kn.getNormal(Ha,Ga,Va,d.normal),h.face=d,h.barycoord=u}return h}const ea=new he,Wc=new he,qc=new he,Xc=new he,ia=new he,ja=new W,yr=new Ss,$c=new Yt,Sr=new _u;class Tf extends ye{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=yc,this.bindMatrix=new Yt,this.bindMatrixInverse=new Yt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const t=this.geometry;this.boundingBox===null&&(this.boundingBox=new Un),this.boundingBox.makeEmpty();const e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,ja),this.boundingBox.expandByPoint(ja)}computeBoundingSphere(){const t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Ss),this.boundingSphere.makeEmpty();const e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,ja),this.boundingSphere.expandByPoint(ja)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}raycast(t,e){const n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),yr.copy(this.boundingSphere),yr.applyMatrix4(s),t.ray.intersectsSphere(yr)!==!1&&($c.copy(s).invert(),Sr.copy(t.ray).applyMatrix4($c),!(this.boundingBox!==null&&Sr.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,Sr)))}getVertexAttribute(t,e,n){return super.getVertexAttribute(t,e,n),t==="position"?this.applyBoneTransform(e,n):(t==="normal"||t==="tangent")&&(ia.set(n.x,n.y,n.z,0),this.applyBoneTransform(e,ia),n.x=ia.x,n.y=ia.y,n.z=ia.z),n}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const t=new he,e=this.geometry.attributes.skinWeight;for(let n=0,s=e.count;n<s;n++){t.fromBufferAttribute(e,n);const a=1/t.manhattanLength();a!==1/0?t.multiplyScalar(a):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===yc?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Od?this.bindMatrixInverse.copy(this.bindMatrix).invert():$t("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){const n=this.skeleton,s=this.geometry;Wc.fromBufferAttribute(s.attributes.skinIndex,t),qc.fromBufferAttribute(s.attributes.skinWeight,t),e.isVector4?(ea.copy(e),e.set(0,0,0,0)):(ea.set(e.x,e.y,e.z,1),e.set(0,0,0)),ea.applyMatrix4(this.bindMatrix);for(let a=0;a<4;a++){const o=qc.getComponent(a);if(o!==0){const r=Wc.getComponent(a);Xc.copy(ea).applyMatrix4(n.boneInverses[r]).applyMatrix4(n.bones[r].matrixWorld),e.addScaledVector(Xc,o)}}return e.isVector4&&(e.w=ea.w),e.applyMatrix4(this.bindMatrixInverse)}}class bu extends _n{constructor(){super(),this.isBone=!0,this.type="Bone"}}class Vo extends bi{constructor(t=null,e=1,n=1,s,a,o,r,l,c=ke,h=ke,u,d){super(null,o,r,l,c,h,s,a,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Kc=new Yt,Ef=new Yt;class ql{constructor(t=[],e=[]){this.uuid=Xs(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){const t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){$t("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new Yt)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){const n=new Yt;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){const n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){const n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){const t=this.bones,e=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let a=0,o=t.length;a<o;a++){const r=t[a]?t[a].matrixWorld:Ef;Kc.multiplyMatrices(r,e[a]),Kc.toArray(n,a*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new ql(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);const e=new Float32Array(t*t*4);e.set(this.boneMatrices);const n=new Vo(e,t,t,Ui,ki);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){const s=this.bones[e];if(s.name===t)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,s=t.bones.length;n<s;n++){const a=t.bones[n];let o=e[a];o===void 0&&($t("Skeleton: No bone found with UUID:",a),o=new bu),this.bones.push(o),this.boneInverses.push(new Yt().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){const t={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;const e=this.bones,n=this.boneInverses;for(let s=0,a=e.length;s<a;s++){const o=e[s];t.bones.push(o.uuid);const r=n[s];t.boneInverses.push(r.toArray())}return t}}class vs extends Ie{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const Ds=new Yt,Yc=new Yt,Za=[],jc=new Un,Af=new Yt,na=new ye,sa=new Ss;class _s extends ye{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new vs(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Af)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Un),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ds),jc.copy(t.boundingBox).applyMatrix4(Ds),this.boundingBox.union(jc)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ss),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ds),sa.copy(t.boundingSphere).applyMatrix4(Ds),this.boundingSphere.union(sa)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,a=n.length+1,o=t*a+1;for(let r=0;r<n.length;r++)n[r]=s[o+r]}raycast(t,e){const n=this.matrixWorld,s=this.count;if(na.geometry=this.geometry,na.material=this.material,na.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),sa.copy(this.boundingSphere),sa.applyMatrix4(n),t.ray.intersectsSphere(sa)!==!1))for(let a=0;a<s;a++){this.getMatrixAt(a,Ds),Yc.multiplyMatrices(n,Ds),na.matrixWorld=Yc,na.raycast(t,Za);for(let o=0,r=Za.length;o<r;o++){const l=Za[o];l.instanceId=a,l.object=this,e.push(l)}Za.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new vs(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){const n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Vo(new Float32Array(s*this.count),s,this.count,Ho,ki));const a=this.morphTexture.source.data.data;let o=0;for(let c=0;c<n.length;c++)o+=n[c];const r=this.geometry.morphTargetsRelative?1:1-o,l=s*t;return a[l]=r,a.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}}const os=new Ss,Rf=new ne(.5,.5),Ja=new W;class Do{constructor(t=new $n,e=new $n,n=new $n,s=new $n,a=new $n,o=new $n){this.planes=[t,e,n,s,a,o]}set(t,e,n,s,a,o){const r=this.planes;return r[0].copy(t),r[1].copy(e),r[2].copy(n),r[3].copy(s),r[4].copy(a),r[5].copy(o),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=an,n=!1){const s=this.planes,a=t.elements,o=a[0],r=a[1],l=a[2],c=a[3],h=a[4],u=a[5],d=a[6],p=a[7],x=a[8],v=a[9],m=a[10],f=a[11],_=a[12],b=a[13],w=a[14],E=a[15];if(s[0].setComponents(c-o,p-h,f-x,E-_).normalize(),s[1].setComponents(c+o,p+h,f+x,E+_).normalize(),s[2].setComponents(c+r,p+u,f+v,E+b).normalize(),s[3].setComponents(c-r,p-u,f-v,E-b).normalize(),n)s[4].setComponents(l,d,m,w).normalize(),s[5].setComponents(c-l,p-d,f-m,E-w).normalize();else if(s[4].setComponents(c-l,p-d,f-m,E-w).normalize(),e===an)s[5].setComponents(c+l,p+d,f+m,E+w).normalize();else if(e===Lo)s[5].setComponents(l,d,m,w).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),os.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),os.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(os)}intersectsSprite(t){os.center.set(0,0,0);const e=Rf.distanceTo(t.center);return os.radius=.7071067811865476+e,os.applyMatrix4(t.matrixWorld),this.intersectsSphere(os)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let a=0;a<6;a++)if(e[a].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if(Ja.x=s.normal.x>0?t.max.x:t.min.x,Ja.y=s.normal.y>0?t.max.y:t.min.y,Ja.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Ja)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const Zc=new Yt;class Xl{constructor(){this.coordinateSystem=an,this._frustums=[],this._count=0}setFromArrayCamera(t){const e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){const a=e[s];Zc.multiplyMatrices(a.projectionMatrix,a.matrixWorldInverse),n[s]===void 0&&(n[s]=new Do),n[s].setFromProjectionMatrix(Zc,a.coordinateSystem,a.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;const e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Do),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new Xl().copy(this)}}class yu extends bi{constructor(t=[],e=Zn,n,s,a,o,r,l,c,h){super(t,e,n,s,a,o,r,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Ms extends bi{constructor(t,e,n=on,s,a,o,r=ke,l=ke,c,h=Nn,u=1){if(h!==Nn&&h!==Rn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const d={width:t,height:e,depth:u};super(d,s,a,o,r,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Vl(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}}class Su extends Ms{constructor(t,e=on,n=Zn,s,a,o=ke,r=ke,l,c=Nn){const h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,n,s,a,o,r,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}}class wu extends bi{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class $s extends Fi{constructor(t=1,e=1,n=1,s=1,a=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:a,depthSegments:o};const r=this;s=Math.floor(s),a=Math.floor(a),o=Math.floor(o);const l=[],c=[],h=[],u=[];let d=0,p=0;x("z","y","x",-1,-1,n,e,t,o,a,0),x("z","y","x",1,-1,n,e,-t,o,a,1),x("x","z","y",1,1,t,n,e,s,o,2),x("x","z","y",1,-1,t,n,-e,s,o,3),x("x","y","z",1,-1,t,e,n,s,a,4),x("x","y","z",-1,-1,t,e,-n,s,a,5),this.setIndex(l),this.setAttribute("position",new Wi(c,3)),this.setAttribute("normal",new Wi(h,3)),this.setAttribute("uv",new Wi(u,2));function x(v,m,f,_,b,w,E,M,g,y,k){const C=w/g,z=E/y,D=w/2,R=E/2,P=M/2,I=g+1,q=y+1;let N=0,U=0;const B=new W;for(let nt=0;nt<q;nt++){const mt=nt*z-R;for(let rt=0;rt<I;rt++){const G=rt*C-D;B[v]=G*_,B[m]=mt*b,B[f]=P,c.push(B.x,B.y,B.z),B[v]=0,B[m]=0,B[f]=M>0?1:-1,h.push(B.x,B.y,B.z),u.push(rt/g),u.push(1-nt/y),N+=1}}for(let nt=0;nt<y;nt++)for(let mt=0;mt<g;mt++){const rt=d+mt+I*nt,G=d+mt+I*(nt+1),O=d+(mt+1)+I*(nt+1),st=d+(mt+1)+I*nt;l.push(rt,G,st),l.push(G,O,st),U+=6}r.addGroup(p,U,k),p+=U,d+=N}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new $s(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}class $l extends Fi{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);const a=[],o=[],r=[],l=[],c=new W,h=new ne;o.push(0,0,0),r.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){const p=n+u/e*s;c.x=t*Math.cos(p),c.y=t*Math.sin(p),o.push(c.x,c.y,c.z),r.push(0,0,1),h.x=(o[d]/t+1)/2,h.y=(o[d+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)a.push(u,u+1,0);this.setIndex(a),this.setAttribute("position",new Wi(o,3)),this.setAttribute("normal",new Wi(r,3)),this.setAttribute("uv",new Wi(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new $l(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class Aa extends Fi{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const a=t/2,o=e/2,r=Math.floor(n),l=Math.floor(s),c=r+1,h=l+1,u=t/r,d=e/l,p=[],x=[],v=[],m=[];for(let f=0;f<h;f++){const _=f*d-o;for(let b=0;b<c;b++){const w=b*u-a;x.push(w,-_,0),v.push(0,0,1),m.push(b/r),m.push(1-f/l)}}for(let f=0;f<l;f++)for(let _=0;_<r;_++){const b=_+c*f,w=_+c*(f+1),E=_+1+c*(f+1),M=_+1+c*f;p.push(b,w,M),p.push(w,E,M)}this.setIndex(p),this.setAttribute("position",new Wi(x,3)),this.setAttribute("normal",new Wi(v,3)),this.setAttribute("uv",new Wi(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Aa(t.width,t.height,t.widthSegments,t.heightSegments)}}function qs(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const s=i[e][n];if(Jc(s))s.isRenderTargetTexture?($t("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Jc(s[0])){const a=[];for(let o=0,r=s.length;o<r;o++)a[o]=s[o].clone();t[e][n]=a}else t[e][n]=s.slice();else t[e][n]=s}}return t}function Ei(i){const t={};for(let e=0;e<i.length;e++){const n=qs(i[e]);for(const s in n)t[s]=n[s]}return t}function Jc(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Cf(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Tu(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ce.workingColorSpace}const Pf={clone:qs,merge:Ei};var kf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Lf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Mi extends Go{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=kf,this.fragmentShader=Lf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=qs(t.uniforms),this.uniformsGroups=Cf(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(const n in t.uniforms){const s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new fe().setHex(s.value);break;case"v2":this.uniforms[n].value=new ne().fromArray(s.value);break;case"v3":this.uniforms[n].value=new W().fromArray(s.value);break;case"v4":this.uniforms[n].value=new he().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Kt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Yt().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(const n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}}class zf extends Mi{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Df extends Go{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Hd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class If extends Go{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const Qa=new W,to=new Ne,cn=new W;class Eu extends _n{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Yt,this.projectionMatrix=new Yt,this.projectionMatrixInverse=new Yt,this.coordinateSystem=an,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Qa,to,cn),cn.x===1&&cn.y===1&&cn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Qa,to,cn.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){const s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(Qa,to,cn),cn.x===1&&cn.y===1&&cn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Qa,to,cn.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}}const Gn=new W,Qc=new ne,th=new ne;class Gi extends Eu{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=vl*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Zo*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return vl*2*Math.atan(Math.tan(Zo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Gn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Gn.x,Gn.y).multiplyScalar(-t/Gn.z),Gn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Gn.x,Gn.y).multiplyScalar(-t/Gn.z)}getViewSize(t,e){return this.getViewBounds(t,Qc,th),e.subVectors(th,Qc)}setViewOffset(t,e,n,s,a,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=a,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Zo*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,a=-.5*s;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;a+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}const r=this.filmOffset;r!==0&&(a+=t*r/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}class bo extends Eu{constructor(t=-1,e=1,n=1,s=-1,a=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=a,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,a,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=a,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let a=n-t,o=n+t,r=s+e,l=s-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=c*this.view.offsetX,o=a+c*this.view.width,r-=h*this.view.offsetY,l=r-h*this.view.height}this.projectionMatrix.makeOrthographic(a,o,r,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class wr extends Fi{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){const t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}}const Is=-90,Ns=1;class Kl extends _n{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new Gi(Is,Ns,t,e);s.layers=this.layers,this.add(s);const a=new Gi(Is,Ns,t,e);a.layers=this.layers,this.add(a);const o=new Gi(Is,Ns,t,e);o.layers=this.layers,this.add(o);const r=new Gi(Is,Ns,t,e);r.layers=this.layers,this.add(r);const l=new Gi(Is,Ns,t,e);l.layers=this.layers,this.add(l);const c=new Gi(Is,Ns,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,a,o,r,l]=e;for(const c of e)this.remove(c);if(t===an)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),r.up.set(0,1,0),r.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Lo)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),r.up.set(0,-1,0),r.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[a,o,r,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),x=t.xr.enabled;t.xr.enabled=!1;const v=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=v,t.setRenderTarget(n,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,d,p),t.xr.enabled=x,n.texture.needsPMREMUpdate=!0}}class Nf extends Gi{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}}function eh(i,t,e,n){const s=Uf(n);switch(e){case hu:return i*t;case Ho:return i*t/s.components*s.byteLength;case Fl:return i*t/s.components*s.byteLength;case xs:return i*t*2/s.components*s.byteLength;case Ol:return i*t*2/s.components*s.byteLength;case uu:return i*t*3/s.components*s.byteLength;case Ui:return i*t*4/s.components*s.byteLength;case Bl:return i*t*4/s.components*s.byteLength;case xo:case vo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case _o:case Mo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Vr:case qr:return Math.max(i,16)*Math.max(t,8)/4;case Gr:case Wr:return Math.max(i,8)*Math.max(t,8)/2;case Xr:case $r:case Yr:case jr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Kr:case Co:case Zr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Jr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Qr:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case tl:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case el:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case il:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case nl:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case sl:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case al:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case ol:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case rl:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case ll:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case cl:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case hl:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case ul:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case dl:case fl:case pl:return Math.ceil(i/4)*Math.ceil(t/4)*16;case ml:case gl:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Po:case xl:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Uf(i){switch(i){case Vi:case ou:return{byteLength:1,components:1};case Ta:case ru:case qi:return{byteLength:2,components:1};case Nl:case Ul:return{byteLength:2,components:4};case on:case Il:case ki:return{byteLength:4,components:1};case lu:case cu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Ll}}));typeof window<"u"&&(window.__THREE__?$t("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Ll);function Au(){let i=null,t=!1,e=null,n=null;function s(a,o){n=i.requestAnimationFrame(s),e(a,o)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(a){e=a},setContext:function(a){i=a}}}function Ff(i){const t=new WeakMap;function e(l,c){const h=l.array,u=l.usage,d=h.byteLength,p=i.createBuffer();i.bindBuffer(c,p),i.bufferData(c,h,u),l.onUploadCallback();let x;if(h instanceof Float32Array)x=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)x=i.HALF_FLOAT;else if(h instanceof Uint16Array)x=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)x=i.SHORT;else if(h instanceof Uint32Array)x=i.UNSIGNED_INT;else if(h instanceof Int32Array)x=i.INT;else if(h instanceof Int8Array)x=i.BYTE;else if(h instanceof Uint8Array)x=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)x=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:p,type:x,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:d}}function n(l,c,h){const u=c.array,d=c.updateRanges;if(i.bindBuffer(h,l),d.length===0)i.bufferSubData(h,0,u);else{d.sort(s);let p=0;for(let x=1;x<d.length;x++){const v=d[p],m=d[x];m.start<=v.start+v.count+1?v.count=Math.max(v.count,m.start+m.count-v.start):(++p,d[p]=m)}d.length=p+1;for(let x=0,v=d.length;x<v;x++){const m=d[x];i.bufferSubData(h,m.start*u.BYTES_PER_ELEMENT,u,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function a(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);const c=t.get(l);c&&(i.deleteBuffer(c.buffer),t.delete(l))}function r(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){const u=t.get(l);(!u||u.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}const h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:a,remove:o,update:r}}var Of=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Bf=`#ifdef USE_ALPHAHASH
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
#endif`,Hf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Gf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Vf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Wf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,qf=`#ifdef USE_AOMAP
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
#endif`,Xf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,$f=`#ifdef USE_BATCHING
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
#endif`,Kf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Yf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,jf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Zf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Jf=`#ifdef USE_IRIDESCENCE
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
#endif`,Qf=`#ifdef USE_BUMPMAP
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
#endif`,tp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,ep=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,ip=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,np=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,sp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,ap=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,op=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,rp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,lp=`#define PI 3.141592653589793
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
} // validated`,cp=`vec3 transformedNormal = objectNormal;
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
#endif`,hp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,up=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,dp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,fp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,pp="gl_FragColor = linearToOutputTexel( gl_FragColor );",mp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,gp=`#ifdef USE_ENVMAP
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
#endif`,xp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,vp=`#ifdef USE_ENVMAP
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
#endif`,_p=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Mp=`#ifdef USE_ENVMAP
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
#endif`,bp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,yp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Sp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,wp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Tp=`#ifdef USE_GRADIENTMAP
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
}`,Ep=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Ap=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Rp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Cp=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Pp=`#ifdef USE_ANISOTROPY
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
#endif`,kp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Lp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,zp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Dp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Ip=`PhysicalMaterial material;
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
#endif`,Np=`uniform sampler2D dfgLUT;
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
}`,Up=`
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
#endif`,Fp=`#if defined( RE_IndirectDiffuse )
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
#endif`,Op=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Bp=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Hp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Gp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Vp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Wp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,qp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Xp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,$p=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Kp=`#if defined( USE_POINTS_UV )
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
#endif`,Yp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,jp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Zp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Jp=`#if defined( USE_MORPHCOLORS )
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
#endif`,Qp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,t0=`#ifdef USE_MORPHTARGETS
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
#endif`,e0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,i0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,n0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,s0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,a0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,o0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,r0=`#ifdef USE_NORMALMAP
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
#endif`,l0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,c0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,h0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,u0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,d0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,f0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,p0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,m0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,g0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,x0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,v0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,_0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,M0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,b0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,y0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,S0=`float getShadowMask() {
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
}`,w0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,T0=`#ifdef USE_SKINNING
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
#endif`,E0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,A0=`#ifdef USE_SKINNING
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
#endif`,R0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,C0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,P0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,k0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,L0=`#ifdef USE_TRANSMISSION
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
#endif`,z0=`#ifdef USE_TRANSMISSION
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
#endif`,D0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,I0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,N0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,U0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const F0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,O0=`uniform sampler2D t2D;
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
}`,B0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,H0=`uniform float backgroundBlurriness;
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
}`,G0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,V0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,W0=`#include <common>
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
}`,q0=`#if DEPTH_PACKING == 3200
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
}`,X0=`#define DISTANCE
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
}`,$0=`#define DISTANCE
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
}`,K0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Y0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,j0=`uniform float scale;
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
}`,Z0=`uniform vec3 diffuse;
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
}`,J0=`#include <common>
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
}`,Q0=`uniform vec3 diffuse;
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
}`,tm=`#define LAMBERT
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
}`,em=`#define LAMBERT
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
}`,im=`#define MATCAP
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
}`,nm=`#define MATCAP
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
}`,sm=`#define NORMAL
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
}`,am=`#define NORMAL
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
}`,om=`#define PHONG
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
}`,rm=`#define PHONG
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
}`,lm=`#define STANDARD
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
}`,cm=`#define STANDARD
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
}`,hm=`#define TOON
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
}`,um=`#define TOON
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
}`,dm=`uniform float size;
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
}`,fm=`uniform vec3 diffuse;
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
}`,pm=`#include <common>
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
}`,mm=`uniform vec3 color;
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
}`,gm=`uniform float rotation;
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
}`,xm=`uniform vec3 diffuse;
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
}`,ee={alphahash_fragment:Of,alphahash_pars_fragment:Bf,alphamap_fragment:Hf,alphamap_pars_fragment:Gf,alphatest_fragment:Vf,alphatest_pars_fragment:Wf,aomap_fragment:qf,aomap_pars_fragment:Xf,batching_pars_vertex:$f,batching_vertex:Kf,begin_vertex:Yf,beginnormal_vertex:jf,bsdfs:Zf,iridescence_fragment:Jf,bumpmap_pars_fragment:Qf,clipping_planes_fragment:tp,clipping_planes_pars_fragment:ep,clipping_planes_pars_vertex:ip,clipping_planes_vertex:np,color_fragment:sp,color_pars_fragment:ap,color_pars_vertex:op,color_vertex:rp,common:lp,defaultnormal_vertex:cp,displacementmap_pars_vertex:hp,displacementmap_vertex:up,emissivemap_fragment:dp,emissivemap_pars_fragment:fp,colorspace_fragment:pp,colorspace_pars_fragment:mp,envmap_fragment:gp,envmap_common_pars_fragment:xp,envmap_pars_fragment:vp,envmap_pars_vertex:_p,envmap_physical_pars_fragment:Pp,envmap_vertex:Mp,fog_vertex:bp,fog_pars_vertex:yp,fog_fragment:Sp,fog_pars_fragment:wp,gradientmap_pars_fragment:Tp,lightmap_pars_fragment:Ep,lights_lambert_fragment:Ap,lights_lambert_pars_fragment:Rp,lights_pars_begin:Cp,lights_toon_fragment:kp,lights_toon_pars_fragment:Lp,lights_phong_fragment:zp,lights_phong_pars_fragment:Dp,lights_physical_fragment:Ip,lights_physical_pars_fragment:Np,lights_fragment_begin:Up,lights_fragment_maps:Fp,lights_fragment_end:Op,lightprobes_pars_fragment:Bp,logdepthbuf_fragment:Hp,logdepthbuf_pars_fragment:Gp,logdepthbuf_pars_vertex:Vp,logdepthbuf_vertex:Wp,map_fragment:qp,map_pars_fragment:Xp,map_particle_fragment:$p,map_particle_pars_fragment:Kp,metalnessmap_fragment:Yp,metalnessmap_pars_fragment:jp,morphinstance_vertex:Zp,morphcolor_vertex:Jp,morphnormal_vertex:Qp,morphtarget_pars_vertex:t0,morphtarget_vertex:e0,normal_fragment_begin:i0,normal_fragment_maps:n0,normal_pars_fragment:s0,normal_pars_vertex:a0,normal_vertex:o0,normalmap_pars_fragment:r0,clearcoat_normal_fragment_begin:l0,clearcoat_normal_fragment_maps:c0,clearcoat_pars_fragment:h0,iridescence_pars_fragment:u0,opaque_fragment:d0,packing:f0,premultiplied_alpha_fragment:p0,project_vertex:m0,dithering_fragment:g0,dithering_pars_fragment:x0,roughnessmap_fragment:v0,roughnessmap_pars_fragment:_0,shadowmap_pars_fragment:M0,shadowmap_pars_vertex:b0,shadowmap_vertex:y0,shadowmask_pars_fragment:S0,skinbase_vertex:w0,skinning_pars_vertex:T0,skinning_vertex:E0,skinnormal_vertex:A0,specularmap_fragment:R0,specularmap_pars_fragment:C0,tonemapping_fragment:P0,tonemapping_pars_fragment:k0,transmission_fragment:L0,transmission_pars_fragment:z0,uv_pars_fragment:D0,uv_pars_vertex:I0,uv_vertex:N0,worldpos_vertex:U0,background_vert:F0,background_frag:O0,backgroundCube_vert:B0,backgroundCube_frag:H0,cube_vert:G0,cube_frag:V0,depth_vert:W0,depth_frag:q0,distance_vert:X0,distance_frag:$0,equirect_vert:K0,equirect_frag:Y0,linedashed_vert:j0,linedashed_frag:Z0,meshbasic_vert:J0,meshbasic_frag:Q0,meshlambert_vert:tm,meshlambert_frag:em,meshmatcap_vert:im,meshmatcap_frag:nm,meshnormal_vert:sm,meshnormal_frag:am,meshphong_vert:om,meshphong_frag:rm,meshphysical_vert:lm,meshphysical_frag:cm,meshtoon_vert:hm,meshtoon_frag:um,points_vert:dm,points_frag:fm,shadow_vert:pm,shadow_frag:mm,sprite_vert:gm,sprite_frag:xm};class Yl extends zi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new yu(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new $s(5,5,5),a=new Mi({name:"CubemapFromEquirect",uniforms:qs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Di,blending:fs});a.uniforms.tEquirect.value=e;const o=new ye(s,a),r=e.minFilter;return e.minFilter===Jn&&(e.minFilter=je),new Kl(1,10,this).update(t,o),e.minFilter=r,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){const a=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(a)}}class Ru{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Kl(1,10,null),this._boxMesh=new ye(new $s(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===Zn||t.mapping===gs?(this._cubemapMaterial===null&&(this._cubemapMaterial=nh(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=ih(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){const s=this._boxMesh,a=this._cubeCamera;s.material=n,a.renderTarget=t,a.activeMipmapLevel=e;const o=t.width>>e;t.viewport.set(0,0,o,o),a.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=nh(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ih(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}}function Io(i,t,e){return new Yl(i,{minFilter:Jn,generateMipmaps:t,type:qi,colorSpace:Ea,depthBuffer:e})}function Ks(i,t,e){return new Mi({name:i,uniforms:t,vertexShader:ee.cube_vert,fragmentShader:e,side:Di,blending:fs,depthTest:!1,depthWrite:!1})}function ih(i){return Ks(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function nh(i){return Ks(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}const vm=256,sh=256,_m=512;class Mm{constructor(t){this._cubeMapGenerator=new Ru(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){const s=e*9-1,a=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(_l(6/a),16),vm),r=Math.min(2*o,sh),l=2/r,c=2/o,h=Math.max(Math.sqrt(Math.max(a*a-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=Io(o,!1,!1),n.texture.minFilter=je);const u=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=bm());const d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(h*h),d.level.value=Math.log2(u.width/r),d.sourceSize.value=r,d.radius.value=o>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){const e=t.image,s=t.mapping===Zn||t.mapping===gs?e[0].width||e[0].image.width:e.width/8,a=Math.min(Math.max(_l(s),sh),_m);return this._sourceTarget!==null&&this._sourceTarget.width!==a&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Io(a,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}}function bm(){return Ks("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}const Ct={common:{diffuse:{value:new fe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Kt},alphaMap:{value:null},alphaMapTransform:{value:new Kt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Kt}},envmap:{envMap:{value:null},envMapRotation:{value:new Kt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Kt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Kt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Kt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Kt},normalScale:{value:new ne(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Kt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Kt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Kt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Kt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new fe(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new fe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Kt},alphaTest:{value:0},uvTransform:{value:new Kt}},sprite:{diffuse:{value:new fe(16777215)},opacity:{value:1},center:{value:new ne(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Kt},alphaMap:{value:null},alphaMapTransform:{value:new Kt},alphaTest:{value:0}}},pn={basic:{uniforms:Ei([Ct.common,Ct.specularmap,Ct.envmap,Ct.aomap,Ct.lightmap,Ct.fog]),vertexShader:ee.meshbasic_vert,fragmentShader:ee.meshbasic_frag},lambert:{uniforms:Ei([Ct.common,Ct.specularmap,Ct.envmap,Ct.aomap,Ct.lightmap,Ct.emissivemap,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.fog,Ct.lights,{emissive:{value:new fe(0)},envMapIntensity:{value:1}}]),vertexShader:ee.meshlambert_vert,fragmentShader:ee.meshlambert_frag},phong:{uniforms:Ei([Ct.common,Ct.specularmap,Ct.envmap,Ct.aomap,Ct.lightmap,Ct.emissivemap,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.fog,Ct.lights,{emissive:{value:new fe(0)},specular:{value:new fe(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ee.meshphong_vert,fragmentShader:ee.meshphong_frag},standard:{uniforms:Ei([Ct.common,Ct.envmap,Ct.aomap,Ct.lightmap,Ct.emissivemap,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.roughnessmap,Ct.metalnessmap,Ct.fog,Ct.lights,{emissive:{value:new fe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ee.meshphysical_vert,fragmentShader:ee.meshphysical_frag},toon:{uniforms:Ei([Ct.common,Ct.aomap,Ct.lightmap,Ct.emissivemap,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.gradientmap,Ct.fog,Ct.lights,{emissive:{value:new fe(0)}}]),vertexShader:ee.meshtoon_vert,fragmentShader:ee.meshtoon_frag},matcap:{uniforms:Ei([Ct.common,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.fog,{matcap:{value:null}}]),vertexShader:ee.meshmatcap_vert,fragmentShader:ee.meshmatcap_frag},points:{uniforms:Ei([Ct.points,Ct.fog]),vertexShader:ee.points_vert,fragmentShader:ee.points_frag},dashed:{uniforms:Ei([Ct.common,Ct.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ee.linedashed_vert,fragmentShader:ee.linedashed_frag},depth:{uniforms:Ei([Ct.common,Ct.displacementmap]),vertexShader:ee.depth_vert,fragmentShader:ee.depth_frag},normal:{uniforms:Ei([Ct.common,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,{opacity:{value:1}}]),vertexShader:ee.meshnormal_vert,fragmentShader:ee.meshnormal_frag},sprite:{uniforms:Ei([Ct.sprite,Ct.fog]),vertexShader:ee.sprite_vert,fragmentShader:ee.sprite_frag},background:{uniforms:{uvTransform:{value:new Kt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ee.background_vert,fragmentShader:ee.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Kt}},vertexShader:ee.backgroundCube_vert,fragmentShader:ee.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ee.cube_vert,fragmentShader:ee.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ee.equirect_vert,fragmentShader:ee.equirect_frag},distance:{uniforms:Ei([Ct.common,Ct.displacementmap,{referencePosition:{value:new W},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ee.distance_vert,fragmentShader:ee.distance_frag},shadow:{uniforms:Ei([Ct.lights,Ct.fog,{color:{value:new fe(0)},opacity:{value:1}}]),vertexShader:ee.shadow_vert,fragmentShader:ee.shadow_frag}};pn.physical={uniforms:Ei([pn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Kt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Kt},clearcoatNormalScale:{value:new ne(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Kt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Kt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Kt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Kt},sheen:{value:0},sheenColor:{value:new fe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Kt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Kt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Kt},transmissionSamplerSize:{value:new ne},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Kt},attenuationDistance:{value:0},attenuationColor:{value:new fe(0)},specularColor:{value:new fe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Kt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Kt},anisotropyVector:{value:new ne},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Kt}}]),vertexShader:ee.meshphysical_vert,fragmentShader:ee.meshphysical_frag};const eo={r:0,b:0,g:0},ym=new Yt,Cu=new Kt;Cu.set(-1,0,0,0,1,0,0,0,1);function Sm(i,t,e,n,s,a){const o=new fe(0);let r=s===!0?0:1,l,c,h=null,u=0,d=null,p=new WeakMap,x=null;function v(E){let M=E.isScene===!0?E.background:null;if(M&&M.isTexture){const g=M.mapping;(g===Zn||g===gs||g===mo||g===go)&&E.backgroundBlurriness>0&&M.isPMREMTexture===!1?M=m(E):M=t.get(M)}return M}function m(E){const M=E.background;let g=p.get(E);g===void 0&&(g={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){g.texture.removeEventListener("dispose",g.onTextureDispose),g.texture=null,g.renderTarget.dispose(),g.renderTarget=null}},p.set(E,g));const y=E.backgroundBlurriness;if(g.texture!==M||g.version!==M.pmremVersion||g.blurriness!==y){const k=M.image;if(!(k&&(M.isCubeTexture===!0?k.length===6&&k.includes(void 0)===!1:k.height>0)))return null;x===null&&(x=new Mm(i)),g.renderTarget=x.fromTexture(M,y,g.renderTarget),g.texture!==M&&(g.texture!==null&&g.texture.removeEventListener("dispose",g.onTextureDispose),M.addEventListener("dispose",g.onTextureDispose),g.texture=M),g.version=M.pmremVersion,g.blurriness=y}return g.renderTarget.texture}function f(E){let M=!1;const g=v(E);g===null?b(o,r):g&&g.isColor&&(b(g,1),M=!0);const y=i.xr.getEnvironmentBlendMode();y==="additive"?e.buffers.color.setClear(0,0,0,1,a):y==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,a),(i.autoClear||M)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function _(E,M){const g=v(M);g&&g.isCubeTexture?(c===void 0&&(c=new ye(new $s(1,1,1),new Mi({name:"BackgroundCubeMaterial",uniforms:qs(pn.backgroundCube.uniforms),vertexShader:pn.backgroundCube.vertexShader,fragmentShader:pn.backgroundCube.fragmentShader,side:Di,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(y,k,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=g,c.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(ym.makeRotationFromEuler(M.backgroundRotation)).transpose(),g.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Cu),c.material.toneMapped=ce.getTransfer(g.colorSpace)!==Me,(h!==g||u!==g.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,h=g,u=g.version,d=i.toneMapping),c.layers.enableAll(),E.unshift(c,c.geometry,c.material,0,0,null)):g&&g.isTexture&&(l===void 0&&(l=new ye(new Aa(2,2),new Mi({name:"BackgroundMaterial",uniforms:qs(pn.background.uniforms),vertexShader:pn.background.vertexShader,fragmentShader:pn.background.fragmentShader,side:ms,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=g,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=ce.getTransfer(g.colorSpace)!==Me,g.matrixAutoUpdate===!0&&g.updateMatrix(),l.material.uniforms.uvTransform.value.copy(g.matrix),(h!==g||u!==g.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,h=g,u=g.version,d=i.toneMapping),l.layers.enableAll(),E.unshift(l,l.geometry,l.material,0,0,null))}function b(E,M){E.getRGB(eo,Tu(i)),e.buffers.color.setClear(eo.r,eo.g,eo.b,M,a)}function w(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),p=new WeakMap,x!==null&&(x.dispose(),x=null)}return{getClearColor:function(){return o},setClearColor:function(E,M=1){o.set(E),r=M,b(o,r)},getClearAlpha:function(){return r},setClearAlpha:function(E){r=E,b(o,r)},render:f,addToRenderList:_,dispose:w}}function wm(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null);let a=s,o=!1;function r(z,D,R,P,I){let q=!1;const N=u(z,P,R,D);a!==N&&(a=N,c(a.object)),q=p(z,P,R,I),q&&x(z,P,R,I),I!==null&&t.update(I,i.ELEMENT_ARRAY_BUFFER),(q||o)&&(o=!1,w(z,D,R,P),I!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(I).buffer))}function l(){return i.createVertexArray()}function c(z){return i.bindVertexArray(z)}function h(z){return i.deleteVertexArray(z)}function u(z,D,R,P){const I=P.wireframe===!0;let q=n[D.id];q===void 0&&(q={},n[D.id]=q);const N=z.isInstancedMesh===!0?z.id:0;let U=q[N];U===void 0&&(U={},q[N]=U);let B=U[R.id];B===void 0&&(B={},U[R.id]=B);let nt=B[I];return nt===void 0&&(nt=d(l()),B[I]=nt),nt}function d(z){const D=[],R=[],P=[];for(let I=0;I<e;I++)D[I]=0,R[I]=0,P[I]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:R,attributeDivisors:P,object:z,attributes:{},index:null}}function p(z,D,R,P){const I=a.attributes,q=D.attributes;let N=0;const U=R.getAttributes();for(const B in U)if(U[B].location>=0){const mt=I[B];let rt=q[B];if(rt===void 0&&(B==="instanceMatrix"&&z.instanceMatrix&&(rt=z.instanceMatrix),B==="instanceColor"&&z.instanceColor&&(rt=z.instanceColor)),mt===void 0||mt.attribute!==rt||rt&&mt.data!==rt.data)return!0;N++}return a.attributesNum!==N||a.index!==P}function x(z,D,R,P){const I={},q=D.attributes;let N=0;const U=R.getAttributes();for(const B in U)if(U[B].location>=0){let mt=q[B];mt===void 0&&(B==="instanceMatrix"&&z.instanceMatrix&&(mt=z.instanceMatrix),B==="instanceColor"&&z.instanceColor&&(mt=z.instanceColor));const rt={};rt.attribute=mt,mt&&mt.data&&(rt.data=mt.data),I[B]=rt,N++}a.attributes=I,a.attributesNum=N,a.index=P}function v(){const z=a.newAttributes;for(let D=0,R=z.length;D<R;D++)z[D]=0}function m(z){f(z,0)}function f(z,D){const R=a.newAttributes,P=a.enabledAttributes,I=a.attributeDivisors;R[z]=1,P[z]===0&&(i.enableVertexAttribArray(z),P[z]=1),I[z]!==D&&(i.vertexAttribDivisor(z,D),I[z]=D)}function _(){const z=a.newAttributes,D=a.enabledAttributes;for(let R=0,P=D.length;R<P;R++)D[R]!==z[R]&&(i.disableVertexAttribArray(R),D[R]=0)}function b(z,D,R,P,I,q,N){N===!0?i.vertexAttribIPointer(z,D,R,I,q):i.vertexAttribPointer(z,D,R,P,I,q)}function w(z,D,R,P){v();const I=P.attributes,q=R.getAttributes(),N=D.defaultAttributeValues;for(const U in q){const B=q[U];if(B.location>=0){let nt=I[U];if(nt===void 0&&(U==="instanceMatrix"&&z.instanceMatrix&&(nt=z.instanceMatrix),U==="instanceColor"&&z.instanceColor&&(nt=z.instanceColor)),nt!==void 0){const mt=nt.normalized,rt=nt.itemSize,G=t.get(nt);if(G===void 0)continue;const O=G.buffer,st=G.type,ct=G.bytesPerElement,Mt=st===i.INT||st===i.UNSIGNED_INT||nt.gpuType===Il;if(nt.isInterleavedBufferAttribute){const dt=nt.data,xt=dt.isInterleavedBuffer===!0?dt.stride:dt.itemSize,Qt=nt.offset;if(dt.isInstancedInterleavedBuffer||dt.isInstancedBufferAttribute){for(let Lt=0;Lt<B.locationSize;Lt++)f(B.location+Lt,dt.meshPerAttribute);z.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=dt.meshPerAttribute*dt.count)}else for(let Lt=0;Lt<B.locationSize;Lt++)m(B.location+Lt);i.bindBuffer(i.ARRAY_BUFFER,O);for(let Lt=0;Lt<B.locationSize;Lt++)b(B.location+Lt,rt/B.locationSize,st,mt,xt*ct,(Qt+rt/B.locationSize*Lt)*ct,Mt)}else{if(nt.isInstancedBufferAttribute){for(let dt=0;dt<B.locationSize;dt++)f(B.location+dt,nt.meshPerAttribute);z.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=nt.meshPerAttribute*nt.count)}else for(let dt=0;dt<B.locationSize;dt++)m(B.location+dt);i.bindBuffer(i.ARRAY_BUFFER,O);for(let dt=0;dt<B.locationSize;dt++)b(B.location+dt,rt/B.locationSize,st,mt,rt*ct,rt/B.locationSize*dt*ct,Mt)}}else if(N!==void 0){const mt=N[U];if(mt!==void 0)switch(mt.length){case 2:i.vertexAttrib2fv(B.location,mt);break;case 3:i.vertexAttrib3fv(B.location,mt);break;case 4:i.vertexAttrib4fv(B.location,mt);break;default:i.vertexAttrib1fv(B.location,mt)}}}}_()}function E(){k();for(const z in n){const D=n[z];for(const R in D){const P=D[R];for(const I in P){const q=P[I];for(const N in q)h(q[N].object),delete q[N];delete P[I]}}delete n[z]}}function M(z){if(n[z.id]===void 0)return;const D=n[z.id];for(const R in D){const P=D[R];for(const I in P){const q=P[I];for(const N in q)h(q[N].object),delete q[N];delete P[I]}}delete n[z.id]}function g(z){for(const D in n){const R=n[D];for(const P in R){const I=R[P];if(I[z.id]===void 0)continue;const q=I[z.id];for(const N in q)h(q[N].object),delete q[N];delete I[z.id]}}}function y(z){for(const D in n){const R=n[D],P=z.isInstancedMesh===!0?z.id:0,I=R[P];if(I!==void 0){for(const q in I){const N=I[q];for(const U in N)h(N[U].object),delete N[U];delete I[q]}delete R[P],Object.keys(R).length===0&&delete n[D]}}}function k(){C(),o=!0,a!==s&&(a=s,c(a.object))}function C(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:r,reset:k,resetDefaultState:C,dispose:E,releaseStatesOfGeometry:M,releaseStatesOfObject:y,releaseStatesOfProgram:g,initAttributes:v,enableAttribute:m,disableUnusedAttributes:_}}function Tm(i,t,e){let n;function s(l){n=l}function a(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function o(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function r(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let d=0;for(let p=0;p<h;p++)d+=c[p];e.update(d,n,1)}this.setMode=s,this.render=a,this.renderInstances=o,this.renderMultiDraw=r}function Em(i,t,e,n){let s;function a(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const g=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(g.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(g){return!(g!==Ui&&n.convert(g)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function r(g){const y=g===qi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(g!==Vi&&g!==ki&&!y&&n.convert(g)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(g){if(g==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";g="mediump"}return g==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const h=l(c);h!==c&&($t("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&$t("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&$t("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),f=i.getParameter(i.MAX_VERTEX_ATTRIBS),_=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),b=i.getParameter(i.MAX_VARYING_VECTORS),w=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),E=i.getParameter(i.MAX_SAMPLES),M=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:r,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:p,maxVertexTextures:x,maxTextureSize:v,maxCubemapSize:m,maxAttributes:f,maxVertexUniforms:_,maxVaryings:b,maxFragmentUniforms:w,maxSamples:E,samples:M}}function Am(i){const t=this;let e=null,n=0,s=!1,a=!1;const o=new $n,r=new Kt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){const p=u.length!==0||d||n!==0||s;return s=d,n=u.length,p},this.beginShadows=function(){a=!0,h(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,p){const x=u.clippingPlanes,v=u.clipIntersection,m=u.clipShadows,f=i.get(u);if(!s||x===null||x.length===0||a&&!m)a?h(null):c();else{const _=a?0:n,b=_*4;let w=f.clippingState||null;l.value=w,w=h(x,d,b,p);for(let E=0;E!==b;++E)w[E]=e[E];f.clippingState=w,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,d,p,x){const v=u!==null?u.length:0;let m=null;if(v!==0){if(m=l.value,x!==!0||m===null){const f=p+v*4,_=d.matrixWorldInverse;r.getNormalMatrix(_),(m===null||m.length<f)&&(m=new Float32Array(f));for(let b=0,w=p;b!==v;++b,w+=4)o.copy(u[b]).applyMatrix4(_,r),o.normal.toArray(m,w),m[w+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,m}}const ah=256,Rm=3,Cm=20,Pu=256,ku=16,Pm=3,km=new W,Lm=new fe;class No{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Ru(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,a={}){const{size:o=256,position:r=km}=a,l=this._renderer;this._setSize(o);const c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);const u=l.autoClear,d=l.autoClearColor,p=l.autoClearDepth,x=l.autoClearStencil,v=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,v===null&&(t.background=l.getClearColor(Lm));const m=new Kl(n,s,h);return m.position.copy(r),m.update(l,t),l.autoClear=u,l.autoClearColor=d,l.autoClearDepth=p,l.autoClearStencil=x,t.background=v,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(ah,_l(t))}_fromTexture(t,e){t.mapping===Zn||t.mapping===gs?this._setSize(t.image.length===0?ah:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);const n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){const t=this._cubeSize,e=Io(t,!1,!1),n=Math.log2(t)-Rm;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){const e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Io(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=zm(),this._integrationMaterial=Dm());const e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;const a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(e/ku);for(let o=0;o<=n;o++){const r=No.lodToRoughness(o,n);if(o>n-Pm)a.roughness.value=r,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{const l=r>0?Math.log2(e)+.5*Math.log2(6/(Pu*Math.pow(r,4)))+.5:0;s.roughness.value=r,s.lodBias.value=l,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Im());const n=this._blurMaterial,s=n.uniforms,a=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=a.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(a,0,n)}}function zm(){return Ks("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Pu}u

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
	`)}function Dm(){return Ks("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:ku}},`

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
	`)}function Im(){return Ks("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Cm}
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
	`)}function Nm(i){let t=new WeakMap,e=new WeakMap,n=null;function s(d,p=!1){return d==null?null:p?o(d):a(d)}function a(d){if(d&&d.isTexture){const p=d.mapping;if(p===mo||p===go)if(t.has(d)){const x=t.get(d).texture;return r(x,d.mapping)}else{const x=d.image;if(x&&x.height>0){const v=new Yl(x.height);return v.fromEquirectangularTexture(i,d),t.set(d,v),d.addEventListener("dispose",c),r(v.texture,d.mapping)}else return null}}return d}function o(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){const p=d.mapping,x=p===mo||p===go,v=p===Zn||p===gs;if(x||v){let m=e.get(d);const f=m!==void 0?m.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==f)return n===null&&(n=new No(i)),m=x?n.fromEquirectangular(d,m):n.fromCubemap(d,m),m.texture.pmremVersion=d.pmremVersion,e.set(d,m),m.texture;if(m!==void 0)return m.texture;{const _=d.image;return x&&_&&_.height>0||v&&_&&l(_)?(n===null&&(n=new No(i)),m=x?n.fromEquirectangular(d):n.fromCubemap(d),m.texture.pmremVersion=d.pmremVersion,e.set(d,m),d.addEventListener("dispose",h),m.texture):null}}}return d}function r(d,p){return p===mo?d.mapping=Zn:p===go&&(d.mapping=gs),d}function l(d){let p=0;const x=6;for(let v=0;v<x;v++)d[v]!==void 0&&p++;return p===x}function c(d){const p=d.target;p.removeEventListener("dispose",c);const x=t.get(p);x!==void 0&&(t.delete(p),x.dispose())}function h(d){const p=d.target;p.removeEventListener("dispose",h);const x=e.get(p);x!==void 0&&(e.delete(p),x.dispose())}function u(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function Um(i){const t={};function e(n){if(t[n]!==void 0)return t[n];const s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const s=e(n);return s===null&&Dn("WebGLRenderer: "+n+" extension not supported."),s}}}function Fm(i,t,e,n){const s={},a=new WeakMap,o=new FinalizationRegistry(x=>delete s[x]);function r(x){l(x.target)}function l(x){x.index!==null&&t.remove(x.index);for(const m in x.attributes)t.remove(x.attributes[m]);x.removeEventListener("dispose",r),delete s[x.id],o.unregister(x);const v=a.get(x);v&&(t.remove(v),a.delete(x)),n.releaseStatesOfGeometry(x),x.isInstancedBufferGeometry===!0&&delete x._maxInstanceCount,e.memory.geometries--}function c(x,v){return s[v.id]!==void 0||(v.addEventListener("dispose",r),s[v.id]=new WeakRef(v),o.register(v,v.id,v),e.memory.geometries++),v}function h(x){const v=x.attributes;for(const m in v)t.update(v[m],i.ARRAY_BUFFER)}function u(x){const v=x.index,m=x.attributes.position;let f=0;if(m===void 0)return;const _=v!==null?v.count:m.count-1,b=m.count>=65535?vu:xu,w=new b(Math.ceil(_/3)*6,1),E=w.array;if(v!==null){const g=v.array;f=v.version;for(let y=0,k=0;y<_;y+=3){const C=g[y+0],z=g[y+1],D=g[y+2];E[k++]=C,E[k++]=z,E[k++]=z,E[k++]=D,E[k++]=D,E[k++]=C}}else{f=m.version;for(let g=0,y=0;g<_;g+=3){const k=g+0,C=g+1,z=g+2;E[y++]=k,E[y++]=C,E[y++]=C,E[y++]=z,E[y++]=z,E[y++]=k}}w.version=f;const M=a.get(x);M&&t.remove(M),a.set(x,w)}function d(x){const v=a.get(x);if(v){const m=x.index;m!==null&&v.version<m.version&&u(x)}else u(x);return a.get(x)}function p(){for(const x in s){const v=s[x].deref();v!==void 0&&l(v)}}return{get:c,update:h,getWireframeAttribute:d,dispose:p}}function Om(i,t,e){let n;function s(u){n=u}let a,o;function r(u){a=u.type,o=u.bytesPerElement}function l(u,d){i.drawElements(n,d,a,u*o),e.update(d,n,1)}function c(u,d,p){p!==0&&(i.drawElementsInstanced(n,d,a,u*o,p),e.update(d,n,p))}function h(u,d,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,a,u,0,p);let v=0;for(let m=0;m<p;m++)v+=d[m];e.update(v,n,1)}this.setMode=s,this.setIndex=r,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function Bm(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(a,o,r){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=r*(a/3);break;case i.LINES:e.lines+=r*(a/2);break;case i.LINE_STRIP:e.lines+=r*(a-1);break;case i.LINE_LOOP:e.lines+=r*a;break;case i.POINTS:e.points+=r*a;break;default:ge("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Hm(i,t,e){const n=new WeakMap,s=new he;function a(o,r,l){const c=o.morphTargetInfluences,h=r.morphAttributes.position||r.morphAttributes.normal||r.morphAttributes.color,u=h!==void 0?h.length:0;let d=n.get(r);if(d===void 0||d.count!==u){let k=function(){g.dispose(),n.delete(r),r.removeEventListener("dispose",k)};d!==void 0&&d.texture.dispose();const p=r.morphAttributes.position!==void 0,x=r.morphAttributes.normal!==void 0,v=r.morphAttributes.color!==void 0,m=r.morphAttributes.position||[],f=r.morphAttributes.normal||[],_=r.morphAttributes.color||[];let b=0;p===!0&&(b=1),x===!0&&(b=2),v===!0&&(b=3);let w=r.attributes.position.count*b,E=1;w>t.maxTextureSize&&(E=Math.ceil(w/t.maxTextureSize),w=t.maxTextureSize);const M=new Float32Array(w*E*4*u),g=new Wl(M,w,E,u);g.type=ki,g.needsUpdate=!0;const y=b*4;for(let C=0;C<u;C++){const z=m[C],D=f[C],R=_[C],P=w*E*4*C;for(let I=0;I<z.count;I++){const q=I*y;p===!0&&(s.fromBufferAttribute(z,I),M[P+q+0]=s.x,M[P+q+1]=s.y,M[P+q+2]=s.z,M[P+q+3]=0),x===!0&&(s.fromBufferAttribute(D,I),M[P+q+4]=s.x,M[P+q+5]=s.y,M[P+q+6]=s.z,M[P+q+7]=0),v===!0&&(s.fromBufferAttribute(R,I),M[P+q+8]=s.x,M[P+q+9]=s.y,M[P+q+10]=s.z,M[P+q+11]=R.itemSize===4?s.w:1)}}d={count:u,texture:g,size:new ne(w,E)},n.set(r,d),r.addEventListener("dispose",k)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let p=0;for(let v=0;v<c.length;v++)p+=c[v];const x=r.morphTargetsRelative?1:1-p;l.getUniforms().setValue(i,"morphTargetBaseInfluence",x),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:a}}function Gm(i,t,e,n,s){let a=new WeakMap;function o(c){const h=s.render.frame,u=c.geometry,d=t.get(c,u);if(a.get(d)!==h&&(t.update(d),a.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),a.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),a.set(c,h))),c.isSkinnedMesh){const p=c.skeleton;a.get(p)!==h&&(p.update(),a.set(p,h))}return d}function r(){a=new WeakMap}function l(c){const h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:o,dispose:r}}const Vm={[Jh]:"LINEAR_TONE_MAPPING",[Qh]:"REINHARD_TONE_MAPPING",[tu]:"CINEON_TONE_MAPPING",[eu]:"ACES_FILMIC_TONE_MAPPING",[nu]:"AGX_TONE_MAPPING",[su]:"NEUTRAL_TONE_MAPPING",[iu]:"CUSTOM_TONE_MAPPING"};function Wm(i,t,e,n,s,a){const o=new zi(t,e,{type:i,depthBuffer:s,stencilBuffer:a,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let r=null,l=null,c=null;const h=new Fi;h.setAttribute("position",new Wi([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Wi([0,2,0,0,2,0],2));const u=new zf({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new ye(h,u),p=new bo(-1,1,1,-1,0,1);let x=null,v=null,m=!1,f,_=null,b=[],w=!1,E=performance.now();this.setSize=function(M,g){o.setSize(M,g),r!==null&&r.setSize(M,g),l!==null&&l.setSize(M,g);for(let y=0;y<b.length;y++){const k=b[y];k.setSize&&k.setSize(M,g)}},this.setEffects=function(M){b=M,w=b.length>0&&b[0].isRenderPass===!0;const g=o.width,y=o.height;b.length>0&&r===null&&(r=new zi(g,y,{type:qi,depthBuffer:!1,stencilBuffer:!1}),l=new zi(g,y,{type:qi,depthBuffer:!1,stencilBuffer:!1}));const k=s===!0&&b.some(C=>C.needsDepthTexture===!0);k!==(o.depthTexture!==null)&&(k===!0&&c===null&&(c=new Ms(g,y),a===!0&&(c.format=Rn,c.type=Ws)),o.dispose(),o.depthTexture=k?c:null,o.resolveDepthBuffer=k,o.storeMultisampledDepthBuffer=k);for(let C=0;C<b.length;C++){const z=b[C];z.setSize&&z.setSize(g,y),k&&z.needsDepthTexture===!0&&z.setDepthTexture&&z.setDepthTexture(c)}},this.begin=function(M,g){if(m||M.toneMapping===xn&&b.length===0)return!1;if(_=g,g!==null){const y=g.width,k=g.height;(o.width!==y||o.height!==k)&&this.setSize(y,k)}return w===!1&&M.setRenderTarget(o),f=M.toneMapping,M.toneMapping=xn,!0},this.hasRenderPass=function(){return w},this.end=function(M){M.toneMapping=f,m=!0;const g=performance.now(),y=(g-E)/1e3;E=g;let k=o,C=r;for(let z=0;z<b.length;z++){const D=b[z];D.enabled!==!1&&(D.render(M,C,k,y),D.needsSwap!==!1&&(k=C,C=C===r?l:r))}if(x!==M.outputColorSpace||v!==M.toneMapping){x=M.outputColorSpace,v=M.toneMapping,u.defines={},ce.getTransfer(x)===Me&&(u.defines.SRGB_TRANSFER="");const z=Vm[v];z&&(u.defines[z]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=k.texture,M.setRenderTarget(_),M.render(d,p),_=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),r!==null&&r.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}const Lu=new bi,zu=new Ms(1,1),Du=new Su(1),Iu=new Wl,Nu=new cf,Uu=new yu,oh=[],rh=[],lh=new Float32Array(16),ch=new Float32Array(9),hh=new Float32Array(4);function Ys(i,t,e){const n=i[0];if(n<=0||n>0)return i;const s=t*e;let a=oh[s];if(a===void 0&&(a=new Float32Array(s),oh[s]=a),t!==0){n.toArray(a,0);for(let o=1,r=0;o!==t;++o)r+=e,i[o].toArray(a,r)}return a}function ni(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function si(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Wo(i,t){let e=rh[t];e===void 0&&(e=new Int32Array(t),rh[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function qm(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Xm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ni(e,t))return;i.uniform2fv(this.addr,t),si(e,t)}}function $m(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(ni(e,t))return;i.uniform3fv(this.addr,t),si(e,t)}}function Km(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ni(e,t))return;i.uniform4fv(this.addr,t),si(e,t)}}function Ym(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(ni(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),si(e,t)}else{if(ni(e,n))return;hh.set(n),i.uniformMatrix2fv(this.addr,!1,hh),si(e,n)}}function jm(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(ni(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),si(e,t)}else{if(ni(e,n))return;ch.set(n),i.uniformMatrix3fv(this.addr,!1,ch),si(e,n)}}function Zm(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(ni(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),si(e,t)}else{if(ni(e,n))return;lh.set(n),i.uniformMatrix4fv(this.addr,!1,lh),si(e,n)}}function Jm(i,t){const e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Qm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ni(e,t))return;i.uniform2iv(this.addr,t),si(e,t)}}function tg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ni(e,t))return;i.uniform3iv(this.addr,t),si(e,t)}}function eg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ni(e,t))return;i.uniform4iv(this.addr,t),si(e,t)}}function ig(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function ng(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ni(e,t))return;i.uniform2uiv(this.addr,t),si(e,t)}}function sg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ni(e,t))return;i.uniform3uiv(this.addr,t),si(e,t)}}function ag(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ni(e,t))return;i.uniform4uiv(this.addr,t),si(e,t)}}function qo(i){return i.version===0&&(i.compareFunction=fu,i.needsUpdate=!0),i}function og(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let a;this.type===i.SAMPLER_2D_SHADOW?a=qo(zu):a=Lu,e.setTexture2D(t||a,s)}function rg(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Nu,s)}function lg(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let a;this.type===i.SAMPLER_CUBE_SHADOW?a=qo(Du):a=Uu,e.setTextureCube(t||a,s)}function cg(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Iu,s)}function hg(i){switch(i){case 5126:return qm;case 35664:return Xm;case 35665:return $m;case 35666:return Km;case 35674:return Ym;case 35675:return jm;case 35676:return Zm;case 5124:case 35670:return Jm;case 35667:case 35671:return Qm;case 35668:case 35672:return tg;case 35669:case 35673:return eg;case 5125:return ig;case 36294:return ng;case 36295:return sg;case 36296:return ag;case 35678:case 36198:case 36298:case 36306:case 35682:return og;case 35679:case 36299:case 36307:return rg;case 35680:case 36300:case 36308:case 36293:return lg;case 36289:case 36303:case 36311:case 36292:return cg}}function ug(i,t){i.uniform1fv(this.addr,t)}function dg(i,t){const e=Ys(t,this.size,2);i.uniform2fv(this.addr,e)}function fg(i,t){const e=Ys(t,this.size,3);i.uniform3fv(this.addr,e)}function pg(i,t){const e=Ys(t,this.size,4);i.uniform4fv(this.addr,e)}function mg(i,t){const e=Ys(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function gg(i,t){const e=Ys(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function xg(i,t){const e=Ys(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function vg(i,t){i.uniform1iv(this.addr,t)}function _g(i,t){i.uniform2iv(this.addr,t)}function Mg(i,t){i.uniform3iv(this.addr,t)}function bg(i,t){i.uniform4iv(this.addr,t)}function yg(i,t){i.uniform1uiv(this.addr,t)}function Sg(i,t){i.uniform2uiv(this.addr,t)}function wg(i,t){i.uniform3uiv(this.addr,t)}function Tg(i,t){i.uniform4uiv(this.addr,t)}function Eg(i,t,e){const n=this.cache,s=t.length,a=Wo(e,s);ni(n,a)||(i.uniform1iv(this.addr,a),si(n,a));let o;this.type===i.SAMPLER_2D_SHADOW?o=qo(zu):o=Lu;for(let r=0;r!==s;++r)e.setTexture2D(t[r]||o,a[r])}function Ag(i,t,e){const n=this.cache,s=t.length,a=Wo(e,s);ni(n,a)||(i.uniform1iv(this.addr,a),si(n,a));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Nu,a[o])}function Rg(i,t,e){const n=this.cache,s=t.length,a=Wo(e,s);ni(n,a)||(i.uniform1iv(this.addr,a),si(n,a));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=qo(Du):o=Uu;for(let r=0;r!==s;++r)e.setTextureCube(t[r]||o,a[r])}function Cg(i,t,e){const n=this.cache,s=t.length,a=Wo(e,s);ni(n,a)||(i.uniform1iv(this.addr,a),si(n,a));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Iu,a[o])}function Pg(i){switch(i){case 5126:return ug;case 35664:return dg;case 35665:return fg;case 35666:return pg;case 35674:return mg;case 35675:return gg;case 35676:return xg;case 5124:case 35670:return vg;case 35667:case 35671:return _g;case 35668:case 35672:return Mg;case 35669:case 35673:return bg;case 5125:return yg;case 36294:return Sg;case 36295:return wg;case 36296:return Tg;case 35678:case 36198:case 36298:case 36306:case 35682:return Eg;case 35679:case 36299:case 36307:return Ag;case 35680:case 36300:case 36308:case 36293:return Rg;case 36289:case 36303:case 36311:case 36292:return Cg}}class kg{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=hg(e.type)}}class Lg{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Pg(e.type)}}class zg{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let a=0,o=s.length;a!==o;++a){const r=s[a];r.setValue(t,e[r.id],n)}}}const Tr=/(\w+)(\])?(\[|\.)?/g;function uh(i,t){i.seq.push(t),i.map[t.id]=t}function Dg(i,t,e){const n=i.name,s=n.length;for(Tr.lastIndex=0;;){const a=Tr.exec(n),o=Tr.lastIndex;let r=a[1];const l=a[2]==="]",c=a[3];if(l&&(r=r|0),c===void 0||c==="["&&o+2===s){uh(e,c===void 0?new kg(r,i,t):new Lg(r,i,t));break}else{let u=e.map[r];u===void 0&&(u=new zg(r),uh(e,u)),e=u}}}class yo{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){const r=t.getActiveUniform(e,o),l=t.getUniformLocation(e,r.name);Dg(r,l,this)}const s=[],a=[];for(const o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):a.push(o);s.length>0&&(this.seq=s.concat(a))}setValue(t,e,n,s){const a=this.map[e];a!==void 0&&a.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let a=0,o=e.length;a!==o;++a){const r=e[a],l=n[r.id];l.needsUpdate!==!1&&r.setValue(t,l.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,a=t.length;s!==a;++s){const o=t[s];o.id in e&&n.push(o)}return n}}function dh(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const Ig=37297;let Ng=0;function Ug(i,t){const e=i.split(`
`),n=[],s=Math.max(t-6,0),a=Math.min(t+6,e.length);for(let o=s;o<a;o++){const r=o+1;n.push(`${r===t?">":" "} ${r}: ${e[o]}`)}return n.join(`
`)}const fh=new Kt;function Fg(i){ce._getMatrix(fh,ce.workingColorSpace,i);const t=`mat3( ${fh.elements.map(e=>e.toFixed(4))} )`;switch(ce.getTransfer(i)){case ko:return[t,"LinearTransferOETF"];case Me:return[t,"sRGBTransferOETF"];default:return $t("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function ph(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),a=(i.getShaderInfoLog(t)||"").trim();if(n&&a==="")return"";const o=/ERROR: 0:(\d+)/.exec(a);if(o){const r=parseInt(o[1]);return e.toUpperCase()+`

`+a+`

`+Ug(i.getShaderSource(t),r)}else return a}function Og(i,t){const e=Fg(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const Bg={[Jh]:"Linear",[Qh]:"Reinhard",[tu]:"Cineon",[eu]:"ACESFilmic",[nu]:"AgX",[su]:"Neutral",[iu]:"Custom"};function Hg(i,t){const e=Bg[t];return e===void 0?($t("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const io=new W;function Gg(){ce.getLuminanceCoefficients(io);const i=io.x.toFixed(4),t=io.y.toFixed(4),e=io.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Vg(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(pa).join(`
`)}function Wg(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function qg(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const a=i.getActiveAttrib(t,s),o=a.name;let r=1;a.type===i.FLOAT_MAT2&&(r=2),a.type===i.FLOAT_MAT3&&(r=3),a.type===i.FLOAT_MAT4&&(r=4),e[o]={type:a.type,location:i.getAttribLocation(t,o),locationSize:r}}return e}function pa(i){return i!==""}function mh(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function gh(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const Xg=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ml(i){return i.replace(Xg,$g)}function $g(i,t){const e=ee[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Ml(e)}const Kg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function xh(i){return i.replace(Kg,Yg)}function Yg(i,t,e,n){let s="";for(let a=parseInt(t);a<parseInt(e);a++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return s}function vh(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}const jg={[po]:"SHADOWMAP_TYPE_PCF",[da]:"SHADOWMAP_TYPE_VSM"};function Zg(i){return jg[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const Jg={[gs]:"ENVMAP_MODE_REFRACTION"};function Qg(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Jg[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}const t1={[Zh]:"ENVMAP_BLENDING_MULTIPLY",[Ud]:"ENVMAP_BLENDING_MIX",[Fd]:"ENVMAP_BLENDING_ADD"};function e1(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":t1[i.combine]||"ENVMAP_BLENDING_NONE"}function i1(i,t,e,n){const s=i.getContext(),a=e.defines;let o=e.vertexShader,r=e.fragmentShader;const l=Zg(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Qg(e),u=e1(e),d=Vg(e),p=Wg(a),x=s.createProgram();let v,m,f=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(v=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(pa).join(`
`),v.length>0&&(v+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(pa).join(`
`),m.length>0&&(m+=`
`)):(v=[vh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(pa).join(`
`),m=[vh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==xn?"#define TONE_MAPPING":"",e.toneMapping!==xn?ee.tonemapping_pars_fragment:"",e.toneMapping!==xn?Hg("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ee.colorspace_pars_fragment,Og("linearToOutputTexel",e.outputColorSpace),Gg(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(pa).join(`
`)),o=Ml(o),o=mh(o,e),o=gh(o,e),r=Ml(r),r=mh(r,e),r=gh(r,e),o=xh(o),r=xh(r),e.isRawShaderMaterial!==!0&&(f=`#version 300 es
`,v=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,m=["#define varying in",e.glslVersion===sn?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===sn?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const _=f+v+o,b=f+m+r,w=dh(s,s.VERTEX_SHADER,_),E=dh(s,s.FRAGMENT_SHADER,b);s.attachShader(x,w),s.attachShader(x,E),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function M(C){if(i.debug.checkShaderErrors){const z=s.getProgramInfoLog(x)||"",D=s.getShaderInfoLog(w)||"",R=s.getShaderInfoLog(E)||"",P=z.trim(),I=D.trim(),q=R.trim();let N=!0,U=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(N=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,w,E);else{const B=ph(s,w,"vertex"),nt=ph(s,E,"fragment");ge("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+P+`
`+B+`
`+nt)}else P!==""?$t("WebGLProgram: Program Info Log:",P):(I===""||q==="")&&(U=!1);U&&(C.diagnostics={runnable:N,programLog:P,vertexShader:{log:I,prefix:v},fragmentShader:{log:q,prefix:m}})}s.deleteShader(w),s.deleteShader(E),g=new yo(s,x),y=qg(s,x)}let g;this.getUniforms=function(){return g===void 0&&M(this),g};let y;this.getAttributes=function(){return y===void 0&&M(this),y};let k=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return k===!1&&(k=s.getProgramParameter(x,Ig)),k},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Ng++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=w,this.fragmentShader=E,this}let n1=0;class s1{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){const s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new a1(t),e.set(t,n)),n}}class a1{constructor(t){this.id=n1++,this.code=t,this.usedTimes=0}}function o1(i){return i===xs||i===Co||i===Po}function r1(i,t,e,n,s,a){const o=new mu,r=new s1,l=new Set,c=[],h=new Map,u=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(g){return l.add(g),g===0?"uv":`uv${g}`}function x(g,y,k,C,z,D){const R=C.fog,P=z.geometry,I=g.isMeshStandardMaterial||g.isMeshLambertMaterial||g.isMeshPhongMaterial?C.environment:null,q=g.isMeshStandardMaterial||g.isMeshLambertMaterial&&!g.envMap||g.isMeshPhongMaterial&&!g.envMap,N=t.get(g.envMap||I,q),U=d[g.type];let B=n.precision;g.precision!==null&&(B=n.getMaxPrecision(g.precision),B!==g.precision&&$t("WebGLProgram.getParameters:",g.precision,"not supported, using",B,"instead."));const nt=P.morphAttributes.position||P.morphAttributes.normal||P.morphAttributes.color,mt=nt!==void 0?nt.length:0;let rt=0;P.morphAttributes.position!==void 0&&(rt=1),P.morphAttributes.normal!==void 0&&(rt=2),P.morphAttributes.color!==void 0&&(rt=3);let G,O,st,ct;if(U){const Rt=pn[U];G=Rt.vertexShader,O=Rt.fragmentShader}else{G=g.vertexShader,O=g.fragmentShader;const Rt=r.getVertexShaderStage(g),te=r.getFragmentShaderStage(g);r.update(g,Rt,te),st=Rt.id,ct=te.id}const Mt=i.getRenderTarget(),dt=i.state.buffers.depth.getReversed(),xt=z.isInstancedMesh===!0,Qt=z.isBatchedMesh===!0,Lt=!!g.map,Vt=!!g.matcap,bt=!!N,qt=bt&&N.isPMREMTexture===!0,Zt=!!g.aoMap,ve=!!g.lightMap,Ze=!!g.bumpMap&&g.wireframe===!1,_e=!!g.normalMap,yi=!!g.displacementMap,Le=!!g.emissiveMap,Je=!!g.metalnessMap,Re=!!g.roughnessMap,pe=g.anisotropy>0,V=g.clearcoat>0,K=g.diffuseRoughness>0,Z=g.dispersion>0,ot=g.retroreflectivity>0,$=g.iridescence>0,kt=g.sheen>0,ft=g.transmission>0,zt=pe&&!!g.anisotropyMap,A=V&&!!g.clearcoatMap,S=V&&!!g.clearcoatNormalMap,H=V&&!!g.clearcoatRoughnessMap,at=K&&!!g.diffuseRoughnessMap,Q=$&&!!g.iridescenceMap,lt=$&&!!g.iridescenceThicknessMap,ht=kt&&!!g.sheenColorMap,it=kt&&!!g.sheenRoughnessMap,tt=!!g.specularMap,vt=!!g.specularColorMap,Tt=!!g.specularIntensityMap,L=ft&&!!g.transmissionMap,et=ft&&!!g.thicknessMap,ut=!!g.gradientMap,_t=!!g.alphaMap,Et=g.alphaTest>0,At=!!g.alphaHash,Wt=!!g.extensions;let pt=xn;g.toneMapped&&(Mt===null||Mt.isXRRenderTarget===!0)&&(pt=i.toneMapping);const Jt=qt?N.isCompressedCubeTexture?N.image[0].mipmaps:N.mipmaps:null,Ot={shaderID:U,shaderType:g.type,shaderName:g.name,vertexShader:G,fragmentShader:O,defines:g.defines,customVertexShaderID:st,customFragmentShaderID:ct,isRawShaderMaterial:g.isRawShaderMaterial===!0,glslVersion:g.glslVersion,precision:B,batching:Qt,batchingColor:Qt&&z._colorsTexture!==null,instancing:xt,instancingColor:xt&&z.instanceColor!==null,instancingMorph:xt&&z.morphTexture!==null,outputColorSpace:Mt===null?i.outputColorSpace:Mt.isXRRenderTarget===!0?Mt.texture.colorSpace:ce.workingColorSpace,alphaToCoverage:!!g.alphaToCoverage,map:Lt,matcap:Vt,envMap:bt,envMapMode:bt&&N.mapping,envMapPMREM:qt,envMapMaxLod:qt?Jt.length-1:null,envMapSize:qt?Jt[0].width:null,aoMap:Zt,lightMap:ve,bumpMap:Ze,normalMap:_e,displacementMap:yi,emissiveMap:Le,normalMapObjectSpace:_e&&g.normalMapType===Gd,normalMapTangentSpace:_e&&g.normalMapType===wc,packedNormalMap:_e&&g.normalMapType===wc&&o1(g.normalMap.format),metalnessMap:Je,roughnessMap:Re,anisotropy:pe,anisotropyMap:zt,clearcoat:V,clearcoatMap:A,clearcoatNormalMap:S,clearcoatRoughnessMap:H,diffuseRoughness:K,diffuseRoughnessMap:at,dispersion:Z,retroreflection:ot,iridescence:$,iridescenceMap:Q,iridescenceThicknessMap:lt,sheen:kt,sheenColorMap:ht,sheenRoughnessMap:it,specularMap:tt,specularColorMap:vt,specularIntensityMap:Tt,transmission:ft,transmissionMap:L,thicknessMap:et,gradientMap:ut,opaque:g.transparent===!1&&g.blending===ba&&g.alphaToCoverage===!1,alphaMap:_t,alphaTest:Et,alphaHash:At,combine:g.combine,mapUv:Lt&&p(g.map.channel),aoMapUv:Zt&&p(g.aoMap.channel),lightMapUv:ve&&p(g.lightMap.channel),bumpMapUv:Ze&&p(g.bumpMap.channel),normalMapUv:_e&&p(g.normalMap.channel),displacementMapUv:yi&&p(g.displacementMap.channel),emissiveMapUv:Le&&p(g.emissiveMap.channel),metalnessMapUv:Je&&p(g.metalnessMap.channel),roughnessMapUv:Re&&p(g.roughnessMap.channel),anisotropyMapUv:zt&&p(g.anisotropyMap.channel),clearcoatMapUv:A&&p(g.clearcoatMap.channel),clearcoatNormalMapUv:S&&p(g.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:H&&p(g.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:at&&p(g.diffuseRoughnessMap.channel),iridescenceMapUv:Q&&p(g.iridescenceMap.channel),iridescenceThicknessMapUv:lt&&p(g.iridescenceThicknessMap.channel),sheenColorMapUv:ht&&p(g.sheenColorMap.channel),sheenRoughnessMapUv:it&&p(g.sheenRoughnessMap.channel),specularMapUv:tt&&p(g.specularMap.channel),specularColorMapUv:vt&&p(g.specularColorMap.channel),specularIntensityMapUv:Tt&&p(g.specularIntensityMap.channel),transmissionMapUv:L&&p(g.transmissionMap.channel),thicknessMapUv:et&&p(g.thicknessMap.channel),alphaMapUv:_t&&p(g.alphaMap.channel),vertexTangents:!!P.attributes.tangent&&(_e||pe),vertexNormals:!!P.attributes.normal,vertexColors:g.vertexColors,vertexAlphas:g.vertexColors===!0&&!!P.attributes.color&&P.attributes.color.itemSize===4,pointsUvs:z.isPoints===!0&&!!P.attributes.uv&&(Lt||_t),fog:!!R,useFog:g.fog===!0,fogExp2:!!R&&R.isFogExp2,flatShading:g.wireframe===!1&&(g.flatShading===!0||P.attributes.normal===void 0&&_e===!1&&(g.isMeshLambertMaterial||g.isMeshPhongMaterial||g.isMeshStandardMaterial||g.isMeshPhysicalMaterial)),sizeAttenuation:g.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:dt,skinning:z.isSkinnedMesh===!0,hasPositionAttribute:P.attributes.position!==void 0,morphTargets:P.morphAttributes.position!==void 0,morphNormals:P.morphAttributes.normal!==void 0,morphColors:P.morphAttributes.color!==void 0,morphTargetsCount:mt,morphTextureStride:rt,numSunLights:y.sun.length,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numSunLightShadows:y.sunShadowMap.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbeGrids:D.filter(Rt=>Rt.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:g.dithering,shadowMapEnabled:i.shadowMap.enabled&&k.length>0,shadowMapType:i.shadowMap.type,toneMapping:pt,decodeVideoTexture:Lt&&g.map.isVideoTexture===!0&&ce.getTransfer(g.map.colorSpace)===Me,decodeVideoTextureEmissive:Le&&g.emissiveMap.isVideoTexture===!0&&ce.getTransfer(g.emissiveMap.colorSpace)===Me,premultipliedAlpha:g.premultipliedAlpha,doubleSided:g.side===Pi,flipSided:g.side===Di,useDepthPacking:g.depthPacking>=0,depthPacking:g.depthPacking||0,index0AttributeName:g.index0AttributeName,extensionClipCullDistance:Wt&&g.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Wt&&g.extensions.multiDraw===!0||Qt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:g.customProgramCacheKey()};return Ot.vertexUv1s=l.has(1),Ot.vertexUv2s=l.has(2),Ot.vertexUv3s=l.has(3),l.clear(),Ot}function v(g){const y=[];if(g.shaderID?y.push(g.shaderID):(y.push(g.customVertexShaderID),y.push(g.customFragmentShaderID)),g.defines!==void 0)for(const k in g.defines)y.push(k),y.push(g.defines[k]);return g.isRawShaderMaterial===!1&&(m(y,g),f(y,g)),y.push(g.customProgramCacheKey),y.join()}function m(g,y){g.push(y.precision),g.push(y.outputColorSpace),g.push(y.envMapMode),g.push(y.envMapPMREM),g.push(y.envMapMaxLod),g.push(y.envMapSize),g.push(y.mapUv),g.push(y.alphaMapUv),g.push(y.lightMapUv),g.push(y.aoMapUv),g.push(y.bumpMapUv),g.push(y.normalMapUv),g.push(y.displacementMapUv),g.push(y.emissiveMapUv),g.push(y.metalnessMapUv),g.push(y.roughnessMapUv),g.push(y.anisotropyMapUv),g.push(y.clearcoatMapUv),g.push(y.clearcoatNormalMapUv),g.push(y.clearcoatRoughnessMapUv),g.push(y.diffuseRoughnessMapUv),g.push(y.iridescenceMapUv),g.push(y.iridescenceThicknessMapUv),g.push(y.sheenColorMapUv),g.push(y.sheenRoughnessMapUv),g.push(y.specularMapUv),g.push(y.specularColorMapUv),g.push(y.specularIntensityMapUv),g.push(y.transmissionMapUv),g.push(y.thicknessMapUv),g.push(y.combine),g.push(y.fogExp2),g.push(y.sizeAttenuation),g.push(y.morphTargetsCount),g.push(y.numSunLights),g.push(y.numDirLights),g.push(y.numPointLights),g.push(y.numSpotLights),g.push(y.numSpotLightMaps),g.push(y.numHemiLights),g.push(y.numRectAreaLights),g.push(y.numSunLightShadows),g.push(y.numDirLightShadows),g.push(y.numPointLightShadows),g.push(y.numSpotLightShadows),g.push(y.numSpotLightShadowsWithMaps),g.push(y.numLightProbeGrids),g.push(y.shadowMapType),g.push(y.toneMapping),g.push(y.numClippingPlanes),g.push(y.numClipIntersection),g.push(y.depthPacking)}function f(g,y){o.disableAll(),y.instancing&&o.enable(0),y.instancingColor&&o.enable(1),y.instancingMorph&&o.enable(2),y.matcap&&o.enable(3),y.envMap&&o.enable(4),y.normalMapObjectSpace&&o.enable(5),y.normalMapTangentSpace&&o.enable(6),y.clearcoat&&o.enable(7),y.iridescence&&o.enable(8),y.alphaTest&&o.enable(9),y.vertexColors&&o.enable(10),y.vertexAlphas&&o.enable(11),y.vertexUv1s&&o.enable(12),y.vertexUv2s&&o.enable(13),y.vertexUv3s&&o.enable(14),y.vertexTangents&&o.enable(15),y.anisotropy&&o.enable(16),y.alphaHash&&o.enable(17),y.batching&&o.enable(18),y.dispersion&&o.enable(19),y.retroreflection&&o.enable(24),y.diffuseRoughness&&o.enable(25),y.batchingColor&&o.enable(20),y.gradientMap&&o.enable(21),y.packedNormalMap&&o.enable(22),y.vertexNormals&&o.enable(23),g.push(o.mask),o.disableAll(),y.fog&&o.enable(0),y.useFog&&o.enable(1),y.flatShading&&o.enable(2),y.logarithmicDepthBuffer&&o.enable(3),y.reversedDepthBuffer&&o.enable(4),y.skinning&&o.enable(5),y.morphTargets&&o.enable(6),y.morphNormals&&o.enable(7),y.morphColors&&o.enable(8),y.premultipliedAlpha&&o.enable(9),y.shadowMapEnabled&&o.enable(10),y.doubleSided&&o.enable(11),y.flipSided&&o.enable(12),y.useDepthPacking&&o.enable(13),y.dithering&&o.enable(14),y.transmission&&o.enable(15),y.sheen&&o.enable(16),y.opaque&&o.enable(17),y.pointsUvs&&o.enable(18),y.decodeVideoTexture&&o.enable(19),y.decodeVideoTextureEmissive&&o.enable(20),y.alphaToCoverage&&o.enable(21),y.numLightProbeGrids>0&&o.enable(22),y.hasPositionAttribute&&o.enable(23),g.push(o.mask)}function _(g){const y=d[g.type];let k;if(y){const C=pn[y];k=Pf.clone(C.uniforms)}else k=g.uniforms;return k}function b(g,y){let k=h.get(y);return k!==void 0?++k.usedTimes:(k=new i1(i,y,g,s),c.push(k),h.set(y,k)),k}function w(g){if(--g.usedTimes===0){const y=c.indexOf(g);c[y]=c[c.length-1],c.pop(),h.delete(g.cacheKey),g.destroy()}}function E(g){r.remove(g)}function M(){r.dispose()}return{getParameters:x,getProgramCacheKey:v,getUniforms:_,acquireProgram:b,releaseProgram:w,releaseShaderCache:E,programs:c,dispose:M}}function l1(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let r=i.get(o);return r===void 0&&(r={},i.set(o,r)),r}function n(o){i.delete(o)}function s(o,r,l){i.get(o)[r]=l}function a(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:a}}function c1(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function _h(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Mh(){const i=[];let t=0;const e=[],n=[],s=[];function a(){t=0,e.length=0,n.length=0,s.length=0}function o(d){let p=0;return d.isInstancedMesh&&(p+=2),d.isSkinnedMesh&&(p+=1),p}function r(d,p,x,v,m,f){let _=i[t];return _===void 0?(_={id:d.id,object:d,geometry:p,material:x,materialVariant:o(d),groupOrder:v,renderOrder:d.renderOrder,z:m,group:f},i[t]=_):(_.id=d.id,_.object=d,_.geometry=p,_.material=x,_.materialVariant=o(d),_.groupOrder=v,_.renderOrder=d.renderOrder,_.z=m,_.group=f),t++,_}function l(d,p,x,v,m,f,_){_.reversedDepth===!0&&(m=-m);const b=r(d,p,x,v,m,f);x.transmission>0?n.push(b):x.transparent===!0?s.push(b):e.push(b)}function c(d,p,x,v,m,f){const _=r(d,p,x,v,m,f);x.transmission>0?n.unshift(_):x.transparent===!0?s.unshift(_):e.unshift(_)}function h(d,p){e.length>1&&e.sort(d||c1),n.length>1&&n.sort(p||_h),s.length>1&&s.sort(p||_h)}function u(){for(let d=t,p=i.length;d<p;d++){const x=i[d];if(x.id===null)break;x.id=null,x.object=null,x.geometry=null,x.material=null,x.group=null}}return{opaque:e,transmissive:n,transparent:s,init:a,push:l,unshift:c,finish:u,sort:h}}function h1(){let i=new WeakMap;function t(n,s){const a=i.get(n);let o;return a===void 0?(o=new Mh,i.set(n,[o])):s>=a.length?(o=new Mh,a.push(o)):o=a[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function u1(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new W,color:new fe};break;case"SpotLight":e={position:new W,direction:new W,color:new fe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new W,color:new fe,distance:0,decay:0};break;case"HemisphereLight":e={direction:new W,skyColor:new fe,groundColor:new fe};break;case"RectAreaLight":e={color:new fe,position:new W,halfWidth:new W,halfHeight:new W};break}return i[t.id]=e,e}}}function d1(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ne};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ne};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ne,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let f1=0;function p1(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function m1(i){const t=new u1,e=d1(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new W,a=new Yt,o=new Yt;function r(c){let h=0,u=0,d=0,p=0,x=0,v=0,m=0,f=0,_=0,b=0,w=0,E=0,M=0,g=0,y=0,k=0;c.sort(p1);for(let z=0,D=c.length;z<D;z++){const R=c[z],P=R.color,I=R.intensity,q=R.distance;let N=null;if(R.shadow&&R.shadow.map&&(R.shadow.map.texture.format===xs?N=R.shadow.map.texture:N=R.shadow.map.depthTexture||R.shadow.map.texture),R.isAmbientLight)h+=P.r*I,u+=P.g*I,d+=P.b*I;else if(R.isSunLight){const U=t.get(R);if(U.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){const B=R.shadow,nt=e.get(R);nt.shadowIntensity=B.intensity,nt.shadowBias=B.bias,nt.shadowNormalBias=B.normalBias,nt.shadowRadius=B.radius,nt.shadowMapSize.copy(B.mapSize).multiply(B.getFrameExtents()),n.sunShadow[x]=nt,n.sunShadowMap[x]=N;const mt=B.getViewportCount();for(let rt=0;rt<mt;rt++)n.sunShadowMatrix[v+rt]=B.getMatrix(rt),n.sunShadowCascade[v+rt]=B._cascadeData[rt];v+=mt,x++}n.sun[p]=U,p++}else if(R.isDirectionalLight){const U=t.get(R);if(U.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){const B=R.shadow,nt=e.get(R);nt.shadowIntensity=B.intensity,nt.shadowBias=B.bias,nt.shadowNormalBias=B.normalBias,nt.shadowRadius=B.radius,nt.shadowMapSize=B.mapSize,n.directionalShadow[m]=nt,n.directionalShadowMap[m]=N,n.directionalShadowMatrix[m]=R.shadow.matrix,E++}n.directional[m]=U,m++}else if(R.isSpotLight){const U=t.get(R);U.position.setFromMatrixPosition(R.matrixWorld),U.color.copy(P).multiplyScalar(I),U.distance=q,U.coneCos=Math.cos(R.angle),U.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),U.decay=R.decay,n.spot[_]=U;const B=R.shadow;if(R.map&&(n.spotLightMap[y]=R.map,y++,B.updateMatrices(R),R.castShadow&&k++),n.spotLightMatrix[_]=B.matrix,R.castShadow){const nt=e.get(R);nt.shadowIntensity=B.intensity,nt.shadowBias=B.bias,nt.shadowNormalBias=B.normalBias,nt.shadowRadius=B.radius,nt.shadowMapSize=B.mapSize,n.spotShadow[_]=nt,n.spotShadowMap[_]=N,g++}_++}else if(R.isRectAreaLight){const U=t.get(R);U.color.copy(P).multiplyScalar(I),U.halfWidth.set(R.width*.5,0,0),U.halfHeight.set(0,R.height*.5,0),n.rectArea[b]=U,b++}else if(R.isPointLight){const U=t.get(R);if(U.color.copy(R.color).multiplyScalar(R.intensity),U.distance=R.distance,U.decay=R.decay,R.castShadow){const B=R.shadow,nt=e.get(R);nt.shadowIntensity=B.intensity,nt.shadowBias=B.bias,nt.shadowNormalBias=B.normalBias,nt.shadowRadius=B.radius,nt.shadowMapSize=B.mapSize,nt.shadowCameraNear=B.camera.near,nt.shadowCameraFar=B.camera.far,n.pointShadow[f]=nt,n.pointShadowMap[f]=N,n.pointShadowMatrix[f]=R.shadow.matrix,M++}n.point[f]=U,f++}else if(R.isHemisphereLight){const U=t.get(R);U.skyColor.copy(R.color).multiplyScalar(I),U.groundColor.copy(R.groundColor).multiplyScalar(I),n.hemi[w]=U,w++}}b>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ct.LTC_FLOAT_1,n.rectAreaLTC2=Ct.LTC_FLOAT_2):(n.rectAreaLTC1=Ct.LTC_HALF_1,n.rectAreaLTC2=Ct.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;const C=n.hash;(C.sunLength!==p||C.directionalLength!==m||C.pointLength!==f||C.spotLength!==_||C.rectAreaLength!==b||C.hemiLength!==w||C.numSunShadows!==x||C.numDirectionalShadows!==E||C.numPointShadows!==M||C.numSpotShadows!==g||C.numSpotMaps!==y)&&(n.sun.length=p,n.directional.length=m,n.spot.length=_,n.rectArea.length=b,n.point.length=f,n.hemi.length=w,n.sunShadow.length=x,n.sunShadowMap.length=x,n.sunShadowMatrix.length=v,n.sunShadowCascade.length=v,n.directionalShadow.length=E,n.directionalShadowMap.length=E,n.directionalShadowMatrix.length=E,n.pointShadow.length=M,n.pointShadowMap.length=M,n.pointShadowMatrix.length=M,n.spotShadow.length=g,n.spotShadowMap.length=g,n.spotLightMatrix.length=g+y-k,n.spotLightMap.length=y,n.numSpotLightShadowsWithMaps=k,C.sunLength=p,C.directionalLength=m,C.pointLength=f,C.spotLength=_,C.rectAreaLength=b,C.hemiLength=w,C.numSunShadows=x,C.numDirectionalShadows=E,C.numPointShadows=M,C.numSpotShadows=g,C.numSpotMaps=y,n.version=f1++)}function l(c,h){let u=0,d=0,p=0,x=0,v=0,m=0;const f=h.matrixWorldInverse;for(let _=0,b=c.length;_<b;_++){const w=c[_];if(w.isSunLight){const E=n.sun[u];E.direction.setFromMatrixPosition(w.matrixWorld),E.direction.transformDirection(f),u++}else if(w.isDirectionalLight){const E=n.directional[d];E.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(f),d++}else if(w.isSpotLight){const E=n.spot[x];E.position.setFromMatrixPosition(w.matrixWorld),E.position.applyMatrix4(f),E.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(f),x++}else if(w.isRectAreaLight){const E=n.rectArea[v];E.position.setFromMatrixPosition(w.matrixWorld),E.position.applyMatrix4(f),o.identity(),a.copy(w.matrixWorld),a.premultiply(f),o.extractRotation(a),E.halfWidth.set(w.width*.5,0,0),E.halfHeight.set(0,w.height*.5,0),E.halfWidth.applyMatrix4(o),E.halfHeight.applyMatrix4(o),v++}else if(w.isPointLight){const E=n.point[p];E.position.setFromMatrixPosition(w.matrixWorld),E.position.applyMatrix4(f),p++}else if(w.isHemisphereLight){const E=n.hemi[m];E.direction.setFromMatrixPosition(w.matrixWorld),E.direction.transformDirection(f),m++}}}return{setup:r,setupView:l,state:n}}function bh(i){const t=new m1(i),e=[],n=[],s=[];function a(u){h.camera=u,e.length=0,n.length=0,s.length=0}function o(u){u.isLightProbeGrid?s.push(u):e.push(u)}function r(u){n.push(u)}function l(){t.setup(e),s.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function c(u){t.setupView(e,u)}const h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:r}}function g1(i){let t=new WeakMap;function e(s,a=0){const o=t.get(s);let r;return o===void 0?(r=new bh(i),t.set(s,[r])):a>=o.length?(r=new bh(i),o.push(r)):r=o[a],r}function n(){t=new WeakMap}return{get:e,dispose:n}}const x1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,v1=`uniform sampler2D shadow_pass;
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
}`,_1=[new W(1,0,0),new W(-1,0,0),new W(0,1,0),new W(0,-1,0),new W(0,0,1),new W(0,0,-1)],M1=[new W(0,-1,0),new W(0,-1,0),new W(0,0,1),new W(0,0,-1),new W(0,-1,0),new W(0,-1,0)],yh=new Yt,aa=new W,Er=new W;function b1(i,t,e){let n=new Do;const s=new ne,a=new ne,o=new he,r=new Df,l=new If,c={},h=e.maxTextureSize,u={[ms]:Di,[Di]:ms,[Pi]:Pi},d=new Mi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ne},radius:{value:4}},vertexShader:x1,fragmentShader:v1}),p=d.clone();p.defines.HORIZONTAL_PASS=1;const x=new Fi;x.setAttribute("position",new Ie(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new ye(x,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=po;let f=this.type;this.render=function(M,g,y){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||M.length===0)return;this.type===bd&&($t("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=po);const k=i.getRenderTarget(),C=i.getActiveCubeFace(),z=i.getActiveMipmapLevel(),D=i.state;D.setBlending(fs),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);const R=f!==this.type;R&&g.traverse(function(P){P.material&&(Array.isArray(P.material)?P.material.forEach(I=>I.needsUpdate=!0):P.material.needsUpdate=!0)});for(let P=0,I=M.length;P<I;P++){const q=M[P],N=q.shadow;if(N===void 0){$t("WebGLShadowMap:",q,"has no shadow.");continue}if(N.autoUpdate===!1&&N.needsUpdate===!1)continue;s.copy(N.mapSize);const U=N.getFrameExtents();s.multiply(U),a.copy(N.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(a.x=Math.floor(h/U.x),s.x=a.x*U.x,N.mapSize.x=a.x),s.y>h&&(a.y=Math.floor(h/U.y),s.y=a.y*U.y,N.mapSize.y=a.y));const B=i.state.buffers.depth.getReversed();if(N.camera._reversedDepth=B,N.map===null||R===!0){if(N.map!==null&&(N.map.depthTexture!==null&&(N.map.depthTexture.dispose(),N.map.depthTexture=null),N.map.dispose()),this.type===da){if(q.isPointLight){$t("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}N.map=new zi(s.x,s.y,{format:xs,type:qi,minFilter:je,magFilter:je,generateMipmaps:!1}),N.map.texture.name=q.name+".shadowMap",N.map.depthTexture=new Ms(s.x,s.y,ki),N.map.depthTexture.name=q.name+".shadowMapDepth",N.map.depthTexture.format=Nn,N.map.depthTexture.compareFunction=null,N.map.depthTexture.minFilter=ke,N.map.depthTexture.magFilter=ke}else q.isPointLight?(N.map=new Yl(s.x),N.map.depthTexture=new Su(s.x,on)):(N.map=new zi(s.x,s.y),N.map.depthTexture=new Ms(s.x,s.y,on)),N.map.depthTexture.name=q.name+".shadowMap",N.map.depthTexture.format=Nn,this.type===po?(N.map.depthTexture.compareFunction=B?du:Hl,N.map.depthTexture.minFilter=je,N.map.depthTexture.magFilter=je):(N.map.depthTexture.compareFunction=null,N.map.depthTexture.minFilter=ke,N.map.depthTexture.magFilter=ke);N.camera.updateProjectionMatrix()}N.map.isWebGLCubeRenderTarget!==!0&&(N.map.width!==s.x||N.map.height!==s.y)&&N.map.setSize(s.x,s.y);const nt=N.map.isWebGLCubeRenderTarget?6:N.getViewportCount();q.isPointLight!==!0&&N.updateMatrices(q,y);const mt=(N.camera.layers.mask&4294967294)!==0?N.camera.layers:y.layers;for(let rt=0;rt<nt;rt++){const G=N.getCamera(rt);if(q.isPointLight){const O=N.camera,st=N.matrix,ct=q.distance||O.far;ct!==O.far&&(O.far=ct,O.updateProjectionMatrix()),aa.setFromMatrixPosition(q.matrixWorld),O.position.copy(aa),Er.copy(O.position),Er.add(_1[rt]),O.up.copy(M1[rt]),O.lookAt(Er),O.updateMatrixWorld(),st.makeTranslation(-aa.x,-aa.y,-aa.z),yh.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),N._frustum.setFromProjectionMatrix(yh,O.coordinateSystem,O.reversedDepth)}if(N.map.isWebGLCubeRenderTarget)i.setRenderTarget(N.map,rt),i.clear();else{rt===0&&(i.setRenderTarget(N.map),i.clear());const O=N.getViewport(rt);o.set(a.x*O.x,a.y*O.y,a.x*O.z,a.y*O.w),D.viewport(o)}n=N.getFrustum(rt),w(g,y,G,q,mt,this.type)}N.isPointLightShadow!==!0&&this.type===da&&_(N,y),N.needsUpdate=!1}f=this.type,m.needsUpdate=!1,i.setRenderTarget(k,C,z)};function _(M,g){const y=t.update(v);d.defines.VSM_SAMPLES!==M.blurSamples&&(d.defines.VSM_SAMPLES=M.blurSamples,p.defines.VSM_SAMPLES=M.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),M.mapPass===null?M.mapPass=new zi(s.x,s.y,{format:xs,type:qi}):(M.mapPass.width!==M.map.width||M.mapPass.height!==M.map.height)&&M.mapPass.setSize(M.map.width,M.map.height),d.uniforms.shadow_pass.value=M.map.depthTexture,d.uniforms.resolution.value.set(M.map.width,M.map.height),d.uniforms.radius.value=M.radius,i.setRenderTarget(M.mapPass),i.clear(),i.renderBufferDirect(g,null,y,d,v,null),p.uniforms.shadow_pass.value=M.mapPass.texture,p.uniforms.resolution.value.set(M.map.width,M.map.height),p.uniforms.radius.value=M.radius,i.setRenderTarget(M.map),i.clear(),i.renderBufferDirect(g,null,y,p,v,null)}function b(M,g,y,k){let C=null;const z=y.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(z!==void 0)C=z;else if(C=y.isPointLight===!0?l:r,i.localClippingEnabled&&g.clipShadows===!0&&Array.isArray(g.clippingPlanes)&&g.clippingPlanes.length!==0||g.displacementMap&&g.displacementScale!==0||g.alphaMap&&g.alphaTest>0||g.map&&g.alphaTest>0||g.alphaToCoverage===!0){const D=C.uuid,R=g.uuid;let P=c[D];P===void 0&&(P={},c[D]=P);let I=P[R];I===void 0&&(I=C.clone(),P[R]=I,g.addEventListener("dispose",E)),C=I}if(C.visible=g.visible,C.wireframe=g.wireframe,k===da?C.side=g.shadowSide!==null?g.shadowSide:g.side:C.side=g.shadowSide!==null?g.shadowSide:u[g.side],C.alphaMap=g.alphaMap,C.alphaTest=g.alphaToCoverage===!0?.5:g.alphaTest,C.map=g.map,C.clipShadows=g.clipShadows,C.clippingPlanes=g.clippingPlanes,C.clipIntersection=g.clipIntersection,C.displacementMap=g.displacementMap,C.displacementScale=g.displacementScale,C.displacementBias=g.displacementBias,C.wireframeLinewidth=g.wireframeLinewidth,C.linewidth=g.linewidth,y.isPointLight===!0&&C.isMeshDistanceMaterial===!0){const D=i.properties.get(C);D.light=y}return C}function w(M,g,y,k,C,z){if(M.visible===!1)return;if(M.layers.test(C)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&z===da)&&(!M.frustumCulled||M.intersectsFrustum(n))){M.modelViewMatrix.multiplyMatrices(y.matrixWorldInverse,M.matrixWorld);const P=t.update(M),I=M.material;if(Array.isArray(I)){const q=P.groups;for(let N=0,U=q.length;N<U;N++){const B=q[N],nt=I[B.materialIndex];if(nt&&nt.visible){const mt=b(M,nt,k,z);M.onBeforeShadow(i,M,g,y,P,mt,B),i.renderBufferDirect(y,null,P,mt,M,B),M.onAfterShadow(i,M,g,y,P,mt,B)}}}else if(I.visible){const q=b(M,I,k,z);M.onBeforeShadow(i,M,g,y,P,q,null),i.renderBufferDirect(y,null,P,q,M,null),M.onAfterShadow(i,M,g,y,P,q,null)}}const R=M.children;for(let P=0,I=R.length;P<I;P++)w(R[P],g,y,k,C,z)}function E(M){M.target.removeEventListener("dispose",E);for(const y in c){const k=c[y],C=M.target.uuid;C in k&&(k[C].dispose(),delete k[C])}}}function y1(i,t){function e(){let L=!1;const et=new he;let ut=null;const _t=new he(0,0,0,0);return{setMask:function(Et){ut!==Et&&!L&&(i.colorMask(Et,Et,Et,Et),ut=Et)},setLocked:function(Et){L=Et},setClear:function(Et,At,Wt,pt,Jt){Jt===!0&&(Et*=pt,At*=pt,Wt*=pt),et.set(Et,At,Wt,pt),_t.equals(et)===!1&&(i.clearColor(Et,At,Wt,pt),_t.copy(et))},reset:function(){L=!1,ut=null,_t.set(-1,0,0,0)}}}function n(){let L=!1,et=!1,ut=null,_t=null,Et=null;return{setReversed:function(At){if(et!==At){const Wt=t.get("EXT_clip_control");At?Wt.clipControlEXT(Wt.LOWER_LEFT_EXT,Wt.ZERO_TO_ONE_EXT):Wt.clipControlEXT(Wt.LOWER_LEFT_EXT,Wt.NEGATIVE_ONE_TO_ONE_EXT),et=At;const pt=Et;Et=null,this.setClear(pt)}},getReversed:function(){return et},setTest:function(At){At?dt(i.DEPTH_TEST):xt(i.DEPTH_TEST)},setMask:function(At){ut!==At&&!L&&(i.depthMask(At),ut=At)},setFunc:function(At){if(et&&(At=Qd[At]),_t!==At){switch(At){case Dr:i.depthFunc(i.NEVER);break;case Ir:i.depthFunc(i.ALWAYS);break;case Nr:i.depthFunc(i.LESS);break;case wa:i.depthFunc(i.LEQUAL);break;case Ur:i.depthFunc(i.EQUAL);break;case Fr:i.depthFunc(i.GEQUAL);break;case Or:i.depthFunc(i.GREATER);break;case Br:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}_t=At}},setLocked:function(At){L=At},setClear:function(At){Et!==At&&(Et=At,et&&(At=1-At),i.clearDepth(At))},reset:function(){L=!1,ut=null,_t=null,Et=null,et=!1}}}function s(){let L=!1,et=null,ut=null,_t=null,Et=null,At=null,Wt=null,pt=null,Jt=null;return{setTest:function(Ot){L||(Ot?dt(i.STENCIL_TEST):xt(i.STENCIL_TEST))},setMask:function(Ot){et!==Ot&&!L&&(i.stencilMask(Ot),et=Ot)},setFunc:function(Ot,Rt,te){(ut!==Ot||_t!==Rt||Et!==te)&&(i.stencilFunc(Ot,Rt,te),ut=Ot,_t=Rt,Et=te)},setOp:function(Ot,Rt,te){(At!==Ot||Wt!==Rt||pt!==te)&&(i.stencilOp(Ot,Rt,te),At=Ot,Wt=Rt,pt=te)},setLocked:function(Ot){L=Ot},setClear:function(Ot){Jt!==Ot&&(i.clearStencil(Ot),Jt=Ot)},reset:function(){L=!1,et=null,ut=null,_t=null,Et=null,At=null,Wt=null,pt=null,Jt=null}}}const a=new e,o=new n,r=new s;let l={};const c=new WeakMap;let h={},u={},d={},p=new WeakMap,x=[],v=null,m=!1,f=null,_=null,b=null,w=null,E=null,M=null,g=null,y=new fe(0,0,0),k=0,C=!1,z=null,D=null,R=null,P=null,I=null;const q=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let N=!1,U=0;const B=i.getParameter(i.VERSION);B.indexOf("WebGL")!==-1?(U=parseFloat(/^WebGL (\d)/.exec(B)[1]),N=U>=1):B.indexOf("OpenGL ES")!==-1&&(U=parseFloat(/^OpenGL ES (\d)/.exec(B)[1]),N=U>=2);let nt=null,mt={};const rt=i.getParameter(i.SCISSOR_BOX),G=i.getParameter(i.VIEWPORT),O=new he().fromArray(rt),st=new he().fromArray(G);function ct(L,et,ut,_t){const Et=new Uint8Array(4),At=i.createTexture();i.bindTexture(L,At),i.texParameteri(L,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(L,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Wt=0;Wt<ut;Wt++)L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY?i.texImage3D(et,0,i.RGBA,1,1,_t,0,i.RGBA,i.UNSIGNED_BYTE,Et):i.texImage2D(et+Wt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Et);return At}const Mt={};Mt[i.TEXTURE_2D]=ct(i.TEXTURE_2D,i.TEXTURE_2D,1),Mt[i.TEXTURE_CUBE_MAP]=ct(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Mt[i.TEXTURE_2D_ARRAY]=ct(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Mt[i.TEXTURE_3D]=ct(i.TEXTURE_3D,i.TEXTURE_3D,1,1),a.setClear(0,0,0,1),o.setClear(1),r.setClear(0),dt(i.DEPTH_TEST),o.setFunc(wa),_e(!1),yi(vc),dt(i.CULL_FACE),ve(fs);function dt(L){h[L]!==!0&&(i.enable(L),h[L]=!0)}function xt(L){h[L]!==!1&&(i.disable(L),h[L]=!1)}function Qt(L,et){return L===i.FRAMEBUFFER?d[i.DRAW_FRAMEBUFFER]===et&&d[i.READ_FRAMEBUFFER]===et?!1:(i.bindFramebuffer(i.FRAMEBUFFER,et),d[i.DRAW_FRAMEBUFFER]=et,d[i.READ_FRAMEBUFFER]=et,!0):d[L]===et?!1:(i.bindFramebuffer(L,et),d[L]=et,!0)}function Lt(L){return L===i.FRAMEBUFFER&&(L=i.DRAW_FRAMEBUFFER),d[L]||null}function Vt(L,et){let ut=x,_t=!1;if(L){ut=p.get(et),ut===void 0&&(ut=[],p.set(et,ut));const Et=L.textures;if(ut.length!==Et.length||ut[0]!==i.COLOR_ATTACHMENT0){for(let At=0,Wt=Et.length;At<Wt;At++)ut[At]=i.COLOR_ATTACHMENT0+At;ut.length=Et.length,_t=!0}}else ut[0]!==i.BACK&&(ut[0]=i.BACK,_t=!0);_t&&i.drawBuffers(ut)}function bt(L){return v!==L?(i.useProgram(L),v=L,!0):!1}const qt={[Os]:i.FUNC_ADD,[yd]:i.FUNC_SUBTRACT,[Sd]:i.FUNC_REVERSE_SUBTRACT};qt[wd]=i.MIN,qt[Td]=i.MAX;const Zt={[Yh]:i.ZERO,[jh]:i.ONE,[Ed]:i.SRC_COLOR,[zl]:i.SRC_ALPHA,[Ld]:i.SRC_ALPHA_SATURATE,[Pd]:i.DST_COLOR,[Rd]:i.DST_ALPHA,[Ad]:i.ONE_MINUS_SRC_COLOR,[Dl]:i.ONE_MINUS_SRC_ALPHA,[kd]:i.ONE_MINUS_DST_COLOR,[Cd]:i.ONE_MINUS_DST_ALPHA,[zd]:i.CONSTANT_COLOR,[Dd]:i.ONE_MINUS_CONSTANT_COLOR,[Id]:i.CONSTANT_ALPHA,[Nd]:i.ONE_MINUS_CONSTANT_ALPHA};function ve(L,et,ut,_t,Et,At,Wt,pt,Jt,Ot){if(L===fs){m===!0&&(xt(i.BLEND),m=!1);return}if(m===!1&&(dt(i.BLEND),m=!0),L!==Kh){if(L!==f||Ot!==C){if((_!==Os||E!==Os)&&(i.blendEquation(i.FUNC_ADD),_=Os,E=Os),Ot)switch(L){case ba:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case _c:i.blendFunc(i.ONE,i.ONE);break;case Mc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case bc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:ge("WebGLState: Invalid blending: ",L);break}else switch(L){case ba:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case _c:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Mc:ge("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case bc:ge("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ge("WebGLState: Invalid blending: ",L);break}b=null,w=null,M=null,g=null,y.set(0,0,0),k=0,f=L,C=Ot}return}Et=Et||et,At=At||ut,Wt=Wt||_t,(et!==_||Et!==E)&&(i.blendEquationSeparate(qt[et],qt[Et]),_=et,E=Et),(ut!==b||_t!==w||At!==M||Wt!==g)&&(i.blendFuncSeparate(Zt[ut],Zt[_t],Zt[At],Zt[Wt]),b=ut,w=_t,M=At,g=Wt),(pt.equals(y)===!1||Jt!==k)&&(i.blendColor(pt.r,pt.g,pt.b,Jt),y.copy(pt),k=Jt),f=L,C=!1}function Ze(L,et){L.side===Pi?xt(i.CULL_FACE):dt(i.CULL_FACE);let ut=L.side===Di;et&&(ut=!ut),_e(ut),L.blending===ba&&L.transparent===!1?ve(fs):ve(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),o.setFunc(L.depthFunc),o.setTest(L.depthTest),o.setMask(L.depthWrite),a.setMask(L.colorWrite);const _t=L.stencilWrite;r.setTest(_t),_t&&(r.setMask(L.stencilWriteMask),r.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),r.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),Je(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?dt(i.SAMPLE_ALPHA_TO_COVERAGE):xt(i.SAMPLE_ALPHA_TO_COVERAGE)}function _e(L){z!==L&&(L?i.frontFace(i.CW):i.frontFace(i.CCW),z=L)}function yi(L){L!==_d?(dt(i.CULL_FACE),L!==D&&(L===vc?i.cullFace(i.BACK):L===Md?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):xt(i.CULL_FACE),D=L}function Le(L){L!==R&&(N&&i.lineWidth(L),R=L)}function Je(L,et,ut){L?(dt(i.POLYGON_OFFSET_FILL),(P!==et||I!==ut)&&(P=et,I=ut,o.getReversed()&&(et=-et,ut=-ut),i.polygonOffset(et,ut))):xt(i.POLYGON_OFFSET_FILL)}function Re(L){L?dt(i.SCISSOR_TEST):xt(i.SCISSOR_TEST)}function pe(L){L===void 0&&(L=i.TEXTURE0+q-1),nt!==L&&(i.activeTexture(L),nt=L)}function V(L,et,ut){ut===void 0&&(nt===null?ut=i.TEXTURE0+q-1:ut=nt);let _t=mt[ut];_t===void 0&&(_t={type:void 0,texture:void 0},mt[ut]=_t),(_t.type!==L||_t.texture!==et)&&(nt!==ut&&(i.activeTexture(ut),nt=ut),i.bindTexture(L,et||Mt[L]),_t.type=L,_t.texture=et)}function K(){const L=mt[nt];L!==void 0&&L.type!==void 0&&(i.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function Z(){try{i.compressedTexImage2D(...arguments)}catch(L){ge("WebGLState:",L)}}function ot(){try{i.compressedTexImage3D(...arguments)}catch(L){ge("WebGLState:",L)}}function $(){try{i.texSubImage2D(...arguments)}catch(L){ge("WebGLState:",L)}}function kt(){try{i.texSubImage3D(...arguments)}catch(L){ge("WebGLState:",L)}}function ft(){try{i.compressedTexSubImage2D(...arguments)}catch(L){ge("WebGLState:",L)}}function zt(){try{i.compressedTexSubImage3D(...arguments)}catch(L){ge("WebGLState:",L)}}function A(){try{i.texStorage2D(...arguments)}catch(L){ge("WebGLState:",L)}}function S(){try{i.texStorage3D(...arguments)}catch(L){ge("WebGLState:",L)}}function H(){try{i.texImage2D(...arguments)}catch(L){ge("WebGLState:",L)}}function at(){try{i.texImage3D(...arguments)}catch(L){ge("WebGLState:",L)}}function Q(L){return u[L]!==void 0?u[L]:i.getParameter(L)}function lt(L,et){u[L]!==et&&(i.pixelStorei(L,et),u[L]=et)}function ht(L){O.equals(L)===!1&&(i.scissor(L.x,L.y,L.z,L.w),O.copy(L))}function it(L){st.equals(L)===!1&&(i.viewport(L.x,L.y,L.z,L.w),st.copy(L))}function tt(L,et){let ut=c.get(et);ut===void 0&&(ut=new WeakMap,c.set(et,ut));let _t=ut.get(L);_t===void 0&&(_t=i.getUniformBlockIndex(et,L.name),i.uniformBlockBinding(et,_t,_t),ut.set(L,_t))}function vt(L,et,ut){const Et=c.get(et).get(L);l[Et]!==ut&&(i.bindBufferBase(i.UNIFORM_BUFFER,Et,ut),l[Et]=ut)}function Tt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},u={},nt=null,mt={},d={},l={},p=new WeakMap,x=[],v=null,m=!1,f=null,_=null,b=null,w=null,E=null,M=null,g=null,y=new fe(0,0,0),k=0,C=!1,z=null,D=null,R=null,P=null,I=null,O.set(0,0,i.canvas.width,i.canvas.height),st.set(0,0,i.canvas.width,i.canvas.height),a.reset(),o.reset(),r.reset()}return{buffers:{color:a,depth:o,stencil:r},enable:dt,disable:xt,bindFramebuffer:Qt,getBoundFramebuffer:Lt,drawBuffers:Vt,useProgram:bt,setBlending:ve,setMaterial:Ze,setFlipSided:_e,setCullFace:yi,setLineWidth:Le,setPolygonOffset:Je,setScissorTest:Re,activeTexture:pe,bindTexture:V,unbindTexture:K,compressedTexImage2D:Z,compressedTexImage3D:ot,texImage2D:H,texImage3D:at,pixelStorei:lt,getParameter:Q,updateUBOMapping:tt,uniformBlockBinding:vt,texStorage2D:A,texStorage3D:S,texSubImage2D:$,texSubImage3D:kt,compressedTexSubImage2D:ft,compressedTexSubImage3D:zt,scissor:ht,viewport:it,reset:Tt}}function S1(i,t,e,n,s,a,o){const r=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ne,h=new WeakMap,u=new Set;let d;const p=new WeakMap,x=new Set,v=new FinalizationRegistry(A=>x.delete(A));let m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function f(A,S){return m?new OffscreenCanvas(A,S):zo("canvas")}function _(A,S,H){let at=1;const Q=zt(A);if((Q.width>H||Q.height>H)&&(at=H/Math.max(Q.width,Q.height)),at<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){const lt=Math.floor(at*Q.width),ht=Math.floor(at*Q.height);d===void 0&&(d=f(lt,ht));const it=S?f(lt,ht):d;return it.width=lt,it.height=ht,it.getContext("2d").drawImage(A,0,0,lt,ht),$t("WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+lt+"x"+ht+")."),it}else return"data"in A&&$t("WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),A;return A}function b(A){return A.type===ki&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:A.generateMipmaps}function w(A){i.generateMipmap(A)}function E(A){return A.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?i.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(A,S,H,at,Q,lt=!1){if(A!==null){if(i[A]!==void 0)return i[A];$t("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let ht;at&&(ht=t.get("EXT_texture_norm16"),ht||$t("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let it=S;if(S===i.RED&&(H===i.FLOAT&&(it=i.R32F),H===i.HALF_FLOAT&&(it=i.R16F),H===i.UNSIGNED_BYTE&&(it=i.R8),H===i.UNSIGNED_SHORT&&ht&&(it=ht.R16_EXT),H===i.SHORT&&ht&&(it=ht.R16_SNORM_EXT)),S===i.RED_INTEGER&&(H===i.UNSIGNED_BYTE&&(it=i.R8UI),H===i.UNSIGNED_SHORT&&(it=i.R16UI),H===i.UNSIGNED_INT&&(it=i.R32UI),H===i.BYTE&&(it=i.R8I),H===i.SHORT&&(it=i.R16I),H===i.INT&&(it=i.R32I)),S===i.RG&&(H===i.FLOAT&&(it=i.RG32F),H===i.HALF_FLOAT&&(it=i.RG16F),H===i.UNSIGNED_BYTE&&(it=i.RG8),H===i.UNSIGNED_SHORT&&ht&&(it=ht.RG16_EXT),H===i.SHORT&&ht&&(it=ht.RG16_SNORM_EXT)),S===i.RG_INTEGER&&(H===i.UNSIGNED_BYTE&&(it=i.RG8UI),H===i.UNSIGNED_SHORT&&(it=i.RG16UI),H===i.UNSIGNED_INT&&(it=i.RG32UI),H===i.BYTE&&(it=i.RG8I),H===i.SHORT&&(it=i.RG16I),H===i.INT&&(it=i.RG32I)),S===i.RGB_INTEGER&&(H===i.UNSIGNED_BYTE&&(it=i.RGB8UI),H===i.UNSIGNED_SHORT&&(it=i.RGB16UI),H===i.UNSIGNED_INT&&(it=i.RGB32UI),H===i.BYTE&&(it=i.RGB8I),H===i.SHORT&&(it=i.RGB16I),H===i.INT&&(it=i.RGB32I)),S===i.RGBA_INTEGER&&(H===i.UNSIGNED_BYTE&&(it=i.RGBA8UI),H===i.UNSIGNED_SHORT&&(it=i.RGBA16UI),H===i.UNSIGNED_INT&&(it=i.RGBA32UI),H===i.BYTE&&(it=i.RGBA8I),H===i.SHORT&&(it=i.RGBA16I),H===i.INT&&(it=i.RGBA32I)),S===i.RGB&&(H===i.UNSIGNED_SHORT&&ht&&(it=ht.RGB16_EXT),H===i.SHORT&&ht&&(it=ht.RGB16_SNORM_EXT),H===i.UNSIGNED_INT_5_9_9_9_REV&&(it=i.RGB9_E5),H===i.UNSIGNED_INT_10F_11F_11F_REV&&(it=i.R11F_G11F_B10F)),S===i.RGBA){const tt=lt?ko:ce.getTransfer(Q);H===i.FLOAT&&(it=i.RGBA32F),H===i.HALF_FLOAT&&(it=i.RGBA16F),H===i.UNSIGNED_BYTE&&(it=tt===Me?i.SRGB8_ALPHA8:i.RGBA8),H===i.UNSIGNED_SHORT&&ht&&(it=ht.RGBA16_EXT),H===i.SHORT&&ht&&(it=ht.RGBA16_SNORM_EXT),H===i.UNSIGNED_SHORT_4_4_4_4&&(it=i.RGBA4),H===i.UNSIGNED_SHORT_5_5_5_1&&(it=i.RGB5_A1)}return(it===i.R16F||it===i.R32F||it===i.RG16F||it===i.RG32F||it===i.RGBA16F||it===i.RGBA32F)&&t.get("EXT_color_buffer_float"),it}function g(A,S){let H;return A?S===null||S===on||S===Ws?H=i.DEPTH24_STENCIL8:S===ki?H=i.DEPTH32F_STENCIL8:S===Ta&&(H=i.DEPTH24_STENCIL8,$t("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===on||S===Ws?H=i.DEPTH_COMPONENT24:S===ki?H=i.DEPTH_COMPONENT32F:S===Ta&&(H=i.DEPTH_COMPONENT16),H}function y(A,S){return b(A)===!0||A.isFramebufferTexture&&A.minFilter!==ke&&A.minFilter!==je?Math.log2(Math.max(S.width,S.height))+1:A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?S.mipmaps.length:1}function k(A){const S=new WeakRef(A);n.get(A).__ref=S,x.add(S),v.register(A,S,S)}function C(A){const S=n.get(A).__ref;S!==void 0&&(x.delete(S),v.unregister(S))}function z(A){R(A.target)}function D(A){P(A.target)}function R(A){A.removeEventListener("dispose",z),C(A),q(A),A.isVideoTexture&&h.delete(A),A.isHTMLTexture&&u.delete(A)}function P(A){A.removeEventListener("dispose",D),C(A),U(A)}function I(){for(const A of x){const S=A.deref();S!==void 0&&(S.isRenderTarget===!0?P(S):R(S))}x.clear(),u.clear()}function q(A){const S=n.get(A);if(S.__webglInit===void 0)return;const H=A.source,at=p.get(H);if(at){const Q=at[S.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&N(A),Object.keys(at).length===0&&p.delete(H)}n.remove(A)}function N(A){const S=n.get(A);i.deleteTexture(S.__webglTexture);const H=A.source,at=p.get(H);delete at[S.__cacheKey],o.memory.textures--}function U(A){const S=n.get(A);S.__depthDisposeCallback&&S.__depthDisposeCallback();const H=A.depthTexture;if(H&&H.renderTarget===A&&R(H),A.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(S.__webglFramebuffer[Q]))for(let lt=0;lt<S.__webglFramebuffer[Q].length;lt++)i.deleteFramebuffer(S.__webglFramebuffer[Q][lt]);else i.deleteFramebuffer(S.__webglFramebuffer[Q]);S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer[Q])}else{if(Array.isArray(S.__webglFramebuffer))for(let Q=0;Q<S.__webglFramebuffer.length;Q++)i.deleteFramebuffer(S.__webglFramebuffer[Q]);else i.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&i.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let Q=0;Q<S.__webglColorRenderbuffer.length;Q++)S.__webglColorRenderbuffer[Q]&&i.deleteRenderbuffer(S.__webglColorRenderbuffer[Q]);S.__webglDepthRenderbuffer&&i.deleteRenderbuffer(S.__webglDepthRenderbuffer)}const at=A.textures;for(let Q=0,lt=at.length;Q<lt;Q++){const ht=n.get(at[Q]);ht.__webglTexture&&(i.deleteTexture(ht.__webglTexture),o.memory.textures--),n.remove(at[Q])}n.remove(A)}let B=0;function nt(){B=0}function mt(){return B}function rt(A){B=A}function G(){const A=B;return A>=s.maxTextures&&$t("WebGLTextures: Trying to use "+(A+1)+" texture units while this GPU supports only "+s.maxTextures),B+=1,A}function O(A){const S=[];return S.push(A.wrapS),S.push(A.wrapT),S.push(A.wrapR||0),S.push(A.magFilter),S.push(A.minFilter),S.push(A.anisotropy),S.push(A.internalFormat),S.push(A.format),S.push(A.type),S.push(A.generateMipmaps),S.push(A.mipmapsAutoUpdate),S.push(A.premultiplyAlpha),S.push(A.flipY),S.push(A.unpackAlignment),S.push(A.colorSpace),S.join()}function st(A,S){const H=n.get(A);if(A.isVideoTexture&&kt(A),A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&H.__version!==A.version){const at=A.image;if(at===null)$t("WebGLRenderer: Texture marked for update but no image data found.");else if(at.complete===!1)$t("WebGLRenderer: Texture marked for update but image is incomplete");else{ve(H,A,S);return}}else A.isExternalTexture&&(H.__webglTexture=A.sourceTexture?A.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,H.__webglTexture,i.TEXTURE0+S)}function ct(A,S){const H=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&H.__version!==A.version){ve(H,A,S);return}else A.isExternalTexture&&(H.__webglTexture=A.sourceTexture?A.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,H.__webglTexture,i.TEXTURE0+S)}function Mt(A,S){const H=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&H.__version!==A.version){ve(H,A,S);return}e.bindTexture(i.TEXTURE_3D,H.__webglTexture,i.TEXTURE0+S)}function dt(A,S){const H=n.get(A);if(A.version>0&&H.__version!==A.version){Ze(H,A,S);return}e.bindTexture(i.TEXTURE_CUBE_MAP,H.__webglTexture,i.TEXTURE0+S)}const xt={[Ro]:i.REPEAT,[zn]:i.CLAMP_TO_EDGE,[Hr]:i.MIRRORED_REPEAT},Qt={[ke]:i.NEAREST,[Ko]:i.NEAREST_MIPMAP_NEAREST,[Sc]:i.NEAREST_MIPMAP_LINEAR,[je]:i.LINEAR,[Bd]:i.LINEAR_MIPMAP_NEAREST,[Jn]:i.LINEAR_MIPMAP_LINEAR},Lt={[Wd]:i.NEVER,[fu]:i.ALWAYS,[qd]:i.LESS,[Hl]:i.LEQUAL,[Xd]:i.EQUAL,[du]:i.GEQUAL,[$d]:i.GREATER,[Kd]:i.NOTEQUAL};function Vt(A,S){let H=S.magFilter,at=S.minFilter;if(S.type===ki&&S.format!==Nn&&S.format!==Rn&&t.has("OES_texture_float_linear")===!1&&((H!==ke||at!==ke&&at!==Ko)&&Dn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),H=ke,at=at!==ke&&at!==je&&S.mipmaps.length>0?Ko:ke),i.texParameteri(A,i.TEXTURE_WRAP_S,xt[S.wrapS]),i.texParameteri(A,i.TEXTURE_WRAP_T,xt[S.wrapT]),(A===i.TEXTURE_3D||A===i.TEXTURE_2D_ARRAY)&&i.texParameteri(A,i.TEXTURE_WRAP_R,xt[S.wrapR]),i.texParameteri(A,i.TEXTURE_MAG_FILTER,Qt[H]),i.texParameteri(A,i.TEXTURE_MIN_FILTER,Qt[at]),S.compareFunction&&(i.texParameteri(A,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(A,i.TEXTURE_COMPARE_FUNC,Lt[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===ke||S.minFilter!==Sc&&S.minFilter!==Jn||S.type===ki&&t.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){const Q=t.get("EXT_texture_filter_anisotropic");i.texParameterf(A,Q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function bt(A,S){let H=!1;A.__webglInit===void 0&&(A.__webglInit=!0,S.addEventListener("dispose",z),k(S));const at=S.source;let Q=p.get(at);Q===void 0&&(Q={},p.set(at,Q));const lt=O(S);if(lt!==A.__cacheKey){Q[lt]===void 0&&(Q[lt]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,H=!0),Q[lt].usedTimes++;const ht=Q[A.__cacheKey];ht!==void 0&&(Q[A.__cacheKey].usedTimes--,ht.usedTimes===0&&N(S)),A.__cacheKey=lt,A.__webglTexture=Q[lt].texture}return H}function qt(A,S,H){return Math.floor(Math.floor(A/H)/S)}function Zt(A,S,H,at){const lt=A.updateRanges;if(lt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,S.width,S.height,H,at,S.data);else{lt.sort((Tt,L)=>Tt.start-L.start);let ht=0;for(let Tt=1;Tt<lt.length;Tt++){const L=lt[ht],et=lt[Tt],ut=L.start+L.count,_t=qt(et.start,S.width,4),Et=qt(L.start,S.width,4);et.start<=ut+1&&_t===Et&&qt(et.start+et.count-1,S.width,4)===_t?L.count=Math.max(L.count,et.start+et.count-L.start):(++ht,lt[ht]=et)}lt.length=ht+1;const it=e.getParameter(i.UNPACK_ROW_LENGTH),tt=e.getParameter(i.UNPACK_SKIP_PIXELS),vt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,S.width);for(let Tt=0,L=lt.length;Tt<L;Tt++){const et=lt[Tt],ut=Math.floor(et.start/4),_t=Math.ceil(et.count/4),Et=ut%S.width,At=Math.floor(ut/S.width),Wt=_t,pt=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,Et),e.pixelStorei(i.UNPACK_SKIP_ROWS,At),e.texSubImage2D(i.TEXTURE_2D,0,Et,At,Wt,pt,H,at,S.data)}A.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,it),e.pixelStorei(i.UNPACK_SKIP_PIXELS,tt),e.pixelStorei(i.UNPACK_SKIP_ROWS,vt)}}function ve(A,S,H){let at=i.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(at=i.TEXTURE_2D_ARRAY),S.isData3DTexture&&(at=i.TEXTURE_3D);const Q=bt(A,S),lt=S.source;e.bindTexture(at,A.__webglTexture,i.TEXTURE0+H);const ht=n.get(lt);if(lt.version!==ht.__version||Q===!0){if(e.activeTexture(i.TEXTURE0+H),(typeof ImageBitmap<"u"&&S.image instanceof ImageBitmap)===!1){const pt=ce.getPrimaries(ce.workingColorSpace),Jt=S.colorSpace===Cn?null:ce.getPrimaries(S.colorSpace),Ot=S.colorSpace===Cn||pt===Jt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ot)}e.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment);let tt=_(S.image,!1,s.maxTextureSize);tt=ft(S,tt);const vt=a.convert(S.format,S.colorSpace),Tt=a.convert(S.type);let L=M(S.internalFormat,vt,Tt,S.normalized,S.colorSpace,S.isVideoTexture);Vt(at,S);let et;const ut=S.mipmaps,_t=S.isVideoTexture!==!0,Et=ht.__version===void 0||Q===!0,At=lt.dataReady,Wt=y(S,tt);if(S.isDepthTexture)L=g(S.format===Rn,S.type),Et&&(_t?e.texStorage2D(i.TEXTURE_2D,1,L,tt.width,tt.height):e.texImage2D(i.TEXTURE_2D,0,L,tt.width,tt.height,0,vt,Tt,null));else if(S.isDataTexture)if(ut.length>0){_t&&Et&&e.texStorage2D(i.TEXTURE_2D,Wt,L,ut[0].width,ut[0].height);for(let pt=0,Jt=ut.length;pt<Jt;pt++)et=ut[pt],_t?At&&e.texSubImage2D(i.TEXTURE_2D,pt,0,0,et.width,et.height,vt,Tt,et.data):e.texImage2D(i.TEXTURE_2D,pt,L,et.width,et.height,0,vt,Tt,et.data);S.generateMipmaps=!1}else _t?(Et&&e.texStorage2D(i.TEXTURE_2D,Wt,L,tt.width,tt.height),At&&Zt(S,tt,vt,Tt)):e.texImage2D(i.TEXTURE_2D,0,L,tt.width,tt.height,0,vt,Tt,tt.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){_t&&Et&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Wt,L,ut[0].width,ut[0].height,tt.depth);for(let pt=0,Jt=ut.length;pt<Jt;pt++)if(et=ut[pt],S.format!==Ui)if(vt!==null)if(_t){if(At)if(S.layerUpdates.size>0){const Ot=eh(et.width,et.height,S.format,S.type);for(const Rt of S.layerUpdates){const te=et.data.subarray(Rt*Ot/et.data.BYTES_PER_ELEMENT,(Rt+1)*Ot/et.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,pt,0,0,Rt,et.width,et.height,1,vt,te)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,pt,0,0,0,et.width,et.height,tt.depth,vt,et.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,pt,L,et.width,et.height,tt.depth,0,et.data,0,0);else $t("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else _t?At&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,pt,0,0,0,et.width,et.height,tt.depth,vt,Tt,et.data):e.texImage3D(i.TEXTURE_2D_ARRAY,pt,L,et.width,et.height,tt.depth,0,vt,Tt,et.data);S.layerUpdates.size>0&&S.clearLayerUpdates()}else{_t&&Et&&e.texStorage2D(i.TEXTURE_2D,Wt,L,ut[0].width,ut[0].height);for(let pt=0,Jt=ut.length;pt<Jt;pt++)et=ut[pt],S.format!==Ui?vt!==null?_t?At&&e.compressedTexSubImage2D(i.TEXTURE_2D,pt,0,0,et.width,et.height,vt,et.data):e.compressedTexImage2D(i.TEXTURE_2D,pt,L,et.width,et.height,0,et.data):$t("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):_t?At&&e.texSubImage2D(i.TEXTURE_2D,pt,0,0,et.width,et.height,vt,Tt,et.data):e.texImage2D(i.TEXTURE_2D,pt,L,et.width,et.height,0,vt,Tt,et.data)}else if(S.isDataArrayTexture)if(_t){if(Et&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Wt,L,tt.width,tt.height,tt.depth),At)if(S.layerUpdates.size>0){const pt=eh(tt.width,tt.height,S.format,S.type);for(const Jt of S.layerUpdates){const Ot=tt.data.subarray(Jt*pt/tt.data.BYTES_PER_ELEMENT,(Jt+1)*pt/tt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Jt,tt.width,tt.height,1,vt,Tt,Ot)}S.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,tt.width,tt.height,tt.depth,vt,Tt,tt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,L,tt.width,tt.height,tt.depth,0,vt,Tt,tt.data);else if(S.isData3DTexture)_t?(Et&&e.texStorage3D(i.TEXTURE_3D,Wt,L,tt.width,tt.height,tt.depth),At&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,tt.width,tt.height,tt.depth,vt,Tt,tt.data)):e.texImage3D(i.TEXTURE_3D,0,L,tt.width,tt.height,tt.depth,0,vt,Tt,tt.data);else if(S.isFramebufferTexture){if(Et)if(_t)e.texStorage2D(i.TEXTURE_2D,Wt,L,tt.width,tt.height);else{let pt=tt.width,Jt=tt.height;for(let Ot=0;Ot<Wt;Ot++)e.texImage2D(i.TEXTURE_2D,Ot,L,pt,Jt,0,vt,Tt,null),pt>>=1,Jt>>=1}}else if(S.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){const pt=i.canvas;if(pt.getAttribute("content")!=="drawable"&&pt.setAttribute("content","drawable"),tt.hasAttribute("drawable")||tt.setAttribute("drawable",""),tt.parentNode!==pt){pt.appendChild(tt),u.add(S),pt.onpaint=te=>{const qe=te.changedElements;for(const Xi of u)qe.includes(Xi.image)&&(Xi.needsUpdate=!0)},pt.requestPaint();return}let Jt;try{Jt=pt.getElementImageDefaultSize(tt)}catch(te){if(te.name!=="InvalidStateError")throw te;pt.requestPaint();return}const Ot=Math.ceil(Jt.width),Rt=Math.ceil(Jt.height);if(Ot===0||Rt===0)return;(Et||A.__width!==Ot||A.__height!==Rt)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Ot,Rt,0,i.RGBA,i.UNSIGNED_BYTE,null),A.__width=Ot,A.__height=Rt),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,tt,{width:Ot,height:Rt}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(ut.length>0){if(_t&&Et){const pt=zt(ut[0]);e.texStorage2D(i.TEXTURE_2D,Wt,L,pt.width,pt.height)}for(let pt=0,Jt=ut.length;pt<Jt;pt++)et=ut[pt],_t?At&&e.texSubImage2D(i.TEXTURE_2D,pt,0,0,vt,Tt,et):e.texImage2D(i.TEXTURE_2D,pt,L,vt,Tt,et);S.generateMipmaps=!1}else if(_t){if(Et){const pt=zt(tt);e.texStorage2D(i.TEXTURE_2D,Wt,L,pt.width,pt.height)}At&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,vt,Tt,tt)}else e.texImage2D(i.TEXTURE_2D,0,L,vt,Tt,tt);b(S)&&S.mipmapsAutoUpdate===!0&&w(at),ht.__version=lt.version,S.onUpdate&&S.onUpdate(S)}A.__version=S.version}function Ze(A,S,H){if(S.image.length!==6)return;const at=bt(A,S),Q=S.source;e.bindTexture(i.TEXTURE_CUBE_MAP,A.__webglTexture,i.TEXTURE0+H);const lt=n.get(Q);if(Q.version!==lt.__version||at===!0){e.activeTexture(i.TEXTURE0+H);const ht=ce.getPrimaries(ce.workingColorSpace),it=S.colorSpace===Cn?null:ce.getPrimaries(S.colorSpace),tt=S.colorSpace===Cn||ht===it?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,tt);const vt=S.isCompressedTexture||S.image[0].isCompressedTexture,Tt=S.image[0]&&S.image[0].isDataTexture,L=[];for(let Rt=0;Rt<6;Rt++)!vt&&!Tt?L[Rt]=_(S.image[Rt],!0,s.maxCubemapSize):L[Rt]=Tt?S.image[Rt].image:S.image[Rt],L[Rt]=ft(S,L[Rt]);const et=L[0],ut=a.convert(S.format,S.colorSpace),_t=a.convert(S.type);let Et=M(S.internalFormat,ut,_t,S.normalized,S.colorSpace);const At=S.isVideoTexture!==!0,Wt=lt.__version===void 0||at===!0,pt=Q.dataReady;let Jt=y(S,et);Vt(i.TEXTURE_CUBE_MAP,S);let Ot;if(S.isDepthTexture){if(Et=g(S.format===Rn,S.type),Wt)if(At)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,Et,et.width,et.height);else for(let Rt=0;Rt<6;Rt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,0,Et,et.width,et.height,0,ut,_t,null)}else if(vt){At&&Wt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Jt,Et,et.width,et.height);for(let Rt=0;Rt<6;Rt++){Ot=L[Rt].mipmaps;for(let te=0;te<Ot.length;te++){const qe=Ot[te];S.format!==Ui?ut!==null?At?pt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,te,0,0,qe.width,qe.height,ut,qe.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,te,Et,qe.width,qe.height,0,qe.data):$t("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):At?pt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,te,0,0,qe.width,qe.height,ut,_t,qe.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,te,Et,qe.width,qe.height,0,ut,_t,qe.data)}}}else{if(Ot=S.mipmaps,At&&Wt){Ot.length>0&&Jt++;const Rt=zt(L[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Jt,Et,Rt.width,Rt.height)}for(let Rt=0;Rt<6;Rt++)if(Tt){At?pt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,0,0,0,L[Rt].width,L[Rt].height,ut,_t,L[Rt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,0,Et,L[Rt].width,L[Rt].height,0,ut,_t,L[Rt].data);for(let te=0;te<Ot.length;te++){const Xi=Ot[te].image[Rt].image;At?pt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,te+1,0,0,Xi.width,Xi.height,ut,_t,Xi.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,te+1,Et,Xi.width,Xi.height,0,ut,_t,Xi.data)}}else{At?pt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,0,0,0,ut,_t,L[Rt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,0,Et,ut,_t,L[Rt]);for(let te=0;te<Ot.length;te++){const qe=Ot[te];At?pt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,te+1,0,0,ut,_t,qe.image[Rt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,te+1,Et,ut,_t,qe.image[Rt])}}}b(S)&&S.mipmapsAutoUpdate===!0&&w(i.TEXTURE_CUBE_MAP),lt.__version=Q.version,S.onUpdate&&S.onUpdate(S)}A.__version=S.version}function _e(A,S,H,at,Q,lt){const ht=a.convert(H.format,H.colorSpace),it=a.convert(H.type),tt=M(H.internalFormat,ht,it,H.normalized,H.colorSpace),vt=n.get(S),Tt=n.get(H);if(Tt.__renderTarget=S,!vt.__hasExternalTextures){const L=Math.max(1,S.width>>lt),et=Math.max(1,S.height>>lt);Q===i.TEXTURE_3D||Q===i.TEXTURE_2D_ARRAY?e.texImage3D(Q,lt,tt,L,et,S.depth,0,ht,it,null):e.texImage2D(Q,lt,tt,L,et,0,ht,it,null)}e.bindFramebuffer(i.FRAMEBUFFER,A),$(S)?r.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,at,Q,Tt.__webglTexture,0,ot(S)):(Q===i.TEXTURE_2D||Q>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,at,Q,Tt.__webglTexture,lt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function yi(A,S,H){if(i.bindRenderbuffer(i.RENDERBUFFER,A),S.depthBuffer){const at=S.depthTexture,Q=at&&at.isDepthTexture?at.type:null,lt=g(S.stencilBuffer,Q),ht=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;$(S)?r.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ot(S),lt,S.width,S.height):H?i.renderbufferStorageMultisample(i.RENDERBUFFER,ot(S),lt,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,lt,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ht,i.RENDERBUFFER,A)}else{const at=S.textures;for(let Q=0;Q<at.length;Q++){const lt=at[Q],ht=a.convert(lt.format,lt.colorSpace),it=a.convert(lt.type),tt=M(lt.internalFormat,ht,it,lt.normalized,lt.colorSpace);$(S)?r.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ot(S),tt,S.width,S.height):H?i.renderbufferStorageMultisample(i.RENDERBUFFER,ot(S),tt,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,tt,S.width,S.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Le(A,S,H){const at=S.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,A),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const Q=n.get(S.depthTexture);Q.__renderTarget=S;const lt=at?S.depthTexture.image[0]:S.depthTexture.image;(!Q.__webglTexture||lt.width!==S.width||lt.height!==S.height)&&(lt.width=S.width,lt.height=S.height,S.depthTexture.needsUpdate=!0),at?dt(S.depthTexture,0):st(S.depthTexture,0);const ht=Q.__webglTexture,it=ot(S),tt=at?i.TEXTURE_CUBE_MAP_POSITIVE_X+H:i.TEXTURE_2D,vt=S.depthTexture.format===Rn?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(S.depthTexture.format===Nn)$(S)?r.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,vt,tt,ht,0,it):i.framebufferTexture2D(i.FRAMEBUFFER,vt,tt,ht,0);else if(S.depthTexture.format===Rn)$(S)?r.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,vt,tt,ht,0,it):i.framebufferTexture2D(i.FRAMEBUFFER,vt,tt,ht,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Je(A){const S=n.get(A),H=A.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==A.depthTexture){const at=A.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),at){const Q=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,at.removeEventListener("dispose",Q)};at.addEventListener("dispose",Q),S.__depthDisposeCallback=Q}S.__boundDepthTexture=at}if(A.depthTexture&&!S.__autoAllocateDepthBuffer)if(H)for(let at=0;at<6;at++)Le(S.__webglFramebuffer[at],A,at);else A.texture.mipmaps.length>0?Le(S.__webglFramebuffer[0],A,0):Le(S.__webglFramebuffer,A,0);else if(H){S.__webglDepthbuffer=[];for(let at=0;at<6;at++)if(e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[at]),S.__webglDepthbuffer[at]===void 0)S.__webglDepthbuffer[at]=i.createRenderbuffer(),yi(S.__webglDepthbuffer[at],A,!1);else{const Q=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,lt=S.__webglDepthbuffer[at];i.bindRenderbuffer(i.RENDERBUFFER,lt),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,lt)}}else if(A.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=i.createRenderbuffer(),yi(S.__webglDepthbuffer,A,!1);else{const Q=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,lt=S.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,lt),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,lt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Re(A,S,H){const at=n.get(A);S!==void 0&&_e(at.__webglFramebuffer,A,A.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),H!==void 0&&Je(A)}function pe(A){const S=A.texture,H=n.get(A),at=n.get(S);A.addEventListener("dispose",D),k(A);const Q=A.textures,lt=A.isWebGLCubeRenderTarget===!0,ht=Q.length>1;if(ht||(at.__webglTexture===void 0&&(at.__webglTexture=i.createTexture()),at.__version=S.version,o.memory.textures++),lt){H.__webglFramebuffer=[];for(let it=0;it<6;it++)if(S.mipmaps.length>0){H.__webglFramebuffer[it]=[];for(let tt=0;tt<S.mipmaps.length;tt++)H.__webglFramebuffer[it][tt]=i.createFramebuffer()}else H.__webglFramebuffer[it]=i.createFramebuffer()}else{if(S.mipmaps.length>0){H.__webglFramebuffer=[];for(let it=0;it<S.mipmaps.length;it++)H.__webglFramebuffer[it]=i.createFramebuffer()}else H.__webglFramebuffer=i.createFramebuffer();if(ht)for(let it=0,tt=Q.length;it<tt;it++){const vt=n.get(Q[it]);vt.__webglTexture===void 0&&(vt.__webglTexture=i.createTexture(),o.memory.textures++)}if(A.samples>0&&$(A)===!1){H.__webglMultisampledFramebuffer=i.createFramebuffer(),H.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let it=0;it<Q.length;it++){const tt=Q[it];H.__webglColorRenderbuffer[it]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,H.__webglColorRenderbuffer[it]);const vt=a.convert(tt.format,tt.colorSpace),Tt=a.convert(tt.type),L=M(tt.internalFormat,vt,Tt,tt.normalized,tt.colorSpace,A.isXRRenderTarget===!0),et=ot(A);i.renderbufferStorageMultisample(i.RENDERBUFFER,et,L,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+it,i.RENDERBUFFER,H.__webglColorRenderbuffer[it])}i.bindRenderbuffer(i.RENDERBUFFER,null),A.depthBuffer&&(H.__webglDepthRenderbuffer=i.createRenderbuffer(),yi(H.__webglDepthRenderbuffer,A,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(lt){e.bindTexture(i.TEXTURE_CUBE_MAP,at.__webglTexture),Vt(i.TEXTURE_CUBE_MAP,S);for(let it=0;it<6;it++)if(S.mipmaps.length>0)for(let tt=0;tt<S.mipmaps.length;tt++)_e(H.__webglFramebuffer[it][tt],A,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+it,tt);else _e(H.__webglFramebuffer[it],A,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+it,0);b(S)?w(i.TEXTURE_CUBE_MAP):S.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),e.unbindTexture()}else if(ht){for(let it=0,tt=Q.length;it<tt;it++){const vt=Q[it],Tt=n.get(vt);let L=i.TEXTURE_2D;(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(L=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(L,Tt.__webglTexture),Vt(L,vt),_e(H.__webglFramebuffer,A,vt,i.COLOR_ATTACHMENT0+it,L,0),b(vt)&&w(L)}e.unbindTexture()}else{let it=i.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(it=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(it,at.__webglTexture),Vt(it,S),S.mipmaps.length>0)for(let tt=0;tt<S.mipmaps.length;tt++)_e(H.__webglFramebuffer[tt],A,S,i.COLOR_ATTACHMENT0,it,tt);else _e(H.__webglFramebuffer,A,S,i.COLOR_ATTACHMENT0,it,0);b(S)?w(it):S.mipmaps.length>0&&i.texParameteri(it,i.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),e.unbindTexture()}A.depthBuffer&&Je(A)}function V(A){const S=A.textures;for(let H=0,at=S.length;H<at;H++){const Q=S[H];if(b(Q)&&Q.mipmapsAutoUpdate===!0){const lt=E(A),ht=n.get(Q).__webglTexture;e.bindTexture(lt,ht),w(lt),e.unbindTexture()}}}const K=[];function Z(A){if(A.samples>0){if($(A)===!1){const S=A.textures,H=A.width,at=A.height;let Q=i.COLOR_BUFFER_BIT;const lt=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ht=n.get(A),it=S.length>1;if(it)for(let vt=0;vt<S.length;vt++)e.bindFramebuffer(i.FRAMEBUFFER,ht.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+vt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,ht.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+vt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,ht.__webglMultisampledFramebuffer),A.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ht.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ht.__webglFramebuffer);for(let vt=0;vt<S.length;vt++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(Q|=i.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(Q|=i.STENCIL_BUFFER_BIT)),it){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ht.__webglColorRenderbuffer[vt]);const Tt=n.get(S[vt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Tt,0)}i.blitFramebuffer(0,0,H,at,0,0,H,at,Q,i.NEAREST),l===!0&&(K.length=0,K.push(i.COLOR_ATTACHMENT0+vt),A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&K.push(lt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,K))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),it)for(let vt=0;vt<S.length;vt++){e.bindFramebuffer(i.FRAMEBUFFER,ht.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+vt,i.RENDERBUFFER,ht.__webglColorRenderbuffer[vt]);const Tt=n.get(S[vt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,ht.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+vt,i.TEXTURE_2D,Tt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ht.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&l){const S=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[S])}}}function ot(A){return Math.min(s.maxSamples,A.samples)}function $(A){const S=n.get(A);return A.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function kt(A){const S=o.render.frame;h.get(A)!==S&&(h.set(A,S),A.update())}function ft(A,S){const H=A.colorSpace,at=A.format,Q=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||H!==Ea&&H!==Cn&&(ce.getTransfer(H)===Me?(at!==Ui||Q!==Vi)&&$t("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ge("WebGLTextures: Unsupported texture color space:",H)),S}function zt(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(c.width=A.naturalWidth||A.width,c.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(c.width=A.displayWidth,c.height=A.displayHeight):(c.width=A.width,c.height=A.height),c}this.allocateTextureUnit=G,this.resetTextureUnits=nt,this.getTextureUnits=mt,this.setTextureUnits=rt,this.setTexture2D=st,this.setTexture2DArray=ct,this.setTexture3D=Mt,this.setTextureCube=dt,this.rebindTextures=Re,this.setupRenderTarget=pe,this.updateRenderTargetMipmap=V,this.updateMultisampleRenderTarget=Z,this.setupDepthRenderbuffer=Je,this.setupFrameBufferTexture=_e,this.useMultisampledRTT=$,this.dispose=I}function w1(i,t){function e(n,s=Cn){let a;const o=ce.getTransfer(s);if(n===Vi)return i.UNSIGNED_BYTE;if(n===Nl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Ul)return i.UNSIGNED_SHORT_5_5_5_1;if(n===lu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===cu)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===ou)return i.BYTE;if(n===ru)return i.SHORT;if(n===Ta)return i.UNSIGNED_SHORT;if(n===Il)return i.INT;if(n===on)return i.UNSIGNED_INT;if(n===ki)return i.FLOAT;if(n===qi)return i.HALF_FLOAT;if(n===hu)return i.ALPHA;if(n===uu)return i.RGB;if(n===Ui)return i.RGBA;if(n===Nn)return i.DEPTH_COMPONENT;if(n===Rn)return i.DEPTH_STENCIL;if(n===Ho)return i.RED;if(n===Fl)return i.RED_INTEGER;if(n===xs)return i.RG;if(n===Ol)return i.RG_INTEGER;if(n===Bl)return i.RGBA_INTEGER;if(n===xo||n===vo||n===_o||n===Mo)if(o===Me)if(a=t.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(n===xo)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===vo)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===_o)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Mo)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=t.get("WEBGL_compressed_texture_s3tc"),a!==null){if(n===xo)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===vo)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===_o)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Mo)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Gr||n===Vr||n===Wr||n===qr)if(a=t.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(n===Gr)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Vr)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Wr)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===qr)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Xr||n===$r||n===Kr||n===Yr||n===jr||n===Co||n===Zr)if(a=t.get("WEBGL_compressed_texture_etc"),a!==null){if(n===Xr||n===$r)return o===Me?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(n===Kr)return o===Me?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC;if(n===Yr)return a.COMPRESSED_R11_EAC;if(n===jr)return a.COMPRESSED_SIGNED_R11_EAC;if(n===Co)return a.COMPRESSED_RG11_EAC;if(n===Zr)return a.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Jr||n===Qr||n===tl||n===el||n===il||n===nl||n===sl||n===al||n===ol||n===rl||n===ll||n===cl||n===hl||n===ul)if(a=t.get("WEBGL_compressed_texture_astc"),a!==null){if(n===Jr)return o===Me?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Qr)return o===Me?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===tl)return o===Me?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===el)return o===Me?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===il)return o===Me?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===nl)return o===Me?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===sl)return o===Me?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===al)return o===Me?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ol)return o===Me?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===rl)return o===Me?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ll)return o===Me?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===cl)return o===Me?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===hl)return o===Me?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===ul)return o===Me?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===dl||n===fl||n===pl)if(a=t.get("EXT_texture_compression_bptc"),a!==null){if(n===dl)return o===Me?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===fl)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===pl)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===ml||n===gl||n===Po||n===xl)if(a=t.get("EXT_texture_compression_rgtc"),a!==null){if(n===ml)return a.COMPRESSED_RED_RGTC1_EXT;if(n===gl)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Po)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===xl)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ws?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}const T1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,E1=`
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

}`;class A1{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const n=new wu(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new Mi({vertexShader:T1,fragmentShader:E1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ye(new Aa(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class R1 extends ys{constructor(t,e){super();const n=this;let s=null,a=1,o=null,r="local-floor",l=1,c=null,h=null,u=null,d=null,p=null,x=null;const v=typeof XRWebGLBinding<"u",m=new A1,f={},_=e.getContextAttributes();let b=null,w=null;const E=[],M=[],g=new ne;let y=null,k=null;const C=new Gi;C.viewport=new he;const z=new Gi;z.viewport=new he;const D=[C,z],R=new Nf;let P=null,I=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(O){let st=E[O];return st===void 0&&(st=new or,E[O]=st),st.getTargetRaySpace()},this.getControllerGrip=function(O){let st=E[O];return st===void 0&&(st=new or,E[O]=st),st.getGripSpace()},this.getHand=function(O){let st=E[O];return st===void 0&&(st=new or,E[O]=st),st.getHandSpace()};function q(O){const st=M.indexOf(O.inputSource);if(st===-1)return;const ct=E[st];ct!==void 0&&(ct.update(O.inputSource,O.frame,c||o),ct.dispatchEvent({type:O.type,data:O.inputSource}))}function N(){s.removeEventListener("select",q),s.removeEventListener("selectstart",q),s.removeEventListener("selectend",q),s.removeEventListener("squeeze",q),s.removeEventListener("squeezestart",q),s.removeEventListener("squeezeend",q),s.removeEventListener("end",N),s.removeEventListener("inputsourceschange",U);for(let O=0;O<E.length;O++){const st=M[O];st!==null&&(M[O]=null,E[O].disconnect(st))}P=null,I=null,m.reset();for(const O in f)delete f[O];if(t.setRenderTarget(b),p=null,d=null,u=null,s=null,w=null,G.stop(),n.isPresenting=!1,t.setPixelRatio(y),t.setSize(g.width,g.height,!1),k!==null){const O=k.camera;O.fov=k.fov,O.zoom=k.zoom,O.updateProjectionMatrix(),k=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(O){a=O,n.isPresenting===!0&&$t("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(O){r=O,n.isPresenting===!0&&$t("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(O){c=O},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return u===null&&v&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function(O){if(s=O,s!==null){if(b=t.getRenderTarget(),s.addEventListener("select",q),s.addEventListener("selectstart",q),s.addEventListener("selectend",q),s.addEventListener("squeeze",q),s.addEventListener("squeezestart",q),s.addEventListener("squeezeend",q),s.addEventListener("end",N),s.addEventListener("inputsourceschange",U),_.xrCompatible!==!0&&await e.makeXRCompatible(),y=t.getPixelRatio(),t.getSize(g),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let ct=null,Mt=null,dt=null;_.depth&&(dt=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ct=_.stencil?Rn:Nn,Mt=_.stencil?Ws:on);const xt={colorFormat:e.RGBA8,depthFormat:dt,scaleFactor:a};u=this.getBinding(),d=u.createProjectionLayer(xt),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),w=new zi(d.textureWidth,d.textureHeight,{format:Ui,type:Vi,depthTexture:new Ms(d.textureWidth,d.textureHeight,Mt,void 0,void 0,void 0,void 0,void 0,void 0,ct),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{const ct={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:a};p=new XRWebGLLayer(s,e,ct),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),w=new zi(p.framebufferWidth,p.framebufferHeight,{format:Ui,type:Vi,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(r),G.setContext(s),G.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function U(O){for(let st=0;st<O.removed.length;st++){const ct=O.removed[st],Mt=M.indexOf(ct);Mt>=0&&(M[Mt]=null,E[Mt].disconnect(ct))}for(let st=0;st<O.added.length;st++){const ct=O.added[st];let Mt=M.indexOf(ct);if(Mt===-1){for(let xt=0;xt<E.length;xt++)if(xt>=M.length){M.push(ct),Mt=xt;break}else if(M[xt]===null){M[xt]=ct,Mt=xt;break}if(Mt===-1)break}const dt=E[Mt];dt&&dt.connect(ct)}}function B(O,st){st===null?O.matrixWorld.copy(O.matrix):O.matrixWorld.multiplyMatrices(st.matrixWorld,O.matrix),O.matrixWorldInverse.copy(O.matrixWorld).invert()}this.updateCamera=function(O){if(s===null)return;let st=O.near,ct=O.far;m.texture!==null&&(m.depthNear>0&&(st=m.depthNear),m.depthFar>0&&(ct=m.depthFar)),R.near=z.near=C.near=st,R.far=z.far=C.far=ct,(P!==R.near||I!==R.far)&&(s.updateRenderState({depthNear:R.near,depthFar:R.far}),P=R.near,I=R.far),R.layers.mask=O.layers.mask|6,C.layers.mask=R.layers.mask&-5,z.layers.mask=R.layers.mask&-3;const Mt=O.parent,dt=R.cameras;B(R,Mt);for(let xt=0;xt<dt.length;xt++)B(dt[xt],Mt);R.projectionMatrix.copy(C.projectionMatrix),R.projectionMatrixInverse.copy(C.projectionMatrixInverse),k===null&&O.isPerspectiveCamera&&(k={camera:O,fov:O.fov,zoom:O.zoom}),nt(O,R,Mt)};function nt(O,st,ct){ct===null?O.matrix.copy(st.matrixWorld):(O.matrix.copy(ct.matrixWorld),O.matrix.invert(),O.matrix.multiply(st.matrixWorld)),O.matrix.decompose(O.position,O.quaternion,O.scale),O.updateMatrixWorld(!0),O.projectionMatrix.copy(st.projectionMatrix),O.projectionMatrixInverse.copy(st.projectionMatrixInverse),O.isPerspectiveCamera&&(O.fov=vl*2*Math.atan(1/O.projectionMatrix.elements[5]),O.zoom=1)}this.getCamera=function(){return R},this.getFoveation=function(){if(!(d===null&&p===null))return l},this.setFoveation=function(O){l=O,d!==null&&(d.fixedFoveation=O),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=O)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(R)},this.getCameraTexture=function(O){return f[O]};let mt=null;function rt(O,st){if(h=st.getViewerPose(c||o),x=st,h!==null){const ct=h.views;p!==null&&(t.setRenderTargetFramebuffer(w,p.framebuffer),t.setRenderTarget(w));let Mt=!1;ct.length!==R.cameras.length&&(R.cameras.length=0,Mt=!0);for(let Lt=0;Lt<ct.length;Lt++){const Vt=ct[Lt];let bt=null;if(p!==null)bt=p.getViewport(Vt);else{const Zt=u.getViewSubImage(d,Vt);bt=Zt.viewport,Lt===0&&(t.setRenderTargetTextures(w,Zt.colorTexture,Zt.depthStencilTexture),t.setRenderTarget(w))}let qt=D[Lt];qt===void 0&&(qt=new Gi,qt.layers.enable(Lt),qt.viewport=new he,D[Lt]=qt),qt.matrix.fromArray(Vt.transform.matrix),qt.matrix.decompose(qt.position,qt.quaternion,qt.scale),qt.projectionMatrix.fromArray(Vt.projectionMatrix),qt.projectionMatrixInverse.copy(qt.projectionMatrix).invert(),qt.viewport.set(bt.x,bt.y,bt.width,bt.height),Lt===0&&(R.matrix.copy(qt.matrix),R.matrix.decompose(R.position,R.quaternion,R.scale)),Mt===!0&&R.cameras.push(qt)}const dt=s.enabledFeatures;if(dt&&dt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){u=n.getBinding();const Lt=u.getDepthInformation(ct[0]);Lt&&Lt.isValid&&Lt.texture&&m.init(Lt,s.renderState)}if(dt&&dt.includes("camera-access")&&v){t.state.unbindTexture(),u=n.getBinding();for(let Lt=0;Lt<ct.length;Lt++){const Vt=ct[Lt].camera;if(Vt){let bt=f[Vt];bt||(bt=new wu,f[Vt]=bt);const qt=u.getCameraImage(Vt);bt.sourceTexture=qt}}}}for(let ct=0;ct<E.length;ct++){const Mt=M[ct],dt=E[ct];Mt!==null&&dt!==void 0&&dt.update(Mt,st,c||o)}mt&&mt(O,st),st.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:st}),x=null}const G=new Au;G.setAnimationLoop(rt),this.setAnimationLoop=function(O){mt=O},this.dispose=function(){}}}const C1=new Yt,Fu=new Kt;Fu.set(-1,0,0,0,1,0,0,0,1);function P1(i,t){function e(m,f){m.matrixAutoUpdate===!0&&m.updateMatrix(),f.value.copy(m.matrix)}function n(m,f){f.color.getRGB(m.fogColor.value,Tu(i)),f.isFog?(m.fogNear.value=f.near,m.fogFar.value=f.far):f.isFogExp2&&(m.fogDensity.value=f.density)}function s(m,f,_,b,w){f.isNodeMaterial?f.uniformsNeedUpdate=!1:f.isMeshBasicMaterial?a(m,f):f.isMeshLambertMaterial?(a(m,f),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)):f.isMeshToonMaterial?(a(m,f),u(m,f)):f.isMeshPhongMaterial?(a(m,f),h(m,f),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)):f.isMeshStandardMaterial?(a(m,f),d(m,f),f.isMeshPhysicalMaterial&&p(m,f,w)):f.isMeshMatcapMaterial?(a(m,f),x(m,f)):f.isMeshDepthMaterial?a(m,f):f.isMeshDistanceMaterial?(a(m,f),v(m,f)):f.isMeshNormalMaterial?a(m,f):f.isLineBasicMaterial?(o(m,f),f.isLineDashedMaterial&&r(m,f)):f.isPointsMaterial?l(m,f,_,b):f.isSpriteMaterial?c(m,f):f.isShadowMaterial?(m.color.value.copy(f.color),m.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function a(m,f){m.opacity.value=f.opacity,f.color&&m.diffuse.value.copy(f.color),f.emissive&&m.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(m.map.value=f.map,e(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.bumpMap&&(m.bumpMap.value=f.bumpMap,e(f.bumpMap,m.bumpMapTransform),m.bumpScale.value=f.bumpScale,f.side===Di&&(m.bumpScale.value*=-1)),f.normalMap&&(m.normalMap.value=f.normalMap,e(f.normalMap,m.normalMapTransform),m.normalScale.value.copy(f.normalScale),f.side===Di&&m.normalScale.value.negate()),f.displacementMap&&(m.displacementMap.value=f.displacementMap,e(f.displacementMap,m.displacementMapTransform),m.displacementScale.value=f.displacementScale,m.displacementBias.value=f.displacementBias),f.emissiveMap&&(m.emissiveMap.value=f.emissiveMap,e(f.emissiveMap,m.emissiveMapTransform)),f.specularMap&&(m.specularMap.value=f.specularMap,e(f.specularMap,m.specularMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest);const _=t.get(f),b=_.envMap,w=_.envMapRotation;b&&(m.envMap.value=b,m.envMapRotation.value.setFromMatrix4(C1.makeRotationFromEuler(w)).transpose(),b.isCubeTexture&&b.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Fu),m.reflectivity.value=f.reflectivity,m.ior.value=f.ior,m.refractionRatio.value=f.refractionRatio),f.lightMap&&(m.lightMap.value=f.lightMap,m.lightMapIntensity.value=f.lightMapIntensity,e(f.lightMap,m.lightMapTransform)),f.aoMap&&(m.aoMap.value=f.aoMap,m.aoMapIntensity.value=f.aoMapIntensity,e(f.aoMap,m.aoMapTransform))}function o(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,f.map&&(m.map.value=f.map,e(f.map,m.mapTransform))}function r(m,f){m.dashSize.value=f.dashSize,m.totalSize.value=f.dashSize+f.gapSize,m.scale.value=f.scale}function l(m,f,_,b){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.size.value=f.size*_,m.scale.value=b*.5,f.map&&(m.map.value=f.map,e(f.map,m.uvTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function c(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.rotation.value=f.rotation,f.map&&(m.map.value=f.map,e(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function h(m,f){m.specular.value.copy(f.specular),m.shininess.value=Math.max(f.shininess,1e-4)}function u(m,f){f.gradientMap&&(m.gradientMap.value=f.gradientMap)}function d(m,f){m.metalness.value=f.metalness,f.metalnessMap&&(m.metalnessMap.value=f.metalnessMap,e(f.metalnessMap,m.metalnessMapTransform)),m.roughness.value=f.roughness,f.roughnessMap&&(m.roughnessMap.value=f.roughnessMap,e(f.roughnessMap,m.roughnessMapTransform)),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)}function p(m,f,_){m.ior.value=f.ior,f.diffuseRoughness>0&&(m.diffuseRoughness.value=f.diffuseRoughness,f.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=f.diffuseRoughnessMap,e(f.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),f.sheen>0&&(m.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),m.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(m.sheenColorMap.value=f.sheenColorMap,e(f.sheenColorMap,m.sheenColorMapTransform)),f.sheenRoughnessMap&&(m.sheenRoughnessMap.value=f.sheenRoughnessMap,e(f.sheenRoughnessMap,m.sheenRoughnessMapTransform))),f.clearcoat>0&&(m.clearcoat.value=f.clearcoat,m.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(m.clearcoatMap.value=f.clearcoatMap,e(f.clearcoatMap,m.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,e(f.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(m.clearcoatNormalMap.value=f.clearcoatNormalMap,e(f.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===Di&&m.clearcoatNormalScale.value.negate())),f.dispersion>0&&(m.dispersion.value=f.dispersion),f.retroreflectivity>0&&(m.retroreflectivity.value=f.retroreflectivity),f.iridescence>0&&(m.iridescence.value=f.iridescence,m.iridescenceIOR.value=f.iridescenceIOR,m.iridescenceThicknessMinimum.value=f.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=f.iridescenceThicknessMaximum,f.iridescenceMap&&(m.iridescenceMap.value=f.iridescenceMap,e(f.iridescenceMap,m.iridescenceMapTransform)),f.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=f.iridescenceThicknessMap,e(f.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),f.transmission>0&&(m.transmission.value=f.transmission,m.transmissionSamplerMap.value=_.texture,m.transmissionSamplerSize.value.set(_.width,_.height),f.transmissionMap&&(m.transmissionMap.value=f.transmissionMap,e(f.transmissionMap,m.transmissionMapTransform)),m.thickness.value=f.thickness,f.thicknessMap&&(m.thicknessMap.value=f.thicknessMap,e(f.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=f.attenuationDistance,m.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(m.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(m.anisotropyMap.value=f.anisotropyMap,e(f.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=f.specularIntensity,m.specularColor.value.copy(f.specularColor),f.specularColorMap&&(m.specularColorMap.value=f.specularColorMap,e(f.specularColorMap,m.specularColorMapTransform)),f.specularIntensityMap&&(m.specularIntensityMap.value=f.specularIntensityMap,e(f.specularIntensityMap,m.specularIntensityMapTransform))}function x(m,f){f.matcap&&(m.matcap.value=f.matcap)}function v(m,f){const _=t.get(f).light;m.referencePosition.value.setFromMatrixPosition(_.matrixWorld),m.nearDistance.value=_.shadow.camera.near,m.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function k1(i,t,e,n){let s={},a={};function o(_,b){const w=b.program;n.uniformBlockBinding(_,w,s[_.id])}function r(_,b){let w=s[_.id];w===void 0&&(x(_),w=l(_),s[_.id]=w,_.addEventListener("dispose",m));const E=b.program;n.updateUBOMapping(_,E);const M=t.render.frame;a[_.id]!==M&&(c(_),a[_.id]=M)}function l(_){const b=i.createBuffer(),w=_.__size,E=_.usage;return i.bindBuffer(i.UNIFORM_BUFFER,b),i.bufferData(i.UNIFORM_BUFFER,w,E),i.bindBuffer(i.UNIFORM_BUFFER,null),b}function c(_){const b=s[_.id],w=_.uniforms,E=_.__cache;i.bindBuffer(i.UNIFORM_BUFFER,b);for(let M=0,g=w.length;M<g;M++){const y=w[M];if(Array.isArray(y))for(let k=0,C=y.length;k<C;k++)h(y[k],M,k,E);else h(y,M,0,E)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(_,b,w,E){if(d(_,b,w,E)===!0){const M=_.__offset,g=_.value;if(Array.isArray(g)){let y=0;for(let k=0;k<g.length;k++){const C=g[k],z=v(C,!0);u(C,_.__data,y),y+=z.storage/Float32Array.BYTES_PER_ELEMENT}}else u(g,_.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,M,_.__data)}}function u(_,b,w){typeof _=="number"||typeof _=="boolean"?b[w]=_:_.isMatrix3?(b[w]=_.elements[0],b[w+1]=_.elements[1],b[w+2]=_.elements[2],b[w+3]=0,b[w+4]=_.elements[3],b[w+5]=_.elements[4],b[w+6]=_.elements[5],b[w+7]=0,b[w+8]=_.elements[6],b[w+9]=_.elements[7],b[w+10]=_.elements[8],b[w+11]=0):ArrayBuffer.isView(_)?b.set(_.subarray(0,b.length-w),w):_.toArray(b,w)}function d(_,b,w,E){const M=_.value,g=b+"_"+w;if(Array.isArray(M)){E[g]===void 0&&(E[g]=[]);const y=E[g];let k=!1;for(let C=0;C<M.length;C++)p(M[C],y,C)===!0&&(k=!0);return k}return p(M,E,g)}function p(_,b,w){if(b[w]===void 0)return typeof _=="number"||typeof _=="boolean"?b[w]=_:ArrayBuffer.isView(_)?b[w]=_.slice():b[w]=_.clone(),!0;{const E=b[w];if(typeof _=="number"||typeof _=="boolean"){if(E!==_)return b[w]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(E.equals(_)===!1)return E.copy(_),!0}}return!1}function x(_){const b=_.uniforms;let w=0;const E=16;for(let g=0,y=b.length;g<y;g++){const k=Array.isArray(b[g])?b[g]:[b[g]];for(let C=0,z=k.length;C<z;C++){const D=k[C],R=Array.isArray(D.value)?D.value:[D.value],P=Array.isArray(b[g])||Array.isArray(D.value);let I=w;for(let N=0,U=R.length;N<U;N++){const B=R[N],nt=v(B,P),mt=w%E,rt=mt%nt.boundary,G=mt+rt;w+=rt,G!==0&&E-G<nt.storage&&(w+=E-G),N===0&&(I=w),w+=nt.storage}const q=D.type==="int"?Int32Array:D.type==="uint"?Uint32Array:Float32Array;D.__data=new q((w-I)/Float32Array.BYTES_PER_ELEMENT),D.__offset=I}}const M=w%E;return M>0&&(w+=E-M),_.__size=w,_.__cache={},this}function v(_,b){const w={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(w.boundary=4,w.storage=4):_.isVector2?(w.boundary=8,w.storage=8):_.isVector3||_.isColor?(w.boundary=16,w.storage=12):_.isVector4?(w.boundary=16,w.storage=16):_.isMatrix3?(w.boundary=16,w.storage=48):_.isMatrix4?(w.boundary=16,w.storage=64):_.isTexture?$t("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(w.boundary=16,w.storage=_.byteLength):$t("WebGLRenderer: Unsupported uniform value type.",_),b===!0&&(w.boundary=16,w.storage=Math.ceil(w.storage/16)*16),w}function m(_){const b=_.target;b.removeEventListener("dispose",m),i.deleteBuffer(s[b.id]),delete s[b.id],delete a[b.id]}function f(){for(const _ in s)i.deleteBuffer(s[_]);s={},a={}}return{bind:o,update:r,dispose:f}}const L1=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let hn=null;function z1(){return hn===null&&(hn=new Vo(L1,16,16,xs,qi),hn.name="DFG_LUT",hn.minFilter=je,hn.magFilter=je,hn.wrapS=zn,hn.wrapT=zn,hn.generateMipmaps=!1,hn.needsUpdate=!0),hn}class D1{constructor(t={}){const{canvas:e=Zd(),context:n=null,depth:s=!0,stencil:a=!1,alpha:o=!1,antialias:r=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:p=Vi}=t;this.isWebGLRenderer=!0;let x;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");x=n.getContextAttributes().alpha}else x=o;const v=p,m=new Set([Bl,Ol,Fl]),f=new Set([Vi,on,Ta,Ws,Nl,Ul]),_=new Uint32Array(4),b=new Int32Array(4),w={textures:[],min:[],max:[],resolution:[],intensity:[]};let E=null,M=null;const g=[],y=[];let k=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=xn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const C=this;let z=!1,D=null,R=null,P=null,I=null;this._outputColorSpace=Hi;let q=0,N=0,U=null,B=-1,nt=null;const mt=new he,rt=new he;let G=null;const O=new fe(0);let st=0,ct=e.width,Mt=e.height,dt=1,xt=null,Qt=null;const Lt=new he(0,0,ct,Mt),Vt=new he(0,0,ct,Mt);let bt=!1;const qt=new Do,Zt=new Xl;let ve=!1,Ze=!1;const _e=new Yt,yi=new W,Le=new he,Je={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Re=!1;function pe(){return U===null?dt:1}let V=n;function K(T,F){return e.getContext(T,F)}let Z,ot,$,kt,ft,zt,A,S,H,at,Q,lt,ht,it,tt,vt,Tt,L,et,ut,_t,Et,At;try{const T={alpha:!0,depth:s,stencil:a,antialias:r,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Ll}`),e.addEventListener("webglcontextlost",Jt,!1),e.addEventListener("webglcontextrestored",Ot,!1),e.addEventListener("webglcontextcreationerror",Rt,!1),V===null){const F="webgl2";if(V=K(F,T),V===null)throw K(F)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Wt()}catch(T){throw e.removeEventListener("webglcontextlost",Jt,!1),e.removeEventListener("webglcontextrestored",Ot,!1),e.removeEventListener("webglcontextcreationerror",Rt,!1),ge("WebGLRenderer: "+T.message),T}function Wt(){Z=new Um(V),Z.init(),_t=new w1(V,Z),ot=new Em(V,Z,t,_t),$=new y1(V,Z),ot.reversedDepthBuffer&&d&&$.buffers.depth.setReversed(!0),R=V.createFramebuffer(),P=V.createFramebuffer(),I=V.createFramebuffer(),kt=new Bm(V),ft=new l1,zt=new S1(V,Z,$,ft,ot,_t,kt),A=new Nm(C),S=new Ff(V),Et=new wm(V,S),H=new Fm(V,S,kt,Et),at=new Gm(V,H,S,Et,kt),L=new Hm(V,ot,zt),tt=new Am(ft),Q=new r1(C,A,Z,ot,Et,tt),lt=new P1(C,ft),ht=new h1,it=new g1(Z),Tt=new Sm(C,A,$,at,x,l),vt=new b1(C,at,ot),At=new k1(V,kt,ot,$),et=new Tm(V,Z,kt),ut=new Om(V,Z,kt),kt.programs=Q.programs,C.capabilities=ot,C.extensions=Z,C.properties=ft,C.renderLists=ht,C.shadowMap=vt,C.state=$,C.info=kt}v!==Vi&&(k=new Wm(v,e.width,e.height,r,s,a));const pt=new R1(C,V);this.xr=pt,this.getContext=function(){return V},this.getContextAttributes=function(){return V.getContextAttributes()},this.forceContextLoss=function(){const T=Z.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){const T=Z.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return dt},this.setPixelRatio=function(T){T===void 0||T===dt||(dt=T,this.setSize(ct,Mt,!1))},this.getSize=function(T){return T.set(ct,Mt)},this.setSize=function(T,F,J=!0){if(pt.isPresenting){$t("WebGLRenderer: Can't change size while VR device is presenting.");return}ct=T,Mt=F,e.width=Math.floor(T*dt),e.height=Math.floor(F*dt),J===!0&&(e.style.width=T+"px",e.style.height=F+"px"),k!==null&&k.setSize(e.width,e.height),this.setViewport(0,0,T,F)},this.getDrawingBufferSize=function(T){return T.set(ct*dt,Mt*dt).floor()},this.setDrawingBufferSize=function(T,F,J){ct=T,Mt=F,dt=J,e.width=Math.floor(T*J),e.height=Math.floor(F*J),k!==null&&k.setSize(e.width,e.height),this.setViewport(0,0,T,F)},this.setEffects=function(T){if(v===Vi){ge("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(T){for(let F=0;F<T.length;F++)if(T[F].isOutputPass===!0){$t("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}k.setEffects(T||[])},this.getCurrentViewport=function(T){return T.copy(mt)},this.getViewport=function(T){return T.copy(Lt)},this.setViewport=function(T,F,J,Y){T.isVector4?Lt.set(T.x,T.y,T.z,T.w):Lt.set(T,F,J,Y),$.viewport(mt.copy(Lt).multiplyScalar(pe()).round())},this.getScissor=function(T){return T.copy(Vt)},this.setScissor=function(T,F,J,Y){T.isVector4?Vt.set(T.x,T.y,T.z,T.w):Vt.set(T,F,J,Y),$.scissor(rt.copy(Vt).multiplyScalar(pe()).round())},this.getScissorTest=function(){return bt},this.setScissorTest=function(T){$.setScissorTest(bt=T)},this.setOpaqueSort=function(T){xt=T},this.setTransparentSort=function(T){Qt=T},this.getClearColor=function(T){return T.copy(Tt.getClearColor())},this.setClearColor=function(){Tt.setClearColor(...arguments)},this.getClearAlpha=function(){return Tt.getClearAlpha()},this.setClearAlpha=function(){Tt.setClearAlpha(...arguments)},this.clear=function(T=!0,F=!0,J=!0){let Y=0;if(T){let j=!1;if(U!==null){const yt=U.texture.format;j=m.has(yt)}if(j){const yt=U.texture.type,Nt=f.has(yt),St=Tt.getClearColor(),Pt=Tt.getClearAlpha(),Gt=St.r,Xt=St.g,ae=St.b;Nt?(_[0]=Gt,_[1]=Xt,_[2]=ae,_[3]=Pt,V.clearBufferuiv(V.COLOR,0,_)):(b[0]=Gt,b[1]=Xt,b[2]=ae,b[3]=Pt,V.clearBufferiv(V.COLOR,0,b))}else Y|=V.COLOR_BUFFER_BIT}F&&(Y|=V.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),J&&(Y|=V.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Y!==0&&V.clear(Y)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(T){T.setRenderer(this),D=T},this.dispose=function(){e.removeEventListener("webglcontextlost",Jt,!1),e.removeEventListener("webglcontextrestored",Ot,!1),e.removeEventListener("webglcontextcreationerror",Rt,!1),k!==null&&k.dispose(),Tt.dispose(),ht.dispose(),it.dispose(),zt.dispose(),ft.dispose(),A.dispose(),at.dispose(),H.dispose(),Et.dispose(),At.dispose(),Q.dispose(),pt.dispose(),pt.removeEventListener("sessionstart",rc),pt.removeEventListener("sessionend",lc),Qn.stop()};function Jt(T){T.preventDefault(),Ec("WebGLRenderer: Context Lost."),z=!0}function Ot(){Ec("WebGLRenderer: Context Restored."),z=!1;const T=kt.autoReset,F=vt.enabled,J=vt.autoUpdate,Y=vt.needsUpdate,j=vt.type;Wt(),kt.autoReset=T,vt.enabled=F,vt.autoUpdate=J,vt.needsUpdate=Y,vt.type=j}function Rt(T){ge("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function te(T){const F=T.target;F.removeEventListener("dispose",te),qe(F)}function qe(T){Xi(T),ft.remove(T)}function Xi(T){const F=ft.get(T).programs;F!==void 0&&(F.forEach(function(J){Q.releaseProgram(J)}),(T.isShaderMaterial||T.isNodeMaterial)&&Q.releaseShaderCache(T))}this.renderBufferDirect=function(T,F,J,Y,j,yt){F===null&&(F=Je);const Nt=j.isMesh&&j.matrixWorld.determinantAffine()<0,St=pd(T,F,J,Y,j);$.setMaterial(Y,Nt);let Pt=J.index,Gt=1;if(Y.wireframe===!0){if(Pt=H.getWireframeAttribute(J),Pt===void 0)return;Gt=2}const Xt=J.drawRange,ae=J.attributes.position;let Ft=Xt.start*Gt,se=(Xt.start+Xt.count)*Gt;yt!==null&&(Ft=Math.max(Ft,yt.start*Gt),se=Math.min(se,(yt.start+yt.count)*Gt)),Pt!==null?(Ft=Math.max(Ft,0),se=Math.min(se,Pt.count)):ae!=null&&(Ft=Math.max(Ft,0),se=Math.min(se,ae.count));const Ue=se-Ft;if(Ue<0||Ue===1/0)return;Et.setup(j,Y,St,J,Pt);let Te,Se=et;if(Pt!==null&&(Te=S.get(Pt),Se=ut,Se.setIndex(Te)),j.isMesh)Y.wireframe===!0?($.setLineWidth(Y.wireframeLinewidth*pe()),Se.setMode(V.LINES)):Se.setMode(V.TRIANGLES);else if(j.isLine){let mi=Y.linewidth;mi===void 0&&(mi=1),$.setLineWidth(mi*pe()),j.isLineSegments?Se.setMode(V.LINES):j.isLineLoop?Se.setMode(V.LINE_LOOP):Se.setMode(V.LINE_STRIP)}else j.isPoints?Se.setMode(V.POINTS):j.isSprite&&Se.setMode(V.TRIANGLES);if(j.isBatchedMesh)if(Z.get("WEBGL_multi_draw"))Se.renderMultiDraw(j._multiDrawStarts,j._multiDrawCounts,j._multiDrawCount);else{const mi=j._multiDrawStarts,Ut=j._multiDrawCounts,Si=j._multiDrawCount,me=Pt?S.get(Pt).bytesPerElement:1,ts=ft.get(Y).currentProgram.getUniforms();for(let gi=0;gi<Si;gi++)ts.setValue(V,"_gl_DrawID",gi),Se.render(mi[gi]/me,Ut[gi])}else if(j.isInstancedMesh)Se.renderInstances(Ft,Ue,j.count);else if(J.isInstancedBufferGeometry){const mi=J._maxInstanceCount!==void 0?J._maxInstanceCount:1/0,Ut=Math.min(J.instanceCount,mi);Se.renderInstances(Ft,Ue,Ut)}else Se.render(Ft,Ue)};function oc(T,F,J,Y){D!==null&&T.isNodeMaterial&&D.setObject(Y,T),ve===!0&&tt.setState(T,J,!1),T.transparent===!0&&T.side===Pi&&T.forceSinglePass===!1?(T.side=Di,T.needsUpdate=!0,js(T,F,Y),T.side=ms,T.needsUpdate=!0,js(T,F,Y),T.side=Pi):js(T,F,Y)}this.compile=function(T,F,J=null){J===null&&(J=T),D!==null&&D.renderStart(T,F,J),M=it.get(J),M.init(F),y.push(M),J.traverseVisible(function(j){j.isLight&&j.layers.test(F.layers)&&(M.pushLight(j),j.castShadow&&M.pushShadow(j))}),T!==J&&T.traverseVisible(function(j){j.isLight&&j.layers.test(F.layers)&&(M.pushLight(j),j.castShadow&&M.pushShadow(j))}),M.setupLights(),D!==null&&D.updateLights(M.state.lightsArray),Ze=this.localClippingEnabled,ve=tt.init(this.clippingPlanes,Ze),ve===!0&&tt.setGlobalState(this.clippingPlanes,F),D!==null&&vt.render(M.state.shadowsArray,J,F);const Y=new Set;return T.traverse(function(j){if(!(j.isMesh||j.isPoints||j.isLine||j.isSprite))return;const yt=j.material;if(yt)if(Array.isArray(yt))for(let Nt=0;Nt<yt.length;Nt++){const St=yt[Nt];oc(St,J,F,j),Y.add(St)}else oc(yt,J,F,j),Y.add(yt)}),M=y.pop(),D!==null&&D.renderEnd(),Y},this.compileAsync=function(T,F,J=null){const Y=this.compile(T,F,J);return new Promise(j=>{function yt(){if(Y.forEach(function(Nt){const Pt=ft.get(Nt).currentProgram;(Pt===void 0||Pt.isReady())&&Y.delete(Nt)}),Y.size===0){j(T);return}setTimeout(yt,10)}Z.get("KHR_parallel_shader_compile")!==null?yt():setTimeout(yt,10)})};let Xo=null;function dd(T){Xo&&Xo(T)}function rc(){Qn.stop()}function lc(){Qn.start()}const Qn=new Au;Qn.setAnimationLoop(dd),typeof self<"u"&&Qn.setContext(self),this.setAnimationLoop=function(T){Xo=T,pt.setAnimationLoop(T),T===null?Qn.stop():Qn.start()},pt.addEventListener("sessionstart",rc),pt.addEventListener("sessionend",lc),this.render=function(T,F){if(F!==void 0&&F.isCamera!==!0){ge("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(z===!0)return;D!==null&&D.renderStart(T,F);const J=pt.enabled===!0&&pt.isPresenting===!0,Y=k!==null&&(U===null||J)&&k.begin(C,U);if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),pt.enabled===!0&&pt.isPresenting===!0&&(k===null||k.isCompositing()===!1)&&(pt.cameraAutoUpdate===!0&&pt.updateCamera(F),F=pt.getCamera()),T.isScene===!0&&T.onBeforeRender(C,T,F,U),M=it.get(T,y.length),M.init(F),M.state.textureUnits=zt.getTextureUnits(),y.push(M),_e.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),F.isArrayCamera?Zt.setFromArrayCamera(F):qt.setFromProjectionMatrix(_e,an,F.reversedDepth),Ze=this.localClippingEnabled,ve=tt.init(this.clippingPlanes,Ze),E=ht.get(T,g.length),E.init(),g.push(E),this.info.render.frame++,pt.enabled===!0&&pt.isPresenting===!0){const Nt=C.xr.getDepthSensingMesh();Nt!==null&&$o(Nt,F,-1/0,C.sortObjects)}$o(T,F,0,C.sortObjects),E.finish(),D!==null&&D.updateLights(M.state.lightsArray),C.sortObjects===!0&&E.sort(xt,Qt),Re=pt.enabled===!1||pt.isPresenting===!1||pt.hasDepthSensing()===!1,Re&&Tt.addToRenderList(E,T),this.info.autoReset===!0&&this.info.reset(),ve===!0&&tt.beginShadows();const j=M.state.shadowsArray;if(vt.render(j,T,F),ve===!0&&tt.endShadows(),(Y&&k.hasRenderPass())===!1){const Nt=E.opaque,St=E.transmissive;if(M.setupLights(),F.isArrayCamera){const Pt=F.cameras;if(St.length>0)for(let Gt=0,Xt=Pt.length;Gt<Xt;Gt++){const ae=Pt[Gt];hc(Nt,St,T,ae)}Re&&Tt.render(T);for(let Gt=0,Xt=Pt.length;Gt<Xt;Gt++){const ae=Pt[Gt];cc(E,T,ae,ae.viewport)}}else St.length>0&&hc(Nt,St,T,F),Re&&Tt.render(T),cc(E,T,F)}U!==null&&N===0&&(zt.updateMultisampleRenderTarget(U),zt.updateRenderTargetMipmap(U)),Y&&k.end(C),T.isScene===!0&&T.onAfterRender(C,T,F),Et.resetDefaultState(),B=-1,nt=null,y.pop(),y.length>0?(M=y[y.length-1],zt.setTextureUnits(M.state.textureUnits),ve===!0&&tt.setGlobalState(C.clippingPlanes,M.state.camera)):M=null,g.pop(),g.length>0?E=g[g.length-1]:E=null,D!==null&&D.renderEnd()};function $o(T,F,J,Y){if(T.visible===!1)return;if(T.layers.test(F.layers)){if(T.isGroup)J=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(F);else if(T.isLight)M.pushLight(T),T.castShadow&&M.pushShadow(T);else if(T.isSprite){const Nt=F.isArrayCamera?Zt:qt;if(!T.frustumCulled||T.intersectsFrustum(Nt)){Y&&Le.setFromMatrixPosition(T.matrixWorld).applyMatrix4(_e);const St=at.update(T),Pt=T.material;Pt.visible&&E.push(T,St,Pt,J,Le.z,null,F)}}else if(T.isMesh||T.isLine||T.isPoints){const Nt=F.isArrayCamera?Zt:qt;if(!T.frustumCulled||T.intersectsFrustum(Nt)){const St=at.update(T),Pt=T.material;if(Y&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),Le.copy(T.boundingSphere.center)):(St.boundingSphere===null&&St.computeBoundingSphere(),Le.copy(St.boundingSphere.center)),Le.applyMatrix4(T.matrixWorld).applyMatrix4(_e)),Array.isArray(Pt)){const Gt=St.groups;for(let Xt=0,ae=Gt.length;Xt<ae;Xt++){const Ft=Gt[Xt],se=Pt[Ft.materialIndex];se&&se.visible&&E.push(T,St,se,J,Le.z,Ft,F)}}else Pt.visible&&E.push(T,St,Pt,J,Le.z,null,F)}}}const yt=T.children;for(let Nt=0,St=yt.length;Nt<St;Nt++)$o(yt[Nt],F,J,Y)}function cc(T,F,J,Y){const{opaque:j,transmissive:yt,transparent:Nt}=T;M.setupLightsView(J),ve===!0&&tt.setGlobalState(C.clippingPlanes,J),Y&&$.viewport(mt.copy(Y)),j.length>0&&Ra(j,F,J),yt.length>0&&Ra(yt,F,J),Nt.length>0&&Ra(Nt,F,J),$.buffers.depth.setTest(!0),$.buffers.depth.setMask(!0),$.buffers.color.setMask(!0),$.setPolygonOffset(!1)}function hc(T,F,J,Y){if((J.isScene===!0?J.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[Y.id]===void 0){const Ft=Z.has("EXT_color_buffer_half_float")||Z.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[Y.id]=new zi(1,1,{generateMipmaps:!0,type:Ft?qi:Vi,minFilter:Jn,samples:Math.max(4,ot.samples),stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ce.workingColorSpace})}const yt=M.state.transmissionRenderTarget[Y.id],Nt=Y.viewport||mt;yt.setSize(Nt.z*C.transmissionResolutionScale,Nt.w*C.transmissionResolutionScale);const St=C.getRenderTarget(),Pt=C.getActiveCubeFace(),Gt=C.getActiveMipmapLevel();C.setRenderTarget(yt),C.getClearColor(O),st=C.getClearAlpha(),st<1&&C.setClearColor(16777215,.5),C.clear(),Re&&Tt.render(J);const Xt=C.toneMapping;C.toneMapping=xn;const ae=Y.viewport;if(Y.viewport!==void 0&&(Y.viewport=void 0),M.setupLightsView(Y),ve===!0&&tt.setGlobalState(C.clippingPlanes,Y),Ra(T,J,Y),zt.updateMultisampleRenderTarget(yt),zt.updateRenderTargetMipmap(yt),Z.has("WEBGL_multisampled_render_to_texture")===!1){let Ft=!1;for(let se=0,Ue=F.length;se<Ue;se++){const Te=F[se],{object:Se,geometry:mi,material:Ut,group:Si}=Te;if(Ut.side===Pi&&Se.layers.test(Y.layers)){const me=Ut.side;Ut.side=Di,Ut.needsUpdate=!0,uc(Se,J,Y,mi,Ut,Si),Ut.side=me,Ut.needsUpdate=!0,Ft=!0}}Ft===!0&&(zt.updateMultisampleRenderTarget(yt),zt.updateRenderTargetMipmap(yt))}C.setRenderTarget(St,Pt,Gt),C.setClearColor(O,st),ae!==void 0&&(Y.viewport=ae),C.toneMapping=Xt}function Ra(T,F,J){const Y=F.isScene===!0?F.overrideMaterial:null;for(let j=0,yt=T.length;j<yt;j++){const Nt=T[j],{object:St,geometry:Pt,group:Gt}=Nt;let Xt=Nt.material;Xt.allowOverride===!0&&Y!==null&&(Xt=Y),St.layers.test(J.layers)&&uc(St,F,J,Pt,Xt,Gt)}}function uc(T,F,J,Y,j,yt){D!==null&&j.isNodeMaterial&&D.setObject(T,j),T.onBeforeRender(C,F,J,Y,j,yt),T.modelViewMatrix.multiplyMatrices(J.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),j.onBeforeRender(C,F,J,Y,T,yt),j.transparent===!0&&j.side===Pi&&j.forceSinglePass===!1?(j.side=Di,j.needsUpdate=!0,C.renderBufferDirect(J,F,Y,j,T,yt),j.side=ms,j.needsUpdate=!0,C.renderBufferDirect(J,F,Y,j,T,yt),j.side=Pi):C.renderBufferDirect(J,F,Y,j,T,yt),T.onAfterRender(C,F,J,Y,j,yt)}function dc(T){let F=0;for(const J of T)J.texture!==null&&F++;return F}function js(T,F,J){F.isScene!==!0&&(F=Je);const Y=ft.get(T),j=M.state.lights,yt=M.state.shadowsArray,Nt=j.state.version,St=Q.getParameters(T,j.state,yt,F,J,M.state.lightProbeGridArray),Pt=Q.getProgramCacheKey(St);let Gt=Y.programs;Y.environment=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?F.environment:null,Y.fog=F.fog;const Xt=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap;Y.envMap=A.get(T.envMap||Y.environment,Xt),Y.envMapRotation=Y.environment!==null&&T.envMap===null?F.environmentRotation:T.envMapRotation,Gt===void 0&&(T.addEventListener("dispose",te),Gt=new Map,Y.programs=Gt,Y.programVariants=new Map);let ae=Gt.get(Pt);if(ae!==void 0){if(Y.currentProgram===ae&&Y.lightsStateVersion===Nt)return pc(T,St),ae}else St.uniforms=Q.getUniforms(T),D!==null&&T.isNodeMaterial&&D.build(T,J,St),T.onBeforeCompile(St,C),ae=Q.acquireProgram(St,Pt),Gt.set(Pt,ae),Y.uniforms=St.uniforms;const Ft=Y.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Ft.clippingPlanes=tt.uniform),pc(T,St),Y.needsLights=gd(T),Y.lightsStateVersion=Nt,Y.needsLights&&(Ft.ambientLightColor.value=j.state.ambient,Ft.sunLights.value=j.state.sun,Ft.sunLightShadows.value=j.state.sunShadow,Ft.directionalLights.value=j.state.directional,Ft.directionalLightShadows.value=j.state.directionalShadow,Ft.spotLights.value=j.state.spot,Ft.spotLightShadows.value=j.state.spotShadow,Ft.rectAreaLights.value=j.state.rectArea,Ft.ltc_1.value=j.state.rectAreaLTC1,Ft.ltc_2.value=j.state.rectAreaLTC2,Ft.pointLights.value=j.state.point,Ft.pointLightShadows.value=j.state.pointShadow,Ft.hemisphereLights.value=j.state.hemi,Ft.sunShadowMatrix.value=j.state.sunShadowMatrix,Ft.sunShadowCascade.value=j.state.sunShadowCascade,Ft.directionalShadowMatrix.value=j.state.directionalShadowMatrix,Ft.spotLightMatrix.value=j.state.spotLightMatrix,Ft.spotLightMap.value=j.state.spotLightMap,Ft.pointShadowMatrix.value=j.state.pointShadowMatrix),Y.numLightProbeGrids=dc(M.state.lightProbeGridArray),Y.currentProgram=ae,Y.uniformsList=null,ae}function fd(T,F,J,Y,j){const yt=ft.get(T),Nt=yt.currentProgram.id+","+Y+","+j;let St=yt.programVariants.get(Nt);return St===void 0?(St=js(T,F,J),yt.programVariants.set(Nt,St)):(yt.currentProgram=St,yt.uniformsList=null,yt.outputColorSpace=Y,yt.toneMapping=j),St}function fc(T){if(T.uniformsList===null){const F=T.currentProgram.getUniforms();T.uniformsList=yo.seqWithValue(F.seq,T.uniforms)}return T.uniformsList}function pc(T,F){const J=ft.get(T);J.outputColorSpace=F.outputColorSpace,J.batching=F.batching,J.batchingColor=F.batchingColor,J.instancing=F.instancing,J.instancingColor=F.instancingColor,J.instancingMorph=F.instancingMorph,J.skinning=F.skinning,J.morphTargets=F.morphTargets,J.morphNormals=F.morphNormals,J.morphColors=F.morphColors,J.morphTargetsCount=F.morphTargetsCount,J.numClippingPlanes=F.numClippingPlanes,J.numIntersection=F.numClipIntersection,J.vertexAlphas=F.vertexAlphas,J.vertexTangents=F.vertexTangents,J.toneMapping=F.toneMapping}function pd(T,F,J,Y,j){F.isScene!==!0&&(F=Je),zt.resetTextureUnits();const yt=F.fog,Nt=Y.isMeshStandardMaterial||Y.isMeshLambertMaterial||Y.isMeshPhongMaterial?F.environment:null,St=U===null?C.outputColorSpace:U.isXRRenderTarget===!0?U.texture.colorSpace:ce.workingColorSpace,Pt=Y.isMeshStandardMaterial||Y.isMeshLambertMaterial&&!Y.envMap||Y.isMeshPhongMaterial&&!Y.envMap,Gt=A.get(Y.envMap||Nt,Pt),Xt=Y.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,ae=!!J.attributes.tangent&&(!!Y.normalMap||Y.anisotropy>0),Ft=!!J.morphAttributes.position,se=!!J.morphAttributes.normal,Ue=!!J.morphAttributes.color;let Te=xn;Y.toneMapped&&(U===null||U.isXRRenderTarget===!0)&&(Te=C.toneMapping);const Se=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,mi=Se!==void 0?Se.length:0,Ut=ft.get(Y),Si=M.state.lights;if(ve===!0&&(Ze===!0||T!==nt)){const Ce=T===nt&&Y.id===B;tt.setState(Y,T,Ce)}let me=!1,ts=!1;Y.version===Ut.__version?Ut.needsLights&&Ut.lightsStateVersion!==Si.state.version||j.isBatchedMesh&&Ut.batching===!1||!j.isBatchedMesh&&Ut.batching===!0||j.isBatchedMesh&&Ut.batchingColor===!0&&j._colorsTexture===null||j.isBatchedMesh&&Ut.batchingColor===!1&&j._colorsTexture!==null||j.isInstancedMesh&&Ut.instancing===!1||!j.isInstancedMesh&&Ut.instancing===!0||j.isSkinnedMesh&&Ut.skinning===!1||!j.isSkinnedMesh&&Ut.skinning===!0||j.isInstancedMesh&&Ut.instancingColor===!0&&j.instanceColor===null||j.isInstancedMesh&&Ut.instancingColor===!1&&j.instanceColor!==null||j.isInstancedMesh&&Ut.instancingMorph===!0&&j.morphTexture===null||j.isInstancedMesh&&Ut.instancingMorph===!1&&j.morphTexture!==null||Ut.envMap!==Gt||Y.fog===!0&&Ut.fog!==yt||Ut.numClippingPlanes!==void 0&&(Ut.numClippingPlanes!==tt.numPlanes||Ut.numIntersection!==tt.numIntersection)||Ut.vertexAlphas!==Xt||Ut.vertexTangents!==ae||Ut.morphTargets!==Ft||Ut.morphNormals!==se||Ut.morphColors!==Ue||Ut.morphTargetsCount!==mi||Ut.numLightProbeGrids!==dc(M.state.lightProbeGridArray)?me=!0:(Ut.outputColorSpace!==St||Ut.toneMapping!==Te)&&(ts=!0):(me=!0,Ut.__version=Y.version);let gi=Ut.currentProgram;(me===!0||ts===!0)&&(gi=ts===!0?fd(Y,F,j,St,Te):js(Y,F,j),D&&Y.isNodeMaterial&&D.onUpdateProgram(Y,gi,Ut));let Ca=!1,Fn=!1,es=!1;const de=gi.getUniforms(),ai=Ut.uniforms;if($.useProgram(gi.program)&&(Ca=!0,Fn=!0,es=!0),Y.id!==B&&(B=Y.id,Fn=!0),Ca||nt!==T){$.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),de.setValue(V,"projectionMatrix",T.projectionMatrix),de.setValue(V,"viewMatrix",T.matrixWorldInverse);const Qe=de.map.cameraPosition;Qe!==void 0&&Qe.setValue(V,yi.setFromMatrixPosition(T.matrixWorld)),ot.logarithmicDepthBuffer&&de.setValue(V,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(Y.isMeshPhongMaterial||Y.isMeshToonMaterial||Y.isMeshLambertMaterial||Y.isMeshBasicMaterial||Y.isMeshStandardMaterial||Y.isShaderMaterial)&&de.setValue(V,"isOrthographic",T.isOrthographicCamera===!0),nt!==T&&(nt=T,Fn=!0,es=!0)}if(Ut.needsLights&&(Si.state.sunShadowMap.length>0&&de.setValue(V,"sunShadowMap",Si.state.sunShadowMap,zt),Si.state.directionalShadowMap.length>0&&de.setValue(V,"directionalShadowMap",Si.state.directionalShadowMap,zt),Si.state.spotShadowMap.length>0&&de.setValue(V,"spotShadowMap",Si.state.spotShadowMap,zt),Si.state.pointShadowMap.length>0&&de.setValue(V,"pointShadowMap",Si.state.pointShadowMap,zt)),j.isSkinnedMesh){de.setOptional(V,j,"bindMatrix"),de.setOptional(V,j,"bindMatrixInverse");const Ce=j.skeleton;Ce&&(Ce.boneTexture===null&&Ce.computeBoneTexture(),de.setValue(V,"boneTexture",Ce.boneTexture,zt))}j.isBatchedMesh&&(de.setOptional(V,j,"batchingTexture"),de.setValue(V,"batchingTexture",j._matricesTexture,zt),de.setOptional(V,j,"batchingIdTexture"),de.setValue(V,"batchingIdTexture",j._indirectTexture,zt),de.setOptional(V,j,"batchingColorTexture"),j._colorsTexture!==null&&de.setValue(V,"batchingColorTexture",j._colorsTexture,zt));const $i=J.morphAttributes;if(($i.position!==void 0||$i.normal!==void 0||$i.color!==void 0)&&L.update(j,J,gi),(Fn||Ut.receiveShadow!==j.receiveShadow)&&(Ut.receiveShadow=j.receiveShadow,de.setValue(V,"receiveShadow",j.receiveShadow)),(Y.isMeshStandardMaterial||Y.isMeshLambertMaterial||Y.isMeshPhongMaterial)&&Y.envMap===null&&F.environment!==null&&(ai.envMapIntensity.value=F.environmentIntensity),ai.dfgLUT!==void 0&&(ai.dfgLUT.value=z1()),Fn){if(de.setValue(V,"toneMappingExposure",C.toneMappingExposure),Ut.needsLights&&md(ai,es),yt&&Y.fog===!0&&lt.refreshFogUniforms(ai,yt),lt.refreshMaterialUniforms(ai,Y,dt,Mt,M.state.transmissionRenderTarget[T.id]),Ut.needsLights&&Ut.numLightProbeGrids>0){const Ce=w;let Qe=0;for(const rn of M.state.lightProbeGridArray)rn.texture!==null&&(Ce.textures[Qe]=rn.texture,Ce.min[Qe]=rn.boundingBox.min,Ce.max[Qe]=rn.boundingBox.max,Ce.resolution[Qe]=rn.resolution,Ce.intensity[Qe]=rn.intensity,Qe++);for(const rn in Ce)Ce[rn].length=Qe;ai.probesSH.value=Ce.textures,ai.probesMin.value=Ce.min,ai.probesMax.value=Ce.max,ai.probesResolution.value=Ce.resolution,ai.probesIntensity.value=Ce.intensity}yo.upload(V,fc(Ut),ai,zt)}if(Y.isShaderMaterial&&Y.uniformsNeedUpdate===!0&&(yo.upload(V,fc(Ut),ai,zt),Y.uniformsNeedUpdate=!1),Y.isSpriteMaterial&&de.setValue(V,"center",j.center),de.setValue(V,"modelViewMatrix",j.modelViewMatrix),de.setValue(V,"normalMatrix",j.normalMatrix),de.setValue(V,"modelMatrix",j.matrixWorld),Y.uniformsGroups!==void 0){const Ce=Y.uniformsGroups;for(let Qe=0,rn=Ce.length;Qe<rn;Qe++){const gc=Ce[Qe];At.update(gc,gi),At.bind(gc,gi)}}return gi}function md(T,F){T.ambientLightColor.needsUpdate=F,T.sunLights.needsUpdate=F,T.sunLightShadows.needsUpdate=F,T.directionalLights.needsUpdate=F,T.directionalLightShadows.needsUpdate=F,T.pointLights.needsUpdate=F,T.pointLightShadows.needsUpdate=F,T.spotLights.needsUpdate=F,T.spotLightShadows.needsUpdate=F,T.rectAreaLights.needsUpdate=F,T.hemisphereLights.needsUpdate=F}function gd(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return q},this.getActiveMipmapLevel=function(){return N},this.getRenderTarget=function(){return U},this.setRenderTargetTextures=function(T,F,J){const Y=ft.get(T);Y.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,Y.__autoAllocateDepthBuffer===!1&&(Y.__useRenderToTexture=!1),ft.get(T.texture).__webglTexture=F,ft.get(T.depthTexture).__webglTexture=Y.__autoAllocateDepthBuffer?void 0:J,Y.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,F){const J=ft.get(T);J.__webglFramebuffer=F,J.__useDefaultFramebuffer=F===void 0},this.setRenderTarget=function(T,F=0,J=0){U=T,q=F,N=J;let Y=null,j=!1,yt=!1;if(T){const St=ft.get(T);if(St.__useDefaultFramebuffer!==void 0){$.bindFramebuffer(V.FRAMEBUFFER,St.__webglFramebuffer),mt.copy(T.viewport),rt.copy(T.scissor),G=T.scissorTest,$.viewport(mt),$.scissor(rt),$.setScissorTest(G),B=-1;return}else if(St.__webglFramebuffer===void 0)zt.setupRenderTarget(T);else if(St.__hasExternalTextures)zt.rebindTextures(T,ft.get(T.texture).__webglTexture,ft.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){const Xt=T.depthTexture;if(St.__boundDepthTexture!==Xt){if(Xt!==null&&ft.has(Xt)&&(T.width!==Xt.image.width||T.height!==Xt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");zt.setupDepthRenderbuffer(T)}}const Pt=T.texture;(Pt.isData3DTexture||Pt.isDataArrayTexture||Pt.isCompressedArrayTexture)&&(yt=!0);const Gt=ft.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Gt[F])?Y=Gt[F][J]:Y=Gt[F],j=!0):T.samples>0&&zt.useMultisampledRTT(T)===!1?Y=ft.get(T).__webglMultisampledFramebuffer:Array.isArray(Gt)?Y=Gt[J]:Y=Gt,mt.copy(T.viewport),rt.copy(T.scissor),G=T.scissorTest}else mt.copy(Lt).multiplyScalar(dt).round(),rt.copy(Vt).multiplyScalar(dt).round(),G=bt;if(J!==0&&(Y=R),$.bindFramebuffer(V.FRAMEBUFFER,Y)&&$.drawBuffers(T,Y),$.viewport(mt),$.scissor(rt),$.setScissorTest(G),j){const St=ft.get(T.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_CUBE_MAP_POSITIVE_X+F,St.__webglTexture,J)}else if(yt){const St=F;for(let Pt=0;Pt<T.textures.length;Pt++){const Gt=ft.get(T.textures[Pt]);V.framebufferTextureLayer(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0+Pt,Gt.__webglTexture,J,St)}}else if(T!==null&&J!==0){const St=ft.get(T.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,St.__webglTexture,J)}B=-1};function mc(T){const F=ft.get(T);return(F.__readFormat!==T.format||F.__readType!==T.type)&&(F.__readFormat=T.format,F.__readType=T.type,F.__formatReadable=ot.textureFormatReadable(T.format),F.__typeReadable=ot.textureTypeReadable(T.type)),F}this.readRenderTargetPixels=function(T,F,J,Y,j,yt,Nt,St=0){if(!(T&&T.isWebGLRenderTarget)){ge("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Pt=ft.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Nt!==void 0&&(Pt=Pt[Nt]),Array.isArray(Pt)&&(Pt=Pt[0]),Pt){const Gt=$.getBoundFramebuffer(V.READ_FRAMEBUFFER);$.bindFramebuffer(V.READ_FRAMEBUFFER,Pt);try{const Xt=T.textures[St],ae=Xt.format,Ft=Xt.type;T.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+St);const se=mc(Xt);if(se.__formatReadable===!1){ge("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(se.__typeReadable===!1){ge("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=T.width-Y&&J>=0&&J<=T.height-j&&V.readPixels(F,J,Y,j,_t.convert(ae),_t.convert(Ft),yt)}finally{$.bindFramebuffer(V.READ_FRAMEBUFFER,Gt)}}},this.readRenderTargetPixelsAsync=async function(T,F,J,Y,j,yt,Nt,St=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Pt=ft.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Nt!==void 0&&(Pt=Pt[Nt]),Array.isArray(Pt)&&(Pt=Pt[0]),Pt)if(F>=0&&F<=T.width-Y&&J>=0&&J<=T.height-j){const Gt=$.getBoundFramebuffer(V.READ_FRAMEBUFFER);$.bindFramebuffer(V.READ_FRAMEBUFFER,Pt);const Xt=T.textures[St],ae=Xt.format,Ft=Xt.type;T.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+St);const se=mc(Xt);if(se.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(se.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Ue=V.createBuffer();V.bindBuffer(V.PIXEL_PACK_BUFFER,Ue),V.bufferData(V.PIXEL_PACK_BUFFER,yt.byteLength,V.STREAM_READ),V.readPixels(F,J,Y,j,_t.convert(ae),_t.convert(Ft),0),V.bindBuffer(V.PIXEL_PACK_BUFFER,null),$.bindFramebuffer(V.READ_FRAMEBUFFER,Gt);const Te=V.fenceSync(V.SYNC_GPU_COMMANDS_COMPLETE,0);return V.flush(),await Jd(V,Te,4),V.bindBuffer(V.PIXEL_PACK_BUFFER,Ue),V.getBufferSubData(V.PIXEL_PACK_BUFFER,0,yt),V.bindBuffer(V.PIXEL_PACK_BUFFER,null),V.deleteBuffer(Ue),V.deleteSync(Te),yt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,F=null,J=0){const Y=Math.pow(2,-J),j=Math.floor(T.image.width*Y),yt=Math.floor(T.image.height*Y),Nt=F!==null?F.x:0,St=F!==null?F.y:0;zt.setTexture2D(T,0),$.activeTexture(V.TEXTURE0),V.copyTexSubImage2D(V.TEXTURE_2D,J,0,0,Nt,St,j,yt),$.unbindTexture()},this.copyTextureToTexture=function(T,F,J=null,Y=null,j=0,yt=0){let Nt,St,Pt,Gt,Xt,ae,Ft,se,Ue;const Te=T.isCompressedTexture?T.mipmaps[yt]:T.image;if(J!==null)Nt=J.max.x-J.min.x,St=J.max.y-J.min.y,Pt=J.isBox3?J.max.z-J.min.z:1,Gt=J.min.x,Xt=J.min.y,ae=J.isBox3?J.min.z:0;else{const de=Math.pow(2,-j);Nt=Math.floor(T.width*de),St=Math.floor(T.height*de),T.isDataArrayTexture?Pt=Te.depth:T.isData3DTexture?Pt=Math.floor(Te.depth*de):Pt=1,Gt=0,Xt=0,ae=0}Y!==null?(Ft=Y.x,se=Y.y,Ue=Y.z):(Ft=0,se=0,Ue=0);const Se=_t.convert(F.format),mi=_t.convert(F.type);let Ut;F.isData3DTexture?(zt.setTexture3D(F,0),Ut=V.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(zt.setTexture2DArray(F,0),Ut=V.TEXTURE_2D_ARRAY):(zt.setTexture2D(F,0),Ut=V.TEXTURE_2D),$.activeTexture(V.TEXTURE0),$.pixelStorei(V.UNPACK_FLIP_Y_WEBGL,F.flipY),$.pixelStorei(V.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),$.pixelStorei(V.UNPACK_ALIGNMENT,F.unpackAlignment);const Si=$.getParameter(V.UNPACK_ROW_LENGTH),me=$.getParameter(V.UNPACK_IMAGE_HEIGHT),ts=$.getParameter(V.UNPACK_SKIP_PIXELS),gi=$.getParameter(V.UNPACK_SKIP_ROWS),Ca=$.getParameter(V.UNPACK_SKIP_IMAGES);$.pixelStorei(V.UNPACK_ROW_LENGTH,Te.width),$.pixelStorei(V.UNPACK_IMAGE_HEIGHT,Te.height),$.pixelStorei(V.UNPACK_SKIP_PIXELS,Gt),$.pixelStorei(V.UNPACK_SKIP_ROWS,Xt),$.pixelStorei(V.UNPACK_SKIP_IMAGES,ae);const Fn=T.isDataArrayTexture||T.isData3DTexture,es=F.isDataArrayTexture||F.isData3DTexture;if(T.isDepthTexture){const de=ft.get(T),ai=ft.get(F),$i=ft.get(de.__renderTarget),Ce=ft.get(ai.__renderTarget);$.bindFramebuffer(V.READ_FRAMEBUFFER,$i.__webglFramebuffer),$.bindFramebuffer(V.DRAW_FRAMEBUFFER,Ce.__webglFramebuffer);for(let Qe=0;Qe<Pt;Qe++)Fn&&(V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,ft.get(T).__webglTexture,j,ae+Qe),V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,ft.get(F).__webglTexture,yt,Ue+Qe)),V.blitFramebuffer(Gt,Xt,Gt+Nt,Xt+St,Ft,se,Ft+Nt,se+St,V.DEPTH_BUFFER_BIT,V.NEAREST);$.bindFramebuffer(V.READ_FRAMEBUFFER,null),$.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else if(j!==0||T.isRenderTargetTexture||ft.has(T)){const de=ft.get(T),ai=ft.get(F);$.bindFramebuffer(V.READ_FRAMEBUFFER,P),$.bindFramebuffer(V.DRAW_FRAMEBUFFER,I);for(let $i=0;$i<Pt;$i++)Fn?V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,de.__webglTexture,j,ae+$i):V.framebufferTexture2D(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,de.__webglTexture,j),es?V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,ai.__webglTexture,yt,Ue+$i):V.framebufferTexture2D(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,ai.__webglTexture,yt),j!==0?V.blitFramebuffer(Gt,Xt,Gt+Nt,Xt+St,Ft,se,Ft+Nt,se+St,V.COLOR_BUFFER_BIT,V.NEAREST):es?V.copyTexSubImage3D(Ut,yt,Ft,se,Ue+$i,Gt,Xt,Nt,St):V.copyTexSubImage2D(Ut,yt,Ft,se,Gt,Xt,Nt,St);$.bindFramebuffer(V.READ_FRAMEBUFFER,null),$.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else es?T.isDataTexture||T.isData3DTexture?V.texSubImage3D(Ut,yt,Ft,se,Ue,Nt,St,Pt,Se,mi,Te.data):F.isCompressedArrayTexture?V.compressedTexSubImage3D(Ut,yt,Ft,se,Ue,Te.width,Te.height,Pt,Se,Te.data):V.texSubImage3D(Ut,yt,Ft,se,Ue,Nt,St,Pt,Se,mi,Te):T.isDataTexture?V.texSubImage2D(V.TEXTURE_2D,yt,Ft,se,Nt,St,Se,mi,Te.data):T.isCompressedTexture?V.compressedTexSubImage2D(V.TEXTURE_2D,yt,Ft,se,Te.width,Te.height,Se,Te.data):V.texSubImage2D(V.TEXTURE_2D,yt,Ft,se,Nt,St,Se,mi,Te);$.pixelStorei(V.UNPACK_ROW_LENGTH,Si),$.pixelStorei(V.UNPACK_IMAGE_HEIGHT,me),$.pixelStorei(V.UNPACK_SKIP_PIXELS,ts),$.pixelStorei(V.UNPACK_SKIP_ROWS,gi),$.pixelStorei(V.UNPACK_SKIP_IMAGES,Ca),yt===0&&F.generateMipmaps===!0&&F.mipmapsAutoUpdate===!0&&V.generateMipmap(Ut),$.unbindTexture()},this.initRenderTarget=function(T){ft.get(T).__webglFramebuffer===void 0&&zt.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?zt.setTextureCube(T,0):T.isData3DTexture?zt.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?zt.setTexture2DArray(T,0):zt.setTexture2D(T,0),$.unbindTexture()},this.resetState=function(){q=0,N=0,U=null,$.reset(),Et.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return an}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=ce._getDrawingBufferColorSpace(t),e.unpackColorSpace=ce._getUnpackColorSpace()}}const hi={mobile:/iPhone|iPad|Android|Mobile/i.test(navigator.userAgent)||navigator.maxTouchPoints>1&&/Mac/.test(navigator.userAgent)},Sh=new URLSearchParams(location.search);function I1(i){const t=Sh.get("q")?+Sh.get("q"):hi.mobile?1:2;return Object.assign(hi,[{px:6e5,grass:.35,sN:1024,sF:2048,msaa:0,lod:42,view:420},{px:105e4,grass:.62,sN:1536,sF:2048,msaa:4,lod:62,view:650},{px:22e5,grass:1,sN:2048,sF:4096,msaa:4,lod:100,view:900}][t]),hi.level=t,hi}const Us=(i,t,e)=>new fe(i,t,e),Ht={uTime:{value:0},uSun:{value:new W(-.9,.3,.3).normalize()},uSunC:{value:Us(3,2.2,1.3)},uSky:{value:Us(.4,.5,.7)},uGnd:{value:Us(.3,.25,.15)},uFogA:{value:Us(.5,.62,.78)},uFogB:{value:Us(1.3,.95,.6)},uFogD:{value:.0032},uFogH:{value:.5},uZen:{value:Us(.16,.3,.6)},uShN:{value:null},uShF:{value:null},uMN:{value:new Yt},uMF:{value:new Yt},uShT:{value:new ne(1/2048,1/4096)},uCam:{value:new W},uNight:{value:0},uWind:{value:1},uLamp:{value:Array.from({length:6},()=>new he(0,-999,0,0))},uPush:{value:Array.from({length:6},()=>new he(0,-999,0,0))}},ma=(i={})=>Object.assign({},Ht,i),ga=`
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
`;function De(i={}){return new Mi({glslVersion:sn,side:Pi,uniforms:ma({uBlush:{value:0},uFlash:{value:new he(1,1,1,0)},uWet:{value:0},uFade:{value:1},uFill:{value:0},...i.uniforms||{}}),defines:i.defines||{},vertexShader:`#include <common>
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
 ${i.v||""} vec4 w=M*vec4(transformed,1.); ${i.vw||""} vW=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }`,fragmentShader:ga+`in vec3 vC; in vec4 vM; in vec3 vW; in vec3 vP; out vec4 oC; uniform float uBlush,uWet,uFade,uFill; uniform vec4 uFlash; ${i.fp||""}
void main(){ if(uFade<.99&&h21(floor(gl_FragCoord.xy))>uFade) discard; vec3 n=flatN(vW); vec3 c=vC; ${i.f||""} float g=vn3(vP*${i.ns||"26."})*.6+vn3(vP*${i.ns||"26."}*2.7)*.4; c*=.90+.20*g; c=mix(c,vec3(.62,.045,.03),vM.z*uBlush);
 float sh=shadowAt(vW,n); vec3 L=light(vW,n,vM.w,sh,${i.wrap||".12"}); vec3 r=c*L; vec3 v=normalize(uCam-vW),hv=normalize(v+uSun); r+=vM.x*(pow(max(0.,dot(n,hv)),46.)*uSunC*sh*1.2+pow(max(0.,dot(reflect(-v,n),normalize(vec3(.3,1.,.2)))),12.)*uSky*.6); r+=c*vM.y*3.2; if(uFill>0.){ float nv=max(0.,dot(n,v)); r+=uFill*(1.-uNight*.6)*(c*vec3(.42,.44,.50)*nv+vec3(.030,.036,.052)*(pow(1.-nv,2.)+.35*max(0.,n.y))); } r=mix(r,uFlash.rgb,uFlash.a); ${i.fe||""} oC=outC(r,vW); }`})}const Ou={zlata:{az:196,el:24,sun:[3.3,2.25,1.25],sky:[.4,.54,.86],gnd:[.34,.27,.16],fa:[.33,.53,.8],fb:[1.3,.86,.46],zen:[.07,.22,.6],fog:.0019,night:0,ex:.86},den:{az:205,el:47,sun:[3,2.75,2.3],sky:[.5,.66,.92],gnd:[.32,.32,.2],fa:[.56,.72,.9],fb:[.95,.95,.88],zen:[.13,.36,.78],fog:.0014,night:0,ex:.8},noc:{az:230,el:32,sun:[.3,.42,.78],sky:[.1,.15,.32],gnd:[.05,.05,.08],fa:[.07,.11,.24],fb:[.22,.26,.44],zen:[.02,.035,.1],fog:.003,night:1,ex:1.5}};class N1{constructor(t){const e=this.r=new D1({canvas:t,antialias:!1,powerPreference:"high-performance",stencil:!1,depth:!1,alpha:!0,premultipliedAlpha:!0});e.outputColorSpace=Ea,e.toneMapping=xn,e.autoClear=!1,e.info.autoReset=!1,e.shadowMap.enabled=!1,this.scene=new lr,this.cam=new Gi(55,1,.1,4e3);const n=u=>{const d=new zi(u,u,{minFilter:ke,magFilter:ke});return d.depthTexture=new Ms(u,u,on),d.depthTexture.compareFunction=Hl,d.depthTexture.minFilter=d.depthTexture.magFilter=je,d};this.rtN=n(hi.sN),this.rtF=n(Math.min(hi.sF,e.capabilities.maxTextureSize)),Ht.uShN.value=this.rtN.depthTexture,Ht.uShF.value=this.rtF.depthTexture,Ht.uShT.value.set(1/hi.sN,1/this.rtF.width),this.camN=new bo(-1,1,1,-1,0,1),this.camF=new bo(-1,1,1,-1,0,1),this.depthMat=new Mu({colorWrite:!1,side:Pi,polygonOffset:!0,polygonOffsetFactor:1.5,polygonOffsetUnits:3}),this.fsCam=new bo(-1,1,1,-1,0,1),this.fsq=new ye(new Fi().setAttribute("position",new Ie(new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),3)),null),this.fsq.frustumCulled=!1,this.fss=new lr,this.fss.add(this.fsq);const s="out vec2 vUv; void main(){ vUv=position.xy*.5+.5; gl_Position=vec4(position.xy,0.,1.); }",a="precision highp float; in vec2 vUv; out vec4 o;",o=(u,d)=>new Mi({glslVersion:sn,vertexShader:s,fragmentShader:a+u,uniforms:d,depthTest:!1,depthWrite:!1}),r=u=>({value:u}),l=()=>r(null),c=()=>r(new ne),h="uniform vec4 dof; float coc(float a){ float d=(1./max(a,1e-4)-1.)/.05; return clamp((d-dof.x)/dof.y,0.,1.)*dof.z; }";this.dof=r(new he(26,150,.8,0)),this.mDown=o(h+"uniform sampler2D t; uniform vec2 px; void main(){ vec4 s=vec4(0.); for(int i=0;i<4;i++){ vec4 a=texture(t,vUv+px*vec2(i%2==0?-1.:1.,i<2?-1.:1.)); float w=coc(a.a)+.004; s+=vec4(min(a.rgb,vec3(9.))*w,w); } o=s*.25; }",{t:l(),px:c(),dof:this.dof}),this.mBright=o("uniform sampler2D t; uniform vec2 px; void main(){ vec4 s=vec4(0.); for(int i=0;i<4;i++) s+=texture(t,vUv+px*vec2(i%2==0?-1.:1.,i<2?-1.:1.))*.25; vec3 k=min(s.rgb,vec3(10.)); float l=max(k.r,max(k.g,k.b)); o=vec4(k*smoothstep(1.0,2.6,l),1.-smoothstep(.004,.03,s.a)); }",{t:l(),px:c()}),this.mBlur=o("uniform sampler2D t; uniform vec2 d; void main(){ vec4 c=texture(t,vUv)*.227; c+=(texture(t,vUv+d*1.385)+texture(t,vUv-d*1.385))*.316; c+=(texture(t,vUv+d*3.231)+texture(t,vUv-d*3.231))*.0703; o=c; }",{t:l(),d:c()}),this.mRays=o("uniform sampler2D t; uniform vec2 s; uniform float k; void main(){ vec2 d=(s-vUv)/14.; vec2 p=vUv+d*fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5453); float a=0.,w=1.; for(int i=0;i<13;i++){ a+=texture(t,p).a*w; w*=.93; p+=d; } vec2 q=(vUv-s)*vec2(1.6,1.); o=vec4(vec3(a/9.*k*exp(-dot(q,q)*2.4)),1.); }",{t:l(),s:c(),k:r(1)}),this.mFinal=o(h+`uniform sampler2D t,b1,b2,ry,f1,f2; uniform vec2 px,asp; uniform float tm,ex,drunk,trip,vig,fade,sat; uniform vec3 rc;
      vec3 tone(vec3 x){ x=max(vec3(0.),x); return clamp((x*(2.43*x+.05))/(x*(2.36*x+.62)+.14),0.,1.); }
      vec4 S(vec2 u){ return texture(t,u); }
      void main(){ vec2 u=vUv; float n=fract(sin(dot(gl_FragCoord.xy+tm*61.,vec2(12.9898,78.233)))*43758.5453);
        if(drunk>.01||trip>.01){ float w=drunk*.011+trip*.018; u+=vec2(sin(u.y*7.+tm*1.7),cos(u.x*6.+tm*1.3))*w; u=.5+(u-.5)*(1.-.06*trip*sin(tm*2.)-.02*drunk); }
        vec4 a=S(u); vec3 c=a.rgb; float k=coc(a.a); vec4 q1=texture(f1,u),q2=texture(f2,u); c=mix(c,q1.rgb/max(q1.a,1e-4),smoothstep(.0,.45,k)); c=mix(c,q2.rgb/max(q2.a,1e-4),smoothstep(.4,1.,k));
        if(drunk>.05){ vec2 o2=vec2(sin(tm*.9),cos(tm*.7)*.5)*.024*drunk; c=mix(c,S(u+o2).rgb,.42*min(1.,drunk*1.4)); }
        c+=texture(b1,u).rgb*.16+texture(b2,u).rgb*.24; c+=texture(ry,u).r*rc;
        if(trip>.01){ float g=tm*.8+u.x*2.5; vec3 h=.5+.5*cos(g+vec3(0.,2.1,4.2)); c=mix(c,c*(.5+h*1.2),trip*.9); }
        c=tone(c*ex); float l=dot(c,vec3(.2126,.7152,.0722)); c=mix(vec3(l),c,sat); c+=vec3(-.012,.0,.022)*(1.-l)*(1.-l); c*=vec3(1.02,1.,.97); c=pow(clamp(c,0.,1.),vec3(1./2.2)); vec2 q=(vUv-.5)*asp; c*=1.-dot(q,q)*vig; c+=(n-.5)*.014; o=vec4(c*fade,1.); }`,{t:l(),b1:l(),b2:l(),ry:l(),f1:l(),f2:l(),px:c(),tm:r(0),ex:r(1),drunk:r(0),trip:r(0),vig:r(.62),fade:r(1),sat:r(1.05),rc:r(new fe(1,.8,.5)),asp:r(new ne(1,1)),dof:this.dof}),this.sun2=new W,this.scaleK=1,this.resize()}time(t){const e=Ou[t],n=e.az*Math.PI/180,s=e.el*Math.PI/180;Ht.uSun.value.set(Math.sin(n)*Math.cos(s),Math.sin(s),-Math.cos(n)*Math.cos(s)),Ht.uSunC.value.setRGB(...e.sun),Ht.uSky.value.setRGB(...e.sky),Ht.uGnd.value.setRGB(...e.gnd),Ht.uFogA.value.setRGB(...e.fa),Ht.uFogB.value.setRGB(...e.fb),Ht.uZen.value.setRGB(...e.zen),Ht.uFogD.value=e.fog,Ht.uNight.value=e.night,this.mFinal.uniforms.ex.value=e.ex,this.tod=t}pass(t,e){this.fsq.material=t,this.r.setRenderTarget(e),this.r.render(this.fss,this.fsCam)}resize(){const t=innerWidth,e=innerHeight,n=Math.min(devicePixelRatio||1,2.5),s=Math.round(t*n),a=Math.round(e*n);this.r.setPixelRatio(1),this.r.setSize(s,a,!1);const o=Math.min(1,Math.sqrt(hi.px*this.scaleK/(s*a))),r=Math.max(320,Math.round(s*o)),l=Math.max(200,Math.round(a*o)),c={type:qi,format:Ui,minFilter:je,magFilter:je,depthBuffer:!1,generateMipmaps:!1};["rt","q1","q2","e1","e2","ry","f1","ft","f2","g2"].forEach(u=>this[u]&&this[u].dispose()),this.rt=new zi(r,l,{...c,depthBuffer:!0,samples:hi.msaa});const h=u=>new zi(Math.max(8,r/u|0),Math.max(8,l/u|0),c);this.q1=h(4),this.q2=h(4),this.e1=h(10),this.e2=h(10),this.ry=h(6),this.f1=h(3),this.ft=h(3),this.f2=h(7),this.g2=h(7),this.cam.aspect=t/e,this.baseFov=t>e?52:66,this.cam.fov=this.baseFov,this.cam.updateProjectionMatrix(),this.W=r,this.H=l,this.mFinal.uniforms.asp.value.set(Math.min(1,t/e)*1.1,Math.min(1,e/t)*1.1)}aim(t,e,n,s,a,o){const r=Ht.uSun.value;t.left=-n,t.right=n,t.top=s,t.bottom=-s,t.near=0,t.far=a*2,t.up.set(0,1,0),t.position.copy(e).addScaledVector(r,a),t.lookAt(e),t.updateMatrixWorld(!0);const l=2*n/o.width,c=2*s/o.width,h=new W(1,0,0).applyQuaternion(t.quaternion),u=new W(0,1,0).applyQuaternion(t.quaternion),d=new W().applyMatrix4(t.matrixWorldInverse);t.position.addScaledVector(h,(d.x%l+l)%l).addScaledVector(u,(d.y%c+c)%c),t.updateMatrixWorld(!0),t.matrixWorldInverse.copy(t.matrixWorld).invert(),t.updateProjectionMatrix()}shadow(t,e,n,s,a){const o=this.r;o.setRenderTarget(e),o.clear(!0,!0,!1),this.scene.overrideMaterial=this.depthMat,t.layers.set(s),o.render(this.scene,t),this.scene.overrideMaterial=null,t.layers.set(a),o.render(this.scene,t),n.value.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1).multiply(t.projectionMatrix).multiply(t.matrixWorldInverse)}thumb(t,e=160){const n=this.r,s=new lr,a=new Gi(26,1,.05,50),o=new Un().setFromObject(t),r=o.getSize(new W),l=o.getCenter(new W),c=Math.max(r.x,r.y,r.z)*.5*1.25;s.add(t);const h=c/Math.sin(13*Math.PI/180)*.92;a.position.set(l.x+h*.52,l.y+h*.42,l.z+h*.76),a.lookAt(l),a.updateMatrixWorld();const u=Ht.uCam.value.clone(),d=Ht.uFogD.value,p=Ht.uSun.value.clone(),x=Ht.uNight.value,v=Ht.uSunC.value.clone(),m=Ht.uSky.value.clone();Ht.uCam.value.copy(a.position),Ht.uFogD.value=0,Ht.uNight.value=0,Ht.uSun.value.set(.55,.75,.5).normalize(),Ht.uSunC.value.setRGB(2.6,2.4,2.1),Ht.uSky.value.setRGB(.6,.66,.8);const f=Ht.uMF.value.clone(),_=Ht.uMN.value.clone();Ht.uMF.value.makeTranslation(9,9,9),Ht.uMN.value.makeTranslation(9,9,9),this.rtT||=new zi(e,e,{type:qi,samples:4}),this.mTh||=new Mi({glslVersion:sn,vertexShader:"out vec2 vUv; void main(){ vUv=position.xy*.5+.5; gl_Position=vec4(position.xy,0.,1.); }",fragmentShader:"precision highp float; in vec2 vUv; out vec4 o; uniform sampler2D t; void main(){ vec4 a=texture(t,vUv); float k=clamp(a.a*1.6,0.,1.); vec3 c=a.rgb/max(k,.001); c=clamp((c*(2.43*c+.05))/(c*(2.36*c+.62)+.14),0.,1.); o=vec4(pow(c,vec3(1./2.2))*k,k); }",uniforms:{t:{value:null}},depthTest:!1,depthWrite:!1,blending:fs}),t.layers.enable(0),n.setRenderTarget(this.rtT),n.setClearColor(0,0),n.clear(!0,!0,!1),n.render(s,a);const b=n.domElement.width,w=n.domElement.height;this.mTh.uniforms.t.value=this.rtT.texture,n.setRenderTarget(null),n.setViewport(0,0,e,e),this.fsq.material=this.mTh,n.render(this.fss,this.fsCam);const E=document.createElement("canvas");return E.width=E.height=e,E.getContext("2d").drawImage(n.domElement,0,w-e,e,e,0,0,e,e),n.setViewport(0,0,b,w),Ht.uCam.value.copy(u),Ht.uFogD.value=d,Ht.uSun.value.copy(p),Ht.uNight.value=x,Ht.uSunC.value.copy(v),Ht.uSky.value.copy(m),Ht.uMF.value.copy(f),Ht.uMN.value.copy(_),s.remove(t),E.toDataURL("image/png")}farShadow(t,e,n){this.aim(this.camF,t,e,n,900,this.rtF),this.shadow(this.camF,this.rtF,Ht.uMF,4,5)}frame(t,e,n){const s=this.r;s.info.reset(),Ht.uTime.value+=e,this.cam.updateMatrixWorld(),Ht.uCam.value.setFromMatrixPosition(this.cam.matrixWorld);const a=new W(0,0,-1).applyQuaternion(this.cam.quaternion);a.y=0,a.normalize();const o=n.shExt||19;this.aim(this.camN,t.clone().addScaledVector(a,o*.42),o,o,70,this.rtN),this.shadow(this.camN,this.rtN,Ht.uMN,2,3),s.setRenderTarget(this.rt),s.setClearColor(0,0),s.clear(!0,!0,!1),this.cam.layers.set(0),s.render(this.scene,this.cam);const r=(p,x,v,m)=>{this.mBlur.uniforms.t.value=p.texture,this.mBlur.uniforms.d.value.set(v/p.width,m/p.height),this.pass(this.mBlur,x)},l=this.mDown.uniforms;l.t.value=this.rt.texture,l.px.value.set(.75/this.W,.75/this.H),this.pass(this.mDown,this.f1),r(this.f1,this.ft,1,0),r(this.ft,this.f1,0,1),r(this.f1,this.f2,1.5,0),r(this.f2,this.g2,0,1),r(this.g2,this.f2,1.9,0),r(this.f2,this.g2,0,1.9);const c=this.mBright.uniforms;c.t.value=this.rt.texture,c.px.value.set(1/this.W,1/this.H),this.pass(this.mBright,this.q1),this.sun2.copy(Ht.uSun.value).multiplyScalar(1e3).add(this.cam.position).project(this.cam);const h=this.sun2.z<1&&Math.abs(this.sun2.x)<1.7&&Math.abs(this.sun2.y)<1.8&&a.dot(Ht.uSun.value)>0,u=this.mRays.uniforms;u.t.value=this.q1.texture,u.s.value.set(this.sun2.x*.5+.5,this.sun2.y*.5+.5),u.k.value=h?.8:0,this.pass(this.mRays,this.ry),r(this.q1,this.q2,1,0),r(this.q2,this.q1,0,1),r(this.q1,this.e1,1.3,0),r(this.e1,this.e2,0,1.3),r(this.e2,this.e1,2.4,0),r(this.e1,this.e2,0,2.4);const d=this.mFinal.uniforms;d.t.value=this.rt.texture,d.b1.value=this.q1.texture,d.b2.value=this.e2.texture,d.ry.value=this.ry.texture,d.f1.value=this.f1.texture,d.f2.value=this.g2.texture,d.tm.value=Ht.uTime.value%100,d.drunk.value=n.drunk||0,d.trip.value=n.trip||0,d.fade.value=n.fade??1,d.rc.value.copy(Ht.uFogB.value).multiplyScalar(.24*(1-Ht.uNight.value*.7)),n.dof&&this.dof.value.set(...n.dof,0),this.pass(this.mFinal,null)}}const mn=i=>()=>{i|=0,i=i+1831565813|0;let t=Math.imul(i^i>>>15,1|i);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296},X=i=>{const t=typeof i=="number"?[(i>>16&255)/255,(i>>8&255)/255,(i&255)/255]:i;return typeof i=="number"?t.map(e=>e<=.04045?e/12.92:((e+.055)/1.055)**2.4):t},ii=(i,t,e)=>i.map((n,s)=>n+(t[s]-n)*e),jt=(i,t)=>i.map(e=>e*t),Bu=(i,t)=>[i[0]-t[0],i[1]-t[1],i[2]-t[2]],Xn=(i,t)=>[i[0]+t[0],i[1]+t[1],i[2]+t[2]],xa=(i,t)=>[i[0]*t,i[1]*t,i[2]*t],So=(i,t)=>[i[1]*t[2]-i[2]*t[1],i[2]*t[0]-i[0]*t[2],i[0]*t[1]-i[1]*t[0]],gn=i=>{const t=Math.hypot(...i)||1;return[i[0]/t,i[1]/t,i[2]/t]},wo=(i,t,e)=>[i[0]+(t[0]-i[0])*e,i[1]+(t[1]-i[1])*e,i[2]+(t[2]-i[2])*e],jl={sub:Bu,add:Xn,sc:xa,cr:So,nz:gn,lp:wo},U1=(()=>{const i=(1+Math.sqrt(5))/2,t=[[-1,i,0],[1,i,0],[-1,-i,0],[1,-i,0],[0,-1,i],[0,1,i],[0,-1,-i],[0,1,-i],[i,0,-1],[i,0,1],[-i,0,-1],[-i,0,1]].map(gn),n=[[0,11,5],[0,5,1],[0,1,7],[0,7,10],[0,10,11],[1,5,9],[5,11,4],[11,10,2],[10,7,6],[7,1,8],[3,9,4],[3,4,2],[3,2,6],[3,6,8],[3,8,9],[4,9,5],[2,4,11],[6,2,10],[8,6,7],[9,8,1]].map(a=>a.map(o=>t[o])),s=[];for(const[a,o,r]of n){const l=gn(wo(a,o,.5)),c=gn(wo(o,r,.5)),h=gn(wo(r,a,.5));s.push([a,l,h],[l,o,c],[h,c,r],[l,c,h])}return[n,s]})();class Hs{constructor(t=1,e=.1){this.p=[],this.c=[],this.m=[],this.si=[],this.sw=[],this.r=mn(t),this.jit=e,this.ao=1}col(t,e=1){const n=(1+(this.r()-.5)*2*this.jit)*e,s=(this.r()-.5)*this.jit*.5;return[Math.max(0,t[0]*n*(1+s)),Math.max(0,t[1]*n),Math.max(0,t[2]*n*(1-s))]}tri(t,e,n,s,a=[[0,1]],o=[0,0,0],r){const l=this.col(s),c=a[0]&&Array.isArray(a[0][0])?a:[a,a,a],h=r===void 0?[this.ao,this.ao,this.ao]:Array.isArray(r)?r:[r,r,r];[t,e,n].forEach((u,d)=>{this.p.push(...u),this.c.push(l[0],l[1],l[2],h[d]),this.m.push(o[0],o[1],o[2],0);const p=c[d];for(let x=0;x<4;x++)this.si.push(p[x]?p[x][0]:0),this.sw.push(p[x]?p[x][1]:0)})}quad(t,e,n,s,a,o,r,l,c){const h=o&&o[0]&&Array.isArray(o[0][0])?o:[o||[[0,1]],o||[[0,1]],o||[[0,1]],o||[[0,1]]],u=Array.isArray(l)?l:[l,l,l,l].map(d=>d===void 0?this.ao:d);c?(this.tri(t,e,s,a,[h[0],h[1],h[3]],r,[u[0],u[1],u[3]]),this.tri(e,n,s,a,[h[1],h[2],h[3]],r,[u[1],u[2],u[3]])):(this.tri(t,e,n,a,[h[0],h[1],h[2]],r,[u[0],u[1],u[2]]),this.tri(t,n,s,a,[h[0],h[2],h[3]],r,[u[0],u[2],u[3]]))}loft(t,e={}){const n=e.n||8,s=e.ph??.5,a=t.map((c,h)=>{const u=c.x||e.x||[1,0,0],d=c.z||e.z||[0,0,1],p=2/(c.e||e.e||2.3),x=[];for(let v=0;v<n;v++){const m=(v+s)/n*Math.PI*2+(c.rot||0),f=Math.sin(m),_=Math.cos(m);let b=Math.sign(f)*Math.abs(f)**p*c.r[0],w=Math.sign(_)*Math.abs(_)**p;w*=c.f?w>0?c.f[0]:c.f[1]:c.r[1];const E=1+(this.r()-.5)*(e.wob??.06);let M=[c.p[0]+u[0]*b*E+d[0]*w*E,c.p[1]+u[1]*b*E+d[1]*w*E,c.p[2]+u[2]*b*E+d[2]*w*E];e.mod&&(M=e.mod(M,h,v,m)||M),x.push(M)}return x}),o=typeof e.col=="function"?e.col:()=>e.col,r=typeof e.m=="function"?e.m:()=>e.m;for(let c=0;c<t.length-1;c++)for(let h=0;h<n;h++){if(e.skip&&e.skip(c,h))continue;const u=(h+1)%n,d=(h+.5+s)/n*Math.PI*2,p=o(c,h,d);p&&this.quad(a[c][h],a[c][u],a[c+1][u],a[c+1][h],p,[t[c].w,t[c].w,t[c+1].w,t[c+1].w],r(c,h,d),[t[c].ao??this.ao,t[c].ao??this.ao,t[c+1].ao??this.ao,t[c+1].ao??this.ao],c+h&1)}const l=(c,h)=>{const u=t[c],d=(h<0?e.c0:e.c1)||o(Math.max(0,Math.min(t.length-2,c)),0,0),p=u.cp||a[c].reduce((x,v)=>Xn(x,xa(v,1/n)),[0,0,0]);for(let x=0;x<n;x++)this.tri(p,a[c][x],a[c][(x+1)%n],d,u.w,r(c,x,0),u.ao)};return e.cap0&&l(0,-1),e.cap1&&l(t.length-1,1),a}ico(t,e,n,s=[[0,1]],a={}){const o=Array.isArray(e)?e:[e,e,e],r=a.q,l=typeof n=="function"?n:()=>n,c=d=>{const p=1+(a.wob?(u(d)-.5)*2*a.wob:0);let x=[d[0]*o[0]*p,d[1]*o[1]*p,d[2]*o[2]*p];if(r){const v=new W(...x).applyQuaternion(r);x=[v.x,v.y,v.z]}return Xn(t,x)},h=a.s||0,u=d=>{const p=Math.sin(d[0]*127.1+d[1]*311.7+d[2]*74.7+h*17.3)*43758.5453;return p-Math.floor(p)};for(const d of U1[a.d||0]){const p=gn(Xn(Xn(d[0],d[1]),d[2]));if(a.cut&&a.cut(p))continue;const x=l(p);x&&this.tri(c(d[0]),c(d[1]),c(d[2]),x,s,a.m,a.ao?d.map(a.ao):void 0)}}box(t,e,n,s=[[0,1]],a={}){const o=a.x||[1,0,0],r=a.y||[0,1,0],l=a.z||gn(So(o,r)),c=a.taper||[1,1],h=(d,p,x)=>{const v=p>0?c[0]:1,m=p>0?c[1]:1;return Xn(t,Xn(Xn(xa(o,d*e[0]/2*v),xa(r,p*e[1]/2)),xa(l,x*e[2]/2*m)))},u=typeof n=="function"?n:()=>n;[[[-1,-1,1],[1,-1,1],[1,1,1],[-1,1,1],0],[[1,-1,-1],[-1,-1,-1],[-1,1,-1],[1,1,-1],1],[[1,-1,1],[1,-1,-1],[1,1,-1],[1,1,1],2],[[-1,-1,-1],[-1,-1,1],[-1,1,1],[-1,1,-1],3],[[-1,1,1],[1,1,1],[1,1,-1],[-1,1,-1],4],[[-1,-1,-1],[1,-1,-1],[1,-1,1],[-1,-1,1],5]].forEach(([d,p,x,v,m])=>{const f=u(m);f&&this.quad(h(...d),h(...p),h(...x),h(...v),f,s,a.m)})}tube(t,e,n,s,a={}){const o=t.length,r=t.map((l,c)=>{const h=gn(Bu(t[Math.min(c+1,o-1)],t[Math.max(c-1,0)])),u=a.ref||(Math.abs(h[1])<.9?[0,1,0]:[0,0,1]),d=gn(So(u,h)),p=gn(So(h,d)),x=Array.isArray(e)?e[c]:e;return{p:l,r:Array.isArray(x)?x:[x,x],x:d,z:p,w:Array.isArray(s[0][0])?s[c]:s,ao:a.ao?a.ao(c/(o-1)):void 0}});return this.loft(r,{n:a.n||5,col:n,cap0:a.cap0??!0,cap1:a.cap1??!0,e:2,wob:a.wob??.04,m:a.m,ph:a.ph??0})}build(t=!1){const e=new Fi;return e.setAttribute("position",new Ie(new Float32Array(this.p),3)),e.setAttribute("aC",new Ie(new Float32Array(this.c),4)),e.setAttribute("aM",new Ie(new Float32Array(this.m),4)),t&&(e.setAttribute("skinIndex",new Ie(new Uint8Array(this.si),4)),e.setAttribute("skinWeight",new Ie(new Float32Array(this.sw),4))),e.computeBoundingSphere(),e}get tris(){return this.p.length/9}}function Ae(i,t=1,e=.1){const n=new Hs(t,e);return i(n),n.build()}const Tn=-360,wh=500,no=-240,rs=240,En=861,so=481,Ri=(i,t,e)=>Math.max(t,Math.min(e,i));async function oa(i){const t=await fetch(i);if(!t.ok)throw new Error(i);const e=await t.arrayBuffer(),n=new Uint8Array(e,0,2);return n[0]!==31||n[1]!==139?e:typeof DecompressionStream<"u"?new Response(new Blob([e]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer():(await $h(()=>import("./fflate.module-_UCOGylI.js"),[],import.meta.url)).gunzipSync(new Uint8Array(e)).buffer}async function ao(i){const t=await(await fetch(i)).blob();return createImageBitmap(t,{colorSpaceConversion:"none",premultiplyAlpha:"none"}).catch(()=>createImageBitmap(t))}const oo=i=>{const t=document.createElement("canvas");t.width=i.width,t.height=i.height;const e=t.getContext("2d",{willReadFrequently:!0});return e.drawImage(i,0,0),e.getImageData(0,0,i.width,i.height).data},Ar=(i,t={})=>{const e=new bi(i);return e.flipY=!1,e.generateMipmaps=!!t.mip,e.minFilter=t.mip?Jn:je,e.magFilter=je,e.colorSpace=Cn,e.needsUpdate=!0,e},Th=`uniform highp sampler2D uH,uHo; uniform sampler2D uCol,uMask,uPaths;
float hAt(vec2 m){ vec2 g=vec2(m.x+360.,240.-m.y); if(g.x>=0.&&g.y>=0.&&g.x<=860.&&g.y<=480.){ ivec2 i=ivec2(min(floor(g),vec2(859.,479.))); vec2 f=g-vec2(i); return mix(mix(texelFetch(uH,i,0).r,texelFetch(uH,i+ivec2(1,0),0).r,f.x),mix(texelFetch(uH,i+ivec2(0,1),0).r,texelFetch(uH,i+ivec2(1,1),0).r,f.x),f.y); }
 g=vec2(m.x+700.,600.-m.y)*.1; g=clamp(g,vec2(0.),vec2(139.999,119.999)); ivec2 i=ivec2(floor(g)); vec2 f=g-vec2(i); return mix(mix(texelFetch(uHo,i,0).r,texelFetch(uHo,i+ivec2(1,0),0).r,f.x),mix(texelFetch(uHo,i+ivec2(0,1),0).r,texelFetch(uHo,i+ivec2(1,1),0).r,f.x),f.y); }
vec2 mUV(vec2 m){ return vec2((m.x+360.)/860.,(240.-m.y)/480.); } vec3 s2l(vec3 c){ return pow(c,vec3(2.2)); }
float hq1(vec2 p){ vec3 q=fract(vec3(p.xyx)*.1031); q+=dot(q,q.yzx+33.33); return fract((q.x+q.y)*q.z); }`;class F1{constructor(t){this.g=t,this.scene=t.scene,this.hash=new Map,this.circ=[],this.segs=[],this.t=0}async load(t=()=>{}){let e=0;const n=12,s=D=>D.then(R=>(t(++e/n),R)),a="map/",[o,r,l,c,h,u,d,p,x,v,m,f]=await Promise.all([s(oa(a+"h.gz")),s(oa(a+"ho.gz")),s(oa(a+"solid.gz")),s(oa(a+"city.gz")),s(oa(a+"props.gz")),s(fetch(a+"trees.bin").then(D=>D.arrayBuffer())),s(fetch(a+"props.json").then(D=>D.json())),s(fetch(a+"nav.json").then(D=>D.json())),s(fetch(a+"skyline.json").then(D=>D.json())),s(ao(a+"col.webp")),s(ao(a+"mask.webp")),s(ao(a+"paths.webp"))]),_=await ao("tex/pics.webp"),b=new Uint8Array(o),w=En*so,E=this.hgt=new Float32Array(w);let M=0;for(let D=0;D<so;D++){let R=0;for(let P=0;P<En;P++){const I=D*En+P,q=b[I]|b[I+w]<<8,N=q>>>1^-(q&1);P===0?(R=M+N,M=R):R+=N,E[I]=R/600}}const g=new Uint16Array(r),y=this.ho=new Float32Array(g.length);for(let D=0;D<g.length;D++)y[D]=g[D]/600;const k=(D,R,P)=>{const I=new Vo(D,R,P,Ho,ki);return I.minFilter=I.magFilter=ke,I.needsUpdate=!0,I},C=new Int8Array(l),z=this.sol=new Float32Array(860*480);for(let D=0;D<480;D++){let R=0;for(let P=0;P<860;P++)R=R+C[D*860+P]&255,z[D*860+P]=R/16-4}this.u={uH:{value:k(E,En,so)},uHo:{value:k(y,141,121)},uCol:{value:Ar(v)},uMask:{value:Ar(m)},uPaths:{value:Ar(f,{mip:!0})}},this.pMask=oo(m),this.pPath=oo(f),this.pw=f.width,this.ph=f.height,this.info=d,this.nav=p,this.buildNav(),d.circles.forEach(D=>this.addCircle(D[0],-D[1],D[2],D[3])),d.segs.forEach(D=>this.addSeg(D[0],-D[1],D[2],-D[3],D[4])),this.terrain(),this.outer(v),this.sky(x),this.trees(new Int16Array(u)),this.statics(c,h,_),this.grass(),t(1)}height(t,e){const n=t-Tn,s=rs+e;if(n<0||s<0||n>En-1.001||s>so-1.001){const h=Ri((t+700)/10,0,139.99),u=Ri((600+e)/10,0,119.99),d=h|0,p=u|0,x=h-d,v=u-p,m=this.ho;return(m[p*141+d]*(1-x)+m[p*141+d+1]*x)*(1-v)+(m[(p+1)*141+d]*(1-x)+m[(p+1)*141+d+1]*x)*v}const a=n|0,o=s|0,r=n-a,l=s-o,c=this.hgt;return(c[o*En+a]*(1-r)+c[o*En+a+1]*r)*(1-l)+(c[(o+1)*En+a]*(1-r)+c[(o+1)*En+a+1]*r)*l}slope(t,e,n){const s=Math.sin(n),a=Math.cos(n);return this.height(t+s*.5,e+a*.5)-this.height(t-s*.5,e-a*.5)}dist(t,e){const n=Ri(t-Tn-.5,0,858.99),s=Ri(rs+e-.5,0,478.99),a=n|0,o=s|0,r=n-a,l=s-o,c=this.sol;return(c[o*860+a]*(1-r)+c[o*860+a+1]*r)*(1-l)+(c[(o+1)*860+a]*(1-r)+c[(o+1)*860+a+1]*r)*l}surface(t,e){const n=Ri((t-Tn)/860*this.pw|0,0,this.pw-1),s=Ri((rs+e)/480*this.ph|0,0,this.ph-1),a=(s*this.pw+n)*4,o=this.pPath;return o[a]>128?"asfalt":o[a+1]>110?"hlina":o[a+2]>120?"listi":"trava"}lush(t,e){const n=(Ri(rs+e|0,0,479)*860+Ri(t-Tn|0,0,859))*4;return this.pMask[n+1]/255}litter(t,e){const n=(Ri(rs+e|0,0,479)*860+Ri(t-Tn|0,0,859))*4;return this.pMask[n+2]/255}key(t,e){return(Math.floor(t/8)+500)*1e3+Math.floor(e/8)+500}addCircle(t,e,n,s=9){const a={x:t,z:e,r:n,h:s};this.circ.push(a);const o=this.key(t,e);return(this.hash.get(o)||this.hash.set(o,[]).get(o)).push(a),a}addSeg(t,e,n,s,a){const o={ax:t,az:e,bx:n,bz:s,h:a};this.segs.push(o);for(let r=Math.floor(Math.min(t,n)/8-.15);r<=Math.floor(Math.max(t,n)/8+.15);r++)for(let l=Math.floor(Math.min(e,s)/8-.15);l<=Math.floor(Math.max(e,s)/8+.15);l++){const c=(r+500)*1e3+l+500;(this.hash.get(c)||this.hash.set(c,[]).get(c)).push(o)}}near(t,e,n,s=[]){s.length=0;for(let a=Math.floor((t-n)/8);a<=Math.floor((t+n)/8);a++)for(let o=Math.floor((e-n)/8);o<=Math.floor((e+n)/8);o++){const r=this.hash.get((a+500)*1e3+o+500);if(r){for(const l of r)if(l.r!==void 0){const c=l.x-t,h=l.z-e;c*c+h*h<(n+l.r)**2&&s.push(l)}}}return s}collide(t,e,n=0){let s=0;const a=Math.floor(t.x/8),o=Math.floor(t.z/8);for(let r=a-1;r<=a+1;r++)for(let l=o-1;l<=o+1;l++){const c=this.hash.get((r+500)*1e3+l+500);if(c)for(const h of c){if(h.h<n)continue;let u,d,p;if(h.r!==void 0)u=h.x,d=h.z,p=h.r;else{const _=h.bx-h.ax,b=h.bz-h.az,w=Ri(((t.x-h.ax)*_+(t.z-h.az)*b)/(_*_+b*b+1e-6),0,1);u=h.ax+_*w,d=h.az+b*w,p=.1}const x=t.x-u,v=t.z-d,m=Math.hypot(x,v),f=p+e;m<f&&m>1e-5&&(t.x=u+x/m*f,t.z=d+v/m*f,s=Math.max(s,(f-m)/e))}}for(let r=0;r<3;r++){const l=this.dist(t.x,t.z);if(l<e){const h=this.dist(t.x+.6,t.z)-this.dist(t.x-.6,t.z),u=this.dist(t.x,t.z+.6)-this.dist(t.x,t.z-.6),d=Math.hypot(h,u)||1;t.x+=h/d*(e-l),t.z+=u/d*(e-l),s=Math.max(s,.3)}}return s}buildNav(){const t=this.nav.n.map(e=>({x:e[0],z:-e[1],e:[]}));this.nav.e.forEach(([e,n])=>{const s=Math.hypot(t[e].x-t[n].x,t[e].z-t[n].z);t[e].e.push([n,s]),t[n].e.push([e,s])}),this.nodes=t}nearest(t,e){let n=0,s=1e9;return this.nodes.forEach((a,o)=>{const r=(a.x-t)**2+(a.z-e)**2;r<s&&(s=r,n=o)}),n}route(t,e){const n=this.nodes,s=new Float32Array(n.length).fill(1e9),a=new Int32Array(n.length).fill(-1),o=new Uint8Array(n.length);s[t]=0;for(let l=0;l<n.length;l++){let c=-1,h=1e9;for(let u=0;u<n.length;u++)!o[u]&&s[u]<h&&(h=s[u],c=u);if(c<0||c===e)break;o[c]=1;for(const[u,d]of n[c].e)s[c]+d<s[u]&&(s[u]=s[c]+d,a[u]=c)}const r=[];for(let l=e;l>=0;l=a[l])r.unshift(l);return r}poi(t){const e=this.info.poi[t];return e?new W(e[0],0,-e[1]):null}terrain(){const n=[],s=[];for(let u=0;u<=16;u++)for(let d=0;d<=16;d++)n.push(d,u,0);const a=(u,d)=>d*17+u;for(let u=0;u<16;u++)for(let d=0;d<16;d++){const p=a(d,u),x=a(d+1,u),v=a(d+1,u+1),m=a(d,u+1);d+u&1?s.push(p,x,v,v,m,p):s.push(x,v,m,m,p,x)}const o=[];for(let u=0;u<16;u++)o.push([u,0]);for(let u=0;u<16;u++)o.push([16,u]);for(let u=16;u>0;u--)o.push([u,16]);for(let u=16;u>0;u--)o.push([0,u]);const r=n.length/3;o.forEach(([u,d])=>n.push(u,d,1)),o.forEach(([u,d],p)=>{const x=(p+1)%o.length,v=a(u,d),m=a(...o[x]);s.push(v,m,r+x,v,r+x,r+p)});const l=new wr;l.setAttribute("position",new Ie(new Float32Array(n),3)),l.setIndex(s),this.tiles=new vs(new Float32Array(600*3),3),this.tiles.setUsage(jo),l.setAttribute("iT",this.tiles),this.tg=l,l.instanceCount=0;const c=`precision highp float; in vec3 iT; ${Th} flat out vec3 vC; flat out vec3 vK; out vec3 vW;
      void main(){ float st=2.*iT.z; vec2 gi=iT.xy+position.xy*iT.z; vec2 jt=vec2(hq1(gi+3.7),hq1(gi*1.7+9.1))-.5; vec2 m=vec2(${Tn}.,${no}.)+gi*2.+jt*2.*.62*step(.5,gi.x)*step(.5,gi.y); m=clamp(m,vec2(${Tn}.,${no}.),vec2(${wh}.,${rs}.)); float h=hAt(m); vec2 uv=mUV(m); vC=s2l(textureLod(uCol,uv,0.).rgb)*(.86+.28*hq1(gi+.5)); vK=textureLod(uMask,uv,0.).rgb; vW=vec3(m.x,h-position.z*(.3+st*.5),-m.y); gl_Position=projectionMatrix*viewMatrix*vec4(vW,1.); }`;this.tm=new Mi({glslVersion:sn,side:Pi,uniforms:ma(this.u),vertexShader:c,fragmentShader:ga+`uniform sampler2D uPaths; flat in vec3 vC; flat in vec3 vK; in vec3 vW; out vec4 oC;
      void main(){ vec3 n=flatN(vW); if(n.y<0.) n=-n; vec2 m=vec2(vW.x,-vW.z); vec3 pt=texture(uPaths,vec2((m.x+360.)/860.,(240.-m.y)/480.)).rgb; float fc=dot(vC,vec3(3.1,2.7,5.3)); vec3 c=vC; float g=vn2(m*3.1)*.6+vn2(m*9.7)*.4; c*=.88+.24*g;
       float dm=smoothstep(.36,.46,pt.g+(vn2(m*1.9)-.5)*.22); vec3 dc=vec3(.62,.42,.235)*(.82+.36*fract(fc*7.3))*(.88+.24*g); c=mix(c,dc,dm); c=mix(c,c*.62,smoothstep(.10,.0,abs(pt.g-.38))*.35*(1.-dm));
       float d=(pt.r-.5)*6.; float a=smoothstep(-.05,.05,d+(vn2(m*2.3)-.5)*.12); vec3 ac=vec3(.235,.225,.245)*(.86+.30*fract(fc*5.1))*(.90+.2*g); ac=mix(ac,vec3(.36,.33,.31),smoothstep(.34,.0,d)*.55); c=mix(mix(c,c*.66,smoothstep(-.42,0.,d)*.8),ac,a);
       float sh=shadowAt(vW,n); oC=outC(c*light(vW,n,1.,sh,.0),vW); }`});const h=this.tmesh=new ye(l,this.tm);h.frustumCulled=!1,this.scene.add(h)}tilesFor(t){const e=this.tiles.array;let n=0;const s=(t.x-Tn)/2,a=(-t.z-no)/2,o=(r,l,c)=>{const h=16*c;if(r>=430||l>=240)return;const u=Math.max(r-s,0,s-r-h),d=Math.max(l-a,0,a-l-h),p=Math.hypot(u,d)*2;if(c>1&&p<c*30*hi.lod/60){const x=c/2;o(r,l,x),o(r+16*x,l,x),o(r,l+16*x,x),o(r+16*x,l+16*x,x)}else e[n*3]=r,e[n*3+1]=l,e[n*3+2]=c,n++};for(let r=0;r<240;r+=128)for(let l=0;l<430;l+=128)o(l,r,8);this.tg.instanceCount=n,this.tiles.needsUpdate=!0}outer(t){const e=new Hs(5,.14);oo(t);const n=(r,l)=>{const c=-700+r*20+Math.sin(r*12.9+l*78.2)*5,h=600-l*20+Math.cos(r*39+l*11)*5,u=c>Tn+14&&c<wh-14&&h>no+14&&h<rs-14;return[c,this.height(c,-h)-(u?9:.25),-h,u]},s=X(8362584),a=X(10722448);for(let r=0;r<60;r++)for(let l=0;l<70;l++){const c=n(l,r),h=n(l+1,r),u=n(l+1,r+1),d=n(l,r+1);if(c[3]&&h[3]&&u[3]&&d[3])continue;const p=Math.sin(l*.9)*Math.cos(r*.7)+Math.sin(l*.31+r*.43);e.quad(c.slice(0,3),h.slice(0,3),u.slice(0,3),d.slice(0,3),p>.35?s:a,void 0,void 0,1,l+r&1)}const o=new ye(e.build(),De({ns:".35"}));o.frustumCulled=!1,this.scene.add(o)}sky(t){const e=this.skyM=new ye(new Aa(2,2),new Mi({glslVersion:sn,depthWrite:!1,uniforms:ma({uI:{value:new Yt}}),vertexShader:"out vec3 vD; uniform mat4 uI; void main(){ vec4 p=uI*vec4(position.xy,1.,1.); vD=p.xyz/p.w; gl_Position=vec4(position.xy,.99999,1.); }",fragmentShader:ga+`in vec3 vD; out vec4 o; void main(){ vec3 v=normalize(vD-uCam); vec3 h=fogC(v); float k=clamp(v.y,0.,1.); vec3 c=mix(h,uZen,pow(k,.52)); float s=max(dot(v,uSun),0.); c+=uSunC*(smoothstep(.99935,.9997,s)*7.+pow(s,260.)*.7)*(1.-uNight*.4);
      if(uNight>.5&&v.y>.02){ vec3 q=v*90.; vec3 i=floor(q); float r=h31(i); vec3 f=fract(q)-.5; c+=vec3(.9,.95,1.)*step(.985,r)*smoothstep(.16,.0,length(f))*(.5+.5*sin(uTime*2.+r*90.)); } o=vec4(c,0.); }`}));e.frustumCulled=!1,e.renderOrder=50,this.scene.add(e);const n=new Hs(9,.03),s=mn(77);for(let p=0;p<13;p++){const x=p/13*6.283+s()*.3,v=900+s()*900,m=190+s()*260,f=34+s()*52,_=5+Math.floor(s()*4),b=-Math.sin(x),w=Math.cos(x);for(let E=0;E<_;E++){const M=(E/(_-1)-.5)*2,g=f*(1-Math.abs(M)*.55)*(.75+s()*.4);n.ico([Math.sin(x)*v+w*M*f*2.2,m+g*.22,-Math.cos(x)*v-b*-M*f*2.2],[g,g*.55,g],y=>jt([.95,.95,.97],.8+.2*y[1]),void 0,{d:1,wob:.12,s:E+p*9})}}const a=De({ns:".01",wrap:".7",fe:"oC=vec4(mix(r*.62+uSky*.35,fogC(normalize(vW-uCam)),.38),1./(1.+length(vW-uCam)*.05)); return;"});this.clouds=new ye(n.build(),a),this.clouds.frustumCulled=!1,this.clouds.position.y=60,this.scene.add(this.clouds);const o=new Hs(4,.1),r=[820,1300,1900,2600,3300],l=[.42,.6,.72,.82,.9],c=[X(14273456),X(13351330),X(12169896),X(14735044),X(12887948)],h=[X(11556410),X(10111540),X(7828090),X(12413512)],u=mn(5);t.forEach((p,x)=>{const m=r[x],f=p.s;f.forEach(([_,b],w)=>{let E=b/1e4;x===0&&E>.055&&(E=.012);const M=w+1<f.length?f[w+1][0]:1440,g=_/1440*6.28319,y=M/1440*6.28319+6e-4,k=95.5+E*m,C=B=>[Math.sin(B)*m,-Math.cos(B)*m],z=C(g),D=C(y),R=(x<2?.0035:.002)*m*(.6+u()),P=c[Math.floor(u()*5)],I=u()<.62?h[Math.floor(u()*4)]:P,q=[0,l[x],0];o.quad([z[0],-170,z[1]],[D[0],-170,D[1]],[D[0],k-R,D[1]],[z[0],k-R,z[1]],P,void 0,q);const N=(z[0]+D[0])/2,U=(z[1]+D[1])/2;x<3&&I!==P&&M-_<14?o.tri([z[0],k-R,z[1]],[D[0],k-R,D[1]],[N,k+R*1.2,U],I,void 0,q):o.quad([z[0],k-R,z[1]],[D[0],k-R,D[1]],[D[0],k,D[1]],[z[0],k,z[1]],I,void 0,q)})});const d=new ye(o.build(),De({f:"",fe:"{ vec3 V=vW-uCam; float d=length(V); V/=d; vec3 b=vC*(uSunC*.42*max(0.,.55+.45*dot(-normalize(vec3(V.x,0.,V.z)),uSun))+uSky*.75); if(uNight>.5){ vec2 q=vec2(atan(vW.x,-vW.z)*900.,(vW.y)*.36); vec2 i=floor(q),f=fract(q); b+=vec3(1.6,.95,.4)*step(.80,h21(i))*step(.3,f.x)*step(f.x,.7)*step(.3,f.y)*step(f.y,.75)*.8; } vec3 F=fogC(V); oC=vec4(mix(b,F,vM.y),1./(1.+d*.05)); return; }"}));d.frustumCulled=!1,this.scene.add(d)}trees(t){const n=mn(31),s=[[6265396,10272842],[4950586,8828232],[4160830,7645264],[5673018,10139724],[8165946,12107598],[2315839,4160853],[5937726,10667346],[4883e3,8825670]].map(b=>b.map(X)),a=X(6966328),o=X(13617340),r=(b,w)=>Ae(E=>{const M=mn(100+b*7),g=s[b],y=(N,U)=>ii(g[0],g[1],Ri(N[1]*.42+U*.62+.1,0,1)),k=[0,0,1],C=b===6?o:a,z=(N,U,B=1)=>E.ico(N,U,nt=>y(nt,(N[1]-.3)/.7),void 0,{d:w?0:B,wob:.17,s:b*3+N[0]*9+N[1]*5,m:k,ao:nt=>Ri(.6+.3*nt[1]+(N[1]-.35)*.5,.45,1)});if(b===5){E.tube([[0,-.03,0],[0,.3,0],[0,.9,0]],[.09,.07,.02],C,[[0,1]],{n:w?3:5});const N=w?3:5;for(let U=0;U<N;U++){const B=.1+U/N*.7,nt=B+1.35/N*(.95-U*.05),mt=1-U/N*.82,rt=w?5:8,G=[];for(let O=0;O<rt;O++){const st=(O+U%2*.5)/rt*6.283,ct=mt*(.86+M()*.28);G.push([Math.sin(st)*ct,B+(M()-.5)*.04,Math.cos(st)*ct])}for(let O=0;O<rt;O++)E.tri(G[O],G[(O+1)%rt],[(M()-.5)*.05,Math.min(1,nt),(M()-.5)*.05],ii(g[0],g[1],M()*.6+U/N*.4),void 0,k,[.75,.75,1]),E.tri(G[O],G[(O+1)%rt],[0,B+.05,0],jt(g[0],.55),void 0,k,.5)}return}if(b===7){const N=w?3:6;for(let U=0;U<N;U++){const B=U*2.4,nt=U?.46:0;z([Math.sin(B)*nt,.42+(U?(M()-.5)*.18:.14),Math.cos(B)*nt],[.58-(U?.12:0),.44,.58-(U?.12:0)])}return}const D=b===6?.34:.3,R=b===6?.055:.062,P=(M()-.5)*.16;if(E.tube([[0,-.03,0],[P*.3,D*.55,0],[P,D*1.25,P*.4],[P*.8,.62,0]],[R*1.7,R*1.1,R*.9,R*.4],C,[[0,1]],{n:w?3:6,wob:.1,cap0:!1}),!w)for(let N=0;N<3;N++){const U=N*2.1+M();E.tube([[P*.7,D*(1+N*.14),0],[Math.sin(U)*.22+P,D*1.45+N*.06,Math.cos(U)*.22],[Math.sin(U)*.46,D*1.9+N*.07,Math.cos(U)*.46]],[R*.55,R*.42,R*.2],C,[[0,1]],{n:4})}const I=[[8,.6,.4],[7,.56,.44],[8,.52,.47],[7,.62,.36],[6,.6,.38],0,[5,.56,.42]][b],q=w?4:I[0];z([P,.7,0],[I[1]*1.02,I[2]*.72,I[1]*1.02]);for(let N=0;N<q-1;N++){const U=N/(q-1),B=N*2.39996+b,nt=.5+U*.36+(M()-.5)*.05,mt=(.52-Math.abs(U-.35)*.34)*(b===4?1.12:1),rt=(.46-U*.1)*(.85+M()*.3)*(w?1.18:1);z([Math.sin(B)*mt+P,nt,Math.cos(B)*mt],[rt,rt*.62*(I[2]/.42),rt])}z([P+.05,.9,.04],[.34,.13,.34])},40+b,.075),l=t.length/6,c=this.tr=[],h=new Yt,u=new Ne,d=new W(0,1,0);this.cnt=new Array(8).fill(0);const p=new fe;for(let b=0;b<l;b++){const w=t[b*6]/20,E=t[b*6+1]/20,M=t[b*6+2]/100,g=t[b*6+3]/100,y=t[b*6+4],k=t[b*6+5]/1e3,C=-E,z=this.height(w,C),D=y===7?g:Math.min(g,M*.62)*1.06;h.compose(new W(w,z,C),u.setFromAxisAngle(d,n()*6.283),new W(D,M,D));const R=n();p.setRGB(.86+R*.3+Math.max(0,k)*.1,.9+n()*.18,.8+n()*.22),c.push({x:w,z:C,y:z,h:M,r:D,k:y,m:h.toArray(),c:[p.r,p.g,p.b]}),this.cnt[y]++,this.dist(w,C)>-3&&(this.addCircle(w,C,y===7?Math.min(.5,g*.4):Ri(M*.016+.09,.14,.42),9).tree=1)}const x="in vec3 iTint; out vec3 vT; uniform float uWind;",v="vT=iTint;",m="float hh=w.y-M[3].y; float ph=M[3].x*.31+M[3].z*.17; w.xz+=vec2(sin(uTime*1.1+ph),cos(uTime*.9+ph*1.3))*hh*hh*.0011*uWind; w.xyz+=vec3(sin(uTime*2.3+w.z*1.7),cos(uTime*2.9+w.x*1.3),sin(uTime*2.1+w.y*1.9))*.035*aM.z*uWind;",f=this.treeMat=De({ns:"1.4",vp:x,v,vw:m,wrap:".30",fp:"in vec3 vT;",f:"c*=mix(vec3(1.),vT,vM.z); { float dc=distance(vW,uCam); if(dc<3.4&&h21(gl_FragCoord.xy)>smoothstep(1.2,3.4,dc)) discard; }",fe:"r+=c*vM.z*uSunC*sh*pow(max(0.,dot(normalize(vW-uCam),uSun)),3.)*.30;"});this.TH=[],this.TL=[],this.TS=[];const _=(b,w,E,M)=>{const g=new _s(b,M,Math.max(1,w));g.frustumCulled=!1,g.count=0,g.layers.set(E[0]),E.slice(1).forEach(k=>g.layers.enable(k));const y=new vs(new Float32Array(Math.max(1,w)*3),3);return y.setUsage(jo),g.instanceMatrix.setUsage(jo),b.setAttribute("iTint",y),g.it=y,this.scene.add(g),g};for(let b=0;b<8;b++){const w=r(b,!1),E=r(b,!0);this.TH.push(_(w,this.cnt[b],[0],f)),this.TL.push(_(E,this.cnt[b],[0],f));const M=E.clone();this.TS.push(_(M,this.cnt[b],[2],f));const g=E.clone(),y=_(g,this.cnt[b],[4],f);let k=0;for(const C of c)C.k===b&&(y.instanceMatrix.array.set(C.m,k*16),k++);y.count=k,y.instanceMatrix.needsUpdate=!0}}cullTrees(t,e,n){const a=new Array(8).fill(0),o=new Array(8).fill(0),r=new Array(8).fill(0),l=Ht.uSun.value,c=hi.lod,h=hi.view*hi.view,u=l.y,d=Math.hypot(l.x,l.z)||1,p=l.x/d,x=l.z/d;for(const v of this.tr){const m=v.x-t.x,f=v.z-t.z,_=m*m+f*f,b=v.k;if(_<h&&!(_>600&&m*e.x+f*e.z<-v.r-6)){const y=_<c*c?this.TH[b]:this.TL[b],k=_<c*c?a:o;y.instanceMatrix.array.set(v.m,k[b]*16),y.it.array.set(v.c,k[b]*3),k[b]++}const w=v.x-n.x,E=v.z-n.z,M=w*p+E*x;Math.abs(-w*x+E*p)<24+v.r&&M>-26&&M<30+v.h*d/Math.max(u,.2)&&(this.TS[b].instanceMatrix.array.set(v.m,r[b]*16),r[b]++)}for(let v=0;v<8;v++)for(const[m,f]of[[this.TH[v],a[v]],[this.TL[v],o[v]],[this.TS[v],r[v]]])m.count=f,m.visible=f>0,m.instanceMatrix.clearUpdateRanges(),m.instanceMatrix.addUpdateRange(0,f*16),m.instanceMatrix.needsUpdate=!0,m.it.clearUpdateRanges(),m.it.addUpdateRange(0,f*3),m.it.needsUpdate=!0}statics(t,e,n){const s=(p,x)=>{const v=new DataView(p),m=v.getUint32(0,!0),f=[4,8,12].map(k=>v.getFloat32(k,!0)),_=v.getFloat32(16,!0);let b=20;const w=x?new Int32Array(p,b,m*3):new Int16Array(p,b,m*3);b+=m*3*(x?4:2),b%4&&(b+=4-b%4);const E=new Uint8Array(p,b,m*3);b+=m*3,b%4&&(b+=4-b%4);const M=new Int16Array(p,b,m*2);b+=m*4;const g=new Uint8Array(p,b,m),y=new Float32Array(m*3);for(let k=0;k<m*3;k++)y[k]=w[k]*_+f[k%3];return{n:m,p:y,C:E,Uv:M,L:g}},a=(p,x)=>{const v=[];for(let M=0;M<p.n;M++)x(p.L[M])&&v.push(M);const m=v.length,f=new Fi,_=new Float32Array(m*3),b=new Float32Array(m*4),w=new Float32Array(m*4),E=new Float32Array(m*3);return v.forEach((M,g)=>{for(let y=0;y<3;y++)_[g*3+y]=p.p[M*3+y],b[g*4+y]=p.C[M*3+y]/255;b[g*4+3]=1,p.L[M]===20&&(w[g*4+1]=1),E[g*3]=p.Uv[M*2]/256,E[g*3+1]=p.Uv[M*2+1]/256,E[g*3+2]=p.L[M]}),f.setAttribute("position",new Ie(_,3)),f.setAttribute("aC",new Ie(b,4)),f.setAttribute("aM",new Ie(w,4)),f.setAttribute("aU",new Ie(E,3)),f},o=(p,x,v)=>{const m=new ye(p,x);return m.frustumCulled=!1,v.forEach(f=>m.layers.enable(f)),this.scene.add(m),m},r=s(t,!1),l=s(e,!0);o(a(r,p=>p>=200),De({ns:".6"}),[4]),o(a(r,p=>p<200),De({ns:".5",vp:"in vec3 aU; out vec3 vU;",v:"vU=aU;",fp:"in vec3 vU;",f:"float ly=vU.z; float fh=ly<.5?3.6:ly<1.5?3.0:ly<2.5?2.8:3.4; vec2 q=vec2(vU.x,vU.y/fh); vec2 id=floor(q),f=fract(q); float rn=h21(id+floor(vP.xz*.04)); vec2 hw=ly<.5?vec2(.21,.30):ly<1.5?vec2(.30,.32):ly<2.5?vec2(.32,.27):vec2(.40,.28); vec2 e=abs(f-vec2(.5,.52)); vec2 fw=fwidth(q)*.7+.001; float on=step(.02,vU.y)*step(ly,4.5); float w=(1.-smoothstep(hw.x-fw.x,hw.x+fw.x,e.x))*(1.-smoothstep(hw.y-fw.y,hw.y+fw.y,e.y))*on; float fr=(1.-smoothstep(hw.x+.05-fw.x,hw.x+.05+fw.x,e.x))*(1.-smoothstep(hw.y+.04-fw.y,hw.y+.04+fw.y,e.y))*on-w; c=mix(c,c*1.28+.05,clamp(fr,0.,1.)*.8); vec3 gl=mix(vec3(.045,.065,.10),vec3(.13,.19,.27),step(.6,rn)+step(0.,f.y-.52-hw.y*(.2-rn))*.5); c=mix(c,gl,w); if(ly<.5) c=mix(c,c*1.25,step(.94,f.y)*on); float lit=w*step(.52,rn)*uNight;",fe:"r+=mix(vec3(2.4,1.35,.5),vec3(1.5,1.5,1.4),step(.88,rn))*lit*.8;"}),[4]),o(a(l,p=>p===0||p===20),De({ns:"6."}),[2,4]);const c=7,h=n.width,u=oo(n),d=new Wl(new Uint8Array(u.buffer.slice(0)),h,h,c);d.format=Ui,d.wrapS=d.wrapT=Ro,d.minFilter=Jn,d.magFilter=je,d.generateMipmaps=!0,d.anisotropy=4,d.needsUpdate=!0,o(a(l,p=>p>0&&p<20),De({ns:"6.",uniforms:{uPic:{value:d}},vp:"in vec3 aU; out vec3 vU;",v:"vU=aU;",fp:"in vec3 vU; uniform mediump sampler2DArray uPic;",f:"c=pow(texture(uPic,vec3(vU.xy,floor(vU.z+.5)-1.)).rgb,vec3(2.2))*vC;"}),[2,4])}grass(){const t=hi.grass,e=Math.round(Math.sqrt(44e3*t)),n=15+13*t,s=[],a=[],o=mn(8);for(let f=0;f<6;f++){const _=o()*6.283,b=o()*.13,w=Math.sin(_)*b,E=Math.cos(_)*b,M=.02+o()*.016,g=o()*3.14,y=.55+o()*.5,k=(o()-.5)*.5,C=(o()-.5)*.5,z=Math.cos(g)*M,D=Math.sin(g)*M;s.push(w-z,0,E-D,w+z,0,E+D,w+k*y*.35,y,E+C*y*.35);const R=o();a.push(R,0,R,0,R,1)}const r=new wr;r.setAttribute("position",new Ie(new Float32Array(s),3)),r.setAttribute("aB",new Ie(new Float32Array(a),2)),r.instanceCount=e*e;const l=this.gu={uC:{value:new ne},uR:{value:n},uG:{value:e}},c=`precision highp float; precision highp int; ${Th} uniform vec2 uC; uniform float uR,uG,uTime,uWind; uniform vec4 uPush[6]; uniform vec3 uCam; `,h="float id=float(gl_InstanceID); vec2 gc=vec2(mod(id,uG),floor(id/uG)); float r1=hq1(gc+.3),r2=hq1(gc*1.3+7.),r3=hq1(gc*2.1+17.); float D=2.*uR; vec2 bp=(gc+vec2(r1,r2))*D/uG; vec2 m=uC+mod(bp-uC+uR,D)-uR; vec2 uv=mUV(m); vec3 pt=textureLod(uPaths,uv,0.).rgb; vec3 k=textureLod(uMask,uv,0.).rgb; float dist=length(m-uC); float edge=1.-smoothstep(uR*.72,uR,dist); float free=(1.-smoothstep(.22,.40,pt.g))*(1.-smoothstep(.36,.47,pt.r)); ",u=new Mi({glslVersion:sn,side:Pi,uniforms:ma({...this.u,...l}),vertexShader:c+`in vec2 aB; out vec3 vC; out vec3 vW; out float vT; void main(){ ${h}
      float lush=smoothstep(.25,.8,k.g), lit=smoothstep(.2,.6,k.b); float dens=free*(1.-lit*.72)*(.62+.38*lush); float s=step(r3,dens)*edge; float hh=(.075+.085*r1+lush*(.10+.34*r2*r2))*s; vec3 q=position; float an=r1*6.283; q.xz=mat2(cos(an),-sin(an),sin(an),cos(an))*q.xz*(1.+lush*.6)*step(.01,s); q.y*=hh; float g=hAt(m); vec3 w=vec3(m.x+q.x,g-.01+q.y,-m.y+q.z); float t=aB.y; float wv=sin(uTime*1.7+m.x*.35+m.y*.22)*.5+sin(uTime*3.1+m.x*1.1)*.25; w.xz+=vec2(.8,.35)*wv*hh*.35*t*uWind;
      for(int i=0;i<6;i++){ vec2 d=w.xz-uPush[i].xz; float l=length(d); float f=smoothstep(uPush[i].w,uPush[i].w*.3,l)*step(abs(uPush[i].y-w.y),1.2); w.xz+=d/max(l,.05)*f*hh*.9*t; w.y-=f*q.y*.72; }
      vec3 c=s2l(textureLod(uCol,uv,0.).rgb); c*=mix(.72,1.30,t)*(.84+.32*aB.x); c=mix(c,vec3(.56,.47,.16),step(.86,aB.x)*.55); vC=c; vT=t; vW=w; gl_Position=s<.01?vec4(2.,2.,2.,1.):projectionMatrix*viewMatrix*vec4(w,1.); }`,fragmentShader:ga+"in vec3 vC; in vec3 vW; in float vT; out vec4 oC; void main(){ vec3 n=normalize(vec3(.0,1.,.0)+.18*normalize(uCam-vW)); vec3 q=(uMN*vec4(vW,1.)).xyz; vec2 e=abs(q.xy-.5); float sh; if(max(e.x,e.y)<.46) sh=texture(uShN,q); else { q=(uMF*vec4(vW+vec3(0.,.3,0.),1.)).xyz; sh=texture(uShF,q); } vec3 c=vC*light(vW,n,.72+.28*vT,sh,.25); c+=vC*uSunC*sh*pow(max(0.,dot(normalize(vW-uCam),uSun)),4.)*vT*.6; oC=outC(c,vW); }"}),d=this.gm=new ye(r,u);d.frustumCulled=!1,this.scene.add(d);const p=Ae(f=>{f.tri([-.006,0,0],[.006,0,0],[0,1,0],X(5212725)),f.tri([0,0,-.006],[0,0,.006],[0,1,0],X(5212725)),f.ico([0,1,0],[1,1,1],[1,1,1],void 0,{m:[0,0,1]})},2,.1),x=new wr;x.setAttribute("position",p.attributes.position),x.setAttribute("aC",p.attributes.aC),x.setAttribute("aM",p.attributes.aM);const v=Math.round(46*Math.sqrt(t));x.instanceCount=v*v;const m=new ye(x,new Mi({glslVersion:sn,side:Pi,uniforms:ma({...this.u,uC:l.uC,uR:{value:n*.9},uG:{value:v}}),vertexShader:c+`in vec4 aC; in vec4 aM; out vec3 vC; out vec3 vW; void main(){ ${h} float clump=hq1(floor(m*.16)+3.); float s=step(r3,.75*free*(1.-smoothstep(.2,.5,k.b))*step(.42,clump))*edge; float hh=(.10+.10*r1+.16*k.g)*s; vec3 q=position; float hd=aM.z; if(hd>.5){ q.y=(q.y-1.); q*=.022+.014*r2; q.y+=hh; } else q.y*=hh; float ty=fract(clump*7.13); vec3 hc=ty<.34?vec3(1.,.66,.03):ty<.62?vec3(.95,.93,.88):ty<.82?vec3(.45,.22,.72):vec3(.86,.16,.12); vec3 w=vec3(m.x+q.x,hAt(m)+q.y,-m.y+q.z); w.xz+=vec2(.8,.35)*sin(uTime*1.7+m.x*.35+m.y*.22)*q.y*.12*uWind; vC=mix(aC.rgb,hc*aC.g,hd); vW=w; gl_Position=s<.01?vec4(2.,2.,2.,1.):projectionMatrix*viewMatrix*vec4(w,1.); }`,fragmentShader:ga+"in vec3 vC; in vec3 vW; out vec4 oC; void main(){ vec3 n=flatN(vW); vec3 q=(uMF*vec4(vW+vec3(0.,.3,0.),1.)).xyz; float sh=texture(uShF,q); oC=outC(vC*light(vW,n,1.,sh,.4),vW); }"}));m.frustumCulled=!1,this.scene.add(m),this.fm=m}shadows(){this.g.farShadow(new W(40,60,0),470,60+330*Ht.uSun.value.y+60)}update(t,e){this.t-=t;const n=this.g.cam,s=n.position,a=this.dirv||=new W;n.getWorldDirection(a);const o=Math.hypot(a.x,a.z)||1;if(this.gu.uC.value.set(s.x+a.x/o*this.gu.uR.value*.55,-(s.z+a.z/o*this.gu.uR.value*.55)),this.t<0&&(this.t=.12,this.tilesFor(s),this.cullTrees(s,new W(a.x/o,0,a.z/o),e)),n.updateMatrixWorld(),this.skyM.material.uniforms.uI.value.multiplyMatrices(n.matrixWorld,n.projectionMatrixInverse),this.clouds.rotation.y+=t*9e-4,Ht.uNight.value>.5){const r=this.info.lamps.map(l=>[l[0],l[2],-l[1],(l[0]-e.x)**2+(-l[1]-e.z)**2]).sort((l,c)=>l[3]-c[3]);for(let l=0;l<6;l++)r[l]&&Ht.uLamp.value[l].set(r[l][0],r[l][1],r[l][2],1)}}}const O1=[["Bip01",-1,[0,.89518,-0],[0,0,0,1],[0,.8952,-0],[-.5,-.5,-.5,.5]],["Spine",0,[-.00163,0,.12026],[-.5,-.5,-.499999,.500001],[-0,1.0154,-.0016],[.488748,.511004,.488749,.511004]],["Spine1",1,[.15317,-12e-5,-0],[0,0,0,1],[-0,1.1685,-.0086],[.481712,.517642,.481713,.517643]],["Spine2",2,[.15318,-12e-5,-0],[0,0,0,1],[-0,1.3212,-.0197],[.48971,.510082,.48971,.510083]],["Neck",3,[.19914,.01563,0],[0,0,0,1],[-0,1.5208,-.0122],[.568637,.420299,.568638,.4203]],["Head",4,[.06927,0,-0],[0,0,0,1],[-0,1.5871,.0081],[.536467,.460654,.536468,.460655]],["LClavicle",4,[-.06207,.00709,.07282],[0,0,0,1],[.0728,1.4594,-.0236],[-.717973,.085068,-.072636,.687024]],["LUpperArm",6,[.14108,-0,0],[0,0,0,1],[.2104,1.4281,-.0254],[-.609849,.237161,-.289402,.698631]],["LForearm",7,[.2858,-0,-0],[0,0,0,1],[.4161,1.2299,-.0192],[-.642504,.123895,-.410052,.635371]],["LHand",8,[.27092,0,0],[0,0,0,1],[.5876,1.0456,.0809],[.895309,-.41161,.183341,.002305]],["RClavicle",4,[-.06207,.00709,-.07282],[0,0,0,1],[-.0728,1.4594,-.0236],[-.072637,.687026,-.717974,.085067]],["RUpperArm",10,[.14108,-0,0],[0,0,0,1],[-.2104,1.4281,-.0254],[-.289402,.698632,-.609849,.23716]],["RForearm",11,[.2858,0,0],[0,0,0,1],[-.4161,1.2299,-.0192],[-.410052,.635371,-.642503,.123894]],["RHand",12,[.27092,0,0],[0,0,0,1],[-.5876,1.0456,.0809],[-.182906,-.00231,-.89325,.410664]],["LThigh",1,[-.12021,-.00372,.08837],[0,0,0,1],[.0884,.8952,-0],[.425348,-.425872,-.540535,.587822]],["LCalf",14,[.39904,0,-0],[0,0,0,1],[.1095,.497,.0163],[.450805,-.398826,-.575762,.553363]],["LFoot",15,[.39669,0,0],[0,0,0,1],[.117,.1016,-.0145],[.429632,-.437626,-.553662,.563345]],["RThigh",1,[-.12021,-.00372,-.08837],[0,0,0,1],[-.0884,.8952,0],[.540534,-.587821,-.425349,.425873]],["RCalf",17,[.39904,0,0],[0,0,0,1],[-.1095,.497,.0163],[.575761,-.553362,-.450806,.398827]],["RFoot",18,[.39669,0,-0],[0,0,0,1],[-.117,.1016,-.0145],[.553662,-.563344,-.429633,.437627]]];new Yt;class B1{constructor(t){this.n=t.length,this.idx={},this.par=[],this.t=[],this.pre=[],this.r=[],this.r0=[],this.wp=[],this.wq=[],this.s=[],this.bones=[],this.inv=[],this.bp=[],this.bq=[],t.forEach((e,n)=>{this.idx[e.n]=n,this.par[n]=e.p;const s=e.p>=0?t[e.p]:null,a=s?s.bq.clone().invert():new Ne,o=e.t||(s?e.bp.clone().sub(s.bp).applyQuaternion(a):e.bp.clone()),r=e.q||a.clone().multiply(e.bq);this.t.push(o),this.pre.push(r),this.r0.push(r.clone().invert().multiply(a.clone().multiply(e.bq))),this.r.push(this.r0[n].clone()),this.wp.push(e.bp.clone()),this.wq.push(e.bq.clone()),this.s.push(new W(1,1,1));const l=new bu;l.matrixAutoUpdate=!1,l.matrixWorldAutoUpdate=!1,this.bones.push(l),this.inv.push(new Yt().compose(e.bp,e.bq,new W(1,1,1)).invert()),this.bp.push(e.bp),this.bq.push(e.bq)}),this.skel=new ql(this.bones,this.inv),this.off=new W}fkOne(t){const e=this.par[t];e<0||(this.wp[t].copy(this.t[t]).applyQuaternion(this.wq[e]).add(this.wp[e]),this.wq[t].copy(this.wq[e]).multiply(this.pre[t]).multiply(this.r[t]))}fk(t=0){for(let e=t;e<this.n;e++)this.fkOne(e)}write(){for(let t=0;t<this.n;t++)this.bones[t].matrixWorld.compose(this.wp[t],this.wq[t],this.s[t])}setWorldQ(t,e){const n=this.par[t];this.r[t].copy(this.wq[n]).multiply(this.pre[t]).invert().multiply(e),this.wq[t].copy(e)}}const ro=new W,ra=new W,H1=new W,Eh=new W,hs=new Ne,bl=new Ne;function va(i,t,e,n,s,a,o=1){const r=i.wp[t],l=i.t[e].length(),c=i.t[n].length();ro.copy(s).sub(r);let h=ro.length();const u=(l+c)*.999;h>u&&(ro.multiplyScalar(u/h),h=u),h=Math.max(h,Math.abs(l-c)+.01);const d=ro.normalize(),p=(l*l-c*c+h*h)/(2*h),x=Math.sqrt(Math.max(0,l*l-p*p));ra.copy(a).addScaledVector(d,-a.dot(d)),ra.lengthSq()<1e-6&&ra.set(0,0,1).addScaledVector(d,-d.z),ra.normalize();const v=H1.copy(r).addScaledVector(d,p).addScaledVector(ra,x),m=(b,w,E)=>{const M=Eh.copy(i.wp[w]).sub(i.wp[b]).normalize();hs.setFromUnitVectors(M,E),o<1&&hs.slerp(bl.identity(),1-o),i.setWorldQ(b,hs.multiply(i.wq[b]))},f=v.clone().sub(r).normalize();m(t,e,f),i.fkOne(e);const _=Eh.copy(r).addScaledVector(d,h).sub(i.wp[e]).normalize().clone();i.fkOne(n),m(e,n,_),i.fkOne(n)}const Ah=O1.map(i=>({n:i[0],p:i[1],t:new W(...i[2]),q:new Ne(...i[3]),bp:new W(...i[4]),bq:new Ne(...i[5])}));function G1(i={}){const t=[];return Ah.forEach((e,n)=>{const s=i[e.n]??1,a=e.p>=0?Ah[e.p]:null,o=a?e.bp.clone().sub(a.bp).multiplyScalar(s).add(t[e.p].bp):new W(0,e.bp.y*(i.leg??1)+.012,0);t.push({n:e.n,p:e.p,bp:o,bq:e.bq.clone(),t:e.t.clone().multiplyScalar(s),q:e.q.clone()})}),t}class V1{constructor(t){const e=new DataView(t),n=e.getUint32(0,!0);this.h=JSON.parse(new TextDecoder().decode(new Uint8Array(t,4,n))),this.buf=t,this.o=4+n;for(const s of Object.values(this.h.clips))s.q=new Int16Array(t,this.o+s.o,s.n*80),s.h=new Int16Array(t,this.o+s.o+s.n*160,s.n*3)}sample(t,e,n,s=1){const a=this.h.clips[t];let o=e*a.fps,r,l;a.loop?(o=(o%a.n+a.n)%a.n,r=Math.floor(o),l=(r+1)%a.n):(o=Math.max(0,Math.min(a.n-1.001,o)),r=Math.floor(o),l=Math.min(a.n-1,r+1));const c=o-r,h=a.q,u=n.w+s,d=u>0?s/u:1;for(let x=0;x<20;x++){const v=(r*20+x)*4,m=(l*20+x)*4;hs.set(h[v],h[v+1],h[v+2],h[v+3]).normalize(),bl.set(h[m],h[m+1],h[m+2],h[m+3]).normalize(),hs.slerp(bl,c),d>=1?n.q[x].copy(hs):n.q[x].slerp(hs,d)}const p=a.h;for(let x=0;x<3;x++){const v=(p[r*3+x]*(1-c)+p[l*3+x]*c)/8e3,m="xyz"[x];n.h[m]=d>=1?v:n.h[m]+(v-n.h[m])*d}return n.w=u,a}}const Rh=()=>({q:Array.from({length:20},()=>new Ne),h:new W,w:0}),{add:li,sub:W1,sc:ya,nz:yl,lp:la}=jl,q1=i=>new W(...i),X1=()=>new Ne,Hu={mops:{l:.34,h:.25,r:.118,hip:.098,hd:1.1,sn:.3,ear:"fold",tail:"curl",c:14267268,belly:15191462,mask:2761248,earc:2761248,eye:1.3,leg:.034,neck:.7,bark:1.25},jezevcik:{l:.62,h:.17,r:.088,hip:.08,hd:.92,sn:1.05,ear:"long",tail:"thin",c:5910298,belly:10115630,mask:8012578,earc:4662031,eye:1,leg:.03,neck:.9,bark:1.35},pudl:{l:.36,h:.36,r:.11,hip:.095,hd:.92,sn:.92,ear:"puff",tail:"pom",c:13201722,belly:14388565,mask:13201722,earc:11098668,eye:1,leg:.03,neck:1,puff:1,bark:1.4},husky:{l:.56,h:.5,r:.138,hip:.115,hd:1.16,sn:.85,ear:"point",tail:"bush",c:5593958,belly:15790057,mask:16053230,earc:4475477,eye:1,iris:6731752,leg:.042,neck:1,bark:.85},vlcak:{l:.62,h:.54,r:.138,hip:.11,hd:1.18,sn:1.05,ear:"point",tail:"bush",c:10119738,belly:13081186,saddle:2301982,mask:2761504,earc:3352863,eye:.92,leg:.042,neck:1.1,bark:.72},jack:{l:.36,h:.28,r:.088,hip:.076,hd:.9,sn:.8,ear:"fold",tail:"up",c:15855334,belly:16184558,mask:11561524,earc:9062946,patch:11561524,eye:1.05,leg:.027,neck:.95,bark:1.45},corgi:{l:.48,h:.24,r:.116,hip:.112,hd:1.08,sn:.82,ear:"point",tail:"stub",c:14256702,belly:16183782,mask:16183782,earc:13202988,eye:1.05,leg:.036,neck:.85,bark:1.2},cane:{l:.6,h:.52,r:.152,hip:.122,hd:1.26,sn:.7,ear:"flop",earL:.205,tail:"otter",c:3881284,belly:4670545,mask:4933717,earc:5657186,chest:15921128,eye:.95,leg:.046,neck:1,bark:.62},labrador:{l:.6,h:.5,r:.146,hip:.122,hd:1.2,sn:.92,ear:"flop",tail:"otter",c:14465144,belly:15256984,mask:14465144,earc:12753496,eye:.95,leg:.044,neck:1,bark:.8}};function Gu({g:i,B0:t,b:e,HP:n,hh:s,hs:a,W:o,ex:r,eP:l,er:c,sn:h,c:u,bl:d,mk:p,ec:x,pf:v}){const m=X(2230539),f=a,_=[1,0,0],b=[0,1,0];t.mask;const w=(M,g,y)=>{const k=Math.cos(y);return e==="husky"||e==="corgi"?k<.3||M>3?p:u:e==="jack"?Math.sin(y)*k>-.2&&M<4?p:u:M>(e==="vlcak"?3:2)&&(e==="mops"||e==="vlcak")||M>4?p:u};i.loft([[-.105,.07,.066,.03],[-.075,.118,.112,.034],[-.01,.132,.124,.034],[.045,.122,.112,.024],[.082,.08+.02*(1-h),.066+.02*(1-h),-.012],[.082+.07*h,.064,.046,-.02],[.082+.125*h,.05,.036,-.022]].map(([M,g,y,k])=>({p:s(0,k+.012,M),r:[g*f,y*f],w:o("Head")})),{n:8,x:_,z:b,cap0:!0,cap1:!0,wob:.035+v*.05,e:2.4,col:w}),i.loft([{p:s(0,-.02,.035),r:[.052*f,(.045+.055*h)*f],w:o("Head")},{p:s(0,-.05,.04),r:[.05*f,(.04+.055*h)*f],w:o("Jaw")}],{n:8,col:m,wob:0}),i.loft([[.02,.06,.02,-.052],[.075,.058,.02,-.06],[.082+.066*h,.05,.018,-.064],[.078+.112*h,.036,.014,-.062]].map(([M,g,y,k])=>({p:s(0,k,M),r:[g*f,y*f],w:o("Jaw")})),{n:6,x:_,z:b,cap0:!0,cap1:!0,wob:.03,col:(M,g,y)=>Math.cos(y)>.5?m:e==="mops"||e==="vlcak"||e==="cane"?p:d}),i.ico(s(0,.01,.092+.13*h),ya([.028,.021,.018],f),[.012,.01,.012],o("Head"),{m:[1.6,0,0],d:0}),i.loft([[0,.026,.006,"Tongue"],[.05,.029,.006,"Tongue"],[.056,.03,.006,"Tongue2"],[.078,.031,.006,"Tongue2"],[.096,.018,.005,"Tongue2"]].map(([M,g,y,k])=>({p:s(0,-.044,.07+M*(.6+.5*h)),r:[g*f,y*f],w:o(k)})),{n:6,x:_,z:b,col:X(14377074),cap0:!0,cap1:!0,wob:.02});for(const M of[1,-1])i.tri(s(M*.03,-.03,.078+.09*h),s(M*.042,-.03,.07+.08*h),s(M*.037,-.052,.078+.086*h),[.9,.88,.8],o("Head"));const E=X(t.iris??4860950);for(const[M,g]of[[1,"L"],[-1,"R"]]){const y=li(n,[M*r,l[1],l[2]]),k=c*(M>0?1.04:.96);i.ico(y,k,P=>jt([.8,.81,.84],(.8+.2*P[1])*(.55+.45*Math.max(0,P[2]))),o("Eye"+g),{d:1,m:[1.2,0,0]});const C=(P,I,q,N,U)=>{for(let B=0;B<U;B++){const nt=B/U*6.2832,mt=(B+1)/U*6.2832;i.tri(li(y,[0,0,I]),li(y,[Math.cos(nt)*P,Math.sin(nt)*P,I-P*P/(2*k)-5e-4]),li(y,[Math.cos(mt)*P,Math.sin(mt)*P,I-P*P/(2*k)-5e-4]),q,o("Eye"+g),N)}};C(k*.6,k*1.015,E,[1,0,0],7),C(k*.38,k*1.035,[.01,.008,.01],[1.5,0,0],6),i.quad(...[[-.05,.2],[.12,.2],[.12,.38],[-.05,.38]].map(([P,I])=>li(y,[P*k+k*.12,I*k,k*1.045])),[1,1,1],o("Eye"+g),[0,.5,0]),i.ico(y,k*1.12,jt(u,.85),o("Lid"+g),{d:1,cut:P=>P[1]<-.05}),i.box(li(y,[0,c*1.1,c*.5]),[c*1.15,c*.24,c*.5],jt(e==="husky"?X(16053230):x,.9),o("Brow"+g),{x:yl([1,-M*.18,-M*.2])});const z=s(M*.085,.11,-.015),D=o("Ear"+g),R=t.ear;if(R==="hare")i.tube([s(M*.045,.105,-.01),s(M*.06,.22,-.045),s(M*.072,.345,-.08),s(M*.07,.44,-.125)],[[.026*f,.012*f],[.04*f,.014*f],[.036*f,.012*f],[.008*f,.004*f]],(P,I)=>P===2?jt(x,.45):I===1||I===2?ii(x,X(14256768),.5):x,D,{n:5,ref:[0,0,1]});else if(R==="point"){const P=s(M*.04,.12,0),I=s(M*.122,.092,-.01),q=s(M*.088,.092,-.055),N=s(M*.108,.245,-.012),U=s(M*.085,.112,.02);i.tri(P,U,N,ii(x,X(14256768),.45),D),i.tri(U,I,N,ii(x,X(14256768),.45),D),i.tri(I,q,N,x,D),i.tri(q,P,N,x,D)}else{const P=t.earL||{fold:.085,flop:.125,long:.185,puff:.15}[R],I={fold:.04,flop:.046,long:.05,puff:.058}[R];if(R==="puff")for(let q=0;q<5;q++)i.ico(li(z,ya([M*(.03+q*.004),.012-q*.036,-.004+q%2*.012],f)),(.046-q*.002)*f,jt(x,.95+.1*(q%2)),D,{wob:.22,s:q+M});else{const q=t.earL?[s(M*.058,.116,-.022),s(M*.128,.1,-.018),s(M*.16,.092-P*.5,-.006),s(M*.15,.092-P,.01)]:[s(M*.06,.122,0),s(M*.118,.112,.01),s(M*.142,.112-P*.55,.02),s(M*.134,.112-P,.028)];i.tube(q,[[I*f,.014*f],[I*1.1*f,.014*f],[I*1.05*f,.012*f],[I*.4*f,.008*f]],x,D,{n:5,ref:[0,0,1]})}}}if(v)for(let M=0;M<16;M++){const g=M*2.4,y=1-M/16*.9,k=Math.sqrt(1-y*y);i.ico(s(Math.sin(g)*k*.085,.13+y*.06,Math.cos(g)*k*.075-.035),.046*f,jt(u,.95+.15*(M%3)/2),o("Head"),{wob:.22,s:M})}}const Ch=["FL","FR","BL","BR"];function Vu(i,t={}){const e={...Hu[i],...t},n=new Hs(t.seed||11,.09),s=[],a={},o=(G,O,st)=>{a[G]=s.length,s.push({n:G,p:O===null?-1:a[O],bp:q1(st),bq:X1()})},r=e.l*.92,l=e.h*.88,c=e.r*1.18,h=e.hip*1.18,u=.88*e.hd;e.leg*=1.28;const d=l+c*.35,p=r*.42,x=-r*.48,v=e.neck,m=[0,d+c*.7+.135*v*u,p+c*.72+.06*v*u],f=(G,O,st)=>[m[0]+G*u,m[1]+O*u,m[2]+st*u],_=e.sn,b=.054*e.eye*u,w=.058*u,E=[0,.074*u,.068*u];o("Root",null,[0,d,0]),o("Chest","Root",[0,d,p*.35]),o("Hips","Root",[0,d-.01,x*.5]),o("Neck","Chest",[0,d+c*.35,p+c*.25]),o("Head","Neck",m),o("Jaw","Head",f(0,-.03,.05)),o("Tongue","Jaw",f(0,-.044,.07)),o("Tongue2","Tongue",f(0,-.044,.07+.05*(.6+.5*_)));for(const[G,O]of[[1,"L"],[-1,"R"]])o("Eye"+O,"Head",li(m,[G*w,E[1],E[2]])),o("Lid"+O,"Head",li(m,[G*w,E[1],E[2]])),o("Brow"+O,"Head",li(m,[G*w,E[1]+b*1.25,E[2]+b*.6])),o("Ear"+O,"Head",f(G*.085,.11,-.015));const M=[0,d+h*.55,x-h*.55];o("Tail","Hips",M),o("Tail2","Tail",li(M,[0,.08*u,-.09*u])),Ch.forEach((G,O)=>{const st=O%2?-1:1,ct=O<2,Mt=st*(ct?c*.62:h*.66),dt=ct?d-c*.12:d-h*.1,xt=ct?p*.82:x*.86;o(G,ct?"Chest":"Hips",[Mt,dt,xt]),o(G+"2",G,[Mt,dt*.5,xt+(ct?-.018:.03)]),o(G+"3",G+"2",[Mt,.03,xt+(ct?0:-.035)])});const g=G=>[[a[G],1]],y=(G,O,st)=>[[a[G],1-st],[a[O],st]],k=X(e.c),C=X(e.belly),z=e.saddle?X(e.saddle):k,D=X(e.mask),R=X(e.earc),P=e.patch?X(e.patch):null;X(2230539);const I=G=>Math.cos(G)<-.35,q=G=>Math.cos(G)>.55,N=e.puff?1:0;n.loft([[x-h*.7,.35,-.01,g("Hips")],[x-h*.3,.86,0,g("Hips")],[x*.55,1,0,g("Hips")],[0,.9,0,g("Root")],[p*.55,1.02,-.004,g("Chest")],[p+c*.25,1,0,g("Chest")],[p+c*.72,.62,.02,y("Chest","Neck",.4)]].map(([G,O,st,ct],Mt)=>{const dt=Mt<3?h:Mt===3?(h+c)/2:c;return{p:[0,d+st,G],r:[dt*O*(i==="corgi"?1.05:1),dt*O*1.06],w:ct}}),{n:8,ph:0,x:[1,0,0],z:[0,1,0],cap0:!0,cap1:!0,wob:.05+N*.1,col:(G,O,st)=>e.chest&&G>4&&Math.cos(st)<.2?X(e.chest):I(st)?C:(q(st)||e.saddle&&Math.cos(st)>.1)&&G>0&&G<5?z:P&&(G*7+O*3)%11<3?P:k}),n.tube([[0,d+c*.1,p+c*.1],la([0,d+c*.2,p+c*.4],m,.5),li(m,[0,-.02,-.02*u])],[c*.8,c*.6*(i==="mops"?1.2:1),.105*u],(G,O)=>O===0||O===5||O===1?z:k,[g("Chest"),g("Neck"),g("Head")],{n:7,wob:.05+N*.1});const U=[1,0,0],B=[0,1,0];if(Gu({g:n,B0:e,b:i,HP:m,hh:f,hs:u,W:g,ex:w,eP:E,er:b,sn:_,c:k,bl:C,mk:D,ec:R,pf:N}),N)for(let G=0;G<26;G++){const O=G*2.4,st=p*.9-G/26*r*.62;n.ico([Math.sin(O)*c*.86,d+Math.cos(O)*c*.84,st],c*.42,jt(k,.92+.2*(G%3)/2),g(st>0?"Chest":"Root"),{wob:.2,s:G})}const nt={curl:[[0,0,0],[0,.06,-.03],[.03,.085,.01],[.02,.055,.035]],thin:[[0,0,0],[0,.035,-.1],[0,.09,-.17],[0,.15,-.21]],pom:[[0,0,0],[0,.06,-.03],[0,.12,-.05]],bush:[[0,0,0],[0,.01,-.12],[0,.06,-.24],[0,.15,-.31]],up:[[0,0,0],[0,.06,-.04],[0,.13,-.05]],stub:[[0,0,0],[0,.025,-.03]],otter:[[0,0,0],[0,.025,-.13],[0,.07,-.25],[0,.12,-.33]]}[e.tail],mt={curl:[.024,.024,.02,.01],thin:[.02,.015,.01,.004],pom:[.013,.012,.012],bush:[.034,.06,.058,.01],up:[.014,.012,.006],stub:[.04,.03],otter:[.034,.03,.022,.008]}[e.tail],rt=Math.max(.75,l/.5+.25);if(n.tube(nt.map(G=>li(M,ya(G,rt))),mt.map(G=>G*rt),G=>e.saddle&&G<2?z:k,nt.map((G,O)=>O<2?y("Tail","Tail2",O*.6):g("Tail2")),{n:5,ref:[1,0,0],wob:.1}),e.tail==="pom")for(let G=0;G<5;G++)n.ico(li(M,[Math.sin(G*2)*.016,.125*rt+Math.cos(G*2)*.016,-.055*rt]),.036,jt(k,1.05),g("Tail2"),{wob:.2,s:G});if(Ch.forEach((G,O)=>{const st=O<2,ct=s[a[G]].bp.toArray(),Mt=s[a[G+"2"]].bp.toArray(),dt=s[a[G+"3"]].bp.toArray(),xt=e.leg,Qt=O%2?-1:1,Lt=i==="husky"||i==="corgi"||i==="jack"||i==="vlcak"?C:k;n.tube([li(ct,[-Qt*.012,xt*.8,0]),la(ct,Mt,.35),Mt,la(Mt,dt,.5),li(dt,[0,-.006,0])],st?[xt*1.7,xt*1.45,xt*1,xt*.86,xt*.9]:[xt*1.9,xt*1.95,xt*1.05,xt*.82,xt*.88],Vt=>Vt<2?k:Lt,[g(st?"Chest":"Hips"),g(G),y(G,G+"2",.5),g(G+"2"),y(G+"2",G+"3",.5)],{n:6,ref:[0,0,1],wob:.04+N*.1}),n.loft([[-xt*.75,.72,.7],[xt*.3,1.12,.92],[xt*1.5,.96,.66],[xt*1.95,.5,.4]].map(([Vt,bt,qt])=>({p:[dt[0],xt*.62*qt,dt[2]+Vt],r:[xt*bt,xt*.62*qt],w:g(G+"3")})),{n:6,x:U,z:B,col:Lt,cap0:!0,cap1:!0,wob:.04}),N&&n.ico(la(Mt,dt,.55),xt*1.9,jt(k,1.02),g(G+"2"),{wob:.2,s:O})}),t.collar!==null){const G=la([0,d+c*.2,p+c*.4],m,.52),O=yl(W1(m,[0,d+c*.1,p+c*.1])),st=yl(jl.cr(O,[1,0,0])),ct=c*.66*(i==="mops"?1.15:1);n.loft([-.014,.014].map(Mt=>({p:li(G,ya(O,Mt)),r:[ct,ct],x:[1,0,0],z:st,w:g("Neck")})),{n:8,col:X(t.collar??2854864),m:[.5,0,0],wob:.01}),n.ico(li(G,ya(st,st[1]>0?-ct-.014:ct+.014)),.014,X(15906588),g("Neck"),{m:[1.6,.1,0]})}return{geo:n.build(!0),defs:s,ix:a,tris:n.tris,B:e,breed:i,hs:u,h:l,by:d,l:r,r:c,zc:p,zh:x,er:b}}function $1(i){return Vu("jack",{l:.24,h:.14,r:.07,hip:.088,hd:.66,sn:.42,ear:"hare",tail:"stub",c:i?15906588:10123086,belly:15392713,mask:i?15906588:11044186,earc:i?16766042:9070658,patch:null,eye:1.35,leg:.022,neck:.5,collar:null,seed:21})}const{add:wi,sub:Ph,sc:ui,nz:Bi,cr:K1,lp:di}=jl;function Y1(i){const t=i.sex==="f",e=new Hs(i.seed||7,.085),n=mn((i.seed||7)+5),s=.7*(i.leg||1),a=.86,o={leg:s,LCalf:s,RCalf:s,LFoot:s,RFoot:s,LForearm:a,RForearm:a,LHand:a,RHand:a,Head:1,LUpperArm:t?.86:1.02,RUpperArm:t?.86:1.02},r=G1(o),l={};r.forEach((K,Z)=>l[K.n]=Z);const c=(t?1.52:1.54)*(i.head||1),h=r[l.Head].bp.clone().add(new W(0,-.012,.006)),u=(K,Z,ot)=>[h.x+K*c,h.y+Z*c,h.z+ot*c],d=()=>new Ne,p=(i.eye||[.044,.041]).map(K=>K*1),x=i.ex??.0465,v=.138,m=.104,f=l.Head,_=i.animal?Hu[i.animal]:null,b=_?u(0,.085,.01):null,w=_?c*.86*_.hd:0,E=(K,Z,ot)=>[b[0]+K*w,b[1]+Z*w,b[2]+ot*w],M=(K,Z,ot)=>{l[K]=r.length,r.push({n:K,p:Z,bp:new W(...ot),bq:d()})};if(_){const K=_.sn,Z=.058*w,ot=.074*w,$=.068*w;M("Jaw",f,E(0,-.03,.05)),M("Tongue",l.Jaw,E(0,-.044,.07)),M("Tongue2",l.Tongue,E(0,-.044,.07+.05*(.6+.5*K)));for(const[kt,ft]of[[1,"L"],[-1,"R"]])M("Eye"+ft,f,[b[0]+kt*Z,b[1]+ot,b[2]+$]),M("Lid"+ft,f,[b[0]+kt*Z,b[1]+ot,b[2]+$]),M("Brow"+ft,f,[b[0]+kt*Z,b[1]+ot+.065*w,b[2]+$+.03*w]),M("Ear"+ft,f,E(kt*.085,.11,-.015))}else M("Jaw",f,u(0,.045,-.035)),M("Tongue",l.Jaw,u(0,.012,.045)),M("Tongue2",l.Tongue,u(0,.012,.092)),M("EyeL",f,u(x,v,m)),M("EyeR",f,u(-x,v,m)),M("LidL",f,u(x,v,m)),M("LidR",f,u(-x,v,m)),M("BrowL",f,u(x,.188,.118)),M("BrowR",f,u(-x,.188,.118));const g=K=>[[l[K],1]],y=(K,Z,ot)=>[[l[K],1-ot],[l[Z],ot]],k=K=>r[l[K]].bp.toArray(),C=X(i.skin||14920582),z=X(i.hair?.c??3810326),D=X(i.hair?.c2??i.hair?.c??3810326),R=X(i.top.c),P=X(i.top.shirt??15263456),I=X(i.bot.c),q=X(i.shoes??15329250),N=X(2230539),U=g("Head"),B=i.belly||0,nt=i.beard==="stubble"||i.beard==="scruff",mt=i.wide||1,rt=r[0].bp.y,G=K=>rt+K,O=i.top.t,st=[[-.115,.088,.078,0,g("Bip01")],[-.03,.16,.12,0,g("Bip01")],[.07,.158,.116,.4,y("Bip01","Spine",.5)],[.19,t?.128:.15,t?.096:.108,1,y("Spine","Spine1",.5)],[.33,t?.146:.168,t?.118:.116,.75,y("Spine1","Spine2",.5)],[.46,t?.16:.196,.122,.2,g("Spine2")],[.545,t?.14:.178,.092,0,g("Spine2")],[.6,.08,.07,0,y("Spine2","Neck",.4)]].map(([K,Z,ot,$,kt],ft)=>({p:[0,G(K),-.012+B*$*.055+(ft>4?-.012:0)],r:[Z*mt+B*$*.03,ot*(mt*.5+.5)+B*$*.085],w:kt,ao:ft<2?.7:1})),ct=O==="blazer"||O==="jacket"||O==="coat"||O==="vest",Mt=K=>Math.abs(Math.atan2(Math.sin(K),Math.cos(K)))<.3,dt={blazer:1,coat:1,hoodie:1,sweater:1,jacket:1}[O];if(e.loft(st,{n:8,col:(K,Z,ot)=>_?Mt(ot)&&K>2?X(_.chest??_.belly):K<2?jt(R,.9):R:K<2?dt?jt(R,.92):I:ct&&Mt(ot)&&K>=(O==="coat"?4:3)?P:O==="polo"&&Mt(ot)&&K>=5?C:R,cap0:!0,c0:I,cap1:!0,wob:.035}),dt||O==="dress"){const K=O==="coat"?.4:O==="dress"?.42:.15,Z=O==="dress"?1.35:1.1,ot=[{p:[0,G(.075),-.012+B*.03],r:[st[2].r[0]*1.03,st[2].r[1]*1.04],w:st[2].w},{p:[0,G(.075-K*.5),-.012],r:[.176*mt*(1+(Z-1)*.5),.136+B*.02],w:g("Bip01")}];K>.3?ot.push({p:[0,G(.075-K),-.012],r:[.185*mt*Z,.15*Z],w:g("Bip01"),ao:.8}):ot[1].p[1]=G(.075-K),e.loft(ot,{n:8,col:($,kt,ft)=>ct&&Mt(ft)&&O==="coat"?jt(I,.8):R,wob:.05})}else _||e.loft([{p:[0,G(.045),-.012+B*.03],r:[st[2].r[0]*1.03,st[2].r[1]*1.03],w:st[2].w},{p:[0,G(.085),-.012+B*.03],r:[st[2].r[0]*1.02,st[2].r[1]*1.02],w:st[2].w}],{n:8,col:X(i.belt??2759698)});if(ct)for(const K of[1,-1]){const Z=st[5].r[1]-.012;e.tri([K*.012,G(.22),st[3].r[1]+B*.13+.004],[K*.1,G(.44),Z+.012],[K*.056,G(.585),.062],jt(R,1.35),g("Spine2")),e.tri([K*.1,G(.44),Z+.012],[K*.118,G(.5),Z-.01],[K*.056,G(.585),.062],jt(R,1.2),g("Spine2"))}if(O==="jacket"){e.box([0,G(.2),st[3].r[1]-.006+B*.14],[.012,.16,.012],X(12171709),g("Spine1"),{});for(const K of[1,-1])e.box([K*.062,G(.38),.108],[.06,.008,.01],X(13224397),g("Spine2"),{x:Bi([1,K*.55,0])})}if(O==="hoodie"){e.tube([[-.095,G(.585),.02],[-.085,G(.6),-.075],[0,G(.585),-.125],[.085,G(.6),-.075],[.095,G(.585),.02]],[.022,.045,.058,.045,.022],jt(R,.92),g("Spine2"),{n:5});for(const K of[1,-1])e.tube([[K*.035,G(.555),.085],[K*.04,G(.49),.122],[K*.036,G(.42),.122]],.006,X(15921386),g("Spine2"),{n:3});e.box([0,G(.13),st[3].r[1]+.004+B*.13],[.17,.09,.02],jt(R,.86),g("Spine"))}if(i.top.print){const K=i.top.print.map(X),Z=ot=>ot<.3?.112:.118;for(let ot=0;ot<15;ot++){const $=ot%2?1:-1,kt=$*(.02+n()*.085),ft=.2+n()*.3,zt=.012+n()*.022,A=.008+n()*.03,S=Z(ft)+.01-Math.abs(kt)*.22;e.tri([kt-zt,G(ft),S],[kt+zt,G(ft+(n()-.5)*.03),S],[kt+(n()-.5)*zt*2,G(ft+A),S],K[ot%K.length],g(ft>.38?"Spine2":"Spine1"))}}if(O==="polo"||O==="shirt")for(const K of[1,-1])e.quad([0,G(.555),.078],[K*.06,G(.535),.088],[K*.078,G(.6),.03],[K*.05,G(.625),.04],jt(R,1.25),g("Spine2"));O==="sweater"&&e.loft([{p:[0,G(.575),-.022],r:[.092,.08],w:g("Spine2")},{p:[0,G(.625),-.018],r:[.074,.066],w:g("Neck")}],{n:8,col:jt(R,1.12)});const xt=t?.052:.07*(i.neck||1);if(e.loft([{p:[0,G(.575),-.014],r:[xt*1.18,xt*1.1],w:y("Spine2","Neck",.5)},{p:[0,G(.64),-.006],r:[xt,xt],w:g("Neck")},{p:[0,h.y+.035*c,.002],r:[xt*1.02,xt*1.05],w:g("Head"),ao:.55}],{n:7,col:jt(C,.93)}),i.scarf){const K=X(i.scarf);e.loft([{p:[0,G(.565),-.004],r:[.108,.1],w:g("Spine2")},{p:[0,G(.6),0],r:[.118,.112],w:g("Spine2")},{p:[0,G(.645),0],r:[.096,.092],w:g("Neck")},{p:[0,G(.655),0],r:[.066,.064],w:g("Neck")}],{n:9,col:K,wob:.14}),e.box([.052,G(.47),.128],[.078,.22,.026],jt(K,.9),g("Spine2"),{y:Bi([.12,1,.02])})}if(i.collar){const K=X(i.collar),Z=G(.625);e.loft([{p:[0,Z-.017,-.006],r:[xt*1.24,xt*1.24],w:g("Neck")},{p:[0,Z+.017,-.004],r:[xt*1.22,xt*1.22],w:g("Neck")}],{n:9,col:K,m:[.5,0,0]}),e.ico([0,Z-.036,xt*1.28],[.017,.02,.007],X(15906588),g("Neck"),{m:[1.6,.15,0]});for(let ot=0;ot<7;ot++){const $=(ot-3)*.62+.3;e.ico([Math.sin($)*xt*1.27,Z,Math.cos($)*xt*1.27-.005],.008,X(14211806),g("Neck"),{m:[1.4,0,0]})}}for(const K of[1,-1]){const Z=K>0?"L":"R",ot=k(Z+"UpperArm"),$=k(Z+"Forearm"),kt=k(Z+"Hand"),ft=i.top.t==="vest"?P:R,zt={tee:.42,polo:.5,dress:.3,vest:0}[O]??1,A=t?.049:.064*(.6+.4*mt),S=t?.038:.05;Bi(Ph($,ot)),e.ico(wi(ot,[-K*.014,-.006,0]),[A*1.22,A*1.16,A*1.2],ft,y(Z+"Clavicle",Z+"UpperArm",.5),{d:0,wob:.05}),e.ico(wi(ot,[-K*.07,.006,-.004]),[A*1.35,A*1.02,A*1.25],O==="vest"?R:ft,y("Spine2",Z+"Clavicle",.6),{d:0,wob:.05}),e.tube([di(ot,$,.02),di(ot,$,.22),di(ot,$,.5),di(ot,$,.92),di($,kt,.12),di($,kt,.55),di($,kt,.97)],[A*1.02,A*1.12,A*1.04,A*.92,S*1.05,S*.98,S*.78],Tt=>{const L=Tt/6;return zt>=1?Tt===5&&i.top.cuff!==void 0?X(i.top.cuff):ft:L<zt?ft:O==="vest"?P:C},[y(Z+"Clavicle",Z+"UpperArm",.8),g(Z+"UpperArm"),g(Z+"UpperArm"),y(Z+"UpperArm",Z+"Forearm",.35),y(Z+"UpperArm",Z+"Forearm",.75),g(Z+"Forearm"),g(Z+"Forearm")],{n:6,ref:[0,0,1]}),i.band&&K>0&&e.tube([di($,kt,.82),di($,kt,.93)],S*.98,X(i.band),g(Z+"Forearm"),{n:6,ref:[0,0,1],m:[.8,0,0]});const H=Bi([K*.05,-.066,.052]),at=Bi(Ph([0,.1,1],ui(H,H[2]+H[1]*.1))),Q=Bi(K1(H,at)),lt=t?1.1:1.34,ht=(Tt,L,et)=>wi(kt,wi(wi(ui(H,Tt*lt),ui(at,L*lt)),ui(Q,et*lt*K))),it=g(Z+"Hand"),tt=i.gloves!==void 0?X(i.gloves):C,vt=_?X(15328474):tt;e.loft([[-.012,.026,.021],[.03,.044,.026],[.078,.05,.026],[.1,.046,.02]].map(([Tt,L,et])=>({p:ht(Tt,0,0),r:[L*lt,et*lt],x:at,z:Q,w:it})),{n:6,col:tt,cap0:!0,cap1:!0,wob:.03});for(let Tt=0;Tt<4;Tt++){const L=(Tt-1.5)*-.0245,et=[.92,1.04,1,.8][Tt];e.tube([ht(.09,L,.002),ht(.09+.036*et,L*1.05,-.012),ht(.086+.056*et,L*1.05,-.042),ht(.07+.05*et,L,-.066)],[.0145*lt,.0142*lt,.013*lt,.01*lt].map(ut=>_?ut*1.35:ut),ut=>ut>1?vt:tt,it,{n:4,ref:at})}e.tube([ht(.018,.036,-.004),ht(.046,.06,-.018),ht(.08,.062,-.034)],[.017*lt,.0155*lt,.011*lt],tt,it,{n:4,ref:Q})}i.bot.t==="shorts"||i.bot.t;for(const K of[1,-1]){const Z=K>0?"L":"R",ot=k(Z+"Thigh"),$=k(Z+"Calf"),kt=k(Z+"Foot"),ft=t?.08:.09*(.5+.5*mt),zt=i.bot.flare||1,A=i.bot.t==="skirt"||O==="dress"?0:i.bot.t==="shorts"?3:9;e.tube([wi(ot,[-K*.01,.035,-.006]),di(ot,$,.22),di(ot,$,.62),di(ot,$,.97),di($,kt,.2),di($,kt,.6),di($,kt,.985)],[ft*1.02,ft*1.06,ft*.86,ft*.7,ft*.72,ft*.62*zt,ft*.62*zt],Q=>Q<A?I:i.socks&&Q>4?X(i.socks):C,[y("Bip01",Z+"Thigh",.5),g(Z+"Thigh"),g(Z+"Thigh"),y(Z+"Thigh",Z+"Calf",.4),y(Z+"Thigh",Z+"Calf",.85),g(Z+"Calf"),g(Z+"Calf")],{n:7,ref:[0,0,1],ao:Q=>.72+.28*Q}),i.bot.t==="shorts"&&e.tube([di(ot,$,.3),di(ot,$,.72)],[ft*1.1,ft*1.16],I,g(Z+"Thigh"),{n:7,ref:[0,0,1],cap0:!1,cap1:!1});const S=g(Z+"Foot"),H=kt[0]+K*.008,at=0;e.loft([[-.075,.034,.07,.04],[-.045,.043,.095,.05],[.015,.046,.088,.046],[.085,.052,.058,.032],[.145,.048,.045,.026],[.178,.026,.036,.016]].map(([Q,lt,ht,it])=>({p:[H,at+.012+ht/2,kt[2]+Q],r:[lt,ht/2],w:S})),{n:6,x:[1,0,0],z:[0,1,0],col:Q=>_&&Q>3?X(15328474):q,cap0:!0,cap1:!0,wob:.02,e:3}),e.loft([[-.08,.036],[0,.049],[.09,.055],[.15,.049],[.186,.026]].map(([Q,lt])=>({p:[H,at+.01,kt[2]+Q],r:[lt,.013],w:S})),{n:4,ph:.5,x:[1,0,0],z:[0,1,0],col:X(i.sole??16052974),cap0:!0,cap1:!0,wob:0,e:6})}if(_){const K=ot=>ot==="Head"?U:g(ot);return Gu({g:e,B0:{..._},b:i.animal,HP:b,hh:E,hs:w,W:K,ex:.058*w,eP:[0,.074*w,.068*w],er:.054*_.eye*w,sn:_.sn,c:X(_.c),bl:X(_.belly),mk:X(_.mask),ec:X(_.earc),pf:0}),e.tube([[0,G(.02),-.115],[0,G(.04),-.22],[0,G(.13),-.33],[0,G(.26),-.36]],[.034,.03,.022,.008],R,g("Bip01"),{n:5,ref:[1,0,0]}),{geo:e.build(!0),defs:r,ix:l,leg:s,hs:w,tris:e.tris,P:i,sit:0,up:1,Bh:_}}const Qt=i.jaw||(t?.9:1),Lt=X(13589066),Vt=i.beardc!==void 0?X(i.beardc):jt(z,1.15),bt=K=>({p:u(0,K[0],0),r:[K[1]*c,0],f:[K[2]*c,K[3]*c],w:K[4]||U,ao:K[5]??1}),qt=(K,Z,ot)=>{const $=Math.abs(Math.atan2(Math.sin(Z),Math.cos(Z)));let kt=C;return nt&&(ot||K===0&&$<1.9)&&(kt=ii(C,Vt,$<1.75?.46:.2)),!ot&&K<=1&&$>.4&&$<1.2&&(kt=ii(kt,Lt,t?.2:.1)),kt};e.loft([bt([.03,.088,.112,.09]),bt([.078,.105*(i.cheek||1),.114,.11]),bt([.132,.109,.098,.122]),bt([.174,.111,.118,.124]),bt([.228,.105,.106,.12]),bt([.276,.082,.072,.094]),bt([.302,.04,.03,.052])],{n:10,col:(K,Z,ot)=>qt(K,ot),m:(K,Z,ot)=>{const $=Math.abs(Math.atan2(Math.sin(ot),Math.cos(ot)));return[0,0,K<=1&&$<1.25?.75:0]},cap0:!0,c0:N,cap1:!0,e:2.5,wob:.018});const Zt=g("Jaw");e.loft([bt([.023,.087*Qt,.111,.062,Zt]),bt([-.014,.082*Qt,.112,.05,Zt]),bt([-.05,.062*Qt,.104+(i.chin||0),.03,Zt]),bt([-.07,.034*Qt,.084+(i.chin||0),0,Zt,.8])],{n:10,col:(K,Z,ot)=>qt(0,ot,!0),cap0:!0,c0:N,cap1:!0,e:2.5,wob:.018}),e.loft([{p:u(0,.032,0),r:[.08*c,0],f:[.1*c,.07*c],w:U},{p:u(0,.014,0),r:[.078*Qt*c,0],f:[.098*c,.05*c],w:Zt}],{n:10,col:N,wob:0,e:2.5});const ve=X(16183264);e.box(u(0,.0235,.092),ui([.092,.013,.02],c),ve,U,{m:[.6,0,0],taper:[1.1,1]}),i.gap&&e.box(u(.006,.022,.1035),ui([.012,.016,.004],c),N,U),e.box(u(0,.0275,.088),ui([.074,.01,.02],c),jt(ve,.92),Zt,{m:[.6,0,0]});const Ze=t?X(i.lips??12076095):jt(C,.74);for(const K of[1,-1])e.box(u(K*.017,.0355,.1125),ui([.036,.011,.012],c),Ze,U,{x:Bi([1,-K*.14,-K*.18])}),e.box(u(K*.017,.0165,.1115),ui([.033,.012,.012],c),Ze,Zt,{x:Bi([1,K*.1,-K*.18])});e.loft([[0,.022,.008,"Tongue"],[.047,.027,.008,"Tongue"],[.053,.028,.008,"Tongue2"],[.074,.03,.008,"Tongue2"],[.09,.017,.006,"Tongue2"]].map(([K,Z,ot,$])=>({p:u(0,.018,.04+K),r:[Z*c,ot*c],w:g($)})),{n:6,x:[1,0,0],z:[0,1,0],col:X(13916522),cap0:!0,cap1:!0,wob:.02});const _e=i.nose||1,yi=u(0,.15,.11),Le=u(0,.084,.116+.046*_e),Je=u(0,.068,.112);for(const K of[1,-1]){const Z=u(K*.027*(.7+.3*_e),.078,.108);e.tri(yi,Z,Le,C,U,[0,0,1]),e.tri(Z,Je,Le,jt(C,.82),U,[0,0,1]),e.ico(u(K*.112,.116,-.01),ui([.016,.034,.024],c),jt(C,.95),U,{wob:.1})}const Re=X(i.iris??5996446);if([[1,"L"],[-1,"R"]].forEach(([K,Z],ot)=>{const $=p[ot]*c,kt=u(K*x,v,m),ft=g("Eye"+Z);e.ico(kt,$,H=>jt([.9,.91,.93],(.84+.16*H[1])*(.72+.28*Math.max(0,H[2]))),ft,{d:1,m:[1.2,0,0]});const zt=(H,at,Q,lt,ht=7)=>{const it=wi(kt,[0,0,at]);for(let tt=0;tt<ht;tt++){const vt=tt/ht*6.2832,Tt=(tt+1)/ht*6.2832;e.tri(it,wi(kt,[Math.cos(vt)*H,Math.sin(vt)*H,at-H*H/(2*$)-5e-4]),wi(kt,[Math.cos(Tt)*H,Math.sin(Tt)*H,at-H*H/(2*$)-5e-4]),Q,ft,lt)}};zt($*.46,$*1.015,Re,[1,0,0]),zt($*.27,$*1.035,[.012,.01,.012],[1.5,0,0],6),e.quad(...[[-.05,.2],[.1,.2],[.1,.34],[-.05,.34]].map(([H,at])=>wi(kt,[H*$+$*.12,at*$,$*1.04])),[1,1,1],ft,[0,.5,0]);const A=jt(ii(C,t?X(i.shadow??11038812):C,.5),.8);e.ico(kt,$*1.11,A,g("Lid"+Z),{d:1,cut:H=>H[1]<-.05}),t&&e.quad(...[[-.95,.06,.55],[.95,.06,.55],[.98,-.06,1.16],[-.98,-.06,1.16]].map(([H,at,Q])=>wi(kt,[H*$*.98,at*$,Q*$])),[.02,.015,.015],g("Lid"+Z)),e.ico(wi(kt,[0,-$*.1,-$*.16]),$*1.04,jt(C,.78),U,{d:1,cut:H=>H[1]>-.8});const S=i.brow||1;e.box(u(K*x,.19,.114),ui([.05,.0125*S,.018],c),i.hair?.t==="bald"?X(4863268):jt(z,t?.8:.9),g("Brow"+Z),{x:Bi([1,-K*.1,-K*.22])})}),Wu[i.hair?.t||"short"]?.({g:e,h:u,hs:c,W:U,B:g,B2:y,hair:z,hair2:D,R:n,D:r,ix:l,Y:G,skin:C}),i.beard==="full"&&e.loft([...i.beardc!==void 0?[bt([.016,.092,.116,.03,Zt]),bt([-.03,.088,.12,.02,Zt]),bt([-.074,.062,.112,0,Zt]),bt([-.096,.03,.09,-.03,Zt])]:[bt([.02,.094,.122,.02,Zt]),bt([-.03,.092,.126,.01,Zt]),bt([-.085,.064,.12,-.01,Zt]),bt([-.125,.026,.1,-.04,Zt])]],{n:10,col:Vt,cap1:!0,wob:.09,skip:(K,Z)=>K===0&&(Z===9||Z===0)&&!1}),i.beard==="full")for(const K of[1,-1])e.tube([u(K*.112,.105,.03),u(K*.108,.06,.05),u(K*.094,.022,.07)],[.012*c,.02*c,.018*c],Vt,U,{n:4});if(i.beard==="full"||i.beard==="must")for(const K of[1,-1])e.tube([u(0,.056,.128),u(K*.03,.05,.126),u(K*.06,.032,.104),...i.beard==="must"?[u(K*.076,.02,.092)]:[]],i.beard==="must"?[.015*c,.016*c,.012*c,.003]:[.013*c,.013*c,.007*c],Vt,U,{n:5});if(i.beard==="scruff"||i.beard==="knir"){const K=i.beard==="knir"?1.25:.8;for(const Z of[1,-1])e.tube([u(0,.058,.121),u(Z*.028,.054,.12),u(Z*.054,.04,.106)],[.0085*K*c,.0092*K*c,.004*c],Vt,U,{n:4});if(i.beard==="scruff"){e.tube([u(0,-.04,.104),u(0,-.066,.1)],[.03*c,.02*c],Vt,Zt,{n:6});for(const Z of[1,-1])e.tube([u(Z*.09,.006,.03),u(Z*.068,-.04,.066),u(Z*.028,-.066,.09)],[.01*c,.014*c,.012*c],ii(C,Vt,.75),Zt,{n:4})}}if(i.beard==="goat"&&e.tube([u(0,-.048,.098),u(0,-.08,.108),u(0,-.125,.098)],[.026*c,.022*c,.004],Vt,Zt,{n:5}),i.glasses){const K=i.glasses,Z=K==="rect",ot=X(K==="round"?2825232:Z?11186357:1052692),$=K==="oval"||Z?[.018,.016,.018]:null;for(const kt of[1,-1]){const ft=u(kt*x,v-.002,m+p[0]+.006),zt=(K==="oval"?.05:Z?.062:.048)*c,A=(K==="oval"?.032:Z?.038:.046)*c,S=Z?4:9,H=Z?Math.PI/4:0;for(let at=0;at<S;at++){const Q=H+at/S*6.2832,lt=H+(at+1)/S*6.2832,ht=(it,tt,vt=0)=>wi(ft,[Math.cos(it)*zt*tt,Math.sin(it)*A*tt,vt]);$&&e.tri(ft,ht(Q,.96),ht(lt,.96),$,U,[1.6,0,0]),e.quad(ht(Q,1,.004),ht(lt,1,.004),ht(lt,.8,.004),ht(Q,.8,.004),ot,U,[.8,0,0]),e.quad(ht(Q,1,.004),ht(lt,1,.004),ht(lt,1,-.008),ht(Q,1,-.008),ot,U,[.8,0,0])}e.box(u(kt*.102,v+.006,.062),ui([.006,.008,.13],c),ot,U,{z:Bi([kt*.16,0,1]),x:Bi([1,0,-kt*.16])})}e.box(u(0,v+.006,m+p[0]+.008),ui([.018,.007,.007],c),ot,U)}if(i.earring)for(const K of[1,-1])e.ico(u(K*.118,.07,-.006),.009,X(15777856),U,{m:[1.8,.1,0]});const pe=i.hat;if(pe){const K=X(pe.c),Z=X(pe.c2??pe.c);pe.t==="cap"?(e.loft([bt([.205,.116,.12,.13]),bt([.25,.114,.112,.126]),bt([.3,.088,.08,.098]),bt([.322,.04,.034,.046])],{n:10,col:(ot,$)=>$%5===4?Z:K,cap1:!0,wob:.01}),e.loft([{p:u(0,.214,.1),r:[.088*c,.006],w:U},{p:u(0,.208,.165),r:[.08*c,.006],w:U},{p:u(0,.198,.205),r:[.046*c,.005],w:U}],{n:4,x:[1,0,0],z:[0,1,0],col:Z,cap1:!0,wob:0,e:6})):pe.t==="beanie"?(e.loft([bt([.185,.12,.124,.134]),bt([.215,.122,.126,.136]),bt([.217,.115,.118,.128]),bt([.275,.104,.1,.114]),bt([.325,.062,.056,.07]),bt([.342,.02,.018,.022])],{n:10,col:ot=>ot<2?Z:K,cap1:!0,wob:.025}),pe.pom&&e.ico(u(0,.362,-.01),.036*c,Z,U,{d:1,wob:.2})):pe.t==="hat"?(e.loft([bt([.205,.185,.19,.19]),bt([.214,.19,.196,.196]),bt([.222,.12,.122,.13]),bt([.224,.118,.12,.128]),bt([.246,.117,.119,.127]),bt([.315,.098,.098,.104]),bt([.322,.06,.08,.08])],{n:10,col:ot=>ot===3?Z:K,cap0:!0,cap1:!0,wob:.02}),pe.feather&&e.tri(u(.112,.235,-.02),u(.13,.345,-.09),u(.122,.25,-.06),X(10470234),U)):pe.t==="police"?(e.loft([bt([.2,.118,.122,.13]),bt([.236,.118,.122,.13]),bt([.268,.152,.16,.15]),bt([.292,.148,.15,.146]),bt([.3,.08,.08,.08])],{n:10,col:(ot,$)=>ot===0?Z:K,cap1:!0,wob:.01}),e.box(u(0,.205,.14),ui([.15,.008,.062],c),[.01,.01,.012],U,{y:Bi([0,1,.35]),m:[1.2,0,0]}),e.ico(u(0,.252,.142),.018*c,X(15321162),U,{m:[1.6,.1,0]})):pe.t==="hood"&&e.loft([bt([0,.128,.06,.14]),bt([.1,.134,.086,.15]),bt([.2,.134,.118,.148]),bt([.275,.108,.104,.122]),bt([.325,.05,.05,.06])],{n:10,col:K,cap1:!0,wob:.04,skip:(ot,$)=>ot<2&&($===9||$===0||$===8)})}if(i.crown){const K=X(15775530),Z=[1.8,.15,0];e.loft([bt([.232,.112,.114,.126]),bt([.262,.116,.118,.13])],{n:10,col:K,m:Z,wob:0});for(let ot=0;ot<10;ot++){const $=(ot+.5)/10*6.2832,kt=Math.sin($),ft=Math.cos($),zt=[Math.cos($),0,-Math.sin($)],A=u(kt*.117,.258,ft*(ft>0?.117:.129)-.002),S=.036*c;e.tri(wi(A,ui(zt,S)),wi(A,ui(zt,-S)),u(kt*.128,.345,ft*.13),K,U,Z),e.ico(u(kt*.129,.35,ft*.131),.012*c,X(ot%2?13180986:16180912),U,{m:Z}),e.ico(u(kt*.119,.247,ft*(ft>0?.12:.131)),.011*c,X(ot%2?2781136:13180986),U,{m:Z})}}if(i.cape){const K=X(i.cape),Z=X(15919830),ot=X(1841172),$=mt*1.04,kt=[[.6,.11,.105,g("Spine2")],[.5,.215,.165,g("Spine2")],[.3,.225,.185,g("Spine1")],[.06,.24,.205,g("Bip01")],[-.16,.262,.235,g("Bip01")],[-.27,.275,.25,g("Bip01")]].map(([ft,zt,A,S])=>({p:[0,G(ft),-.03],r:[zt*$,0],f:[A*.55+B*.02,A],w:S}));e.loft(kt,{n:12,col:(ft,zt,A)=>{const S=Math.abs(Math.atan2(Math.sin(A),Math.cos(A)));return S<.95?null:ft===0||ft===4||S<1.42?(ft*5+zt*3)%7===0?ot:Z:K},wob:.06}),e.loft([{p:[0,G(.52),-.012],r:[.205*$,.15],w:g("Spine2")},{p:[0,G(.59),-.01],r:[.165*$,.135],w:g("Spine2")},{p:[0,G(.635),-.008],r:[.105,.1],w:g("Neck")}],{n:12,col:(ft,zt)=>(ft*3+zt*2)%7===0?ot:Z,wob:.16})}if(i.medal){const K=X(14722346),Z=[1.6,.1,0],ot=st[5].r[1]+.02;for(const $ of[1,-1])e.tube([[$*.075,G(.61),.055],[$*.06,G(.5),ot],[$*.018,G(.4),ot+.012+B*.03]],.008,K,g("Spine2"),{n:4,m:Z});e.box([0,G(.345),ot+.014+B*.05],[.13,.088,.016],K,g("Spine2"),{m:Z,taper:[.86,1]}),e.box([0,G(.352),ot+.024+B*.05],[.08,.01,.004],X(4862480),g("Spine2")),e.box([0,G(.332),ot+.024+B*.05],[.096,.012,.004],X(4862480),g("Spine2"))}if(i.bag==="fanny"&&(e.loft([{p:[0,G(.05),-.01],r:[.176*mt,.136+B*.05],w:g("Bip01")},{p:[0,G(.075),-.01],r:[.176*mt,.138+B*.06],w:g("Bip01")}],{n:8,col:X(i.bagc??8006608)}),e.box([.02,G(.045),.15+B*.07],[.15,.085,.055],X(i.bagc??8006608),g("Bip01"),{taper:[.9,.7]}),e.box([.02,G(.052),.181+B*.07],[.11,.01,.006],X(16765502),g("Bip01"))),i.bag==="back"){e.box([0,G(.36),-.185],[.25,.34,.14],X(i.bagc??4090698),g("Spine2"),{taper:[.85,.75]}),e.box([0,G(.27),-.262],[.18,.13,.04],jt(X(i.bagc??4090698),.8),g("Spine2"));for(const K of[1,-1])e.tube([[K*.09,G(.53),-.1],[K*.095,G(.575),-.01],[K*.095,G(.47),.11],[K*.11,G(.3),.1]],.014,jt(X(i.bagc??4090698),.7),g("Spine2"),{n:4})}if(i.headphones){const K=X(i.headphones);for(const Z of[1,-1])e.ico(u(Z*.124,.118,-.008),ui([.02,.04,.04],c),K,U,{d:1});e.tube([-1.35,-.8,-.27,.27,.8,1.35].map(Z=>u(Math.sin(Z)*.128,.15+Math.cos(Z)*.178,-.008)),.011,jt(K,.7),U,{n:4})}return{geo:e.build(!0),defs:r,ix:l,leg:s,hs:c,tris:e.tris,P:i,sit:0}}const Ji=({g:i,h:t,hs:e,W:n,hair:s,k:a=1,low:o=.06,c:r})=>i.loft([[o,.112,.02,.118],[.13,.1165,.02,.132],[.186,.1185,.06,.134],[.232,.1135,.115,.13],[.284,.092,.086,.104],[.314,.046,.04,.058]].map(l=>({p:t(0,l[0],0),r:[l[1]*e*a,0],f:[l[2]*e*a,l[3]*e*a],w:n})),{n:10,col:r||s,cap1:!0,wob:.05,skip:(l,c)=>l<3&&(c===9||c===0||c===8||l<2&&c===1)}),Wu={bald(){},fuzz(i){const{g:t,h:e,hs:n,W:s,hair:a,skin:o}=i,r=ii(o,a,.55);t.loft([[.07,.1125,0,.12],[.13,.114,0,.127],[.19,.115,.02,.129],[.236,.1085,.05,.122]].map(l=>({p:e(0,l[0],0),r:[l[1]*n*.985,0],f:[l[2]*n,l[3]*n*.985],w:s})),{n:10,col:r,wob:.01,skip:(l,c)=>c===9||c===0||c===8||c===1})},buzz(i){Ji({...i,k:.985})},short(i){Ji(i);const{g:t,h:e,hs:n,W:s,hair:a,R:o}=i;for(let r=0;r<9;r++){const l=(r-4)*.022;t.tube([e(l,.222,.104-Math.abs(l)*.3),e(l*1.05,.262+o()*.014,.1),e(l*1.1,.3+o()*.012,.052)],[.017*n,.018*n,.008*n],jt(a,.9+o()*.3),s,{n:4})}},swept(i){Ji(i);const{g:t,h:e,hs:n,W:s,hair:a,R:o}=i;for(let r=0;r<9;r++){const l=(r-4)*.0245+(o()-.5)*.008,c=.012+.018*o()-Math.abs(l)*.1;t.tube([e(l*.95,.222-Math.abs(l)*.16,.11-Math.abs(l)*.5),e(l*1+(o()-.5)*.012,.262+c-Math.abs(l)*.22+o()*.012,.084-Math.abs(l)*.3),e(l*1.02,.298+c-Math.abs(l)*.32+o()*.012,.02),e(l*1.02+(o()-.5)*.02,.298+c*.6-Math.abs(l)*.36,-.05),e(l*.9,.238+o()*.02,-.112-o()*.012)],[.013*n,(.026+o()*.008)*n,(.028+o()*.008)*n,.025*n,.006*n],jt(a,.85+o()*.4),s,{n:5})}},fringe(i){Ji(i);const{g:t,h:e,hs:n,W:s,hair:a,R:o}=i;for(let r=0;r<8;r++){const l=r/7,c=.07-l*.15,h=-.12+l*.03;t.tube([e(.05-l*.02,.3,c*.6),e(-.01,.322-l*.006,c+.024),e(-.074,.286-l*.012,c+.04-l*.02),e(h,.205+l*.012+o()*.014,c+.04-l*.03)],[.016*n,.03*n,.03*n,.008*n],jt(a,.85+o()*.4),s,{n:5})}for(let r=0;r<6;r++){const l=r/5;t.tube([e(.046,.302,.06-l*.14),e(.094,.278,.062-l*.14),e(.12,.196+o()*.02,.046-l*.13)],[.016*n,.025*n,.007*n],jt(a,.85+o()*.4),s,{n:5})}for(const[r,l]of[[-.046,.232],[-.08,.226],[-.018,.242]])t.tube([e(r+.05,.304,.078),e(r+.018,.282,.112),e(r,l,.124)],[.02*n,.02*n,.004*n],jt(a,.8+o()*.4),s,{n:4})},mullet(i){Ji(i),Wu.short(i);const{g:t,h:e,hs:n,W:s,B2:a,hair:o,R:r}=i;for(let l=0;l<9;l++){const c=(l-4)*.026;t.tube([e(c,.15,-.12),e(c*1.15,.04,-.14),e(c*1.25,-.06,-.14-r()*.02),e(c*1.35,-.13-r()*.03,-.125)],[.022*n,.024*n,.02*n,.004],jt(o,.85+r()*.35),s,{n:4})}},curly(i){const{g:t,h:e,hs:n,W:s,B2:a,hair:o,hair2:r,R:l}=i;Ji({...i,k:1.02});const c=(h,u,d,p,x=s)=>t.ico(e(h,u,d),[p*n*(.85+l()*.3),p*n,p*n*(.85+l()*.3)],ii(o,r,l()*.8),x,{wob:.16,s:l()*50,ao:v=>.62+.38*Math.max(0,v[1])});for(let h=0;h<34;h++){const u=h*2.39996,d=1-h/34*1.05,p=Math.sqrt(Math.max(0,1-d*d)),x=Math.sin(u)*p,v=Math.cos(u)*p;v>.35&&d<.62||c(x*.122,.165+d*.15,v*.128-.01,.03+l()*.012)}for(const h of[1,-1])for(let u=0;u<17;u++){const d=u/16;c(h*(.118+Math.sin(d*3)*.034+(l()-.5)*.036),.175-d*.37,.026-d*.01+(l()-.5)*.072,.032+l()*.014-d*.006,d>.5?a("Head","Neck",(d-.5)*1.2):s)}for(let h=0;h<30;h++){const u=(h+l()*.8)/30,d=h*2.39996;c(Math.sin(d)*.105,.165-u*.36,-.108-Math.abs(Math.cos(d))*.036-Math.sin(u*2.6)*.022,.038+l()*.014,u>.5?a("Head","Neck",u-.5):s)}},wavy(i){const{g:t,h:e,hs:n,W:s,B2:a,hair:o,hair2:r,R:l}=i;Ji({...i,k:1.03,c:ii(o,r,.35)});const c=(h,u,d,p,x,v)=>{const m=l()*6,f=7,_=[],b=[],w=[];for(let E=0;E<f;E++){const M=E/(f-1),g=Math.min(1,M*3);_.push(e(h+(d-h)*g+Math.sin(m+M*8)*.011*M,.31-M*x-(g<1,0),u+(p-u)*g+Math.cos(m+M*8)*.012*M)),b.push(M>.45?a("Head","Neck",Math.min(.8,(M-.45)*1.4)):s),w.push([v*n*(M<.15?.7:1-.75*Math.max(0,M-.72)/.28),v*.62*n*(1-.7*Math.max(0,M-.72)/.28)])}t.tube(_,w,()=>ii(o,r,l()),b,{n:5})};for(const h of[1,-1])c(h*.01,.08,h*.118,.062,.52,.026),c(h*.012,.05,h*.134,.034,.58,.03),c(h*.014,.02,h*.142,0,.62,.032),c(h*.014,-.02,h*.138,-.04,.62,.034),c(h*.012,-.05,h*.108,-.092,.62,.036),c(h*.008,-.07,h*.064,-.126,.63,.036),c(h*.004,-.08,h*.02,-.138,.62,.034)},bun(i){const{g:t,h:e,hs:n,W:s,hair:a,hair2:o,R:r}=i;Ji({...i,c:ii(a,o,.3)});for(let l=0;l<11;l++){const c=(l/10-.5)*2.9;t.tube([e(Math.sin(c)*.1,.224,Math.cos(c)*.098),e(Math.sin(c)*.088,.3,Math.cos(c)*.06-.02),e(Math.sin(c)*.026,.33,-.06)],[.014*n,.021*n,.012*n],ii(a,o,r()),s,{n:4})}for(let l=0;l<9;l++){const c=l*.7;t.ico(e(Math.cos(c)*.03,.372+Math.sin(c*1.7)*.02,-.066+Math.sin(c)*.03),.03*n,ii(a,o,r()),s,{wob:.2,s:l})}for(const l of[1,-1])t.tube([e(l*.098,.205,.07),e(l*.116,.12,.076),e(l*.112,.03,.08),e(l*.118,-.03,.072)],[.008*n,.01*n,.008*n,.002],o,s,{n:4})},pony(i){const{g:t,h:e,hs:n,W:s,B2:a,hair:o,hair2:r,R:l}=i;Ji({...i,k:1}),t.tube([e(0,.235,-.12),e(0,.24,-.185),e(0,.15,-.225),e(0,.02,-.215),e(0,-.08,-.19)],[.022*n,.04*n,.044*n,.036*n,.006],c=>ii(o,r,l()),s,{n:6}),t.ico(e(0,.236,-.135),.03*n,X(14829419),s)},perm(i){const{g:t,h:e,hs:n,W:s,hair:a,hair2:o,R:r}=i;Ji(i);for(let l=0;l<46;l++){const c=l*2.39996,h=1-l/46*1.35,u=Math.sqrt(Math.max(0,1-h*h)),d=Math.sin(c)*u,p=Math.cos(c)*u;p>.3&&h<.55||t.ico(e(d*.125,.17+h*.145,p*.13-.012),.034*n,ii(a,o,r()),s,{wob:.14,s:l})}},side(i){const{g:t,h:e,hs:n,W:s,hair:a,R:o}=i;for(const r of[1,-1])for(let l=0;l<7;l++)t.ico(e(r*.114,.09+l%3*.042,-.02-l*.014),[.018*n,.026*n,.026*n],jt(a,.85+o()*.3),s,{wob:.15,s:l});for(let r=0;r<6;r++)t.ico(e((r-2.5)*.036,.11+r%2*.03,-.124),.026*n,a,s,{wob:.15,s:r})},dread(i){const{g:t,h:e,hs:n,W:s,B2:a,hair:o,hair2:r,R:l}=i;Ji(i);for(let c=0;c<22;c++){const h=.7+c/21*4.88,u=Math.sin(h),d=Math.cos(h);t.tube([e(u*.06,.305,d*.06-.01),e(u*.125,.22,d*.125),e(u*.14,.06,d*.14-.005),e(u*(.14+l()*.02),-.09-l()*.06,d*.15-.01)],[.012*n,.014*n,.013*n,.008*n],ii(o,r,l()),s,{n:4})}}},gt=(i=0,t=0,e=0)=>new W(i,t,e),Uo=gt(0,1,0),kh=gt(1,0,0),qu=gt(0,0,1),j1=new Yt,Dt=(i,t=0,e=1)=>Math.max(t,Math.min(e,i)),Li=(i,t,e)=>i+(t-i)*e,It=(i,t,e,n)=>t+(i-t)*Math.exp(-e*n),Pn=i=>Math.atan2(Math.sin(i),Math.cos(i)),He=(i,t,e,n)=>i+Pn(t-i)*(1-Math.exp(-e*n)),kn=(i,t,e)=>(e=Dt((e-i)/(t-i)),e*e*(3-2*e)),Ke=new vn,ci=new Ne,be=new Ne,we=new Ne,We=gt(),xe=gt(),Pe=gt(),ri=gt(),Ai={clips:null,height:()=>0},Rr=new Map;let Cr;const Z1=()=>{Cr||=De({});const i=Cr.clone();return i.uniforms={...Cr.uniforms,uBlush:{value:0},uFade:{value:1},uFill:{value:1},uFlash:{value:new he(1,1,1,0)}},i};function J1(i){const t=JSON.stringify(i);return Rr.has(t)||Rr.set(t,i.breed?i.breed==="hare"?$1(i.gold):Vu(i.breed,i.o||{}):Y1(i)),Rr.get(t)}class Xu{constructor(t){this.def=t;const e=this.H=J1(t);this.rig=new B1(e.defs),this.ix=e.ix,this.mesh=new Tf(e.geo,Z1()),this.mesh.frustumCulled=!1,this.mesh.matrixAutoUpdate=!1,this.mesh.bindMode="detached",this.mesh.bind(this.rig.skel,j1),this.mesh.layers.enable(2),this.big=1,this.pos=gt(),this.yaw=0,this.v=0,this.t=Math.random()*10,this.face={open:1,jaw:0,tongue:0,look:null,bulge:0,brow:0,browUp:0,dizzy:0,blush:0,ly:0,lp:0,bl:2,blink:0,talk:0},this.visible=!0,this.air=0,this.handF=null}doFace(t){const e=this.face,n=this.rig,s=this.ix,a=s.Head;ci.copy(n.bq[a]).invert(),this.faceQ=(this.faceQ||new Ne).copy(n.wq[a]).multiply(ci),e.bl-=t,e.bl<0&&(e.bl=1.4+Math.random()*3.6,e.blink=1),e.blink=Math.max(0,e.blink-t*7);let o=Math.sin(this.t*.7)*.12,r=0;e.look&&(We.copy(e.look).sub(n.wp[a]),be.copy(this.faceQ).invert(),We.applyQuaternion(be),o=Dt(Math.atan2(We.x,Math.max(.05,We.z)),-.62,.62),r=Dt(-Math.atan2(We.y,Math.hypot(We.x,We.z)),-.5,.5)),e.ly=It(e.ly,o,14,t),e.lp=It(e.lp,r,14,t);const l=e.dizzy;[["L",1],["R",-1]].forEach(([p,x])=>{const v=this.t*(x>0?5.1:-6.3),m=e.bulge>.5?(Math.random()-.5)*.1:0;n.r[s["Eye"+p]].setFromEuler(Ke.set(e.lp*(1-l)+Math.sin(v)*.55*l+m,e.ly*(1-l)+Math.cos(v)*.55*l-x*.06+m,0));const f=1+e.bulge*.38;n.s[s["Eye"+p]].setScalar(f),n.s[s["Lid"+p]].setScalar(f);const _=Dt(Math.max(e.blink>.5?(1-e.blink)*2:e.blink*2,1-e.open-(x>0?0:.06)*(e.open<.9?1:0)));n.r[s["Lid"+p]].setFromEuler(Ke.set(Li(-1.12,.62,_),0,0)),n.r[s["Brow"+p]].setFromEuler(Ke.set(0,0,-x*e.brow*.5)),n.off.set(0,e.browUp*.022,0),n.t[s["Brow"+p]].copy(this["bt"+p]||=n.t[s["Brow"+p]].clone()),be.copy(n.pre[s["Brow"+p]]),n.t[s["Brow"+p]].add(n.off.applyQuaternion(be))});const c=Dt(e.jaw+(e.talk>0?Math.abs(Math.sin(this.t*17))*.35*Math.min(1,e.talk*4):0),0,1);e.talk=Math.max(0,e.talk-t),n.r[s.Jaw].setFromEuler(Ke.set(c*.62,0,0));const h=e.tongue,u=Math.sin(this.t*13)*.12*h;n.r[s.Tongue].setFromEuler(Ke.set(-c*.3+u*.3,u*.5,0));const d=1+h*.95;n.s[s.Tongue].set(1+h*.1,1,d),this.tb2||=n.t[s.Tongue2].clone(),n.t[s.Tongue2].copy(this.tb2).multiplyScalar(d),n.s[s.Tongue2].set(1+h*.15,1+h*.4,1+h*3.6),n.r[s.Tongue2].setFromEuler(Ke.set(h*1.15+u*1.6+c*.1,u*2.2,0)),this.mesh.material.uniforms.uBlush.value=e.blush,n.fk(this.fx0)}mouth(t=ri){const e=this.ix.Head,n=this.H.hs;return t.set(0,this.H.B?-.035*n:.02*n,this.H.B?(.1+.11*this.H.B.sn)*n:.135*n).applyQuaternion(this.faceQ||ci.identity()).add(this.rig.wp[e])}headTop(t=gt()){return t.copy(this.rig.wp[this.ix.Head]).add(We.set(0,(this.H.B?.26:.42)*this.H.hs+.1,0))}neck(t=gt()){return t.copy(this.rig.wp[this.ix.Neck]).lerp(this.rig.wp[this.ix.Head],.5)}across(t,e){const n=this.ix[t],s=this.rig;if(n===void 0)return;const a=(this.axs||={})[t]||=(()=>{const o=gt(0,1,0).applyQuaternion(s.bq[n].clone().invert());this.H.B&&o.set(0,0,1);const r=[Math.abs(o.x),Math.abs(o.y),Math.abs(o.z)],l=r.indexOf(Math.max(...r));return[0,1,2].map(c=>c===l?0:1)})();s.s[n].set(1+a[0]*(e-1),1+a[1]*(e-1),1+a[2]*(e-1))}fatten(t){const e=this.fat||0;if(e<.01&&!this.wasFat)return;this.wasFat=e>.01;const n=(this.bounce||0)-(this.lb||0);this.lb=this.bounce||0,this.jv=(this.jv||0)+(-90*(this.jg||0)-7*(this.jv||0)+n/Math.max(t,.004)*9)*t,this.jg=Dt((this.jg||0)+this.jv*t,-.25,.25);const s=1+this.jg*Math.min(1,e);this.H.B?(this.across("Root",(1+e*.85)*s),this.across("Hips",(1+e*.55)*s),this.across("Chest",(1+e*.5)*s),this.across("Neck",1+e*.25),["FL","FR","BL","BR"].forEach(a=>this.across(a,1+e*.25))):(this.across("Bip01",(1+e*.5)*s),this.across("Spine",(1+e*.95)*s),this.across("Spine1",(1+e*.95)*s),this.across("Spine2",(1+e*.42)*s),this.across("Neck",1+e*.55),["LThigh","RThigh"].forEach(a=>this.across(a,1+e*.42)),["LUpperArm","RUpperArm","LCalf","RCalf"].forEach(a=>this.across(a,1+e*.26))),this.rig.s[this.ix.Jaw].set(1+e*.2,1+e*.1,1+e*.08)}commit(){if(this.big!==1||this.wasBig){const t=this.big,e=this.pos;this.mesh.matrix.set(t,0,0,e.x*(1-t),0,t,0,e.y*(1-t),0,0,t,e.z*(1-t),0,0,0,1),this.mesh.matrixWorldNeedsUpdate=!0,this.wasBig=t!==1}this.fatten(this.dtl||.016),this.rig.write(),this.rig.skel.update()}dispose(){this.mesh.removeFromParent(),this.mesh.material.dispose(),this.rig.skel.dispose()}}class Zl extends Xu{constructor(t){super(t),this.kind="biped",this.fx0=20,this.pose=Rh(),this.pose2=Rh(),this.ph=Math.random()*5,this.act=null,this.lean=gt(),this.leanT=gt(),this.leashT=null,this.tension=0,this.beer=!1,this.beerLv=1,this.sit=0,this.mode="stand",this.modeT=0,this.roll=0,this.drunk=0,this.f=t.sex==="f",this.dance=0,this.crouch=0,this.hold=0,this.up=gt(0,1,0)}play(t,e={}){const n=Ai.clips.h.clips[t];this.act={name:t,t:e.from||0,d:e.dur||n.dur,w:0,full:!!e.full,loop:!!e.loop,sp:e.sp||1}}setMode(t){this.mode!==t&&(this.mode=t,this.modeT=0)}update(t){this.t+=t,this.dtl=t,this.modeT+=t;const e=this.rig,n=this.ix,s=this.H,a=this.pose,o=Ai.clips,r=this.f,l=Math.abs(this.v),c=s.leg*1;a.w=0;const h=r?["idle","walk","run","sprint"]:["midle","mwalk","mrun","msprint"],u=o.h.clips[h[1]],d=o.h.clips[h[2]],p=o.h.clips[h[3]],x=u.trav*c/u.dur,v=d.trav*c/d.dur,m=p.trav*c/p.dur;let f=[0,0,0,0];l<x?(f[1]=Dt(l/x),f[0]=1-f[1]):l<v?(f[2]=(l-x)/(v-x),f[1]=1-f[2]):(f[3]=Dt((l-v)/(m-v)),f[2]=1-f[3]);const _=(f[0]+f[1])/u.dur*Dt(l/x,.55,1.2)+f[2]/d.dur+f[3]/p.dur*Dt(l/m,1,1.5);this.ph+=t*_*(this.v<0?-1:1),f[0]>0&&o.sample(this.drunk>.55?r?"idled":"midled":h[0],this.t,a,f[0]),f[1]>0&&o.sample(this.drunk>.5?r?"walkd":"mwalkd":h[1],this.ph*(this.drunk>.5?o.h.clips[r?"walkd":"mwalkd"].dur:u.dur),a,f[1]),f[2]>0&&o.sample(h[2],this.ph*d.dur,a,f[2]),f[3]>0&&o.sample(h[3],this.ph*p.dur,a,f[3]);const b=(P,I,q,N=0)=>{if(q<=0)return;const U=this.pose2;U.w=0,o.sample(P,I,U,1);for(let B=N;B<20&&!(N&&B>=14);B++)a.q[B].slerp(U.q[B],q);N||a.h.lerp(U.h,q)};this.sit>0&&b(r?"sit2":"sit",this.t,this.sit),this.crouch>0&&b("crouch",this.t,this.crouch),this.dance>0&&b(r?"dance":"mdance",this.t*1,this.dance);const w=this.act;if(w){w.t+=t*w.sp,w.loop&&w.t>w.d&&(w.t-=w.d);const P=kn(0,.25,w.t)*(w.loop?1:1-kn(w.d-.3,w.d,w.t));b(w.name,w.t,P,w.full&&l<.4?0:1),w.t>w.d&&!w.loop&&(this.act=null)}for(let P=0;P<20;P++)e.r[P].copy(a.q[P]);const E=this.drunk;this.lean.x=It(this.lean.x,this.leanT.x+Math.sin(this.t*1.1)*.12*E,7,t),this.lean.z=It(this.lean.z,this.leanT.z+Math.sin(this.t*.83+1)*.12*E,7,t);const M=this.pos.y;ci.setFromAxisAngle(Uo,this.yaw),We.set(this.lean.z,0,-this.lean.x);const g=We.length();be.identity(),g>1e-4&&be.setFromAxisAngle(We.multiplyScalar(1/g),Dt(g,0,.9));let y=a.h.y*c+.012,k=a.h.x*c,C=a.h.z*c,z=0;(this.mode==="drag"||this.mode==="fall")&&(z=this.mode==="drag"?kn(0,.28,this.modeT):kn(0,.34,this.modeT)*(1-kn(this.fallT-.7,this.fallT,this.modeT)),this.mode==="fall"&&this.modeT>this.fallT&&this.setMode("stand")),e.wq[0].copy(be).multiply(ci),z>0&&(we.setFromAxisAngle(kh,z*1.5*(this.fallBack&&this.mode==="fall"?-1:1)+(this.ball||0)),e.wq[0].multiply(we),we.setFromAxisAngle(qu,this.roll),e.wq[0].multiply(we)),e.wq[0].multiply(e.r[0]);const D=this.mode==="drag"?Math.abs(Math.sin(this.t*15))*.05*Dt(l/4):0;if(y=Li(y,.15+D+(this.fat||0)*.16,z),We.set(k*(1-z),0,C*(1-z)).applyQuaternion(ci),e.wp[0].set(this.pos.x+We.x,M+y+this.air,this.pos.z+We.z),e.fk(1),z>0){const P=z;for(const[I,q]of[["L",1],["R",-1]]){const N=this.mode==="drag"?Math.sin(this.t*14+q)*.1:0;xe.set(q*.13,.1+Math.max(0,N),-.72).applyQuaternion(ci).add(this.pos),xe.y=Math.max(xe.y,Ai.height(xe.x,xe.z)+.09),Pe.copy(e.wp[n[I+"Foot"]]).lerp(xe,P),va(e,n[I+"Thigh"],n[I+"Calf"],n[I+"Foot"],Pe,ri.set(0,-.3,1).applyQuaternion(ci))}we.copy(ci).multiply(be.setFromAxisAngle(kh,-.25)).multiply(e.bq[n.Head]),e.wq[n.Head].slerp(we,P*.8),e.setWorldQ(n.Head,we.copy(e.wq[n.Head]))}if(this.face.look&&z<.5){const P=n.Head;we.copy(e.bq[P]).invert(),be.copy(e.wq[P]).multiply(we),We.copy(this.face.look).sub(e.wp[P]).applyQuaternion(we.copy(be).invert());const I=Dt(Math.atan2(We.x,We.z),-1.1,1.1)*.75,q=Dt(-Math.atan2(We.y,Math.hypot(We.x,We.z)),-.6,.75)*.7;this.hy=It(this.hy||0,I,6,t),this.hp=It(this.hp||0,q,6,t),we.setFromEuler(Ke.set(this.hp,this.hy,0,"YXZ")),e.setWorldQ(P,be.multiply(we).multiply(e.bq[P]).clone()),e.fk(n.Head+1)}const R=(P,I)=>I.copy(e.wp[n[P+"UpperArm"]]);if(this.leashT){this.hold=It(this.hold,1,8,t),R("R",xe),Pe.copy(this.leashT).sub(xe);const P=Pe.length()||1;Pe.multiplyScalar(1/P);const I=Li(.3,.46,Dt(this.tension));Pe.y=Li(-.65,Pe.y,Dt(this.tension*.8+.15)),Pe.normalize(),xe.addScaledVector(Pe,I),xe.lerp(e.wp[n.RHand],1-this.hold),va(e,n.RUpperArm,n.RForearm,n.RHand,xe,ri.set(-.7,-.5,-.5).applyQuaternion(ci))}else this.hold=0;if(this.beer&&!(w&&["drink","cheer"].includes(w.name))){const P=this.clink||0;R("L",xe),Pe.set(.05-.1*P,Li(-.2,.16,P),.33+.06*P).applyQuaternion(z>.5?ci:be.setFromAxisAngle(Uo,this.yaw)),xe.add(Pe),z>.5&&(xe.y=Math.max(xe.y,M+.42)),va(e,n.LUpperArm,n.LForearm,n.LHand,xe,ri.set(.8,-.6,-.3).applyQuaternion(ci))}this.wave>0&&(this.wave-=t,R("L",xe),xe.add(Pe.set(.18,.34+Math.sin(this.t*12)*.08,.1).applyQuaternion(ci)),va(e,n.LUpperArm,n.LForearm,n.LHand,xe,ri.set(.8,-.6,-.3).applyQuaternion(ci))),this.doFace(t),this.commit()}hand(t,e=gt()){const n=t==="L"?1:-1,s=this.ix[t+"Hand"];return e.set(n*.05,-.066,.052).normalize().multiplyScalar(.075).applyQuaternion(we.copy(this.rig.wq[s]).multiply(be.copy(this.rig.bq[s]).invert())).add(this.rig.wp[s])}}const Q1={walk:{o:[0,.5,.75,.25],d:.64},trot:{o:[0,.5,.5,0],d:.5},gallop:{o:[.02,.14,.55,.43],d:.34}};class Jl extends Xu{constructor(t){super(t),this.kind="quad",this.human=!t.breed,this.ph=Math.random(),this.bounce=0,this.flex=0,this.pitch=0,this.rollA=0,this.drift=0,this.spin=0,this.actn=null,this.actT=0,this.tired=0,this.tumble=0,this.headD=0,this.headY=0,this.wag=.4,this.sq=0,this.pull=gt(),this.lastYaw=0,this.legs=[];const e=this.ix,n=this.rig;if(this.human){this.fx0=20,this.L=[["LUpperArm","LForearm","LHand"],["RUpperArm","RForearm","RHand"],["LThigh","LCalf","LFoot"],["RThigh","RCalf","RFoot"]].map(a=>a.map(o=>e[o])),this.hs=.5,this.hh=.575,this.span=.6,this.reach=.4,this.sx=[.21,-.21,.13,-.13],this.sc=1;const s=a=>{const o=gt(a*.05,-.066,.052).normalize(),r=gt(0,.1,1);r.addScaledVector(o,-r.dot(o)).normalize();const l=gt().crossVectors(o,r).normalize().multiplyScalar(-a);return new Yt().makeBasis(o,l,gt().crossVectors(o,l))};this.handB=[1,-1].map(a=>new Ne().setFromRotationMatrix(s(a)).invert())}else{this.fx0=0,this.L=["FL","FR","BL","BR"].map(a=>[e[a],e[a+"2"],e[a+"3"]]);const s=this.H;this.by=s.by,this.span=s.l*.9,this.sx=this.L.map(a=>n.bp[a[2]].x),this.sz=this.L.map(a=>n.bp[a[2]].z),this.reach=s.h*.62,this.sc=Dt(s.h/.5,.34,1.1)}}do(t,e=1){this.actn=t,this.actT=0,this.actD=e}get size(){return this.human?1:this.sc}update(t){this.t+=t,this.dtl=t,this.actT+=t;const e=this.rig,n=this.ix,s=this.human?.92:this.sc,a=Math.abs(this.v);this.face,this.actn&&this.actT>this.actD&&(this.actn=null);const o=this.actn,r=this.actT,l=o?kn(0,.18,r)*(1-kn(this.actD-.2,this.actD,r)):0,c=a/Math.sqrt(s),h=c<1.7?"walk":c<4?"trot":"gallop",u=Q1[h];this.gb=this.gb||u.o.slice();for(let rt=0;rt<4;rt++){let G=u.o[rt]-this.gb[rt];G-=Math.round(G),this.gb[rt]+=G*Math.min(1,t*7)}this.duty=It(this.duty??.6,u.d,7,t);const d=(h==="walk"?.55+c*.2:h==="trot"?.85+c*.16:1.15+c*.14)*s,p=this.spin>0?4.6:Dt(a/d,0,5.2);this.ph+=t*p*(this.v<0?-1:1);const x=2*Math.PI,v=It(this.gal||0,h==="gallop"?1:0,8,t);this.gal=v;const m=Dt(a/.35),f=this.spinK=It(this.spinK||0,this.spin>0?1:0,14,t),_=Dt((c-5)/5),b=Math.cos(x*(this.ph+.1)),w=Math.sin(x*(this.ph+.1)),E=v*b*(.2+.26*_)+(o==="poop"?.52*l:0)-f*.06,M=v*w*(.1+.14*_)+(o==="beg"?1*l:0)+(o==="sit"?.62*l:0)+(o==="poop"?.3*l:0)-(o==="sniff"||o==="eat"?.17*l:0)+(o==="bark"?Math.max(0,Math.sin(r*18))*.1*l:0);this.flex=It(this.flex,E,24,t),this.pitch=It(this.pitch,M,22,t);const g=(h==="trot"?Math.abs(Math.sin(x*this.ph))*.035*m:h==="walk"?Math.sin(x*this.ph*2)*.01*m:Math.max(0,-w)*(.07+.13*_))*s+f*(Math.sin(this.t*40)*.012+.03)+(o==="bark"?Math.max(0,Math.sin(r*18))*.05*s:0);this.bounce=It(this.bounce,g,30,t);const y=Pn(this.yaw-this.lastYaw)/Math.max(t,.001);this.lastYaw=this.yaw,this.turn=It(this.turn||0,Dt(y,-6,6),10,t),this.drift=It(this.drift,Dt(-this.turn*a*.03,-1.15,1.15),5,t),this.rollA=It(this.rollA,Dt(this.turn*a*.012,-.35,.35)+(o==="pee"?.16*l*(this.peeS||1):0),8,t);const k=this.pos.y,C=this.tumble>0?this.tumble=Math.max(0,this.tumble-t):0,z=C>0?kn(0,.15,C)*kn(0,.12,this.tumD-C):0,D=C>0?1-C/this.tumD:0,R=D*x*(this.tumN||2),P=this.yaw+this.drift;ci.setFromAxisAngle(Uo,this.yaw);const I=We.set(Math.sin(P),0,Math.cos(P)).clone(),q=this.slope||0,N=(o==="sniff"||o==="eat"?.1*l:0)*(this.human?1:s),U=(o==="sit"?.3:o==="beg"?.26:o==="poop"?.2:0)*l*(this.human?1:s*.8);if(this.human){const rt=this.yoga=It(this.yoga||0,o==="yoga"?1:0,5,t),G=Math.PI/2+.13-this.pitch-q+rt*.62,O=this.bounce+rt*.07,st=this.pos.x+Math.sin(this.yaw)*this.span*.5-I.x*this.span,ct=this.pos.z+Math.cos(this.yaw)*this.span*.5-I.z*this.span,Mt=Ai.height(st,ct);be.setFromEuler(Ke.set(G+this.flex*.9+R,P,0,"YXZ")),we.setFromAxisAngle(qu,0),be.premultiply(we.setFromAxisAngle(I,this.rollA+(o==="shake"?Math.sin(r*34)*.35*l:0))),e.wq[0].copy(be).multiply(e.bq[0]),e.wp[0].set(st,Li(Mt,k,.3)+this.hh+O-U+this.air+Math.max(0,this.pitch)*-.05-f*.05,ct),z>0&&(e.wp[0].y=Li(e.wp[0].y,k+.36+Math.abs(Math.sin(R*.5))*.12+this.air,z));for(let Lt=1;Lt<20;Lt++)e.r[Lt].copy(e.r0[Lt]);const dt=-this.flex*.62+z*1+(o==="beg"?-.1*l:0);[1,2,3].forEach(Lt=>{e.fkOne(Lt),we.setFromAxisAngle(xe.set(1,0,0).applyQuaternion(be),dt),e.setWorldQ(Lt,we.multiply(e.wq[Lt]).clone())}),e.fk(4);const xt=-.1+this.headD+(o==="sniff"||o==="eat"?.95*l:0)+(o==="bark"?-.38*Math.max(0,Math.sin(r*18))*l:0)+(o==="howl"?-1*l:0)+v*w*.1,Qt=this.yaw+this.headY+(o==="shake"?Math.sin(r*34+1)*.7*l:0);be.setFromEuler(Ke.set(xt+R*(z>0?1:0)+z*.9,Qt,this.tilt||0,"YXZ")),we.copy(be).multiply(e.bq[n.Head]),e.wq[n.Neck].slerp(we,.45),e.setWorldQ(n.Neck,e.wq[n.Neck].clone()),e.fk(5),e.setWorldQ(n.Head,we.clone()),e.fk(6)}else{const rt=this.H,G=-this.pitch-q,O=this.bounce,st=this.pos.x-Math.sin(this.yaw)*0+(Math.sin(this.yaw)-I.x)*this.span*.45,ct=this.pos.z+(Math.cos(this.yaw)-I.z)*this.span*.45;be.setFromEuler(Ke.set(G+R,P,0,"YXZ")),be.premultiply(we.setFromAxisAngle(I,this.rollA+(o==="shake"?Math.sin(r*38)*.45*l:0))),e.wq[0].copy(be),e.wp[0].set(st,k+this.by+O-U*.55-N*.3+this.air+(o==="beg"?.1*s*l:0),ct),z>0&&(e.wp[0].y=Li(e.wp[0].y,k+rt.r*1.25+this.air,z));for(let Vt=1;Vt<e.n;Vt++)(Vt<this.fxEnd||!this.fxEnd)&&e.r[Vt].copy(e.r0[Vt]);e.r[n.Chest].setFromEuler(Ke.set(this.flex*.75+z*.7+(o==="sniff"||o==="eat"?.3*l:0),0,0)),e.r[n.Hips].setFromEuler(Ke.set(-this.flex*.85-z*.7,0,0)),e.fk(1);const Mt=this.headD*.8+(o==="sniff"||o==="eat"?1.05*l:0)+(o==="bark"?-.4*Math.max(0,Math.sin(r*18))*l:0)+(o==="howl"?-1*l:0)+z*.9,dt=this.yaw+this.headY+(o==="shake"?Math.sin(r*38+1)*.8*l:0);we.setFromEuler(Ke.set(Mt+(z>0?R:0),dt,this.tilt||0,"YXZ")),e.wq[n.Neck].slerp(we,o==="sniff"||o==="eat"?.8:.55),e.setWorldQ(n.Neck,e.wq[n.Neck].clone()),e.fkOne(n.Head),e.setWorldQ(n.Head,we.clone());const xt=Math.sin(this.t*(8+this.wag*10))*this.wag*.7,Qt=v*.5-(this.scared||0)*1.4+(o==="poop"?.5*l:0);e.r[n.Tail].setFromEuler(Ke.set(Qt*-.6+(this.scared||0)*1.6,xt,0)),e.r[n.Tail2].setFromEuler(Ke.set(0,xt*.9,0));const Lt=this.bounce*5/s;e.r[n.EarL].setFromEuler(Ke.set(v*-.35+Math.sin(this.t*13)*.12*v,0,-.1+Lt*.8+(this.scared||0)*-.5)),e.r[n.EarR].setFromEuler(Ke.set(v*-.35+Math.cos(this.t*12)*.12*v,0,.1-Lt*.8+(this.scared||0)*.5)),e.fk(n.Jaw)}const B=this.duty,nt=Math.min(this.reach*(1+v*.35),a*B/Math.max(p,.01)/2)*m,mt=(this.human?.13:this.reach*.4)*(1+v*.9+_*.6);for(let rt=0;rt<4;rt++){const[G,O,st]=this.L[rt],ct=rt<2,Mt=rt%2?-1:1;let dt=(this.ph+this.gb[rt])%1;dt<0&&(dt+=1);let xt,Qt;if(dt<B)xt=nt*(1-2*dt/B),Qt=0;else{const Re=(dt-B)/(1-B),pe=Re*Re*(3-2*Re);xt=nt*(-1+2*pe),Qt=mt*Math.sin(Math.PI*Re)*m}const Lt=x*dt,Vt=this.human?.2:this.reach*.55;xt=Li(xt,Math.cos(-Lt)*Vt,f),Qt=Li(Qt,Math.max(0,Math.sin(Lt)*Vt+Vt*.55),f);const bt=ct?this.yaw:P,qt=Math.sin(bt),Zt=Math.cos(bt);let ve,Ze;if(this.human)xe.copy(e.wp[G]),ve=xe.x+Zt*Mt*(ct?.015:.02),Ze=xe.z-qt*Mt*(ct?.015:.02),xt+=ct?.035:-.02;else{const Re=this.sx[rt],pe=this.sz[rt];ve=this.pos.x+(ct?0:(Math.sin(this.yaw)-I.x)*this.span*.45)+Zt*Re+qt*pe,Ze=this.pos.z+(ct?0:(Math.cos(this.yaw)-I.z)*this.span*.45)-qt*Re+Zt*pe}Pe.set(ve+qt*xt,0,Ze+Zt*xt);const _e=Ai.height(Pe.x,Pe.z),yi=this.human?ct?.062:.175:.03*(this.H.B.leg/.04);Pe.y=Math.max(_e,k-.4)+yi+Qt+this.air*.9,o==="pee"&&!ct&&Mt===(this.peeS||1)&&Pe.lerp(ri.copy(e.wp[G]).add(xe.set(Mt*.34,.1,-.12).multiplyScalar(this.human?1.15:s*.9).applyQuaternion(ci)),l),o==="beg"&&ct&&Pe.lerp(ri.copy(e.wp[G]).add(xe.set(Mt*.04,-.1+Math.sin(r*9+rt)*.05,.28).multiplyScalar(this.human?1:s).applyQuaternion(ci)),l),o==="sit"&&!ct&&Pe.addScaledVector(ri.set(Math.sin(this.yaw),0,Math.cos(this.yaw)),.24*l*(this.human?1:s)),o==="dig"&&ct&&(Pe.y+=Math.max(0,Math.sin(r*26+rt*3))*.16*s*l,Pe.addScaledVector(ri.set(Math.sin(this.yaw),0,Math.cos(this.yaw)),Math.cos(r*26+rt*3)*.13*s*l)),z>0&&(ri.copy(e.wp[G]).lerp(e.wp[0],.4),ri.y-=.02,Pe.lerp(ri,z*.85)),this.air>.12&&!z&&Pe.lerp(ri.copy(e.wp[G]).add(xe.set(Mt*.05,-.22*s,ct?.34*s:-.34*s).applyQuaternion(ci)),Dt((this.air-.12)*3)*.8);const Le=this.human?ct?ri.set(Mt*.55,.1,-1):ri.set(Mt*.5,.35,1):ct?ri.set(0,0,-1):ri.set(0,0,1);Le.applyQuaternion(be.setFromAxisAngle(Uo,bt)),this.human&&z>0&&Le.applyAxisAngle(xe.set(Zt,0,-qt),R),va(e,G,O,st,Pe,Le.clone());const Je=Qt>.01||f>.5?Dt(Qt/mt+f):0;if(this.human)if(ct){be.setFromEuler(Ke.set(Je*.9,bt+Mt*.1,0,"YXZ")),xe.set(0,-.16,1).normalize();const Re=ri.set(0,-1,-.16).normalize(),pe=new Yt().makeBasis(xe,Re,gt().crossVectors(xe,Re));we.setFromRotationMatrix(pe).premultiply(be).multiply(this.handB[rt]).multiply(e.bq[st]),e.setWorldQ(st,we.clone())}else be.setFromEuler(Ke.set(.62+Je*.7-(o==="sit"||o==="poop"?.45*l:0),bt+Mt*.12,0,"YXZ")),e.setWorldQ(st,we.copy(be).multiply(e.bq[st]).clone());else be.setFromEuler(Ke.set(Je*.8,bt,0,"YXZ")),e.setWorldQ(st,be.clone());dt<.08&&this.prevP?.[rt]>.9&&this.onStep&&a>.5&&this.onStep(rt,Pe),(this.prevP||=[])[rt]=dt}this.doFace(t),this.commit()}rear(t=gt()){const e=this.human?.36:this.H.l*.62;return t.set(this.pos.x-Math.sin(this.yaw+this.drift)*e,this.pos.y+(this.human?.34:this.by*.7),this.pos.z-Math.cos(this.yaw+this.drift)*e)}}const bs={klasika:{name:"Klasika",len:4.2,el:.06,pull:1,brk:99,kg:0,price:0,c:12727339,txt:"Poctivej popruh. Táhne oba stejně."},flexi:{name:"Samonaviják",len:9.5,el:.04,pull:.75,brk:99,kg:0,price:60,c:2106412,thin:1,txt:"Devět metrů svobody a pak ruční brzda."},guma:{name:"Bungee",len:3.6,el:1,pull:1.5,brk:99,kg:0,price:90,c:15759902,c2:16769354,txt:"Natáhni, pusť, leť. Platí pro oba."},buty:{name:"Řetěz z buřtů",len:3.8,el:.1,pull:.9,brk:99,kg:.1,price:70,c:11879470,deco:"burt",txt:"Sbíhají se na něj psi. Dá se překousnout."},svetylka:{name:"Vánoční světýlka",len:4.6,el:.05,pull:.9,brk:26,kg:0,price:80,c:2054708,thin:1,deco:"zarovka",txt:"Vidí tě celej Žižkov. Prudký trhnutí je zhasne."},hadice:{name:"Pivní hadice",len:4.4,el:.12,pull:1,brk:99,kg:.1,price:110,c:15115562,fat:1,txt:"Teče oběma směry. Pes nikam nechce, zato se motá."},kotva:{name:"Lodní řetěz",len:3.2,el:0,pull:1.7,brk:99,kg:.42,price:100,c:9147032,deco:"clanek",txt:"Neutrhne se. Ty možná jo."},bluetooth:{name:"Bluetooth",len:11,el:1,pull:.55,brk:99,kg:0,price:130,c:3111904,none:1,txt:"Bez kabelu. Občas ztratí signál."},papir:{name:"Toaleťák",len:5,el:.02,pull:.25,brk:3.2,kg:0,price:20,c:16052714,ribbon:1,txt:"Praskne, když kýchneš. Body dvojnásob."}},$e=15,Ge=new W,ls=new W,lo=new Yt,Fs=new Ne,co=new W(0,1,0);class Lh{constructor(t,e="klasika"){this.scene=t,this.p=Array.from({length:$e},()=>new W),this.o=Array.from({length:$e},()=>new W),this.wraps=[],this.wind=0,this.la=null,this.on=!0,this.init=!1,this.set(e)}set(t){this.type=t,this.d=bs[t],this.L=this.d.len,this.reel=1,this.lit=1,this.clear();const e=this.d,n=this.m=De({ns:"60.",f:e.c2?"c=mix(c,vC.zyx,0.);":""}),s=e.ribbon?2:5;this.sides=s;const a=new Fi,o=($e-1)*s*6;a.setAttribute("position",new Ie(new Float32Array(o*3),3));const r=new Float32Array(o*4),l=new Float32Array(o*4),c=X(e.c),h=e.c2?X(e.c2):null;for(let u=0;u<o;u++){const d=Math.floor(u/(s*6)),p=h&&d%2?h:c,x=e.ribbon&&d%2?.86:1;r.set([p[0]*x,p[1]*x,p[2]*x,1],u*4),l[u*4]=.3}if(a.setAttribute("aC",new Ie(r,4)),a.setAttribute("aM",new Ie(l,4)),this.mesh=new ye(a,n),this.mesh.frustumCulled=!1,this.mesh.layers.enable(2),this.scene.add(this.mesh),this.mesh.visible=!e.none&&e.deco!=="burt"&&e.deco!=="clanek",e.deco){const u=e.deco==="burt"?Ae(d=>{d.tube([[0,-.105,0],[0,-.075,.004],[0,0,.014],[0,.075,.004],[0,.105,0]],[.006,.027,.031,.027,.006],X(11879470),[[0,1]],{n:6,m:[.6,0,0]})},3):e.deco==="clanek"?Ae(d=>{const p=[];for(let x=0;x<9;x++){const v=x/8*6.283;p.push([Math.cos(v)*.036,Math.sin(v)*.066,0])}d.tube(p,.011,X(10002600),[[0,1]],{n:4,m:[1,0,0],ref:[0,0,1],cap0:!1,cap1:!1})},4):Ae(d=>{d.ico([0,-.03,0],[.017,.026,.017],[1,1,1],[[0,1]],{m:[.5,0,0]}),d.box([0,0,0],[.013,.02,.013],X(2054708))},5);this.dn=e.deco==="burt"?17:e.deco==="clanek"?30:15,this.dm=new _s(u,e.deco==="zarovka"?De({uniforms:{uLit:{value:1}},vp:"out float vI;",vw:"vI=float(gl_InstanceID);",fp:"in float vI; uniform float uLit;",f:"if(vM.x>.4){ float h=mod(vI,4.); c=h<1.?vec3(1.,.08,.05):h<2.?vec3(1.,.62,.05):h<3.?vec3(.10,.9,.18):vec3(.12,.35,1.); }",fe:"if(vM.x>.4) r+=c*uLit*(2.2+1.6*step(.5,fract(uTime*1.3+vI*.37)));"}):De({ns:"60."}),this.dn),this.dm.frustumCulled=!1,this.dm.layers.enable(2),this.scene.add(this.dm)}e.none&&(this.dm=new _s(Ae(u=>{const d=[];for(let p=0;p<=8;p++){const x=-.9+p/8*1.8;d.push([Math.sin(x)*.2,Math.cos(x)*.2-.16,0])}u.tube(d,.013,X(3902975),[[0,1]],{n:4,m:[0,1.4,0]})},6),De({}),7),this.dm.frustumCulled=!1,this.dm.layers.enable(2),this.scene.add(this.dm))}clear(){[this.mesh,this.dm].forEach(t=>{t&&(t.removeFromParent(),t.geometry.dispose(),t.material.dispose())}),this.mesh=this.dm=null}reset(t,e){for(let n=0;n<$e;n++)this.p[n].lerpVectors(t,e,n/($e-1)),this.o[n].copy(this.p[n]);this.wraps.length=0,this.wind=0,this.la=null,this.init=!0}solve(t,e,n,s){const a=this.wraps,o=f=>f<0?t:f>=a.length?e:a[f],r=(f,_,b)=>{let w=null,E=9;for(const M of n){if(b===M)continue;const g=_.x-f.x,y=_.z-f.z,k=g*g+y*y;if(k<.01)continue;const C=((M.x-f.x)*g+(M.z-f.z)*y)/k;if(C<.04||C>.96)continue;const z=f.x+g*C-M.x,D=f.z+y*C-M.z;z*z+D*D<M.r*M.r*.92&&C<E&&(w={c:M,s:Math.sign(g*(M.z-f.z)-y*(M.x-f.x))||1,dx:g,dz:y,L:Math.sqrt(k)},E=C)}return w},l=(f,_,b)=>(_.x-f.x)*(b.z-_.z)-(_.z-f.z)*(b.x-_.x);for(let f=a.length-1;f>=0;f--){const _=a[f],b=o(f-1),w=o(f+1);(l(b,_,w)*_.s<-1e-4||Math.hypot(b.x-_.x,b.z-_.z)<.05)&&a.splice(f,1)}if(a.length<7)for(let f=a.length;f>=0;f--){const _=o(f-1),b=o(f),w=r(_,b,null);if(w){const E=-w.dz/w.L*w.s,M=w.dx/w.L*w.s,g=w.c.r*1.03;a.splice(f,0,{x:w.c.x-E*g,z:w.c.z-M*g,c:w.c,s:w.s});break}}let c=0;for(let f=0;f<=a.length;f++){const _=o(f-1),b=o(f);c+=Math.hypot(b.x-_.x,b.z-_.z)}const h=o(0),u=o(a.length-1),d=Math.atan2(e.x-t.x,e.z-t.z);if(this.la!==null&&Math.hypot(e.x-t.x,e.z-t.z)<this.L*1.3){let f=d-this.la;f=Math.atan2(Math.sin(f),Math.cos(f)),this.wind+=f}this.la=d,this.wind*=1-s*.02;const p=Math.max(.7,this.L-Math.abs(this.wind)*.11);this.path=c,this.eff=p;const x=c-p,v=Math.hypot(h.x-t.x,h.z-t.z)||1,m=Math.hypot(u.x-e.x,u.z-e.z)||1;return{stretch:x,ax:(h.x-t.x)/v,az:(h.z-t.z)/v,bx:(u.x-e.x)/m,bz:(u.z-e.z)/m,wraps:a.length,P:c,eff:p}}update(t,e,n,s,a){const o=this.d,r=this.p,l=this.o;if(this.init||this.reset(e,n),this.mesh&&(this.mesh.visible=this.on&&!o.none&&o.deco!=="burt"&&o.deco!=="clanek"),this.dm&&(this.dm.visible=this.on),!this.on)return;if(o.none){const d=e.distanceTo(n),p=7;for(let x=0;x<p;x++){const v=(x/p+Ht.uTime.value*.35)%1,m=.4+v*1.2;Ge.lerpVectors(n,e,v),Ge.y+=.25*Math.sin(v*Math.PI),ls.subVectors(e,n).normalize(),Fs.setFromUnitVectors(co,ls);const f=d<o.len*.95||Math.random()>.5?1:0;lo.compose(Ge,Fs,new W(m,m,m).multiplyScalar(f)),this.dm.setMatrixAt(x,lo)}this.dm.instanceMatrix.needsUpdate=!0;return}const c=Math.max(this.eff??this.L,e.distanceTo(n))/($e-1)*(o.el>.5,1),h=Math.min(t,.033),u=o.kg>.3?-14:o.ribbon?-3:-9;for(let d=1;d<$e-1;d++)Ge.subVectors(r[d],l[d]).multiplyScalar(.965),o.ribbon&&Ge.addScaledVector(ls.set(Math.sin(Ht.uTime.value*3+d),0,Math.cos(Ht.uTime.value*2.3+d*.7)),h*h*5),l[d].copy(r[d]),r[d].add(Ge),r[d].y+=u*h*h;for(let d=0;d<9;d++){r[0].copy(e),r[$e-1].copy(n);for(let p=0;p<$e-1;p++){Ge.subVectors(r[p+1],r[p]);const x=Ge.length()||1e-4;if(x<c)continue;const v=(x-c)/x;p===0?r[1].addScaledVector(Ge,-v):p===$e-2?r[p].addScaledVector(Ge,v):(r[p].addScaledVector(Ge,v*.5),r[p+1].addScaledVector(Ge,-v*.5))}if(d%3===2)for(let p=1;p<$e-1;p++){const x=Ai.height(r[p].x,r[p].z)+.025;if(r[p].y<x&&(r[p].y=x,l[p].lerp(r[p],.4)),a&&p>2){const v=a.bx-a.ax,m=a.bz-a.az,f=Math.max(0,Math.min(1,((r[p].x-a.ax)*v+(r[p].z-a.az)*m)/(v*v+m*m+1e-6))),_=r[p].x-a.ax-v*f,b=r[p].z-a.az-m*f;_*_+b*b<a.r*a.r&&r[p].y<a.top&&(r[p].y=a.top)}for(const v of s){const m=r[p].x-v.x,f=r[p].z-v.z,_=m*m+f*f;if(_<v.r*v.r&&_>1e-6){const b=v.r/Math.sqrt(_);r[p].x=v.x+m*b,r[p].z=v.z+f*b}}}}r[0].copy(e),r[$e-1].copy(n),this.draw()}draw(){const t=this.d,e=this.p;if(this.mesh.visible){const n=this.sides,s=this.mesh.geometry.attributes.position,a=s.array;let o=0;const r=tx((this.path||0)/(this.eff||1)),l=(t.fat?.024:t.thin?.0075:.0125)*(t.el>.5?1.7/(.6+r):1),c=this.rg||=Array.from({length:$e},()=>Array.from({length:6},()=>[0,0,0]));for(let h=0;h<$e;h++){Ge.subVectors(e[Math.min($e-1,h+1)],e[Math.max(0,h-1)]).normalize();const u=Ge.z,d=-Ge.x,p=Math.hypot(u,d)||1,x=[u/p,0,d/p],v=[Ge.y*x[2],Ge.z*x[0]-Ge.x*x[2],-Ge.y*x[0]],m=t.fat?l*(1+.35*Math.max(0,Math.sin(h*1.1-Ht.uTime.value*9))):l;for(let f=0;f<n;f++)if(t.ribbon){const _=f?.05:-.05;c[h][f][0]=e[h].x+x[0]*_,c[h][f][1]=e[h].y+.012,c[h][f][2]=e[h].z+x[2]*_}else{const _=f/n*6.2832,b=Math.cos(_)*m,w=Math.sin(_)*m;c[h][f][0]=e[h].x+x[0]*b+v[0]*w,c[h][f][1]=e[h].y+v[1]*w,c[h][f][2]=e[h].z+x[2]*b+v[2]*w}}for(let h=0;h<$e-1;h++)for(let u=0;u<n;u++){const d=(u+1)%n;for(const p of[c[h][u],c[h][d],c[h+1][d],c[h][u],c[h+1][d],c[h+1][u]])a[o++]=p[0],a[o++]=p[1],a[o++]=p[2]}s.needsUpdate=!0}if(this.dm&&!t.none){const n=this.dn;for(let s=0;s<n;s++){const a=(s+.5)/n*($e-1),o=Math.floor(a),r=a-o;Ge.lerpVectors(e[o],e[Math.min($e-1,o+1)],r),ls.subVectors(e[Math.min($e-1,o+1)],e[o]);const l=ls.length();ls.normalize();let c=1;t.deco==="zarovka"?Fs.setFromAxisAngle(co,s*2.1):(Fs.setFromUnitVectors(co,ls),c=l*($e-1)/n/(t.deco==="burt"?.205:.094),t.deco==="clanek"&&s%2&&Fs.multiply(new Ne().setFromAxisAngle(co,1.57))),lo.compose(Ge,Fs,new W(1,c,1)),this.dm.setMatrixAt(s,lo)}this.dm.instanceMatrix.needsUpdate=!0,this.dm.material.uniforms.uLit&&(this.dm.material.uniforms.uLit.value=this.lit)}}}const tx=i=>Math.max(.5,Math.min(3,i));function $u(){const i=new fa,t=De({ns:"40."}),e=(n,s=!0)=>{const a=new ye(n,t);return s&&a.layers.enable(2),a.frustumCulled=!1,i.add(a),a};return e(Ae(n=>{const s=X(14674414);n.loft([{p:[0,0,0],r:[.046,.046]},{p:[0,.018,0],r:[.045,.045]}],{n:8,col:s,cap0:!0,cap1:!0,m:[1.2,0,0],wob:0});for(let a=0;a<8;a++){const o=(a+.5)/8*6.2832;n.box([Math.sin(o)*.0455,.075,Math.cos(o)*.0455],[.007,.125,.007],s,void 0,{m:[1.4,0,0],x:[Math.cos(o),0,-Math.sin(o)]})}n.loft([{p:[0,.134,0],r:[.0485,.0485]},{p:[0,.144,0],r:[.0485,.0485]}],{n:8,col:s,m:[1.4,0,0],wob:0}),n.tube([[.044,.115,0],[.078,.112,0],[.088,.075,0],[.078,.036,0],[.044,.032,0]],.0085,s,[[0,1]],{n:5,m:[1.2,0,0],ref:[0,0,1]})},2,.05)),i.beer=e(Ae(n=>n.loft([{p:[0,0,0],r:[.042,.042]},{p:[0,.112,0],r:[.0435,.0435]}],{n:8,col:X(15242524),cap1:!0,m:[.8,.22,0],wob:0}),3,.08)),i.beer.position.y=.017,i.foam=e(Ae(n=>{for(let s=0;s<9;s++){const a=s*2.4,o=s?.024:0;n.ico([Math.cos(a)*o,.004+s%3*.004,Math.sin(a)*o],.021,X(16512742),void 0,{wob:.15,s})}},4,.04)),i.level=n=>{i.beer.scale.y=Math.max(.03,n),i.beer.visible=n>.02,i.foam.position.y=.017+.112*n,i.foam.visible=n>.03,i.foam.scale.y=.4+n*.9},i.level(1),i}const Ln=new Yt,Sl=new Ne,wl=new W,zh=new W,ex=new vn,oi=[[0,1]];class ix{constructor(t,e=260){this.n=e,this.a=[],this.i=0;const n=Ae(a=>a.ico([0,0,0],1,[1,1,1],oi,{wob:.15}),3,.02),s=De({ns:"9.",vp:"in vec4 iCol; out vec4 vI;",v:"vI=iCol;",fp:"in vec4 vI;",f:"c*=vI.rgb;",fe:"r+=vI.rgb*vI.a;"});this.m=new _s(n,s,e),this.c=new vs(new Float32Array(e*4),4),n.setAttribute("iCol",this.c),this.m.frustumCulled=!1,t.add(this.m);for(let a=0;a<e;a++)this.a.push({t:0,p:new W,v:new W})}add(t,e,n,s,a,o,r={}){const l=this.a[this.i=(this.i+1)%this.n];l.p.set(t,e,n),l.v.set(s,a,o),l.t=l.d=r.d||.8,l.s=r.s||.05,l.g=r.g??6,l.grow=r.grow||0,l.drag=r.drag||0,l.r=Math.random()*6,l.spin=r.spin??4,l.land=r.land;const c=r.c||[.8,.7,.5];return this.c.setXYZW(this.i,c[0],c[1],c[2],r.glow||0),this.c.needsUpdate=!0,l}dust(t,e,n=4,s=[.62,.52,.36],a=1){const o=Ai.height(t,e);for(let r=0;r<n;r++){const l=Math.random()*6.283,c=Math.random()*.16*a;this.add(t+Math.sin(l)*c,o+.05,e+Math.cos(l)*c,Math.sin(l)*.9*a,.5+Math.random()*1.1*a,Math.cos(l)*.9*a,{s:(.05+Math.random()*.08)*a,grow:.16*a,g:-.2,drag:2.4,d:.45+Math.random()*.5,c:s.map(h=>h*(.85+Math.random()*.3))})}}burst(t,e,n,s={}){for(let a=0;a<e;a++){const o=Math.random()*6.283,r=Math.random();this.add(t.x,t.y,t.z,Math.sin(o)*(s.v||1.6)*r,(s.up||2.4)*(.5+Math.random()*.7),Math.cos(o)*(s.v||1.6)*r,{c:n,s:(s.s||.04)*(.7+Math.random()*.7),g:s.g??7,d:(s.d||.8)*(.7+Math.random()*.6),glow:s.glow||0})}}update(t){let e=0;for(let n=0;n<this.n;n++){const s=this.a[n];if(s.t>0){s.t-=t,s.v.y-=s.g*t,s.drag&&s.v.multiplyScalar(Math.exp(-s.drag*t)),s.p.addScaledVector(s.v,t),s.r+=s.spin*t;const a=Ai.height(s.p.x,s.p.z);s.g>0&&s.p.y<a+.01&&(s.p.y=a+.01,s.v.set(0,0,0),s.land&&s.land(s),s.t>.2&&(s.t=Math.min(s.t,.35)));const o=s.t/s.d,r=(s.s+s.grow*(1-o))*Math.min(1,o*3);Ln.compose(s.p,Sl.setFromEuler(ex.set(s.r,s.r*.7,0)),wl.setScalar(Math.max(0,r))),this.m.setMatrixAt(n,Ln),s.z=0,e++}else s.z||(s.z=1,Ln.makeScale(0,0,0),this.m.setMatrixAt(n,Ln))}this.m.visible=e>0,this.m.instanceMatrix.needsUpdate=!0}}const nx={},Dh=(i,t)=>nx[i]||=t(),sx={hovno:()=>Ae(i=>{const t=X(5913116);i.loft([{p:[0,0,0],r:[.085,.08]},{p:[0,.035,0],r:[.092,.088]},{p:[.004,.055,0],r:[.07,.066]},{p:[.004,.08,0],r:[.072,.068]},{p:[0,.098,.003],r:[.046,.044]},{p:[0,.12,.003],r:[.046,.043]},{p:[.012,.165,.005],r:[.008,.008]}],{n:8,col:t,cap1:!0,wob:.08,m:[.35,0,0]});for(const e of[1,-1])i.ico([e*.03,.066,.064],.017,[.85,.85,.85],oi,{m:[1,0,0]}),i.ico([e*.03,.066,.078],.008,[.01,.01,.01],oi)},9),parek:()=>Ae(i=>{i.tube([[-.1,.035,0],[-.075,.045,0],[0,.05,0],[.075,.045,0],[.1,.035,0]],[.014,.03,.034,.03,.014],X(14262362),oi,{n:6}),i.tube([[-.115,.062,0],[-.09,.066,0],[0,.072,0],[.09,.066,0],[.115,.062,0]],[.006,.019,.021,.019,.006],X(11879470),oi,{n:6,m:[.8,0,0]}),i.tube([[-.07,.092,.004],[-.035,.094,-.006],[0,.096,.006],[.035,.094,-.006],[.07,.092,.004]],.005,X(15909404),oi,{n:4})},10),kost:()=>Ae(i=>{const t=X(15985881);i.tube([[-.07,.02,0],[.07,.02,0]],.016,t,oi,{n:6});for(const e of[1,-1])for(const n of[1,-1])i.ico([e*.085,.02,n*.018],.024,t,oi)},11),klacek:()=>Ae(i=>{i.tube([[-.24,.02,0],[-.08,.03,.02],[.09,.02,-.01],[.25,.025,.01]],[.017,.02,.018,.012],X(8016434),oi,{n:5}),i.tube([[.05,.025,0],[.1,.06,.05]],[.012,.006],X(8016434),oi,{n:4})},12),jehla:()=>Ae(i=>{i.tube([[0,0,0],[0,.1,0]],.014,X(14674672),oi,{n:6,m:[1,0,0]}),i.tube([[0,.012,0],[0,.062,0]],.0155,X(8118346),oi,{n:6,m:[.8,.5,0]}),i.tube([[0,.1,0],[0,.15,0]],.003,X(13225682),oi,{n:4,m:[1.4,0,0]}),i.tube([[0,-.045,0],[0,0,0]],.006,X(13225682),oi,{n:4}),i.ico([0,-.048,0],[.018,.005,.018],X(14674672),oi)},13),pytlik:()=>Ae(i=>{i.ico([0,.05,0],[.055,.055,.05],X(3119690),oi,{d:1,wob:.1}),i.tube([[0,.09,0],[0,.115,0],[.02,.14,0]],[.014,.01,.022],X(3119690),oi,{n:5})},14),vodka:()=>Ae(i=>{const t=X(14083822);i.loft([{p:[0,0,0],r:[.034,.034]},{p:[0,.13,0],r:[.034,.034]},{p:[0,.16,0],r:[.014,.014]},{p:[0,.21,0],r:[.014,.014]}],{n:8,col:t,cap0:!0,cap1:!0,m:[1.3,0,0],wob:0}),i.loft([{p:[0,.035,0],r:[.0355,.0355]},{p:[0,.1,0],r:[.0355,.0355]}],{n:8,col:X(2840504),wob:0}),i.loft([{p:[0,.205,0],r:[.017,.017]},{p:[0,.235,0],r:[.017,.017]}],{n:8,col:X(13185068),cap1:!0,wob:0})},15),miska:()=>Ae(i=>{i.loft([{p:[0,0,0],r:[.14,.14]},{p:[0,.07,0],r:[.115,.115]},{p:[0,.07,0],r:[.1,.1]},{p:[0,.045,0],r:[.095,.095]}],{n:10,col:t=>t<2?X(13711915):X(15115562),cap1:!0,c1:X(15115562),wob:0,m:[.7,0,0]})},16),steak:()=>Ae(i=>{i.ico([0,.02,0],[.1,.024,.07],X(9059108),oi,{wob:.14}),i.box([.02,.034,0],[.03,.02,.02],X(15985881))},17),krabicka:()=>Ae(i=>{i.box([0,.09,0],[.3,.18,.22],X(9067060)),i.box([0,.19,0],[.32,.03,.24],X(11039807))},18)};function Yn(i,t){const e=new ye(Dh("g"+i,sx[i]),Dh("mat",()=>De({ns:"30."})));return e.layers.enable(2),e.frustumCulled=!1,t&&t.add(e),e}class ax{constructor(t,e=90){this.n=e,this.i=0,this.a=[];const n=new $l(1,9).rotateX(-Math.PI/2);this.c=new vs(new Float32Array(e*4),4),n.setAttribute("iCol",this.c),this.m=new _s(n,new Mi({glslVersion:sn,transparent:!0,depthWrite:!1,blending:Kh,blendSrc:zl,blendDst:Dl,blendSrcAlpha:Yh,blendDstAlpha:jh,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-4,vertexShader:"in vec4 iCol; out vec4 c; out vec2 u; void main(){ c=iCol; u=position.xz; gl_Position=projectionMatrix*viewMatrix*instanceMatrix*vec4(position,1.); }",fragmentShader:"precision highp float; in vec4 c; in vec2 u; out vec4 o; void main(){ float r=length(u); float a=c.a>1.?smoothstep(.80,.88,r)*(1.-smoothstep(.95,1.,r))*(c.a-1.):c.a; o=vec4(c.rgb,a); }"}),e),this.m.frustumCulled=!1,this.m.renderOrder=60,t.add(this.m);for(let s=0;s<e;s++)this.a.push({t:0}),Ln.makeScale(0,0,0),this.m.setMatrixAt(s,Ln)}add(t,e,n,s,a=.5,o=40,r={}){const l=this.i=(this.i+1)%this.n;return this.a[l]={x:t,z:e,r:n,t:o,d:o,a,grow:r.grow||0,c:s,ring:r.ring},this.a[l]}update(t){for(let e=0;e<this.n;e++){const n=this.a[e];if(n.t<=0)continue;n.t-=t,n.r+=n.grow*t;const s=Ai.height(n.x,n.z),a=.5,o=Ai.height(n.x-a,n.z)-Ai.height(n.x+a,n.z),r=Ai.height(n.x,n.z-a)-Ai.height(n.x,n.z+a);Sl.setFromUnitVectors(zh.set(0,1,0),wl.set(o,1,r).normalize()),Ln.compose(zh.set(n.x,s+.02,n.z),Sl,wl.set(n.r,1,n.r)),n.t<=0&&Ln.makeScale(0,0,0),this.m.setMatrixAt(e,Ln);const l=Math.min(1,n.t/Math.min(n.d*.4,6));this.c.setXYZW(e,n.c[0],n.c[1],n.c[2],n.ring?1+n.a*l:n.a*l),this.m.instanceMatrix.needsUpdate=!0,this.c.needsUpdate=!0}}}const jn=[{id:"kudrnka",name:"Kudrnka",sex:"f",skin:15250834,iris:5143882,hair:{t:"curly",c:4861728,c2:8213816},looks:[{top:{t:"dress0",c:2960696},bot:{t:"pants",c:3355711},shoes:14275784},{top:{t:"tee",c:15987180},bot:{t:"pants",c:3891078},shoes:9062952},{top:{t:"hoodie",c:11112393},bot:{t:"shorts",c:1776416},shoes:15789802,socks:15789802}],line:"Kudrny, pivo a železná ruka."},{id:"blondyna",name:"Blondýna",sex:"f",skin:15646880,iris:5015224,hair:{t:"wavy",c:11108942,c2:14928016},looks:[{top:{t:"jacket",c:2829109,shirt:3947590},bot:{t:"pants",c:7172472},shoes:1710621,sole:2829102,scarf:1579036,glasses:"oval",hair:{t:"bun",c:11108942,c2:14928016},earring:1},{top:{t:"hoodie",c:10198691},bot:{t:"pants",c:5077164},shoes:16184817},{top:{t:"coat",c:1315863,shirt:4861730},bot:{t:"pants",c:2368554},shoes:1710621,glasses:"oval"}],line:"Kožená bunda, nulová tolerance."},{id:"cernej",name:"Černej",sex:"m",animal:"cane",wide:1.12,belly:.25,skin:3881284,neck:1.25,collar:1512986,looks:[{top:{t:"fur",c:3881284},bot:{t:"pants",c:3749698},shoes:15328991,sole:1578778}],line:"Pes, co si vzal člověka. Venčí ho poctivě."},{id:"standa",name:"Děda Standa",sex:"m",skin:14458748,iris:6982304,belly:1.1,nose:1.7,eye:[.044,.038],hair:{t:"side",c:13224390},beard:"must",looks:[{top:{t:"vest",c:5069370,shirt:12146239},bot:{t:"pants",c:5523770},shoes:3811868,sole:2760728,hat:{t:"hat",c:4151860,c2:8018476,feather:1}},{top:{t:"sweater",c:9059116},bot:{t:"pants",c:3948358},shoes:3811868}],line:"Na Parukářku chodí od roku 71."},{id:"jarka",name:"Babi Jarka",sex:"f",skin:15119252,iris:8022704,wide:1.25,belly:.7,nose:1.3,hair:{t:"perm",c:12035030,c2:15130354},looks:[{top:{t:"dress",c:8146846},bot:{t:"skirt",c:8146846},shoes:5913130,socks:14203034,glasses:"round"},{top:{t:"coat",c:3112308,shirt:14997954},bot:{t:"skirt",c:3816004},shoes:5913130,socks:14203034,glasses:"round"}],line:"Řízky v tašce, oči všude."},{id:"hipster",name:"Hipster Kája",sex:"m",skin:15118476,iris:5929546,wide:.82,hair:{t:"buzz",c:3809812},beard:"full",looks:[{top:{t:"shirt",c:11023404},bot:{t:"pants",c:2767184,flare:.85},shoes:11897434,hat:{t:"beanie",c:14259499,c2:12615454},bag:"fanny",bagc:2068358,glasses:"round"},{top:{t:"tee",c:15327172},bot:{t:"shorts",c:5925706},shoes:15789802,socks:15789802,hat:{t:"beanie",c:2764602,c2:1843240},bag:"fanny",bagc:14702383}],line:"Pije jenom nefiltrovaný."},{id:"milan",name:"Štamgast Milan",sex:"m",skin:14257520,iris:9071178,belly:1.5,wide:1.12,nose:1.5,gap:1,eye:[.045,.04],hair:{t:"mullet",c:6965802},beard:"stubble",looks:[{top:{t:"tee",c:15328986},bot:{t:"shorts",c:3100538},shoes:4868686,socks:16053488},{top:{t:"jacket",c:5910410,shirt:15261760},bot:{t:"pants",c:5910410},shoes:15789802}],line:"Bydlí u okýnka s pivem."}],Ku=[{id:"david",name:"David",sex:"m",owner:"kudrnka",skin:15118476,iris:5915184,wide:1.06,hair:{t:"fringe",c:5191718},beard:"scruff",collar:13710379,looks:[{top:{t:"hoodie",c:2895160,print:[15789802,13185068,15789802]},bot:{t:"pants",c:3428463},shoes:15329250},{top:{t:"blazer",c:2368811,shirt:15328472},bot:{t:"pants",c:2368811},shoes:1840659,sole:2761504,glasses:"oval"},{top:{t:"polo",c:7327668},bot:{t:"shorts",c:13217923},shoes:8156524},{top:{t:"sweater",c:2763308},bot:{t:"pants",c:12565943},shoes:11118498}],line:"Čistokrevný. Papíry nemá."},{id:"vousac",name:"Vousáč",sex:"m",owner:"blondyna",skin:15317146,iris:7312301,wide:1.1,cheek:1.04,nose:1.1,hair:{t:"fuzz",c:12159580},beard:"full",beardc:9855034,collar:2382008,band:1513242,looks:[{top:{t:"shirt",c:11451366},bot:{t:"pants",c:2830402},shoes:5913124,sole:2761504},{top:{t:"tee",c:3494463},bot:{t:"shorts",c:2830402},shoes:15789802},{top:{t:"hoodie",c:12742714},bot:{t:"pants",c:3817290},shoes:15789802}],line:"Ryšavej retrívr bez rodokmenu."},{id:"knir",name:"Knír",sex:"m",owner:"cernej",skin:15250840,iris:6969928,wide:1.14,neck:1.15,cheek:1.05,hair:{t:"buzz",c:4863526},beard:"knir",beardc:3811356,collar:10132898,band:2760728,looks:[{top:{t:"jacket",c:2894899,shirt:12434873},bot:{t:"pants",c:4153226},shoes:15329250,glasses:"rect"},{top:{t:"tee",c:2302758},bot:{t:"pants",c:3095112},shoes:2763310,sole:2763310}],line:"Vlastní motorku. Teď i obojek."},{id:"manazer",name:"Manažer Pavel",sex:"m",skin:15251350,iris:4868682,belly:.6,nose:1.2,hair:{t:"side",c:5916210},collar:2843337,looks:[{top:{t:"shirt",c:12374250},bot:{t:"pants",c:3817554},shoes:2103316,sole:2761504,glasses:"round"}],line:"Na home office. Oficiálně."},{id:"rasta",name:"Bohouš",sex:"m",skin:13208934,iris:5147226,wide:.85,hair:{t:"dread",c:3876376,c2:8017200},beard:"goat",collar:3582034,looks:[{top:{t:"hoodie",c:5212734},bot:{t:"shorts",c:9071170},shoes:14275784}],line:"Aportuje, když se mu chce."},{id:"cyklista",name:"Cyklista Ríša",sex:"m",skin:14721148,iris:3828378,wide:.84,nose:1.3,hair:{t:"buzz",c:2759698},collar:15778332,looks:[{top:{t:"tee",c:15782428},bot:{t:"shorts",c:1579036},shoes:14694954,hat:{t:"cap",c:14694954,c2:16053488},glasses:"oval"}],line:"Kolo mu ukradli. Teď běhá."}],Tl=[{id:"mops",name:"Mops Knedlík",breed:"mops"},{id:"jezevcik",name:"Jezevčík Párek",breed:"jezevcik"},{id:"pudl",name:"Pudl Meruňka",breed:"pudl"},{id:"husky",name:"Husky Mráz",breed:"husky"},{id:"vlcak",name:"Vlčák Rex",breed:"vlcak"},{id:"jack",name:"Jack Blesk",breed:"jack"},{id:"corgi",name:"Corgi Chlebík",breed:"corgi"},{id:"labrador",name:"Labrador Žravec",breed:"labrador"}],Pr={policajt:{id:"policajt",name:"Strážník Vomáčka",sex:"m",skin:14853764,belly:.9,nose:1.3,hair:{t:"buzz",c:4864554},beard:"must",top:{t:"jacket",c:1912658,shirt:9416920},bot:{t:"pants",c:1581884},shoes:1315862,sole:1315862,hat:{t:"police",c:1912658,c2:15329764}},fet1:{id:"fet1",name:"Pepa",sex:"m",skin:12169358,iris:9083466,wide:.74,cheek:.9,jaw:.88,nose:1.35,gap:1,eye:[.05,.04],ex:.049,brow:.7,hair:{t:"mullet",c:5522734},beard:"stubble",top:{t:"hoodie",c:4869954},bot:{t:"pants",c:3816512,flare:1.15},shoes:9078136},fet2:{id:"fet2",name:"Ruda",sex:"m",skin:11905420,iris:8030874,wide:.7,cheek:.88,jaw:.86,nose:1.1,gap:1,eye:[.04,.051],ex:.049,brow:.7,hair:{t:"buzz",c:3813928},beard:"goat",top:{t:"hoodie",c:6965818},bot:{t:"pants",c:4868674},shoes:6973276,hat:{t:"hood",c:6965818}}};function Ih(i){const t=s=>s[Math.floor(i()*s.length)],e=i()<.5,n=i()<.22;return{id:"npc",name:"",sex:e?"f":"m",seed:3+Math.floor(i()*900),skin:t([15250834,14722430,15647910,13800556,10118210]),iris:t([5077926,5143882,6965802,8026754]),belly:i()<.4?i()*1.2:0,wide:.84+i()*.34,nose:.8+i()*.9,eye:[.038+i()*.009,.038+i()*.009],hair:{t:t(n?e?["perm","bun"]:["side","short"]:e?["pony","bun","curly","wavy"]:["short","swept","buzz","mullet","dread","side"]),c:n?12171701:t([2759184,5913120,9067050,12753493,8007192,1577743]),c2:n?14869214:t([7029286,10119738,14728570])},beard:e?null:t([null,null,"stubble","full","must","goat"]),top:{t:t(["tee","hoodie","polo","sweater","jacket","shirt","coat"]),c:t([12730671,3108767,14922300,4881497,15327952,3356223,14252966,8018598,4171680,9067066]),shirt:t([15263456,3816004,14267466])},bot:{t:t(e?["pants","pants","skirt","shorts"]:["pants","pants","shorts"]),c:t([3891078,2764086,7037520,9080728,12165754,1842210])},shoes:t([15789802,2763310,11879215,9067060,3829680]),glasses:i()<.25?t(["oval","round"]):null,hat:i()<.2?{t:t(["cap","beanie"]),c:t([12730671,3100538,2763310,14922300]),c2:t([15789802,1842210]),pom:1}:null,bag:i()<.22?t(["fanny","back"]):null,bagc:t([8006608,2068358,14702383,4090698])}}const Yu=(i,t=0)=>({...i,...i.looks?i.looks[t%i.looks.length]:{}}),ox=[{id:"gril",name:"Grilmistr",sex:"m",skin:14256748,iris:4864554,wide:1.12,belly:.55,nose:1.15,hair:{t:"fuzz",c:8021330},beard:"full",beardc:10722450,collar:15321162,top:{t:"tee",c:7303798},bot:{t:"shorts",c:9402968},shoes:14275784,terr:"louka",at:[366,56],fight:"eat",line:"Louka je moje. I ten gril."},{id:"krepelka",name:"King Křepelka",sex:"m",skin:14654074,iris:5917242,wide:1.24,belly:2.1,cheek:1.12,nose:1.4,neck:1.2,hair:{t:"fuzz",c:12169896},beard:"knir",beardc:9075306,collar:15316266,top:{t:"sweater",c:4866104},bot:{t:"pants",c:3814188},shoes:2760728,sole:1840658,crown:1,cape:9051172,medal:1,terr:"les",at:[104,38],fight:"sumo",fat:.75,line:"Klekni, poddanej. Už klečíš? Dobrý."},{id:"sef",name:"Šéf",sex:"m",skin:14259830,iris:4872810,wide:1.18,belly:.8,cheek:1.06,nose:1.2,neck:1.15,hair:{t:"short",c:8221286},beard:"full",beardc:8353388,collar:1579036,top:{t:"sweater",c:16053231},bot:{t:"pants",c:1579035},shoes:9276036,sole:16738858,terr:"hospoda",at:[-152,66],fight:"race",line:"Hospoda? Ta je v trezoru. Trezor jsem já."}],_a=1e4,To=[["běžný","#c9c2b2"],["slušný","#7fd36b"],["vzácný","#58b7ff"],["epický","#c98bff"],["legenda","#ffc531"]],us=[["ponozka","Ponožka (levá)",6,0,"lsvkp","sock",9413560,"Pravá je v pračce od roku 2009."],["plechovka","Zrezlá plechovka",9,0,"lsvkp","can",11035962,"Kdysi v ní bylo něco dobrýho."],["tenisak","Tenisák",14,0,"lvp","ball",13230650,"Oslintanej profesionálem."],["kost","Kost z neděle",18,0,"lsk","bone",15787724,"Ještě trochu voní po svíčkový."],["bota","Bota bez páru",22,0,"lsk","boot",5914412,"Číslo 43. Majitel skáče."],["lopatka","Lopatička",16,0,"p","spade",14828847,"Dítě plakalo dvě hodiny."],["podkova","Podkova",60,1,"ls","horseshoe",8159880,"Štěstí nosí. Kůň už ne."],["klice","Klíče od favorita",75,1,"lvp","keys",14266682,"Favorit nenalezen."],["kulich","Kulich",50,1,"lsv","hat",3832785,"Hřeje i po zimě."],["pullitr","Půllitr z roku 1987",110,1,"vk","mug",15242524,"Neumytej od revoluce."],["mobil","Nezničitelnej mobil",140,1,"lvp","phone",2834282,"Baterka pořád 63 %."],["protez","Zubní protéza",150,1,"lsk","teeth",15768212,"Děda Standa šišlá. Už víme proč."],["lanyz","Lanýž",280,2,"s","truffle",3811872,"Vypadá jak bobek. Stojí jak večeře."],["snubak","Snubák",360,2,"lv","ring",16765514,"Uvnitř rytina: Promiň, Lenko."],["prilba","Vojenská přilba",420,2,"ks","helmet",5925699,"Vešla by se do ní guláš pro šest."],["saxofon","Saxofon",480,2,"vk","sax",14723374,"Sousedi ho zakopali úmyslně."],["cihla","Cihla z Žižkova",260,2,"lk","brick",11884346,"Originál. Má i certifikát od Milana."],["mamut","Kost mamuta",950,3,"s","bigbone",15128756,"Páníček tvrdil, že je to kořen."],["zub","Zlatej zub",1100,3,"vk","tooth",16763955,"Komu chybí, ať se nehlásí."],["basa","Zakopaná basa piv",800,3,"lsv","crate",13783087,"Někdo myslel dopředu."],["satelit","Kus satelitu",1300,3,"v","sat",12568786,"Volali z Moskvy. Nezvedat."],["klika","Klika od Jantarový komnaty",3200,4,"k","handle",15901982,"Zbytek komnaty je taky někde tady."],["pohar","Pohár z ligy mistrů",2600,4,"lvs","cup",15133166,"Hledá se od devadesátýho druhýho."]],ju=[{id:"pivo",n:"Pivo",p:45,t:"Doplní půllitr. Bez něj pes nepřijde."},{id:"parek",n:"Párek v rohlíku pro psa",p:30,inv:1,t:"Ztloustne, zpomalí, ale táhne jak traktor."},{id:"rizek",n:"Řízek jak podprsenka",p:65,inv:1,t:"Dvojitá porce lásky."},{id:"psipivo",n:"Pivo do misky",p:40,inv:1,t:"Pes má dobrou náladu a horší zatáčení."},{id:"vodka",n:"Vodka",p:55,inv:1,t:"Jen pro psy s občankou. Následky nese páníček."},{id:"kafe",n:"Turek",p:25,t:"Srazí promile tobě i psovi."}],Zu=[{id:"cumak",n:"Trénovanej čumák",p:[150,450,1100],t:"Ucítí nález z větší dálky."},{id:"drapy",n:"Pilník na drápy",p:[120,380,900],t:"Rychlejší kopání."},{id:"plice",n:"Permice do fitka",p:[140,420,1e3],t:"Jazyk vyplázne až později."},{id:"tuplak",n:"Tuplák",p:[200,700],t:"Víc piva v ruce, delší volání."},{id:"boty",n:"Kopačky páníčka",p:[180,600],t:"Pes tě hůř strhne na břicho."}],Ju=[["mops","Mops Knedlík",60,.75],["jezevcik","Párek z Hrdlořez",120,.95],["corgi","Lord Chlebík",220,1.15],["jack","Blesk bez brzd",350,1.35],["pudl","Madam Meruňka",520,1.55],["labrador","Žravec",750,1.8],["husky","Mráz",1e3,2.05],["vlcak","Rex v důchodu",1500,2.4]],cs=[{id:"krok",o:"Vezmi psa ven. Projdi po cestě přes louku.",d:"Vyveď páníčka na louku.",at:"parky2",r:60,n:60},{id:"nalez",o:"Ať pes něco vyčmuchá a vykope. Pak zatáhni.",d:"Sleduj čumák, vykopej první nález a zakousni se.",r:80,k:"nalez"},{id:"spin",o:"Nech se psem strhnout na břicho.",d:"Drž BĚŽ, protoč tlapky a strhni páníčka na břicho.",r:90,k:"drag"},{id:"pivo",o:"Dojdi do Hospody Parukářka na jedno.",d:"Doveď páníčka do Hospody Parukářka.",at:"hospoda",r:120,n:13},{id:"volnost",o:"Pusť psa z vodítka a přivolej ho cinknutím.",d:"Uteč z vodítka a nech se přivolat pivem.",r:120,k:"recall"},{id:"zajic",o:"Ať pes chytí zajíce a donese ho do hospody.",d:"Chyť zajíce a dones ho do hospody.",r:200,k:"zajic"},{id:"liga",o:"Vyhraj zápas v Psí lize u psího hřiště.",d:"Vyhraj přetahovanou v Psí lize u psího hřiště.",r:200,k:"liga"},{id:"les",o:"Posbírej v lese u boudy 3 stříkačky. Pozor na Pepu s Rudou.",d:"Vyčmuchej v lese u boudy 3 stříkačky. Pozor na Pepu s Rudou.",r:250,k:"jehla",c:3},{id:"zapad",o:"Dojdi na vrchol k dřevěné bráně a cinkni.",d:"Doveď páníčka na vrchol k dřevěné bráně.",at:"brana",r:300,n:12},{id:"hospoda",o:"Vydělej 10 000 Kč a kup hospodu.",d:"Vydělej 10 000 Kč a kup hospodu.",r:0,k:"win"}],oe={owner:["No tak, dělej.","Fuj! To neber!","Čekej!","Ke mně!","Kdo je hodnej?","My jdeme jen na jedno.","On vám nic neudělá.","To jsem v životě neviděla.","Ještě jedno a jdem."],drag:["Zastav! Zastááv!","Pivo drž! Hlavně pivo!","Tohle není procházka!","Ty jeden parchante!"],dogH:["Haf.","Haf haf.","Vrrr.","Cejtím buřta.","Nepouštěj mě. Pusť mě.","Tady to někdo označkoval.","Já jsem hodnej kluk."],walk:["Dobrej den.","Ten je krásnej. A kolik mu je?","Kousne?","My máme taky takovýho doma.","To je v pořádku, ten pán?","Hezky se drží na čtyřech.","Nemáte sáček?","Dneska je teda draho."],hit:["Jauvajs!","Co to bylo?!","Moje záda!","To si vypijete!","Volám starostu!"],fet:["Nemáš pětikilo?","Ty vole, von je to pes?","Pocem, nic to není.","Jen malej píchaneček.","Pepo, drž ho!"],fetBeer:["Pivo? Ty seš zlatej.","Dneska nepícháme, máme pivo."],fetRun:["Kouše! Von kouše!","Zdrhej, Rudo!","Já nic, já jogurt!"],cop:["Stát! Městská policie!","A sáček, ten nemáme?","To bude stovka.","Já jsem keř. Pokračujte.","Zdravím z křoví."],tour:["Is this the Prague Castle?","Wow, so authentic!","Beer tour, yes?","We follow the beer!","Is this man a dog?","Excuse me, where is Karlův most?"],statue:["Tak to snad ne!","Já to říkal, měl jsem jít na medicínu!"],work:["Hloubíš dobře, Karle.","Já to jistím odsud.","Pauza.","Kdo má páčidlo?","Dneska už to nestihnem.","Hlavně se nepřetrhnout."],run:["Čau lidi, dneska dáváme pětku!","Sledujte ten zadek!","Uáá, honí mě pes!","Dejte tomu srdíčko!"],pizza:["Nemáte Kubelíkovu?","Už má jen dvacet minut zpoždění.","Moje pizza! Stůj!"],grill:["Pojďte, je toho dost!","Můj steak! Pocem sem!","Já tě ugriluju!"],holub:["Ále, holoubci moji.","Nech je bejt, ty nevychovanče!","Tenhle se jmenuje Václav."],joga:["Nádech… výdech… haf.","Pes hlavou dolů. Dýcháme.","Cítím tvojí auru. A taky zadek."],mops:["Mops! Má mě mops!","Pusť tu nohu!","On to nemyslí zle. On to myslí vážně."],book:["Kdo dá víc? Přetahovaná o buřta!","Sázky, dámy a páni, sázky!"],trip:["Proč máš na hlavě hospodu?","Zajíci… oni to ví.","Haf. Haf? Haf!","Slyšíš barvy?","Já jsem byl celou dobu vodítko."]},rx=[{id:"zajici",n:"ZAJÍCI SE MSTÍ",d:22},{id:"zrcadlo",n:"VŠECHNO JE NAOPAK",d:18},{id:"mesic",n:"PARUKÁŘKA NA MĚSÍCI",d:20},{id:"turbo",n:"TLAPKY NEJDOU ZASTAVIT",d:14},{id:"velky",n:"TY JSI TEĎ OBR",d:20}],Eo=[{id:"burt",n:"Buřtomet",p:400,a:12,ap:40,cd:.7,sp:24,t:"Sejme člověka. Sežene všechny psy v okolí.",w:"o"},{id:"knedlik",n:"Knedlíkovej kulomet",p:900,a:60,ap:60,cd:.085,sp:27,t:"Koho trefíš, ten tloustne. Pak se kutálí.",w:"o"},{id:"hovno",n:"Hovnomet",p:650,a:3,ap:0,cd:.9,sp:20,t:"Náboje si sbíráš do sáčku. Strážník to nesnáší.",w:"o"},{id:"wapka",n:"Pivní wapka",p:550,a:100,ap:45,cd:.045,sp:15,t:"Odplaví feťáky a opije svědky.",w:"o"},{id:"raketa",n:"Raketa na psa",p:700,a:3,ap:90,cd:3,sp:0,t:"Pes letí. Páníček vlaje na vodítku.",w:"d"}],wt={ctx:null,on:!0,buf:null,idx:null,voice:null,cool:{}},un=(i,t)=>i+Math.random()*(t-i),ds=wt;async function El(){if(wt.ctx){wt.ctx.resume();return}const i=window.AudioContext||window.webkitAudioContext;if(!i)return;const t=wt.ctx=new i;try{navigator.audioSession&&(navigator.audioSession.type="playback")}catch{}wt.comp=t.createDynamicsCompressor(),wt.comp.threshold.value=-14,wt.comp.ratio.value=5,wt.comp.connect(t.destination),wt.main=t.createGain(),wt.main.gain.value=wt.on?.9:0,wt.main.connect(wt.comp);const e=t.sampleRate*1.5,n=wt.noise=t.createBuffer(1,e,t.sampleRate),s=n.getChannelData(0);for(let c=0;c<e;c++)s[c]=Math.random()*2-1;const a=t.createBuffer(2,t.sampleRate*.9,t.sampleRate);for(let c=0;c<2;c++){const h=a.getChannelData(c);for(let u=0;u<h.length;u++)h[u]=(Math.random()*2-1)*(1-u/h.length)**3}wt.rev=t.createConvolver(),wt.rev.buffer=a;const o=t.createGain();o.gain.value=.22,wt.rev.connect(o),o.connect(wt.main),t.resume();const[r,l]=await Promise.all([fetch("snd/s.mp3").then(c=>c.arrayBuffer()),fetch("snd/s.json").then(c=>c.json())]);wt.idx=l,wt.buf=await new Promise((c,h)=>{const u=t.decodeAudioData(r,c,h);u&&u.catch&&u.catch(h)}).catch(()=>null),Ql(),cx()}function Qu(i){wt.on=i,wt.main&&wt.main.gain.setTargetAtTime(i?.9:0,wt.ctx.currentTime,.05),!i&&window.speechSynthesis&&speechSynthesis.cancel()}function td(i,t,e){wt.lx=i,wt.lz=t,wt.lyaw=e}function ed(i,t,e){const n=wt.ctx,s=n.createGain();let a=i;if(t!==void 0&&wt.lx!==void 0){const o=t-wt.lx,r=e-wt.lz,l=Math.hypot(o,r);if(a*=1/(1+Math.max(0,l-3)*.16),l>90&&(a=0),n.createStereoPanner){const c=n.createStereoPanner(),h=Math.atan2(o,r)-wt.lyaw;c.pan.value=Math.max(-.8,Math.min(.8,-Math.sin(h)*Math.min(1,l/6))),s.connect(c),c.connect(wt.main)}else s.connect(wt.main)}else s.connect(wt.main);return s.gain.value=a,s}function ps(i,t={}){if(!wt.buf||!wt.on)return null;const e=wt.idx[i];if(!e)return null;const[n,s]=e[t.i??Math.floor(Math.random()*e.length)],a=wt.ctx,o=a.createBufferSource();o.buffer=wt.buf,o.playbackRate.value=t.rate||1;const r=ed(t.vol??.8,t.x,t.z);return o.connect(r),t.rev&&r.connect(wt.rev),t.loop?(o.loop=!0,o.loopStart=n,o.loopEnd=n+s,o.start(0,n)):o.start(a.currentTime+(t.at||0),n,t.dur||s),{s:o,g:r,stop:(l=.2)=>{r.gain.setTargetAtTime(0,a.currentTime,l/3),o.stop(a.currentTime+l+.1)}}}function le(i,t,e,n,s,a="sine",o=1,r=.004){const l=wt.ctx,c=l.createOscillator(),h=l.createGain();return c.type=a,c.frequency.setValueAtTime(Math.max(20,t),n),e!==t&&c.frequency.exponentialRampToValueAtTime(Math.max(20,e),n+s),h.gain.setValueAtTime(0,n),h.gain.linearRampToValueAtTime(o,n+r),h.gain.exponentialRampToValueAtTime(.001,n+s),c.connect(h),h.connect(i),c.start(n),c.stop(n+s+.02),c}function Fe(i,t,e,n,s,a=1,o=1,r="bandpass",l=.005){const c=wt.ctx,h=c.createBufferSource(),u=c.createBiquadFilter(),d=c.createGain();h.buffer=wt.noise,h.loop=!0,u.type=r,u.Q.value=a,u.frequency.setValueAtTime(n,t),u.frequency.exponentialRampToValueAtTime(Math.max(30,s),t+e),d.gain.setValueAtTime(0,t),d.gain.linearRampToValueAtTime(o,t+l),d.gain.exponentialRampToValueAtTime(.001,t+e),h.connect(u),u.connect(d),d.connect(i),h.start(t,Math.random()),h.stop(t+e+.02)}const lx={cink(i,t){for(const[e,n,s]of[[2093,.5,1.1],[3310,.42,.8],[4870,.3,.5],[6640,.18,.35],[2790,.2,.9]])le(i,e*un(.99,1.01),e,t,s,"sine",n*.5,.001),le(i,e*1.013,e*1.013,t+.012,s*.8,"sine",n*.32,.001);Fe(i,t,.03,6e3,4e3,.8,.35),i.connect(wt.rev)},bongo(i,t,e=1){le(i,330*e,190*e,t,.11,"sine",.8,.002),Fe(i,t,.025,1800,900,1,.22)},boing(i,t){const e=le(i,180,420,t,.55,"triangle",.55),n=wt.ctx,s=n.createOscillator(),a=n.createGain();s.frequency.setValueAtTime(22,t),s.frequency.linearRampToValueAtTime(9,t+.5),a.gain.value=90,s.connect(a),a.connect(e.frequency),s.start(t),s.stop(t+.6)},start(i,t){Fe(i,t,.35,500,3800,.7,.5),le(i,300,1500,t,.28,"sawtooth",.1)},svist(i,t){Fe(i,t,.22,900,2600,1.2,.35)},drzka(i,t){le(i,150,45,t,.22,"sine",1,.002),Fe(i,t,.16,700,160,.6,.8,"lowpass"),Fe(i,t+.12,.5,1300,380,1.1,.32),le(i,900,240,t+.02,.26,"triangle",.16)},bum(i,t){le(i,120,50,t,.18,"sine",.9,.002),Fe(i,t,.07,900,300,.7,.5,"lowpass")},bowling(i,t){[0,.05,.09,.16,.2].forEach((e,n)=>{le(i,900-n*90,500,t+e,.1,"square",.1,.001),Fe(i,t+e,.05,2600,1300,2,.35)}),le(i,100,45,t,.2,"sine",.8)},prd(i,t){const e=un(.25,.7),n=wt.ctx,s=n.createOscillator(),a=n.createGain(),o=n.createBiquadFilter();s.type="sawtooth";const r=un(68,105);s.frequency.setValueAtTime(r,t);for(let l=0;l<14;l++)s.frequency.linearRampToValueAtTime(r*un(.75,1.25),t+e*l/14);o.type="lowpass",o.frequency.value=un(420,700),o.Q.value=4,a.gain.setValueAtTime(0,t),a.gain.linearRampToValueAtTime(.7,t+.02),a.gain.setValueAtTime(.6,t+e*.7),a.gain.exponentialRampToValueAtTime(.001,t+e),s.connect(o),o.connect(a),a.connect(i),s.start(t),s.stop(t+e+.02),Fe(i,t,e,260,160,2,.3)},krk(i,t){const e=wt.ctx,n=e.createOscillator(),s=e.createGain(),a=e.createBiquadFilter(),o=un(.55,1);n.type="sawtooth",n.frequency.setValueAtTime(95,t);for(let r=0;r<24;r++)n.frequency.linearRampToValueAtTime(80+55*Math.sin(r/24*3.1)+un(-20,20),t+o*r/24);a.type="bandpass",a.frequency.setValueAtTime(420,t),a.frequency.linearRampToValueAtTime(880,t+o*.4),a.frequency.linearRampToValueAtTime(380,t+o),a.Q.value=2.2,s.gain.setValueAtTime(0,t),s.gain.linearRampToValueAtTime(1.1,t+.04),s.gain.setValueAtTime(.9,t+o*.7),s.gain.exponentialRampToValueAtTime(.001,t+o),n.connect(a),a.connect(s),s.connect(i),n.start(t),n.stop(t+o+.02),i.connect(wt.rev)},skyt(i,t){le(i,420,980,t,.09,"triangle",.5),Fe(i,t+.08,.05,1500,700,2,.3)},bobek(i,t){le(i,340,120,t,.1,"sine",.7),Fe(i,t+.09,.08,500,200,1,.5,"lowpass")},hrk(i,t){Fe(i,t,.16,700,1500,3,.8),le(i,260,180,t,.15,"sawtooth",.25),Fe(i,t+.14,.2,1500,500,2,.4)},napni(i,t){le(i,240,420,t,.12,"sawtooth",.08),Fe(i,t,.1,1800,2600,4,.25)},retez(i,t){for(let e=0;e<6;e++){const n=t+e*un(.02,.05);le(i,un(2400,4600),2200,n,.06,"square",.05,.001),Fe(i,n,.03,5200,3200,3,.25)}},prask(i,t){Fe(i,t,.08,3200,700,.7,.9),le(i,700,150,t,.1,"triangle",.4)},mince(i,t){[0,.07].forEach((e,n)=>{le(i,n?1976:1319,n?1976:1319,t+e,n?.42:.1,"square",.11,.002),le(i,n?3951:2637,n?3951:2637,t+e,.2,"sine",.08,.002)})},bod(i,t){[523,659,784].forEach((e,n)=>le(i,e,e,t+n*.06,.18,"triangle",.3))},ukol(i,t){[392,523,659,784,1047].forEach((e,n)=>{le(i,e,e,t+n*.09,.3,"triangle",.3),le(i,e*1.5,e*1.5,t+n*.09,.2,"sine",.1)})},spatne(i,t){[330,262,196].forEach((e,n)=>le(i,e,e*.96,t+n*.14,.22,"sawtooth",.13))},klik(i,t){le(i,900,600,t,.05,"triangle",.3,.001)},jehla(i,t){le(i,1800,260,t,.5,"sine",.4),le(i,90,60,t,.7,"sawtooth",.18),Fe(i,t,.6,300,5e3,1,.25),i.connect(wt.rev)},bt(i,t){[880,1174,1568].forEach((e,n)=>le(i,e,e,t+n*.08,.1,"sine",.3))},btx(i,t){[1174,880,587].forEach((e,n)=>le(i,e,e,t+n*.1,.12,"sine",.3))},kousnuti(i,t){Fe(i,t,.05,2600,1200,1.4,.8),Fe(i,t+.07,.06,1800,800,1.2,.5)},kvik(i,t){le(i,1500,2600,t,.09,"triangle",.3),le(i,2300,1500,t+.09,.12,"triangle",.25)},krokT(i,t){Fe(i,t,.06,un(900,1500),500,.8,.35,"bandpass")},smyk(i,t){Fe(i,t,.3,1500,700,.9,.35)},plesk(i,t){Fe(i,t,.08,1200,400,.8,.6),le(i,200,90,t,.08,"sine",.5)}};function Ye(i,t={}){if(!wt.ctx||!wt.on||wt.ctx.state!=="running")return;const e=lx[i];if(!e)return;const n=ed(t.vol??.7,t.x,t.z);e(n,wt.ctx.currentTime+(t.at||0)+.003,t.p),setTimeout(()=>n.disconnect(),2600)}function pi(i,t){const e=performance.now()/1e3;return(wt.cool[i]||0)>e?!1:(wt.cool[i]=e+t,!0)}const ca={};function Gs(i,t,e={}){if(!wt.buf)return;let n=ca[i];if(!n){if(t<.01)return;if(n=ca[i]=ps(e.s||i,{loop:!0,vol:0,rate:e.rate||1}),!n){delete ca[i];return}}n.g.gain.setTargetAtTime(t,wt.ctx.currentTime,.25),e.rate&&n.s.playbackRate.setTargetAtTime(e.rate,wt.ctx.currentTime,.1),t<.005&&!n.off?n.off=setTimeout(()=>{try{n.s.stop()}catch{}ca[i]===n&&delete ca[i]},1800):t>=.005&&n.off&&(clearTimeout(n.off),n.off=0)}let Nh=!1;function Ql(i=Nh){Nh=i,Gs("ptaci",i?0:.55),Gs("cvrcci",i?.5:0),Gs("vitr",.1)}let ho=null;function Al(i){if(!(!wt.ctx||!wt.on)){if(!ho){if(i<=0)return;const t=wt.ctx,e=t.createBufferSource(),n=t.createBiquadFilter(),s=t.createGain();e.buffer=wt.noise,e.loop=!0,n.type="bandpass",n.frequency.value=2300,n.Q.value=.9,s.gain.value=0,e.connect(n),n.connect(s),s.connect(wt.main),e.start(),ho={s:e,f:n,g:s}}ho.g.gain.setTargetAtTime(i*.22,wt.ctx.currentTime,.06),ho.f.frequency.setTargetAtTime(1900+Math.random()*900,wt.ctx.currentTime,.05)}}const dn=i=>440*2**((i-69)/12);let Ti=null;function id(i){if(!wt.ctx||!wt.buf)return;if(!Ti){if(i<.02)return;const s=wt.ctx,a=s.createGain(),o=s.createBiquadFilter();o.type="lowpass",o.frequency.value=2400,a.gain.value=0,o.connect(a),a.connect(wt.main),Ti={g:a,f:o,t:s.currentTime+.1,i:0}}if(Ti.g.gain.setTargetAtTime(i*.3,wt.ctx.currentTime,.4),i<.01){Ti.t=Math.max(Ti.t,wt.ctx.currentTime);return}const t=.23,e=[[48,64,67,72],[48,64,67,72],[43,62,65,71],[43,62,65,71],[43,62,65,71],[43,62,65,71],[48,64,67,72],[48,64,67,72],[53,65,69,72],[53,65,69,72],[48,64,67,72],[48,64,67,72],[43,62,65,71],[43,62,65,71],[48,64,67,72],[48,64,67,72]],n=[76,0,79,76,72,0,76,0,74,0,77,74,71,0,67,0,74,0,77,79,77,0,74,0,76,79,84,79,76,0,72,0,81,0,84,81,77,0,81,0,79,0,76,72,76,0,79,0,77,76,74,71,67,69,71,74,72,0,76,72,72,0,0,0];for(;Ti.t<wt.ctx.currentTime+.5;){const s=Ti.i,a=Math.floor(s/4)%16,o=s%4,r=e[a],l=Ti.t;if(o===0&&le(Ti.f,dn(r[0]-12),dn(r[0]-12),l,.24,"triangle",.95,.01),o===2&&le(Ti.f,dn(r[0]-5),dn(r[0]-5),l,.22,"triangle",.8,.01),o%2===1)for(const h of r.slice(1))le(Ti.f,dn(h-12),dn(h-12),l,.12,"sawtooth",.13,.008);const c=n[s%64];c&&(le(Ti.f,dn(c),dn(c),l,.24,"square",.13,.012),le(Ti.f,dn(c)*1.006,dn(c)*1.006,l,.24,"sawtooth",.1,.012)),Ti.i++,Ti.t+=t}}function cx(){if(!window.speechSynthesis)return;const i=()=>{const t=speechSynthesis.getVoices().filter(e=>/^cs/i.test(e.lang));wt.voice=t[0]||null,wt.voices=t};i(),speechSynthesis.onvoiceschanged=i}function Rl(i,t={}){if(!wt.on||!window.speechSynthesis||!wt.voice||t.vol===0||speechSynthesis.speaking&&!t.force||t.x!==void 0&&wt.lx!==void 0&&Math.hypot(t.x-wt.lx,t.z-wt.lz)>16)return;const e=new SpeechSynthesisUtterance(i.replace(/[^\p{L}\p{N}\s.,!?]/gu,""));e.voice=wt.voice,e.lang="cs-CZ",e.pitch=t.pitch??1,e.rate=t.rate??1.1,e.volume=t.vol??.9,t.force&&speechSynthesis.cancel(),speechSynthesis.speak(e)}const nd=Object.freeze(Object.defineProperty({__proto__:null,ambience:Ql,audio:ds,every:pi,fx:Ye,initAudio:El,layer:Gs,listener:td,music:id,sample:ps,say:Rl,setSound:Qu,stream:Al},Symbol.toStringTag,{value:"Module"})),An=i=>i[Math.floor(Math.random()*i.length)],_i=Math.hypot;let hx=0;const Qi=i=>({skin:15118476,hair:{t:"buzz",c:3811868},top:{t:"tee",c:16777215},bot:{t:"pants",c:3357256},shoes:2763310,...i}),tn={vendor:Qi({sex:"m",skin:14721152,belly:1.2,nose:1.4,beard:"must",hair:{t:"side",c:4863268},top:{t:"shirt",c:16052972},bot:{t:"pants",c:3881792},hat:{t:"cap",c:13711915,c2:16052972}}),punk:Qi({sex:"f",skin:15647910,iris:5147226,hair:{t:"pony",c:3127464,c2:2068358},top:{t:"tee",c:1842210},bot:{t:"pants",c:5910394},shoes:1842210,earring:1}),bookie:Qi({sex:"m",skin:14260856,belly:.8,nose:1.6,gap:1,beard:"stubble",hair:{t:"swept",c:1577743},glasses:"oval",top:{t:"blazer",c:8006608,shirt:15909404},bot:{t:"pants",c:8006608},shoes:16052972,bag:"fanny",bagc:15906588}),joga:[14693754,3123384,8015824].map((i,t)=>Qi({sex:"f",skin:[15647910,13800556,15250834][t],iris:5143882,hair:{t:["pony","bun","pony"][t],c:[9067050,1577743,12753493][t],c2:14728570},top:{t:"tee",c:i},bot:{t:"pants",c:ux(i)},shoes:15789802})),statue:Qi({sex:"m",skin:14852636,iris:14852636,hair:{t:"swept",c:14259994},beard:"full",beardc:14259994,top:{t:"coat",c:14458142,shirt:15248940},bot:{t:"pants",c:13931802},shoes:13602840,sole:13602840,hat:{t:"hat",c:14852636,c2:13602840}}),work:[0,1,2,3,4].map(i=>Qi({sex:"m",skin:[14257520,14722430,13208934,14853764,14260856][i],belly:[1.6,.2,1.1,.6,1.9][i],wide:[1.15,.85,1.1,.95,1.25][i],nose:1.3,beard:["must","stubble","full",null,"goat"][i],hair:{t:"buzz",c:4863268},top:{t:"vest",c:15759902,shirt:4869976},bot:{t:"pants",c:3099256},shoes:6965802,hat:{t:"cap",c:i?16044572:16052972,c2:i?16044572:16052972}})),runner:Qi({sex:"m",skin:14722430,wide:.9,jaw:1.08,hair:{t:"swept",c:14267482},top:{t:"tee",c:3530912},bot:{t:"shorts",c:1579036},shoes:16726650,headphones:16053492,glasses:"oval"}),kuryr:Qi({sex:"m",skin:13800556,wide:.85,hair:{t:"short",c:1577743},beard:"goat",top:{t:"jacket",c:16734750,shirt:16052972},bot:{t:"pants",c:1842210},shoes:16052972,hat:{t:"cap",c:16734750,c2:1842210}}),grill:Qi({sex:"m",skin:14451816,belly:1.7,wide:1.2,nose:1.3,hair:{t:"side",c:9067050},beard:"full",top:{t:"tee",c:13185068},bot:{t:"shorts",c:7043658},shoes:5916210,socks:15789802}),holub:Qi({sex:"f",skin:15119252,wide:1.2,belly:.6,nose:1.6,hair:{t:"perm",c:12171701,c2:15263972},glasses:"round",top:{t:"coat",c:5925770,shirt:14272930},bot:{t:"skirt",c:3816004},socks:14203034}),tour:[0,1,2,3,4].map(i=>Qi({sex:i%2?"f":"m",skin:[15906976,15647910,15247504,10118210,15777960][i],belly:[1.3,0,.8,.2,.5][i],hair:{t:["side","bun","short","curly","short"][i],c:[14267482,12753493,9067050,1577743,12171701][i]},top:{t:["polo","tee","shirt","tee","polo"][i],c:[5944544,15917146,14702383,16052972,8374618][i]},bot:{t:"shorts",c:13350794},shoes:8018490,socks:15789802,hat:{t:["hat","cap","cap","hat","cap"][i],c:[15127458,16052972,13185068,15127458,3108767][i],c2:13185068},bag:i%2?"fanny":"back",bagc:[8006608,2068358,14702383,4090698,15906588][i]}))};function ux(i){return(i>>16&255)*.55<<16|(i>>8&255)*.55<<8|(i&255)*.55}let Uh,Fh;const tc=()=>tc.m||=De({ns:"8."}),dx=()=>{Uh||=Ae(t=>{for(let e=0;e<11;e++){const n=e*2.4,s=e?.3:0,a=.55+e%4*.3;t.ico([Math.sin(n)*s,a,Math.cos(n)*s],[.36,.34,.36],o=>jt(X(5214014),.75+.4*o[1]),[[0,1]],{d:1,wob:.2,s:e})}},7);const i=new ye(Uh,tc());return i.layers.enable(2),i.frustumCulled=!1,i},fx=()=>{Fh||=Ae(t=>{t.box([0,.1,0],[.13,.035,.78],X(2763310)),t.tube([[0,.1,.36],[0,.55,.33],[0,1.02,.27]],.022,X(10133670),[[0,1]],{n:6}),t.tube([[-.24,1.02,.25],[.24,1.02,.25]],.018,X(2763310),[[0,1]],{n:5});for(const e of[.4,-.38])t.tube([[-.022,.09,e],[.022,.09,e]],.09,X(1579036),[[0,1]],{n:9,ref:[0,0,1]})},8);const i=new ye(Fh,tc());return i.layers.enable(2),i.frustumCulled=!1,i};class Cl{constructor(t,e,n,s,a,o={}){this.g=t,this.i=hx++,this.type=e,this.def=n,this.quad=!!(o.quad||n.breed),this.pos=gt(s,t.W.height(s,a),a),this.home=this.pos.clone(),this.yaw=o.yaw??Math.random()*6.28,this.v=0,this.st=o.st||"idle",this.t=Math.random()*5,this.o=o,this.fat=0,this.mode="stand",this.cool=2+Math.random()*8,this.a=null,this.r=this.quad?.28:.27,this.vx=this.vz=0,this.drunk=0,this.down=0}make(){const t=this.a=this.quad?new Jl(this.def):new Zl(this.def);t.pos.copy(this.pos),t.yaw=t.lastYaw=this.yaw,this.g.scene.add(t.mesh),this.type==="cop"&&(this.bush=dx(),this.g.scene.add(this.bush)),this.type==="kuryr"&&(this.sc=fx(),this.g.scene.add(this.sc),this.box=Yn("krabicka",this.g.scene)),this.o.beer&&(this.mug=$u(),this.g.scene.add(this.mug),t.beer=!0),this.type==="fet"&&(this.jeh=Yn("jehla",this.g.scene),this.jeh.scale.setScalar(1.7))}kill(){this.a&&(this.a.dispose(),[this.bush,this.sc,this.box,this.mug,this.jeh].forEach(t=>t&&t.removeFromParent()),this.a=null)}say(t,e={}){const n=Array.isArray(t)?An(t):t;this.g.bubble(this,n,{pitch:this.def.sex==="f"?1.35:.8,...e}),this.a&&(this.a.face.talk=1.2)}face(t,e,n,s=8){this.yaw=He(this.yaw,Math.atan2(t-this.pos.x,e-this.pos.z),s,n)}go(t,e,n,s,a=.4){const o=t-this.pos.x,r=e-this.pos.z,l=_i(o,r);return l<a?(this.v=It(this.v,0,10,s),!0):(this.yaw=He(this.yaw,Math.atan2(o,r),n>4?5:7,s),this.v=It(this.v,n*Dt(l/1.2,.35,1),5,s),!1)}walk(t,e){const n=this.g.W.nodes;this.n===void 0&&(this.n=this.g.W.nearest(this.pos.x,this.pos.z),this.pn=-1);const s=n[this.n];if(this.go(s.x+(this.off||=(Math.random()-.5)*1.2),s.z+this.off,t,e,1.1)){const a=s.e.filter(r=>r[0]!==this.pn),o=(a.length?An(a):s.e[0])[0];this.pn=this.n,this.n=o}this.v<t*.7&&(this.v=It(this.v,t,4,e))}fall(t=2.2,e=0,n=0){this.down>0||(this.down=t,this.vx=e,this.vz=n,this.a&&(this.quad?(this.a.tumD=Math.min(t,1.3),this.a.tumble=this.a.tumD):(this.a.fallT=t,this.a.fallBack=e*Math.sin(this.yaw)+n*Math.cos(this.yaw)<0,this.a.setMode("stand"),this.a.setMode("fall"))),Ye("bum",{x:this.pos.x,z:this.pos.z,vol:.6}),this.quad||this.say(oe.hit),this.g.parts.dust(this.pos.x,this.pos.z,6))}feed(t){this.fat=Math.min(1.7,this.fat+t),this.fat>1.35&&!this.quad&&this.ballT===void 0&&(this.ballT=6,this.say(["Nemůžu dejchat! Valím se!","Kutálím se!"],{force:1}),Ye("boing",{x:this.pos.x,z:this.pos.z}))}update(t){const e=this.g;if(this.t+=t,this.cool-=t,this.down=Math.max(0,this.down-t),this.fat=Math.max(0,this.fat-t*.018),this.ballT!==void 0){const n=e.W,s=1.2,a=n.height(this.pos.x-s,this.pos.z)-n.height(this.pos.x+s,this.pos.z),o=n.height(this.pos.x,this.pos.z-s)-n.height(this.pos.x,this.pos.z+s);this.vx+=a*9*t+Math.sin(this.yaw)*t,this.vz+=o*9*t+Math.cos(this.yaw)*t;const r=_i(this.vx,this.vz);r>9&&(this.vx*=9/r,this.vz*=9/r),this.pos.x+=this.vx*t,this.pos.z+=this.vz*t,r>.4&&(this.yaw=Math.atan2(this.vx,this.vz)),this.ball=(this.ball||0)+r*t/.45,e.bowl(this,r),this.ballT-=t,this.ballT<0&&(this.ballT=void 0,this.ball=0,this.fat=.7,this.fall(1.4))}else if(this.carried){const n=this.carried,s=n.a.mouth(gt());this.pos.set(s.x,s.y-.12,s.z),this.yaw=n.yaw+1.57,this.v=0;return}else this.down>0?(this.pos.x+=this.vx*t,this.pos.z+=this.vz*t,this.vx*=Math.exp(-3*t),this.vz*=Math.exp(-3*t),this.v=0):(Ao[this.type]?.(this,t,e),this.pos.x+=Math.sin(this.yaw)*this.v*t,this.pos.z+=Math.cos(this.yaw)*this.v*t);this.type!=="sit"&&this.type!=="vendor"&&e.W.collide(this.pos,this.r)>.4&&this.v>5.5&&this.type==="kuryr"&&(this.fall(3,0,0),e.crash(this)),this.pos.y=e.W.height(this.pos.x,this.pos.z)}render(t,e){const n=this.a,s=this.g;if(n.pos.copy(this.pos),n.yaw=this.yaw,n.v=this.v,n.fat=this.fat,this.quad||(n.ball=this.ball||0,this.ballT!==void 0&&n.mode!=="fall"?(n.fallT=99,n.setMode("fall")):this.ballT===void 0&&n.mode==="fall"&&n.fallT===99&&n.setMode("stand"),n.drunk=this.drunk,n.sit=this.type==="sit"?1:0,this.type==="sit"&&(n.pos.y-=.02)),n.face.look=e?s.lookFor(this):null,this.quad&&(n.scared=this.scared||0,n.wag=this.wag??.5,this.type!=="joga"&&(n.face.tongue=It(n.face.tongue,Dt(this.v/6)*.8,3,t)),n.slope=s.W.slope(this.pos.x,this.pos.z,this.yaw)*.8),n.update(t),this.mug){const a=n.hand("L",gt());this.mug.position.copy(a).y-=.055,this.mug.rotation.y=this.yaw-1.2}if(this.bush){const a=this.st==="hide"?1:.55;this.bushK=It(this.bushK??1,a,6,t),this.bush.position.set(this.pos.x,this.pos.y-(1-this.bushK)*.1+(this.st==="hide"?0:.34+Math.abs(Math.sin(this.t*9))*.04*Math.min(1,this.v)),this.pos.z),this.bush.scale.set(1,this.bushK*.92,1),this.bush.rotation.y=this.yaw}if(this.sc){const a=this.down<=0&&this.st!=="foot";a?(this.sc.position.copy(this.pos),this.sc.rotation.set(0,this.yaw,0)):this.sc.rotation.z=1.4,this.box.visible=!this.robbed,this.box.position.copy(this.pos).add(gt(0,a?1.12:.1,0)),this.box.rotation.y=this.yaw,n.pos.y+=a?.11:0}if(this.jeh){const a=n.hand("R",gt());this.jeh.position.copy(a),this.jeh.rotation.set(1.3,this.yaw,0,"YXZ"),this.jeh.visible=this.st!=="beer"}}}const ti=(i,t,e,n=1,s=1)=>{let a=null,o=e;for(const r of t.ents){if(r.kind==="dog"?!n:!s)continue;const l=_i(r.pos.x-i.pos.x,r.pos.z-i.pos.z);l<o&&(o=l,a=r)}return a&&{e:a,d:o}},Ao={boss(i,t,e){e.bossStep(i,t)},walker(i,t,e){const n=ti(i,e,3.2);n&&i.cool<0&&(i.cool=16+Math.random()*14,i.say(oe.walk),i.stop=1.8),i.stop>0?(i.stop-=t,i.v=It(i.v,0,8,t),n&&i.face(n.e.pos.x,n.e.pos.z,t)):i.walk(i.o.sp||1.15,t)},sit(i,t,e){if(i.v=0,i.yaw=i.o.yaw,i.cool<0&&i.a){i.cool=7+Math.random()*12;const n=An(["drink","sitg","laugh"]);i.a.play(n==="laugh"?"sitg":n),n==="laugh"&&ps(i.def.sex==="f"?"smichZ":"smichM",{x:i.pos.x,z:i.pos.z,vol:.35})}},vendor(i,t,e){i.v=0;const n=ti(i,e,7);n?i.face(n.e.pos.x,n.e.pos.z,t,4):i.yaw=He(i.yaw,i.o.yaw,3,t)},bookie(i,t,e){Ao.vendor(i,t,e),i.cool<0&&ti(i,e,14)&&(i.cool=14,i.say(oe.book))},dog(i,t,e){if(i.latch)return Ao.latch(i,t,e);const n=e.foodNear(i.pos,26);if(n){i.go(n.pos.x,n.pos.z,7.5,t,.5)&&(i.eat=(i.eat||0)+t,i.a&&i.a.actn!=="eat"&&i.a.do("eat",1.2),i.eat>1.1&&(i.eat=0,e.eatFood(n,i),i.fat=Math.min(1.3,i.fat+.18)));return}if(i.call=Math.max(0,(i.call||0)-t),i.call>0&&i.ce){i.go(i.ce.pos.x,i.ce.pos.z,6.5,t,1.8);return}if(i.pack){const a=i.pack;i.packT-=t,i.packT<0&&(i.pack=null);const o=i.i*2.4;i.go(a.pos.x+Math.sin(o)*1.5,a.pos.z+Math.cos(o)*1.5,Math.max(3,Math.min(9,_i(a.pos.x-i.pos.x,a.pos.z-i.pos.z)*1.6)),t,.7)&&i.cool<0&&(i.cool=4+Math.random()*6,i.a&&i.a.do(An(["sniff","bark","shake","sit"]),1.4),Math.random()<.4&&e.barkAt(i));return}if(i.wt===void 0||i.wt<0){i.wt=2+Math.random()*5;const a=i.o.R||16;i.tx=i.home.x+(Math.random()-.5)*a*2,i.tz=i.home.z+(Math.random()-.5)*a*2,i.ts=An([1.2,2.4,6]),Math.random()<.35&&i.a&&(i.a.do(An(["pee","sniff","bark","sit","dig"]),1.8),i.a.actn==="bark"&&e.barkAt(i),i.wt=2,i.ts=0)}i.wt-=t,i.ts?i.go(i.tx,i.tz,i.ts,t):i.v=It(i.v,0,9,t);const s=ti(i,e,5,1,0);if(s&&s.d<2.2&&!i.met&&(i.met=1,i.wag=1,e.sniffed(i,s.e)),i.o.mops&&i.cool<0){const a=e.legNear(i,7);a&&(i.latch=a,i.lt=7+Math.random()*5,i.cool=14,Ye("kvik",{x:i.pos.x,z:i.pos.z}),a.say?a.say(a.type==="joga"?["Nádech… mám mopse… výdech.","Přijímám toho mopse."]:oe.mops,{force:1}):e.bubble(a,An(oe.mops)))}},latch(i,t,e){const n=i.latch;i.lt-=t;const s=Math.sin(n.yaw),a=Math.cos(n.yaw),o=n.type==="joga"?-.62:.05;i.pos.x=n.pos.x+a*.17+s*o,i.pos.z=n.pos.z-s*.17+a*o,i.yaw=n.yaw+(n.type==="joga"?0:-1.3),i.v=0,i.a&&(i.a.actn!=="beg"&&i.a.do("beg",30),i.a.face.tongue=.8,i.a.face.jaw=.5,i.a.wag=1),n.slow=.5,pi("mops"+i.i,1.1)&&e.parts.add(i.pos.x,i.pos.y+.7,i.pos.z,0,.8,0,{c:[1,.15,.3],s:.05,g:-.4,d:1.1}),(i.lt<0||n.shake>3)&&(n.shake=0,n.slow=1,i.latch=null,i.a&&(i.a.actn=null),i.pos.x-=s*.8,i.pos.z-=a*.8,i.fall(1.2,-s*3,-a*3),i.cool=12)},hare(i,t,e){const n=ti(i,e,i.hunt?40:13),s=e.haresHunt;if(s&&_i(s.pos.x-i.pos.x,s.pos.z-i.pos.z)<45){i.big=1,i.go(s.pos.x,s.pos.z,6.2,t,.9)&&pi("hb"+i.i,1.2)&&e.hareBite(i,s);return}if(!(n&&n.e.kind==="owner"&&n.d>7)){if(n){i.hunt=1,i.fl=1.6;const a=Math.atan2(i.pos.x-n.e.pos.x,i.pos.z-n.e.pos.z);i.zz=(i.zz||0)-t,i.zz<0&&(i.zz=.35+Math.random()*.6,i.za=(Math.random()-.5)*2.3),i.yaw=He(i.yaw,a+i.za*Dt(n.d/5,.35,1),9,t),i.v=It(i.v,n.d<6?8:6.2,6,t),i.a&&(i.a.face.bulge=1),e.W.dist(i.pos.x,i.pos.z)<2.5&&(i.yaw=He(i.yaw,Math.atan2(i.home.x-i.pos.x,i.home.z-i.pos.z),12,t));return}}if(i.fl>0){i.fl-=t;return}i.hunt=0,i.a&&(i.a.face.bulge=0),i.wt=(i.wt||0)-t,i.wt<0&&(i.wt=1+Math.random()*3,i.ts=Math.random()<.5?1.6:0,i.ya=Math.random()*6.28,_i(i.pos.x-i.home.x,i.pos.z-i.home.z)>18&&(i.ya=Math.atan2(i.home.x-i.pos.x,i.home.z-i.pos.z))),i.yaw=He(i.yaw,i.ya||0,3,t),i.v=It(i.v,i.ts||0,8,t)},joga(i,t,e){if(i.pack)return i.a&&i.a.actn==="yoga"&&(i.a.actn=null),Ao.dog(i,t,e);i.v=0,i.yaw=He(i.yaw,i.o.yaw,3,t),i.slow===.5?(i.v=.7,i.slow=1):_i(i.pos.x-i.home.x,i.pos.z-i.home.z)>1&&i.cool>0&&i.go(i.home.x,i.home.z,1,t),i.a&&i.a.actn!=="yoga"&&i.v<.8&&i.a.do("yoga",9999),i.cool<0&&ti(i,e,12)&&(i.cool=11+Math.random()*10,i.say(oe.joga))},statue(i,t,e){if(i.st==="run"){i.walk(5.6,t),i.rt=(i.rt||14)-t,i.rt<0&&(i.rt=14,i.st="back"),i.a&&(i.a.face.jaw=.7,i.a.face.bulge=1);return}if(i.st==="back"){i.go(i.home.x,i.home.z,1.6,t)&&(i.st="idle"),i.a&&(i.a.face.jaw=0,i.a.face.bulge=0);return}i.v=0,i.yaw=i.o.yaw,i.a&&(i.a.t=1,i.a.face.bl=9,i.a.act||i.a.play("wave",{from:1.4,loop:0,sp:0}))},work(i,t,e){i.v=0,i.face(i.o.hx,i.o.hz,t,3),i.o.k===0&&i.a&&(i.a.crouch=.55+Math.sin(i.t*1.6)*.35,pi("kopa",2.2)&&ti(i,e,18)&&e.parts.dust(i.o.hx,i.o.hz,4,[.42,.28,.16])),i.cool<0&&ti(i,e,13)&&(i.cool=9+Math.random()*14,i.say(oe.work),i.a&&i.o.k&&i.a.play(An(["laugh","drink","angry"])))},runner(i,t,e){const n=ti(i,e,9,1,0);i.walk(n?6.4:3.6,t),i.a&&(i.a.wave=1,i.a.face.jaw=n?.8:.15,i.a.face.bulge=n?1:0),i.cool<0&&ti(i,e,14)&&(i.cool=10+Math.random()*8,i.say(n?oe.run[2]:oe.run))},kuryr(i,t,e){if(i.st==="foot"){const s=i.thief;s&&i.ft>0?(i.ft-=t,i.go(s.pos.x,s.pos.z,5.2,t,1),i.cool<0&&(i.cool=4,i.say(oe.pizza[2]))):(i.st="idle",i.robbed=!1);return}i.walk(6.6,t),i.yaw+=Math.sin(i.t*1.3)*.012;const n=ti(i,e,1);n&&(e.scooterHit(i,n.e),i.fall(3,Math.sin(i.yaw)*5,Math.cos(i.yaw)*5),e.crash(i)),i.cool<0&&ti(i,e,16)&&(i.cool=12,i.say(oe.pizza.slice(0,2)))},grill(i,t,e){if(i.st==="chase"){const n=i.thief;if(i.ct-=t,!n||i.ct<0){i.st="back";return}i.go(n.pos.x,n.pos.z,5.4,t,.8),i.a&&(i.a.face.brow=1),i.cool<0&&(i.cool=3.5,i.say(oe.grill.slice(1))),_i(n.pos.x-i.pos.x,n.pos.z-i.pos.z)<1.1&&pi("kleste",2.5)&&e.tongs(i,n);return}if(i.st==="back"){i.go(i.home.x,i.home.z,1.5,t)&&(i.st="idle");return}i.v=0,i.face(i.o.hx,i.o.hz,t,4),i.a&&(i.a.face.brow=0),pi("kour"+i.i,.35)&&e.parts.add(i.o.hx,i.pos.y+1.05,i.o.hz,.1,.7,0,{c:[.75,.74,.72],s:.07,grow:.25,g:-.3,d:1.8}),i.cool<0&&ti(i,e,12)&&(i.cool=13,i.say(oe.grill[0]))},holub(i,t,e){i.v=0,i.yaw=He(i.yaw,i.o.yaw,3,t),i.cool<0&&ti(i,e,11)&&(i.cool=12,i.say(oe.holub))},tour(i,t,e){const n=i.lead;if(n){if(i.lt-=t,i.lt<0){i.lead=null;return}const s=i.o.k?e.npcs[i.o.first+i.o.k-1]:n,a=_i(s.pos.x-i.pos.x,s.pos.z-i.pos.z);a>1.15?i.go(s.pos.x,s.pos.z,Dt(a*1.5,1,5.5),t,1):i.v=It(i.v,0,9,t),i.cool<0&&(i.cool=8+Math.random()*12,i.say(oe.tour,{lang:"en"}),i.a&&i.a.play("cheer"));return}if(_i(i.pos.x-i.home.x,i.pos.z-i.home.z)>2){i.go(i.home.x,i.home.z,1.4,t);return}i.v=It(i.v,0,8,t),i.yaw=He(i.yaw,i.o.yaw+Math.sin(i.t*.3+i.o.k)*1.2,2,t),i.cool<0&&ti(i,e,14)&&(i.cool=9+Math.random()*14,i.say(oe.tour,{lang:"en"}),i.a&&i.a.play(An(["wave","phone","clap"])))},cop(i,t,e){const n=e.wanted;if(i.st==="hide"){if(i.v=0,ti(i,e,16)&&i.cool<0&&Math.random()<t*.3&&(i.cool=18,i.say(oe.cop.slice(3))),n)i.st="chase",i.tg=n.e,i.ct=16,Ye("boing",{x:i.pos.x,z:i.pos.z}),i.say(oe.cop[0],{force:1}),ps("sirena",{x:i.pos.x,z:i.pos.z,vol:.4});else if(i.t>40&&!ti(i,e,30)){i.t=0;const a=e.hideSpot(i);a&&(i.pos.x=a.x,i.pos.z=a.z)}return}if(i.st==="chase"){i.ct-=t;const s=i.tg;if(i.ct<0||!s){i.st="walk",i.t=0,e.wanted=null;return}i.go(s.pos.x,s.pos.z,i.slow===.5?2:5,t,1.2)&&(e.fine(i,s),i.st="walk",i.t=0),i.slow=1;return}if(i.walk(1.5,t),n){i.st="hide";return}i.t>14&&!ti(i,e,9)&&(i.st="hide",i.t=0)},fet(i,t,e){const n=ti(i,e,i.st==="go"?19:11);if(i.drunk=.7,i.a&&(i.a.face.open=.62,i.a.face.dizzy=.18),i.st==="beer"){i.bt-=t,i.v=It(i.v,0,8,t),i.a&&!i.a.act&&i.a.play("drink"),i.bt<0&&(i.st="idle");return}if(i.st==="flee"){i.ft-=t,i.yaw=He(i.yaw,Math.atan2(i.pos.x-i.fx,i.pos.z-i.fz),8,t),i.v=It(i.v,5.2,5,t),i.ft<0&&(i.st="idle");return}if(n&&_i(i.pos.x-i.home.x,i.pos.z-i.home.z)<48&&!n.e.trip){i.st!=="go"&&(i.st="go",i.say(oe.fet),ps("kasel",{x:i.pos.x,z:i.pos.z,vol:.4})),i.cool<0&&(i.cool=6+Math.random()*5,i.say(oe.fet));const s=Math.sin(i.t*1.7)*.8;(i.go(n.e.pos.x+s,n.e.pos.z-s,3.1+Math.sin(i.t*.9)*1.3,t,.9)||n.d<1.1)&&e.prick(i,n.e);return}i.st="idle",_i(i.pos.x-i.home.x,i.pos.z-i.home.z)>7?i.go(i.home.x,i.home.z,1.2,t):(i.v=It(i.v,0,6,t),i.cool<0&&i.a&&(i.cool=9,i.a.play("drunkg")))}};class px{constructor(t,e,n,s=16){this.g=t,this.c=gt(e,0,n),this.n=s,this.b=Array.from({length:s},(r,l)=>({p:gt(e+(Math.random()-.5)*5,0,n+(Math.random()-.5)*5),y:Math.random()*6,h:0,t:Math.random()*3,i:l}));const a=Ae(r=>{const l=X(8226196),c=X(4937059);r.ico([0,.1,0],[.055,.055,.095],l),r.ico([0,.175,.07],[.032,.036,.034],c),r.tri([-.01,.172,.1],[.01,.172,.1],[0,.165,.13],X(14722362)),r.tri([-.035,.1,-.08],[.035,.1,-.08],[0,.085,-.18],c);for(const h of[1,-1])r.ico([h*.024,.186,.088],.012,[.95,.95,.95]),r.ico([h*.03,.186,.096],.006,[.02,.02,.02]),r.tri([h*.035,.13,.05],[h*.035,.13,-.06],[h*.22,.13,-.03],l,void 0,[0,0,1]),r.box([h*.018,.03,0],[.006,.06,.006],X(14245962))},6),o=De({ns:"30.",vp:"in float iFly;",v:"if(aM.z>.5&&abs(position.x)>.1){ transformed.y+=sin(uTime*26.+instanceMatrix[3].x*9.)*.13*iFly; transformed.x*=mix(.32,1.,iFly); }"});this.fly=new vs(new Float32Array(s),1),a.setAttribute("iFly",this.fly),this.m=new _s(a,o,s),this.m.frustumCulled=!1,this.m.layers.enable(2),t.scene.add(this.m),this.st="peck",this.t=0}scare(t){this.st==="peck"&&(this.st="up",this.t=0,this.e=t,ps("tlesk",{x:this.c.x,z:this.c.z,vol:.5,rate:1.7,dur:1.4}),this.g.pigeonsUp(t))}update(t){this.t+=t;const e=this.g,n=new Yt,s=new Ne,a=new vn;if(this.st==="peck"){for(const r of e.ents)if(_i(r.pos.x-this.c.x,r.pos.z-this.c.z)<(r.kind==="dog"?5.5:2.6)&&(r.v||0)>1.2){this.scare(r);break}}this.st==="up"&&this.t>3.5&&(this.st="bomb",this.t=0,this.nb=0),this.st==="bomb"&&this.t>9&&(this.st="land",this.t=0),this.st==="land"&&this.t>5&&(this.st="peck");const o=this.e;if(this.lead||=gt(),this.st==="bomb"&&o){const r=this.t*.75,l=15*Math.cos(r*2);if(this.lead.set(o.pos.x+Math.sin(r)*l,o.pos.y+6.5,o.pos.z+Math.cos(r)*l),this.ly=Math.atan2(this.lead.x-(this.px??0),this.lead.z-(this.pz??0)),this.px=this.lead.x,this.pz=this.lead.z,Math.abs(l)<3&&pi("bomba",.16)){const c=this.b[Math.floor(Math.random()*this.n)].p;e.bomb(c.x,c.y,c.z)}}this.b.forEach((r,l)=>{let c=1;if(this.st==="peck")c=0,r.t-=t,r.t<0&&(r.t=.4+Math.random()*2,r.y+=(Math.random()-.5)*2,r.w=Math.random()<.4?.5:0,_i(r.p.x-this.c.x,r.p.z-this.c.z)>4&&(r.y=Math.atan2(this.c.x-r.p.x,this.c.z-r.p.z))),r.p.x+=Math.sin(r.y)*(r.w||0)*t,r.p.z+=Math.cos(r.y)*(r.w||0)*t,r.p.y=It(r.p.y,e.W.height(r.p.x,r.p.z),10,t);else{const u=Math.ceil(l/2),d=l%2?1:-1;if(this.st==="up")ha.set(this.c.x+Math.sin(this.t+l)*9,this.c.y+7+l%4,this.c.z+Math.cos(this.t+l)*9);else if(this.st==="bomb")ha.set(this.lead.x-Math.sin(this.ly)*u*.8+Math.cos(this.ly)*d*u*.7,this.lead.y+Math.sin(this.t*3+l)*.15,this.lead.z-Math.cos(this.ly)*u*.8-Math.sin(this.ly)*d*u*.7);else{const v=l*2.4;ha.set(this.c.x+Math.sin(v)*(1+l*.16),e.W.height(this.c.x,this.c.z),this.c.z+Math.cos(v)*(1+l*.16))}const p=r.p.x,x=r.p.z;r.p.lerp(ha,1-Math.exp(-t*2.6)),_i(r.p.x-p,r.p.z-x)>.01&&(r.y=He(r.y,Math.atan2(r.p.x-p,r.p.z-x),8,t))}this.fly.setX(l,c);const h=this.st==="peck"&&!r.w&&Math.sin(r.t*14)>.3?.8:0;n.compose(r.p,s.setFromEuler(a.set(h,r.y,0,"YXZ")),ha.set(1.25,1.25,1.25)),this.m.setMatrixAt(l,n)}),this.fly.needsUpdate=!0,this.m.instanceMatrix.needsUpdate=!0}}const ha=gt();function mx(i){const t=i.W,e=_=>t.poi(_),n=t.info,s=[],a=(_,b,w,E,M)=>{const g=new Cl(i,_,b,w,E,M);return s.push(g),g},o=mn(12),r=Object.fromEntries(n.vendors.map(_=>[_[0],_]));for(const _ of["parky2","voditka","parky"]){const b=r[_];b&&(a("vendor",_==="voditka"?tn.punk:tn.vendor,b[1],-b[2],{yaw:Math.PI/2+b[3],shop:_}).r=0)}const l=t.nodes.filter(_=>t.dist(_.x,_.z)>2);for(let _=0;_<9;_++){const b=l[Math.floor(o()*l.length)],w=a("walker",Ih(o),b.x,b.z,{sp:.9+o()*.6});if(_%2){const E=["jezevcik","corgi","labrador","jack","pudl"][(_>>1)%5],M=a("dog",{breed:E},b.x+1,b.z,{R:3});M.master=w,w.pet=M}}const c=n.seats.filter(_=>_i(_[0]+178,_[1]+67)<13);for(let _=0;_<6;_++){const b=c[Math.floor((_+.5)/6*c.length)];b&&(a("sit",Ih(o),b[0],-b[1],{yaw:Math.PI/2+b[2]+Math.PI/2,beer:1}).r=0)}a("cop",Pr.policajt,392,62,{st:"hide"});const h=[[112,47],[119,60]];a("fet",Pr.fet1,h[0][0],h[0][1]),a("fet",Pr.fet2,h[1][0],h[1][1]),tn.joga.forEach((_,b)=>a("joga",_,300+b*2.6,78-b*.8,{quad:1,yaw:2.4})),a("statue",tn.statue,8.5,-10,{yaw:2.2});const u=246,d=86;tn.work.forEach((_,b)=>a("work",_,u+Math.sin(b*1.26)*(b?1.9:1.1),d+Math.cos(b*1.26)*(b?1.9:1.1),{k:b,hx:u,hz:d})),i.hole={x:u,z:d,r:.95};const p=l[Math.floor(o()*l.length)],x=t.nodes[t.nearest(60,-30)];a("runner",tn.runner,p.x,p.z),a("kuryr",tn.kuryr,x.x,x.z);const v=n.grills[0];a("grill",tn.grill,v[0]-1,-v[1]+.3,{hx:v[0],hz:-v[1]}),a("holub",tn.holub,352,74,{yaw:1});const m=e("brana"),f=s.length;return tn.tour.forEach((_,b)=>a("tour",_,m.x-5+b*1.1,m.z+4+b%2,{k:b,first:f,yaw:-2})),a("bookie",tn.bookie,398,34,{yaw:.6}),[["husky",409,40],["vlcak",412,46],["pudl",405,36],["mops",330,74],["corgi",186,-114],["jack",196,-108],["labrador",170,-100]].forEach(([_,b,w])=>a("dog",{breed:_},b,w,{R:_==="mops"?26:12,mops:_==="mops"})),[[290,60],[232,40],[120,-90],[60,-60],[-20,60],[-110,60],[250,-80],[150,20]].forEach(([_,b],w)=>a("hare",{breed:"hare",gold:w===5},_,b).gold=w===5),i.pigeons=new px(i,349,76),s}const ue=[[0,1]],en=[1,0,0],gx={sock:(i,t)=>{i.tube([[0,.2,0],[0,.1,0],[.01,.04,0],[.07,.025,0],[.12,.03,0]],[.036,.036,.04,.036,.018],e=>e===0?[.8,.8,.8]:t,ue,{n:7})},can:(i,t)=>{i.loft([[0,.04],[.012,.047],[.13,.047],[.142,.04]].map(([e,n])=>({p:[0,e,0],r:[n,n]})),{n:9,col:e=>e===1?t:X(12172480),cap0:!0,cap1:!0,m:en})},ball:(i,t)=>{i.ico([0,.055,0],.055,t,ue,{d:1}),i.tube(Array.from({length:9},(e,n)=>{const s=n/8*6.283;return[Math.sin(s)*.056,.055+Math.cos(s)*.04,Math.cos(s)*.04]}),.004,[.9,.9,.9],ue,{n:3})},bone:(i,t)=>{i.tube([[-.08,.03,0],[.08,.03,0]],.018,t,ue,{n:6});for(const e of[1,-1])for(const n of[1,-1])i.ico([e*.095,.03,n*.02],.027,t,ue)},bigbone:(i,t)=>{i.tube([[-.26,.08,0],[0,.1,.02],[.26,.08,0]],[.055,.045,.055],t,ue,{n:7,wob:.1});for(const e of[1,-1])for(const n of[1,-1])i.ico([e*.3,.08,n*.055],.078,t,ue,{d:1,wob:.1})},boot:(i,t)=>{i.loft([[0,.045,.045],[.07,.042,.045],[.16,.046,.046],[.2,.048,.048]].map(([e,n,s])=>({p:[0,e+.02,0],r:[n,s]})),{n:8,col:t}),i.box([0,.045,.075],[.085,.06,.12],t,ue,{taper:[.8,.7]}),i.box([0,.008,.045],[.095,.02,.2],X(1841172))},spade:(i,t)=>{i.tube([[0,.1,0],[0,.24,0]],.012,t,ue,{n:5}),i.box([0,.055,0],[.09,.11,.014],t,ue,{taper:[1.1,1]}),i.tube([[-.04,.25,0],[.04,.25,0]],.012,t,ue,{n:5})},horseshoe:(i,t)=>{i.tube(Array.from({length:9},(e,n)=>{const s=-2.3+n/8*4.6;return[Math.sin(s)*.085,.1+Math.cos(s)*.085,0]}),[.012,.015,.017,.018,.018,.018,.017,.015,.012],t,ue,{n:4,m:en,ref:[0,0,1]})},keys:(i,t)=>{i.tube(Array.from({length:9},(e,n)=>{const s=n/8*6.283;return[Math.sin(s)*.035,.15+Math.cos(s)*.035,0]}),.006,X(13225682),ue,{n:4,m:en,ref:[0,0,1]});for(const e of[1,-1])i.box([e*.03,.07,e*.006],[.018,.1,.006],t,ue,{m:en,x:[1,-e*.25,0],y:[e*.25,1,0]});i.box([0,.06,.01],[.04,.06,.014],X(1776414))},hat:(i,t)=>{i.loft([[0,.085],[.03,.088],[.032,.08],[.09,.066],[.125,.02]].map(([e,n])=>({p:[0,e,0],r:[n,n]})),{n:9,col:e=>e<1?jt(t,.7):t,cap1:!0,wob:.06}),i.ico([0,.145,0],.03,[.9,.9,.88],ue,{d:1,wob:.2})},mug:(i,t)=>{i.loft([[0,.05],[.13,.055]].map(([e,n])=>({p:[0,e,0],r:[n,n]})),{n:8,col:t,cap0:!0,cap1:!0,c1:X(16512742),m:en}),i.tube([[.05,.11,0],[.095,.1,0],[.095,.04,0],[.05,.03,0]],.01,X(14674414),ue,{n:5,m:en,ref:[0,0,1]})},phone:(i,t)=>{i.box([0,.08,0],[.075,.16,.03],t,ue,{m:[.5,0,0]}),i.box([0,.115,.016],[.055,.045,.004],X(10473610),ue,{m:[0,.6,0]});for(let e=0;e<9;e++)i.box([(e%3-1)*.02,.075-Math.floor(e/3)*.02,.017],[.013,.01,.006],[.8,.8,.8])},teeth:(i,t)=>{for(const e of[1,-1]){i.tube(Array.from({length:7},(n,s)=>{const a=-1.5+s*.5;return[Math.sin(a)*.06,.06+e*.022,Math.cos(a)*.05]}),.016,t,ue,{n:5,m:en});for(let n=0;n<7;n++){const s=-1.35+n*.45;i.box([Math.sin(s)*.064,.06+e*.006,Math.cos(s)*.054],[.016,.02,.01],[.92,.9,.82],ue,{m:en})}}},truffle:(i,t)=>{i.ico([0,.06,0],[.075,.06,.07],t,ue,{d:1,wob:.22})},ring:(i,t)=>{i.tube(Array.from({length:13},(e,n)=>{const s=n/12*6.283;return[Math.sin(s)*.055,.075+Math.cos(s)*.055,0]}),.009,t,ue,{n:5,m:[2,.1,0],ref:[0,0,1]}),i.ico([0,.148,0],.024,X(12577535),ue,{m:[2,.4,0]})},helmet:(i,t)=>{i.loft([[0,.15],[.02,.15],[.022,.125],[.1,.11],[.145,.06],[.155,.02]].map(([e,n])=>({p:[0,e,0],r:[n,n*1.12]})),{n:10,col:t,cap1:!0,wob:.02})},sax:(i,t)=>{i.tube([[-.03,.34,0],[.02,.36,0],[.03,.28,0],[.03,.12,0],[.05,.04,0],[.1,.03,0],[.13,.1,0],[.15,.19,0]],[.008,.01,.014,.022,.03,.034,.042,.064],t,ue,{n:7,m:[1.6,.1,0],ref:[0,0,1]})},brick:(i,t)=>{i.box([0,.045,0],[.22,.075,.11],t),i.box([0,.084,0],[.12,.008,.05],jt(t,.6))},tooth:(i,t)=>{i.loft([[0,.012],[.05,.03],[.09,.048],[.13,.05],[.15,.036]].map(([e,n])=>({p:[0,e,0],r:[n,n]})),{n:7,col:t,cap1:!0,cap0:!0,m:[2,.15,0]})},crate:(i,t)=>{i.box([0,.1,0],[.34,.2,.24],t,ue,{m:[.4,0,0]});for(let e=0;e<12;e++){const n=(e%4-1.5)*.075,s=(Math.floor(e/4)-1)*.07;i.tube([[n,.18,s],[n,.235,s],[n,.27,s]],[.022,.02,.01],X(4006932),ue,{n:6,m:en}),i.ico([n,.275,s],.012,X(15321162),ue,{m:en})}},sat:(i,t)=>{i.box([0,.13,0],[.12,.16,.12],t,ue,{m:en});for(const e of[1,-1])i.box([e*.19,.14,0],[.24,.13,.01],X(2310266),ue,{m:[1.5,0,0],x:[1,e*.1,0]});i.tube([[0,.21,0],[.02,.3,0]],[.006,.003],t,ue,{n:4}),i.ico([.02,.31,0],.014,X(16724e3),ue,{m:[0,1.2,0]})},handle:(i,t)=>{i.box([0,.11,0],[.055,.22,.016],t,ue,{m:[1.8,.15,0]}),i.tube([[0,.15,.01],[0,.15,.055],[.05,.155,.06],[.13,.145,.055]],[.013,.013,.014,.01],t,ue,{n:6,m:[1.8,.15,0]})},cup:(i,t)=>{i.loft([[0,.06],[.02,.055],[.035,.018],[.1,.016],[.13,.055],[.2,.085],[.28,.08]].map(([e,n])=>({p:[0,e,0],r:[n,n]})),{n:10,col:t,cap0:!0,cap1:!0,m:[2,.06,0]});for(const e of[1,-1])i.tube([[e*.078,.26,0],[e*.15,.25,0],[e*.15,.18,0],[e*.07,.15,0]],.01,t,ue,{n:5,m:[2,.06,0],ref:[0,0,1]})}};let xx;const vx={};function sd(i){const t=vx[i[0]]||=Ae(n=>gx[i[5]](n,X(i[6])),5,.07),e=new ye(t,xx||=De({ns:"30."}));return e.layers.enable(2),e.frustumCulled=!1,e}const ie=Math.hypot,fn=i=>i[Math.floor(Math.random()*i.length)],{fx:Bt,sample:ze,every:ei}=nd,Ci={bubble(i,t,e={}){const n=i.pos;!i.a||ie(n.x-this.cam.p.x,n.z-this.cam.p.z)>26||(this.ui.bubble(i,t,e),Rl(t,{x:n.x,z:n.z,pitch:e.pitch,force:e.force,vol:e.lang?0:.9}))},pop(i,t,e){ie(t.x-this.cam.p.x,t.z-this.cam.p.z)<40&&this.ui.pop(i,t,e)},note(i,t){i===this.team0&&this.ui.toast(t)},earn(i,t,e,n){t&&(i.money=Math.max(0,i.money+t),t>0&&(i.earned+=t),i===this.team0&&(this.ui.money(i.money,t,e),(!n||t>20)&&Bt("mince",{vol:.5}),this.save()))},ev(i,t){this.send({k:"ev",...t})},prog(i,t){if(i!==this.team0)return;const e=cs[i.m];e&&e.k===t&&(i.mc++,i.mc>=(e.c||1)?this.missionDone():this.ui.mission(this.mText(),i.mc/(e.c||1),i.mc+"/"+e.c))},mText(){const i=this.team0,t=cs[i.m];return t?t[this.role==="dog"?"d":"o"]:""},missionDone(){const i=this.team0,t=cs[i.m];t&&(i.m++,i.mc=0,this.earn(i,t.r,"Úkol splněn"),Bt("ukol"),this.ui.done(t.r),setTimeout(()=>this.ui.mission(this.mText(),0,""),2200),this.save(),this.sendTeam(i))},missions(i){if(!ei("mis",.3))return;const t=this.team0,e=cs[t.m];if(e&&e.at){const n=this.W.poi(e.at);Math.min(t.owner.dist(n),t.dog.dist(n)),this.goal=n,t.owner.dist(n)<e.n&&t.dog.dist(n)<e.n+10&&this.missionDone()}else this.goal=e&&e.k==="liga"?gt(398,0,34):e&&e.k==="jehla"?gt(115,0,56):null},region(i,t){const e=this.W.poi("kryt");return ie(i-e.x,t-e.z)<42?"k":ie(i+130,t+8)<34||ie(i-44,t-38)<20?"p":this.W.litter(i,t)>.38?"s":this.W.height(i,t)>91.5?"v":"l"},seed(i){const t=mn(i);this.spots=[],this.sr=t;for(let e=0;e<46;e++)this.newSpot(e<5?[395-e*13,70-e%3*9]:null)},newSpot(i){const t=this.sr;for(let e=0;e<60;e++){const n=i?i[0]+t()*6:-270+t()*710,s=i?i[1]+t()*6:-165+t()*290;if(!(this.W.dist(n,s)<1.6||this.W.surface(n,s)==="asfalt"||this.W.near(n,s,.8,[]).length)){this.spots.push({x:n,z:s,q:t(),id:Math.floor(t()*1e9)});return}}},rollFind(i,t){const e=this.region(i.x,i.z),n=(t.ups.cumak||0)*.05;let s=i.q;const a=t.m<=1?1:s>.992-n*.1?4:s>.955-n*.4?3:s>.84-n?2:s>.52-n?1:0;let o=us.filter(r=>r[3]===a&&r[4].includes(e));return o.length||(o=us.filter(r=>r[3]<=a&&r[4].includes(e))),o[Math.floor(i.q*997%1*o.length)]||us[0]},nose(i){let t=null,e=15+(i.team.ups.cumak||0)*8;for(const n of this.spots){const s=ie(n.x-i.pos.x,n.z-i.pos.z);s<e&&(e=s,t=n)}return t&&{s:t,d:e,k:1-e/(15+(i.team.ups.cumak||0)*8)}},dig(i,t){const e=this.nose(i);if(!e||e.d>1.5)return!1;const n=e.s;if(i.yaw=He(i.yaw,Math.atan2(n.x-i.pos.x,n.z-i.pos.z),9,t),i.a.actn!=="dig"?i.a.do("dig",.7):i.a.actT=Math.min(i.a.actT,.35),n.p=(n.p||0)+t*(.62+(i.team.ups.drapy||0)*.3),ei("dg"+i.team.id,.07)){const s=i.fwd(.6);this.parts.add(s.x,s.y+.1,s.z,-Math.sin(i.yaw)*2.6+Math.random()-.5,2.4+Math.random()*1.4,-Math.cos(i.yaw)*2.6+Math.random()-.5,{c:[.36,.24,.13],s:.05,g:9,d:.9})}return ei("dgs"+i.team.id,.2)&&Bt("krokT",{x:n.x,z:n.z,vol:.9}),n.p>=1&&(n.p=.5,this.startTug(i,{spot:n,f:this.rollFind(n,i.team)})),!0},startTug(i,t){if(this.tug)return;const e=i.team,n=bs[e.lt],s=t.f?t.f[3]:t.hard;i.v=i.vx=i.vz=0,i.run=0,i.a.spin=0,this.tug={e:i,z:.3,v:0,tg:.5,tv:0,p:.28,t:0,hard:s,w:Dt(.15+n.pull*.035+i.fat*.055+(e.owner.dist(i)<7?.02:0)-s*.013,.09,.3),...t},e===this.team0&&(this.ui.tug(this.tug),Bt("kousnuti"),this.pop("ZAKOUSNUTO!",i.a.headTop(gt()),"#ffd23e"))},tugStep(i){const t=this.tug;if(!t)return;const e=t.e,n=e.team;t.t+=i;const s=n===this.team0,a=s?this.ui.in.act||this.ui.in.run:Math.random()<.5;t.v+=(a?2.5:-2.2)*i,t.v*=Math.exp(-1.5*i),t.z+=t.v*i,t.z<0&&(t.z=0,t.v=Math.abs(t.v)*.3),t.z>1&&(t.z=1,t.v=-Math.abs(t.v)*.3),t.nt=(t.nt||0)-i,t.nt<0&&(t.nt=.7+Math.random()*(1.7-t.hard*.16),t.to=.14+Math.random()*.72),t.tg=It(t.tg,t.to??.5,1.3+t.hard*.55,i);const o=Math.abs(t.z-t.tg)<t.w;if(t.ok=o,t.p+=i*(o?.31-t.hard*.018:t.t<1.2?0:-.13-t.hard*.012),o&&ei("tg",.16)&&Bt("bongo",{p:.8+t.p,vol:.35}),ei("tgp",.1)){const l=e.fwd(.6);this.parts.add(l.x,l.y+.08,l.z,(Math.random()-.5)*2,1.4+Math.random(),(Math.random()-.5)*2,{c:[.36,.24,.13],s:.04,d:.6})}e.a.do("eat",.5),e.a.actT=.25,e.yaw+=Math.sin(this.time*21)*.05;const r=t.foe;if(r&&r.a){r.a.do("eat",.5),r.a.actT=.25;const l=(t.p-.5)*2.2,c=this.tugC;e.pos.x=c.x-c.sx*(1.15+l*.8),e.pos.z=c.z-c.sz*(1.15+l*.8),r.pos.x=c.x+c.sx*(1.15-l*.8),r.pos.z=c.z+c.sz*(1.15-l*.8),r.yaw=Math.atan2(-c.sx,-c.sz),e.yaw=Math.atan2(c.sx,c.sz)+Math.sin(this.time*21)*.06}(t.p>=1||t.p<=0)&&(this.tug=null,s&&this.ui.tug(null),t.done?t.done(t.p>=1):t.p>=1?this.found(e,t):(this.pop("UTRHLO SE TO",e.a.headTop(gt()),"#ff6a4d"),Bt("spatne"),this.trip_(e),n.lt==="papir"&&this.setLeash(n,!1)))},found(i,t){const e=i.team,n=t.f,s=this.spots.indexOf(t.spot);s>=0&&this.spots.splice(s,1),this.send({k:"dug",id:t.spot.id}),setTimeout(()=>this.newSpot(),3e4);const a=!e.got[n[0]];e.got[n[0]]=(e.got[n[0]]||0)+1;const o=n[2]*(e.lt==="papir"?2:1);e.bag.push([n[0],o]);const r=sd(n);this.scene.add(r);const l=i.fwd(.7);this.rev=this.rev||[],this.rev.push({m:r,t:0,x:l.x,y:l.y,z:l.z}),this.parts.burst(l,16,[.36,.24,.13],{v:2.4,up:4,s:.06}),this.parts.burst(l,10,X(parseInt(To[n[3]][1].slice(1),16)),{v:2,up:4.4,s:.04,glow:1.6,d:1.2}),Bt("bod"),n[3]>1&&(Bt("ukol",{at:.2}),ze("tlesk",{vol:.4}),this.shake(.25,i)),e===this.team0&&this.ui.find(n,o,a,Object.keys(e.got).length),this.trip_(i),this.prog(e,"nalez"),this.save(),this.sendTeam(e)},context(i){const t=this.me,e=t.team,n=this.ui,s=this.role==="both";if(this.role!=="owner"||e.dog.ctl==="bot"||s){const o=e.dog,r=this.nose(o);if(n.nose(r&&!this.tug?{k:r.k,a:Pn(Math.atan2(r.s.x-o.pos.x,r.s.z-o.pos.z)-this.cam.yaw),near:r.d<1.5}:null),r&&r.k>.15&&ei("nos",Li(.55,.14,r.k))&&o.a.mesh.visible){const l=o.a.mouth(gt()),c=1/Math.max(r.d,.5);this.parts.add(l.x,l.y,l.z,(r.s.x-l.x)*c*2.4,.35,(r.s.z-l.z)*c*2.4,{c:[.35,.95,.25],glow:.8,s:.026,g:0,d:.6}),r.k>.5&&Bt("krokT",{vol:.12})}}else n.nose(null);if(!this.tug&&n.in.act&&this.actK&&this.actK.hold&&this.actK.f(i),!ei("ctx",.12))return;this.actK=this.findAct(t)||(s?this.findAct(e.dog):null);const a=e.gun&&Eo.find(o=>o.id===e.gun);n.act(this.actK,{leash:e.on?"Pustit":e.owner.dist(e.dog)<3?"Připnout":null,gun:a&&(this.role!=="dog"?[a.n,e.ammo[a.id]||0]:null),rocket:e.guns.raketa&&this.role!=="owner"?e.ammo.raketa||0:null,call:e.dog.dist(e.owner)>5}),n.stats(t,e,this)},findAct(i){const t=i.team,e=this.W;if(this.duel)return this.duel.kind==="eat"?{i:"🥩",n:"ŽER!",f:()=>this.duelTap()}:null;if(this.tug)return{i:"💪",n:"TÁHNI",hold:1,f(){}};if(i.down>0)return null;const n=(p,x)=>this.npcs.find(v=>v.type===p&&v.a&&ie(v.pos.x-i.pos.x,v.pos.z-i.pos.z)<x),s=this.npcs.find(p=>p.type==="boss"&&!p.beat&&ie(p.pos.x-i.pos.x,p.pos.z-i.pos.z)<3.6);if(s)return{i:"👑",n:"VYZVAT",f:()=>this.challenge(s)};const a=this.shopAt(i);if(n("bookie",3.2))return{i:"🌭",n:"PSÍ LIGA",f:()=>this.ui.league(this)};if(i.kind==="owner"){const p=this.jeh.find(f=>!f.gone&&ie(f.pos.x-i.pos.x,f.pos.z-i.pos.z)<1.3);if(p)return{i:"🧤",n:"SEBRAT",f:()=>this.syringe(p,t)};const x=this.poops.find(f=>i.dist(f)<1.5);if(x)return{i:"🛍️",n:"SEBRAT",f:()=>this.bagPoop(x,t)};if(a)return{i:"🛒",n:"KRÁM",f:()=>this.ui.shop(this,a)};const v=n("fet",3);if(v&&t.beer>.15)return{i:"🍺",n:"DÁT PIVO",f:()=>{v.st="beer",v.bt=25,t.beer=Math.max(0,t.beer-.25),v.say(oe.fetBeer,{force:1})}};if(this.latchedBy(i))return{i:"🦵",n:"SETŘÁST",f:()=>{i.shake=(i.shake||0)+1,Bt("svist")}};if(this.fount(i))return{i:"⛲",n:"NAPÍT",f:()=>this.drinkW(i)};const m=["parek","rizek","psipivo","vodka"].find(f=>t.inv[f]>0);return m&&i.dist(t.dog)<6?{i:{parek:"🌭",rizek:"🥩",psipivo:"🥣",vodka:"🍸"}[m],n:"NAKRMIT "+t.inv[m],f:()=>this.feedDog(t,m)}:{i:"🍺",n:"NAPÍT SE",f:()=>this.sip(i)}}const r=this.nose(i);if(r&&r.d<1.5)return{i:"🐾",n:"KOPAT",hold:1,f:p=>typeof p=="number"&&this.dig(i,p)};if(i.carry){const p=i.dist(e.poi("hospoda"))<13;return{i:"🐇",n:p?"PRODAT":"PUSTIT",f:()=>this.dropHare(i,p)}}const l=n("hare",2.4);if(l)return{i:"🐇",n:"SKOK!",f:()=>this.pounce(i,l)};const c=this.foods.find(p=>ie(p.pos.x-i.pos.x,p.pos.z-i.pos.z)<1.2);if(c)return{i:"🌭",n:"SEŽRAT",f:()=>this.eatFood(c,i)};const h=n("grill",2.6);if(h&&h.st==="idle")return{i:"🥩",n:"UKRÁST",f:()=>this.steal(i,h)};const u=n("kuryr",2.2);if(u&&!u.robbed)return{i:"🍕",n:"UKRÁST",f:()=>this.steal(i,u)};if(t.on&&t.lt==="buty"){const p=t.owner;if(i.dist(p)<5)return{i:"🌭",n:"PŘEKOUSNOUT",f:()=>{Bt("kousnuti"),this.eat(i,.1),this.setLeash(t,!1),this.note(t,"Pes sežral vodítko")}}}if(a)return{i:"🥺",n:"ŽEBRAT",f:()=>this.beg(i,a)};if(this.fount(i))return{i:"⛲",n:"CHLEMTAT",f:()=>this.drinkW(i)};const d=this.npcs.find(p=>["tour","walker","holub"].includes(p.type)&&p.a&&ie(p.pos.x-i.pos.x,p.pos.z-i.pos.z)<2.6);return d?{i:"🎩",n:"PŘEDVÉST SE",f:()=>this.trick(i,d)}:{i:"👃",n:"ČMUCHAT",f:()=>{i.a.do("sniff",1.2),Math.random()<.3&&this.bubble(i,fn(oe.dogH),{pitch:.7})}}},shopAt(i){for(const n of this.npcs)if(n.type==="vendor"&&ie(n.pos.x-i.pos.x,n.pos.z-i.pos.z)<3.8)return n.o.shop;const t=this.W.poi("hospoda"),e=this.W.poi("stanek");return i.dist(t)<8||i.dist(e)<4?"hospoda":null},fount(i){return this.W.info.fountains.some(t=>ie(t[0]-i.pos.x,-t[1]-i.pos.z)<1.6)},act(){const i=this.actK;i&&!i.hold&&(i.f(),this.ctxNow())},ctxNow(){ds.cool.ctx=0},sip(i){const t=i.team;if(t.beer<.06){this.note(t,"Prázdno. Hospoda volá."),Bt("spatne",{vol:.4});return}i.a.act||(i.a.play("drink",{from:1.2,dur:3.4}),t.beer=Math.max(0,t.beer-.12),i.drunk=Math.min(1,i.drunk+.06),[0,.35,.7].forEach(e=>setTimeout(()=>ze("lok",{vol:.5,x:i.pos.x,z:i.pos.z}),700+e*1e3)),Math.random()<.45&&setTimeout(()=>{Bt("krk",{x:i.pos.x,z:i.pos.z,vol:.8}),this.pop("KRK",i.a.headTop(gt()),"#ffe08a")},2600))},cink(i){const t=i.owner;if(t.down>0||!ei("cink"+i.id,1.1))return;const e=t.a.hand("L",gt());Bt("cink",{x:e.x,z:e.z,vol:1}),this.parts.burst(e,7,[1,.82,.4],{v:1.2,up:2,s:.022,glow:1.4}),t.a.clinkT=.5;const n=45+(i.ups.tuplak||0)*14;if(this.decals.add(t.pos.x,t.pos.z,.5,[1,.78,.25],.8,1.5,{grow:24,ring:1}),this.send({k:"ev",t:"cink"}),i.beer<.05){this.note(i,"Prázdnej půllitr nikoho nezajímá");return}const s=i.dog;t.dist(s)<n&&(s.call=7,s.callT=this.time,s.ctl==="me"&&!i.on&&this.ui.toast("🍺 Slyšíš pivo"));for(const o of this.npcs){const r=ie(o.pos.x-t.pos.x,o.pos.z-t.pos.z);o.type==="dog"&&r<n&&!o.master&&(o.call=6,o.ce=t),o.type==="tour"&&r<16&&!o.lead&&(o.lead=t,o.lt=45,o.o.k||(o.say(oe.tour[3],{force:1,lang:"en"}),this.earn(i,40,"Beer tour")))}const a=cs[i.m];a&&a.id==="zapad"&&t.dist(this.W.poi("brana"))<14&&this.missionDone();for(const o of this.teams)o!==i&&o.owner.dist(t)<4&&(this.pop("NA ZDRAVÍ!",e,"#ffd23e"),this.earn(i,10))},recall(i){const t=i.owner,e=i.dog;if(i.on||!e.call||t.dist(e)>2.3)return;const n=this.time-(i.freeT||0)>6;e.call=0,this.setLeash(i,!0),this.pop("HODNEJ KLUK!",e.a.headTop(gt()),"#7fe06b"),e.a.do("beg",1.4),e.drunk=Math.min(1,e.drunk+.05),i.beer=Math.max(0,i.beer-.05),ze("lok",{x:e.pos.x,z:e.pos.z}),n&&(this.earn(i,25,"Přivolání"),this.prog(i,"recall"))},toggle(i){const t=i.owner,e=i.dog;i.on?(this.setLeash(i,!1),this.bubble(t,fn(["Běž!","Volno!","Ale vrať se!"]),{pitch:1.2})):t.dist(e)<3?this.setLeash(i,!0):this.note(i,"Moc daleko. Cinkni pivem.")},feedDog(i,t){const e=i.owner;i.dog,i.inv[t]--,e.a.play("wave",{dur:1});const n=e.fwd(1.1);this.addFood(t==="psipivo"?"miska":t==="rizek"?"steak":t==="vodka"?"vodka":"parek",n.x,n.z,1),Bt("svist",{vol:.4}),this.save()},addFood(i,t,e,n,s){const a=Yn(i,this.scene);a.position.set(t,this.W.height(t,e)+.01,e),a.rotation.y=Math.random()*6,a.scale.setScalar(i==="miska"?1.2:1.5);const o={k:i,pos:a.position,m:a,id:s||Math.random().toString(36).slice(2,8),t:this.time};return this.foods.push(o),this.foods.length>40&&this.foods.shift().m.removeFromParent(),n&&this.send({k:"food",f:i,x:t,z:e,id:o.id}),o},foodNear(i,t){let e=null,n=t;for(const s of this.foods){if(s.k==="vodka")continue;const a=ie(s.pos.x-i.x,s.pos.z-i.z);a<n&&(n=a,e=s)}return e},eatFood(i,t,e){const n=this.foods.indexOf(i);n<0||(this.foods.splice(n,1),i.m.removeFromParent(),e||this.send({k:"gone",id:i.id}),ze("mlask",{x:i.pos.x,z:i.pos.z}),ze("mlask",{x:i.pos.x,z:i.pos.z,at:.3}),this.parts.burst(i.pos,5,[.7,.4,.2],{s:.025}),!(t.kind!=="dog"||!t.team)&&(t.a.do("eat",1.1),i.k==="vodka"?(t.drunk=Math.min(1,t.drunk+.42),this.bubble(t,"Cha! Ještě jednu.",{pitch:.7}),Bt("krk",{at:.8,x:t.pos.x,z:t.pos.z})):i.k==="miska"?(t.drunk=Math.min(1,t.drunk+.2),t.pee=Math.min(1,t.pee+.4),[0,.2,.4].forEach(s=>ze("lok",{at:s,x:t.pos.x,z:t.pos.z}))):this.eat(t,i.k==="steak"?.22:.13)))},eat(i,t){const e=i.fat;i.fat=Math.min(1.7,i.fat+t),i.poo=Math.min(1,i.poo+.28),this.pop("+"+Math.round(t*60)+" kg",i.a.headTop(gt()),"#ffb0c0"),Bt("boing",{vol:.5,x:i.pos.x,z:i.pos.z}),e<.9&&i.fat>=.9&&(this.note(i.team,"Táhne jak traktor, běhá jak gauč"),ze("chro",{x:i.pos.x,z:i.pos.z,vol:.6}))},drinkW(i){i.drunk=Math.max(0,i.drunk-.35),i.trip&&(i.trip.t=Math.min(i.trip.t,.2)),i.kind==="dog"?i.a.do("eat",1.2):i.a.play("drink",{from:1,dur:1.6}),[0,.25,.5].forEach(t=>ze("lok",{at:t})),this.pop("VODA. FUJ.",i.a.headTop(gt()),"#8fd4ff")},bagPoop(i,t){this.poops.splice(this.poops.indexOf(i),1),i.m.removeFromParent(),this.send({k:"gone",id:i.id}),t.ammo.hovno=(t.ammo.hovno||0)+1,Bt("bobek",{vol:.6}),this.earn(t,20,"Zelená hlídka"),this.prog(t,"sacek"),this.wanted&&this.wanted.p===i&&(this.wanted=null)},syringe(i,t){i.gone=1,i.m.visible=!1,Bt("klik"),this.earn(t,50,"Čistej park"),this.prog(t,"jehla"),setTimeout(()=>{i.gone=0,i.m.visible=!0},9e4)},bark(i){if(ei("hf"+i.team.id,.28)){i.a.do("bark",.55),this.barkAt(i),this.send({k:"ev",t:"haf"}),i.a.face.talk=0;for(const t of this.npcs){const e=ie(t.pos.x-i.pos.x,t.pos.z-i.pos.z);t.type==="fet"&&e<7&&(t.sc=(t.sc||0)+1,t.sc>=3&&(t.sc=0,t.st="flee",t.ft=7,t.fx=i.pos.x,t.fz=i.pos.z,t.say(oe.fetRun,{force:1}),this.earn(i.team,15,"Hlídač"))),t.type==="joga"&&e<6&&!t.pack&&t.down<=0&&setTimeout(()=>{t.fall(1.6),setTimeout(()=>{t.pack=i,t.packT=60,t.say(["Haf?","Haf haf!","Konečně jsem to pochopila. Haf."],{force:1})},2e3)},t.i%3*260),t.type==="dog"&&e<9&&!t.master&&!t.latch&&Math.random()<.4&&(t.pack=i,t.packT=35)}}},barkAt(i){const t=i.a,e=t&&!t.human,n=e?t.H.B.bark:.66;ze(e&&n>1.15?"stek":"haf",{x:i.pos.x,z:i.pos.z,rate:(e?n:.72)*(.94+Math.random()*.12),vol:.85}),i.team&&!e&&Math.random()<.25&&Rl("Haf!",{pitch:.5,rate:1.3}),this.parts.burst(t?t.mouth(gt()):i.pos,3,[1,1,1],{v:1.4,up:.8,s:.02}),this.bubbleQ(i,fn(e?["HAF!","VRR!","HAF HAF!"]:["HAF!","HAF HAF!","VRRR!"]))},bubbleQ(i,t){i.a&&ie(i.pos.x-this.cam.p.x,i.pos.z-this.cam.p.z)<22&&this.ui.bubble(i,t,{q:1})},peeStart(i){i.down>0||i.run||i.pee<.04||(i.peeing=1,i.a.peeS=Math.random()<.5?1:-1,i.a.do("pee",9))},peeStep(i,t){if(!i.peeing)return;if(i.pee<=0||i.v>.8||i.down>0)return this.peeEnd(i);i.pee=Math.max(0,i.pee-t*.16),i.peeT=(i.peeT||0)+t;const e=i.a.peeS,n=i.a.rear(gt()),s=Math.cos(i.yaw)*e,a=-Math.sin(i.yaw)*e;if(i.a.actT>.2){Al(i.team===this.team0?.9:0);for(let o=0;o<2;o++)this.parts.add(n.x+s*.16+Math.sin(i.yaw)*.12,n.y+.02,n.z+a*.16+Math.cos(i.yaw)*.12,s*1.9+(Math.random()-.5)*.3,.9,a*1.9+(Math.random()-.5)*.3,{c:[1,.86,.18],s:.017,g:8,d:.8,glow:.3});ei("pl"+i.team.id,.35)&&this.decals.add(n.x+s*.85,n.z+a*.85,.16+Math.random()*.16,[.72,.6,.1],.42,60),this.censor(i)}i.peeT>.9&&!i.mk&&(i.mk=1,this.mark(i,n.x+s*.8,n.z+a*.8))},peeEnd(i){i.peeing&&(i.peeing=0,i.peeT=0,i.mk=0,i.a.actn=null,Al(0),this.censorOff(i))},censor(i){if(i.def.breed)return;i.cz||=(()=>{const l=new _s(new $s(.055,.055,.02),new Mi({glslVersion:sn,vertexShader:"flat out float c; void main(){ c=float(gl_InstanceID); gl_Position=projectionMatrix*viewMatrix*instanceMatrix*vec4(position,1.); }",fragmentShader:"precision highp float; flat in float c; uniform float t; out vec4 o; void main(){ float r=fract(sin(c*12.9+floor(t*7.))*437.5); o=vec4(mix(vec3(.62,.42,.30),vec3(.95,.72,.55),r),.6); }",uniforms:{t:Ht.uTime}}),20);return l.frustumCulled=!1,this.scene.add(l),l})();const t=i.a.rear(gt()),e=this.gfx.cam,n=e.quaternion,s=new Yt,a=gt(1,0,0).applyQuaternion(n),o=gt(0,1,0).applyQuaternion(n),r=gt(0,0,1).applyQuaternion(n);i.cz.visible=!0,t.addScaledVector(r,.3);for(let l=0;l<20;l++)s.compose(gt().copy(t).addScaledVector(a,(l%5-2)*.056).addScaledVector(o,(Math.floor(l/5)-1.8)*.056),n,gt(1,1,1)),i.cz.setMatrixAt(l,s);i.cz.instanceMatrix.needsUpdate=!0},censorOff(i){i.cz&&(i.cz.visible=!1)},mark(i,t,e){const n=i.team,s=this.npcs.find(r=>r.type==="statue"&&ie(r.pos.x-t,r.pos.z-e)<1.7);if(s&&s.st==="idle"){s.st="run",s.say(oe.statue,{force:1}),this.earn(n,60,"Umělecká kritika"),ze("smichF",{vol:.3});return}for(const r of this.npcs)if(r.a&&!r.quad&&ie(r.pos.x-t,r.pos.z-e)<.9){r.say(["On na mě…!","Teplý. Proč je to teplý?"],{force:1}),this.earn(n,15,"Přesnej zásah");return}const a=this.W.near(t,e,1.1,[]).find(r=>r.h>.4);if(!a)return;this.marks_||=new Map;const o=a.x.toFixed(1)+","+a.z.toFixed(1);if(this.marks_.get(o)!==n.id){this.marks_.set(o,n.id),n.marks++,this.pop("MOJE!",gt(a.x,this.W.height(a.x,a.z)+1.4,a.z),"#ffe14a"),this.earn(n,5,null,1),this.prog(n,"mark"),this.send({k:"ev",t:"mark",m:o});for(const r of this.npcs)if(r.type==="boss"&&!r.beat&&ie(r.home.x-t,r.home.z-e)<40&&!this.duel){r.mad=9,r.tg=i,r.say(["To byl můj strom!","Tady čůrám já!"],{force:1});break}}},poop(i){i.down>0||i.run||i.poo<.12||i.a.actn==="poop"||(i.a.do("poop",2.3),Bt("prd",{x:i.pos.x,z:i.pos.z,at:.4}),setTimeout(()=>{if(i.down>0)return;const t=i.a.rear(gt());this.addPoop(t.x-Math.sin(i.yaw)*.1,t.z-Math.cos(i.yaw)*.1,.8+i.fat*.7,1,i.team.id),i.poo=Math.max(0,i.poo-.6),i.fat=Math.max(0,i.fat-.1),Bt("bobek",{x:t.x,z:t.z}),this.pop(fn(["UF.","O KILO LEHČÍ","MISTROVSKÝ DÍLO"]),i.a.headTop(gt()),"#d9a06a"),this.prog(i.team,"poop")},1500),this.censor(i),setTimeout(()=>this.censorOff(i),2200))},addPoop(i,t,e,n,s,a){const o=Yn("hovno",this.scene);o.position.set(i,this.W.height(i,t),t),o.scale.setScalar(e*1.25),o.rotation.y=Math.random()*6;const r={pos:o.position,m:o,id:a||Math.random().toString(36).slice(2,8),t:this.time,tid:s};this.poops.push(r),this.poops.length>24&&this.poops.shift().m.removeFromParent(),n&&this.send({k:"poop",x:i,z:t,s:e,id:r.id,tid:s})},pounce(i,t){i.vy=3.4,i.v=Math.max(i.v,6);const e=Math.atan2(t.pos.x-i.pos.x,t.pos.z-i.pos.z);i.yaw=e,i.vx=Math.sin(e)*7,i.vz=Math.cos(e)*7,Bt("svist"),setTimeout(()=>{ie(t.pos.x-i.pos.x,t.pos.z-i.pos.z)<1.35?this.catchHare(i,t):(this.trip_(i),this.pop("VEDLE!",i.a.headTop(gt()),"#ff6a4d"))},260)},catchHare(i,t){Bt("kvik",{x:t.pos.x,z:t.pos.z}),i.carry=t,t.carried=i,this.pop("MÁM HO!",i.a.headTop(gt()),"#7fe06b"),Bt("bod"),this.parts.burst(t.pos,12,[.8,.7,.55],{s:.04}),this.note(i.team,"Zanes ho do hospody"),this.send({k:"x",t:"hare",i:t.i})},dropHare(i,t){const e=i.carry;i.carry=null,e.carried=null,t?(this.earn(i.team,e.gold?1e3:150,e.gold?"Zlatej zajíc!":"Zajíc na smetaně"),this.prog(i.team,"zajic"),e.pos.copy(e.home)):e.fl=3},haresHunt:null,hareBite(i,t){this.pop("KOUS!",t.a.headTop(gt()),"#ff6a4d"),Bt("kousnuti"),this.fall(t,.8,Math.sin(i.yaw)*4,Math.cos(i.yaw)*4)},steal(i,t){t.thief=i,t.type==="grill"?(t.st="chase",t.ct=13,t.say(oe.grill[1],{force:1}),this.eat(i,.24),ze("mlask"),this.earn(i.team,30,"Loupež steaku")):(t.robbed=1,t.st="foot",t.ft=14,t.say(oe.pizza[2],{force:1}),this.eat(i,.3),ze("mlask"),this.earn(i.team,45,"Pizza zdarma")),i.a.do("eat",.7)},tongs(i,t){Bt("klik"),Bt("cink",{vol:.4}),this.fall(t,1.1,Math.sin(i.yaw)*5,Math.cos(i.yaw)*5),this.pop("ŠTÍP!",t.a.headTop(gt()),"#ff6a4d"),i.st="back"},beg(i,t){if(i.a.actn==="beg")return;i.a.do("beg",1.8),this.bubble(i,fn(["Prosím smutně.","Já od rána nejed.","Haf. Párek. Haf."]),{pitch:.7});const e="zeb"+i.team.id;ei(e,20)&&setTimeout(()=>{const n=this.npcs.find(a=>a.type==="vendor"&&a.o.shop===t),s=i.fwd(1);this.addFood("parek",s.x,s.z,1),Bt("svist"),n&&n.say(["Na, ty chudáku.","Ale jen jeden.","To máš z té hubené."],{force:1})},1300)},trick(i,t){if(i.a.actn==="beg"||i.a.tumble>0)return;const e=Math.random();e<.4?i.a.do("beg",1.6):e<.7?(i.a.tumD=.9,i.a.tumble=.9,i.a.tumN=1):i.a.do("howl",1.3);const n="tr"+t.i;setTimeout(()=>{if(ei(n,25)){const s=10+Math.floor(Math.random()*25);this.earn(i.team,s,"Pouliční umění"),t.a&&t.a.play&&t.a.play("clap"),ze("tlesk",{vol:.4,x:t.pos.x,z:t.pos.z}),t.say(t.type==="tour"?oe.tour[4]:["Jé, ten je šikovnej!","Podívej, on umí sednout!"],{force:1,lang:t.type==="tour"?"en":null})}else this.pop("UŽ TO VIDĚLI",i.a.headTop(gt()),"#c9c2b2")},1300)},sniffed(i,t){t.team===this.team0&&this.pop(fn(["ČMUCH","NOVEJ KÁMOŠ","ZNÁ TĚ"]),i.a?i.a.headTop(gt()):i.pos,"#a6e3ff")},prick(i,t){if(t.trip||!ei("pr"+i.i,6))return;const e=fn(rx);t.trip={id:e.id,t:e.d},Bt("jehla"),i.st="flee",i.ft=8,i.fx=t.pos.x,i.fz=t.pos.z,this.fall(t,1),ze("smichF",{x:i.pos.x,z:i.pos.z,vol:.6}),e.id==="zajici"&&(this.haresHunt=t),t.team===this.team0&&this.ui.trip(e.n)},latchedBy(i){return this.npcs.find(t=>t.latch===i)},legNear(i,t){const e=this.npcs.filter(s=>s!==i&&s.a&&(s.type==="joga"?!s.pack:["walker","cop","holub","grill","tour","runner"].includes(s.type))&&s.down<=0&&ie(s.pos.x-i.pos.x,s.pos.z-i.pos.z)<t),n=this.ents.find(s=>s.kind==="owner"&&ie(s.pos.x-i.pos.x,s.pos.z-i.pos.z)<t*.6);return n&&Math.random()<.5?n:e.find(s=>s.type==="joga")||fn(e)||null},want(i,t,e){if(this.wanted)return;const n=this.npcs.find(s=>s.type==="cop");if(n){if(ie(n.pos.x-i.pos.x,n.pos.z-i.pos.z)>45){const s=this.hideSpot(n,i);s&&(n.pos.x=s.x,n.pos.z=s.z,n.st="hide")}this.wanted={e:i,p:e},this.note(i.team,"Ten keř se pohnul")}},hideSpot(i,t){const e=t||this.me;for(let n=0;n<24;n++){const s=Math.random()*6.28,a=13+Math.random()*10,o=e.pos.x+Math.sin(s)*a,r=e.pos.z+Math.cos(s)*a;if(this.W.dist(o,r)>1.5&&!this.W.near(o,r,1,[]).length)return{x:o,z:r}}return null},fine(i,t){const e=t.team;if(e.money>=40){const n=Math.min(e.money,100);this.earn(e,-n,"Pokuta"),i.say(oe.cop[2],{force:1}),Bt("spatne")}else i.say(["Tak domluva. Ale přísná."],{force:1});this.wanted=null,i.a&&i.a.play("angry")},crash(i){Bt("bowling",{x:i.pos.x,z:i.pos.z}),ze("strep",{x:i.pos.x,z:i.pos.z,vol:.4}),this.parts.burst(i.pos,14,[.9,.5,.2],{v:3,up:4,s:.06});const t=i.pos;this.addFood("steak",t.x+1,t.z+.5)},scooterHit(i,t){this.fall(t,1.5,Math.sin(i.yaw)*6,Math.cos(i.yaw)*6)},pigeonsUp(i){this.note(i.team,"Holubi si tě pamatujou");const t=this.npcs.find(e=>e.type==="holub");t&&t.say(oe.holub[1],{force:1})},bomb(i,t,e){this.parts.add(i,t,e,0,-2,0,{c:[.95,.95,.92],s:.035,g:9,d:2.2,land:n=>{if(!n.hit){n.hit=1,this.decals.add(n.p.x,n.p.z,.14,[.93,.93,.9],.85,40),Bt("plesk",{x:n.p.x,z:n.p.z,vol:.5});for(const s of this.ents)s.mine&&ie(s.pos.x-n.p.x,s.pos.z-n.p.z)<.7&&(this.pop("PLESK",s.a.headTop(gt()),"#ffffff"),s.slow=.5,this.shake(.15,s))}}})},gunPose(i){const t=i.team,e=t.gun;i.gk!==e&&(i.gm&&i.gm.removeFromParent(),i.gk=e,i.gm=new ye(Pl(e),De({ns:"20."})),i.gm.layers.enable(2),i.gm.frustumCulled=!1,this.scene.add(i.gm));const n=i.a,s=n.pos,a=Math.sin(i.yaw),o=Math.cos(i.yaw);i.gm.visible=n.mode==="stand",i.rc=Math.max(0,(i.rc||0)-.02),i.gm.position.set(s.x+o*.2+a*(.18-i.rc),s.y+1.02+(i.air||0),s.z-a*.2+o*(.18-i.rc)),i.gm.rotation.set(-(i.aim||0),i.yaw,0,"YXZ"),n.beer=!0,n.clink=-.1},shoot(i,t){const e=i.team,n=Eo.find(_=>_.id===e.gun);if(!n||i.down>0||i.a.mode!=="stand")return;const s=e.ammo[n.id]||0;if(s<=0){ei("emp",.7)&&(Bt("klik"),this.note(e,n.id==="hovno"?"Nejdřív musí pes":"Došla munice. Zajdi do krámu."));return}if(!ei("gun"+e.id,n.cd))return;e.ammo[n.id]=s-(n.id==="wapka"?.5:1);let a=this.cam.yaw,o=null,r=30;for(const _ of[...this.npcs,...this.ents]){if(_===i||_===e.dog||!_.a)continue;const b=_.pos.x-i.pos.x,w=_.pos.z-i.pos.z,E=ie(b,w);if(E<1||E>(n.id==="wapka"?9:30))continue;const M=Math.abs(Pn(Math.atan2(b,w)-a));M<.38&&E+M*25<r&&(r=E+M*25,o=_)}o&&(a=Math.atan2(o.pos.x-i.pos.x,o.pos.z-i.pos.z)),i.yaw=a,i.rc=n.id==="burt"?.22:.06;const l=Math.sin(a),c=Math.cos(a),h=o?ie(o.pos.x-i.pos.x,o.pos.z-i.pos.z):12,u=i.pos.y+1.05,d=o?o.pos.y+(o.quad||o.kind==="dog"?.4:.95):i.pos.y+1,p=h/n.sp,x=n.id==="wapka"?7:9,v=(d-u)/p+x*p/2,m=n.id==="knedlik"?.05:n.id==="wapka"?.06:.01,f={id:n.id,x:i.pos.x+c*.2+l*.8,y:u+.03,z:i.pos.z-l*.2+c*.8,vx:(l+(Math.random()-.5)*m)*n.sp,vy:v+(Math.random()-.5)*m*20,vz:(c+(Math.random()-.5)*m)*n.sp,g:x,by:i};this.shot(f),this.send({k:"shot",o:{...f,by:0}})},shot(i){Bt(i.id==="burt"?"prask":i.id==="knedlik"?"skyt":i.id==="hovno"?"bobek":"svist",{x:i.x,z:i.z,vol:i.id==="wapka"?.15:.6}),i.id==="burt"&&(Bt("start",{x:i.x,z:i.z,vol:.6}),this.shake(.2,i.by||null));const t=i.id==="wapka"?null:i.id==="knedlik"?new ye(_x(),De.k||=De({ns:"20."})):Yn(i.id==="burt"?"parek":"hovno",this.scene);t&&(t.scale.setScalar(i.id==="burt"?3:1.5),t.frustumCulled=!1,i.id==="knedlik"&&this.scene.add(t)),this.shots.push({...i,m:t,t:0})},shotStep(i){for(let t=this.shots.length-1;t>=0;t--){const e=this.shots[t];e.t+=i,e.vy-=e.g*i,e.x+=e.vx*i,e.y+=e.vy*i,e.z+=e.vz*i;let n=e.t>3;const s=this.W.height(e.x,e.z);if(e.m?(e.m.position.set(e.x,e.y,e.z),e.m.rotation.set(e.t*9,Math.atan2(e.vx,e.vz)+1.57,0)):this.parts.add(e.x,e.y,e.z,e.vx*.3,e.vy*.3,e.vz*.3,{c:[.98,.78,.3],s:.035,g:6,d:.3}),e.by!==0)for(const a of[...this.npcs,...this.ents]){if(a===e.by||!a.a)continue;const o=a.quad||a.kind==="dog"?.5:.42;if(ie(a.pos.x-e.x,a.pos.z-e.z)<o+(a.fat||0)*.2&&e.y>a.pos.y-.1&&e.y<a.pos.y+(a.quad||a.kind==="dog"?1.1:1.8)){this.hitBy(a,e),n=!0;break}}if(e.y<s&&(n=!0),n){if(e.id==="burt"){this.parts.burst(e,12,[.75,.3,.15],{v:3,up:4,s:.05}),this.addFood("parek",e.x,e.z,e.by?1:0);for(const a of this.npcs)a.type==="dog"&&!a.master&&ie(a.pos.x-e.x,a.pos.z-e.z)<60&&(a.pack=null,a.call=0);Bt("plesk",{x:e.x,z:e.z})}e.id==="hovno"&&(this.decals.add(e.x,e.z,.45,[.22,.13,.06],.85,50),this.parts.burst(e,14,[.3,.18,.08],{v:2.6,up:3,s:.05}),Bt("plesk",{x:e.x,z:e.z})),e.m&&e.m.removeFromParent(),this.shots.splice(t,1)}}if(this.rev)for(let t=this.rev.length-1;t>=0;t--){const e=this.rev[t];e.t+=i;const n=Math.min(1,e.t*2.2);e.m.position.set(e.x,e.y+.2+1.25*(1-(1-n)**3)+Math.sin(e.t*4)*.03,e.z),e.m.rotation.y=e.t*3.4,e.m.scale.setScalar(1.7*Math.min(1,e.t*4)*Math.min(1,(2.6-e.t)*4)),e.t>2.6&&(e.m.removeFromParent(),this.rev.splice(t,1))}},hitBy(i,t){const e=t.by&&t.by.team?t.by:null,n=1/ie(t.vx,t.vz);if(i.team){i.mine&&(t.id==="knedlik"?(i.fat=Math.min(1.7,(i.fat||0)+.07),this.pop("GLO",i.a.headTop(gt()),"#fff3d0")):t.id==="wapka"?(i.vx+=t.vx*.12,i.vz+=t.vz*.12,i.drunk=Math.min(1,i.drunk+.01)):this.fall(i,1.4,t.vx*n*6,t.vz*n*6));return}t.id==="knedlik"?(i.feed(.075),Bt("mlask"),ze("mlask",{x:i.pos.x,z:i.pos.z,vol:.4}),this.parts.burst(t,2,[.95,.92,.82],{s:.025}),e&&ei("kn",.8)&&this.earn(e.team,5,null,1)):t.id==="wapka"?(i.vx=t.vx*.25,i.vz=t.vz*.25,i.pos.x+=t.vx*.012,i.pos.z+=t.vz*.012,i.drunk=Math.min(1,(i.drunk||0)+.03),i.type==="fet"&&(i.st="flee",i.ft=5,i.fx=i.pos.x-t.vx,i.fz=i.pos.z-t.vz,ei("wf"+i.i,3)&&i.say(oe.fetRun,{force:1}))):(i.type==="hare"?(i.fall(5),i.fl=0):this.knock(i,t.vx*n*5,t.vz*n*5,e),t.id==="hovno"&&(i.say(["To je HOVNO!","Kdo to… ono to smrdí!"],{force:1}),e&&(this.earn(e.team,35,"Přímej zásah"),this.want(e.team.owner,1)))),this.send({k:"x",t:"hit",i:i.i,w:t.id,vx:t.vx,vz:t.vz})},rocket(i){const t=i.team;if(t.guns.raketa){if(!(t.ammo.raketa>0)){this.note(t,"Raketa je prázdná");return}i.rocket>0||i.down>0||(t.ammo.raketa--,i.rocket=2.6,i.run=0,i.rk||(i.rk=new ye(Pl("raketa"),De({ns:"20."})),i.rk.frustumCulled=!1,i.rk.layers.enable(2),this.scene.add(i.rk)),Bt("start"),Bt("jehla",{vol:.3}),this.pop("3, 2, HAF!",i.a.headTop(gt()),"#ffb347"),this.shake(.5,i))}},buy(i,t){const e=this.team0,n=e.owner,s=e.dog,a=o=>e.money<o?(this.ui.toast("Na to nemáš"),Bt("spatne",{vol:.5}),!1):(this.earn(e,-o),!0);if(i==="food"){const o=ju.find(r=>r.id===t);if(!a(o.p))return;t==="pivo"?(e.beer=1,ze("nalit",{vol:.6}),this.prog(e,"beer")):t==="kafe"?(n.drunk=s.drunk=0,ze("lok")):e.inv[t]=(e.inv[t]||0)+1}if(i==="leash"){const o=bs[t];if(e.own||={klasika:1},!e.own[t]){if(!a(o.price))return;e.own[t]=1}e.lt=t;const r=e.on;e.leash.set(t),e.leash.on=r,e.leash.init=!1,Bt(t==="bluetooth"?"bt":t==="kotva"?"retez":"klik")}if(i==="up"){const o=Zu.find(l=>l.id===t),r=e.ups[t]||0;if(r>=o.p.length||!a(o.p[r]))return;e.ups[t]=r+1,Bt("bod")}if(i==="gun"){const o=Eo.find(r=>r.id===t);if(e.guns[t])o.ap&&a(o.ap)&&(e.ammo[t]=(e.ammo[t]||0)+o.a,Bt("klik"));else{if(!a(o.p))return;e.guns[t]=1,e.ammo[t]=(e.ammo[t]||0)+o.a,o.w==="o"&&(e.gun=t),Bt("ukol")}}if(i==="eq"&&(e.gun=e.gun===t?null:t,e.gun||(e.owner.a.clink=0),Bt("klik")),i==="sell"){const o=e.bag.reduce((r,l)=>r+l[1],0);o&&(this.earn(e,o,e.bag.length+"× nález"),e.bag=[],Bt("ukol"))}if(i==="pub"){if((e.tags||[]).length<3){this.ui.toast("Chybí známky od alfáků"),Bt("spatne");return}if(!a(_a))return;e.pub=1,this.prog(e,"win"),this.win()}this.save(),this.sendTeam(e)},win(){const i=this.team0;this.ui.win(i),Bt("ukol"),ze("tlesk",{vol:.8}),ze("smichM");for(let t=0;t<60;t++)setTimeout(()=>this.parts.burst(gt(i.owner.pos.x+(Math.random()-.5)*6,i.owner.pos.y+2.5,i.owner.pos.z+(Math.random()-.5)*6),5,[Math.random(),Math.random(),Math.random()],{v:2,up:3,s:.05,glow:.5,g:3,d:2}),t*70)},league(i,t){const e=this.team0,n=Ju[i],s=this.npcs.find(c=>c.type==="bookie");if(this.tug||this.duel||e.money<t){this.ui.toast("Sázka nesedí");return}this.earn(e,-t);const a=e.dog,o=new Cl(this,"dog",{breed:n[0]},s.pos.x+4,s.pos.z-2,{});o.make(),this.tugC={x:s.pos.x-3,z:s.pos.z+2.5,sx:1,sz:0},e.on||this.setLeash(e,!0),this.setSpot(e,this.tugC.x-2.6,this.tugC.z),s.say(oe.book,{force:1});const r=Yn("parek",this.scene);r.scale.setScalar(4.2),r.position.set(this.tugC.x,this.W.height(this.tugC.x,this.tugC.z)+.22,this.tugC.z);const l={update:()=>{this.tug&&this.tug.foe===o&&(r.position.x=(a.pos.x+o.pos.x)/2,r.position.z=(a.pos.z+o.pos.z)/2,o.pos.y=this.W.height(o.pos.x,o.pos.z),o.render(.016,!0))}};this.extra=l,this.startTug(a,{foe:o,hard:1+i*.55,done:c=>{if(r.removeFromParent(),this.extra=null,c){const h=t*2+n[2];this.earn(e,h,"Výhra v lize"),e.lg=Math.max(e.lg||0,i+1),Bt("ukol"),ze("tlesk",{vol:.7}),this.prog(e,"liga"),this.pop("VÍTĚZ!",a.a.headTop(gt()),"#ffd23e"),o.fall(1.2,3,0)}else Bt("spatne"),this.pop("PROHRA",a.a.headTop(gt()),"#ff6a4d"),this.trip_(a);setTimeout(()=>o.kill(),1400),this.save()}})},setSpot(i,t,e){i.dog.pos.set(t,this.W.height(t,e),e),i.owner.pos.set(t-1.6,this.W.height(t-1.6,e),e+.4);for(const n of[i.dog,i.owner])n.vx=n.vz=n.v=0,n.run=0;i.leash.init=!1,i.leash.wraps.length=0},addBosses(){for(const i of ox){const t=new Cl(this,"boss",i,i.at[0],i.at[1],{quad:1,yaw:2});t.fat=i.fat||0,t.b=i,t.r=.4,this.npcs.push(t)}},bossStep(i,t){const e=i.b;if(i.fat=e.fat||i.fat,i.beat){const s=this.team0;i.pack=s.dog,i.v=It(i.v,0,6,t),i.yaw=He(i.yaw,Math.atan2(this.me.pos.x-i.pos.x,this.me.pos.z-i.pos.z),2,t),i.cool<0&&ie(this.me.pos.x-i.pos.x,this.me.pos.z-i.pos.z)<12&&(i.cool=14,i.say(["Šampión. Klobouk dolů.","Čůrej, kde chceš."]));return}if(this.duel&&this.duel.n===i)return;if(i.mad>0){i.mad-=t;const s=i.tg;i.go(s.pos.x,s.pos.z,6.4,t,.9)&&(i.mad=0,this.fall(s,1.5,Math.sin(i.yaw)*7,Math.cos(i.yaw)*7),this.pop("MŮJ REVÍR!",i.a?i.a.headTop(gt()):i.pos,"#ff6a4d"));return}if(ie(i.pos.x-i.home.x,i.pos.z-i.home.z)>1.4){i.go(i.home.x,i.home.z,2.4,t);return}i.v=It(i.v,0,8,t);const n=this.me;ie(n.pos.x-i.pos.x,n.pos.z-i.pos.z)<11&&(i.yaw=He(i.yaw,Math.atan2(n.pos.x-i.pos.x,n.pos.z-i.pos.z),3,t),i.cool<0&&(i.cool=13,i.say(e.line))),i.a&&!i.a.actn&&Math.random()<t*.15&&i.a.do(fn(["sit","shake","howl"]),2)},challenge(i){const t=this.team0,e=i.b,n=t.dog;if(this.duel)return;!t.on&&e.fight!=="race"&&this.setLeash(t,!0,1);const s=this.duel={n:i,kind:e.fight,t:0,a:0,b:0,cd:3};if(i.mad=0,e.fight==="race"){const a=this.W.poi("start");this.setLeash(t,!1,1),this.setSpot(t,a.x-2,a.z),i.pos.set(a.x-2,0,a.z+1.7),i.yaw=n.yaw=-1.57;const o=this.W.poi("hospoda");s.path=this.W.route(this.W.nearest(a.x,a.z),this.W.nearest(o.x,o.z)),s.i=0,s.goal=o,this.snap=1,t.owner.b.skip=1}else this.setSpot(t,i.home.x+3.2,i.home.z),i.pos.set(i.home.x,0,i.home.z),s.c={x:i.home.x,z:i.home.z},e.fight==="sumo"&&(this.setLeash(t,!1,1),s.ring=this.decals.add(s.c.x,s.c.z,5.2,[1,.8,.2],.9,300,{ring:1}));this.ui.duel(s,e),Bt("ukol"),this.me===t.owner&&this.role==="owner"&&this.ui.toast("Povzbuzuj cinkáním")},duelTap(){const i=this.duel;if(!i||i.cd>0)return;const t=this.time,e=t-(i.lt||0);if(i.lt=t,e<.1)return;i.a+=.03;const n=this.team0.dog;n.a.do("eat",.4),ze("mlask",{vol:.5,rate:.9+Math.random()*.3}),this.parts.burst(n.a.mouth(gt()),3,[.55,.2,.12],{s:.025}),n.fat=Math.min(1.6,n.fat+.012)},duelStep(i){const t=this.duel;if(!t)return;const e=this.team0,n=e.dog,s=t.n;if(t.cd>0){const o=Math.ceil(t.cd);t.cd-=i,(Math.ceil(t.cd)!==o||o===3&&!t.s)&&(t.s=1,this.ui.count(Math.ceil(t.cd)||"HAF!"),Bt("bongo",{p:t.cd>0?1:2})),n.v=n.vx=n.vz=0,n.run=0,s.v=0;return}t.t+=i;const a=o=>{this.duel=null,this.ui.duel(null),t.ring&&(t.ring.t=.01),e.owner.b.skip=0,o?(s.beat=1,e.tags=[...new Set([...e.tags||[],s.b.id])],this.earn(e,500,"Alfa poražen"),this.ui.tag(s.b,e.tags.length),Bt("ukol"),ze("tlesk",{vol:.8}),s.say(["No dobře. Ber.","Tohle nikomu neříkej."],{force:1})):(Bt("spatne"),this.ui.toast(s.b.name+" vyhrál. Zkus to znova."),s.say(["Haha! Domů!","Trénuj, štěně."],{force:1})),t.kind==="race"&&o&&s.pos.copy(s.home),this.save(),this.sendTeam(e)};if(t.kind==="eat"&&(t.b+=i*(.128+Math.sin(t.t*1.7)*.03),!(e.dog.ctl!=="me"&&this.role==="owner")&&e.dog.ctl==="bot"&&(t.a+=i*.12),s.a&&(s.a.do("eat",.5),s.a.actT=.25),s.yaw=Math.atan2(n.pos.x-s.pos.x,n.pos.z-s.pos.z),this.ui.duelBar(t.a,t.b),ei("zr",.5)&&ze("mlask",{x:s.pos.x,z:s.pos.z,vol:.5,rate:.7}),(t.a>=1||t.b>=1)&&a(t.a>=t.b)),t.kind==="sumo"){const o=t.c,r=5.2,l=n.pos.x-s.pos.x,c=n.pos.z-s.pos.z,h=ie(l,c);s.chg=(s.chg??1.6)-i,s.down>0||(s.chg>0?(s.yaw=He(s.yaw,Math.atan2(l,c),5,i),s.v=It(s.v,0,5,i),s.a&&(s.a.spin=s.chg<.8?1:0)):(s.a&&(s.a.spin=0),s.chg>-.9?s.v=It(s.v,7.4,9,i):s.chg=1.3+Math.random()*.9));const u=ie(s.pos.x-o.x,s.pos.z-o.z);if(h<.95&&ei("bum",.35)){const p=ie(n.vx,n.vz),x=s.v,v=l/h,m=c/h;Bt("bum"),Bt("boing",{vol:.6}),this.shake(.3,n),this.parts.dust((n.pos.x+s.pos.x)/2,(n.pos.z+s.pos.z)/2,10,[.8,.75,.6],1.6);const f=Dt(x*.9/(1+n.fat*.6),1,9);n.vx=v*f,n.vz=m*f,n.v=0,n.run=0,x>4&&(n.down=.5,n.a.tumD=n.a.tumble=.5,n.a.tumN=1),t.px=-v*p*(.62+n.fat*.3),t.pz=-m*p*(.62+n.fat*.3),s.v*=.2,s.chg=Math.max(s.chg,.8)}t.px=(t.px||0)*Math.exp(-2.6*i),t.pz=(t.pz||0)*Math.exp(-2.6*i),s.pos.x+=t.px*i,s.pos.z+=t.pz*i,u>r-1.2&&s.chg<0&&(s.v*=.8);const d=ie(n.pos.x-o.x,n.pos.z-o.z);this.ui.duelBar(Dt(u/r),Dt(d/r)),u>r?(s.fall(2,t.px,t.pz),a(!0)):(d>r+.1||t.t>75)&&(this.fall(n,1.6),a(!1))}if(t.kind==="race"){const o=this.W.nodes,r=o[t.path[Math.min(t.i,t.path.length-1)]],l=6.7+Math.sin(t.t*.6)*.8+Dt((t.lead||0)*.02,-.7,.9);s.down<=0&&(s.go(r.x+.5,r.z+.5,l,i,2.2)&&t.i++,Math.random()<i*.035&&(s.fall(1.4),this.bubbleQ(s,"Sakra!")));const c=t.goal,h=610,u=d=>ie(d.pos.x-c.x,d.pos.z-c.z);t.lead=u(s)-u(n),this.goal=o[t.path[Math.min(this.W.nearest(n.pos.x,n.pos.z)===t.path[0]?2:this.raceNext(t,n),t.path.length-1)]],this.ui.duelBar(Dt(1-u(n)/h),Dt(1-u(s)/h)),u(n)<11?a(!0):u(s)<11&&a(!1)}s.a&&(s.pos.y=this.W.height(s.pos.x,s.pos.z))},raceNext(i,t){let e=i.k||0,n=1e9;const s=this.W.nodes;for(let a=Math.max(0,e-3);a<Math.min(i.path.length,e+14);a++){const o=s[i.path[a]],r=ie(o.x-t.pos.x,o.z-t.pos.z);r<n&&(n=r,i.k=a)}return(i.k||0)+3},save(){this.team0&&(clearTimeout(this.sv),this.sv=setTimeout(()=>{try{this.solo_&&localStorage.setItem("navoditku1",JSON.stringify(this.soloState()))}catch{}},400))},load(){try{return JSON.parse(localStorage.getItem("navoditku1")||"null")}catch{return null}}},ad={},_x=()=>ad.kned||=Ae(i=>i.ico([0,0,0],[.075,.055,.055],X(16183e3),[[0,1]],{d:1,wob:.08}),3),Pl=i=>ad[i]||=Ae(t=>{const e=[[0,1]],n=[1,0,0],s=(o,r,l,c)=>({p:[0,0,o],r:[r,r]}),a=(o,r,l,c={})=>t.loft(o.map(([h,u])=>s(h,u)),{n:8,x:n,z:[0,1,0],col:r,m:l,cap0:!0,cap1:!0,wob:.01,...c});if(i==="burt")a([[-.35,.085],[.45,.085]],X(13185068),[.5,0,0]),a([[.44,.085],[.52,.13],[.55,.13]],X(15909404),[.6,0,0],{c1:[.02,.02,.02]}),a([[-.42,.11],[-.35,.1]],X(15909404)),t.box([0,-.13,-.05],[.045,.15,.06],X(2763310)),t.box([0,.11,.1],[.03,.05,.12],X(2763310));else if(i==="knedlik"){for(let o=0;o<6;o++){const r=o*1.047;t.tube([[Math.sin(r)*.045,Math.cos(r)*.045,.05],[Math.sin(r)*.045,Math.cos(r)*.045,.58]],.022,X(10133670),e,{n:5,m:[1.2,0,0]})}a([[-.22,.09],[.1,.1]],X(3883080),[.6,0,0]),a([[.5,.078],[.54,.078]],X(5988456),[1,0,0]),t.ico([0,.17,-.06],[.12,.11,.12],X(15327952),e,{d:1}),t.box([0,-.14,-.12],[.045,.15,.06],X(8014376))}else if(i==="hovno")a([[-.25,.1],[.3,.075]],X(8014376)),a([[.29,.075],[.4,.14],[.42,.14]],X(5911576),void 0,{c1:[.03,.02,.01]}),t.box([0,-.13,-.08],[.045,.15,.06],X(2763310)),t.box([0,.13,-.1],[.13,.1,.16],X(3119690));else if(i==="wapka")a([[-.1,.03],[.65,.018]],X(2763310),[.8,0,0]),a([[.64,.018],[.7,.034]],X(15909404)),t.box([0,-.02,-.1],[.07,.13,.2],X(15909404),e,{m:[.6,0,0]}),t.box([0,-.15,-.14],[.045,.14,.06],X(2763310));else{for(const o of[1,-1])t.loft([[-.3,.055],[.18,.06],[.34,.008]].map(([r,l])=>({p:[o*.075,0,r],r:[l,l]})),{n:7,x:n,z:[0,1,0],col:r=>X(r?13185068:16052972),cap0:!0,c0:X(2763310),m:[.6,0,0]}),t.tri([o*.12,0,-.3],[o*.22,0,-.34],[o*.13,0,-.1],X(13185068));t.box([0,-.05,0],[.2,.03,.16],X(5914412))}},11,.05),Vn=Math.hypot,ua=i=>i[Math.floor(Math.random()*i.length)],fi=i=>Math.round(i*100)/100,kl={steer(i,t,e,n,s,a=!1,o=.5){const r=t-i.pos.x,l=e-i.pos.z,c=Vn(r,l);if(c<o)return i.in.m=0,i.in.run=!1,!0;let h=r/c,u=l/c;const d=this.W.near(i.pos.x+h*1.1,i.pos.z+u*1.1,.55,this._st||=[]);for(const p of d){const x=p.x-i.pos.x,v=p.z-i.pos.z,m=Math.sign(h*v-u*x)||1;h+=u*m*.9,u-=h*m*.9;const f=Vn(h,u)||1;h/=f,u/=f}if(this.W.dist(i.pos.x+h*1.2,i.pos.z+u*1.2)<.5){const p=this.W.nodes[this.W.nearest(i.pos.x,i.pos.z)],x=Vn(p.x-i.pos.x,p.z-i.pos.z)||1;h=(p.x-i.pos.x)/x,u=(p.z-i.pos.z)/x}return i.in.x=h,i.in.z=u,i.in.m=n,i.in.run=a,!1},think(i,t){i.kind==="owner"?this.botOwner(i,t):this.botDog(i,t)},botOwner(i,t){const e=i.b,n=i.team,s=n.dog,a=i.dist(s);if(i.in.run=!1,i.a.mode==="drag"||i.down>0){i.in.m=0;return}if(this.tug&&this.tug.e===s){a>3.4?this.steer(i,s.pos.x,s.pos.z,.7,t):i.in.m=0,i.brace=.2,i.yaw=He(i.yaw,Math.atan2(s.pos.x-i.pos.x,s.pos.z-i.pos.z),6,t);return}if(this.duel){const c=this.duel.n;if(this.duel.kind==="race"){this.steer(i,s.pos.x,s.pos.z,1,t,!0,4);return}i.in.m=0,i.yaw=He(i.yaw,Math.atan2(c.pos.x-i.pos.x,c.pos.z-i.pos.z),5,t),pi("pov",3.4)&&(this.cink(n),this.bubble(i,ua(["Dělej! Dělej!","Za pivo!","To dáš!","Kousni ho! Ne doopravdy!"]),{pitch:i.def.sex==="f"?1.4:.9}));return}e.talk=(e.talk??6)-t,e.talk<0&&(e.talk=14+Math.random()*14,this.bubble(i,ua(oe.owner),{pitch:i.def.sex==="f"?1.35:.85})),i.shake===void 0&&this.latchedBy(i)&&(i.shake=0),this.latchedBy(i)&&pi("shk",.9)&&i.shake++;const o=this.poops.find(c=>c.tid===n.id&&i.dist(c)<14);if(o&&this.time-o.t>3){this.steer(i,o.pos.x,o.pos.z,.75,t,!1,1)&&(this.bagPoop(o,n),this.bubble(i,"Fuj. Ještě teplý.",{pitch:1.3}));return}if(!n.on){if(e.fr=(e.fr||0)+t,a<3&&e.fr>9&&!s.run){i.in.m=0,this.setLeash(n,!0),e.fr=0;return}e.fr>9&&pi("bc"+n.id,6.5)&&(this.cink(n),this.bubble(i,ua(["Ke mně!","Kde seš?! Mám pivo!","Ty jeden toulavej!"]),{pitch:i.def.sex==="f"?1.4:.9})),a>13?this.steer(i,s.pos.x,s.pos.z,.8,t,a>30,9):i.in.m=0,i.b.bk=0;return}if(e.fr=0,e.bk>0&&(e.bkT=(e.bkT||0)-t,e.bkT<0&&(e.bk=0),e.bk>=3)){e.bk=0,this.bubble(i,"No tak běž, ty jeden!",{force:1,pitch:i.def.sex==="f"?1.4:.9}),this.setLeash(n,!1);return}if(pi("nk"+n.id,9)&&a<5){const c=["parek","rizek"].find(h=>n.inv[h]>0);if(c&&s.fat<.9)this.feedDog(n,c);else{const h=this.shopAt(i);h&&n.money>=60&&(this.earn(n,-30),n.inv.parek=(n.inv.parek||0)+1,this.bubble(i,"Jeden párek pro toho na zemi.",{pitch:1.3})),h==="hospoda"&&n.beer<.5&&(n.beer=1,ps("nalit",{vol:.5}))}}if(pi("si"+n.id,24)&&n.beer>.2&&i.v<2&&this.sip(i),n.tens>.15&&n.r){const c=n.r.ax,h=n.r.az;i.in.x=c,i.in.z=h,i.in.m=Dt(.35+n.tens*.5),e.wait=.8,s.ctl==="me"&&s.run===2&&Math.random()<t*.1&&(i.brace=.6);return}if(e.wait=(e.wait||0)-t,e.wait>0){i.in.m=0;return}if(a>3.2){this.steer(i,s.pos.x,s.pos.z,.55,t,!1,2.4);return}if(e.idle=(e.idle||0)+t,e.idle<5){i.in.m=0;return}const r=this.goal||this.W.poi("hospoda");(!e.path||e.g!==r)&&(e.g=r,e.path=this.W.route(this.W.nearest(i.pos.x,i.pos.z),this.W.nearest(r.x,r.z)),e.i=0);const l=this.W.nodes[e.path[Math.min(e.i,e.path.length-1)]];if(i.dist(r)<9){i.in.m=0;return}this.steer(i,l.x,l.z,.42,t,!1,1.6)&&e.i++,e.idle>14&&(e.idle=0)},botDog(i,t){const e=i.b,n=i.team,s=n.owner,a=i.dist(s),o=this.W;if(i.in.run=!1,i.down>0||this.tug&&this.tug.e===i){i.in.m=0;return}if(i.carry){const m=o.poi("hospoda");i.dist(m)<12&&this.dropHare(i,!0)}if(this.duel){const m=this.duel;if(m.cd>0||m.kind==="eat"){i.in.m=0,m.kind==="eat"&&(i.yaw=He(i.yaw,Math.atan2(m.n.pos.x-i.pos.x,m.n.pos.z-i.pos.z),6,t));return}if(m.kind==="race"){const b=o.nodes[m.path[Math.min(this.raceNext(m,i),m.path.length-1)]];this.steer(i,b.x,b.z,1,t,i.tired<.85,.2),i.run===2&&pi("rt",.42)&&Math.random()<.55&&(i.combo=Math.min(4,i.combo+1));return}e.sm=(e.sm||1)-t;const f=m.n,_=m.c;f.chg<.55||e.sm>.8?this.steer(i,i.pos.x+(f.pos.z-i.pos.z),i.pos.z-(f.pos.x-i.pos.x),.8,t):this.steer(i,f.pos.x,f.pos.z,1,t,!0,.1),e.sm<0&&(e.sm=1.8),Vn(i.pos.x-_.x,i.pos.z-_.z)>3.9&&this.steer(i,_.x,_.z,1,t);return}const r=this.foodNear(i.pos,n.on?6:12);if(r&&!e.zoom){this.steer(i,r.pos.x,r.pos.z,1,t,!1,.75)&&this.eatFood(r,i);return}if(i.call>0&&!n.on){this.steer(i,s.pos.x,s.pos.z,1,t,a>7,1.7),e.free=0;return}if(e.t=(e.t??8)-t,e.dg=(e.dg??5)-t,i.peeing){i.in.m=0,i.peeT>1.7&&this.peeEnd(i);return}if(e.pt){(this.steer(i,e.pt.x,e.pt.z,.7,t,!1,e.pt.r+.62)||(e.ptT-=t)<0)&&(e.pt=null,i.pee>.15&&this.peeStart(i));return}if(i.a.actn==="poop"){i.in.m=0;return}if(e.zoom>0){e.zoom-=t;const m=e.hare&&!e.hare.carried?e.hare:null;m&&(e.za=Math.atan2(m.pos.x-i.pos.x,m.pos.z-i.pos.z),i.dist(m)<2&&!n.on&&(this.pounce(i,m),e.zoom=0)),i.in.x=Math.sin(e.za),i.in.z=Math.cos(e.za),i.in.m=1,i.in.run=!0,o.dist(i.pos.x+i.in.x*5,i.pos.z+i.in.z*5)<1&&(e.za+=t*5);return}const l=this.nose(i);if(l&&e.dg<0&&l.d<(n.on?9:14)){if(e.sp!==l.s&&(e.sp=l.s,e.dgT=0,this.bubbleQ(i,"ČMUCH!")),e.dgT+=t,e.dgT>14){e.dg=12;return}l.d<1.2?(i.in.m=0,a<8?this.dig(i,t):pi("vol",1.6)&&this.bark(i)):this.steer(i,l.s.x,l.s.z,.62,t,!1,.8);return}if(e.t<0){e.t=13+Math.random()*14;const m=Math.random(),f=this.npcs.find(b=>b.type==="hare"&&!b.carried&&i.dist(b)<22),_=o.near(i.pos.x,i.pos.z,7,[]).filter(b=>b.r>.1&&b.h>.8)[0];f&&m<.6?(e.hare=f,e.zoom=3.2,this.bubbleQ(i,"ZAJÍC!"),e.t+=14):i.poo>.55&&m<.8?this.poop(i):_&&i.pee>.3?(e.pt=_,e.ptT=5):m<.5&&this.time>40?(e.hare=null,e.zoom=2.2+Math.random(),e.za=s.yaw+(Math.random()-.5)*1.6,e.t+=16):m<.75?this.bark(i):(i.a.do(ua(["shake","sniff","sit","howl"]),1.8),i.a.human&&Math.random()<.5&&this.bubble(i,ua(oe.dogH),{pitch:.65}))}if(!n.on){if(e.wt=(e.wt||0)-t,e.wt<0){e.wt=2.4+Math.random()*3;const m=Math.min(34,8+(this.time-(n.freeT||0))*.9);e.wx=s.pos.x+(Math.random()-.5)*2*m,e.wz=s.pos.z+(Math.random()-.5)*2*m,e.wr=Math.random()<.4}this.steer(i,e.wx,e.wz,.9,t,e.wr&&i.tired<.7,1);return}const c=Math.sin(s.yaw),h=Math.cos(s.yaw),u=Math.sin(this.time*.43+i.ph)*1.5,d=Math.min(3.2,bs[n.lt].len*.62),p=s.pos.x+c*d*.85+h*u,x=s.pos.z+h*d*.85-c*u,v=Vn(p-i.pos.x,x-i.pos.z);s.sp>.3||v>2.4?this.steer(i,p,x,Dt(.12+(s.sp||0)/3.5+(v-.6)*.3,.15,1),t,s.in.run&&v>2.5,.45):i.in.m=0},send(i){this.net&&this.net.peers.size&&this.net.send(i)},sendTeam(i){if(!this.net||i&&i!==this.team0)return;const t=this.team0;this.send({k:"t",id:t.id,d:{money:t.money,lt:t.lt,on:t.on,beer:fi(t.beer),inv:t.inv,ups:t.ups,guns:t.guns,ammo:t.ammo,gun:t.gun,bag:t.bag,m:t.m,mc:t.mc,tags:t.tags,own:t.own}})},netStep(i){const t=this.net;if(!(!t||!t.peers.size)){if(pi("ns",[...t.peers.values()].every(e=>t.live(e))?.08:.15)){const e=[];for(const n of this.ents)n.mine&&e.push([n.kind==="dog"?1:0,fi(n.pos.x),fi(n.pos.z),fi(n.yaw),fi(n.v),fi(n.air),fi(n.drunk),fi(n.fat),fi(n.tired||0),n.run|0,fi(Math.max(0,n.down)),n.a.mode==="drag"?1:0,n.a.actn||"",n.trip?n.trip.id:0,n.brace>0?1:0,n.rocket>0?1:0,n.combo|0]);this.send({k:"s",id:this.team0.id,e,b:fi(this.team0.beer)})}if(t.isHost&&pi("nn",.17)){const e=[],n=this.ents.filter(s=>!s.mine);if(n.length){for(const s of this.npcs)n.some(a=>a.dist(s)<78)&&e.push([s.i,fi(s.pos.x),fi(s.pos.z),fi(s.yaw),fi(s.v),fi(s.down),fi(s.fat),s.st==="idle"?0:s.st,s.ballT!==void 0?1:0,s.a&&s.a.actn||""]);for(let s=0;s<e.length;s+=16)this.send({k:"n",a:e.slice(s,s+16)})}}}},netMove(i,t){const e=i.net;if(!e)return;e.t+=t;const n=e.x+Math.sin(e.yaw)*e.v*Math.min(e.t,.25),s=e.z+Math.cos(e.yaw)*e.v*Math.min(e.t,.25),a=Vn(n-i.pos.x,s-i.pos.z),o=a>6?1:1-Math.exp(-11*t),r=i.pos.x,l=i.pos.z;i.pos.x+=(n-i.pos.x)*o,i.pos.z+=(s-i.pos.z)*o,i.vx=(i.pos.x-r)/t,i.vz=(i.pos.z-l)/t,i.yaw=He(i.yaw,e.yaw,13,t),i.v=It(i.v,e.v,12,t),i.sp=Math.abs(i.v),i.air=It(i.air,e.air,14,t),i.pos.y=this.W.height(i.pos.x,i.pos.z),i.down>0&&(i.down-=t),i.a.spin=i.run===1?1:0},npcNet(i,t){const e=i.net;if(i.t+=t,e){e.t+=t;const n=Math.min(e.t,.3),s=e.x+Math.sin(e.yaw)*e.v*n,a=e.z+Math.cos(e.yaw)*e.v*n,o=Vn(s-i.pos.x,a-i.pos.z),r=o>8?1:1-Math.exp(-7*t);i.pos.x+=(s-i.pos.x)*r,i.pos.z+=(a-i.pos.z)*r,i.yaw=He(i.yaw,e.yaw,9,t),i.v=It(i.v,e.v,9,t)}if(i.down>0&&(i.down-=t),i.ballT!==void 0&&(i.ball=(i.ball||0)+i.v*t*2),i.carried){const n=i.carried.a.mouth(gt());i.pos.copy(n)}else i.pos.y=this.W.height(i.pos.x,i.pos.z);if(i.type==="cop"&&this.wanted&&Vn(i.pos.x-this.wanted.e.pos.x,i.pos.z-this.wanted.e.pos.z)<1.4&&this.fine(i,this.wanted.e),i.type==="fet")for(const n of this.ents)n.mine&&!n.trip&&n.dist(i)<1&&this.prick(i,n)},onMsg(i,t,e){const n=t.id&&this.teams.find(a=>a.id===t.id),s=this.teams.find(a=>a.id===i||a.mate===i);if(t.k==="s"){const a=n;if(!a)return;a.owner.ctl==="net"&&t.e.some(o=>!o[0])&&(a.beer=t.b);for(const o of t.e){const r=o[0]?a.dog:a.owner;r.ctl==="net"&&(r.net={x:o[1],z:o[2],yaw:o[3],v:o[4],air:o[5],t:0},r.drunk=o[6],r.fat=o[7],r.tired=o[8],r.run=o[9],r.combo=o[16],o[10]>.2&&r.down<=0&&(r.down=o[10],o[0]?(r.a.tumD=r.a.tumble=o[10],r.a.tumN=1):(r.a.fallT=o[10]+.4,r.a.setMode("stand"),r.a.setMode("fall"))),o[0]||(o[11]?r.a.setMode("drag"):r.a.mode==="drag"&&r.a.setMode("stand"),r.brace=o[14]?.3:0),o[12]!==(r.lact||"")&&(r.lact=o[12],o[12]?r.a.do(o[12],o[12]==="pee"?5:2.2):r.a.actn=null,o[12]==="pee"&&(r.pee=1)),r.trip=o[13]?{id:o[13],t:1}:null,r.rocket=o[15]?.3:0)}return}if(t.k==="t"){const a=n;if(!a)return;const o=t.d,r=o.lt!==a.lt,l=o.on!==a.on;(a===this.team0||s===a)&&(Object.assign(a,{...o,on:a.on}),r&&(a.leash.set(o.lt),a.leash.init=!1),l&&this.setLeash(a,o.on,1),a===this.team0&&(this.ui.money(a.money,0),this.lm!==a.m&&(this.lm=a.m,this.ui.mission(this.mText(),0,""))));return}if(t.k==="n"){for(const a of t.a){const o=this.npcs[a[0]];o&&(o.net={x:a[1],z:a[2],yaw:a[3],v:a[4],t:0},a[5]>.3&&o.down<=0&&o.fall(a[5],0,0),o.fat=a[6],o.st=a[7]||"idle",a[8]&&o.ballT===void 0&&(o.ballT=9),a[8]||(o.ballT=void 0,o.ball=0),o.quad&&o.a&&a[9]&&o.a.actn!==a[9]&&o.a.do(a[9],a[9]==="yoga"?99:2))}return}if(t.k==="x"){const a=this.npcs[t.i];if(!a)return;t.t==="fall"&&a.fall(2.2,t.vx,t.vz),t.t==="hit"&&this.net.isHost&&this.hitBy(a,{id:t.w,vx:t.vx,vz:t.vz,x:a.pos.x,y:a.pos.y+1,z:a.pos.z,by:null}),t.t==="hare"&&s&&(a.carried=s.dog,setTimeout(()=>{a.carried=null,a.pos.copy(a.home)},6e4));return}if(t.k==="shot"){if(this.shot({...t.o,by:0}),t.o.id!=="burt"){const a=this.shots[this.shots.length-1];a.by={rem:1}}return}if(t.k==="poop")return this.addPoop(t.x,t.z,t.s,0,t.tid,t.id);if(t.k==="food")return void this.addFood(t.f,t.x,t.z,0,t.id);if(t.k==="gone"){const a=this.foods.find(r=>r.id===t.id);a&&this.eatFood(a,{},1);const o=this.poops.find(r=>r.id===t.id);o&&(o.m.removeFromParent(),this.poops.splice(this.poops.indexOf(o),1));return}if(t.k==="dug"){const a=this.spots.findIndex(o=>o.id===t.id);a>=0&&this.spots.splice(a,1);return}if(t.k==="ev"&&s){const a=s.dog,o=s.owner;if(t.t==="haf"&&(a.a.do("bark",.55),this.barkAt(a),a.ctl==="net"&&o.ctl==="bot"&&(o.b.bk=(o.b.bk||0)+1,o.b.bkT=4)),t.t==="cink"){const r=o.a.hand("L",gt());Ye("cink",{x:r.x,z:r.z}),o.a.clinkT=.5,this.decals.add(o.pos.x,o.pos.z,.5,[1,.78,.25],.8,1.5,{grow:24,ring:1}),s===this.team0&&(a.call=7,a.ctl==="me"&&!s.on&&this.ui.toast("🍺 Slyšíš pivo"))}t.t==="mark"&&(this.marks_||=new Map,this.marks_.set(t.m,s.id),s.marks++),t.t==="drag"&&this.pop("TAŽNEJ PES",o.pos,"#ffd23e"),t.t==="swap"&&s===this.team0&&this.ui.askSwap(e.me.n),t.t==="swapok"&&s===this.team0&&this.swapSeats(),t.t==="duel"&&this.ui.toast("Partner vyzval alfu")}},swapSeats(){const i=this.team0,t=this.me===i.owner?"dog":"owner";i.owner.ctl=t==="owner"?"me":"net",i.dog.ctl=t==="dog"?"me":"net",this.setRole(t),this.info.r=t,this.net.setMe(this.info),this.ui.toast("Role prohozeny")},joinRoom(i,t){this.net=i,this.info=t;const e=this.team0;e.id=i.id,this.syncAt=this.time+2.4},syncTeams(){const i=this.net;if(!i)return;const t=this.info,e=[...i.peers.values()];if(!t.mate&&!t.mt&&!t.set){const n=e.filter(s=>!s.me.mate&&(!s.me.mt||s.me.mt===i.id)&&s.t<i.t0&&s.me.set).sort((s,a)=>s.t-a.t)[0];n&&(t.mate=n.id,t.r=n.me.r==="dog"?"owner":"dog"),t.set=1,i.setMe(t)}if(t.mate){const n=i.peers.get(t.mate);if(n)n.me.mt&&n.me.mt!==i.id?(t.mate=null,i.setMe(t),this.fresh()):this.team0.id!==n.id&&this.adopt(n);else{t.mate=null,this.team0.id=i.id;for(const s of[this.team0.owner,this.team0.dog])s.ctl==="net"&&(s.ctl="bot");i.setMe(t),this.ui.toast("Partner odešel, hraje robot")}}else{const n=e.filter(a=>a.me.mate===i.id).sort((a,o)=>a.t-o.t||(a.id<o.id?-1:1)),s=t.mt&&i.peers.has(t.mt)&&i.peers.get(t.mt).me.mate===i.id?t.mt:n[0]&&n[0].id||null;if(s!==(t.mt||null)){t.mt=s,i.setMe(t);const a=this.team0;if(s){this.role==="both"&&this.setRole("owner");const o=this.me===a.owner?a.dog:a.owner;o.ctl="net",a.mate=s,t.r=this.role,i.setMe(t),this.ui.toast(i.peers.get(s).me.n+" hraje s tebou")}else{for(const o of[a.owner,a.dog])o.ctl==="net"&&(o.ctl="bot");a.mate=null,this.ui.toast("Partner odešel, hraje robot")}}}for(const n of e)if(!n.me.mate&&n.me.set&&n.id!==t.mate){let s=this.teams.find(a=>a.id===n.id);s||(s=this.addTeam({id:n.id,owner:n.me.od,dog:n.me.dd,ol:n.me.ol,dl:n.me.dl}),s.owner.ctl=s.dog.ctl="net"),s.mate=n.me.mt||null,s.name=n.me.n}for(const n of[...this.teams])n!==this.team0&&!i.peers.has(n.id)&&this.removeTeam(n);this.ui.party(this)},adopt(i){const t=this.team0;this.removeTeam(t);let e=this.teams.find(s=>s.id===i.id);e||(e=this.addTeam({id:i.id,owner:i.me.od,dog:i.me.dd,ol:i.me.ol,dl:i.me.dl})),this.team0=e;const n=this.info.r;e.owner.ctl=n==="owner"?"me":"net",e.dog.ctl=n==="dog"?"me":"net",this.setRole(n),this.snap=1,this.ui.toast("Hraješ s: "+i.me.n)},fresh(){const i=this.info,t=this.net,e=this.addTeam({id:t.id,owner:i.od,dog:i.dd,ol:i.ol,dl:i.dl});this.team0=e,this.setRole(i.r==="dog"?"dog":"owner"),this.snap=1}},kr=3,od="navoditkuR",rd=100,Ma=Math.max,uo=i=>i==="dog"?"owner":"dog",Oh=()=>({led:{},got:{},m:0,mc:0,tags:[],lg:0,pub:0}),Fo=()=>{try{return JSON.parse(localStorage.getItem(od)||"{}")||{}}catch{return{}}},Mx=()=>{const i=Object.entries(Fo()).sort((t,e)=>e[1].t-t[1].t)[0];return i&&Date.now()-i[1].t<90*864e5?{room:i[0],...i[1]}:null},Sa=i=>Ma(0,rd+Object.values(i.led).reduce((t,e)=>t+e[1],0)),ld=["lt","own","ups","guns","ammo","gun","inv","bag"],Lr=i=>Object.fromEntries(ld.map(t=>[t,i[t]])),bx={crewStart(i,t){const e=Fo()[i],n=this.team0;this.cr=e&&e.cr?{...Oh(),...e.cr}:Oh(),!e&&t&&(this.cr={led:{["s"+this.net.id]:[1,n.money-rd,n.earned||0]},got:{...n.got},m:n.m,mc:n.mc,tags:[...n.tags||[]],lg:n.lg||0,pub:n.pub?1:0}),this.crRoom=i,n.ver=0;for(const s of this.npcs)s.type==="boss"&&(s.beat=0);if(!e&&t){this.crewOut(!0),this.store();return}e&&e.gear?(this.gearSet(n,e.gear),n.ver=e.ver||1):(Object.assign(n,{lt:"klasika",own:{klasika:1},ups:{},guns:{},ammo:{},gun:null,inv:{parek:1},bag:[]}),n.leash.set("klasika")),n.mc=0,this.crewOut(!0)},gearSet(i,t){const e=t.lt&&t.lt!==i.lt;for(const n of ld)t[n]!==void 0&&(i[n]=t[n]);e&&(i.leash.set(i.lt),i.leash.init=!1)},crewOut(i){const t=this.cr,e=this.team0;e.money=Sa(t),e.earned=Object.values(t.led).reduce((n,s)=>n+s[2],0),e.got=t.got,e.m=t.m,e.mc=t.mc,e.tags=t.tags,e.lg=t.lg,e.pub=t.pub;for(const n of this.npcs)n.type==="boss"&&t.tags.includes(n.b.id)&&(n.beat=1);i&&(this.ui.money(e.money,0),this.ui.mission(this.mText(),0,""))},crewIn(){const i=this.cr,t=this.team0;for(const e in t.got)i.got[e]=Ma(i.got[e]||0,t.got[e]);(t.m>i.m||t.m===i.m&&t.mc>i.mc)&&(i.m=t.m,i.mc=t.mc),i.tags=[...new Set([...i.tags,...t.tags||[]])],i.lg=Ma(i.lg,t.lg||0),i.pub=t.pub||i.pub?1:0,t.tags=i.tags,t.got=i.got},crewMerge(i,t){const e=this.cr,n=this.team0;if(!e||!i||!i.led)return;this.crewIn();const s=Sa(e),a=e.pub,o=e.m,r=e.tags.length;for(const c in i.led){const h=i.led[c];c!==this.net.id&&Array.isArray(h)&&(!e.led[c]||e.led[c][0]<h[0])&&(e.led[c]=h)}for(const c in i.got||{})e.got[c]=Ma(e.got[c]||0,i.got[c]);(i.m>e.m||i.m===e.m&&i.mc>e.mc)&&(e.m=i.m,e.mc=i.mc),e.tags=[...new Set([...e.tags,...i.tags||[]])],e.lg=Ma(e.lg,i.lg||0),e.pub=e.pub||i.pub?1:0,this.crewOut();const l=n.money-s;l&&(this.ui.money(n.money,l,l>0&&Math.abs(l)>=10?t:null),l>=25&&Ye("mince",{vol:.3})),e.m>o&&(Ye("ukol",{vol:.6}),this.ui.toast("Parta splnila úkol"),this.ui.mission(this.mText(),0,"")),e.tags.length>r&&this.ui.toast(`${t} porazil alfu. Známek ${e.tags.length} ze 3`),e.pub&&!a&&this.win(),(l||e.m>o||e.tags.length>r||e.pub!==a)&&this.store()},earn(i,t,e,n){if(!this.cr)return Ci.earn.call(this,i,t,e,n);if(!t||i!==this.team0)return;this.crewIn();const s=this.cr,a=s.led[this.net.id]||=[0,0,0],o=t<0?-Math.min(-t,Sa(s)):t;a[0]++,a[1]+=o,t>0&&(a[2]+=t),this.crewOut(),this.ui.money(i.money,o,e),(!n||t>20)&&Ye("mince",{vol:.5}),this.save()},prog(i,t){Ci.prog.call(this,i,t),this.cr&&i===this.team0&&cs[i.m]&&(this.crewIn(),this.crDirty??=this.time+.5)},missions(i){if(this.cr&&this.info&&this.info.mate){const t=this.team0,e=cs[t.m];this.goal=e&&e.at?this.W.poi(e.at):this.goal;return}Ci.missions.call(this,i)},save(){if(!this.cr)return Ci.save.call(this);const i=this.team0;i.ver=(i.ver||0)+1,this.crewIn(),this.crDirty??=this.time+.35,this.store()},store(){clearTimeout(this.sr_),this.sr_=setTimeout(()=>{if(this.cr)try{const i=Fo(),t=this.team0,e=this.net;i[this.crRoom]={t:Date.now(),n:e?[...e.peers.values()].map(s=>s.me.n).slice(0,5):[],cr:this.cr,ver:t.ver||0,gear:Lr(t)};const n=Object.entries(i).sort((s,a)=>a[1].t-s[1].t).slice(6);for(const[s]of n)delete i[s];localStorage.setItem(od,JSON.stringify(i))}catch{}},500)},sendTeam(i){if(!this.net||i&&i!==this.team0)return;const t=this.team0;this.send({k:"t",id:t.id,d:{...Lr(t),on:t.on,beer:Math.round(t.beer*100)/100,ver:t.ver||0}})},setLeash(i,t,e){const n=i.on;this.leash0(i,t,1),!e&&i===this.team0&&i.on!==n&&(i.ver=(i.ver||0)+1,this.sendTeam(i))},netStep(i){kl.netStep.call(this,i),this.crewStep()},crewStep(){!this.cr||!this.net||!this.net.peers.size||(this.crDirty!==void 0&&this.time>this.crDirty||pi("crw",4))&&(this.crDirty=void 0,this.crewIn(),this.send({k:"c",c:this.cr}),this.sendTeam())},joinRoom(i,t){this.net=i,this.info=t;const e=this.team0;e.id=i.id,this.syncAt=this.time+(t.set?.2:1.2),this.seatT=this.time,this.soloOut(),this.crewStart(i.room,t.seed)},soloState(){const i=this.team0;return{money:i.money,ups:i.ups,own:i.own,lt:i.lt,bag:i.bag,got:i.got,guns:i.guns,ammo:i.ammo,m:i.m,tags:i.tags,lg:i.lg,pub:i.pub,inv:i.inv,earned:i.earned}},soloOut(){if(clearTimeout(this.sv),this.solo_)try{localStorage.setItem("navoditku1",JSON.stringify(this.soloState()))}catch{}this.solo_=0},soloIn(){const i=this.team0,t=this.load()||{};Object.assign(i,{money:t.money??100,ups:t.ups||{},own:t.own||{klasika:1},bag:t.bag||[],got:t.got||{},guns:t.guns||{},ammo:t.ammo||{},gun:null,m:Math.min(t.m||0,9),mc:0,tags:t.tags||[],lg:t.lg||0,pub:t.pub||0,inv:t.inv||{parek:1},earned:t.earned||0,lt:t.lt||"klasika"}),i.leash.set(i.lt),i.leash.init=!1;for(const e of this.npcs)e.type==="boss"&&(e.beat=i.tags.includes(e.b.id)?1:0);this.solo_=1},seats(){const i=this.net;return this.info,[...i.peers.values()].filter(t=>t.me.set&&!t.me.mate).sort((t,e)=>t.t-e.t||(t.id<e.id?-1:1)).map(t=>({p:t,id:t.id,t:t.t,free:t.me.mt&&t.me.mt!==i.id&&i.peers.has(t.me.mt)?null:uo(t.me.r==="both"?"owner":t.me.r)}))},syncTeams(){const i=this.net;if(!i)return;const t=this.info,e=a=>{this.syncAt=this.time+a},n=this.seats();if(!t.set){if(!i.online&&this.time-this.seatT<12||!n.length&&this.time-this.seatT<4)return e(.4);const a=t.w||"any",o=n.length<kr,r=c=>n.find(h=>h.free&&(!c||h.free===c));let l=null;if(a==="any"?l=r():a==="dog"?l=r("dog")||(o?null:r()):l=o?null:r("owner")||r(),l)t.mate=l.id,t.r=l.free,a!=="any"&&a!=="both"&&a!==l.free&&this.ui.toast(l.free==="dog"?"Páníčci jsou plný, jsi pes":"Volný je jen páníček");else if(o)t.mate=null,t.r=a==="any"?"owner":a,this.role!==t.r&&this.setRole(t.r);else return this.full();t.set=1,i.setMe(t),e(.6)}if(t.mate){const a=i.peers.get(t.mate);if(!a)this.takeOver();else{if(!a.me.set||a.me.mate||a.me.mt&&a.me.mt!==i.id)return t.mate=null,t.set=0,i.setMe(t),this.team0.id!==i.id&&this.fresh(),e(.3);this.team0.id!==a.id&&this.adopt(a),a.me.r!=="both"&&t.r!==uo(a.me.r)&&(t.r=uo(a.me.r),this.seat(t.r),i.setMe(t))}}else if(this.lost&&!t.mt&&n.some(a=>a.id===this.lost&&a.free)){const a=n.find(o=>o.id===this.lost);return this.lost=null,t.mate=a.id,t.r=a.free,i.setMe(t),e(.1)}else{const a={t:i.t0,id:i.id};if(n.filter(c=>c.t<a.t||c.t===a.t&&c.id<a.id).length>=kr)return t.set=0,t.mt=null,i.setMe(t),e(.3);const r=[...i.peers.values()].filter(c=>c.me.mate===i.id).sort((c,h)=>c.t-h.t||(c.id<h.id?-1:1)),l=t.mt&&r.some(c=>c.id===t.mt)?t.mt:r[0]?r[0].id:null;if(l!==(t.mt||null)){t.mt=l;const c=this.team0;if(l)this.role==="both"&&this.setRole("owner"),(this.me===c.owner?c.dog:c.owner).ctl="net",t.r=this.role,this.ui.toast(i.peers.get(l).me.n+" hraje s tebou"),Ye("ukol"),this.crDirty=this.time;else{for(const h of[c.owner,c.dog])h.ctl==="net"&&(h.ctl="bot");this.ui.toast("Parťák odešel, hraje robot")}i.setMe(t)}}const s=new Set;for(const a of this.seats().slice(0,kr)){if(s.add(a.id),a.id===t.mate)continue;let o=this.teams.find(r=>r.id===a.id);o||(o=this.addTeam({id:a.id,owner:a.p.me.od,dog:a.p.me.dd,ol:a.p.me.ol,dl:a.p.me.dl}),o.owner.ctl=o.dog.ctl="net",this.sendTeam())}for(const a of[...this.teams])a!==this.team0&&!s.has(a.id)&&this.removeTeam(a);for(const a of this.teams)a.mate=a.id===i.id?t.mt:a===this.team0?null:i.peers.get(a.id)?.me.mt||null,this.cast(a);this.ui.party(this)},pair(i){const t=this.net;if(!t)return null;const e=i===this.team0,n=this.info,s=i.id===t.id?n:t.peers.get(i.id)?.me;if(!s)return null;const a=e&&n.mate?t.id:s.mt,o=a===t.id?n:a?t.peers.get(a)?.me:null,r=s.r==="dog"?"dog":"owner";return{lead:s,mate:o&&o.mate===i.id?o:null,lr:r}},cast(i){const t=this.pair(i);if(!t)return;const e=t.mate&&t.lr==="dog"?t.mate:t.lead,n=t.mate&&t.lr!=="dog"?t.mate:t.lead;(i.od!==e.od||i.ol!==e.ol||i.dd!==n.dd||i.dl!==n.dl)&&(Object.assign(i,{od:e.od,ol:e.ol,dd:n.dd,dl:n.dl}),this.recast(i))},nameOf(i){const t=this.net&&this.pair(i.team);if(!t||i===this.me)return null;const e=i.kind===t.lr?t.lead:t.mate;return e&&e!==this.info?e.n:null},seat(i){const t=this.team0;t.owner.ctl=i==="owner"?"me":"net",t.dog.ctl=i==="dog"?"me":"net",this.setRole(i)},adopt(i){const t=this.team0;this.removeTeam(t);let e=this.teams.find(n=>n.id===i.id);e||(e=this.addTeam({id:i.id,owner:i.me.od,dog:i.me.dd,ol:i.me.ol,dl:i.me.dl})),this.team0=e,e.ver=-1,this.crewOut(!0),this.seat(this.info.r),this.snap=1,this.ui.toast("Hraješ s: "+i.me.n),Ye("ukol")},fresh(){const i=this.info,t=this.net,e=this.team0,n=this.addTeam({id:t.id,owner:i.od,dog:i.dd,ol:i.ol,dl:i.dl});e&&e.id!==t.id&&this.gearSet(n,Lr(e)),this.team0=n,n.ver=0,this.crewOut(!0),this.setRole(i.r==="dog"?"dog":"owner"),this.snap=1},takeOver(){const i=this.info,t=this.net,e=this.team0;this.lost=i.mate,i.mate=null,i.mt=null,i.set=1,e.id=t.id;for(const n of[e.owner,e.dog])n.ctl==="net"&&(n.ctl="bot");t.setMe(i),this.ui.toast("Parťák odešel, hraje robot")},full(){this.ui.toast("Park je plnej: 3 dvojice, 6 lidí. Hraješ sám."),this.leave()},leave(){const i=this.net;this.net=null,this.cr=null,this.info=null,i&&i.close();for(const e of[...this.teams])e!==this.team0&&this.removeTeam(e);const t=this.team0;t.id="me";for(const e of[t.owner,t.dog])e.ctl==="net"&&(e.ctl="bot");this.soloIn(),this.ui.money(t.money,0),this.setRole(this.role),this.ui.mission(this.mText(),0,""),this.onLeave&&this.onLeave()},challenge(i){if(this.net&&this.team0.dog.ctl==="net"){this.send({k:"ev",t:"duelgo",i:i.i}),this.ui.toast("Pes jde do toho. Povzbuzuj cinkáním!");return}Ci.challenge.call(this,i)},league(i,t){if(this.net&&this.team0.dog.ctl==="net"){this.send({k:"ev",t:"liga",i,bet:t}),this.ui.toast("Pes nastupuje");return}Ci.league.call(this,i,t)},setSpot(i,t,e){Ci.setSpot.call(this,i,t,e),this.net&&i===this.team0&&i.owner.ctl==="net"&&this.send({k:"ev",t:"spot",x:t,z:e})},swapSeats(i){const t=i||uo(this.role);this.info.r===t&&this.role===t||(this.info.r=t,this.seat(t),this.net.setMe(this.info),this.ui.toast("Role prohozený"))},onMsg(i,t,e){const n=this.team0;if(t.k==="c")return this.crewMerge(t.c,e.me.n);if(t.k==="t"){const s=this.teams.find(o=>o.id===t.id);if(!s)return;const a=t.d;if(s===n){if((a.ver||0)<=(s.ver??-1))return;s.ver=a.ver}this.gearSet(s,a),a.on!==void 0&&a.on!==s.on&&this.leash0(s,a.on,1),s.owner.ctl==="net"&&a.beer!==void 0&&(s.beer=a.beer),s===n&&this.store();return}if(t.k==="ev"&&t.t==="swapok"){(this.info.mate||this.info.mt)===i&&this.swapSeats(t.r);return}if(t.k==="ev"&&t.t==="tug"){(this.info.mate||this.info.mt)===i&&(this.helpT=t.on?this.time+30:0,t.on&&this.ui.toast("Pes táhne! Ťukej POMOZ"));return}if(t.k==="ev"&&t.t==="pull"){const s=this.tug;s&&(this.info.mate||this.info.mt)===i&&(s.p=Math.min(1,s.p+.035),s.w=Math.min(.36,s.w+.008),Ye("bongo",{p:.7+s.p,vol:.4}));return}if(t.k==="ev"&&["duelgo","liga","spot"].includes(t.t)){if((this.info.mate||this.info.mt)!==i)return;if(t.t==="duelgo"){const s=this.npcs[t.i];s&&!s.beat&&n.dog.ctl==="me"&&Ci.challenge.call(this,s)}else t.t==="liga"?n.dog.ctl==="me"&&Ci.league.call(this,t.i,t.bet):(Ci.setSpot.call(this,n,t.x,t.z),this.snap=1);return}return kl.onMsg.call(this,i,t,e)},startTug(i,t){const e=this.tug;Ci.startTug.call(this,i,t),!e&&this.tug&&this.net&&i.team===this.team0&&i.team.owner.ctl==="net"&&this.send({k:"ev",t:"tug",on:1})},tugStep(i){const t=this.tug;Ci.tugStep.call(this,i),t&&!this.tug&&this.net&&t.e.team===this.team0&&this.send({k:"ev",t:"tug",on:0})},findAct(i){return this.net&&this.helpT>this.time&&i===this.team0.owner&&this.team0.dog.ctl==="net"?{i:"💪",n:"POMOZ",f:()=>{this.send({k:"ev",t:"pull"}),Ye("bongo",{vol:.5}),i.brace=.3,this.helpT=Math.max(this.helpT,this.time+2)}}:Ci.findAct.call(this,i)}},Be=Math.hypot,Bh=i=>i[Math.floor(Math.random()*i.length)],{fx:Ve,sample:zr,every:nn}=nd,Hh=(i,t)=>Yu(jn.find(e=>e.id===i)||jn[0],t),Gh=(i,t)=>{const e=Ku.find(s=>s.id===i);if(e)return Yu(e,t);const n=Tl.find(s=>s.id===i)||Tl[0];return{breed:n.breed,name:n.name}};class Vh{constructor(t,e,n,s){this.g=t,this.kind=e,this.def=n,this.team=s,this.pos=gt(),this.yaw=0,this.v=0,this.vx=this.vz=0,this.in={x:0,z:0,m:0,run:!1},this.drunk=0,this.fat=0,this.tired=0,this.combo=0,this.run=0,this.down=0,this.ctl="bot",this.ph=Math.random()*9,this.pee=.35,this.poo=.2,this.air=0,this.vy=0,this.trip=null,this.b={},this.a=e==="owner"?new Zl(n):new Jl(n),this.a.beer=e==="owner",t.scene.add(this.a.mesh),this.a.onStep=(a,o)=>t.step(this,a,o),this.sizeR=e==="owner"?.27:n.breed?.26:.34}fwd(t=1){return gt(this.pos.x+Math.sin(this.yaw)*t,this.pos.y,this.pos.z+Math.cos(this.yaw)*t)}dist(t){const e=t.pos||t;return Be(this.pos.x-e.x,this.pos.z-e.z)}get mine(){return this.ctl!=="net"}}class ec{constructor(t,e,n){this.gfx=t,this.W=e,this.ui=n,this.scene=t.scene,this.teams=[],this.ents=[],this.npcs=[],this.time=0,this.parts=new ix(this.scene,hi.level?260:140),this.decals=new ax(this.scene),this.foods=[],this.poops=[],this.shots=[],this.jeh=[],this.cam={yaw:0,pitch:.16,d:4.4,p:gt(),t:gt(),free:0,sh:0,k:0},this.fxv={drunk:0,trip:0,fade:0,rays:1},this.obs=[],this.hits=0,this.wanted=null,this.paused=!0,this.frameN=0,this.id=1,Ai.height=(s,a)=>e.height(s,a)}get lt(){return this.me&&this.me.team}addTeam(t){const e={id:t.id,od:t.owner,dd:t.dog,ol:t.ol||0,dl:t.dl||0,lt:t.lt||"klasika",on:!0,beer:1,money:t.money??100,inv:{parek:1},ups:{},bag:[],got:{},guns:{},ammo:{},gun:null,m:0,mc:0,marks:0,L:null,tens:0,earned:0};return e.owner=new Vh(this,"owner",Hh(t.owner,e.ol),e),e.dog=new Vh(this,"dog",Gh(t.dog,e.dl),e),e.leash=new Lh(this.scene,e.lt),e.mug=$u(),this.scene.add(e.mug),this.teams.push(e),this.ents.push(e.owner,e.dog),this.place(e),e}place(t,e=this.W.poi("start"),n=this.teams.indexOf(t)){t.owner.pos.set(e.x-n*1.6,0,e.z-n%2*1.2),t.dog.pos.set(e.x-1.6-n*1.6,0,e.z-.6-n%2*1.2);for(const s of[t.owner,t.dog])s.yaw=-Math.PI/2+.1,s.pos.y=this.W.height(s.pos.x,s.pos.z),s.v=s.vx=s.vz=0,s.a.lastYaw=s.yaw;t.leash.init=!1}removeTeam(t){for(const e of[t.owner,t.dog])e.a.dispose(),this.ents.splice(this.ents.indexOf(e),1);t.leash.clear(),t.mug.removeFromParent(),this.teams.splice(this.teams.indexOf(t),1)}recast(t){for(const e of["owner","dog"]){const n=t[e];n.a.dispose(),n.def=e==="owner"?Hh(t.od,t.ol):Gh(t.dd,t.dl),n.a=e==="owner"?new Zl(n.def):new Jl(n.def),n.a.beer=e==="owner",this.scene.add(n.a.mesh),n.a.onStep=(s,a)=>this.step(n,s,a),n.a.pos.copy(n.pos),n.a.yaw=n.a.lastYaw=n.yaw,n.sizeR=e==="owner"?.27:n.def.breed?.26:.34}}world(){this.npcs=mx(this),this.addBosses(),this.seed(77);const t=mn(5),e=[115,56];for(let n=0;n<7;n++){const s=Yn("jehla",this.scene),a=t()*6.28,o=5+t()*14;s.position.set(e[0]+Math.sin(a)*o,0,e[1]+Math.cos(a)*o),this.W.dist(s.position.x,s.position.z)<1&&s.position.set(e[0]+6+n,0,e[1]-9),s.position.y=this.W.height(s.position.x,s.position.z)+.03,s.rotation.set(1.5,a,0),s.scale.setScalar(1.8),this.jeh.push({pos:s.position,m:s})}}setRole(t){const e=this.team0;this.role=t,e.owner.ctl!=="net"&&(e.owner.ctl=t==="dog"?"bot":"me"),e.dog.ctl!=="net"&&(e.dog.ctl=t==="owner"?"bot":"me"),this.me=t==="dog"?e.dog:e.owner;for(const n of[e.owner,e.dog])n.in.m=0,n.in.run=!1,n.run=0;this.ui.role(t),this.tug=null,this.cam.free=0,this.cam.yaw=this.me.yaw,this.sendTeam()}update(t){if(t=Math.min(t,.05),this.time+=t,this.frameN++,this.ui,!this.paused){this.input(t);for(const a of this.ents)a.ctl==="bot"?this.think(a,t):a.ctl==="net"&&this.netMove(a,t)}for(const a of this.ents)a.mine&&(a.kind==="owner"?this.moveOwner(a,t):this.moveDog(a,t)),this.needs(a,t);for(const a of this.teams)this.leashStep(a,t);this.npcStep(t),this.shotStep(t),this.tugStep(t),this.duelStep(t),this.extra&&this.extra.update(t);for(const a of this.teams)a.dog.mine&&this.peeStep(a.dog,t),a.dog.call=Math.max(0,(a.dog.call||0)-t),a.owner.mine&&this.recall(a);this.pigeons&&this.pigeons.update(t),this.paused||(this.missions(t),this.context(t)),this.netStep(t);const e=this.me;for(const a of this.ents)this.pose(a,t);for(const a of this.teams)this.drawLeash(a,t);this.camera(t),this.seeThrough(t);let n=0;const s=Ht.uPush.value;for(const a of this.ents)n<6&&a.dist(e)<24&&s[n++].set(a.pos.x,a.pos.y,a.pos.z,a.kind==="dog"?.75:.45);for(;n<6;)s[n++].set(0,-999,0,0);this.parts.update(t),this.decals.update(t),this.ambient(t)}input(t){const e=this.ui.in,n=this.cam,s=Math.sin(n.yaw),a=Math.cos(n.yaw),o=(r,l,c,h)=>{const u=Math.min(1,Be(l,c));r.in.m=u<.12?0:u;const d=s*c-a*l,p=a*c+s*l,x=Be(d,p)||1;r.in.x=d/x,r.in.z=p/x,r.in.run=h};if(this.role==="both"){const r=this.team0;o(r.owner,e.x,e.y,!1),e.m1>.97&&(r.owner.in.run=e.edge1),o(r.dog,e.x2,e.y2,e.run)}else o(this.me,e.x,e.y,e.run);n.yaw-=e.dx*.0052,n.pitch=Dt(n.pitch+e.dy*.004,-.35,1.1),Math.abs(e.dx)+Math.abs(e.dy)>.4&&(n.free=1.6),e.dx=e.dy=0}moveOwner(t,e){const n=t.team,s=t.in,a=t.a,o=this.W;if(t.brace=Math.max(0,(t.brace||0)-e),t.down>0){t.down-=e;const l=Math.exp(-3.4*e);t.vx*=l,t.vz*=l}else if(a.mode==="drag"){const l=Be(t.vx,t.vz);l<1||!n.on?(t.upT=(t.upT||0)+e)>.35&&(a.setMode("stand"),t.upT=0,t.down=0,Ve("svist",{x:t.pos.x,z:t.pos.z,vol:.4})):t.upT=0;const c=Math.exp(-1.5*e);t.vx*=c,t.vz*=c,l>.8&&(t.yaw=He(t.yaw,Math.atan2(t.vx,t.vz),9,e)),nn("dr"+n.id,.09)&&this.parts.dust(t.pos.x,t.pos.z,1,this.dirt(t.pos),1.3),nn("drs"+n.id,.5)&&Ve("smyk",{x:t.pos.x,z:t.pos.z,vol:.5})}else{let l=Math.atan2(s.x,s.z);t.drunk>.1&&(l+=Math.sin(this.time*1.1+t.ph)*.8*t.drunk),t.trip&&t.trip.id==="zrcadlo"&&(l+=Math.PI);const c=s.run&&!t.brace,h=(t.brace?.9:c?5.5:2.75)*s.m*(t.slow===.5?.45:1)*(t.trip&&t.trip.id==="turbo"?2:1)*(1-t.drunk*.15)/(1+(t.fat||0)*.3);s.m>0&&(t.yaw=He(t.yaw,l,c?7:10,e));const u=1-Math.exp(-(s.m>0?8:11)*e);t.vx+=(Math.sin(t.yaw)*h-t.vx)*u,t.vz+=(Math.cos(t.yaw)*h-t.vz)*u,c&&s.m>.5&&(n.beer=Math.max(0,n.beer-e*.012),nn("sp"+n.id,.5)&&n.beer>.05&&this.parts.burst(n.mug.position.clone().add(gt(0,.15,0)),2,[.95,.7,.25],{v:.8,up:1.4,s:.016}))}t.slow=1,t.pos.x+=t.vx*e,t.pos.z+=t.vz*e,this.fly(t,e),o.collide(t.pos,t.sizeR,t.air>.6?1:0),this.hole&&this.holeStep(t,e),t.pos.y=o.height(t.pos.x,t.pos.z),t.v=t.vx*Math.sin(t.yaw)+t.vz*Math.cos(t.yaw);const r=Be(t.vx,t.vz);t.sp=r}fly(t,e){const n=t.trip&&t.trip.id==="mesic"?2.2:11;if(t.air>0||t.vy>0){if(t.vy-=n*e,t.air+=t.vy*e,t.air<=0){const s=-t.vy;t.air=0,t.vy=0,s>3.5&&(this.parts.dust(t.pos.x,t.pos.z,8,this.dirt(t.pos),1.5),Ve("bum",{x:t.pos.x,z:t.pos.z,vol:.6}),this.shake(.25,t))}}else t.trip&&t.trip.id==="mesic"&&t.in.m>.3&&!t.down&&(t.vy=3.2)}holeStep(t){const e=this.hole,n=Be(t.pos.x-e.x,t.pos.z-e.z);if(n<e.r*.7&&t.air<.2&&!t.inH){t.inH=1,this.fall(t,1.6),Ve("boing",{x:e.x,z:e.z}),this.pop("Do díry!",t.pos,"#ffb347");const s=this.npcs.find(a=>a.type==="work"&&a.o.k===1);s&&s.say(["Karle, máme nabídku!","Obsazeno!"],{force:1}),this.earn(t.team,15,"Pojišťovna vyplatila")}else n>e.r*1.6&&(t.inH=0)}launch(t){const e=Dt(t.spT/.55);t.team,t.run=2,t.combo=0,t.lastTap=this.time;const n=(6.6+e*4.4)/(1+t.fat*.42);t.v=n,t.vx=Math.sin(t.yaw)*n,t.vz=Math.cos(t.yaw)*n,t.boost=1.1,t.a.spin=0,Ve("start",{x:t.pos.x,z:t.pos.z}),this.parts.dust(t.pos.x-Math.sin(t.yaw)*.4,t.pos.z-Math.cos(t.yaw)*.4,12,this.dirt(t.pos),1.8),this.shake(.12,t)}tap(t){if(t.run!==2||t.down>0)return;const e=((t.a.ph-.05)%1+1)%1,n=Math.min(e,1-e);this.time-t.lastTap<.16||(t.lastTap=this.time,n<.2?(t.combo=Math.min(6,t.combo+1),t.v+=1.15/(1+t.fat*.4),t.boost=.6,Ve("bongo",{p:1+t.combo*.16,vol:.8}),this.pop(["JO!","JEDEŠ!","TLAPKY!","CVAL!","ŘÍZEK!","NADZVUKOVEJ ŘÍZEK!"][t.combo-1],t.a.headTop(gt()),"#ffd23e"),t.combo===6&&this.prog(t.team,"sonic")):n>.33&&(t.v>6.6?this.trip_(t):(t.combo=0,Ve("spatne",{vol:.3}))))}trip_(t){t.combo=0,t.run=0;const e=1.15+(t.fat||0)*.5;t.down=e,t.a.tumD=e,t.a.tumble=e,t.a.tumN=Math.max(1,Math.round(t.v/3.4)),Ve("drzka",{x:t.pos.x,z:t.pos.z}),this.pop("NA DRŽKU!",t.a.headTop(gt()),"#ff6a4d"),this.shake(.35,t),this.stars(t)}moveDog(t,e){const n=t.team,s=t.in,a=t.a,o=this.W,r=t.trip&&t.trip.id;if(t.pant=Math.max(0,(t.pant||0)-e),t.down>0){t.down-=e;const c=Math.exp(-1.7*e);t.vx*=c,t.vz*=c,t.v=Be(t.vx,t.vz),this.bowl(t,t.v)}else{let c=Math.atan2(s.x,s.z);t.drunk>.1&&(c+=Math.sin(this.time*1.3+t.ph)*.95*t.drunk),r==="zrcadlo"&&(c+=Math.PI);const h=r==="turbo"||t.rocket>0,u=s.run&&s.m>.1||h,d=this.tug&&this.tug.e===t;if(d&&(s.m=0),u&&!d&&t.pant<=0?t.run===0?(t.run=1,t.spT=0,t.sf=0,t.rocket>0&&(t.spT=.55,this.launch(t))):t.run===1&&(t.spT+=e,a.spin=1,t.sf-=e,t.sf<0&&(t.sf=.075,Ve("bongo",{p:.9+t.spT*.9,vol:.55,x:t.pos.x,z:t.pos.z}),this.parts.dust(t.pos.x-Math.sin(t.yaw)*.5,t.pos.z-Math.cos(t.yaw)*.5,3,this.dirt(t.pos),1.2)),t.spT>.62&&this.launch(t)):t.run===1?t.spT>.16&&s.m>.1?this.launch(t):(t.run=0,a.spin=0):t.run===2&&this.time-t.lastTap>.75&&!s.run&&(t.run=0),s.m>.1&&!(t.run===1&&t.spT>.3)){const f=Li(10,2.9,Dt(t.v/11))*(t.run===1?.7:1);t.yaw+=Dt(Pn(c-t.yaw),-f*e,f*e)*(Math.abs(Pn(c-t.yaw))>.02?1:0)||0;const _=Pn(c-t.yaw);Math.abs(_)<f*e&&(t.yaw=c)}const p=1/(1+t.fat*.4);let x;if(t.run===1)x=0;else if(t.run===2){t.boost=Math.max(0,(t.boost||0)-e),x=(6.6+t.combo*.85)*p*(1-t.drunk*.12)*(t.rocket>0?2.1:1),t.boost>0&&(x=Math.max(x,t.v));const f=1+(n.ups.plice||0)*.4;t.tired=Math.min(1,t.tired+e*(.052+t.combo*.012+t.fat*.05)/f),t.fat>0&&(t.fat=Math.max(0,t.fat-e*.01)),t.tired>=1&&!h&&(t.run=0,t.pant=3.2,a.do("sit",3.2),t.combo=0,this.pop("DOŠEL DECH",a.headTop(gt()),"#ff8fa8"))}else x=s.m*3.5*p*(t.pant>0?.25:1),a.actn&&["pee","poop","dig","eat","sit","beg","bark"].includes(a.actn)&&a.actT<a.actD-.15&&(x*=a.actn==="bark"?.8:0);t.run!==2&&(t.combo=0,t.tired=Math.max(0,t.tired-e*(t.v<.6?.16:.06))),t.v=It(t.v,x*(t.slow===.5?.5:1),x>t.v?5:t.run===2?1.6:7,e),t.slow=1;const v=1-Math.exp(-Li(13,3.1,Dt(t.v/10))*e);t.vx+=(Math.sin(t.yaw)*t.v-t.vx)*v,t.vz+=(Math.cos(t.yaw)*t.v-t.vz)*v,Math.abs(t.vx*Math.cos(t.yaw)-t.vz*Math.sin(t.yaw))>2.2&&nn("sm"+n.id,.08)&&(this.parts.dust(t.a.rear(gt()).x,t.a.rear(gt()).z,2,this.dirt(t.pos),1.3),nn("smz"+n.id,.35)&&Ve("smyk",{x:t.pos.x,z:t.pos.z,vol:.4})),t.run===2&&this.bowl(t,t.v)}if(t.rocket>0){t.rocket-=e,t.vy=Math.max(t.vy,Math.sin(this.time*5)*2+1.2),t.air<1.6&&(t.vy+=20*e);const c=a.rear(gt());for(let h=0;h<3;h++)this.parts.add(c.x,t.pos.y+t.air+.7,c.z,(Math.random()-.5)*2-Math.sin(t.yaw)*5,-1-Math.random()*2,(Math.random()-.5)*2-Math.cos(t.yaw)*5,{c:h?[1,.45,.08]:[.8,.8,.8],glow:h?2.2:0,s:.09,grow:.25,g:0,d:.5});t.rocket<=0&&(t.run=0,this.fall(t,1.4))}t.pos.x+=t.vx*e,t.pos.z+=t.vz*e,this.fly(t,e),o.collide(t.pos,t.sizeR,t.air>.6||t.run===2?.75:0)>.32&&Be(t.vx,t.vz)>6.2&&t.down<=0&&this.headOn(t)&&(this.trip_(t),t.vx*=-.35,t.vz*=-.35,this.prog(n,"strom")),this.hole&&this.holeStep(t,e),t.pos.y=o.height(t.pos.x,t.pos.z),t.sp=Be(t.vx,t.vz)}headOn(t){const e=t.fwd(.45);return this.W.near(e.x,e.z,.35,[]).length>0}fall(t,e=1.4,n=0,s=0){t.down>0||(t.down=e,t.vx+=n,t.vz+=s,t.run=0,t.a.spin=0,t.kind==="owner"?(t.a.fallT=e+.4,t.a.fallBack=Math.random()<.4,t.a.setMode("stand"),t.a.setMode("fall"),t.team.beer=Math.max(0,t.team.beer-.15)):(t.a.tumD=e,t.a.tumble=e,t.a.tumN=1),Ve("drzka",{x:t.pos.x,z:t.pos.z,vol:.8}),this.shake(.25,t),this.stars(t))}stars(t){for(let e=0;e<6;e++){const n=e/6*6.28;this.parts.add(t.pos.x+Math.sin(n)*.3,t.pos.y+.9,t.pos.z+Math.cos(n)*.3,Math.sin(n+1.2)*1.1,.9,Math.cos(n+1.2)*1.1,{c:[1,.85,.2],glow:1.4,s:.045,g:.6,d:1.1})}}bowl(t,e){if(!(e<4.2)){for(const n of this.npcs){if(n===t||n.down>0||n.type==="vendor"||n.type==="hare"||n.latch||!n.a)continue;Be(n.pos.x-t.pos.x,n.pos.z-t.pos.z)<(t.fat>.8?.95:.72)&&(this.knock(n,t.vx*.8,t.vz*.8,t.team?t:null),Ve("bowling",{x:n.pos.x,z:n.pos.z}))}if(t.team)for(const n of this.ents)n!==t&&n.team!==t.team&&n.mine&&n.down<=0&&n.dist(t)<.7&&this.fall(n,1.3,t.vx*.6,t.vz*.6)}}knock(t,e,n,s){if(!(t.down>0)&&(t.fall(2+Math.random(),e,n),this.send({k:"x",t:"fall",i:t.i,vx:e,vz:n}),t.type==="statue"&&(t.st="run"),s&&s.team===this.team0)){this.hits++,this.combo_=this.time-(this.lastHit||-9)<4?(this.combo_||1)+1:1,this.lastHit=this.time;const a=this.combo_;a>1&&this.pop("KUŽELKY ×"+a,t.pos,"#ffd23e"),this.earn(s.team,5*a,a>2?"Domino":null,1),this.prog(s.team,"hit"),this.hits%6===0&&this.want(s.team.owner,1),t.type==="cop"&&this.want(s.team.owner,1)}}leashStep(t,e){const n=t.owner,s=t.dog,a=t.leash,o=bs[t.lt];if(!t.on){t.tens=0;return}const r=this._a||=gt(),l=this._b||=gt();r.set(n.pos.x,0,n.pos.z),l.set(s.pos.x+Math.sin(s.yaw)*.25,0,s.pos.z+Math.cos(s.yaw)*.25);const c=(r.x+l.x)/2,h=(r.z+l.z)/2;this.W.near(c,h,Math.min(14,a.L*.7+1.5),this.obs),(o.none||n.a.mode==="drag"||s.rocket>0)&&(this.obs.length=0,a.wraps.length=0);const u=a.solve(r,l,this.obs,e),d=u.stretch;if(t.tens=Dt(d/.35+.001*0,0,2),t.r=u,o.none&&(d>0?(t.bt=(t.bt||0)+e,nn("btx"+t.id,1)&&Ve("btx",{vol:.4}),t.bt>2.4&&(t.bt=0,this.setLeash(t,!1),this.note(t,"Ztraceno spojení s psem"))):t.bt=0),d<=0)return;const p=n.brace>0,x=1+(t.ups.boty||0)*.4,v=n.a.mode==="drag",m=v?26:(p?190:72)*x*(1+(n.fat||0)*.4),f=(44+s.fat*46)*(1+o.kg)+(s.run===2?34+s.v*5:0)+(s.rocket>0?400:0),_=f/(m+f),b=m/(m+f),w=o.el>.5,E=(w?24:70)*o.pull,M=(y,k,C,z)=>{if(!y.mine)return;const D=y.vx*k+y.vz*C;let R=d*E*z;if(D<0&&(R+=-D*z*(w?2:13)),y.vx+=k*R*e,y.vz+=C*R*e,!w){const P=Math.min(d,.5)*z*Math.min(1,e*11);y.pos.x+=k*P,y.pos.z+=C*P}};M(n,u.ax,u.az,_),M(s,u.bx,u.bz,b),s.run!==2&&s.mine&&(s.v=Math.max(0,Math.min(s.v,Be(s.vx,s.vz)+.3)));const g=-(s.vx*u.bx+s.vz*u.bz);if(n.mine&&!v&&n.down<=0&&g>4.4&&!p&&_>.44&&d>.12&&(n.a.setMode("drag"),n.vx=-u.bx*g*.9,n.vz=-u.bz*g*.9,this.shake(.3,n),Ve("drzka",{x:n.pos.x,z:n.pos.z}),zr(n.def.sex==="f"?"smichZ":"smichM",{x:n.pos.x,z:n.pos.z,vol:.4,rate:1.25}),this.bubble(n,Bh(oe.drag),{pitch:n.def.sex==="f"?1.5:1,force:1}),this.prog(t,"drag"),this.earn(t,20,"Tažnej pes"),this.ev(t,{t:"drag"})),p&&s.mine&&g>3.2&&nn("yank"+t.id,1.2)&&(s.run=0,s.v=0,s.vx*=.1,s.vz*=.1,s.yk=.7,Ve("hrk",{x:s.pos.x,z:s.pos.z}),this.pop("HRK!",s.a.headTop(gt()),"#ff6a4d"),this.trip_(s)),d>o.brk*.012&&o.brk<50&&(g>(t.lt==="papir"?3.4:7.5)||p)&&(t.lt==="svetylka"?a.lit&&(a.lit=0,Ve("prask",{x:s.pos.x,z:s.pos.z}),this.note(t,"Zhasly pojistky"),setTimeout(()=>a.lit=1,9e3)):(this.setLeash(t,!1),Ve("prask",{x:s.pos.x,z:s.pos.z}),this.note(t,"Toaleťák praskl"))),d>.05&&nn("nap"+t.id,.8)&&Ve(t.lt==="kotva"?"retez":t.lt==="guma"?"boing":"napni",{x:n.pos.x,z:n.pos.z,vol:.35}),Math.abs(a.wind)>8.4&&n.mine&&n.down<=0&&(a.wind=0,this.fall(n,2),this.pop("ZAMOTÁNO!",n.a.headTop(gt()),"#ffd23e"),this.prog(t,"zamotat"),this.earn(t,25,"Mumie")),n.mine&&t.on&&d>-.4&&u.P>1.6)for(const y of this.npcs){if(y.down>0||y.latch||y.quad||["vendor","sit"].includes(y.type)||!y.a)continue;const k=l.x-r.x,C=l.z-r.z,z=Dt(((y.pos.x-r.x)*k+(y.pos.z-r.z)*C)/(k*k+C*C),.12,.88);Be(y.pos.x-r.x-k*z,y.pos.z-r.z-C*z)<.3&&(Be(n.vx,n.vz)>1.5||Be(s.vx,s.vz)>2||y.v>1.5)&&(this.knock(y,Math.sin(y.yaw)*y.v,Math.cos(y.yaw)*y.v,s),Ve("napni",{x:y.pos.x,z:y.pos.z}))}}setLeash(t,e,n){t.on!==e&&(t.on=e,t.leash.on=e,t.leash.init=!1,t.leash.wraps.length=0,t.leash.wind=0,Ve(e?"klik":"svist",{vol:.7}),e||(t.freeT=this.time,t.dog.ctl==="bot"&&(t.dog.b.free=1)),n||this.sendTeam(t))}drawLeash(t,e){const n=t.owner,s=t.dog;if(n.dist(this.cam.p)>90){t.leash.on=!1,t.leash.update(e,gt(),gt(),[]),t.leash.on=t.on,t.mug.visible=!1;return}const a=n.a.hand("R",this._h||=gt()),o=s.a.neck(this._n||=gt()),r=s.a.rear(this._r||=gt());t.leash.on=t.on,t.on&&this.W.near((a.x+o.x)/2,(a.z+o.z)/2,7,this.obs),t.leash.update(e,a,o,this.obs,{ax:r.x,az:r.z,bx:o.x,bz:o.z,r:.24+s.fat*.1,top:s.pos.y+s.air+(s.a.human?.7:s.a.by+s.a.H.r)+s.fat*.1});const l=t.mug;if(l.visible=!0,t.gun)n.a.headTop(l.position).y-=.06,l.rotation.set(0,this.time,Math.sin(this.time*5)*.06);else{const c=n.a.hand("L",this._m||=gt());l.position.set(c.x,c.y-.055,c.z),l.rotation.set(0,n.yaw-1.2,n.a.act&&n.a.act.name==="drink"?-.5:0)}l.scale.setScalar(n.a.big*(t.ups.tuplak?1.3+t.ups.tuplak*.15:1)),l.level(t.beer)}pose(t,e){const n=t.a,s=t.team,a=n.face;n.pos.copy(t.pos),n.yaw=t.yaw,n.air=t.air,n.v=t.kind==="dog"?t.run===1?0:t.v:n.mode==="drag"?t.sp:t.v,n.fat=t.fat||0,n.drunk=t.drunk;const o=t.trip&&t.trip.id==="velky"?2.5:1;if(n.big=It(n.big,o,4,e),Math.abs(n.big-o)<.004&&(n.big=o),!(t!==this.me&&t.dist(this.cam.p)>70&&(this.frameN+s.id)%4)){if(a.dizzy=It(a.dizzy,t.trip?1:Dt(t.drunk*.9),3,e),a.blush=Dt(t.drunk*1.2+(t.tired||0)*.4),a.open=It(a.open,t.drunk>.5?.62:1,3,e),t.yk=Math.max(0,(t.yk||0)-e),t.kind==="owner"){const l=s.dog,c=s.on?Dt(s.tens,0,1.2):0;n.tension=c,n.leashT=s.on&&!bs[s.lt].none?l.a.neck(t.lt||=gt()):null,s.on&&s.r&&c>.1&&n.mode==="stand"?n.leanT.set(-s.r.ax*.26*c*(t.brace?1.7:1),0,-s.r.az*.26*c*(t.brace?1.7:1)):n.leanT.set(0,0,0),n.clinkT=Math.max(0,(n.clinkT||0)-e),n.clink=n.clinkT>0?Math.sin(n.clinkT/.5*Math.PI):0,n.beer=!s.gun,s.gun?this.gunPose(t,e):t.gm&&(t.gm.visible=!1);const h=n.mode==="drag"||t.down>0;a.jaw=It(a.jaw,h?.9:.04,10,e),a.bulge=It(a.bulge,h?1:0,10,e),a.browUp=It(a.browUp,h?1:.15,8,e),a.brow=It(a.brow,t.brace?1:0,6,e),a.look=this.lookFor(t)}else{const l=t.run===1;n.tired=t.tired,a.tongue=It(a.tongue,Math.max(Dt(t.tired*1.15),t.pant>0?1:0,t.drunk*.5,l?.6:0,t.run===2?.35:.04),5,e),a.jaw=It(a.jaw,Math.max(a.tongue*.75,t.yk>0?1:0,n.actn==="bark"?Math.max(0,Math.sin(n.actT*18)):0,n.actn==="eat"?.5+.5*Math.sin(this.time*22):0,t.down>0?.8:0),18,e),a.bulge=It(a.bulge,t.yk>0||t.down>0?1:l?.8:t.run===2&&t.combo>3?.7:0,12,e),a.brow=It(a.brow,l?.9:t.run===2?.5:0,8,e),a.look=t.run===2?null:this.lookFor(t),n.slope=It(n.slope||0,this.W.slope(t.pos.x,t.pos.z,t.yaw)*.75,8,e),n.wag=.3+(t.run===2?.7:0)+Dt(1-t.dist(s.owner)/4)*.5,n.headD=It(n.headD,Dt(t.sniff||0)*.55+(t.yk>0?-.5:0),6,e),n.headY=It(n.headY,Dt(Pn(Math.atan2(t.in.x,t.in.z)-t.yaw),-.6,.6)*(t.in.m>.1?.6:0),6,e),t.rk&&(t.rk.visible=t.rocket>0,n.rear(this._r||=gt()),t.rk.position.set(t.pos.x,t.pos.y+t.air+.82,t.pos.z),t.rk.rotation.set(0,t.yaw,0))}n.update(e)}}lookFor(t){const e=t.pos;let n=null,s=9;const a=o=>{if(o===t||!o.a)return;const r=Be(o.pos.x-e.x,o.pos.z-e.z);r<s&&r>.5&&(s=r,n=o)};if(t.team&&a(t.kind==="owner"?t.team.dog:t.team.owner),!n||s>3)for(const o of this.ents)a(o);return n?n.a.headTop(t.lk||=gt()).setY(n.a.rig.wp[n.a.ix.Head].y+.15):null}dirt(t){const e=this.W.surface(t.x,t.z);return e==="asfalt"?[.45,.44,.46]:e==="trava"?[.36,.42,.17]:e==="listi"?[.4,.28,.13]:[.62,.47,.29]}step(t,e,n){if(!(Be(n.x-this.cam.p.x,n.z-this.cam.p.z)>24)&&t.kind==="dog"){const a=this.W.surface(t.pos.x,t.pos.z);e%2===0&&zr(a==="asfalt"?"krokA":"krokH",{vol:.16+Dt(t.v/10)*.25,rate:1.25,x:t.pos.x,z:t.pos.z}),t.v>5&&this.parts.dust(n.x,n.z,1,this.dirt(t.pos),.9)}}shake(t,e){(!e||e.team===this.team0)&&(this.cam.sh=Math.max(this.cam.sh,t))}needs(t,e){if(t.drunk=Math.max(0,t.drunk-e*.0065),t.trip&&(t.trip.t-=e,nn("tl"+t.team.id,5)&&this.bubble(t,Bh(oe.trip),{pitch:.6}),t.trip.t<=0&&(t.trip.id==="zajici"&&(this.haresHunt=null),t.trip=null,t.pant=4,this.note(t.team,"Dojezd. Fontána pomáhá."))),t.kind==="dog")t.pee=Math.min(1,t.pee+e*.01),t.poo=Math.min(1,t.poo+e*.004);else if(t.kind==="owner"&&t.v>.5&&t.mine){const n=t.a.ph*2|0;if(n!==t.lp&&t.a.mode==="stand"){t.lp=n;const s=this.W.surface(t.pos.x,t.pos.z);t.dist(this.cam.p)<20&&(s==="trava"||s==="listi"?Ve("krokT",{x:t.pos.x,z:t.pos.z,vol:.5}):zr(s==="asfalt"?"krokA":"krokH",{vol:.28,x:t.pos.x,z:t.pos.z}))}}}camera(t){const e=this.cam,n=this.me,s=this.gfx.cam;if(!n)return;const a=this.role==="both",o=n.team,r=n.a.mode==="drag";e.free=Math.max(0,e.free-t);const l=a?Be(n.vx,n.vz):n.sp||0;if(e.free<=0&&!this.paused&&l>.7){const _=a?Math.atan2(o.owner.vx+o.dog.vx,o.owner.vz+o.dog.vz):Math.atan2(n.vx,n.vz),b=Pn(_-e.yaw);Math.abs(b)<2.5&&(e.yaw+=b*(1-Math.exp(-t*Dt(l/3,.25,1.6)*(n.kind==="dog"&&n.run===2?1.9:1.05)))),e.pitch=It(e.pitch,.17,.5,t)}const c=n.a.big;let h=(n.kind==="dog"?n.def.breed?2.7:3.4:3.9)*Li(1,1.55,Dt((c-1)/1.5))+(n.run===2?.9:0)+(r?.8:0),u=(n.kind==="dog"?n.def.breed?.55:.85:1.32)*c;this.ui.portrait&&(h*=1.22);const d=this._t||=gt();if(d.set(n.pos.x,n.pos.y+u+n.air*.9,n.pos.z),a){const _=o.owner.dist(o.dog);d.set((o.owner.pos.x+o.dog.pos.x)/2,(o.owner.pos.y+o.dog.pos.y)/2+1,(o.owner.pos.z+o.dog.pos.z)/2),h=Dt(4.8+_*.75,4.8,15)}this.tug&&(h*=.82),e.t.lerp(d,1-Math.exp(-t*(this.snap?999:13))),e.d=It(e.d,h,this.snap?99:4,t),this.snap=0;const p=Math.cos(e.pitch),x=this._v||=gt();let v=e.d;x.set(-Math.sin(e.yaw)*p,Math.sin(e.pitch),-Math.cos(e.yaw)*p);for(let _=1;_<=6;_++){const b=v*_/6,w=e.t.x+x.x*b,E=e.t.z+x.z*b;if(this.W.near(w,E,.18,this._cl||=[]).some(g=>g.r>.16)){v=Math.max(1.2,b-v/6*1.1);break}}e.dd=It(e.dd||v,v,v<(e.dd||v)?18:3,t),s.position.copy(e.t).addScaledVector(x,e.dd);const m=this.W.height(s.position.x,s.position.z)+.32;if(s.position.y<m&&(s.position.y=m),e.sh=Math.max(0,e.sh-t*.8),e.sh>0){const _=e.sh*e.sh*.5;s.position.x+=Math.sin(this.time*61)*_,s.position.y+=Math.sin(this.time*53)*_,s.position.z+=Math.cos(this.time*57)*_}s.up.set(0,1,0),s.lookAt(e.t),n.drunk>.15&&s.rotateZ(Math.sin(this.time*.9)*.07*n.drunk),n.trip&&s.rotateZ(Math.sin(this.time*1.4)*.08),e.p.copy(s.position);const f=this.gfx.baseFov+Dt((n.run===2?n.v-5:0)/7)*13+(n.run===1?-5:0)+(r?6:0);this.fov=It(this.fov||f,f,6,t),Math.abs(s.fov-this.fov)>.05&&(s.fov=this.fov,s.updateProjectionMatrix()),td(s.position.x,s.position.z,e.yaw),this.fxv.drunk=It(this.fxv.drunk,n.drunk>.12?Dt(n.drunk):0,2,t),this.fxv.trip=It(this.fxv.trip,n.trip?1:0,2,t),this.fxv.dof=[22+e.dd*1.5,130,.82],this.fxv.shExt=17*(c>1.2?1.6:1),this.fxv.fade=It(this.fxv.fade,1,3,t)}seeThrough(t){const e=this.cam,n=this.me,s=this.gfx.cam.position,a=e.t.x-s.x,o=e.t.z-s.z,r=a*a+o*o||1,l=c=>{const h=c.a;if(!h)return;let u=1;if(c!==n&&this.ui.game){const p=c.pos.x-s.x,x=c.pos.z-s.z,v=(p*a+x*o)/r,m=Be(p-a*Dt(v),x-o*Dt(v));v>-.25&&v<.93&&(u=Dt((m-.45)/.55,.1,1)),Be(p,x)<1.1&&(u=Math.min(u,.1))}const d=h.mesh.material.uniforms.uFade;d.value=It(d.value,u,10,t),c.team&&c.kind==="owner"&&(c.team.mug.visible=c.team.mug.visible&&d.value>.4)};for(const c of this.ents)l(c);for(const c of this.npcs)c.a&&l(c)}ambient(t){const e=this.me;if(!nn("amb",.4))return;const n=this.W.poi("hospoda");id(Dt(1-(e.dist(n)-8)/46)),Gs("dech",e.kind==="dog"?Dt(e.tired*1.1-.25)*.8:0,{rate:1.15});const s=this.poops.find(a=>e.dist(a)<5);Gs("mouchy",s?.28:0)}npcStep(t){const e=this.cam.p,n=!this.net||this.net.isHost;for(const s of this.npcs){let a=Be(s.pos.x-e.x,s.pos.z-e.z);n?(a<130||(this.frameN+s.i)%5===0)&&(s.master?this.petStep(s,t*(a<130?1:5)):s.update(t*(a<130?1:5))):this.duel&&this.duel.n===s||this.npcNet(s,t);const o=a<(s.a?88:80);if(o&&!s.a&&nn("mk",.05)?s.make():!o&&s.a&&s.kill(),s.a){const r=(s.pos.x-e.x)*Math.sin(this.cam.yaw)+(s.pos.z-e.z)*Math.cos(this.cam.yaw)<-4,l=r||a>45?4:a>22?2:1;s.a.mesh.visible=!r||a<14,s.type==="hare"&&(s.a.big=It(s.a.big,this.haresHunt&&s.big?3.4:1,3,t)),s.acc=(s.acc||0)+t,(this.frameN+s.i)%l===0&&(s.render(Math.min(s.acc,.12),a<12),s.acc=0)}}for(const s of this.npcs)s.pet&&s.a&&s.pet.a?(s.rope||=new Lh(this.scene,"klasika"),s.a.leashT=s.pet.a.neck(s.lh||=gt()),s.a.tension=.2,Be(s.pos.x-e.x,s.pos.z-e.z)<40&&(s.rope.on=s.down<=0,s.rope.update(t,s.a.hand("R",s.rh||=gt()),s.lh,[]))):s.rope&&!(s.a&&s.pet.a)&&(s.rope.clear(),s.rope=null)}petStep(t,e){const n=t.master,s=Math.sin(n.yaw),a=Math.cos(n.yaw),o=Math.sin(this.time*.4+t.i)*.9;if(t.t+=e,t.down>0){t.down-=e;return}const r=Be(t.pos.x-n.pos.x,t.pos.z-n.pos.z);t.go(n.pos.x+s*1.3+a*o,n.pos.z+a*1.3-s*o,Dt(n.v+r*.9-.6,.3,5),e,.35),t.pos.x+=Math.sin(t.yaw)*t.v*e,t.pos.z+=Math.cos(t.yaw)*t.v*e,r>9&&t.pos.set(n.pos.x-s,0,n.pos.z-a),this.W.collide(t.pos,.22),t.pos.y=this.W.height(t.pos.x,t.pos.z)}}const yx=ec.prototype.setLeash;Object.assign(ec.prototype,Ci,kl,bx,{leash0:yx});const Oe=(i,t)=>{const e=document.createElement("template");e.innerHTML=i.trim();const n=e.content.firstChild;return t&&t.append(n),n},Ee=i=>String(i).replace(/[<>&"]/g,t=>({"<":"&lt;",">":"&gt;","&":"&amp;",'"':"&quot;"})[t]),Wn=(i,t=0,e=1)=>Math.max(t,Math.min(e,i)),Vs=[...Ku,...Tl];class Sx{constructor(){this.root=document.getElementById("ui"),this.in={x:0,y:0,m1:0,edge1:!1,x2:0,y2:0,run:!1,act:!1,dx:0,dy:0},this.keys={},this.labs=[],this.v=new W,this.th={};const t=this.root;this.lab=Oe("<div id=lab></div>",t),this.hud=Oe('<div class=hide><div id=map><canvas width=184 height=184></canvas><i></i></div><div id=mon class=cut><span></span><small></small></div><div id=why></div><div id=mis class=cut></div><div id=top><button data-k=swap title="Prohodit role">🔄</button><button data-k=atlas title="Nálezy">📖</button><button data-k=menu title="Menu">☰</button></div><div id=st></div><div id=ghost class="stick on"><i></i></div><div id=ghost2 class="stick on hide"><i></i></div><div class=stick id=s1><i></i></div><div class=stick id=s2><i></i></div><div id=nose class=hide><svg viewBox="-27 -20 54 40"><path d="M0 -19 L13 9 L0 3 L-13 9Z" fill="#ffb01f" stroke="#24150d" stroke-width="3" stroke-linejoin="round"/></svg>ČUMÁK</div><div id=bts></div></div>',t);const e=n=>this.hud.querySelector(n);this.map=e("#map canvas").getContext("2d"),this.el={mon:e("#mon"),why:e("#why"),mis:e("#mis"),st:e("#st"),s1:e("#s1"),s2:e("#s2"),gh:e("#ghost"),gh2:e("#ghost2"),nose:e("#nose"),bts:e("#bts")},e("#top").addEventListener("click",n=>{const s=n.target.closest("button")?.dataset.k;s&&(Ye("klik"),this[s+"P"]())}),this.pointers(),this.keyboard(),this.size(),addEventListener("resize",()=>this.size()),this.bars()}size(){this.W=innerWidth,this.H=innerHeight,this.portrait=this.H>this.W,document.documentElement.classList.toggle("port",this.portrait),document.documentElement.classList.toggle("low",!this.portrait&&this.H<345),this.barCheck&&this.barCheck(),this.game&&this.role(this.game.role)}pointers(){const t=document.getElementById("c"),e=this.in,n=this.pt=new Map,s=(r,l,c)=>{const h=r.x-r.x0,u=r.y-r.y0,d=Math.hypot(h,u),p=52,x=Math.min(1,d/p);e["x"+c]=d?h/d*x:0,e["y"+c]=d?-u/d*x:0,l.querySelector("i").style.transform=`translate3d(${h*Math.min(1,p/(d||1))}px,${u*Math.min(1,p/(d||1))}px,0)`;const v=d>p*1.45;return l.classList.toggle("edge",v&&this.game?.role==="both"),v},a=(r,l)=>{r.x0=r.x,r.y0=r.y,l.style.left=r.x+"px",l.style.top=r.y+"px",l.classList.add("on"),l.querySelector("i").style.transform="none",(l===this.el.s2?this.el.gh2:this.el.gh).classList.add("hide")};t.addEventListener("pointerdown",r=>{if(!this.game||this.game.paused)return;const l=this.game.role==="both",c={x:r.clientX,y:r.clientY,id:r.pointerId};if(r.pointerType==="mouse")if(c.k="look",c.mouse=1,document.pointerLockElement!==t&&t.requestPointerLock&&!l)try{const h=t.requestPointerLock();h&&h.catch&&h.catch(()=>{})}catch{}else document.pointerLockElement===t&&this.press(this.game.lt.gun&&this.game.role!=="dog"?"gun":"act");else r.clientX<this.W*(l?.5:.46)&&![...n.values()].some(h=>h.k==="s1")?(c.k="s1",a(c,this.el.s1)):l&&![...n.values()].some(h=>h.k==="s2")?(c.k="s2",a(c,this.el.s2)):c.k="look";n.set(r.pointerId,c);try{t.setPointerCapture(r.pointerId)}catch{}r.preventDefault()}),addEventListener("pointermove",r=>{if(document.pointerLockElement===t){e.dx+=r.movementX*.55,e.dy+=r.movementY*.55;return}const l=n.get(r.pointerId);if(!l)return;const c=l.x,h=l.y;l.x=r.clientX,l.y=r.clientY,l.k==="look"?(e.dx+=(l.x-c)*(l.mouse?.8:1.15),e.dy+=(l.y-h)*(l.mouse?.8:1)):l.k==="s1"?(e.edge1=s(l,this.el.s1,""),e.m1=Math.hypot(e.x,e.y)):e.run=s(l,this.el.s2,"2")});const o=r=>{document.pointerLockElement===t&&(this.release("gun"),this.release("act"));const l=n.get(r.pointerId);l&&(n.delete(r.pointerId),l.k==="s1"&&(e.x=e.y=e.m1=0,e.edge1=!1,this.el.s1.classList.remove("on")),l.k==="s2"&&(e.x2=e.y2=0,e.run=!1,this.el.s2.classList.remove("on")))};addEventListener("pointerup",o),addEventListener("pointercancel",o),addEventListener("contextmenu",r=>r.preventDefault()),document.addEventListener("gesturestart",r=>r.preventDefault()),document.addEventListener("touchmove",r=>{r.target.closest(".list,.tabs,#swipe")||r.preventDefault()},{passive:!1})}keyboard(){const t={KeyE:"act",Enter:"act",KeyQ:"cink",KeyF:"leash",KeyR:"poop",KeyC:"pee",KeyG:"gun",KeyX:"rocket",KeyB:"bark",Space:"run",ShiftLeft:"run"},e=()=>{const n=this.keys,s=this.in,a=(n.KeyD||n.ArrowRight?1:0)-(n.KeyA||n.ArrowLeft?1:0),o=(n.KeyW||n.ArrowUp?1:0)-(n.KeyS||n.ArrowDown?1:0);this.game?.role==="both"?(s.x=(n.KeyD?1:0)-(n.KeyA?1:0),s.y=(n.KeyW?1:0)-(n.KeyS?1:0),s.x2=(n.ArrowRight?1:0)-(n.ArrowLeft?1:0),s.y2=(n.ArrowUp?1:0)-(n.ArrowDown?1:0)):(s.x=a,s.y=o),s.m1=Math.hypot(s.x,s.y)};addEventListener("keydown",n=>{if(n.target.tagName==="INPUT"||n.repeat)return;this.keys[n.code]=1,e(),n.code==="Tab"&&(n.preventDefault(),this.swapP()),n.code==="Escape"&&this.close();let s=t[n.code];s==="cink"&&this.game?.role==="dog"&&(s="bark"),s&&this.game&&!this.game.paused&&(n.preventDefault(),this.press(s))}),addEventListener("keyup",n=>{delete this.keys[n.code],e();let s=t[n.code];s==="cink"&&this.game?.role==="dog"&&(s="bark"),s&&this.release(s)}),addEventListener("blur",()=>{this.keys={},e(),this.release("run"),this.release("act"),this.release("leash"),this.release("gun")})}press(t){const e=this.game;if(!e||e.paused)return;const n=e.team0,s=this.in;if(this.b?.[t]?.classList.add("dn"),navigator.vibrate)try{navigator.vibrate(8)}catch{}t==="run"&&(e.role!=="owner"&&n.dog.run===2&&e.tap(n.dog),s.run=!0),t==="act"&&(s.act=!0,e.act()),t==="cink"&&e.cink(n),t==="bark"&&e.bark(n.dog),t==="pee"&&e.peeStart(n.dog),t==="poop"&&e.poop(n.dog),t==="rocket"&&e.rocket(n.dog),t==="gun"&&(this.fire=1),t==="leash"&&(this.lt=performance.now(),this.ld=1)}release(t){const e=this.game;this.b?.[t]?.classList.remove("dn"),e&&(t==="run"&&(this.in.run=!1),t==="act"&&(this.in.act=!1),t==="pee"&&e.team0&&e.role!=="owner"&&e.peeEnd(e.team0.dog),t==="gun"&&(this.fire=0),t==="leash"&&this.ld&&(this.ld=0,performance.now()-this.lt<260&&!e.paused&&e.toggle(e.team0)))}bars(){const t=document.documentElement,e=navigator.userAgent,n=/iPhone|iPod/.test(e),s=navigator.standalone||matchMedia("(display-mode: standalone)").matches||matchMedia("(display-mode: fullscreen)").matches,a=t.requestFullscreen||t.webkitRequestFullscreen;if(s)return;if(!n){a&&(this.goFull=()=>{if(!(document.fullscreenElement||document.webkitFullscreenElement||!matchMedia("(pointer:coarse)").matches))try{const x=a.call(t,{navigationUI:"hide"});x&&x.then&&x.then(()=>{try{const v=screen.orientation&&screen.orientation.lock&&screen.orientation.lock("landscape");v&&v.catch&&v.catch(()=>{})}catch{}}).catch(()=>{})}catch{}});return}t.classList.add("scr");const o=Math.min(screen.width,screen.height),r=()=>innerHeight>innerWidth||innerHeight>=o-26,l=Oe('<button class=hide title="Schovat lištu">⛶</button>');this.hud.querySelector("#top").prepend(l);let c=0,h=!1,u=0;const d=()=>{this.sw&&(this.sw.remove(),this.sw=null),clearInterval(u)},p=()=>{if(this.sw||r())return;scrollTo(0,0),c=innerHeight;const x=this.sw=Oe("<div id=swipe><div class=sk><i>👆</i><b>Přejeď prstem nahoru</b><p>Lišta Safari zmizí a park bude přes celej displej.</p><button>Hrát s lištou</button><small>Napořád bez lišty: Sdílet, Přidat na plochu a hraj z ikony.</small></div></div>",document.body);x.querySelector("button").onclick=()=>{h=!0,d(),this.barCheck()};let v=0;u=setInterval(()=>{r()||innerHeight-c>24?(d(),this.barCheck()):scrollY>120&&++v>14&&(h=!0,d(),this.barCheck(),this.toast("Safari lištu nepustí. Sdílet, Přidat na plochu."))},90)};l.onclick=()=>p(),this.barCheck=()=>{const x=r();x&&d();{const v=!!(x||c&&innerHeight-c>24);l.classList.toggle("hide",v),t.classList.toggle("bb",!v)}!x&&!h&&!this.sw&&!(c&&innerHeight-c>24)&&(c?h=!0:p())},setTimeout(()=>this.barCheck(),60),window.visualViewport&&visualViewport.addEventListener("resize",()=>{this.size(),this.gfx&&this.gfx.resize()})}role(t){if(!this.game)return;const n=this.portrait,s=this.el.bts;s.innerHTML="",s.className=t,this.b={};const a=(r,l,c,h,u,d)=>{const p=Oe(`<button class="bt ${l}" style="right:calc(${u}px + var(--sar));bottom:calc(${d}px + var(--sab))"><e>${c}</e><s>${h}</s></button>`,s);p.addEventListener("pointerdown",v=>{v.preventDefault(),v.stopPropagation();try{p.setPointerCapture(v.pointerId)}catch{}this.press(r)});const x=()=>this.release(r);return p.addEventListener("pointerup",x),p.addEventListener("pointercancel",x),this.b[r]=p,p},o=n?34:14;if(this.el.gh2.classList.toggle("hide",t!=="both"),t==="both"){const r=this.W/2-30,l=n?176:14;a("act","mid","🍺","AKCE",r-9,l),a("cink","sm","🥂","CINK",r-80,l+6),a("leash","sm","🪢","PUSTIT",r+80,l+6),a("bark","sm","📢","HAF",r-40,l+88),a("pee","sm","💦","ČŮRAT",r+40,l+88)}else if(t==="owner")a("act","big","🍺","NAPÍT SE",18,o),a("run","mid","👟","BĚŽ",122,o-2),a("cink","mid","🥂","CINK",22,o+104),a("leash","mid","🪢","PUSTIT",110,o+86),a("gun","mid hide","🔫","PAL",194,o+62);else{const r=a("run","big","🐾","BĚŽ",18,o);Oe("<div id=beat></div>",r),a("act","mid","👃","ČMUCHAT",122,o-2),a("bark","mid","📢","HAF",22,o+104),a("pee","sm","💦","ČŮRAT",112,o+90),a("poop","sm","💩","KADIT",178,o+62),a("rocket","sm hide","🚀","RAKETA",104,o+158)}this.beat=document.getElementById("beat"),this.el.s2.classList.toggle("hide",t!=="both")}act(t,e){const n=this.b;if(!n||!n.act)return;const s=(o,r,l)=>{o._e!==r&&(o.children[0].textContent=o._e=r),o._s!==l&&(o.children[1].textContent=o._s=l)};t&&s(n.act,t.i,t.n),n.act.classList.toggle("hl",!!t&&!["NAPÍT SE","ČMUCHAT"].includes(t.n)),n.leash&&(n.leash.style.opacity=e.leash?1:.4,s(n.leash,e.leash==="Pustit"?"🪢":"🔗",(e.leash||"DALEKO").toUpperCase())),n.cink&&n.cink.classList.toggle("hl",e.call);const a=(o,r)=>{let l=o.querySelector("n");l||(l=Oe("<n></n>",o)),r=Math.ceil(r),l._n!==r&&(l.textContent=l._n=r)};n.gun&&(n.gun.classList.toggle("hide",!e.gun),e.gun&&a(n.gun,e.gun[1])),n.rocket&&(n.rocket.classList.toggle("hide",e.rocket===null),e.rocket!==null&&a(n.rocket,e.rocket))}stats(t,e,n){const s=[],a=e.dog,o=(l,c,h,u)=>s.push(`<div class="m${u?" hot":""}">${l}<u><i style="transform:scaleX(${Wn(c).toFixed(2)});background:${h}"></i></u></div>`);n.role!=="dog"&&o("🍺",e.beer,"#ffb01f",e.beer<.15),n.role!=="owner"&&(o("👅",1-a.tired,"#ff7f9a",a.tired>.75),o("💦",a.pee,"#ffe14a",a.pee>.9),o("💩",a.poo,"#b57a45",a.poo>.9)),a.fat>.04&&o("🌭",a.fat/1.6,"#ff9db0"),t.drunk>.06&&o("🥴",t.drunk,"#a6e05a");const r=s.join("");r!==this._st&&(this.el.st.innerHTML=this._st=r)}nose(t){const e=this.el.nose;e.classList.toggle("hide",!t),t&&(e.firstChild.style.transform=`rotate(${(-t.a*57.3).toFixed(0)}deg) scale(${(.7+t.k*.6).toFixed(2)})`,e.classList.toggle("near",t.near))}money(t,e,n){const s=this.el.mon;if(s.children[0].textContent=t.toLocaleString("cs-CZ")+" Kč",s.children[1].textContent=this.game?.team0?.pub?"hospoda je tvoje":`hospoda ${Math.min(100,Math.floor(t/_a*100))} %`,e&&(s.classList.remove("up"),s.offsetWidth,s.classList.add("up"),n)){const a=Oe(`<span>${Ee(n)} <b>${e>0?"+":""}${e}</b></span>`,this.el.why);for(setTimeout(()=>a.remove(),2e3);this.el.why.children.length>3;)this.el.why.firstChild.remove()}}mission(t,e,n){const s=this.el.mis;s.className="cut",s.classList.toggle("hide",!t),s.innerHTML=Ee(t)+(n?` <b>${n}</b>`:""),s.style.animation="none",s.offsetWidth,s.style.animation=""}done(t){const e=this.el.mis;e.className="cut ok",e.textContent="Hotovo!"+(t?` +${t} Kč`:""),e.style.animation="none",e.offsetWidth,e.style.animation=""}toast(t){this.to&&this.to.remove();const e=this.to=Oe(`<div id=toast class="cut"><div class=pp>${Ee(t)}</div></div>`,this.root);clearTimeout(this.tt),this.tt=setTimeout(()=>e.remove(),2400)}bubble(t,e,n={}){const s=this.labs.find(r=>r.e===t&&r.b);if(s){if(s.pri&&!n.force)return;s.el.remove(),this.labs.splice(this.labs.indexOf(s),1)}const a=this.labs.filter(r=>r.b);if(a.length>5){const r=a[0];r.el.remove(),this.labs.splice(this.labs.indexOf(r),1)}const o=Oe(`<div class="bub${n.q?" q":""}"><span>${Ee(e)}</span></div>`,this.lab);this.labs.push({el:o,e:t,b:1,t:n.q?.9:1.5+e.length*.055,pri:n.force,w:o.offsetWidth,h:o.offsetHeight})}pop(t,e,n="#fff"){const s=this.labs.filter(o=>!o.b);s.length>7&&(s[0].el.remove(),this.labs.splice(this.labs.indexOf(s[0]),1));const a=Oe(`<div class=pop style="color:${n}"><span>${Ee(t)}</span></div>`,this.lab);this.labs.push({el:a,p:new W(e.x,e.y,e.z),t:1.15,w:a.offsetWidth,h:20})}labels(t,e){const n=this.v,s=this.W,a=this.H;this._hd||=new W;for(let o=this.labs.length-1;o>=0;o--){const r=this.labs[o];if(r.t-=t,r.t<=0||r.e&&!r.e.a){r.el.remove(),this.labs.splice(o,1);continue}r.e?r.e.a.headTop(n):n.copy(r.p);const c=n.distanceTo(e.position);n.project(e);const h=n.z>1||Math.abs(n.x)>1.25||Math.abs(n.y)>1.35;if(h!==r.off&&(r.off=h,r.el.style.visibility=h?"hidden":""),!h){const u=r.b?Wn(7/c,.62,1):Wn(8/c,.6,1.1),d=Wn((n.x*.5+.5)*s,r.w*.5+4,s-r.w*.5-4),p=Math.max(r.h+8,(-n.y*.5+.5)*a);r.el.style.transform=`translate3d(${(d-r.w/2).toFixed(1)}px,${(p-r.h-6).toFixed(1)}px,0) scale(${u.toFixed(2)})`}}}err(t){if(this.er)return;const e=this.er=Oe(`<div id=err>${Ee("CHYBA (vyfoť mi to): "+(t.message||t)+`
`+String(t.stack||"").split(`
`).slice(0,4).join(`
`).replace(/https?:\/\/[^\s)]*\//g,""))}</div>`,this.root);e.onclick=()=>e.remove()}names(t){const e=this.nms||=new Map,n=this.v,s=this.gfx.cam;for(const[a,o]of e)(!a.a||!t.net||!t.ents.includes(a))&&(o.remove(),e.delete(a));if(t.net)for(const a of t.ents){const o=t.nameOf(a);let r=e.get(a);if(!o){r&&(r.remove(),e.delete(a));continue}r||(r=Oe("<div class=nm></div>",this.lab),e.set(a,r)),r._t!==o&&(r.textContent=r._t=o),a.a.headTop(n),n.y+=.1;const l=n.distanceTo(s.position);n.project(s);const c=n.z>1||Math.abs(n.x)>1.1||Math.abs(n.y)>1.1||l>80;r.style.visibility=c?"hidden":"",c||(r.style.transform=`translate3d(${((n.x*.5+.5)*this.W).toFixed(1)}px,${((-n.y*.5+.5)*this.H).toFixed(1)}px,0) translate(-50%,-100%) scale(${Wn(9/l,.7,1).toFixed(2)})`)}}tug(t){if(this.tg&&this.tg.remove(),this.tg=null,t){this.tg=Oe(`<div id=tug><p>${t.foe?"PŘETAHUJ! Drž a pouštěj":"DRŽ A POUŠTĚJ, ať je vodítko v zeleným"}</p><div class=b><div class=z></div><div class=n></div></div><div class=p><i></i></div></div>`,this.root);const e=this.tg;this.tq={z:e.querySelector(".z"),n:e.querySelector(".n"),p:e.querySelector(".p i"),w:e.querySelector(".b").clientWidth}}}trip(t){const e=Oe(`<div id=trip><span>${Ee(t)}</span></div>`,this.root);setTimeout(()=>e.remove(),3e3)}count(t){this.cn&&this.cn.remove(),this.cn=Oe(`<div id=cnt><span>${t}</span></div>`,this.root);const e=this.cn;setTimeout(()=>e.remove(),820)}duel(t,e){if(this.dl&&this.dl.remove(),this.dl=null,document.documentElement.classList.toggle("duel",!!t),t){const n={eat:["Snědeno","Ťukej ŽER co nejrychlejc!"],sumo:["U kraje","Vytlač ho z kruhu. Rozjeď se a narvi to do něj!"],race:["Do hospody","Kdo je dřív v hospodě, bere ji!"]}[t.kind];this.dl=Oe(`<div id=duel><div>${t.kind==="sumo"?Ee(e.name):"TY"}<u><i style="transform:scaleX(0)"></i></u></div><div>${t.kind==="sumo"?"TY":Ee(e.name)}<u><i style="transform:scaleX(0)"></i></u></div></div>`,this.root),this.toast(n[1])}}duelBar(t,e){if(!this.dl)return;const n=this.dl.querySelectorAll("i");n[0].style.transform=`scaleX(${Wn(t).toFixed(3)})`,n[1].style.transform=`scaleX(${Wn(e).toFixed(3)})`}find(t,e,n,s){this.fc&&this.fc.remove();const a=this.fc=Oe(`<div id=find><div class="in cut"><img src="${this.thumb("f:"+t[0])}">${n?"<em>NOVÝ</em>":""}<div class=t style="background:${To[t[3]][1]}">${To[t[3]][0]}</div><h3>${Ee(t[1])}</h3><p>${Ee(t[7])}</p><b>${e} Kč</b></div></div>`,this.root);setTimeout(()=>a.remove(),3300)}tag(t,e){const n=Oe(`<div id=find><div class="in cut"><div style="font-size:74px;line-height:1;margin-top:-34px">🏅</div><h3>${Ee(t.name)} poražen</h3><p>Zlatá známka ${e} ze 3. ${e<3?"Ještě to neber osobně, zbytek čeká.":"Teď už jen peníze a hospoda je tvoje."}</p></div></div>`,this.root);setTimeout(()=>n.remove(),4200)}win(t){this.panel("Hospoda je tvoje!",'<div style="text-align:center;padding:14px 10px"><div style="font-size:84px">🍻</div><p style="font-size:18px;line-height:1.3;margin:10px 0">Pivo máš od teď navždy zdarma.<br>Pes má vlastní barovou stoličku.<br>Lahváče u vchodu nejsou uklizený, ale to nejsou nikdy.</p></div>',["Na zdraví",()=>this.close()])}thumb(t){if(this.th[t])return this.th[t];const[e,n]=t.split(":");let s;return e==="f"?s=sd(us.find(a=>a[0]===n)):e==="g"?s=new ye(Pl(n),De({ns:"20."})):s=Yn(n),e==="g"&&(s.rotation.y=-1.15),this.th[t]=this.gfx.thumb(s)}close(){this.pn&&(this.pn.remove(),this.pn=null)}panel(t,e,n,s){if(this.close(),document.exitPointerLock)try{document.exitPointerLock()}catch{}const a=this.game,o=this.pn=Oe(`<div class=pan><div class=box><header><span>${Ee(t)}</span><small>${a&&a.team0?a.team0.money.toLocaleString("cs-CZ")+" Kč":""}</small><button data-x>✕</button></header>${s?"<div class=tabs></div>":""}<div class=list>${e}</div></div></div>`,this.root);if(o.addEventListener("pointerdown",r=>{r.target===o&&this.close()}),o.querySelector("[data-x]").onclick=()=>{Ye("klik"),this.close()},n){const r=Oe(`<button class="go ok" style="justify-self:center;margin:4px 0 8px;padding:14px 34px 11px;font-size:19px">${n[0]}</button>`,o.querySelector(".list"));r.onclick=n[1]}return o}shop(t,e){const n={food:"Žrádlo",leash:"Vodítka",up:"Vylepšení",gun:"Kanóny",sell:"Prodat",pub:"Koupit hospodu"},s=e==="hospoda"?["food","sell","gun","pub"]:e==="voditka"?["leash","up","gun","sell"]:["food","sell","up"];let a=this.lastTab&&s.includes(this.lastTab)?this.lastTab:s[0];const o=this.panel({hospoda:"Hospoda Parukářka",voditka:"Vodítka a výzbroj",parky:"Párky u Milana",parky2:"Párky u louky"}[e]||"Krám","",null,1),r=o.querySelector(".tabs"),l=o.querySelector(".list"),c=t.team0,h=(m,f,_,b="")=>`<button class="go ${b}" data-b="${f}" data-i="${_}">${m}</button>`,u=(m,f,_,b)=>`<div class=it>${m}<div><h4>${Ee(f)}</h4><p>${Ee(_)}</p></div>${b}</div>`,d=m=>`<img src="${this.thumb(m)}" alt="">`,p=m=>`<e>${m}</e>`,x=m=>c.money<m?"no":"",v=()=>{o.querySelector("header small").textContent=c.money.toLocaleString("cs-CZ")+" Kč",r.innerHTML=s.map(f=>`<button data-t=${f} class="${f===a?"on":""}">${n[f]}${f==="sell"&&c.bag.length?" ("+c.bag.length+")":""}</button>`).join("");let m="";if(a==="food"&&(m=ju.map(f=>u(f.id==="pivo"?p("🍺"):f.id==="kafe"?p("☕"):d("i:"+({psipivo:"miska",rizek:"steak"}[f.id]||f.id)),f.n+(c.inv[f.id]?` (máš ${c.inv[f.id]})`:""),f.t,h((c.pub&&f.id==="pivo"?0:f.p)+" Kč","food",f.id,x(f.p)))).join("")),a==="leash"&&(m=Object.entries(bs).map(([f,_])=>u(p({klasika:"🦮",flexi:"🧵",guma:"🪀",buty:"🌭",svetylka:"🎄",hadice:"🍺",kotva:"⚓",bluetooth:"📶",papir:"🧻"}[f]),_.name,`${_.txt} Dosah ${String(_.len).replace(".",",")} m.`,c.lt===f?h("Mám","x",f,"ok"):(c.own||{klasika:1})[f]?h("Vzít","leash",f):h(_.price+" Kč","leash",f,x(_.price)))).join("")),a==="up"&&(m=Zu.map(f=>{const _=c.ups[f.id]||0;return u(p({cumak:"👃",drapy:"🐾",plice:"🫁",tuplak:"🍻",boty:"👟"}[f.id]),f.n+(_?` ${_}/${f.p.length}`:""),f.t,_>=f.p.length?h("Max","x","","ok"):h(f.p[_]+" Kč","up",f.id,x(f.p[_])))}).join("")),a==="gun"&&(m=Eo.map(f=>{const _=c.guns[f.id],b=Math.ceil(c.ammo[f.id]||0);return u(d("g:"+f.id),f.n+(_?` (${b})`:""),f.t,_?`<div style="display:grid;gap:7px">${f.w==="o"?h(c.gun===f.id?"Schovat":"Vytáhnout","eq",f.id,c.gun===f.id?"ok":""):""}${f.ap?h(`+${f.a} za ${f.ap}`,"gun",f.id,x(f.ap)):""}</div>`:h(f.p+" Kč","gun",f.id,x(f.p)))}).join("")),a==="sell"){const f=c.bag.reduce((_,b)=>_+b[1],0);m=c.bag.length?`<div style="text-align:center">${h(`Prodat všechno za ${f} Kč`,"sell","","ok")}</div>`+c.bag.slice().reverse().map(_=>{const b=us.find(w=>w[0]===_[0]);return u(d("f:"+_[0]),b[1],b[7],`<b>${_[1]} Kč</b>`)}).join(""):'<p style="text-align:center;padding:26px 10px;font-size:16px;line-height:1.35">Nic nemáš.<br>Pusť psa čmuchat, vykopej něco a zatáhni.</p>'}if(a==="pub"){const f=(c.tags||[]).length;m=`<div style="text-align:center;padding:8px 6px 12px"><div style="font-size:64px;line-height:1.1">🍻</div><p style="font-size:16.5px;line-height:1.32;margin:6px 0 14px">${c.pub?"Už je tvoje. Pivo za nula.":`Hospoda stojí ${_a.toLocaleString("cs-CZ")} Kč a tři zlatý známky od psích alfáků.<br>Známky ${f} ze 3, peníze ${Math.min(100,Math.floor(c.money/_a*100))} %.`}</p>${c.pub?"":h("Koupit hospodu","pub","",f<3||c.money<_a?"no":"ok")}</div>`}l.innerHTML=m};r.onclick=m=>{const f=m.target.closest("button")?.dataset.t;f&&(this.lastTab=a=f,Ye("klik"),v(),l.scrollTop=0)},l.onclick=m=>{const f=m.target.closest("[data-b]");if(f&&f.dataset.b!=="x"){const _=l.scrollTop;t.buy(f.dataset.b,f.dataset.i),this.pn===o&&(v(),l.scrollTop=_)}},v()}league(t){const e=t.team0,n=e.lg||0;let s=50;const o=this.panel("Psí liga","",null).querySelector(".list"),r=()=>{o.innerHTML=`<div style="text-align:center;font-size:15px;line-height:1.3">Přetahovaná o buřta. Kdo přetáhne, bere dvojnásobek sázky a prémii.<div style="display:flex;gap:7px;justify-content:center;margin:10px 0 2px">${[20,50,100,250].map(l=>`<button class="go ${l===s?"ok":e.money<l?"no":""}" data-s=${l}>${l} Kč</button>`).join("")}</div></div>`+Ju.map((l,c)=>`<div class=it style="${c>n?"opacity:.45":""}"><e>${c<n?"🏆":c===n?"🐶":"🔒"}</e><div><h4>${c+1}. ${Ee(l[1])}</h4><p>Prémie ${l[2]} Kč${c>n?", nejdřív poraz předchozího":""}</p></div>${c<=n?`<button class="go ${e.money<s?"no":""}" data-l=${c}>Zápas</button>`:""}</div>`).join("")};o.onclick=l=>{const c=l.target.closest("[data-s]"),h=l.target.closest("[data-l]");if(c&&(s=+c.dataset.s,Ye("klik"),r()),h){if(e.money<s)return this.toast("Na sázku nemáš");this.close(),t.league(+h.dataset.l,s)}},r()}atlasP(){const t=this.game.team0,e=Object.keys(t.got).length;this.panel(`Nálezy ${e} z ${us.length}`,`<div class=grid>${us.map(n=>`<div class="cell${t.got[n[0]]?"":" no"}" style="border-bottom:4px solid ${To[n[3]][1]}"><img src="${this.thumb("f:"+n[0])}">${t.got[n[0]]?Ee(n[1])+(t.got[n[0]]>1?" ×"+t.got[n[0]]:""):"???"}</div>`).join("")}</div>`)}swapP(){const t=this.game;if(!(!t||t.paused||t.duel||t.tug)){if(t.net&&t.team0.mate||t.net&&t.info.mate){t.send({k:"ev",t:"swap"}),this.toast("Ptám se partnera na výměnu");return}t.setRole({owner:"dog",dog:"both",both:"owner"}[t.role]),t.snap=0,this.toast({owner:"Teď jsi páníček, pes je robot",dog:"Teď jsi pes, páníček je robot",both:"Hraješ oba. Levej palec páníček, pravej pes"}[t.role]),t.net&&(t.info.r=t.role,t.net.setMe(t.info)),this.mission(t.mText(),0,"")}}askSwap(t){return this.panel("Výměna rolí",`<p style="text-align:center;font-size:18px;padding:12px">${Ee(t)} si chce prohodit role.</p>`,["Jasně",()=>{this.close(),this.game.send({k:"ev",t:"swapok",r:this.game.role}),this.game.swapSeats()}])}menuP(){const t=this.game,e=ds.on,n=this.panel("Pauza na pivo",`<div class=it><e>${e?"🔊":"🔇"}</e><div><h4>Zvuk</h4></div><button class="go ${e?"ok":"no"}" data-a=snd>${e?"Zapnutej":"Vypnutej"}</button></div><div class=it><e>🌇</e><div><h4>Denní doba</h4></div><div style="display:flex;gap:6px">${[["zlata","🌇"],["den","☀️"],["noc","🌙"]].map(([s,a])=>`<button class="go ${this.gfx.tod===s?"ok":""}" data-d=${s} style="padding:9px 12px">${a}</button>`).join("")}</div></div><div class=it><e>👥</e><div><h4>Parta${t.net?" "+Ee(t.net.room):""}</h4><p>${t.net?(t.net.peers.size?"S tebou: "+[...t.net.peers.values()].map(s=>Ee(s.me.n)).join(", "):"Zatím nikdo")+". Max 6 lidí, 3 dvojice. Peníze a postup máte společný.":"Pozvi kámoše odkazem. Max 6 lidí ve 3 dvojicích, společný peníze."}</p></div><button class=go data-a=inv>Pozvat</button></div><div class=it><e>👕</e><div><h4>Převlíct</h4><p>Outfity páníčka a psa</p></div><div style="display:flex;gap:6px"><button class=go data-a=oo>🧍</button><button class=go data-a=od>🐕</button></div></div><div class=it><e>🏠</e><div><h4>Zpátky na začátek louky</h4></div><button class=go data-a=home>Šup</button></div><div class=it><e>🚪</e><div><h4>Hlavní menu</h4><p>Hra se ukládá sama</p></div><button class=go data-a=quit>Odejít</button></div><p style="font-size:12px;text-align:center;font-weight:700;margin:4px 8px 0">Výkon: ${Math.round(this.gfx.fps||0)} fps, rozlišení ${Math.round((this.gfx.scaleK||1)*100)} %, kvalita ${hi.tier??hi.t??hi.l??"?"}, verze 12-25 17:40</p><p style="font-size:11px;line-height:1.35;opacity:.7;text-align:center;font-weight:600;margin:6px 8px">Mapa © přispěvatelé OpenStreetMap (ODbL). Terén, výšky a ortofoto © ČÚZK (CC BY 4.0), upraveno. Pohyby postav Microsoft Rocketbox (MIT). Zvuky z Freesound (CC0) přes ESC-50. Písmo Grandstander (OFL). Engine three.js. Postavy, psi a příběhy jsou kreslená nadsázka.</p>`);n.querySelector(".list").onclick=s=>{const a=s.target.closest("[data-a]")?.dataset.a,o=s.target.closest("[data-d]")?.dataset.d;if(o&&(this.onTime(o),this.menuP()),a==="snd"&&(Qu(!e),this.menuP()),a==="inv"&&this.invite(),a==="home"&&(this.close(),t.place(t.team0),t.snap=1),a==="quit"&&(location.href=location.pathname),a==="oo"||a==="od"){const r=t.team0,l=a==="oo"?"ol":"dl";r[l]++,t.recast(r),t.net&&(t.info[l]=r[l],t.net.setMe(t.info)),Ye("svist")}}}async invite(){const t=this.onInvite();try{if(navigator.share&&matchMedia("(pointer:coarse)").matches){await navigator.share({title:"Na vodítku",text:"Pojď na Parukářku. Jeden drží vodítko, druhej je pes.",url:t});return}}catch(e){if(e.name==="AbortError")return}try{await navigator.clipboard.writeText(t),this.toast("Odkaz zkopírovanej, pošli ho kámošům")}catch{this.panel("Odkaz pro partu",`<input value="${Ee(t)}" readonly style="width:100%;padding:14px;background:#fff8e6;border-radius:12px;user-select:text;-webkit-user-select:text" onclick="this.select()">`)}}party(t){const e=t.net.peers.size;this.pc!==e&&(this.pc=e,this.toast(e?`V parku je vás ${e+1}`:"Čekáš na partu"))}drawMap(t,e){const n=this.map,s=t.me,a=184,o=1.05,r=92;n.save(),n.clearRect(0,0,a,a),n.beginPath(),n.arc(r,r,r,0,7),n.clip(),n.fillStyle="#9cbb62",n.fillRect(0,0,a,a),n.translate(r,r),n.rotate(t.cam.yaw-Math.PI),n.scale(o,o),n.translate(-s.pos.x,-s.pos.z),n.drawImage(e,-360,-240,860,480);const l=(h,u,d,p,x)=>{n.beginPath(),n.arc(h,u,d,0,7),n.fillStyle=p,n.fill(),x&&(n.lineWidth=1.6,n.strokeStyle=x,n.stroke())};for(const h of t.poops)l(h.pos.x,h.pos.z,2.2,"#6b3f1a");for(const h of t.npcs)h.type==="boss"?l(h.pos.x,h.pos.z,6,h.beat?"#bbb":"#ffd23e","#24150d"):h.type==="vendor"?l(h.pos.x,h.pos.z,5,"#e5402c","#fff"):h.type==="bookie"?l(h.pos.x,h.pos.z,5,"#9b3bdf","#fff"):h.type==="fet"&&l(h.pos.x,h.pos.z,3.4,"#7be04a","#24150d");const c=t.W.poi("hospoda");l(c.x,c.z,7,"#ffb01f","#24150d");for(const h of t.teams)for(const u of[h.owner,h.dog])l(u.pos.x,u.pos.z,u===s?5:4,h===t.team0?u.kind==="dog"?"#ff7f3a":"#fff":"#58c8ff","#24150d");if(t.goal){let h=t.goal.x-s.pos.x,u=t.goal.z-s.pos.z;const d=Math.hypot(h,u),p=78/o;d>p&&(h*=p/d,u*=p/d),l(s.pos.x+h,s.pos.z+u,6.5,"#e5402c","#fff")}n.restore()}frame(t,e){if(this.labels(t,this.gfx.cam),this.names(e),this.tg&&e.tug){const n=e.tug,s=this.tq.w;this.tq.z.style.transform=`translate3d(${((n.tg-n.w)*s).toFixed(1)}px,0,0) scaleX(${(n.w*2).toFixed(3)})`,this.tq.n.style.transform=`translate3d(${(n.z*s).toFixed(1)}px,0,0)`,this.tq.p.style.transform=`scaleX(${Wn(n.p).toFixed(3)})`,this.tg.classList.toggle("bad",!n.ok)}if(this.beat&&e.team0){const n=e.team0.dog;if(n.run===2&&!(n.rocket>0)){const s=((n.a.ph-.05)%1+1)%1,a=Math.min(s,1-s);this.beat.style.opacity="1",this.beat.style.transform=`scale(${(1+s*.34).toFixed(3)})`,this.beat.style.borderColor=a<.2?"#7fe06b":"#ffb01f"}else this.beat.style.opacity!=="0"&&(this.beat.style.opacity="0")}this.ld&&performance.now()-this.lt>260&&(e.team0.owner.brace=.15),this.fire&&e.team0.gun&&e.role!=="dog"&&e.shoot(e.team0.owner,1)}title(t){const e=this.sel=t.pick,n=t.room?"w":"r",s=r=>r.toLocaleString("cs-CZ")+" Kč";t.room&&(e.w=["any","owner","dog"].includes(e.w)?e.w:"any");const a=this.mn=Oe(`<div id=menu><div id=logo><span>NA</span> <span>VODÍTKU</span><small>${t.room?"Parta "+Ee(t.room)+(t.saved!==null?", uloženo "+s(t.saved):""):"Parukářka, Žižkov. Jeden drží, druhej táhne."}</small></div><input id=nm maxlength=14 placeholder="Přezdívka" value="${Ee(e.n)}" autocomplete=off><div id=pick class=pt><div class=row><div class=ch data-w=o></div><div class=ch data-w=d></div></div><div class=seg>${(t.room?[["any","VOLNÝ MÍSTO","půlka dvojice kámoše"],["owner","PÁNÍČEK","vlastní dvojice"],["dog","PES","k páníčkovi, co ho nemá"]]:[["owner","PÁNÍČEK","pes je robot"],["dog","PES","páníček je robot"],["both","OBA","dva palce, dvě postavy"]]).map(([r,l,c])=>`<button data-r=${r}>${l}<small>${c}</small></button>`).join("")}</div><div class="cta${!t.room&&t.last?" tri":""}"><button data-go=solo>${t.room?"PŘIDAT SE":t.solo?"POKRAČOVAT":"DO PARKU"}${!t.room&&t.solo?`<small>${s(t.solo)}</small>`:""}</button><button data-go=party>${t.room?"HRÁT SÁM":"S KÁMOŠEMA"}${t.room?"":"<small>nová parta</small>"}</button>${!t.room&&t.last?`<button data-go=last>PARTA<small>${Ee(t.last.room)}, ${s(t.last.money)}</small></button>`:""}</div></div></div>`,this.root),o=()=>{for(const[r,l,c,h]of[["o",jn,e.o,"ol"],["d",Vs,e.d,"dl"]]){const u=l[c],d=u.looks?u.looks.length:1;a.querySelector(`[data-w=${r}]`).innerHTML=`<button data-s=-1>◀</button><div><b>${Ee(u.name)}</b><i>${Ee(u.line||"Pravej pes. Mluví jen haf.")}</i><q>${d>1?u.looks.map((p,x)=>`<button data-l=${x} class="${x===e[h]%d?"on":""}"></button>`).join(""):""}</q></div><button data-s=1>▶</button>`}a.querySelectorAll("[data-r]").forEach(r=>r.classList.toggle("on",r.dataset.r===e[n]))};o(),a.addEventListener("click",r=>{const l=r.target.closest("button");if(!l)return;Ye("klik");const c=l.closest("[data-w]")?.dataset.w;if(l.dataset.s){const h=c==="o"?jn:Vs;if(e[c]=(e[c]+ +l.dataset.s+h.length)%h.length,e[c==="o"?"ol":"dl"]=0,c==="o"){const u=Vs.findIndex(d=>d.owner===jn[e.o].id);u>=0&&(e.d=u,e.dl=0)}t.onPick(c)}if(l.dataset.l&&(e[c==="o"?"ol":"dl"]=+l.dataset.l,t.onPick(c)),l.dataset.r&&(e[n]=l.dataset.r,t.onPick("r")),l.dataset.go){e.n=a.querySelector("#nm").value.trim()||"Bezejmennej",t.onStart(l.dataset.go);return}o()})}play(t){this.mn&&this.mn.remove(),this.mn=null,this.hud.classList.remove("hide"),this.role(t.role),this.money(t.team0.money,0),this.mission(t.mText(),0,""),matchMedia("(pointer:coarse)").matches||this.el.gh.classList.add("hide")}}const cd=new TextEncoder,hd=new TextDecoder,fo=i=>{const t=cd.encode(i);return[t.length>>8,t.length&255,...t]},ud=i=>{const t=[];do{let e=i%128;i=i>>7,i&&(e|=128),t.push(e)}while(i);return t},Wh=(i,t)=>new Uint8Array([i,...ud(t.length),...t]);class wx{constructor(t,e,n,s){this.url=t,this.id=e,this.topic=n,this.on=s,this.ok=!1,this.dead=!1,this.open()}open(){if(this.dead)return;let t;try{t=new WebSocket(this.url,"mqtt")}catch{return}this.w=t,t.binaryType="arraybuffer",this.buf=new Uint8Array(0),t.onopen=()=>t.send(Wh(16,[...fo("MQTT"),4,2,0,40,...fo(this.id+Math.random().toString(36).slice(2,6))])),t.onmessage=e=>this.data(new Uint8Array(e.data)),t.onclose=()=>{this.ok=!1,clearInterval(this.pi),this.dead||setTimeout(()=>this.open(),2500+Math.random()*2500)},t.onerror=()=>{try{t.close()}catch{}}}data(t){const e=new Uint8Array(this.buf.length+t.length);e.set(this.buf),e.set(t,this.buf.length);let n=0;for(;n<e.length;){let s=1,a=0,o=n+1,r;do{if(o>=e.length){this.buf=e.slice(n);return}r=e[o++],a+=(r&127)*s,s*=128}while(r&128);if(o+a>e.length){this.buf=e.slice(n);return}this.packet(e[n],e.subarray(o,o+a)),n=o+a}this.buf=new Uint8Array(0)}packet(t,e){const n=t>>4;if(n===2)this.w.send(Wh(130,[0,1,...fo(this.topic+"/#"),0])),this.pi=setInterval(()=>{this.w.readyState===1&&this.w.send(new Uint8Array([192,0]))},25e3);else if(n===9)this.ok=!0,this.onok&&this.onok();else if(n===3){const s=e[0]<<8|e[1];this.on(hd.decode(e.subarray(2,2+s)),e.subarray(2+s))}}pub(t,e){if(this.ok&&this.w.readyState===1){const n=fo(this.topic+"/"+t),s=new Uint8Array(n.length+e.length);s.set(n),s.set(e,n.length);const a=ud(s.length),o=new Uint8Array(1+a.length+s.length);o[0]=48,o.set(a,1),o.set(s,1+a.length),this.w.send(o)}}close(){this.dead=!0,clearInterval(this.pi);try{this.w.close()}catch{}}}const Tx=["wss://broker.emqx.io:8084/mqtt","wss://broker.hivemq.com:8884/mqtt","wss://test.mosquitto.org:8081/mqtt"];class Ex{constructor(t,e,n){this.room=t,this.id=Math.random().toString(36).slice(2,8),this.me=e,this.cb=n,this.peers=new Map,this.seen=new Map,this.n=0,this.t0=Date.now();const s=new URLSearchParams(location.search).get("mq");this.m=(s?[s]:Tx).map(a=>{const o=new wx(a,"pvk"+this.id,"parukarka-navoditku/"+t,(r,l)=>this.recv(r,l));return o.onok=()=>this.hello(),o}),this.iv=setInterval(()=>this.beat(),2e3),addEventListener("pagehide",this.bye=()=>this.send({k:"bye"},null,!0))}get online(){return this.m.some(t=>t.ok)}raw(t,e,n){this.n++;const s=cd.encode(JSON.stringify(n?[this.id,this.n,t,n]:[this.id,this.n,t])),a=e||"a";for(const o of this.m)o.pub(a,s)}live(t){return!!(t&&t.dc&&t.dc.readyState==="open")}hello(){this.raw({k:"hi",me:this.me,t:this.t0,c:[...this.peers.values()].filter(t=>this.live(t)).map(t=>t.id)})}beat(){this.hello();const t=Date.now();for(const[e,n]of this.peers){if(t-n.last>9e3){this.drop(e);continue}this.id>e||(this.live(n)&&(n.c||[]).includes(this.id)?n.bad=0:(n.bad=(n.bad||0)+1)>4&&(n.tries=n.tries||0)<5&&(n.bad=0,n.tries++,this.rtc(n,!0)))}}drop(t){const e=this.peers.get(t);if(e){this.peers.delete(t);try{e.pc&&e.pc.close()}catch{}this.cb.leave(t,e)}}send(t,e=null,n=!1){const s=e?[e]:[...this.peers.keys()],a=[],o=JSON.stringify(t),r=t.k==="s"||t.k==="n";for(const l of s){const c=this.peers.get(l);if(c&&c.dc&&c.dc.readyState==="open"&&!n){const h=!r&&c.rc&&c.rc.readyState==="open"?c.rc:c.dc;h.bufferedAmount<(r?6e4:1e6)&&h.send(o)}else e?this.raw(t,e):a.push(l)}a.length&&this.raw(t,null,a.length===s.length?void 0:a)}recv(t,e){const n=t.slice(t.lastIndexOf("/")+1);if(n!=="a"&&n!==this.id)return;let s;try{s=JSON.parse(hd.decode(e))}catch{return}const[a,o,r,l]=s;if(a===this.id||l&&!l.includes(this.id))return;const c=this.seen.get(a)||this.seen.set(a,[]).get(a);if(c.includes(o))return;c.push(o),c.length>80&&c.splice(0,40);const h=this.peers.get(a);h&&(h.last=Date.now()),this.msg(a,r)}msg(t,e){let n=this.peers.get(t);if(e.k==="hi"){if(!n)n={id:t,me:e.me,t:e.t,c:e.c,last:Date.now(),ice:[]},this.peers.set(t,n),this.hello(),this.cb.join(t,n),this.id<t&&this.rtc(n,!0);else{const s=JSON.stringify(n.me)!==JSON.stringify(e.me);n.me=e.me,n.c=e.c,s&&this.cb.update(t,n)}return}if(n){if(e.k==="bye")return this.drop(t);if(e.k==="sdp")return this.sdp(n,e.d,e.s);if(e.k==="ice"){n.pc&&n.s===e.s&&n.pc.remoteDescription?n.pc.addIceCandidate(e.c).catch(()=>{}):n.ice.push([e.s,e.c]);return}this.cb.msg(t,e,n)}}rtc(t,e,n){if(typeof RTCPeerConnection>"u")return;if(t.pc)try{t.pc.onicecandidate=t.pc.ondatachannel=null,t.pc.close()}catch{}t.dc=t.rc=null,t.s=n=n||Math.random().toString(36).slice(2,7);const s=t.pc=new RTCPeerConnection({iceServers:[{urls:["stun:stun.l.google.com:19302","stun:stun.cloudflare.com:3478"]}]});s.onicecandidate=o=>o.candidate&&this.raw({k:"ice",c:o.candidate.toJSON(),s:n},t.id);const a=o=>{o.label==="r"?t.rc=o:t.dc=o,o.onmessage=r=>{t.last=Date.now();try{this.msg(t.id,JSON.parse(r.data))}catch{}}};e?(a(s.createDataChannel("g",{ordered:!1,maxRetransmits:1})),a(s.createDataChannel("r")),s.createOffer().then(o=>s.setLocalDescription(o)).then(()=>this.raw({k:"sdp",d:s.localDescription,s:n},t.id)).catch(()=>{})):s.ondatachannel=o=>a(o.channel)}async sdp(t,e,n){try{if(e.type==="offer"&&this.rtc(t,!1,n),!t.pc||t.s!==n)return;await t.pc.setRemoteDescription(e),t.ice.splice(0).forEach(([s,a])=>s===n&&t.pc.addIceCandidate(a).catch(()=>{})),e.type==="offer"&&(await t.pc.setLocalDescription(await t.pc.createAnswer()),this.raw({k:"sdp",d:t.pc.localDescription,s:n},t.id))}catch{}}get host(){let t=[this.t0,this.id];for(const e of this.peers.values())(e.t<t[0]||e.t===t[0]&&e.id<t[1])&&(t=[e.t,e.id]);return t[1]}get isHost(){return this.host===this.id}setMe(t){this.me=t,this.hello()}close(){this.bye(),clearInterval(this.iv),removeEventListener("pagehide",this.bye);for(const t of this.peers.values())try{t.pc&&t.pc.close()}catch{}setTimeout(()=>this.m.forEach(t=>t.close()),200)}}const qh=()=>{const i=["pivo","parek","bobek","voditko","bourak","knedlik","rizek","gulas","zizkov","kopec","pena","tlapka","cumak","ocas","obojek","haf"];return i[Math.floor(Math.random()*i.length)]+"-"+i[Math.floor(Math.random()*i.length)]+"-"+Math.floor(10+Math.random()*90)},qn=new URLSearchParams(location.search),Oo=document.getElementById("load"),Xh=Oo.querySelector("i"),Ax=i=>{console.error(i),Oo.querySelector("p").textContent="Něco se pokazilo: "+(i.message||i)+". Zkus stránku načíst znova."};(async()=>{I1();const i=new N1(document.getElementById("c"));i.time(qn.get("t")||"zlata");const t=new Sx,e=new F1(i);t.gfx=i;const[n]=await Promise.all([fetch("char/anims.gz").then(R=>R.arrayBuffer()).then(async R=>new Uint8Array(R,0,2)[0]!==31?R:typeof DecompressionStream<"u"?new Response(new Blob([R]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer():(await $h(()=>import("./fflate.module-_UCOGylI.js"),[],import.meta.url)).gunzipSync(new Uint8Array(R)).buffer),e.load(R=>Xh.style.transform=`scaleX(${R*.9})`),document.fonts.load("900 20px Hra").catch(()=>{})]);Ai.clips=new V1(n);const s=new ec(i,e,t);t.game=null;const a={n:"",o:0,d:0,ol:0,dl:0,r:"dog"};try{Object.assign(a,JSON.parse(localStorage.getItem("navoditkuP")||"{}"))}catch{}["owner","dog","both"].includes(a.r)||(a.r="dog"),jn[a.o]||(a.o=0),Vs[a.d]||(a.d=0);const o=qn.get("room"),r=()=>({id:"me",owner:jn[a.o].id,dog:Vs[a.d].id,ol:a.ol,dl:a.dl}),l=()=>{s.team0&&s.removeTeam(s.team0),s.team0=s.addTeam(r()),s.me=s.team0.owner,s.role="owner",s.team0.owner.ctl=s.team0.dog.ctl="me",c()},c=()=>{const R=s.team0,P=e.poi("start");R.owner.pos.set(P.x-15,0,P.z-1.2),R.dog.pos.set(P.x-15.6,0,P.z-2.9),R.owner.yaw=1.15,R.dog.yaw=1.45;for(const I of[R.owner,R.dog])I.pos.y=e.height(I.pos.x,I.pos.z),I.a.lastYaw=I.yaw;R.leash.init=!1};s.world(),l(),i.farShadow&&e.shadows();let h=!0,u=0;const d=R=>{i.time(R),document.querySelector("meta[name=theme-color]").content={zlata:"#8fb2cc",den:"#8fc0ea",noc:"#141a2e"}[R]||"#8fb2cc",e.shadows(),ds.ctx&&Ql(R==="noc");try{localStorage.setItem("navoditkuT",R)}catch{}};t.onTime=d;try{const R=localStorage.getItem("navoditkuT");R&&Ou[R]&&!qn.get("t")&&d(R)}catch{}const p=o?null:Mx();let x=!1;const v=s.load(),m=o&&Fo()[o];t.title({pick:a,room:o,solo:v&&v.earned?v.money:0,saved:m&&m.cr?Sa(m.cr):null,last:p&&p.cr?{room:p.room,money:Sa(p.cr)}:null,onPick:R=>{if(El(),R!=="r"){l(),u=0;const P=R==="o"?s.team0.owner:s.team0.dog;R==="o"?P.a.play(["wave","cheer","angry"][Math.random()*3|0]):(P.a.do(["beg","bark","shake"][Math.random()*3|0],1.6),P.a.actn==="bark"&&s.barkAt(P))}},onStart:R=>{if(El(),R==="last"){try{localStorage.setItem("navoditkuP",JSON.stringify(a))}catch{}location.href=location.pathname+"?room="+encodeURIComponent(p.room);return}const P=o?R==="solo":R==="party";x=P,_(P)}});const f=R=>location.origin+location.pathname+"?room="+encodeURIComponent(R),_=R=>{try{localStorage.setItem("navoditkuP",JSON.stringify(a))}catch{}h=!1,t.goFull&&t.goFull();const P=s.team0;s.place(P),s.soloIn();const I=R&&o?a.w==="dog"?"dog":"owner":a.r;t.game=s,s.paused=!1,s.setRole(I),t.play(s),s.snap=1,s.cam.yaw=s.me.yaw,s.cam.pitch=.16,R&&b(o||qh()),setTimeout(()=>t.toast({owner:"Pes je robot. Drží ho jen tvoje vodítko.",dog:"Drž BĚŽ, ať se protočí tlapky",both:"Levej palec páníček, pravej palec pes"}[I]),700);const q=P.owner;setTimeout(()=>s.bubble(q,"Jdeme jen na jedno.",{force:1,pitch:q.def.sex==="f"?1.35:.85}),1900)},b=R=>{if(s.net)return;const P={seed:0,n:a.n,od:jn[a.o].id,dd:Vs[a.d].id,ol:a.ol,dl:a.dl,r:s.role,w:o?a.w||"any":s.role,mate:null,mt:null,set:o?0:1};!o&&!x&&(P.seed=1),x=!1,s.joinRoom(new Ex(R,P,{join:(I,q)=>{Ye("ukol"),s.syncAt=Math.max(s.syncAt||0,s.time+.3),s.crDirty=s.time+.5},leave:()=>{s.syncAt=s.time},update:()=>{s.syncAt=Math.max(s.syncAt||0,s.time)},msg:(I,q,N)=>{try{s.onMsg(I,q,N)}catch(U){console.warn(U)}}}),P),history.replaceState(null,"","?room="+encodeURIComponent(R)+(qn.get("mq")?"&manual=1&q=0&mq="+encodeURIComponent(qn.get("mq")):"")),o?t.toast("Připojuju partu "+R):setTimeout(()=>t.invite(),1200)};t.onInvite=()=>(s.net||b(qh()),f(s.net.room));const w=document.createElement("canvas");w.width=860,w.height=480;{const R=w.getContext("2d"),P=new Image;P.onload=()=>{R.drawImage(P,0,0,860,480);const I=new Image;I.onload=()=>{const q=document.createElement("canvas");q.width=860,q.height=480;const N=q.getContext("2d");N.drawImage(I,0,0,860,480);const U=N.getImageData(0,0,860,480);for(let B=0;B<U.data.length;B+=4){const nt=U.data[B],mt=U.data[B+1],rt=nt>118?255:mt>90?220:0;U.data[B]=nt>118?235:226,U.data[B+1]=nt>118?226:200,U.data[B+2]=nt>118?214:150,U.data[B+3]=rt}N.putImageData(U,0,0),R.drawImage(q,0,0)},I.src="map/paths.webp"},P.src="map/col.webp"}let E=performance.now(),M=0,g=0,y=0,k=0;const C=i.cam,z=R=>{let P=Math.min(.1,(R-E)/1e3);if(E=R,P<=0&&(P=.001),s.update(P),s.net&&s.syncAt!==void 0&&s.time>s.syncAt&&(s.syncAt=void 0,s.syncTeams()),h){u+=P;const I=s.team0,q=gt((I.owner.pos.x+I.dog.pos.x)/2,I.owner.pos.y+(t.portrait?.62:.72),(I.owner.pos.z+I.dog.pos.z)/2),N=1.42+Math.sin(u*.22)*.3,U=t.portrait?5:4.2;C.position.set(q.x+Math.sin(N)*U,q.y+.55,q.z+Math.cos(N)*U),C.position.y=Math.max(C.position.y,e.height(C.position.x,C.position.z)+.4),C.lookAt(q.x,q.y+(t.portrait?-.35:-.18),q.z),Math.abs(C.fov-(t.portrait?58:44))>.1&&(C.fov=t.portrait?58:44,C.updateProjectionMatrix()),s.cam.p.copy(C.position),s.cam.yaw=N+Math.PI,s.fxv.dof=[U+3,26,1];for(const B of[I.owner,I.dog])B.a.face.look=C.position}if(e.update(P,s.me.pos),i.frame(h?s.team0.dog.pos:s.me.pos,P,s.fxv),t.frame(P,s),!h&&(g++&3)===0&&t.drawMap(s,w),M+=P,P>.0215?y++:P<.0178&&k++,M>1.4){const I=y+k+1;y/I>.3&&i.scaleK>.34?(i.scaleK=Math.max(.34,i.scaleK*.82),i.resize()):y/I<.02&&i.scaleK<1&&k/I>.9&&(i.up=(i.up||0)+1,i.up>6&&(i.up=0,i.scaleK=Math.min(1,i.scaleK*1.1),i.resize())),M=y=k=0}},D=R=>{if(requestAnimationFrame(D),document.hidden){E=R;return}const P=R-(D.p||R);D.p=R,P>0&&P<1e3&&(i.fps=i.fps?i.fps*.95+1e3/P*.05:1e3/P);try{z(R)}catch(I){D.er||(D.er=1,console.error(I),t.err(I))}};addEventListener("resize",()=>i.resize()),document.addEventListener("visibilitychange",()=>{E=performance.now(),ds.ctx&&(document.hidden?ds.ctx.suspend():ds.ctx.resume())}),Xh.style.transform="scaleX(1)",s.update(.016),window.__g=s,window.__ui=t,window.__gfx=i,window.__step=z,qn.get("manual")||requestAnimationFrame(D),setTimeout(()=>{Oo.style.opacity=0,setTimeout(()=>Oo.remove(),500)},120),window.__ready=!0,qn.get("auto")&&(a.r=qn.get("auto"),_(!!o))})().catch(Ax);
