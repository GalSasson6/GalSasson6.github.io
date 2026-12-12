(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var e=1e3,t=1001,n=1002,r=1003,i=1004,a=1005,o=1006,s=1007,c=1008,l=1009,u=1010,d=1011,f=1012,p=1013,m=1014,h=1015,g=1016,_=1017,v=1018,y=1020,b=35902,x=35899,S=1021,C=1022,w=1023,T=1026,E=1027,D=1028,O=1029,k=1030,A=1031,j=1033,M=33776,ee=33777,N=33778,P=33779,F=35840,te=35841,ne=35842,re=35843,ie=36196,ae=37492,oe=37496,se=37488,ce=37489,le=37490,ue=37491,de=37808,fe=37809,pe=37810,me=37811,he=37812,ge=37813,_e=37814,ve=37815,ye=37816,be=37817,xe=37818,Se=37819,Ce=37820,we=37821,Te=36492,Ee=36494,De=36495,Oe=36283,ke=36284,Ae=36285,je=36286,Me=2300,I=2301,Ne=2302,Pe=2303,Fe=2400,L=2401,Ie=2402,Le=3200,Re=`srgb`,ze=`srgb-linear`,Be=`linear`,Ve=`srgb`,He=7680,Ue=35044,We=35048,Ge=2e3;function Ke(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function qe(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function Je(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}function Ye(){let e=Je(`canvas`);return e.style.display=`block`,e}var Xe={};function Ze(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function Qe(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function R(...e){e=Qe(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function z(...e){e=Qe(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function $e(...e){let t=e.join(` `);t in Xe||(Xe[t]=!0,R(...e))}function et(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}var tt={0:1,2:6,4:7,3:5,1:0,6:2,7:4,5:3},nt=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},rt=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),it=1234567,at=Math.PI/180,ot=180/Math.PI;function st(){let e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0,r=Math.random()*4294967295|0;return(rt[e&255]+rt[e>>8&255]+rt[e>>16&255]+rt[e>>24&255]+`-`+rt[t&255]+rt[t>>8&255]+`-`+rt[t>>16&15|64]+rt[t>>24&255]+`-`+rt[n&63|128]+rt[n>>8&255]+`-`+rt[n>>16&255]+rt[n>>24&255]+rt[r&255]+rt[r>>8&255]+rt[r>>16&255]+rt[r>>24&255]).toLowerCase()}function B(e,t,n){return Math.max(t,Math.min(n,e))}function ct(e,t){return(e%t+t)%t}function lt(e,t,n,r,i){return r+(e-t)*(i-r)/(n-t)}function ut(e,t,n){return e===t?0:(n-e)/(t-e)}function dt(e,t,n){return(1-n)*e+n*t}function ft(e,t,n,r){return dt(e,t,1-Math.exp(-n*r))}function pt(e,t=1){return t-Math.abs(ct(e,t*2)-t)}function mt(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t),e*e*(3-2*e))}function ht(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t),e*e*e*(e*(e*6-15)+10))}function gt(e,t){return e+Math.floor(Math.random()*(t-e+1))}function _t(e,t){return e+Math.random()*(t-e)}function vt(e){return e*(.5-Math.random())}function yt(e){e!==void 0&&(it=e);let t=it+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function bt(e){return e*at}function xt(e){return e*ot}function St(e){return e>0&&Number.isInteger(e)&&2**Math.round(Math.log2(e))===e}function Ct(e){return 2**Math.ceil(Math.log(e)/Math.LN2)}function wt(e){return 2**Math.floor(Math.log(e)/Math.LN2)}function Tt(e,t,n,r,i){let a=Math.cos,o=Math.sin,s=a(n/2),c=o(n/2),l=a((t+r)/2),u=o((t+r)/2),d=a((t-r)/2),f=o((t-r)/2),p=a((r-t)/2),m=o((r-t)/2);switch(i){case`XYX`:e.set(s*u,c*d,c*f,s*l);break;case`YZY`:e.set(c*f,s*u,c*d,s*l);break;case`ZXZ`:e.set(c*d,c*f,s*u,s*l);break;case`XZX`:e.set(s*u,c*m,c*p,s*l);break;case`YXY`:e.set(c*p,s*u,c*m,s*l);break;case`ZYZ`:e.set(c*m,c*p,s*u,s*l);break;default:R(`MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: `+i)}}function Et(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return e/4294967295;case Uint16Array:return e/65535;case Uint8Array:case Uint8ClampedArray:return e/255;case Int32Array:return Math.max(e/2147483647,-1);case Int16Array:return Math.max(e/32767,-1);case Int8Array:return Math.max(e/127,-1);default:throw Error(`THREE.MathUtils: Invalid component type.`)}}function Dt(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return Math.round(e*4294967295);case Uint16Array:return Math.round(e*65535);case Uint8Array:case Uint8ClampedArray:return Math.round(e*255);case Int32Array:return Math.round(e*2147483647);case Int16Array:return Math.round(e*32767);case Int8Array:return Math.round(e*127);default:throw Error(`THREE.MathUtils: Invalid component type.`)}}var Ot={DEG2RAD:at,RAD2DEG:ot,generateUUID:st,clamp:B,euclideanModulo:ct,mapLinear:lt,inverseLerp:ut,lerp:dt,damp:ft,pingpong:pt,smoothstep:mt,smootherstep:ht,randInt:gt,randFloat:_t,randFloatSpread:vt,seededRandom:yt,degToRad:bt,radToDeg:xt,isPowerOfTwo:St,ceilPowerOfTwo:Ct,floorPowerOfTwo:wt,setQuaternionFromProperEuler:Tt,normalize:Dt,denormalize:Et},V=class e{static{e.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=B(this.x,e.x,t.x),this.y=B(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=B(this.x,e,t),this.y=B(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(B(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(B(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},kt=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:R(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(B(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},H=class e{static{e.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(jt.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(jt.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=B(this.x,e.x,t.x),this.y=B(this.y,e.y,t.y),this.z=B(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=B(this.x,e,t),this.y=B(this.y,e,t),this.z=B(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(B(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return At.copy(this).projectOnVector(e),this.sub(At)}reflect(e){return this.sub(At.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(B(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},At=new H,jt=new kt,Mt=class e{static{e.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return $e(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(Nt.makeScale(e,t)),this}rotate(e){return $e(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(Nt.makeRotation(-e)),this}translate(e,t){return $e(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(Nt.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Nt=new Mt,Pt=new Mt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ft=new Mt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function It(){let e={enabled:!0,workingColorSpace:ze,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n?e:(this.spaces[t].transfer===`srgb`&&(e.r=Rt(e.r),e.g=Rt(e.g),e.b=Rt(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=zt(e.r),e.g=zt(e.g),e.b=zt(e.b)),e)},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?Be:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[t].toXYZ).multiply(this.spaces[n].fromXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(t,n){return $e(`ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace().`),e.workingToColorSpace(t,n)},toWorkingColorSpace:function(t,n){return $e(`ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking().`),e.colorSpaceToWorking(t,n)}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[ze]:{primaries:t,whitePoint:r,transfer:Be,toXYZ:Pt,fromXYZ:Ft,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:Re},outputColorSpaceConfig:{drawingBufferColorSpace:Re}},[Re]:{primaries:t,whitePoint:r,transfer:Ve,toXYZ:Pt,fromXYZ:Ft,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:Re}}}),e}var Lt=It();function Rt(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function zt(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var Bt,Vt=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Bt===void 0&&(Bt=Je(`canvas`)),Bt.width=e.width,Bt.height=e.height;let t=Bt.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=Bt}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=Je(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=Rt(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(Rt(t[e]/255)*255):t[e]=Rt(t[e]);return{data:t,width:e.width,height:e.height}}return R(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},Ht=0,Ut=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Ht++}),this.uuid=st(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width,t.height,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(Wt(r[t].image)):e.push(Wt(r[t]))}else e=Wt(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function Wt(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?Vt.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(R(`Texture: Unable to serialize Texture.`),{})}var Gt=0,Kt=new H,qt=class r extends nt{constructor(e=r.DEFAULT_IMAGE,n=r.DEFAULT_MAPPING,i=t,a=t,s=o,u=c,d=w,f=l,p=r.DEFAULT_ANISOTROPY,m=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Gt++}),this.uuid=st(),this.name=``,this.source=new Ut(e),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=i,this.wrapT=a,this.magFilter=s,this.minFilter=u,this.anisotropy=p,this.format=d,this.internalFormat=null,this.type=f,this.offset=new V(0,0),this.repeat=new V(1,1),this.center=new V(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Mt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=m,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(Kt).x}get height(){return this.source.getSize(Kt).y}get depth(){return this.source.getSize(Kt).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){R(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){R(`Texture.setValues(): property '${t}' does not exist.`);continue}r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(r){if(this.mapping!==300)return r;if(r.applyMatrix3(this.matrix),r.x<0||r.x>1)switch(this.wrapS){case e:r.x-=Math.floor(r.x);break;case t:r.x=r.x<0?0:1;break;case n:Math.abs(Math.floor(r.x)%2)===1?r.x=Math.ceil(r.x)-r.x:r.x-=Math.floor(r.x)}if(r.y<0||r.y>1)switch(this.wrapT){case e:r.y-=Math.floor(r.y);break;case t:r.y=r.y<0?0:1;break;case n:Math.abs(Math.floor(r.y)%2)===1?r.y=Math.ceil(r.y)-r.y:r.y-=Math.floor(r.y)}return this.flipY&&(r.y=1-r.y),r}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};qt.DEFAULT_IMAGE=null,qt.DEFAULT_MAPPING=300,qt.DEFAULT_ANISOTROPY=1;var Jt=class e{static{e.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=.01,o=.1,s=e.elements,c=s[0],l=s[4],u=s[8],d=s[1],f=s[5],p=s[9],m=s[2],h=s[6],g=s[10];if(Math.abs(l-d)<a&&Math.abs(u-m)<a&&Math.abs(p-h)<a){if(Math.abs(l+d)<o&&Math.abs(u+m)<o&&Math.abs(p+h)<o&&Math.abs(c+f+g-3)<o)return this.set(1,0,0,0),this;t=Math.PI;let e=(c+1)/2,s=(f+1)/2,_=(g+1)/2,v=(l+d)/4,y=(u+m)/4,b=(p+h)/4;return e>s&&e>_?e<a?(n=0,r=.707106781,i=.707106781):(n=Math.sqrt(e),r=v/n,i=y/n):s>_?s<a?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(s),n=v/r,i=b/r):_<a?(n=.707106781,r=.707106781,i=0):(i=Math.sqrt(_),n=y/i,r=b/i),this.set(n,r,i,t),this}let _=Math.sqrt((h-p)*(h-p)+(u-m)*(u-m)+(d-l)*(d-l));return Math.abs(_)<.001&&(_=1),this.x=(h-p)/_,this.y=(u-m)/_,this.z=(d-l)/_,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=B(this.x,e.x,t.x),this.y=B(this.y,e.y,t.y),this.z=B(this.z,e.z,t.z),this.w=B(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=B(this.x,e,t),this.y=B(this.y,e,t),this.z=B(this.z,e,t),this.w=B(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(B(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Yt=class extends nt{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:o,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Jt(0,0,e,t),this.scissorTest=!1,this.viewport=new Jt(0,0,e,t),this.textures=[];let r=new qt({width:e,height:t,depth:n.depth}),i=n.count;for(let e=0;e<i;e++)this.textures[e]=r.clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:o,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new Ut(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},Xt=class extends Yt{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Zt=class extends qt{constructor(e=null,n=1,i=1,a=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:n,height:i,depth:a},this.magFilter=r,this.minFilter=r,this.wrapR=t,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},Qt=class extends qt{constructor(e=null,n=1,i=1,a=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:n,height:i,depth:a},this.magFilter=r,this.minFilter=r,this.wrapR=t,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},$t=class e{static{e.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/en.setFromMatrixColumn(e,0).length(),i=1/en.setFromMatrixColumn(e,1).length(),a=1/en.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(nn,e,rn)}lookAt(e,t,n){let r=this.elements;return sn.subVectors(e,t),sn.lengthSq()===0&&(sn.z=1),sn.normalize(),an.crossVectors(n,sn),an.lengthSq()===0&&(Math.abs(n.z)===1?sn.x+=1e-4:sn.z+=1e-4,sn.normalize(),an.crossVectors(n,sn)),an.normalize(),on.crossVectors(sn,an),r[0]=an.x,r[4]=on.x,r[8]=sn.x,r[1]=an.y,r[5]=on.y,r[9]=sn.y,r[2]=an.z,r[6]=on.z,r[10]=sn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],j=r[10],M=r[14],ee=r[3],N=r[7],P=r[11],F=r[15];return i[0]=a*x+o*T+s*k+c*ee,i[4]=a*S+o*E+s*A+c*N,i[8]=a*C+o*D+s*j+c*P,i[12]=a*w+o*O+s*M+c*F,i[1]=l*x+u*T+d*k+f*ee,i[5]=l*S+u*E+d*A+f*N,i[9]=l*C+u*D+d*j+f*P,i[13]=l*w+u*O+d*M+f*F,i[2]=p*x+m*T+h*k+g*ee,i[6]=p*S+m*E+h*A+g*N,i[10]=p*C+m*D+h*j+g*P,i[14]=p*w+m*O+h*M+g*F,i[3]=_*x+v*T+y*k+b*ee,i[7]=_*S+v*E+y*A+b*N,i[11]=_*C+v*D+y*j+b*P,i[15]=_*w+v*O+y*M+b*F,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,k=_*O-v*D+y*E+b*T-x*w+S*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/k;return e[0]=(o*O-s*D+c*E)*A,e[1]=(r*D-n*O-i*E)*A,e[2]=(m*S-h*x+g*b)*A,e[3]=(d*x-u*S-f*b)*A,e[4]=(s*T-a*O-c*w)*A,e[5]=(t*O-r*T+i*w)*A,e[6]=(h*y-p*S-g*v)*A,e[7]=(l*S-d*y+f*v)*A,e[8]=(a*D-o*T+c*C)*A,e[9]=(n*T-t*D-i*C)*A,e[10]=(p*x-m*y+g*_)*A,e[11]=(u*y-l*x-f*_)*A,e[12]=(o*w-a*E-s*C)*A,e[13]=(t*E-n*w+r*C)*A,e[14]=(m*v-p*b-h*_)*A,e[15]=(l*b-u*v+d*_)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=en.set(r[0],r[1],r[2]).length(),o=en.set(r[4],r[5],r[6]).length(),s=en.set(r[8],r[9],r[10]).length();i<0&&(a=-a),tn.copy(this);let c=1/a,l=1/o,u=1/s;return tn.elements[0]*=c,tn.elements[1]*=c,tn.elements[2]*=c,tn.elements[4]*=l,tn.elements[5]*=l,tn.elements[6]*=l,tn.elements[8]*=u,tn.elements[9]*=u,tn.elements[10]*=u,t.setFromRotationMatrix(tn),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=Ge,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=Ge,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},en=new H,tn=new $t,nn=new H(0,0,0),rn=new H(1,1,1),an=new H,on=new H,sn=new H,cn=new $t,ln=new kt,un=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(B(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-B(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(B(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-B(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(B(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-B(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:R(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return cn.makeRotationFromQuaternion(e),this.setFromRotationMatrix(cn,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return ln.setFromEuler(this),this.setFromQuaternion(ln,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};un.DEFAULT_ORDER=`XYZ`;var dn=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&(1<<e|0))}},fn=0,pn=new H,mn=new kt,hn=new $t,gn=new H,_n=new H,vn=new H,yn=new kt,bn=new H(1,0,0),xn=new H(0,1,0),Sn=new H(0,0,1),Cn={type:`added`},wn={type:`removed`},Tn={type:`childadded`,child:null},En={type:`childremoved`,child:null},Dn=class e extends nt{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:fn++}),this.uuid=st(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new H,n=new un,r=new kt,i=new H(1,1,1);function a(){r.setFromEuler(n,!1)}function o(){n.setFromQuaternion(r,void 0,!1)}n._onChange(a),r._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new $t},normalMatrix:{value:new Mt}}),this.matrix=new $t,this.matrixWorld=new $t,this.matrixAutoUpdate=e.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new dn,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return mn.setFromAxisAngle(e,t),this.quaternion.multiply(mn),this}rotateOnWorldAxis(e,t){return mn.setFromAxisAngle(e,t),this.quaternion.premultiply(mn),this}rotateX(e){return this.rotateOnAxis(bn,e)}rotateY(e){return this.rotateOnAxis(xn,e)}rotateZ(e){return this.rotateOnAxis(Sn,e)}translateOnAxis(e,t){return pn.copy(e).applyQuaternion(this.quaternion),this.position.add(pn.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(bn,e)}translateY(e){return this.translateOnAxis(xn,e)}translateZ(e){return this.translateOnAxis(Sn,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(hn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?gn.copy(e):gn.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),_n.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?hn.lookAt(_n,gn,this.up):hn.lookAt(gn,_n,this.up),this.quaternion.setFromRotationMatrix(hn),r&&(hn.extractRotation(r.matrixWorld),mn.setFromRotationMatrix(hn),this.quaternion.premultiply(mn.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?(z(`Object3D.add: object can't be added as a child of itself.`,e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Cn),Tn.child=e,this.dispatchEvent(Tn),Tn.child=null):z(`Object3D.add: object not an instance of THREE.Object3D.`,e),this)}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(wn),En.child=e,this.dispatchEvent(En),En.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),hn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),hn.multiply(e.parent.matrixWorld)),e.applyMatrix4(hn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Cn),Tn.child=e,this.dispatchEvent(Tn),Tn.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_n,e,vn),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_n,yn,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}};Dn.DEFAULT_UP=new H(0,1,0),Dn.DEFAULT_MATRIX_AUTO_UPDATE=!0,Dn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var On=class extends Dn{constructor(){super(),this.isGroup=!0,this.type=`Group`}},kn={type:`move`},An=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new On,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new On,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new H,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new H),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new On,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new H,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new H,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.rotation,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n),i!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.rotation,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this})));o!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(kn)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new On;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},jn={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Mn={h:0,s:0,l:0},Nn={h:0,s:0,l:0};function Pn(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<1/2?t:n<2/3?e+(t-e)*6*(2/3-n):e}var U=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let t=e;t&&t.isColor?this.copy(t):typeof t==`number`?this.setHex(t):typeof t==`string`&&this.setStyle(t)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Re){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Lt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=Lt.workingColorSpace){return this.r=e,this.g=t,this.b=n,Lt.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=Lt.workingColorSpace){if(e=ct(e,1),t=B(t,0,1),n=B(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=Pn(i,r,e+1/3),this.g=Pn(i,r,e),this.b=Pn(i,r,e-1/3)}return Lt.colorSpaceToWorking(this,r),this}setStyle(e,t=Re){function n(t){t!==void 0&&parseFloat(t)<1&&R(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseInt(i[1],10))/100,Math.min(100,parseInt(i[2],10))/100,Math.min(100,parseInt(i[3],10))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:R(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);R(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Re){let n=jn[e.toLowerCase()];return n===void 0?R(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Rt(e.r),this.g=Rt(e.g),this.b=Rt(e.b),this}copyLinearToSRGB(e){return this.r=zt(e.r),this.g=zt(e.g),this.b=zt(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Re){return Lt.workingToColorSpace(Fn.copy(this),e),Math.round(B(Fn.r*255,0,255))*65536+Math.round(B(Fn.g*255,0,255))*256+Math.round(B(Fn.b*255,0,255))}getHexString(e=Re){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Lt.workingColorSpace){Lt.workingToColorSpace(Fn.copy(this),t);let n=Fn.r,r=Fn.g,i=Fn.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)s=0,c=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=Lt.workingColorSpace){return Lt.workingToColorSpace(Fn.copy(this),t),e.r=Fn.r,e.g=Fn.g,e.b=Fn.b,e}getStyle(e=Re){Lt.workingToColorSpace(Fn.copy(this),e);let t=Fn.r,n=Fn.g,r=Fn.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(Mn),this.setHSL(Mn.h+e,Mn.s+t,Mn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Mn),e.getHSL(Nn);let n=dt(Mn.h,Nn.h,t),r=dt(Mn.s,Nn.s,t),i=dt(Mn.l,Nn.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Fn=new U;U.NAMES=jn;var In=class e{constructor(e,t=1,n=1e3){this.isFog=!0,this.name=``,this.color=new U(e),this.near=t,this.far=n}clone(){return new e(this.color,this.near,this.far)}toJSON(){return{type:`Fog`,name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Ln=class extends Dn{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new un,this.environmentIntensity=1,this.environmentRotation=new un,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Rn=new H,zn=new H,Bn=new H,Vn=new H,Hn=new H,Un=new H,Wn=new H,Gn=new H,Kn=new H,qn=new H,Jn=new Jt,Yn=new Jt,Xn=new Jt,Zn=class e{constructor(e=new H,t=new H,n=new H){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),Rn.subVectors(e,t),r.cross(Rn);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){Rn.subVectors(r,t),zn.subVectors(n,t),Bn.subVectors(e,t);let a=Rn.dot(Rn),o=Rn.dot(zn),s=Rn.dot(Bn),c=zn.dot(zn),l=zn.dot(Bn),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,Vn)!==null&&Vn.x>=0&&Vn.y>=0&&Vn.x+Vn.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,Vn)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,Vn.x),s.addScaledVector(a,Vn.y),s.addScaledVector(o,Vn.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return Jn.setScalar(0),Yn.setScalar(0),Xn.setScalar(0),Jn.fromBufferAttribute(e,t),Yn.fromBufferAttribute(e,n),Xn.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(Jn,i.x),a.addScaledVector(Yn,i.y),a.addScaledVector(Xn,i.z),a}static isFrontFacing(e,t,n,r){return Rn.subVectors(n,t),zn.subVectors(e,t),Rn.cross(zn).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Rn.subVectors(this.c,this.b),zn.subVectors(this.a,this.b),Rn.cross(zn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;Hn.subVectors(r,n),Un.subVectors(i,n),Gn.subVectors(e,n);let s=Hn.dot(Gn),c=Un.dot(Gn);if(s<=0&&c<=0)return t.copy(n);Kn.subVectors(e,r);let l=Hn.dot(Kn),u=Un.dot(Kn);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0)return a=s/(s-l),t.copy(n).addScaledVector(Hn,a);qn.subVectors(e,i);let f=Hn.dot(qn),p=Un.dot(qn);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(Un,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return Wn.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(Wn,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(Hn,a).addScaledVector(Un,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Qn=class{constructor(e=new H(1/0,1/0,1/0),t=new H(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(er.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(er.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=er.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,er):er.fromBufferAttribute(r,t),er.applyMatrix4(e.matrixWorld),this.expandByPoint(er);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),tr.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),tr.copy(e.boundingBox)),tr.applyMatrix4(e.matrixWorld),this.union(tr)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,er),er.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(cr),lr.subVectors(this.max,cr),nr.subVectors(e.a,cr),rr.subVectors(e.b,cr),ir.subVectors(e.c,cr),ar.subVectors(rr,nr),or.subVectors(ir,rr),sr.subVectors(nr,ir);let t=[0,-ar.z,ar.y,0,-or.z,or.y,0,-sr.z,sr.y,ar.z,0,-ar.x,or.z,0,-or.x,sr.z,0,-sr.x,-ar.y,ar.x,0,-or.y,or.x,0,-sr.y,sr.x,0];return!fr(t,nr,rr,ir,lr)||(t=[1,0,0,0,1,0,0,0,1],!fr(t,nr,rr,ir,lr))?!1:(ur.crossVectors(ar,or),t=[ur.x,ur.y,ur.z],fr(t,nr,rr,ir,lr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,er).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(er).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:($n[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),$n[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),$n[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),$n[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),$n[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),$n[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),$n[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),$n[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints($n),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},$n=[new H,new H,new H,new H,new H,new H,new H,new H],er=new H,tr=new Qn,nr=new H,rr=new H,ir=new H,ar=new H,or=new H,sr=new H,cr=new H,lr=new H,ur=new H,dr=new H;function fr(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){dr.fromArray(e,a);let o=i.x*Math.abs(dr.x)+i.y*Math.abs(dr.y)+i.z*Math.abs(dr.z),s=t.dot(dr),c=n.dot(dr),l=r.dot(dr);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var pr=new H,mr=new V,hr=0,gr=class extends nt{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:hr++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=Ue,this.updateRanges=[],this.gpuType=h,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)mr.fromBufferAttribute(this,t),mr.applyMatrix3(e),this.setXY(t,mr.x,mr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)pr.fromBufferAttribute(this,t),pr.applyMatrix3(e),this.setXYZ(t,pr.x,pr.y,pr.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)pr.fromBufferAttribute(this,t),pr.applyMatrix4(e),this.setXYZ(t,pr.x,pr.y,pr.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)pr.fromBufferAttribute(this,t),pr.applyNormalMatrix(e),this.setXYZ(t,pr.x,pr.y,pr.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)pr.fromBufferAttribute(this,t),pr.transformDirection(e),this.setXYZ(t,pr.x,pr.y,pr.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Et(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Dt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Et(t,this.array)),t}setX(e,t){return this.normalized&&(t=Dt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Et(t,this.array)),t}setY(e,t){return this.normalized&&(t=Dt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Et(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Dt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Et(t,this.array)),t}setW(e,t){return this.normalized&&(t=Dt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Dt(t,this.array),n=Dt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=Dt(t,this.array),n=Dt(n,this.array),r=Dt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=Dt(t,this.array),n=Dt(n,this.array),r=Dt(r,this.array),i=Dt(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}},_r=class extends gr{constructor(e,t,n){super(new Uint16Array(e),t,n)}},vr=class extends gr{constructor(e,t,n){super(new Uint32Array(e),t,n)}},W=class extends gr{constructor(e,t,n){super(new Float32Array(e),t,n)}},yr=new Qn,br=new H,xr=new H,Sr=class{constructor(e=new H,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?yr.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;br.subVectors(e,this.center);let t=br.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(br,n/e),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(xr.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(br.copy(e.center).add(xr)),this.expandByPoint(br.copy(e.center).sub(xr))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Cr=0,wr=new $t,Tr=new Dn,Er=new H,Dr=new Qn,Or=new Qn,kr=new H,Ar=class e extends nt{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Cr++}),this.uuid=st(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(Ke(e)?vr:_r)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new Mt().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return wr.makeRotationFromQuaternion(e),this.applyMatrix4(wr),this}rotateX(e){return wr.makeRotationX(e),this.applyMatrix4(wr),this}rotateY(e){return wr.makeRotationY(e),this.applyMatrix4(wr),this}rotateZ(e){return wr.makeRotationZ(e),this.applyMatrix4(wr),this}translate(e,t,n){return wr.makeTranslation(e,t,n),this.applyMatrix4(wr),this}scale(e,t,n){return wr.makeScale(e,t,n),this.applyMatrix4(wr),this}lookAt(e){return Tr.lookAt(e),Tr.updateMatrix(),this.applyMatrix4(Tr.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Er).negate(),this.translate(Er.x,Er.y,Er.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new W(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&R(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Qn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){z(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new H(-1/0,-1/0,-1/0),new H(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];Dr.setFromBufferAttribute(n),this.morphTargetsRelative?(kr.addVectors(this.boundingBox.min,Dr.min),this.boundingBox.expandByPoint(kr),kr.addVectors(this.boundingBox.max,Dr.max),this.boundingBox.expandByPoint(kr)):(this.boundingBox.expandByPoint(Dr.min),this.boundingBox.expandByPoint(Dr.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&z(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Sr);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){z(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new H,1/0);return}if(e){let n=this.boundingSphere.center;if(Dr.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];Or.setFromBufferAttribute(n),this.morphTargetsRelative?(kr.addVectors(Dr.min,Or.min),Dr.expandByPoint(kr),kr.addVectors(Dr.max,Or.max),Dr.expandByPoint(kr)):(Dr.expandByPoint(Or.min),Dr.expandByPoint(Or.max))}Dr.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)kr.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(kr));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)kr.fromBufferAttribute(a,t),o&&(Er.fromBufferAttribute(e,t),kr.add(Er)),r=Math.max(r,n.distanceToSquared(kr))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&z(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){z(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new gr(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[];for(let e=0;e<n.count;e++)o[e]=new H,s[e]=new H;let c=new H,l=new H,u=new H,d=new V,f=new V,p=new V,m=new H,h=new H;function g(e,t,r){c.fromBufferAttribute(n,e),l.fromBufferAttribute(n,t),u.fromBufferAttribute(n,r),d.fromBufferAttribute(i,e),f.fromBufferAttribute(i,t),p.fromBufferAttribute(i,r),l.sub(c),u.sub(c),f.sub(d),p.sub(d);let a=1/(f.x*p.y-p.x*f.y);isFinite(a)&&(m.copy(l).multiplyScalar(p.y).addScaledVector(u,-f.y).multiplyScalar(a),h.copy(u).multiplyScalar(f.x).addScaledVector(l,-p.x).multiplyScalar(a),o[e].add(m),o[t].add(m),o[r].add(m),s[e].add(h),s[t].add(h),s[r].add(h))}let _=this.groups;_.length===0&&(_=[{start:0,count:e.count}]);for(let t=0,n=_.length;t<n;++t){let n=_[t],r=n.start,i=n.count;for(let t=r,n=r+i;t<n;t+=3)g(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let v=new H,y=new H,b=new H,x=new H;function S(e){b.fromBufferAttribute(r,e),x.copy(b);let t=o[e];v.copy(t),v.sub(b.multiplyScalar(b.dot(t))).normalize(),y.crossVectors(x,t);let n=y.dot(s[e])<0?-1:1;a.setXYZW(e,v.x,v.y,v.z,n)}for(let t=0,n=_.length;t<n;++t){let n=_[t],r=n.start,i=n.count;for(let t=r,n=r+i;t<n;t+=3)S(e.getX(t+0)),S(e.getX(t+1)),S(e.getX(t+2))}this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new gr(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new H,i=new H,a=new H,o=new H,s=new H,c=new H,l=new H,u=new H;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)kr.fromBufferAttribute(e,t),kr.normalize(),e.setXYZ(t,kr.x,kr.y,kr.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new gr(a,r,i)}if(this.index===null)return R(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=i[e],o=t(a,r);n.setAttribute(e,o)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=o[e],a=t(n,r);i.push(a)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},jr=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e===void 0?0:e.length/t,this.usage=Ue,this.updateRanges=[],this.version=0,this.uuid=st()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,i=this.stride;r<i;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=st()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=st()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer)));let t={uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride};return t.usage=this.usage,t}},Mr=new H,Nr=class e{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name=``,this.data=e,this.itemSize=t,this.offset=n,this.normalized=r}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Mr.fromBufferAttribute(this,t),Mr.applyMatrix4(e),this.setXYZ(t,Mr.x,Mr.y,Mr.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Mr.fromBufferAttribute(this,t),Mr.applyNormalMatrix(e),this.setXYZ(t,Mr.x,Mr.y,Mr.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Mr.fromBufferAttribute(this,t),Mr.transformDirection(e),this.setXYZ(t,Mr.x,Mr.y,Mr.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=Et(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Dt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=Dt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Dt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Dt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Dt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Et(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Et(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Et(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Et(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=Dt(t,this.array),n=Dt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=Dt(t,this.array),n=Dt(n,this.array),r=Dt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=Dt(t,this.array),n=Dt(n,this.array),r=Dt(r,this.array),i=Dt(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=i,this}clone(t){if(t===void 0){Ze(`InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return new gr(new this.array.constructor(e),this.itemSize,this.normalized)}return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new e(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Ze(`InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Pr=new H,Fr=new H,Ir=new Mt,Lr=class{constructor(e=new H(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=Pr.subVectors(n,t).cross(Fr.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(Pr),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Ir.getNormalMatrix(e),r=this.coplanarPoint(Pr).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Rr=0,zr=class extends nt{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Rr++}),this.uuid=st(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new U(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=He,this.stencilZFail=He,this.stencilZPass=He,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){R(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){R(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new U().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessRange=e.iridescenceThicknessRange),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new Lr().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new V().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new V().fromArray(e.clearcoatNormalScale)),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},Br=class extends zr{constructor(e){super(),this.isSpriteMaterial=!0,this.type=`SpriteMaterial`,this.color=new U(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Vr,Hr=new H,Ur=new H,Wr=new H,Gr=new V,Kr=new V,qr=new $t,Jr=new H,Yr=new H,Xr=new H,Zr=new V,Qr=new V,$r=new V,ei=class extends Dn{constructor(e=new Br){if(super(),this.isSprite=!0,this.type=`Sprite`,Vr===void 0){Vr=new Ar;let e=new jr(new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),5);Vr.setIndex([0,1,2,0,2,3]),Vr.setAttribute(`position`,new Nr(e,3,0,!1)),Vr.setAttribute(`uv`,new Nr(e,2,3,!1))}this.geometry=Vr,this.material=e,this.center=new V(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&z(`Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.`),Ur.setFromMatrixScale(this.matrixWorld),qr.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Wr.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Ur.multiplyScalar(-Wr.z);let n=this.material.rotation,r,i;n!==0&&(i=Math.cos(n),r=Math.sin(n));let a=this.center;ti(Jr.set(-.5,-.5,0),Wr,a,Ur,r,i),ti(Yr.set(.5,-.5,0),Wr,a,Ur,r,i),ti(Xr.set(.5,.5,0),Wr,a,Ur,r,i),Zr.set(0,0),Qr.set(1,0),$r.set(1,1);let o=e.ray.intersectTriangle(Jr,Yr,Xr,!1,Hr);if(o===null&&(ti(Yr.set(-.5,.5,0),Wr,a,Ur,r,i),Qr.set(0,1),o=e.ray.intersectTriangle(Jr,Xr,Yr,!1,Hr),o===null))return;let s=e.ray.origin.distanceTo(Hr);s<e.near||s>e.far||t.push({distance:s,point:Hr.clone(),uv:Zn.getInterpolation(Hr,Jr,Yr,Xr,Zr,Qr,$r,new V),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function ti(e,t,n,r,i,a){Gr.subVectors(e,n).addScalar(.5).multiply(r),i===void 0?Kr.copy(Gr):(Kr.x=a*Gr.x-i*Gr.y,Kr.y=i*Gr.x+a*Gr.y),e.copy(t),e.x+=Kr.x,e.y+=Kr.y,e.applyMatrix4(qr)}var ni=new H,ri=new H,ii=new H,ai=new H,oi=class{constructor(e=new H,t=new H(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ni)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ni.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ni.copy(this.origin).addScaledVector(this.direction,t),ni.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){ri.copy(e).add(t).multiplyScalar(.5),ii.copy(t).sub(e).normalize(),ai.copy(this.origin).sub(ri);let i=e.distanceTo(t)*.5,a=-this.direction.dot(ii),o=ai.dot(this.direction),s=-ai.dot(ii),c=ai.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(ri).addScaledVector(ii,d),f}intersectSphere(e,t){if(e.radius<0)return null;ni.subVectors(e.center,this.origin);let n=ni.dot(this.direction),r=ni.dot(ni)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,ni)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,k,A,j,M,ee;if(y>=b&&y>=x?(w=s,D=u,A=p,ee=g,s>=0?(S=c,C=l,T=d,E=f,O=m,k=h,j=_,M=v):(S=l,C=c,T=f,E=d,O=h,k=m,j=v,M=_)):b>=x?(w=c,D=d,A=m,ee=_,c>=0?(S=l,C=s,T=f,E=u,O=h,k=p,j=v,M=g):(S=s,C=l,T=u,E=f,O=p,k=h,j=g,M=v)):(w=l,D=f,A=h,ee=v,l>=0?(S=s,C=c,T=u,E=d,O=p,k=m,j=g,M=_):(S=c,C=s,T=d,E=u,O=m,k=p,j=_,M=g)),w===0)return null;let N=S/w,P=C/w,F=1/w,te=T-N*D,ne=E-P*D,re=O-N*A,ie=k-P*A,ae=j-N*ee,oe=M-P*ee,se=ae*ie-oe*re,ce=te*oe-ne*ae,le=re*ne-ie*te;if(r){if(se<0||ce<0||le<0)return null}else if((se<0||ce<0||le<0)&&(se>0||ce>0||le>0))return null;let ue=se+ce+le;if(ue===0)return null;let de=F*(se*D+ce*A+le*ee);return(ue>0?de<0:de>0)?null:this.at(de/ue,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},si=class extends zr{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new U(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new un,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},ci=new $t,li=new oi,ui=new Sr,di=new H,fi=new H,pi=new H,mi=new H,hi=new H,gi=new H,_i=new H,vi=new H,G=class extends Dn{constructor(e=new Ar,t=new si){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,i=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(i&&o){gi.set(0,0,0);for(let n=0,r=i.length;n<r;n++){let r=o[n],s=i[n];r!==0&&(hi.fromBufferAttribute(s,e),a?gi.addScaledVector(hi,r):gi.addScaledVector(hi.sub(t),r))}t.add(gi)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ui.copy(n.boundingSphere),ui.applyMatrix4(i),li.copy(e.ray).recast(e.near),!(ui.containsPoint(li.origin)===!1&&(li.intersectSphere(ui,di)===null||li.origin.distanceToSquared(di)>(e.far-e.near)**2))&&(ci.copy(i).invert(),li.copy(e.ray).applyMatrix4(ci),(n.boundingBox===null||li.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,li)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);r=bi(this,p,e,n,c,l,u,a,d,f),r&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);r=bi(this,a,e,n,c,l,u,i,s,f),r&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;r=bi(this,p,e,n,c,l,u,a,s,d),r&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;r=bi(this,a,e,n,c,l,u,i,o,d),r&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function yi(e,t,n,r,i,a,o,s){let c;if(c=t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s),c===null)return null;vi.copy(s),vi.applyMatrix4(e.matrixWorld);let l=n.ray.origin.distanceTo(vi);return l<n.near||l>n.far?null:{distance:l,point:vi.clone(),object:e}}function bi(e,t,n,r,i,a,o,s,c,l){e.getVertexPosition(s,fi),e.getVertexPosition(c,pi),e.getVertexPosition(l,mi);let u=yi(e,t,n,r,fi,pi,mi,_i);if(u){let e=new H;Zn.getBarycoord(_i,fi,pi,mi,e),i&&(u.uv=Zn.getInterpolatedAttribute(i,s,c,l,e,new V)),a&&(u.uv1=Zn.getInterpolatedAttribute(a,s,c,l,e,new V)),o&&(u.normal=Zn.getInterpolatedAttribute(o,s,c,l,e,new H),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let t={a:s,b:c,c:l,normal:new H,materialIndex:0};Zn.getNormal(fi,pi,mi,t.normal),u.face=t,u.barycoord=e}return u}var xi=class extends qt{constructor(e=null,t=1,n=1,i,a,o,s,c,l=r,u=r,d,f){super(null,o,s,c,l,u,i,a,d,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Si=class extends gr{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Ci=new $t,wi=new $t,Ti=[],Ei=new Qn,Di=new $t,Oi=new G,ki=new Sr,Ai=class extends G{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Si(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,Di)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Qn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ci),Ei.copy(e.boundingBox).applyMatrix4(Ci),this.boundingBox.union(Ei)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Sr),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ci),ki.copy(e.boundingSphere).applyMatrix4(Ci),this.boundingSphere.union(ki)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(Oi.geometry=this.geometry,Oi.material=this.material,Oi.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ki.copy(this.boundingSphere),ki.applyMatrix4(n),e.ray.intersectsSphere(ki)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,Ci),wi.multiplyMatrices(n,Ci),Oi.matrixWorld=wi,Oi.raycast(e,Ti);for(let e=0,n=Ti.length;e<n;e++){let n=Ti[e];n.instanceId=i,n.object=this,t.push(n)}Ti.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Si(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new xi(new Float32Array(r*this.count),r,this.count,D,h));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;return i[s]=o,i.set(n,s+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},ji=new Sr,Mi=new V(.5,.5),Ni=new H,Pi=class{constructor(e=new Lr,t=new Lr,n=new Lr,r=new Lr,i=new Lr,a=new Lr){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Ge,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ji.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ji.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ji)}intersectsSprite(e){return ji.center.set(0,0,0),ji.radius=.7071067811865476+Mi.distanceTo(e.center),ji.applyMatrix4(e.matrixWorld),this.intersectsSphere(ji)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(Ni.x=r.normal.x>0?e.max.x:e.min.x,Ni.y=r.normal.y>0?e.max.y:e.min.y,Ni.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Ni)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Fi=class extends zr{constructor(e){super(),this.isPointsMaterial=!0,this.type=`PointsMaterial`,this.color=new U(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Ii=new $t,Li=new oi,Ri=new Sr,zi=new H,Bi=class extends Dn{constructor(e=new Ar,t=new Fi){super(),this.isPoints=!0,this.type=`Points`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ri.copy(n.boundingSphere),Ri.applyMatrix4(r),Ri.radius+=i,e.ray.intersectsSphere(Ri)===!1)return;Ii.copy(r).invert(),Li.copy(e.ray).applyMatrix4(Ii);let o=i/((this.scale.x+this.scale.y+this.scale.z)/3),s=o*o,c=n.index,l=n.attributes.position;if(c!==null){let n=Math.max(0,a.start),i=Math.min(c.count,a.start+a.count);for(let a=n,o=i;a<o;a++){let n=c.getX(a);zi.fromBufferAttribute(l,n),Vi(zi,n,s,r,e,t,this)}}else{let n=Math.max(0,a.start),i=Math.min(l.count,a.start+a.count);for(let a=n,o=i;a<o;a++)zi.fromBufferAttribute(l,a),Vi(zi,a,s,r,e,t,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function Vi(e,t,n,r,i,a,o){let s=Li.distanceSqToPoint(e);if(s<n){let n=new H;Li.closestPointToPoint(e,n),n.applyMatrix4(r);let c=i.ray.origin.distanceTo(n);if(c<i.near||c>i.far)return;a.push({distance:c,distanceToRay:Math.sqrt(s),point:n,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var Hi=class extends qt{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Ui=class extends qt{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Wi=class extends qt{constructor(e,t,n=m,i,a,o,s=r,c=r,l,u=T,d=1){if(u!==1026&&u!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:d},i,a,o,s,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Ut(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Gi=class extends Wi{constructor(e,t=m,n=301,i,a,o=r,s=r,c,l=T){let u={width:e,height:e,depth:1},d=[u,u,u,u,u,u];super(e,e,t,n,i,a,o,s,c,l),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Ki=class extends qt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},qi=class e extends Ar{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new W(c,3)),this.setAttribute(`normal`,new W(l,3)),this.setAttribute(`uv`,new W(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new H;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},Ji=class e extends Ar{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type=`CircleGeometry`,this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let i=[],a=[],o=[],s=[],c=new H,l=new V;a.push(0,0,0),o.push(0,0,1),s.push(.5,.5);for(let i=0,u=3;i<=t;i++,u+=3){let d=n+i/t*r;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),l.x=(a[u]/e+1)/2,l.y=(a[u+1]/e+1)/2,s.push(l.x,l.y)}for(let e=1;e<=t;e++)i.push(e,e+1,0);this.setIndex(i),this.setAttribute(`position`,new W(a,3)),this.setAttribute(`normal`,new W(o,3)),this.setAttribute(`uv`,new W(s,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Yi=class e extends Ar{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;_(),a===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(l),this.setAttribute(`position`,new W(u,3)),this.setAttribute(`normal`,new W(d,3)),this.setAttribute(`uv`,new W(f,2));function _(){let a=new H,_=new H,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v}function v(n){let i=p,a=new V,m=new H,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Xi=class e extends Yi{constructor(e=1,t=1,n=32,r=1,i=!1,a=0,o=Math.PI*2){super(0,e,t,n,r,i,a,o),this.type=`ConeGeometry`,this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:i,thetaStart:a,thetaLength:o}}static fromJSON(t){return new e(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Zi=class e extends Ar{constructor(e=[],t=[],n=1,r=0){super(),this.type=`PolyhedronGeometry`,this.parameters={vertices:e,indices:t,radius:n,detail:r};let i=[],a=[];o(r),c(n),l(),this.setAttribute(`position`,new W(i,3)),this.setAttribute(`normal`,new W(i.slice(),3)),this.setAttribute(`uv`,new W(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(e){let n=new H,r=new H,i=new H;for(let a=0;a<t.length;a+=3)f(t[a+0],n),f(t[a+1],r),f(t[a+2],i),s(n,r,i,e)}function s(e,t,n,r){let i=r+1,a=[];for(let r=0;r<=i;r++){a[r]=[];let o=e.clone().lerp(n,r/i),s=t.clone().lerp(n,r/i),c=i-r;for(let e=0;e<=c;e++)e===0&&r===i?a[r][e]=o:a[r][e]=o.clone().lerp(s,e/c)}for(let e=0;e<i;e++)for(let t=0;t<2*(i-e)-1;t++){let n=Math.floor(t/2);t%2==0?(d(a[e][n+1]),d(a[e+1][n]),d(a[e][n])):(d(a[e][n+1]),d(a[e+1][n+1]),d(a[e+1][n]))}}function c(e){let t=new H;for(let n=0;n<i.length;n+=3)t.x=i[n+0],t.y=i[n+1],t.z=i[n+2],t.normalize().multiplyScalar(e),i[n+0]=t.x,i[n+1]=t.y,i[n+2]=t.z}function l(){let e=new H;for(let t=0;t<i.length;t+=3){e.x=i[t+0],e.y=i[t+1],e.z=i[t+2];let n=h(e)/2/Math.PI+.5,r=g(e)/Math.PI+.5;a.push(n,1-r)}p(),u()}function u(){for(let e=0;e<a.length;e+=6){let t=a[e+0],n=a[e+2],r=a[e+4];Math.max(t,n,r)>.9&&Math.min(t,n,r)<.1&&(t<.2&&(a[e+0]+=1),n<.2&&(a[e+2]+=1),r<.2&&(a[e+4]+=1))}}function d(e){i.push(e.x,e.y,e.z)}function f(t,n){let r=t*3;n.x=e[r+0],n.y=e[r+1],n.z=e[r+2]}function p(){let e=new H,t=new H,n=new H,r=new H,o=new V,s=new V,c=new V;for(let l=0,u=0;l<i.length;l+=9,u+=6){e.set(i[l+0],i[l+1],i[l+2]),t.set(i[l+3],i[l+4],i[l+5]),n.set(i[l+6],i[l+7],i[l+8]),o.set(a[u+0],a[u+1]),s.set(a[u+2],a[u+3]),c.set(a[u+4],a[u+5]),r.copy(e).add(t).add(n).divideScalar(3);let d=h(r);m(o,u+0,e,d),m(s,u+2,t,d),m(c,u+4,n,d)}}function m(e,t,n,r){r<0&&e.x===1&&(a[t]=e.x-1),n.x===0&&n.z===0&&(a[t]=r/2/Math.PI+.5)}function h(e){return Math.atan2(e.z,-e.x)}function g(e){return Math.atan2(-e.y,Math.sqrt(e.x*e.x+e.z*e.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.vertices,t.indices,t.radius,t.detail)}},Qi=class e extends Zi{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=1/n,i=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-r,-n,0,-r,n,0,r,-n,0,r,n,-r,-n,0,-r,n,0,r,-n,0,r,n,0,-n,0,-r,n,0,-r,-n,0,r,n,0,r];super(i,[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9],e,t),this.type=`DodecahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},$i=class{constructor(){this.type=`Curve`,this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){R(`Curve: .getPoint() not implemented.`)}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),i=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),i+=n.distanceTo(r),t.push(i),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,i=n.length,a;a=t||e*n[i-1];let o=0,s=i-1,c;for(;o<=s;)if(r=Math.floor(o+(s-o)/2),c=n[r]-a,c<0)o=r+1;else if(c>0)s=r-1;else{s=r;break}if(r=s,n[r]===a)return r/(i-1);let l=n[r],u=n[r+1]-l,d=(a-l)/u;return(r+d)/(i-1)}getTangent(e,t){let n=1e-4,r=e-n,i=e+n;r<0&&(r=0),i>1&&(i=1);let a=this.getPoint(r),o=this.getPoint(i),s=t||(a.isVector2?new V:new H);return s.copy(o).sub(a).normalize(),s}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new H,r=[],i=[],a=[],o=new H,s=new $t;for(let t=0;t<=e;t++){let n=t/e;r[t]=this.getTangentAt(n,new H)}i[0]=new H,a[0]=new H;let c=Number.MAX_VALUE,l=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);l<=c&&(c=l,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),i[0].crossVectors(r[0],o),a[0].crossVectors(r[0],i[0]);for(let t=1;t<=e;t++){if(i[t]=i[t-1].clone(),a[t]=a[t-1].clone(),o.crossVectors(r[t-1],r[t]),o.length()>2**-52){o.normalize();let e=Math.acos(B(r[t-1].dot(r[t]),-1,1));i[t].applyMatrix4(s.makeRotationAxis(o,e))}a[t].crossVectors(r[t],i[t])}if(t===!0){let t=Math.acos(B(i[0].dot(i[e]),-1,1));t/=e,r[0].dot(o.crossVectors(i[0],i[e]))>0&&(t=-t);for(let n=1;n<=e;n++)i[n].applyMatrix4(s.makeRotationAxis(r[n],t*n)),a[n].crossVectors(r[n],i[n])}return{tangents:r,normals:i,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:`Curve`,generator:`Curve.toJSON`}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},ea=class extends $i{constructor(e=0,t=0,n=1,r=1,i=0,a=Math.PI*2,o=!1,s=0){super(),this.isEllipseCurve=!0,this.type=`EllipseCurve`,this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=i,this.aEndAngle=a,this.aClockwise=o,this.aRotation=s}getPoint(e,t=new V){let n=t,r=Math.PI*2,i=this.aEndAngle-this.aStartAngle,a=Math.abs(i)<2**-52;for(;i<0;)i+=r;for(;i>r;)i-=r;i<2**-52&&(i=a?0:r),this.aClockwise===!0&&!a&&(i===r?i=-r:i-=r);let o=this.aStartAngle+e*i,s=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let e=Math.cos(this.aRotation),t=Math.sin(this.aRotation),n=s-this.aX,r=c-this.aY;s=n*e-r*t+this.aX,c=n*t+r*e+this.aY}return n.set(s,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},ta=class extends ea{constructor(e,t,n,r,i,a){super(e,t,n,n,r,i,a),this.isArcCurve=!0,this.type=`ArcCurve`}};function na(){let e=0,t=0,n=0,r=0;function i(i,a,o,s){e=i,t=o,n=-3*i+3*a-2*o-s,r=2*i-2*a+o+s}return{initCatmullRom:function(e,t,n,r,a){i(t,n,a*(n-e),a*(r-t))},initNonuniformCatmullRom:function(e,t,n,r,a,o,s){let c=(t-e)/a-(n-e)/(a+o)+(n-t)/o,l=(n-t)/o-(r-t)/(o+s)+(r-n)/s;c*=o,l*=o,i(t,n,c,l)},calc:function(i){let a=i*i,o=a*i;return e+t*i+n*a+r*o}}}var ra=new H,ia=new H,aa=new na,oa=new na,sa=new na,ca=class extends $i{constructor(e=[],t=!1,n=`centripetal`,r=.5){super(),this.isCatmullRomCurve3=!0,this.type=`CatmullRomCurve3`,this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new H){let n=t,r=this.points,i=r.length,a=(i-+!this.closed)*e,o=Math.floor(a),s=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/i)+1)*i:s===0&&o===i-1&&(o=i-2,s=1);let c,l;this.closed||o>0?c=r[(o-1)%i]:(ia.subVectors(r[0],r[1]).add(r[0]),c=ia);let u=r[o%i],d=r[(o+1)%i];if(this.closed||o+2<i?l=r[(o+2)%i]:(ra.subVectors(r[i-1],r[i-2]).add(r[i-1]),l=ra),this.curveType===`centripetal`||this.curveType===`chordal`){let e=this.curveType===`chordal`?.5:.25,t=c.distanceToSquared(u)**+e,n=u.distanceToSquared(d)**+e,r=d.distanceToSquared(l)**+e;n<1e-4&&(n=1),t<1e-4&&(t=n),r<1e-4&&(r=n),aa.initNonuniformCatmullRom(c.x,u.x,d.x,l.x,t,n,r),oa.initNonuniformCatmullRom(c.y,u.y,d.y,l.y,t,n,r),sa.initNonuniformCatmullRom(c.z,u.z,d.z,l.z,t,n,r)}else this.curveType===`catmullrom`&&(aa.initCatmullRom(c.x,u.x,d.x,l.x,this.tension),oa.initCatmullRom(c.y,u.y,d.y,l.y,this.tension),sa.initCatmullRom(c.z,u.z,d.z,l.z,this.tension));return n.set(aa.calc(s),oa.calc(s),sa.calc(s)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new H().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function la(e,t,n,r,i){let a=(r-t)*.5,o=(i-n)*.5,s=e*e,c=e*s;return(2*n-2*r+a+o)*c+(-3*n+3*r-2*a-o)*s+a*e+n}function ua(e,t){let n=1-e;return n*n*t}function da(e,t){return 2*(1-e)*e*t}function fa(e,t){return e*e*t}function pa(e,t,n,r){return ua(e,t)+da(e,n)+fa(e,r)}function ma(e,t){let n=1-e;return n*n*n*t}function ha(e,t){let n=1-e;return 3*n*n*e*t}function ga(e,t){return 3*(1-e)*e*e*t}function _a(e,t){return e*e*e*t}function va(e,t,n,r,i){return ma(e,t)+ha(e,n)+ga(e,r)+_a(e,i)}var ya=class extends $i{constructor(e=new V,t=new V,n=new V,r=new V){super(),this.isCubicBezierCurve=!0,this.type=`CubicBezierCurve`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new V){let n=t,r=this.v0,i=this.v1,a=this.v2,o=this.v3;return n.set(va(e,r.x,i.x,a.x,o.x),va(e,r.y,i.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ba=class extends $i{constructor(e=new H,t=new H,n=new H,r=new H){super(),this.isCubicBezierCurve3=!0,this.type=`CubicBezierCurve3`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new H){let n=t,r=this.v0,i=this.v1,a=this.v2,o=this.v3;return n.set(va(e,r.x,i.x,a.x,o.x),va(e,r.y,i.y,a.y,o.y),va(e,r.z,i.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},xa=class extends $i{constructor(e=new V,t=new V){super(),this.isLineCurve=!0,this.type=`LineCurve`,this.v1=e,this.v2=t}getPoint(e,t=new V){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new V){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Sa=class extends $i{constructor(e=new H,t=new H){super(),this.isLineCurve3=!0,this.type=`LineCurve3`,this.v1=e,this.v2=t}getPoint(e,t=new H){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new H){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ca=class extends $i{constructor(e=new V,t=new V,n=new V){super(),this.isQuadraticBezierCurve=!0,this.type=`QuadraticBezierCurve`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new V){let n=t,r=this.v0,i=this.v1,a=this.v2;return n.set(pa(e,r.x,i.x,a.x),pa(e,r.y,i.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},wa=class extends $i{constructor(e=new H,t=new H,n=new H){super(),this.isQuadraticBezierCurve3=!0,this.type=`QuadraticBezierCurve3`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new H){let n=t,r=this.v0,i=this.v1,a=this.v2;return n.set(pa(e,r.x,i.x,a.x),pa(e,r.y,i.y,a.y),pa(e,r.z,i.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ta=class extends $i{constructor(e=[]){super(),this.isSplineCurve=!0,this.type=`SplineCurve`,this.points=e}getPoint(e,t=new V){let n=t,r=this.points,i=(r.length-1)*e,a=Math.floor(i),o=i-a,s=r[a===0?a:a-1],c=r[a],l=r[a>r.length-2?r.length-1:a+1],u=r[a>r.length-3?r.length-1:a+2];return n.set(la(o,s.x,c.x,l.x,u.x),la(o,s.y,c.y,l.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new V().fromArray(n))}return this}},Ea=Object.freeze({__proto__:null,ArcCurve:ta,CatmullRomCurve3:ca,CubicBezierCurve:ya,CubicBezierCurve3:ba,EllipseCurve:ea,LineCurve:xa,LineCurve3:Sa,QuadraticBezierCurve:Ca,QuadraticBezierCurve3:wa,SplineCurve:Ta}),Da=class extends $i{constructor(){super(),this.type=`CurvePath`,this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?`LineCurve`:`LineCurve3`;this.curves.push(new Ea[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),r=this.getCurveLengths(),i=0;for(;i<r.length;){if(r[i]>=n){let e=r[i]-n,a=this.curves[i],o=a.getLength(),s=o===0?0:1-e/o;return a.getPointAt(s,t)}i++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let r=0,i=this.curves;r<i.length;r++){let a=i[r],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,s=a.getPoints(o);for(let e=0;e<s.length;e++){let r=s[e];n&&n.equals(r)||(t.push(r),n=r)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(n.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let n=this.curves[t];e.curves.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(new Ea[n.type]().fromJSON(n))}return this}},Oa=class extends Da{constructor(e){super(),this.type=`Path`,this.currentPoint=new V,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new xa(this.currentPoint.clone(),new V(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){let i=new Ca(this.currentPoint.clone(),new V(e,t),new V(n,r));return this.curves.push(i),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,i,a){let o=new ya(this.currentPoint.clone(),new V(e,t),new V(n,r),new V(i,a));return this.curves.push(o),this.currentPoint.set(i,a),this}splineThru(e){let t=new Ta([this.currentPoint.clone()].concat(e));return this.curves.push(t),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,i,a){let o=this.currentPoint.x,s=this.currentPoint.y;return this.absarc(e+o,t+s,n,r,i,a),this}absarc(e,t,n,r,i,a){return this.absellipse(e,t,n,n,r,i,a),this}ellipse(e,t,n,r,i,a,o,s){let c=this.currentPoint.x,l=this.currentPoint.y;return this.absellipse(e+c,t+l,n,r,i,a,o,s),this}absellipse(e,t,n,r,i,a,o,s){let c=new ea(e,t,n,r,i,a,o,s);if(this.curves.length>0){let e=c.getPoint(0);e.equals(this.currentPoint)||this.lineTo(e.x,e.y)}this.curves.push(c);let l=c.getPoint(1);return this.currentPoint.copy(l),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},ka=class extends Oa{constructor(e){super(e),this.uuid=st(),this.type=`Shape`,this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let n=this.holes[t];e.holes.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(new Oa().fromJSON(n))}return this}};function Aa(e,t,n=2){let r=t&&t.length,i=r?t[0]*n:e.length,a=ja(e,0,i,n,!0),o=[];if(!a||a.next===a.prev)return o;let s,c,l;if(r&&(a=Ra(e,t,a,n)),e.length>80*n){s=e[0],c=e[1];let t=s,r=c;for(let a=n;a<i;a+=n){let n=e[a],i=e[a+1];n<s&&(s=n),i<c&&(c=i),n>t&&(t=n),i>r&&(r=i)}l=Math.max(t-s,r-c),l=l===0?0:32767/l}return Na(a,o,n,s,c,l,0),o}function ja(e,t,n,r,i){let a;if(i===co(e,t,n,r)>0)for(let i=t;i<n;i+=r)a=ao(i/r|0,e[i],e[i+1],a);else for(let i=n-r;i>=t;i-=r)a=ao(i/r|0,e[i],e[i+1],a);return a&&Za(a,a.next)&&(oo(a),a=a.next),a}function Ma(e,t){if(!e)return e;t||=e;let n=e,r;do if(r=!1,!n.steiner&&(Za(n,n.next)||Xa(n.prev,n,n.next)===0)){if(oo(n),n=t=n.prev,n===n.next)break;r=!0}else n=n.next;while(r||n!==t);return t}function Na(e,t,n,r,i,a,o){if(!e)return;!o&&a&&Ua(e,r,i,a);let s=e;for(;e.prev!==e.next;){let c=e.prev,l=e.next;if(a?Fa(e,r,i,a):Pa(e)){t.push(c.i,e.i,l.i),oo(e),e=l.next,s=l.next;continue}if(e=l,e===s){o?o===1?(e=Ia(Ma(e),t),Na(e,t,n,r,i,a,2)):o===2&&La(e,t,n,r,i,a):Na(Ma(e),t,n,r,i,a,1);break}}}function Pa(e){let t=e.prev,n=e,r=e.next;if(Xa(t,n,r)>=0)return!1;let i=t.x,a=n.x,o=r.x,s=t.y,c=n.y,l=r.y,u=Math.min(i,a,o),d=Math.min(s,c,l),f=Math.max(i,a,o),p=Math.max(s,c,l),m=r.next;for(;m!==t;){if(m.x>=u&&m.x<=f&&m.y>=d&&m.y<=p&&Ja(i,s,a,c,o,l,m.x,m.y)&&Xa(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function Fa(e,t,n,r){let i=e.prev,a=e,o=e.next;if(Xa(i,a,o)>=0)return!1;let s=i.x,c=a.x,l=o.x,u=i.y,d=a.y,f=o.y,p=Math.min(s,c,l),m=Math.min(u,d,f),h=Math.max(s,c,l),g=Math.max(u,d,f),_=Ga(p,m,t,n,r),v=Ga(h,g,t,n,r),y=e.prevZ,b=e.nextZ;for(;y&&y.z>=_&&b&&b.z<=v;){if(y.x>=p&&y.x<=h&&y.y>=m&&y.y<=g&&y!==i&&y!==o&&Ja(s,u,c,d,l,f,y.x,y.y)&&Xa(y.prev,y,y.next)>=0||(y=y.prevZ,b.x>=p&&b.x<=h&&b.y>=m&&b.y<=g&&b!==i&&b!==o&&Ja(s,u,c,d,l,f,b.x,b.y)&&Xa(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;y&&y.z>=_;){if(y.x>=p&&y.x<=h&&y.y>=m&&y.y<=g&&y!==i&&y!==o&&Ja(s,u,c,d,l,f,y.x,y.y)&&Xa(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;b&&b.z<=v;){if(b.x>=p&&b.x<=h&&b.y>=m&&b.y<=g&&b!==i&&b!==o&&Ja(s,u,c,d,l,f,b.x,b.y)&&Xa(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function Ia(e,t){let n=e;do{let r=n.prev,i=n.next.next;!Za(r,i)&&Qa(r,n,n.next,i)&&no(r,i)&&no(i,r)&&(t.push(r.i,n.i,i.i),oo(n),oo(n.next),n=e=i),n=n.next}while(n!==e);return Ma(n)}function La(e,t,n,r,i,a){let o=e;do{let e=o.next.next;for(;e!==o.prev;){if(o.i!==e.i&&Ya(o,e)){let s=io(o,e);o=Ma(o,o.next),s=Ma(s,s.next),Na(o,t,n,r,i,a,0),Na(s,t,n,r,i,a,0);return}e=e.next}o=o.next}while(o!==e)}function Ra(e,t,n,r){let i=[];for(let n=0,a=t.length;n<a;n++){let o=ja(e,t[n]*r,n<a-1?t[n+1]*r:e.length,r,!1);o===o.next&&(o.steiner=!0),i.push(Ka(o))}i.sort(za);for(let e=0;e<i.length;e++)n=Ba(i[e],n);return n}function za(e,t){let n=e.x-t.x;return n===0&&(n=e.y-t.y,n===0&&(n=(e.next.y-e.y)/(e.next.x-e.x)-(t.next.y-t.y)/(t.next.x-t.x))),n}function Ba(e,t){let n=Va(e,t);if(!n)return t;let r=io(n,e);return Ma(r,r.next),Ma(n,n.next)}function Va(e,t){let n=t,r=e.x,i=e.y,a=-1/0,o;if(Za(e,n))return n;do{if(Za(e,n.next))return n.next;if(i<=n.y&&i>=n.next.y&&n.next.y!==n.y){let e=n.x+(i-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(e<=r&&e>a&&(a=e,o=n.x<n.next.x?n:n.next,e===r))return o}n=n.next}while(n!==t);if(!o)return null;let s=o,c=o.x,l=o.y,u=1/0;n=o;do{if(r>=n.x&&n.x>=c&&r!==n.x&&qa(i<l?r:a,i,c,l,i<l?a:r,i,n.x,n.y)){let t=Math.abs(i-n.y)/(r-n.x);no(n,e)&&(t<u||t===u&&(n.x>o.x||n.x===o.x&&Ha(o,n)))&&(o=n,u=t)}n=n.next}while(n!==s);return o}function Ha(e,t){return Xa(e.prev,e,t.prev)<0&&Xa(t.next,e,e.next)<0}function Ua(e,t,n,r){let i=e;do i.z===0&&(i.z=Ga(i.x,i.y,t,n,r)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==e);i.prevZ.nextZ=null,i.prevZ=null,Wa(i)}function Wa(e){let t,n=1;do{let r=e,i;e=null;let a=null;for(t=0;r;){t++;let o=r,s=0;for(let e=0;e<n&&(s++,o=o.nextZ,o);e++);let c=n;for(;s>0||c>0&&o;)s!==0&&(c===0||!o||r.z<=o.z)?(i=r,r=r.nextZ,s--):(i=o,o=o.nextZ,c--),a?a.nextZ=i:e=i,i.prevZ=a,a=i;r=o}a.nextZ=null,n*=2}while(t>1);return e}function Ga(e,t,n,r,i){return e=(e-n)*i|0,t=(t-r)*i|0,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,e|t<<1}function Ka(e){let t=e,n=e;do(t.x<n.x||t.x===n.x&&t.y<n.y)&&(n=t),t=t.next;while(t!==e);return n}function qa(e,t,n,r,i,a,o,s){return(i-o)*(t-s)>=(e-o)*(a-s)&&(e-o)*(r-s)>=(n-o)*(t-s)&&(n-o)*(a-s)>=(i-o)*(r-s)}function Ja(e,t,n,r,i,a,o,s){return(e!==o||t!==s)&&qa(e,t,n,r,i,a,o,s)}function Ya(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!to(e,t)&&(no(e,t)&&no(t,e)&&ro(e,t)&&(Xa(e.prev,e,t.prev)||Xa(e,t.prev,t))||Za(e,t)&&Xa(e.prev,e,e.next)>0&&Xa(t.prev,t,t.next)>0)}function Xa(e,t,n){return(t.y-e.y)*(n.x-t.x)-(t.x-e.x)*(n.y-t.y)}function Za(e,t){return e.x===t.x&&e.y===t.y}function Qa(e,t,n,r){let i=eo(Xa(e,t,n)),a=eo(Xa(e,t,r)),o=eo(Xa(n,r,e)),s=eo(Xa(n,r,t));return!!(i!==a&&o!==s||i===0&&$a(e,n,t)||a===0&&$a(e,r,t)||o===0&&$a(n,e,r)||s===0&&$a(n,t,r))}function $a(e,t,n){return t.x<=Math.max(e.x,n.x)&&t.x>=Math.min(e.x,n.x)&&t.y<=Math.max(e.y,n.y)&&t.y>=Math.min(e.y,n.y)}function eo(e){return e>0?1:e<0?-1:0}function to(e,t){let n=e;do{if(n.i!==e.i&&n.next.i!==e.i&&n.i!==t.i&&n.next.i!==t.i&&Qa(n,n.next,e,t))return!0;n=n.next}while(n!==e);return!1}function no(e,t){return Xa(e.prev,e,e.next)<0?Xa(e,t,e.next)>=0&&Xa(e,e.prev,t)>=0:Xa(e,t,e.prev)<0||Xa(e,e.next,t)<0}function ro(e,t){let n=e,r=!1,i=(e.x+t.x)/2,a=(e.y+t.y)/2;do n.y>a!=n.next.y>a&&n.next.y!==n.y&&i<(n.next.x-n.x)*(a-n.y)/(n.next.y-n.y)+n.x&&(r=!r),n=n.next;while(n!==e);return r}function io(e,t){let n=so(e.i,e.x,e.y),r=so(t.i,t.x,t.y),i=e.next,a=t.prev;return e.next=t,t.prev=e,n.next=i,i.prev=n,r.next=n,n.prev=r,a.next=r,r.prev=a,r}function ao(e,t,n,r){let i=so(e,t,n);return r?(i.next=r.next,i.prev=r,r.next.prev=i,r.next=i):(i.prev=i,i.next=i),i}function oo(e){e.next.prev=e.prev,e.prev.next=e.next,e.prevZ&&(e.prevZ.nextZ=e.nextZ),e.nextZ&&(e.nextZ.prevZ=e.prevZ)}function so(e,t,n){return{i:e,x:t,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function co(e,t,n,r){let i=0;for(let a=t,o=n-r;a<n;a+=r)i+=(e[o]-e[a])*(e[a+1]+e[o+1]),o=a;return i}var lo=class{static triangulate(e,t,n=2){return Aa(e,t,n)}},uo=class e{static area(e){let t=e.length,n=0;for(let r=t-1,i=0;i<t;r=i++)n+=e[r].x*e[i].y-e[i].x*e[r].y;return n*.5}static isClockWise(t){return e.area(t)<0}static triangulateShape(e,t){let n=[],r=[],i=[];fo(e),po(n,e);let a=e.length;t.forEach(fo);for(let e=0;e<t.length;e++)r.push(a),a+=t[e].length,po(n,t[e]);let o=lo.triangulate(n,r);for(let e=0;e<o.length;e+=3)i.push(o.slice(e,e+3));return i}};function fo(e){let t=e.length;t>2&&e[t-1].equals(e[0])&&e.pop()}function po(e,t){for(let n=0;n<t.length;n++)e.push(t[n].x),e.push(t[n].y)}var mo=class e extends Zi{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1];super(r,[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type=`IcosahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},ho=class e extends Ar{constructor(e=[new V(0,-.5),new V(.5,0),new V(0,.5)],t=12,n=0,r=Math.PI*2){super(),this.type=`LatheGeometry`,this.parameters={points:e,segments:t,phiStart:n,phiLength:r},t=Math.floor(t),r=B(r,0,Math.PI*2);let i=[],a=[],o=[],s=[],c=[],l=1/t,u=new H,d=new V,f=new H,p=new H,m=new H,h=0,g=0;for(let t=0;t<=e.length-1;t++)switch(t){case 0:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=g*1,f.y=-h,f.z=g*0,m.copy(f),f.normalize(),s.push(f.x,f.y,f.z);break;case e.length-1:s.push(m.x,m.y,m.z);break;default:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=g*1,f.y=-h,f.z=g*0,p.copy(f),f.x+=m.x,f.y+=m.y,f.z+=m.z,f.normalize(),s.push(f.x,f.y,f.z),m.copy(p)}for(let i=0;i<=t;i++){let f=n+i*l*r,p=Math.sin(f),m=Math.cos(f);for(let n=0;n<=e.length-1;n++){u.x=e[n].x*p,u.y=e[n].y,u.z=e[n].x*m,a.push(u.x,u.y,u.z),d.x=i/t,d.y=n/(e.length-1),o.push(d.x,d.y);let r=s[3*n+0]*p,l=s[3*n+1],f=s[3*n+0]*m;c.push(r,l,f)}}for(let n=0;n<t;n++)for(let t=0;t<e.length-1;t++){let r=t+n*e.length,a=r,o=r+e.length,s=r+e.length+1,c=r+1;i.push(a,o,c),i.push(s,c,o)}this.setIndex(i),this.setAttribute(`position`,new W(a,3)),this.setAttribute(`uv`,new W(o,2)),this.setAttribute(`normal`,new W(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.points,t.segments,t.phiStart,t.phiLength)}},go=class e extends Ar{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new W(p,3)),this.setAttribute(`normal`,new W(m,3)),this.setAttribute(`uv`,new W(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},_o=class e extends Ar{constructor(e=.5,t=1,n=32,r=1,i=0,a=Math.PI*2){super(),this.type=`RingGeometry`,this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:r,thetaStart:i,thetaLength:a},n=Math.max(3,n),r=Math.max(1,r);let o=[],s=[],c=[],l=[],u=e,d=(t-e)/r,f=new H,p=new V;for(let e=0;e<=r;e++){for(let e=0;e<=n;e++){let r=i+e/n*a;f.x=u*Math.cos(r),f.y=u*Math.sin(r),s.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/t+1)/2,p.y=(f.y/t+1)/2,l.push(p.x,p.y)}u+=d}for(let e=0;e<r;e++){let t=e*(n+1);for(let e=0;e<n;e++){let r=e+t,i=r,a=r+n+1,s=r+n+2,c=r+1;o.push(i,a,c),o.push(a,s,c)}}this.setIndex(o),this.setAttribute(`position`,new W(s,3)),this.setAttribute(`normal`,new W(c,3)),this.setAttribute(`uv`,new W(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},vo=class e extends Ar{constructor(e=new ka([new V(0,.5),new V(-.5,-.5),new V(.5,-.5)]),t=12){super(),this.type=`ShapeGeometry`,this.parameters={shapes:e,curveSegments:t};let n=[],r=[],i=[],a=[],o=0,s=0;if(Array.isArray(e)===!1)c(e);else for(let t=0;t<e.length;t++)c(e[t]),this.addGroup(o,s,t),o+=s,s=0;this.setIndex(n),this.setAttribute(`position`,new W(r,3)),this.setAttribute(`normal`,new W(i,3)),this.setAttribute(`uv`,new W(a,2));function c(e){let o=r.length/3,c=e.extractPoints(t),l=c.shape,u=c.holes;uo.isClockWise(l)===!1&&(l=l.reverse());for(let e=0,t=u.length;e<t;e++){let t=u[e];uo.isClockWise(t)===!0&&(u[e]=t.reverse())}let d=uo.triangulateShape(l,u);for(let e=0,t=u.length;e<t;e++){let t=u[e];l=l.concat(t)}for(let e=0,t=l.length;e<t;e++){let t=l[e];r.push(t.x,t.y,0),i.push(0,0,1),a.push(t.x,t.y)}for(let e=0,t=d.length;e<t;e++){let t=d[e],r=t[0]+o,i=t[1]+o,a=t[2]+o;n.push(r,i,a),s+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return yo(t,e)}static fromJSON(t,n){let r=[];for(let e=0,i=t.shapes.length;e<i;e++){let i=n[t.shapes[e]];r.push(i)}return new e(r,t.curveSegments)}};function yo(e,t){if(t.shapes=[],Array.isArray(e))for(let n=0,r=e.length;n<r;n++){let r=e[n];t.shapes.push(r.uuid)}else t.shapes.push(e.uuid);return t}var bo=class e extends Ar{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new H,d=new H,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new W(p,3)),this.setAttribute(`normal`,new W(m,3)),this.setAttribute(`uv`,new W(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},xo=class e extends Ar{constructor(e=1,t=.4,n=12,r=48,i=Math.PI*2,a=0,o=Math.PI*2){super(),this.type=`TorusGeometry`,this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:i,thetaStart:a,thetaLength:o},n=Math.floor(n),r=Math.floor(r);let s=[],c=[],l=[],u=[],d=new H,f=new H,p=new H;for(let s=0;s<=n;s++){let m=a+s/n*o;for(let a=0;a<=r;a++){let o=a/r*i;f.x=(e+t*Math.cos(m))*Math.cos(o),f.y=(e+t*Math.cos(m))*Math.sin(o),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),d.x=e*Math.cos(o),d.y=e*Math.sin(o),p.subVectors(f,d).normalize(),l.push(p.x,p.y,p.z),u.push(a/r),u.push(s/n)}}for(let e=1;e<=n;e++)for(let t=1;t<=r;t++){let n=(r+1)*e+t-1,i=(r+1)*(e-1)+t-1,a=(r+1)*(e-1)+t,o=(r+1)*e+t;s.push(n,i,o),s.push(i,a,o)}this.setIndex(s),this.setAttribute(`position`,new W(c,3)),this.setAttribute(`normal`,new W(l,3)),this.setAttribute(`uv`,new W(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function So(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(wo(i))i.isRenderTargetTexture?(R(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(wo(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function Co(e){let t={};for(let n=0;n<e.length;n++){let r=So(e[n]);for(let e in r)t[e]=r[e]}return t}function wo(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function To(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function Eo(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Lt.workingColorSpace}var Do={clone:So,merge:Co},Oo=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ko=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ao=class extends zr{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Oo,this.fragmentShader=ko,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=So(e.uniforms),this.uniformsGroups=To(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new U().setHex(r.value);break;case`v2`:this.uniforms[n].value=new V().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new H().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new Jt().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new Mt().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new $t().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},jo=class extends Ao{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},Mo=class extends zr{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type=`MeshStandardMaterial`,this.defines={STANDARD:``},this.color=new U(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new U(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new V(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new un,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:``},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},No=class extends zr{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type=`MeshLambertMaterial`,this.color=new U(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new U(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new V(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new un,this.combine=0,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Po=class extends zr{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=Le,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Fo=class extends zr{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Io(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function Lo(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var Ro=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];validate_interval:{seek:{let a;linear_scan:{forward_scan:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break forward_scan;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break seek}a=t.length;break linear_scan}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break seek}a=n,n=0;break linear_scan}break validate_interval}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],i=t[n-1],i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},zo=class extends Ro{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Fe,endingEnd:Fe}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case L:i=e,o=2*t-n;break;case Ie:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case L:a=e,s=2*n-t;break;case Ie:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},Bo=class extends Ro{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},Vo=class extends Ro{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Ho=class extends Ro{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=Go(n,t,g,y,r);i[p]=Uo(x,o,_,b,m)}return i}};function Uo(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function Wo(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function Go(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=Uo(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=Wo(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var Ko=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=Io(t,this.TimeBufferType),this.values=Io(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Io(e.times,Array),values:Io(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),Lo(e.settings)&&(n.settings={inTangents:Io(e.settings.inTangents,Array),outTangents:Io(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Vo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Bo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new zo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Ho(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Me:t=this.InterpolantFactoryMethodDiscrete;break;case I:t=this.InterpolantFactoryMethodLinear;break;case Ne:t=this.InterpolantFactoryMethodSmooth;break;case Pe:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return R(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Me;case this.InterpolantFactoryMethodLinear:return I;case this.InterpolantFactoryMethodSmooth:return Ne;case this.InterpolantFactoryMethodBezier:return Pe}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;Lo(this.settings)&&(qo(this.settings.inTangents,e),qo(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(z(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(z(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){z(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){z(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&qe(r))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){z(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===Ne,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,r=new n(this.name,e,t);return r.createInterpolant=this.createInterpolant,Lo(this.settings)&&(r.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),r}};function qo(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}Ko.prototype.ValueTypeName=``,Ko.prototype.TimeBufferType=Float32Array,Ko.prototype.ValueBufferType=Float32Array,Ko.prototype.DefaultInterpolation=I;var Jo=class extends Ko{constructor(e,t,n){super(e,t,n)}};Jo.prototype.ValueTypeName=`bool`,Jo.prototype.ValueBufferType=Array,Jo.prototype.DefaultInterpolation=Me,Jo.prototype.InterpolantFactoryMethodLinear=void 0,Jo.prototype.InterpolantFactoryMethodSmooth=void 0;var Yo=class extends Ko{constructor(e,t,n,r){super(e,t,n,r)}};Yo.prototype.ValueTypeName=`color`;var Xo=class extends Ko{constructor(e,t,n,r){super(e,t,n,r)}};Xo.prototype.ValueTypeName=`number`;var Zo=class extends Ro{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)kt.slerpFlat(i,0,a,c-o,a,c,s);return i}},Qo=class extends Ko{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new Zo(this.times,this.values,this.getValueSize(),e)}};Qo.prototype.ValueTypeName=`quaternion`,Qo.prototype.InterpolantFactoryMethodSmooth=void 0;var $o=class extends Ko{constructor(e,t,n){super(e,t,n)}};$o.prototype.ValueTypeName=`string`,$o.prototype.ValueBufferType=Array,$o.prototype.DefaultInterpolation=Me,$o.prototype.InterpolantFactoryMethodLinear=void 0,$o.prototype.InterpolantFactoryMethodSmooth=void 0;var es=class extends Ko{constructor(e,t,n,r){super(e,t,n,r)}};es.prototype.ValueTypeName=`vector`;var ts=class extends Dn{constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new U(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},ns=class extends ts{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type=`HemisphereLight`,this.position.copy(Dn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new U(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},rs=new $t,is=new H,as=new H,os=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new V(512,512),this.mapType=l,this.map=null,this.mapPass=null,this.matrix=new $t,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Pi,this._frameExtents=new V(1,1),this._viewportCount=1,this._viewports=[new Jt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;is.setFromMatrixPosition(e.matrixWorld),t.position.copy(is),as.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(as),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){rs.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(rs,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(rs)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},ss=new H,cs=new kt,ls=new H,us=class extends Dn{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new $t,this.projectionMatrix=new $t,this.projectionMatrixInverse=new $t,this.coordinateSystem=Ge,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(ss,cs,ls),ls.x===1&&ls.y===1&&ls.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ss,cs,ls.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(ss,cs,ls),ls.x===1&&ls.y===1&&ls.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ss,cs,ls.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},ds=new H,fs=new V,ps=new V,ms=class extends us{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=ot*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(at*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ot*2*Math.atan(Math.tan(at*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ds.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ds.x,ds.y).multiplyScalar(-e/ds.z),ds.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ds.x,ds.y).multiplyScalar(-e/ds.z)}getViewSize(e,t){return this.getViewBounds(e,fs,ps),t.subVectors(ps,fs)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(at*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},hs=class extends os{constructor(){super(new ms(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=ot*2*e.angle*this.focus,r=this.mapSize.width/this.mapSize.height*this.aspect,i=e.distance||t.far;(n!==t.fov||r!==t.aspect||i!==t.far)&&(t.fov=n,t.aspect=r,t.far=i,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},gs=class extends ts{constructor(e,t,n=0,r=Math.PI/3,i=0,a=2){super(e,t),this.isSpotLight=!0,this.type=`SpotLight`,this.position.copy(Dn.DEFAULT_UP),this.updateMatrix(),this.target=new Dn,this.distance=n,this.angle=r,this.penumbra=i,this.decay=a,this.map=null,this.shadow=new hs}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},_s=class extends os{constructor(){super(new ms(90,1,.5,500)),this.isPointLightShadow=!0}},vs=class extends ts{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type=`PointLight`,this.distance=n,this.decay=r,this.shadow=new _s}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},ys=class extends us{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},bs=class extends os{constructor(){super(new ys(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},xs=class extends ts{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(Dn.DEFAULT_UP),this.updateMatrix(),this.target=new Dn,this.shadow=new bs}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},Ss=-90,Cs=1,ws=class extends Dn{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new ms(Ss,Cs,e,t);r.layers=this.layers,this.add(r);let i=new ms(Ss,Cs,e,t);i.layers=this.layers,this.add(i);let a=new ms(Ss,Cs,e,t);a.layers=this.layers,this.add(a);let o=new ms(Ss,Cs,e,t);o.layers=this.layers,this.add(o);let s=new ms(Ss,Cs,e,t);s.layers=this.layers,this.add(s);let c=new ms(Ss,Cs,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.generateMipmaps;n.texture.generateMipmaps=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.generateMipmaps=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Ts=class extends ms{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}},Es=`\\[\\]\\.:\\/`,Ds=RegExp(`[\\[\\]\\.:\\/]`,`g`),Os=`[^\\[\\]\\.:\\/]`,ks=`[^`+Es.replace(`\\.`,``)+`]`,As=`((?:WC+[\\/:])*)`.replace(`WC`,Os),js=`(WCOD+)?`.replace(`WCOD`,ks),Ms=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,Os),Ns=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,Os),Ps=RegExp(`^`+As+js+Ms+Ns+`$`),Fs=[`material`,`materials`,`bones`,`map`],Is=class{constructor(e,t,n){let r=n||Ls.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Ls=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(Ds,``)}static parseTrackName(e){let t=Ps.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);Fs.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){R(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){z(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){z(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){z(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){z(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){z(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){z(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){z(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){let e=n.nodeName;z(`PropertyBinding: Trying to update property for track: `+e+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){z(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){z(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ls.Composite=Is,Ls.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},Ls.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},Ls.prototype.GetterByBindingType=[Ls.prototype._getValue_direct,Ls.prototype._getValue_array,Ls.prototype._getValue_arrayElement,Ls.prototype._getValue_toArray],Ls.prototype.SetterByBindingTypeAndVersioning=[[Ls.prototype._setValue_direct,Ls.prototype._setValue_direct_setNeedsUpdate,Ls.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ls.prototype._setValue_array,Ls.prototype._setValue_array_setNeedsUpdate,Ls.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ls.prototype._setValue_arrayElement,Ls.prototype._setValue_arrayElement_setNeedsUpdate,Ls.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ls.prototype._setValue_fromArray,Ls.prototype._setValue_fromArray_setNeedsUpdate,Ls.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]],class e{static{e.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}};function Rs(e,t,n,r){let i=zs(r);switch(n){case S:return e*t;case D:return e*t/i.components*i.byteLength;case O:return e*t/i.components*i.byteLength;case k:return e*t*2/i.components*i.byteLength;case A:return e*t*2/i.components*i.byteLength;case C:return e*t*3/i.components*i.byteLength;case w:return e*t*4/i.components*i.byteLength;case j:return e*t*4/i.components*i.byteLength;case M:case ee:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case N:case P:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case te:case re:return Math.max(e,16)*Math.max(t,8)/4;case F:case ne:return Math.max(e,8)*Math.max(t,8)/2;case ie:case ae:case se:case ce:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case oe:case le:case ue:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case de:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case fe:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case pe:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case me:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case he:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case ge:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case _e:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case ve:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case ye:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case be:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case xe:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case Se:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case Ce:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case we:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case Te:case Ee:case De:return Math.ceil(e/4)*Math.ceil(t/4)*16;case Oe:case ke:return Math.ceil(e/4)*Math.ceil(t/4)*8;case Ae:case je:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function zs(e){switch(e){case l:case u:return{byteLength:1,components:1};case f:case d:case g:return{byteLength:2,components:1};case _:case v:return{byteLength:2,components:4};case m:case p:case h:return{byteLength:4,components:1};case b:case x:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`186`}})),typeof window<`u`&&(window.__THREE__?R(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`186`);function Bs(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function Vs(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer();e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback();let s;if(r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=t.isFloat16BufferAttribute?e.HALF_FLOAT:e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let i=n.array,a=n.updateRanges;if(e.bindBuffer(r,t),a.length===0)e.bufferSubData(r,0,i);else{a.sort((e,t)=>e.start-t.start);let t=0;for(let e=1;e<a.length;e++){let n=a[t],r=a[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,a[t]=r)}a.length=t+1;for(let t=0,n=a.length;t<n;t++){let n=a[t];e.bufferSubData(r,n.start*i.BYTES_PER_ELEMENT,i,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}function i(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)}function a(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))}function o(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}return{get:i,remove:a,update:o}}var Hs={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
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
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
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
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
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
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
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
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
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
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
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
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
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
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,common:`#define PI 3.141592653589793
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
} // validated`,cube_uv_reflection_fragment:`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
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
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureCubeUV( envMap, envMapRotation * retroVec, roughness );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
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
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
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
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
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
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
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
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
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
	vec3 f0 = material.specularColorBlended;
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
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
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
	vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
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
}`,lights_fragment_begin:`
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
	#ifdef USE_LIGHT_PROBES_GRID
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		irradiance += getLightProbeGridIrradiance( probeWorldPos, probeWorldNormal );
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_CUBE_UV )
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
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#ifdef USE_LIGHT_PROBES_GRID
uniform highp sampler3D probesSH;
uniform vec3 probesMin;
uniform vec3 probesMax;
uniform vec3 probesResolution;
vec3 getLightProbeGridIrradiance( vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 resMinusOne = res - 1.0;
	vec3 probeSpacing = gridRange / resMinusOne;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.0, 1.0 );
	uvw = uvw * resMinusOne / res + 0.5 / res;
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
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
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
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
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
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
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
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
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
			shadowCoord.z += shadowBias;
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				float radius = shadowRadius * texelSize.x;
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
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float dp = ( shadowCameraNear * ( shadowCameraFar - viewSpaceZ ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp -= shadowBias;
			#else
				float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp += shadowBias;
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			vec2 sample0 = vogelDiskSample( 0, 5, phi );
			vec2 sample1 = vogelDiskSample( 1, 5, phi );
			vec2 sample2 = vogelDiskSample( 2, 5, phi );
			vec2 sample3 = vogelDiskSample( 3, 5, phi );
			vec2 sample4 = vogelDiskSample( 4, 5, phi );
			shadow = (
				texture( shadowMap, vec4( bd3D + ( tangent * sample0.x + bitangent * sample0.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample1.x + bitangent * sample1.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample2.x + bitangent * sample2.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample3.x + bitangent * sample3.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample4.x + bitangent * sample4.y ) * texelSize, dp ) )
			) * 0.2;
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
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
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
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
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
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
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
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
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
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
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
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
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
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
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
}`,depth_frag:`#if DEPTH_PACKING == 3200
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
}`,distance_vert:`#define DISTANCE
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
}`,distance_frag:`#define DISTANCE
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
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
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
}`,linedashed_frag:`uniform vec3 diffuse;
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
}`,meshbasic_vert:`#include <common>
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
}`,meshbasic_frag:`uniform vec3 diffuse;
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
}`,meshlambert_vert:`#define LAMBERT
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
}`,meshlambert_frag:`#define LAMBERT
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
#include <cube_uv_reflection_fragment>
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
}`,meshmatcap_vert:`#define MATCAP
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
}`,meshmatcap_frag:`#define MATCAP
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
}`,meshnormal_vert:`#define NORMAL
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
}`,meshnormal_frag:`#define NORMAL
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
}`,meshphong_vert:`#define PHONG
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
}`,meshphong_frag:`#define PHONG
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
#include <cube_uv_reflection_fragment>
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
}`,meshphysical_vert:`#define STANDARD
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
}`,meshphysical_frag:`#define STANDARD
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
}`,meshtoon_vert:`#define TOON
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
}`,meshtoon_frag:`#define TOON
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
}`,points_vert:`uniform float size;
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
}`,points_frag:`uniform vec3 diffuse;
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
}`,shadow_vert:`#include <common>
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
}`,shadow_frag:`uniform vec3 color;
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
}`,sprite_vert:`uniform float rotation;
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
}`,sprite_frag:`uniform vec3 diffuse;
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
}`},K={common:{diffuse:{value:new U(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Mt},alphaMap:{value:null},alphaMapTransform:{value:new Mt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Mt}},envmap:{envMap:{value:null},envMapRotation:{value:new Mt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Mt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Mt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Mt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Mt},normalScale:{value:new V(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Mt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Mt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Mt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Mt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new U(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new H},probesMax:{value:new H},probesResolution:{value:new H}},points:{diffuse:{value:new U(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Mt},alphaTest:{value:0},uvTransform:{value:new Mt}},sprite:{diffuse:{value:new U(16777215)},opacity:{value:1},center:{value:new V(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Mt},alphaMap:{value:null},alphaMapTransform:{value:new Mt},alphaTest:{value:0}}},Us={basic:{uniforms:Co([K.common,K.specularmap,K.envmap,K.aomap,K.lightmap,K.fog]),vertexShader:Hs.meshbasic_vert,fragmentShader:Hs.meshbasic_frag},lambert:{uniforms:Co([K.common,K.specularmap,K.envmap,K.aomap,K.lightmap,K.emissivemap,K.bumpmap,K.normalmap,K.displacementmap,K.fog,K.lights,{emissive:{value:new U(0)},envMapIntensity:{value:1}}]),vertexShader:Hs.meshlambert_vert,fragmentShader:Hs.meshlambert_frag},phong:{uniforms:Co([K.common,K.specularmap,K.envmap,K.aomap,K.lightmap,K.emissivemap,K.bumpmap,K.normalmap,K.displacementmap,K.fog,K.lights,{emissive:{value:new U(0)},specular:{value:new U(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Hs.meshphong_vert,fragmentShader:Hs.meshphong_frag},standard:{uniforms:Co([K.common,K.envmap,K.aomap,K.lightmap,K.emissivemap,K.bumpmap,K.normalmap,K.displacementmap,K.roughnessmap,K.metalnessmap,K.fog,K.lights,{emissive:{value:new U(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Hs.meshphysical_vert,fragmentShader:Hs.meshphysical_frag},toon:{uniforms:Co([K.common,K.aomap,K.lightmap,K.emissivemap,K.bumpmap,K.normalmap,K.displacementmap,K.gradientmap,K.fog,K.lights,{emissive:{value:new U(0)}}]),vertexShader:Hs.meshtoon_vert,fragmentShader:Hs.meshtoon_frag},matcap:{uniforms:Co([K.common,K.bumpmap,K.normalmap,K.displacementmap,K.fog,{matcap:{value:null}}]),vertexShader:Hs.meshmatcap_vert,fragmentShader:Hs.meshmatcap_frag},points:{uniforms:Co([K.points,K.fog]),vertexShader:Hs.points_vert,fragmentShader:Hs.points_frag},dashed:{uniforms:Co([K.common,K.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Hs.linedashed_vert,fragmentShader:Hs.linedashed_frag},depth:{uniforms:Co([K.common,K.displacementmap]),vertexShader:Hs.depth_vert,fragmentShader:Hs.depth_frag},normal:{uniforms:Co([K.common,K.bumpmap,K.normalmap,K.displacementmap,{opacity:{value:1}}]),vertexShader:Hs.meshnormal_vert,fragmentShader:Hs.meshnormal_frag},sprite:{uniforms:Co([K.sprite,K.fog]),vertexShader:Hs.sprite_vert,fragmentShader:Hs.sprite_frag},background:{uniforms:{uvTransform:{value:new Mt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Hs.background_vert,fragmentShader:Hs.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Mt}},vertexShader:Hs.backgroundCube_vert,fragmentShader:Hs.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Hs.cube_vert,fragmentShader:Hs.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Hs.equirect_vert,fragmentShader:Hs.equirect_frag},distance:{uniforms:Co([K.common,K.displacementmap,{referencePosition:{value:new H},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Hs.distance_vert,fragmentShader:Hs.distance_frag},shadow:{uniforms:Co([K.lights,K.fog,{color:{value:new U(0)},opacity:{value:1}}]),vertexShader:Hs.shadow_vert,fragmentShader:Hs.shadow_frag}};Us.physical={uniforms:Co([Us.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Mt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Mt},clearcoatNormalScale:{value:new V(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Mt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Mt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Mt},sheen:{value:0},sheenColor:{value:new U(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Mt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Mt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Mt},transmissionSamplerSize:{value:new V},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Mt},attenuationDistance:{value:0},attenuationColor:{value:new U(0)},specularColor:{value:new U(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Mt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Mt},anisotropyVector:{value:new V},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Mt}}]),vertexShader:Hs.meshphysical_vert,fragmentShader:Hs.meshphysical_frag};var Ws={r:0,b:0,g:0},Gs=new $t,Ks=new Mt;Ks.set(-1,0,0,0,1,0,0,0,1);function qs(e,t,n,r,i,a){let o=new U(0),s=i===!0?0:1,c,l,u=null,d=0,f=null;function p(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=e.backgroundBlurriness>0;n=t.get(n,r)}return n}function m(t){let r=!1,i=p(t);i===null?g(o,s):i&&i.isColor&&(g(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function h(t,n){let i=p(n);i&&(i.isCubeTexture||i.mapping===306)?(l===void 0&&(l=new G(new qi(1,1,1),new Ao({name:`BackgroundCubeMaterial`,uniforms:So(Us.backgroundCube.uniforms),vertexShader:Us.backgroundCube.vertexShader,fragmentShader:Us.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Gs.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isCubeTexture&&i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Ks),l.material.toneMapped=Lt.getTransfer(i.colorSpace)!==Ve,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new G(new go(2,2),new Ao({name:`BackgroundMaterial`,uniforms:So(Us.background.uniforms),vertexShader:Us.background.vertexShader,fragmentShader:Us.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=Lt.getTransfer(i.colorSpace)!==Ve,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))}function g(t,r){t.getRGB(Ws,Eo(e)),n.buffers.color.setClear(Ws.r,Ws.g,Ws.b,r,a)}function _(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,g(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,g(o,s)},render:m,addToRenderList:h,dispose:_}}function Js(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=f(null),a=i,o=!1;function s(n,r,i,s,c){let u=!1,f=d(n,s,i,r);a!==f&&(a=f,l(a.object)),u=p(n,s,i,c),u&&m(n,s,i,c),c!==null&&t.update(c,e.ELEMENT_ARRAY_BUFFER),(u||o)&&(o=!1,b(n,r,i,s),c!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(c).buffer))}function c(){return e.createVertexArray()}function l(t){return e.bindVertexArray(t)}function u(t){return e.deleteVertexArray(t)}function d(e,t,n,i){let a=i.wireframe===!0,o=r[t.id];o===void 0&&(o={},r[t.id]=o);let s=e.isInstancedMesh===!0?e.id:0,l=o[s];l===void 0&&(l={},o[s]=l);let u=l[n.id];u===void 0&&(u={},l[n.id]=u);let d=u[a];return d===void 0&&(d=f(c()),u[a]=d),d}function f(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function p(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function m(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function h(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function g(e){_(e,0)}function _(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function v(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function y(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function b(n,r,i,a){h();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.stride,p=s.offset;if(t.isInstancedInterleavedBuffer){for(let e=0;e<i.locationSize;e++)_(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}v()}function x(){T();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e]}}function S(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e.id]}function C(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)u(i[e].object),delete i[e];delete r[e.id]}}}function w(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)u(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}}function T(){E(),o=!0,a!==i&&(a=i,l(a.object))}function E(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:s,reset:T,resetDefaultState:E,dispose:x,releaseStatesOfGeometry:S,releaseStatesOfObject:w,releaseStatesOfProgram:C,initAttributes:h,enableAttribute:g,disableUnusedAttributes:v}}function Ys(e,t,n){let r;function i(e){r=e}function a(t,i){e.drawArrays(r,t,i),n.update(i,r,1)}function o(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))}function s(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}this.setMode=i,this.render=a,this.renderInstances=o,this.renderMultiDraw=s}function Xs(e,t,n,r){let i;function a(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)}function s(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))}function c(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let l=n.precision===void 0?`highp`:n.precision,u=c(l);u!==l&&(R(`WebGLRenderer:`,l,`not supported, using`,u,`instead.`),l=u);let d=n.logarithmicDepthBuffer===!0,f=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`);n.reversedDepthBuffer===!0&&f===!1&&R(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`);let p=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),m=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),h=e.getParameter(e.MAX_TEXTURE_SIZE),g=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),_=e.getParameter(e.MAX_VERTEX_ATTRIBS),v=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),y=e.getParameter(e.MAX_VARYING_VECTORS),b=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),x=e.getParameter(e.MAX_SAMPLES),S=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:s,precision:l,logarithmicDepthBuffer:d,reversedDepthBuffer:f,maxTextures:p,maxVertexTextures:m,maxTextureSize:h,maxCubemapSize:g,maxAttributes:_,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:b,maxSamples:x,samples:S}}function Zs(e){let t=this,n=null,r=0,i=!1,a=!1,o=new Lr,s=new Mt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,u(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=u(e,t,0)},this.setState=function(t,o,s){let d=t.clippingPlanes,f=t.clipIntersection,p=t.clipShadows,m=e.get(t);if(!i||d===null||d.length===0||a&&!p)a?u(null):l();else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=u(d,o,t,s);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(){c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0}function u(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var Qs=4,$s=6,ec=20,tc=256,nc=new ys,rc=new U,ic=null,ac=0,oc=0,sc=!1,cc=new H,lc=new H,uc=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=cc}=i;ic=this._renderer.getRenderTarget(),ac=this._renderer.getActiveCubeFace(),oc=this._renderer.getActiveMipmapLevel(),sc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(e,n,r,s,o),t>0&&this._blur(s,0,0,t),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=_c(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=gc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=2**this._lodMax}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(ic,ac,oc),this._renderer.xr.enabled=sc,e.scissorTest=!1,pc(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),ic=this._renderer.getRenderTarget(),ac=this._renderer.getActiveCubeFace(),oc=this._renderer.getActiveMipmapLevel(),sc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:o,minFilter:o,generateMipmaps:!1,type:g,format:w,colorSpace:ze,depthBuffer:!1},r=fc(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=fc(e,t,n);let{_lodMax:r}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods}=dc(r)),this._blurMaterial=hc(r,e,t),this._ggxMaterial=mc(r,e,t)}return r}_compileMaterial(e){let t=new G(new Ar,e);this._renderer.compile(t,nc)}_sceneToCubeUV(e,t,n,r,i){let a=new ms(90,1,t,n),o=[1,-1,1,1,1,1],s=[1,1,1,-1,-1,-1],c=this._renderer,l=c.autoClear,u=c.toneMapping;c.getClearColor(rc),c.toneMapping=0,c.autoClear=!1,c.state.buffers.depth.getReversed()&&(c.setRenderTarget(r),c.clearDepth(),c.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new G(new qi,new si({name:`PMREM.Background`,side:1,depthWrite:!1,depthTest:!1})));let d=this._backgroundBox,f=d.material,p=!1,m=e.background;m?m.isColor&&(f.color.copy(m),e.background=null,p=!0):(f.color.copy(rc),p=!0);for(let t=0;t<6;t++){let n=t%3;n===0?(a.up.set(0,o[t],0),a.position.set(i.x,i.y,i.z),a.lookAt(i.x+s[t],i.y,i.z)):n===1?(a.up.set(0,0,o[t]),a.position.set(i.x,i.y,i.z),a.lookAt(i.x,i.y+s[t],i.z)):(a.up.set(0,o[t],0),a.position.set(i.x,i.y,i.z),a.lookAt(i.x,i.y,i.z+s[t]));let l=this._cubeSize;pc(r,n*l,t>2?l:0,l,l),c.setRenderTarget(r),p&&c.render(d,a),c.render(e,a)}c.toneMapping=u,c.autoClear=l,e.background=m}_textureToCubeUV(e,t){let n=this._renderer,r=e.mapping===301||e.mapping===302;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=_c()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=gc());let i=r?this._cubemapMaterial:this._equirectMaterial,a=this._lodMeshes[0];a.material=i;let o=i.uniforms;o.envMap.value=e;let s=this._cubeSize;pc(t,0,0,3*s,2*s),n.setRenderTarget(t),n.render(a,nc)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let r=this._lodMeshes.length;for(let t=1;t<r;t++)this._applyGGXFilter(e,t-1,t);t.autoClear=n}_applyGGXFilter(e,t,n){let r=this._renderer,i=this._pingPongRenderTarget,a=this._ggxMaterial,o=this._lodMeshes[n];o.material=a;let s=a.uniforms,c=n/(this._lodMeshes.length-1),l=t/(this._lodMeshes.length-1),u=Math.sqrt(c*c-l*l)*(c*1.25),{_lodMax:d}=this,f=this._sizeLods[n],p=3*f*(n>d-Qs?n-d+Qs:0),m=4*(this._cubeSize-f);s.envMap.value=e.texture,s.roughness.value=u,s.mipInt.value=d-t,pc(i,p,m,3*f,2*f),r.setRenderTarget(i),r.render(o,nc),s.envMap.value=i.texture,s.roughness.value=0,s.mipInt.value=d-n,pc(e,p,m,3*f,2*f),r.setRenderTarget(e),r.render(o,nc)}_blur(e,t,n,r){let i=this._pingPongRenderTarget,a=Math.min(r,Math.PI)/Math.SQRT2;this._blurPass(e,i,t,n,a),this._blurPass(i,e,n,n,a)}_blurPass(e,t,n,r,i){let a=this._renderer,o=this._blurMaterial,s=this._lodMeshes[r];s.material=o;let c=o.uniforms;c.envMap.value=e.texture,c.sigma.value=i,c.mipInt.value=this._lodMax-n;let l=this._sizeLods[r];pc(t,3*l*(r>this._lodMax-Qs?r-this._lodMax+Qs:0),4*(this._cubeSize-l),3*l,2*l),a.setRenderTarget(t),a.render(s,nc)}};function dc(e){let t=[],n=[],r=e,i=e-Qs+1+$s;for(let e=0;e<i;e++){let e=2**r;t.push(e);let i=1/(e-2),a=-i,o=1+i,s=[a,a,o,a,o,o,a,a,o,o,a,o],c=new Float32Array(108),l=new Float32Array(108);for(let e=0;e<6;e++){let t=e%3*2/3-1,n=e>2?0:-1,r=[t,n,0,t+2/3,n,0,t+2/3,n+1,0,t,n,0,t+2/3,n+1,0,t,n+1,0];c.set(r,18*e);for(let t=0;t<6;t++){let n=s[t*2]*2-1,r=s[t*2+1]*2-1;e===0?lc.set(1,r,n):e===1?lc.set(-n,1,-r):e===2?lc.set(-n,r,1):e===3?lc.set(-1,r,-n):e===4?lc.set(-n,-1,r):lc.set(n,r,-1),lc.toArray(l,(e*6+t)*3)}}let u=new Ar;u.setAttribute(`position`,new gr(c,3)),u.setAttribute(`outputDirection`,new gr(l,3)),n.push(new G(u,null)),r>Qs&&r--}return{lodMeshes:n,sizeLods:t}}function fc(e,t,n){let r=new Xt(e,t,n);return r.texture.mapping=306,r.texture.name=`PMREM.cubeUv`,r.scissorTest=!0,r}function pc(e,t,n,r,i){e.viewport.set(t,n,r,i),e.scissor.set(t,n,r,i)}function mc(e,t,n){return new Ao({name:`PMREMGGXConvolution`,defines:{GGX_SAMPLES:tc,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${e}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:vc(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float roughness;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359

			// Van der Corput radical inverse
			float radicalInverse_VdC(uint bits) {
				bits = (bits << 16u) | (bits >> 16u);
				bits = ((bits & 0x55555555u) << 1u) | ((bits & 0xAAAAAAAAu) >> 1u);
				bits = ((bits & 0x33333333u) << 2u) | ((bits & 0xCCCCCCCCu) >> 2u);
				bits = ((bits & 0x0F0F0F0Fu) << 4u) | ((bits & 0xF0F0F0F0u) >> 4u);
				bits = ((bits & 0x00FF00FFu) << 8u) | ((bits & 0xFF00FF00u) >> 8u);
				return float(bits) * 2.3283064365386963e-10; // / 0x100000000
			}

			// Hammersley sequence
			vec2 hammersley(uint i, uint N) {
				return vec2(float(i) / float(N), radicalInverse_VdC(i));
			}

			// GGX VNDF importance sampling (Eric Heitz 2018)
			// "Sampling the GGX Distribution of Visible Normals"
			// https://jcgt.org/published/0007/04/01/
			vec3 importanceSampleGGX_VNDF(vec2 Xi, vec3 V, float roughness) {
				float alpha = roughness * roughness;

				// Section 4.1: Orthonormal basis
				vec3 T1 = vec3(1.0, 0.0, 0.0);
				vec3 T2 = cross(V, T1);

				// Section 4.2: Parameterization of projected area
				float r = sqrt(Xi.x);
				float phi = 2.0 * PI * Xi.y;
				float t1 = r * cos(phi);
				float t2 = r * sin(phi);
				float s = 0.5 * (1.0 + V.z);
				t2 = (1.0 - s) * sqrt(1.0 - t1 * t1) + s * t2;

				// Section 4.3: Reprojection onto hemisphere
				vec3 Nh = t1 * T1 + t2 * T2 + sqrt(max(0.0, 1.0 - t1 * t1 - t2 * t2)) * V;

				// Section 3.4: Transform back to ellipsoid configuration
				return normalize(vec3(alpha * Nh.x, alpha * Nh.y, max(0.0, Nh.z)));
			}

			void main() {
				vec3 N = normalize(vOutputDirection);
				vec3 V = N; // Assume view direction equals normal for pre-filtering

				vec3 prefilteredColor = vec3(0.0);
				float totalWeight = 0.0;

				// For very low roughness, just sample the environment directly
				if (roughness < 0.001) {
					gl_FragColor = vec4(bilinearCubeUV(envMap, N, mipInt), 1.0);
					return;
				}

				// Tangent space basis for VNDF sampling
				vec3 up = abs(N.z) < 0.999 ? vec3(0.0, 0.0, 1.0) : vec3(1.0, 0.0, 0.0);
				vec3 tangent = normalize(cross(up, N));
				vec3 bitangent = cross(N, tangent);

				for(uint i = 0u; i < uint(GGX_SAMPLES); i++) {
					vec2 Xi = hammersley(i, uint(GGX_SAMPLES));

					// For PMREM, V = N, so in tangent space V is always (0, 0, 1)
					vec3 H_tangent = importanceSampleGGX_VNDF(Xi, vec3(0.0, 0.0, 1.0), roughness);

					// Transform H back to world space
					vec3 H = normalize(tangent * H_tangent.x + bitangent * H_tangent.y + N * H_tangent.z);
					vec3 L = normalize(2.0 * dot(V, H) * H - V);

					float NdotL = max(dot(N, L), 0.0);

					if(NdotL > 0.0) {
						// Sample environment at fixed mip level
						// VNDF importance sampling handles the distribution filtering
						vec3 sampleColor = bilinearCubeUV(envMap, L, mipInt);

						// Weight by NdotL for the split-sum approximation
						// VNDF PDF naturally accounts for the visible microfacet distribution
						prefilteredColor += sampleColor * NdotL;
						totalWeight += NdotL;
					}
				}

				if (totalWeight > 0.0) {
					prefilteredColor = prefilteredColor / totalWeight;
				}

				gl_FragColor = vec4(prefilteredColor, 1.0);
			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function hc(e,t,n){return new Ao({name:`SphericalGaussianBlur`,defines:{SAMPLES:ec,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${e}.0`},uniforms:{envMap:{value:null},sigma:{value:0},mipInt:{value:0}},vertexShader:vc(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float sigma;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359
			#define GOLDEN_ANGLE 2.39996322973

			void main() {

				if ( sigma == 0.0 ) {

					gl_FragColor = vec4( bilinearCubeUV( envMap, vOutputDirection, mipInt ), 1.0 );
					return;

				}

				vec3 outputDirection = normalize( vOutputDirection );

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

					accumColor += weight * bilinearCubeUV( envMap, sampleDirection, mipInt );
					accumWeight += weight;

				}

				gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function gc(){return new Ao({name:`EquirectangularToCubeUV`,uniforms:{envMap:{value:null}},vertexShader:vc(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})}function _c(){return new Ao({name:`CubemapToCubeUV`,uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:vc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function vc(){return`

		precision mediump float;
		precision mediump int;

		attribute vec3 outputDirection;

		varying vec3 vOutputDirection;

		void main() {

			vOutputDirection = outputDirection;
			gl_Position = vec4( position, 1.0 );

		}
	`}var yc=class extends Xt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new Hi(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new qi(5,5,5),i=new Ao({name:`CubemapFromEquirect`,uniforms:So(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new G(r,i),s=t.minFilter;return t.minFilter===1008&&(t.minFilter=o),new ws(1,10,this).update(e,a),t.minFilter=s,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}};function bc(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t=!1){return e==null?null:t?o(e):a(e)}function a(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n)){let e=t.get(n).texture;return s(e,n.mapping)}{let r=n.image;if(r&&r.height>0){let i=new yc(r.height);return i.fromEquirectangularTexture(e,n),t.set(n,i),n.addEventListener(`dispose`,l),s(i.texture,n.mapping)}return null}}}return n}function o(t){if(t&&t.isTexture){let i=t.mapping,a=i===303||i===304,o=i===301||i===302;if(a||o){let i=n.get(t),s=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==s)return r===null&&(r=new uc(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let s=t.image;return a&&s&&s.height>0||o&&s&&c(s)?(r===null&&(r=new uc(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,u),i.texture):null}}}return t}function s(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function c(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function l(e){let n=e.target;n.removeEventListener(`dispose`,l);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function u(e){let t=e.target;t.removeEventListener(`dispose`,u);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}function d(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}return{get:i,dispose:d}}function xc(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&$e(`WebGLRenderer: `+e+` extension not supported.`),t}}}function Sc(e,t,n,r){let i={},a=new WeakMap;function o(e){let s=e.target;s.index!==null&&t.remove(s.index);for(let e in s.attributes)t.remove(s.attributes[e]);s.removeEventListener(`dispose`,o),delete i[s.id];let c=a.get(s);c&&(t.remove(c),a.delete(s)),r.releaseStatesOfGeometry(s),s.isInstancedBufferGeometry===!0&&delete s._maxInstanceCount,n.memory.geometries--}function s(e,t){return i[t.id]===!0?t:(t.addEventListener(`dispose`,o),i[t.id]=!0,n.memory.geometries++,t)}function c(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)}function l(e){let n=[],r=e.index,i=e.attributes.position,o=0;if(i===void 0)return;if(r!==null){let e=r.array;o=r.version;for(let t=0,r=e.length;t<r;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];n.push(r,i,i,a,a,r)}}else{let e=i.array;o=i.version;for(let t=0,r=e.length/3-1;t<r;t+=3){let e=t+0,r=t+1,i=t+2;n.push(e,r,r,i,i,e)}}let s=new(i.count>=65535?vr:_r)(n,1);s.version=o;let c=a.get(e);c&&t.remove(c),a.set(e,s)}function u(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)}return{get:s,update:c,getWireframeAttribute:u}}function Cc(e,t,n){let r;function i(e){r=e}let a,o;function s(e){a=e.type,o=e.bytesPerElement}function c(t,i){e.drawElements(r,i,a,t*o),n.update(i,r,1)}function l(t,i,s){s!==0&&(e.drawElementsInstanced(r,i,a,t*o,s),n.update(i,r,s))}function u(e,i,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,i,0,a,e,0,o);let s=0;for(let e=0;e<o;e++)s+=i[e];n.update(s,r,1)}this.setMode=i,this.setIndex=s,this.render=c,this.renderInstances=l,this.renderMultiDraw=u}function wc(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function r(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:z(`WebGLInfo: Unknown draw mode:`,r)}}function i(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:i,update:r}}function Tc(e,t,n){let r=new WeakMap,i=new Jt;function a(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let g=new Float32Array(p*m*4*u),_=new Zt(g,p,m,u);_.type=h,_.needsUpdate=!0;let v=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*v;e===!0&&(i.fromBufferAttribute(r,t),g[d+s+0]=i.x,g[d+s+1]=i.y,g[d+s+2]=i.z,g[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),g[d+s+4]=i.x,g[d+s+5]=i.y,g[d+s+6]=i.z,g[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),g[d+s+8]=i.x,g[d+s+9]=i.y,g[d+s+10]=i.z,g[d+s+11]=u.itemSize===4?i.w:1)}}d={count:u,texture:_,size:new V(p,m)},r.set(o,d);function y(){_.dispose(),r.delete(o),o.removeEventListener(`dispose`,y)}o.addEventListener(`dispose`,y)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}return{update:a}}function Ec(e,t,n,r,i){let a=new WeakMap;function o(r){let o=i.render.frame,s=r.geometry,l=t.get(r,s);if(a.get(l)!==o&&(t.update(l),a.set(l,o)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,c)===!1&&r.addEventListener(`dispose`,c),a.get(r)!==o&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,o))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==o&&(e.update(),a.set(e,o))}return l}function s(){a=new WeakMap}function c(e){let t=e.target;t.removeEventListener(`dispose`,c),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:o,dispose:s}}var Dc={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function Oc(e,t,n,r,i,a){let o=new Xt(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=new Ar;l.setAttribute(`position`,new W([-1,3,0,-1,-1,0,3,-1,0],3)),l.setAttribute(`uv`,new W([0,2,0,0,2,0],2));let u=new jo({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new G(l,u),f=new ys(-1,1,1,-1,0,1),p=null,m=null,h=!1,_,v=null,y=[],b=!1;this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<y.length;n++){let r=y[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){y=e,b=y.length>0&&y[0].isRenderPass===!0;let t=o.width,n=o.height;y.length>0&&s===null&&(s=new Xt(t,n,{type:g,depthBuffer:!1,stencilBuffer:!1}),c=new Xt(t,n,{type:g,depthBuffer:!1,stencilBuffer:!1}));for(let e=0;e<y.length;e++){let r=y[e];r.setSize&&r.setSize(t,n)}},this.begin=function(e,t){if(h||e.toneMapping===0&&y.length===0)return!1;if(v=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return b===!1&&e.setRenderTarget(o),_=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return b},this.end=function(e,t){e.toneMapping=_,h=!0;let n=o,r=s;for(let i=0;i<y.length;i++){let a=y[i];a.enabled!==!1&&(a.render(e,r,n,t),a.needsSwap!==!1&&(n=r,r=r===s?c:s))}if(p!==e.outputColorSpace||m!==e.toneMapping){p=e.outputColorSpace,m=e.toneMapping,u.defines={},Lt.getTransfer(p)===`srgb`&&(u.defines.SRGB_TRANSFER=``);let t=Dc[m];t&&(u.defines[t]=``),u.needsUpdate=!0}u.uniforms.tDiffuse.value=n.texture,e.setRenderTarget(v),e.render(d,f),v=null,h=!1},this.isCompositing=function(){return h},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),l.dispose(),u.dispose()}}var kc=new qt,Ac=new Wi(1,1),jc=new Zt,Mc=new Qt,Nc=new Hi,Pc=[],Fc=[],Ic=new Float32Array(16),Lc=new Float32Array(9),Rc=new Float32Array(4);function zc(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=Pc[i];if(a===void 0&&(a=new Float32Array(i),Pc[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function Bc(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function Vc(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function Hc(e,t){let n=Fc[t];n===void 0&&(n=new Int32Array(t),Fc[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function Uc(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function Wc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Bc(n,t))return;e.uniform2fv(this.addr,t),Vc(n,t)}}function Gc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(Bc(n,t))return;e.uniform3fv(this.addr,t),Vc(n,t)}}function Kc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Bc(n,t))return;e.uniform4fv(this.addr,t),Vc(n,t)}}function qc(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Bc(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),Vc(n,t)}else{if(Bc(n,r))return;Rc.set(r),e.uniformMatrix2fv(this.addr,!1,Rc),Vc(n,r)}}function Jc(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Bc(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),Vc(n,t)}else{if(Bc(n,r))return;Lc.set(r),e.uniformMatrix3fv(this.addr,!1,Lc),Vc(n,r)}}function Yc(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Bc(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),Vc(n,t)}else{if(Bc(n,r))return;Ic.set(r),e.uniformMatrix4fv(this.addr,!1,Ic),Vc(n,r)}}function Xc(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function Zc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Bc(n,t))return;e.uniform2iv(this.addr,t),Vc(n,t)}}function Qc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Bc(n,t))return;e.uniform3iv(this.addr,t),Vc(n,t)}}function $c(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Bc(n,t))return;e.uniform4iv(this.addr,t),Vc(n,t)}}function el(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function tl(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Bc(n,t))return;e.uniform2uiv(this.addr,t),Vc(n,t)}}function nl(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Bc(n,t))return;e.uniform3uiv(this.addr,t),Vc(n,t)}}function rl(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Bc(n,t))return;e.uniform4uiv(this.addr,t),Vc(n,t)}}function il(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;this.type===e.SAMPLER_2D_SHADOW?(Ac.compareFunction=n.isReversedDepthBuffer()?518:515,a=Ac):a=kc,n.setTexture2D(t||a,i)}function al(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||Mc,i)}function ol(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTextureCube(t||Nc,i)}function sl(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||jc,i)}function cl(e){switch(e){case 5126:return Uc;case 35664:return Wc;case 35665:return Gc;case 35666:return Kc;case 35674:return qc;case 35675:return Jc;case 35676:return Yc;case 5124:case 35670:return Xc;case 35667:case 35671:return Zc;case 35668:case 35672:return Qc;case 35669:case 35673:return $c;case 5125:return el;case 36294:return tl;case 36295:return nl;case 36296:return rl;case 35678:case 36198:case 36298:case 36306:case 35682:return il;case 35679:case 36299:case 36307:return al;case 35680:case 36300:case 36308:case 36293:return ol;case 36289:case 36303:case 36311:case 36292:return sl}}function ll(e,t){e.uniform1fv(this.addr,t)}function ul(e,t){let n=zc(t,this.size,2);e.uniform2fv(this.addr,n)}function dl(e,t){let n=zc(t,this.size,3);e.uniform3fv(this.addr,n)}function fl(e,t){let n=zc(t,this.size,4);e.uniform4fv(this.addr,n)}function pl(e,t){let n=zc(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function ml(e,t){let n=zc(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function hl(e,t){let n=zc(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function gl(e,t){e.uniform1iv(this.addr,t)}function _l(e,t){e.uniform2iv(this.addr,t)}function vl(e,t){e.uniform3iv(this.addr,t)}function yl(e,t){e.uniform4iv(this.addr,t)}function bl(e,t){e.uniform1uiv(this.addr,t)}function xl(e,t){e.uniform2uiv(this.addr,t)}function Sl(e,t){e.uniform3uiv(this.addr,t)}function Cl(e,t){e.uniform4uiv(this.addr,t)}function wl(e,t,n){let r=this.cache,i=t.length,a=Hc(n,i);Bc(r,a)||(e.uniform1iv(this.addr,a),Vc(r,a));let o;o=this.type===e.SAMPLER_2D_SHADOW?Ac:kc;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function Tl(e,t,n){let r=this.cache,i=t.length,a=Hc(n,i);Bc(r,a)||(e.uniform1iv(this.addr,a),Vc(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||Mc,a[e])}function El(e,t,n){let r=this.cache,i=t.length,a=Hc(n,i);Bc(r,a)||(e.uniform1iv(this.addr,a),Vc(r,a));for(let e=0;e!==i;++e)n.setTextureCube(t[e]||Nc,a[e])}function Dl(e,t,n){let r=this.cache,i=t.length,a=Hc(n,i);Bc(r,a)||(e.uniform1iv(this.addr,a),Vc(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||jc,a[e])}function Ol(e){switch(e){case 5126:return ll;case 35664:return ul;case 35665:return dl;case 35666:return fl;case 35674:return pl;case 35675:return ml;case 35676:return hl;case 5124:case 35670:return gl;case 35667:case 35671:return _l;case 35668:case 35672:return vl;case 35669:case 35673:return yl;case 5125:return bl;case 36294:return xl;case 36295:return Sl;case 36296:return Cl;case 35678:case 36198:case 36298:case 36306:case 35682:return wl;case 35679:case 36299:case 36307:return Tl;case 35680:case 36300:case 36308:case 36293:return El;case 36289:case 36303:case 36311:case 36292:return Dl}}var kl=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=cl(t.type)}},Al=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Ol(t.type)}},jl=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},Ml=/(\w+)(\])?(\[|\.)?/g;function Nl(e,t){e.seq.push(t),e.map[t.id]=t}function Pl(e,t,n){let r=e.name,i=r.length;for(Ml.lastIndex=0;;){let a=Ml.exec(r),o=Ml.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){Nl(n,l===void 0?new kl(s,e,t):new Al(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new jl(s),Nl(n,e)),n=e}}}var Fl=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);Pl(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function Il(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var Ll=37297,Rl=0;function zl(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var Bl=new Mt;function Vl(e){Lt._getMatrix(Bl,Lt.workingColorSpace,e);let t=`mat3( ${Bl.elements.map(e=>e.toFixed(4))} )`;switch(Lt.getTransfer(e)){case Be:return[t,`LinearTransferOETF`];case Ve:return[t,`sRGBTransferOETF`];default:return R(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function Hl(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+zl(e.getShaderSource(t),r)}return i}function Ul(e,t){let n=Vl(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( value.rgb * ${n[0]}, value.a ) );`,`}`].join(`
`)}var Wl={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`};function Gl(e,t){let n=Wl[t];return n===void 0?(R(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 `+e+`( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 `+e+`( vec3 color ) { return `+n+`ToneMapping( color ); }`}var Kl=new H;function ql(){return Lt.getLuminanceCoefficients(Kl),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${Kl.x.toFixed(4)}, ${Kl.y.toFixed(4)}, ${Kl.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)}function Jl(e){return[e.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,e.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(Zl).join(`
`)}function Yl(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function Xl(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function Zl(e){return e!==``}function Ql(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function $l(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var eu=/^[ \t]*#include +<([\w\d./]+)>/gm;function tu(e){return e.replace(eu,ru)}var nu=new Map;function ru(e,t){let n=Hs[t];if(n===void 0){let e=nu.get(t);if(e!==void 0)n=Hs[e],R(`WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.`,t,e);else throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`)}return tu(n)}var iu=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function au(e){return e.replace(iu,ou)}function ou(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function su(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}var cu={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`};function lu(e){return cu[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}var uu={301:`ENVMAP_TYPE_CUBE`,302:`ENVMAP_TYPE_CUBE`,306:`ENVMAP_TYPE_CUBE_UV`};function du(e){return e.envMap===!1?`ENVMAP_TYPE_CUBE`:uu[e.envMapMode]||`ENVMAP_TYPE_CUBE`}var fu={302:`ENVMAP_MODE_REFRACTION`};function pu(e){return e.envMap===!1?`ENVMAP_MODE_REFLECTION`:fu[e.envMapMode]||`ENVMAP_MODE_REFLECTION`}var mu={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function hu(e){return e.envMap===!1?`ENVMAP_BLENDING_NONE`:mu[e.combine]||`ENVMAP_BLENDING_NONE`}function gu(e){let t=e.envMapCubeUVHeight;if(t===null)return null;let n=Math.log2(t)-2,r=1/t;return{texelWidth:1/(3*Math.max(2**n,112)),texelHeight:r,maxMip:n}}function _u(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=lu(n),l=du(n),u=pu(n),d=hu(n),f=gu(n),p=Jl(n),m=Yl(a),h=i.createProgram(),g,_,v=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,m].filter(Zl).join(`
`),g.length>0&&(g+=`
`),_=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,m].filter(Zl).join(`
`),_.length>0&&(_+=`
`)):(g=[su(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,m,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(Zl).join(`
`),_=[su(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,m,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,f?`#define CUBEUV_TEXEL_WIDTH `+f.texelWidth:``,f?`#define CUBEUV_TEXEL_HEIGHT `+f.texelHeight:``,f?`#define CUBEUV_MAX_MIP `+f.maxMip+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.numLightProbeGrids>0?`#define USE_LIGHT_PROBES_GRID`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:Hs.tonemapping_pars_fragment,n.toneMapping===0?``:Gl(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,Hs.colorspace_pars_fragment,Ul(`linearToOutputTexel`,n.outputColorSpace),ql(),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(Zl).join(`
`)),o=tu(o),o=Ql(o,n),o=$l(o,n),s=tu(s),s=Ql(s,n),s=$l(s,n),o=au(o),s=au(s),n.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,g=[p,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+g,_=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+_);let y=v+g+o,b=v+_+s,x=Il(i,i.VERTEX_SHADER,y),S=Il(i,i.FRAGMENT_SHADER,b);i.attachShader(h,x),i.attachShader(h,S),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(h,0,`position`):i.bindAttribLocation(h,0,n.index0AttributeName),i.linkProgram(h);function C(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(h)||``,r=i.getShaderInfoLog(x)||``,a=i.getShaderInfoLog(S)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(h,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,h,x,S);else{let e=Hl(i,x,`vertex`),n=Hl(i,S,`fragment`);z(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(h,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):R(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:g},fragmentShader:{log:c,prefix:_}})}i.deleteShader(x),i.deleteShader(S),w=new Fl(i,h),T=Xl(i,h)}let w;this.getUniforms=function(){return w===void 0&&C(this),w};let T;this.getAttributes=function(){return T===void 0&&C(this),T};let E=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return E===!1&&(E=i.getProgramParameter(h,Ll)),E},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(h),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=Rl++,this.cacheKey=t,this.usedTimes=1,this.program=h,this.vertexShader=x,this.fragmentShader=S,this}var vu=0,yu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new bu(e),t.set(e,n)),n}},bu=class{constructor(e){this.id=vu++,this.code=e,this.usedTimes=0}};function xu(e){return e===1030||e===37490||e===36285}function Su(e,t,n,r,i,a){let o=new dn,s=new yu,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f=r.precision,p={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function m(e){return c.add(e),e===0?`uv`:`uv${e}`}function h(i,o,l,u,h,g){let _=u.fog,v=h.geometry,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,x=t.get(i.envMap||y,b),S=x&&x.mapping===306?x.image.height:null,C=p[i.type];i.precision!==null&&(f=r.getMaxPrecision(i.precision),f!==i.precision&&R(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,f,`instead.`));let w=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,T=w===void 0?0:w.length,E=0;v.morphAttributes.position!==void 0&&(E=1),v.morphAttributes.normal!==void 0&&(E=2),v.morphAttributes.color!==void 0&&(E=3);let D,O,k,A;if(C){let e=Us[C];D=e.vertexShader,O=e.fragmentShader}else{D=i.vertexShader,O=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),k=e.id,A=t.id}let j=e.getRenderTarget(),M=e.state.buffers.depth.getReversed(),ee=h.isInstancedMesh===!0,N=h.isBatchedMesh===!0,P=!!i.map,F=!!i.matcap,te=!!x,ne=!!i.aoMap,re=!!i.lightMap,ie=!!i.bumpMap&&i.wireframe===!1,ae=!!i.normalMap,oe=!!i.displacementMap,se=!!i.emissiveMap,ce=!!i.metalnessMap,le=!!i.roughnessMap,ue=i.anisotropy>0,de=i.clearcoat>0,fe=i.dispersion>0,pe=i.retroreflectivity>0,me=i.iridescence>0,he=i.sheen>0,ge=i.transmission>0,_e=ue&&!!i.anisotropyMap,ve=de&&!!i.clearcoatMap,ye=de&&!!i.clearcoatNormalMap,be=de&&!!i.clearcoatRoughnessMap,xe=me&&!!i.iridescenceMap,Se=me&&!!i.iridescenceThicknessMap,Ce=he&&!!i.sheenColorMap,we=he&&!!i.sheenRoughnessMap,Te=!!i.specularMap,Ee=!!i.specularColorMap,De=!!i.specularIntensityMap,Oe=ge&&!!i.transmissionMap,ke=ge&&!!i.thicknessMap,Ae=!!i.gradientMap,je=!!i.alphaMap,Me=i.alphaTest>0,I=!!i.alphaHash,Ne=!!i.extensions,Pe=0;i.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(Pe=e.toneMapping);let Fe={shaderID:C,shaderType:i.type,shaderName:i.name,vertexShader:D,fragmentShader:O,defines:i.defines,customVertexShaderID:k,customFragmentShaderID:A,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:f,batching:N,batchingColor:N&&h._colorsTexture!==null,instancing:ee,instancingColor:ee&&h.instanceColor!==null,instancingMorph:ee&&h.morphTexture!==null,outputColorSpace:j===null?e.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:Lt.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:P,matcap:F,envMap:te,envMapMode:te&&x.mapping,envMapCubeUVHeight:S,aoMap:ne,lightMap:re,bumpMap:ie,normalMap:ae,displacementMap:oe,emissiveMap:se,normalMapObjectSpace:ae&&i.normalMapType===1,normalMapTangentSpace:ae&&i.normalMapType===0,packedNormalMap:ae&&i.normalMapType===0&&xu(i.normalMap.format),metalnessMap:ce,roughnessMap:le,anisotropy:ue,anisotropyMap:_e,clearcoat:de,clearcoatMap:ve,clearcoatNormalMap:ye,clearcoatRoughnessMap:be,dispersion:fe,retroreflection:pe,iridescence:me,iridescenceMap:xe,iridescenceThicknessMap:Se,sheen:he,sheenColorMap:Ce,sheenRoughnessMap:we,specularMap:Te,specularColorMap:Ee,specularIntensityMap:De,transmission:ge,transmissionMap:Oe,thicknessMap:ke,gradientMap:Ae,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:je,alphaTest:Me,alphaHash:I,combine:i.combine,mapUv:P&&m(i.map.channel),aoMapUv:ne&&m(i.aoMap.channel),lightMapUv:re&&m(i.lightMap.channel),bumpMapUv:ie&&m(i.bumpMap.channel),normalMapUv:ae&&m(i.normalMap.channel),displacementMapUv:oe&&m(i.displacementMap.channel),emissiveMapUv:se&&m(i.emissiveMap.channel),metalnessMapUv:ce&&m(i.metalnessMap.channel),roughnessMapUv:le&&m(i.roughnessMap.channel),anisotropyMapUv:_e&&m(i.anisotropyMap.channel),clearcoatMapUv:ve&&m(i.clearcoatMap.channel),clearcoatNormalMapUv:ye&&m(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:be&&m(i.clearcoatRoughnessMap.channel),iridescenceMapUv:xe&&m(i.iridescenceMap.channel),iridescenceThicknessMapUv:Se&&m(i.iridescenceThicknessMap.channel),sheenColorMapUv:Ce&&m(i.sheenColorMap.channel),sheenRoughnessMapUv:we&&m(i.sheenRoughnessMap.channel),specularMapUv:Te&&m(i.specularMap.channel),specularColorMapUv:Ee&&m(i.specularColorMap.channel),specularIntensityMapUv:De&&m(i.specularIntensityMap.channel),transmissionMapUv:Oe&&m(i.transmissionMap.channel),thicknessMapUv:ke&&m(i.thicknessMap.channel),alphaMapUv:je&&m(i.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(ae||ue),vertexNormals:!!v.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:h.isPoints===!0&&!!v.attributes.uv&&(P||je),fog:!!_,useFog:i.fog===!0,fogExp2:!!_&&_.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||v.attributes.normal===void 0&&ae===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:M,skinning:h.isSkinnedMesh===!0,hasPositionAttribute:v.attributes.position!==void 0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbes:o.numLightProbes,numLightProbeGrids:g.length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:Pe,decodeVideoTexture:P&&i.map.isVideoTexture===!0&&Lt.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:se&&i.emissiveMap.isVideoTexture===!0&&Lt.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:Ne&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(Ne&&i.extensions.multiDraw===!0||N)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return Fe.vertexUv1s=c.has(1),Fe.vertexUv2s=c.has(2),Fe.vertexUv3s=c.has(3),c.clear(),Fe}function g(t){let n=[];if(t.shaderID?n.push(t.shaderID):(n.push(t.customVertexShaderID),n.push(t.customFragmentShaderID)),t.defines!==void 0)for(let e in t.defines)n.push(e),n.push(t.defines[e]);return t.isRawShaderMaterial===!1&&(_(n,t),v(n,t),n.push(e.outputColorSpace)),n.push(t.customProgramCacheKey),n.join()}function _(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapCubeUVHeight),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.morphAttributeCount),e.push(t.numSunLights),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numSunLightShadows),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbes),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function v(e,t){o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.retroreflection&&o.enable(24),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),e.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),e.push(o.mask)}function y(e){let t=p[e.type],n;if(t){let e=Us[t];n=Do.clone(e.uniforms)}else n=e.uniforms;return n}function b(t,n){let r=u.get(n);return r===void 0?(r=new _u(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r}function x(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}}function S(e){s.remove(e)}function C(){s.dispose()}return{getParameters:h,getProgramCacheKey:g,getUniforms:y,acquireProgram:b,releaseProgram:x,releaseShaderCache:S,programs:l,dispose:C}}function Cu(){let e=new WeakMap;function t(t){return e.has(t)}function n(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n}function r(t){e.delete(t)}function i(t,n,r){e.get(t)[n]=r}function a(){e=new WeakMap}return{has:t,get:n,remove:r,update:i,dispose:a}}function wu(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function Tu(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function Eu(){let e=[],t=0,n=[],r=[],i=[];function a(){t=0,n.length=0,r.length=0,i.length=0}function o(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function s(n,r,i,a,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:o(n),groupOrder:a,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=o(n),l.groupOrder=a,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}function c(e,t,a,o,c,l,u){u.reversedDepth===!0&&(c=-c);let d=s(e,t,a,o,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)}function l(e,t,a,o,c,l){let u=s(e,t,a,o,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)}function u(e,t){n.length>1&&n.sort(e||wu),r.length>1&&r.sort(t||Tu),i.length>1&&i.sort(t||Tu)}function d(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}}return{opaque:n,transmissive:r,transparent:i,init:a,push:c,unshift:l,finish:d,sort:u}}function Du(){let e=new WeakMap;function t(t,n){let r=e.get(t),i;return r===void 0?(i=new Eu,e.set(t,[i])):n>=r.length?(i=new Eu,r.push(i)):i=r[n],i}function n(){e=new WeakMap}return{get:t,dispose:n}}function Ou(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new H,color:new U};break;case`SpotLight`:n={position:new H,direction:new H,color:new U,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new H,color:new U,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new H,skyColor:new U,groundColor:new U};break;case`RectAreaLight`:n={color:new U,position:new H,halfWidth:new H,halfHeight:new H}}return e[t.id]=n,n}}}function ku(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new V};break;case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new V};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new V,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var Au=0;function ju(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function Mu(e){let t=new Ou,n=ku(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let e=0;e<9;e++)r.probe.push(new H);let i=new H,a=new $t,o=new $t;function s(i){let a=0,o=0,s=0;for(let e=0;e<9;e++)r.probe[e].set(0,0,0);let c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0,x=0;i.sort(ju);for(let e=0,S=i.length;e<S;e++){let S=i[e],C=S.color,w=S.intensity,T=S.distance,E=null;if(S.shadow&&S.shadow.map&&(E=S.shadow.map.texture.format===1030?S.shadow.map.texture:S.shadow.map.depthTexture||S.shadow.map.texture),S.isAmbientLight)a+=C.r*w,o+=C.g*w,s+=C.b*w;else if(S.isLightProbe){for(let e=0;e<9;e++)r.probe[e].addScaledVector(S.sh.coefficients[e],w);x++}else if(S.isSunLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=E;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(S.isDirectionalLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=E,r.directionalShadowMatrix[d]=S.shadow.matrix,g++}r.directional[d]=e,d++}else if(S.isSpotLight){let e=t.get(S);e.position.setFromMatrixPosition(S.matrixWorld),e.color.copy(C).multiplyScalar(w),e.distance=T,e.coneCos=Math.cos(S.angle),e.penumbraCos=Math.cos(S.angle*(1-S.penumbra)),e.decay=S.decay,r.spot[p]=e;let i=S.shadow;if(S.map&&(r.spotLightMap[y]=S.map,y++,i.updateMatrices(S),S.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,S.castShadow){let e=n.get(S);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=E,v++}p++}else if(S.isRectAreaLight){let e=t.get(S);e.color.copy(C).multiplyScalar(w),e.halfWidth.set(S.width*.5,0,0),e.halfHeight.set(0,S.height*.5,0),r.rectArea[m]=e,m++}else if(S.isPointLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),e.distance=S.distance,e.decay=S.decay,S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=E,r.pointShadowMatrix[f]=S.shadow.matrix,_++}r.point[f]=e,f++}else if(S.isHemisphereLight){let e=t.get(S);e.skyColor.copy(S.color).multiplyScalar(w),e.groundColor.copy(S.groundColor).multiplyScalar(w),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=K.LTC_FLOAT_1,r.rectAreaLTC2=K.LTC_FLOAT_2):(r.rectAreaLTC1=K.LTC_HALF_1,r.rectAreaLTC2=K.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let S=r.hash;(S.sunLength!==c||S.directionalLength!==d||S.pointLength!==f||S.spotLength!==p||S.rectAreaLength!==m||S.hemiLength!==h||S.numSunShadows!==l||S.numDirectionalShadows!==g||S.numPointShadows!==_||S.numSpotShadows!==v||S.numSpotMaps!==y||S.numLightProbes!==x)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,r.numLightProbes=x,S.sunLength=c,S.directionalLength=d,S.pointLength=f,S.spotLength=p,S.rectAreaLength=m,S.hemiLength=h,S.numSunShadows=l,S.numDirectionalShadows=g,S.numPointShadows=_,S.numSpotShadows=v,S.numSpotMaps=y,S.numLightProbes=x,r.version=Au++)}function c(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}}return{setup:s,setupView:c,state:r}}function Nu(e){let t=new Mu(e),n=[],r=[],i=[];function a(e){d.camera=e,n.length=0,r.length=0,i.length=0}function o(e){n.push(e)}function s(e){r.push(e)}function c(e){i.push(e)}function l(){t.setup(n)}function u(e){t.setupView(n,e)}let d={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:d,setupLights:l,setupLightsView:u,pushLight:o,pushShadow:s,pushLightProbeGrid:c}}function Pu(e){let t=new WeakMap;function n(n,r=0){let i=t.get(n),a;return i===void 0?(a=new Nu(e),t.set(n,[a])):r>=i.length?(a=new Nu(e),i.push(a)):a=i[r],a}function r(){t=new WeakMap}return{get:n,dispose:r}}var Fu=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Iu=`uniform sampler2D shadow_pass;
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
}`,Lu=[new H(1,0,0),new H(-1,0,0),new H(0,1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1)],Ru=[new H(0,-1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1),new H(0,-1,0),new H(0,-1,0)],zu=new $t,Bu=new H,Vu=new H;function Hu(e,t,n){let i=new Pi,a=new V,s=new V,c=new Jt,l=new Po,u=new Fo,d={},f=n.maxTextureSize,p={0:1,1:0,2:2},_=new Ao({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new V},radius:{value:4}},vertexShader:Fu,fragmentShader:Iu}),v=_.clone();v.defines.HORIZONTAL_PASS=1;let y=new Ar;y.setAttribute(`position`,new gr(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new G(y,_),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let S=this.type;this.render=function(t,n,l){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||t.length===0)return;this.type===2&&(R(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let u=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),_=e.state;_.setBlending(0),_.buffers.depth.getReversed()===!0?_.buffers.color.setClear(0,0,0,0):_.buffers.color.setClear(1,1,1,1),_.buffers.depth.setTest(!0),_.setScissorTest(!1);let v=S!==this.type;v&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let u=0,d=t.length;u<d;u++){let d=t[u],p=d.shadow;if(p===void 0){R(`WebGLShadowMap:`,d,`has no shadow.`);continue}if(p.autoUpdate===!1&&p.needsUpdate===!1)continue;a.copy(p.mapSize);let y=p.getFrameExtents();a.multiply(y),s.copy(p.mapSize),(a.x>f||a.y>f)&&(a.x>f&&(s.x=Math.floor(f/y.x),a.x=s.x*y.x,p.mapSize.x=s.x),a.y>f&&(s.y=Math.floor(f/y.y),a.y=s.y*y.y,p.mapSize.y=s.y));let b=e.state.buffers.depth.getReversed();if(p.camera._reversedDepth=b,p.map===null||v===!0){if(p.map!==null&&(p.map.depthTexture!==null&&(p.map.depthTexture.dispose(),p.map.depthTexture=null),p.map.dispose()),this.type===3){if(d.isPointLight){R(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}p.map=new Xt(a.x,a.y,{format:k,type:g,minFilter:o,magFilter:o,generateMipmaps:!1}),p.map.texture.name=d.name+`.shadowMap`,p.map.depthTexture=new Wi(a.x,a.y,h),p.map.depthTexture.name=d.name+`.shadowMapDepth`,p.map.depthTexture.format=T,p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=r,p.map.depthTexture.magFilter=r}else d.isPointLight?(p.map=new yc(a.x),p.map.depthTexture=new Gi(a.x,m)):(p.map=new Xt(a.x,a.y),p.map.depthTexture=new Wi(a.x,a.y,m)),p.map.depthTexture.name=d.name+`.shadowMap`,p.map.depthTexture.format=T,this.type===1?(p.map.depthTexture.compareFunction=b?518:515,p.map.depthTexture.minFilter=o,p.map.depthTexture.magFilter=o):(p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=r,p.map.depthTexture.magFilter=r);p.camera.updateProjectionMatrix()}p.map.isWebGLCubeRenderTarget!==!0&&(p.map.width!==a.x||p.map.height!==a.y)&&p.map.setSize(a.x,a.y);let x=p.map.isWebGLCubeRenderTarget?6:p.getViewportCount();d.isPointLight!==!0&&p.updateMatrices(d,l);for(let t=0;t<x;t++){let r=p.getCamera(t);if(d.isPointLight){let e=p.camera,n=p.matrix,r=d.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),Bu.setFromMatrixPosition(d.matrixWorld),e.position.copy(Bu),Vu.copy(e.position),Vu.add(Lu[t]),e.up.copy(Ru[t]),e.lookAt(Vu),e.updateMatrixWorld(),n.makeTranslation(-Bu.x,-Bu.y,-Bu.z),zu.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),p._frustum.setFromProjectionMatrix(zu,e.coordinateSystem,e.reversedDepth)}if(p.map.isWebGLCubeRenderTarget)e.setRenderTarget(p.map,t),e.clear();else{t===0&&(e.setRenderTarget(p.map),e.clear());let n=p.getViewport(t);c.set(s.x*n.x,s.y*n.y,s.x*n.z,s.y*n.w),_.viewport(c)}i=p.getFrustum(t),E(n,l,r,d,this.type)}p.isPointLightShadow!==!0&&this.type===3&&C(p,l),p.needsUpdate=!1}S=this.type,x.needsUpdate=!1,e.setRenderTarget(u,d,p)};function C(n,r){let i=t.update(b);_.defines.VSM_SAMPLES!==n.blurSamples&&(_.defines.VSM_SAMPLES=n.blurSamples,v.defines.VSM_SAMPLES=n.blurSamples,_.needsUpdate=!0,v.needsUpdate=!0),n.mapPass===null?n.mapPass=new Xt(a.x,a.y,{format:k,type:g}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),_.uniforms.shadow_pass.value=n.map.depthTexture,_.uniforms.resolution.value.set(n.map.width,n.map.height),_.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,i,_,b,null),v.uniforms.shadow_pass.value=n.mapPass.texture,v.uniforms.resolution.value.set(n.map.width,n.map.height),v.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,i,v,b,null)}function w(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?u:l,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=d[e];r===void 0&&(r={},d[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,D)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?p[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function E(n,r,a,o,s){if(n.visible===!1)return;if(n.layers.test(r.layers)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&s===3)&&(!n.frustumCulled||n.intersectsFrustum(i))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let i=t.update(n),c=n.material;if(Array.isArray(c)){let t=i.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=c[u.materialIndex];if(d&&d.visible){let t=w(n,d,o,s);n.onBeforeShadow(e,n,r,a,i,t,u),e.renderBufferDirect(a,null,i,t,n,u),n.onAfterShadow(e,n,r,a,i,t,u)}}}else if(c.visible){let t=w(n,c,o,s);n.onBeforeShadow(e,n,r,a,i,t,null),e.renderBufferDirect(a,null,i,t,n,null),n.onAfterShadow(e,n,r,a,i,t,null)}}let c=n.children;for(let e=0,t=c.length;e<t;e++)E(c[e],r,a,o,s)}function D(e){e.target.removeEventListener(`dispose`,D);for(let t in d){let n=d[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function Uu(e,t){function n(){let t=!1,n=new Jt,r=null,i=new Jt(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}}function r(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?ce(e.DEPTH_TEST):le(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=tt[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}}function i(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?ce(e.STENCIL_TEST):le(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}}let a=new n,o=new r,s=new i,c=new WeakMap,l=new WeakMap,u={},d={},f={},p=new WeakMap,m=[],h=null,g=!1,_=null,v=null,y=null,b=null,x=null,S=null,C=null,w=new U(0,0,0),T=0,E=!1,D=null,O=null,k=null,A=null,j=null,M=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),ee=!1,N=0,P=e.getParameter(e.VERSION);P.indexOf(`WebGL`)===-1?P.indexOf(`OpenGL ES`)!==-1&&(N=parseFloat(/^OpenGL ES (\d)/.exec(P)[1]),ee=N>=2):(N=parseFloat(/^WebGL (\d)/.exec(P)[1]),ee=N>=1);let F=null,te={},ne=e.getParameter(e.SCISSOR_BOX),re=e.getParameter(e.VIEWPORT),ie=new Jt().fromArray(ne),ae=new Jt().fromArray(re);function oe(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let se={};se[e.TEXTURE_2D]=oe(e.TEXTURE_2D,e.TEXTURE_2D,1),se[e.TEXTURE_CUBE_MAP]=oe(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),se[e.TEXTURE_2D_ARRAY]=oe(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),se[e.TEXTURE_3D]=oe(e.TEXTURE_3D,e.TEXTURE_3D,1,1),a.setClear(0,0,0,1),o.setClear(1),s.setClear(0),ce(e.DEPTH_TEST),o.setFunc(3),_e(!1),ve(1),ce(e.CULL_FACE),he(0);function ce(t){u[t]!==!0&&(e.enable(t),u[t]=!0)}function le(t){u[t]!==!1&&(e.disable(t),u[t]=!1)}function ue(t,n){return f[t]!==n&&(e.bindFramebuffer(t,n),f[t]=n,t===e.DRAW_FRAMEBUFFER&&(f[e.FRAMEBUFFER]=n),t===e.FRAMEBUFFER&&(f[e.DRAW_FRAMEBUFFER]=n),!0)}function de(t,n){let r=m,i=!1;if(t){r=p.get(n),r===void 0&&(r=[],p.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)}function fe(t){return h!==t&&(e.useProgram(t),h=t,!0)}let pe={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};pe[103]=e.MIN,pe[104]=e.MAX;let me={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function he(t,n,r,i,a,o,s,c,l,u){if(t===0){g===!0&&(le(e.BLEND),g=!1);return}if(g===!1&&(ce(e.BLEND),g=!0),t!==5){if(t!==_||u!==E){if((v!==100||x!==100)&&(e.blendEquation(e.FUNC_ADD),v=100,x=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:z(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:z(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:z(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:z(`WebGLState: Invalid blending: `,t)}y=null,b=null,S=null,C=null,w.set(0,0,0),T=0,_=t,E=u}return}a||=n,o||=r,s||=i,(n!==v||a!==x)&&(e.blendEquationSeparate(pe[n],pe[a]),v=n,x=a),(r!==y||i!==b||o!==S||s!==C)&&(e.blendFuncSeparate(me[r],me[i],me[o],me[s]),y=r,b=i,S=o,C=s),(c.equals(w)===!1||l!==T)&&(e.blendColor(c.r,c.g,c.b,l),w.copy(c),T=l),_=t,E=!1}function ge(t,n){t.side===2?le(e.CULL_FACE):ce(e.CULL_FACE);let r=t.side===1;n&&(r=!r),_e(r),t.blending===1&&t.transparent===!1?he(0):he(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),o.setFunc(t.depthFunc),o.setTest(t.depthTest),o.setMask(t.depthWrite),a.setMask(t.colorWrite);let i=t.stencilWrite;s.setTest(i),i&&(s.setMask(t.stencilWriteMask),s.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),s.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),be(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?ce(e.SAMPLE_ALPHA_TO_COVERAGE):le(e.SAMPLE_ALPHA_TO_COVERAGE)}function _e(t){D!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),D=t)}function ve(t){t===0?le(e.CULL_FACE):(ce(e.CULL_FACE),t!==O&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),O=t}function ye(t){t!==k&&(ee&&e.lineWidth(t),k=t)}function be(t,n,r){t?(ce(e.POLYGON_OFFSET_FILL),(A!==n||j!==r)&&(A=n,j=r,o.getReversed()&&(n=-n),e.polygonOffset(n,r))):le(e.POLYGON_OFFSET_FILL)}function xe(t){t?ce(e.SCISSOR_TEST):le(e.SCISSOR_TEST)}function Se(t){t===void 0&&(t=e.TEXTURE0+M-1),F!==t&&(e.activeTexture(t),F=t)}function Ce(t,n,r){r===void 0&&(r=F===null?e.TEXTURE0+M-1:F);let i=te[r];i===void 0&&(i={type:void 0,texture:void 0},te[r]=i),(i.type!==t||i.texture!==n)&&(F!==r&&(e.activeTexture(r),F=r),e.bindTexture(t,n||se[t]),i.type=t,i.texture=n)}function we(){let t=te[F];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)}function Te(){try{e.compressedTexImage2D(...arguments)}catch(e){z(`WebGLState:`,e)}}function Ee(){try{e.compressedTexImage3D(...arguments)}catch(e){z(`WebGLState:`,e)}}function De(){try{e.texSubImage2D(...arguments)}catch(e){z(`WebGLState:`,e)}}function Oe(){try{e.texSubImage3D(...arguments)}catch(e){z(`WebGLState:`,e)}}function ke(){try{e.compressedTexSubImage2D(...arguments)}catch(e){z(`WebGLState:`,e)}}function Ae(){try{e.compressedTexSubImage3D(...arguments)}catch(e){z(`WebGLState:`,e)}}function je(){try{e.texStorage2D(...arguments)}catch(e){z(`WebGLState:`,e)}}function Me(){try{e.texStorage3D(...arguments)}catch(e){z(`WebGLState:`,e)}}function I(){try{e.texImage2D(...arguments)}catch(e){z(`WebGLState:`,e)}}function Ne(){try{e.texImage3D(...arguments)}catch(e){z(`WebGLState:`,e)}}function Pe(t){return d[t]===void 0?e.getParameter(t):d[t]}function Fe(t,n){d[t]!==n&&(e.pixelStorei(t,n),d[t]=n)}function L(t){ie.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),ie.copy(t))}function Ie(t){ae.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),ae.copy(t))}function Le(t,n){let r=l.get(n);r===void 0&&(r=new WeakMap,l.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),r.set(t,i))}function Re(t,n){let r=l.get(n).get(t);c.get(n)!==r&&(e.uniformBlockBinding(n,r,t.__bindingPointIndex),c.set(n,r))}function ze(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),o.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),u={},d={},F=null,te={},f={},p=new WeakMap,m=[],h=null,g=!1,_=null,v=null,y=null,b=null,x=null,S=null,C=null,w=new U(0,0,0),T=0,E=!1,D=null,O=null,k=null,A=null,j=null,ie.set(0,0,e.canvas.width,e.canvas.height),ae.set(0,0,e.canvas.width,e.canvas.height),a.reset(),o.reset(),s.reset()}return{buffers:{color:a,depth:o,stencil:s},enable:ce,disable:le,bindFramebuffer:ue,drawBuffers:de,useProgram:fe,setBlending:he,setMaterial:ge,setFlipSided:_e,setCullFace:ve,setLineWidth:ye,setPolygonOffset:be,setScissorTest:xe,activeTexture:Se,bindTexture:Ce,unbindTexture:we,compressedTexImage2D:Te,compressedTexImage3D:Ee,texImage2D:I,texImage3D:Ne,pixelStorei:Fe,getParameter:Pe,updateUBOMapping:Le,uniformBlockBinding:Re,texStorage2D:je,texStorage3D:Me,texSubImage2D:De,texSubImage3D:Oe,compressedTexSubImage2D:ke,compressedTexSubImage3D:Ae,scissor:L,viewport:Ie,reset:ze}}function Wu(l,u,d,f,p,m,h){let g=u.has(`WEBGL_multisampled_render_to_texture`)?u.get(`WEBGL_multisampled_render_to_texture`):null,_=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),v=new V,y=new WeakMap,b=new Set,x,S=new WeakMap,C=!1;try{C=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function w(e,t){return C?new OffscreenCanvas(e,t):Je(`canvas`)}function T(e,t,n){let r=1,i=Pe(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);x===void 0&&(x=w(n,a));let o=t?w(n,a):x;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),R(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&R(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function D(e){return e.generateMipmaps}function O(e){l.generateMipmap(e)}function k(e){return e.isWebGLCubeRenderTarget?l.TEXTURE_CUBE_MAP:e.isWebGL3DRenderTarget?l.TEXTURE_3D:e.isWebGLArrayRenderTarget||e.isCompressedArrayTexture?l.TEXTURE_2D_ARRAY:l.TEXTURE_2D}function A(e,t,n,r,i,a=!1){if(e!==null){if(l[e]!==void 0)return l[e];R(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+e+`'`)}let o;r&&(o=u.get(`EXT_texture_norm16`),o||R(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let s=t;if(t===l.RED&&(n===l.FLOAT&&(s=l.R32F),n===l.HALF_FLOAT&&(s=l.R16F),n===l.UNSIGNED_BYTE&&(s=l.R8),n===l.UNSIGNED_SHORT&&o&&(s=o.R16_EXT),n===l.SHORT&&o&&(s=o.R16_SNORM_EXT)),t===l.RED_INTEGER&&(n===l.UNSIGNED_BYTE&&(s=l.R8UI),n===l.UNSIGNED_SHORT&&(s=l.R16UI),n===l.UNSIGNED_INT&&(s=l.R32UI),n===l.BYTE&&(s=l.R8I),n===l.SHORT&&(s=l.R16I),n===l.INT&&(s=l.R32I)),t===l.RG&&(n===l.FLOAT&&(s=l.RG32F),n===l.HALF_FLOAT&&(s=l.RG16F),n===l.UNSIGNED_BYTE&&(s=l.RG8),n===l.UNSIGNED_SHORT&&o&&(s=o.RG16_EXT),n===l.SHORT&&o&&(s=o.RG16_SNORM_EXT)),t===l.RG_INTEGER&&(n===l.UNSIGNED_BYTE&&(s=l.RG8UI),n===l.UNSIGNED_SHORT&&(s=l.RG16UI),n===l.UNSIGNED_INT&&(s=l.RG32UI),n===l.BYTE&&(s=l.RG8I),n===l.SHORT&&(s=l.RG16I),n===l.INT&&(s=l.RG32I)),t===l.RGB_INTEGER&&(n===l.UNSIGNED_BYTE&&(s=l.RGB8UI),n===l.UNSIGNED_SHORT&&(s=l.RGB16UI),n===l.UNSIGNED_INT&&(s=l.RGB32UI),n===l.BYTE&&(s=l.RGB8I),n===l.SHORT&&(s=l.RGB16I),n===l.INT&&(s=l.RGB32I)),t===l.RGBA_INTEGER&&(n===l.UNSIGNED_BYTE&&(s=l.RGBA8UI),n===l.UNSIGNED_SHORT&&(s=l.RGBA16UI),n===l.UNSIGNED_INT&&(s=l.RGBA32UI),n===l.BYTE&&(s=l.RGBA8I),n===l.SHORT&&(s=l.RGBA16I),n===l.INT&&(s=l.RGBA32I)),t===l.RGB&&(n===l.UNSIGNED_SHORT&&o&&(s=o.RGB16_EXT),n===l.SHORT&&o&&(s=o.RGB16_SNORM_EXT),n===l.UNSIGNED_INT_5_9_9_9_REV&&(s=l.RGB9_E5),n===l.UNSIGNED_INT_10F_11F_11F_REV&&(s=l.R11F_G11F_B10F)),t===l.RGBA){let e=a?Be:Lt.getTransfer(i);n===l.FLOAT&&(s=l.RGBA32F),n===l.HALF_FLOAT&&(s=l.RGBA16F),n===l.UNSIGNED_BYTE&&(s=e===`srgb`?l.SRGB8_ALPHA8:l.RGBA8),n===l.UNSIGNED_SHORT&&o&&(s=o.RGBA16_EXT),n===l.SHORT&&o&&(s=o.RGBA16_SNORM_EXT),n===l.UNSIGNED_SHORT_4_4_4_4&&(s=l.RGBA4),n===l.UNSIGNED_SHORT_5_5_5_1&&(s=l.RGB5_A1)}return(s===l.R16F||s===l.R32F||s===l.RG16F||s===l.RG32F||s===l.RGBA16F||s===l.RGBA32F)&&u.get(`EXT_color_buffer_float`),s}function j(e,t){let n;return e?t===null||t===1014||t===1020?n=l.DEPTH24_STENCIL8:t===1015?n=l.DEPTH32F_STENCIL8:t===1012&&(n=l.DEPTH24_STENCIL8,R(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):t===null||t===1014||t===1020?n=l.DEPTH_COMPONENT24:t===1015?n=l.DEPTH_COMPONENT32F:t===1012&&(n=l.DEPTH_COMPONENT16),n}function M(e,t){return D(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps!==void 0&&e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function ee(e){let t=e.target;t.removeEventListener(`dispose`,ee),P(t),t.isVideoTexture&&y.delete(t),t.isHTMLTexture&&b.delete(t)}function N(e){let t=e.target;t.removeEventListener(`dispose`,N),te(t)}function P(e){let t=f.get(e);if(t.__webglInit===void 0)return;let n=e.source,r=S.get(n);if(r){let i=r[t.__cacheKey];i.usedTimes--,i.usedTimes===0&&F(e),Object.keys(r).length===0&&S.delete(n)}f.remove(e)}function F(e){let t=f.get(e);l.deleteTexture(t.__webglTexture);let n=e.source,r=S.get(n);delete r[t.__cacheKey],h.memory.textures--}function te(e){let t=f.get(e);if(e.depthTexture&&(e.depthTexture.dispose(),f.remove(e.depthTexture)),e.isWebGLCubeRenderTarget)for(let e=0;e<6;e++){if(Array.isArray(t.__webglFramebuffer[e]))for(let n=0;n<t.__webglFramebuffer[e].length;n++)l.deleteFramebuffer(t.__webglFramebuffer[e][n]);else l.deleteFramebuffer(t.__webglFramebuffer[e]);t.__webglDepthbuffer&&l.deleteRenderbuffer(t.__webglDepthbuffer[e])}else{if(Array.isArray(t.__webglFramebuffer))for(let e=0;e<t.__webglFramebuffer.length;e++)l.deleteFramebuffer(t.__webglFramebuffer[e]);else l.deleteFramebuffer(t.__webglFramebuffer);if(t.__webglDepthbuffer&&l.deleteRenderbuffer(t.__webglDepthbuffer),t.__webglMultisampledFramebuffer&&l.deleteFramebuffer(t.__webglMultisampledFramebuffer),t.__webglColorRenderbuffer)for(let e=0;e<t.__webglColorRenderbuffer.length;e++)t.__webglColorRenderbuffer[e]&&l.deleteRenderbuffer(t.__webglColorRenderbuffer[e]);t.__webglDepthRenderbuffer&&l.deleteRenderbuffer(t.__webglDepthRenderbuffer)}let n=e.textures;for(let e=0,t=n.length;e<t;e++){let t=f.get(n[e]);t.__webglTexture&&(l.deleteTexture(t.__webglTexture),h.memory.textures--),f.remove(n[e])}f.remove(e)}let ne=0;function re(){ne=0}function ie(){return ne}function ae(e){ne=e}function oe(){let e=ne;return e>=p.maxTextures&&R(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+p.maxTextures),ne+=1,e}function se(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function ce(e,t){let n=f.get(e);if(e.isVideoTexture&&I(e),e.isRenderTargetTexture===!1&&e.isExternalTexture!==!0&&e.version>0&&n.__version!==e.version){let r=e.image;if(r===null)R(`WebGLRenderer: Texture marked for update but no image data found.`);else if(r.complete===!1)R(`WebGLRenderer: Texture marked for update but image is incomplete`);else{ye(n,e,t);return}}else e.isExternalTexture&&(n.__webglTexture=e.sourceTexture?e.sourceTexture:null);d.bindTexture(l.TEXTURE_2D,n.__webglTexture,l.TEXTURE0+t)}function le(e,t){let n=f.get(e);if(e.isRenderTargetTexture===!1&&e.version>0&&n.__version!==e.version){ye(n,e,t);return}e.isExternalTexture&&(n.__webglTexture=e.sourceTexture?e.sourceTexture:null),d.bindTexture(l.TEXTURE_2D_ARRAY,n.__webglTexture,l.TEXTURE0+t)}function ue(e,t){let n=f.get(e);if(e.isRenderTargetTexture===!1&&e.version>0&&n.__version!==e.version){ye(n,e,t);return}d.bindTexture(l.TEXTURE_3D,n.__webglTexture,l.TEXTURE0+t)}function de(e,t){let n=f.get(e);if(e.isCubeDepthTexture!==!0&&e.version>0&&n.__version!==e.version){be(n,e,t);return}d.bindTexture(l.TEXTURE_CUBE_MAP,n.__webglTexture,l.TEXTURE0+t)}let fe={[e]:l.REPEAT,[t]:l.CLAMP_TO_EDGE,[n]:l.MIRRORED_REPEAT},pe={[r]:l.NEAREST,[i]:l.NEAREST_MIPMAP_NEAREST,[a]:l.NEAREST_MIPMAP_LINEAR,[o]:l.LINEAR,[s]:l.LINEAR_MIPMAP_NEAREST,[c]:l.LINEAR_MIPMAP_LINEAR},me={512:l.NEVER,519:l.ALWAYS,513:l.LESS,515:l.LEQUAL,514:l.EQUAL,518:l.GEQUAL,516:l.GREATER,517:l.NOTEQUAL};function he(e,t){if(t.type===1015&&u.has(`OES_texture_float_linear`)===!1&&(t.magFilter===1006||t.magFilter===1007||t.magFilter===1005||t.magFilter===1008||t.minFilter===1006||t.minFilter===1007||t.minFilter===1005||t.minFilter===1008)&&R(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.`),l.texParameteri(e,l.TEXTURE_WRAP_S,fe[t.wrapS]),l.texParameteri(e,l.TEXTURE_WRAP_T,fe[t.wrapT]),(e===l.TEXTURE_3D||e===l.TEXTURE_2D_ARRAY)&&l.texParameteri(e,l.TEXTURE_WRAP_R,fe[t.wrapR]),l.texParameteri(e,l.TEXTURE_MAG_FILTER,pe[t.magFilter]),l.texParameteri(e,l.TEXTURE_MIN_FILTER,pe[t.minFilter]),t.compareFunction&&(l.texParameteri(e,l.TEXTURE_COMPARE_MODE,l.COMPARE_REF_TO_TEXTURE),l.texParameteri(e,l.TEXTURE_COMPARE_FUNC,me[t.compareFunction])),u.has(`EXT_texture_filter_anisotropic`)===!0){if(t.magFilter===1003||t.minFilter!==1005&&t.minFilter!==1008||t.type===1015&&u.has(`OES_texture_float_linear`)===!1)return;if(t.anisotropy>1||f.get(t).__currentAnisotropy){let n=u.get(`EXT_texture_filter_anisotropic`);l.texParameterf(e,n.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(t.anisotropy,p.getMaxAnisotropy())),f.get(t).__currentAnisotropy=t.anisotropy}}}function ge(e,t){let n=!1;e.__webglInit===void 0&&(e.__webglInit=!0,t.addEventListener(`dispose`,ee));let r=t.source,i=S.get(r);i===void 0&&(i={},S.set(r,i));let a=se(t);if(a!==e.__cacheKey){i[a]===void 0&&(i[a]={texture:l.createTexture(),usedTimes:0},h.memory.textures++,n=!0),i[a].usedTimes++;let r=i[e.__cacheKey];r!==void 0&&(i[e.__cacheKey].usedTimes--,r.usedTimes===0&&F(t)),e.__cacheKey=a,e.__webglTexture=i[a].texture}return n}function _e(e,t,n){return Math.floor(Math.floor(e/n)/t)}function ve(e,t,n,r){let i=e.updateRanges;if(i.length===0)d.texSubImage2D(l.TEXTURE_2D,0,0,0,t.width,t.height,n,r,t.data);else{i.sort((e,t)=>e.start-t.start);let a=0;for(let e=1;e<i.length;e++){let n=i[a],r=i[e],o=n.start+n.count,s=_e(r.start,t.width,4),c=_e(n.start,t.width,4);r.start<=o+1&&s===c&&_e(r.start+r.count-1,t.width,4)===s?n.count=Math.max(n.count,r.start+r.count-n.start):(++a,i[a]=r)}i.length=a+1;let o=d.getParameter(l.UNPACK_ROW_LENGTH),s=d.getParameter(l.UNPACK_SKIP_PIXELS),c=d.getParameter(l.UNPACK_SKIP_ROWS);d.pixelStorei(l.UNPACK_ROW_LENGTH,t.width);for(let e=0,a=i.length;e<a;e++){let a=i[e],o=Math.floor(a.start/4),s=Math.ceil(a.count/4),c=o%t.width,u=Math.floor(o/t.width),f=s;d.pixelStorei(l.UNPACK_SKIP_PIXELS,c),d.pixelStorei(l.UNPACK_SKIP_ROWS,u),d.texSubImage2D(l.TEXTURE_2D,0,c,u,f,1,n,r,t.data)}e.clearUpdateRanges(),d.pixelStorei(l.UNPACK_ROW_LENGTH,o),d.pixelStorei(l.UNPACK_SKIP_PIXELS,s),d.pixelStorei(l.UNPACK_SKIP_ROWS,c)}}function ye(e,t,n){let r=l.TEXTURE_2D;(t.isDataArrayTexture||t.isCompressedArrayTexture)&&(r=l.TEXTURE_2D_ARRAY),t.isData3DTexture&&(r=l.TEXTURE_3D);let i=ge(e,t),a=t.source;d.bindTexture(r,e.__webglTexture,l.TEXTURE0+n);let o=f.get(a);if(a.version!==o.__version||i===!0){if(d.activeTexture(l.TEXTURE0+n),!(typeof ImageBitmap<`u`&&t.image instanceof ImageBitmap)){let e=Lt.getPrimaries(Lt.workingColorSpace),n=t.colorSpace===``?null:Lt.getPrimaries(t.colorSpace),r=t.colorSpace===``||e===n?l.NONE:l.BROWSER_DEFAULT_WEBGL;d.pixelStorei(l.UNPACK_FLIP_Y_WEBGL,t.flipY),d.pixelStorei(l.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),d.pixelStorei(l.UNPACK_COLORSPACE_CONVERSION_WEBGL,r)}d.pixelStorei(l.UNPACK_ALIGNMENT,t.unpackAlignment);let e=T(t.image,!1,p.maxTextureSize);e=Ne(t,e);let s=m.convert(t.format,t.colorSpace),c=m.convert(t.type),u=A(t.internalFormat,s,c,t.normalized,t.colorSpace,t.isVideoTexture);he(r,t);let f,h=t.mipmaps,g=t.isVideoTexture!==!0,_=o.__version===void 0||i===!0,v=a.dataReady,y=M(t,e);if(t.isDepthTexture)u=j(t.format===E,t.type),_&&(g?d.texStorage2D(l.TEXTURE_2D,1,u,e.width,e.height):d.texImage2D(l.TEXTURE_2D,0,u,e.width,e.height,0,s,c,null));else if(t.isDataTexture){if(h.length>0){g&&_&&d.texStorage2D(l.TEXTURE_2D,y,u,h[0].width,h[0].height);for(let e=0,t=h.length;e<t;e++)f=h[e],g?v&&d.texSubImage2D(l.TEXTURE_2D,e,0,0,f.width,f.height,s,c,f.data):d.texImage2D(l.TEXTURE_2D,e,u,f.width,f.height,0,s,c,f.data);t.generateMipmaps=!1}else g?(_&&d.texStorage2D(l.TEXTURE_2D,y,u,e.width,e.height),v&&ve(t,e,s,c)):d.texImage2D(l.TEXTURE_2D,0,u,e.width,e.height,0,s,c,e.data)}else if(t.isCompressedTexture){if(t.isCompressedArrayTexture){g&&_&&d.texStorage3D(l.TEXTURE_2D_ARRAY,y,u,h[0].width,h[0].height,e.depth);for(let n=0,r=h.length;n<r;n++)if(f=h[n],t.format!==1023){if(s!==null){if(g){if(v){if(t.layerUpdates.size>0){let e=Rs(f.width,f.height,t.format,t.type);for(let r of t.layerUpdates){let t=f.data.subarray(r*e/f.data.BYTES_PER_ELEMENT,(r+1)*e/f.data.BYTES_PER_ELEMENT);d.compressedTexSubImage3D(l.TEXTURE_2D_ARRAY,n,0,0,r,f.width,f.height,1,s,t)}}else d.compressedTexSubImage3D(l.TEXTURE_2D_ARRAY,n,0,0,0,f.width,f.height,e.depth,s,f.data)}}else d.compressedTexImage3D(l.TEXTURE_2D_ARRAY,n,u,f.width,f.height,e.depth,0,f.data,0,0)}else R(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else g?v&&d.texSubImage3D(l.TEXTURE_2D_ARRAY,n,0,0,0,f.width,f.height,e.depth,s,c,f.data):d.texImage3D(l.TEXTURE_2D_ARRAY,n,u,f.width,f.height,e.depth,0,s,c,f.data);t.layerUpdates.size>0&&t.clearLayerUpdates()}else{g&&_&&d.texStorage2D(l.TEXTURE_2D,y,u,h[0].width,h[0].height);for(let e=0,n=h.length;e<n;e++)f=h[e],t.format===1023?g?v&&d.texSubImage2D(l.TEXTURE_2D,e,0,0,f.width,f.height,s,c,f.data):d.texImage2D(l.TEXTURE_2D,e,u,f.width,f.height,0,s,c,f.data):s===null?R(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):g?v&&d.compressedTexSubImage2D(l.TEXTURE_2D,e,0,0,f.width,f.height,s,f.data):d.compressedTexImage2D(l.TEXTURE_2D,e,u,f.width,f.height,0,f.data)}}else if(t.isDataArrayTexture){if(g){if(_&&d.texStorage3D(l.TEXTURE_2D_ARRAY,y,u,e.width,e.height,e.depth),v){if(t.layerUpdates.size>0){let n=Rs(e.width,e.height,t.format,t.type);for(let r of t.layerUpdates){let t=e.data.subarray(r*n/e.data.BYTES_PER_ELEMENT,(r+1)*n/e.data.BYTES_PER_ELEMENT);d.texSubImage3D(l.TEXTURE_2D_ARRAY,0,0,0,r,e.width,e.height,1,s,c,t)}t.clearLayerUpdates()}else d.texSubImage3D(l.TEXTURE_2D_ARRAY,0,0,0,0,e.width,e.height,e.depth,s,c,e.data)}}else d.texImage3D(l.TEXTURE_2D_ARRAY,0,u,e.width,e.height,e.depth,0,s,c,e.data)}else if(t.isData3DTexture)g?(_&&d.texStorage3D(l.TEXTURE_3D,y,u,e.width,e.height,e.depth),v&&d.texSubImage3D(l.TEXTURE_3D,0,0,0,0,e.width,e.height,e.depth,s,c,e.data)):d.texImage3D(l.TEXTURE_3D,0,u,e.width,e.height,e.depth,0,s,c,e.data);else if(t.isFramebufferTexture){if(_){if(g)d.texStorage2D(l.TEXTURE_2D,y,u,e.width,e.height);else{let t=e.width,n=e.height;for(let e=0;e<y;e++)d.texImage2D(l.TEXTURE_2D,e,u,t,n,0,s,c,null),t>>=1,n>>=1}}}else if(t.isHTMLTexture){if(`texElementImage2D`in l){let n=l.canvas;if(n.hasAttribute(`layoutsubtree`)||n.setAttribute(`layoutsubtree`,`true`),e.parentNode!==n){n.appendChild(e),b.add(t),n.onpaint=e=>{let t=e.changedElements;for(let e of b)t.includes(e.image)&&(e.needsUpdate=!0)},n.requestPaint();return}if(l.texElementImage2D.length===3)l.texElementImage2D(l.TEXTURE_2D,l.RGBA8,e);else{let t=l.RGBA,n=l.RGBA,r=l.UNSIGNED_BYTE;l.texElementImage2D(l.TEXTURE_2D,0,t,n,r,e)}l.texParameteri(l.TEXTURE_2D,l.TEXTURE_MIN_FILTER,l.LINEAR),l.texParameteri(l.TEXTURE_2D,l.TEXTURE_WRAP_S,l.CLAMP_TO_EDGE),l.texParameteri(l.TEXTURE_2D,l.TEXTURE_WRAP_T,l.CLAMP_TO_EDGE)}}else if(h.length>0){if(g&&_){let e=Pe(h[0]);d.texStorage2D(l.TEXTURE_2D,y,u,e.width,e.height)}for(let e=0,t=h.length;e<t;e++)f=h[e],g?v&&d.texSubImage2D(l.TEXTURE_2D,e,0,0,s,c,f):d.texImage2D(l.TEXTURE_2D,e,u,s,c,f);t.generateMipmaps=!1}else if(g){if(_){let t=Pe(e);d.texStorage2D(l.TEXTURE_2D,y,u,t.width,t.height)}v&&d.texSubImage2D(l.TEXTURE_2D,0,0,0,s,c,e)}else d.texImage2D(l.TEXTURE_2D,0,u,s,c,e);D(t)&&O(r),o.__version=a.version,t.onUpdate&&t.onUpdate(t)}e.__version=t.version}function be(e,t,n){if(t.image.length!==6)return;let r=ge(e,t),i=t.source;d.bindTexture(l.TEXTURE_CUBE_MAP,e.__webglTexture,l.TEXTURE0+n);let a=f.get(i);if(i.version!==a.__version||r===!0){d.activeTexture(l.TEXTURE0+n);let e=Lt.getPrimaries(Lt.workingColorSpace),o=t.colorSpace===``?null:Lt.getPrimaries(t.colorSpace),s=t.colorSpace===``||e===o?l.NONE:l.BROWSER_DEFAULT_WEBGL;d.pixelStorei(l.UNPACK_FLIP_Y_WEBGL,t.flipY),d.pixelStorei(l.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),d.pixelStorei(l.UNPACK_ALIGNMENT,t.unpackAlignment),d.pixelStorei(l.UNPACK_COLORSPACE_CONVERSION_WEBGL,s);let c=t.isCompressedTexture||t.image[0].isCompressedTexture,u=t.image[0]&&t.image[0].isDataTexture,f=[];for(let e=0;e<6;e++)!c&&!u?f[e]=T(t.image[e],!0,p.maxCubemapSize):f[e]=u?t.image[e].image:t.image[e],f[e]=Ne(t,f[e]);let h=f[0],g=m.convert(t.format,t.colorSpace),_=m.convert(t.type),v=A(t.internalFormat,g,_,t.normalized,t.colorSpace),y=t.isVideoTexture!==!0,b=a.__version===void 0||r===!0,x=i.dataReady,S=M(t,h);he(l.TEXTURE_CUBE_MAP,t);let C;if(c){y&&b&&d.texStorage2D(l.TEXTURE_CUBE_MAP,S,v,h.width,h.height);for(let e=0;e<6;e++){C=f[e].mipmaps;for(let n=0;n<C.length;n++){let r=C[n];t.format===1023?y?x&&d.texSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,n,0,0,r.width,r.height,g,_,r.data):d.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,n,v,r.width,r.height,0,g,_,r.data):g===null?R(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):y?x&&d.compressedTexSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,n,0,0,r.width,r.height,g,r.data):d.compressedTexImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,n,v,r.width,r.height,0,r.data)}}}else{if(C=t.mipmaps,y&&b){C.length>0&&S++;let e=Pe(f[0]);d.texStorage2D(l.TEXTURE_CUBE_MAP,S,v,e.width,e.height)}for(let e=0;e<6;e++)if(u){y?x&&d.texSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,0,0,f[e].width,f[e].height,g,_,f[e].data):d.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,v,f[e].width,f[e].height,0,g,_,f[e].data);for(let t=0;t<C.length;t++){let n=C[t].image[e].image;y?x&&d.texSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,t+1,0,0,n.width,n.height,g,_,n.data):d.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,t+1,v,n.width,n.height,0,g,_,n.data)}}else{y?x&&d.texSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,0,0,g,_,f[e]):d.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,v,g,_,f[e]);for(let t=0;t<C.length;t++){let n=C[t];y?x&&d.texSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,t+1,0,0,g,_,n.image[e]):d.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,t+1,v,g,_,n.image[e])}}}D(t)&&O(l.TEXTURE_CUBE_MAP),a.__version=i.version,t.onUpdate&&t.onUpdate(t)}e.__version=t.version}function xe(e,t,n,r,i,a){let o=m.convert(n.format,n.colorSpace),s=m.convert(n.type),c=A(n.internalFormat,o,s,n.normalized,n.colorSpace),u=f.get(t),p=f.get(n);if(p.__renderTarget=t,!u.__hasExternalTextures){let e=Math.max(1,t.width>>a),n=Math.max(1,t.height>>a);i===l.TEXTURE_3D||i===l.TEXTURE_2D_ARRAY?d.texImage3D(i,a,c,e,n,t.depth,0,o,s,null):d.texImage2D(i,a,c,e,n,0,o,s,null)}d.bindFramebuffer(l.FRAMEBUFFER,e),Me(t)?g.framebufferTexture2DMultisampleEXT(l.FRAMEBUFFER,r,i,p.__webglTexture,0,je(t)):(i===l.TEXTURE_2D||i>=l.TEXTURE_CUBE_MAP_POSITIVE_X&&i<=l.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&l.framebufferTexture2D(l.FRAMEBUFFER,r,i,p.__webglTexture,a),d.bindFramebuffer(l.FRAMEBUFFER,null)}function Se(e,t,n){if(l.bindRenderbuffer(l.RENDERBUFFER,e),t.depthBuffer){let r=t.depthTexture,i=r&&r.isDepthTexture?r.type:null,a=j(t.stencilBuffer,i),o=t.stencilBuffer?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT;Me(t)?g.renderbufferStorageMultisampleEXT(l.RENDERBUFFER,je(t),a,t.width,t.height):n?l.renderbufferStorageMultisample(l.RENDERBUFFER,je(t),a,t.width,t.height):l.renderbufferStorage(l.RENDERBUFFER,a,t.width,t.height),l.framebufferRenderbuffer(l.FRAMEBUFFER,o,l.RENDERBUFFER,e)}else{let e=t.textures;for(let r=0;r<e.length;r++){let i=e[r],a=m.convert(i.format,i.colorSpace),o=m.convert(i.type),s=A(i.internalFormat,a,o,i.normalized,i.colorSpace);Me(t)?g.renderbufferStorageMultisampleEXT(l.RENDERBUFFER,je(t),s,t.width,t.height):n?l.renderbufferStorageMultisample(l.RENDERBUFFER,je(t),s,t.width,t.height):l.renderbufferStorage(l.RENDERBUFFER,s,t.width,t.height)}}l.bindRenderbuffer(l.RENDERBUFFER,null)}function Ce(e,t,n){let r=t.isWebGLCubeRenderTarget===!0;if(d.bindFramebuffer(l.FRAMEBUFFER,e),!(t.depthTexture&&t.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let i=f.get(t.depthTexture);if(i.__renderTarget=t,(!i.__webglTexture||t.depthTexture.image.width!==t.width||t.depthTexture.image.height!==t.height)&&(t.depthTexture.image.width=t.width,t.depthTexture.image.height=t.height,t.depthTexture.needsUpdate=!0),r){if(i.__webglInit===void 0&&(i.__webglInit=!0,t.depthTexture.addEventListener(`dispose`,ee)),i.__webglTexture===void 0){i.__webglTexture=l.createTexture(),d.bindTexture(l.TEXTURE_CUBE_MAP,i.__webglTexture),he(l.TEXTURE_CUBE_MAP,t.depthTexture);let e=m.convert(t.depthTexture.format),n=m.convert(t.depthTexture.type),r;t.depthTexture.format===1026?r=l.DEPTH_COMPONENT24:t.depthTexture.format===1027&&(r=l.DEPTH24_STENCIL8);for(let i=0;i<6;i++)l.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+i,0,r,t.width,t.height,0,e,n,null)}}else ce(t.depthTexture,0);let a=i.__webglTexture,o=je(t),s=r?l.TEXTURE_CUBE_MAP_POSITIVE_X+n:l.TEXTURE_2D,c=t.depthTexture.format===1027?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT;if(t.depthTexture.format===1026)Me(t)?g.framebufferTexture2DMultisampleEXT(l.FRAMEBUFFER,c,s,a,0,o):l.framebufferTexture2D(l.FRAMEBUFFER,c,s,a,0);else if(t.depthTexture.format===1027)Me(t)?g.framebufferTexture2DMultisampleEXT(l.FRAMEBUFFER,c,s,a,0,o):l.framebufferTexture2D(l.FRAMEBUFFER,c,s,a,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function we(e){let t=f.get(e),n=e.isWebGLCubeRenderTarget===!0;if(t.__boundDepthTexture!==e.depthTexture){let n=e.depthTexture;if(t.__depthDisposeCallback&&t.__depthDisposeCallback(),n){let e=()=>{delete t.__boundDepthTexture,delete t.__depthDisposeCallback,n.removeEventListener(`dispose`,e)};n.addEventListener(`dispose`,e),t.__depthDisposeCallback=e}t.__boundDepthTexture=n}if(e.depthTexture&&!t.__autoAllocateDepthBuffer){if(n)for(let n=0;n<6;n++)Ce(t.__webglFramebuffer[n],e,n);else{let n=e.texture.mipmaps;n&&n.length>0?Ce(t.__webglFramebuffer[0],e,0):Ce(t.__webglFramebuffer,e,0)}}else if(n){t.__webglDepthbuffer=[];for(let n=0;n<6;n++)if(d.bindFramebuffer(l.FRAMEBUFFER,t.__webglFramebuffer[n]),t.__webglDepthbuffer[n]===void 0)t.__webglDepthbuffer[n]=l.createRenderbuffer(),Se(t.__webglDepthbuffer[n],e,!1);else{let r=e.stencilBuffer?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT,i=t.__webglDepthbuffer[n];l.bindRenderbuffer(l.RENDERBUFFER,i),l.framebufferRenderbuffer(l.FRAMEBUFFER,r,l.RENDERBUFFER,i)}}else{let n=e.texture.mipmaps;if(n&&n.length>0?d.bindFramebuffer(l.FRAMEBUFFER,t.__webglFramebuffer[0]):d.bindFramebuffer(l.FRAMEBUFFER,t.__webglFramebuffer),t.__webglDepthbuffer===void 0)t.__webglDepthbuffer=l.createRenderbuffer(),Se(t.__webglDepthbuffer,e,!1);else{let n=e.stencilBuffer?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT,r=t.__webglDepthbuffer;l.bindRenderbuffer(l.RENDERBUFFER,r),l.framebufferRenderbuffer(l.FRAMEBUFFER,n,l.RENDERBUFFER,r)}}d.bindFramebuffer(l.FRAMEBUFFER,null)}function Te(e,t,n){let r=f.get(e);t!==void 0&&xe(r.__webglFramebuffer,e,e.texture,l.COLOR_ATTACHMENT0,l.TEXTURE_2D,0),n!==void 0&&we(e)}function Ee(e){let t=e.texture,n=f.get(e),r=f.get(t);e.addEventListener(`dispose`,N);let i=e.textures,a=e.isWebGLCubeRenderTarget===!0,o=i.length>1;if(o||(r.__webglTexture===void 0&&(r.__webglTexture=l.createTexture()),r.__version=t.version,h.memory.textures++),a){n.__webglFramebuffer=[];for(let e=0;e<6;e++)if(t.mipmaps&&t.mipmaps.length>0){n.__webglFramebuffer[e]=[];for(let r=0;r<t.mipmaps.length;r++)n.__webglFramebuffer[e][r]=l.createFramebuffer()}else n.__webglFramebuffer[e]=l.createFramebuffer()}else{if(t.mipmaps&&t.mipmaps.length>0){n.__webglFramebuffer=[];for(let e=0;e<t.mipmaps.length;e++)n.__webglFramebuffer[e]=l.createFramebuffer()}else n.__webglFramebuffer=l.createFramebuffer();if(o)for(let e=0,t=i.length;e<t;e++){let t=f.get(i[e]);t.__webglTexture===void 0&&(t.__webglTexture=l.createTexture(),h.memory.textures++)}if(e.samples>0&&Me(e)===!1){n.__webglMultisampledFramebuffer=l.createFramebuffer(),n.__webglColorRenderbuffer=[],d.bindFramebuffer(l.FRAMEBUFFER,n.__webglMultisampledFramebuffer);for(let t=0;t<i.length;t++){let r=i[t];n.__webglColorRenderbuffer[t]=l.createRenderbuffer(),l.bindRenderbuffer(l.RENDERBUFFER,n.__webglColorRenderbuffer[t]);let a=m.convert(r.format,r.colorSpace),o=m.convert(r.type),s=A(r.internalFormat,a,o,r.normalized,r.colorSpace,e.isXRRenderTarget===!0),c=je(e);l.renderbufferStorageMultisample(l.RENDERBUFFER,c,s,e.width,e.height),l.framebufferRenderbuffer(l.FRAMEBUFFER,l.COLOR_ATTACHMENT0+t,l.RENDERBUFFER,n.__webglColorRenderbuffer[t])}l.bindRenderbuffer(l.RENDERBUFFER,null),e.depthBuffer&&(n.__webglDepthRenderbuffer=l.createRenderbuffer(),Se(n.__webglDepthRenderbuffer,e,!0)),d.bindFramebuffer(l.FRAMEBUFFER,null)}}if(a){d.bindTexture(l.TEXTURE_CUBE_MAP,r.__webglTexture),he(l.TEXTURE_CUBE_MAP,t);for(let r=0;r<6;r++)if(t.mipmaps&&t.mipmaps.length>0)for(let i=0;i<t.mipmaps.length;i++)xe(n.__webglFramebuffer[r][i],e,t,l.COLOR_ATTACHMENT0,l.TEXTURE_CUBE_MAP_POSITIVE_X+r,i);else xe(n.__webglFramebuffer[r],e,t,l.COLOR_ATTACHMENT0,l.TEXTURE_CUBE_MAP_POSITIVE_X+r,0);D(t)&&O(l.TEXTURE_CUBE_MAP),d.unbindTexture()}else if(o){for(let t=0,r=i.length;t<r;t++){let r=i[t],a=f.get(r),o=l.TEXTURE_2D;(e.isWebGL3DRenderTarget||e.isWebGLArrayRenderTarget)&&(o=e.isWebGL3DRenderTarget?l.TEXTURE_3D:l.TEXTURE_2D_ARRAY),d.bindTexture(o,a.__webglTexture),he(o,r),xe(n.__webglFramebuffer,e,r,l.COLOR_ATTACHMENT0+t,o,0),D(r)&&O(o)}d.unbindTexture()}else{let i=l.TEXTURE_2D;if((e.isWebGL3DRenderTarget||e.isWebGLArrayRenderTarget)&&(i=e.isWebGL3DRenderTarget?l.TEXTURE_3D:l.TEXTURE_2D_ARRAY),d.bindTexture(i,r.__webglTexture),he(i,t),t.mipmaps&&t.mipmaps.length>0)for(let r=0;r<t.mipmaps.length;r++)xe(n.__webglFramebuffer[r],e,t,l.COLOR_ATTACHMENT0,i,r);else xe(n.__webglFramebuffer,e,t,l.COLOR_ATTACHMENT0,i,0);D(t)&&O(i),d.unbindTexture()}e.depthBuffer&&we(e)}function De(e){let t=e.textures;for(let n=0,r=t.length;n<r;n++){let r=t[n];if(D(r)){let t=k(e),n=f.get(r).__webglTexture;d.bindTexture(t,n),O(t),d.unbindTexture()}}}let Oe=[],ke=[];function Ae(e){if(e.samples>0){if(Me(e)===!1){let t=e.textures,n=e.width,r=e.height,i=l.COLOR_BUFFER_BIT,a=e.stencilBuffer?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT,o=f.get(e),s=t.length>1;if(s)for(let e=0;e<t.length;e++)d.bindFramebuffer(l.FRAMEBUFFER,o.__webglMultisampledFramebuffer),l.framebufferRenderbuffer(l.FRAMEBUFFER,l.COLOR_ATTACHMENT0+e,l.RENDERBUFFER,null),d.bindFramebuffer(l.FRAMEBUFFER,o.__webglFramebuffer),l.framebufferTexture2D(l.DRAW_FRAMEBUFFER,l.COLOR_ATTACHMENT0+e,l.TEXTURE_2D,null,0);d.bindFramebuffer(l.READ_FRAMEBUFFER,o.__webglMultisampledFramebuffer);let c=e.texture.mipmaps;c&&c.length>0?d.bindFramebuffer(l.DRAW_FRAMEBUFFER,o.__webglFramebuffer[0]):d.bindFramebuffer(l.DRAW_FRAMEBUFFER,o.__webglFramebuffer);for(let c=0;c<t.length;c++){if(e.resolveDepthBuffer&&(e.depthBuffer&&(i|=l.DEPTH_BUFFER_BIT),e.stencilBuffer&&e.resolveStencilBuffer&&(i|=l.STENCIL_BUFFER_BIT)),s){l.framebufferRenderbuffer(l.READ_FRAMEBUFFER,l.COLOR_ATTACHMENT0,l.RENDERBUFFER,o.__webglColorRenderbuffer[c]);let e=f.get(t[c]).__webglTexture;l.framebufferTexture2D(l.DRAW_FRAMEBUFFER,l.COLOR_ATTACHMENT0,l.TEXTURE_2D,e,0)}l.blitFramebuffer(0,0,n,r,0,0,n,r,i,l.NEAREST),_===!0&&(Oe.length=0,ke.length=0,Oe.push(l.COLOR_ATTACHMENT0+c),e.depthBuffer&&e.storeMultisampledDepthBuffer===!1&&(Oe.push(a),ke.push(a),l.invalidateFramebuffer(l.DRAW_FRAMEBUFFER,ke)),l.invalidateFramebuffer(l.READ_FRAMEBUFFER,Oe))}if(d.bindFramebuffer(l.READ_FRAMEBUFFER,null),d.bindFramebuffer(l.DRAW_FRAMEBUFFER,null),s)for(let e=0;e<t.length;e++){d.bindFramebuffer(l.FRAMEBUFFER,o.__webglMultisampledFramebuffer),l.framebufferRenderbuffer(l.FRAMEBUFFER,l.COLOR_ATTACHMENT0+e,l.RENDERBUFFER,o.__webglColorRenderbuffer[e]);let n=f.get(t[e]).__webglTexture;d.bindFramebuffer(l.FRAMEBUFFER,o.__webglFramebuffer),l.framebufferTexture2D(l.DRAW_FRAMEBUFFER,l.COLOR_ATTACHMENT0+e,l.TEXTURE_2D,n,0)}d.bindFramebuffer(l.DRAW_FRAMEBUFFER,o.__webglMultisampledFramebuffer)}else if(e.depthBuffer&&e.storeMultisampledDepthBuffer===!1&&_){let t=e.stencilBuffer?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT;l.invalidateFramebuffer(l.DRAW_FRAMEBUFFER,[t])}}}function je(e){return Math.min(p.maxSamples,e.samples)}function Me(e){let t=f.get(e);return e.samples>0&&u.has(`WEBGL_multisampled_render_to_texture`)===!0&&t.__useRenderToTexture!==!1}function I(e){let t=h.render.frame;y.get(e)!==t&&(y.set(e,t),e.update())}function Ne(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(Lt.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&R(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):z(`WebGLTextures: Unsupported texture color space:`,n)),t}function Pe(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(v.width=e.naturalWidth||e.width,v.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(v.width=e.displayWidth,v.height=e.displayHeight):(v.width=e.width,v.height=e.height),v}this.allocateTextureUnit=oe,this.resetTextureUnits=re,this.getTextureUnits=ie,this.setTextureUnits=ae,this.setTexture2D=ce,this.setTexture2DArray=le,this.setTexture3D=ue,this.setTextureCube=de,this.rebindTextures=Te,this.setupRenderTarget=Ee,this.updateRenderTargetMipmap=De,this.updateMultisampleRenderTarget=Ae,this.setupDepthRenderbuffer=we,this.setupFrameBufferTexture=xe,this.useMultisampledRTT=Me,this.isReversedDepthBuffer=function(){return d.buffers.depth.getReversed()}}function Gu(e,t){function n(n,r=``){let i,a=Lt.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if(i=t.get(`WEBGL_compressed_texture_s3tc_srgb`),i!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if(i=t.get(`WEBGL_compressed_texture_s3tc`),i!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if(i=t.get(`WEBGL_compressed_texture_pvrtc`),i!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if(i=t.get(`WEBGL_compressed_texture_etc`),i!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if(i=t.get(`WEBGL_compressed_texture_astc`),i!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if(i=t.get(`EXT_texture_compression_bptc`),i!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if(i=t.get(`EXT_texture_compression_rgtc`),i!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}return{convert:n}}var Ku=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,qu=`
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

}`,Ju=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Ki(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Ao({vertexShader:Ku,fragmentShader:qu,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new G(new go(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Yu=class extends nt{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,u=null,d=null,f=null,p=null,h=null,g=typeof XRWebGLBinding<`u`,_=new Ju,v={},b=t.getContextAttributes(),x=null,S=null,C=[],D=[],O=new V,k=null,A=null,j=new ms;j.viewport=new Jt;let M=new ms;M.viewport=new Jt;let ee=[j,M],N=new Ts,P=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=C[e];return t===void 0&&(t=new An,C[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=C[e];return t===void 0&&(t=new An,C[e]=t),t.getGripSpace()},this.getHand=function(e){let t=C[e];return t===void 0&&(t=new An,C[e]=t),t.getHandSpace()};function te(e){let t=D.indexOf(e.inputSource);if(t===-1)return;let n=C[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function ne(){r.removeEventListener(`select`,te),r.removeEventListener(`selectstart`,te),r.removeEventListener(`selectend`,te),r.removeEventListener(`squeeze`,te),r.removeEventListener(`squeezestart`,te),r.removeEventListener(`squeezeend`,te),r.removeEventListener(`end`,ne),r.removeEventListener(`inputsourceschange`,re);for(let e=0;e<C.length;e++){let t=D[e];t!==null&&(D[e]=null,C[e].disconnect(t))}P=null,F=null,_.reset();for(let e in v)delete v[e];if(e.setRenderTarget(x),p=null,f=null,d=null,r=null,S=null,de.stop(),n.isPresenting=!1,e.setPixelRatio(k),e.setSize(O.width,O.height,!1),A!==null){let e=A.camera;e.fov=A.fov,e.zoom=A.zoom,e.updateProjectionMatrix(),A=null}n.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&R(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&R(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return f===null?p:f},this.getBinding=function(){return d===null&&g&&(d=new XRWebGLBinding(r,t)),d},this.getFrame=function(){return h},this.getSession=function(){return r},this.setSession=async function(u){if(r=u,r!==null){if(x=e.getRenderTarget(),r.addEventListener(`select`,te),r.addEventListener(`selectstart`,te),r.addEventListener(`selectend`,te),r.addEventListener(`squeeze`,te),r.addEventListener(`squeezestart`,te),r.addEventListener(`squeezeend`,te),r.addEventListener(`end`,ne),r.addEventListener(`inputsourceschange`,re),b.xrCompatible!==!0&&await t.makeXRCompatible(),k=e.getPixelRatio(),e.getSize(O),g&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;b.depth&&(o=b.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=b.stencil?E:T,a=b.stencil?y:m);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};d=this.getBinding(),f=d.createProjectionLayer(s),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),S=new Xt(f.textureWidth,f.textureHeight,{format:w,type:l,depthTexture:new Wi(f.textureWidth,f.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:b.stencil,colorSpace:e.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let n={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:i};p=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),S=new Xt(p.framebufferWidth,p.framebufferHeight,{format:w,type:l,colorSpace:e.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),de.setContext(r),de.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function re(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=D.indexOf(n);r>=0&&(D[r]=null,C[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=D.indexOf(n);if(r===-1){for(let e=0;e<C.length;e++)if(e>=D.length){D.push(n),r=e;break}else if(D[e]===null){D[e]=n,r=e;break}if(r===-1)break}let i=C[r];i&&i.connect(n)}}let ie=new H,ae=new H;function oe(e,t,n){ie.setFromMatrixPosition(t.matrixWorld),ae.setFromMatrixPosition(n.matrixWorld);let r=ie.distanceTo(ae),i=t.projectionMatrix.elements,a=n.projectionMatrix.elements,o=i[14]/(i[10]-1),s=i[14]/(i[10]+1),c=(i[9]+1)/i[5],l=(i[9]-1)/i[5],u=(i[8]-1)/i[0],d=(a[8]+1)/a[0],f=o*u,p=o*d,m=r/(-u+d),h=m*-u;if(t.matrixWorld.decompose(e.position,e.quaternion,e.scale),e.translateX(h),e.translateZ(m),e.matrixWorld.compose(e.position,e.quaternion,e.scale),e.matrixWorldInverse.copy(e.matrixWorld).invert(),i[10]===-1)e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse);else{let t=o+m,n=s+m,i=f-h,a=p+(r-h),u=c*s/n*t,d=l*s/n*t;e.projectionMatrix.makePerspective(i,a,u,d,t,n),e.projectionMatrixInverse.copy(e.projectionMatrix).invert()}}function se(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;_.texture!==null&&(_.depthNear>0&&(t=_.depthNear),_.depthFar>0&&(n=_.depthFar)),N.near=M.near=j.near=t,N.far=M.far=j.far=n,(P!==N.near||F!==N.far)&&(r.updateRenderState({depthNear:N.near,depthFar:N.far}),P=N.near,F=N.far),N.layers.mask=e.layers.mask|6,j.layers.mask=N.layers.mask&-5,M.layers.mask=N.layers.mask&-3;let i=e.parent,a=N.cameras;se(N,i);for(let e=0;e<a.length;e++)se(a[e],i);a.length===2?oe(N,j,M):N.projectionMatrix.copy(j.projectionMatrix),A===null&&e.isPerspectiveCamera&&(A={camera:e,fov:e.fov,zoom:e.zoom}),ce(e,N,i)};function ce(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=ot*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(f!==null||p!==null)return s},this.setFoveation=function(e){s=e,f!==null&&(f.fixedFoveation=e),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=e)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(N)},this.getCameraTexture=function(e){return v[e]};let le=null;function ue(t,i){if(u=i.getViewerPose(c||a),h=i,u!==null){let t=u.views;p!==null&&(e.setRenderTargetFramebuffer(S,p.framebuffer),e.setRenderTarget(S));let i=!1;t.length!==N.cameras.length&&(N.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(p!==null)a=p.getViewport(r);else{let t=d.getViewSubImage(f,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(S,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(S))}let o=ee[n];o===void 0&&(o=new ms,o.layers.enable(n),o.viewport=new Jt,ee[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(N.matrix.copy(o.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),i===!0&&N.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&g){d=n.getBinding();let e=d.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&_.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&g){e.state.unbindTexture(),d=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=v[n];e||(e=new Ki,v[n]=e);let t=d.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<C.length;e++){let t=D[e],n=C[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}le&&le(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),h=null}let de=new Bs;de.setAnimationLoop(ue),this.setAnimationLoop=function(e){le=e},this.dispose=function(){}}},Xu=new $t,Zu=new Mt;Zu.set(-1,0,0,0,1,0,0,0,1);function Qu(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(t,n){n.color.getRGB(t.fogColor.value,Eo(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)}function i(e,t,n,r,i){t.isNodeMaterial?t.uniformsNeedUpdate=!1:t.isMeshBasicMaterial?a(e,t):t.isMeshLambertMaterial?(a(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshToonMaterial?(a(e,t),d(e,t)):t.isMeshPhongMaterial?(a(e,t),u(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshStandardMaterial?(a(e,t),f(e,t),t.isMeshPhysicalMaterial&&p(e,t,i)):t.isMeshMatcapMaterial?(a(e,t),m(e,t)):t.isMeshDepthMaterial?a(e,t):t.isMeshDistanceMaterial?(a(e,t),h(e,t)):t.isMeshNormalMaterial?a(e,t):t.isLineBasicMaterial?(o(e,t),t.isLineDashedMaterial&&s(e,t)):t.isPointsMaterial?c(e,t,n,r):t.isSpriteMaterial?l(e,t):t.isShadowMaterial?(e.color.value.copy(t.color),e.opacity.value=t.opacity):t.isShaderMaterial&&(t.uniformsNeedUpdate=!1)}function a(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(Xu.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(Zu),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function o(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}function s(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}function c(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function l(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function u(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}function d(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}function f(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function p(e,t,r){e.ior.value=t.ior,t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessRange[0],e.iridescenceThicknessMaximum.value=t.iridescenceThicknessRange[1],t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}function m(e,t){t.matcap&&(e.matcap.value=t.matcap)}function h(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:i}}function $u(e,t,n,r){let i={},a={},o=[],s=e.getParameter(e.MAX_UNIFORM_BUFFER_BINDINGS);function c(e,t){let n=t.program;r.uniformBlockBinding(e,n)}function l(e,n){let o=i[e.id];o===void 0&&(g(e),o=u(e),i[e.id]=o,e.addEventListener(`dispose`,v));let s=n.program;r.updateUBOMapping(e,s);let c=t.render.frame;a[e.id]!==c&&(f(e),a[e.id]=c)}function u(t){let n=d();t.__bindingPointIndex=n;let r=e.createBuffer(),i=t.__size,a=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,r),e.bufferData(e.UNIFORM_BUFFER,i,a),e.bindBuffer(e.UNIFORM_BUFFER,null),e.bindBufferBase(e.UNIFORM_BUFFER,n,r),r}function d(){for(let e=0;e<s;e++)if(o.indexOf(e)===-1)return o.push(e),e;return z(`WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached.`),0}function f(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)p(t[n],e,n,a);else p(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function p(t,n,r,i){if(h(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=_(i);m(i,t.__data,e),typeof i!=`number`&&typeof i!=`boolean`&&!i.isMatrix3&&!ArrayBuffer.isView(i)&&(e+=a.storage/Float32Array.BYTES_PER_ELEMENT)}}else m(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function m(e,t,n){typeof e==`number`||typeof e==`boolean`?t[0]=e:e.isMatrix3?(t[0]=e.elements[0],t[1]=e.elements[1],t[2]=e.elements[2],t[3]=0,t[4]=e.elements[3],t[5]=e.elements[4],t[6]=e.elements[5],t[7]=0,t[8]=e.elements[6],t[9]=e.elements[7],t[10]=e.elements[8],t[11]=0):ArrayBuffer.isView(e)?t.set(new e.constructor(e.buffer,e.byteOffset,t.length)):e.toArray(t,n)}function h(e,t,n,r){let i=e.value,a=t+`_`+n;if(r[a]===void 0)return r[a]=typeof i==`number`||typeof i==`boolean`?i:ArrayBuffer.isView(i)?i.slice():i.clone(),!0;{let e=r[a];if(typeof i==`number`||typeof i==`boolean`){if(e!==i)return r[a]=i,!0}else if(ArrayBuffer.isView(i))return!0;else if(e.equals(i)===!1)return e.copy(i),!0}return!1}function g(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let e=0,t=r.length;e<t;e++){let t=r[e],i=Array.isArray(t.value)?t.value:[t.value];for(let e=0,r=i.length;e<r;e++){let r=i[e],a=_(r),o=n%16,s=o%a.boundary,c=o+s;n+=s,c!==0&&16-c<a.storage&&(n+=16-c),t.__data=new Float32Array(a.storage/Float32Array.BYTES_PER_ELEMENT),t.__offset=n,n+=a.storage}}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function _(e){let t={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(t.boundary=4,t.storage=4):e.isVector2?(t.boundary=8,t.storage=8):e.isVector3||e.isColor?(t.boundary=16,t.storage=12):e.isVector4?(t.boundary=16,t.storage=16):e.isMatrix3?(t.boundary=48,t.storage=48):e.isMatrix4?(t.boundary=64,t.storage=64):e.isTexture?R(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(t.boundary=16,t.storage=e.byteLength):R(`WebGLRenderer: Unsupported uniform value type.`,e),t}function v(t){let n=t.target;n.removeEventListener(`dispose`,v);let r=o.indexOf(n.__bindingPointIndex);o.splice(r,1),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}function y(){for(let t in i)e.deleteBuffer(i[t]);o=[],i={},a={}}return{bind:c,update:l,dispose:y}}var ed=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),td=null;function nd(){return td===null&&(td=new xi(ed,16,16,k,g),td.name=`DFG_LUT`,td.minFilter=o,td.magFilter=o,td.wrapS=t,td.wrapT=t,td.generateMipmaps=!1,td.needsUpdate=!0),td}var rd=class{constructor(e={}){let{canvas:t=Ye(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:u=!1,powerPreference:d=`default`,failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:h=!1,outputBufferType:b=l}=e;this.isWebGLRenderer=!0;let x;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);x=n.getContextAttributes().alpha}else x=a;let S=b,C=new Set([j,A,O]),w=new Set([l,m,f,y,_,v]),T=new Uint32Array(4),E=new Int32Array(4),D=new H,k=null,M=null,ee=[],N=[],P=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let F=this,te=!1,ne=null,re=null,ie=null,ae=null;this._outputColorSpace=Re;let oe=0,se=0,ce=null,le=-1,ue=null,de=new Jt,fe=new Jt,pe=null,me=new U(0),he=0,ge=t.width,_e=t.height,ve=1,ye=null,be=null,xe=new Jt(0,0,ge,_e),Se=new Jt(0,0,ge,_e),Ce=!1,we=new Pi,Te=!1,Ee=!1,De=new $t,Oe=new H,ke=new Jt,Ae={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},je=!1;function Me(){return ce===null?ve:1}let I=n;function Ne(e,n){return t.getContext(e,n)}let Pe,Fe,L,Ie,Le,ze,Be,Ve,He,Ue,We,Ke,qe,Je,Xe,Qe,$e,tt,nt,rt,it,at,ot;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:u,powerPreference:d,failIfMajorPerformanceCaveat:p};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r186`),t.addEventListener(`webglcontextlost`,ct,!1),t.addEventListener(`webglcontextrestored`,lt,!1),t.addEventListener(`webglcontextcreationerror`,ut,!1),I===null){let t=`webgl2`;if(I=Ne(t,e),I===null)throw Ne(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}st()}catch(e){throw t.removeEventListener(`webglcontextlost`,ct,!1),t.removeEventListener(`webglcontextrestored`,lt,!1),t.removeEventListener(`webglcontextcreationerror`,ut,!1),z(`WebGLRenderer: `+e.message),e}function st(){Pe=new xc(I),Pe.init(),it=new Gu(I,Pe),Fe=new Xs(I,Pe,e,it),L=new Uu(I,Pe),Fe.reversedDepthBuffer&&h&&L.buffers.depth.setReversed(!0),re=I.createFramebuffer(),ie=I.createFramebuffer(),ae=I.createFramebuffer(),Ie=new wc(I),Le=new Cu,ze=new Wu(I,Pe,L,Le,Fe,it,Ie),Be=new bc(F),Ve=new Vs(I),at=new Js(I,Ve),He=new Sc(I,Ve,Ie,at),Ue=new Ec(I,He,Ve,at,Ie),tt=new Tc(I,Fe,ze),Xe=new Zs(Le),We=new Su(F,Be,Pe,Fe,at,Xe),Ke=new Qu(F,Le),qe=new Du,Je=new Pu(Pe),$e=new qs(F,Be,L,Ue,x,s),Qe=new Hu(F,Ue,Fe),ot=new $u(I,Ie,Fe,L),nt=new Ys(I,Pe,Ie),rt=new Cc(I,Pe,Ie),Ie.programs=We.programs,F.capabilities=Fe,F.extensions=Pe,F.properties=Le,F.renderLists=qe,F.shadowMap=Qe,F.state=L,F.info=Ie}S!==1009&&(P=new Oc(S,t.width,t.height,o,r,i));let B=new Yu(F,I);this.xr=B,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){let e=Pe.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=Pe.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return ve},this.setPixelRatio=function(e){e!==void 0&&(ve=e,this.setSize(ge,_e,!1))},this.getSize=function(e){return e.set(ge,_e)},this.setSize=function(e,n,r=!0){if(B.isPresenting){R(`WebGLRenderer: Can't change size while VR device is presenting.`);return}ge=e,_e=n,t.width=Math.floor(e*ve),t.height=Math.floor(n*ve),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),P!==null&&P.setSize(t.width,t.height),this.setViewport(0,0,e,n)},this.getDrawingBufferSize=function(e){return e.set(ge*ve,_e*ve).floor()},this.setDrawingBufferSize=function(e,n,r){ge=e,_e=n,ve=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(S===1009){z(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);return}if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){R(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}P.setEffects(e||[])},this.getCurrentViewport=function(e){return e.copy(de)},this.getViewport=function(e){return e.copy(xe)},this.setViewport=function(e,t,n,r){e.isVector4?xe.set(e.x,e.y,e.z,e.w):xe.set(e,t,n,r),L.viewport(de.copy(xe).multiplyScalar(ve).round())},this.getScissor=function(e){return e.copy(Se)},this.setScissor=function(e,t,n,r){e.isVector4?Se.set(e.x,e.y,e.z,e.w):Se.set(e,t,n,r),L.scissor(fe.copy(Se).multiplyScalar(ve).round())},this.getScissorTest=function(){return Ce},this.setScissorTest=function(e){L.setScissorTest(Ce=e)},this.setOpaqueSort=function(e){ye=e},this.setTransparentSort=function(e){be=e},this.getClearColor=function(e){return e.copy($e.getClearColor())},this.setClearColor=function(){$e.setClearColor(...arguments)},this.getClearAlpha=function(){return $e.getClearAlpha()},this.setClearAlpha=function(){$e.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(ce!==null){let t=ce.texture.format;e=C.has(t)}if(e){let e=ce.texture.type,t=w.has(e),n=$e.getClearColor(),r=$e.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(T[0]=i,T[1]=a,T[2]=o,T[3]=r,I.clearBufferuiv(I.COLOR,0,T)):(E[0]=i,E[1]=a,E[2]=o,E[3]=r,I.clearBufferiv(I.COLOR,0,E))}else r|=I.COLOR_BUFFER_BIT}t&&(r|=I.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),r!==0&&I.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),ne=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,ct,!1),t.removeEventListener(`webglcontextrestored`,lt,!1),t.removeEventListener(`webglcontextcreationerror`,ut,!1),$e.dispose(),qe.dispose(),Je.dispose(),Le.dispose(),Be.dispose(),Ue.dispose(),at.dispose(),ot.dispose(),We.dispose(),B.dispose(),B.removeEventListener(`sessionstart`,_t),B.removeEventListener(`sessionend`,vt),yt.stop()};function ct(e){e.preventDefault(),Ze(`WebGLRenderer: Context Lost.`),te=!0}function lt(){Ze(`WebGLRenderer: Context Restored.`),te=!1;let e=Ie.autoReset,t=Qe.enabled,n=Qe.autoUpdate,r=Qe.needsUpdate,i=Qe.type;st(),Ie.autoReset=e,Qe.enabled=t,Qe.autoUpdate=n,Qe.needsUpdate=r,Qe.type=i}function ut(e){z(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function dt(e){let t=e.target;t.removeEventListener(`dispose`,dt),ft(t)}function ft(e){pt(e),Le.remove(e)}function pt(e){let t=Le.get(e).programs;t!==void 0&&(t.forEach(function(e){We.releaseProgram(e)}),e.isShaderMaterial&&We.releaseShaderCache(e))}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=Ae);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=V(e,t,n,r,i);L.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if(c=He.getWireframeAttribute(n),c===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;at.setup(i,r,s,n,c);let h,g=nt;if(c!==null&&(h=Ve.get(c),g=rt,g.setIndex(h)),i.isMesh)r.wireframe===!0?(L.setLineWidth(r.wireframeLinewidth*Me()),g.setMode(I.LINES)):g.setMode(I.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),L.setLineWidth(e*Me()),i.isLineSegments?g.setMode(I.LINES):i.isLineLoop?g.setMode(I.LINE_LOOP):g.setMode(I.LINE_STRIP)}else i.isPoints?g.setMode(I.POINTS):i.isSprite&&g.setMode(I.TRIANGLES);if(i.isBatchedMesh){if(Pe.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?Ve.get(c).bytesPerElement:1,o=Le.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(I,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function mt(e,t,n,r){ne!==null&&e.isNodeMaterial&&ne.setObject(r,e),Te===!0&&Xe.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,Tt(e,t,r),e.side=0,e.needsUpdate=!0,Tt(e,t,r),e.side=2):Tt(e,t,r)}this.compile=function(e,t,n=null){n===null&&(n=e),ne!==null&&ne.renderStart(e,t,n),M=Je.get(n),M.init(t),N.push(M),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(M.pushLight(e),e.castShadow&&M.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(M.pushLight(e),e.castShadow&&M.pushShadow(e))}),M.setupLights(),ne!==null&&ne.updateLights(M.state.lightsArray),Ee=this.localClippingEnabled,Te=Xe.init(this.clippingPlanes,Ee),Te===!0&&Xe.setGlobalState(this.clippingPlanes,t),ne!==null&&Qe.render(M.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];mt(o,n,t,e),r.add(o)}else mt(i,n,t,e),r.add(i)}}),M=N.pop(),ne!==null&&ne.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){if(r.forEach(function(e){let t=Le.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0){t(e);return}setTimeout(n,10)}Pe.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let ht=null;function gt(e){ht&&ht(e)}function _t(){yt.stop()}function vt(){yt.start()}let yt=new Bs;yt.setAnimationLoop(gt),typeof self<`u`&&yt.setContext(self),this.setAnimationLoop=function(e){ht=e,B.setAnimationLoop(e),e===null?yt.stop():yt.start()},B.addEventListener(`sessionstart`,_t),B.addEventListener(`sessionend`,vt),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){z(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(te===!0)return;ne!==null&&ne.renderStart(e,t);let n=B.enabled===!0&&B.isPresenting===!0,r=P!==null&&(ce===null||n)&&P.begin(F,ce);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),B.enabled===!0&&B.isPresenting===!0&&(P===null||P.isCompositing()===!1)&&(B.cameraAutoUpdate===!0&&B.updateCamera(t),t=B.getCamera()),e.isScene===!0&&e.onBeforeRender(F,e,t,ce),M=Je.get(e,N.length),M.init(t),M.state.textureUnits=ze.getTextureUnits(),N.push(M),De.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),we.setFromProjectionMatrix(De,Ge,t.reversedDepth),Ee=this.localClippingEnabled,Te=Xe.init(this.clippingPlanes,Ee),k=qe.get(e,ee.length),k.init(),ee.push(k),B.enabled===!0&&B.isPresenting===!0){let e=F.xr.getDepthSensingMesh();e!==null&&bt(e,t,-1/0,F.sortObjects)}bt(e,t,0,F.sortObjects),k.finish(),ne!==null&&ne.updateLights(M.state.lightsArray),F.sortObjects===!0&&k.sort(ye,be),je=B.enabled===!1||B.isPresenting===!1||B.hasDepthSensing()===!1,je&&$e.addToRenderList(k,e),this.info.render.frame++,this.info.autoReset===!0&&this.info.reset(),Te===!0&&Xe.beginShadows();let i=M.state.shadowsArray;if(Qe.render(i,e,t),Te===!0&&Xe.endShadows(),(r&&P.hasRenderPass())===!1){let n=k.opaque,r=k.transmissive;if(M.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++){let a=i[t];St(n,r,e,a)}je&&$e.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];xt(k,e,n,n.viewport)}}else r.length>0&&St(n,r,e,t),je&&$e.render(e),xt(k,e,t)}ce!==null&&se===0&&(ze.updateMultisampleRenderTarget(ce),ze.updateRenderTargetMipmap(ce)),r&&P.end(F),e.isScene===!0&&e.onAfterRender(F,e,t),at.resetDefaultState(),le=-1,ue=null,N.pop(),N.length>0?(M=N[N.length-1],ze.setTextureUnits(M.state.textureUnits),Te===!0&&Xe.setGlobalState(F.clippingPlanes,M.state.camera)):M=null,ee.pop(),k=ee.length>0?ee[ee.length-1]:null,ne!==null&&ne.renderEnd()};function bt(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLightProbeGrid)M.pushLightProbeGrid(e);else if(e.isLight)M.pushLight(e),e.castShadow&&M.pushShadow(e);else if(e.isSprite){if(!e.frustumCulled||e.intersectsFrustum(we)){r&&ke.setFromMatrixPosition(e.matrixWorld).applyMatrix4(De);let i=Ue.update(e),a=e.material;a.visible&&k.push(e,i,a,n,ke.z,null,t)}}else if((e.isMesh||e.isLine||e.isPoints)&&(!e.frustumCulled||e.intersectsFrustum(we))){let i=Ue.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),ke.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),ke.copy(e.boundingSphere.center)),ke.applyMatrix4(e.matrixWorld).applyMatrix4(De)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&k.push(e,i,c,n,ke.z,s,t)}}else a.visible&&k.push(e,i,a,n,ke.z,null,t)}}let i=e.children;for(let e=0,a=i.length;e<a;e++)bt(i[e],t,n,r)}function xt(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;M.setupLightsView(n),Te===!0&&Xe.setGlobalState(F.clippingPlanes,n),r&&L.viewport(de.copy(r)),i.length>0&&Ct(i,t,n),a.length>0&&Ct(a,t,n),o.length>0&&Ct(o,t,n),L.buffers.depth.setTest(!0),L.buffers.depth.setMask(!0),L.buffers.color.setMask(!0),L.setPolygonOffset(!1)}function St(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[r.id]===void 0){let e=Pe.has(`EXT_color_buffer_half_float`)||Pe.has(`EXT_color_buffer_float`);M.state.transmissionRenderTarget[r.id]=new Xt(1,1,{generateMipmaps:!0,type:e?g:l,minFilter:c,samples:Math.max(4,Fe.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Lt.workingColorSpace})}let a=M.state.transmissionRenderTarget[r.id],o=r.viewport||de;a.setSize(o.z*F.transmissionResolutionScale,o.w*F.transmissionResolutionScale);let s=F.getRenderTarget(),u=F.getActiveCubeFace(),d=F.getActiveMipmapLevel();F.setRenderTarget(a),F.getClearColor(me),he=F.getClearAlpha(),he<1&&F.setClearColor(16777215,.5),F.clear(),je&&$e.render(n);let f=F.toneMapping;F.toneMapping=0;let p=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),M.setupLightsView(r),Te===!0&&Xe.setGlobalState(F.clippingPlanes,r),Ct(e,n,r),ze.updateMultisampleRenderTarget(a),ze.updateRenderTargetMipmap(a),Pe.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,wt(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(ze.updateMultisampleRenderTarget(a),ze.updateRenderTargetMipmap(a))}F.setRenderTarget(s,u,d),F.setClearColor(me,he),p!==void 0&&(r.viewport=p),F.toneMapping=f}function Ct(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&wt(o,t,n,s,l,c)}}function wt(e,t,n,r,i,a){ne!==null&&i.isNodeMaterial&&ne.setObject(e,i),e.onBeforeRender(F,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(F,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,F.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,F.renderBufferDirect(n,t,r,i,e,a),i.side=2):F.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(F,t,n,r,i,a)}function Tt(e,t,n){t.isScene!==!0&&(t=Ae);let r=Le.get(e),i=M.state.lights,a=M.state.shadowsArray,o=i.state.version,s=We.getParameters(e,i.state,a,t,n,M.state.lightProbeGridArray),c=We.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=Be.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,dt),l=new Map,r.programs=l);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return Dt(e,s),d}else s.uniforms=We.getUniforms(e),ne!==null&&e.isNodeMaterial&&ne.build(e,n,s),e.onBeforeCompile(s,F),d=We.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=Xe.uniform),Dt(e,s),r.needsLights=At(e),r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.lightProbe.value=i.state.probe,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.lightProbeGrid=M.state.lightProbeGridArray.length>0,r.currentProgram=d,r.uniformsList=null,d}function Et(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=Fl.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function Dt(e,t){let n=Le.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function Ot(e,t){if(e.length===0)return null;if(e.length===1)return e[0].texture===null?null:e[0];D.setFromMatrixPosition(t.matrixWorld);for(let t=0,n=e.length;t<n;t++){let n=e[t];if(n.texture!==null&&n.boundingBox.containsPoint(D))return n}return null}function V(e,t,n,r,i){t.isScene!==!0&&(t=Ae),ze.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=ce===null?F.outputColorSpace:ce.isXRRenderTarget===!0?ce.texture.colorSpace:Lt.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=Be.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(ce===null||ce.isXRRenderTarget===!0)&&(h=F.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=Le.get(r),y=M.state.lights;if(Te===!0&&(Ee===!0||e!==ue)){let t=e===ue&&r.id===le;Xe.setState(r,e,t)}let b=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==y.state.version?b=!0:v.outputColorSpace===s?i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?b=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==Xe.numPlanes||v.numIntersection!==Xe.numIntersection)?b=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.toneMapping===h&&v.morphTargetsCount===_?!!v.lightProbeGrid!=M.state.lightProbeGridArray.length>0&&(b=!0):b=!0:b=!0:b=!0:(b=!0,v.__version=r.version);let x=v.currentProgram;b===!0&&(x=Tt(r,t,i),ne&&r.isNodeMaterial&&ne.onUpdateProgram(r,x,v));let S=!1,C=!1,w=!1,T=x.getUniforms(),E=v.uniforms;if(L.useProgram(x.program)&&(S=!0,C=!0,w=!0),r.id!==le&&(le=r.id,C=!0),v.needsLights){let e=Ot(M.state.lightProbeGridArray,i);v.lightProbeGrid!==e&&(v.lightProbeGrid=e,C=!0)}if(S||ue!==e){L.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),T.setValue(I,`projectionMatrix`,e.projectionMatrix),T.setValue(I,`viewMatrix`,e.matrixWorldInverse);let t=T.map.cameraPosition;t!==void 0&&t.setValue(I,Oe.setFromMatrixPosition(e.matrixWorld)),Fe.logarithmicDepthBuffer&&T.setValue(I,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&T.setValue(I,`isOrthographic`,e.isOrthographicCamera===!0),ue!==e&&(ue=e,C=!0,w=!0)}if(v.needsLights&&(y.state.sunShadowMap.length>0&&T.setValue(I,`sunShadowMap`,y.state.sunShadowMap,ze),y.state.directionalShadowMap.length>0&&T.setValue(I,`directionalShadowMap`,y.state.directionalShadowMap,ze),y.state.spotShadowMap.length>0&&T.setValue(I,`spotShadowMap`,y.state.spotShadowMap,ze),y.state.pointShadowMap.length>0&&T.setValue(I,`pointShadowMap`,y.state.pointShadowMap,ze)),i.isSkinnedMesh){T.setOptional(I,i,`bindMatrix`),T.setOptional(I,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),T.setValue(I,`boneTexture`,e.boneTexture,ze))}i.isBatchedMesh&&(T.setOptional(I,i,`batchingTexture`),T.setValue(I,`batchingTexture`,i._matricesTexture,ze),T.setOptional(I,i,`batchingIdTexture`),T.setValue(I,`batchingIdTexture`,i._indirectTexture,ze),T.setOptional(I,i,`batchingColorTexture`),i._colorsTexture!==null&&T.setValue(I,`batchingColorTexture`,i._colorsTexture,ze));let D=n.morphAttributes;if((D.position!==void 0||D.normal!==void 0||D.color!==void 0)&&tt.update(i,n,x),(C||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,T.setValue(I,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(E.envMapIntensity.value=t.environmentIntensity),E.dfgLUT!==void 0&&(E.dfgLUT.value=nd()),C){if(T.setValue(I,`toneMappingExposure`,F.toneMappingExposure),v.needsLights&&kt(E,w),a&&r.fog===!0&&Ke.refreshFogUniforms(E,a),Ke.refreshMaterialUniforms(E,r,ve,_e,M.state.transmissionRenderTarget[e.id]),v.needsLights&&v.lightProbeGrid){let e=v.lightProbeGrid;E.probesSH.value=e.texture,E.probesMin.value.copy(e.boundingBox.min),E.probesMax.value.copy(e.boundingBox.max),E.probesResolution.value.copy(e.resolution)}Fl.upload(I,Et(v),E,ze)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(Fl.upload(I,Et(v),E,ze),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&T.setValue(I,`center`,i.center),T.setValue(I,`modelViewMatrix`,i.modelViewMatrix),T.setValue(I,`normalMatrix`,i.normalMatrix),T.setValue(I,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];ot.update(n,x),ot.bind(n,x)}}return x}function kt(e,t){e.ambientLightColor.needsUpdate=t,e.lightProbe.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}function At(e){return e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0}this.getActiveCubeFace=function(){return oe},this.getActiveMipmapLevel=function(){return se},this.getRenderTarget=function(){return ce},this.setRenderTargetTextures=function(e,t,n){let r=Le.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),Le.get(e.texture).__webglTexture=t,Le.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=Le.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){ce=e,oe=t,se=n;let r=null,i=!1,a=!1;if(e){let o=Le.get(e);if(o.__useDefaultFramebuffer!==void 0){L.bindFramebuffer(I.FRAMEBUFFER,o.__webglFramebuffer),de.copy(e.viewport),fe.copy(e.scissor),pe=e.scissorTest,L.viewport(de),L.scissor(fe),L.setScissorTest(pe),le=-1;return}if(o.__webglFramebuffer===void 0)ze.setupRenderTarget(e);else if(o.__hasExternalTextures)ze.rebindTextures(e,Le.get(e.texture).__webglTexture,Le.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&Le.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);ze.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=Le.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&ze.useMultisampledRTT(e)===!1?Le.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,de.copy(e.viewport),fe.copy(e.scissor),pe=e.scissorTest}else de.copy(xe).multiplyScalar(ve).floor(),fe.copy(Se).multiplyScalar(ve).floor(),pe=Ce;if(n!==0&&(r=re),L.bindFramebuffer(I.FRAMEBUFFER,r)&&L.drawBuffers(e,r),L.viewport(de),L.scissor(fe),L.setScissorTest(pe),i){let r=Le.get(e.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a){let r=t;for(let t=0;t<e.textures.length;t++){let i=Le.get(e.textures[t]);I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=Le.get(e.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,t.__webglTexture,n)}le=-1};function jt(e){let t=Le.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=Fe.textureFormatReadable(e.format),t.__typeReadable=Fe.textureTypeReadable(e.type)),t}this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){z(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=Le.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),c){L.bindFramebuffer(I.FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+s);let u=jt(o);if(u.__formatReadable===!1){z(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){z(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&I.readPixels(t,n,r,i,it.convert(c),it.convert(l),a)}finally{let e=ce===null?null:Le.get(ce).__webglFramebuffer;L.bindFramebuffer(I.FRAMEBUFFER,e)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=Le.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){L.bindFramebuffer(I.FRAMEBUFFER,c);let o=e.textures[s],l=o.format,u=o.type;e.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+s);let d=jt(o);if(d.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(d.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let f=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,f),I.bufferData(I.PIXEL_PACK_BUFFER,a.byteLength,I.STREAM_READ),I.readPixels(t,n,r,i,it.convert(l),it.convert(u),0),I.bindBuffer(I.PIXEL_PACK_BUFFER,null);let p=ce===null?null:Le.get(ce).__webglFramebuffer;L.bindFramebuffer(I.FRAMEBUFFER,p);let m=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await et(I,m,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,f),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,a),I.bindBuffer(I.PIXEL_PACK_BUFFER,null),I.deleteBuffer(f),I.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;ze.setTexture2D(e,0),I.copyTexSubImage2D(I.TEXTURE_2D,n,0,0,o,s,i,a),L.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(h.width*t),s=Math.floor(h.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,l=0,u=0,d=0}r===null?(f=0,p=0,m=0):(f=r.x,p=r.y,m=r.z);let g=it.convert(t.format),_=it.convert(t.type),v;t.isData3DTexture?(ze.setTexture3D(t,0),v=I.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(ze.setTexture2DArray(t,0),v=I.TEXTURE_2D_ARRAY):(ze.setTexture2D(t,0),v=I.TEXTURE_2D),L.activeTexture(I.TEXTURE0),L.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,t.flipY),L.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),L.pixelStorei(I.UNPACK_ALIGNMENT,t.unpackAlignment);let y=L.getParameter(I.UNPACK_ROW_LENGTH),b=L.getParameter(I.UNPACK_IMAGE_HEIGHT),x=L.getParameter(I.UNPACK_SKIP_PIXELS),S=L.getParameter(I.UNPACK_SKIP_ROWS),C=L.getParameter(I.UNPACK_SKIP_IMAGES);L.pixelStorei(I.UNPACK_ROW_LENGTH,h.width),L.pixelStorei(I.UNPACK_IMAGE_HEIGHT,h.height),L.pixelStorei(I.UNPACK_SKIP_PIXELS,l),L.pixelStorei(I.UNPACK_SKIP_ROWS,u),L.pixelStorei(I.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=Le.get(e),r=Le.get(t),h=Le.get(n.__renderTarget),g=Le.get(r.__renderTarget);L.bindFramebuffer(I.READ_FRAMEBUFFER,h.__webglFramebuffer),L.bindFramebuffer(I.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Le.get(e).__webglTexture,i,d+n),I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Le.get(t).__webglTexture,a,m+n)),I.blitFramebuffer(l,u,o,s,f,p,o,s,I.DEPTH_BUFFER_BIT,I.NEAREST);L.bindFramebuffer(I.READ_FRAMEBUFFER,null),L.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||Le.has(e)){let n=Le.get(e),r=Le.get(t);L.bindFramebuffer(I.READ_FRAMEBUFFER,ie),L.bindFramebuffer(I.DRAW_FRAMEBUFFER,ae);for(let e=0;e<c;e++)w?I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):I.framebufferTexture2D(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,n.__webglTexture,i),T?I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):I.framebufferTexture2D(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,r.__webglTexture,a),i===0?T?I.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):I.copyTexSubImage2D(v,a,f,p,l,u,o,s):I.blitFramebuffer(l,u,o,s,f,p,o,s,I.COLOR_BUFFER_BIT,I.NEAREST);L.bindFramebuffer(I.READ_FRAMEBUFFER,null),L.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?I.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?I.compressedTexSubImage3D(v,a,f,p,m,o,s,c,g,h.data):I.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):I.texSubImage2D(I.TEXTURE_2D,a,f,p,o,s,g,_,h);L.pixelStorei(I.UNPACK_ROW_LENGTH,y),L.pixelStorei(I.UNPACK_IMAGE_HEIGHT,b),L.pixelStorei(I.UNPACK_SKIP_PIXELS,x),L.pixelStorei(I.UNPACK_SKIP_ROWS,S),L.pixelStorei(I.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps&&I.generateMipmap(v),L.unbindTexture()},this.initRenderTarget=function(e){Le.get(e).__webglFramebuffer===void 0&&ze.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?ze.setTextureCube(e,0):e.isData3DTexture?ze.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?ze.setTexture2DArray(e,0):ze.setTexture2D(e,0),L.unbindTexture()},this.resetState=function(){oe=0,se=0,ce=null,L.reset(),at.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return Ge}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Lt._getDrawingBufferColorSpace(e),t.unpackColorSpace=Lt._getUnpackColorSpace()}},id=class e{constructor(t,n,r,i,a=`div`){this.parent=t,this.object=n,this.property=r,this._disabled=!1,this._hidden=!1,this.initialValue=this.getValue(),this.domElement=document.createElement(a),this.domElement.classList.add(`lil-controller`),this.domElement.classList.add(i),this.$name=document.createElement(`div`),this.$name.classList.add(`lil-name`),e.nextNameID=e.nextNameID||0,this.$name.id=`lil-gui-name-${++e.nextNameID}`,this.$widget=document.createElement(`div`),this.$widget.classList.add(`lil-widget`),this.$disable=this.$widget,this.domElement.appendChild(this.$name),this.domElement.appendChild(this.$widget),this.domElement.addEventListener(`keydown`,e=>e.stopPropagation()),this.domElement.addEventListener(`keyup`,e=>e.stopPropagation()),this.parent.children.push(this),this.parent.controllers.push(this),this.parent.$children.appendChild(this.domElement),this._listenCallback=this._listenCallback.bind(this),this.name(r)}name(e){return this._name=e,this.$name.textContent=e,this}onChange(e){return this._onChange=e,this}_callOnChange(){this.parent._callOnChange(this),this._onChange!==void 0&&this._onChange.call(this,this.getValue()),this._changed=!0}onFinishChange(e){return this._onFinishChange=e,this}_callOnFinishChange(){this._changed&&(this.parent._callOnFinishChange(this),this._onFinishChange!==void 0&&this._onFinishChange.call(this,this.getValue())),this._changed=!1}reset(){return this.setValue(this.initialValue),this._callOnFinishChange(),this}enable(e=!0){return this.disable(!e)}disable(e=!0){return e===this._disabled?this:(this._disabled=e,this.domElement.classList.toggle(`lil-disabled`,e),this.$disable.toggleAttribute(`disabled`,e),this)}show(e=!0){return this._hidden=!e,this.domElement.style.display=this._hidden?`none`:``,this}hide(){return this.show(!1)}options(e){let t=this.parent.add(this.object,this.property,e);return t.name(this._name),this.destroy(),t}min(e){return this}max(e){return this}step(e){return this}decimals(e){return this}listen(e=!0){return this._listening=e,this._listenCallbackID!==void 0&&(cancelAnimationFrame(this._listenCallbackID),this._listenCallbackID=void 0),this._listening&&this._listenCallback(),this}_listenCallback(){this._listenCallbackID=requestAnimationFrame(this._listenCallback);let e=this.save();e!==this._listenPrevValue&&this.updateDisplay(),this._listenPrevValue=e}getValue(){return this.object[this.property]}setValue(e){return this.getValue()!==e&&(this.object[this.property]=e,this._callOnChange(),this.updateDisplay()),this}updateDisplay(){return this}load(e){return this.setValue(e),this._callOnFinishChange(),this}save(){return this.getValue()}destroy(){this.listen(!1),this.parent.children.splice(this.parent.children.indexOf(this),1),this.parent.controllers.splice(this.parent.controllers.indexOf(this),1),this.parent.$children.removeChild(this.domElement)}},ad=class extends id{constructor(e,t,n){super(e,t,n,`lil-boolean`,`label`),this.$input=document.createElement(`input`),this.$input.setAttribute(`type`,`checkbox`),this.$input.setAttribute(`aria-labelledby`,this.$name.id),this.$widget.appendChild(this.$input),this.$input.addEventListener(`change`,()=>{this.setValue(this.$input.checked),this._callOnFinishChange()}),this.$disable=this.$input,this.updateDisplay()}updateDisplay(){return this.$input.checked=this.getValue(),this}};function od(e){let t,n;return(t=e.match(/(#|0x)?([a-f0-9]{6})/i))?n=t[2]:(t=e.match(/rgb\(\s*(\d*)\s*,\s*(\d*)\s*,\s*(\d*)\s*\)/))?n=parseInt(t[1]).toString(16).padStart(2,0)+parseInt(t[2]).toString(16).padStart(2,0)+parseInt(t[3]).toString(16).padStart(2,0):(t=e.match(/^#?([a-f0-9])([a-f0-9])([a-f0-9])$/i))&&(n=t[1]+t[1]+t[2]+t[2]+t[3]+t[3]),n?`#`+n:!1}var sd={isPrimitive:!0,match:e=>typeof e==`string`,fromHexString:od,toHexString:od},cd={isPrimitive:!0,match:e=>typeof e==`number`,fromHexString:e=>parseInt(e.substring(1),16),toHexString:e=>`#`+e.toString(16).padStart(6,0)},ld=[sd,cd,{isPrimitive:!1,match:e=>Array.isArray(e)||ArrayBuffer.isView(e),fromHexString(e,t,n=1){let r=cd.fromHexString(e);t[0]=(r>>16&255)/255*n,t[1]=(r>>8&255)/255*n,t[2]=(r&255)/255*n},toHexString([e,t,n],r=1){r=255/r;let i=e*r<<16^t*r<<8^n*r<<0;return cd.toHexString(i)}},{isPrimitive:!1,match:e=>Object(e)===e,fromHexString(e,t,n=1){let r=cd.fromHexString(e);t.r=(r>>16&255)/255*n,t.g=(r>>8&255)/255*n,t.b=(r&255)/255*n},toHexString({r:e,g:t,b:n},r=1){r=255/r;let i=e*r<<16^t*r<<8^n*r<<0;return cd.toHexString(i)}}];function ud(e){return ld.find(t=>t.match(e))}var dd=class extends id{constructor(e,t,n,r){super(e,t,n,`lil-color`),this.$input=document.createElement(`input`),this.$input.setAttribute(`type`,`color`),this.$input.setAttribute(`tabindex`,-1),this.$input.setAttribute(`aria-labelledby`,this.$name.id),this.$text=document.createElement(`input`),this.$text.setAttribute(`type`,`text`),this.$text.setAttribute(`spellcheck`,`false`),this.$text.setAttribute(`aria-labelledby`,this.$name.id),this.$display=document.createElement(`div`),this.$display.classList.add(`lil-display`),this.$display.appendChild(this.$input),this.$widget.appendChild(this.$display),this.$widget.appendChild(this.$text),this._format=ud(this.initialValue),this._rgbScale=r,this._initialValueHexString=this.save(),this._textFocused=!1,this.$input.addEventListener(`input`,()=>{this._setValueFromHexString(this.$input.value)}),this.$input.addEventListener(`blur`,()=>{this._callOnFinishChange()}),this.$text.addEventListener(`input`,()=>{let e=od(this.$text.value);e&&this._setValueFromHexString(e)}),this.$text.addEventListener(`focus`,()=>{this._textFocused=!0,this.$text.select()}),this.$text.addEventListener(`blur`,()=>{this._textFocused=!1,this.updateDisplay(),this._callOnFinishChange()}),this.$disable=this.$text,this.updateDisplay()}reset(){return this._setValueFromHexString(this._initialValueHexString),this}_setValueFromHexString(e){if(this._format.isPrimitive){let t=this._format.fromHexString(e);this.setValue(t)}else this._format.fromHexString(e,this.getValue(),this._rgbScale),this._callOnChange(),this.updateDisplay()}save(){return this._format.toHexString(this.getValue(),this._rgbScale)}load(e){return this._setValueFromHexString(e),this._callOnFinishChange(),this}updateDisplay(){return this.$input.value=this._format.toHexString(this.getValue(),this._rgbScale),this._textFocused||(this.$text.value=this.$input.value.substring(1)),this.$display.style.backgroundColor=this.$input.value,this}},fd=class extends id{constructor(e,t,n){super(e,t,n,`lil-function`),this.$button=document.createElement(`button`),this.$button.appendChild(this.$name),this.$widget.appendChild(this.$button),this.$button.addEventListener(`click`,e=>{e.preventDefault(),this.getValue().call(this.object),this._callOnChange()}),this.$button.addEventListener(`touchstart`,()=>{},{passive:!0}),this.$disable=this.$button}},pd=class extends id{constructor(e,t,n,r,i,a){super(e,t,n,`lil-number`),this._initInput(),this.min(r),this.max(i);let o=a!==void 0;this.step(o?a:this._getImplicitStep(),o),this.updateDisplay()}decimals(e){return this._decimals=e,this.updateDisplay(),this}min(e){return this._min=e,this._onUpdateMinMax(),this}max(e){return this._max=e,this._onUpdateMinMax(),this}step(e,t=!0){return this._step=e,this._stepExplicit=t,this}updateDisplay(){let e=this.getValue();if(this._hasSlider){let t=(e-this._min)/(this._max-this._min);t=Math.max(0,Math.min(t,1)),this.$fill.style.width=t*100+`%`}return this._inputFocused||(this.$input.value=this._decimals===void 0?e:e.toFixed(this._decimals)),this}_initInput(){this.$input=document.createElement(`input`),this.$input.setAttribute(`type`,`text`),this.$input.setAttribute(`aria-labelledby`,this.$name.id),window.matchMedia(`(pointer: coarse)`).matches&&(this.$input.setAttribute(`type`,`number`),this.$input.setAttribute(`step`,`any`)),this.$widget.appendChild(this.$input),this.$disable=this.$input;let e=()=>{let e=parseFloat(this.$input.value);isNaN(e)||(this._stepExplicit&&(e=this._snap(e)),this.setValue(this._clamp(e)))},t=e=>{let t=parseFloat(this.$input.value);isNaN(t)||(this._snapClampSetValue(t+e),this.$input.value=this.getValue())},n=e=>{e.key===`Enter`&&this.$input.blur(),e.code===`ArrowUp`&&(e.preventDefault(),t(this._step*this._arrowKeyMultiplier(e))),e.code===`ArrowDown`&&(e.preventDefault(),t(this._step*this._arrowKeyMultiplier(e)*-1))},r=e=>{this._inputFocused&&(e.preventDefault(),t(this._step*this._normalizeMouseWheel(e)))},i=!1,a,o,s,c,l,u=e=>{a=e.clientX,o=s=e.clientY,i=!0,c=this.getValue(),l=0,window.addEventListener(`mousemove`,d),window.addEventListener(`mouseup`,f)},d=e=>{if(i){let t=e.clientX-a,n=e.clientY-o;Math.abs(n)>5?(e.preventDefault(),this.$input.blur(),i=!1,this._setDraggingStyle(!0,`vertical`)):Math.abs(t)>5&&f()}if(!i){let t=e.clientY-s;l-=t*this._step*this._arrowKeyMultiplier(e),c+l>this._max?l=this._max-c:c+l<this._min&&(l=this._min-c),this._snapClampSetValue(c+l)}s=e.clientY},f=()=>{this._setDraggingStyle(!1,`vertical`),this._callOnFinishChange(),window.removeEventListener(`mousemove`,d),window.removeEventListener(`mouseup`,f)};this.$input.addEventListener(`input`,e),this.$input.addEventListener(`keydown`,n),this.$input.addEventListener(`wheel`,r,{passive:!1}),this.$input.addEventListener(`mousedown`,u),this.$input.addEventListener(`focus`,()=>{this._inputFocused=!0}),this.$input.addEventListener(`blur`,()=>{this._inputFocused=!1,this.updateDisplay(),this._callOnFinishChange()})}_initSlider(){this._hasSlider=!0,this.$slider=document.createElement(`div`),this.$slider.classList.add(`lil-slider`),this.$fill=document.createElement(`div`),this.$fill.classList.add(`lil-fill`),this.$slider.appendChild(this.$fill),this.$widget.insertBefore(this.$slider,this.$input),this.domElement.classList.add(`lil-has-slider`);let e=(e,t,n,r,i)=>(e-t)/(n-t)*(i-r)+r,t=t=>{let n=this.$slider.getBoundingClientRect(),r=e(t,n.left,n.right,this._min,this._max);this._snapClampSetValue(r)},n=e=>{this._setDraggingStyle(!0),t(e.clientX),window.addEventListener(`mousemove`,r),window.addEventListener(`mouseup`,i)},r=e=>{t(e.clientX)},i=()=>{this._callOnFinishChange(),this._setDraggingStyle(!1),window.removeEventListener(`mousemove`,r),window.removeEventListener(`mouseup`,i)},a=!1,o,s,c=e=>{e.preventDefault(),this._setDraggingStyle(!0),t(e.touches[0].clientX),a=!1},l=e=>{e.touches.length>1||(this._hasScrollBar?(o=e.touches[0].clientX,s=e.touches[0].clientY,a=!0):c(e),window.addEventListener(`touchmove`,u,{passive:!1}),window.addEventListener(`touchend`,d))},u=e=>{if(a){let t=e.touches[0].clientX-o,n=e.touches[0].clientY-s;Math.abs(t)>Math.abs(n)?c(e):(window.removeEventListener(`touchmove`,u),window.removeEventListener(`touchend`,d))}else e.preventDefault(),t(e.touches[0].clientX)},d=()=>{this._callOnFinishChange(),this._setDraggingStyle(!1),window.removeEventListener(`touchmove`,u),window.removeEventListener(`touchend`,d)},f=this._callOnFinishChange.bind(this),p;this.$slider.addEventListener(`mousedown`,n),this.$slider.addEventListener(`touchstart`,l,{passive:!1}),this.$slider.addEventListener(`wheel`,e=>{if(Math.abs(e.deltaX)<Math.abs(e.deltaY)&&this._hasScrollBar)return;e.preventDefault();let t=this._normalizeMouseWheel(e)*this._step;this._snapClampSetValue(this.getValue()+t),this.$input.value=this.getValue(),clearTimeout(p),p=setTimeout(f,400)},{passive:!1})}_setDraggingStyle(e,t=`horizontal`){this.$slider&&this.$slider.classList.toggle(`lil-active`,e),document.body.classList.toggle(`lil-dragging`,e),document.body.classList.toggle(`lil-${t}`,e)}_getImplicitStep(){return this._hasMin&&this._hasMax?(this._max-this._min)/1e3:.1}_onUpdateMinMax(){!this._hasSlider&&this._hasMin&&this._hasMax&&(this._stepExplicit||this.step(this._getImplicitStep(),!1),this._initSlider(),this.updateDisplay())}_normalizeMouseWheel(e){let{deltaX:t,deltaY:n}=e;return Math.floor(e.deltaY)!==e.deltaY&&e.wheelDelta&&(t=0,n=-e.wheelDelta/120,n*=this._stepExplicit?1:10),t+-n}_arrowKeyMultiplier(e){let t=this._stepExplicit?1:10;return e.shiftKey?t*=10:e.altKey&&(t/=10),t}_snap(e){let t=0;return this._hasMin?t=this._min:this._hasMax&&(t=this._max),e-=t,e=Math.round(e/this._step)*this._step,e+=t,e=parseFloat(e.toPrecision(15)),e}_clamp(e){return e<this._min&&(e=this._min),e>this._max&&(e=this._max),e}_snapClampSetValue(e){this.setValue(this._clamp(this._snap(e)))}get _hasScrollBar(){let e=this.parent.root.$children;return e.scrollHeight>e.clientHeight}get _hasMin(){return this._min!==void 0}get _hasMax(){return this._max!==void 0}},md=class extends id{constructor(e,t,n,r){super(e,t,n,`lil-option`),this.$select=document.createElement(`select`),this.$select.setAttribute(`aria-labelledby`,this.$name.id),this.$display=document.createElement(`div`),this.$display.classList.add(`lil-display`),this.$select.addEventListener(`change`,()=>{this.setValue(this._values[this.$select.selectedIndex]),this._callOnFinishChange()}),this.$select.addEventListener(`focus`,()=>{this.$display.classList.add(`lil-focus`)}),this.$select.addEventListener(`blur`,()=>{this.$display.classList.remove(`lil-focus`)}),this.$widget.appendChild(this.$select),this.$widget.appendChild(this.$display),this.$disable=this.$select,this.options(r)}options(e){return this._values=Array.isArray(e)?e:Object.values(e),this._names=Array.isArray(e)?e:Object.keys(e),this.$select.replaceChildren(),this._names.forEach(e=>{let t=document.createElement(`option`);t.textContent=e,this.$select.appendChild(t)}),this.updateDisplay(),this}updateDisplay(){let e=this.getValue(),t=this._values.indexOf(e);return this.$select.selectedIndex=t,this.$display.textContent=t===-1?e:this._names[t],this}},hd=class extends id{constructor(e,t,n){super(e,t,n,`lil-string`),this.$input=document.createElement(`input`),this.$input.setAttribute(`type`,`text`),this.$input.setAttribute(`spellcheck`,`false`),this.$input.setAttribute(`aria-labelledby`,this.$name.id),this.$input.addEventListener(`input`,()=>{this.setValue(this.$input.value)}),this.$input.addEventListener(`keydown`,e=>{e.code===`Enter`&&this.$input.blur()}),this.$input.addEventListener(`blur`,()=>{this._callOnFinishChange()}),this.$widget.appendChild(this.$input),this.$disable=this.$input,this.updateDisplay()}updateDisplay(){return this.$input.value=this.getValue(),this}},gd=`.lil-gui {
  font-family: var(--font-family);
  font-size: var(--font-size);
  line-height: 1;
  font-weight: normal;
  font-style: normal;
  text-align: left;
  color: var(--text-color);
  user-select: none;
  -webkit-user-select: none;
  touch-action: manipulation;
  --background-color: #1f1f1f;
  --text-color: #ebebeb;
  --title-background-color: #111111;
  --title-text-color: #ebebeb;
  --widget-color: #424242;
  --hover-color: #4f4f4f;
  --focus-color: #595959;
  --number-color: #2cc9ff;
  --string-color: #a2db3c;
  --font-size: 11px;
  --input-font-size: 11px;
  --font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Arial, sans-serif;
  --font-family-mono: Menlo, Monaco, Consolas, "Droid Sans Mono", monospace;
  --padding: 4px;
  --spacing: 4px;
  --widget-height: 20px;
  --title-height: calc(var(--widget-height) + var(--spacing) * 1.25);
  --name-width: 45%;
  --slider-knob-width: 2px;
  --slider-input-width: 27%;
  --color-input-width: 27%;
  --slider-input-min-width: 45px;
  --color-input-min-width: 45px;
  --folder-indent: 7px;
  --widget-padding: 0 0 0 3px;
  --widget-border-radius: 2px;
  --checkbox-size: calc(0.75 * var(--widget-height));
  --scrollbar-width: 5px;
}
.lil-gui, .lil-gui * {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}
.lil-gui.lil-root {
  width: var(--width, 245px);
  display: flex;
  flex-direction: column;
  background: var(--background-color);
}
.lil-gui.lil-root > .lil-title {
  background: var(--title-background-color);
  color: var(--title-text-color);
}
.lil-gui.lil-root > .lil-children {
  overflow-x: hidden;
  overflow-y: auto;
}
.lil-gui.lil-root > .lil-children::-webkit-scrollbar {
  width: var(--scrollbar-width);
  height: var(--scrollbar-width);
  background: var(--background-color);
}
.lil-gui.lil-root > .lil-children::-webkit-scrollbar-thumb {
  border-radius: var(--scrollbar-width);
  background: var(--focus-color);
}
@media (pointer: coarse) {
  .lil-gui.lil-allow-touch-styles, .lil-gui.lil-allow-touch-styles .lil-gui {
    --widget-height: 28px;
    --padding: 6px;
    --spacing: 6px;
    --font-size: 13px;
    --input-font-size: 16px;
    --folder-indent: 10px;
    --scrollbar-width: 7px;
    --slider-input-min-width: 50px;
    --color-input-min-width: 65px;
  }
}
.lil-gui.lil-force-touch-styles, .lil-gui.lil-force-touch-styles .lil-gui {
  --widget-height: 28px;
  --padding: 6px;
  --spacing: 6px;
  --font-size: 13px;
  --input-font-size: 16px;
  --folder-indent: 10px;
  --scrollbar-width: 7px;
  --slider-input-min-width: 50px;
  --color-input-min-width: 65px;
}
.lil-gui.lil-auto-place, .lil-gui.autoPlace {
  max-height: 100%;
  position: fixed;
  top: 0;
  right: 15px;
  z-index: 1001;
}

.lil-controller {
  display: flex;
  align-items: center;
  padding: 0 var(--padding);
  margin: var(--spacing) 0;
}
.lil-controller.lil-disabled {
  opacity: 0.5;
}
.lil-controller.lil-disabled, .lil-controller.lil-disabled * {
  pointer-events: none !important;
}
.lil-controller > .lil-name {
  min-width: var(--name-width);
  flex-shrink: 0;
  white-space: pre;
  padding-right: var(--spacing);
  line-height: var(--widget-height);
}
.lil-controller .lil-widget {
  position: relative;
  display: flex;
  align-items: center;
  width: 100%;
  min-height: var(--widget-height);
}
.lil-controller.lil-string input {
  color: var(--string-color);
}
.lil-controller.lil-boolean {
  cursor: pointer;
}
.lil-controller.lil-color .lil-display {
  width: 100%;
  height: var(--widget-height);
  border-radius: var(--widget-border-radius);
  position: relative;
}
@media (hover: hover) {
  .lil-controller.lil-color .lil-display:hover:before {
    content: " ";
    display: block;
    position: absolute;
    border-radius: var(--widget-border-radius);
    border: 1px solid #fff9;
    top: 0;
    right: 0;
    bottom: 0;
    left: 0;
  }
}
.lil-controller.lil-color input[type=color] {
  opacity: 0;
  width: 100%;
  height: 100%;
  cursor: pointer;
}
.lil-controller.lil-color input[type=text] {
  margin-left: var(--spacing);
  font-family: var(--font-family-mono);
  min-width: var(--color-input-min-width);
  width: var(--color-input-width);
  flex-shrink: 0;
}
.lil-controller.lil-option select {
  opacity: 0;
  position: absolute;
  width: 100%;
  max-width: 100%;
}
.lil-controller.lil-option .lil-display {
  position: relative;
  pointer-events: none;
  border-radius: var(--widget-border-radius);
  height: var(--widget-height);
  line-height: var(--widget-height);
  max-width: 100%;
  overflow: hidden;
  word-break: break-all;
  padding-left: 0.55em;
  padding-right: 1.75em;
  background: var(--widget-color);
}
@media (hover: hover) {
  .lil-controller.lil-option .lil-display.lil-focus {
    background: var(--focus-color);
  }
}
.lil-controller.lil-option .lil-display.lil-active {
  background: var(--focus-color);
}
.lil-controller.lil-option .lil-display:after {
  font-family: "lil-gui";
  content: "↕";
  position: absolute;
  top: 0;
  right: 0;
  bottom: 0;
  padding-right: 0.375em;
}
.lil-controller.lil-option .lil-widget,
.lil-controller.lil-option select {
  cursor: pointer;
}
@media (hover: hover) {
  .lil-controller.lil-option .lil-widget:hover .lil-display {
    background: var(--hover-color);
  }
}
.lil-controller.lil-number input {
  color: var(--number-color);
}
.lil-controller.lil-number.lil-has-slider input {
  margin-left: var(--spacing);
  width: var(--slider-input-width);
  min-width: var(--slider-input-min-width);
  flex-shrink: 0;
}
.lil-controller.lil-number .lil-slider {
  width: 100%;
  height: var(--widget-height);
  background: var(--widget-color);
  border-radius: var(--widget-border-radius);
  padding-right: var(--slider-knob-width);
  overflow: hidden;
  cursor: ew-resize;
  touch-action: pan-y;
}
@media (hover: hover) {
  .lil-controller.lil-number .lil-slider:hover {
    background: var(--hover-color);
  }
}
.lil-controller.lil-number .lil-slider.lil-active {
  background: var(--focus-color);
}
.lil-controller.lil-number .lil-slider.lil-active .lil-fill {
  opacity: 0.95;
}
.lil-controller.lil-number .lil-fill {
  height: 100%;
  border-right: var(--slider-knob-width) solid var(--number-color);
  box-sizing: content-box;
}

.lil-dragging .lil-gui {
  --hover-color: var(--widget-color);
}
.lil-dragging * {
  cursor: ew-resize !important;
}
.lil-dragging.lil-vertical * {
  cursor: ns-resize !important;
}

.lil-gui .lil-title {
  height: var(--title-height);
  font-weight: 600;
  padding: 0 var(--padding);
  width: 100%;
  text-align: left;
  background: none;
  text-decoration-skip: objects;
}
.lil-gui .lil-title:before {
  font-family: "lil-gui";
  content: "▾";
  padding-right: 2px;
  display: inline-block;
}
.lil-gui .lil-title:active {
  background: var(--title-background-color);
  opacity: 0.75;
}
@media (hover: hover) {
  body:not(.lil-dragging) .lil-gui .lil-title:hover {
    background: var(--title-background-color);
    opacity: 0.85;
  }
  .lil-gui .lil-title:focus {
    text-decoration: underline var(--focus-color);
  }
}
.lil-gui.lil-root > .lil-title:focus {
  text-decoration: none !important;
}
.lil-gui.lil-closed > .lil-title:before {
  content: "▸";
}
.lil-gui.lil-closed > .lil-children {
  transform: translateY(-7px);
  opacity: 0;
}
.lil-gui.lil-closed:not(.lil-transition) > .lil-children {
  display: none;
}
.lil-gui.lil-transition > .lil-children {
  transition-duration: 300ms;
  transition-property: height, opacity, transform;
  transition-timing-function: cubic-bezier(0.2, 0.6, 0.35, 1);
  overflow: hidden;
  pointer-events: none;
}
.lil-gui .lil-children:empty:before {
  content: "Empty";
  padding: 0 var(--padding);
  margin: var(--spacing) 0;
  display: block;
  height: var(--widget-height);
  font-style: italic;
  line-height: var(--widget-height);
  opacity: 0.5;
}
.lil-gui.lil-root > .lil-children > .lil-gui > .lil-title {
  border: 0 solid var(--widget-color);
  border-width: 1px 0;
  transition: border-color 300ms;
}
.lil-gui.lil-root > .lil-children > .lil-gui.lil-closed > .lil-title {
  border-bottom-color: transparent;
}
.lil-gui + .lil-controller {
  border-top: 1px solid var(--widget-color);
  margin-top: 0;
  padding-top: var(--spacing);
}
.lil-gui .lil-gui .lil-gui > .lil-title {
  border: none;
}
.lil-gui .lil-gui .lil-gui > .lil-children {
  border: none;
  margin-left: var(--folder-indent);
  border-left: 2px solid var(--widget-color);
}
.lil-gui .lil-gui .lil-controller {
  border: none;
}

.lil-gui label, .lil-gui input, .lil-gui button {
  -webkit-tap-highlight-color: transparent;
}
.lil-gui input {
  border: 0;
  outline: none;
  font-family: var(--font-family);
  font-size: var(--input-font-size);
  border-radius: var(--widget-border-radius);
  height: var(--widget-height);
  background: var(--widget-color);
  color: var(--text-color);
  width: 100%;
}
@media (hover: hover) {
  .lil-gui input:hover {
    background: var(--hover-color);
  }
  .lil-gui input:active {
    background: var(--focus-color);
  }
}
.lil-gui input:disabled {
  opacity: 1;
}
.lil-gui input[type=text],
.lil-gui input[type=number] {
  padding: var(--widget-padding);
  -moz-appearance: textfield;
}
.lil-gui input[type=text]:focus,
.lil-gui input[type=number]:focus {
  background: var(--focus-color);
}
.lil-gui input[type=checkbox] {
  appearance: none;
  width: var(--checkbox-size);
  height: var(--checkbox-size);
  border-radius: var(--widget-border-radius);
  text-align: center;
  cursor: pointer;
}
.lil-gui input[type=checkbox]:checked:before {
  font-family: "lil-gui";
  content: "✓";
  font-size: var(--checkbox-size);
  line-height: var(--checkbox-size);
}
@media (hover: hover) {
  .lil-gui input[type=checkbox]:focus {
    box-shadow: inset 0 0 0 1px var(--focus-color);
  }
}
.lil-gui button {
  outline: none;
  cursor: pointer;
  font-family: var(--font-family);
  font-size: var(--font-size);
  color: var(--text-color);
  width: 100%;
  border: none;
}
.lil-gui .lil-controller button {
  height: var(--widget-height);
  text-transform: none;
  background: var(--widget-color);
  border-radius: var(--widget-border-radius);
}
@media (hover: hover) {
  .lil-gui .lil-controller button:hover {
    background: var(--hover-color);
  }
  .lil-gui .lil-controller button:focus {
    box-shadow: inset 0 0 0 1px var(--focus-color);
  }
}
.lil-gui .lil-controller button:active {
  background: var(--focus-color);
}

@font-face {
  font-family: "lil-gui";
  src: url("data:application/font-woff2;charset=utf-8;base64,d09GMgABAAAAAALkAAsAAAAABtQAAAKVAAEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAHFQGYACDMgqBBIEbATYCJAMUCwwABCAFhAoHgQQbHAbIDiUFEYVARAAAYQTVWNmz9MxhEgodq49wYRUFKE8GWNiUBxI2LBRaVnc51U83Gmhs0Q7JXWMiz5eteLwrKwuxHO8VFxUX9UpZBs6pa5ABRwHA+t3UxUnH20EvVknRerzQgX6xC/GH6ZUvTcAjAv122dF28OTqCXrPuyaDER30YBA1xnkVutDDo4oCi71Ca7rrV9xS8dZHbPHefsuwIyCpmT7j+MnjAH5X3984UZoFFuJ0yiZ4XEJFxjagEBeqs+e1iyK8Xf/nOuwF+vVK0ur765+vf7txotUi0m3N0m/84RGSrBCNrh8Ee5GjODjF4gnWP+dJrH/Lk9k4oT6d+gr6g/wssA2j64JJGP6cmx554vUZnpZfn6ZfX2bMwPPrlANsB86/DiHjhl0OP+c87+gaJo/gY084s3HoYL/ZkWHTRfBXvvoHnnkHvngKun4KBE/ede7tvq3/vQOxDXB1/fdNz6XbPdcr0Vhpojj9dG+owuSKFsslCi1tgEjirjXdwMiov2EioadxmqTHUCIwo8NgQaeIasAi0fTYSPTbSmwbMOFduyh9wvBrESGY0MtgRjtgQR8Q1bRPohn2UoCRZf9wyYANMXFeJTysqAe0I4mrherOekFdKMrYvJjLvOIUM9SuwYB5DVZUwwVjJJOaUnZCmcEkIZZrKqNvRGRMvmFZsmhP4VMKCSXBhSqUBxgMS7h0cZvEd71AWkEhGWaeMFcNnpqyJkyXgYL7PQ1MoSq0wDAkRtJIijkZSmqYTiSImfLiSWXIZwhRh3Rug2X0kk1Dgj+Iu43u5p98ghopcpSo0Uyc8SnjlYX59WUeaMoDqmVD2TOWD9a4pCRAzf2ECgwGcrHjPOWY9bNxq/OL3I/QjwEAAAA=") format("woff2");
}`;function _d(e){let t=document.createElement(`style`);t.innerHTML=e;let n=document.querySelector(`head link[rel=stylesheet], head style`);n?document.head.insertBefore(t,n):document.head.appendChild(t)}var vd=!1,yd=class e{constructor({parent:e,autoPlace:t=e===void 0,container:n,width:r,title:i=`Controls`,closeFolders:a=!1,injectStyles:o=!0,touchStyles:s=!0}={}){if(this.parent=e,this.root=e?e.root:this,this.children=[],this.controllers=[],this.folders=[],this._closed=!1,this._hidden=!1,this.domElement=document.createElement(`div`),this.domElement.classList.add(`lil-gui`),this.$title=document.createElement(`button`),this.$title.classList.add(`lil-title`),this.$title.setAttribute(`aria-expanded`,!0),this.$title.addEventListener(`click`,()=>this.openAnimated(this._closed)),this.$title.addEventListener(`touchstart`,()=>{},{passive:!0}),this.$children=document.createElement(`div`),this.$children.classList.add(`lil-children`),this.domElement.appendChild(this.$title),this.domElement.appendChild(this.$children),this.title(i),this.parent){this.parent.children.push(this),this.parent.folders.push(this),this.parent.$children.appendChild(this.domElement);return}this.domElement.classList.add(`lil-root`),s&&this.domElement.classList.add(`lil-allow-touch-styles`),!vd&&o&&(_d(gd),vd=!0),n?n.appendChild(this.domElement):t&&(this.domElement.classList.add(`lil-auto-place`,`autoPlace`),document.body.appendChild(this.domElement)),r&&this.domElement.style.setProperty(`--width`,r+`px`),this._closeFolders=a}add(e,t,n,r,i){if(Object(n)===n)return new md(this,e,t,n);let a=e[t];switch(typeof a){case`number`:return new pd(this,e,t,n,r,i);case`boolean`:return new ad(this,e,t);case`string`:return new hd(this,e,t);case`function`:return new fd(this,e,t)}console.error(`gui.add failed
	property:`,t,`
	object:`,e,`
	value:`,a)}addColor(e,t,n=1){return new dd(this,e,t,n)}addFolder(t){let n=new e({parent:this,title:t});return this.root._closeFolders&&n.close(),n}load(e,t=!0){return e.controllers&&this.controllers.forEach(t=>{t instanceof fd||t._name in e.controllers&&t.load(e.controllers[t._name])}),t&&e.folders&&this.folders.forEach(t=>{t._title in e.folders&&t.load(e.folders[t._title])}),this}save(e=!0){let t={controllers:{},folders:{}};return this.controllers.forEach(e=>{if(!(e instanceof fd)){if(e._name in t.controllers)throw Error(`Cannot save GUI with duplicate property "${e._name}"`);t.controllers[e._name]=e.save()}}),e&&this.folders.forEach(e=>{if(e._title in t.folders)throw Error(`Cannot save GUI with duplicate folder "${e._title}"`);t.folders[e._title]=e.save()}),t}open(e=!0){return this._setClosed(!e),this.$title.setAttribute(`aria-expanded`,!this._closed),this.domElement.classList.toggle(`lil-closed`,this._closed),this}close(){return this.open(!1)}_setClosed(e){this._closed!==e&&(this._closed=e,this._callOnOpenClose(this))}show(e=!0){return this._hidden=!e,this.domElement.style.display=this._hidden?`none`:``,this}hide(){return this.show(!1)}openAnimated(e=!0){return this._setClosed(!e),this.$title.setAttribute(`aria-expanded`,!this._closed),requestAnimationFrame(()=>{let t=this.$children.clientHeight;this.$children.style.height=t+`px`,this.domElement.classList.add(`lil-transition`);let n=e=>{e.target===this.$children&&(this.$children.style.height=``,this.domElement.classList.remove(`lil-transition`),this.$children.removeEventListener(`transitionend`,n))};this.$children.addEventListener(`transitionend`,n);let r=e?this.$children.scrollHeight:0;this.domElement.classList.toggle(`lil-closed`,!e),requestAnimationFrame(()=>{this.$children.style.height=r+`px`})}),this}title(e){return this._title=e,this.$title.textContent=e,this}reset(e=!0){return(e?this.controllersRecursive():this.controllers).forEach(e=>e.reset()),this}onChange(e){return this._onChange=e,this}_callOnChange(e){this.parent&&this.parent._callOnChange(e),this._onChange!==void 0&&this._onChange.call(this,{object:e.object,property:e.property,value:e.getValue(),controller:e})}onFinishChange(e){return this._onFinishChange=e,this}_callOnFinishChange(e){this.parent&&this.parent._callOnFinishChange(e),this._onFinishChange!==void 0&&this._onFinishChange.call(this,{object:e.object,property:e.property,value:e.getValue(),controller:e})}onOpenClose(e){return this._onOpenClose=e,this}_callOnOpenClose(e){this.parent&&this.parent._callOnOpenClose(e),this._onOpenClose!==void 0&&this._onOpenClose.call(this,e)}destroy(){this.parent&&(this.parent.children.splice(this.parent.children.indexOf(this),1),this.parent.folders.splice(this.parent.folders.indexOf(this),1)),this.domElement.parentElement&&this.domElement.parentElement.removeChild(this.domElement),Array.from(this.children).forEach(e=>e.destroy())}controllersRecursive(){let e=Array.from(this.controllers);return this.folders.forEach(t=>{e=e.concat(t.controllersRecursive())}),e}foldersRecursive(){let e=Array.from(this.folders);return this.folders.forEach(t=>{e=e.concat(t.foldersRecursive())}),e}},bd={mass:1200,inertiaScale:1,cgToFront:1.25,cgToRear:1.35,cgHeight:.55,halfWidth:.85,halfLength:2.1,engineForce:8200,enginePower:165e3,reverseScale:.7,drag:1.3,rollingResistance:14,brakeForce:13e3,brakeBiasFront:.62,handbrakeForce:1800,handbrakeGrip:.22,handbrakeYaw:10,handbrakeYawRate:3.2,handbrakeEngage:14,handbrakeRelease:6,driftSustain:.6,cornerSustain:.85,gripFront:1.7,gripRear:1.8,peakSlipFront:.22,peakSlipRear:.16,slideFront:.88,slideRear:.83,slideFalloff:2.2,tractionFloor:.55,driveGrip:1.2,maxSteer:.75,maxSteerTotal:.85,steerSpeed:10,highSpeedSteer:.95,caster:.5,steerAssist:10,maxYawRate:2.8,assistLatG:5.5,arcadeGrip:14,driftGrip:.07,yawDamping:.18,spinLimit:1.35,spinResist:4},xd=9.81;function Sd(e,t,n){return e<t?t:e>n?n:e}function Cd(e,t,n){return Math.abs(t-e)<=n?t:e+Math.sign(t-e)*n}function wd(e,t,n,r){let i=Math.abs(e)/t;return i<1?i*(2-i):1-(1-n)*(1-Math.exp(-(i-1)*r))}var Td=class{constructor(e={}){this.t={...bd,...e},this.reset(0,0,0)}reset(e,t,n){this.elevation=0,this.roadPitch=0,this.x=e,this.y=t,this.heading=n,this.vx=0,this.vy=0,this.omega=0,this.steer=0,this.accelLong=0,this.hb=0,this.localVx=0,this.localVy=0,this.speed=0,this.slipAngle=0,this.frontSlip=0,this.rearSlip=0,this.rearSlideSpeed=0,this.frontSlideSpeed=0,this.wheelspin=0,this.loadFront=0,this.loadRear=0}get inertia(){let e=this.t,t=e.halfLength*2,n=e.halfWidth*2;return e.mass*(t*t+n*n)/12*e.inertiaScale}step(e,t){let n=this.t,r=n.mass,i=n.cgToFront,a=n.cgToRear,o=i+a,s=Math.cos(this.heading),c=Math.sin(this.heading),l=this.vx*s+this.vy*c,u=-this.vx*c+this.vy*s,d=Math.hypot(l,u),f=Sd(d/40,0,1),p=n.maxSteer*(1+(n.highSpeedSteer-1)*f),m=0;d>1.5&&l>0&&(m=Math.atan2(u,l));let h=Sd(t.handbrake,0,1),g=h>this.hb?n.handbrakeEngage:n.handbrakeRelease;this.hb=Cd(this.hb,h,g*e);let _=this.hb,v=n.caster*Sd((d-1.5)/4,0,1)*(1-.8*_),y=Sd(t.steer*p+m*v,-n.maxSteerTotal,n.maxSteerTotal);this.steer=Cd(this.steer,y,n.steerSpeed*e);let b=this.steer,x=Math.cos(b),S=Math.sin(b),C=r*this.accelLong*n.cgHeight/o,w=Math.max(r*xd*a/o-C,r*xd*.12),T=Math.max(r*xd*i/o+C,r*xd*.12);this.loadFront=w,this.loadRear=T;let E=0,D=t.brake;if(t.throttle>0){if(l>-.5){let e=n.enginePower/Math.max(Math.abs(l),1);E=t.throttle*Math.min(n.engineForce,e)}else D=Math.max(D,t.throttle)}let O=!1;if(t.brake>0&&l<1&&t.throttle===0){O=!0;let e=n.enginePower/Math.max(Math.abs(l),1);E=-t.brake*n.reverseScale*Math.min(n.engineForce,e)}let k=r*Math.abs(l)/e,A=O?0:D*n.brakeForce;A=Math.min(A,k);let j=Math.sign(l),M=-j*A*n.brakeBiasFront,ee=-j*A*(1-n.brakeBiasFront);_>0&&(ee+=-j*Math.min(_*n.handbrakeForce,k*.5));let N=n.gripRear*T,P=E+ee,F=Math.abs(P)/N,te=Sd(P,-N*n.driveGrip,N*n.driveGrip);this.wheelspin=E>0?Sd(F-.85,0,1)/.15:0,this.wheelspin=Sd(this.wheelspin,0,1);let ne=Math.max(n.tractionFloor,Math.sqrt(Math.max(0,1-F*F))),re=u-this.omega*a,ie=Math.atan2(re,Math.max(Math.abs(l),.6)),ae=1+(n.handbrakeGrip-1)*_,oe=-Math.sign(ie)*wd(ie,n.peakSlipRear,n.slideRear,n.slideFalloff)*N*ne*ae,se=u+this.omega*i,ce=l*x+se*S,le=-l*S+se*x,ue=Math.atan2(le,Math.max(Math.abs(ce),.6)),de=n.gripFront*w,fe=Math.min(Math.abs(M)/de,1),pe=Math.sqrt(1-fe*fe*.9),me=-Math.sign(ue)*wd(ue,n.peakSlipFront,n.slideFront,n.slideFalloff)*de*pe,he=Sd(M,-de,de),ge=he*x-me*S,_e=he*S+me*x,ve=Sd(d/.8,0,1),ye=te+ge*ve,be=(oe+_e)*ve;ye-=n.drag*l*d+n.rollingResistance*l,be-=n.drag*u*d*.5;let xe=(i*_e-a*oe)*ve,Se=this.inertia;if(n.steerAssist>0&&l>1&&t.steer!==0){let e=t.steer*p,r=Math.min(n.maxYawRate,n.assistLatG*xd/Math.max(d,1)),i=Sd(l*Math.tan(e)/o,-r,r),a=Sd(1-Math.abs(m)/.5,0,1);xe+=n.steerAssist*(i-this.omega)*Math.abs(t.steer)*a*Se}if(_>0&&l>2){let e=Sd(1-Math.abs(m)/1.5,0,1),r=t.steer*n.handbrakeYawRate*e-this.omega;xe+=n.handbrakeYaw*_*r*Se*Sd(d/12,0,1)}if(d>3){let e=l/d,r=u/d,i=(-me*S*e+(me*x+oe)*r)*ve;if(i<0){let a=Sd((Math.abs(m)-.12)/.25,0,1),o=n.cornerSustain*(.4+.6*t.throttle),s=n.driftSustain*a*t.throttle,c=-i*Math.min(.95,Math.max(o,s));ye+=c*e,be+=c*r}}if(d>3&&l>0){let e=m-Sd(m,-n.spinLimit,n.spinLimit);xe+=n.spinResist*e*Se}let Ce=ye/r,we=be/r;if(this.accelLong+=(Ce-this.accelLong)*Math.min(1,e*12),this.vx+=(Ce*s-we*c)*e,this.vy+=(Ce*c+we*s)*e,this.omega+=xe/Se*e,d<.15&&t.throttle===0&&t.brake===0&&(this.vx*=.9,this.vy*=.9,this.omega*=.9),this.heading+=this.omega*e,n.arcadeGrip>0){let t=Math.cos(this.heading),r=Math.sin(this.heading),i=this.vx*t+this.vy*r,a=Math.hypot(this.vx,this.vy);if(i>0&&a>2){let a=-this.vx*r+this.vy*t,o=Math.atan2(a,i),s=Sd(1-(Math.abs(o)-.12)/.3,0,1),c=Math.max(s,n.driftGrip)*(1-_),l=-o*(1-Math.exp(-n.arcadeGrip*c*e)),u=Math.cos(l),d=Math.sin(l),f=this.vx*u-this.vy*d;this.vy=this.vx*d+this.vy*u,this.vx=f}}this.x+=this.vx*e,this.y+=this.vy*e,l=this.vx*Math.cos(this.heading)+this.vy*Math.sin(this.heading),u=-this.vx*Math.sin(this.heading)+this.vy*Math.cos(this.heading),this.localVx=l,this.localVy=u,this.speed=Math.hypot(l,u),this.slipAngle=this.speed>1?Math.atan2(u,Math.abs(l)):0,this.frontSlip=ue,this.rearSlip=ie,this.rearSlideSpeed=Math.abs(re)*(Math.abs(ie)>n.peakSlipRear*.8?1:.3),this.frontSlideSpeed=Math.abs(le)*(Math.abs(ue)>n.peakSlipFront?1:.2)}corners(){let e=this.t,t=Math.cos(this.heading),n=Math.sin(this.heading),r=e.halfLength,i=e.halfWidth;return[[r,-i],[r,i],[-r,i],[-r,-i]].map(([e,r])=>({x:this.x+e*t-r*n,y:this.y+e*n+r*t}))}applyContact(e,t,n,r,i,a=.25,o=.35){let s=e-this.x,c=t-this.y,l=this.vx-this.omega*c,u=this.vy+this.omega*s,d=l*n+u*r;if(this.x+=n*i,this.y+=r*i,d>=0)return 0;let f=this.t.mass,p=this.inertia,m=s*r-c*n,h=-(1+a)*d/(1/f+m*m/p);this.vx+=h*n/f,this.vy+=h*r/f,this.omega+=m*h/p;let g=-r,_=n,v=l*g+u*_,y=s*_-c*g,b=-v/(1/f+y*y/p);return b=Sd(b,-o*h,o*h),this.vx+=b*g/f,this.vy+=b*_/f,this.omega+=y*b/p,-d}};function Ed(e,t=!1){let n=e[0].index!==null,r=new Set(Object.keys(e[0].attributes)),i=new Set(Object.keys(e[0].morphAttributes)),a={},o={},s=e[0].morphTargetsRelative,c=new Ar,l=0;for(let u=0;u<e.length;++u){let d=e[u],f=0;if(n!==(d.index!==null))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them.`),null;for(let e in d.attributes){if(!r.has(e))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure "`+e+`" attribute exists among all geometries, or in none of them.`),null;a[e]===void 0&&(a[e]=[]),a[e].push(d.attributes[e]),f++}if(f!==r.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of attributes.`),null;if(s!==d.morphTargetsRelative)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. .morphTargetsRelative must be consistent throughout all geometries.`),null;for(let e in d.morphAttributes){if(!i.has(e))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`.  .morphAttributes must be consistent throughout all geometries.`),null;o[e]===void 0&&(o[e]=[]),o[e].push(d.morphAttributes[e])}if(t){let e;if(n)e=d.index.count;else if(d.attributes.position!==void 0)e=d.attributes.position.count;else return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. The geometry must have either an index or a position attribute`),null;c.addGroup(l,e,u),l+=e}}if(n){let t=0,n=[];for(let r=0;r<e.length;++r){let i=e[r].index;for(let e=0;e<i.count;++e)n.push(i.getX(e)+t);t+=e[r].attributes.position.count}c.setIndex(n)}for(let e in a){let t=Dd(a[e]);if(!t)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` attribute.`),null;c.setAttribute(e,t)}for(let e in o){let t=o[e][0].length;if(t!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[e]=[];for(let n=0;n<t;++n){let t=[];for(let r=0;r<o[e].length;++r)t.push(o[e][r][n]);let r=Dd(t);if(!r)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` morphAttribute.`),null;c.morphAttributes[e].push(r)}}}return c}function Dd(e){let t,n,r,i=-1,a=0;for(let o=0;o<e.length;++o){let s=e[o];if(t===void 0&&(t=s.array.constructor),t!==s.array.constructor)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes.`),null;if(n===void 0&&(n=s.itemSize),n!==s.itemSize)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes.`),null;if(r===void 0&&(r=s.normalized),r!==s.normalized)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes.`),null;if(i===-1&&(i=s.gpuType),i!==s.gpuType)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes.`),null;a+=s.count*n}let o=new t(a),s=new gr(o,n,r),c=0;for(let t=0;t<e.length;++t){let r=e[t];if(r.isInterleavedBufferAttribute){let e=c/n;for(let t=0,i=r.count;t<i;t++)for(let i=0;i<n;i++){let n=r.getComponent(t,i);s.setComponent(t+e,i,n)}}else o.set(r.array,c);c+=r.count*n}return i!==void 0&&(s.gpuType=i),s}var Od=[{id:`hatch`,name:`Hatchback`,desc:`The boxy little original. Short, upright, impossible to dislike.`,paint:16052714,iconColor:`#5d6a72`,body:`M3 19V9.5Q3 5.2 7.5 4.6L33 3.4Q36.5 3.3 38.5 5.3L45 10.4L57 11.6Q61 12.2 61 16V19Z`,window:`M9.5 6.6L32.6 5.6L37.5 9.6L9.5 9.8Z`},{id:`coupe`,name:`Coupe`,desc:`Low, long and wedge-shaped, with a rear wing. Looks fast standing still.`,paint:15741485,iconColor:`#f0322d`,body:`M2 19V13.6Q2 11.8 5 11.4L14 10.8Q20 5 26 4.6L35.5 4.6Q40.5 5 46 10.2L58 11.6Q62 12.4 62 16V19ZM2.5 8.6H11V10.2H2.5Z`,window:`M17.5 10.6Q21.5 6.8 26.2 6.4L35 6.4Q38.8 6.8 42.6 10.3Z`},{id:`pickup`,name:`Pickup`,desc:`Tall cab, open bed, big presence. Clears a path through traffic in style.`,paint:4157400,iconColor:`#2f6bff`,body:`M3 19V9.4H21.5V4.2Q21.5 2.8 23 2.8H36Q38 2.8 39.4 4.6L44 9.8L57 10.8Q61 11.4 61 15V19Z`,window:`M24.5 4.8H35.4L39.6 9.4H24.5Z`},{id:`racer`,name:`Racer 95`,desc:`Cherry-red stock car with a lightning bolt down each side, number 95, red rims and big eyes on the windshield.`,paint:14884891,iconColor:`#e3201b`,traffic:!1,body:`M2 19V13.4Q2 11.4 5 11L15 10.4Q20 5.6 26 5.2L33.5 5.2Q38.5 5.6 43.5 10.2L57.5 11.4Q62 12.2 62 15.6V19ZM1.5 7.4H10.5V9.2H1.5ZM4 9.2H6V11H4Z`,window:`M18.5 10.4Q22 7.2 26.2 6.9L33 6.9Q36.6 7.2 40.4 10.3Z`}],kd=`hatch`,Ad=e=>Od.find(t=>t.id===e)||Od[0];function jd(e,t=`car-icon`){let n=Ad(e);return`<svg class="${t}" viewBox="0 0 64 26" aria-label="${n.name}" role="img" style="color:${n.iconColor}">
    <path d="${n.body}" fill="currentColor"/>
    <path d="${n.window}" fill="var(--icon-bg, #f0f8f6)" opacity="0.75"/>
    <circle cx="15.5" cy="19.5" r="5.2" fill="currentColor" stroke="var(--icon-bg, #f0f8f6)" stroke-width="1.8"/>
    <circle cx="49" cy="19.5" r="5.2" fill="currentColor" stroke="var(--icon-bg, #f0f8f6)" stroke-width="1.8"/>
    <circle cx="15.5" cy="19.5" r="1.8" fill="var(--icon-bg, #f0f8f6)"/>
    <circle cx="49" cy="19.5" r="1.8" fill="var(--icon-bg, #f0f8f6)"/>
  </svg>`}function Md(e,t,n,r,i,a=0){let o=new qi(e,t,n),s=o.attributes.position;for(let e=0;e<s.count;e++)s.getY(e)>0&&(s.setX(e,s.getX(e)*r+a),s.setZ(e,s.getZ(e)*i));return o.computeVertexNormals(),o}var Nd=3.5;function Pd(e,t=24,n=36){let r=t=>{let n=0;for(;n<e.length-2&&t>e[n+1][0];)n++;let[r,...i]=e[n],[a,...o]=e[n+1],s=Math.min(1,Math.max(0,(t-r)/(a-r)));return s=s*s*(3-2*s),i.map((e,t)=>e+(o[t]-e)*s)},i=(e,t)=>Math.sign(e)*Math.abs(e)**t,a=[],o=[],s=e[0][0],c=e.at(-1)[0];for(let e=0;e<n;e++){let o=s+(c-s)*e/(n-1),[l,u,d]=r(o),f=(l+u)/2,p=(u-l)/2;for(let e=0;e<t;e++){let n=e/t*Math.PI*2;a.push(o,f+p*i(Math.sin(n),2/Nd),d*i(Math.cos(n),2/Nd))}}for(let e=0;e<n-1;e++)for(let n=0;n<t;n++){let r=e*t+n,i=e*t+(n+1)%t,a=i+t,s=r+t;o.push(r,s,i,i,s,a)}for(let[e,i]of[[0,-1],[n-1,1]]){let[n,l]=r(e?c:s),u=a.length/3;a.push(e?c:s,(n+l)/2,0);for(let n=0;n<t;n++){let r=e*t+n,a=e*t+(n+1)%t;i<0?o.push(u,r,a):o.push(u,a,r)}}let l=new Ar;l.setAttribute(`position`,new W(a,3)),l.setAttribute(`uv`,new W(Array(a.length/3*2).fill(0),2)),l.setIndex(o),l.computeVertexNormals();let u=e=>(1-Math.min(1,Math.abs(e))**Nd)**(1/Nd);return{geometry:l,wrapSide(e,t,n){e=Fd(e);let i=e.attributes.position;for(let e=0;e<i.count;e++){let[a,o,s]=r(i.getX(e)),c=(i.getY(e)-(a+o)/2)/((o-a)/2);i.setZ(e,t*(s*u(c)+n))}return Id(e,[0,0,t])},wrapTop(e,t){e=Fd(e);let n=e.attributes.position;for(let e=0;e<n.count;e++){let i=n.getX(e),a=n.getY(e),[o,s,c]=r(i);n.setXYZ(e,i,(o+s)/2+(s-o)/2*u(a/c)+t,a)}return Id(e,[0,1,0])}}}function Fd(e,t=.08){let n=e.attributes.position,r=e.index,i=[],a=(e,n,r,o)=>{let s=[e.distanceTo(n),n.distanceTo(r),r.distanceTo(e)],c=Math.max(...s);if(c<=t||o>12)return i.push(e,n,r);if(c===s[0]){let t=e.clone().lerp(n,.5);a(e,t,r,o+1),a(t,n,r,o+1)}else if(c===s[1]){let t=n.clone().lerp(r,.5);a(e,n,t,o+1),a(e,t,r,o+1)}else{let t=r.clone().lerp(e,.5);a(e,n,t,o+1),a(t,n,r,o+1)}};for(let e=0;e<r.count;e+=3){let t=t=>new H().fromBufferAttribute(n,r.getX(e+t));a(t(0),t(1),t(2),0)}e.dispose();let o=new Ar;return o.setAttribute(`position`,new W(i.flatMap(e=>[e.x,e.y,e.z]),3)),o.setAttribute(`uv`,new W(Array(i.length*2).fill(0),2)),o.setIndex(i.map((e,t)=>t)),o}function Id(e,t){let n=e.attributes.position,r=e.index,i=new H,a=new H,o=new H,s=new H;for(let e=0;e<r.count;e+=3)a.fromBufferAttribute(n,r.getX(e)),o.fromBufferAttribute(n,r.getX(e+1)).sub(a),s.fromBufferAttribute(n,r.getX(e+2)).sub(a),i.add(o.cross(s));if(i.dot(new H(...t))<0)for(let e=0;e<r.count;e+=3){let t=r.getX(e+1);r.setX(e+1,r.getX(e+2)),r.setX(e+2,t)}return e.computeVertexNormals(),e}function Ld({type:e=`hatch`,bodyColor:t,rimColor:n,accentColor:r=1776415}={}){let i=new On,a=new On;i.add(a);let o=new Mo({color:t??Ad(e).paint,roughness:.55,metalness:.05,flatShading:!0}),s=new Mo({color:r,roughness:.4,flatShading:!0}),c=new Mo({color:1382172,roughness:.15,metalness:.3,flatShading:!0}),l=new Mo({color:16722474,emissive:5570560,flatShading:!0}),u=new Mo({color:16774872,emissive:3353104,flatShading:!0}),d=new Mo({color:1118481,roughness:.9,flatShading:!0}),f=new Mo({color:14211288,roughness:.4,metalness:.4,flatShading:!0}),p=(e,t,n,r,i,o=a)=>{let s=new G(e,t);return s.position.set(n,r,i),s.castShadow=!0,s.receiveShadow=!0,o.add(s),s},m=(e,t,n)=>new qi(e,t,n),h=.66,g=e=>{h=e,p(m(.05,.12,.42),u,2.08,e,.55),p(m(.05,.12,.42),u,2.08,e,-.55),p(m(.05,.14,.5),l,-2.08,e+.04,.55),p(m(.05,.14,.5),l,-2.08,e+.04,-.55)};if(e===`racer`){n??f.color.set(13904418);let e=e=>new Mo({color:e,flatShading:!0}),t=e(16513782),r=e(3837913),i=e(16761370),a=e(16742930),l=e(13112335),u=e(3804429),d=Pd([[-2.15,.36,.86,.74],[-1.95,.3,.95,.88],[-1.4,.28,.98,.94],[-.8,.3,.92,.86],[.1,.3,.86,.86],[1.1,.28,.88,.94],[1.7,.28,.84,.93],[2.02,.3,.77,.88],[2.2,.34,.66,.78]]),h=Pd([[-1.3,.86,.95,.5],[-1,.86,1.25,.64],[-.55,.84,1.4,.7],[-.1,.82,1.4,.72],[.3,.8,1.22,.74],[.75,.78,.9,.74],[.95,.78,.84,.72]]);p(d.geometry,o,0,0,0),p(h.geometry,o,0,0,0);let _=(e,t,n)=>p(h.wrapTop(new vo(e,14),n),t,0,0,0),v=(e,t,n,r)=>new ka().absellipse(e,t,n,r,0,Math.PI*2);_(v(.4,0,.32,.62),t,.012);for(let e of[-.25,.25])_(v(.42,e*1.05,.15,.17),r,.02),_(v(.43,e,.08,.09),s,.026),_(v(.37,e+.04,.03,.03),t,.032);let y=new ka;y.moveTo(-.58,.58),y.quadraticCurveTo(0,.52,.58,.58),y.quadraticCurveTo(0,.22,-.58,.58);let b=new vo(y,10);b.rotateY(Math.PI/2).translate(2.205,0,0),p(Id(b,[1,0,0]),u,0,0,0);for(let e of[1,-1]){let t=new ka([[-.95,.98],[.15,.96],[-.1,1.25],[-.7,1.28]].map(([e,t])=>new V(e,t)));p(h.wrapSide(new vo(t),e,.01),c,0,0,0)}p(m(.42,.05,1.5),o,-2,1.03,0).rotation.z=-.3,p(m(.42,.2,.05),o,-2,.95,.74),p(m(.42,.2,.05),o,-2,.95,-.74);let x=[[-1.15,.15],[.2,.15],[.05,.04],[1.15,-.02],[-.15,-.15],[0,-.04],[-1.15,.02]],S=e=>new ka(x.map(([t,n])=>new V(-.3+t*e,.6+n*e))),C={9:`abcdfg`,5:`acdfg`};for(let e of[1,-1]){p(d.wrapSide(new vo(S(1.3)),e,.012),a,0,0,0),p(d.wrapSide(new vo(S(1.08)),e,.02),i,0,0,0);let t=.15,n=.26,r=.045,o={a:[0,n/2,t,r],g:[0,0,t,r],d:[0,-.26/2,t,r],f:[-.15/2,n/4,r,n/2],b:[t/2,n/4,r,n/2],e:[-.15/2,-.26/4,r,n/2],c:[t/2,-.26/4,r,n/2]};[...`95`].forEach((t,n)=>{let r=-.35+e*(n-.5)*.22;for(let n of C[t]){let[t,i,a,s]=o[n],c=r+e*t,u=.61+i,f=new ka([[c-a/2,u-s/2],[c+a/2,u-s/2],[c+a/2,u+s/2],[c-a/2,u+s/2]].map(([e,t])=>new V(e,t)));p(d.wrapSide(new vo(f),e,.028),l,0,0,0)}})}g(.6)}else if(e===`coupe`){p(Md(4.2,.44,1.76,.97,.97),o,0,.55,0),p(m(.16,.2,1.7),s,2.1,.4,0),p(m(.16,.2,1.7),s,-2.1,.4,0),p(Md(1.7,.08,1.64,.9,.94),o,1.15,.8,0),p(Md(1.95,.4,1.56,.52,.8,-.22),c,-.45,.96,0),p(m(.95,.05,1.2),o,-.62,1.17,0),p(m(.08,.24,.08),s,-1.85,.88,.55),p(m(.08,.24,.08),s,-1.85,.88,-.55),p(m(.4,.05,1.66),s,-1.9,1.02,0);for(let e of[-.16,.16])p(m(1.66,.012,.16),s,1.15,.846,e),p(m(.94,.012,.16),s,-.62,1.198,e);g(.6)}else e===`pickup`?(p(Md(4.2,.56,1.76,.99,.99),o,0,.64,0),p(m(.18,.26,1.74),f,2.1,.45,0),p(m(.18,.26,1.74),f,-2.1,.45,0),p(Md(1.15,.14,1.68,.95,.96),o,1.5,.99,0),p(Md(1.3,.56,1.64,.78,.9,-.06),c,.3,1.2,0),p(m(1,.07,1.48),o,.24,1.5,0),p(m(.12,.56,1.66),o,-.3,1.2,0),p(m(1.75,.02,1.56),s,-1.17,.93,0),p(m(1.78,.3,.1),o,-1.17,1.07,.83),p(m(1.78,.3,.1),o,-1.17,1.07,-.83),p(m(.1,.3,1.76),o,-2.03,1.07,0),p(m(3.9,.06,1.78),s,0,.5,0),g(.72)):(p(Md(4.1,.5,1.7,.98,.98),o,0,.58,0),p(m(.16,.22,1.66),s,2.08,.42,0),p(m(.16,.22,1.66),s,-2.08,.42,0),p(Md(1.2,.12,1.6,.9,.95,-.05),o,1.45,.88,0),p(Md(2.25,.52,1.58,.72,.84,-.1),c,-.35,1.08,0),p(m(1.5,.06,1.3),o,-.47,1.36,0),p(m(.12,.5,1.38),o,-.25,1.08,0),g(.66),p(m(3.6,.07,1.72),s,0,.5,0));n!=null&&f.color.set(n);let _=new Yi(.33,.33,.24,14);_.rotateX(Math.PI/2);let v=new Yi(.19,.19,.26,8);v.rotateX(Math.PI/2);let y=[],b=(e,t,n)=>{let r=new On;r.position.set(e,.33,t),i.add(r);let a=new On;r.add(a),p(_,d,0,0,0,a),p(v,f,0,0,0,a),p(new qi(.34,.05,.27),s,0,0,0,a),y.push({pivot:r,spin:a,steerable:n,x:e,z:t})};b(1.25,.76,!0),b(1.25,-.76,!0),b(-1.35,.76,!1),b(-1.35,-.76,!1),nf(a);for(let e of y)nf(e.spin);Qd(i,a,h);let x=0,S=0;return{root:i,wheels:y,dispose(){i.traverse(e=>e.isMesh&&e.geometry!==Zd&&![...qd.values()].includes(e.geometry)&&e.geometry.dispose())},update(e,t,n,r,i,o){for(let e of y)e.steerable&&(e.pivot.rotation.y=-t),e.spin.rotation.z=-(e.steerable?n:r);let s=Ot.clamp(-i*.012,-.09,.09),c=Ot.clamp(o*.008,-.06,.06),l=1-Math.exp(-e*10);x+=(s-x)*l,S+=(c-S)*l,a.rotation.x=x,a.rotation.z=S}}}function Rd(e){if(typeof document>`u`)return new qt;let t=document.createElement(`canvas`);t.width=t.height=128,e(t.getContext(`2d`));let n=new Ui(t);return n.colorSpace=Re,n}var zd=(e,t,n)=>new si({map:e,color:t,transparent:!0,opacity:n,blending:2,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4,visible:!1}),Bd={on:!1},Vd=null;function Hd(){if(Vd)return Vd;let e=Rd(e=>{let t=e.createRadialGradient(64,64,0,64,64,64);t.addColorStop(0,`#fff`),t.addColorStop(.35,`rgba(255,255,255,0.45)`),t.addColorStop(1,`rgba(255,255,255,0)`),e.fillStyle=t,e.fillRect(0,0,128,128)}),t=Xd();return Vd={roundGlow:e,lamp:new si({vertexColors:!0,visible:Bd.on}),beam:zd(t,16769712,.6),tail:zd(e,16722474,.35),halo:new Fi({map:e,color:16773328,size:1.1,transparent:!0,opacity:.95,blending:2,depthWrite:!1,visible:!1})},Vd.beam.visible=Vd.tail.visible=Vd.halo.visible=Bd.on,Vd}var Ud=16,Wd=9,Gd=.55,Kd=3.5,qd=new Map;function Jd(e){if(qd.has(e))return qd.get(e);let t=new go(Ud,Wd,32,1).rotateX(-Math.PI/2).translate(10.1,0,0),n=t.attributes.position;for(let t=0;t<n.count;t++){let r=Math.min(1,(n.getX(t)-2.1)/Kd);n.setY(t,.1+(e-.1)*(1-r)*(1-r))}return t.computeBoundingSphere(),qd.set(e,t),t}var Yd=new Ar().setAttribute(`position`,new W([2.16,0,Gd,2.16,0,-.55],3));function Xd(){if(typeof document>`u`)return new qt;let e=document.createElement(`canvas`);e.width=256,e.height=128;let t=e.getContext(`2d`),n=t.createImageData(256,128),r=(e,t,n)=>{let r=Math.min(1,Math.max(0,(n-e)/(t-e)));return r*r*(3-2*r)};for(let e=0;e<128;e++){let t=(e+.5)/128,i=(t-.5)*Wd,a=1-r(.7,1,Math.abs(t*2-1));for(let t=0;t<256;t++){let o=(t+.5)/256*Ud,s=r(0,.5,o)*(1-o/Ud)**1.5,c=0;for(let e of[-1,1]){let t=e*(Gd+o*.06),n=.22+o*.2,r=(i-t)/n;c+=Math.exp(-r*r*1.6)}n.data.set([255,255,255,Math.round(255*Math.min(1,c*s*a))],(e*256+t)*4)}}t.putImageData(n,0,0);let i=new Ui(e);return i.colorSpace=Re,i}var Zd=new go(3.2,3.6).rotateX(-Math.PI/2).translate(-2.6,.1,0);function Qd(e,t,n){let r=[],i=new U;for(let[e,t,a,o,s,c]of[[2.11,.55,.04,.13,.44,16774358],[2.11,-.55,.04,.13,.44,16774358],[-2.11,.55,.04,.15,.52,16719390],[-2.11,-.55,.04,.15,.52,16719390]]){let l=new qi(a,o,s).translate(e,n+(e<0?.04:0),t);i.set(c);let u=new Float32Array(l.attributes.position.count*3);for(let e=0;e<u.length;e+=3)u.set([i.r,i.g,i.b],e);l.setAttribute(`color`,new gr(u,3)),r.push(l)}let{lamp:a,beam:o,tail:s,halo:c}=Hd(),l=new Bi(Yd,c);l.position.y=n;let u=[new G(Ed(r),a),l,new G(Jd(n),o),new G(Zd,s)];for(let e of u)e.userData.nightLight=!0;t.add(u[0],l),e.add(u[2],u[3]);for(let e of r)e.dispose()}function $d(e){Bd.on=e;let{lamp:t,beam:n,tail:r,halo:i}=Hd();t.visible=n.visible=r.visible=i.visible=e}function ef(e,t,n){let r=zd(Hd().roundGlow,e,n),i=new G(new go(t,t).rotateX(-Math.PI/2).translate(0,.11,0),r);return i.userData.nightLight=!0,i}var tf=new Mo({vertexColors:!0,roughness:.5,metalness:.05,flatShading:!0});function nf(e){e.updateMatrixWorld(!0);let t=new $t().copy(e.matrixWorld).invert(),n=[],r=new U;for(let i of[...e.children]){if(!i.isMesh)continue;let a=i.geometry.clone().applyMatrix4(new $t().multiplyMatrices(t,i.matrixWorld));r.copy(i.material.color);let o=a.attributes.position.count,s=new Float32Array(o*3);for(let e=0;e<o;e++)s.set([r.r,r.g,r.b],e*3);a.setAttribute(`color`,new gr(s,3)),n.push(a),e.remove(i)}let i=new G(Ed(n),tf);i.castShadow=!0,i.receiveShadow=!0,e.add(i);for(let e of n)e.dispose()}var q={sky:8841439,road:2829619,sidewalk:16316144,curb:12170149,marking:15921128,red:15741485,grass:13233375},rf={day:{sky:q.sky,fogNear:170,fogFar:430,hemiSky:16777215,hemiGround:10475728,hemi:1.6,sun:16777215,sunIntensity:2.2,shadow:1,sunOffset:[-30,80,20]},sunset:{sky:16753763,fogNear:90,fogFar:340,hemiSky:9998536,hemiGround:11569776,hemi:1.4,sun:16756838,sunIntensity:2.6,shadow:.72,sunOffset:[-55,34,-85]},night:{sky:1120819,fogNear:80,fogFar:300,hemiSky:5926830,hemiGround:2764360,hemi:.85,sun:11058431,sunIntensity:.55,shadow:.5,sunOffset:[40,90,-30]}};function af(e){e.background=new U,e.fog=new In(16777215,1,2);let t=new ns;e.add(t);let n=new xs;n.castShadow=!0,n.shadow.mapSize.set(2048,2048);let r=n.shadow.camera;r.left=-60,r.right=60,r.top=60,r.bottom=-60,r.near=1,r.far=220,n.shadow.bias=-4e-4,n.shadow.normalBias=.03,e.add(n),e.add(n.target);let i=rf.day,a={sun:n,setLook(r){i=rf[r]||rf.day,e.background.set(i.sky),e.fog.color.set(i.sky),e.fog.near=i.fogNear,e.fog.far=i.fogFar,t.color.set(i.hemiSky),t.groundColor.set(i.hemiGround),t.intensity=i.hemi,n.color.set(i.sun),n.intensity=i.sunIntensity,n.shadow.intensity=i.shadow,a.follow(n.target.position.x,n.target.position.z)},follow(e,t){let[r,a,o]=i.sunOffset;n.position.set(e+r,a,t+o),n.target.position.set(e,0,t)}};return a.setLook(`day`),a}function of(t=1){let n=1024,r=n/20,i=document.createElement(`canvas`);i.width=i.height=n;let a=i.getContext(`2d`);a.fillStyle=`#ffffff`,a.fillRect(0,0,n,n);for(let e=0;e<2500;e++){let e=232+Math.floor(Math.random()*20);a.fillStyle=`rgb(${e},${e},${e})`,a.fillRect(Math.random()*n,Math.random()*n,3,3)}a.fillStyle=`rgba(70, 95, 95, ${.3*t})`,a.fillRect(0,0,n,5),a.fillRect(0,0,5,n),a.fillStyle=`rgba(70, 95, 95, ${.16*t})`;let o=r*1.2;for(let e=0;e<n;e+=o*2)a.fillRect(e,n/2-1.5,o,3),a.fillRect(n/2-1.5,e,3,o);a.fillStyle=`rgba(70, 95, 95, ${.38*t})`;let s=r*.35;for(let e=0;e<4;e++)for(let t=0;t<4;t++){let n=(e+.5)*r*5,i=(t+.5)*r*5;a.fillRect(n-s,i-2,s*2,4),a.fillRect(n-2,i-s,4,s*2)}let c=new Ui(i);return c.colorSpace=Re,c.wrapS=c.wrapT=e,c.anisotropy=8,c}var sf=null,cf=null;function lf(){return cf||=new Mo({vertexColors:!0,roughness:.45,metalness:.1,flatShading:!0,side:2}),cf}var uf=16513782,df=13883606,ff=14672865,pf=2041648,mf=15741485,hf=11186869,gf=1909542;function _f(e,t){let n=e.attributes.position,r=new Float32Array(n.count*3),i=new U;for(let e=0;e<n.count;e+=3){let a=(n.getX(e)+n.getX(e+1)+n.getX(e+2))/3,o=(n.getY(e)+n.getY(e+1)+n.getY(e+2))/3,s=(n.getZ(e)+n.getZ(e+1)+n.getZ(e+2))/3;i.set(typeof t==`function`?t(a,o,s):t);for(let t=0;t<3;t++)r.set([i.r,i.g,i.b],(e+t)*3)}return e.setAttribute(`color`,new gr(r,3)),e.attributes.uv&&e.deleteAttribute(`uv`),e}function vf(e,t){let n=new Ar;n.setAttribute(`position`,new W(e,3)),n.setIndex(t);let r=n.toNonIndexed();return r.computeVertexNormals(),n.dispose(),r}var yf=[[18.2,3.05,.05],[17.8,3.1,.75],[17,3.2,1.35],[15.7,3.32,1.8],[13.8,3.4,2.02],[10,3.4,2.05],[-7,3.4,2.05],[-10.5,3.6,1.8],[-13.5,3.95,1.25],[-16.2,4.3,.62],[-17.6,4.45,.14]],bf=36;function xf(){let e=new ca(yf.map(([e,t,n])=>new H(e,t,n)),!1,`centripetal`),t=[],n=[],r=[];for(let n=0;n<46;n++){let i=e.getPoint(n/45);r.push(i);for(let e=0;e<bf;e++){let n=e/bf*Math.PI*2;t.push(i.x,i.y+Math.sin(n)*i.z*1.06,Math.cos(n)*i.z)}}for(let e=0;e<45;e++)for(let t=0;t<bf;t++){let r=e*bf+t,i=e*bf+(t+1)%bf,a=i+bf,o=r+bf;n.push(r,i,o,i,a,o)}let i=t.length/3,a=r.at(-1);t.push(a.x-.1,a.y,0);for(let e=0;e<bf;e++)n.push(1620+e,1620+(e+1)%bf,i);let o=vf(t,n),s=new Float32Array(o.attributes.position.count*3),c=new U;for(let e=0;e<n.length/3;e++){let t=Math.floor(e/2),n=t%bf,i=r[Math.min(45,Math.floor(t/bf))],a=Math.sin((n+.5)/bf*Math.PI*2);c.set(i.x<-10.6&&a>-.25?mf:a<-.45?df:a>-.25&&a<0?mf:uf);for(let t=0;t<3;t++)s.set([c.r,c.g,c.b],(e*3+t)*3)}return o.setAttribute(`color`,new gr(s,3)),o}var Sf=null;function Cf(e,t){Sf||=new ca(yf.map(([e,t,n])=>new H(e,t,n)),!1,`centripetal`).getPoints(600);let n=Sf.reduce((t,n)=>Math.abs(n.x-e)<Math.abs(t.x-e)?n:t);return[e,n.y+Math.sin(t)*n.z*1.06,Math.cos(t)*n.z]}var wf=[[0,0],[.04,.55],[.18,.95],[.35,1],[.65,.7],[1,.08],[1,-.05],[.65,-.35],[.35,-.5],[.12,-.45],[.03,-.3]];function Tf(e,t,n,r,i,a,o=`y`,s=ff){let c=[],l=[],u=wf.length;for(let[s,l,u]of[[e,t,n],[r,i,a]])for(let[e,t]of wf){let n=t*u/2;c.push(s[0]-e*l,s[1]+(o===`y`?n:0),s[2]+(o===`z`?n:0))}for(let e=0;e<u;e++){let t=e,n=(e+1)%u;l.push(t,n,n+u,t,n+u,t+u)}for(let e of[0,u])for(let t=1;t<u-1;t++)l.push(e,e+t,e+t+1);return _f(vf(c,l),s)}function Ef(e,t,n){let r=new ho([[.78,2.6],[.98,2.45],[1.02,2],[.98,.4],[.82,-1.3],[.62,-1.75]].map(([e,t])=>new V(e,t)),18).rotateZ(-Math.PI/2),i=_f(r.toNonIndexed(),e=>e>2.2?hf:uf);r.dispose();let a=new Ji(.78,18).rotateY(Math.PI/2).translate(2.45,0,0),o=new Xi(.5,1.2,12).rotateZ(-Math.PI/2).translate(-2.1,0,0),s=new Xi(.28,.5,10).rotateZ(-Math.PI/2).translate(2.55,0,0),c=[i,_f(a.toNonIndexed(),pf),_f(o.toNonIndexed(),hf),_f(s.toNonIndexed(),hf)];a.dispose(),o.dispose(),s.dispose();for(let r of c)r.translate(e,t,n);return c}var Df=(e,t,n,r,i,a,o,s=0,c=0,l=0)=>{let u=new qi(e,t,n).toNonIndexed();return u.rotateX(s).rotateY(c).rotateZ(l).translate(i,a,o),_f(u,r)},Of=(e,t,n,r,i)=>_f(new Yi(e,e,t,14).toNonIndexed().rotateX(Math.PI/2).translate(n,r,i),gf);function kf(){if(sf)return sf;let e=[xf()];for(let t of[-1,1]){let n=[5.6,2.25,t*1.6],r=[-2.4,3.35,t*16.2];e.push(Tf(n,7.2,.75,r,1.7,.2)),e.push(Tf([r[0]+.05,r[1]+.05,r[2]],1.65,.16,[r[0]-1.05,r[1]+1.9,t*16.55],.75,.1,`z`,mf)),e.push(Df(7.5,.7,1.2,df,1.6,1.7,t*1.25));let i=t*6.1;e.push(...Ef(4.4,1.339041095890411,i)),e.push(Df(2.6,.75,.32,ff,3.6,2.139041095890411,i,0,0,-.12));for(let n of[3.6,9.5,13]){let r=(n-1.6)/14.6;e.push(Df(1.6,.3,.22,ff,-1.6-2.5*r+.2,2.25+1.1*r-.28,t*n))}}for(let t of[-1,1])e.push(Tf([-12.6,4.15,t*.6],3.8,.4,[-15.5,4.7,t*6.4],1.5,.14));e.push(Tf([-10.6,4.9,0],5.8,.5,[-15.4,11.4,0],2.3,.18,`z`,mf));for(let t of[-1,1]){for(let[n,r,i,a]of[[17.2,38,.38,.75],[16.8,24,.46,.5],[16.3,14,.5,.3]]){let o=r*Math.PI/180,[s,c,l]=Cf(n,o);e.push(Df(i,.3,.04,pf,s,c,t*l,t*-o,t*a,-.2))}for(let n=13;n>-8.5;n-=.95)Math.abs(n-11.2)<.5||Math.abs(n+6.1)<.5||e.push(Df(.36,.42,.1,pf,n,3.88,t*2))}e.push(Df(.22,1.5,.22,hf,14.2,1.1,0)),e.push(Of(.42,.3,14.2,.42,.22),Of(.42,.3,14.2,.42,-.22));for(let t of[-1,1]){e.push(Df(.3,1.5,.3,hf,-.6,1.35,t*2.6));for(let n of[-1.1,0])for(let r of[-.28,.28])e.push(Of(.58,.4,n-.05,.58,t*2.6+r))}sf=Ed(e),sf.computeBoundingSphere();for(let t of e)t.dispose();return sf}function Af(){let e=new G(kf(),lf());return e.castShadow=e.receiveShadow=!0,e}var jf=2,Mf=42;function Nf(e,t,n){let r=(n^Math.imul(e,668265261)^Math.imul(t,374761393))>>>0;return r=Math.imul(r^r>>>15,2246822507),r=Math.imul(r^r>>>13,3266489909),(r^r>>>16)>>>0}function Pf(e){let t=e>>>0;return()=>{t=t+1831565813>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}var Ff=e=>e*e*(3-2*e),If=(e,t,n)=>Ff(Math.min(1,Math.max(0,(n-e)/(t-e)))),Lf=(e,t,n)=>e+(t-e)*n;function Rf(e,t,n){let r=Math.floor(t),i=Math.floor(n),a=Ff(t-r),o=Ff(n-i),s=(t,n)=>Nf(t,n,e)/2147483648-1;return Lf(Lf(s(r,i),s(r+1,i),a),Lf(s(r,i+1),s(r+1,i+1),a),o)}var zf={grass:new U(8176746),grass2:new U(6138453),jungle:new U(5151308),dry:new U(11057254),dirt:new U(11831900),verge:new U(9411162),sand:new U(15653286),mud:new U(9075290),high:new U(12046974)},Bf=new H(-.667,.556,.5),Vf=class{constructor(e){this.city=e,this.groundMat=new No({vertexColors:!0}),this.roadMat=new No({map:Hf(),alphaTest:.5,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2})}get seed(){return this.city.seed}hills(e,t){let n=this.seed;return 15*Rf(n^7994,e/420,t/420)+8*Rf(n^31777,e/170,t/170)+3*Rf(n^23130,e/60,t/60)}road(e,t){let n=this.city,r=Math.floor(e/84),i=Math.floor(t/84),a=1/0,o=5;for(let s=r-1;s<=r+1;s++)for(let r=i-1;r<=i+1;r++){if(n.hasRoad(0,s,r)){let i=Math.max(r*84-t,0,t-(r+1)*84),c=Math.hypot(e-s*84,i);c<a&&(a=c,o=n.roadWidth(0,s)/2)}if(n.hasRoad(1,s,r)){let i=Math.max(s*84-e,0,e-(s+1)*84),c=Math.hypot(i,t-r*84);c<a&&(a=c,o=n.roadWidth(1,r)/2)}}return{d:a,half:o}}airportFlat(e,t){let n=0;for(let r of this.city.airportsNear(e,t,90)){let i=Math.max(r.x0-25-e,0,e-r.x1-25),a=Math.max(r.z0-25-t,0,t-r.z1-25);n=Math.max(n,1-If(0,50,Math.hypot(i,a)))}return n}sample(e,t){let n=this.hills(e,t),r=this.road(e,t),i=r.d-r.half,a=1-If(0,7,i);n=Lf(n,Math.max(n,-8.1),a);let o=this.airportFlat(e,t);return o>0&&(n=Lf(n,0,o)),{h:n,road:i,flat:o,d:r.d,half:r.half}}height(e,t){return this.sample(e,t).h}roadStrips(e,t){let n=this.city,r=[],i=[],a=[],o=(e,t,n,o,s,c)=>{let l=Math.hypot(n-e,o-t),u=(n-e)/l,d=(o-t)/l,f=-d,p=u,m=(s/2+.8)/.8,h=Math.max(2,Math.ceil(l/2)),g=r.length/3;for(let n=0;n<=h;n++){let a=n/h*l;for(let n=0;n<=6;n++){let o=-m+n/6*2*m,s=e+u*a+f*o,l=t+d*a+p*o;r.push(s,this.height(s,l)+c,l),i.push(n/6,a/16)}}for(let e=0;e<h;e++)for(let t=0;t<6;t++){let n=g+e*7+t,r=n+6+1;a.push(n,n+1,r,n+1,r+1,r)}},s=e*84,c=t*84;if(n.hasRoad(0,e,t)){let r=n.roadWidth(0,e),i=n.roadWidth(1,t)/2,a=n.roadWidth(1,t+1)/2;o(s,c-i,s,c+84+a,r,.06)}if(n.hasRoad(1,e,t)){let r=n.roadWidth(1,t),i=n.roadWidth(0,e)/2,a=n.roadWidth(0,e+1)/2;o(s-i,c,s+84+a,c,r,.09)}if(!r.length)return null;let l=new Ar;l.setAttribute(`position`,new W(r,3)),l.setAttribute(`uv`,new W(i,2)),l.setIndex(a),l.computeVertexNormals();let u=new G(l,this.roadMat);return u.receiveShadow=!0,u}buildChunk(e,t,n){let r=e*84,i=t*84,a=Pf(Nf(e,t,this.seed^32343)),o=[],s=[],c=[],l=new Float32Array(2025),u=[];for(let e=0;e<45;e++)for(let t=0;t<45;t++){let n=this.sample(r+(t-1)*jf,i+(e-1)*jf);l[e*45+t]=n.h,t>=1&&t<=43&&e>=1&&e<=43&&u.push(n)}let d=new Float32Array(5547),f=new Float32Array(5547),p=new Float32Array(5547),m=new U,h=new H;for(let e=0;e<43;e++)for(let t=0;t<43;t++){let n=e*43+t,a=r+t*jf,o=i+e*jf,s=l[(e+1)*45+t+1];d.set([a,s,o],n*3);let g=l[(e+1)*45+t+2]-l[(e+1)*45+t],_=l[(e+2)*45+t+1]-l[e*45+t+1];h.set(-g,4,-_).normalize(),f.set([h.x,h.y,h.z],n*3);let v=u[n],y=Rf(this.seed^39321,a/26,o/26)*.5+.5;m.copy(zf.grass).lerp(zf.grass2,y),m.lerp(zf.jungle,If(.1,.6,Rf(this.seed^12593,a/90,o/90))*.7),m.lerp(zf.dry,If(.75,.93,1-h.y)*.8),m.lerp(zf.high,If(6,18,s)*.55),s<-7.4&&m.lerp(zf.sand,If(-7.4,-8.4,s)),s<-9.4&&m.copy(zf.mud),v.road<1.6&&m.lerp(zf.verge,1-If(0,1.6,v.road)),v.road<-1&&m.lerp(zf.dirt,1-If(-2,-1,v.road)),s>-9.4&&m.multiplyScalar(.72+.5*Math.max(0,h.dot(Bf))),p.set([m.r,m.g,m.b],n*3),t%3==0&&e%3==0&&s<-9&&t<Mf&&e<Mf&&c.push([a,o])}let g=[];for(let e=0;e<Mf;e++)for(let t=0;t<Mf;t++){let n=e*43+t;g.push(n,n+43,n+1,n+1,n+43,n+43+1)}let _=new Ar;_.setAttribute(`position`,new gr(d,3)),_.setAttribute(`normal`,new gr(f,3)),_.setAttribute(`color`,new gr(p,3)),_.setIndex(g);let v=new G(_,this.groundMat);v.receiveShadow=!0,o.push(v);let y=(e,t)=>this.sample(e,t),b=this.roadStrips(e,t);b&&o.push(b);let x=[],S=n?.(s,o);if(!n){for(let e=0;e<14;e++)for(let t=0;t<14;t++){let n=r+(t+.15+a()*.7)*6,o=i+(e+.15+a()*.7)*6,c=y(n,o);if(c.road<1.2||c.h<-8.3||c.flat>.02)continue;let l=Rf(this.seed^12593,n/90,o/90),u=c.road<5,d=c.h<-6,f=u||d?.5:l>.1?.72:.16;if(a()>f)continue;let p=a(),m=u||d?p<.75?`palm`:`bush`:p<.5?`tree`:p<.72?`palm`:p<.94?`bush`:`rock`;x.push({kind:m,x:n,z:o,h:c.h,rot:a()*Math.PI*2,scale:.8+a()*.45,v:a()}),(m===`tree`||m===`palm`)&&s.push({x0:n-.45,x1:n+.45,z0:o-.45,z1:o+.45,small:!0}),m===`rock`&&s.push({x0:n-.8,x1:n+.8,z0:o-.8,z1:o+.8,small:!0})}if(a()<.22)for(let e=0,t=0;e<30&&t<3;e++){let e=r+12+a()*60,n=i+12+a()*60,o=y(e,n);o.road<6||o.road>16||o.h<-7.5||o.flat>0||x.some(t=>Math.hypot(t.x-e,t.z-n)<5&&t.kind!==`bush`)||(x.push({kind:`hut`,x:e,z:n,h:o.h,rot:Math.round(a()*4)*(Math.PI/2),scale:1,v:a()}),s.push({x0:e-3,x1:e+3,z0:n-3,z1:n+3}),t++)}}if(x.length){let e=[],t=new $t,n=new kt,r=new H(0,1,0),i=new H,a=new H;for(let o of x){let s=Wf(o.kind,o.v);n.setFromAxisAngle(r,o.rot),t.compose(a.set(o.x,o.h-.15,o.z),n,i.setScalar(o.scale)),e.push(s.clone().applyMatrix4(t))}let s=new G(Ed(e),this.city.buildingMat);s.castShadow=s.receiveShadow=!0,o.push(s);for(let t of e)t.dispose()}return S&&o.push(S),{meshes:o,colliders:s,water:c}}};function Hf(){if(typeof document>`u`)return new qt;let n=document.createElement(`canvas`);n.width=256,n.height=512;let r=n.getContext(`2d`),i=Pf(53671);r.fillStyle=`#bd9563`,r.fillRect(0,0,256,512);for(let e=0;e<220;e++)r.fillStyle=i()<.5?`rgba(150,108,66,0.18)`:`rgba(214,180,128,0.18)`,r.beginPath(),r.ellipse(i()*256,i()*512,6+i()*18,10+i()*30,0,0,Math.PI*2),r.fill();for(let e of[.3,.7]){let t=r.createLinearGradient((e-.09)*256,0,(e+.09)*256,0);t.addColorStop(0,`rgba(120,84,50,0)`),t.addColorStop(.5,`rgba(120,84,50,0.42)`),t.addColorStop(1,`rgba(120,84,50,0)`),r.fillStyle=t,r.fillRect((e-.09)*256,0,46.08,512),r.fillStyle=`rgba(95,66,40,0.35)`;for(let t=0;t<40;t++)r.fillRect((e-.05+i()*.1)*256,i()*512,1,20+i()*60)}for(let e=0;e<2600;e++){r.fillStyle=i()<.5?`rgba(240,220,180,${.35+i()*.4})`:`rgba(90,62,38,${.3+i()*.4})`;let e=1+Math.floor(i()*2.4);r.fillRect(i()*256,i()*512,e,e)}for(let e=0;e<420;e++)r.fillStyle=`rgba(${100+i()*40},${150+i()*40},${70+i()*30},${.35+i()*.4})`,r.fillRect((.46+i()*.08)*256,i()*512,2,3+i()*5);let a=(e,t)=>.018*Math.sin(e/512*Math.PI*2+t)+.009*Math.sin(e/512*Math.PI*2*3+t*1.7),o=r.getImageData(0,0,256,512),s=o.data;for(let e=0;e<512;e++){let t=.11+a(e,1.3),n=.89+a(e,4.1);for(let r=0;r<256;r++){let i=r/256,a=(e*256+r)*4,o=Math.min(i-t,n-i);if(o<0)s[a+3]=0;else if(o<.07){let e=Ff(1-o/.07)*.85;s[a]=s[a]*(1-e)+122*e,s[a+1]=s[a+1]*(1-e)+158*e,s[a+2]=s[a+2]*(1-e)+82*e}}}r.putImageData(o,0,0),r.lineWidth=1.5;for(let e=0;e<900;e++){let e=i()*512,t=i()<.5?-1:1,n=((t<0?.11+a(e,1.3):.89+a(e,4.1))-t*i()*.05)*256,o=3+i()*6;r.strokeStyle=`rgb(${90+i()*50},${140+i()*40},${60+i()*30})`,r.beginPath(),r.moveTo(n,e),r.lineTo(n-t*o*.6,e-o*.5),r.stroke()}let c=new Ui(n);return c.colorSpace=Re,c.wrapS=t,c.wrapT=e,c.anisotropy=8,c}var Uf=new Map;function Wf(e,t){let n=e===`hut`?0:Math.floor(t*3),r=`${e}${n}`;return Uf.has(r)||Uf.set(r,Gf(e,n)),Uf.get(r)}function Gf(e,t){let n=[],r=(e,t)=>{e=e.index?e.toNonIndexed():e,e.attributes.uv&&e.deleteAttribute(`uv`),e.computeVertexNormals();let r=new U(t),i=e.attributes.position.count,a=new Float32Array(i*3);for(let e=0;e<i;e++)a.set([r.r,r.g,r.b],e*3);return e.setAttribute(`color`,new gr(a,3)),n.push(e),e},i=Pf(Nf(t,e.length,48879));if(e===`palm`){let e=.5+t*.35,n=1.25,a=0,o=0;for(let t=0;t<7;t++){let i=.52-t*.035,s=t/7*e*.5;r(new Yi(i*.85,i,n,6).translate(0,n/2,0).rotateZ(-s*.35).translate(a,o,0),t%2?9071173:8019003),a+=Math.sin(s*.35)*n,o+=Math.cos(s*.35)*n}let s=[4169034,5814362,4892751];for(let e=0;e<8;e++){let t=3.6+i()*1.2,n=new qi(t,.08,.95).translate(t/2,0,0);n.rotateZ(-.25-i()*.35).rotateY(e/8*Math.PI*2+i()*.3).translate(a,o+.1,0),r(n,s[e%3]);let c=new qi(t*.6,.07,.6).translate(t*.3,0,0);c.rotateZ(-.9-i()*.3).translate(t*.85,0,0).rotateZ(-.25).rotateY(e/8*Math.PI*2+.15).translate(a,o+.1,0),r(c,s[(e+1)%3])}for(let e=0;e<3;e++)r(new mo(.28,0).translate(a+Math.cos(e*2.1)*.45,o-.35,Math.sin(e*2.1)*.45),7031338)}else if(e===`tree`){let e=[[3115588,4170582,2783804],[3906122,5222747,3442751],[2916167,4629342,6010986]][t];r(new Yi(.32,.45,5,6).translate(0,2.5,0),7230006),[[0,6.2,0,2.8],[1.4,5.2,.8,2.1],[-1.2,5.4,-.9,2.2],[.2,7.6,-.3,1.8]].forEach(([t,n,a,o],s)=>r(new mo(o*(.9+i()*.2),0).scale(1,.8,1).translate(t,n,a),e[s%3]))}else if(e===`bush`){let e=[5025616,6078298,4103752][t];if(r(new mo(1.2,0).scale(1.2,.7,1).translate(0,.6,0),e),r(new mo(.8,0).scale(1,.75,1).translate(.9,.5,.4),e),t===2)for(let e=0;e<4;e++)r(new qi(.22,.22,.22).translate(Math.cos(e)*.9,1.05,Math.sin(e)*.7),16734858)}else if(e===`rock`)r(new Qi(1.1,0).scale(1.3,.75,1).translate(0,.4,0),[10133664,9146770,11120296][t]);else if(e===`hut`){for(let[e,t]of[[-2.3,-2.3],[2.3,-2.3],[-2.3,2.3],[2.3,2.3]])r(new qi(.3,2.2,.3).translate(e,1.1,t),7230006);r(new qi(5.6,.3,5.6).translate(0,2.2,0),9071173),r(new qi(4.4,2.4,4.4).translate(0,3.55,0),13807738),r(new qi(1.1,1.8,.1).translate(0,3.25,2.21),3811866),r(new qi(.9,.7,.1).translate(-1.3,3.8,2.21),3811866),r(new Xi(4.6,2.8,4).rotateY(Math.PI/4).translate(0,6.15,0),12687957),r(new qi(1.4,.2,2.4).translate(0,1.1,3.6).rotateX(0),9071173)}let a=Ed(n);for(let e of n)e.dispose();return a}var Kf=2400,qf=24,Jf=256;function Yf(t){let n=t,r=()=>(n=n*16807%2147483647)/2147483647,i=Array.from({length:14},()=>{let e=Math.round(r()*8-4)||1,t=Math.round(r()*8-4);return{kx:e,ky:t,phase:r()*Math.PI*2,amp:1/Math.hypot(e,t)}}),a=new Float32Array(Jf*Jf);for(let e=0;e<Jf;e++)for(let t=0;t<Jf;t++){let n=0;for(let r of i)n+=r.amp*Math.sin((r.kx*t+r.ky*e)/Jf*Math.PI*2+r.phase);a[e*Jf+t]=n}let s=new Uint8Array(Jf*Jf*4),l=(e,t)=>a[(t+Jf)%Jf*Jf+(e+Jf)%Jf],u=2.2;for(let e=0;e<Jf;e++)for(let t=0;t<Jf;t++){let n=(l(t+1,e)-l(t-1,e))*u,r=(l(t,e+1)-l(t,e-1))*u,i=Math.hypot(n,r,1),a=(e*Jf+t)*4;s[a]=-n/i*127+128,s[a+1]=-r/i*127+128,s[a+2]=1/i*127+128,s[a+3]=255}let d=new xi(s,Jf,Jf);return d.wrapS=d.wrapT=e,d.repeat.set(Kf/qf,Kf/qf),d.magFilter=o,d.minFilter=c,d.generateMipmaps=!0,d.anisotropy=8,d.needsUpdate=!0,d}function Xf(){let e=Yf(12345),t=Yf(67890);t.repeat.multiplyScalar(.37);let n=new Mo({color:2793154,roughness:.18,metalness:.05,normalMap:e,normalScale:new V(.55,.55)});n.onBeforeCompile=e=>{e.uniforms.swellMap={value:t},e.uniforms.swellOffset={value:t.offset},e.uniforms.swellRepeat={value:t.repeat},n.userData.shader=e,e.vertexShader=e.vertexShader.replace(`#include <uv_pars_vertex>`,`#include <uv_pars_vertex>
varying vec2 vSwellUv;
uniform vec2 swellOffset;
uniform vec2 swellRepeat;`).replace(`#include <uv_vertex>`,`#include <uv_vertex>
vSwellUv = uv * swellRepeat + swellOffset;`),e.fragmentShader=e.fragmentShader.replace(`#include <normalmap_pars_fragment>`,`#include <normalmap_pars_fragment>
uniform sampler2D swellMap;
varying vec2 vSwellUv;`).replace(`#include <normal_fragment_maps>`,`vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
        vec3 swellN = texture2D( swellMap, vSwellUv ).xyz * 2.0 - 1.0;
        mapN = normalize( vec3( mapN.xy + swellN.xy * 0.8, mapN.z * swellN.z ) );
        mapN.xy *= normalScale;
        normal = normalize( tbn * mapN );`)};let r=new go(Kf,Kf);r.rotateX(-Math.PI/2);let i=new G(r,n);return i.position.y=-.12,i.receiveShadow=!0,{mesh:i,update(n){e.offset.set(n*.021,n*.013),t.offset.set(-n*.006,n*.009)},dispose(){e.dispose(),t.dispose()}}}var Zf=2,Qf=3,$f=3.5,ep=14,tp=4,np=3;function rp(e,t,n){let r=(n^Math.imul(e,668265261)^Math.imul(t,374761393))>>>0;return r=Math.imul(r^r>>>15,2246822507),r=Math.imul(r^r>>>13,3266489909),(r^r>>>16)>>>0}function ip(e){let t=e>>>0;return()=>{t=t+1831565813>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}var ap=e=>e*e*(3-2*e),op=new U,sp=class{constructor(){this.pos=[],this.nor=[],this.col=[]}quad(e,t,n,r,i,a){let o=t[0]-e[0],s=t[1]-e[1],c=t[2]-e[2],l=n[0]-e[0],u=n[1]-e[1],d=n[2]-e[2],f=s*d-c*u,p=c*l-o*d,m=o*u-s*l;f*i[0]+p*i[1]+m*i[2]<0&&([t,r]=[r,t]),op.set(a);for(let a of[e,t,n,e,n,r])this.pos.push(a[0],a[1],a[2]),this.nor.push(i[0],i[1],i[2]),this.col.push(op.r,op.g,op.b)}rect(e,t,n,r,i,a){this.quad([e,i,n],[e,i,r],[t,i,r],[t,i,n],[0,1,0],a)}box(e,t,n,r,i,a,o,s=o){this.rect(e,t,i,a,r,s),this.quad([t,n,i],[t,r,i],[t,r,a],[t,n,a],[1,0,0],o),this.quad([e,n,i],[e,n,a],[e,r,a],[e,r,i],[-1,0,0],o),this.quad([e,n,a],[t,n,a],[t,r,a],[e,r,a],[0,0,1],o),this.quad([e,n,i],[e,r,i],[t,r,i],[t,n,i],[0,0,-1],o)}ring(e,t,n,r,i,a,o=40){for(let s=0;s<o;s++){let c=s/o*Math.PI*2,l=(s+1)/o*Math.PI*2,u=(n,r)=>[e+Math.cos(r)*n,i,t+Math.sin(r)*n];this.quad(u(n,c),u(r,c),u(r,l),u(n,l),[0,1,0],a)}}build(){let e=new Ar;return e.setAttribute(`position`,new W(this.pos,3)),e.setAttribute(`normal`,new W(this.nor,3)),e.setAttribute(`color`,new W(this.col,3)),e.computeBoundingSphere(),e}};function cp(e,t,n,r,i,a,o,s){let c=s===`N`||s===`S`,l=c?i-r:o-a,u=c?o-a:i-r,d=(e,t,n,l)=>{let u=(c?r:a)+e,d=(c?r:a)+t,f,p;return s===`N`?[f,p]=[a+n,a+l]:s===`S`?[f,p]=[o-l,o-n]:s===`W`?[f,p]=[r+n,r+l]:[f,p]=[i-l,i-n],c?[u,d,f,p]:[f,p,u,d]};return{alongX:c,L:l,D:u,rect:d,ground:(t,n,r,i,a,o)=>{let[s,c,l,u]=d(t,n,r,i);e.rect(s,c,l,u,a,o)},block:(e,r,i,a,o,s,c,l=c,u=!0)=>{let[f,p,m,h]=d(e,r,o,s);t.box(f,p,i,a,m,h,c,l),u&&n.push({x0:f,x1:p,z0:m,z1:h})},point:(e,t)=>{let[n,,r]=d(e,e,t,t);return[n,r]}}}var lp={terminal:[40,66],fence:[66],apron:[72,140],taxiway:[150,162],runway:[180,212],stands:[.33,.5,.67]},up=new go(14,2.5).rotateX(-Math.PI/2),dp=new go(44,7.8).rotateX(-Math.PI/2),fp=new Map,pp=()=>mp(`TUNE SHOP`);function mp(e){if(fp.has(e))return fp.get(e);if(typeof document>`u`)return new si;let t=document.createElement(`canvas`);t.width=1024,t.height=182;let n=t.getContext(`2d`);n.fillStyle=`#1d2326`,n.fillRect(0,0,t.width,t.height),n.fillStyle=`#f0322d`,n.fillRect(0,0,28,t.height),n.fillRect(t.width-28,0,28,t.height),n.fillStyle=`#ffffff`,n.font=`italic 700 120px Rajdhani, "Segoe UI", sans-serif`,n.textAlign=`center`,n.textBaseline=`middle`,n.fillText(e,t.width/2,t.height/2+6);let r=new Ui(t);r.colorSpace=Re;let i=new si({map:r,side:2});return fp.set(e,i),i}var hp=[16645368,16184300,15723491,16381938,15328991],gp=14473164,_p=class{constructor(e,t=Math.random()*1e9>>>0){this.scene=e,this.seed=t>>>0,this.theme=`city`,this.tropic=new Vf(this),this.water=null,this.chunks=new Map;let n=of(.55),r=1600;n.repeat.set(r/20,r/20),this.groundMap=n,this.ground=new G(new go(r,r).rotateX(-Math.PI/2),new No({color:q.road,map:n})),this.ground.receiveShadow=!0,e.add(this.ground),this.airportCells=new Map,this.flatMat=new No({vertexColors:!0}),this.buildingMat=Sp(),this.occluder=this.buildingMat.userData.uniforms}setSeed(e,t=`city`){this.seed=e>>>0,this.theme=t;let n=t===`tropical`;this.ground.material.color.set(n?5151308:q.road),this.ground.material.map=n?null:this.groundMap,this.ground.material.needsUpdate=!0,n&&!this.water&&(this.water=Xf(),this.scene.add(this.water.mesh)),this.water&&(this.water.mesh.visible=n),this.airportCells.clear();for(let e of[...this.chunks.keys()])this.dropChunk(e)}roadWidth(e,t){let n=rp(t,e*7919+13,this.seed)/4294967296;return this.theme===`tropical`?9+Math.floor(n*5):n<.14?30:15+Math.floor(n*9)}density(e,t){let n=Math.floor(e/5),r=Math.floor(t/5),i=ap(e/5-n),a=ap(t/5-r),o=(e,t)=>rp(e,t,this.seed^2654435769)/4294967296,s=o(n,r)*(1-i)+o(n+1,r)*i,c=o(n,r+1)*(1-i)+o(n+1,r+1)*i;return s*(1-a)+c*a}hasRoad(e,t,n){let r=this.airportAt(e===0?t-1:t,e===0?n:n-1),i=this.airportAt(t,n);return r&&r===i?!1:r||i||((e===0?n:t)%2+2)%2!=0||this.roadWidth(e,e===0?t:n)>=30?!0:rp(t,n,this.seed^(e?5369127:3107609))/4294967296>(this.theme===`tropical`?.7:.5)}roundabout(e,t){if(this.theme===`tropical`||this.airportAt(e-1,t-1)||this.airportAt(e,t-1)||this.airportAt(e-1,t)||this.airportAt(e,t))return null;let n=Math.max(this.roadWidth(0,e),this.roadWidth(1,t)),r=n>=30?.45:.16;if(rp(e,t,this.seed^8010769)/4294967296>=r||this.exits(e,t).length<3)return null;let i=n/2+8,a=i-9.5;return{x:e*84,z:t*84,outer:i,island:a,lane:(i+a)/2}}gasStation(e,t){return[[e,t],[e+1,t],[e,t+1],[e+1,t+1]].some(([e,t])=>this.roundabout(e,t))||this.theme===`tropical`||this.tuneShop(e,t)||this.airportAt(e,t)||ip(rp(e,t,this.seed))()<=.92?null:this.hasRoad(1,e,t)?`N`:this.hasRoad(1,e,t+1)?`S`:this.hasRoad(0,e,t)?`W`:this.hasRoad(0,e+1,t)?`E`:null}tuneShop(e,t){return this.theme===`tropical`||this.airportAt(e,t)||[[e,t],[e+1,t],[e,t+1],[e+1,t+1]].some(([e,t])=>this.roundabout(e,t))||rp(e,t,this.seed^1013904242)/4294967296>=.07?null:this.hasRoad(1,e,t)?`N`:this.hasRoad(1,e,t+1)?`S`:this.hasRoad(0,e,t)?`W`:this.hasRoad(0,e+1,t)?`E`:null}airportInCell(e,t){let n=`${e},${t}`;if(this.airportCells.has(n))return this.airportCells.get(n);let r=ip(rp(e,t,this.seed^4302787)),i=null;if(r()<.55){let a=r()<.5,o=a?tp:np,s=a?np:tp,c=e*ep+2+Math.floor(r()*(10-o)),l=t*ep+2+Math.floor(r()*(10-s));i={i0:c,j0:l,w:o,h:s,front:a?r()<.5?`N`:`S`:r()<.5?`W`:`E`,key:n},i.x0=c*84+this.roadWidth(0,c)/2+$f,i.x1=(c+o)*84-this.roadWidth(0,c+o)/2-$f,i.z0=l*84+this.roadWidth(1,l)/2+$f,i.z1=(l+s)*84-this.roadWidth(1,l+s)/2-$f}return this.airportCells.set(n,i),i}airportAt(e,t){let n=this.airportInCell(Math.floor(e/ep),Math.floor(t/ep));return n&&e>=n.i0&&e<n.i0+n.w&&t>=n.j0&&t<n.j0+n.h?n:null}airportsNear(e,t,n){let r=1176,i=[];for(let a=Math.floor((e-n)/r);a<=Math.floor((e+n)/r);a++)for(let o=Math.floor((t-n)/r);o<=Math.floor((t+n)/r);o++){let r=this.airportInCell(a,o);r&&r.x1>e-n&&r.x0<e+n&&r.z1>t-n&&r.z0<t+n&&i.push(r)}return i}nearestAirport(e,t){for(let n=1176;n<9408;n*=2){let r=this.airportsNear(e,t,n);if(!r.length)continue;let i=n=>Math.hypot((n.x0+n.x1)/2-e,(n.z0+n.z1)/2-t),a=r.reduce((e,t)=>i(t)<i(e)?t:e);return{...a,...this.airportLayout(a)}}return null}airportLayout(e){let{rect:t,point:n}=cp(null,null,null,e.x0,e.x1,e.z0,e.z1,e.front),r=e.front===`N`||e.front===`S`?e.x1-e.x0:e.z1-e.z0,i=e.front===`N`||e.front===`S`?e.z1-e.z0:e.x1-e.x0,[a,o,s,c]=t(r/2-4.5,r/2+4.5,lp.terminal[0]+1,lp.terminal[0]+6),[l,u]=n(r/2,lp.terminal[0]-12),[d,f,p,m]=t(10,r-10,lp.runway[0],lp.runway[1]);return{L:r,D:i,gate:{x0:a,x1:o,z0:s,z1:c},exit:{x:l,z:u,heading:{N:-Math.PI/2,S:Math.PI/2,W:Math.PI,E:0}[e.front]},runway:{x0:d,x1:f,z0:p,z1:m},centre:n(r/2,lp.terminal[0])}}heightAt(e,t){return this.theme===`tropical`?this.tropic.height(e,t):0}exits(e,t){let n=[];return this.hasRoad(1,e,t)&&n.push([1,0]),this.hasRoad(1,e-1,t)&&n.push([-1,0]),this.hasRoad(0,e,t)&&n.push([0,1]),this.hasRoad(0,e,t-1)&&n.push([0,-1]),n}nearestIntersection(e,t){let n=Math.round(e/84),r=Math.round(t/84),i=null;for(let a=0;a<=tp&&!i;a++)for(let o=n-a;o<=n+a;o++)for(let s=r-a;s<=r+a;s++){if(Math.max(Math.abs(o-n),Math.abs(s-r))!==a||!this.exits(o,s).length)continue;let c=Math.hypot(o*84-e,s*84-t);(!i||c<i.d)&&(i={d:c,x:o*84,z:s*84})}return i?{x:i.x,z:i.z}:{x:n*84,z:r*84}}update(e,t,n,r=2,i=0){let a=this.theme===`tropical`;this.ground.position.set(Math.round(e/20)*20,a?-40:0,Math.round(t/20)*20),a&&(this.water.mesh.position.set(Math.round(e/24)*24,-9,Math.round(t/24)*24),this.water.update(performance.now()/1e3)),n&&(this.occluder.uCam.value.copy(n),this.occluder.uCar.value.set(e,i+1,t));for(let n of this.chunks.values())for(let r of n.meshes)r.userData.hideNear&&(r.visible=Math.hypot(r.position.x-e,r.position.z-t)>r.userData.hideNear);let o=Math.floor(e/84),s=Math.floor(t/84),c=[];for(let e=-2;e<=Zf;e++)for(let t=-2;t<=Zf;t++){let n=`${o+e},${s+t}`;this.chunks.has(n)||c.push([e*e+t*t,o+e,s+t,n])}c.sort((e,t)=>e[0]-t[0]);for(let e=0;e<c.length;e++){let[t,n,i,a]=c[e];if(e>=r&&t>2)break;this.chunks.set(a,this.buildChunk(n,i))}for(let[e,t]of this.chunks)(Math.abs(t.i-o)>Qf||Math.abs(t.j-s)>Qf)&&this.dropChunk(e)}dropChunk(e){let t=this.chunks.get(e);if(t){for(let e of t.meshes)this.scene.remove(e),e.userData.shared||e.geometry.dispose();this.chunks.delete(e)}}buildChunk(e,t){if(this.theme===`tropical`)return this.buildTropicalChunk(e,t);let n=ip(rp(e,t,this.seed)),r=new sp,i=new sp,a=[],o=[],s=this.roadWidth(0,e),c=this.roadWidth(0,e+1),l=this.roadWidth(1,t),u=this.roadWidth(1,t+1),d=this.hasRoad(0,e,t),f=this.hasRoad(0,e+1,t),p=this.hasRoad(1,e,t),m=this.hasRoad(1,e,t+1),h=e*84,g=t*84,_=d?h+s/2:h,v=f?h+84-c/2:h+84,y=p?g+l/2:g,b=m?g+84-u/2:g+84,x=[];for(let[n,r]of[[e,t],[e+1,t],[e,t+1],[e+1,t+1]]){let e=this.roundabout(n,r);e&&x.push(e)}let S=(e,t,n,r)=>{for(let i of x){let a=n-(r?i.z:i.x);if(Math.abs(a)>=i.outer)continue;let o=Math.sqrt(i.outer*i.outer-a*a),s=r?i.x:i.z;s<(e+t)/2?e=Math.max(e,s+o):t=Math.min(t,s-o)}return[e,t]};if(x.length)for(let e=y;e<b-1e-6;e+=1){let t=Math.min(b,e+1),[n,i]=S(_,v,e,!0),[a,o]=S(_,v,t,!0);r.quad([n,.03,e],[i,.03,e],[o,.03,t],[a,.03,t],[0,1,0],q.sidewalk)}else r.rect(_,v,y,b,.03,q.sidewalk);let C=.35,w=(e,t)=>{let[n,i]=S(_,v,(e+t)/2,!0);r.rect(n,i,e,t,.04,q.curb)},T=(e,t)=>{let[n,i]=S(y,b,(e+t)/2,!1);r.rect(e,t,n,i,.04,q.curb)};p&&w(y,y+C),m&&w(b-C,b),d&&T(_,_+C),f&&T(v-C,v);let E=[],D=this.roundabout(e,t);D&&this.roundaboutIsland(n,r,i,E,D,e,t),this.roadMarkings(r,e,t,s,l,d,p);let O=e=>e?$f:1.2,k=_+O(d),A=v-O(f),j=y+O(p),M=b-O(m),ee=this.density(e,t),N=n(),P=[n,r,i,a,k,A,j,M,o],F=[],te=[],ne=[],re=[],ie=[],ae=this.gasStation(e,t),oe=this.tuneShop(e,t),se=[],ce=this.airportAt(e,t);ce?this.buildAirportPart(ce,r,i,a,h,g,F,se,ie):x.length?this.buildings(...P.slice(0,8),ee,x):oe?this.buildTuneShop(...P.slice(0,8),ee,oe,F,re,ie):N<.12?this.plaza(...P):N<.22?this.park(...P):N<.34?this.courtyard(...P.slice(0,8),ee):N<.34+(ee<.45?.18:.05)?this.industrial(...P):ae?this.buildGasStation(...P.slice(0,8),ee,ae,F,te,ne):ee>.5&&n()<.3?this.tower(...P.slice(0,8),ee):this.buildings(...P.slice(0,8),ee);let le=[[_,y,d&&p],[v,y,f&&p],[_,b,d&&m],[v,b,f&&m]];for(let[e,t,r]of le)if(r&&n()<.45){let n=e+(e===_?1.4:-1.4),r=t+(t===y?1.4:-1.4);if(x.some(e=>Math.hypot(n-e.x,r-e.z)<e.outer+3))continue;o.push([n,r])}let ue=this.streetLamps(_,v,y,b,{N:p,S:m,W:d,E:f},x);for(let[e,t]of F)ue.push({x:e,z:t,glowOnly:!0});for(let e of te)ue.push({...e,sign:!0});let de=[],fe=new G(r.build(),this.flatMat);if(fe.receiveShadow=!0,de.push(fe),i.pos.length){let e=new G(i.build(),this.buildingMat);e.castShadow=!0,e.receiveShadow=!0,de.push(e)}de.push(...ie);for(let e of de)this.scene.add(e);return{i:e,j:t,meshes:de,colliders:a,circles:E,cones:o,lamps:ue,pumps:ne,shops:re,airports:se}}buildTropicalChunk(e,t){let n=[],r=this.airportAt(e,t),i=r?(i,a)=>{let o=new sp,s=new sp,c=[];this.buildAirportPart(r,o,s,i,e*84,t*84,[],n,c);let l=new G(o.build(),this.flatMat);if(l.receiveShadow=!0,a.push(l),s.pos.length){let e=new G(s.build(),this.buildingMat);e.castShadow=e.receiveShadow=!0,a.push(e)}return a.push(...c),null}:null,{meshes:a,colliders:o,water:s}=this.tropic.buildChunk(e,t,i);for(let e of a)this.scene.add(e);return{i:e,j:t,meshes:a,colliders:o,circles:[],cones:[],lamps:[],pumps:[],shops:[],airports:n,water:s}}streetLamps(e,t,n,r,i,a){let o=[],s=(e,t,n,r)=>{a.some(n=>Math.hypot(e-n.x,t-n.z)<n.outer+4)||o.push({x:e,z:t,dx:n,dz:r})},c=(e,t)=>[e+(t-e)*.25,e+(t-e)*.75],l=.9;if(i.N)for(let r of c(e,t))s(r,n+l,0,-1);if(i.S)for(let n of c(e,t))s(n,r-l,0,1);if(i.W)for(let t of c(n,r))s(e+l,t,-1,0);if(i.E)for(let e of c(n,r))s(t-l,e,1,0);return o}roadMarkings(e,t,n,r,i,a,o){let s=t*84,c=n*84,l=.02,u=q.marking,d=(t,n,r,i,a,o)=>{let s=a>=30?[-.25,.25]:[0];for(let t of s)for(let a=n+2;a+3<r-2;a+=7)o?e.rect(i+t-.18,i+t+.18,a,a+3,l,u):e.rect(a,a+3,i+t-.18,i+t+.18,l,u)},f=this.roundabout(t,n),p=this.roundabout(t,n+1),m=this.roundabout(t+1,n),h=f?c+f.outer+4.5:c+i/2,g=p?c+84-p.outer-1:c+84-this.roadWidth(1,n+1)/2,_=f?s+f.outer+4.5:s+r/2,v=m?s+84-m.outer-1:s+84-this.roadWidth(0,t+1)/2;a&&d(`z`,h,g,s,r,!0),o&&d(`x`,_,v,c,i,!1);let y=(t,n,r,i,a)=>{let o=a?i-r:n-t,s=Math.floor(o/1.6);for(let o=0;o<s;o++){let s=(a?r:t)+o*1.6+.4;a?e.rect(t,n,s,s+.8,l,u):e.rect(s,s+.8,r,i,l,u)}},b=this.hasRoad(1,t-1,n)||this.hasRoad(1,t,n),x=this.hasRoad(0,t,n-1)||this.hasRoad(0,t,n),S=f?f.outer+1:i/2+.8,C=f?f.outer+1:r/2+.8;a&&b&&y(s-r/2+.6,s+r/2-.6,c+S,c+S+2.8,!1),o&&x&&y(s+C,s+C+2.8,c-i/2+.6,c+i/2-.6,!0)}roundaboutIsland(e,t,n,r,i,a,o){let{x:s,z:c,outer:l,island:u}=i,d=this.roadWidth(0,a),f=this.roadWidth(1,o),p=e=>{let t=Math.cos(e)*l,n=Math.sin(e)*l;return!!(Math.abs(n)<f/2&&this.hasRoad(1,t>0?a:a-1,o)||Math.abs(t)<d/2&&this.hasRoad(0,a,n>0?o:o-1))};for(let e=0;e<96;e++){let n=e/96*Math.PI*2,r=(e+1)/96*Math.PI*2;if(p((n+r)/2))continue;let i=(e,t)=>[s+Math.cos(t)*e,.04,c+Math.sin(t)*e];t.quad(i(l,n),i(l+.35,n),i(l+.35,r),i(l,r),[0,1,0],q.curb)}t.ring(s,c,0,u-.5,.06,q.grass,48),t.ring(s,c,u-.5,u,.07,q.curb,48);let m=Math.max(12,Math.round(Math.PI*2*u/2.2));for(let e=0;e<m;e++){let t=(e+.5)/m*Math.PI*2,r=s+Math.cos(t)*(u-.6),i=c+Math.sin(t)*(u-.6);n.box(r-.45,r+.45,0,.5,i-.45,i+.45,e%2?q.red:16513782)}let h=1+Math.floor(e()*4);for(let t=0;t<h;t++){let r=e()*Math.PI*2,i=t===0?0:e()*(u-3.5),a=s+Math.cos(r)*i,o=c+Math.sin(r)*i,l=2.4+e()*1.8;n.box(a-.3,a+.3,0,2.2,o-.3,o+.3,13617338),n.box(a-l/2,a+l/2,2.2,2.2+l*1.2,o-l/2,o+l/2,15005166)}r.push({x:s,z:c,r:u})}buildings(e,t,n,r,i,a,o,s,c,l=[]){let u=[];vp(e,i,a,o,s,u,0);for(let[i,a,o,s]of u){if(l.some(e=>yp(i,a,o,s,e.x,e.z,e.outer+$f)))continue;if(e()<.08){this.parkingLot(t,i,a,o,s);continue}let u=.8+e()*1.6,d=i+u,f=a-u,p=o+u,m=s-u;if(f-d<5||m-p<5)continue;let h=5+e()*e()*14+c*c*c*70*e(),g=hp[Math.floor(e()*hp.length)];n.box(d,f,0,h,p,m,g),r.push({x0:d,x1:f,z0:p,z1:m});let _=f-d,v=m-p;if(e()<.35&&h>12){let t=.15+e()*.15,r=h+4+e()*h*.5;n.box(d+_*t,f-_*t,h,r,p+v*t,m-v*t,g),this.roofBits(e,n,d+_*t,f-_*t,p+v*t,m-v*t,r)}else this.roofBits(e,n,d,f,p,m,h);e()<.18&&n.box(d-.12,f+.12,h-1.6,h-.8,p-.12,m+.12,q.red)}}courtyard(e,t,n,r,i,a,o,s,c){let l=9+e()*4;if(a-i<2*l+12||s-o<2*l+12)return this.buildings(e,t,n,r,i,a,o,s,c);let u=hp[Math.floor(e()*hp.length)],d=8+e()*10+c*16,f=8+e()*3,p=(t,i,a,o,s,c)=>{let l=d*(.85+e()*.3),p=[];if(c){let n=s?i-t:o-a,r=(s?t:a)+n*(.3+e()*.4)-f/2;s?p.push([t,r,a,o],[r+f,i,a,o]):p.push([t,i,a,r],[t,i,r+f,o])}else p.push([t,i,a,o]);for(let[t,i,a,o]of p)n.box(t,i,0,l,a,o,u),r.push({x0:t,x1:i,z0:a,z1:o}),this.roofBits(e,n,t,i,a,o,l)},m=[e()<.6,e()<.4,e()<.5,e()<.4];m.some(Boolean)||(m[0]=!0),p(i,a,o,o+l,!0,m[0]),p(i,a,s-l,s,!0,m[1]),p(i,i+l,o+l,s-l,!1,m[2]),p(a-l,a,o+l,s-l,!1,m[3]);let h=i+l,g=a-l,_=o+l,v=s-l,y=(h+g)/2,b=(_+v)/2;e()<.5?t.rect(h,g,_,v,.05,q.grass):(t.rect(h,g,_,v,.05,q.road),t.ring(y,b,6.5,7.1,.06,q.red,40)),n.box(y-1.6,y+1.6,0,.8,b-1.6,b+1.6,16513782),n.box(y-.5,y+.5,.8,2.2,b-.5,b+.5,q.red),r.push({x0:y-1.6,x1:y+1.6,z0:b-1.6,z1:b+1.6})}tower(e,t,n,r,i,a,o,s,c){let l=hp[Math.floor(e()*hp.length)],u=i+3,d=a-3,f=o+3,p=s-3,m=5+e()*3;n.box(u,d,0,m,f,p,l),r.push({x0:u,x1:d,z0:f,z1:p});let h=d-u,g=p-f,_=.42+e()*.18,v=u+h*(1-_)/2,y=d-h*(1-_)/2,b=f+g*(1-_)/2,x=p-g*(1-_)/2,S=m+45+e()*50+c*30;n.box(v,y,m,S,b,x,l);let C=(y-v)*.18;n.box(v-.15,y+.15,S-4,S-3,b-.15,x+.15,q.red),n.box(v+C,y-C,S,S+6+e()*6,b+C,x-C,l),this.roofBits(e,n,u,d,f,p,m)}industrial(e,t,n,r,i,a,o,s){t.rect(i,a,o,s,.05,q.road);let c=a-i>=s-o,l=[q.red,3650459,4157400,15764013,10134440,15328991],u=1+ +(e()<.5),d=14+e()*6;for(let t=0;t<u;t++){let l=6+e()*3,u,f,p,m;c?(u=i+2,f=a-2,p=t===0?o+2:s-2-d,m=p+d):(p=o+2,m=s-2,u=t===0?i+2:a-2-d,f=u+d),n.box(u,f,0,l,p,m,15131353,13815234),c?n.box(u,f,l,l+1.2,(p+m)/2-1.5,(p+m)/2+1.5,13815234):n.box((u+f)/2-1.5,(u+f)/2+1.5,l,l+1.2,p,m,13815234),r.push({x0:u,x1:f,z0:p,z1:m})}let f=(c?o:i)+2+d+4,p=u===2?(c?s:a)-2-d-4:(c?s:a)-3;if(p-f<8)return;let m=Math.floor((p-f)/9);for(let t=0;t<m;t++){let u=f+t*9+1;for(let t=(c?i:o)+4;t<(c?a:s)-10;t+=8+e()*6){if(e()<.3)continue;let i=6.1,a=2.5,o=1+Math.floor(e()*3),[s,d,f,p]=c?[t,t+i,u,u+a]:[u,u+a,t,t+i];for(let t=0;t<o;t++){let r=l[Math.floor(e()*l.length)];n.box(s,d,t*2.6,t*2.6+2.55,f,p,r)}r.push({x0:s,x1:d,z0:f,z1:p})}}}buildGasStation(e,t,n,r,i,a,o,s,c,l,u,d,f){let{alongX:p,L:m,D:h,rect:g,ground:_,block:v,point:y}=cp(t,n,r,i,a,o,s,l),b=Math.min(38,h);_(0,m,0,b,.05,q.road),_(4,m-4,-3.5,0,.05,q.road);let x=Math.min(28,m-14),S=(m-x)/2,C=Math.max(2,Math.floor(x/8));for(let e=0;e<C;e++){let t=S+x*(e+.5)/C;v(t-.7,t+.7,0,.25,9,16,16513782);let[n,r,i,a]=g(t-.7,t+.7,9,16);f.push({x0:n,x1:r,z0:i,z1:a,blown:!1});for(let e of[10.6,13.8])v(t-.4,t+.4,.25,1.9,e,e+.6,q.red,16513782,!1),v(t-.42,t+.42,1.2,1.6,e-.02,e+.62,2765632,2765632,!1);u.push(y(t,25/2))}let w=Math.min(20,m*.4),T=e()<.5?3:m-3-w,E=T+w,D=b-12,O=b-2;if(D>25){v(T,E,0,4.6,D,O,16513782),v(T-.1,E+.1,3.6,4.3,D-.1,O+.1,q.red,q.red,!1),v(T+1.5,E-1.5,.3,2.9,D-.06,D,2765632,2765632,!1);let e=T<m/2?E+3:3,t=T<m/2?m-3:T-3;for(let n=e;n+.15<t;n+=3)_(n,n+.15,O-5,O,.06,q.marking)}let k=T<m/2?m-2.5:2.5;v(k-.2,k+.2,0,6.4,1.3,1.7,3817288),v(k-1.3,k+1.3,6.4,9.2,1.25,1.75,16513782,q.red,!1),v(k-1.32,k+1.32,8.4,9.2,1.23,1.77,q.red,q.red,!1);let[A,j]=y(k,1.5);if(d.push({x:A,z:j,alongX:p}),h-b>14){let[i,a,o,s]=g(0,m,b+1,h);this.buildings(e,t,n,r,i,a,o,s,c)}}buildTuneShop(e,t,n,r,i,a,o,s,c,l,u,d,f){let{alongX:p,L:m,D:h,rect:g,ground:_,block:v,point:y}=cp(t,n,r,i,a,o,s,l),b=Math.min(30,m-8),x=(m-b)/2,S=x+b,C=Math.min(36,h-1),w=(m-8)/2,T=w+8,E=7.5,D=4.6;_(0,m,0,18,.05,q.road),_(w-4,T+4,-3.5,0,.05,q.road);for(let e=2;e<12;e+=3)_(w+2.5,T-2.5,e,e+1.2,.06,e%2?q.red:q.marking);_(w,T,12.8,14,.06,q.red);let O=2764598,k=3817544;v(x,w,0,E,14,C,O,k),v(T,S,0,E,14,C,O,k),v(w,T,D,E,14,C,O,k,!1),v(w,T,0,E,19,C,1382428,k),_(w,T,14,19,.07,16765498),v(x-.1,S+.1,6.1,6.9,13.88,14,q.red,q.red,!1),v(w-.6,w,0,D,13.6,14,16513782,16513782,!1),v(T,T+.6,0,D,13.6,14,16513782,16513782,!1),u.push(y(m/2,11),y(x+3,10),y(S-3,10));let[A,j]=y(m/2,20),M=new G(up,pp());M.userData.shared=!0,M.userData.hideNear=22,M.position.set(A,7.55,j),M.rotation.y=Ot.degToRad(28),f.push(M);let[ee,N,P,F]=g(w+.5,T-.5,15,19),[te,ne]=y(m/2,6);if(d.push({x0:ee,x1:N,z0:P,z1:F,exit:{x:te,z:ne,heading:{N:-Math.PI/2,S:Math.PI/2,W:Math.PI,E:0}[l]}}),h-C>14){let[i,a,o,s]=g(0,m,C+1,h);this.buildings(e,t,n,r,i,a,o,s,c)}}buildAirportPart(e,t,n,r,i,a,o,s,c){let{rect:l,point:u}=cp(null,null,null,e.x0,e.x1,e.z0,e.z1,e.front),d=this.airportLayout(e),{L:f,D:p}=d,m=i,h=i+84,g=a,_=a+84,v=(e,t,n,r)=>{let[i,a,o,s]=l(e,t,n,r),c=[Math.max(i,m),Math.min(a,h),Math.max(o,g),Math.min(s,_)];return c[0]<c[1]&&c[2]<c[3]?c:null},y=(e,t)=>{let[n,r]=u(e,t);return n>=m&&n<h&&r>=g&&r<_},b=(e,n,r,i,a,o)=>{let s=v(e,n,r,i);s&&t.rect(s[0],s[1],s[2],s[3],a,o)},x=(e,t,i,a,o,s,c,l=c,u=!0)=>{let d=v(e,t,o,s);d&&(n.box(d[0],d[1],i,a,d[2],d[3],c,l),u&&r.push({x0:d[0],x1:d[1],z0:d[2],z1:d[3]}))},[S,C]=lp.terminal,[w]=lp.fence,[T,E]=lp.apron,[D,O]=lp.taxiway,[k,A]=lp.runway,j=2765632,M=16513782;b(0,f,0,S,.05,q.road);for(let e=6;e<f*.22;e+=3)b(e,e+.15,4,10,.06,q.marking);for(let e=f*.78;e<f-6;e+=3)b(e,e+.15,4,10,.06,q.marking);for(let e=6;e<f*.22;e+=3)b(e,e+.15,S-12,S-6,.06,q.marking);for(let e=f*.78;e<f-6;e+=3)b(e,e+.15,S-12,S-6,.06,q.marking);for(let e=f*.25;e<f*.75;e+=6)b(e,e+3,S-18,S-17.8,.06,q.marking);for(let e=S-16;e<S-2;e+=3)b(f/2-2,f/2+2,e,e+1.2,.06,e%2?q.red:q.marking);b(f/2-4.5,f/2+4.5,S-1.2,S,.06,q.red);let ee=f*.24,N=f*.76,P=f/2-9/2,F=f/2+9/2;x(ee,P,0,13,S,C,M,14473164),x(F,N,0,13,S,C,M,14473164),x(P,F,5.5,13,S,C,M,14473164,!1),x(P,F,0,13,S+6,C,1382428,14473164),b(P,F,S,S+6,.07,16765498),x(ee+1,P-1,1,8,S-.1,S,j,j,!1),x(F+1,N-1,1,8,S-.1,S,j,j,!1),x(ee-.1,N+.1,9.4,10.4,S-.15,S,q.red,q.red,!1),x(P-.7,P,0,5.5,S-.5,S,M,M,!1),x(F,F+.7,0,5.5,S-.5,S,M,M,!1);for(let e of[f*.32,f/2,f*.68]){let[t,n]=u(e,S-6);y(e,S-6)&&o.push([t,n])}for(let e of lp.stands.map(e=>f*e))x(e-1.4,e+1.4,3,5.6,C,T+6,15001572,12567746,!1);let te=f*.86;x(te-3.5,te+3.5,0,30,S+6,S+13,M,M),x(te-6,te+6,30,35,S+3.5,S+15.5,j,3817544,!1),x(te-6.5,te+6.5,35,36,S+3,S+16,q.red,q.red,!1),x(0,ee,0,2.4,w,w+.4,10134438,10134438),x(N,f,0,2.4,w,w+.4,10134438,10134438),b(0,f,C,p,.04,q.grass),b(4,f-4,T,E,.05,14277848);for(let e of lp.stands.map(e=>f*e))b(e-.2,e+.2,T+2,E-4,.06,16765498);b(4,f-4,D,O,.05,q.road);for(let e=8;e<f-8;e+=10)b(e,e+6,(D+O)/2-.2,(D+O)/2+.2,.06,16765498);b(f*.1,f*.1+12,E,D,.05,q.road),b(f*.9-12,f*.9,E,D,.05,q.road),b(10,22,O,k,.05,q.road),b(f-22,f-10,O,k,.05,q.road),b(10,f-10,k,A,.05,2369067),b(10,f-10,k+1,k+1.6,.06,q.marking),b(10,f-10,A-1.6,A-1,.06,q.marking);for(let e=40;e<f-40;e+=16)b(e,e+9,(k+A)/2-.3,(k+A)/2+.3,.06,q.marking);for(let e of[14,f-30])for(let t=0;t<8;t++){let n=k+4+t*((A-k-8)/8);b(e,e+16,n,n+1.6,.06,q.marking)}let ne={N:-Math.PI/2,S:Math.PI/2,W:Math.PI,E:0}[e.front];if(lp.stands.forEach((e,t)=>{let n=f*e,i=T+22;if(!y(n,i))return;let[a,o]=u(n,i),s=new G(kf(),lf());s.userData.shared=!0,s.position.set(a,0,o),s.rotation.y=-ne,s.castShadow=s.receiveShadow=!0,c.push(s);let[d,p,m,h]=l(n-2,n+2,i-16,i+16);r.push({x0:d,x1:p,z0:m,z1:h})}),y(f/2,(S+C)/2)){let[e,t]=u(f/2,(S+C)/2),n=new G(dp,mp(`✈ AIRPORT`));n.userData.shared=!0,n.userData.hideNear=70,n.position.set(e,13.05,t),n.rotation.y=Ot.degToRad(28),c.push(n)}y(f/2,S+3)&&s.push({...d.gate,exit:d.exit,key:e.key})}roofBits(e,t,n,r,i,a,o){let s=Math.floor(e()*3);for(let c=0;c<s;c++){let s=1.5+e()*3,c=n+s+e()*Math.max(.1,r-n-2*s),l=i+s+e()*Math.max(.1,a-i-2*s),u=e()<.2?q.red:gp;t.box(c-s/2,c+s/2,o,o+1+e()*1.5,l-s/2,l+s/2,u)}}parkingLot(e,t,n,r,i){e.rect(t+.5,n-.5,r+.5,i-.5,.05,q.road);let a=n-t>i-r;for(let o=(a?t:r)+2;o<(a?n:i)-2;o+=3)a?e.rect(o,o+.15,r+1,r+6,.06,q.marking):e.rect(t+1,t+6,o,o+.15,.06,q.marking)}plaza(e,t,n,r,i,a,o,s,c){t.rect(i,a,o,s,.05,q.road);let l=(i+a)/2,u=(o+s)/2,d=Math.min(a-i,s-o)*(.2+e()*.07);t.ring(l,u,d-.35,d+.35,.06,q.red,56),t.ring(l,u,0,1.2,.06,q.red,20);let f=7+e()*4,p=e()<.5?i+3:a-3-f,m=e()<.5?o+3:s-3-f,h=.4;if(t.rect(p,p+f,m,m+h,.06,q.red),t.rect(p,p+f,m+f-h,m+f,.06,q.red),t.rect(p,p+h,m,m+f,.06,q.red),t.rect(p+f-h,p+f,m,m+f,.06,q.red),e()<.6){let t=2.5+e()*1.5;for(let e=0;e<14;e++){let r=e/14*Math.PI*2,i=l+Math.cos(r)*t*.7,a=u+Math.sin(r)*t*.7;n.box(i-t*.35,i+t*.35,0,.9,a-t*.35,a+t*.35,q.red)}n.box(l-t*.75,l+t*.75,0,.95,u-t*.75,u+t*.75,16513782),r.push({x0:l-t,x1:l+t,z0:u-t,z1:u+t})}let g=2+Math.floor(e()*4);for(let t=0;t<g;t++)c.push([i+4+e()*(a-i-8),o+4+e()*(s-o-8)]);if(e()<.75){let t=e()<.5,n=t?e()<.5?o+6:s-6:e()<.5?i+6:a-6,r=(t?i:o)+8,l=(t?a:s)-8;for(let e=r;e<=l;e+=7)c.push(t?[e,n]:[n,e])}}park(e,t,n,r,i,a,o,s){t.rect(i,a,o,s,.05,q.grass);let c=6+Math.floor(e()*10);for(let t=0;t<c;t++){let t=i+3+e()*(a-i-6),c=o+3+e()*(s-o-6),l=2.2+e()*1.8;n.box(t-.3,t+.3,0,2.2,c-.3,c+.3,13617338),n.box(t-l/2,t+l/2,2.2,2.2+l*1.2,c-l/2,c+l/2,15005166),r.push({x0:t-.45,x1:t+.45,z0:c-.45,z1:c+.45})}}lineClear(e,t,n,r,i=.4){let a=Math.ceil(Math.hypot(n-e,r-t)/2.5);for(let o=1;o<a;o++){let s=e+(n-e)*o/a,c=t+(r-t)*o/a,l=this.roundabout(Math.round(s/84),Math.round(c/84));if(l&&Math.hypot(s-l.x,c-l.z)<l.island+i)return!1;let u=this.chunks.get(`${Math.floor(s/84)},${Math.floor(c/84)}`);if(u){for(let e of u.colliders)if(s>e.x0-i&&s<e.x1+i&&c>e.z0-i&&c<e.z1+i)return!1}}return!0}collide(e){let t=Math.floor(e.x/84),n=Math.floor(e.y/84),r=0,i=e.t.halfLength+.5;for(let a=-1;a<=1;a++)for(let o=-1;o<=1;o++){let s=this.chunks.get(`${t+a},${n+o}`);if(s){for(let t of s.colliders)e.x+i<t.x0||e.x-i>t.x1||e.y+i<t.z0||e.y-i>t.z1||(r=Math.max(r,xp(e,t)));for(let t of s.circles)Math.hypot(e.x-t.x,e.y-t.z)>t.r+i||(r=Math.max(r,bp(e,t)))}}return r}};function vp(e,t,n,r,i,a,o){let s=n-t,c=i-r,l=26+e()*16;if(o>5||s<l&&c<l){a.push([t,n,r,i]);return}let u=.35+e()*.3;if(s>=c){let c=t+s*u;vp(e,t,c,r,i,a,o+1),vp(e,c,n,r,i,a,o+1)}else{let s=r+c*u;vp(e,t,n,r,s,a,o+1),vp(e,t,n,s,i,a,o+1)}}function yp(e,t,n,r,i,a,o){let s=Math.max(e-i,0,i-t),c=Math.max(n-a,0,a-r);return s*s+c*c<o*o}function bp(e,t){let n=e.t,r=Math.cos(e.heading),i=Math.sin(e.heading),a=t.x-e.x,o=t.z-e.y,s=a*r+o*i,c=-a*i+o*r,l=Math.max(-n.halfLength,Math.min(n.halfLength,s)),u=Math.max(-n.halfWidth,Math.min(n.halfWidth,c)),d=e.x+l*r-u*i,f=e.y+l*i+u*r,p=d-t.x,m=f-t.z,h=Math.hypot(p,m);return h>=t.r?0:h<1e-6?(p=e.x-t.x,m=e.y-t.z,h=Math.hypot(p,m)||1,e.applyContact(d,f,p/h,m/h,t.r)):e.applyContact(d,f,p/h,m/h,t.r-h)}function xp(e,t){let n=0;for(let r of e.corners()){if(r.x<=t.x0||r.x>=t.x1||r.y<=t.z0||r.y>=t.z1)continue;let i=[[r.x-t.x0,-1,0],[t.x1-r.x,1,0],[r.y-t.z0,0,-1],[t.z1-r.y,0,1]];i.sort((e,t)=>e[0]-t[0]);let[a,o,s]=i[0];n=Math.max(n,e.applyContact(r.x,r.y,o,s,a))}let r=e.t;for(let[i,a]of[[t.x0,t.z0],[t.x1,t.z0],[t.x0,t.z1],[t.x1,t.z1]]){let t=Math.cos(e.heading),o=Math.sin(e.heading),s=i-e.x,c=a-e.y,l=s*t+c*o,u=-s*o+c*t;if(Math.abs(l)>=r.halfLength||Math.abs(u)>=r.halfWidth)continue;let d=r.halfLength-Math.abs(l),f=r.halfWidth-Math.abs(u),p=0,m=0,h;d<f?(p=-Math.sign(l),h=d):(m=-Math.sign(u),h=f);let g=p*t-m*o,_=p*o+m*t;n=Math.max(n,e.applyContact(i,a,g,_,h))}return n}function Sp(){let e=new No({vertexColors:!0}),t={uCam:{value:new H},uCar:{value:new H},uRadius:{value:13}};return e.userData.uniforms=t,e.onBeforeCompile=e=>{Object.assign(e.uniforms,t),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
varying vec3 vOccWorld;`).replace(`#include <project_vertex>`,`#include <project_vertex>
vOccWorld = (modelMatrix * vec4(transformed, 1.0)).xyz;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
        varying vec3 vOccWorld;
        uniform vec3 uCam;
        uniform vec3 uCar;
        uniform float uRadius;
        float occBayer(vec2 p) {
          ivec2 q = ivec2(mod(p, 4.0));
          int i = q.x + q.y * 4;
          float m[16] = float[16](0.,8.,2.,10.,12.,4.,14.,6.,3.,11.,1.,9.,15.,7.,13.,5.);
          return (m[i] + 0.5) / 16.0;
        }`).replace(`void main() {`,`void main() {
        {
          vec3 ab = uCar - uCam;
          float t = dot(vOccWorld - uCam, ab) / dot(ab, ab);
          if (t > 0.0 && t < 1.0) {
            float d = length(vOccWorld - (uCam + ab * t));
            float fade = (1.0 - smoothstep(uRadius * 0.45, uRadius, d)) * 0.93;
            if (occBayer(gl_FragCoord.xy) < fade) discard;
          }
        }`)},e}var Cp=Od.filter(e=>e.traffic!==!1),wp=90,Tp=280,Ep=[15741485,4157400,15909424,2763827,15328991,3650459,15764013,9067478],Dp=(e,t)=>[-t,e],Op=e=>Math.atan2(Math.sin(e),Math.cos(e)),kp=(e,t,n)=>e<t?t:e>n?n:e;function Ap(e,t,n){let r=Math.cos(n.heading)*1.6,i=Math.sin(n.heading)*1.6,a=t.heightAt(n.x,n.y),o=t.theme===`tropical`?Math.atan2(t.heightAt(n.x+r,n.y+i)-t.heightAt(n.x-r,n.y-i),3.2):0;e.position.set(n.x,a,n.y),e.rotation.order=`YXZ`,e.rotation.set(0,-n.heading,o)}var jp=class{constructor(e,t,n,r,i,a,o,s){this.city=s,this.car=new Td({mass:1250}),this.dir=r,this.lineCoord=i,this.width=a,this.cruise=9+Math.random()*6,this.turnSpeed=6.5,this.ring=null,this.setInter(o),this.dazed=0,this.stuck=0,this.car.reset(t,n,Math.atan2(r[1],r[0]));let c=this.cruise*.8;this.car.vx=r[0]*c,this.car.vy=r[1]*c,this.paint=Ep[Math.floor(Math.random()*Ep.length)],this.model=Ld({type:Cp[Math.floor(Math.random()*Cp.length)].id,bodyColor:this.paint}),e.add(this.model.root),this.rot=0,this.input={throttle:0,brake:0,handbrake:0,steer:0}}setInter(e){this.inter=e,this.interRa=this.city.roundabout(Math.round(e[0]/84),Math.round(e[1]/84)),this.plan=this.pickTurn()}pickTurn(){let e=this.city.exits(Math.round(this.inter[0]/84),Math.round(this.inter[1]/84)),[t,n]=this.dir,[r,i]=Dp(t,n),a=(t,n)=>e.some(e=>e[0]===t&&e[1]===n),o=[];if(a(t,n)&&o.push([`S`,.55]),a(-r,-i)&&o.push([`L`,.23]),a(r,i)&&o.push([`R`,.22]),this.interRa&&o.push([`U`,.05]),!o.length)return`S`;let s=Math.random()*o.reduce((e,t)=>e+t[1],0);for(let[e,t]of o)if((s-=t)<=0)return e;return o[0][0]}laneOffset(){return this.width/4}laneOrigin(){let[e,t]=Dp(...this.dir),n=this.laneOffset();return this.dir[0]===0?[this.lineCoord+e*n,t*n]:[e*n,this.lineCoord+t*n]}distToInter(){let e=this.car;return(this.inter[0]-e.x)*this.dir[0]+(this.inter[1]-e.y)*this.dir[1]}crossWidth(){return this.dir[0]===0?this.city.roadWidth(1,Math.round(this.inter[1]/84)):this.city.roadWidth(0,Math.round(this.inter[0]/84))}advancePlan(){let e=this.distToInter(),t=this.crossWidth();if(this.ring)return this.advanceRing();if(this.interRa){e<this.interRa.outer+1.5&&this.enterRing();return}if(this.plan===`S`){e<-t/2&&this.setInter([this.inter[0]+this.dir[0]*84,this.inter[1]+this.dir[1]*84]);return}let[n,r]=Dp(...this.dir),i=this.plan===`R`?[n,r]:[-n,-r],[a,o]=Dp(...i),s=(a*this.dir[0]+o*this.dir[1])*(t/4),c=this.car.speed;e+s<3+c*.35&&(this.dir=i,this.lineCoord=i[0]===0?this.inter[0]:this.inter[1],this.width=t,this.setInter([this.inter[0]+i[0]*84,this.inter[1]+i[1]*84]))}ringAngle(){return Math.atan2(this.car.y-this.interRa.z,this.car.x-this.interRa.x)}enterRing(){let[e,t]=this.dir,[n,r]=Dp(e,t),i={S:[e,t],R:[n,r],L:[-n,-r],U:[-e,-t]}[this.plan],a=Math.atan2(i[0],-i[1])-Math.PI/2,o=this.ringAngle(),s=((o-a)%(Math.PI*2)+Math.PI*2)%(Math.PI*2);s<.6&&(s+=Math.PI*2),this.ring={exit:i,left:s,last:o}}advanceRing(){let e=this.ringAngle();if(this.ring.left-=Op(this.ring.last-e),this.ring.last=e,this.ring.left>.45)return;let t=this.ring.exit,[n,r]=this.inter;this.dir=t,this.lineCoord=t[0]===0?n:r,this.width=t[0]===0?this.city.roadWidth(0,Math.round(n/84)):this.city.roadWidth(1,Math.round(r/84)),this.ring=null,this.setInter([n+t[0]*84,r+t[1]*84])}think(e,t){let n=this.car;this.advancePlan();let r,i,a=this.interRa;if(this.ring){let e=this.ringAngle()-(4+n.speed*.4)/a.lane;r=a.x+Math.cos(e)*a.lane,i=a.z+Math.sin(e)*a.lane}else{let[e,t]=this.laneOrigin(),a=(n.x-e)*this.dir[0]+(n.y-t)*this.dir[1],o=5+n.speed*.55;r=e+this.dir[0]*(a+o),i=t+this.dir[1]*(a+o)}let o=Op(Math.atan2(i-n.y,r-n.x)-n.heading),s=kp(o*2.4,-1,1),c=this.cruise,l=this.distToInter();a?(this.ring||l<a.outer+22)&&(c=Math.min(c,7)):this.plan!==`S`&&l>-5&&l<28&&(c=Math.min(c,this.turnSpeed)),Math.abs(o)>.6&&(c=Math.min(c,5));let u=[Math.cos(n.heading),Math.sin(n.heading)],d=(e,t)=>{let r=e.x-n.x,i=e.y-n.y,o=r*u[0]+i*u[1],s=-r*u[1]+i*u[0];if(o>0&&o<22&&Math.abs(s)<2.6){let e=o-5;c=Math.min(c,e<2?0:Math.max(0,e*.7))}let d=Math.abs(e.vx*this.dir[0]+e.vy*this.dir[1]),f=Math.abs(-e.vx*this.dir[1]+e.vy*this.dir[0]);if(a&&!this.ring&&!t&&l>a.outer&&l<a.outer+12){let t=e.x-a.x,r=e.y-a.z,i=Math.hypot(t,r);if(i>a.island&&i<a.outer+1){let e=Math.atan2(n.y-a.z,n.x-a.x),i=Op(Math.atan2(r,t)-e);i>-.25&&i<1.7&&(c=Math.min(c,Math.max(0,(l-a.outer-2)*.6)))}}if(!a&&!t&&l>0&&l<30&&f>d){let t=this.inter[0]-e.x,n=this.inter[1]-e.y,r=Math.hypot(t,n),i=Math.abs(t)<this.crossWidth()/2+1&&Math.abs(n)<this.width/2+1,a=t*e.vx+n*e.vy>0&&r<l;if(i||a){let e=l-this.crossWidth()/2-3;c=Math.min(c,Math.max(0,e*.6))}}};for(let t of e)t!==this&&d(t.car,!1);if(t&&d(t,!0),this.dazed>0){this.input.throttle=0,this.input.brake=0,this.input.steer=0;return}let f=n.localVx;this.input.steer=s,this.input.throttle=f<c?kp((c-f)*.6,.15,.8):0,this.input.brake=f>c+.5&&f>1.5?kp((f-c)*.35,0,1):0,Math.abs(o)>2&&n.speed<1&&(this.input.throttle=0,this.input.brake=.6,this.input.steer=-s)}step(e){this.dazed>0&&(this.dazed-=e),this.car.step(e,this.input)}render(e){let t=this.car;Ap(this.model.root,this.city,t),this.rot+=t.localVx/.33*e,this.model.update(e,t.steer,this.rot,this.rot,0,0)}dispose(e){e.remove(this.model.root),this.model.dispose()}},Mp=class{constructor(e,t){this.scene=e,this.city=t,this.cars=[],this.count=24,this.thinkAcc=0}clear(){for(let e of this.cars)e.dispose(this.scene);this.cars=[]}manage(e,t){for(let n=this.cars.length-1;n>=0;n--){let r=this.cars[n],i=Math.hypot(r.car.x-e,r.car.y-t);(i>Tp||r.stuck>8&&i>wp)&&(r.dispose(this.scene),this.cars.splice(n,1))}let n=0;for(;this.cars.length<this.count&&n++<8;)this.trySpawn(e,t);for(;this.cars.length>this.count;)this.cars.pop().dispose(this.scene)}trySpawn(e,t){let n=Math.random()*Math.PI*2,r=wp+Math.random()*120,i=e+Math.cos(n)*r,a=t+Math.sin(n)*r,o=Math.random()<.5,s=this.city,c,l,u,d,f;if(o){let e=Math.round(a/84);d=e*84,f=s.roadWidth(1,e),u=Math.random()<.5?[1,0]:[-1,0],c=i,l=d+Dp(...u)[1]*(f/4)}else{let e=Math.round(i/84);d=e*84,f=s.roadWidth(0,e),u=Math.random()<.5?[0,1]:[0,-1],l=a,c=d+Dp(...u)[0]*(f/4)}if(o?!s.hasRoad(1,Math.floor(c/84),Math.round(a/84)):!s.hasRoad(0,Math.round(i/84),Math.floor(l/84)))return;let p=((o?c:l)%84+84)%84;if(p<26||p>58||Math.hypot(c-e,l-t)<wp)return;for(let e of this.cars)if(Math.hypot(e.car.x-c,e.car.y-l)<14)return;let m=o?u[0]>0?Math.floor(c/84)+1:Math.ceil(c/84)-1:u[1]>0?Math.floor(l/84)+1:Math.ceil(l/84)-1,h=o?[m*84,d]:[d,m*84];this.cars.push(new jp(this.scene,c,l,u,d,f,h,s))}step(e,t){let n=0;this.thinkAcc+=e;let r=this.thinkAcc>=1/30;r&&(this.thinkAcc=0);for(let n of this.cars)r&&n.think(this.cars,t),n.step(e),this.city.collide(n.car)>2&&(n.dazed=Math.max(n.dazed,.8));let i=this.cars.length;for(let e=0;e<i;e++){let r=this.cars[e];for(let t=e+1;t<i;t++){let e=this.cars[t];Math.abs(r.car.x-e.car.x)>5||Math.abs(r.car.y-e.car.y)>5||Pp(r.car,e.car)>2&&(r.dazed=Math.max(r.dazed,1.2),e.dazed=Math.max(e.dazed,1.2))}if(t&&Math.abs(r.car.x-t.x)<5&&Math.abs(r.car.y-t.y)<5){let e=Pp(t,r.car);e>1&&(r.dazed=Math.max(r.dazed,1.5+Math.random())),n=Math.max(n,e)}}if(r)for(let e of this.cars)e.stuck=e.car.speed<.5?e.stuck+1/30:0;return n}render(e){for(let t of this.cars)t.render(e)}};function Np(e){let t=e.t,n=Math.cos(e.heading),r=Math.sin(e.heading),i=[];for(let[a,o]of[[t.halfLength,-t.halfWidth],[t.halfLength,t.halfWidth],[-t.halfLength,t.halfWidth],[-t.halfLength,-t.halfWidth]])i.push([e.x+a*n-o*r,e.y+a*r+o*n]);return i}function Pp(e,t){let n=Math.cos(e.heading),r=Math.sin(e.heading),i=Math.cos(t.heading),a=Math.sin(t.heading),o=t.x-e.x,s=t.y-e.y,c=1/0,l=0,u=0;for(let[d,f]of[[n,r],[-r,n],[i,a],[-a,i]]){let p=e.t.halfLength*Math.abs(n*d+r*f)+e.t.halfWidth*Math.abs(-r*d+n*f),m=t.t.halfLength*Math.abs(i*d+a*f)+t.t.halfWidth*Math.abs(-a*d+i*f),h=o*d+s*f,g=p+m-Math.abs(h);if(g<=0)return 0;g<c&&(c=g,l=h>0?-d:d,u=h>0?-f:f)}let d=(e,t,n)=>{let r=-1/0,i=0,a=0,o=0;for(let[s,c]of Np(e)){let e=s*t+c*n;e>r+.001?[r,i,a,o]=[e,s,c,1]:e>r-.001&&([i,a,o]=[i+s,a+c,o+1])}return[i/o,a/o]},[f,p]=d(e,-l,-u),[m,h]=d(t,l,u);return Fp(e,t,(f+m)/2,(p+h)/2,l,u,c)}function Fp(e,t,n,r,i,a,o){let s=e.t.mass,c=t.t.mass,l=e.inertia,u=t.inertia,d=s+c;e.x+=i*o*(c/d),e.y+=a*o*(c/d),t.x-=i*o*(s/d),t.y-=a*o*(s/d);let f=n-e.x,p=r-e.y,m=n-t.x,h=r-t.y,g=e.vx-e.omega*p,_=e.vy+e.omega*f,v=t.vx-t.omega*h,y=t.vy+t.omega*m,b=g-v,x=_-y,S=b*i+x*a;if(S>=0)return 0;let C=f*a-p*i,w=m*a-h*i,T=-1.25*S/(1/s+1/c+C*C/l+w*w/u);e.vx+=T*i/s,e.vy+=T*a/s,e.omega+=C*T/l,t.vx-=T*i/c,t.vy-=T*a/c,t.omega-=w*T/u;let E=-a,D=i,O=b*E+x*D,k=f*D-p*E,A=m*D-h*E,j=-O/(1/s+1/c+k*k/l+A*A/u),M=.3*T;return j=kp(j,-M,M),e.vx+=j*E/s,e.vy+=j*D/s,e.omega+=k*j/l,t.vx-=j*E/c,t.vy-=j*D/c,t.omega-=A*j/u,-S}var Ip={bustImpact:9,pinSpeed:3,pinRange:6.5,pinTime:2,farDist:70,farTime:1.5,dispatchEvery:3,backupEvery:5,despawn:220,headStart:1.5,heatEvery:30,sightRange:80,catchUp:.9},Lp=e=>Math.atan2(Math.sin(e),Math.cos(e)),Rp=(e,t,n)=>e<t?t:e>n?n:e,zp=(e,t)=>`${e},${t}`;function Bp(e,t,n,r,i){let a=Math.round(t/84),o=Math.round(n/84),s=Math.abs(t-a*84)<e.roadWidth(0,a)/2+2,c=Math.abs(n-o*84)<e.roadWidth(1,o)/2+2;return s&&c?[a,o]:s?[a,i>=0?Math.floor(n/84)+1:Math.ceil(n/84)-1]:c?[r>=0?Math.floor(t/84)+1:Math.ceil(t/84)-1,o]:[a,o]}function Vp(e,t,n,r){let i=new Map([[zp(t,n),0]]),a=[[t,n]];for(let o=0;o<a.length;o++){let[s,c]=a[o],l=i.get(zp(s,c));for(let[o,u]of e.exits(s,c)){let e=s+o,d=c+u;if(Math.abs(e-t)>r||Math.abs(d-n)>r)continue;let f=zp(e,d);i.has(f)||(i.set(f,l+1),a.push([e,d]))}}return i}function Hp(e,t,n){let r=t.speed>2?t.vx:Math.cos(t.heading),i=t.speed>2?t.vy:Math.sin(t.heading),[a,o]=Bp(e,t.x,t.y,r,i),s=Math.abs(r)>Math.abs(i)?[Math.sign(r),0]:[0,Math.sign(i)];for(let t=0;t<n&&e.exits(a,o).some(e=>e[0]===s[0]&&e[1]===s[1]);t++)a+=s[0],o+=s[1];return[a,o]}function Up(e,t,n,r){let i=[t];for(let t=0;t<n.length;t++){let[a,o]=n[t],s=a*84,c=o*84,l=e.roundabout(a,o);if(!l){i.push([s,c]);continue}let u=i[i.length-1],d=t+1<n.length?[n[t+1][0]*84,n[t+1][1]*84]:r,f=Math.atan2(u[1]-c,u[0]-s),p=d?Lp(Math.atan2(d[1]-c,d[0]-s)-f):0;Math.abs(p)>Math.PI-.3&&(p=-Math.abs(p));let m=Math.max(1,Math.ceil(Math.abs(p)/.45));for(let e=0;e<=m;e++){let t=f+p*e/m;i.push([s+Math.cos(t)*l.lane,c+Math.sin(t)*l.lane])}}return r&&i.push(r),i}function Wp(e,t,n,r){let i=0,a=0,o=1/0;for(let r=0;r<Math.min(e.length-1,4);r++){let[s,c]=e[r],[l,u]=e[r+1],d=l-s,f=u-c,p=d*d+f*f||1,m=Rp(((t-s)*d+(n-c)*f)/p,0,1),h=Math.hypot(s+d*m-t,c+f*m-n);h<o&&(o=h,i=r,a=m)}let[s,c]=[e[i][0]+(e[i+1][0]-e[i][0])*a,e[i][1]+(e[i+1][1]-e[i][1])*a],l=r,u=i,d=e[e.length-1];for(;u<e.length-1;){let[t,n]=e[u+1],r=Math.hypot(t-s,n-c);if(r>=l){d=[s+(t-s)*l/r,c+(n-c)*l/r];break}l-=r,[s,c]=[t,n],u++}let f=60,p=Math.hypot(e[i+1][0]-t,e[i+1][1]-n);for(let t=i+1;t<e.length-1&&p<90;t++){let[n,r]=e[t-1],[i,a]=e[t],[o,s]=e[t+1],c=Math.hypot(o-i,s-a),l=Math.abs(Lp(Math.atan2(s-a,o-i)-Math.atan2(a-r,i-n)));if(l>.3){let e=Rp(c/(2*Math.tan(l/2)),8,18),t=Math.sqrt(13*e);f=Math.min(f,Math.sqrt(t*t+16*Math.max(0,p-3)))}p+=c}return{target:d,vmax:f}}function Gp(){let e=Ld({bodyColor:1975603,accentColor:987413}),t=e.root.children[0],n=new Mo({color:16052714,roughness:.55,flatShading:!0}),r=new Mo({color:1382172,roughness:.5,flatShading:!0}),i=new si({color:16722474}),a=new si({color:3107839}),o=(e,n,r,i,a)=>{let o=new G(e,n);o.position.set(r,i,a),o.castShadow=!0,t.add(o)};o(new qi(1.9,.34,1.73),n,-.15,.62,0),o(new qi(.34,.1,1.15),r,-.45,1.44,0),o(new qi(.3,.14,.5),i,-.45,1.54,-.3),o(new qi(.3,.14,.5),a,-.45,1.54,.3);let s=ef(16722474,14,.5);return e.root.add(s),{...e,flash(e){let t=Math.floor(e*8)%8;i.color.setHex(t===0||t===2?16722474:4853776),a.color.setHex(t===4||t===6?3107839:1055296),s.material.visible=Bd.on&&t%2==0,s.material.visible&&s.material.color.setHex(t<4?16722474:3107839)},dispose(){e.dispose();for(let e of[n,r,i,a,s.material])e.dispose()}}}var Kp=class{constructor(e,t,n,r,i,a=`behind`){this.origin=a,this.car=new Td({mass:1300,gripFront:1.9,gripRear:2.1}),this.car.reset(t,n,r),this.car.vx=Math.cos(r)*i,this.car.vy=Math.sin(r)*i,this.model=e?Gp():null,this.model&&e.add(this.model.root),this.input={throttle:0,brake:0,handbrake:0,steer:0},this.role=`chase`,this.route=null,this.direct=!1,this.stuckT=0,this.reverseT=0,this.dazed=0,this.rot=0,this.t=Math.random()}think(e,t,n,r){let i=this.car,a=Math.hypot(t.x-i.x,t.y-i.y);i.t.enginePower=bd.enginePower*(1+.05*r)*(1+Ip.catchUp*Rp((a-20)/80,0,1));let o=a<Ip.sightRange&&n.lineClear(i.x,i.y,t.x,t.y);this.direct=o&&(this.role===`chase`||a<30);let s,c,l;if(this.direct){let e=Rp(a/Math.max(6,i.speed),0,1.2)*.8;s=t.x+t.vx*e,c=t.y+t.vy*e,l=Math.max(t.speed+7,14)}else if(this.route){let e=Wp(this.route,i.x,i.y,6+i.speed*.45);[s,c]=e.target,l=e.vmax;let n=this.route[this.route.length-1];this.role===`cut`&&Math.hypot(n[0]-i.x,n[1]-i.y)<10&&(s=t.x,c=t.y,l=3)}else s=t.x,c=t.y,l=12;let u=Lp(Math.atan2(c-i.y,s-i.x)-i.heading),d=this.input;d.steer=Rp(u*2.2,-1,1);let f=i.localVx;d.throttle=f<l?Rp((l-f)*.5,.3,1):0,d.brake=f>l+1?Rp((f-l)*.3,0,1):0,d.handbrake=this.direct&&Math.abs(u)>1.4&&i.speed>9?1:0,this.reverseT>0?(this.reverseT-=e,d.throttle=0,d.brake=1,d.handbrake=0,d.steer=-d.steer):d.throttle>.5&&i.speed<1.2?(this.stuckT+=e,this.stuckT>.8&&(this.stuckT=0,this.reverseT=1)):this.stuckT=0,this.dazed>0&&(d.throttle*=.3)}plan(e,t,n,r){let i=this.car,a=i.speed>3?i.vx:Math.cos(i.heading),o=i.speed>3?i.vy:Math.sin(i.heading),s=null,c=1/0;for(let[n,r]of[[Bp(e,i.x,i.y,a,o),0],[Bp(e,i.x,i.y,-a,-o),35]]){let e=t.get(zp(n[0],n[1]));if(e===void 0)continue;let a=Math.hypot(n[0]*84-i.x,n[1]*84-i.y)+r+e*84;a<c&&(c=a,s=n)}if(!s){this.route=Up(e,[i.x,i.y],[n],r);return}let l=[s],[u,d]=s,f=null;for(let n=0;n<8;n++){let n=t.get(zp(u,d));if(!n)break;let r=e.exits(u,d).filter(e=>t.get(zp(u+e[0],d+e[1]))===n-1);if(!r.length)break;let i=r.find(e=>f&&e[0]===f[0]&&e[1]===f[1])||r[0];u+=i[0],d+=i[1],f=i,l.push([u,d])}this.route=Up(e,[i.x,i.y],l,r)}render(e,t){if(!this.model)return;let n=this.car;this.t+=e,Ap(this.model.root,t,n),this.rot+=n.localVx/.33*e,this.model.update(e,n.steer,this.rot,this.rot,0,0),this.model.flash(this.t)}dispose(e){this.model&&(e.remove(this.model.root),this.model.dispose())}},qp=class{constructor(e,t,n){this.scene=e,this.city=t,this.traffic=n,this.cops=[],this.state=`off`,this.time=0,this.pin=0,this.heat=1,this.dispatchT=0,this.thinkAcc=0,this.planT=0,this.nearest=1/0,this.bustedBy=``,this.listeners=[];try{this.best=Number(localStorage.getItem(`drift.chaseBest`))||0}catch{this.best=0}}get active(){return this.state!==`off`}on(e){this.listeners.push(e)}emit(e,t){for(let n of this.listeners)n(e,t)}clear(){for(let e of this.cops)e.dispose(this.scene);this.cops=[]}start(){this.clear(),this.state=`run`,this.time=0,this.pin=0,this.heat=1,this.dispatchT=Ip.headStart,this.backupT=0,this.farT=0,this.nearest=1/0}stop(){this.clear(),this.state=`off`}bust(e,t){if(this.state!==`run`)return;this.bustedOrigin=t?.origin||``,this.state=`busted`,this.bustedBy=e;let n=this.time>this.best;if(n){this.best=this.time;try{localStorage.setItem(`drift.chaseBest`,String(this.best))}catch{}}this.emit(`busted`,{by:e,time:this.time,heat:this.heat,record:n})}walkRoads(e,t,n,r){let i=this.city,[a,o]=Bp(i,e.x,e.y,t,n),s=Math.abs(t)>Math.abs(n)?[Math.sign(t)||1,0]:[0,Math.sign(n)||1];for(let t=0;t<8&&Math.hypot(a*84-e.x,o*84-e.y)<r;t++){let e=i.exits(a,o).filter(e=>e[0]!==-s[0]||e[1]!==-s[1]);if(!e.length)break;let t=e.find(e=>e[0]===s[0]&&e[1]===s[1])||e[Math.floor(Math.random()*e.length)];a+=t[0],o+=t[1],s=t}return[a,o,s]}addCop(e,t,n,r,i,a,o){return Math.hypot(e-a.x,t-a.y)<o||this.cops.some(n=>Math.hypot(n.car.x-e,n.car.y-t)<15)?!1:(this.cops.push(new Kp(this.scene,e,t,n,r,i)),!0)}spawnBehind(e,t,n,r,i){let[a,o,s]=this.walkRoads(e,-t,-n,r),c=this.city.roundabout(a,o),l=c?c.outer+5:0,u=a*84-s[0]*l,d=o*84-s[1]*l;return this.addCop(u,d,Math.atan2(-s[1],-s[0]),i,`behind`,e,40)}spawnAhead(e,t,n,r){let i=this.city,[a,o,s]=this.walkRoads(e,t,n,r),c=i.roundabout(a,o),l=i.exits(a,o).filter(e=>e[0]*s[0]+e[1]*s[1]===0);if(l.length){let t=l[Math.floor(Math.random()*l.length)],n=t[0]===0?i.roadWidth(0,a):i.roadWidth(1,o),r=(c?c.outer:0)+24,[s,u]=[t[1],-t[0]],d=a*84+t[0]*r+n/4*s,f=o*84+t[1]*r+n/4*u;return this.addCop(d,f,Math.atan2(-t[1],-t[0]),11,`ahead`,e,45)}let u=s[0]===0?i.roadWidth(0,a):i.roadWidth(1,o),d=c?c.outer+5:0,[f,p]=[s[1],-s[0]],m=a*84-s[0]*d+u/4*f,h=o*84-s[1]*d+u/4*p;return this.addCop(m,h,Math.atan2(-s[1],-s[0]),8,`ahead`,e,60)}step(e,t){if(!this.cops.length)return 0;let n=this.state===`busted`;if(this.thinkAcc+=e,this.thinkAcc>=1/30){for(let e of this.cops)e.think(this.thinkAcc,t,this.city,this.heat);this.thinkAcc=0}let r={throttle:0,brake:1,handbrake:1,steer:0},i=0;for(let t of this.cops){t.dazed>0&&(t.dazed-=e),t.car.step(e,n?r:t.input),this.city.collide(t.car)>3&&(t.dazed=.4);for(let e of this.traffic.cars)Math.abs(e.car.x-t.car.x)>5||Math.abs(e.car.y-t.car.y)>5||Pp(t.car,e.car)>2&&(e.dazed=Math.max(e.dazed,1.5))}for(let e=0;e<this.cops.length;e++){let n=this.cops[e].car;for(let t=e+1;t<this.cops.length;t++){let e=this.cops[t].car;Math.abs(n.x-e.x)<5&&Math.abs(n.y-e.y)<5&&Pp(n,e)}if(Math.abs(n.x-t.x)<5&&Math.abs(n.y-t.y)<5){let r=Pp(t,n);i=Math.max(i,r),r>Ip.bustImpact&&this.bust(`rammed`,this.cops[e])}}return i}update(e,t){if(this.state===`off`)return;for(let t of this.cops)t.render(e,this.city);let n=1/0;for(let e of this.cops)n=Math.min(n,Math.hypot(e.car.x-t.x,e.car.y-t.y));if(this.nearest=n,this.state===`run`){if(this.time+=e,this.heat=Math.min(5,1+Math.floor(this.time/Ip.heatEvery)),n<Ip.pinRange&&t.speed<Ip.pinSpeed?this.pin+=e:this.pin=Math.max(0,this.pin-e*1.5),this.pin>=Ip.pinTime)return this.bust(`boxed in`);for(let e=this.cops.length-1;e>=0;e--){let n=this.cops[e];Math.hypot(n.car.x-t.x,n.car.y-t.y)>Ip.despawn&&(n.dispose(this.scene),this.cops.splice(e,1))}this.dispatch(e,t,n),this.planT-=e,this.planT<=0&&(this.planT=.3,this.plan(t))}}dispatch(e,t,n){let r=Math.min(1+this.heat,6),i=t.speed>2?t.vx:Math.cos(t.heading),a=t.speed>2?t.vy:Math.sin(t.heading),o=55+t.speed*.8,s=Math.max(12,t.speed);if(this.farT=n>Ip.farDist?this.farT+e:0,this.dispatchT-=e,this.backupT-=e,!(this.dispatchT>0)){if(!this.cops.length&&this.time<10)this.spawnBehind(t,i,a,o,s),this.spawnBehind(t,i,a,o+30,s),this.dispatchT=this.cops.length?1:.2,this.backupT=Ip.backupEvery,this.cops.length&&this.emit(`dispatch`,{where:`behind`});else if(this.farT>Ip.farTime){if(this.cops.length>=r){let e=0,n=e=>Math.hypot(e.car.x-t.x,e.car.y-t.y);for(let t=1;t<this.cops.length;t++)n(this.cops[t])>n(this.cops[e])&&(e=t);this.cops[e].dispose(this.scene),this.cops.splice(e,1)}let e=this.spawnAhead(t,i,a,Math.min(45+t.speed*1.4,120));this.dispatchT=e?Ip.dispatchEvery:.2,e&&(this.farT=0,this.emit(`dispatch`,{where:`ahead`}))}else if(this.cops.length<r&&this.backupT<=0){let e=this.spawnBehind(t,i,a,o,s);this.backupT=e?Ip.backupEvery:.5}}}plan(e){if(!this.cops.length)return;let t=this.city;[...this.cops].sort((t,n)=>Math.hypot(t.car.x-e.x,t.car.y-e.y)-Math.hypot(n.car.x-e.x,n.car.y-e.y)).forEach((e,t)=>e.role=t%2==0?`chase`:`cut`);let n=e=>{let t=3;for(let n of this.cops)t=Math.max(t,Math.ceil(Math.max(Math.abs(n.car.x/84-e[0]),Math.abs(n.car.y/84-e[1])))+2);return Math.min(t,12)},r=Hp(t,e,0),i=Hp(t,e,1),a=Vp(t,r[0],r[1],n(r)),o=Vp(t,i[0],i[1],n(i));for(let n of this.cops)n.role===`chase`?n.plan(t,a,r,[e.x,e.y]):n.plan(t,o,i,null)}get siren(){return this.state===`off`||!this.cops.length?0:Rp(1.2-this.nearest/140,0,1)}},Jp=.4,Yp=800,Xp=5;function Zp(){let e=(e,t)=>{let n=new U(t),r=e.attributes.position.count,i=new Float32Array(r*3);for(let e=0;e<r;e++)i.set([n.r,n.g,n.b],e*3);return e.setAttribute(`color`,new gr(i,3)),e.toNonIndexed()},t=e(new qi(.62,.06,.62).translate(0,.03,0),2763827),n=e(new Yi(.19,.26,.26,12).translate(0,.19,0),16734751),r=e(new Yi(.135,.19,.2,12).translate(0,.42,0),16513782),i=e(new Yi(.035,.135,.3,12).translate(0,.67,0),16734751);for(let e of[t,n,r,i])e.deleteAttribute(`uv`);let a=Ed([t,n,r,i]);return a.computeVertexNormals(),a}var Qp=class{constructor(e){this.scene=e,this.list=[],this.loaded=new Set,this.mesh=new Ai(Zp(),new No({vertexColors:!0,flatShading:!0}),Yp),this.mesh.castShadow=!0,this.mesh.receiveShadow=!0,this.mesh.count=0,this.mesh.frustumCulled=!1,e.add(this.mesh),this._m=new $t,this._q=new kt,this._e=new un(0,0,0,`YXZ`),this._p=new H,this._s=new H(1.35,1.35,1.35),this._spin=new kt,this._up=new H(0,1,0)}clear(){this.list=[],this.loaded.clear()}sync(e){for(let[t,n]of e.chunks)if(!this.loaded.has(t)){this.loaded.add(t);for(let[e,r]of n.cones){if(this.list.length>=Yp)break;this.list.push({x:e,z:r,vx:0,vz:0,key:t,yaw:Math.random()*6.28,spin:0,tilt:0,fallDir:0,fallen:!1})}}for(let t of this.loaded)e.chunks.has(t)||this.loaded.delete(t);this.list.some(e=>!this.loaded.has(e.key))&&(this.list=this.list.filter(e=>this.loaded.has(e.key)))}step(e,t,n){for(let e of t){let t=e.t,n=t.halfLength+Jp+.2,r=Math.cos(e.heading),i=Math.sin(e.heading);for(let a of this.list){let o=a.x-e.x,s=a.z-e.y;if(o>n||o<-n||s>n||s<-n)continue;let c=o*r+s*i,l=-o*i+s*r,u=Math.max(-t.halfLength,Math.min(t.halfLength,c)),d=Math.max(-t.halfWidth,Math.min(t.halfWidth,l)),f=c-u,p=l-d,m=Math.hypot(f,p);if(m>=Jp)continue;if(m<1e-4){let e=t.halfLength-Math.abs(c),n=t.halfWidth-Math.abs(l);e<n?[f,p,m]=[Math.sign(c)||1,0,-e]:[f,p,m]=[0,Math.sign(l)||1,-n]}else f/=m,p/=m;let h=f*r-p*i,g=f*i+p*r;a.x+=h*(Jp-m),a.z+=g*(Jp-m);let _=u*r-d*i,v=u*i+d*r,y=e.vx-e.omega*v,b=e.vy+e.omega*_,x=y*h+b*g,S=a.vx*h+a.vz*g;if(x>0&&S<x*1.3){let e=x*1.3-S;a.vx+=h*e+(y-h*x)*.25,a.vz+=g*e+(b-g*x)*.25,a.spin+=(Math.random()-.5)*e*3,!a.fallen&&e>Xp&&(a.fallen=!0,a.fallDir=Math.atan2(g,h))}}}for(let t of this.list){let r=Math.hypot(t.vx,t.vz);if(r<.01&&Math.abs(t.spin)<.01){t.vx=t.vz=t.spin=0;continue}let i=(t.fallen?3:5)*e,a=r>i?(r-i)/r:0;t.vx*=a*Math.exp(-e*1.2),t.vz*=a*Math.exp(-e*1.2),t.spin*=Math.exp(-e*2.5),t.yaw+=t.spin*e,t.x+=t.vx*e,t.z+=t.vz*e,this.bounce(t,n)}let r=this.list.length;for(let e=0;e<r;e++){let t=this.list[e];for(let n=e+1;n<r;n++){let e=this.list[n],r=e.x-t.x,i=e.z-t.z;if(r>Jp*2||r<-.8||i>Jp*2||i<-.8)continue;let a=Math.hypot(r,i);if(a>=Jp*2||a<1e-5)continue;let o=r/a,s=i/a,c=(Jp*2-a)/2;t.x-=o*c,t.z-=s*c,e.x+=o*c,e.z+=s*c;let l=(t.vx-e.vx)*o+(t.vz-e.vz)*s;l>0&&(t.vx-=o*l*.8,t.vz-=s*l*.8,e.vx+=o*l*.8,e.vz+=s*l*.8)}}}bounce(e,t){let n=t.chunks.get(`${Math.floor(e.x/84)},${Math.floor(e.z/84)}`);if(n)for(let t of n.colliders){if(e.x<t.x0-Jp||e.x>t.x1+Jp||e.z<t.z0-Jp||e.z>t.z1+Jp)continue;let[n,r,i]=[[e.x-(t.x0-Jp),-1,0],[t.x1+Jp-e.x,1,0],[e.z-(t.z0-Jp),0,-1],[t.z1+Jp-e.z,0,1]].sort((e,t)=>e[0]-t[0])[0];e.x+=r*n,e.z+=i*n;let a=e.vx*r+e.vz*i;a<0&&(e.vx-=r*a*1.35,e.vz-=i*a*1.35)}let r=t.roundabout(Math.round(e.x/84),Math.round(e.z/84));if(r){let t=e.x-r.x,n=e.z-r.z,i=Math.hypot(t,n),a=r.island+Jp;if(i<a&&i>1e-5){let o=t/i,s=n/i;e.x=r.x+o*a,e.z=r.z+s*a;let c=e.vx*o+e.vz*s;c<0&&(e.vx-=o*c*1.35,e.vz-=s*c*1.35)}}}render(e){let t=this._m;for(let n=0;n<this.list.length;n++){let r=this.list[n];r.fallen&&r.tilt<1&&(r.tilt=Math.min(1,r.tilt+e*6));let i=r.tilt*1.3;r.tilt>0?(this._e.set(0,-r.fallDir,-i),this._q.setFromEuler(this._e),this._q.premultiply(this._spin.setFromAxisAngle(this._up,r.yaw*.3)),this._p.set(r.x,r.tilt*.3,r.z)):(this._q.setFromAxisAngle(this._up,r.yaw),this._p.set(r.x,0,r.z)),t.compose(this._p,this._q,this._s),this.mesh.setMatrixAt(n,t)}this.mesh.count=this.list.length,this.mesh.instanceMatrix.needsUpdate=!0}},$p=512,em=6,tm=1.6,nm=.2,rm=18,im=3,am=.75,om=new U(16769960),sm={w:2.7,h:2.88,d:.58,y:7.8},cm=new U(2763827);function lm(){let e=e=>{let t=e.attributes.position.count,n=new Float32Array(t*3),r=new U(3817288);for(let e=0;e<t;e++)n.set([r.r,r.g,r.b],e*3);return e.setAttribute(`color`,new gr(n,3)),e.deleteAttribute(`uv`),e};return Ed([e(new qi(.2,em,.2).translate(0,em/2,0)),e(new qi(1.76,.12,.16).translate(tm/2,5.94,0))])}function um(){let e=new qi(sm.w,sm.h,sm.d).translate(0,sm.y,0),t=e.attributes.uv;for(let e=0;e<4;e++)for(let n=0;n<4;n++)t.setXY(e*4+n,.5,.95);return e}function dm(){let e=document.createElement(`canvas`);e.width=256,e.height=272;let t=e.getContext(`2d`);t.fillStyle=`#fbfaf6`,t.fillRect(0,0,256,272),t.fillStyle=`#f0322d`,t.fillRect(0,0,256,78),t.textBaseline=`middle`,t.textAlign=`center`,t.fillStyle=`#ffffff`,t.font=`700 54px Rajdhani, Arial, sans-serif`,t.fillText(`FUEL`,128,42),t.font=`700 40px Rajdhani, Arial, sans-serif`;for(let[e,[n,r]]of[[`REG`,`3.49`],[`PLUS`,`3.79`],[`DSL`,`3.99`]].entries()){let i=112+e*58;t.textAlign=`left`,t.fillStyle=`#1d2326`,t.fillText(n,18,i),t.textAlign=`right`,t.fillStyle=`#f0322d`,t.fillText(r,238,i)}let n=new Ui(e);return n.colorSpace=Re,n.anisotropy=4,n}function fm(){let e=document.createElement(`canvas`);e.width=e.height=128;let t=e.getContext(`2d`),n=t.createRadialGradient(64,64,0,64,64,64);n.addColorStop(0,`rgba(255,255,255,0.85)`),n.addColorStop(.45,`rgba(255,255,255,0.35)`),n.addColorStop(1,`rgba(255,255,255,0)`),t.fillStyle=n,t.fillRect(0,0,128,128);let r=new Ui(e);return r.colorSpace=Re,r}var pm=class{constructor(e){this.list=[],this.loaded=new Set,this.night=!1;let t=(t,n)=>{let r=new Ai(t,n,$p);return r.count=0,r.frustumCulled=!1,r.visible=!1,e.add(r),r};this.posts=t(lm(),new No({vertexColors:!0})),this.posts.castShadow=!0,this.heads=t(new qi(.7,.2,.7).translate(tm,5.8,0),new si),this.pools=t(new go(rm,rm).rotateX(-Math.PI/2).translate(3.1,.09,0),new si({map:fm(),color:16760944,transparent:!0,opacity:.85,blending:2,depthWrite:!1})),this.signs=t(um(),new si({map:dm()})),this._m=new $t,this._q=new kt,this._fall=new kt,this._p=new H,this._axis=new H,this._one=new H(1,1,1),this._zero=new H(0,0,0),this._up=new H(0,1,0)}setNight(e){this.night=e,this.posts.visible=this.heads.visible=this.pools.visible=this.signs.visible=e}clear(){this.list=[],this.loaded.clear()}sync(e){for(let[t,n]of e.chunks)if(!this.loaded.has(t)){this.loaded.add(t);for(let e of n.lamps){if(this.list.length>=$p)break;if(e.sign){this.list.push({x:e.x,z:e.z,sign:!0,key:t,yaw:e.alongX?0:Math.PI/2,down:!1,tilt:0});continue}if(e.glowOnly){this.list.push({x:e.x-tm-1.5,z:e.z,glowOnly:!0,key:t,yaw:0,down:!1,tilt:0});continue}this.list.push({...e,key:t,yaw:Math.atan2(-e.dz,e.dx),down:!1,tilt:0,spin:0,fx:0,fz:0})}}for(let t of this.loaded)e.chunks.has(t)||this.loaded.delete(t);this.list.some(e=>!this.loaded.has(e.key))&&(this.list=this.list.filter(e=>this.loaded.has(e.key)))}step(e,t){if(!this.night)return 0;let n=0;for(let e=0;e<t.length;e++){let r=t[e],i=r.t,a=i.halfLength+nm+.2,o=Math.cos(r.heading),s=Math.sin(r.heading);for(let t of this.list){if(t.down||t.glowOnly||t.sign)continue;let c=t.x-r.x,l=t.z-r.y;if(c>a||c<-a||l>a||l<-a)continue;let u=c*o+l*s,d=-c*s+l*o,f=Math.max(-i.halfLength,Math.min(i.halfLength,u)),p=Math.max(-i.halfWidth,Math.min(i.halfWidth,d)),m=u-f,h=d-p,g=Math.hypot(m,h);if(g>=nm)continue;if(g<1e-4){let e=i.halfLength-Math.abs(u),t=i.halfWidth-Math.abs(d);e<t?[m,h,g]=[Math.sign(u)||1,0,-e]:[m,h,g]=[0,Math.sign(d)||1,-t]}else m/=g,h/=g;let _=m*o-h*s,v=m*s+h*o,y=r.vx*_+r.vy*v;if(y>im){let i=Math.hypot(r.vx,r.vy);t.down=!0,t.fx=r.vx/i,t.fz=r.vy/i,t.spin=Math.min(2.5,.15+i/12),r.vx*=am,r.vy*=am,r.omega+=(Math.random()-.5)*.6,e===0&&(n=Math.max(n,i*.25))}else r.x-=_*(nm-g),r.y-=v*(nm-g),y>0&&(r.vx-=_*y,r.vy-=v*y)}}return n}render(e){if(!this.night)return;let t=this._m;for(let n=0;n<this.list.length;n++){let r=this.list[n];r.down&&r.tilt<Math.PI/2&&(r.spin+=2.45*Math.sin(Math.max(r.tilt,.05))*e,r.tilt+=r.spin*e,r.tilt>=Math.PI/2-.03&&(r.tilt=Math.PI/2-.03,r.spin=-r.spin*.2,Math.abs(r.spin)<.3&&(r.tilt=Math.PI/2))),this._q.setFromAxisAngle(this._up,r.yaw),r.tilt>0&&(this._axis.set(r.fz,0,-r.fx).normalize(),this._q.premultiply(this._fall.setFromAxisAngle(this._axis,Math.min(r.tilt,Math.PI/2-.03)))),this._p.set(r.x,0,r.z);let i=!r.glowOnly&&!r.sign,a=(e,r)=>e.setMatrixAt(n,t.compose(this._p,this._q,r?this._one:this._zero));a(this.posts,i),a(this.heads,i),a(this.pools,(i||r.glowOnly)&&!r.down),a(this.signs,r.sign),this.heads.setColorAt(n,r.down?cm:om)}for(let e of[this.posts,this.heads,this.pools,this.signs])e.count=this.list.length,e.instanceMatrix.needsUpdate=!0;this.heads.instanceColor&&(this.heads.instanceColor.needsUpdate=!0)}},mm=22,hm=8,gm=new U(16773280),_m=new U(16742938),vm=new U(12724752);function ym(){let e=document.createElement(`canvas`);e.width=e.height=64;let t=e.getContext(`2d`),n=t.createRadialGradient(32,32,0,32,32,32);n.addColorStop(0,`rgba(255,255,255,1)`),n.addColorStop(.4,`rgba(255,255,255,0.55)`),n.addColorStop(1,`rgba(255,255,255,0)`),t.fillStyle=n,t.fillRect(0,0,64,64);let r=new Ui(e);return r.colorSpace=Re,r}var bm=class{constructor(e,t){this.scene=e,this.smoke=t,this.list=[],this.tex=null,this.light=new vs(16747066,0,40,1),this.light.position.y=3,e.add(this.light)}ignite(e,t,n,r,i){this.tex??=ym(),this.list.length>=hm&&this.remove(this.list[0]);let a=[];for(let i=0;i<mm;i++){let i=new ei(new Br({map:this.tex,transparent:!0,blending:2,depthWrite:!1}));this.scene.add(i),a.push({sprite:i,x:e-.6+Math.random()*(t-e+1.2),z:n-.6+Math.random()*(r-n+1.2),t:Math.random(),rate:.9+Math.random()*.7,size:2.6+Math.random()*2.2,sway:Math.random()*6.28})}this.list.push({key:i,x:(e+t)/2,z:(n+r)/2,flames:a,smokeAcc:0})}remove(e){for(let t of e.flames)this.scene.remove(t.sprite),t.sprite.material.dispose();this.list.splice(this.list.indexOf(e),1)}clear(){for(;this.list.length;)this.remove(this.list[0])}update(e,t,n){for(let e of[...this.list])t.chunks.has(e.key)||this.remove(e);let r=null,i=1/0;for(let t of this.list){for(let n of t.flames){n.t+=e*n.rate,n.t>=1&&(--n.t,n.size=2.6+Math.random()*2.2);let t=n.t,r=n.size*(1-t)**.6*(.4+.6*Math.min(1,t*6));n.sprite.scale.set(r,r*1.35,1),n.sprite.position.set(n.x+Math.sin(n.sway+t*5)*.35,.6+t*6.5,n.z+Math.cos(n.sway+t*4)*.35);let i=n.sprite.material.color;t<.35?i.lerpColors(gm,_m,t/.35):i.lerpColors(_m,vm,(t-.35)/.65),n.sprite.material.opacity=Math.min(1,t*8)*(1-t)}for(t.smokeAcc+=e;t.smokeAcc>.12;)t.smokeAcc-=.12,this.smoke(t.x+(Math.random()-.5)*1.5,6.5,t.z+(Math.random()-.5)*3,(Math.random()-.5)*2,(Math.random()-.5)*2);let a=Math.hypot(t.x-n.x,t.z-n.y);a<i&&([r,i]=[t,a])}this.light.intensity=r?14*(.75+Math.random()*.35):0,r&&this.light.position.set(r.x,3,r.z)}},xm=340,Sm=170,Cm=`#f0322d`,wm=`drift.minimapFolded`;function Tm(e){let t=Math.sin(e),n=-Math.cos(e);return-Math.PI/2-Math.atan2(n,t)}function Em(e,{city:t,cx:n,cz:r,reach:i,px:a,traffic:o=[],police:s=[],players:c=[],course:l=null}){let u=Math.floor((n-i)/84),d=Math.ceil((n+i)/84),f=Math.floor((r-i)/84),p=Math.ceil((r+i)/84),m=t.theme===`tropical`;if(m){e.fillStyle=`#5bb7d6`;for(let n of t.chunks.values())for(let[t,r]of n.water||[])e.fillRect(t-.5,r-.5,7,7)}e.fillStyle=m?`#b48a5c`:`#2b2d33`;for(let n=u;n<=d;n++){let r=t.roadWidth(0,n);for(let i=f;i<=p;i++){let a=t.roadWidth(1,i);t.hasRoad(0,n,i)&&e.fillRect(n*84-r/2,i*84,r,84),t.hasRoad(1,n,i)&&e.fillRect(n*84,i*84-a/2,84,a),t.exits(n,i).length&&e.fillRect(n*84-r/2,i*84-a/2,r,a)}}for(let o of t.airportsNear(n,r,i)){let{runway:n}=t.airportLayout(o);e.fillStyle=`#dcefe6`,e.fillRect(o.x0,o.z0,o.x1-o.x0,o.z1-o.z0),e.fillStyle=`#2b2d33`,e.fillRect(n.x0,n.z0,n.x1-n.x0,n.z1-n.z0),e.strokeStyle=`#f2efe8`,e.lineWidth=2*a,e.setLineDash([9,7]),e.beginPath(),n.x1-n.x0>n.z1-n.z0?(e.moveTo(n.x0+25,(n.z0+n.z1)/2),e.lineTo(n.x1-25,(n.z0+n.z1)/2)):(e.moveTo((n.x0+n.x1)/2,n.z0+25),e.lineTo((n.x0+n.x1)/2,n.z1-25)),e.stroke(),e.setLineDash([])}for(let n=u;n<=d;n++)for(let r=f;r<=p;r++){let i=t.roundabout(n,r);i&&(e.fillStyle=`#2b2d33`,e.beginPath(),e.arc(i.x,i.z,i.outer,0,Math.PI*2),e.fill(),e.fillStyle=`#9fd8bf`,e.beginPath(),e.arc(i.x,i.z,i.island,0,Math.PI*2),e.fill())}e.fillStyle=m?`#c9a46a`:`#cfd6d3`;for(let n of t.chunks.values())for(let t of n.colliders)t.small||e.fillRect(t.x0,t.z0,t.x1-t.x0,t.z1-t.z0);let h=l?.line;if(h&&h.length>1){e.lineJoin=`round`,e.lineCap=`round`,e.beginPath(),e.moveTo(h[0][0],h[0][1]);for(let t=1;t<h.length;t++)e.lineTo(h[t][0],h[t][1]);e.strokeStyle=`#fbfaf6`,e.lineWidth=7.5*a,e.stroke(),e.strokeStyle=Cm,e.lineWidth=4*a,e.stroke();let t=60*a,n=4.5*a;e.fillStyle=`#fbfaf6`;let r=t/2,i=0;for(let a=1;a<h.length;a++){let[o,s]=h[a-1],[c,l]=h[a],u=Math.hypot(c-o,l-s);if(u<1e-6)continue;let d=(c-o)/u,f=(l-s)/u;for(;r<=i+u;r+=t){let t=r-i,a=o+d*t,c=s+f*t;e.beginPath(),e.moveTo(a+d*n,c+f*n),e.lineTo(a-d*n-f*n*.8,c-f*n+d*n*.8),e.lineTo(a-d*n+f*n*.8,c-f*n-d*n*.8),e.closePath(),e.fill()}i+=u}}for(let t of o)e.fillStyle=`#`+t.paint.toString(16).padStart(6,`0`),e.beginPath(),e.arc(t.car.x,t.car.y,Math.max(2.6,2.2*a),0,Math.PI*2),e.fill();for(let t of c)e.fillStyle=t.color,e.strokeStyle=`#ffffff`,e.lineWidth=2*a,e.beginPath(),e.arc(t.x,t.y,6*a,0,Math.PI*2),e.fill(),e.stroke();let g=Math.floor(performance.now()/180)%2;for(let[t,n]of s.entries())e.fillStyle=(t+g)%2?`#ff2a2a`:`#2f6bff`,e.strokeStyle=`#ffffff`,e.lineWidth=1.2*a,e.beginPath(),e.arc(n.car.x,n.car.y,5.5*a,0,Math.PI*2),e.fill(),e.stroke()}function Dm(e,t,n,r,i,a,o=1){let s=Math.floor((n-i)/84),c=Math.floor((n+i)/84),l=Math.floor((r-i)/84),u=Math.floor((r+i)/84),d={N:[0,-1],S:[0,1],W:[-1,0],E:[1,0]};for(let n=s;n<=c;n++)for(let r=l;r<=u;r++){let i=t.gasStation(n,r);if(!i)continue;let[s,c]=d[i],l=a((n+.5)*84+s*84*.22,(r+.5)*84+c*84*.22),u=9*o;e.save(),e.translate(l.x,l.y),e.fillStyle=`#ffb020`,e.strokeStyle=`#1d2326`,e.lineWidth=2,e.beginPath(),e.arc(0,0,u,0,Math.PI*2),e.fill(),e.stroke();let f=u/9;e.fillStyle=`#1d2326`,e.fillRect(-4*f,-5*f,6*f,10*f),e.fillStyle=`#ffb020`,e.fillRect(-2.8*f,-3.8*f,3.6*f,2.6*f),e.lineWidth=1.4*f,e.beginPath(),e.moveTo(2*f,-3*f),e.lineTo(4.5*f,-1*f),e.lineTo(4.5*f,3.5*f),e.stroke(),e.restore()}}function Om(e,t,n,r,i,a,o=1){let s=Math.floor((n-i)/84),c=Math.floor((n+i)/84),l=Math.floor((r-i)/84),u=Math.floor((r+i)/84),d={N:[0,-1],S:[0,1],W:[-1,0],E:[1,0]};for(let n=s;n<=c;n++)for(let r=l;r<=u;r++){let i=t.tuneShop(n,r);if(!i)continue;let[s,c]=d[i],l=a((n+.5)*84+s*84*.12,(r+.5)*84+c*84*.12),u=10*o,f=u/10;e.save(),e.translate(l.x,l.y),e.fillStyle=`#f0322d`,e.strokeStyle=`#1d2326`,e.lineWidth=2,e.beginPath(),e.arc(0,0,u,0,Math.PI*2),e.fill(),e.stroke(),e.rotate(-Math.PI/4),e.fillStyle=`#fff`,e.fillRect(-1.4*f,-1*f,2.8*f,7*f),e.beginPath(),e.arc(0,-3*f,3.4*f,0,Math.PI*2),e.fill(),e.fillStyle=`#f0322d`,e.fillRect(-1.2*f,-7*f,2.4*f,4.4*f),e.restore()}}function km(e,t,n,r,i,a,o=1){for(let s of t.airportsNear(n,r,i)){let[n,r]=t.airportLayout(s).centre,i=a(n,r),c=12*o,l=c/12;e.save(),e.translate(i.x,i.y),e.fillStyle=`#1d2326`,e.strokeStyle=`#f0322d`,e.lineWidth=2.5,e.beginPath(),e.arc(0,0,c,0,Math.PI*2),e.fill(),e.stroke(),e.fillStyle=`#fff`,e.beginPath(),e.ellipse(0,0,1.6*l,8*l,0,0,Math.PI*2),e.fill(),e.beginPath(),e.moveTo(-8*l,1.5*l),e.lineTo(0,-2.5*l),e.lineTo(8*l,1.5*l),e.lineTo(8*l,3*l),e.lineTo(0,.5*l),e.lineTo(-8*l,3*l),e.closePath(),e.fill(),e.fillRect(-3.5*l,5.5*l,7*l,1.6*l),e.restore()}}function Am(e,t,n,r=1){let i=t.length;e.textAlign=`center`,e.textBaseline=`middle`,e.font=`700 ${Math.round(12*r)}px Rajdhani, sans-serif`;for(let a=i-1;a>=0;a--){let o=t[a],s=n(o.x,o.z),c=a===0,l=a===i-1&&i>1,u=c||l;e.beginPath(),e.arc(s.x,s.y,(u?9.5:4.5)*r,0,Math.PI*2),e.fillStyle=c?`#1d2326`:l?Cm:`#fbfaf6`,e.fill(),e.lineWidth=u?2.5:2,e.strokeStyle=u?`#fbfaf6`:`#1d2326`,e.stroke(),u&&(e.fillStyle=`#fbfaf6`,e.font=`italic 700 ${Math.round(13*r)}px Rajdhani, sans-serif`,e.fillText(c?`S`:`F`,s.x,s.y+.5))}}function jm(e,t,n=1){e.save(),e.rotate(t),e.scale(n,n),e.fillStyle=`#f0322d`,e.strokeStyle=`#ffffff`,e.lineWidth=1.5,e.beginPath(),e.moveTo(9,0),e.lineTo(-7,6.5),e.lineTo(-3.5,0),e.lineTo(-7,-6.5),e.closePath(),e.fill(),e.stroke(),e.restore()}var Mm=class{constructor(e){this.wrap=document.createElement(`div`),this.wrap.id=`minimap-wrap`,this.wrap.innerHTML=`<div class="mark-chip" hidden></div>
      <canvas id="minimap"></canvas>
      <button class="minimap-tab" title="Show the minimap (N)">MAP <b>N</b></button>`,e.appendChild(this.wrap),this.canvas=this.wrap.querySelector(`canvas`),this.chip=this.wrap.querySelector(`.mark-chip`),this.wrap.querySelector(`.minimap-tab`).addEventListener(`click`,()=>this.toggleFold()),this.ctx=this.canvas.getContext(`2d`);try{this.folded=localStorage.getItem(wm)===`1`}catch{this.folded=!1}this.wrap.classList.toggle(`folded`,this.folded),this.resize(),window.addEventListener(`resize`,()=>this.resize())}resize(){this.size=Math.round(Math.min(xm,window.innerHeight*.4,window.innerWidth*.42)),this.dpr=Math.min(window.devicePixelRatio||1,2),this.canvas.width=this.size*this.dpr,this.canvas.height=this.size*this.dpr,this.canvas.style.width=this.canvas.style.height=this.size+`px`}set visible(e){this.wrap.style.display=e?``:`none`}toggleFold(){this.folded=!this.folded,this.wrap.classList.toggle(`folded`,this.folded);try{localStorage.setItem(wm,this.folded?`1`:`0`)}catch{}}setMarkInfo(e){this.chip.hidden=!e,e&&this.chip.textContent!==e&&(this.chip.textContent=e)}draw({city:e,traffic:t,car:n,cameraYaw:r,police:i=[],players:a=[],course:o=null,stations:s=!1,shops:c=!1}){if(this.wrap.style.display===`none`||this.folded)return;let l=this.ctx,u=this.size,d=u/2,f=d/Sm,p=Tm(r);if(l.setTransform(this.dpr,0,0,this.dpr,0,0),l.clearRect(0,0,u,u),l.save(),l.beginPath(),l.arc(d,d,d-1,0,Math.PI*2),l.clip(),l.fillStyle=e.theme===`tropical`?`#9fd48c`:`#f3f0e8`,l.fillRect(0,0,u,u),l.translate(d,d),l.rotate(p),l.scale(f,f),l.translate(-n.x,-n.y),Em(l,{city:e,cx:n.x,cz:n.y,reach:Sm*1.5,px:1/f,traffic:t.cars,police:i,players:a,course:o}),l.restore(),o?.points.length||s||c){let t=Math.cos(p),r=Math.sin(p),i=(e,i)=>{let a=(e-n.x)*f,o=(i-n.y)*f;return{x:d+a*t-o*r,y:d+a*r+o*t}};l.save(),l.beginPath(),l.arc(d,d,d-1,0,Math.PI*2),l.clip(),s&&Dm(l,e,n.x,n.y,Sm*1.5,i,.85),c&&Om(l,e,n.x,n.y,Sm*1.5,i,.85),c&&km(l,e,n.x,n.y,Sm*1.5,i,.85),o?.points.length&&Am(l,o.points,i),l.restore()}l.save(),l.translate(d,d),jm(l,p+n.heading,1.15),l.restore(),l.beginPath(),l.arc(d,d,d-1.5,0,Math.PI*2),l.strokeStyle=`rgba(29, 35, 38, 0.85)`,l.lineWidth=3,l.stroke()}},Nm=class{constructor(e,t=12e3){this.max=t,this.next=0;let n=new Float32Array(t*4*3),r=new Float32Array(t*4*4),i=new Uint32Array(t*6);for(let e=0;e<t;e++){let t=e*4;i.set([t,t+1,t+2,t+2,t+1,t+3],e*6)}let a=new Ar;a.setAttribute(`position`,new gr(n,3).setUsage(We)),a.setAttribute(`color`,new gr(r,4).setUsage(We)),a.setIndex(new gr(i,1)),this.geo=a;let o=new si({vertexColors:!0,transparent:!0,depthWrite:!1,side:2,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2});this.mesh=new G(a,o),this.mesh.frustumCulled=!1,this.mesh.renderOrder=1,e.add(this.mesh),this.trails=new Map}add(e,t,n,r,i,a,o=.24,s=!1,c=0){let l=this.trails.get(e);if(a<=.02){this.trails.delete(e);return}let u=-i*o*.5,d=r*o*.5,f={lx:t+u,lz:n+d,rx:t-u,rz:n-d,x:t,z:n,height:c+.09,a};if(!l){this.trails.set(e,f);return}let p=t-l.x,m=n-l.z;if(p*p+m*m<.09)return;if(p*p+m*m>9){this.trails.set(e,f);return}let h=this.next;this.next=(this.next+1)%this.max;let g=this.geo.attributes.position.array,_=this.geo.attributes.color.array;g.set([l.lx,l.height,l.lz,l.rx,l.height,l.rz,f.lx,f.height,f.lz,f.rx,f.height,f.rz],h*12);let v=l.a*.8,y=f.a*.8,b=.01;if(s){let e=.32,t=.07,n=.01;_.set([e,t,n,v,e,t,n,v,e,t,n,y,e,t,n,y],h*16)}else _.set([b,b,b,v,b,b,b,v,b,b,b,y,b,b,b,y],h*16);this.geo.attributes.position.addUpdateRange(h*12,12),this.geo.attributes.color.addUpdateRange(h*16,16),this.geo.attributes.position.needsUpdate=!0,this.geo.attributes.color.needsUpdate=!0,this.trails.set(e,f)}clear(){for(let e of[`position`,`color`]){let t=this.geo.attributes[e];t.array.fill(0),t.clearUpdateRanges(),t.needsUpdate=!0}this.trails.clear()}},Pm=class{constructor(e,t=700){this.max=t,this.next=0,this.particles=Array.from({length:t},()=>({life:0,maxLife:1,x:0,y:0,z:0,vx:0,vy:0,vz:0,size:1}));let n=new Ar;this.pos=new Float32Array(t*3),this.alpha=new Float32Array(t),this.size=new Float32Array(t),n.setAttribute(`position`,new gr(this.pos,3).setUsage(We)),n.setAttribute(`alpha`,new gr(this.alpha,1).setUsage(We)),n.setAttribute(`size`,new gr(this.size,1).setUsage(We)),n.boundingSphere=new Sr(new H,1e5);let r=new Ao({uniforms:{scale:{value:400}},vertexShader:`
        attribute float alpha;
        attribute float size;
        uniform float scale;
        varying float vAlpha;
        void main() {
          vAlpha = alpha;
          vec4 mv = modelViewMatrix * vec4(position, 1.0);
          gl_PointSize = size * scale / -mv.z;
          gl_Position = projectionMatrix * mv;
        }`,fragmentShader:`
        varying float vAlpha;
        void main() {
          vec2 d = gl_PointCoord - 0.5;
          float r = length(d) * 2.0;
          float a = smoothstep(1.0, 0.0, r);
          a *= a;
          gl_FragColor = vec4(vec3(1.0), a * vAlpha);
        }`,transparent:!0,depthWrite:!1});this.points=new Bi(n,r),this.points.frustumCulled=!1,this.points.renderOrder=2,e.add(this.points)}emit(e,t,n,r,i,a){let o=this.particles[this.next];this.next=(this.next+1)%this.max,o.x=e+(Math.random()-.5)*.4,o.y=t,o.z=n+(Math.random()-.5)*.4,o.vx=r*.25+(Math.random()-.5)*1.5,o.vz=i*.25+(Math.random()-.5)*1.5,o.vy=.6+Math.random()*.8,o.maxLife=o.life=.8+Math.random()*.8*a,o.size=1.4+a*1.4,o.strength=.07+a*.16}update(e){let t=Math.exp(-e*2.2);for(let n=0;n<this.max;n++){let r=this.particles[n];r.life>0&&(r.life-=e,r.vx*=t,r.vz*=t,r.vy*=t,r.x+=r.vx*e,r.y+=r.vy*e,r.z+=r.vz*e,r.size+=e*2.6);let i=Math.max(r.life,0)/r.maxLife;this.pos[n*3]=r.x,this.pos[n*3+1]=r.y,this.pos[n*3+2]=r.z,this.alpha[n]=r.life>0?Math.min(1,(1-i)*8)*i*r.strength:0,this.size[n]=r.size}let n=this.points.geometry;n.attributes.position.needsUpdate=!0,n.attributes.alpha.needsUpdate=!0,n.attributes.size.needsUpdate=!0}setViewportHeight(e,t){this.points.material.uniforms.scale.value=e/(2*Math.tan(t*Math.PI/360))}},Fm=0,Im=1,Lm=2,Rm=class{constructor(e,t=1800){this.max=t,this.next=0,this.time=0,this.particles=Array.from({length:t},()=>({life:0,maxLife:1,kind:0,x:0,y:0,z:0,vx:0,vy:0,vz:0,size:1,size1:1,seed:0,strength:1}));let n=new Ar,r=(e,r)=>{let i=new Float32Array(t*r);return n.setAttribute(e,new gr(i,r).setUsage(We)),i};this.pos=r(`position`,3),this.dir=r(`dir`,3),this.info=r(`info`,4),this.size=r(`size`,1),n.boundingSphere=new Sr(new H,1e5);let i=new Ao({uniforms:{scale:{value:400},time:{value:0},aspect:{value:1}},vertexShader:`
        attribute vec3 dir;
        attribute vec4 info;
        attribute float size;
        uniform float scale;
        uniform float aspect;
        varying vec4 vInfo;
        varying vec2 vDir;
        void main() {
          vInfo = info;
          vec4 mv = modelViewMatrix * vec4(position, 1.0);
          gl_Position = projectionMatrix * mv;
          gl_PointSize = size * scale / -mv.z;
          // the streaming direction on screen (point sprites face the camera)
          vec4 b = projectionMatrix * (modelViewMatrix * vec4(position + dir, 1.0));
          vec2 d = (b.xy / b.w - gl_Position.xy / gl_Position.w) * vec2(aspect, 1.0);
          vDir = length(d) > 1e-5 ? normalize(d) : vec2(0.0, 1.0);
        }`,fragmentShader:`
        uniform float time;
        varying vec4 vInfo;
        varying vec2 vDir;

        vec3 fireColor(float h) {
          // black-body-ish ramp: deep red -> orange -> yellow -> white-hot
          vec3 c = mix(vec3(0.55, 0.02, 0.0), vec3(1.0, 0.28, 0.0), smoothstep(0.0, 0.35, h));
          c = mix(c, vec3(1.0, 0.72, 0.12), smoothstep(0.35, 0.7, h));
          return mix(c, vec3(1.0, 0.97, 0.8), smoothstep(0.75, 1.0, h));
        }

        void main() {
          float heat = vInfo.x, alpha = vInfo.y, kind = vInfo.z, seed = vInfo.w;
          vec2 p = gl_PointCoord - 0.5;
          p.y = -p.y;
          vec3 col;
          float a;
          if (kind < 0.5) {
            // flame tongue: rounded at the base, sharp at the tip, edges licking
            float along = dot(p, vDir);           // -0.5 base .. 0.5 tip
            vec2 side2 = p - vDir * along;
            float side = dot(side2, vec2(-vDir.y, vDir.x));
            float u = clamp((along + 0.32) / 0.8, 0.0, 1.0); // 0 base -> 1 tip
            side += sin(u * 9.0 - time * 22.0 + seed * 40.0) * 0.045 * u
                  + sin(u * 17.0 - time * 31.0 + seed * 13.0) * 0.02 * u;
            float width = 0.27 * pow(1.0 - u, 0.8) * smoothstep(-0.02, 0.12, u + 0.06);
            float base = length(vec2(side, max(0.0, -(along + 0.18)))) ;
            float d = (along < -0.18) ? base / 0.27 : abs(side) / max(width, 1e-3);
            if (d > 1.0 || along > 0.48) discard;
            float body = 1.0 - smoothstep(0.75, 1.0, d);        // crisp outer edge
            float core = 1.0 - smoothstep(0.0, 0.55, d);       // hot centre
            float h = clamp(heat * (0.45 + 0.75 * core) * (1.15 - 0.6 * u), 0.0, 1.0);
            col = fireColor(h) * (1.0 + core * 0.6);
            a = body * alpha;
          } else if (kind < 1.5) {
            // ember: a hard little spark with a bright pin-point
            float r = length(p) * 2.0;
            if (r > 1.0) discard;
            float flick = 0.65 + 0.35 * sin(time * 40.0 + seed * 60.0);
            col = fireColor(0.55 + 0.45 * heat) * (1.0 + 1.5 * (1.0 - smoothstep(0.0, 0.4, r)));
            a = (1.0 - smoothstep(0.5, 1.0, r)) * alpha * flick;
          } else {
            // glow on the road: soft, cooling
            float r = length(p) * 2.0;
            if (r > 1.0) discard;
            col = fireColor(heat * 0.8);
            a = pow(1.0 - r, 1.6) * alpha;
          }
          gl_FragColor = vec4(col * a, a * 0.55);
        }`,transparent:!0,depthWrite:!1,blending:5,blendSrc:201,blendDst:205});this.points=new Bi(n,i),this.points.frustumCulled=!1,this.points.renderOrder=2,e.add(this.points)}spawn(e){let t=this.particles[this.next];return this.next=(this.next+1)%this.max,t.kind=e,t.seed=Math.random(),t}emit(e,t,n,r,i,a,o){let s=-Math.cos(o),c=-Math.sin(o),l=this.spawn(Fm);l.x=e+s*.15+(Math.random()-.5)*.12,l.y=t,l.z=n+c*.15+(Math.random()-.5)*.12;let u=3+Math.random()*1.5;if(l.vx=r*.9+s*u,l.vz=i*.9+c*u,l.vy=.8+Math.random()*.8,l.dx=s,l.dz=c,l.maxLife=l.life=.14+Math.random()*.12+a*.08,l.size=.45+a*.45+Math.random()*.15,l.size1=l.size*.5,l.strength=.55+a*.3,Math.random()<.12+a*.2){let a=this.spawn(Im);a.x=e,a.y=t+.1,a.z=n;let o=(Math.random()-.5)*1.6,l=2+Math.random()*2.5;a.vx=r*.85+(s-c*o*.5)*l,a.vz=i*.85+(c+s*o*.5)*l,a.vy=1.5+Math.random()*2,a.dx=s,a.dz=c,a.maxLife=a.life=.35+Math.random()*.45,a.size=a.size1=.08+Math.random()*.06,a.strength=.9}let d=this.spawn(Lm);d.x=e,d.y=t-.25,d.z=n,d.vx=d.vy=d.vz=0,d.dx=s,d.dz=c,d.maxLife=d.life=.5+a*.4,d.size=.55+a*.3,d.size1=d.size*1.2,d.strength=.25+a*.25}update(e){this.time+=e,this.points.material.uniforms.time.value=this.time;let t=Math.exp(-e*3);for(let n=0;n<this.max;n++){let r=this.particles[n];r.life>0&&(r.life-=e,r.kind===Im?(r.vy-=9*e,r.vx*=Math.exp(-e*1.2),r.vz*=Math.exp(-e*1.2),r.y<.05&&(r.life=0)):(r.vx*=t,r.vz*=t,r.vy*=t),r.x+=r.vx*e,r.y+=r.vy*e,r.z+=r.vz*e);let i=Math.max(r.life,0)/r.maxLife,a=n*3;this.pos[a]=r.x,this.pos[a+1]=r.y,this.pos[a+2]=r.z,this.dir[a]=(r.dx||0)*.6,this.dir[a+1]=.1,this.dir[a+2]=(r.dz||0)*.6;let o=r.kind===Fm?Math.min(1,(1-i)*12):1,s=n*4;this.info[s]=i,this.info[s+1]=r.life>0?o*Math.min(1,i*2.5)*r.strength:0,this.info[s+2]=r.kind,this.info[s+3]=r.seed,this.size[n]=r.size1+(r.size-r.size1)*i}let n=this.points.geometry;for(let e of[`position`,`dir`,`info`,`size`])n.attributes[e].needsUpdate=!0}setViewportHeight(e,t,n){let r=this.points.material.uniforms;r.scale.value=e/(2*Math.tan(t*Math.PI/360)),r.aspect.value=n}clear(){for(let e of this.particles)e.life=0}},zm=class{constructor(e){this.camera=e,this.focus=new H,this.lead=new H,this.dist=62,this.pitch=Ot.degToRad(58),this.yaw=Ot.degToRad(-28),this.zoom=1,this.speedZoom=1,this.orbit=!1,this.baseYaw=this.yaw,this.basePitch=this.pitch,this.wide=1,this.shake=0}snap(e,t,n=0){this.focus.set(e,n,t),this.lead.set(0,0,0),this.apply(0)}update(e,t){let n=new H(t.vx,0,t.vy).multiplyScalar(.42);n.clampLength(0,14),this.lead.lerp(n,1-Math.exp(-e*2.2));let r=new H(t.x,t.elevation||0,t.y).add(this.lead);this.focus.lerp(r,1-Math.exp(-e*6));let i=Math.min(t.speed/45,1),a=1+i*i*(3-2*i)*this.speedZoom;this.zoom+=(a-this.zoom)*(1-Math.exp(-e*1.2)),this.shake=Math.max(0,this.shake-e*3);let o=1-Math.exp(-e*1.4);this.wide+=((this.orbit?1.7:1)-this.wide)*o;let s=this.orbit?Ot.degToRad(38):this.basePitch;this.pitch+=(s-this.pitch)*o,this.orbit?this.yaw+=e*.07:this.yaw+=Math.atan2(Math.sin(this.baseYaw-this.yaw),Math.cos(this.baseYaw-this.yaw))*o,this.apply(e)}addShake(e){this.shake=Math.min(1,this.shake+e)}apply(){let e=this.dist*this.zoom*this.wide,t=Math.sin(this.pitch)*e,n=Math.cos(this.pitch)*e,r=this.camera;if(r.position.set(this.focus.x-Math.sin(this.yaw)*n,t+this.focus.y,this.focus.z+Math.cos(this.yaw)*n),this.shake>0){let e=this.shake*this.shake*.6;r.position.x+=(Math.random()-.5)*e,r.position.y+=(Math.random()-.5)*e,r.position.z+=(Math.random()-.5)*e}r.lookAt(this.focus)}},Bm=class{constructor(){this.total=0,this.best=0,this.reset(),this.listeners=[]}reset(){this.chain=0,this.multiplier=1,this.chainTime=0,this.grace=0,this.drifting=!1,this.active=!1,this.angle=0}on(e){this.listeners.push(e)}emit(e,t){for(let n of this.listeners)n(e,t)}update(e,t){let n=Math.abs(t.slipAngle)*180/Math.PI;if(this.angle=n,this.drifting=t.speed>7&&n>12&&n<110&&t.localVx>0,this.drifting){this.active||(this.active=!0,this.chainTime=0,this.multiplier=1,this.chain=0,this.emit(`start`));let r=Math.min(n,70)/30,i=t.speed/10;this.chain+=r*i*60*e,this.chainTime+=e,this.grace=1.25;let a=Math.min(1+Math.floor(this.chainTime/2.5),9);a!==this.multiplier&&(this.multiplier=a,this.emit(`multiplier`,a))}else this.active&&(this.grace-=e,this.grace<=0&&this.bank())}bank(){if(!this.active)return;let e=Math.round(this.chain)*this.multiplier;this.total+=e,this.best=Math.max(this.best,e),this.emit(`bank`,{points:e,multiplier:this.multiplier}),this.reset()}crash(){if(!this.active)return;let e=Math.round(this.chain)*this.multiplier;this.emit(`crash`,{points:e}),this.reset()}get pending(){return Math.round(this.chain)*this.multiplier}},Vm=class{constructor(e){e.innerHTML=`
      <div class="panel-stack">
        <div class="panel"><span class="label">PTS</span><span class="value" id="hud-pts">0</span><span class="pop" id="hud-pop"></span></div>
        <div class="panel"><span class="label">TIME</span><span class="value" id="hud-time">0:00</span></div>
        <div class="panel small"><span class="label">BEST</span><span class="value" id="hud-best">0</span></div>
        <div class="panel small coins"><span class="label"><i class="coin"></i>COINS</span><span class="value" id="hud-coins">0</span><span class="coin-run" id="hud-coin-run"></span></div>
      </div>
      <div class="chain" id="hud-chain">
        <div class="chain-points" id="hud-chain-pts"></div>
        <div class="chain-mult" id="hud-chain-mult"></div>
        <div class="chain-bar"><div id="hud-grace"></div></div>
      </div>
      <div class="speedo">
        <span id="hud-speed">0</span><span class="unit">KM/H</span>
        <span class="gear" id="hud-gear">1</span>
      </div>
      <div class="chase-hud" id="hud-chase">
        <div class="chase-card">
          <div class="ch-top">
            <span class="siren" id="chase-siren"><i></i><i></i></span>
            <span class="ch-label">PURSUIT</span>
            <span class="ch-heat" id="chase-heat"><i></i><i></i><i></i><i></i><i></i></span>
          </div>
          <div class="ch-row">
            <div class="ch-time"><span id="chase-time">0:00</span><span class="tenths" id="chase-tenths">.0</span></div>
            <div class="ch-score" id="ch-score">
              <div class="ch-score-top"><span id="ch-score-label">SCORE</span><b class="ch-mult" id="ch-mult"></b></div>
              <div class="ch-score-val" id="ch-score-val">0</div>
              <div class="ch-score-bar"><div id="ch-score-grace"></div></div>
            </div>
          </div>
          <div class="ch-meta">
            <span class="ch-units" id="chase-units"></span>
            <span class="ch-best">BEST <b id="chase-best">0:00</b></span>
          </div>
          <div class="bust-meter" id="chase-bust">
            <span class="bust-label">BOXED IN</span>
            <span class="bust-segs"><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i></span>
          </div>
        </div>
      </div>
      <div class="busted" id="hud-busted">
        <div class="busted-big">BUSTED</div>
        <div class="busted-sub" id="busted-sub"></div>
        <div class="busted-coins" id="busted-coins"></div>
        <form class="busted-form" id="busted-form" hidden>
          <div class="busted-rank" id="busted-rank"></div>
          <div class="busted-entry">
            <input id="busted-name" maxlength="14" placeholder="YOUR NAME" autocomplete="off" spellcheck="false" />
            <button type="submit">SAVE</button>
          </div>
          <div class="busted-error" id="busted-error"></div>
        </form>
        <div class="busted-note" id="busted-note"></div>
        <div class="busted-board" id="busted-board"></div>
        <div class="busted-hint"><b>R</b> / <b>ENTER</b> go again &nbsp; <b>ESC</b> menu</div>
      </div>
      <div class="banner" id="hud-banner"></div>
      <div class="cop-arrows" id="cop-arrows"></div>
      <div class="cop-arrows" id="player-arrows"></div>
      <div class="mp-hud" id="hud-mp">
        <div class="mp-card">
          <div class="mp-room"><span class="mp-live"></span><span id="mp-room-name"></span><b id="mp-room-count"></b></div>
          <div class="mp-players" id="mp-players"></div>
        </div>
      </div>
      <div class="help" id="hud-help">
        <b>W / ↑</b> throttle &nbsp; <b>S / ↓</b> brake · reverse &nbsp; <b>A D / ← →</b> steer &nbsp; <b>SPACE</b> handbrake<br>
        <b>ESC</b> pause &nbsp; <b>R</b> reset &nbsp; <b>M</b> map · route &nbsp; <b>N</b> minimap &nbsp; <b>K</b> mute &nbsp; <b>T</b> settings &nbsp; <b>H</b> hide help
      </div>
    `,this.root=e,this.el=t=>e.querySelector(`#`+t),this.pts=this.el(`hud-pts`),this.pop=this.el(`hud-pop`),this.time=this.el(`hud-time`),this.best=this.el(`hud-best`),this.chain=this.el(`hud-chain`),this.chainPts=this.el(`hud-chain-pts`),this.chainMult=this.el(`hud-chain-mult`),this.grace=this.el(`hud-grace`),this.speed=this.el(`hud-speed`),this.gear=this.el(`hud-gear`),this.help=this.el(`hud-help`),this.chase=this.el(`hud-chase`),this.chaseTime=this.el(`chase-time`),this.chaseTenths=this.el(`chase-tenths`),this.chaseHeat=[...this.el(`chase-heat`).children],this.chaseUnits=this.el(`chase-units`),this.chaseBest=this.el(`chase-best`),this.chaseSiren=this.el(`chase-siren`),this.chaseBust=this.el(`chase-bust`),this.bustSegs=[...this.chaseBust.querySelectorAll(`.bust-segs i`)],this.chaseScore=this.el(`ch-score`),this.scoreLabel=this.el(`ch-score-label`),this.scoreMult=this.el(`ch-mult`),this.scoreVal=this.el(`ch-score-val`),this.scoreGrace=this.el(`ch-score-grace`),this.chaseShown={},this.busted=this.el(`hud-busted`),this.bustedSub=this.el(`busted-sub`),this.bustedForm=this.el(`busted-form`),this.bustedRank=this.el(`busted-rank`),this.bustedName=this.el(`busted-name`),this.bustedBoard=this.el(`busted-board`),this.bustedError=this.el(`busted-error`),this.bustedNote=this.el(`busted-note`),this.bustedCoins=this.el(`busted-coins`),this.coins=this.el(`hud-coins`),this.coinRun=this.el(`hud-coin-run`),this.shownCoins=null,this.bustedForm.addEventListener(`submit`,e=>{e.preventDefault();let t=this.bustedName.value.trim();if(!t||!this.onName)return;let n=this.onName;this.onName=null,this.bustedForm.hidden=!0,this.bustedName.blur(),n(t)}),this.banner=this.el(`hud-banner`),this.arrowBox=this.el(`cop-arrows`),this.arrows=[],this.shownTotal=0,this.popTimer=0,this.bannerTimer=0}showPop(e,t){this.pop.textContent=e,this.pop.className=`pop show `+(t||``),this.popTimer=2.2}update(e,{score:t,elapsed:n,speed:r,gear:i,coins:a=0,runCoins:o=null}){this.shownCoins===null&&(this.shownCoins=a);let s=a-this.shownCoins;this.shownCoins+=Math.abs(s)<1?s:s*Math.min(1,e*4),this.coins.textContent=Math.round(this.shownCoins).toLocaleString();let c=o===null?``:`+${o.toLocaleString()}`;this.coinRun.textContent!==c&&(this.coinRun.textContent=c);let l=t.total-this.shownTotal;this.shownTotal+=Math.abs(l)<1?l:l*Math.min(1,e*6),this.pts.textContent=Math.round(this.shownTotal).toLocaleString(),this.best.textContent=t.best.toLocaleString();let u=Math.floor(n/60),d=Math.floor(n%60);if(this.time.textContent=`${u}:${d.toString().padStart(2,`0`)}`,t.active?(this.chain.classList.add(`on`),this.chain.classList.toggle(`fading`,!t.drifting),this.chainPts.textContent=t.pending.toLocaleString(),this.chainMult.textContent=t.multiplier>1?`×${t.multiplier}`:``,this.grace.style.transform=`scaleX(${t.drifting?1:Math.max(0,t.grace/1.25)})`):this.chain.classList.remove(`on`),this.speed.textContent=Math.round(r*3.6),this.gear.textContent=i,this.root.classList.contains(`chase`)){let e=t.active;this.chaseScore.classList.toggle(`live`,e),this.chaseScore.classList.toggle(`fading`,e&&!t.drifting),this.scoreLabel.textContent=e?`CHAIN`:`SCORE`,this.scoreVal.textContent=e?t.pending.toLocaleString():Math.round(this.shownTotal).toLocaleString(),this.scoreMult.textContent=e&&t.multiplier>1?`×${t.multiplier}`:``,this.scoreGrace.style.transform=`scaleX(${e?t.drifting?1:Math.min(1,Math.max(0,t.grace/1.25)):0})`}this.popTimer>0&&(this.popTimer-=e,this.popTimer<=0&&this.pop.classList.remove(`show`))}showBanner(e,t=2.5){this.banner.textContent=e,this.banner.classList.add(`show`),this.bannerTimer=t}askName(e,t,n,r=``){this.onName=n,this.bustedError.textContent=r,this.bustedRank.textContent=e===1?`NEW #1 ON THE BOARD`:`#${e} ON THE BOARD`,this.bustedName.value=t,this.bustedForm.hidden=!1,setTimeout(()=>{this.bustedName.focus(),this.bustedName.select()},50)}showBustedNote(e){this.bustedNote.textContent=e}showCoins(e,t=null){if(!e){this.bustedCoins.innerHTML=``;return}let n=e=>e.toLocaleString();this.bustedCoins.innerHTML=`<div class="bc-total"><i class="coin"></i>+${n(e.total)} <span>COINS</span></div>
      <div class="bc-items">${e.items.map(e=>`<span>${e.label} <b>+${n(e.coins)}</b></span>`).join(``)}</div>
      <div class="bc-balance">${t===null?`Adding to your wallet…`:`Wallet <b>${n(t)}</b>`}</div>`}showBoard(e){this.bustedBoard.innerHTML=e}showBusted(e){this.bustedNote.textContent=``,e||(this.onName=null,this.bustedForm.hidden=!0,this.bustedBoard.innerHTML=``,this.bustedCoins.innerHTML=``,this.bustedName.blur()),this.bustedSub.textContent=e,this.busted.classList.toggle(`show`,!!e)}updateChase(e,t){if(this.chase.classList.toggle(`on`,t.active),this.bannerTimer>0&&(this.bannerTimer-=e,this.bannerTimer<=0&&this.banner.classList.remove(`show`)),!t.active)return;let n=this.chaseShown,r=(e,t,r)=>{n[e]!==t&&(n[e]=t,r(t))};r(`time`,Hm(t.time),e=>this.chaseTime.textContent=e),r(`tenths`,Math.floor(t.time*10%10),e=>this.chaseTenths.textContent=`.`+e),r(`best`,Hm(t.best),e=>this.chaseBest.textContent=e),r(`heat`,t.heat,e=>this.chaseHeat.forEach((t,n)=>t.classList.toggle(`on`,n<e))),r(`cops`,t.cops.length,e=>{this.chaseUnits.innerHTML=`<span>UNITS</span>`+Array.from({length:6},(t,n)=>`<i class="${n<e?`on`:``}"></i>`).join(``)}),r(`close`,t.nearest<45?2:+(t.nearest<90),e=>{this.chaseSiren.className=`siren`+(e===2?` fast`:e===1?` mid`:``)}),r(`bust`,Math.ceil(Math.min(1,t.pin/2)*this.bustSegs.length-1e-6),e=>this.bustSegs.forEach((t,n)=>t.classList.toggle(`on`,n<e))),this.chase.classList.toggle(`danger`,t.pin>.05)}playerArrows(e){this.playerArrowBox||(this.playerArrowBox=this.el(`player-arrows`),this.playerArrowEls=[]);let t=this.playerArrowEls;for(;t.length<e.length;){let e=document.createElement(`div`);e.className=`cop-arrow player-arrow`,e.innerHTML=`<div class="cop-arrow-head"></div><span></span>`,this.playerArrowBox.appendChild(e),t.push(e)}t.forEach((t,n)=>{let r=e[n];t.hidden=!r,r&&(t.style.transform=`translate(${r.x}px, ${r.y}px)`,t.style.setProperty(`--c`,r.color),t.firstChild.style.transform=`rotate(${r.angle}rad)`,t.lastChild.textContent=`${r.name} · ${Math.round(r.dist)}m`)})}copArrows(e){for(;this.arrows.length<e.length;){let e=document.createElement(`div`);e.className=`cop-arrow`,e.innerHTML=`<div class="cop-arrow-head"></div><span></span>`,this.arrowBox.appendChild(e),this.arrows.push(e)}let t=Math.floor(performance.now()/160)%2;this.arrows.forEach((n,r)=>{let i=e[r];n.hidden=!i,i&&(n.style.transform=`translate(${i.x}px, ${i.y}px)`,n.firstChild.style.transform=`rotate(${i.angle}rad)`,n.lastChild.textContent=`${Math.round(i.dist)}m`,n.classList.toggle(`blue`,(r+t)%2==1),n.classList.toggle(`near`,i.dist<45))})}setRoom(e,t){if(this.root.classList.toggle(`mp`,!!e),this.el(`hud-mp`).classList.toggle(`on`,!!e),!e)return;let n=e=>String(e).replace(/[&<>"']/g,e=>`&#${e.charCodeAt(0)};`);this.el(`mp-room-name`).textContent=e.name,this.el(`mp-room-count`).textContent=`${e.players.length}/${e.max}`,this.el(`mp-players`).innerHTML=e.players.map(r=>`<span class="mp-chip${r.id===t?` me`:``}" style="--c:${n(r.color||`#fff`)}">${jd(r.car)}<b>${n(r.name)}</b>${r.id===e.hostId?`<em>HOST</em>`:``}</span>`).join(``)}setChaseMode(e){this.time.parentElement.style.display=e?`none`:``,this.root.classList.toggle(`chase`,e)}toggleHelp(){this.help.classList.toggle(`hidden`)}};function Hm(e,t=!1){let n=Math.floor(e/60),r=Math.floor(e%60).toString().padStart(2,`0`);return t?`${n}:${r}.${Math.floor(e*10%10)}`:`${n}:${r}`}var Um={throttle:[`KeyW`,`ArrowUp`],brake:[`KeyS`,`ArrowDown`],left:[`KeyA`,`ArrowLeft`],right:[`KeyD`,`ArrowRight`],handbrake:[`Space`]},Wm=e=>!!(e&&(e.pressed||e.value>.5));function Gm(e,t,n,r){let i=e.buttons[t],a=i?i.value>0?i.value:+!!i.pressed:0;if(e.mapping!==`standard`&&e.axes.length>n){let t=e.axes[n];t<-.9&&(r.axisRest[n]=!0),r.axisRest[n]&&(a=Math.max(a,(t+1)/2))}return a<.04?0:a}var Km=class{constructor(){this.down=new Set,this.pressed=new Set,this.kbSteer=0,this.kbThrottle=0,this.usingGamepad=!1,this.state={throttle:0,brake:0,handbrake:0,steer:0},this.padPrev={},window.addEventListener(`keydown`,e=>{e.target instanceof HTMLInputElement||([`Space`,`ArrowUp`,`ArrowDown`,`ArrowLeft`,`ArrowRight`].includes(e.code)&&e.preventDefault(),this.down.has(e.code)||this.pressed.add(e.code),this.down.add(e.code),this.usingGamepad=!1)}),window.addEventListener(`keyup`,e=>this.down.delete(e.code)),window.addEventListener(`blur`,()=>this.down.clear())}any(e){return e.some(e=>this.down.has(e))}wasPressed(e){return this.pressed.has(e)}update(e){let t=+!!this.any(Um.left),n=+!!this.any(Um.right)-t,r=n===0?9:Math.sign(n)===Math.sign(this.kbSteer)?7:12;this.kbSteer+=Math.max(-r*e,Math.min(r*e,n-this.kbSteer));let i=+!!this.any(Um.throttle);this.kbThrottle+=Math.max(-8*e,Math.min(6*e,i-this.kbThrottle));let a={throttle:this.kbThrottle,brake:+!!this.any(Um.brake),handbrake:+!!this.any(Um.handbrake),steer:this.kbSteer},o=navigator.getGamepads?[...navigator.getGamepads()].filter(Boolean):[],s=null;for(let e of o){let t=this.padPrev[e.index]||={buttons:[],stickY:0,axisRest:{}};for(let[n,r]of[[12,`PadUp`],[13,`PadDown`],[14,`PadLeft`],[15,`PadRight`],[0,`PadA`],[1,`PadB`],[9,`PadStart`],[4,`PadLB`],[5,`PadRB`]]){let i=Wm(e.buttons[n]);i&&!t.buttons[n]&&this.pressed.add(r),t.buttons[n]=i}let n=e.axes[1]||0,r=n<-.6?-1:n>.6?1:Math.abs(n)<.3?0:t.stickY;r&&r!==t.stickY&&this.pressed.add(r<0?`PadUp`:`PadDown`),t.stickY=r;let i=e.axes[0]||0,a=.12,o=Math.abs(i)<a?0:Math.sign(i)*((Math.abs(i)-a)/.88),c=Gm(e,7,5,t),l=Gm(e,6,2,t),u=Wm(e.buttons[0])||Wm(e.buttons[1])||Wm(e.buttons[5])?1:0,d=Wm(e.buttons[3]),f=Math.abs(o)+c+l+u;f>.02&&(!s||f>s.active)&&(s={active:f,steer:o,rt:c,lt:l,hb:u,reset:d}),d&&!t.reset&&this.pressed.add(`PadY`),t.reset=d}return s&&(this.usingGamepad=!0),this.usingGamepad&&o.length&&(s||={steer:0,rt:0,lt:0,hb:0},a={throttle:s.rt,brake:s.lt,handbrake:s.hb,steer:Math.sign(s.steer)*Math.abs(s.steer)**1.4}),this.pressed.has(`PadY`)&&this.pressed.add(`KeyR`),this.state=a,a}endFrame(){this.pressed.clear()}},qm=class{constructor(){this.ctx=null,this.muted=!1,this.volume=.5;let e=()=>{this.init(),window.removeEventListener(`keydown`,e),window.removeEventListener(`pointerdown`,e)};window.addEventListener(`keydown`,e),window.addEventListener(`pointerdown`,e)}init(){if(this.ctx)return;let e=new AudioContext;this.ctx=e,this.master=e.createGain(),this.master.gain.value=this.muted?0:this.volume,this.master.connect(e.destination),this.engineGain=e.createGain(),this.engineGain.gain.value=0;let t=e.createBiquadFilter();t.type=`lowpass`,t.frequency.value=900,t.Q.value=2,this.engineFilter=t,this.osc1=e.createOscillator(),this.osc2=e.createOscillator(),this.osc1.type=`sawtooth`,this.osc2.type=`square`;let n=e.createGain();n.gain.value=.35,this.osc1.connect(t),this.osc2.connect(n).connect(t),t.connect(this.engineGain).connect(this.master),this.osc1.start(),this.osc2.start();let r=e.sampleRate*2,i=e.createBuffer(1,r,e.sampleRate),a=i.getChannelData(0);for(let e=0;e<r;e++)a[e]=Math.random()*2-1;let o=e.createBufferSource();o.buffer=i,o.loop=!0;let s=e.createBiquadFilter();s.type=`bandpass`,s.frequency.value=1100,s.Q.value=6,this.squealFilter=s,this.squealGain=e.createGain(),this.squealGain.gain.value=0,o.connect(s).connect(this.squealGain).connect(this.master),o.start(),this.sirenOsc=e.createOscillator(),this.sirenOsc.type=`triangle`,this.sirenOsc.frequency.value=950;let c=e.createOscillator();c.frequency.value=.4;let l=e.createGain();l.gain.value=320,c.connect(l).connect(this.sirenOsc.frequency),this.sirenGain=e.createGain(),this.sirenGain.gain.value=0,this.sirenOsc.connect(this.sirenGain).connect(this.master),this.sirenOsc.start(),c.start()}siren(e){this.ctx&&this.sirenGain.gain.setTargetAtTime(e*.045,this.ctx.currentTime,.2)}update(e,t,n){if(!this.ctx)return;let r=this.ctx.currentTime,i=28+e/60*1.1;this.osc1.frequency.setTargetAtTime(i,r,.03),this.osc2.frequency.setTargetAtTime(i*.5+1.5,r,.03),this.engineFilter.frequency.setTargetAtTime(500+t*1400+e*.08,r,.05),this.engineGain.gain.setTargetAtTime(.07+t*.09,r,.05),this.squealGain.gain.setTargetAtTime(Math.min(n,1)*.11,r,.06),this.squealFilter.frequency.setTargetAtTime(900+n*500,r,.1)}applyGain(){this.master&&(this.master.gain.value=this.muted?0:this.volume)}setMuted(e){this.muted=e,this.applyGain()}setVolume(e){this.volume=e,this.applyGain()}toggleMute(){return this.setMuted(!this.muted),this.muted}},Jm={min:2,max:6,default:4},Ym=[{id:`free`,name:`Free drive`},{id:`race`,name:`Race`},{id:`bomb`,name:`Bomber`}],Xm=class{constructor(){this.ws=null,this.status=`offline`,this.me=null,this.rooms=[],this.room=null,this.car=`hatch`,this.listeners=[],this.onState=null,this.onHit=null}on(e){this.listeners.push(e)}emit(e,t){for(let n of this.listeners)n(e,t)}get isHost(){return!!(this.room&&this.me&&this.room.hostId===this.me.id)}get playing(){return this.room?.state===`playing`}connect(e){if(e&&(this.car=e),this.ws&&this.ws.readyState<=1)return;this.status=`connecting`,this.emit(`status`);let t=new WebSocket(`${location.protocol===`https:`?`wss`:`ws`}://${location.host}/mp`);this.ws=t,t.onopen=()=>{this.status=`online`,this.send({t:`hello`,car:this.car}),this.send({t:`list`}),this.emit(`status`)},t.onmessage=e=>{let t;try{t=JSON.parse(e.data)}catch{return}this.handle(t)},t.onclose=()=>{if(this.ws!==t)return;let e=this.room;this.ws=null,this.status=`offline`,this.room=null,this.rooms=[],this.emit(`status`),e&&this.emit(`disconnected`)}}reconnect(){if(!this.ws||this.room)return;let e=this.ws;this.ws=null,e.close(),this.connect()}send(e){this.ws?.readyState===1&&this.ws.send(JSON.stringify(e))}handle(e){switch(e.t){case`welcome`:this.me={id:e.id,name:e.name,guest:e.guest},this.emit(`status`);break;case`rooms`:this.rooms=e.rooms,this.emit(`rooms`);break;case`joined`:this.room=e.room,this.emit(`joined`,e.room);break;case`room`:{let t=new Set((this.room?.players||[]).map(e=>e.id));this.room=e.room;for(let n of e.room.players)!t.has(n.id)&&n.id!==this.me?.id&&this.emit(`playerJoined`,n);this.emit(`room`,e.room);break}case`started`:this.room=e.room,this.emit(`started`,e.room);break;case`closed`:this.room=null,this.emit(`closed`,e);break;case`left`:this.emit(`playerLeft`,e);break;case`course`:this.room&&(this.room.course=e.course),this.emit(`course`,{course:e.course,by:e.by});break;case`state`:this.onState?.(e.id,e.s);break;case`hit`:this.onHit?.(e.from,e.dv);break;case`race`:this.room&&(this.room.race=e.race),this.emit(`race`,e.race);break;case`raceGate`:this.emit(`raceGate`,e);break;case`bomb`:this.room&&(this.room.bomb=e.bomb),this.emit(`bomb`,e.bomb);break;case`error`:this.emit(`error`,e.msg)}}setCar(e){this.car=e,this.send({t:`hello`,car:e})}list(){this.send({t:`list`})}create({name:e,password:t,max:n,mode:r,collide:i,levelId:a}){this.send({t:`create`,name:e,password:t,max:n,mode:r,collide:i,levelId:a})}raceStart(){this.send({t:`raceStart`})}raceLevel(e){this.send({t:`raceLevel`,levelId:e})}raceGate(e){this.send({t:`raceGate`,gate:e})}raceFinish(e){this.send({t:`raceFinish`,time:e})}bombStart(){this.send({t:`bombStart`})}bombBlast(e,t){this.send({t:`bombBlast`,x:e,y:t})}sendHit(e,t){this.send({t:`hit`,to:e,dv:t.map(e=>Math.round(e*100)/100)})}join(e,t=``){this.send({t:`join`,id:e,password:t})}leave(){this.send({t:`leave`}),this.room=null,this.emit(`room`,null)}start(){this.send({t:`start`})}setCourse(e){this.send({t:`course`,points:e})}sendState(e){let t=(e,t=100)=>Math.round(e*t)/t;this.send({t:`state`,s:[t(e.x),t(e.y),t(e.heading,1e3),t(e.vx),t(e.vy),t(e.steer,1e3),t(e.omega,1e3),t(e.elevation||0),t(e.roadPitch||0,1e3)]})}},Zm={easy:{label:`Easy`,grip:.85,top:.95,brake:.9,line:.8},normal:{label:`Normal`,grip:1.15,top:1,brake:1,line:.95},hard:{label:`Hard`,grip:1.6,top:1,brake:1.1,line:1}},Qm=`drift.raceRivals`;function $m(){try{let e=JSON.parse(localStorage.getItem(Qm));return{count:Number.isInteger(e?.count)&&e.count>=0&&e.count<=5?e.count:3,skill:e?.skill in Zm?e.skill:`normal`}}catch{return{count:3,skill:`normal`}}}function eh(e){try{localStorage.setItem(Qm,JSON.stringify(e))}catch{}}var th=[{name:`Mira`,car:`coupe`,paint:15909424,color:`#f2c230`},{name:`Kade`,car:`pickup`,paint:3650459,color:`#37b39b`},{name:`Juno`,car:`hatch`,paint:9067478,color:`#a77cf0`},{name:`Rook`,car:`coupe`,paint:2763827,color:`#9aa4ad`},{name:`Tavi`,car:`hatch`,paint:15764013,color:`#f08a2d`}],nh={linePasses:300,lineInside:.15,lateralG:85,tight:9,assistCap:1.4,brake:.9,track:2.5,align:5,lead:.1,yawGain:.3},rh=2.6,ih=7,ah=2,oh=1/60,sh=e=>Math.atan2(Math.sin(e),Math.cos(e)),ch=(e,t,n)=>e<t?t:e>n?n:e;function lh(e,t){let n=e.getSpacedPoints(Math.max(60,Math.ceil(e.getLength()/ah))),r=t?n.length-1:n.length,i=e=>t?(e%r+r)%r:ch(e,0,r-1),a=[],o=0;for(let e=0;e<r;e++){let t=n[i(e-1)],r=n[i(e+1)],s=n[e],c=r.x-t.x,l=r.z-t.z,u=Math.hypot(c,l)||1;e&&(o+=Math.hypot(s.x-n[e-1].x,s.z-n[e-1].z)),a.push({x:s.x,z:s.z,h:s.y||0,tx:c/u,tz:l/u,nx:-l/u,nz:c/u,s:o,line:0})}let s=t?o+Math.hypot(a[0].x-a[r-1].x,a[0].z-a[r-1].z):o,c=s/(t?r:r-1),l=new Float64Array(r),u=new Float64Array(r),d=Math.max(1,Math.round(8/c));for(let e=0;e<r;e++){let t=a[i(e-d)],n=a[i(e+d)],r=sh(Math.atan2(n.tz,n.tx)-Math.atan2(t.tz,t.tx))/(Math.hypot(n.x-t.x,n.z-t.z)||1),o=Math.min(ih,nh.lineInside/Math.max(Math.abs(r),1e-6));l[e]=r<0?-o:-7,u[e]=r>0?o:ih}let f=new Float64Array(r),p=new Float64Array(r),m=new Float64Array(r),h=e=>a[e].x+a[e].nx*f[e],g=e=>a[e].z+a[e].nz*f[e];for(let e of[48,24,12,6]){let n=Math.max(1,Math.round(e/c)),o=e=>t||e>=n&&e<r-n;for(let e=0;e<nh.linePasses;e++){for(let e=0;e<r;e++)p[e]=o(e)?h(i(e-n))-2*h(e)+h(i(e+n)):0,m[e]=o(e)?g(i(e-n))-2*g(e)+g(i(e+n)):0;for(let e=0;e<r;e++){if(!t&&(e<2*n||e>=r-2*n))continue;let o=p[i(e-n)]-2*p[e]+p[i(e+n)],s=m[i(e-n)]-2*m[e]+m[i(e+n)];f[e]=ch(f[e]-.05*(o*a[e].nx+s*a[e].nz),l[e],u[e])}}}return a.forEach((e,t)=>e.line=f[t]),{pts:a,n:r,closed:t,length:s,spacing:c,idx:i}}function uh(e,t,n){let{pts:r,n:i,closed:a,idx:o}=e,s=r.map(e=>ch(e.line*t+n,-7,ih)),c=r.map((e,t)=>e.x+e.nx*s[t]),l=r.map((e,t)=>e.z+e.nz*s[t]),u=r.map((e,t)=>{let n=o(t-1),r=o(t+1);return Math.atan2(l[r]-l[n],c[r]-c[n])}),d=Math.max(1,Math.round(6/e.spacing));return{off:s,heading:u,k:r.map((e,t)=>{let n=o(t-d),r=o(t+d),s=0;for(let e=t-d;e<t+d;e++)(a||e>=0&&e+1<i)&&(s+=Math.hypot(c[o(e+1)]-c[o(e)],l[o(e+1)]-l[o(e)]));return s?sh(u[r]-u[n])/s:0})}}function dh(e,t,n,r){let{pts:i,n:a,closed:o,idx:s}=e,c=fh(r)*n.top,l=t.k.map(e=>{e=Math.max(Math.abs(e),1e-4);let t=Math.min(nh.lateralG/(1+nh.tight*e),r.assistLatG*9.81*nh.assistCap)*n.grip;return Math.min(c,Math.sqrt(t/e),r.maxYawRate*.92/e)});for(let e=0;e<(o?2:1);e++)for(let e=a-2+ +!!o;e>=0;e--){let t=s(e+1),a=Math.hypot(i[t].x-i[e].x,i[t].z-i[e].z)||.5,o=(r.brakeForce+r.drag*l[t]*l[t])/r.mass*nh.brake*n.brake;l[e]=Math.min(l[e],Math.sqrt(l[t]*l[t]+2*o*a))}return l}function fh(e){let t=1,n=150;for(let r=0;r<40;r++){let r=(t+n)/2;e.enginePower>e.drag*r**3+e.rollingResistance*r*r?t=r:n=r}return t}var ph=class{constructor(e,{skill:t=Zm.normal,tuning:n={},lane:r=0,pace:i=1}={}){this.track=e,this.car=new Td(n),this.skill={...t,grip:t.grip*i,top:t.top*Math.sqrt(i)},this.line=uh(e,this.skill.line,r),this.profile=dh(e,this.line,this.skill,this.car.t),this.input={throttle:0,brake:0,handbrake:0,steer:0}}reset(e,t,n,r=0){this.car.reset(e,t,n),this.car.elevation=r,this.i=this.nearest(!0),this.shift=0,this.thinkAcc=oh,this.stuck=0,this.input={throttle:0,brake:0,handbrake:0,steer:0}}offsetAt(e){let t=this.track.pts[e],n=this.car;return(n.x-t.x)*t.nx+(n.y-t.z)*t.nz}nearest(e=!1){let{pts:t,n,idx:r}=this.track,i=this.car,a=this.i??0,o=1/0,s=e?0:-6,c=e?n:Math.ceil(60/this.track.spacing);for(let n=s;n<c;n++){let s=e?n:r(this.i+n),c=t[s],l=(i.x-c.x)**2+(i.y-c.z)**2+((i.elevation||0)-c.h)**2*4;l<o&&(o=l,a=s)}return!e&&o>225?this.nearest(!0):a}ahead(e,t){let{pts:n,n:r,closed:i}=this.track,a=e,o=0;for(;o<t;){let e=i?(a+1)%r:a+1;if(e>=r)break;o+=Math.hypot(n[e].x-n[a].x,n[e].z-n[a].z),a=e}return a}think(e,t=!1){let n=this.car,{pts:r}=this.track;this.i=this.nearest();let i=r[this.i],a=n.localVx,o=n.vx*i.tx+n.vy*i.tz,s=this.line,c=s.off[this.i],l=Math.min(this.profile[this.i],this.profile[this.ahead(this.i,4+a*.15)]),u=this.offsetAt(this.i);for(let t of e){let e=t.x-n.x,r=t.y-n.y,s=e*i.tx+r*i.tz;if(s<-2||s>16+Math.max(0,a)*.7)continue;let d=(t.x-i.x)*i.nx+(t.y-i.z)*i.nz,f=t.vx*i.tx+t.vy*i.tz;if(s<2.5){Math.abs(d-u)<2.6&&(c=d+Math.sign(u-d||1)*3);continue}if(f>o+1&&s>8||Math.abs(d-c)>3.2)continue;let p=[d+3.6,d-3.6].filter(e=>Math.abs(e)<=7.5);p.sort((e,t)=>Math.abs(e-u)-Math.abs(t-u)),p.length&&(c=ch(p[0],-7,ih)),(!p.length||Math.abs(u-c)>2)&&(l=Math.min(l,Math.max(0,f)+Math.max(0,s-6)*.8))}t&&(l=this.track.closed?Math.min(l,12):0),this.shift+=ch(c-s.off[this.i]-this.shift,-.25,.25);let d=this.ahead(this.i,1+Math.max(0,a)*nh.lead),f=u-ch(s.off[this.i]+this.shift,-7.5,7.5),p=Math.max(0,a),m=s.heading[this.i]+Math.atan2(-nh.track*f,p+3),h=p*s.k[d]+nh.align*sh(m-n.heading),g=n.t,_=g.maxSteer*(1+(g.highSpeedSteer-1)*ch(n.speed/40,0,1));this.input.steer=ch(Math.atan(h*rh/Math.max(a,2))/_+nh.yawGain*(h-n.omega),-1,1),a<l?(this.input.throttle=ch(.35+(l-a)*.4,0,1),this.input.brake=0):(this.input.throttle=a<l+.6?.2:0,this.input.brake=a>l+.8?ch((a-l)*.3,.15,1):0),Math.abs(n.slipAngle)>.3&&n.speed>6&&(this.input.throttle*=.3),this.input.handbrake=0,t&&!this.track.closed&&a<.5&&(this.input.brake=0)}step(e,t,n,r=!1){if(!n)return this.car.step(e,{throttle:0,brake:0,handbrake:1,steer:0}),!1;this.thinkAcc+=e,this.thinkAcc>=oh&&(this.thinkAcc=0,this.think(t,r)),this.car.step(e,this.input);let i=this.track.pts[this.i??0],a=Math.cos(this.car.heading)*i.tx+Math.sin(this.car.heading)*i.tz,o=!r&&(this.car.speed<2||a<-.2);return this.stuck=o?this.stuck+e:0,this.stuck>2.5}respawn(e=[]){let{pts:t}=this.track,n=t[this.nearest(!0)],r=0;for(let t of[0,4,-4])if(r=t,!e.some(e=>Math.hypot(e.x-(n.x+n.nx*t),e.y-(n.z+n.nz*t))<5))break;this.reset(n.x+n.nx*r,n.z+n.nz*r,Math.atan2(n.tz,n.tx),n.h)}};function mh(e){return th.slice(0,e).map((e,t)=>({...e,pace:1.02-t*.012,lane:[-1.2,1,-.4,1.4,-1.6][t]}))}var hh=e=>String(e??``).replace(/[&<>"']/g,e=>`&#${e.charCodeAt(0)};`),gh=e=>{let t=new Date(e);return Number.isNaN(t.getTime())?``:t.toLocaleDateString(void 0,{day:`numeric`,month:`short`})};function _h({entries:e=[],rows:t=10,highlight:n=0,shared:r=!1,formatValue:i=e=>Hm(e,!0),valueLabel:a=`TIME`,columns:o=[],empty:s=[`No runs on the board yet.`,`Complete a run to get on it.`],note:c=null}={}){let l=e.slice(0,t);return l.length?`<table class="board">
    <tr><th>#</th><th></th><th>NAME</th><th>${hh(a)}</th>${o.map(e=>`<th>${hh(e.label)}</th>`).join(``)}<th></th></tr>
    ${l.map((e,t)=>`<tr class="${t+1===n?`me`:``}">
      <td>${t+1}</td><td class="car">${jd(e.car)}</td><td>${hh(e.name)}${e.guest?` <span class="tag">GUEST</span>`:``}</td><td><b>${hh(i(e.time,e))}</b></td>
      ${o.map(t=>`<td class="${hh(t.className||``)}">${hh(t.value(e))}</td>`).join(``)}<td class="date">${gh(e.date)}</td></tr>`).join(``)}
  </table>
  <div class="board-note">${hh(c??(r?`Shared with everyone playing on this server`:`Saved in this browser only (server not reachable)`))}</div>`:`<div class="board-empty">${s.map(hh).join(`<br>`)}</div>`}var vh=class{constructor(e=`level1-v1`){this.level=e,this.key=`drift.raceScores.${e}`,this.list=[],this.shared=!1;try{let e=JSON.parse(localStorage.getItem(this.key));Array.isArray(e)&&(this.list=e)}catch{}}cache(){try{localStorage.setItem(this.key,JSON.stringify(this.list))}catch{}}async refresh(){try{let e=await fetch(`/api/race-scores?level=${encodeURIComponent(this.level)}`);if(!e.ok)throw Error();this.list=await e.json(),this.shared=!0,this.cache()}catch{this.shared=!1}}async submit(e,t,n=null){let r;try{r=await fetch(`/api/race-scores`,{method:`POST`,headers:{"Content-Type":`application/json`},body:JSON.stringify({...e,name:t})})}catch{this.shared=!1;let r={...e,name:n||t||`You`,guest:!n,date:new Date().toISOString()};return this.list.push(r),this.list.sort((e,t)=>e.time-t.time),this.list=this.list.slice(0,100),this.highlight=this.list.indexOf(r)+1,this.cache(),`Saved in this browser only · server unavailable`}let i=await r.json().catch(()=>({}));if(!r.ok)throw Error(i.error||`Could not save the race`);this.list=i.scores,this.highlight=i.rank,this.shared=!0,this.cache();let a=i.rank?`Saved · #${i.rank} on the leaderboard`:`Saved · your faster time stays on the leaderboard`;return i.archived?`${a} · original track version`:a}tableHtml(e=10,t=this.highlight){return _h({entries:this.list,rows:e,highlight:t,shared:this.shared,formatValue:e=>`${Number(e).toFixed(2)} s`,empty:[`No races on the board yet.`,`Finish this level to get on it.`]})}},yh={id:`level1-v1`,revision:1,name:`Level 1 · Coastal Sprint`,checkpoints:6,points:[[-35,0],[0,0],[100,0],[180,45],[200,140],[280,200],[390,180],[465,100],[560,100],[600,100]]},bh=e=>e.revision===1?e.id:`${e.id}-v${e.revision}`,xh=(e,t=!1)=>new ca(e.map(([e,t,n=0])=>new H(e,n,t)),t);function Sh(e){let t=typeof e?.name==`string`?e.name.trim():``;if(!t||t.length>60)throw Error(`Use a level name between 1 and 60 characters.`);let n=e.points;if(!Array.isArray(n)||n.length<4||n.length>30)throw Error(`Use 4–30 route points.`);for(let e of n)if(!Array.isArray(e)||e.length!==2&&e.length!==3||!e.every(e=>Number.isFinite(e)&&Math.abs(e)<=1e3))throw Error(`Keep route points inside the editor map.`);for(let e of n)if(e.length===3&&(e[2]<0||e[2]>60))throw Error(`Road height must be between 0 and 60 m.`);for(let e=1;e<n.length;e++)if(Math.hypot(n[e][0]-n[e-1][0],n[e][1]-n[e-1][1])<25)throw Error(`Keep neighboring route points at least 25 m apart.`);if(!Number.isInteger(e.checkpoints)||e.checkpoints<2||e.checkpoints>12)throw Error(`Choose 2–12 checkpoints.`);let r=e.closed===!0;if(r&&Math.hypot(n[0][0]-n.at(-1)[0],n[0][1]-n.at(-1)[1])<25)throw Error(`Keep the first and last route points at least 25 m apart; the circuit joins them automatically.`);let i=xh(n,r),a=i.getLength();if(a<250||a>3e3)throw Error(`Track length must be between 250 and 3,000 m.`);let o=i.getSpacedPoints(360);for(let e=1;e<o.length;e++)if(Math.abs(o[e].y-o[e-1].y)>Math.hypot(o[e].x-o[e-1].x,o[e].z-o[e-1].z)*.3)throw Error(`Make ramps gentler (maximum 30% grade).`);for(let e=0;e<o.length;e++)for(let t=e+1;t<o.length;t++){let n=(t-e)*a/360;if((r?Math.min(n,a-n):n)>55&&Math.hypot(o[e].x-o[t].x,o[e].z-o[t].z)<26&&Math.abs(o[e].y-o[t].y)<8)throw Error(`The track crosses itself or doubles back too closely. Move the route points apart.`)}return{name:t,closed:r,checkpoints:e.checkpoints,points:n.map(e=>[...e])}}var Ch=[{id:`racing`,label:`Racing`,desc:`Race custom tracks against computer rivals and the clock. Start with Level 1: Coastal Sprint.`},{id:`free`,label:`Free drive`,desc:`Cruise the endless city and chain drifts for points. Clip cones, thread the traffic, find a plaza and go sideways. Drive into a tune shop (the red wrench on the map) to change your car, paint, rims and drift marks.`},{id:`chase`,label:`Police chase`,desc:`The police are coming. Outrun them as long as you can: units cut you off at junctions and get sent ahead when you pull away. A hard hit or getting boxed in ends it.`},{id:`mp`,label:`Multiplayer`,desc:`Drive the same city with friends on this server. Host a room, or join one.`},{id:`scores`,label:`Leaderboard`,desc:`The longest police chases on this server.`}],wh=[{id:`controls`,label:`Controls`,desc:`Keyboard and gamepad layout.`},{id:`settings`,label:`Settings`,desc:`Handling, camera, traffic, volume and the city seed.`}],Th={racing:{title:`RACING`,items:()=>[]},title:{items:e=>[...Ch,e.user?{id:`account`,label:`Profile`,desc:`Your chase record and account.`}:{id:`login`,label:`Log in / Sign up`,desc:`Get an account to put your chases on the board under your name, from any device on this network.`},...wh]},pause:{title:`PAUSED`,items:(e,t)=>t?.room?[{id:`resume`,label:`Resume`},{id:`controls`,label:`Controls`},{id:`settings`,label:`Settings`},{id:`leaveroom`,label:`Leave room`}]:[{id:`resume`,label:`Resume`},{id:`restart`,label:`Restart`},{id:`controls`,label:`Controls`},{id:`settings`,label:`Settings`},{id:`quit`,label:`Quit to title`}]},mp:{title:`MULTIPLAYER`,items:()=>[{id:`host`,label:`Host game`,desc:`Open a room. Pick a name, a player limit and an optional password, then start when your friends are in.`},{id:`join`,label:`Join game`,desc:`See the rooms open on this server and jump into one.`},{id:`back`,label:`Back`}]},host:{title:`HOST A GAME`,items:()=>[]},join:{title:`JOIN A GAME`,items:(e,t)=>[...(t?.rooms||[]).map(e=>({id:`room`,room:e,label:e.name})),{id:`refresh`,label:`Refresh`},{id:`back`,label:`Back`}]},joinpw:{title:`PASSWORD`,items:()=>[]},lobby:{title:`LOBBY`,items:(e,t)=>t?.isHost?[{id:`start`,label:`Start game`},{id:`leavelobby`,label:`Leave`}]:[{id:`leavelobby`,label:`Leave`}]},controls:{title:`CONTROLS`,items:()=>[{id:`back`,label:`Back`}]},scores:{title:`LEADERBOARD · POLICE CHASE`,items:()=>[{id:`back`,label:`Back`}]},account:{title:`PROFILE`,items:()=>[{id:`logout`,label:`Log out`},{id:`back`,label:`Back`}]},auth:{title:``,items:()=>[]}},Eh=[[`Throttle`,`W / ↑`,`RT`],[`Brake · reverse`,`S / ↓`,`LT`],[`Steer`,`A D / ← →`,`Left stick`],[`Handbrake · drift`,`Space`,`A / B / RB`],[`Reset to junction`,`R`,`Y`],[`Pause`,`Esc`,`Start`],[`Map · build a route`,`M`,``],[`Fold the minimap`,`N`,``],[`Mute`,`K`,``],[`Hide help`,`H`,``]],Dh=e=>String(e).replace(/[&<>"']/g,e=>`&#${e.charCodeAt(0)};`),Oh=e=>Ym.find(t=>t.id===e)?.name||e,kh=`<svg class="lock" viewBox="0 0 16 18" aria-label="Password"><rect x="2" y="8" width="12" height="9" rx="1.5" fill="currentColor"/><path d="M5 8V5.5a3 3 0 0 1 6 0V8" fill="none" stroke="currentColor" stroke-width="2"/></svg>`,Ah={mp:`title`,host:`mp`,join:`mp`,joinpw:`join`,lobby:`mp`},jh=[`auth`,`host`,`joinpw`],Mh=class{constructor(e,{onSelect:t,stats:n,board:r,levels:i,account:a,net:o}){this.net=o,this.onSelect=t,this.levels=i,this.board=r,this.stats=n,this.account=a,this.screen=null,this.back=null,this.index=0,this.items=[],e.insertAdjacentHTML(`beforeend`,`<div id="menu" class="menu">
        <div class="menu-shade"></div>
        <div class="menu-main">
          <div class="logo">
            <div class="logo-word">DRIFT<span class="logo-city">CITY</span></div>
            <div class="logo-rule"></div>
            <div class="logo-sub">ENDLESS STREETS · NO BRAKES REQUIRED</div>
          </div>
          <div class="menu-title" id="menu-title"></div>
          <nav class="menu-list" id="menu-list"></nav>
          <div class="menu-error" id="menu-error" role="alert"></div>
          <div class="menu-user" id="menu-user"></div>
        </div>
        <aside class="menu-card" id="menu-card"></aside>
        <div class="menu-foot"><b>↑ ↓</b> select &nbsp; <b>ENTER</b> confirm &nbsp; <b>ESC</b> back</div>
      </div>`),this.el=e.querySelector(`#menu`),this.list=e.querySelector(`#menu-list`),this.title=e.querySelector(`#menu-title`),this.card=e.querySelector(`#menu-card`),this.userEl=e.querySelector(`#menu-user`),this.errorEl=e.querySelector(`#menu-error`),window.addEventListener(`keydown`,e=>this.key(e)),a.on(()=>{this.renderUser(),this.screen===`title`?this.show(`title`,null,this.index):this.screen===`account`&&this.renderCard()}),o.on((e,t)=>{e===`rooms`&&this.screen===`join`?this.show(`join`,this.back,this.index):e===`room`&&this.screen===`lobby`&&o.room?this.show(`lobby`,this.back,this.index):e===`status`&&[`mp`,`join`,`host`].includes(this.screen)?this.renderCard():e===`error`&&this.showError(t)})}showError(e){let t=this.list.querySelector(`.auth-error`);if(t){t.textContent=e,this.list.querySelector(`[type=submit]`)?.removeAttribute(`disabled`);return}this.errorEl.textContent=e,clearTimeout(this.errorTimer),this.errorTimer=setTimeout(()=>this.errorEl.textContent=``,4e3)}get isOpen(){return this.screen!==null}show(e,t=null,n=0){this.screen=e,this.back=t;let r=Th[e];if(this.items=r.items(this.account,this.net),e===`racing`&&(this.items=this.racingItems()),this.errorEl.textContent=``,this.el.className=`menu open screen-${e}`,document.body.classList.add(`in-menu`),document.body.classList.toggle(`menu-title-screen`,e===`title`),this.title.textContent=r.title||``,this.renderUser(),e===`auth`)return this.showAuth();if(e===`host`)return this.showHost();if(e===`joinpw`)return this.showJoinPassword();this.list.innerHTML=this.items.map(e=>e.track?`<span class="mi-num">${e.track.num}</span><span class="mi-name">${Dh(e.track.name)}</span>`:e.value===void 0?e.room?`<span class="mi-room-name">${e.room.locked?kh:``}${Dh(e.room.name)}</span><span class="mi-room-meta">${e.room.count>=e.room.max?`FULL`:`${e.room.count}/${e.room.max}`}</span>`:`<span>${Dh(e.label)}</span>`:`<span>${Dh(e.label)}</span><span class="mi-value"><i data-dir="-1" class="${e.first?`end`:``}">‹</i><b>${Dh(e.value)}</b><i data-dir="1" class="${e.last?`end`:``}">›</i></span>`).map((e,t)=>{let n=this.items[t],r=`${n.group&&n.group!==this.items[t-1]?.group?`<div class="menu-group">${Dh(n.group)}</div>`:``}<button class="menu-item${n.room?` has-room`:``}${n.track?` has-track`:``}${n.value===void 0?``:` has-value`}${n.id===`back`?` is-back`:``}${n.off?` is-off`:``}" data-k="${t}">${e}</button>`,i=n.col!==void 0&&n.col!==this.items[t-1]?.col?`${t?`</div>`:``}<div class="menu-col col-${n.col}">`:``,a=n.col!==void 0&&t===this.items.length-1?`</div>`:``;return i+r+a}).join(``),this.list.querySelectorAll(`.menu-item`).forEach(e=>{let t=Number(e.dataset.k);e.addEventListener(`mouseenter`,()=>this.highlight(t)),e.addEventListener(`click`,e=>{let n=e.target.closest(`[data-dir]`);n?this.adjust(Number(n.dataset.dir),t):this.choose(t)})}),this.highlight(Math.min(n,this.items.length-1))}racingItems(){let e=$m(),t=Zm[e.skill].label,n=Object.keys(Zm);return[...this.levels().map((e,t)=>{let[,n,r]=e.name.match(/^level\s*(\d+)(?:\s*[·:\-–]\s*(.+))?$/i)||[];return{id:`race`,col:0,group:`Choose a track`,level:e,track:{num:n||t+1,name:r||e.name},label:e.name}}),{id:`rivals`,col:1,group:`Race settings`,label:`Opponents`,value:e.count||`None`,first:!e.count,last:e.count===5,desc:`Computer drivers on the grid with you (0–5). They drive the same car you do. Your fastest ghost always races too.`},{id:`rivalSkill`,col:1,group:`Race settings`,label:`Difficulty`,value:t,off:!e.count,first:e.skill===n[0],last:e.skill===n.at(-1),desc:`How fast the computer drivers are: Easy, Normal or Hard. Hard rivals run right with the best times on the leaderboard.${e.count?``:` Only matters once you add opponents.`}`},...this.account.user?.role===`admin`?[{id:`levelEditor`,col:1,group:`Admin`,label:`Level maker`,desc:`Create, modify, and delete race tracks.`}]:[],{id:`back`,col:1,label:`Back`}]}sideways(e){if(this.adjust(e))return!0;let t=this.items[this.index];if(t?.col===void 0)return!1;let n=t.col+e;if(n===t.col||!this.items.some(e=>e.col===n))return!0;let r=this.items[this.colIndex?.[n]]?.col===n?this.colIndex[n]:this.items.findIndex(e=>e.col===n);return this.highlight(r),!0}trackBoard(e){let t=bh(e);this.trackBoards||=new Map;let n=this.trackBoards.get(t);return n||(n=new vh(t),this.trackBoards.set(t,n),n.refresh().then(()=>this.screen===`racing`&&this.items[this.index]?.level===e&&this.renderCard())),n}trackCardHtml(e){let t=e.level,n=$m(),r=n.count?`${n.count} · ${Zm[n.skill].label.toUpperCase()}`:`GHOST ONLY`;return`<div class="card-label">TRACK ${Dh(e.track.num)}</div>
      <div class="profile-name">${Dh(e.track.name)}</div>
      <div class="profile-grid">
        <div><span>GATES</span><b>${t.checkpoints}</b></div>
        <div><span>LAYOUT</span><b class="small">${t.closed?`CIRCUIT`:`SPRINT`}</b></div>
        <div><span>OPPONENTS</span><b class="small">${r}</b></div>
      </div>
      <div class="card-label card-sub">FASTEST TIMES</div>
      ${this.trackBoard(t).tableHtml(5,0)}`}close(){this.screen=null,this.el.className=`menu`,document.body.classList.remove(`in-menu`,`menu-title-screen`)}renderUser(){let e=this.account;this.userEl.innerHTML=e.user?`<span class="dot"></span>SIGNED IN AS <b>${Dh(e.user.username)}</b>`:e.online?`PLAYING AS <b>GUEST</b>`:`OFFLINE · <b>GUEST</b>`,this.userEl.hidden=![`title`,`account`].includes(this.screen)}highlight(e){if(!this.items.length)return;this.index=(e+this.items.length)%this.items.length;let t=this.items[this.index]?.col;t!==void 0&&((this.colIndex||={})[t]=this.index),this.list.querySelectorAll(`.menu-item`).forEach((e,t)=>{e.classList.toggle(`on`,t===this.index),t===this.index&&e.parentElement.scrollHeight>e.parentElement.clientHeight&&e.scrollIntoView({block:`nearest`})}),this.renderCard()}renderCard(){let e=this.items[this.index],t=this.stats(),n=e=>{this.card.innerHTML=e,this.card.classList.add(`show`,`wide`)};if(this.screen===`controls`)return n(`<table class="controls">
        <tr><th></th><th>KEYBOARD</th><th>GAMEPAD</th></tr>
        ${Eh.map(([e,t,n])=>`<tr><td>${e}</td><td><b>${t}</b></td><td>${n}</td></tr>`).join(``)}
      </table>`);if(this.screen===`racing`&&e?.level)return n(this.trackCardHtml(e));if(this.screen===`scores`)return n(this.board().html);if(this.screen===`account`)return n(this.profileHtml());if(this.screen===`lobby`)return n(this.lobbyHtml());if(this.screen===`join`)return this.simpleCard(this.joinCardHtml(e));if(this.screen===`mp`)return this.simpleCard(this.mpCardHtml(e));if(this.card.classList.remove(`wide`),!e?.desc){this.card.classList.remove(`show`);return}let r=e.id===`free`?`<div class="card-stat"><span>BEST CHAIN</span><b>${t.drift}</b></div>`:e.id===`chase`?`<div class="card-stat"><span>${this.account.user?`YOUR BEST`:`LONGEST CHASE`}</span><b>${t.chase}</b></div>
             <div class="card-stat"><span>COINS</span><b>${this.account.coins.toLocaleString()}</b></div>`:``,i=e.value===void 0?``:`<div class="board-note">← → or Enter to change</div>`;this.card.innerHTML=`<div class="card-label">${Dh(e.label.toUpperCase())}</div><p>${Dh(e.desc)}</p>${r}${i}`,this.card.classList.add(`show`)}simpleCard(e){this.card.innerHTML=e,this.card.classList.remove(`wide`),this.card.classList.toggle(`show`,!!e)}netStatusHtml(){let e=this.net;return e.status===`connecting`?`<div class="card-stat"><span>CONNECTING…</span><b></b></div>`:e.status===`online`?`<div class="card-stat"><span>YOU APPEAR AS</span><b class="mp-me">${jd(this.account.car)}${Dh(e.me?.name||``)}</b></div>
      ${e.me?.guest?`<div class="board-note">Log in from the title menu to play under your account name.</div>`:``}`:`<div class="card-stat"><span>CAN'T REACH THE SERVER</span><b>✕</b></div>`}mpCardHtml(e){return e?.desc?`<div class="card-label">${Dh(e.label.toUpperCase())}</div><p>${e.desc}</p>${this.netStatusHtml()}`:``}joinCardHtml(e){let t=e?.room;if(!t)return this.net.rooms.length?``:`<div class="card-label">NO ROOMS YET</div><p>Nobody is hosting right now. Host a game and your friends will see it here.</p>${this.netStatusHtml()}`;let n=t.count>=t.max;return`<div class="card-label">${t.locked?`PASSWORD ROOM`:`OPEN ROOM`}</div>
      <div class="profile-name">${Dh(t.name)}</div>
      <div class="profile-grid">
        <div><span>HOST</span><b class="small">${Dh(t.host)}</b></div>
        <div><span>PLAYERS</span><b>${t.count}/${t.max}</b></div>
        <div><span>MODE</span><b class="small">${Oh(t.mode)}</b></div>
      </div>
      ${t.level?`<div class="board-note">Track: ${Dh(t.level)}</div>`:``}
      <div class="board-note">Collisions ${t.collide===!1?`off`:`on`}. ${n?`This room is full.`:t.state===`playing`?`In game: you drop straight in.`:`In the lobby, waiting for the host to start.`}</div>`}lobbyHtml(){let e=this.net.room;if(!e)return``;let t=this.net.me?.id,n=e.players.find(t=>t.id===e.hostId);return`<div class="card-label">${e.locked?`PASSWORD ROOM`:`OPEN ROOM`} · ${Oh(e.mode).toUpperCase()} · COLLISIONS ${e.collide===!1?`OFF`:`ON`}</div>
      <div class="profile-name">${Dh(e.name)}</div>
      <div class="lobby-players">
        ${e.players.map(n=>`<div class="lobby-player" style="--c:${Dh(n.color||`#1d2326`)}"><i class="swatch"></i>${jd(n.car)}<span>${Dh(n.name)}</span>
              ${n.id===e.hostId?`<em class="tag-host">HOST</em>`:``}${n.id===t?`<em class="tag-you">YOU</em>`:``}</div>`).join(``)}
        ${Array.from({length:e.max-e.players.length},()=>`<div class="lobby-player empty"><span>Open slot</span></div>`).join(``)}
      </div>
      <div class="board-note">${this.net.isHost?`Start whenever you like. People can still join after the game starts.`:`Waiting for ${Dh(n?.name||`the host`)} to start…`}</div>`}showHost(){let e=this.net,t=this.hostPlayers||Jm.default,n=this.hostMode||Ym[0].id,r=this.hostCollide??!0,i=this.levels();i.some(e=>e.id===this.hostLevel)||(this.hostLevel=i[0]?.id);let a=(e,t,n)=>`<div class="seg" data-name="${e}">${t.map(([e,t,r])=>`<button type="button" data-v="${e}" class="${String(e)===String(n)?`on`:``}"${r?` disabled`:``}>${t}</button>`).join(``)}</div>`;this.list.innerHTML=`<form class="auth-form host-form" autocomplete="off">
        <label>ROOM NAME<input name="room" maxlength="24" placeholder="${Dh((e.me?.name||`My`)+`'s room`)}" spellcheck="false" /></label>
        <label>PASSWORD <small>OPTIONAL</small><input name="password" type="password" maxlength="32" autocomplete="new-password" placeholder="Leave empty for an open room" /></label>
        <label>MAX PLAYERS</label>
        ${a(`players`,Array.from({length:Jm.max-Jm.min+1},(e,t)=>[Jm.min+t,Jm.min+t]),t)}
        <label>MODE</label>
        ${a(`mode`,Ym.map(e=>[e.id,e.name]),n)}
        <div class="host-level"${n===`race`?``:` hidden`}>
          <label>TRACK</label>
          <div class="level-list">${i.length?i.map(e=>`<button type="button" data-level="${Dh(e.id)}" class="${e.id===this.hostLevel?`on`:``}"><b>${Dh(e.name)}</b><span>${e.checkpoints} checkpoints${e.closed?` · circuit`:``}</span></button>`).join(``):`<span class="level-none">No race levels yet. An admin can make one in the Level maker.</span>`}</div>
        </div>
        <label>COLLISIONS</label>
        ${a(`collide`,[[`on`,`On`],[`off`,`Off · drive through each other`]],r?`on`:`off`)}
        <div class="auth-error" role="alert"></div>
        <button type="submit" class="menu-item on auth-submit"><span>Create room</span></button>
      </form>`;let o=this.list.querySelector(`form`);o.querySelectorAll(`.seg`).forEach(e=>e.querySelectorAll(`button:not([disabled])`).forEach(t=>t.addEventListener(`click`,()=>{e.querySelectorAll(`button`).forEach(e=>e.classList.toggle(`on`,e===t)),e.dataset.name===`players`?this.hostPlayers=Number(t.dataset.v):e.dataset.name===`collide`?this.hostCollide=t.dataset.v===`on`:(this.hostMode=t.dataset.v,o.querySelector(`.host-level`).hidden=this.hostMode!==`race`)}))),o.querySelectorAll(`.level-list button`).forEach(e=>e.addEventListener(`click`,()=>{this.hostLevel=e.dataset.level,o.querySelectorAll(`.level-list button`).forEach(t=>t.classList.toggle(`on`,t===e))})),o.addEventListener(`submit`,t=>{if(t.preventDefault(),e.status!==`online`){o.querySelector(`.auth-error`).textContent=`Can't reach the server`;return}let n=this.hostMode||Ym[0].id;if(n===`race`&&!this.hostLevel){o.querySelector(`.auth-error`).textContent=`Pick a track`;return}o.querySelector(`.auth-submit`).disabled=!0,e.create({name:o.room.value.trim(),password:o.password.value,max:this.hostPlayers||Jm.default,mode:n,collide:this.hostCollide??!0,levelId:n===`race`?this.hostLevel:void 0})}),this.simpleCard(`<div class="card-label">HOST A GAME</div>
      <p>Your room shows up in everyone's Join list. With a password, only people you give it to can get in.</p>
      <p><b>Free drive:</b> you wait in the lobby and start when you're ready. <b>Race:</b> everyone goes straight onto your track and drives around until you press Start race; after each race you can race again or change the map.</p>${this.netStatusHtml()}`),setTimeout(()=>o.room.focus(),30)}showJoinPassword(){let e=this.pendingRoom;this.list.innerHTML=`<form class="auth-form" autocomplete="off">
        <label>PASSWORD FOR ${Dh(e?.name||`THIS ROOM`).toUpperCase()}<input name="password" type="password" maxlength="32" autocomplete="off" required /></label>
        <div class="auth-error" role="alert"></div>
        <button type="submit" class="menu-item on auth-submit"><span>Join</span></button>
      </form>`;let t=this.list.querySelector(`form`);t.addEventListener(`submit`,n=>{n.preventDefault(),t.querySelector(`.auth-error`).textContent=``,t.querySelector(`.auth-submit`).disabled=!0,this.net.join(e.id,t.password.value)}),this.simpleCard(`<div class="card-label">PASSWORD ROOM</div><p>Ask the host for the password.</p>`),setTimeout(()=>t.password.focus(),30)}profileHtml(){let{user:e,stats:t}=this.account;if(!e)return``;let n=t?.since?new Date(t.since).toLocaleDateString(void 0,{day:`numeric`,month:`short`,year:`numeric`}):``;return`<div class="card-label">PROFILE</div>
      <div class="profile-name">${jd(e.car)}${Dh(e.username)}</div>
      <div class="profile-grid">
        <div><span>BEST CHASE</span><b>${t?.best?Hm(t.best,!0):`—`}</b></div>
        <div><span>BOARD RANK</span><b>${t?.rank?`#`+t.rank:`—`}</b></div>
        <div><span>CHASES</span><b>${t?.runs??0}</b></div>
        <div><span>COINS</span><b>${(e.coins||0).toLocaleString()}</b></div>
      </div>
      ${n?`<div class="board-note">Member since ${n}</div>`:``}`}showAuth(e=this.authMode||`login`,t=``){this.authMode=e;let n=e===`signup`;this.list.innerHTML=`<form class="auth-form" autocomplete="on">
        <div class="auth-tabs">
          <button type="button" data-mode="login" class="${n?``:`on`}">LOG IN</button>
          <button type="button" data-mode="signup" class="${n?`on`:``}">SIGN UP</button>
        </div>
        <label>USERNAME<input name="username" maxlength="14" autocomplete="username" spellcheck="false" required /></label>
        <label>PASSWORD<input name="password" type="password" maxlength="200" autocomplete="${n?`new-password`:`current-password`}" required /></label>
        <div class="auth-error" role="alert">${Dh(t)}</div>
        <button type="submit" class="menu-item on auth-submit"><span>${n?`Create account`:`Log in`}</span></button>
        ${this.back?``:`<button type="button" class="auth-guest">Play as guest</button>`}
      </form>`;let r=this.list.querySelector(`form`),i=r.querySelector(`.auth-error`),a=this.authDraft||{};r.username.value=a.username||``,r.querySelectorAll(`.auth-tabs button`).forEach(e=>e.addEventListener(`click`,()=>{this.authDraft={username:r.username.value},this.showAuth(e.dataset.mode)})),r.querySelector(`.auth-guest`)?.addEventListener(`click`,()=>{this.account.playAsGuest(),this.show(`title`)}),r.addEventListener(`submit`,async e=>{e.preventDefault();let t=r.querySelector(`.auth-submit`);t.disabled=!0,i.textContent=``;try{let e=r.username.value.trim();n?await this.account.signup(e,r.password.value):await this.account.login(e,r.password.value),this.authDraft=null,this.show(`title`),this.onSelect(`authed`)}catch(e){i.textContent=e.message,t.disabled=!1,r.password.select()}}),this.card.innerHTML=`<div class="card-label">${n?`NEW ACCOUNT`:`WELCOME BACK`}</div>
      <p>${n?`Pick a username and password. No email needed. Your chase times go on the board under your name, and you can log in from any device on this network.`:`Log in to put your chase times on the board under your name. This device will remember you.`}</p>`,this.card.classList.remove(`wide`),this.card.classList.add(`show`),setTimeout(()=>(r.username.value?r.password:r.username).focus(),30)}choose(e=this.index){let t=this.items[e];if(t){if(t.id===`racing`)return this.onSelect(`refreshLevels`),this.trackBoards=null,this.show(`racing`,this.screen);if(t.id===`controls`)return this.show(`controls`,this.screen);if(t.value!==void 0)return this.adjust(1,e,!0);if(t.id===`scores`){this.show(`scores`,this.screen),this.board().refresh.then(()=>this.screen===`scores`&&this.renderCard());return}if(t.id===`login`)return this.show(`auth`,this.screen);if(t.id===`mp`)return this.net.connect(this.account.car),this.show(`mp`,this.screen);if(t.id===`host`)return this.onSelect(`refreshLevels`),this.show(`host`,`mp`);if(t.id===`join`)return this.net.list(),this.show(`join`,`mp`);if(t.id===`refresh`)return this.net.list();if(t.id===`room`){let e=t.room;return e.count>=e.max?this.showError(`That room is full`):e.locked?(this.pendingRoom=e,this.show(`joinpw`,`join`)):this.net.join(e.id)}if(t.id===`start`)return this.net.start();if(t.id===`leavelobby`)return this.net.leave(),this.show(`mp`,`title`);if(t.id===`account`){this.show(`account`,this.screen),this.account.refresh();return}if(t.id===`logout`){this.account.logout().then(()=>this.show(`auth`));return}if(t.id===`back`)return this.goBack();this.onSelect(t.id,this.screen,t.level)}}adjust(e,t=this.index,n=!1){let r=this.items[t];if(r?.value===void 0)return!1;let i=$m(),a=Object.keys(Zm),o=(t,r)=>n?(t+e+r)%r:Math.max(0,Math.min(r-1,t+e));return r.id===`rivals`?i.count=o(i.count,6):i.skill=a[o(a.indexOf(i.skill),a.length)],eh(i),this.items=this.racingItems(),this.list.querySelectorAll(`.menu-item`).forEach((e,t)=>{let n=this.items[t];if(n?.value===void 0)return;e.querySelector(`.mi-value b`).textContent=n.value,e.classList.toggle(`is-off`,!!n.off);let[r,i]=e.querySelectorAll(`.mi-value i`);r.classList.toggle(`end`,!!n.first),i.classList.toggle(`end`,!!n.last)}),this.renderCard(),!0}goBack(){this.screen===`lobby`&&this.net.leave();let e=this.back||Ah[this.screen];e?this.show(e,e===`title`?null:Ah[e]):this.screen===`pause`&&this.onSelect(`resume`,`pause`)}key(e){if(!this.isOpen||document.querySelector(`#settings.open`))return;let t=e.code;if(e.target instanceof HTMLInputElement){if(t!==`Escape`)return;this.goBack()}else if(t===`ArrowUp`||t===`KeyW`)this.highlight(this.index-1);else if(t===`ArrowDown`||t===`KeyS`)this.highlight(this.index+1);else if(t!==`ArrowLeft`&&t!==`KeyA`&&t!==`ArrowRight`&&t!==`KeyD`||!this.sideways(t===`ArrowLeft`||t===`KeyA`?-1:1)){if((t===`Enter`||t===`Space`)&&!jh.includes(this.screen))this.choose();else if(t===`Escape`||t===`Backspace`)this.goBack();else return}e.preventDefault(),e.stopImmediatePropagation()}pad(e){!this.isOpen||jh.includes(this.screen)||document.querySelector(`#settings.open`)||(e.wasPressed(`PadUp`)&&this.highlight(this.index-1),e.wasPressed(`PadDown`)&&this.highlight(this.index+1),e.wasPressed(`PadLeft`)&&this.sideways(-1),e.wasPressed(`PadRight`)&&this.sideways(1),e.wasPressed(`PadA`)&&this.choose(),e.wasPressed(`PadB`)&&this.goBack())}},Nh=`drift.chaseScores`,Ph=`drift.playerName`,Fh=class{constructor(){this.list=this.local(),this.shared=!1,this.refresh()}local(){try{return JSON.parse(localStorage.getItem(Nh)||`[]`)}catch{return[]}}saveLocal(){try{localStorage.setItem(Nh,JSON.stringify(this.list.slice(0,100)))}catch{}}async refresh(){try{let e=await fetch(`/api/scores`);if(!e.ok)throw Error(e.status);this.list=await e.json(),this.shared=!0,this.saveLocal()}catch{this.shared=!1}return this.list}rankFor(e){let t=this.list.filter(t=>t.time>=e).length;return t<10?t+1:0}get lastName(){try{return localStorage.getItem(Ph)||``}catch{return``}}async submit(e,t,n,r,i=null,a=0){if(e)try{localStorage.setItem(Ph,e)}catch{}let o;try{o=await fetch(`/api/scores`,{method:`POST`,headers:{"Content-Type":`application/json`},body:JSON.stringify({name:e,time:t,heat:n,car:r,points:a})})}catch{let a={name:i||e||`You`,guest:!i,time:Math.round(t*10)/10,heat:n,car:r,date:new Date().toISOString()};return this.list.push(a),this.list.sort((e,t)=>t.time-e.time),this.saveLocal(),this.highlight=this.list.indexOf(a)+1,{rank:this.highlight,personalBest:!1,coins:null}}let s=await o.json().catch(()=>({}));if(!o.ok)throw Error(s.error||`Could not save the run`);return this.list=s.scores,this.shared=!0,this.saveLocal(),this.highlight=s.rank,{rank:s.rank,personalBest:s.personalBest,coins:s.coins||null}}tableHtml(e=10,t=this.highlight){return _h({entries:this.list,rows:e,highlight:t,shared:this.shared,columns:[{label:`HEAT`,className:`heat`,value:e=>`★`.repeat(Math.max(0,Math.min(5,Number(e.heat)||0)))}],empty:[`No chases on the board yet.`,`Survive a police chase to get on it.`]})}},Ih={perSecond:1,perHeat:25,pointsPerCoin:250,personalBest:50,board:[150,100,75,50,40,30,25,20,15,10]};function Lh({time:e=0,heat:t=1,points:n=0,personalBest:r=!1,rank:i=0}){let a=[{label:`Survival`,coins:Math.floor(Math.max(0,e)*Ih.perSecond)},{label:`Heat`,coins:Math.max(0,Math.round(t)-1)*Ih.perHeat},{label:`Drift score`,coins:Math.floor(Math.max(0,n)/Ih.pointsPerCoin)}];r&&a.push({label:`Personal best`,coins:Ih.personalBest}),i>=1&&i<=Ih.board.length&&a.push({label:`#${i} on the board`,coins:Ih.board[i-1]});let o=a.filter(e=>e.coins>0);return{total:o.reduce((e,t)=>e+t.coins,0),items:o}}var Rh=`drift.guest`,zh=`drift.car`,Bh=`drift.mark`,Vh=`drift.coins`,Hh=`drift.paint`,Uh=`drift.rims`,Wh=[{id:`smoke`,name:`Tire smoke`,desc:`Classic white smoke and black rubber.`},{id:`fire`,name:`Blazing fire`,desc:`Flames pour off your rear tires and leave glowing scorch marks.`},{id:`neon`,name:`Neon trail`,desc:`A glowing ribbon in your paint colour follows you everywhere you drive.`}],Gh=e=>{try{return JSON.parse(localStorage.getItem(e))||{}}catch{return{}}},Kh=e=>typeof e==`string`&&/^#[0-9a-f]{6}$/i.test(e),qh=class{constructor(){this.user=null,this.stats=null,this.online=!0,this.listeners=[],this.ready=this.refresh()}on(e){this.listeners.push(e)}emit(){for(let e of this.listeners)e(this)}get guestChosen(){try{return localStorage.getItem(Rh)===`1`}catch{return!1}}get car(){if(this.user?.car)return this.user.car;try{let e=localStorage.getItem(zh);return Od.some(t=>t.id===e)?e:kd}catch{return kd}}get coins(){if(this.user)return this.user.coins||0;try{return Math.max(0,Math.floor(Number(localStorage.getItem(Vh))||0))}catch{return 0}}setCoins(e){if(this.user)this.user.coins=e;else try{localStorage.setItem(Vh,String(e))}catch{}this.emit()}get mark(){try{let e=localStorage.getItem(Bh);return Wh.some(t=>t.id===e)?e:`smoke`}catch{return`smoke`}}paintFor(e=this.car){let t=Gh(Hh)[e];return Kh(t)?t:null}setPaint(e,t){let n=Gh(Hh);Kh(t)?n[e]=t:delete n[e];try{localStorage.setItem(Hh,JSON.stringify(n))}catch{}this.emit()}rimsFor(e=this.car){let t=Gh(Uh)[e];return Kh(t)?t:null}setRims(e,t){let n=Gh(Uh);Kh(t)?n[e]=t:delete n[e];try{localStorage.setItem(Uh,JSON.stringify(n))}catch{}this.emit()}setMark(e){try{localStorage.setItem(Bh,e)}catch{}this.emit()}async setCar(e){try{localStorage.setItem(zh,e)}catch{}if(this.user){let t=await this.post(`/api/car`,{car:e});this.user=t.user}this.emit()}playAsGuest(){try{localStorage.setItem(Rh,`1`)}catch{}}async refresh(){try{let e=await fetch(`/api/me`);if(!e.ok)throw Error(e.status);let t=await e.json();this.user=t.user,this.stats=t.stats,this.online=!0}catch{this.online=!1}return this.emit(),this.user}async post(e,t){let n;try{n=await fetch(e,{method:`POST`,headers:{"Content-Type":`application/json`},body:JSON.stringify(t||{})})}catch{throw Error(`Can't reach the game server`)}let r=await n.json().catch(()=>({}));if(!n.ok)throw Error(r.error||`Something went wrong`);return r}async login(e,t){return await this.post(`/api/login`,{username:e,password:t}),this.refresh()}async signup(e,t){return await this.post(`/api/signup`,{username:e,password:t,car:this.car}),this.refresh()}async logout(){await this.post(`/api/logout`).catch(()=>{}),this.user=null,this.stats=null,this.emit()}},Jh=.015,Yh=.25,Xh=12,Zh=e=>Math.atan2(Math.sin(e),Math.cos(e)),Qh=e=>String(e).replace(/[&<>"']/g,e=>`&#${e.charCodeAt(0)};`),$h=class{constructor(e,t){this.scene=e,this.players=new Map,this.tags=document.createElement(`div`),this.tags.className=`mp-tags`,t.appendChild(this.tags),this._v=new H}sync(e,t){let n=new Set;for(let r of e){if(r.id===t)continue;n.add(r.id);let e=this.players.get(r.id);e&&e.car!==r.car&&(this.removeModel(e),e.model=null),e||(e={snap:null,off:{x:0,y:0,h:0},rot:0,pose:null},e.tag=document.createElement(`div`),e.tag.className=`mp-tag`,this.tags.appendChild(e.tag),this.players.set(r.id,e),r.pos&&(e.snap={t:performance.now(),x:r.pos[0],y:r.pos[1],h:r.pos[2]||0,vx:0,vy:0,steer:0,w:0})),e.name=r.name,e.car=r.car,e.color=r.color||Ad(r.car).iconColor,e.tag.innerHTML=`${jd(r.car)}<span>${Qh(r.name)}</span>`,e.tag.style.setProperty(`--c`,e.color),e.model||(e.model=Ld({type:r.car}),e.model.root.visible=!1,this.scene.add(e.model.root))}for(let[e,t]of this.players)n.has(e)||this.remove(e,t)}predict(e,t){let n=Math.min(Math.max(0,(t-e.t)/1e3+Jh),Yh);return{x:e.x+e.vx*n,y:e.y+e.vy*n,h:e.h+e.w*n}}push(e,t){let n=this.players.get(e);if(!n)return;let r=performance.now(),i=n.snap,a={t:r,x:t[0],y:t[1],h:t[2],vx:t[3],vy:t[4],steer:t[5],w:t[6]??0,elevation:t[7]||0,pitch:t[8]||0};if(t[6]===void 0&&i&&(a.w=Zh(a.h-i.h)/Math.max(.016,(r-i.t)/1e3)),i){let e=this.predict(i,r),t=this.predict(a,r);Math.hypot(t.x-e.x,t.y-e.y)>30?n.off={x:0,y:0,h:0}:(n.off.x+=e.x-t.x,n.off.y+=e.y-t.y,n.off.h=Zh(n.off.h+e.h-t.h))}n.snap=a}bodies(e){let t=performance.now(),n=[];for(let[r,i]of this.players){if(!i.snap)continue;let a=this.predict(i.snap,t),o=i.body||=new Td;o.t=e.t,o.id=r,o.x=a.x,o.y=a.y,o.heading=a.h,o.elevation=i.snap.elevation||0,o.vx=i.snap.vx,o.vy=i.snap.vy,o.omega=i.snap.w,o.v0=[o.vx,o.vy,o.omega],o.touched=!1,n.push(o)}return n}settle(e){let t=performance.now();for(let n of e){if(!n.touched)continue;let e=this.players.get(n.id);if(!e?.snap)continue;let r=this.predict(e.snap,t);e.snap={t,x:n.x-n.vx*Jh,y:n.y-n.vy*Jh,h:n.heading-n.omega*Jh,vx:n.vx,vy:n.vy,steer:e.snap.steer,w:n.omega},e.off.x+=r.x-n.x,e.off.y+=r.y-n.y,e.off.h=Zh(e.off.h+r.h-n.heading)}}update(e,t){let n=performance.now(),r=window.innerWidth,i=window.innerHeight,a=Math.exp(-e*Xh);for(let o of this.players.values()){if(!o.snap||!o.model){o.tag.hidden=!0;continue}o.off.x*=a,o.off.y*=a,o.off.h*=a;let s=this.predict(o.snap,n),c=s.x+o.off.x,l=s.y+o.off.y,u=s.h+o.off.h,d=o.model;d.root.visible=!0,d.root.position.set(c,(o.snap.elevation||0)+.07,l),d.root.rotation.order=`YXZ`,d.root.rotation.z=o.snap.pitch||0,d.root.rotation.y=-u;let f=o.snap.vx*Math.cos(u)+o.snap.vy*Math.sin(u);o.rot+=f/.33*e,d.update(e,o.snap.steer,o.rot,o.rot,0,0),o.pose={x:c,y:l,heading:u,elevation:o.snap.elevation||0},this._v.set(c,(o.snap.elevation||0)+2.6,l).applyMatrix4(t.matrixWorldInverse);let p=this._v.z<0;this._v.set(c,(o.snap.elevation||0)+2.6,l).project(t);let m=p&&this._v.z>-1&&this._v.z<1&&Math.abs(this._v.x)<1.05&&Math.abs(this._v.y)<1.05;o.tag.hidden=!m,m&&(o.tag.style.transform=`translate(${(this._v.x+1)/2*r}px, ${(1-this._v.y)/2*i}px) translate(-50%, -100%)`)}}dots(){let e=[];for(let[t,n]of this.players)n.pose&&e.push({id:t,x:n.pose.x,y:n.pose.y,elevation:n.pose.elevation,color:n.color,name:n.name});return e}removeModel(e){e.model&&(this.scene.remove(e.model.root),e.model.dispose())}remove(e,t){this.removeModel(t),t.tag.remove(),this.players.delete(e)}clear(){for(let[e,t]of this.players)this.remove(e,t)}},eg=1,tg=6,ng=2,rg=260,ig=1.1,ag=.08;function og(e){let t=new U(e),n={};return t.getHSL(n),n.s<.2?`#2ee6ff`:`#${t.setHSL(n.h,1,.58).getHexString()}`}var sg=class{constructor(e,{glow:t=!1}={}){this.scene=e,this.trails=new Map,this.material=new si({vertexColors:!0,transparent:!0,depthWrite:!1,side:2,blending:t?2:1})}update(e){let t=performance.now()/1e3,n=new Set;for(let r of e){n.add(r.id);let e=this.trails.get(r.id);e||(e=this.create(r.color),this.trails.set(r.id,e)),e.color!==r.color&&this.recolor(e,r.color);let i=e.points,a=i[i.length-1],o=a?Math.hypot(r.x-a.x,r.y-a.z):1/0;for(a&&o>30&&(i.length=0),(!i.length||o>=eg)&&i.push({x:r.x,z:r.y,elevation:r.elevation||0,t}),e.head={x:r.x,z:r.y,elevation:r.elevation||0,t};i.length&&(t-i[0].t>tg||i.length>259);)i.shift();this.rebuild(e,t)}for(let[e,t]of this.trails)n.has(e)||this.remove(e,t)}create(e){let t=new Ar;t.setAttribute(`position`,new gr(new Float32Array(rg*2*3),3)),t.setAttribute(`color`,new gr(new Float32Array(rg*2*4),4));let n=[];for(let e=0;e<259;e++){let t=e*2;n.push(t,t+1,t+2,t+1,t+3,t+2)}t.setIndex(n),t.setDrawRange(0,0);let r=new G(t,this.material);return r.frustumCulled=!1,r.renderOrder=1,this.scene.add(r),{points:[],mesh:r,color:e,rgb:new U(e)}}recolor(e,t){e.color=t,e.rgb.set(t)}rebuild(e,t){let n=e.head?[...e.points,e.head]:e.points,r=e.mesh.geometry,i=r.attributes.position.array,a=r.attributes.color.array,o=n.length,{r:s,g:c,b:l}=e.rgb,u=1,d=0;for(let e=0;e<o;e++){let r=n[Math.max(0,e-1)],f=n[Math.min(o-1,e+1)],p=f.x-r.x,m=f.z-r.z,h=Math.hypot(p,m);h>.001&&(u=p/h,d=m/h);let g=o>1?e/(o-1):1,_=ig/2*(.35+.65*g),v=n[e],y=e*6;i[y]=v.x-d*_,i[y+1]=ag+(v.elevation||0),i[y+2]=v.z+u*_,i[y+3]=v.x+d*_,i[y+4]=ag+(v.elevation||0),i[y+5]=v.z-u*_;let b=t-v.t,x=.85*g*g*Math.min(1,Math.max(0,(tg-b)/ng)),S=e*8;a[S]=a[S+4]=s,a[S+1]=a[S+5]=c,a[S+2]=a[S+6]=l,a[S+3]=a[S+7]=x}r.attributes.position.needsUpdate=!0,r.attributes.color.needsUpdate=!0,r.setDrawRange(0,Math.max(0,o-1)*6)}remove(e,t){this.scene.remove(t.mesh),t.mesh.geometry.dispose(),this.trails.delete(e)}clear(){for(let[e,t]of this.trails)this.remove(e,t)}},cg={fire:`<path d="M33 3c5 16-10 18-4 29 5-3 8-8 8-14 12 10 19 21 14 32-4 9-12 12-20 12S12 57 11 46c-1-9 5-18 12-24-1 8 1 11 3 12C22 23 34 17 33 3Z" fill="#f0442d"/>
       <path d="M35 25c1 12-9 15-6 23 5-2 8-6 9-11 8 8 9 15 3 21-6 5-17 4-21-3-5-9 2-17 5-20-1 8 2 10 3 10-1-8 5-12 7-20Z" fill="#ff9b32"/>
       <path d="M33 44c0 6-6 8-5 12 1 5 9 6 12 1 2-4-1-8-3-10 0 4-2 5-3 6 1-3 0-6-1-9Z" fill="#ffe799"/>
       <path d="m15 13 3 5-3 5-3-5Zm34 11 2 4-2 4-2-4Z" fill="#ff9b32"/>`,smoke:`<path d="M16 50C5 49 5 34 15 31c-4-10 6-19 15-14 1-11 18-13 22-2 4 8-1 14-6 16 12 1 15 16 5 21-9 5-25 3-35-2Z" fill="#91a7ab"/>
       <path d="M18 42c-6-2-5-9 1-10 3-1 5 1 6 3-2-9 9-14 14-8 3 4 1 8-2 10 9-2 15 4 11 9-4 4-24 1-30-4Z" fill="#d6e4e4"/>
       <path d="M15 56h30M23 61h28" fill="none" stroke="#91a7ab" stroke-width="3" stroke-linecap="round"/>`,neon:`<path d="M6 54C18 54 18 34 32 34S46 12 58 10" fill="none" stroke="#2ee6ff" stroke-width="12" stroke-linecap="round" opacity="0.25"/>
       <path d="M6 54C18 54 18 34 32 34S46 12 58 10" fill="none" stroke="#2ee6ff" stroke-width="6" stroke-linecap="round"/>
       <path d="M6 54C18 54 18 34 32 34S46 12 58 10" fill="none" stroke="#e8fdff" stroke-width="2" stroke-linecap="round"/>`};function lg(e){let t=cg[e]?e:`smoke`;return`<svg class="mark-icon mark-icon--${t}" viewBox="0 0 64 64" aria-hidden="true" focusable="false">${cg[t]}</svg>`}var ug=[[`#f4f1ea`,`Chalk`],[`#1d2326`,`Carbon`],[`#8a9499`,`Gunmetal`],[`#f0322d`,`Rosso`],[`#6b1d24`,`Wine`],[`#ff7a1a`,`Tangerine`],[`#ffd23a`,`Sunburst`],[`#c9a35a`,`Champagne`],[`#3fbf5f`,`Kart green`],[`#1f8a70`,`Teal`],[`#2ee6ff`,`Ice`],[`#3f6fd8`,`Royal`],[`#7b4dff`,`Violet`],[`#ff4fa3`,`Bubblegum`]],dg=[[`#d8d8d8`,`Silver`],[`#1b1b1f`,`Black`],[`#ffffff`,`White`],[`#c9a35a`,`Gold`],[`#f0322d`,`Red`],[`#ffd23a`,`Yellow`],[`#2ee6ff`,`Ice`]],fg=[{id:`car`,label:`Car`,cols:1},{id:`paint`,label:`Paint`,cols:4},{id:`rims`,label:`Rims`,cols:4},{id:`marks`,label:`Drift marks`,cols:1}],pg=e=>String(e).replace(/[&<>"']/g,e=>`&#${e.charCodeAt(0)};`),mg=e=>`#${e.toString(16).padStart(6,`0`)}`,hg=[new H(-1.35,.35,.76),new H(-1.35,.35,-.76)],gg=.14,_g=class{constructor({account:e,onExit:t}){this.account=e,this.onExit=t,this.isOpen=!1,this.tab=0,this.index=0,this.custom={paint:`#ff6a00`,rims:`#9b6bff`},this.spin=0,this.drag=null,this.lookKey=``,this.model=null,this.frontRot=0,this.rearRot=0,this.puffs=0,this.buildScene(),this.buildUi(),e.on(()=>this.isOpen&&this.render())}buildScene(){let e=this.scene=new Ln;e.background=new U(14673893),e.fog=new In(14673893,26,60),this.camera=new ms(30,window.innerWidth/window.innerHeight,.5,200),e.add(new ns(16777215,9083542,1.4));let t=new xs(16777215,2.2);t.position.set(6,12,5),t.castShadow=!0,t.shadow.mapSize.set(1024,1024),Object.assign(t.shadow.camera,{left:-6,right:6,top:6,bottom:-6,near:1,far:30}),e.add(t);let n=new vs(16734780,30,16);n.position.set(-5,2.5,-4),e.add(n);let r=new vs(5953791,24,16);r.position.set(5,2.5,-5),e.add(r);let i=new G(new Ji(40,64).rotateX(-Math.PI/2),new Mo({color:15331052,roughness:.85}));i.receiveShadow=!0,e.add(i);let a=new G(new Yi(22,22,16,64,1,!0),new Mo({color:15922933,roughness:1,side:1}));a.position.y=8,e.add(a);let o=(t,n,r)=>{let i=new G(new Yi(21.9,21.9,n,64,1,!0),new si({color:r,side:1}));i.position.y=t,e.add(i)};o(2.6,.5,15741485),o(3.1,.12,1909542),this.table=new On,e.add(this.table);let s=new G(new Yi(3.7,3.8,gg,64),new Mo({color:2830133,roughness:.6}));s.position.y=gg/2,s.receiveShadow=!0,this.table.add(s);let c=new G(new xo(3.78,.06,8,96).rotateX(Math.PI/2),new si({color:15741485}));c.position.y=gg,this.table.add(c);for(let e=0;e<24;e++){let t=new G(new qi(.35,.01,.06),new si({color:16052714})),n=e/24*Math.PI*2;t.position.set(Math.cos(n)*3.45,.14500000000000002,Math.sin(n)*3.45),t.rotation.y=-n,this.table.add(t)}this.smoke=new Pm(e,300),this.flames=new Rm(e,900),this.trails=new sg(e,{glow:!0}),this.resize()}resize(){let e=window.innerWidth,t=window.innerHeight;this.camera.aspect=e/t,this.camera.updateProjectionMatrix();let n=t*Math.min(window.devicePixelRatio,2);this.smoke.setViewportHeight(n,this.camera.fov),this.flames.setViewportHeight(n,this.camera.fov,this.camera.aspect)}get tabId(){return fg[this.tab].id}items(e=this.tabId){let t=this.account;if(e===`car`)return Od.map(e=>({value:e.id,label:e.name,desc:e.desc,on:t.car===e.id}));if(e===`marks`)return Wh.map(e=>({value:e.id,label:e.name,desc:e.desc,on:t.mark===e.id}));let n=e===`paint`?ug:dg,r=e===`paint`?t.paintFor():t.rimsFor(),i=[{value:null,label:`Stock`,swatch:e===`paint`?mg(Ad(t.car).paint):t.car===`racer`?`#d42a22`:`#d8d8d8`,stock:!0,on:!r}];for(let[e,t]of n)i.push({value:e,label:t,swatch:e,on:r===e});let a=r&&!n.some(([e])=>e===r)?r:this.custom[e];return i.push({value:a,label:`Custom`,swatch:a,custom:!0,on:r===a&&!n.some(([e])=>e===r)}),i}look(){let e=this.account,t=this.items()[this.index],n=this.tabId===`car`?t.value:e.car;return{car:n,paint:this.tabId===`paint`?t.value:e.paintFor(n),rims:this.tabId===`rims`?t.value:e.rimsFor(n),mark:this.tabId===`marks`?t.value:e.mark}}fit(e=this.index){let t=this.account,n=this.items()[e];n&&(this.tabId===`car`?t.setCar(n.value).catch(()=>{}):this.tabId===`paint`?t.setPaint(t.car,n.value):this.tabId===`rims`?t.setRims(t.car,n.value):t.setMark(n.value),this.render())}buildUi(){document.body.insertAdjacentHTML(`beforeend`,`<div id="shop" class="shop" hidden>
        <div class="shop-head">
          <div class="shop-title">TUNE SHOP</div>
          <div class="shop-sub">FITTED LOOKS ARE YOURS TO DRIVE STRAIGHT AWAY</div>
        </div>
        <div class="shop-panel">
          <div class="shop-tabs"></div>
          <div class="shop-options"></div>
          <div class="shop-detail"></div>
          <div class="shop-keys">↑ ↓ ← → BROWSE · ENTER FIT · Q / E TAB</div>
        </div>
        <button class="shop-exit" type="button">DRIVE OUT <span>ESC</span></button>
        <input class="shop-color" type="color" tabindex="-1" aria-hidden="true">
      </div>`),this.el=document.getElementById(`shop`),this.tabsEl=this.el.querySelector(`.shop-tabs`),this.optionsEl=this.el.querySelector(`.shop-options`),this.detailEl=this.el.querySelector(`.shop-detail`),this.colorEl=this.el.querySelector(`.shop-color`),this.el.querySelector(`.shop-exit`).addEventListener(`click`,()=>this.close()),this.tabsEl.addEventListener(`click`,e=>{let t=e.target.closest(`[data-tab]`);t&&this.setTab(Number(t.dataset.tab))}),this.optionsEl.addEventListener(`click`,e=>{let t=e.target.closest(`[data-k]`);t&&(this.index=Number(t.dataset.k),this.choose())}),this.optionsEl.addEventListener(`mouseover`,e=>{let t=e.target.closest(`[data-k]`);t&&Number(t.dataset.k)!==this.index&&this.highlight(Number(t.dataset.k))}),this.colorEl.addEventListener(`input`,()=>{this.custom[this.tabId]=this.colorEl.value,this.render()}),this.colorEl.addEventListener(`change`,()=>{this.custom[this.tabId]=this.colorEl.value,this.fit()}),window.addEventListener(`pointerdown`,e=>{this.isOpen&&!e.target.closest(`.shop-panel, .shop-exit`)&&(this.drag={x:e.clientX,spin:this.spin})}),window.addEventListener(`pointermove`,e=>{this.drag&&(this.spin=this.drag.spin+(e.clientX-this.drag.x)*.01)}),window.addEventListener(`pointerup`,()=>this.drag=null),window.addEventListener(`resize`,()=>this.resize())}choose(){let e=this.items()[this.index];if(e?.custom){this.colorEl.value=e.swatch,this.colorEl.click();return}this.fit()}setTab(e){this.tab=(e+fg.length)%fg.length;let t=this.items();this.index=Math.max(0,t.findIndex(e=>e.on)),this.render()}highlight(e){let t=this.items().length;this.index=Math.max(0,Math.min(t-1,e)),this.render()}render(){let e=fg[this.tab],t=this.items();this.tabsEl.innerHTML=fg.map((e,t)=>`<button type="button" data-tab="${t}" class="${t===this.tab?`on`:``}">${e.label}</button>`).join(``),this.optionsEl.className=`shop-options ${e.cols>1?`is-grid`:`is-list`}`,this.optionsEl.innerHTML=t.map((t,n)=>{let r=`shop-opt${n===this.index?` hi`:``}${t.on?` on`:``}`,i=t.on?`<i class="shop-tick">✓</i>`:``;return e.id===`car`?`<button type="button" class="${r}" data-k="${n}">${jd(t.value,`car-icon`)}<span>${pg(t.label)}</span>${i}</button>`:e.id===`marks`?`<button type="button" class="${r}" data-k="${n}">${lg(t.value)}<span>${pg(t.label)}</span>${i}</button>`:`<button type="button" class="${r} shop-swatch${t.custom?` custom`:``}${t.stock?` stock`:``}" data-k="${n}" style="--sw:${t.swatch}" title="${pg(t.label)}">${i}</button>`}).join(``);let n=t[this.index],r=n?.on,i=e.id===`paint`||e.id===`rims`?`${Ad(this.account.car).name.toUpperCase()} · ${e.label.toUpperCase()}`:e.label.toUpperCase(),a=n?.custom?`Enter to pick your own colour.`:n?.desc||(n?.stock?`The colour it left the factory in.`:``);this.detailEl.innerHTML=`<div class="card-label">${pg(i)}</div>
      <div class="shop-pick">${pg(n?.label||``)}</div>
      ${a?`<p>${pg(a)}</p>`:``}
      <div class="card-stat"><span>${r?`FITTED`:`ENTER TO FIT`}</span><b>${r?`✓`:``}</b></div>
      <div class="board-note">${e.id===`car`&&this.account.user?`Your car is saved to your account.`:`Saved in this browser.`}</div>`}open(){this.isOpen=!0,this.el.hidden=!1,document.body.classList.add(`in-shop`),this.spin=-.6,this.trails.clear(),this.smoke.particles.forEach(e=>e.life=0),this.flames.clear(),this.setTab(0)}close(){this.isOpen&&(this.isOpen=!1,this.el.hidden=!0,this.drag=null,document.body.classList.remove(`in-shop`),this.trails.clear(),this.onExit())}handle(e){let t=(...t)=>t.some(t=>e.wasPressed(t)),n=fg[this.tab].cols;if(t(`Escape`,`PadB`,`PadStart`))return this.close();t(`KeyQ`,`PadLB`)?this.setTab(this.tab-1):t(`KeyE`,`Tab`,`PadRB`)?this.setTab(this.tab+1):t(`ArrowUp`,`KeyW`,`PadUp`)?this.highlight(this.index-n):t(`ArrowDown`,`KeyS`,`PadDown`)?this.highlight(this.index+n):t(`ArrowLeft`,`KeyA`,`PadLeft`)?n>1?this.highlight(this.index-1):this.setTab(this.tab-1):t(`ArrowRight`,`KeyD`,`PadRight`)?n>1?this.highlight(this.index+1):this.setTab(this.tab+1):t(`Enter`,`Space`,`PadA`)&&this.choose()}showModel(e){let t=`${e.car}|${e.paint}|${e.rims}`;t!==this.lookKey&&(this.lookKey=t,this.model&&(this.table.remove(this.model.root),this.model.dispose()),this.model=Ld({type:e.car,bodyColor:e.paint??void 0,rimColor:e.rims??void 0}),this.model.root.position.y=gg,this.table.add(this.model.root))}update(e,t){let n=this.look();this.showModel(n);let r=this.tabId===`marks`;if(this.drag||(this.spin+=e*(r?1.1:.32)),this.table.rotation.y=this.spin,this.rearRot+=e*(r?45:0),this.model.update(e,r?.35:0,this.frontRot,this.rearRot,r?3:0,0),this.table.updateMatrixWorld(!0),r&&n.mark!==`neon`){let t=n.mark===`fire`;this.puffs+=e*(t?30:18);let r=-this.spin;for(;this.puffs>1;){--this.puffs;for(let e of hg){let n=e.clone().applyMatrix4(this.model.root.matrixWorld),i=-n.z*1.1,a=n.x*1.1;t?this.flames.emit(n.x,n.y,n.z,i,a,.8,r):this.smoke.emit(n.x,n.y,n.z,i,a,.9)}}}let i=n.paint||mg(Ad(n.car).paint);if(r&&n.mark===`neon`){let e=new H(-2.1,0,0).applyMatrix4(this.model.root.matrixWorld);this.trails.update([{id:`shop`,x:e.x,y:e.z,elevation:gg,color:og(i)}])}else this.trails.update([]);this.smoke.update(e),this.flames.update(e);let a=performance.now()/1e3,o=.75+Math.sin(a*.15)*.1,s=this.camera.aspect>1.2?2.4:0,c=Math.sin(o)*s,l=-Math.cos(o)*s;this.camera.position.set(c+Math.cos(o)*15,4.2,l+Math.sin(o)*15),this.camera.lookAt(c,.6,l),t.render(this.scene,this.camera)}},vg=[{id:`drift`,name:`Drift City`,code:`DRC`,flight:`DR 101`,seed:null},{id:`dune`,name:`Dune Harbor`,code:`DNH`,flight:`DR 214`,seed:48151623},{id:`frost`,name:`Frostvale`,code:`FRV`,flight:`DR 377`,seed:90210417},{id:`neon`,name:`Neon Bay`,code:`NBY`,flight:`DR 482`,seed:77707733},{id:`palm`,name:`Palm Valley`,code:`PLV`,flight:`DR 590`,seed:31337007,theme:`tropical`}],yg=`drift`,bg=e=>vg.find(t=>t.id===e)||vg[0],xg=e=>String(e).replace(/[&<>"']/g,e=>`&#${e.charCodeAt(0)};`),Sg=(e,t=0)=>[...String(e)].map((e,n)=>`<i style="animation-delay:${(t+n*.035).toFixed(3)}s">${e===` `?`&nbsp;`:xg(e)}</i>`).join(``),Cg=e=>`${String(e.getHours()).padStart(2,`0`)}:${String(e.getMinutes()).padStart(2,`0`)}`,wg=class{constructor({onFly:e,onLeave:t}){this.onFly=e,this.onLeave=t,this.isOpen=!1,this.here=null,this.index=0,document.body.insertAdjacentHTML(`beforeend`,`<div id="departures" class="departures" hidden>
        <div class="dep-board">
          <div class="dep-head"><span class="dep-title">DEPARTURES</span><span class="dep-clock"></span></div>
          <div class="dep-sub"></div>
          <table class="dep-table">
            <thead><tr><th>TIME</th><th>FLIGHT</th><th>DESTINATION</th><th>GATE</th><th>REMARKS</th></tr></thead>
            <tbody></tbody>
          </table>
          <div class="dep-foot">
            <span class="dep-keys">↑ ↓ CHOOSE · ENTER FLY · ESC LEAVE</span>
            <button type="button" class="dep-leave">LEAVE TERMINAL</button>
          </div>
        </div>
      </div>`),this.el=document.getElementById(`departures`),this.body=this.el.querySelector(`tbody`),this.el.querySelector(`.dep-leave`).addEventListener(`click`,()=>this.close(!0)),this.body.addEventListener(`click`,e=>{let t=e.target.closest(`tr[data-k]`);t&&(this.index=Number(t.dataset.k),this.fly())}),this.body.addEventListener(`mouseover`,e=>{let t=e.target.closest(`tr[data-k]`);t&&Number(t.dataset.k)!==this.index&&this.highlight(Number(t.dataset.k)-this.index)})}get flights(){return vg.filter(e=>e.id!==this.here)}open(e){this.here=e,this.isOpen=!0,this.index=0,this.el.hidden=!1,document.body.classList.add(`in-departures`),this.render(!0)}close(e=!1){this.isOpen&&(this.isOpen=!1,this.el.hidden=!0,document.body.classList.remove(`in-departures`),e&&this.onLeave())}fly(){let e=this.flights[this.index];e&&(this.close(),this.onFly(e))}highlight(e){let t=this.flights.length;this.index=(this.index+e+t)%t,this.render(!1)}handle(e){let t=(...t)=>t.some(t=>e.wasPressed(t));t(`Escape`,`PadB`,`PadStart`)?this.close(!0):t(`ArrowUp`,`KeyW`,`PadUp`)?this.highlight(-1):t(`ArrowDown`,`KeyS`,`PadDown`)?this.highlight(1):t(`Enter`,`Space`,`PadA`)&&this.fly()}render(e){let t=new Date;this.el.querySelector(`.dep-clock`).textContent=Cg(t);let n=bg(this.here);this.el.querySelector(`.dep-sub`).innerHTML=`YOU ARE IN <b>${xg(n.name.toUpperCase())}</b> · ${xg(n.code)}`;let r=this.flights.map((n,r)=>{let i=new Date(t.getTime()+(r*15+5)*6e4),a=r===this.index,o=a?`BOARDING`:`ON TIME`,s=e?.15+r*.12:-10;return`<tr data-k="${r}" class="${a?`on`:``}">
        <td>${Sg(Cg(i),s)}</td>
        <td>${Sg(n.flight,s)}</td>
        <td class="dep-dest">${Sg(n.name.toUpperCase(),s)}<span class="dep-code">${xg(n.code)}</span></td>
        <td>${Sg(`A${r+1}`,s)}</td>
        <td class="dep-remark">${Sg(o,s)}</td>
      </tr>`});r.push(`<tr class="here"><td>--:--</td><td>${xg(n.flight)}</td><td class="dep-dest">${xg(n.name.toUpperCase())}<span class="dep-code">${xg(n.code)}</span></td><td>-</td><td class="dep-remark">YOU ARE HERE</td></tr>`),this.body.innerHTML=r.join(``),this.body.classList.toggle(`flip`,e)}},Tg={lift:3.2,climbEnd:5.6,cruise:6.2,cruiseEnd:9.2,land:9.8,touch:11.6,end:13.2},Eg=260,Dg=(e,t,n)=>{let r=Math.min(1,Math.max(0,(n-e)/(t-e)));return r*r*(3-2*r)},Og=class{constructor(){this.active=!1,this.buildScene(),this.buildUi()}buildScene(){let e=this.scene=new Ln;e.background=new U(q.sky),e.fog=new In(q.sky,400,1800),this.camera=new ms(38,window.innerWidth/window.innerHeight,1,4e3),e.add(new ns(16777215,10475728,1.6));let t=this.sun=new xs(16777215,2.2);t.castShadow=!0,t.shadow.mapSize.set(1024,1024),Object.assign(t.shadow.camera,{left:-40,right:40,top:40,bottom:-40,near:1,far:300}),e.add(t,t.target);let n=new G(new go(8e3,8e3).rotateX(-Math.PI/2),new No({color:q.grass}));n.receiveShadow=!0,e.add(n);let r=(t,n,r,i,a,o=.05)=>{let s=new G(new go(t,n).rotateX(-Math.PI/2),new No({color:r}));s.position.set(i,o,a),s.receiveShadow=!0,e.add(s)};r(1400,46,2369067,0,0),r(1400,1,q.marking,0,-21,.07),r(1400,1,q.marking,0,21,.07);for(let e=-660;e<680;e+=30)r(16,.8,q.marking,e,0,.07);for(let e of[-690,690])for(let t=0;t<8;t++)r(20,2.2,q.marking,e,-16+t*4.6,.07);r(1400,30,2829619,0,70);let i=new Ai(new qi(1,1,1).translate(0,.5,0),new No({color:16184300}),420),a=new $t,o=new kt,s=new H,c=new H,l=7,u=()=>(l=l*16807%2147483647)/2147483647;for(let e=0;e<420;e++){let t=(u()-.5)*3600,n=(u()<.5?-1:1)*(140+u()*1400),r=18+u()*40,l=8+u()*u()*70;i.setMatrixAt(e,a.compose(s.set(t,0,n),o,c.set(r,l,18+u()*40)))}i.castShadow=i.receiveShadow=!0,e.add(i);let d=new mo(1,1);this.clouds=new Ai(d,new No({color:16777215,flatShading:!0}),900),this.cloudBase=[];for(let e=0;e<900;e+=6){let e=(u()-.5)*5e3,t=190-u()*50,n=(u()-.5)*1600;for(let r=0;r<6;r++)this.cloudBase.push({x:e+(u()-.5)*70,y:t+u()*14,z:n+(u()-.5)*40,s:14+u()*18})}this.cloudBase.forEach((e,t)=>this.clouds.setMatrixAt(t,a.compose(s.set(e.x,e.y,e.z),o,c.set(e.s*1.6,e.s*.8,e.s)))),e.add(this.clouds),this.plane=Af(),e.add(this.plane),window.addEventListener(`resize`,()=>{this.camera.aspect=window.innerWidth/window.innerHeight,this.camera.updateProjectionMatrix()})}buildUi(){document.body.insertAdjacentHTML(`beforeend`,`<div id="flight" class="flight" hidden>
        <div class="flight-fade"></div>
        <div class="flight-tag"><span class="flight-no"></span><span class="flight-phase"></span></div>
        <div class="flight-route">
          <div class="flight-city from"></div>
          <div class="flight-track"><i></i><b>✈</b></div>
          <div class="flight-city to"></div>
        </div>
        <button type="button" class="flight-skip">SKIP <span>ENTER</span></button>
      </div>`),this.el=document.getElementById(`flight`),this.fade=this.el.querySelector(`.flight-fade`),this.el.querySelector(`.flight-skip`).addEventListener(`click`,()=>this.skip())}start(e,t,n){this.active=!0,this.t=0,this.onDone=n,this.el.hidden=!1,document.body.classList.add(`in-flight`),this.el.querySelector(`.flight-no`).textContent=`FLIGHT ${t.flight}`,this.el.querySelector(`.flight-city.from`).innerHTML=`<b>${e.code}</b>${e.name}`,this.el.querySelector(`.flight-city.to`).innerHTML=`<b>${t.code}</b>${t.name}`}skip(){this.active&&this.t<Tg.end-.6&&(this.t=Tg.end-.6)}handle(e){[`Enter`,`Escape`,`Space`,`PadA`,`PadB`,`PadStart`].some(t=>e.wasPressed(t))&&this.skip()}finish(){this.active=!1,this.el.hidden=!0,document.body.classList.remove(`in-flight`),this.onDone()}pose(e){if(e<Tg.cruise){let t=-560+6*e+8.5*e*e,n=Math.max(0,e-Tg.lift),r=7*n*n,i=6+17*e,a=14*n;return{x:t,y:r,z:0,pitch:Math.atan2(a,i)*Dg(Tg.lift-.4,Tg.lift+.4,e),roll:0}}if(e<Tg.land){let t=e-Tg.cruise;return{x:t*95,y:Eg,z:Math.sin(t*.4)*8,pitch:.02,roll:Math.sin(t*.6)*.12}}let t=e-Tg.touch;return t<0?{x:-260+72*t,y:-t*11,z:0,pitch:.05+.08*Dg(-1.2,0,t),roll:0}:{x:-260+72*t-17*t*t,y:0,z:0,pitch:.13*(1-Dg(0,.8,t)),roll:0}}update(e,t){this.t+=e;let n=this.t;if(n>=Tg.end)return this.finish();let r=this.pose(n),i=this.plane;i.position.set(r.x,r.y,r.z),i.rotation.set(r.roll,0,r.pitch,`XYZ`);let a=this.camera;if(n<Tg.cruise){let e=Dg(2.4,4.8,n),t=new H(-505,3.5,36),i=new H(r.x-46,r.y+12,40);a.position.lerpVectors(t,i,e),a.lookAt(r.x+6,r.y+3,0)}else if(n<Tg.land){let e=2.3+(n-Tg.cruise)*.22;a.position.set(r.x+Math.cos(e)*52,r.y+10,r.z+Math.sin(e)*52),a.lookAt(r.x,r.y+2,r.z)}else a.position.set(-200,4.5,52),a.lookAt(r.x+8,r.y+3,0);this.sun.position.set(r.x-60,r.y+120,r.z+40),this.sun.target.position.set(r.x,r.y,r.z);let o=Math.max(Dg(Tg.climbEnd,Tg.cruise,n)*(1-Dg(Tg.cruise,Tg.cruise+.6,n)),Dg(Tg.cruiseEnd,Tg.land,n)*(1-Dg(Tg.land,Tg.land+.6,n))),s=1-Dg(0,.6,n),c=Dg(Tg.end-.6,Tg.end,n);this.fade.style.opacity=Math.max(o,s,c).toFixed(3),this.fade.style.background=c>0||s>0?`#1d2326`:`#f0f8f6`;let l=n<Tg.lift?`TAKING OFF`:n<Tg.cruise?`CLIMBING`:n<Tg.land?`CRUISING · FL350`:n<Tg.touch?`ON APPROACH`:`LANDED`;this.el.querySelector(`.flight-phase`).textContent=l,this.el.style.setProperty(`--progress`,Math.min(1,n/Tg.touch).toFixed(3)),t.render(this.scene,a)}},kg=1909542,Ag=16513782,jg=80,Mg=12,Ng=2.4,Pg=.3;function Fg(e,t,n){let r=null,i=(e,i,a,o)=>{let s=Math.hypot(e-t,i-n);(!r||s<r.d)&&(r={x:e,z:i,a,b:o,d:s})},a=Math.round(t/84),o=Math.round(n/84);for(let r=a-1;r<=a+1;r++)for(let a=o-1;a<=o+1;a++)e.hasRoad(0,r,a)&&i(r*84,Math.min(Math.max(n,a*84),(a+1)*84),[r,a],[r,a+1]),e.hasRoad(1,r,a)&&i(Math.min(Math.max(t,r*84),(r+1)*84),a*84,[r,a],[r+1,a]);if(!r)return{x:a*84,z:o*84,a:[a,o],b:[a,o]};for(let t of[r.a,r.b]){let n=e.roundabout(t[0],t[1]);if(n&&Math.hypot(r.x-n.x,r.z-n.z)<n.outer+3){let e=t===r.a?r.b:r.a,i=e[0]*84-n.x,a=e[1]*84-n.z,o=Math.hypot(i,a)||1;r.x=n.x+i/o*(n.outer+3),r.z=n.z+a/o*(n.outer+3)}}return r}var Ig=(e,t)=>e[0]===t[0]&&e[1]===t[1];function Lg(e,t){let n=[],r=[],i=new U,a=(e,t,a,o,s)=>{i.set(s);for(let[s,c]of[[e,a],[t,a],[t,o],[e,a],[t,o],[e,o]])n.push(s,0,c),r.push(i.r,i.g,i.b)},o=e/2;if(t){let t=Math.max(4,Math.round(e/.8)),n=e/t;for(let e=0;e<2;e++)for(let r=0;r<t;r++)a(-o+r*n,-o+(r+1)*n,(e-1)*n,e*n,(r+e)%2?kg:Ag)}else a(-o,o,-.55,.55,q.marking);let s=new Ar;s.setAttribute(`position`,new W(n,3)),s.setAttribute(`color`,new W(r,3)),s.computeVertexNormals();let c=new G(s,new No({vertexColors:!0,side:2,polygonOffset:!0,polygonOffsetFactor:-2}));return c.receiveShadow=!0,c}function Rg(e,t){let n=document.createElement(`canvas`);n.width=1024,n.height=128;let r=n.getContext(`2d`);if(r.fillStyle=t?`#1d2326`:`#f0322d`,r.fillRect(0,0,1024,128),t)for(let e of[0,896])for(let t=0;t<4;t++)for(let n=0;n<4;n++)r.fillStyle=(t+n)%2?`#1d2326`:`#fbfaf6`,r.fillRect(e+t*32,n*32,32,32);r.fillStyle=`#fbfaf6`,r.font=`italic 700 92px Rajdhani, sans-serif`,r.textAlign=`center`,r.textBaseline=`middle`,`letterSpacing`in r&&(r.letterSpacing=`14px`),r.fillText(e,512,68);let i=new Ui(n);return i.colorSpace=Re,i.anisotropy=4,i}function zg(e,t){let n=new On,r=e+2.6,i=new No({color:Ag});for(let e of[-1,1]){let t=new G(new qi(.45,5.8,.45),i);t.position.set(e*r/2,2.9,0),t.castShadow=!0,n.add(t)}let a=new No({color:t?kg:q.red}),o=new No({map:Rg(t?`FINISH`:`START`,t)}),s=new G(new qi(r+.6,.75,1.4),[a,a,o,a,a,a]);return s.position.y=6,s.castShadow=!0,n.add(s),n}var Bg=class{constructor(e,t){this.scene=e,this.city=t,this.points=[],this.line=null,this.length=0,this.legs=new Map,this.arrowMat=new No({color:q.red,side:2,polygonOffset:!0,polygonOffsetFactor:-2}),this.arrows=null,this.markers=new On,e.add(this.markers),this.rings=[]}set(e){this.points=e.slice(0,30).map(e=>({id:e.id,...Fg(this.city,e.x,e.z)}));let t=(e,t)=>`${e.x.toFixed(1)},${e.z.toFixed(1)}>${t.x.toFixed(1)},${t.z.toFixed(1)}`,n=new Map,r=[];this.legStart=[];for(let e=1;e<this.points.length;e++){let i=this.points[e-1],a=this.points[e],o=t(i,a),s=this.legs.get(o)||this.legPath(i,a);n.set(o,s),this.legStart.push(Math.max(0,r.length-1));for(let e=+!!r.length;e<s.length;e++)r.push(s[e])}this.legs=n,this.line=r.length>1?r:null,this.length=0;for(let e=1;e<r.length;e++)this.length+=Math.hypot(r[e][0]-r[e-1][0],r[e][1]-r[e-1][1]);this.buildMarkers(),this.buildPath()}legOfSegment(e){let t=0;for(;t+1<this.legStart.length&&this.legStart[t+1]<=e;)t++;return t}plain(){return this.points.map(({id:e,x:t,z:n})=>({id:e,x:Math.round(t*10)/10,z:Math.round(n*10)/10}))}legPath(e,t){let n=this.city,r=[[e.x,e.z],[t.x,t.z]];if(Ig(e.a,t.a)&&Ig(e.b,t.b)||Ig(e.a,t.b)&&Ig(e.b,t.a))return r;let i=Math.ceil(Math.max(Math.abs(e.x-t.x),Math.abs(e.z-t.z))/84)+3;if(i>jg)return r;let a=[t.a,t.b].map(e=>({n:e,field:Vp(n,e[0],e[1],i),extra:Math.hypot(t.x-e[0]*84,t.z-e[1]*84)})),o=null;for(let t of[e.a,e.b])for(let n of a){let r=n.field.get(`${t[0]},${t[1]}`);if(r===void 0)continue;let i=Math.hypot(t[0]*84-e.x,t[1]*84-e.z)+r*84+n.extra;(!o||i<o.cost)&&(o={cost:i,s:t,g:n})}if(!o)return r;let s=[o.s],[c,l]=o.s,u=null;for(let e=0;e<400;e++){let e=o.g.field.get(`${c},${l}`);if(!e)break;let t=n.exits(c,l).filter(t=>o.g.field.get(`${c+t[0]},${l+t[1]}`)===e-1);if(!t.length)break;let r=t.find(e=>u&&e[0]===u[0]&&e[1]===u[1])||t[0];c+=r[0],l+=r[1],u=r,s.push([c,l])}return Up(n,[e.x,e.z],s,[t.x,t.z])}buildMarkers(){for(let e of[...this.markers.children])this.markers.remove(e),e.traverse(e=>{e.geometry?.dispose();for(let t of[e.material].flat())t?.map?.dispose(),t?.dispose()});this.rings=[];let e=this.points.length,t=this.line;this.points.forEach((n,r)=>{let i=r===0,a=r===e-1&&e>1;if(!i&&!a)return;let o,s;if(t){let[e,n]=i?[t[0],t[1]]:[t[t.length-2],t[t.length-1]];[o,s]=[n[0]-e[0],n[1]-e[1]]}else[o,s]=Ig(n.a,n.b)?[0,1]:[n.b[0]-n.a[0],n.b[1]-n.a[1]];let c=(Math.abs(o)>Math.abs(s)?this.city.roadWidth(1,Math.round(n.z/84)):this.city.roadWidth(0,Math.round(n.x/84)))-.8,l=new On;l.position.set(n.x,this.city.heightAt(n.x,n.z),n.z),l.rotation.y=Math.atan2(o,s);let u=Lg(c,a);u.position.y=.11,l.add(u,zg(c,a)),this.markers.add(l)})}update(){let e=performance.now()/1e3;for(let t of this.rings)t.scale.setScalar(1+.15*Math.sin(e*4)),t.material.opacity=.65+.25*Math.sin(e*4)}toStart(e){let t=this.points[0];return t?Math.hypot(e.x-t.x,e.y-t.z):0}buildPath(){this.arrows&&=(this.scene.remove(this.arrows),this.arrows.geometry.dispose(),null);let e=this.line;if(!e)return;let t=[],n=(e,n,r,i)=>{let a=r-e,o=i-n,s=Math.hypot(a,o)||1,c=-o/s*(Pg/2),l=a/s*(Pg/2),u=[[e+c,n+l],[e-c,n-l],[r-c,i-l],[r+c,i+l]];for(let e of[0,1,2,0,2,3])t.push(u[e][0],.1+this.city.heightAt(u[e][0],u[e][1]),u[e][1])},r=Mg,i=0;for(let t=1;t<e.length;t++){let[a,o]=e[t-1],[s,c]=e[t],l=Math.hypot(s-a,c-o);if(l<.001)continue;let u=(s-a)/l,d=(c-o)/l;for(;r<=i+l&&r<this.length-Mg/2;r+=Mg){let e=r-i,t=a+u*e,s=o+d*e,c=t+u*Ng*.5,l=s+d*Ng*.5,f=t-u*Ng*.5,p=s-d*Ng*.5,m=-d*Ng*.6,h=u*Ng*.6;n(f+m,p+h,c,l),n(f-m,p-h,c,l)}i+=l}if(!t.length)return;let a=new Ar;a.setAttribute(`position`,new W(t,3)),a.computeVertexNormals(),this.arrows=new G(a,this.arrowMat),this.arrows.receiveShadow=!0,this.scene.add(this.arrows)}};function Vg(e,t,{minBlocks:n=10,maxBlocks:r=16}={}){let i=()=>Math.random().toString(36).slice(2,8),a=e=>`${e[0]},${e[1]}`,o=Fg(e,t.x,t.y),s=Math.cos(t.heading),c=Math.sin(t.heading),l=e=>(e[0]*84-o.x)*s+(e[1]*84-o.z)*c,u=l(o.b)>=l(o.a)?o.b:o.a,d=u===o.b?o.a:o.b;Ig(u,d)&&(d=[u[0]-1,u[1]]);let f=new Set([a(d),a(u)]),p=[],m=n+Math.floor(Math.random()*(r-n+1));for(let t=0;t<m;t++){let t=[u[0]-d[0],u[1]-d[1]],n=e.exits(u[0],u[1]).filter(e=>e[0]!==-t[0]||e[1]!==-t[1]);if(!n.length)break;let r=n.filter(e=>!f.has(a([u[0]+e[0],u[1]+e[1]]))),i=r.length?r:n,o=i.map(e=>e[0]===t[0]&&e[1]===t[1]?1:1.7),s=Math.random()*o.reduce((e,t)=>e+t,0),c=i[i.length-1];for(let e=0;e<i.length;e++)if((s-=o[e])<=0){c=i[e];break}let l=[u[0]+c[0],u[1]+c[1]];p.push([u,l]),f.add(a(l)),d=u,u=l}if(p.length<3)return null;let h=([e,t],n=.5)=>({x:(e[0]+(t[0]-e[0])*n)*84,z:(e[1]+(t[1]-e[1])*n)*84}),g=[{id:i(),x:o.x,z:o.z}];for(let e=0;e<p.length-1;e++)g.push({id:i(),...h(p[e])});return g.push({id:i(),...h(p[p.length-1],.6)}),g.slice(0,30)}var Hg=.25,Ug=3,Wg=.75,Gg=14,Kg=9,qg=e=>String(e).replace(/[&<>"']/g,e=>`&#${e.charCodeAt(0)};`),Jg=()=>Math.random().toString(36).slice(2,8),Yg=class{constructor(e,{onChange:t,makeRandom:n}){this.onChange=t,this.makeRandom=n,this.open=!1,this.scale=Wg,this.center=null,this.points=[],this.mine=[],this.el=document.createElement(`div`),this.el.className=`bigmap`,this.el.innerHTML=`<div class="bigmap-frame">
        <div class="bigmap-head"><b>MAP</b><span class="bigmap-info"></span>
          <span class="bigmap-tools">
            <button type="button" data-act="random">RANDOM</button>
            <button type="button" data-act="undo">UNDO</button>
            <button type="button" data-act="clear">CLEAR</button>
            <button type="button" data-act="center">RECENTER</button>
          </span>
        </div>
        <canvas></canvas>
        <div class="bigmap-foot">
          <span><b>CLICK</b> start, then finish</span><span><b>DRAG THE ROUTE</b> add a turn</span><span><b>DRAG A POINT</b> move</span><span><b>RIGHT-CLICK</b> delete</span>
          <span><b>DRAG</b> pan</span><span><b>SCROLL</b> zoom</span><span><b>M / ESC</b> close</span>
        </div>
      </div>`,e.appendChild(this.el),this.canvas=this.el.querySelector(`canvas`),this.ctx=this.canvas.getContext(`2d`),this.info=this.el.querySelector(`.bigmap-info`),this.el.querySelector(`[data-act=random]`).addEventListener(`click`,()=>this.random()),this.el.querySelector(`[data-act=undo]`).addEventListener(`click`,()=>this.undo()),this.el.querySelector(`[data-act=clear]`).addEventListener(`click`,()=>this.clear()),this.el.querySelector(`[data-act=center]`).addEventListener(`click`,()=>this.center=null),this.bindPointer()}toggle(){this.setOpen(!this.open)}setOpen(e){this.open=e,this.el.classList.toggle(`open`,e),e&&(this.center=null,this.resize())}resize(){let e=this.canvas.getBoundingClientRect();this.w=Math.max(100,Math.round(e.width)),this.h=Math.max(100,Math.round(e.height)),this.dpr=Math.min(window.devicePixelRatio||1,2),this.canvas.width=this.w*this.dpr,this.canvas.height=this.h*this.dpr}toWorld(e,t){let n=this.view,r=(e-this.w/2)/this.scale,i=(t-this.h/2)/this.scale,a=Math.cos(-n.theta),o=Math.sin(-n.theta);return{x:n.cx+r*a-i*o,z:n.cz+r*o+i*a}}toScreen(e,t){let n=this.view,r=(e-n.cx)*this.scale,i=(t-n.cz)*this.scale,a=Math.cos(n.theta),o=Math.sin(n.theta);return{x:this.w/2+r*a-i*o,y:this.h/2+r*o+i*a}}hit(e,t){for(let n of this.points){let r=this.toScreen(n.x,n.z);if(Math.hypot(r.x-e,r.y-t)<Gg)return n}return null}edit(e){this.points=e,this.onChange(e,!1)}add(e,t){let n=this.points;if(n.length>=2)return this.flash(`Drag the route to give it more turns`);let r={id:Jg(),x:e,z:t};this.mine.push(r.id),this.edit([...n,r])}insert(e,t,n){if(this.points.length>=30)return this.flash(`30 points at most`),null;let r={id:Jg(),x:t,z:n};return this.mine.push(r.id),this.points=[...this.points.slice(0,e+1),r,...this.points.slice(e+1)],r}lineHit(e,t){let n=this.course?.line;if(!n)return-1;let r=this.toScreen(n[0][0],n[0][1]);for(let i=0;i<n.length-1;i++){let a=this.toScreen(n[i+1][0],n[i+1][1]),o=a.x-r.x,s=a.y-r.y,c=o*o+s*s||1,l=Math.min(1,Math.max(0,((e-r.x)*o+(t-r.y)*s)/c));if(Math.hypot(r.x+o*l-e,r.y+s*l-t)<Kg)return this.course.legOfSegment(i);r=a}return-1}remove(e){this.edit(this.points.filter(t=>t.id!==e))}undo(){for(;this.mine.length;){let e=this.mine.pop();if(this.points.some(t=>t.id===e))return this.remove(e)}let e=this.points;e.length>2?this.remove(e[e.length-2].id):e.length&&this.remove(e[e.length-1].id)}random(){let e=this.makeRandom();if(!e)return this.flash(`Couldn't find a route from here, try another spot`);this.mine=e.map(e=>e.id),this.edit(e)}clear(){this.points.length&&(this.mine=[],this.edit([]))}flash(e){this.flashText=e,clearTimeout(this.flashTimer),this.flashTimer=setTimeout(()=>this.flashText=``,2e3)}bindPointer(){let e=this.canvas,t=null,n=t=>{let n=e.getBoundingClientRect();return[t.clientX-n.left,t.clientY-n.top]};e.addEventListener(`pointerdown`,r=>{if(r.button!==0||!this.view)return;let[i,a]=n(r),o=this.hit(i,a),s=o?-1:this.lineHit(i,a);t={kind:o?`point`:s>=0?`line`:`pan`,id:o?.id,leg:s,x:r.clientX,y:r.clientY,moved:!1},this.dragging=t.kind!==`pan`,e.setPointerCapture(r.pointerId)}),e.addEventListener(`pointermove`,r=>{if(!this.view)return;if(!t){let[t,i]=n(r);e.style.cursor=this.hit(t,i)?`move`:this.lineHit(t,i)>=0?`grab`:this.points.length<2?`crosshair`:`default`;return}let i=r.clientX-t.x,a=r.clientY-t.y;if(!t.moved&&Math.hypot(i,a)<5)return;if(t.moved=!0,t.kind===`line`){let[i,a]=n(r),o=this.toWorld(i,a),s=this.insert(t.leg,o.x,o.z);if(!s){t.kind=`pan`,this.dragging=!1;return}t.kind=`point`,t.id=s.id,e.style.cursor=`grabbing`}if(t.kind===`point`){let[e,i]=n(r),a=this.toWorld(e,i);this.points=this.points.map(e=>e.id===t.id?{...e,x:a.x,z:a.z}:e);let o=performance.now();(!this.lastLive||o-this.lastLive>80)&&(this.lastLive=o,this.onChange(this.points,!0));return}t.x=r.clientX,t.y=r.clientY;let o=Math.cos(-this.view.theta),s=Math.sin(-this.view.theta),c=i/this.scale,l=a/this.scale;this.center={x:this.view.cx-(c*o-l*s),z:this.view.cz-(c*s+l*o)}}),e.addEventListener(`pointerup`,e=>{if(!t)return;let r=t;if(t=null,this.dragging=!1,r.kind===`point`&&r.moved)return this.edit(this.points);if(r.moved)return;let[i,a]=n(e);if(r.kind!==`pan`)return;let o=this.toWorld(i,a);this.add(o.x,o.z)}),e.addEventListener(`contextmenu`,e=>{if(e.preventDefault(),!this.view)return;let[t,r]=n(e),i=this.hit(t,r);i&&this.remove(i.id)}),e.addEventListener(`wheel`,e=>{e.preventDefault(),this.scale=Math.min(Ug,Math.max(Hg,this.scale*Math.exp(-e.deltaY*.0015)))},{passive:!1})}draw({city:e,car:t,cameraYaw:n,players:r=[],police:i=[],course:a=null,info:o=``,stations:s=!1,shops:c=!1}){if(!this.open)return;this.course=a,a&&!this.dragging&&(this.points=a.points.map(({id:e,x:t,z:n})=>({id:e,x:t,z:n}))),this.canvas.getBoundingClientRect().width!==this.w&&this.resize();let l=this.ctx,{w:u,h:d}=this,f=this.center?this.center.x:t.x,p=this.center?this.center.z:t.y,m=Tm(n);this.view={cx:f,cz:p,theta:m},l.setTransform(this.dpr,0,0,this.dpr,0,0),l.fillStyle=e.theme===`tropical`?`#9fd48c`:`#f3f0e8`,l.fillRect(0,0,u,d),l.save(),l.translate(u/2,d/2),l.rotate(m),l.scale(this.scale,this.scale),l.translate(-f,-p);let h=Math.hypot(u,d)/2/this.scale*1.05;Em(l,{city:e,cx:f,cz:p,reach:h,px:1/this.scale,players:r,police:i,course:a}),l.restore(),s&&Dm(l,e,f,p,h,(e,t)=>this.toScreen(e,t),1.2),c&&Om(l,e,f,p,h,(e,t)=>this.toScreen(e,t),1.2),c&&km(l,e,f,p,h,(e,t)=>this.toScreen(e,t),1.2),a&&Am(l,a.points,(e,t)=>this.toScreen(e,t),1.35);let g=this.toScreen(t.x,t.y);l.save(),l.translate(g.x,g.y),jm(l,m+t.heading,1.4),l.restore(),l.font=`700 14px Rajdhani, sans-serif`,l.textAlign=`left`,l.textBaseline=`middle`;for(let e of r){let t=this.toScreen(e.x,e.y);l.lineWidth=3,l.strokeStyle=`rgba(29, 35, 38, 0.85)`,l.strokeText(e.name,t.x+11,t.y),l.fillStyle=e.color,l.fillText(e.name,t.x+11,t.y)}let _=this.flashText||o;this.infoText!==_&&(this.infoText=_,this.info.innerHTML=qg(_))}};function Xg(e,t,n=!1){let r=1/0,i=null,a=1/0,o=0;for(let n=0;n<t.length-1;n++){let s=t[n],c=t[n+1],l=c.x-s.x,u=c.z-s.z,d=l*l+u*u;if(!d)continue;let f=Math.max(0,Math.min(1,((e.x-s.x)*l+(e.y-s.z)*u)/d)),p=s.x+l*f,m=s.z+u*f,h=Math.hypot(e.x-p,e.y-m),g=(s.y||0)+((c.y||0)-(s.y||0))*f,_=h*h+(g-(e.elevation||0))**2;_<r&&(r=_,a=h,i={x:p,z:m,height:g},o=n)}if(!i)return 0;e.elevation=i.height;let s=t[o],c=t[o+1];e.roadPitch=Math.atan2((c.y||0)-(s.y||0),Math.hypot(c.x-s.x,c.z-s.z))*Math.cos((e.heading||0)-Math.atan2(c.z-s.z,c.x-s.x));let l=0,u=(t,n,r)=>{if(r<=0)return;e.x-=t*r,e.y-=n*r;let i=Math.max(0,e.vx*t+e.vy*n);e.vx-=t*i*1.15,e.vy-=n*i*1.15,l=Math.max(l,i)};if(a>9.5&&u((e.x-i.x)/a,(e.y-i.z)/a,a-9.5),!n&&(o===0||o===t.length-2)){let n=o===0,r=n?t[0]:t.at(-1),i=n?t[1]:t.at(-2),a=Math.hypot(r.x-i.x,r.z-i.z),s=(r.x-i.x)/a,c=(r.z-i.z)/a,l=e.heading||0,d=Math.cos(l),f=Math.sin(l),p=Math.abs(d*s+f*c)*(e.t?.halfLength??2.1)+Math.abs(-f*s+d*c)*(e.t?.halfWidth??.85);u(s,c,(e.x-r.x)*s+(e.y-r.z)*c+p+.3)}return l}function Zg(e,t){if(!e?.length||t>e.at(-1)[0])return null;let n=0,r=e.length-1;for(;n<r;){let i=Math.ceil((n+r)/2);e[i][0]<=t?n=i:r=i-1}let i=e[n],a=e[Math.min(n+1,e.length-1)],o=a[0]===i[0]?0:Math.max(0,Math.min(1,(t-i[0])/(a[0]-i[0]))),s=Math.atan2(Math.sin(a[3]-i[3]),Math.cos(a[3]-i[3]));return{x:i[1]+(a[1]-i[1])*o,y:i[2]+(a[2]-i[2])*o,heading:i[3]+s*o,elevation:(i[4]||0)+((a[4]||0)-(i[4]||0))*o,pitch:(i[5]||0)+((a[5]||0)-(i[5]||0))*o}}function Qg(e){if(!e||!Number.isFinite(e.time)||e.time<=0||!Array.isArray(e.samples)||e.samples.length<2||e.samples.length>36002)return!1;let t=-1;for(let n of e.samples){if(!Array.isArray(n)||n.length!==4&&n.length!==6||!n.every(Number.isFinite)||n[0]<=t)return!1;t=n[0]}return e.samples[0][0]===0&&Math.abs(t-e.time)<.01}function $g(e){try{let t=JSON.parse(localStorage.getItem(e));return Qg(t)?t:null}catch{return null}}var e_=class{constructor(){this.records=new Map}get(e){let t=this.records.get(e),n=$g(e),r=n&&(!t||n.time<t.time)?n:t||null;return r&&this.records.set(e,r),r}finish(e,t){let n=this.get(e);if(n&&n.time<=t.time)return{best:n,improved:!1,saved:!1};this.records.set(e,t);let r=!1;try{localStorage.setItem(e,JSON.stringify(t)),r=!0}catch{}return{best:t,improved:!0,saved:r}}},t_=class{constructor(e){this.gates=e,this.reset()}reset(){this.state=`countdown`,this.countdown=3,this.time=0,this.next=0}step(e,t,n){if(this.state===`countdown`){this.countdown=Math.max(0,this.countdown-e),this.countdown<=1e-8&&(this.state=`running`);return}if(this.state!==`running`)return;this.time+=e;let r=this.gates[this.next],i=(t.x-r.x)*r.dx+(t.y-r.z)*r.dz,a=(n.x-r.x)*r.dx+(n.y-r.z)*r.dz;if(i<=0&&a>0){let e=-i/(a-i),o=t.x+(n.x-t.x)*e-r.x,s=t.y+(n.y-t.y)*e-r.z;Math.abs(-o*r.dz+s*r.dx)<=10&&Math.abs((t.elevation||0)+((n.elevation||0)-(t.elevation||0))*e-(r.height||0))<3&&(this.next++,this.onGate?.(this.next),this.next===this.gates.length&&(this.state=`finished`))}}};function n_(e){return e.closed?Array.from({length:e.checkpoints},(t,n)=>Math.round(360*(n+1)/e.checkpoints)):e.id===yh.id&&e.revision===1?[65,115,170,225,285,340]:Array.from({length:e.checkpoints},(t,n)=>Math.round(16+324*(n+1)/e.checkpoints))}var r_=class{constructor(e,t,n=yh){this.level=n,this.scene=e,this.ghostRecords=new e_,this.root=new On,this.root.visible=!1,e.add(this.root);let r=this.curve=xh(n.points,n.closed);this.path=r.getSpacedPoints(360);let i=e=>{let t=this.path[e],r=n.closed?(e+1)%360:Math.min(e+1,360),i=n.closed?(e+359)%360:Math.max(0,e-1),a=this.path[r].clone().sub(this.path[i]).normalize(),o=Math.hypot(a.x,a.z);return{x:t.x,z:t.z,height:t.y,dx:a.x/o,dz:a.z/o}};this.spawn=i(n.closed?358:16),this.gates=n_(n).map(i),this.progress=new t_(this.gates);let a=(e,t,n,r,i,a,o,s=0)=>{let c=new G(new qi(r,i,a),new No({color:o}));return c.position.set(e,t,n),c.rotation.y=s,c.receiveShadow=!0,this.root.add(c),c};this.water=Xf(),this.root.add(this.water.mesh);let o=[],s=[];this.path.forEach((e,t)=>{let n=i(t);for(let t of[-1,1])o.push(e.x-n.dz*11*t,e.y+.06,e.z+n.dx*11*t);if(t<this.path.length-1){let e=t*2;s.push(e,e+1,e+2,e+1,e+3,e+2)}});let c=new Ar;c.setAttribute(`position`,new W(o,3)),c.setIndex(s),c.computeVertexNormals();let l=new G(c,new No({color:2829619,side:2}));l.castShadow=!0,l.receiveShadow=!0,this.root.add(l);let u=(e,t,n,r,a,o)=>{let s=[],c=[],l=new U,u=(t,n,r)=>{let a=i(t);return[a.x-a.dz*n*e,a.height+r,a.z+a.dx*n*e]},d=(e,t,n,r)=>{for(let i of[e,t,n,e,n,r])s.push(...i),c.push(l.r,l.g,l.b)};for(let e=0;e<this.path.length-1;e++){l.setHex(o(e));let i=u(e,t,a),s=u(e,n,a),c=u(e+1,n,a),f=u(e+1,t,a);d(i,s,c,f),d(u(e,t,r),i,f,u(e+1,t,r)),d(s,u(e,n,r),u(e+1,n,r),c)}let f=new Ar;f.setAttribute(`position`,new W(s,3)),f.setAttribute(`color`,new W(c,3)),f.computeVertexNormals();let p=new G(f,new No({vertexColors:!0,side:2}));p.castShadow=!0,p.receiveShadow=!0,this.root.add(p)};for(let e of[-1,1])u(e,10.2,11,0,.3,e=>e%6<3?15741485:16513782),u(e,11.55,12.05,.1,1.5,()=>16513782);if(this.path.some(e=>e.y>0)){for(let e of[-1,1])u(e,0,11.5,-.9,-.1,()=>5661546);for(let e=0;e<360;e+=18){let t=i(e);if(!(t.height<2))for(let e of[-1,1]){let n=t.x-t.dz*9*e,r=t.z+t.dx*9*e;this.path.some(e=>e.y<t.height-8&&Math.hypot(e.x-n,e.z-r)<16)||a(n,(t.height-.9)/2,r,1.6,t.height-.9,1.6,6649468)}}}if(!n.closed)for(let e of[0,this.path.length-1]){let t=i(e);for(let e=0;e<16;e++){let n=-12.05+(e+.5)*24.1/16;a(t.x-t.dz*n,t.height+.8,t.z+t.dx*n,.6,1.4,24.1/16,e%2?16513782:15741485,-Math.atan2(t.dz,t.dx))}}for(let e=0;e<this.path.length-1;e+=7){let t=i(e);a(t.x,t.height+.09,t.z,2.5,.04,.22,16513782,-Math.atan2(t.dz,t.dx))}let d=this.spawn;n.closed||a(d.x+d.dx*5,d.height+.12,d.z+d.dz*5,.8,.06,20,16777215,-Math.atan2(d.dz,d.dx)),this.gateMeshes=this.gates.map((e,t)=>{let n=new On,r=t===this.gates.length-1?15741485:16764773;for(let t of[-1,1]){let i=a(e.x-e.dz*10*t,e.height+3,e.z+e.dx*10*t,.65,6,.65,r);n.attach(i)}let i=a(e.x,e.height+6,e.z,.7,.8,20.6,r,-Math.atan2(e.dz,e.dx));n.attach(i),this.root.add(n);for(let t=-10;t<10;t++)a(e.x-e.dz*(t+.5),e.height+.1,e.z+e.dx*(t+.5),1.4,.05,1,t%2?16777215:2106667,-Math.atan2(e.dz,e.dx));return n});let f=new Map;for(let e of[...this.root.children]){if(!e.isMesh||e===l||e.material.vertexColors)continue;let t=e.material.color.getHex();f.has(t)||f.set(t,{material:e.material,geometries:[]});let n=f.get(t);e.updateMatrix(),e.geometry.applyMatrix4(e.matrix),n.geometries.push(e.geometry),e.material!==n.material&&e.material.dispose(),this.root.remove(e)}for(let{material:e,geometries:t}of f.values()){let n=new G(Ed(t),e);n.castShadow=!0,n.receiveShadow=!0,this.root.add(n),t.forEach(e=>e.dispose())}t.insertAdjacentHTML(`beforeend`,`<div id="race-ui" hidden><div class="race-card"><span></span><strong id="race-time">0.00</strong><div id="race-status"></div><small id="race-ghost-status"></small><small>R restart · ESC pause · pass through every gate</small></div><div id="race-callout" aria-live="polite"></div><div id="race-results" hidden></div><canvas id="race-map" width="300" height="150" aria-label="Race route and next checkpoint"></canvas></div>`),this.ui=t.querySelector(`#race-ui`),this.ui.querySelector(`.race-card > span`).textContent=n.name,this.clock=t.querySelector(`#race-time`),this.status=t.querySelector(`#race-status`),this.callout=t.querySelector(`#race-callout`),this.map=t.querySelector(`#race-map`),this.ghostStatus=t.querySelector(`#race-ghost-status`),this.results=t.querySelector(`#race-results`),this.rivals=[],this.rivalTags=document.createElement(`div`),this.rivalTags.className=`mp-tags`,t.appendChild(this.rivalTags)}start(e,t=`hatch`,n=`guest`,r=!1,i={count:0}){this.runId=(this.runId||0)+1,this.results.hidden=!0,this.runCar=t,this.loggedIn=r,this.ghostKey=this.level.id===yh.id&&this.level.revision===1?`drift.ghost.level1.v1.${n}`:`drift.ghost.${bh(this.level)}.${n}`,this.best=this.ghostRecords.get(this.ghostKey),this.setReplay(this.best,t),r&&this.syncGhost(this.runId),this.root.visible=!0,this.ui.hidden=!1,this.progress.reset();let a=i.count?this.gridPose(0):{x:this.spawn.x,z:this.spawn.z,heading:Math.atan2(this.spawn.dz,this.spawn.dx)};e.reset(a.x,a.z,a.heading),e.elevation=this.spawn.height,this.collide(e),this.setRivals(i,e),this.samples=[[0,e.x,e.y,e.heading,e.elevation||0,e.roadPitch||0]],this.render(e)}setReplay(e,t=this.runCar){this.replay=e,this.ghost&&(this.root.remove(this.ghost.root),this.ghost.root.traverse(e=>{e.isMesh&&e.material.dispose()}),this.ghost.dispose()),this.ghost=Ld({type:e?.car||t}),this.ghost.root.traverse(e=>{if(e.userData.nightLight){e.visible=!1;return}e.isMesh&&(e.material=new si({color:9759199,transparent:!0,opacity:.28,depthWrite:!1}),e.castShadow=!1,e.receiveShadow=!1)}),this.root.add(this.ghost.root),this.ghost.root.visible=!!e,this.ghostStatus.textContent=e?`PERSONAL BEST ${e.time.toFixed(2)} s · fastest-run ghost`:`Finish a race to create your best-run ghost`}async syncGhost(e){let t=bh(this.level),n=this.ghostKey,r=null;try{let e=await fetch(`/api/race-ghost?level=${encodeURIComponent(t)}`);if(!e.ok)return;r=(await e.json()).ghost}catch{return}this.ghostKey===n&&(r&&(!this.best||r.time<this.best.time)?(this.best=this.ghostRecords.finish(n,r).best,this.runId===e&&this.progress.state!==`finished`&&this.setReplay(this.best)):this.best&&(!r||this.best.time<r.time)&&this.uploadGhost(t,this.best))}uploadGhost(e,t){this.loggedIn&&fetch(`/api/race-ghost`,{method:`POST`,headers:{"Content-Type":`application/json`},body:JSON.stringify({level:e,time:t.time,car:t.car,samples:t.samples})}).catch(()=>{})}dispose(){this.setRivals({count:0}),this.scene.remove(this.root),this.ui.remove(),this.rivalTags.remove();let e=new Set,t=new Set;this.root.traverse(n=>{n.isMesh&&(e.add(n.geometry),t.add(n.material))}),e.forEach(e=>e.dispose()),t.forEach(e=>e.dispose()),this.water.dispose()}stop(){this.root.visible=!1,this.ui.hidden=!0,this.setRivals({count:0})}setRivals({count:e=0,skill:t=`normal`}={},n=null){for(let e of this.rivals)this.root.remove(e.model.root),e.model.root.traverse(e=>{e.isMesh&&[e.material].flat().forEach(e=>e.dispose())}),e.model.dispose(),e.tag.remove();this.rivals=[],e&&n&&(this.track||=lh(this.curve,this.level.closed),this.rivals=mh(e).map((e,r)=>{let i=new ph(this.track,{skill:Zm[t]||Zm.normal,tuning:{...n.t},lane:e.lane,pace:e.pace}),a=this.gridPose(r+1);i.reset(a.x,a.z,a.heading,this.spawn.height),this.collide(i.car);let o=Ld({type:e.car,bodyColor:e.paint});o.root.traverse(e=>{e.userData.nightLight&&(e.visible=!1)}),this.root.add(o.root);let s=document.createElement(`div`);s.className=`mp-tag`,s.innerHTML=`${jd(e.car)}<span></span>`,s.querySelector(`span`).textContent=e.name,s.style.setProperty(`--c`,e.color),s.hidden=!0,this.rivalTags.appendChild(s);let c=i.car;return{...e,driver:i,model:o,tag:s,progress:new t_(this.gates),time:null,prev:{x:c.x,y:c.y,heading:c.heading,elevation:c.elevation||0},rot:0}}))}stepRivals(e,t){if(!this.rivals.length)return 0;let n=[t,...this.rivals.map(e=>e.driver.car)];for(let t of this.rivals){let r=t.driver.car;Object.assign(t.prev,{x:r.x,y:r.y,heading:r.heading,elevation:r.elevation||0});let i=n.filter(e=>e!==r);t.driver.step(e,i,t.progress.state!==`countdown`,t.progress.state===`finished`)&&t.driver.respawn(i),this.collide(r),t.progress.step(e,t.prev,r),t.progress.state===`finished`&&t.time==null&&(t.time=t.progress.time,this.onRivalFinish?.(t))}let r=0;for(let e=0;e<n.length;e++)for(let t=e+1;t<n.length;t++){let i=n[e],a=n[t];if(Math.abs(i.x-a.x)>6||Math.abs(i.y-a.y)>6||Math.abs((i.elevation||0)-(a.elevation||0))>3)continue;let o=Pp(i,a);e===0&&(r=Math.max(r,o))}return r}place(e){let t=this.progress,n=0;for(let r of this.rivals)r.time==null?t.state!==`finished`&&this.standing(r.progress.next,r.driver.car.x,r.driver.car.y)>this.standing(t.next,e.x,e.y)&&n++:n+=+(t.state!==`finished`||r.time<t.time);return n+1}standings(e,t){let n=this.progress,r=new Date().toISOString(),i=this.rivals.map(e=>({name:e.name,car:e.car,time:e.time,at:this.standing(e.progress.next,e.driver.car.x,e.driver.car.y),date:r}));return i.push({...t,you:!0,time:n.state===`finished`?n.time:null,at:this.standing(n.next,e.x,e.y),date:r}),i.sort((e,t)=>(e.time??1/0)-(t.time??1/0)||t.at-e.at)}drawRivals(e,t,n){let r=window.innerWidth,i=window.innerHeight;for(let a of this.rivals){let o=a.driver.car,s=a.prev,c=s.x+(o.x-s.x)*t,l=s.y+(o.y-s.y)*t,u=s.elevation+((o.elevation||0)-s.elevation)*t,d=a.model.root;d.position.set(c,u+.07,l),d.rotation.order=`YXZ`,d.rotation.z=o.roadPitch||0,d.rotation.y=-(s.heading+Math.atan2(Math.sin(o.heading-s.heading),Math.cos(o.heading-s.heading))*t),a.rot+=o.localVx/.33*e,a.model.update(e,o.steer,a.rot,a.rot,0,0);let f=this._v||=new H;f.set(c,u+2.6,l).applyMatrix4(n.matrixWorldInverse);let p=f.z<0;f.set(c,u+2.6,l).project(n);let m=!this.ui.hidden&&p&&f.z>-1&&f.z<1&&Math.abs(f.x)<1.05&&Math.abs(f.y)<1.05;a.tag.hidden=!m,m&&(a.tag.style.transform=`translate(${(f.x+1)/2*r}px, ${(1-f.y)/2*i}px) translate(-50%, -100%)`)}}step(e,t,n){let r=this.progress.state;this.progress.step(e,t,n);let i=this.progress,a=this.stepRivals(e,n);if(r!==`running`||(i.time<=1800&&(i.time-this.samples.at(-1)[0]>=.05||i.state===`finished`)&&this.samples.push([i.time,n.x,n.y,n.heading,n.elevation||0,n.roadPitch||0]),i.state!==`finished`))return a;if(i.time<=1800){let e=this.ghostRecords.finish(this.ghostKey,{time:i.time,car:this.runCar,samples:this.samples});this.best=e.best,this.ghostStatus.textContent=e.improved?e.saved?`NEW PERSONAL BEST · fastest ghost saved`:`NEW PERSONAL BEST · ghost kept for this session`:`FASTEST GHOST KEPT · ${this.best.time.toFixed(2)} s`}let o=n.elevation;return n.reset(n.x,n.y,n.heading),n.elevation=o,this.collide(n),this.onFinish?.({level:bh(this.level),time:i.time,car:this.runCar,place:this.rivals.length?this.place(n):0},this.runId),a}get locked(){let e=this.progress.state;return this.multiplayer?e===`countdown`:e!==`running`}enterRoom(e,t){this.multiplayer=!0,this.setRivals({count:0}),this.runCar=e,this.ghostKey=this.level.id===yh.id&&this.level.revision===1?`drift.ghost.level1.v1.${t}`:`drift.ghost.${bh(this.level)}.${t}`,this.best=this.ghostRecords.get(this.ghostKey),this.replay=null,this.ghost&&(this.ghost.root.visible=!1),this.ghostStatus.textContent=``,this.root.visible=!0,this.ui.hidden=!1,this.results.hidden=!0,this.warmup()}warmup(){Object.assign(this.progress,{state:`warmup`,time:0,next:0,countdown:0})}countdownFrom(e,t){this.runId=(this.runId||0)+1,this.results.hidden=!0,this.progress.reset(),this.progress.countdown=e,this.samples=[[0,t.x,t.y,t.heading,t.elevation||0,t.roadPitch||0]]}gridPose(e){let t=this.spawn,n=e%2?4:-4,r=Math.floor(e/2)*8;return{x:t.x-t.dx*r-t.dz*n,z:t.z-t.dz*r+t.dx*n,heading:Math.atan2(t.dz,t.dx)}}standing(e,t,n){let r=this.gates[Math.min(e,this.gates.length-1)];return e*1e5-(e>=this.gates.length?0:Math.hypot(t-r.x,n-r.z))}collide(e){return Xg(e,this.path,this.level.closed)}render(e,t=!1,n=[],r=``){this.ui.hidden=t,this.water.update(performance.now()/1e3);let i=this.progress;this.rivals.length&&(n=[...n,...this.rivals.map(e=>({x:e.driver.car.x,y:e.driver.car.y,color:e.color}))],i.state!==`countdown`&&!r&&(r=`P${this.place(e)} / ${this.rivals.length+1}`));let a=Zg(this.replay?.samples,i.time);this.ghost&&(this.ghost.root.visible=!!a),a&&this.ghost&&(this.ghost.root.position.set(a.x,(a.elevation||0)+.04,a.y),this.ghost.root.rotation.order=`YXZ`,this.ghost.root.rotation.y=-a.heading,this.ghost.root.rotation.z=a.pitch||0),this.clock.textContent=i.state===`warmup`?`WARM-UP`:`${i.time.toFixed(2)} s`,this.status.textContent=(i.state===`warmup`?``:i.state===`finished`?`ALL CHECKPOINTS CLEARED`:`CHECKPOINT ${Math.min(i.next+1,this.gates.length)} / ${this.gates.length}${i.next===this.gates.length-1?` · FINISH`:``}`)+(r?(i.state===`warmup`?``:` · `)+r:``),this.ui.classList.toggle(`race-finished`,i.state===`finished`),this.callout.textContent=i.state===`countdown`?String(Math.ceil(i.countdown)):i.state===`running`&&i.time<.8?`GO!`:``,this.gateMeshes.forEach((e,t)=>e.traverse(e=>{e.isMesh&&e.material.color.setHex(t<i.next?7048323:t===i.next?5767121:11774880)}));let o=this.map.getContext(`2d`);o.clearRect(0,0,300,150);let s=this.path.map(e=>e.x),c=this.path.map(e=>e.z),l=Math.min(...s),u=Math.min(...c),d=Math.max(...s)-l,f=Math.max(...c)-u,p=Math.min(260/Math.max(1,d),110/Math.max(1,f)),m=e=>(300-d*p)/2+(e-l)*p,h=e=>(150-f*p)/2+(e-u)*p;o.strokeStyle=`#a9b9b5`,o.lineWidth=5,o.beginPath(),this.path.forEach((e,t)=>t?o.lineTo(m(e.x),h(e.z)):o.moveTo(m(e.x),h(e.z))),o.stroke();for(let e=0;e<this.path.length-1;e++){let t=this.path[e],n=this.path[e+1];if(!(Math.min(t.y,n.y)<16))for(let[e,r]of[[`#20252b`,8],[`#ffcf65`,4]])o.strokeStyle=e,o.lineWidth=r,o.beginPath(),o.moveTo(m(t.x),h(t.z)),o.lineTo(m(n.x),h(n.z)),o.stroke()}this.gates.forEach((e,t)=>{o.fillStyle=t===i.next?`#57ffd1`:`#f0322d`,o.beginPath(),o.arc(m(e.x),h(e.z),4,0,Math.PI*2),o.fill()});for(let e of n)o.fillStyle=e.color,o.beginPath(),o.arc(m(e.x),h(e.y),4,0,Math.PI*2),o.fill();o.fillStyle=`#fff`,o.beginPath(),o.arc(m(e.x),h(e.y),4,0,Math.PI*2),o.fill()}},i_=class{constructor(){this.group=new On;let e=new No({color:1909542}),t=new No({color:q.red}),n=new G(new bo(.5,16,12),e);n.position.y=.42,n.castShadow=!0;let r=new G(new Yi(.06,.06,.32,6),e);r.position.set(0,.95,0),this.lightMat=new si({color:16722474});let i=new G(new bo(.12,10,8),this.lightMat);i.position.y=1.15;for(let e of[-.22,.22]){let n=new G(new qi(1.25,.08,.14),t);n.position.set(0,.1,e),this.group.add(n)}this.group.add(n,r,i),this.group.traverse(e=>e.userData.bombPart=!0),this.group.position.set(-.45,1.36,0),this.parent=null}attach(e){e!==this.parent&&(this.group.removeFromParent(),this.parent=e,e&&e.add(this.group))}blink(e,t=0){let n=2+t*8;this.lightMat.color.setHex(Math.floor(e*n)%2?16722474:3804172)}},a_=new Map,o_=class{constructor(){this.cars=new Map,this.flameMat=new si({color:16747050,transparent:!0,opacity:.9,depthWrite:!1})}wreck(e){if(!e||this.cars.has(e))return;let t=[];e.traverse(e=>{if(e.isMesh&&!e.userData.bombPart){if(t.push([e,e.material]),!a_.has(e.material)){let t=e.material.clone();t.color=new U(2762018),a_.set(e.material,t)}e.material=a_.get(e.material)}});let n=new G(new Xi(.45,1.3,7),this.flameMat);n.position.set(1.2,1.4,0),e.add(n),this.cars.set(e,{saved:t,flame:n})}repair(e){let t=this.cars.get(e);if(t){for(let[e,n]of t.saved)e.material=n;t.flame.removeFromParent(),t.flame.geometry.dispose(),this.cars.delete(e)}}set(e){for(let t of[...this.cars.keys()])e.includes(t)||this.repair(t);for(let t of e)this.wreck(t)}flicker(e){for(let{flame:t}of this.cars.values())t.scale.set(1+.25*Math.sin(e*23),.8+.4*Math.abs(Math.sin(e*17)),1+.25*Math.cos(e*19))}},s_=class{constructor(e){this.mesh=new G(new _o(13.65,14,72).rotateX(-Math.PI/2),new si({color:q.red,transparent:!0,opacity:.55,depthWrite:!1})),this.mesh.position.y=.14,this.mesh.renderOrder=3,this.mesh.visible=!1,e.add(this.mesh)}update(e,t,n,r){this.mesh.visible=e,e&&(this.mesh.position.x=t,this.mesh.position.z=n,this.mesh.material.opacity=r?.6+.2*Math.sin(performance.now()/120):.2)}},c_=class{constructor(e,t){this.puff=t,this.ball=new G(new bo(1,24,16),new si({color:16757575,transparent:!0,opacity:0,depthWrite:!1})),this.ring=new G(new _o(.85,1,72).rotateX(-Math.PI/2),new si({color:16513782,transparent:!0,opacity:0,depthWrite:!1})),this.ring.position.y=.2,this.ball.visible=this.ring.visible=!1,e.add(this.ball,this.ring),this.t=1/0}fire(e,t){this.t=0,this.ball.position.set(e,2,t),this.ring.position.x=e,this.ring.position.z=t,this.ball.visible=this.ring.visible=!0;for(let n=0;n<40;n++){let n=Math.random()*Math.PI*2,r=Math.random()*14*.6,i=4+Math.random()*14;this.puff(e+Math.cos(n)*r,t+Math.sin(n)*r,Math.cos(n)*i,Math.sin(n)*i)}}update(e){if(this.t===1/0)return;this.t+=e;let t=this.t,n=Math.min(1,t/.25);this.ball.scale.setScalar(14*(.3+.7*n)),this.ball.material.opacity=Math.max(0,.85*(1-Math.max(0,t-.15)/.7)),this.ball.material.color.setHex(t<.12?16774102:16757575);let r=14*(.4+2.2*Math.min(1,t/.7));this.ring.scale.setScalar(r),this.ring.material.opacity=Math.max(0,.9*(1-t/.7)),t>1&&(this.t=1/0,this.ball.visible=this.ring.visible=!1)}},l_=class{constructor(e,t,n){this.account=e,this.onSaved=t,this.onClose=n,this.el=document.createElement(`dialog`),this.el.className=`level-editor`,this.el.innerHTML=`<header><h2>RACE LEVEL MAKER</h2><button data-action="close">Close</button></header>
      <div class="level-editor-controls"><label>Saved levels<select id="editor-level"></select></label><button data-action="new">New level</button>
      <label>Name<input id="editor-name" maxlength="60"></label><label>Checkpoints<input id="editor-checkpoints" type="number" min="2" max="12" value="6"></label><label><input id="editor-closed" type="checkbox"> Closed circuit · one lap</label></div>
      <p>Click empty space to add a point. Drag points to reshape the track. Select a point, then remove it. Green marks the start. Circuits finish back at the start after one lap.</p>
      <canvas width="900" height="600" aria-label="Race route editor"></canvas>
      <div class="level-editor-actions"><button data-action="fit">Fit track</button><button data-action="full">Full map</button><button data-action="remove">Remove selected point</button><button data-action="clear">Clear route</button><button data-action="save">Save level</button><button data-action="delete">Delete level</button></div>
      <p class="editor-status" role="status"></p>`,document.body.appendChild(this.el),this.select=this.el.querySelector(`select`),this.name=this.el.querySelector(`#editor-name`),this.closed=this.el.querySelector(`#editor-closed`),this.checkpoints=this.el.querySelector(`#editor-checkpoints`),this.canvas=this.el.querySelector(`canvas`),this.status=this.el.querySelector(`.editor-status`),this.el.addEventListener(`cancel`,e=>{e.preventDefault(),this.close()}),this.el.addEventListener(`keydown`,e=>e.stopPropagation()),this.select.addEventListener(`change`,()=>{this.discard()?this.load(this.levels.find(e=>e.id===this.select.value)):this.select.value=this.draft.id||``});for(let e of[this.name,this.checkpoints,this.closed])e.addEventListener(`input`,()=>{this.dirty=!0,this.draw()});this.el.addEventListener(`click`,e=>{let t=e.target.dataset.action;t&&this.action(t)});let r=e=>{let t=this.canvas.getBoundingClientRect();return[(e.clientX-t.left)/t.width*900,(e.clientY-t.top)/t.height*600]};this.canvas.addEventListener(`pointerdown`,e=>{if(this.busy)return;let[t,n]=r(e),i=-1,a=14;if(this.draft.points.forEach((e,r)=>{let o=Math.hypot(this.screen(e)[0]-t,this.screen(e)[1]-n);o<a&&(i=r,a=o)}),i<0){if(this.draft.points.length>=30)return this.message(`Maximum 30 route points.`);this.draft.points.push(this.world(t,n)),this.selected=this.draft.points.length-1,this.dirty=!0}else this.selected=i;this.dragging=!0,this.canvas.setPointerCapture(e.pointerId),this.draw()}),this.canvas.addEventListener(`pointermove`,e=>{if(!this.dragging||this.busy)return;let t=this.draft.points[this.selected][2];this.draft.points[this.selected]=this.world(...r(e)),t!==void 0&&this.draft.points[this.selected].push(t),this.dirty=!0,this.draw()});for(let e of[`pointerup`,`pointercancel`])this.canvas.addEventListener(e,()=>{this.dragging=!1})}message(e){this.status.textContent=e}discard(){return!this.dirty||confirm(`Discard unsaved level changes?`)}async open(){if(this.account.user?.role===`admin`){this.el.showModal(),this.message(`Loading levels…`),this.busy=!0;try{let e=await fetch(`/api/levels`);if(!e.ok)throw Error(`Could not load levels`);this.levels=await e.json(),this.options(),this.load(this.levels[0])}catch(e){this.message(e.message)}finally{this.busy=!1}}}options(){this.select.replaceChildren(new Option(`Unsaved new level`,``),...this.levels.map(e=>new Option(e.name,e.id)))}load(e){this.draft=structuredClone(e||{name:`New race`,checkpoints:6,points:yh.points}),this.name.value=this.draft.name,this.checkpoints.value=this.draft.checkpoints,this.closed.checked=!!this.draft.closed,this.select.value=this.draft.id||``,this.selected=-1,this.dirty=!1,this.el.querySelector(`[data-action="delete"]`).disabled=!this.draft.id,this.fit(),this.message(``),this.draw()}close(){!this.busy&&this.discard()&&(this.el.close(),this.onClose())}fit(){let e=this.draft.points;if(!e.length){this.view={x:0,z:0,scale:.27};return}let t=e.map(e=>e[0]),n=e.map(e=>e[1]),r=Math.min(...t),i=Math.max(...t),a=Math.min(...n),o=Math.max(...n);this.view={x:(r+i)/2,z:(a+o)/2,scale:Math.min(1.5,800/(i-r+150),500/(o-a+150))}}screen([e,t]){return[450+(e-this.view.x)*this.view.scale,300+(t-this.view.z)*this.view.scale]}world(e,t){return[Math.round(Math.max(-1e3,Math.min(1e3,this.view.x+(e-450)/this.view.scale))),Math.round(Math.max(-1e3,Math.min(1e3,this.view.z+(t-300)/this.view.scale)))]}draw(){if(!this.draft)return;let e=this.canvas.getContext(`2d`),t=this.draft.points;e.fillStyle=`#c9ecdf`,e.fillRect(0,0,900,600),e.strokeStyle=`#abcfc1`,e.lineWidth=1;for(let t=((450-this.view.x*this.view.scale)%(100*this.view.scale)+100*this.view.scale)%(100*this.view.scale);t<=900;t+=100*this.view.scale)e.beginPath(),e.moveTo(t,0),e.lineTo(t,600),e.stroke();for(let t=((300-this.view.z*this.view.scale)%(100*this.view.scale)+100*this.view.scale)%(100*this.view.scale);t<=600;t+=100*this.view.scale)e.beginPath(),e.moveTo(0,t),e.lineTo(900,t),e.stroke();if(e.fillStyle=`#324a42`,e.font=`14px sans-serif`,e.fillText(`100 m grid · map bounds ±1,000 m`,12,22),t.length>1){let n=xh(t,this.closed.checked).getSpacedPoints(360);e.beginPath(),n.forEach((t,n)=>{let[r,i]=this.screen([t.x,t.z]);n?e.lineTo(r,i):e.moveTo(r,i)}),e.strokeStyle=`#2b2d33`,e.lineWidth=22*this.view.scale,e.lineJoin=`round`,e.stroke();let r=Math.max(2,Math.min(12,Number(this.checkpoints.value)||6));for(let t=0;t<r;t++){let i=n[Math.round(this.closed.checked?360*(t+1)/r:16+324*(t+1)/r)],[a,o]=this.screen([i.x,i.z]);e.fillStyle=t===r-1?`#f0322d`:`#ffb000`,e.fillRect(a-4,o-4,8,8)}}t.forEach((n,r)=>{let[i,a]=this.screen(n);e.beginPath(),e.arc(i,a,r===this.selected?9:7,0,Math.PI*2),e.fillStyle=r===0?`#149967`:r===t.length-1&&!this.closed.checked?`#f0322d`:`#fff`,e.fill(),e.strokeStyle=`#20252b`,e.lineWidth=2,e.stroke(),e.fillStyle=`#20252b`,e.fillText(String(r+1),i+10,a-10)})}async action(e){if(this.busy)return;if(e===`close`)return this.close();if(!this.draft)return;if(e===`fit`){this.fit(),this.draw();return}if(e===`full`){this.view={x:0,z:0,scale:.27},this.draw();return}if(e===`new`){this.discard()&&this.load();return}if(e===`clear`){this.draft.points=[],this.selected=-1,this.dirty=!0,this.draw();return}if(e===`remove`){this.selected>=0&&(this.draft.points.splice(this.selected,1),this.selected=-1,this.dirty=!0,this.draw());return}if(![`save`,`delete`].includes(e)||e===`delete`&&(!this.draft.id||!confirm(`Delete “${this.draft.name}”? It will no longer be playable.`)))return;let t={...this.draft,name:this.name.value,checkpoints:Number(this.checkpoints.value),closed:this.closed.checked,action:e};try{e===`save`&&Sh(t),this.busy=!0,this.message(`Saving…`);let n=await fetch(`/api/levels`,{method:`POST`,headers:{"Content-Type":`application/json`},body:JSON.stringify(t)}),r=await n.json();if(!n.ok)throw Error(r.error||`Could not save level`);this.levels=r.levels,this.options(),this.load(r.level||this.levels[0]),this.onSaved(this.levels),this.message(e===`delete`?`Level deleted.`:`Level saved. Available in Racing.`)}catch(e){this.message(e.message)}finally{this.busy=!1}}},u_={acceleration:1.4,topSpeed:2,driftLooseness:1,steering:1},d_={Tires:[`gripFront`,`gripRear`,`driveGrip`,`peakSlipFront`,`peakSlipRear`,`slideFront`,`slideRear`,`slideFalloff`,`tractionFloor`],Handbrake:[`handbrakeGrip`,`handbrakeForce`,`handbrakeYaw`,`handbrakeYawRate`,`handbrakeEngage`,`handbrakeRelease`],Drift:[`driftGrip`,`driftSustain`,`cornerSustain`],Steering:[`maxSteer`,`maxSteerTotal`,`steerSpeed`,`highSpeedSteer`,`caster`,`steerAssist`,`maxYawRate`,`assistLatG`,`arcadeGrip`],Body:[`mass`,`cgToFront`,`cgToRear`,`cgHeight`,`inertiaScale`,`yawDamping`,`spinLimit`,`spinResist`]},f_=Object.fromEntries(Object.values(d_).flat().map(e=>[e,bd[e]]));function p_(){return{quick:{...u_},advanced:{...f_}}}var m_=1/240,h_=new rd({antialias:!0});h_.setPixelRatio(Math.min(window.devicePixelRatio,2)),h_.setSize(window.innerWidth,window.innerHeight),h_.shadowMap.enabled=!0,h_.shadowMap.type=2,h_.toneMapping=4,h_.toneMappingExposure=1.05,document.getElementById(`app`).appendChild(h_.domElement);var g_=new Ln,__=new ms(32,window.innerWidth/window.innerHeight,1,1200),v_=af(g_),y_=Number(new URLSearchParams(location.search).get(`seed`)),b_=new On;g_.add(b_);var x_=new _p(b_,Number.isFinite(y_)&&y_>0?y_:void 0),S_=new Mp(g_,x_),C_=new qp(g_,x_,S_),w_=new Qp(g_),T_=new pm(b_),E_=new Fh,J=new qh;function D_(e=J.car){let t=J.paintFor(e),n=J.rimsFor(e),r=`${e}|${t}|${n}`;r!==M_&&(F_(!1),g_.remove(j_.root),j_.dispose(),j_=Ld({type:e,bodyColor:t??void 0,rimColor:n??void 0}),M_=r,g_.add(j_.root),j_.root.position.set(Y.x,0,Y.y),j_.root.rotation.y=-Y.heading)}var O_=new Nm(g_),k_=new Pm(g_),A_=new Rm(g_);k_.setViewportHeight(window.innerHeight*h_.getPixelRatio(),__.fov),A_.setViewportHeight(window.innerHeight*h_.getPixelRatio(),__.fov,__.aspect);var Y=new Td,j_=Ld({type:kd}),M_=kd;g_.add(j_.root);var N_=new o_,P_=0;function F_(e){e&&!ky.cars.has(j_.root)?N_.set([j_.root]):e||N_.set([])}var I_=null;J.on(()=>{D_(J.car),$.setCar(J.car);let e=J.user?.username??null;e!==I_&&(I_=e,$.reconnect())}),D_(J.car);var L_=new zm(__),R_=new Km,z_=new qm,B_=new Bm,X=new Vm(document.getElementById(`hud`)),V_=new Mm(document.getElementById(`hud`)),H_=[yh],Z=new r_(g_,document.getElementById(`hud`)),U_=new vh;U_.refresh();function W_(e,t){if(ny)return yy(e);let n=Z,r=U_,i=Z.results;i.hidden=!1;let a=Z.rivals.length+1;if(i.innerHTML=`<div class="race-finish-title">${e.place?e.place===1?`YOU WIN!`:`FINISHED P${e.place} / ${a}`:`FINISHED!`}</div><div class="race-finish-time">${e.time.toFixed(2)} s</div><p class="race-finish-hint">R / ENTER race again · ESC menu</p>${e.place?`<h3 class="race-board-title race-field-title"></h3><div class="race-field"></div>`:``}<h3 class="race-board-title race-level-title"></h3><div class="race-board"></div><form class="race-save"><label>Your name <input maxlength="14" required autocomplete="nickname" aria-label="Leaderboard name"></label><button>Save time</button></form><p class="race-save-note" role="status"></p>`,i.querySelector(`.race-level-title`).textContent=`${Z.level.name} · LEADERBOARD`,e.place){let r=Zm[$m().skill]?.label||``;i.querySelector(`.race-field-title`).textContent=`THIS RACE · ${r.toUpperCase()} RIVALS`;let o=i.querySelector(`.race-field`),s={name:J.user?.username||`You`,car:e.car,guest:!J.user},c=()=>{let e=n.standings(Y,s),t=e[0]?.time;o.innerHTML=_h({entries:e,rows:a,highlight:e.findIndex(e=>e.you)+1,formatValue:e=>e==null?`RACING`:`${Number(e).toFixed(2)} s`,columns:[{label:`GAP`,className:`gap`,value:e=>e.time==null||t==null||e.time===t?``:`+${(e.time-t).toFixed(2)}`}],note:`Computer rivals · only your time goes on the leaderboard`})};c(),n.onRivalFinish=()=>{Z===n&&Z.runId===t&&c()}}let o=i.querySelector(`.race-board`),s=i.querySelector(`form`),c=i.querySelector(`.race-save-note`);o.innerHTML=r.tableHtml();let l=async i=>{s.querySelector(`button`).disabled=!0,c.textContent=`Saving…`;try{let a=await r.submit(e,i,J.user?.username);if(J.user&&n.best?.time===e.time&&n.uploadGhost(e.level,n.best),Z!==n||Z.runId!==t)return;s.hidden=!0,c.textContent=a,o.innerHTML=r.tableHtml()}catch(e){if(Z!==n||Z.runId!==t)return;s.hidden=!1,s.querySelector(`button`).disabled=!1,c.textContent=e.message}};s.addEventListener(`submit`,e=>{e.preventDefault(),l(s.querySelector(`input`).value.trim())}),J.user?(s.hidden=!0,l(null)):r.refresh().then(()=>{Z===n&&Z.runId===t&&(o.innerHTML=r.tableHtml())})}Z.onFinish=W_;var G_=null,K_={mode:`free`};function q_(e){Z.dispose(),Z=new r_(g_,document.getElementById(`hud`),e),Z.onFinish=W_,U_=new vh(bh(e)),window.game&&(window.game.race=Z)}function J_(e){if(F_(!1),ny&&e!==`free`){K_.mode=`free`,pv.controllersRecursive().forEach(e=>e.updateDisplay()),X.showBanner(`Leave the multiplayer room to start a solo mode`,3);return}if(K_.mode===`race`&&e!==`race`&&(Z.stop(),b_.visible=!0,w_.mesh.visible=!0,G_&&(Y.reset(G_.x,G_.y,G_.heading),ev.x=Y.x,ev.y=Y.y,ev.heading=Y.heading,L_.snap(Y.x,Y.y,Y.elevation||0)),O_.clear(),document.body.classList.remove(`racing`),sv()),e===`race`){let e=H_.find(e=>e.id===Z.level.id)||H_[0];if(!e){X.showBanner(`No race levels available. An admin can create one.`,3),J_(`free`);return}bh(e)!==bh(Z.level)&&q_(e),K_.mode!==`race`&&(G_={x:Y.x,y:Y.y,heading:Y.heading}),C_.stop(),S_.clear(),ey(!1),b_.visible=!1,w_.mesh.visible=!1,Z.start(Y,J.car,J.user?.username||`guest`,!!J.user,$m()),U_.refresh(),ev.x=Y.x,ev.y=Y.y,ev.heading=Y.heading,L_.snap(Y.x,Y.y,Y.elevation||0),O_.clear(),B_.reset(),document.body.classList.add(`racing`)}K_.mode=e,X.setChaseMode(e===`chase`),X.showBusted(``),e===`chase`?($_(),B_.total=0,C_.start(),E_.refresh(),X.showBanner(`POLICE CHASE · STAY AHEAD OF THEM`,3)):C_.stop(),pv.controllersRecursive().forEach(e=>e.updateDisplay())}C_.on((e,t)=>{if(e===`busted`){let e=t.by===`rammed`?`Rammed`:`Boxed in`;X.showBusted(`${e} after ${Hm(t.time,!0)}`),B_.bank();let n=B_.total;if(J.user){X.showBustedNote(`Saving…`),X.showCoins(Lh({time:t.time,heat:t.heat,points:n}),null),E_.submit(null,t.time,t.heat,J.car,J.user.username,n).then(({rank:e,personalBest:t,coins:n})=>{X.showBoard(E_.tableHtml(5)),X.showBustedNote(t?`NEW PERSONAL BEST${e?` · #${e} ON THE BOARD`:``}`:`Saved to ${J.user.username}'s record`),n?(J.setCoins(n.balance),X.showCoins(n,n.balance)):X.showCoins(null),J.refresh()}).catch(e=>{X.showBustedNote(e.message),X.showCoins(null)});return}let r=E_.rankFor(t.time),i=Lh({time:t.time,heat:t.heat,points:n,personalBest:t.record,rank:r});if(J.setCoins(J.coins+i.total),X.showCoins(i,J.coins),X.showBoard(r?``:E_.tableHtml(5,0)),X.showBustedNote(J.online?`Playing as guest · log in from the menu to keep your times`:``),r){let e=(n=``)=>X.askName(r,E_.lastName,async n=>{try{await E_.submit(n,t.time,t.heat,J.car),X.showBoard(E_.tableHtml(5))}catch(t){e(t.message)}},n);e()}}e===`dispatch`&&t.where===`ahead`&&X.showBanner(`POLICE AHEAD · WATCH THE JUNCTIONS`,1.8)});try{B_.best=Number(localStorage.getItem(`drift.bestChain`))||0}catch{}B_.on(e=>{if(e===`bank`)try{localStorage.setItem(`drift.bestChain`,String(B_.best))}catch{}}),B_.on((e,t)=>{e===`bank`&&t.points>0&&X.showPop(`+${t.points.toLocaleString()}`),e===`crash`&&t.points>0&&X.showPop(`−${t.points.toLocaleString()}`,`lost`)});var Y_=()=>x_.theme===`tropical`&&K_.mode!==`race`;function X_(e=Y){if(!Y_())return K_.mode!==`race`&&(e.elevation=e.roadPitch=e.roadRoll=0),0;let t=Math.cos(e.heading),n=Math.sin(e.heading),r=x_.heightAt(e.x,e.y),i=x_.heightAt(e.x+t*1.6,e.y+n*1.6),a=x_.heightAt(e.x-t*1.6,e.y-n*1.6),o=x_.heightAt(e.x-n*.9,e.y+t*.9),s=x_.heightAt(e.x+n*.9,e.y-t*.9);return e.elevation=Math.max(r,-9.55),e.roadPitch=Math.atan2(i-a,3.2),e.roadRoll=r<-9?0:Math.atan2(o-s,1.8),r}var Z_=0;function Q_(e){let t=X_();if(!Y_()||e<=0)return;let n=1.5,r=(x_.heightAt(Y.x+n,Y.y)-x_.heightAt(Y.x-n,Y.y))/(2*n),i=(x_.heightAt(Y.x,Y.y+n)-x_.heightAt(Y.x,Y.y-n))/(2*n);if(Y.vx-=9.81*.55*r*e,Y.vy-=9.81*.55*i*e,Z_-=e,t<-9.25){let n=Math.exp(-e*(t<-10?3.2:1.6));Y.vx*=n,Y.vy*=n,Y.speed>2&&Math.random()<e*30&&k_.emit(Y.x,-8.7,Y.y,Y.vx,Y.vy,.8),t<-11.4&&Z_<=0&&(Z_=1,X.showBanner(`SPLASH! BACK TO THE ROAD`,2),$_())}}function $_(){let e=x_.nearestIntersection(Y.x,Y.y),t=Math.cos(Y.heading),n=Math.sin(Y.heading),[r,i]=x_.exits(Math.round(e.x/84),Math.round(e.z/84)).reduce((e,r)=>r[0]*t+r[1]*n>e[0]*t+e[1]*n?r:e),a=x_.roundabout(Math.round(e.x/84),Math.round(e.z/84)),o=a?a.outer+4:0;Y.reset(e.x+r*o,e.z+i*o,Math.atan2(i,r)),x_.update(Y.x,Y.y,null,1/0),X_(),B_.reset(),ev.x=Y.x,ev.y=Y.y,ev.heading=Y.heading,L_.snap(Y.x,Y.y,Y.elevation||0),O_.trails.clear(),F_(!1)}var ev={x:0,y:0,heading:0};$_();var tv=`drift-settings-v3`,Q={acceleration:1.4,topSpeed:2,driftLooseness:1,steering:1,cameraDistance:62,speedZoom:1,volume:.5,muted:!1,traffic:24,trafficOn:!0,minimap:!0,timeOfDay:`day`},nv=d_,rv=p_(),iv={...rv.advanced},av=[`cameraDistance`,`speedZoom`,`volume`,`muted`,`traffic`,`trafficOn`,`minimap`,`timeOfDay`];try{let e=JSON.parse(localStorage.getItem(tv)||localStorage.getItem(`drift-settings-v2`)||localStorage.getItem(`drift-settings-v1`)||`{}`);for(let t of av)e.quick&&t in e.quick&&(Q[t]=e.quick[t]);e.quick?.sunset&&(Q.timeOfDay=`sunset`),[`day`,`sunset`,`night`].includes(Q.timeOfDay)||(Q.timeOfDay=`day`)}catch{}Object.assign(Q,rv.quick);var ov=null;function sv(){J.user?.role!==`admin`&&(Object.assign(Q,rv.quick),Object.assign(iv,rv.advanced));let e=bd,t=Y.t;Object.assign(t,iv),t.engineForce=e.engineForce*Q.acceleration,t.enginePower=e.enginePower*Q.acceleration*Q.topSpeed,t.drag=e.drag*Q.acceleration/(Q.topSpeed*Q.topSpeed),ov={force:t.engineForce,power:t.enginePower};let n=Q.driftLooseness;t.gripRear=iv.gripRear/(1+(n-1)*.25),t.slideRear=Math.min(.98,iv.slideRear/(1+(n-1)*.5)),t.spinResist=iv.spinResist/n,t.maxSteer=iv.maxSteer*Q.steering,t.steerSpeed=iv.steerSpeed*Q.steering,L_.dist=Q.cameraDistance,L_.speedZoom=Q.speedZoom,S_.count=Q.trafficOn&&!S_.off?Q.traffic:0,V_.visible=Q.minimap&&K_.mode!==`race`,lv(),z_.setVolume(Q.volume),z_.setMuted(Q.muted),dv();try{localStorage.setItem(tv,JSON.stringify({quick:Object.fromEntries(av.map(e=>[e,Q[e]]))}))}catch{}}var cv=new gs(16773330,0,45,.5,.65,0);g_.add(cv,cv.target);function lv(){let e=Q.timeOfDay,t=e===`night`;v_.setLook(e);for(let t of[`sunset`,`night`])document.body.classList.toggle(t,e===t);$d(t),T_.setNight(t),cv.intensity=t?1.2:0}var uv=document.getElementById(`mute-btn`);function dv(){uv.classList.toggle(`muted`,Q.muted),uv.title=Q.muted?`Unmute (K)`:`Mute (K)`,document.getElementById(`mute-waves`).style.display=Q.muted?`none`:``,document.getElementById(`mute-slash`).style.display=Q.muted?``:`none`}function fv(){Q.muted=!Q.muted,sv()}uv.addEventListener(`click`,fv),uv.addEventListener(`keydown`,e=>e.preventDefault());var pv=new yd({title:`Settings`,container:document.getElementById(`settings`)});pv.add(K_,`mode`,{"Free drive":`free`,"Police chase":`chase`,"Racing · selected level":`race`}).name(`Game mode`).onChange(e=>{K_.mode=Z.root.visible?`race`:C_.active?`chase`:`free`,J_(e)});var mv=[],hv=pv.addFolder(`Driving · admin · shared for everyone`);mv.push(hv),hv.add(Q,`acceleration`,.5,2.5,.05).name(`Acceleration`).onChange(sv).onFinishChange(bv),hv.add(Q,`topSpeed`,.6,2,.05).name(`Top speed`).onChange(sv).onFinishChange(bv),hv.add(Q,`driftLooseness`,.5,2,.05).name(`Drift looseness`).onChange(sv).onFinishChange(bv),hv.add(Q,`steering`,.6,1.6,.05).name(`Steering`).onChange(sv).onFinishChange(bv),pv.add(Q,`cameraDistance`,25,130,1).name(`Camera distance`).onChange(sv),pv.add(Q,`speedZoom`,0,2,.05).name(`Speed pull-back`).onChange(sv),pv.add(Q,`trafficOn`).name(`Traffic`).onChange(sv),pv.add(Q,`minimap`).name(`Minimap`).onChange(sv),pv.add(Q,`timeOfDay`,{Day:`day`,Sunset:`sunset`,Night:`night`}).name(`Time of day`).onChange(sv),pv.add(Q,`volume`,0,1,.05).name(`Volume`).onChange(sv),pv.add(Q,`muted`).name(`Mute (K)`).onChange(sv).listen();for(let[e,t]of Object.entries(nv)){let n=pv.addFolder(`Advanced: `+e);mv.push(n);for(let e of t){let t=bd[e];n.add(iv,e,0,t>0?t*3:1,t>=100?10:.01).onChange(sv).onFinishChange(bv)}n.close()}pv.add({reset(){Object.assign(Q,{cameraDistance:62,speedZoom:1,volume:.5,muted:!1,traffic:24,trafficOn:!0,minimap:!0}),Object.assign(Q,rv.quick),Object.assign(iv,rv.advanced),pv.controllersRecursive().forEach(e=>e.updateDisplay()),sv()}},`reset`).name(`Reset personal settings`),sv();var gv=Promise.resolve(),_v=0;function vv(e){rv=e,Object.assign(Q,e.quick),Object.assign(iv,e.advanced),sv(),pv.controllersRecursive().forEach(e=>e.updateDisplay())}async function yv(){if(!_v)try{let e=await fetch(`/api/driving-settings`);if(!e.ok)return;let t=await e.json();_v||vv(t)}catch{}}function bv(){if(J.user?.role!==`admin`)return;let e={quick:Object.fromEntries(Object.keys(rv.quick).map(e=>[e,Q[e]])),advanced:{...iv}};_v++,gv=gv.then(async()=>{try{let t=await J.post(`/api/driving-settings`,e);rv=t,_v===1&&vv(t),X.showBanner(`Driving settings saved for everyone`,2)}catch(e){vv(rv),X.showBanner(e.message,4)}finally{_v--}})}function xv(){let e=J.user?.role===`admin`;mv.forEach(t=>e?t.show():t.hide()),vv(rv),yv()}J.on(xv),xv(),setInterval(()=>{J.user?.role===`admin`&&document.activeElement?.closest(`#settings`)||yv()},1e4),window.addEventListener(`focus`,yv);var Sv={seed:String(x_.seed),newCity(){Sv.seed=String(Math.random()*1e9>>>0),Cv()}};function Cv(){let e=Number(Sv.seed);wv(Number.isFinite(e)?e:1,`city`),qv=x_.seed,Kv=yg}function wv(e,t){K_.mode===`race`&&J_(`free`),x_.setSeed(e,t),T_.clear(),Oy.clear(),Qv.set([]),Sv.seed=String(x_.seed),Y.x=Y.y=0,S_.clear(),$_(),C_.active&&J_(`chase`),O_.clear(),pv.controllersRecursive().forEach(e=>e.updateDisplay())}var Tv=pv.addFolder(`City`);Tv.add(Sv,`seed`).name(`Seed`).onFinishChange(Cv),Tv.add(Sv,`newCity`).name(`New random city`),Tv.add(Q,`traffic`,0,60,1).name(`Traffic cars`).onChange(sv);var Ev=document.getElementById(`settings`),Dv=!1,$=new Xm,Ov=new $h(g_,document.getElementById(`hud`));$.onState=(e,t)=>Ov.push(e,t);var kv=200,Av=new Map,jv=new Map,Mv=new Map,Nv=new Map,Pv=0;$.onHit=(e,t)=>{let n=performance.now();!ny||n-(Av.get(e)||0)<kv||(Mv.set(e,n),Y.vx+=t[0],Y.vy+=t[1],Y.omega+=t[2],Pv=Math.max(Pv,Math.hypot(t[0],t[1])))};function Fv(e){let t=performance.now();for(let n of e){if(Math.abs((n.elevation||0)-(Y.elevation||0))>3||Math.abs(n.x-Y.x)>5||Math.abs(n.y-Y.y)>5)continue;let e=[Y.vx,Y.vy,Y.omega],r=Pp(Y,n);if(!(r<=0)){if(n.touched=!0,t-(Mv.get(n.id)||0)<kv){[Y.vx,Y.vy,Y.omega]=e;continue}Av.set(n.id,t),Pv=Math.max(Pv,r)}}}function Iv(e){for(let t of e){if(!t.touched||performance.now()-(Mv.get(t.id)||0)<kv)continue;let e=Nv.get(t.id)||[0,0,0];Nv.set(t.id,[e[0]+t.vx-t.v0[0],e[1]+t.vy-t.v0[1],e[2]+t.omega-t.v0[2]])}}function Lv(){let e=performance.now();for(let[t,n]of Nv)e-(jv.get(t)||0)<50||((Math.hypot(n[0],n[1])>.05||Math.abs(n[2])>.05)&&$.sendHit(t,n),jv.set(t,e),Nv.delete(t))}var Rv=new sg(g_),zv=new sg(g_,{glow:!0}),Bv=()=>K_.mode===`free`&&!ny&&!C_.active,Vv=null,Hv=new _g({account:J,onExit(){Wv(Vv),X.showBanner(`LOOKING GOOD`,1.6)}});function Uv(e){let t=Math.floor(Y.x/84),n=Math.floor(Y.y/84);for(let r=-1;r<=1;r++)for(let i=-1;i<=1;i++){let a=x_.chunks.get(`${t+r},${n+i}`)?.[e].find(e=>Y.x>e.x0&&Y.x<e.x1&&Y.y>e.z0&&Y.y<e.z1);if(a)return a}return null}function Wv(e){Y.reset(e.x,e.z,e.heading),x_.update(Y.x,Y.y,null,1/0),X_(),ev.x=Y.x,ev.y=Y.y,ev.heading=Y.heading,ev.elevation=Y.elevation||0,L_.snap(Y.x,Y.y,Y.elevation||0),O_.clear(),Dv=!1,R_.pressed.clear()}function Gv(){if(!Bv()||lb.isOpen||$v.open||eb>0)return;let e=Uv(`shops`);if(e){Vv=e.exit,B_.bank(),Dv=!0,Hv.open();return}let t=Uv(`airports`);t&&(Jv=t.exit,B_.bank(),Dv=!0,Yv.open(Kv))}var Kv=yg,qv=x_.seed,Jv=null,Yv=new wg({onLeave(){Wv(Jv)},onFly(e){Xv.start(bg(Kv),e,()=>Zv(e))}}),Xv=new Og;function Zv(e){Kv=e.id;let t=e.seed??qv;Sv.seed=String(t),x_.setSeed(t,e.theme||`city`),T_.clear(),Oy.clear(),Qv.set([]),S_.clear(),O_.clear(),B_.reset(),Wv(x_.nearestAirport(0,0).exit),pv.controllersRecursive().forEach(e=>e.updateDisplay()),X.showBanner(`WELCOME TO ${e.name.toUpperCase()}`,3)}var Qv=new Bg(b_,x_),$v=new Yg(document.body,{makeRandom:()=>Vg(x_,Y),onChange(e,t){Qv.set(e),ny&&!t&&$.setCourse(Qv.plain())}});function ey(e){e!==$v.open&&($v.setOpen(e),Dv=e&&!ny,R_.pressed.clear())}function ty(e){let t=Qv.points.length;if(!t)return e?``:ny?`Click to set the start line · everyone in the room sees the route`:`Click to set the start line`;if(t===1)return e?`START SET · ADD A FINISH`:`Start set · click to set the finish line`;let n=(Qv.length/1e3).toFixed(Qv.length<1e4?2:1),r=Qv.toStart(Y);if(e)return r>25?`ROUTE ${n} KM · START ${Math.round(r)} M`:`ROUTE ${n} KM · AT THE START`;let i=t-2;return`Route · ${n} km${i?` · ${i} shaping point${i===1?``:`s`}`:``} · ${r>25?`start is ${Math.round(r)} m away`:`you're at the start`}`}var ny=!1,ry=null,iy=`city`,ay=0;function oy(e){if(e.mode===`race`)return my(e);K_.mode===`race`&&J_(`free`),ny||(ry=x_.seed,iy=x_.theme),ny=!0,C_.stop(),S_.off=!0,S_.count=0,S_.clear(),X.setChaseMode(!1),X.showBusted(``),K_.mode=`free`,(x_.seed!==e.seed||x_.theme!==`city`)&&(Sv.seed=String(e.seed),x_.setSeed(e.seed),S_.clear(),O_.clear());let t=$.me?.id,n=e.players.find(e=>e.id!==t&&e.pos);Y.reset(n?n.pos[0]:0,n?n.pos[1]:0,n?n.pos[2]:0),$_();let r=Math.max(0,e.players.findIndex(e=>e.id===t));Y.x+=Math.cos(Y.heading)*r*9,Y.y+=Math.sin(Y.heading)*r*9,ev.x=Y.x,ev.y=Y.y,L_.snap(Y.x,Y.y,Y.elevation||0),B_.reset(),Tb=0,Ov.sync(e.players,t),X.setRoom(e,t),Dv=!1,lb.close(),R_.pressed.clear(),X.showBanner(`${e.name.toUpperCase()} · ${e.players.length} PLAYER${e.players.length===1?``:`S`}`,2.2),e.mode===`bomb`&&(Ny=null,Py=-1,Xy(e.bomb,!0))}function sy(){ny&&(ny=!1,Z.multiplayer&&(Z.multiplayer=!1,wy(),dy.hidden=!0,J_(`free`)),ob(),S_.off=!1,S_.count=Q.trafficOn?Q.traffic:0,Nv.clear(),Ov.clear(),Rv.clear(),Qv.set([]),ey(!1),X.setRoom(null),ry!==null&&(Sv.seed=String(ry),wv(ry,iy)))}var cy=new Map,ly=null,uy=-1,dy=document.createElement(`div`);dy.className=`mp-race-bar`,dy.hidden=!0,document.getElementById(`hud`).appendChild(dy);var fy=document.createElement(`div`);fy.className=`mp-level-picker`,fy.hidden=!0,document.getElementById(`hud`).appendChild(fy);var py=e=>String(e).replace(/[&<>"']/g,e=>`&#${e.charCodeAt(0)};`);function my(e){ny||(ry=x_.seed,iy=x_.theme),K_.mode!==`race`&&(G_={x:Y.x,y:Y.y,heading:Y.heading}),ny=!0,C_.stop(),S_.off=!0,S_.count=0,S_.clear(),X.setChaseMode(!1),X.showBusted(``),ey(!1),hy(e),B_.reset(),Tb=0,Ov.sync(e.players,$.me?.id),X.setRoom(e,$.me?.id),Dv=!1,lb.close(),R_.pressed.clear(),X.showBanner(`${e.name.toUpperCase()} · ${e.level.name.toUpperCase()}`,2.4)}function hy(e){(!Z.multiplayer||bh(e.level)!==bh(Z.level))&&q_(e.level),b_.visible=!1,w_.mesh.visible=!1,document.body.classList.add(`racing`),K_.mode=`race`,Z.enterRoom(J.car,J.user?.username||`guest`),Z.progress.onGate=e=>$.raceGate(e),cy=new Map,ly=null,uy=-1,wy(),gy(Math.max(0,e.players.findIndex(e=>e.id===$.me?.id))),vy(e.race,!0)}function gy(e){let t=Z.gridPose(e);Y.reset(t.x,t.z,t.heading),Y.elevation=Z.spawn.height,Z.collide(Y),ev.x=Y.x,ev.y=Y.y,ev.heading=Y.heading,L_.snap(Y.x,Y.y,Y.elevation||0),O_.clear()}function _y(){let e=Z.progress.state===`running`?Z.progress.next:0;if(!e)return gy(Math.max(0,($.room?.race?.grid||[]).indexOf($.me?.id)));let t=Z.gates[e-1];Y.reset(t.x+t.dx*4,t.z+t.dz*4,Math.atan2(t.dz,t.dx)),Y.elevation=t.height,Z.collide(Y),ev.x=Y.x,ev.y=Y.y,ev.heading=Y.heading}function vy(e,t=!1){if(!e||!Z.multiplayer)return;let n=$.me?.id;e.phase===`countdown`&&e.round!==uy&&(uy=e.round,cy=new Map,wy(),e.grid.includes(n)&&(gy(e.grid.indexOf(n)),Z.countdownFrom(e.startIn/1e3,Y))),e.phase===`warmup`&&ly!==`warmup`&&(Z.warmup(),wy()),e.phase===`results`&&(Z.progress.state!==`finished`&&Z.progress.state!==`warmup`&&Z.warmup(),(ly!==`results`||t)&&Cy(e)),ly=e.phase,xy()}function yy(e){$.raceFinish(e.time),J.user&&U_.submit(e,null,J.user.username).catch(()=>{}),X.showBanner(`FINISHED · ${e.time.toFixed(2)} S`,2.5)}function by(){let e=$.room?.race,t=$.me?.id;if(!e||e.phase===`warmup`)return``;if(e.phase===`results`)return`RACE OVER`;if(!e.grid.includes(t))return`WATCHING · NEXT RACE YOU JOIN IN`;let n=(e.results||[]).map(e=>e.id);if(n.includes(t))return`FINISHED P${n.indexOf(t)+1} / ${e.grid.length}`;let r=Z.standing(Z.progress.next,Y.x,Y.y),i=new Map(Ov.dots().map(e=>[e.id,e])),a=n.length;for(let o of e.grid){if(o===t||n.includes(o))continue;let e=i.get(o);e&&Z.standing(cy.get(o)||0,e.x,e.y)>r&&a++}return`P${a+1} / ${e.grid.length}`}function xy(){let e=$.room?.race,t=Z.multiplayer&&e&&[`warmup`,`results`].includes(e.phase);if(dy.hidden=!t,!t)return;let n=$.room.players.find(e=>e.id===$.room.hostId),r=$.isHost?`<span>${py($.room.level.name)}</span><button data-act="start">${e.phase===`results`?`RACE AGAIN`:`START RACE`} <b>ENTER</b></button><button data-act="map">CHANGE MAP</button>`:`<span>${py($.room.level.name)}</span><em>Waiting for ${py(n?.name||`the host`)} to ${e.phase===`results`?`race again or pick a map`:`start the race`}</em>`;dy.dataset.html!==r&&(dy.dataset.html=r,dy.innerHTML=r)}dy.addEventListener(`click`,e=>{let t=e.target.closest(`button`)?.dataset.act;t===`start`?$.raceStart():t===`map`&&Sy()});function Sy(){db();let e=$.room?.level?.id;fy.innerHTML=`<div class="mp-level-card"><div class="card-label">CHANGE MAP</div>
    ${H_.map(t=>`<button data-level="${py(t.id)}" class="${t.id===e?`on`:``}"><b>${py(t.name)}</b><span>${t.checkpoints} checkpoints${t.closed?` · circuit`:``}</span></button>`).join(``)}
    <button data-level="" class="cancel">Cancel</button></div>`,fy.hidden=!1}fy.addEventListener(`click`,e=>{let t=e.target.closest(`button`);t&&(t.dataset.level&&$.raceLevel(t.dataset.level),fy.hidden=!0)});function Cy(e){let t=$.me?.id,n=e.results.find(e=>e.time!=null)?.time,r=new Date().toISOString(),i=e.results.map(e=>({...e,date:r})),a=Z.results;a.hidden=!1,a.innerHTML=`<div class="race-finish-title">RACE RESULTS</div>
    <h3 class="race-board-title">${py($.room.level.name)} · RACE ${e.round}</h3>
    <div class="race-board">${_h({entries:i,rows:8,highlight:i.findIndex(e=>e.id===t)+1,shared:!0,formatValue:e=>e==null?`DNF`:`${Number(e).toFixed(2)} s`,columns:[{label:`GAP`,className:`gap`,value:e=>e.time==null||n==null||e.time===n?``:`+${(e.time-n).toFixed(2)}`}],empty:[`Nobody finished this race.`],note:`This race only · logged-in times also go on the level leaderboard`})}</div>
    <div class="mp-results-actions">${$.isHost?`<button data-act="start">RACE AGAIN</button><button data-act="map">CHANGE MAP</button>`:`<em>Waiting for ${py($.room.players.find(e=>e.id===$.room.hostId)?.name||`the host`)}…</em>`}<button data-act="hide" class="ghost">CLOSE</button></div>`,a.querySelector(`.mp-results-actions`).addEventListener(`click`,e=>{let t=e.target.closest(`button`)?.dataset.act;t===`start`?$.raceStart():t===`map`?Sy():t===`hide`&&wy()})}function wy(){Z.results.hidden=!0,fy.hidden=!0}var Ty=new i_,Ey=new s_(g_),Dy=new c_(g_,(e,t,n,r)=>k_.emit(e,.6,t,n,r,1)),Oy=new bm(b_,(e,t,n,r,i)=>k_.emit(e,t,n,r,i,1)),ky=new o_,Ay=0,jy=document.createElement(`div`);jy.className=`bomb-timer`,jy.hidden=!0;var My=0,Ny=null,Py=-1,Fy=document.createElement(`div`);Fy.className=`bomb-card`,Fy.hidden=!0;var Iy=document.createElement(`div`);Iy.className=`mp-race-bar`,Iy.hidden=!0;var Ly=document.createElement(`div`);Ly.className=`mp-results`,Ly.hidden=!0,document.getElementById(`hud`).append(Fy,Iy,Ly,jy);var Ry=()=>ny&&$.room?.mode===`bomb`?$.room.bomb:null,zy=()=>Ry()?.bomber===$.me?.id,By=()=>(performance.now()-My)/1e3,Vy=()=>{let e=Ry();return e?.phase===`over`&&e.result?e.result.hits:[]};function Hy(){let e=Ry();return e?e.phase===`countdown`||Vy().includes($.me?.id)?!0:e.phase===`hunt`&&zy()&&By()<e.headMs/1e3:!1}var Uy=()=>Ry()?.phase===`hunt`&&zy()&&!Hy();function Wy(){let e=Ry();return e&&[`countdown`,`hunt`].includes(e.phase)&&e.runners.includes($.me?.id)?new Set([e.bomber]):new Set}var Gy=()=>{let e=Wy();return Ov.dots().filter(t=>!e.has(t.id))},Ky=.75,qy=.88;function Jy(){if(!ov)return;let e=Ry(),t=!!e&&[`countdown`,`hunt`].includes(e.phase)&&e.runners.includes($.me?.id);Y.t.enginePower=ov.power*(t?Ky:1),Y.t.engineForce=ov.force*(t?qy:1)}function Yy(e){let t=$.me?.id,n=[[2,0],[0,2],[-2,0],[0,-2],[2,2],[-2,-2]];if(e.bomber===t)Y.reset(0,0,Y.heading);else{let[r,i]=n[Math.max(0,e.runners.indexOf(t))%n.length];Y.reset(r*84,i*84,Math.atan2(i,r))}Y.vx=Y.vy=Y.omega=0,$_()}function Xy(e,t=!1){if(!e||!ny||$.room?.mode!==`bomb`)return;let n=$.me?.id;if(e.phase===`countdown`&&e.round!==Py){Py=e.round,My=performance.now()+e.startIn,Ly.hidden=!0,(e.bomber===n||e.runners.includes(n))&&Yy(e);let t=$.room.players.find(t=>t.id===e.bomber)?.name||`Someone`;X.showBanner(e.bomber===n?`YOU HAVE THE BOMB · CATCH THEM`:`${t.toUpperCase()} HAS THE BOMB · GET AWAY`,3)}if(e.phase===`hunt`&&(t||Ny!==`hunt`)&&(My=performance.now()-e.elapsed),e.phase===`over`&&Ny!==`over`){Py=e.round;let n=e.result;n?.blast&&!t&&Zy(n),nb(e)}e.phase===`waiting`&&(Ly.hidden=!0),Ny=e.phase,rb()}function Zy(e){Dy.fire(e.blast.x,e.blast.y);let t=Y.x-e.blast.x,n=Y.y-e.blast.y,r=Math.hypot(t,n)||1,i=e.hits.includes($.me?.id);if(i||r<35){let e=i?26:16*(1-r/35);Y.vx+=t/r*e,Y.vy+=n/r*e,Y.omega+=(Math.random()<.5?-1:1)*(i?7:3*(1-r/35))}L_.addShake(i?1:Math.max(.25,1-r/60))}var Qy=5,$y=2.5,eb=0;function tb(e){if(eb>0||e<Qy)return;let t=x_.chunks.get(`${Math.floor(Y.x/84)},${Math.floor(Y.y/84)}`);if(!t?.pumps.length)return;let n=`${t.i},${t.j}`,r=Math.cos(Y.heading),i=Math.sin(Y.heading),a=Y.t;for(let e of t.pumps){if(e.blown)continue;let t=Math.max(e.x0,Math.min(e.x1,Y.x)),o=Math.max(e.z0,Math.min(e.z1,Y.y)),s=t-Y.x,c=o-Y.y;if(Math.abs(s*r+c*i)>a.halfLength+.35||Math.abs(-s*i+c*r)>a.halfWidth+.35)continue;e.blown=!0;let l=(e.x0+e.x1)/2,u=(e.z0+e.z1)/2;Dy.fire(l,u),Oy.ignite(e.x0,e.x1,e.z0,e.z1,n),eb=$y;let d=Y.x-l,f=Y.y-u,p=Math.hypot(d,f)||1;Y.vx+=d/p*24,Y.vy+=f/p*24,Y.omega+=(Math.random()<.5?-1:1)*6,L_.addShake(1),B_.crash(),F_(!0),X.showBanner(`KABOOM`,1.5);return}}function nb(e){let t=e.result;if(!t)return;let n=$.me?.id,r=e=>t.players.find(t=>t.id===e)?.name||`someone`,i=t.hits.map(r),a=t.winner===`bomber`?`BOMBER WINS`:`RUNNERS ESCAPE`,o=t.why===`blast`?t.hits.length?`${r(e.bomber)} blew up ${i.join(` and `)} after ${t.time.toFixed(1)} s`:`${r(e.bomber)} set it off after ${t.time.toFixed(1)} s and caught nobody`:t.why===`time`?`Nobody caught in ${Hm(t.time)}: the runners got away`:`The round ended early: a player left`,s=n=>n.id===e.bomber==(t.winner===`bomber`),c=[...t.players].sort((e,t)=>s(t)-s(e)).map(e=>({...e,time:t.time,date:new Date().toISOString()})),l=$.room.players.find(e=>e.id===$.room.hostId)?.name||`the host`;Ly.innerHTML=`<div class="race-finish-title">${a}</div>
    <h3 class="race-board-title">${py(o)}</h3>
    ${_h({entries:c,rows:8,highlight:c.findIndex(e=>e.id===n)+1,shared:!0,valueLabel:`ESCAPE TIME`,formatValue:e=>`${Number(e).toFixed(1)} s`,columns:[{label:`ROLE`,className:`role`,value:t=>t.id===e.bomber?`Bomber`:`Runner`},{label:`RESULT`,className:`result`,value:n=>n.id===e.bomber?t.winner===`bomber`?`Won`:`Missed`:t.hits.includes(n.id)?`Blown up`:`Escaped`}],note:`Round ${e.round} · the bomb passes to the next player each round`})}
    <div class="mp-results-actions">${$.isHost?`<button data-act="start">NEXT ROUND</button>`:`<em>Waiting for ${py(l)}…</em>`}<button data-act="hide" class="ghost">CLOSE</button></div>`,Ly.hidden=!1,Ly.querySelector(`.mp-results-actions`).addEventListener(`click`,e=>{let t=e.target.closest(`button`)?.dataset.act;t===`start`?$.bombStart():t===`hide`&&(Ly.hidden=!0)})}function rb(){let e=Ry(),t=!!e&&[`waiting`,`over`].includes(e.phase);if(Iy.hidden=!t,!t)return;let n=$.room.players,r=n[e.round%n.length],i=n.find(e=>e.id===$.room.hostId),a=n.length<2?`<span>BOMBER</span><em>Waiting for at least one more player…</em>`:$.isHost?`<span>BOMBER</span><em>Next bomb: ${py(r?.name||``)}</em><button data-act="start">${e.round?`NEXT ROUND`:`START ROUND`} <b>ENTER</b></button>`:`<span>BOMBER</span><em>Next bomb: ${py(r?.name||``)} · waiting for ${py(i?.name||`the host`)} to start</em>`;Iy.dataset.html!==a&&(Iy.dataset.html=a,Iy.innerHTML=a)}Iy.addEventListener(`click`,e=>{e.target.closest(`button`)?.dataset.act===`start`&&$.bombStart()});function ib(){let e=Ry(),t=!!e&&[`countdown`,`hunt`].includes(e.phase)&&(zy()||e.runners.includes($.me?.id));if(Fy.hidden=!t,!t)return;let n=zy(),r=Math.max(0,By()),i=e.headMs/1e3,a;a=e.phase===`countdown`?`Get ready · ${Math.ceil(Math.max(0,-By()))}`:n?r<i?`Runners have a head start · ${Math.ceil(i-r)}`:`Press E to detonate · one shot`:r<i?`Head start · ${Math.ceil(i-r)}`:``;let o=n?Ov.dots().filter(t=>e.runners.includes(t.id)):[],s=Math.min(...o.map(e=>Math.hypot(e.x-Y.x,e.y-Y.y))),c=`<span class="bomb-role ${n?`bomber`:`runner`}">${n?`BOMBER`:`RUNNER`}</span>
    ${a?`<div class="bomb-line">${a}</div>`:``}
    ${Number.isFinite(s)?`<small>Nearest runner · ${Math.round(s)} m${s<=14?` · IN RANGE`:``}</small>`:n?``:`<small>Your car is a little slower this round</small>`}`;Fy.dataset.html!==c&&(Fy.dataset.html=c,Fy.innerHTML=c),Fy.classList.toggle(`in-range`,n&&s<=14&&Uy())}function ab(){lb.isOpen||$v.open||!Uy()||$.bombBlast(Y.x,Y.y)}function ob(){Ty.attach(null),Ey.update(!1),ky.set([]),Fy.hidden=Iy.hidden=Ly.hidden=jy.hidden=!0,document.getElementById(`hud`).classList.remove(`bombing`),Ny=null,Py=-1}function sb(e){Dy.update(e),Jy();let t=Ry(),n=t&&(t.phase===`countdown`||t.phase===`hunt`),r=n?zy()?j_.root:Ov.players.get(t.bomber)?.model?.root||null:null;Ty.attach(r),r&&Ty.blink(performance.now()/1e3,t.phase===`hunt`?Math.min(1,By()/(t.limitMs/1e3)):0),Ey.update(!!n&&zy(),Y.x,Y.y,Uy()),ib(),cb(t);let i=Vy(),a=$.me?.id,o=i.map(e=>e===a?j_.root:Ov.players.get(e)?.model?.root).filter(Boolean);if(ky.set(o),ky.flicker(performance.now()/1e3),Ay+=e,i.length&&Ay>.08){Ay=0;let e=new Map(Ov.dots().map(e=>[e.id,e]));for(let t of i){let n=t===a?{x:Y.x,y:Y.y}:e.get(t);n&&k_.emit(n.x+(Math.random()-.5),1.2,n.y+(Math.random()-.5),(Math.random()-.5)*2,(Math.random()-.5)*2,.9)}}}function cb(e){let t=!!e&&[`countdown`,`hunt`,`over`].includes(e.phase)&&!(e.phase===`over`&&!e.result);if(jy.hidden=!t,document.getElementById(`hud`).classList.toggle(`bombing`,t),!t)return;let n=By(),r=e.headMs/1e3,i,a,o=``;e.phase===`countdown`?(i=`GET READY`,a=String(Math.max(1,Math.ceil(-n))),o=`count`):e.phase===`hunt`&&n<r?(i=`BOMBER RELEASED IN`,a=String(Math.ceil(r-n)),o=`count`):e.phase===`hunt`?(i=`ESCAPE TIME`,a=Hm(Math.max(0,n),!0)):(i=e.result.winner===`bomber`?`BOMBER WINS`:`RUNNERS ESCAPED`,a=Hm(e.result.time,!0),o=`final`);let s=`<span>${i}</span><strong>${a}</strong>`;jy.dataset.html!==s&&(jy.dataset.html=s,jy.innerHTML=s),jy.className=`bomb-timer ${o}`}$.on((e,t)=>{if(e===`joined`)Ov.sync(t.players,$.me?.id),t.state===`playing`?oy(t):lb.show(`lobby`,`mp`),Qv.set(t.course?.points||[]);else if(e===`started`)oy(t),Qv.set(t.course?.points||[]);else if(e===`course`)Qv.set(t.course?.points||[]),ny&&t.by&&t.by!==$.room?.players.find(e=>e.id===$.me?.id)?.name&&X.showBanner(t.course?`${t.by.toUpperCase()} EDITED THE ROUTE`:`${t.by.toUpperCase()} CLEARED THE ROUTE`,1.6);else if(e===`room`&&t)Ov.sync(t.players,$.me?.id),ny&&X.setRoom(t,$.me?.id),ny&&t.mode===`race`&&Z.multiplayer&&bh(t.level)!==bh(Z.level)?(hy(t),X.showBanner(`MAP · ${t.level.name.toUpperCase()}`,2.2)):ny&&t.mode===`race`?xy():ny&&t.mode===`bomb`&&rb();else if(e===`race`)vy(t);else if(e===`bomb`)Xy(t);else if(e===`raceGate`)cy.set(t.id,t.gate);else if(e===`playerJoined`&&ny)X.showBanner(`${t.name.toUpperCase()} JOINED`,2);else if(e===`playerLeft`&&ny)X.showBanner(`${t.name.toUpperCase()} LEFT`,2);else if(e===`closed`)sy(),Dv=!1,lb.show(`mp`,`title`),lb.showError(`${t.name} left, so the match closed`);else if(e===`disconnected`){let e=ny;sy(),(e||[`lobby`,`joinpw`].includes(lb.screen))&&(lb.show(`mp`,`title`),lb.showError(`Lost connection to the server`))}});var lb=new Mh(document.body,{account:J,net:$,levels:()=>H_,board:()=>({html:E_.tableHtml(),refresh:E_.refresh()}),stats:()=>({drift:B_.best?B_.best.toLocaleString():`—`,chase:J.user?J.stats?.best?Hm(J.stats.best,!0):`—`:C_.best?Hm(C_.best,!0):`—`}),onSelect(e,t,n){if(e===`refreshLevels`)return db();if(e===`levelEditor`)return J.user?.role===`admin`?(Dv=!0,ub.open()):void 0;if(e===`race`&&n&&q_(n),e===`settings`)return mb(!0);if(e===`authed`)return E_.refresh();if(e===`quit`)return Dv=!1,J_(`free`),lb.show(`title`);if(e===`leaveroom`)return $.leave(),sy(),Dv=!1,lb.show(`mp`,`title`);e===`free`||e===`chase`||e===`race`?(J_(e),B_.reset(),B_.total=0,Tb=0):e===`restart`&&(K_.mode===`free`&&$_(),J_(K_.mode)),Dv=!1,lb.close(),R_.pressed.clear()}}),ub=new l_(J,e=>{H_=e,lb.screen===`racing`&&lb.show(`racing`,`title`,lb.index)},()=>{Dv=!1,R_.pressed.clear(),lb.show(`racing`,`title`)});async function db(){try{let e=await fetch(`/api/levels`);if(!e.ok)return;H_=await e.json(),lb.screen===`racing`&&lb.show(`racing`,`title`,lb.index)}catch{}}db(),window.addEventListener(`focus`,db),J.on(()=>{J.user?.role!==`admin`&&ub.el.open&&(ub.dirty=!1,ub.close())});function fb(){Dv=!ny,lb.show(`pause`)}lb.show(`title`),J.ready.then(()=>{!J.user&&!J.guestChosen&&J.online&&lb.screen===`title`&&lb.show(`auth`)});var pb=document.getElementById(`settings-btn`);function mb(e){let t=e??!Ev.classList.contains(`open`);Ev.classList.toggle(`open`,t),pb.classList.toggle(`active`,t),t||document.activeElement?.blur?.()}pb.addEventListener(`click`,()=>mb()),pb.addEventListener(`keydown`,e=>e.preventDefault());var hb=[10,17,25,33,41],gb=900;function _b(e,t){let n=Math.abs(Y.localVx),r=hb.findIndex(e=>n<e);r<0&&(r=hb.length-1);let i=r===0?0:hb[r-1]*.62,a=hb[r],o=1e3+(n-i)/(a-i)*6200,s=Math.min(Y.rearSlideSpeed/8,1);return o+=t*(Y.wheelspin*2400+s*1500),o=Ot.clamp(o,900,7800),t<.05&&n<1&&(o=900),gb+=(o-gb)*(1-Math.exp(-e*10)),{gear:Y.localVx<-.5?`R`:r+1,rpm:gb}}var vb=[{id:`fl`,lx:1.25,ly:-.76,front:!0},{id:`fr`,lx:1.25,ly:.76,front:!0},{id:`rl`,lx:-1.35,ly:-.76,front:!1},{id:`rr`,lx:-1.35,ly:.76,front:!1}],yb=0,bb=0,xb=0;function Sb(e,t){let n=Math.cos(Y.heading),r=Math.sin(Y.heading),i=t.handbrake>0&&Y.speed>3,a=Math.max(Ot.clamp((Y.rearSlideSpeed-1.8)/6,0,1),Y.wheelspin*Math.min(1,Y.speed/3+.3)*.9,i?.6:0),o=Ot.clamp((Y.frontSlideSpeed-3)/9,0,.7),s=J.mark===`fire`;for(let e of vb){let t=Y.x+e.lx*n-e.ly*r,i=Y.y+e.lx*r+e.ly*n,c=Y.heading+(e.front?Y.steer:0);O_.add(e.id,t,i,Math.cos(c),Math.sin(c),e.front?o:a,.24,s,Y.elevation||0)}for(xb+=s?e*40*Math.min(1,a*1.6):e*30*a*a;xb>1;){--xb;for(let e of vb){if(e.front)continue;let t=Y.x+e.lx*n-e.ly*r,i=Y.y+e.lx*r+e.ly*n;(s?A_:k_).emit(t,(Y.elevation||0)+.35,i,Y.vx,Y.vy,a,Y.heading)}}let c=Y.localVx/.33;return yb+=c*e,bb+=(c+Y.wheelspin*40*Math.sign(t.throttle)+(Y.rearSlideSpeed>3?t.throttle*20:0))*e,Math.max(a,o*.6)}var Cb=0,wb=performance.now(),Tb=0,Eb=0,Db=0,Ob=0,kb=0;function Ab(e){requestAnimationFrame(Ab);let t=Math.min((e-wb)/1e3,.1);wb=e,jb(t)}function jb(e){if(ub.el.open){R_.endFrame();return}let t=R_.update(e),n=Ev.classList.contains(`open`),r=Hv.isOpen||Yv.isOpen||Xv.active,i=document.activeElement instanceof HTMLInputElement;R_.wasPressed(`Escape`)&&n?mb(!1):$v.open&&(R_.wasPressed(`Escape`)||R_.wasPressed(`KeyM`))?ey(!1):lb.isOpen?lb.pad(R_):Hv.isOpen?Hv.handle(R_):Yv.isOpen?Yv.handle(R_):Xv.active?Xv.handle(R_):R_.wasPressed(`Escape`)||R_.wasPressed(`PadStart`)?fb():R_.wasPressed(`KeyM`)&&!i&&K_.mode!==`race`&&!r&&ey(!0),R_.wasPressed(`KeyK`)&&!i&&fv(),R_.wasPressed(`KeyN`)&&!i&&!lb.isOpen&&!r&&V_.toggleFold(),R_.wasPressed(`KeyE`)&&!i&&!r&&ab(),!lb.isOpen&&!$v.open&&!i&&!r&&(Z.multiplayer?(R_.wasPressed(`KeyR`)&&_y(),R_.wasPressed(`Enter`)&&$.isHost&&[`warmup`,`results`].includes($.room?.race?.phase)&&$.raceStart()):Ry()&&R_.wasPressed(`Enter`)&&$.isHost&&[`waiting`,`over`].includes(Ry().phase)?$.bombStart():K_.mode===`race`&&(R_.wasPressed(`KeyR`)||Z.progress.state===`finished`&&R_.wasPressed(`Enter`))?J_(`race`):eb>0||(C_.active&&(R_.wasPressed(`KeyR`)||C_.state===`busted`&&R_.wasPressed(`Enter`))?J_(`chase`):R_.wasPressed(`KeyR`)&&$_()),R_.wasPressed(`KeyH`)&&X.toggleHelp(),R_.wasPressed(`KeyT`)&&mb());let a=Dv?0:e;L_.orbit=lb.screen===`title`;let o=lb.isOpen||$v.open||r||C_.state===`busted`||eb>0||K_.mode===`race`&&Z.locked||Hy()?{throttle:0,brake:+(Y.localVx>.5),handbrake:1,steer:0}:t;Cb+=a;let s=0,c=Y.speed,l=[Y];for(let e of S_.cars)l.push(e.car);for(let e of C_.cops)l.push(e.car);let u=ny&&$.playing&&a>0?Ov.bodies(Y):[];l.push(...u);let d=ny&&$.room?.collide;for(;Cb>=m_;){ev.x=Y.x,ev.y=Y.y,ev.heading=Y.heading,ev.elevation=Y.elevation||0,(K_.mode!==`race`||!Z.locked)&&Y.step(m_,o),K_.mode===`race`?(s=Math.max(s,Z.collide(Y)),s=Math.max(s,Z.step(m_,ev,Y))):(s=Math.max(s,x_.collide(Y)),s=Math.max(s,S_.step(m_,Y))),C_.active&&(s=Math.max(s,C_.step(m_,Y)));for(let e of u)e.x+=e.vx*m_,e.y+=e.vy*m_,e.heading+=e.omega*m_,d&&(K_.mode===`race`?Z.collide(e):x_.collide(e));d&&Fv(u),K_.mode!==`race`&&(w_.step(m_,l,x_),s=Math.max(s,T_.step(m_,l))),Cb-=m_}let f=Cb/m_;if(Q_(a),d&&(Iv(u),Ov.settle(u),Lv()),s=Math.max(s,Pv),Pv=0,K_.mode!==`race`&&a>0&&tb(Math.max(c,Y.speed)),a>0&&Gv(),eb>0&&a>0&&(eb-=a,eb<=0&&K_.mode!==`race`&&(C_.active?J_(`chase`):$_())),s>4&&(B_.crash(),L_.addShake(Math.min(s/15,1))),B_.update(a,Y),Tb+=a,a>0){let e=(Y.localVx-Eb)/a,t=(Y.localVy-Db)/a+Y.omega*Y.localVx;kb+=(e-kb)*Math.min(1,a*8),Ob+=(t-Ob)*Math.min(1,a*8)}Eb=Y.localVx,Db=Y.localVy;let p=ev.x+(Y.x-ev.x)*f,m=ev.y+(Y.y-ev.y)*f,h=ev.heading+(Y.heading-ev.heading)*f,g=(ev.elevation||0)+((Y.elevation||0)-(ev.elevation||0))*f;j_.root.position.set(p,g+(K_.mode===`race`?.07:0),m),j_.root.rotation.order=`YXZ`,j_.root.rotation.z=Y.roadPitch||0,j_.root.rotation.x=-(Y.roadRoll||0),j_.root.rotation.y=-h;let _=Sb(a,o);if(j_.update(a,Y.steer,yb,bb,Ob,kb),N_.cars.size&&(N_.flicker(performance.now()/1e3),P_+=a,P_>.08&&(P_=0,k_.emit(Y.x+(Math.random()-.5),1.2,Y.y+(Math.random()-.5),Y.vx+(Math.random()-.5)*2,Y.vy+(Math.random()-.5)*2,.9))),k_.update(a),A_.update(a),v_.follow(p,m),cv.intensity){let e=Math.cos(h),t=Math.sin(h);cv.position.set(p+e*2.2,g+.66,m+t*2.2),cv.target.position.set(p+e*22,g,m+t*22)}if(L_.update(a,Y),ny&&$.playing&&(ay+=e,ay>=1/30&&(ay=0,$.sendState(Y))),Ov.update(e,__),sb(e),ny&&$.playing){let e=$.room.players.find(e=>e.id===$.me?.id),t=Gy().map(e=>({id:e.id,x:e.x,y:e.y,elevation:e.elevation,color:e.color}));e&&t.push({id:e.id,x:Y.x,y:Y.y,elevation:Y.elevation,color:e.color||`#ffffff`}),Rv.update(t)}let v=J.mark===`neon`&&!r&&!(ny&&$.playing),y=J.paintFor()||Ad(J.car).paint;zv.update(v?[{id:`me`,x:p,y:m,elevation:g,color:og(y)}]:[]),K_.mode===`race`?(Z.render(Y,lb.isOpen,ny?Ov.dots():[],ny?by():``),Z.drawRivals(a,f,__)):(Qv.update(e,Y),x_.update(p,m,__.position,2,g),S_.manage(p,m),S_.render(a),C_.update(a,Y),w_.sync(x_),w_.render(a),T_.sync(x_),T_.render(a),Oy.update(a,x_,Y));let b=_b(a,o.throttle);z_.update(b.rpm,o.throttle,_),z_.siren(C_.siren),X.updateChase(a,C_),X.copArrows(Ib()),X.playerArrows(Lb());let x=C_.state===`run`?Lh({time:C_.time,heat:C_.heat,points:B_.total+B_.pending}).total:null;X.update(a,{score:B_,elapsed:Tb,speed:Y.speed,gear:b.gear,coins:J.coins,runCoins:x});let S=Gy();if(V_.visible=Q.minimap&&K_.mode!==`race`,K_.mode!==`race`){let e=J.user?.role===`admin`,t=Bv();V_.draw({city:x_,traffic:S_,car:Y,cameraYaw:L_.yaw,police:C_.cops,players:S,course:Qv,stations:e,shops:t}),V_.setMarkInfo(lb.isOpen?``:ty(!0)),$v.draw({city:x_,car:Y,cameraYaw:L_.yaw,players:S,police:C_.cops,course:Qv,info:ty(!1),stations:e,shops:t})}Hv.isOpen?Hv.update(e,h_):Xv.active?Xv.update(e,h_):h_.render(g_,__),R_.endFrame()}requestAnimationFrame(Ab);var Mb=new H,Nb=new H,Pb=new H;function Fb(e,t){let n=window.innerWidth,r=window.innerHeight,i=Math.hypot(e-Y.x,t-Y.y);if(Mb.set(e,1,t).project(__),Mb.z>-1&&Mb.z<1&&Math.abs(Mb.x)<1&&Math.abs(Mb.y)<1||i<.001)return null;Nb.set(Y.x,1,Y.y).project(__),Pb.set(Y.x+(e-Y.x)/i*10,1,Y.y+(t-Y.y)/i*10).project(__);let a=(Pb.x-Nb.x)*n,o=-(Pb.y-Nb.y)*r,s=Math.hypot(a,o)||1;a/=s,o/=s;let c=(Nb.x+1)/2*n,l=(1-Nb.y)/2*r,u=a>0?(n-70-c)/a:a<0?(70-c)/a:1/0,d=o>0?(r-70-l)/o:o<0?(70-l)/o:1/0,f=Math.max(0,Math.min(u,d));return{x:c+a*f,y:l+o*f,angle:Math.atan2(o,a),dist:i}}function Ib(){return!C_.active||lb.isOpen?[]:C_.cops.map(e=>Fb(e.car.x,e.car.y)).filter(Boolean)}function Lb(){if(!ny||lb.isOpen)return[];let e=[];for(let t of Gy()){let n=Fb(t.x,t.y);n&&e.push({...n,color:t.color,name:t.name})}return e}window.addEventListener(`resize`,()=>{__.aspect=window.innerWidth/window.innerHeight,__.updateProjectionMatrix(),h_.setSize(window.innerWidth,window.innerHeight),k_.setViewportHeight(window.innerHeight*h_.getPixelRatio(),__.fov),A_.setViewportHeight(window.innerHeight*h_.getPixelRatio(),__.fov,__.aspect)}),window.game={car:Y,score:B_,rig:L_,scene:g_,input:R_,city:x_,traffic:S_,chase:C_,cones:w_,lamps:T_,net:$,remotes:Ov,setMode:J_,race:Z,shop:Hv,departures:Yv,flight:Xv,travelTo:Zv,get here(){return Kv},advance(e,t=60){for(let n=0;n<e;n+=1/t)jb(1/t)}};